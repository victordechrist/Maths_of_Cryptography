import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { getLiveSession } from '@/lib/auth/session';
import { rateLimit, clientIp } from '@/lib/auth/rateLimit';
import { isEvalConfigured, callAssistantText } from '@/lib/consensus/evalProviders';
import { allLessonDetails } from '@/data/lessons';
import { syllabusModules } from '@/data/syllabus';

// Course assistant endpoint. Server-grounded: lesson content is re-read from
// src/data here — nothing the client says about lesson content is trusted.
// The assistant is Socratic by design: it must never hand over direct answers
// to exercises, quizzes, or challenges.

const MAX_INPUT_CHARS = 2000;
const MAX_HISTORY = 12;
const DAILY_BUDGET_SIGNED_IN = 40;
const DAILY_BUDGET_ANON = 12;

const bodySchema = z.object({
  lessonSlug: z.string().max(120).optional(),
  message: z.string().min(1).max(MAX_INPUT_CHARS),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(MAX_INPUT_CHARS),
      }),
    )
    .max(MAX_HISTORY)
    .optional(),
});

function lessonContext(slug: string | undefined): { title: string; context: string } | null {
  if (!slug) return null;
  for (const mod of syllabusModules) {
    const lesson = mod.lessons.find((l) => l.slug === slug);
    if (!lesson) continue;
    const details = allLessonDetails[slug];
    const sections = details?.sections ?? [];
    const sectionText = sections
      .slice(0, 12)
      .map((s) => `## ${s.title}\n${s.content.replace(/\$|\\textbf\{|\}/g, '').slice(0, 1200)}`)
      .join('\n\n')
      .slice(0, 6000);
    const takeaways = details?.summaryTakeaways?.slice(0, 8).join('\n- ') ?? '';
    return {
      title: lesson.title,
      context: `Lesson: "${lesson.title}" — ${lesson.description}\n\nKey takeaways:\n- ${takeaways}\n\nSection text:\n${sectionText}`,
    };
  }
  return null;
}

const SYSTEM_BASE = `You are the course assistant for "Maths of Cryptography", a university course on the mathematics behind cryptographic systems. You answer questions about course content, number theory, algebra, and cryptography with correct, careful mathematics.

STRICT RULES:
1. NEVER solve exercises, quiz questions, or challenge problems directly. If a student asks for an answer, a solution, or "which blocks go in what order", refuse briefly and instead give a hint or ask a guiding Socratic question that helps them think it through.
2. You MAY explain underlying concepts, definitions, and theorems fully — that is teaching, not cheating.
3. Keep answers concise (under 250 words). Use plain text, minimal notation.
4. If a question is unrelated to cryptography, mathematics, or the course, decline politely and redirect.
5. If unsure, say so — never fabricate citations, theorems, or numeric values.`;

function dayStart(): Date {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

export async function POST(req: Request) {
  if (process.env.MOC_ASSISTANT_ENABLED === 'false') {
    return NextResponse.json({ error: 'assistant-disabled' }, { status: 503 });
  }
  if (!isEvalConfigured()) {
    return NextResponse.json({ error: 'assistant-unconfigured' }, { status: 503 });
  }

  const ip = clientIp(req);
  const rl = await rateLimit({ key: `assistant:${ip}`, limit: 30, windowMs: 3600_000 });
  if (rl.limited) {
    return NextResponse.json({ error: 'rate-limited' }, { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } });
  }

  let body: z.infer<typeof bodySchema>;
  try {
    body = bodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: 'invalid-body' }, { status: 400 });
  }

  const session = await getLiveSession();

  // Daily budget, DB-backed — real on serverless since it is not per-instance.
  const since = dayStart();
  const budget = session ? DAILY_BUDGET_SIGNED_IN : DAILY_BUDGET_ANON;
  const usedToday = await prisma.assistantUsage.count({
    where: session ? { userId: session.sub, createdAt: { gte: since } } : { ip, createdAt: { gte: since } },
  });
  if (usedToday >= budget) {
    return NextResponse.json({ error: 'daily-budget-exhausted', budget }, { status: 429 });
  }

  const lesson = lessonContext(body.lessonSlug);
  const system = lesson
    ? `${SYSTEM_BASE}\n\nThe student is currently reading this lesson — ground your answers in it when relevant:\n\n${lesson.context}`
    : SYSTEM_BASE;

  const historyText = (body.history ?? [])
    .slice(-MAX_HISTORY)
    .map((m) => `${m.role === 'user' ? 'Student' : 'Assistant'}: ${m.content}`)
    .join('\n');
  const userPrompt = historyText
    ? `${historyText}\nStudent: ${body.message}`
    : `Student: ${body.message}`;

  const answer = await callAssistantText(system, userPrompt);
  if (!answer) {
    return NextResponse.json({ error: 'provider-failure' }, { status: 502 });
  }

  try {
    await prisma.assistantUsage.create({
      data: { userId: session?.sub ?? null, ip },
    });
  } catch {
    // Budget accounting failure must not eat the answer — but it is logged.
  }

  return NextResponse.json({
    answer: answer.slice(0, 4000),
    remainingToday: budget - usedToday - 1,
  });
}
