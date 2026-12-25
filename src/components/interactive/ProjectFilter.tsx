import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Gamepad2,
  AppWindow,
  SlidersHorizontal,
  ArrowUpRight,
  Download,
  RotateCcw,
} from 'lucide-react';
import {
  DOWNLOAD_UPDATED_EVENT,
  getBatchProjectDownloads,
  getCachedDownloadCount,
} from '@/lib/downloadCounter';

export interface CatalogProjectItem {
  id: string;
  title: string;
  tagline: string;
  type: 'patch' | 'app';
  status: 'released' | 'beta' | 'in-progress' | 'planned' | 'hiatus';
  statusLabel: string;
  statusBadgeClass: string;
  statusDotClass: string;
  version: string;
  updatedTimestamp: number;
  updatedLabel: string;
  accentColor: string;
  cover: string;
  platforms: string[];
  languagePair?: string;
  fileSize: string;
  downloadCount: number;
  overallProgress: number | null;
  tags: string[];
  isSample: boolean;
  href: string;
}

interface ProjectFilterProps {
  projects: CatalogProjectItem[];
  allPlatforms: string[];
}

export default function ProjectFilter({ projects, allPlatforms }: ProjectFilterProps) {
  const [typeFilter, setTypeFilter] = useState<'all' | 'patch' | 'app'>('all');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [langFilter, setLangFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'updated' | 'popular' | 'progress' | 'title'>('updated');
  const [query, setQuery] = useState('');
  const [liveCounts, setLiveCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('type');
    const p = params.get('platform');
    const s = params.get('status');
    const q = params.get('q');
    if (t === 'patch' || t === 'app') setTypeFilter(t);
    if (p) setPlatformFilter(p);
    if (s) setStatusFilter(s);
    if (q) setQuery(q);
  }, []);

  useEffect(() => {
    let active = true;

    const initialCached: Record<string, number> = {};
    for (const p of projects) {
      const c = getCachedDownloadCount(p.id, p.downloadCount);
      if (c !== null) initialCached[p.id] = c;
    }
    if (Object.keys(initialCached).length > 0) {
      setLiveCounts((prev) => ({ ...initialCached, ...prev }));
    }

    const onUpdated = (evt: Event) => {
      const detail = (evt as CustomEvent<{ slug: string; count: number }>).detail;
      if (!active || !detail?.slug) return;
      setLiveCounts((prev) => ({ ...prev, [detail.slug]: detail.count }));
    };

    window.addEventListener(DOWNLOAD_UPDATED_EVENT, onUpdated);

    getBatchProjectDownloads(
      projects.map((p) => ({ slug: p.id, baseCount: p.downloadCount })),
      { forceFresh: true }
    ).then((counts) => {
      if (active) setLiveCounts((prev) => ({ ...prev, ...counts }));
    });

    return () => {
      active = false;
      window.removeEventListener(DOWNLOAD_UPDATED_EVENT, onUpdated);
    };
  }, [projects]);

  const languages = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.languagePair) set.add(p.languagePair);
    });
    return Array.from(set);
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (typeFilter !== 'all' && p.type !== typeFilter) return false;
      if (platformFilter !== 'all' && !p.platforms.includes(platformFilter)) return false;
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (langFilter !== 'all' && p.languagePair !== langFilter) return false;
      if (q) {
        const hay = `${p.title} ${p.tagline} ${p.platforms.join(' ')} ${p.tags.join(' ')} ${p.languagePair ?? ''} v${p.version}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'popular') {
        const countA = liveCounts[a.id] ?? a.downloadCount;
        const countB = liveCounts[b.id] ?? b.downloadCount;
        return countB - countA;
      }
      if (sortBy === 'progress') return (b.overallProgress ?? 100) - (a.overallProgress ?? 100);
      if (sortBy === 'title') return a.title.localeCompare(b.title, 'id');
      return b.updatedTimestamp - a.updatedTimestamp;
    });
  }, [projects, liveCounts, typeFilter, platformFilter, statusFilter, langFilter, sortBy, query]);

  const activeFiltersCount =
    (typeFilter !== 'all' ? 1 : 0) +
    (platformFilter !== 'all' ? 1 : 0) +
    (statusFilter !== 'all' ? 1 : 0) +
    (langFilter !== 'all' ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const resetFilters = () => {
    setTypeFilter('all');
    setPlatformFilter('all');
    setStatusFilter('all');
    setLangFilter('all');
    setSortBy('updated');
    setQuery('');
  };

  const patchCount = projects.filter((p) => p.type === 'patch').length;
  const appCount = projects.filter((p) => p.type === 'app').length;

  return (
    <div className="space-y-6">
      {/* Filter Control Bar */}
      <div className="glass-panel rounded-2xl p-4 space-y-4">
        {/* Top Row: Type Tabs + Search */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-border-subtle bg-bg/70 p-1">
            {[
              { id: 'all', label: 'Semua', count: projects.length },
              { id: 'patch', label: 'Patch Game', count: patchCount },
              { id: 'app', label: 'Aplikasi', count: appCount },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id as 'all' | 'patch' | 'app')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  typeFilter === tab.id
                    ? 'bg-accent/18 text-accent ring-1 ring-accent/40'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.id === 'patch' && <Gamepad2 className="h-3.5 w-3.5" />}
                {tab.id === 'app' && <AppWindow className="h-3.5 w-3.5" />}
                <span>{tab.label}</span>
                <span className="rounded-md bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-ink-faint">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <div className="relative flex-1 lg:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter judul, tag, atau versi..."
              className="w-full rounded-xl border border-border-subtle bg-bg/75 py-2.5 pr-4 pl-10 text-xs text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Bottom Row: Dropdowns */}
        <div className="flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-3.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-faint">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filter:
          </span>

          <select
            aria-label="Filter platform"
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs text-ink focus:border-accent focus:outline-none cursor-pointer"
          >
            <option value="all">Semua Platform</option>
            {allPlatforms.map((plat) => (
              <option key={plat} value={plat}>
                {plat}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs text-ink focus:border-accent focus:outline-none cursor-pointer"
          >
            <option value="all">Semua Status</option>
            <option value="released">Rilis</option>
            <option value="beta">Beta</option>
            <option value="in-progress">Dikerjakan</option>
            <option value="planned">Direncanakan</option>
            <option value="hiatus">Hiatus</option>
          </select>

          {languages.length > 0 && typeFilter !== 'app' && (
            <select
              aria-label="Filter pasangan bahasa"
              value={langFilter}
              onChange={(e) => setLangFilter(e.target.value)}
              className="rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs text-ink focus:border-accent focus:outline-none cursor-pointer"
            >
              <option value="all">Semua Bahasa</option>
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          )}

          <div className="ml-auto flex items-center gap-2">
            <select
              aria-label="Urutkan karya"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'updated' | 'popular' | 'progress' | 'title')
              }
              className="rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs text-ink focus:border-accent focus:outline-none cursor-pointer"
            >
              <option value="updated">Urut: Terbaru</option>
              <option value="popular">Urut: Terpopuler</option>
              <option value="progress">Urut: Progres Tertinggi</option>
              <option value="title">Urut: Judul (A–Z)</option>
            </select>

            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-ink-muted transition hover:border-accent/50 hover:text-accent cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-ink-muted">
        <span>
          Menampilkan <strong className="font-mono text-ink">{filtered.length}</strong> dari{' '}
          <span className="font-mono">{projects.length}</span> karya
        </span>
        {platformFilter !== 'all' && (
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
            {platformFilter}
          </span>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-ink">
            Belum ada karya yang cocok dengan filter ini
          </p>
          <p className="mt-1.5 text-sm text-ink-muted">
            Coba ubah pilihan platform, status, atau hapus kata kunci pencarianmu.
          </p>
          <button type="button" onClick={resetFilters} className="btn-ghost mt-5 text-xs">
            <RotateCcw className="h-3.5 w-3.5" />
            Tampilkan Semua Karya
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="spotlight-card group flex flex-col overflow-hidden rounded-2xl"
              style={{ ['--card-accent' as string]: item.accentColor }}
            >
              {/* Cover */}
              <div className="relative aspect-video overflow-hidden border-b border-border-subtle bg-bg">
                <img
                  src={item.cover}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F]/85 via-transparent to-[#07090F]/25" />

                {/* Top badges */}
                <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-100 backdrop-blur-md">
                    {item.type === 'patch' ? (
                      <Gamepad2 className="h-3 w-3 text-cyan-300" />
                    ) : (
                      <AppWindow className="h-3 w-3 text-indigo-300" />
                    )}
                    {item.type === 'patch' ? 'Patch' : 'Aplikasi'}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold backdrop-blur-md ${item.statusBadgeClass}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${item.statusDotClass}`} />
                    {item.statusLabel}
                  </span>
                </div>

                {/* Bottom version & sample note */}
                <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-white/90">
                    v{item.version}
                    {item.languagePair ? ` · ${item.languagePair}` : ''}
                  </span>
                  {item.isSample && (
                    <span className="rounded bg-black/60 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-slate-300 backdrop-blur-sm">
                      Sample
                    </span>
                  )}
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-bold leading-snug text-ink transition group-hover:text-accent">
                    {item.title}
                  </h3>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </div>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                  {item.tagline}
                </p>

                {/* Platforms */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {item.platforms.slice(0, 3).map((plat) => (
                    <span
                      key={plat}
                      className="rounded-md border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                    >
                      {plat}
                    </span>
                  ))}
                  {item.platforms.length > 3 && (
                    <span className="rounded-md border border-border-subtle bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-ink-faint">
                      +{item.platforms.length - 3}
                    </span>
                  )}
                </div>

                {/* Progress bar (if patch) or size metadata */}
                <div className="mt-auto pt-4">
                  {item.overallProgress !== null ? (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-ink-faint">Progres Terjemahan</span>
                        <span className="font-semibold text-ink">{item.overallProgress}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
                        <div
                          className={`h-full rounded-full ${item.overallProgress < 100 ? 'progress-sheen' : ''}`}
                          style={{
                            width: `${item.overallProgress}%`,
                            background: `linear-gradient(90deg, ${item.accentColor}, #6366F1)`,
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between border-t border-border-subtle pt-3 font-mono text-[11px] text-ink-faint">
                      <span>{item.fileSize}</span>
                      <span className="inline-flex items-center gap-1 text-ink-muted">
                        <Download className="h-3 w-3" />
                        {new Intl.NumberFormat('id-ID').format(
                          liveCounts[item.id] ?? item.downloadCount
                        )}
                        ×
                      </span>
                    </div>
                  )}

                  {item.overallProgress !== null && (
                    <div className="mt-2.5 flex items-center justify-between border-t border-border-subtle pt-2.5 font-mono text-[10px] text-ink-faint">
                      <span>{item.updatedLabel}</span>
                      <span className="inline-flex items-center gap-1 text-ink-muted">
                        <Download className="h-3 w-3" />
                        {new Intl.NumberFormat('id-ID').format(
                          liveCounts[item.id] ?? item.downloadCount
                        )}
                        ×
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
