'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { UserCircle } from 'lucide-react';

interface SessionUser {
  email: string;
  verified: boolean;
  role: 'STUDENT' | 'ADMIN';
}

/** Sign-in / profile control reflecting the current session. */
export function AuthNav() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/auth/session', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        setUser(data?.user ?? null);
        setLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  async function signOut() {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/');
    router.refresh();
  }

  if (!loaded) return null;

  if (!user) {
    return (
      <Button variant="outline" size="sm" asChild>
        <Link href="/signin">Sign in</Link>
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="sm" asChild className="gap-1.5">
        <Link href="/profile" aria-label="Your profile">
          <UserCircle className="h-4 w-4" />
          <span className="hidden sm:inline max-w-32 truncate">{user.email}</span>
          {!user.verified && <span className="sr-only">(unverified)</span>}
        </Link>
      </Button>
      <Button variant="outline" size="sm" onClick={signOut}>Sign out</Button>
    </div>
  );
}
