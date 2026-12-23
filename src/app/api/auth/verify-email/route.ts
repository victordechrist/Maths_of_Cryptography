import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { consumeVerificationToken } from '@/lib/auth/tokens';
import { getSession, setSessionCookie } from '@/lib/auth/session';

export const runtime = 'nodejs';

/** Link target from the verification email. Consumes the token and redirects. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get('token');
  if (!token) {
    return NextResponse.redirect(new URL('/verify-email?state=invalid', url.origin));
  }

  const userId = await consumeVerificationToken(token);
  if (!userId) {
    return NextResponse.redirect(new URL('/verify-email?state=invalid', url.origin));
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: { emailVerifiedAt: new Date() },
  });

  // Refresh the session cookie when the verifying browser is signed in as this user.
  const session = await getSession();
  if (session?.sub === user.id) {
    await setSessionCookie({ sub: user.id, email: user.email, role: user.role, verified: true });
  }

  return NextResponse.redirect(new URL('/verify-email?state=success', url.origin));
}
