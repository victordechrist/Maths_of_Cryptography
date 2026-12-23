import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getExerciseStepKey } from '@/server-data/exercise-keys';
import { getLiveSession } from '@/lib/auth/session';
import { rateLimit, clientIp } from '@/lib/auth/rateLimit';
import { recordVerifiedResult } from '@/server-data/verified';

export const runtime = 'nodejs';

const BodySchema = z.object({
  labSlug: z.string().min(1).max(200),
  stepId: z.string().min(1).max(200),
  placed: z.array(z.string().regex(/^b\d+$/)).max(40),
});

/**
 * Server-authoritative exercise checking. Returns pass/fail plus how many
 * positions are correct — never which positions and never the solution.
 * Rate-limited because it is a grading oracle.
 */
export async function POST(request: Request) {
  const ip = clientIp(request);
  const rl = await rateLimit({ key: `excheck:${ip}`, limit: 120, windowMs: 60 * 60 * 1000 });
  if (rl.limited) {
    return NextResponse.json(
      { error: 'Too many attempts. Slow down and think it through.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } },
    );
  }

  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'Invalid check request.' }, { status: 400 });
  }

  const key = getExerciseStepKey(body.labSlug, body.stepId);
  if (!key) {
    return NextResponse.json({ error: 'Unknown exercise step.' }, { status: 404 });
  }

  const correct =
    body.placed.length === key.solution.length &&
    body.placed.every((id, i) => id === key.solution[i]);
  const correctCount = body.placed.filter((id, i) => id === key.solution[i]).length;

  const session = await getLiveSession();
  if (session) {
    await recordVerifiedResult({
      userId: session.sub,
      lessonSlug: body.labSlug,
      kind: 'exercise',
      refId: body.stepId,
      correct,
    });
  }

  return NextResponse.json({ correct, correctCount, totalBlocks: key.solution.length });
}
