import { prisma } from '@/lib/db';
import { getLiveSession } from '@/lib/auth/session';

/**
 * Server-verified assessment summary for signed-in users. These counts come
 * exclusively from scoring-endpoint writes — unlike the local rollup below,
 * they cannot be edited in the browser.
 */
export async function VerifiedSummary() {
  const session = await getLiveSession();
  if (!session) return null;

  const rows = await prisma.verifiedResult.findMany({
    where: { userId: session.sub, correct: true },
    select: { kind: true, lessonSlug: true, refId: true },
  });

  // Count distinct passed items per kind (repeat passes of one item count once).
  const distinct = new Set(rows.map((r) => `${r.kind}:${r.lessonSlug}:${r.refId}`));
  const byKind = { exercise: 0, quiz: 0, challenge: 0 };
  for (const key of distinct) {
    const kind = key.split(':')[0] as keyof typeof byKind;
    if (kind in byKind) byKind[kind] += 1;
  }

  const total = byKind.exercise + byKind.quiz + byKind.challenge;

  return (
    <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/50 px-4 py-3 dark:border-indigo-900 dark:bg-indigo-950/30">
      <p className="text-sm font-medium text-indigo-900 dark:text-indigo-200">
        Server-verified results
      </p>
      <p className="mt-0.5 text-xs text-indigo-700 dark:text-indigo-300">
        {total === 0
          ? 'Nothing scored yet — verified results appear here after your first checked exercise, quiz, or challenge.'
          : `${byKind.exercise} exercise steps · ${byKind.quiz} quiz answers · ${byKind.challenge} challenges passed — recorded server-side for ${session.email}.`}
      </p>
    </div>
  );
}
