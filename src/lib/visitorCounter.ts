export interface VisitorStats {
  daily: number | null;
  total: number | null;
  dateKey: string;
  dateLabel: string;
}

const NAMESPACE = 'aetherloka.my.id';
const API_BASE = 'https://abacus.jasoncameron.dev';
const STORAGE_DAY_KEY = 'aetherloka_counted_day_wib';
const SESSION_CACHE_KEY = 'aetherloka_visitor_cache';
const CACHE_TTL_MS = 60_000;

declare global {
  interface Window {
    __aetherlokaVisitorPromise?: Promise<VisitorStats>;
  }
}

/** Tanggal hari ini dalam WIB (Asia/Jakarta, UTC+7) format YYYY-MM-DD */
export function getWibDateInfo(): { dateKey: string; dateLabel: string } {
  const now = new Date();
  const dateKey = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);

  const dateLabel = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(now);

  return { dateKey, dateLabel };
}

async function fetchCount(mode: 'hit' | 'get', key: string): Promise<number | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(`${API_BASE}/${mode}/${NAMESPACE}/${encodeURIComponent(key)}`, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (res.status === 404) return 0;
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: unknown };
    return typeof data.value === 'number' && Number.isFinite(data.value) ? data.value : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

function readSessionCache(dateKey: string): VisitorStats | null {
  try {
    const raw = sessionStorage.getItem(SESSION_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { ts: number; stats: VisitorStats };
    if (
      parsed.stats?.dateKey === dateKey &&
      Date.now() - parsed.ts < CACHE_TTL_MS
    ) {
      return parsed.stats;
    }
  } catch {
    // ignore
  }
  return null;
}

function writeSessionCache(stats: VisitorStats): void {
  try {
    sessionStorage.setItem(
      SESSION_CACHE_KEY,
      JSON.stringify({ ts: Date.now(), stats })
    );
  } catch {
    // ignore
  }
}

/**
 * Mengambil & memperbarui statistik pengunjung (Harian WIB & Total).
 * - Deduplikasi global agar Home + Footer tidak pernah menghitung ganda.
 * - Setiap perangkat dihitung 1× per hari (reset otomatis 00:00 WIB).
 * - Di localhost/127.0.0.1 hanya membaca (read-only) agar tidak mencemari data live.
 */
export function loadVisitorStats(): Promise<VisitorStats> {
  if (typeof window === 'undefined') {
    const { dateKey, dateLabel } = getWibDateInfo();
    return Promise.resolve({ daily: null, total: null, dateKey, dateLabel });
  }

  const { dateKey, dateLabel } = getWibDateInfo();
  const cached = readSessionCache(dateKey);
  if (cached) return Promise.resolve(cached);

  if (window.__aetherlokaVisitorPromise) {
    return window.__aetherlokaVisitorPromise;
  }

  const promise = (async (): Promise<VisitorStats> => {
    const host = window.location.hostname;
    const isLocal = host === 'localhost' || host === '127.0.0.1';

    let alreadyCountedToday = false;
    try {
      alreadyCountedToday = localStorage.getItem(STORAGE_DAY_KEY) === dateKey;
    } catch {
      alreadyCountedToday = false;
    }

    const shouldHit = !isLocal && !alreadyCountedToday;
    const mode: 'hit' | 'get' = shouldHit ? 'hit' : 'get';

    if (shouldHit) {
      try {
        localStorage.setItem(STORAGE_DAY_KEY, dateKey);
      } catch {
        // ignore
      }
    }

    const dailyKey = `day-${dateKey}`;
    const [dailyVal, totalVal] = await Promise.all([
      fetchCount(mode, dailyKey),
      fetchCount(mode, 'total'),
    ]);

    if (dailyVal === null && totalVal === null) {
      // Jika gagal terhubung saat hit, hapus penanda agar percobaan berikutnya tetap tercatat
      if (shouldHit) {
        try {
          localStorage.removeItem(STORAGE_DAY_KEY);
        } catch {
          // ignore
        }
      }
      return { daily: null, total: null, dateKey, dateLabel };
    }

    const totalResolved =
      totalVal !== null && dailyVal !== null ? Math.max(totalVal, dailyVal) : totalVal;

    const stats: VisitorStats = {
      daily: dailyVal,
      total: totalResolved,
      dateKey,
      dateLabel,
    };

    writeSessionCache(stats);
    return stats;
  })().finally(() => {
    // Bebaskan promise setelah selesai agar tab yang terbuka lama tetap bisa refresh setelah TTL habis
    window.__aetherlokaVisitorPromise = undefined;
  });

  window.__aetherlokaVisitorPromise = promise;
  return promise;
}
