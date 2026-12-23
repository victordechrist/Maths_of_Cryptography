import 'server-only';

import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import {
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  createSessionToken,
  verifySessionToken,
  type SessionPayload,
} from '@/lib/auth/jwt';

export { SESSION_COOKIE, type SessionPayload };

export async function setSessionCookie(payload: SessionPayload): Promise<void> {
  const token = await createSessionToken(payload);
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: SESSION_TTL_SECONDS,
    path: '/',
  });
}

export async function clearSessionCookie(): Promise<void> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
}

/** The session for this request, or null. API routes must re-verify everything sensitive. */
export async function getSession(): Promise<SessionPayload | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

/**
 * Session backed by a live user row. Stateless JWTs survive account deletion
 * otherwise; use this in every authenticated endpoint, not plain getSession.
 */
export async function getLiveSession(): Promise<SessionPayload | null> {
  const session = await getSession();
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.sub },
    select: { id: true, emailVerifiedAt: true, role: true, email: true },
  });
  if (!user) return null;
  return {
    sub: user.id,
    email: user.email,
    role: user.role,
    verified: user.emailVerifiedAt !== null,
  };
}
