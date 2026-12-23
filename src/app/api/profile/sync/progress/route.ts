import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { getLiveSession } from '@/lib/auth/session';
import { rateLimit } from '@/lib/auth/rateLimit';

export const runtime = 'nodejs';

const StateSchema = z.object({
  completedLessons: z.array(z.string().max(200)).max(500).optional(),
  quizScores: z.record(z.string().max(200), z.number().min(0).max(100)).optional(),
  solvedChallenges: z.array(z.string().max(200)).max(500).optional(),
}).passthrough();

const BodySchema = z.object({
  state: StateSchema,
  clientUpdatedAt: z.number().int().nonnegative().max(1e15).optional(),
});

/**
 * Stores the aggregate course-progress object as an untrusted backup.
 * This endpoint never attests completion — it is a sync backup only;
 * grading decisions must re-derive state server-side (Phase 2).
 */
export async function POST(request: Request) {
  const session = await getLiveSession();
  if (!session) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  if (!session.verified) return NextResponse.json({ error: 'Verify your email to enable sync.' }, { status: 403 });

  const rl = await rateLimit({ key: `sync-progress:${session.sub}`, limit: 240, windowMs: 60 * 60 * 1000, userId: session.sub });
  if (rl.limited) return NextResponse.json({ error: 'Sync rate limit reached.' }, { status: 429 });

  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'Invalid progress payload.' }, { status: 400 });
  }

  await prisma.progressRecord.upsert({
    where: {
      userId_lessonSlug_kind: { userId: session.sub, lessonSlug: '_course', kind: 'progress' },
    },
    create: {
      userId: session.sub,
      lessonSlug: '_course',
      kind: 'progress',
      state: body.state as object,
      clientUpdatedAt: BigInt(body.clientUpdatedAt ?? 0),
    },
    update: {
      state: body.state as object,
      clientUpdatedAt: BigInt(body.clientUpdatedAt ?? 0),
    },
  });

  return NextResponse.json({ ok: true });
}
