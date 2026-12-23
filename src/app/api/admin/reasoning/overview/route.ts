import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { requireAdmin } from '@/lib/auth/admin';

// Aggregated consensus-tree shapes per lesson, across all synced students.
// Shape metrics: depth, branching factor, evidence ratio — the reasoning
// quality signal, computed from the validated synced graphs.
export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: 'forbidden' }, { status: 403 });

  const trees = await prisma.treeSync.findMany({
    select: { userId: true, lessonSlug: true, graph: true },
  });

  interface TreeNode {
    id: string;
    kind: string;
    parentId?: string | null;
    status?: string;
  }

  const perLesson = new Map<
    string,
    { trees: number; students: Set<string>; depthSum: number; branchSum: number; evidenceRatioSum: number; nodeSum: number }
  >();

  for (const t of trees) {
    const graph = t.graph as { nodes?: TreeNode[] };
    const nodes = graph?.nodes ?? [];
    if (nodes.length === 0) continue;

    // depth: longest parent chain
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const depthOf = (n: TreeNode): number => {
      let d = 0;
      let cur: TreeNode | undefined = n;
      const seen = new Set<string>();
      while (cur?.parentId && byId.has(cur.parentId) && !seen.has(cur.id)) {
        seen.add(cur.id);
        cur = byId.get(cur.parentId!);
        d += 1;
      }
      return d;
    };
    const maxDepth = Math.max(...nodes.map(depthOf));

    // branching: average children per non-leaf node
    const childCount = new Map<string, number>();
    for (const n of nodes) {
      if (n.parentId) childCount.set(n.parentId, (childCount.get(n.parentId) ?? 0) + 1);
    }
    const parents = [...childCount.values()];
    const branching = parents.length > 0 ? parents.reduce((a, b) => a + b, 0) / parents.length : 0;

    const evidence = nodes.filter((n) => n.kind === 'evidence').length;
    const evidenceRatio = evidence / nodes.length;

    if (!perLesson.has(t.lessonSlug)) {
      perLesson.set(t.lessonSlug, {
        trees: 0,
        students: new Set(),
        depthSum: 0,
        branchSum: 0,
        evidenceRatioSum: 0,
        nodeSum: 0,
      });
    }
    const agg = perLesson.get(t.lessonSlug)!;
    agg.trees += 1;
    agg.students.add(t.userId);
    agg.depthSum += maxDepth;
    agg.branchSum += branching;
    agg.evidenceRatioSum += evidenceRatio;
    agg.nodeSum += nodes.length;
  }

  const overview = [...perLesson.entries()].map(([lessonSlug, agg]) => ({
    lessonSlug,
    treeCount: agg.trees,
    studentCount: agg.students.size,
    avgDepth: Math.round((agg.depthSum / agg.trees) * 10) / 10,
    avgBranching: Math.round((agg.branchSum / agg.trees) * 100) / 100,
    avgEvidenceRatio: Math.round((agg.evidenceRatioSum / agg.trees) * 100) / 100,
    avgNodes: Math.round((agg.nodeSum / agg.trees) * 10) / 10,
  }));

  return NextResponse.json({ lessons: overview });
}
