import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Gamepad2,
  AppWindow,
  BookOpen,
  Radar,
  ShieldCheck,
  Home,
  Info,
  SunMoon,
  ArrowRight,
  X,
  FolderKanban,
  Send,
} from 'lucide-react';

export interface SearchProjectItem {
  id: string;
  title: string;
  tagline: string;
  type: 'patch' | 'app';
  version: string;
  status: string;
  statusLabel: string;
  languagePair?: string;
  platforms: string[];
  tags: string[];
  href: string;
}

export interface SearchGuideItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  href: string;
}

interface CommandPaletteProps {
  projects: SearchProjectItem[];
  guides: SearchGuideItem[];
}

interface ActionEntry {
  id: string;
  group: 'karya' | 'panduan' | 'navigasi';
  label: string;
  meta: string;
  keywords: string;
  icon: 'patch' | 'app' | 'guide' | 'home' | 'catalog' | 'radar' | 'request' | 'verify' | 'about' | 'theme';
  href?: string;
  onSelect?: () => void;
}

function toggleThemeGlobal() {
  const root = document.documentElement;
  const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try {
    localStorage.setItem('aetherloka-theme', next);
  } catch {
    // ignore storage failures
  }
  window.dispatchEvent(new CustomEvent('aetherloka-theme-change', { detail: next }));
}

