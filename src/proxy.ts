import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifySessionToken, SESSION_COOKIE } from '@/lib/auth/jwt';

/**
 * Next.js 16 Proxy (formerly middleware). Optimistic gating only — every
 * protected API route re-checks the session server-side; this layer exists
 * so anonymous browsers get redirected instead of broken pages.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token ?? '');

  if (!session) {
    const signin = new URL('/signin', request.url);
    signin.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(signin);
  }

  if (pathname.startsWith('/admin') && session.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/profile/:path*', '/admin/:path*'],
};
