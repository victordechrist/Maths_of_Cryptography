import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getLiveSession } from '@/lib/auth/session';

export const runtime = 'nodejs';

/** Everything the server holds for the signed-in user, for merge-on-login. */
export async function GET() {
  const session = await getLiveSession();
  if (!session) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  if (!session.verified) return NextResponse.json({ error: 'Verify your email to enable sync.' }, { status: 403 });

  const [progressRecords, treeSyncs] = await Promise.all([
    prisma.progressRecord.findMany({ where: { userId: session.sub } }),
    prisma.treeSync.findMany({ where: { userId: session.sub } }),
  ]);

  return NextResponse.json(
    {
      progress: progressRecords.map((r) => ({
        lessonSlug: r.lessonSlug,
        kind: r.kind,
        state: r.state,
        clientUpdatedAt: Number(r.clientUpdatedAt),
      })),
      trees: treeSyncs.map((t) => ({
        lessonSlug: t.lessonSlug,
        graph: t.graph,
        outcome: t.outcome,
        clientUpdatedAt: Number(t.clientUpdatedAt),
      })),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
