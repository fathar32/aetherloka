const NAMESPACE = 'aetherloka.my.id';
const API_BASE = 'https://abacus.jasoncameron.dev';
const SESSION_CACHE_KEY = 'aetherloka_dl_cache_v1';
const LOCAL_DEV_KEY = 'aetherloka_dl_local_v1';
const CACHE_TTL_MS = 30_000;
const CLICK_COOLDOWN_MS = 2_000;
const MIN_FLOOR_MS = 8_000;

export const DOWNLOAD_UPDATED_EVENT = 'aetherloka:download-updated';

interface CacheEntry {
  value: number;
  ts: number;
  minFloorUntil?: number;
}

declare global {
  interface Window {
    __aetherlokaDlInflight?: Map<string, Promise<DownloadCountResult>>;
    __aetherlokaDlCooldown?: Record<string, number>;
  }
}

export interface DownloadCountResult {
  count: number;
  synced: boolean;
}

function toCounterKey(slug: string): string {
  const clean = slug.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  return `dl-${clean}`;
}

function isLocalHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

function readCacheMap(): Record<string, CacheEntry> {
  try {
    const raw = sessionStorage.getItem(SESSION_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, CacheEntry>) : {};
  } catch {
    return {};
  }
}

function writeCacheEntry(slug: string, value: number, minFloorMs?: number): void {
  try {
    const map = readCacheMap();
    const now = Date.now();
    const prev = map[slug];
    const existingFloor =
      prev?.minFloorUntil && prev.minFloorUntil > now ? prev.minFloorUntil : undefined;
    map[slug] = {
      value,
      ts: now,
      minFloorUntil: minFloorMs ? now + minFloorMs : existingFloor,
    };
    sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota / private mode errors
  }
}

