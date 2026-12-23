import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { verifyPassword } from '@/lib/auth/password';
import { setSessionCookie } from '@/lib/auth/session';
import { rateLimit, clientIp } from '@/lib/auth/rateLimit';

export const runtime = 'nodejs';

const BodySchema = z.object({
  email: z.string().email().max(320),
  password: z.string().min(1).max(128),
});

export async function POST(request: Request) {
  const ip = clientIp(request);
  const rl = await rateLimit({ key: `login:${ip}`, limit: 10, windowMs: 15 * 60 * 1000 });
  if (rl.limited) {
    return NextResponse.json(
      { error: 'Too many login attempts. Try again later.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } },
    );
  }

  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 400 });
  }

  const email = body.email.toLowerCase().trim();
  const user = await prisma.user.findUnique({ where: { email } });
  const valid = user ? await verifyPassword(body.password, user.passwordHash) : false;
  if (!user || !valid) {
    // Per-account throttling as well, keyed on the attempted email.
    await rateLimit({ key: `login-acct:${email}`, limit: 10, windowMs: 15 * 60 * 1000 });
    return NextResponse.json({ error: 'Incorrect email or password.' }, { status: 401 });
  }

  await setSessionCookie({
    sub: user.id,
    email: user.email,
    role: user.role,
    verified: user.emailVerifiedAt !== null,
  });

  return NextResponse.json({ ok: true, verified: user.emailVerifiedAt !== null });
}
