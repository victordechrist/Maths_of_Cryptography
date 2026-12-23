import { NextResponse } from 'next/server';
import { z } from 'zod';
import { CHALLENGE_KEYS } from '@/server-data/challenge-keys';
import { getLiveSession } from '@/lib/auth/session';
import { rateLimit, clientIp } from '@/lib/auth/rateLimit';
import { recordVerifiedResult } from '@/server-data/verified';

export const runtime = 'nodejs';

const BodySchema = z.object({
  challengeId: z.string().min(1).max(100),
  answer: z.string().max(500),
});

/**
 * Server-authoritative challenge verification. The solution explanation is
 * returned only on a correct submission. Rate-limited — answers are short
 * strings, so throttling is the brute-force defense.
 */
export async function POST(request: Request) {
  const ip = clientIp(request);
  const rl = await rateLimit({ key: `challenge:${ip}`, limit: 60, windowMs: 60 * 60 * 1000 });
  if (rl.limited) {
    return NextResponse.json(
      { error: 'Too many attempts. Try again later.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } },
    );
  }

  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'Invalid verification request.' }, { status: 400 });
  }

  const key = CHALLENGE_KEYS[body.challengeId];
  if (!key) {
    return NextResponse.json({ error: 'Unknown challenge.' }, { status: 404 });
  }

  const correct =
    body.answer.trim().toUpperCase() === key.expectedAnswer.trim().toUpperCase();

  const session = await getLiveSession();
  if (session) {
    await recordVerifiedResult({
      userId: session.sub,
      lessonSlug: '_challenges',
      kind: 'challenge',
      refId: body.challengeId,
      correct,
    });
  }

  return NextResponse.json({
    correct,
    solutionExplanation: correct ? key.solutionExplanation : undefined,
  });
}