export default function CommandPalette({ projects, guides }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const trigger = target?.closest?.('[data-open-search]');
      if (trigger) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onOpenEvent);
    document.addEventListener('click', onDocumentClick, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onOpenEvent);
      document.removeEventListener('click', onDocumentClick, true);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const entries = useMemo<ActionEntry[]>(() => {
    const projectEntries: ActionEntry[] = projects.map((p) => ({
      id: `project-${p.id}`,
      group: 'karya',
      label: p.title,
      meta: [
        p.type === 'patch' ? 'Patch' : 'Aplikasi',
        `v${p.version}`,
        p.languagePair,
        p.statusLabel,
      ]
        .filter(Boolean)
        .join(' · '),
      keywords: `${p.title} ${p.tagline} ${p.type} ${p.platforms.join(' ')} ${p.tags.join(' ')} ${p.languagePair ?? ''} ${p.statusLabel}`.toLowerCase(),
      icon: p.type,
      href: p.href,
    }));

    const guideEntries: ActionEntry[] = guides.map((g) => ({
      id: `guide-${g.id}`,
      group: 'panduan',
      label: g.title,
      meta: `Panduan · ${g.category}`,
      keywords: `${g.title} ${g.summary} ${g.category} panduan faq cara pasang`.toLowerCase(),
      icon: 'guide',
      href: g.href,
    }));

    const navEntries: ActionEntry[] = [
      {
        id: 'nav-home',
        group: 'navigasi',
        label: 'Beranda',
        meta: 'Halaman utama',
        keywords: 'beranda home awal utama',
        icon: 'home',
        href: '/',
      },
      {
        id: 'nav-catalog',
        group: 'navigasi',
        label: 'Jelajahi Semua Katalog',
        meta: 'Filter aplikasi & patch game',
        keywords: 'katalog projects semua download daftar',
        icon: 'catalog',
        href: '/projects',
      },
      {
        id: 'nav-radar',
        group: 'navigasi',
        label: 'Buka Patch Radar',
        meta: 'Telemetri progres terjemahan live',
        keywords: 'radar progres roadmap terjemahan status',
        icon: 'radar',
        href: '/radar',
      },
      {
        id: 'nav-request',
        group: 'navigasi',
        label: 'Request Game & Cara Request',
        meta: 'Ajukan usulan game / aplikasi baru',
        keywords: 'request usul usulkan game minta terjemahan saweria cara request',
        icon: 'request',
        href: '/request',
      },
      {
        id: 'nav-verify',
        group: 'navigasi',
        label: 'Verifikasi SHA-256 File',
        meta: 'Cek keaslian & corrupt langsung di browser',
        keywords: 'cek file sha256 hash checksum verifikasi verify aman',
        icon: 'verify',
        href: '/tools/verify',
      },
      {
        id: 'nav-about',
        group: 'navigasi',
        label: 'Tentang & Dukungan',
        meta: 'Profil kreator, kontak & donasi',
        keywords: 'tentang about profil kontak donasi saweria trakteer',
        icon: 'about',
        href: '/about',
      },
      {
        id: 'action-theme',
        group: 'navigasi',
        label: 'Ganti Tema (Gelap / Terang)',
        meta: 'Obsidian Glass ↔ Soft Ceramic',
        keywords: 'tema theme dark light gelap terang mode',
        icon: 'theme',
        onSelect: () => {
          toggleThemeGlobal();
          setOpen(false);
        },
      },
    ];

    return [...projectEntries, ...guideEntries, ...navEntries];
  }, [projects, guides]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    const terms = q.split(/\s+/);
    return entries.filter((item) => terms.every((t) => item.keywords.includes(t)));
  }, [entries, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeEntry = (entry?: ActionEntry) => {
    if (!entry) return;
    if (entry.onSelect) {
      entry.onSelect();
    } else if (entry.href) {
      setOpen(false);
      window.location.href = entry.href;
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeEntry(filtered[activeIndex]);
    }
  };

  const renderIcon = (kind: ActionEntry['icon']) => {
    const cls = 'h-4 w-4 shrink-0';
    switch (kind) {
      case 'patch':
        return <Gamepad2 className={`${cls} text-accent`} />;
      case 'app':
        return <AppWindow className={`${cls} text-accent-secondary`} />;
      case 'guide':
        return <BookOpen className={`${cls} text-emerald-400`} />;
      case 'radar':
        return <Radar className={`${cls} text-accent`} />;
      case 'request':
        return <Send className={`${cls} text-accent`} />;
      case 'verify':
        return <ShieldCheck className={`${cls} text-emerald-400`} />;
      case 'catalog':
        return <FolderKanban className={`${cls} text-ink-muted`} />;
      case 'about':
        return <Info className={`${cls} text-ink-muted`} />;
      case 'theme':
        return <SunMoon className={`${cls} text-amber-400`} />;
      default:
        return <Home className={`${cls} text-ink-muted`} />;
    }
  };

  if (!open) return null;

  const groups: Array<{ key: ActionEntry['group']; title: string }> = [
    { key: 'karya', title: 'Aplikasi & Patch Game' },
    { key: 'panduan', title: 'Panduan & FAQ' },
    { key: 'navigasi', title: 'Navigasi & Aksi Cepat' },
  ];

  let runningIndex = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian cepat AetherLoka"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3.5">
          <Search className="h-4.5 w-4.5 shrink-0 text-accent" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Cari game, aplikasi, platform (Switch, PC, Android), atau menu..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Tutup pencarian"
            className="rounded-lg border border-border-subtle bg-surface-elevated p-1 text-ink-muted transition hover:text-ink cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-ink">Tidak ditemukan hasil untuk "{query}"</p>
              <p className="mt-1 text-xs text-ink-muted">
                Coba kata kunci lain seperti <span className="font-mono text-accent">Switch</span>,{' '}
                <span className="font-mono text-accent">JRPG</span>, atau{' '}
                <span className="font-mono text-accent">xdelta</span>.
              </p>
            </div>
          ) : (
            groups.map((grp) => {
              const items = filtered.filter((e) => e.group === grp.key);
              if (items.length === 0) return null;
              return (
                <div key={grp.key} className="mb-2 last:mb-0">
                  <div className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-faint">
                    {grp.title}
                  </div>
                  {items.map((item) => {
                    runningIndex += 1;
                    const idx = runningIndex;
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => executeEntry(item)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                          isActive
                            ? 'bg-surface-elevated text-ink ring-1 ring-accent/40'
                            : 'text-ink-muted hover:bg-surface-elevated/60 hover:text-ink'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg/70">
                            {renderIcon(item.icon)}
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-medium text-ink">
                              {item.label}
                            </div>
                            <div className="truncate font-mono text-[11px] text-ink-faint">
                              {item.meta}
                            </div>
                          </div>
                        </div>
                        {isActive && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-accent" />}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* Footer hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle bg-surface-elevated/50 px-4 py-2 font-mono text-[10px] text-ink-faint">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigasi</span>
            <span>↵ Buka</span>
            <span>Esc Tutup</span>
          </div>
          <span>{filtered.length} hasil</span>
        </div>
      </div>
    </div>
  );
}
