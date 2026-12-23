import { NextResponse } from 'next/server';
import { getLiveSession } from '@/lib/auth/session';

export const runtime = 'nodejs';

export async function GET() {
  const session = await getLiveSession();
  if (!session) {
    return NextResponse.json({ user: null }, { status: 200, headers: { 'Cache-Control': 'no-store' } });
  }
  return NextResponse.json(
    {
      user: {
        id: session.sub,
        email: session.email,
        role: session.role,
        verified: session.verified,
      },
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
