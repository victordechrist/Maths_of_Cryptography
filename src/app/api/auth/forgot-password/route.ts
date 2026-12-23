import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { issuePasswordResetToken } from '@/lib/auth/tokens';
import { sendPasswordResetEmail } from '@/lib/auth/mailer';
import { rateLimit, clientIp } from '@/lib/auth/rateLimit';

export const runtime = 'nodejs';

const BodySchema = z.object({ email: z.string().email().max(320) });

export async function POST(request: Request) {
  const ip = clientIp(request);
  const rl = await rateLimit({ key: `forgot:${ip}`, limit: 5, windowMs: 60 * 60 * 1000 });
  if (rl.limited) {
    return NextResponse.json(
      { error: 'Too many attempts. Try again later.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } },
    );
  }

  let email: string;
  try {
    email = BodySchema.parse(await request.json()).email.toLowerCase().trim();
  } catch {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }

  // Always answer the same way whether or not the account exists.
  const user = await prisma.user.findUnique({ where: { email } });
  if (user) {
    const token = await issuePasswordResetToken(user.id);
    await sendPasswordResetEmail(user.email, token);
  }
  return NextResponse.json({ ok: true });
}
