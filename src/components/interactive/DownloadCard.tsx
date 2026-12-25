import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  DOWNLOAD_UPDATED_EVENT,
  getCachedDownloadCount,
  getProjectDownloads,
  recordProjectDownload,
} from '@/lib/downloadCounter';
import {
  Download,
  ShieldCheck,
  Copy,
  Check,
  Bug,
  Heart,
  X,
  ArrowUpRight,
  Clock,
  HardDrive,
  RefreshCw,
  FileSearch,
  AlertCircle,
  Send,
} from 'lucide-react';

interface DownloadLink {
  label: string;
  url: string;
}

interface DownloadCardProps {
  projectTitle: string;
  projectSlug: string;
  type: 'patch' | 'app';
  version: string;
  updatedDateLabel: string;
  fileSize: string;
  downloadCount: number;
  status: string;
  targetGameVersion?: string;
  patchFormat?: string;
  license?: string;
  sha256?: string;
  virusTotalUrl?: string;
  virusTotalSummary?: string;
  githubRepo?: string;
  isSample?: boolean;
  accentColor?: string;
  primaryDownload?: DownloadLink;
  mirrors: DownloadLink[];
  reportRepoUrl: string;
  supportLinks: {
    saweria?: string;
    trakteer?: string;
    kofi?: string;
  };
}

function formatNumber(n: number): string {
  return new Intl.NumberFormat('id-ID').format(n);
}

