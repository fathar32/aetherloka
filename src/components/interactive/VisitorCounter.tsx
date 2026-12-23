import React, { useEffect, useState } from 'react';
import { Activity, Users } from 'lucide-react';
import { loadVisitorStats, type VisitorStats } from '@/lib/visitorCounter';

interface VisitorCounterProps {
  variant: 'cards' | 'footer';
}

function fmt(n: number): string {
  return new Intl.NumberFormat('id-ID').format(n);
}

export default function VisitorCounter({ variant }: VisitorCounterProps) {
  const [stats, setStats] = useState<VisitorStats | null>(null);

  useEffect(() => {
    let alive = true;
    loadVisitorStats().then((data) => {
      if (alive) setStats(data);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (variant === 'cards') {
    const dailyText = stats ? (stats.daily === null ? '—' : fmt(stats.daily)) : null;
    const totalText = stats ? (stats.total === null ? '—' : fmt(stats.total)) : null;

    return (
      <>
        {/* Pengunjung Hari Ini (WIB) */}
        <div className="glass-panel rounded-2xl px-4 py-4 sm:px-5">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-2xl font-bold text-ink sm:text-3xl">
              {dailyText === null ? (
                <span className="inline-block h-7 w-14 animate-pulse rounded-md bg-surface-elevated align-middle" />
              ) : (
                dailyText
              )}
            </div>
            <span
              className="badge-status-released inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold"
              title="Reset otomatis setiap pukul 00:00 WIB"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              LIVE
            </span>
          </div>
          <div className="mt-1 text-xs font-semibold text-ink-muted">Pengunjung Hari Ini</div>
          <div className="mt-0.5 font-mono text-[10px] text-ink-faint">
            {stats ? `WIB · ${stats.dateLabel}` : 'Reset 00:00 WIB'}
          </div>
        </div>

        {/* Total Pengunjung */}
        <div className="glass-panel rounded-2xl px-4 py-4 sm:px-5">
          <div className="flex items-center justify-between gap-2">
            <div className="font-mono text-2xl font-bold text-ink sm:text-3xl">
              {totalText === null ? (
                <span className="inline-block h-7 w-16 animate-pulse rounded-md bg-surface-elevated align-middle" />
              ) : (
                totalText
              )}
            </div>
            <Users className="h-4 w-4 text-accent opacity-80" aria-hidden="true" />
          </div>
          <div className="mt-1 text-xs font-semibold text-ink-muted">Total Pengunjung</div>
          <div className="mt-0.5 font-mono text-[10px] text-ink-faint">
            Akumulasi AetherLoka
          </div>
        </div>
      </>
    );
  }

  // Variant: footer (compact telemetry pill visible across all pages)
  return (
    <div
      className="inline-flex flex-wrap items-center gap-2.5 rounded-xl border border-border-subtle bg-bg/65 px-3 py-1.5 font-mono text-[11px] text-ink-muted"
      title={stats ? `Statistik live (${stats.dateLabel}, WIB)` : 'Statistik pengunjung live'}
    >
      <span className="inline-flex items-center gap-1.5 text-accent">
        <Activity className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-[10px] font-semibold uppercase tracking-wider">Pengunjung</span>
      </span>
      <span className="text-border-strong">|</span>
      <span>
        Hari ini:{' '}
        <strong className="text-ink">
          {stats ? (stats.daily === null ? '—' : fmt(stats.daily)) : '…'}
        </strong>
      </span>
      <span className="text-ink-faint">·</span>
      <span>
        Total:{' '}
        <strong className="text-ink">
          {stats ? (stats.total === null ? '—' : fmt(stats.total)) : '…'}
        </strong>
      </span>
    </div>
  );
}
