import 'server-only';

import { prisma } from '@/lib/db';

/**
 * Database-backed rate limiting so limits hold across serverless instances.
 * Fails closed on database errors for auth endpoints (safer than silent bypass),
 * but never crashes the caller — returns limited=true on unexpected failure.
 */
export async function rateLimit(opts: {
  key: string;
  limit: number;
  windowMs: number;
  userId?: string;
}): Promise<{ limited: boolean; retryAfterSeconds: number }> {
  const since = new Date(Date.now() - opts.windowMs);
  try {
    const count = await prisma.rateLimitEntry.count({
      where: { key: opts.key, createdAt: { gte: since } },
    });
    if (count >= opts.limit) {
      const oldest = await prisma.rateLimitEntry.findFirst({
        where: { key: opts.key, createdAt: { gte: since } },
        orderBy: { createdAt: 'asc' },
        select: { createdAt: true },
      });
      const retryAfterSeconds = oldest
        ? Math.max(1, Math.ceil((oldest.createdAt.getTime() + opts.windowMs - Date.now()) / 1000))
        : Math.ceil(opts.windowMs / 1000);
      return { limited: true, retryAfterSeconds };
    }
    await prisma.rateLimitEntry.create({ data: { key: opts.key, userId: opts.userId } });
    // Best-effort cleanup of old rows (1 in 50 writes).
    if (Math.random() < 0.02) {
      await prisma.rateLimitEntry.deleteMany({
        where: { createdAt: { lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
      });
    }
    return { limited: false, retryAfterSeconds: 0 };
  } catch {
    return { limited: true, retryAfterSeconds: 60 };
  }
}

export function clientIp(request: Request): string {
  const fwd = request.headers.get('x-forwarded-for');
  return fwd?.split(',')[0]?.trim() || 'unknown';
}