export default function DownloadCard({
  projectTitle,
  projectSlug,
  type,
  version,
  updatedDateLabel,
  fileSize,
  downloadCount,
  status,
  targetGameVersion,
  patchFormat,
  license,
  sha256,
  virusTotalUrl,
  virusTotalSummary,
  githubRepo,
  isSample = false,
  accentColor = '#22D3EE',
  primaryDownload,
  mirrors,
  reportRepoUrl,
  supportLinks,
}: DownloadCardProps) {
  const [liveVersion, setLiveVersion] = useState(version);
  const [liveDownloads, setLiveDownloads] = useState(downloadCount);
  const [downloadLoading, setDownloadLoading] = useState(!isSample);
  const [liveSynced, setLiveSynced] = useState(false);
  const [versionSynced, setVersionSynced] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const hasRecordedClickRef = useRef(false);

  // Polite Support Modal (tampil setelah klik download — tidak menahan file!)
  const [downloadModal, setDownloadModal] = useState<{ label: string; isDemo: boolean } | null>(
    null
  );

  // Lapor Typo / Bug Modal
  const [reportOpen, setReportOpen] = useState(false);
  const [reportKind, setReportKind] = useState<'typo' | 'bug' | 'link'>('typo');
  const [reportLocation, setReportLocation] = useState('');
  const [reportOriginal, setReportOriginal] = useState('');
  const [reportSuggestion, setReportSuggestion] = useState('');
  const [reportCopied, setReportCopied] = useState(false);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!downloadModal && !reportOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDownloadModal(null);
        setReportOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [downloadModal, reportOpen]);

  // Sinkronkan jumlah unduhan permanen dari server live agar tidak reset saat refresh
  useEffect(() => {
    if (isSample) {
      setDownloadLoading(false);
      return;
    }

    let active = true;
    hasRecordedClickRef.current = false;

    const cached = getCachedDownloadCount(projectSlug, downloadCount);
    if (cached !== null) {
      setLiveDownloads(cached);
      setDownloadLoading(false);
    }

    const onUpdated = (evt: Event) => {
      const detail = (evt as CustomEvent<{ slug: string; count: number }>).detail;
      if (!active || !detail || detail.slug !== projectSlug) return;
      setLiveDownloads(detail.count);
      setDownloadLoading(false);
    };

    window.addEventListener(DOWNLOAD_UPDATED_EVENT, onUpdated);

    getProjectDownloads(projectSlug, downloadCount, { forceFresh: true }).then((res) => {
      if (!active) return;
      setLiveDownloads((prev) =>
        hasRecordedClickRef.current ? Math.max(prev, res.count) : res.count
      );
      if (res.synced) setLiveSynced(true);
      setDownloadLoading(false);
    });

    return () => {
      active = false;
      window.removeEventListener(DOWNLOAD_UPDATED_EVENT, onUpdated);
    };
  }, [projectSlug, downloadCount, isSample]);

  // Optional GitHub Releases Auto-Sync (aktif otomatis untuk repo asli)
  useEffect(() => {
    if (!githubRepo || isSample || githubRepo.includes('username-github-kamu')) return;
    let active = true;

    fetch(`https://api.github.com/repos/${githubRepo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.tag_name) {
          setLiveVersion(String(data.tag_name).replace(/^v/i, ''));
          setVersionSynced(true);
        }
        if (Array.isArray(data.assets) && data.assets.length > 0) {
          const total = data.assets.reduce(
            (sum: number, a: { download_count?: number }) => sum + (a.download_count || 0),
            0
          );
          if (total > 0) {
            setLiveDownloads((prev) => Math.max(prev, total));
            setLiveSynced(true);
          }
        }
      })
      .catch(() => {
        // fallback diam-diam ke data statis dari Markdown
      });

    return () => {
      active = false;
    };
  }, [githubRepo, isSample]);

  const handleCopyHash = async () => {
    if (!sha256) return;
    try {
      await navigator.clipboard.writeText(sha256);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleRealDownloadClick = (label: string) => {
    hasRecordedClickRef.current = true;
    setDownloadLoading(false);
    setDownloadModal({ label, isDemo: false });
    void recordProjectDownload(projectSlug, downloadCount, liveDownloads).then((res) => {
      setLiveDownloads(res.count);
      if (res.synced) setLiveSynced(true);
    });
  };

  const triggerDownload = (link: DownloadLink) => {
    const isDemo = isSample || !link.url || link.url === '#' || link.url.includes('example');
    if (isDemo) {
      setDownloadModal({ label: link.label, isDemo: true });
      return;
    }
    handleRealDownloadClick(link.label);
    window.open(link.url, '_blank', 'noopener,noreferrer');
  };

  const buildReportBody = () => {
    const kindLabel =
      reportKind === 'typo'
        ? 'Typo / Perbaikan Terjemahan'
        : reportKind === 'bug'
          ? 'Bug / Error Instalasi'
          : 'Tautan Unduhan Rusak';

    return [
      `### ${kindLabel}`,
      `- **Proyek:** ${projectTitle} (\`${projectSlug}\`)`,
      `- **Versi:** v${liveVersion}`,
      `- **Lokasi / Bab / Menu:** ${reportLocation || '-'}`,
      '',
      reportKind === 'typo' ? '#### Teks Saat Ini (Salah/Kaku)' : '#### Deskripsi Masalah',
      reportOriginal || '-',
      '',
      reportKind === 'typo' ? '#### Saran Perbaikan' : '#### Langkah Reproduksi / Catatan',
      reportSuggestion || '-',
    ].join('\n');
  };

  const openGithubIssue = () => {
    const prefix = reportKind === 'typo' ? '[Typo]' : reportKind === 'bug' ? '[Bug]' : '[Link]';
    const title = encodeURIComponent(`${prefix} ${projectTitle} v${liveVersion}`);
    const body = encodeURIComponent(buildReportBody());
    const url = `${reportRepoUrl.replace(/\/$/, '')}/issues/new?title=${title}&body=${body}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const copyReportText = async () => {
    try {
      await navigator.clipboard.writeText(buildReportBody());
      setReportCopied(true);
      setTimeout(() => setReportCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const isDownloadable = Boolean(primaryDownload) && status !== 'planned';
  const shortHash = sha256 ? `${sha256.slice(0, 14)}…${sha256.slice(-8)}` : '';
  const verifyHref = sha256
    ? `/tools/verify?expected=${encodeURIComponent(sha256)}&name=${encodeURIComponent(`${projectTitle} v${liveVersion}`)}`
    : '/tools/verify';

  return (
    <>
      <div className="space-y-3.5">
        {/* Main Smart Download Card */}
        <div
          className="glass-panel relative overflow-hidden rounded-2xl p-5"
          style={{
            borderColor: `${accentColor}38`,
          }}
        >
          {/* Subtle top luminous rim */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-0.5 opacity-80"
            style={{
              background: `linear-gradient(90deg, transparent, ${accentColor}, #6366F1, transparent)`,
            }}
          />

          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-faint">
              Smart Download
            </span>
            <span
              className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold"
              style={{
                borderColor: `${accentColor}48`,
                backgroundColor: `${accentColor}16`,
                color: accentColor,
              }}
            >
              v{liveVersion}
              {versionSynced && (
                <RefreshCw className="h-2.5 w-2.5" aria-label="Tersinkron dari GitHub" />
              )}
            </span>
          </div>

          {/* Key Metadata Table */}
          <dl className="mt-4 space-y-2.5 border-y border-border-subtle py-3.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <dt className="flex items-center gap-1.5 text-ink-muted">
                <Clock className="h-3.5 w-3.5 text-ink-faint" />
                Diperbarui
              </dt>
              <dd className="font-mono font-medium text-ink">{updatedDateLabel}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="flex items-center gap-1.5 text-ink-muted">
                <HardDrive className="h-3.5 w-3.5 text-ink-faint" />
                Ukuran File
              </dt>
              <dd className="font-mono font-medium text-ink">{fileSize}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="flex items-center gap-1.5 text-ink-muted">
                <Download className="h-3.5 w-3.5 text-ink-faint" />
                Total Unduhan
              </dt>
              <dd className="inline-flex items-center gap-1.5 font-mono font-medium text-ink">
                {downloadLoading ? (
                  <span className="inline-block h-4 w-10 animate-pulse rounded bg-surface-elevated align-middle" />
                ) : (
                  <span>{formatNumber(liveDownloads)}×</span>
                )}
                {liveSynced && (
                  <span
                    className="badge-status-released rounded-full px-1.5 py-0.5 text-[9px] font-semibold leading-none"
                    title="Tersimpan live secara permanen"
                  >
                    LIVE
                  </span>
                )}
              </dd>
            </div>
            {targetGameVersion && (
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-ink-muted">Target Game</dt>
                <dd className="text-right font-mono text-[11px] font-medium text-ink">
                  {targetGameVersion}
                </dd>
              </div>
            )}
            {patchFormat && (
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-ink-muted">Format Patch</dt>
                <dd className="text-right font-mono text-[11px] text-ink">{patchFormat}</dd>
              </div>
            )}
            {license && (
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Lisensi</dt>
                <dd className="font-mono text-[11px] text-ink">{license}</dd>
              </div>
            )}
          </dl>

          {/* Download CTAs — semua paket (PC & Android/Universal) memakai gaya tombol utama yang seragam */}
          <div className="mt-4 space-y-2.5">
            {isDownloadable && primaryDownload ? (
              <>
                {[primaryDownload, ...mirrors].map((item) => {
                  const isRealUrl =
                    !isSample &&
                    Boolean(item.url) &&
                    item.url !== '#' &&
                    !item.url.includes('example');

                  return isRealUrl ? (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleRealDownloadClick(item.label)}
                      className="btn-primary w-full justify-center px-3.5 py-3 text-center text-xs leading-snug sm:text-[13px]"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => triggerDownload(item)}
                      className="btn-primary w-full justify-center px-3.5 py-3 text-center text-xs leading-snug sm:text-[13px]"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
                <p className="text-center text-[11px] text-ink-faint">
                  Tautan langsung Google Drive · Bebas iklan &amp; safelink
                </p>
              </>
            ) : (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/10 px-4 py-3 text-xs font-medium text-indigo-300">
                <AlertCircle className="h-4 w-4" />
                <span>Belum tersedia — pantau di Patch Radar</span>
              </div>
            )}
          </div>

          {/* Trust Shield Section */}
          {(virusTotalSummary || sha256) && (
            <div className="mt-4 space-y-2 rounded-xl border border-border-subtle bg-bg/65 p-3">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-trust">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Trust Shield
                </span>
                {virusTotalUrl ? (
                  <a
                    href={virusTotalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-muted transition hover:text-accent"
                  >
                    {virusTotalSummary || 'Lihat VirusTotal'}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : (
                  virusTotalSummary && (
                    <span className="font-mono text-[10px] text-ink-muted">
                      {virusTotalSummary}
                    </span>
                  )
                )}
              </div>

              {sha256 && (
                <>
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5">
                    <span className="truncate font-mono text-[10px] text-ink-muted" title={sha256}>
                      SHA-256: <span className="text-ink">{shortHash}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyHash}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-accent hover:underline cursor-pointer"
                    >
                      {copiedHash ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-400">OK</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={verifyHref}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-accent/25 bg-accent/8 px-2.5 py-1.5 text-[11px] font-medium text-accent transition hover:bg-accent/15"
                  >
                    <FileSearch className="h-3.5 w-3.5" />
                    <span>Cek keaslian file di browser →</span>
                  </a>
                </>
              )}
            </div>
          )}

          {isSample && (
            <p className="note-sample mt-3 rounded-lg px-2.5 py-1.5 text-center font-mono text-[10px]">
              Data contoh (template) — ganti URL dengan rilis aslimu
            </p>
          )}
        </div>

        {/* Action Buttons Below Card */}
        <div className="grid grid-cols-1 gap-2">
          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="btn-ghost w-full justify-between !px-4 !py-2.5 text-xs"
          >
            <span className="inline-flex items-center gap-2">
              <Bug className="h-3.5 w-3.5 text-amber-400" />
              Lapor Typo / Bug Terjemahan
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-faint" />
          </button>

          <a
            href="/request"
            className="btn-ghost w-full justify-between !px-4 !py-2.5 text-xs"
          >
            <span className="inline-flex items-center gap-2">
              <Send className="h-3.5 w-3.5 text-accent" />
              Request Game (Cara Request)
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-faint" />
          </a>

          <a
            href={supportLinks.saweria || '/about#dukung'}
            target={supportLinks.saweria ? '_blank' : undefined}
            rel={supportLinks.saweria ? 'noopener noreferrer' : undefined}
            className="pill-saweria flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold transition"
          >
            <span className="inline-flex items-center gap-2">
              <Heart className="h-3.5 w-3.5" />
              Dukung di Saweria
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
          </a>
        </div>
      </div>

      {/* Polite Support Modal ("Sedang Mengunduh...") — rendered via Portal to document.body */}
      {mounted && downloadModal && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setDownloadModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border-subtle bg-surface p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Download className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    {downloadModal.isDemo
                      ? isSample
                        ? 'Simulasi Download (Data Contoh)'
                        : 'Tautan Unduhan Segera Hadir'
                      : 'Unduhan Dimulai!'}
                  </h3>
                  <p className="text-xs text-ink-muted">
                    {projectTitle} · <span className="font-mono">v{liveVersion}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDownloadModal(null)}
                aria-label="Tutup"
                className="rounded-lg border border-border-subtle p-1.5 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {downloadModal.isDemo ? (
                isSample ? (
                  <>
                    Ini adalah <strong>tautan contoh</strong> ({downloadModal.label}). Setelah kamu
                    mengisi URL rilis aslimu di file Markdown proyek, file akan langsung terunduh
                    otomatis di tab baru tanpa iklan.
                  </>
                ) : (
                  <>
                    Tautan <strong>{downloadModal.label}</strong> sedang disiapkan dan akan segera
                    diperbarui. Pantau terus halaman ini atau dukung proyek di bawah!
                  </>
                )
              ) : (
                <>
                  File dibuka melalui <strong>{downloadModal.label}</strong>. Jangan lupa verifikasi{' '}
                  <code>SHA-256</code> dan baca panduan instalasi di bawah agar lancar.
                </>
              )}
            </p>

            {/* Optional Support Section */}
            <div className="mt-5 rounded-xl border border-border-subtle bg-surface-elevated/60 p-4">
              <p className="text-xs font-semibold text-ink">
                Suka karya ini? Semua rilis di sini 100% gratis tanpa iklan.
              </p>
              <p className="mt-1 text-[11px] text-ink-muted">
                Kamu bisa dukung secara sukarela biar semangat garap update berikutnya:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {supportLinks.saweria && (
                  <a
                    href={supportLinks.saweria}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-saweria rounded-lg px-3 py-1.5 text-xs font-medium transition"
                  >
                    Saweria ↗
                  </a>
                )}
                {supportLinks.trakteer && (
                  <a
                    href={supportLinks.trakteer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-trakteer rounded-lg px-3 py-1.5 text-xs font-medium transition"
                  >
                    Trakteer ↗
                  </a>
                )}
                {supportLinks.kofi && (
                  <a
                    href={supportLinks.kofi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-accent/35 bg-accent/12 px-3 py-1.5 text-xs font-medium text-accent hover:bg-accent/20"
                  >
                    Ko-fi ↗
                  </a>
                )}
              </div>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <a
                href="#cara-pasang"
                onClick={() => setDownloadModal(null)}
                className="btn-ghost !py-2 text-xs"
              >
                Lihat Cara Pasang
              </a>
              <button
                type="button"
                onClick={() => setDownloadModal(null)}
                className="btn-primary !py-2 text-xs"
              >
                Selesai
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Structured Typo / Bug Report Modal — rendered via Portal to document.body */}
      {mounted && reportOpen && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setReportOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-border-subtle bg-surface p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-ink">
                  Lapor Typo / Bug
                </h3>
                <p className="text-xs text-ink-muted">
                  {projectTitle} · <span className="font-mono">v{liveVersion}</span> — laporanmu
                  membantu kualitas rilis berikutnya!
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                aria-label="Tutup"
                className="rounded-lg border border-border-subtle p-1.5 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'typo', label: 'Typo / Teks' },
                  { id: 'bug', label: 'Bug / Error' },
                  { id: 'link', label: 'Link Rusak' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReportKind(tab.id as 'typo' | 'bug' | 'link')}
                    className={`rounded-lg py-2 text-xs font-medium transition cursor-pointer ${
                      reportKind === tab.id
                        ? 'bg-accent/15 text-accent ring-1 ring-accent/40'
                        : 'border border-border-subtle bg-surface-elevated text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Lokasi / Bab / Menu
                </label>
                <input
                  type="text"
                  value={reportLocation}
                  onChange={(e) => setReportLocation(e.target.value)}
                  placeholder="Contoh: Bab 2 — Dialog di Menara Kristal / Menu Pengaturan"
                  className="w-full rounded-xl border border-border-subtle bg-bg/75 px-3 py-2 text-xs text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  {reportKind === 'typo' ? 'Teks yang Salah / Terpotong' : 'Deskripsi Masalah'}
                </label>
                <textarea
                  rows={2}
                  value={reportOriginal}
                  onChange={(e) => setReportOriginal(e.target.value)}
                  placeholder={
                    reportKind === 'typo'
                      ? 'Ketik kalimat yang typo atau keluar kotak dialog...'
                      : 'Jelaskan pesan error atau kendala yang muncul...'
                  }
                  className="w-full rounded-xl border border-border-subtle bg-bg/75 px-3 py-2 text-xs text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  {reportKind === 'typo' ? 'Saran Perbaikan (Opsional)' : 'Catatan Tambahan'}
                </label>
                <textarea
                  rows={2}
                  value={reportSuggestion}
                  onChange={(e) => setReportSuggestion(e.target.value)}
                  placeholder="Tulis saran kalimat yang lebih pas atau versi OS/game kamu..."
                  className="w-full rounded-xl border border-border-subtle bg-bg/75 px-3 py-2 text-xs text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={copyReportText}
                className="btn-ghost !py-2 text-xs"
              >
                {reportCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Teks Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Salin Format</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={openGithubIssue}
                className="btn-primary !py-2 text-xs"
              >
                <span>Kirim via GitHub Issue</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
