'use client';

/**
 * Client-side sync layer. Mirrors localStorage learning state to the server
 * for verified accounts. Untrusted backup only — the server never treats
 * synced state as proof of completion.
 *
 * Merge policy: newest-wins per key using moc:v1:syncmeta timestamps written
 * by this module whenever it observes a local change. Keys without a local
 * timestamp are treated as older than any server copy.
 */

const META_KEY = 'moc:v1:syncmeta';
const PROGRESS_KEY = 'crypto_course_progress';
const STORAGE_EVENT = 'moc:localstorage';
const TREE_KEY_PREFIX = 'moc:v1:tree:';
const PUSH_DEBOUNCE_MS = 1500;

type MetaMap = Record<string, number>;

function readMeta(): MetaMap {
  try {
    return JSON.parse(window.localStorage.getItem(META_KEY) || '{}') as MetaMap;
  } catch {
    return {};
  }
}

function writeMeta(meta: MetaMap): void {
  try {
    window.localStorage.setItem(META_KEY, JSON.stringify(meta));
  } catch {
    // quota/full — sync metadata is best-effort by design
  }
}

function stampKey(key: string): void {
  const meta = readMeta();
  meta[key] = Date.now();
  writeMeta(meta);
}

async function fetchSession(): Promise<{ verified: boolean } | null> {
  try {
    const res = await fetch('/api/auth/session', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    return data.user ? { verified: data.user.verified === true } : null;
  } catch {
    return null;
  }
}

function treeSlugFromKey(key: string): string | null {
  return key.startsWith(TREE_KEY_PREFIX) ? key.slice(TREE_KEY_PREFIX.length) : null;
}

/** Push one localStorage key's value to the right sync endpoint. */
async function pushKey(key: string): Promise<void> {
  const raw = window.localStorage.getItem(key);
  if (raw === null) return;
  const clientUpdatedAt = readMeta()[key] ?? Date.now();

  try {
    if (key === PROGRESS_KEY) {
      await fetch('/api/profile/sync/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state: JSON.parse(raw), clientUpdatedAt }),
      });
      return;
    }
    const slug = treeSlugFromKey(key);
    if (slug) {
      const graph = JSON.parse(raw);
      const outcomeRaw = window.localStorage.getItem(`moc:v1:outcome:${slug}`);
      await fetch('/api/profile/sync/tree', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          labSlug: slug,
          graph,
          outcome: outcomeRaw ? JSON.parse(outcomeRaw) : undefined,
          clientUpdatedAt,
        }),
      });
    }
  } catch {
    // offline/server down — local state remains authoritative on this device
  }
}

/** Merge server state into localStorage, newest-wins per key. */
async function mergeFromServer(): Promise<void> {
  let res: Response;
  try {
    res = await fetch('/api/profile/sync/state', { cache: 'no-store' });
  } catch {
    return;
  }
  if (!res.ok) return;

  const data = await res.json();
  const meta = readMeta();
  let changed = false;

  for (const record of data.progress ?? []) {
    if (record.lessonSlug !== '_course') continue;
    const serverTs = Number(record.clientUpdatedAt) || 0;
    const localRaw = window.localStorage.getItem(PROGRESS_KEY);
    const localTs = meta[PROGRESS_KEY] ?? 0;
    if (localRaw === null || serverTs > localTs) {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(record.state));
      meta[PROGRESS_KEY] = serverTs || Date.now();
      changed = true;
    }
  }

  for (const tree of data.trees ?? []) {
    const key = `${TREE_KEY_PREFIX}${tree.lessonSlug}`;
    const serverTs = Number(tree.clientUpdatedAt) || 0;
    const localRaw = window.localStorage.getItem(key);
    const localTs = meta[key] ?? 0;
    if (localRaw === null || serverTs > localTs) {
      window.localStorage.setItem(key, JSON.stringify(tree.graph));
      if (tree.outcome) {
        window.localStorage.setItem(`moc:v1:outcome:${tree.lessonSlug}`, JSON.stringify(tree.outcome));
      }
      meta[key] = serverTs || Date.now();
      changed = true;
    }
  }

  writeMeta(meta);
  if (changed) {
    // Notify the app's storage subscribers so open pages re-render.
    window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: PROGRESS_KEY }));
    window.dispatchEvent(new Event('storage_progress_change'));
  }
}

let started = false;

/** Idempotent bootstrap invoked once by the SyncManager component. */
export function startSync(): void {
  if (started || typeof window === 'undefined') return;
  started = true;

  void (async () => {
    const session = await fetchSession();
    if (!session?.verified) return;

    await mergeFromServer();

    // Stamp any pre-existing keys so future merges can compare timestamps.
    for (const key of Object.keys(window.localStorage)) {
      if (key === PROGRESS_KEY || treeSlugFromKey(key)) {
        const meta = readMeta();
        if (!(key in meta)) stampKey(key);
      }
    }

    // Initial push of whatever this device already holds.
    for (const key of Object.keys(window.localStorage)) {
      if (key === PROGRESS_KEY || treeSlugFromKey(key)) {
        void pushKey(key);
      }
    }
  })();

  // Debounced push on relevant storage mutations.
  let timer: ReturnType<typeof setTimeout> | null = null;
  let pendingKeys = new Set<string>();

  const flush = () => {
    const keys = [...pendingKeys];
    pendingKeys = new Set();
    for (const key of keys) void pushKey(key);
  };

  const onChange = (key: string | null) => {
    if (!key) return;
    if (key !== PROGRESS_KEY && !treeSlugFromKey(key)) return;
    stampKey(key);
    pendingKeys.add(key);
    if (timer) clearTimeout(timer);
    timer = setTimeout(flush, PUSH_DEBOUNCE_MS);
  };

  window.addEventListener(STORAGE_EVENT, (event) => {
    onChange((event as CustomEvent<string>).detail ?? null);
  });
  window.addEventListener('storage_progress_change', () => onChange(PROGRESS_KEY));
  window.addEventListener('storage', (event) => onChange(event.key));
}