function readLocalDevExtras(): Record<string, number> {
  try {
    const raw = localStorage.getItem(LOCAL_DEV_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function addLocalDevExtra(slug: string): number {
  const map = readLocalDevExtras();
  const next = (typeof map[slug] === 'number' ? map[slug] : 0) + 1;
  map[slug] = next;
  try {
    localStorage.setItem(LOCAL_DEV_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
  return next;
}

function dispatchDownloadUpdated(slug: string, count: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(
      new CustomEvent<{ slug: string; count: number }>(DOWNLOAD_UPDATED_EVENT, {
        detail: { slug, count },
      })
    );
  } catch {
    // ignore
  }
}

async function fetchRemoteCount(
  mode: 'get' | 'hit',
  key: string,
  options?: { keepalive?: boolean }
): Promise<number | null> {
  const url = `${API_BASE}/${mode}/${NAMESPACE}/${encodeURIComponent(key)}`;

  // Untuk mode 'hit' gunakan keepalive agar request tetap terkirim meski tab langsung ditutup/refresh
  if (options?.keepalive) {
    try {
      const res = await fetch(url, {
        method: 'GET',
        cache: 'no-store',
        keepalive: true,
      });
      if (!res.ok) return null;
      const data = (await res.json()) as { value?: unknown };
      return typeof data.value === 'number' && Number.isFinite(data.value) && data.value >= 0
        ? data.value
        : null;
    } catch {
      return null;
    }
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (res.status === 404) return 0;
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: unknown };
    return typeof data.value === 'number' && Number.isFinite(data.value) && data.value >= 0
      ? data.value
      : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

/** Membaca nilai cache sesi terakhir (tanpa network) untuk mencegah kedip ke 0 saat reload */
export function getCachedDownloadCount(slug: string, baseCount = 0): number | null {
  if (typeof window === 'undefined') return null;
  const entry = readCacheMap()[slug];
  if (!entry || typeof entry.value !== 'number') return null;
  return Math.max(baseCount, entry.value);
}

/**
 * Mengambil jumlah unduhan live dari server untuk satu proyek.
 * Secara otomatis menggabungkan angka baseline frontmatter + angka live server.
 */
export function getProjectDownloads(
  slug: string,
  baseCount = 0,
  options?: { forceFresh?: boolean }
): Promise<DownloadCountResult> {
  if (typeof window === 'undefined') {
    return Promise.resolve({ count: baseCount, synced: false });
  }

  const now = Date.now();
  const cached = readCacheMap()[slug];

  if (!options?.forceFresh && cached && now - cached.ts < CACHE_TTL_MS) {
    return Promise.resolve({
      count: Math.max(baseCount, cached.value),
      synced: true,
    });
  }

  if (!window.__aetherlokaDlInflight) {
    window.__aetherlokaDlInflight = new Map();
  }

  const inflightKey = `${slug}:${baseCount}`;
  const existing = window.__aetherlokaDlInflight.get(inflightKey);
  if (existing) return existing;

  const promise = (async (): Promise<DownloadCountResult> => {
    const remote = await fetchRemoteCount('get', toCounterKey(slug));
    const localExtra = isLocalHost() ? readLocalDevExtras()[slug] ?? 0 : 0;

    if (remote === null) {
      const fallback = cached ? Math.max(baseCount, cached.value) : baseCount + localExtra;
      return { count: fallback, synced: false };
    }

    let resolved = baseCount + remote + localExtra;
    const latestCached = readCacheMap()[slug];
    if (
      latestCached?.minFloorUntil &&
      latestCached.minFloorUntil > Date.now() &&
      latestCached.value > resolved
    ) {
      resolved = latestCached.value;
    }

    writeCacheEntry(slug, resolved);
    return { count: resolved, synced: true };
  })().finally(() => {
    window.__aetherlokaDlInflight?.delete(inflightKey);
  });

  window.__aetherlokaDlInflight.set(inflightKey, promise);
  return promise;
}

/** Mengambil jumlah unduhan live untuk banyak proyek secara paralel (Beranda & Katalog) */
export async function getBatchProjectDownloads(
  items: Array<{ slug: string; baseCount: number }>,
  options?: { forceFresh?: boolean }
): Promise<Record<string, number>> {
  const unique = new Map<string, number>();
  for (const item of items) {
    if (!unique.has(item.slug)) {
      unique.set(item.slug, item.baseCount);
    }
  }

  const entries = Array.from(unique.entries());
  const results = await Promise.all(
    entries.map(async ([slug, baseCount]) => {
      const res = await getProjectDownloads(slug, baseCount, options);
      return [slug, res.count] as const;
    })
  );

  const output: Record<string, number> = {};
  for (const [slug, count] of results) {
    output[slug] = count;
  }
  return output;
}

/**
 * Mencatat +1 unduhan secara permanen ke server live (tahan refresh & sinkron antar perangkat).
 * Memiliki cooldown 2 detik agar double-click tidak terhitung ganda.
 */
export async function recordProjectDownload(
  slug: string,
  baseCount = 0,
  currentDisplayedCount?: number
): Promise<DownloadCountResult> {
  if (typeof window === 'undefined') {
    return { count: (currentDisplayedCount ?? baseCount) + 1, synced: false };
  }

  if (!window.__aetherlokaDlCooldown) {
    window.__aetherlokaDlCooldown = {};
  }

  const now = Date.now();
  const lastHit = window.__aetherlokaDlCooldown[slug] ?? 0;
  const cached = readCacheMap()[slug];
  const currentBest = Math.max(
    baseCount,
    currentDisplayedCount ?? baseCount,
    cached?.value ?? baseCount
  );

  if (now - lastHit < CLICK_COOLDOWN_MS) {
    return { count: currentBest, synced: true };
  }
  window.__aetherlokaDlCooldown[slug] = now;

  const optimistic = currentBest + 1;
  writeCacheEntry(slug, optimistic, MIN_FLOOR_MS);
  dispatchDownloadUpdated(slug, optimistic);

  // Di localhost simpan di localStorage agar uji coba lokal tidak mencemari statistik live
  if (isLocalHost()) {
    addLocalDevExtra(slug);
    return { count: optimistic, synced: true };
  }

  const remote = await fetchRemoteCount('hit', toCounterKey(slug), { keepalive: true });
  if (remote === null) {
    return { count: optimistic, synced: false };
  }

  const confirmed = baseCount + remote;
  writeCacheEntry(slug, confirmed);
  dispatchDownloadUpdated(slug, confirmed);
  return { count: confirmed, synced: true };
}
