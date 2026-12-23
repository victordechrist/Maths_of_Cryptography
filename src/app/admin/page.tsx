import { redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { requireAdmin } from '@/lib/auth/admin';
import { syllabusModules } from '@/data/syllabus';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const admin = await requireAdmin();
  if (!admin) redirect('/signin?callbackUrl=/admin');

  const [
    totalStudents,
    verifiedStudents,
    verifiedResults,
    activitySince,
    treeSyncs,
  ] = await Promise.all([
    prisma.user.count({ where: { role: 'STUDENT' } }),
    prisma.user.count({ where: { role: 'STUDENT', emailVerifiedAt: { not: null } } }),
    prisma.verifiedResult.findMany({
      select: { userId: true, lessonSlug: true, kind: true, correct: true },
    }),
    prisma.activityEvent.count({
      where: { createdAt: { gte: new Date(new Date().getTime() - 14 * 24 * 3600 * 1000) } },
    }),
    prisma.treeSync.findMany({ select: { userId: true, lessonSlug: true, graph: true } }),
  ]);

  // Per-lesson completion: users with at least one correct verified result per lesson.
  const perLesson = new Map<string, Set<string>>();
  const perKindCorrect = new Map<string, { correct: number; total: number }>();
  for (const r of verifiedResults) {
    if (!perLesson.has(r.lessonSlug)) perLesson.set(r.lessonSlug, new Set());
    if (r.correct) perLesson.get(r.lessonSlug)!.add(r.userId);
    const k = r.kind;
    if (!perKindCorrect.has(k)) perKindCorrect.set(k, { correct: 0, total: 0 });
    const agg = perKindCorrect.get(k)!;
    agg.total += 1;
    if (r.correct) agg.correct += 1;
  }

  // Consensus outcome aggregates from synced trees (advisory LLM ratings).
  const outcomeCounts = { sure: 0, maybe: 0, impossible: 0 };
  let treesSynced = 0;
  for (const t of treeSyncs) {
    treesSynced += 1;
    const graph = t.graph as { nodes?: Array<{ llmRating?: string }> };
    for (const n of graph?.nodes ?? []) {
      if (n.llmRating === 'sure') outcomeCounts.sure += 1;
      else if (n.llmRating === 'maybe') outcomeCounts.maybe += 1;
      else if (n.llmRating === 'impossible') outcomeCounts.impossible += 1;
    }
  }

  const verificationRate = totalStudents > 0 ? Math.round((verifiedStudents / totalStudents) * 100) : 0;

  const students = await prisma.user.findMany({
    where: { role: 'STUDENT' },
    orderBy: { createdAt: 'desc' },
    take: 50,
    select: { id: true, email: true, name: true, createdAt: true, emailVerifiedAt: true },
  });

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Admin dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Instructor-visible course analytics. Student data here is covered by the privacy notice.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Enrolled students" value={String(totalStudents)} />
        <StatCard label="Verification rate" value={`${verificationRate}%`} />
        <StatCard label="Trees synced" value={String(treesSynced)} />
        <StatCard label="Activity events (14d)" value={String(activitySince)} />
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Completion heatmap — correct verified results per lesson</h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left dark:border-slate-700 dark:bg-slate-800/50">
                <th className="px-3 py-2">Module</th>
                <th className="px-3 py-2">Lesson</th>
                <th className="px-3 py-2 text-right">Students with correct results</th>
              </tr>
            </thead>
            <tbody>
              {syllabusModules.map((mod) =>
                mod.lessons.map((lesson) => {
                  const count = perLesson.get(lesson.slug)?.size ?? 0;
                  const intensity = Math.min(1, count / Math.max(1, totalStudents));
                  return (
                    <tr key={lesson.slug} className="border-b border-slate-100 dark:border-slate-800">
                      <td className="px-3 py-1.5 text-slate-500">{mod.title.split('.')[0]}</td>
                      <td className="px-3 py-1.5">{lesson.title}</td>
                      <td className="px-3 py-1.5 text-right">
                        <span
                          className="inline-block min-w-8 rounded px-1.5 py-0.5 text-center text-xs font-medium"
                          style={{
                            backgroundColor: `rgba(79, 70, 229, ${0.08 + intensity * 0.6})`,
                            color: intensity > 0.4 ? 'white' : undefined,
                          }}
                        >
                          {count}
                        </span>
                      </td>
                    </tr>
                  );
                }),
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
          <h2 className="mb-2 text-lg font-semibold">Score distributions</h2>
          <dl className="space-y-1.5 text-sm">
            {[...perKindCorrect.entries()].map(([kind, agg]) => (
              <div key={kind} className="flex justify-between">
                <dt className="capitalize text-slate-600 dark:text-slate-300">{kind}</dt>
                <dd className="font-medium">
                  {agg.correct}/{agg.total} correct ({agg.total > 0 ? Math.round((agg.correct / agg.total) * 100) : 0}%)
                </dd>
              </div>
            ))}
            {perKindCorrect.size === 0 && <p className="text-slate-400">No graded attempts yet.</p>}
          </dl>
        </div>
        <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
          <h2 className="mb-2 text-lg font-semibold">Consensus outcomes (advisory LLM)</h2>
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-emerald-600">Sure</dt><dd className="font-medium">{outcomeCounts.sure}</dd></div>
            <div className="flex justify-between"><dt className="text-amber-600">Maybe</dt><dd className="font-medium">{outcomeCounts.maybe}</dd></div>
            <div className="flex justify-between"><dt className="text-red-600">Impossible</dt><dd className="font-medium">{outcomeCounts.impossible}</dd></div>
          </dl>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Students</h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left dark:border-slate-700 dark:bg-slate-800/50">
                <th className="px-3 py-2">Email</th>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Verified</th>
                <th className="px-3 py-2">Joined</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="px-3 py-1.5">
                    <Link href={`/admin/students/${s.id}`} className="text-indigo-600 hover:underline dark:text-indigo-400">
                      {s.email}
                    </Link>
                  </td>
                  <td className="px-3 py-1.5">{s.name ?? '—'}</td>
                  <td className="px-3 py-1.5">{s.emailVerifiedAt ? '✓' : '✗'}</td>
                  <td className="px-3 py-1.5 text-slate-500">{s.createdAt.toISOString().slice(0, 10)}</td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr><td colSpan={4} className="px-3 py-4 text-center text-slate-400">No students enrolled yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  );
}
