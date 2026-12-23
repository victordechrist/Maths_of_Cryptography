import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { hashPassword, passwordPolicyError } from '@/lib/auth/password';
import { consumePasswordResetToken } from '@/lib/auth/tokens';
import { rateLimit, clientIp } from '@/lib/auth/rateLimit';

export const runtime = 'nodejs';

const BodySchema = z.object({
  token: z.string().min(10).max(200),
  password: z.string().min(1).max(128),
});

export async function POST(request: Request) {
  const ip = clientIp(request);
  const rl = await rateLimit({ key: `reset:${ip}`, limit: 10, windowMs: 60 * 60 * 1000 });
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
    return NextResponse.json({ error: 'Invalid reset request.' }, { status: 400 });
  }

  const policyError = passwordPolicyError(body.password);
  if (policyError) {
    return NextResponse.json({ error: policyError }, { status: 400 });
  }

  const userId = await consumePasswordResetToken(body.token);
  if (!userId) {
    return NextResponse.json({ error: 'This reset link is invalid or has expired.' }, { status: 400 });
  }

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: await hashPassword(body.password) },
  });

  return NextResponse.json({ ok: true });
}
