import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { getLiveSession, clearSessionCookie } from '@/lib/auth/session';
import { verifyPassword } from '@/lib/auth/password';

export const runtime = 'nodejs';

const BodySchema = z.object({ password: z.string().min(1).max(128) });

export async function POST(request: Request) {
  const session = await getLiveSession();
  if (!session) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }

  let password: string;
  try {
    password = BodySchema.parse(await request.json()).password;
  } catch {
    return NextResponse.json({ error: 'Password confirmation required.' }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id: session.sub } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return NextResponse.json({ error: 'Incorrect password.' }, { status: 403 });
  }

  // Cascades remove verification/reset tokens, progress, tree syncs, activity.
  await prisma.user.delete({ where: { id: user.id } });
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}
