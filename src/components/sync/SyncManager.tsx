'use client';

import { useEffect } from 'react';
import { startSync } from '@/lib/sync/client';

/** Invisible bootstrap component: starts localStorage ↔ server sync once per session. */
export function SyncManager() {
  useEffect(() => {
    startSync();
  }, []);
  return null;
}
