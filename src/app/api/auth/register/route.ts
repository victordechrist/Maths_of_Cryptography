import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { hashPassword, passwordPolicyError } from '@/lib/auth/password';
import { setSessionCookie } from '@/lib/auth/session';
import { issueVerificationToken } from '@/lib/auth/tokens';
import { sendVerificationEmail } from '@/lib/auth/mailer';
import { rateLimit, clientIp } from '@/lib/auth/rateLimit';

export const runtime = 'nodejs';

const BodySchema = z.object({
  name: z.string().min(1).max(120).optional(),
  email: z.string().email().max(320),
  password: z.string().min(1).max(128),
});

export async function POST(request: Request) {
  const ip = clientIp(request);
  const rl = await rateLimit({ key: `register:${ip}`, limit: 10, windowMs: 60 * 60 * 1000 });
  if (rl.limited) {
    return NextResponse.json(
      { error: 'Too many registration attempts. Try again later.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } },
    );
  }

  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'Invalid registration details.' }, { status: 400 });
  }

  const email = body.email.toLowerCase().trim();
  const policyError = passwordPolicyError(body.password);
  if (policyError) {
    return NextResponse.json({ error: policyError }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
  }

  const user = await prisma.user.create({
    data: {
      email,
      name: body.name?.trim() || null,
      passwordHash: await hashPassword(body.password),
    },
  });

  const token = await issueVerificationToken(user.id);
  await sendVerificationEmail(email, token);

  // Signed in immediately, but unverified: learning is open, sync is not.
  await setSessionCookie({ sub: user.id, email: user.email, role: user.role, verified: false });

  return NextResponse.json({ ok: true, verified: false }, { status: 201 });
}
