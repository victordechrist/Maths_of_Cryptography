import { SignJWT, jwtVerify } from 'jose';

/**
 * Pure JWT helpers — no next/headers or server-only imports so this module is
 * safe in the edge/proxy runtime as well as in route handlers.
 */

export const SESSION_COOKIE = 'moc_session';
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionPayload {
  sub: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
  verified: boolean;
}

function secretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('AUTH_SECRET must be set to at least 32 characters.');
  }
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ email: payload.email, role: payload.role, verified: payload.verified })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(secretKey());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey());
    if (!payload.sub) return null;
    return {
      sub: payload.sub,
      email: typeof payload.email === 'string' ? payload.email : '',
      role: payload.role === 'ADMIN' ? 'ADMIN' : 'STUDENT',
      verified: payload.verified === true,
    };
  } catch {
    return null;
  }
}
