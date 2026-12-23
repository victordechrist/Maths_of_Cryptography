import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { getLiveSession } from '@/lib/auth/session';
import { rateLimit } from '@/lib/auth/rateLimit';

export const runtime = 'nodejs';

const MAX_NODES = 500;
const MAX_EDGES = 1000;
const MAX_STRING = 4000;

const NodeSchema = z.object({
  id: z.string().min(1).max(200),
  kind: z.string().max(50).optional(),
  content: z.string().max(MAX_STRING),
  sceneId: z.string().max(200).optional(),
  createdAt: z.number().optional(),
  rating: z.string().max(50).optional(),
  status: z.string().max(50).optional(),
}).passthrough();

const EdgeSchema = z.object({
  id: z.string().max(200).optional(),
  from: z.string().max(200).optional(),
  to: z.string().max(200).optional(),
  source: z.string().max(200).optional(),
  target: z.string().max(200).optional(),
}).passthrough();

const GraphSchema = z.object({
  labSlug: z.string().min(1).max(200),
  rootId: z.string().min(1).max(200),
  nodes: z.array(NodeSchema).max(MAX_NODES),
  edges: z.array(EdgeSchema).max(MAX_EDGES),
  activePath: z.array(z.string().max(200)).max(MAX_NODES),
  prunedNodeIds: z.array(z.string().max(200)).max(MAX_NODES),
}).passthrough();

const BodySchema = z.object({
  labSlug: z.string().min(1).max(200),
  graph: GraphSchema,
  outcome: z.record(z.string(), z.unknown()).optional(),
  clientUpdatedAt: z.number().int().nonnegative().max(1e15).optional(),
});

function bodySizeOk(request: Request): boolean {
  const len = Number(request.headers.get('content-length') || 0);
  return len > 0 && len <= 512 * 1024;
}

export async function POST(request: Request) {
  const session = await getLiveSession();
  if (!session) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  if (!session.verified) return NextResponse.json({ error: 'Verify your email to enable sync.' }, { status: 403 });

  const rl = await rateLimit({ key: `sync-tree:${session.sub}`, limit: 240, windowMs: 60 * 60 * 1000, userId: session.sub });
  if (rl.limited) return NextResponse.json({ error: 'Sync rate limit reached.' }, { status: 429 });

  if (!bodySizeOk(request)) {
    return NextResponse.json({ error: 'Payload too large.' }, { status: 413 });
  }

  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: 'Invalid tree payload.' }, { status: 400 });
  }

  if (body.graph.labSlug !== body.labSlug) {
    return NextResponse.json({ error: 'labSlug mismatch.' }, { status: 400 });
  }

  await prisma.treeSync.upsert({
    where: { userId_lessonSlug: { userId: session.sub, lessonSlug: body.labSlug } },
    create: {
      userId: session.sub,
      lessonSlug: body.labSlug,
      graph: body.graph as object,
      outcome: (body.outcome ?? undefined) as object | undefined,
      clientUpdatedAt: BigInt(body.clientUpdatedAt ?? 0),
    },
    update: {
      graph: body.graph as object,
      outcome: (body.outcome ?? undefined) as object | undefined,
      clientUpdatedAt: BigInt(body.clientUpdatedAt ?? 0),
    },
  });

  return NextResponse.json({ ok: true });
}
