import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getQuizKey } from '@/server-data/quiz-keys';
import { getLiveSession } from '@/lib/auth/session';
import { rateLimit, clientIp } from '@/lib/auth/rateLimit';
import { recordVerifiedResult } from '@/server-data/verified';

export const runtime = 'nodejs';

const BodySchema = z.object({
  lessonSlug: z.string().min(1).max(200),
  answers: z.record(z.string().max(100), z.string().max(500)),
});

/**
 * Server-authoritative quiz scoring. Correctness and explanations are
 * revealed only in response to a submission; the key never ships to the
 * browser. Rate-limited because it is a grading oracle.
 */
export async function POST(request: Request) {
  const ip = clientIp(request);
  const rl = await rateLimit({ key: `quiz:${ip}`, limit: 60, windowMs: 60 * 60 * 1000 });
  if (rl.limited) {
    return NextResponse.json(
      { error: 'Too many submissions. Try again later.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } },
    );
  }

  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'Invalid scoring request.' }, { status: 400 });
  }

  const quizKey = getQuizKey(body.lessonSlug);
  if (!quizKey) {
    return NextResponse.json({ error: 'Unknown quiz.' }, { status: 404 });
  }

  const session = await getLiveSession();
  const results: Record<string, {
    correct: boolean;
    correctOptionId?: string | null;
    correctAnswer?: string | number;
    explanation: string;
    optionExplanations?: Record<string, string>;
  }> = {};

  let correctCount = 0;
  let answeredCount = 0;

  for (const [questionId, key] of Object.entries(quizKey)) {
    const answer = (body.answers[questionId] ?? '').trim();
    if (!answer) continue;
    answeredCount += 1;

    const correct = key.type === 'multiple-choice'
      ? answer === key.correctOptionId
      : answer === String(key.correctAnswer);
    if (correct) correctCount += 1;

    results[questionId] = {
      correct,
      correctOptionId: key.correctOptionId ?? undefined,
      correctAnswer: key.type === 'numeric' ? key.correctAnswer : undefined,
      explanation: key.explanation,
      optionExplanations: key.optionExplanations,
    };

    if (session) {
      await recordVerifiedResult({
        userId: session.sub,
        lessonSlug: body.lessonSlug,
        kind: 'quiz',
        refId: questionId,
        correct,
      });
    }
  }

  const totalQuestions = Object.keys(quizKey).length;
  return NextResponse.json({
    results,
    correctCount,
    totalQuestions,
    scorePct: totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0,
    answeredCount,
  });
}
