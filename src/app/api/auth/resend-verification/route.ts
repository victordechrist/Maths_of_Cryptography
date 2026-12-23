import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getLiveSession } from '@/lib/auth/session';
import { issueVerificationToken } from '@/lib/auth/tokens';
import { sendVerificationEmail } from '@/lib/auth/mailer';
import { rateLimit } from '@/lib/auth/rateLimit';

export const runtime = 'nodejs';

export async function POST() {
  const session = await getLiveSession();
  if (!session) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }

  const rl = await rateLimit({ key: `resend:${session.sub}`, limit: 3, windowMs: 60 * 60 * 1000, userId: session.sub });
  if (rl.limited) {
    return NextResponse.json(
      { error: 'Too many attempts. Try again later.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } },
    );
  }

  const user = await prisma.user.findUnique({ where: { id: session.sub } });
  if (!user) {
    return NextResponse.json({ error: 'Account not found.' }, { status: 404 });
  }
  if (user.emailVerifiedAt) {
    return NextResponse.json({ ok: true, alreadyVerified: true });
  }

  const token = await issueVerificationToken(user.id);
  await sendVerificationEmail(user.email, token);
  return NextResponse.json({ ok: true });
}
