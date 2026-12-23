import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { requireAdmin } from '@/lib/auth/admin';
import { syllabusModules } from '@/data/syllabus';

export const dynamic = 'force-dynamic';

export default async function StudentDrilldown({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin) redirect('/signin?callbackUrl=/admin');
  const { id } = await params;

  const student = await prisma.user.findUnique({
    where: { id },
    select: { id: true, email: true, name: true, createdAt: true, emailVerifiedAt: true, role: true },
  });
  if (!student) notFound();

  const [results, trees, progress] = await Promise.all([
    prisma.verifiedResult.findMany({
      where: { userId: id },
      orderBy: { createdAt: 'asc' },
      select: { lessonSlug: true, kind: true, refId: true, correct: true, createdAt: true },
    }),
    prisma.treeSync.findMany({
      where: { userId: id },
      select: { lessonSlug: true, graph: true, syncedAt: true },
    }),
    prisma.progressRecord.findMany({
      where: { userId: id },
      select: { lessonSlug: true, kind: true, clientUpdatedAt: true },
    }),
  ]);

  // Per-lesson verdict summary from server-verified evidence only.
  const lessonRows = syllabusModules.flatMap((mod) =>
    mod.lessons.map((lesson) => {
      const mine = results.filter((r) => r.lessonSlug === lesson.slug);
      const correct = mine.filter((r) => r.correct).length;
      return {
        slug: lesson.slug,
        title: lesson.title,
        attempts: mine.length,
        correct,
        firstAt: mine[0]?.createdAt ?? null,
      };
    }),
  );

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
      <div>
        <Link href="/admin" className="text-sm text-indigo-600 hover:underline dark:text-indigo-400">← Admin dashboard</Link>
        <h1 className="mt-2 text-2xl font-bold">{student.email}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {student.name ?? 'No name'} · joined {student.createdAt.toISOString().slice(0, 10)} ·{' '}
          {student.emailVerifiedAt ? 'verified' : 'unverified'} · instructor-visible data per the privacy notice
        </p>
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Server-verified progress</h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left dark:border-slate-700 dark:bg-slate-800/50">
                <th className="px-3 py-2">Lesson</th>
                <th className="px-3 py-2 text-right">Graded attempts</th>
                <th className="px-3 py-2 text-right">Correct</th>
                <th className="px-3 py-2">First activity</th>
              </tr>
            </thead>
            <tbody>
              {lessonRows.map((row) => (
                <tr key={row.slug} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="px-3 py-1.5">{row.title}</td>
                  <td className="px-3 py-1.5 text-right">{row.attempts || '—'}</td>
                  <td className="px-3 py-1.5 text-right">{row.correct || '—'}</td>
                  <td className="px-3 py-1.5 text-slate-500">{row.firstAt ? row.firstAt.toISOString().slice(0, 10) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Attempt history</h2>
        <div className="max-h-80 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-slate-50 dark:bg-slate-800">
              <tr className="text-left">
                <th className="px-3 py-2">When</th>
                <th className="px-3 py-2">Lesson</th>
                <th className="px-3 py-2">Kind</th>
                <th className="px-3 py-2">Ref</th>
                <th className="px-3 py-2">Result</th>
              </tr>
            </thead>
            <tbody>
              {[...results].reverse().slice(0, 200).map((r, i) => (
                <tr key={i} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="px-3 py-1.5 text-slate-500">{r.createdAt.toISOString().slice(0, 16).replace('T', ' ')}</td>
                  <td className="px-3 py-1.5">{r.lessonSlug}</td>
                  <td className="px-3 py-1.5 capitalize">{r.kind}</td>
                  <td className="px-3 py-1.5 text-slate-500">{r.refId}</td>
                  <td className={`px-3 py-1.5 font-medium ${r.correct ? 'text-emerald-600' : 'text-red-500'}`}>
                    {r.correct ? 'correct' : 'incorrect'}
                  </td>
                </tr>
              ))}
              {results.length === 0 && (
                <tr><td colSpan={5} className="px-3 py-4 text-center text-slate-400">No graded attempts yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Synced consensus trees</h2>
        {trees.length === 0 && <p className="text-sm text-slate-400">No trees synced.</p>}
        <div className="space-y-2">
          {trees.map((t) => {
            const graph = t.graph as { nodes?: Array<{ kind: string; llmRating?: string }>; edges?: unknown[] };
            const nodes = graph?.nodes ?? [];
            const counts: Record<string, number> = {};
            for (const n of nodes) counts[n.kind] = (counts[n.kind] ?? 0) + 1;
            return (
              <div key={t.lessonSlug} className="rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-700">
                <div className="flex justify-between">
                  <span className="font-medium">{t.lessonSlug}</span>
                  <span className="text-xs text-slate-500">updated {t.syncedAt.toISOString().slice(0, 10)}</span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {nodes.length} nodes · {graph?.edges?.length ?? 0} edges ·{' '}
                  {Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ')}
                </div>
              </div>
            );
          })}
        </div>
        {progress.length > 0 && (
          <p className="mt-3 text-xs text-slate-400">
            {progress.length} client-reported progress records (untrusted localStorage backups — display only, never evidence).
          </p>
        )}
      </section>
    </div>
  );
}
