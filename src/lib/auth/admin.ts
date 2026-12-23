import 'server-only';

import { getLiveSession, type SessionPayload } from '@/lib/auth/session';

/** The session if it belongs to a live admin user, else null. Every /api/admin route must check this. */
export async function requireAdmin(): Promise<SessionPayload | null> {
  const session = await getLiveSession();
  if (!session || session.role !== 'ADMIN') return null;
  return session;
}
