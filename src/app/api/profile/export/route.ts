import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getLiveSession } from '@/lib/auth/session';

export const runtime = 'nodejs';

/** GDPR-style export: every server-held record for the signed-in user. */
export async function GET() {
  const session = await getLiveSession();
  if (!session) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });

  const [user, progressRecords, treeSyncs, activityEvents] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.sub },
      select: { id: true, email: true, name: true, role: true, emailVerifiedAt: true, createdAt: true },
    }),
    prisma.progressRecord.findMany({ where: { userId: session.sub } }),
    prisma.treeSync.findMany({ where: { userId: session.sub } }),
    prisma.activityEvent.findMany({ where: { userId: session.sub }, orderBy: { createdAt: 'asc' }, take: 10000 }),
  ]);

  const payload = {
    exportedAt: new Date().toISOString(),
    user,
    progressRecords: progressRecords.map((r) => ({
      lessonSlug: r.lessonSlug, kind: r.kind, state: r.state, updatedAt: r.updatedAt,
    })),
    treeSyncs: treeSyncs.map((t) => ({
      lessonSlug: t.lessonSlug, graph: t.graph, outcome: t.outcome, syncedAt: t.syncedAt,
    })),
    activityEvents: activityEvents.map((e) => ({ kind: e.kind, payload: e.payload, createdAt: e.createdAt })),
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json',
      'Content-Disposition': `attachment; filename="moc-data-export-${session.sub}.json"`,
      'Cache-Control': 'no-store',
    },
  });
}
