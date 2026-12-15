import React, { useState } from 'react';
import {
  Gamepad2,
  AppWindow,
  Send,
  Copy,
  Check,
  Heart,
  ArrowUpRight,
} from 'lucide-react';

interface RequestGameFormProps {
  platforms: string[];
  repoUrl: string;
  saweriaUrl: string;
}

const LANGUAGES = [
  'Jepang (JP)',
  'Inggris (EN)',
  'Spanyol (ESP)',
  'Mandarin (CN)',
  'Korea (KR)',
  'Lainnya',
];

export default function RequestGameForm({
  platforms,
  repoUrl,
  saweriaUrl,
}: RequestGameFormProps) {
  const [kind, setKind] = useState<'patch' | 'app'>('patch');
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState(platforms[0] ?? 'PC (Windows)');
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const platformOptions = [...platforms, 'Lainnya'];

  const buildFormattedBody = () => {
    const cleanTitle = title.trim() || '(Belum diisi)';
    const cleanNotes = notes.trim() || '-';

    if (kind === 'patch') {
      return [
        '### Request Patch Terjemahan Game',
        `- **Judul Game:** ${cleanTitle}`,
        `- **Platform:** ${platform}`,
        `- **Bahasa Asli:** ${language}`,
        `- **Alasan / Catatan:** ${cleanNotes}`,
      ].join('\n');
    }

    return [
      '### Request Aplikasi Mandiri',
      `- **Nama / Ide Aplikasi:** ${cleanTitle}`,
      `- **Platform Target:** ${platform}`,
      `- **Deskripsi Singkat / Kegunaan:** ${cleanNotes}`,
    ].join('\n');
  };

  const handleGithubSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prefix = kind === 'patch' ? '[Request Game]' : '[Request App]';
    const issueTitle = encodeURIComponent(`${prefix} ${title.trim() || 'Usulan Baru'}`);
    const issueBody = encodeURIComponent(buildFormattedBody());
    const url = `${repoUrl.replace(/\/$/, '')}/issues/new?title=${issueTitle}&body=${issueBody}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedBody());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <form onSubmit={handleGithubSubmit} className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent">
            Formulir Usulan
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-ink">
            Kirim Request Game / Aplikasi
          </h2>
        </div>

        {/* Toggle Jenis */}
        <div className="inline-flex rounded-xl border border-border-subtle bg-bg/70 p-1">
          <button
            type="button"
            onClick={() => setKind('patch')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              kind === 'patch'
                ? 'bg-accent/18 text-accent ring-1 ring-accent/40'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            <span>Patch Terjemahan Game</span>
          </button>
          <button
            type="button"
            onClick={() => setKind('app')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              kind === 'app'
                ? 'bg-accent/18 text-accent ring-1 ring-accent/40'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <AppWindow className="h-3.5 w-3.5" />
            <span>Aplikasi Mandiri</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className={kind === 'patch' ? 'sm:col-span-2' : 'sm:col-span-1'}>
          <label htmlFor="req-title" className="mb-1.5 block text-xs font-semibold text-ink">
            {kind === 'patch' ? 'Judul Game' : 'Nama / Ide Aplikasi'}{' '}
            <span className="text-rose-400">*</span>
          </label>
          <input
            id="req-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              kind === 'patch'
                ? 'Contoh: Xenogears / Suikoden II / Persona 3 Portable'
                : 'Contoh: Tool konversi font RPG Maker ke WebP'
            }
            className="w-full rounded-xl border border-border-subtle bg-bg/75 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="req-platform" className="mb-1.5 block text-xs font-semibold text-ink">
            Platform
          </label>
          <select
            id="req-platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none cursor-pointer"
          >
            {platformOptions.map((plat) => (
              <option key={plat} value={plat}>
                {plat}
              </option>
            ))}
          </select>
        </div>

        {kind === 'patch' && (
          <div>
            <label htmlFor="req-lang" className="mb-1.5 block text-xs font-semibold text-ink">
              Bahasa Asli Game
            </label>
            <select
              id="req-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="req-notes" className="mb-1.5 block text-xs font-semibold text-ink">
            {kind === 'patch' ? 'Alasan Menarik Diterjemahkan / Catatan' : 'Deskripsi & Fitur yang Diinginkan'}
          </label>
          <textarea
            id="req-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              kind === 'patch'
                ? 'Ceritakan singkat kenapa game ini seru dimainkan dalam Bahasa Indonesia, atau versi/region spesifik...'
                : 'Jelaskan masalah apa yang ingin diselesaikan oleh aplikasi ini...'
            }
            className="w-full rounded-xl border border-border-subtle bg-bg/75 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Live Preview Format */}
      <div className="rounded-2xl border border-border-subtle bg-bg/65 p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-faint">
          <span>Pratinjau Format Request</span>
          <span>Siap kirim atau salin</span>
        </div>
        <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-ink-muted">
          {buildFormattedBody()}
        </pre>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button type="submit" className="btn-primary text-xs">
          <Send className="h-3.5 w-3.5" />
          <span>Kirim via GitHub Issue</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        <button type="button" onClick={handleCopy} className="btn-ghost text-xs">
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Salin Format Request</span>
            </>
          )}
        </button>

        {saweriaUrl && (
          <a
            href={saweriaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-saweria ml-auto inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition"
          >
            <Heart className="h-3.5 w-3.5" />
            <span>Dukung &amp; Request via Saweria</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </form>
  );
}
