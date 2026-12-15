import React, { useEffect, useRef, useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Upload,
  Check,
  Copy,
  FileCheck2,
  Loader2,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';

interface KnownProjectHash {
  id: string;
  title: string;
  version: string;
  sha256: string;
  fileSize: string;
}

interface Sha256VerifierProps {
  knownHashes: KnownProjectHash[];
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 2)} ${units[i]}`;
}

async function computeSha256Hex(buffer: ArrayBuffer): Promise<string> {
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export default function Sha256Verifier({ knownHashes }: Sha256VerifierProps) {
  const [expectedHash, setExpectedHash] = useState('');
  const [expectedName, setExpectedName] = useState('');
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(null);
  const [computedHash, setComputedHash] = useState('');
  const [isHashing, setIsHashing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [durationMs, setDurationMs] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const exp = params.get('expected');
    const name = params.get('name');
    if (exp) setExpectedHash(exp.trim().toLowerCase());
    if (name) setExpectedName(name);
  }, []);

  const processFile = async (file: File) => {
    setErrorMsg('');
    setComputedHash('');
    setDurationMs(null);

    if (!window.crypto?.subtle) {
      setErrorMsg(
        'Browser ini tidak mengizinkan Web Crypto API (pastikan situs dibuka melalui HTTPS atau localhost).'
      );
      return;
    }

    // Batas aman RAM browser (~1.5 GB) untuk arrayBuffer tunggal
    if (file.size > 1.5 * 1024 * 1024 * 1024) {
      setErrorMsg(
        'Ukuran file melebihi 1,5 GB. Untuk file ekstra besar, jalankan perintah PowerShell: Get-FileHash "namafile" -Algorithm SHA256'
      );
      return;
    }

    setFileInfo({ name: file.name, size: file.size });
    setIsHashing(true);
    const start = performance.now();

    try {
      const buffer = await file.arrayBuffer();
      const hex = await computeSha256Hex(buffer);
      setComputedHash(hex);
      setDurationMs(Math.round(performance.now() - start));
    } catch {
      setErrorMsg('Gagal membaca file. Coba pilih ulang atau pastikan file tidak sedang dipakai aplikasi lain.');
    } finally {
      setIsHashing(false);
    }
  };

  const runDemoVerification = async () => {
    const sampleText = 'AetherLoka Patch Sample Integrity Check v1.0 — 100% Aman & Asli!';
    const encoder = new TextEncoder();
    const bytes = encoder.encode(sampleText);
    const demoFile = new File([bytes], 'AetherLoka-Demo-Check.txt', { type: 'text/plain' });
    const hex = await computeSha256Hex(bytes.buffer);
    setExpectedName('Simulasi Demo AetherLoka');
    setExpectedHash(hex);
    await processFile(demoFile);
  };

  const normalizedExpected = expectedHash.trim().toLowerCase().replace(/\s+/g, '');
  const matchedKnown = computedHash
    ? knownHashes.find((k) => k.sha256.toLowerCase() === computedHash.toLowerCase())
    : undefined;

  const hasComparison = Boolean(computedHash && normalizedExpected);
  const isMatch = hasComparison && computedHash === normalizedExpected;

  const copyHash = async () => {
    if (!computedHash) return;
    try {
      await navigator.clipboard.writeText(computedHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Privacy banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent/25 bg-accent/8 px-4 py-3 text-xs text-ink-muted">
        <div className="flex items-center gap-2.5">
          <Lock className="h-4 w-4 shrink-0 text-accent" />
          <span>
            <strong className="text-ink">100% Lokal di Browser:</strong> File tidak pernah diunggah
            ke server mana pun. Menggunakan Web Crypto API bawaan perangkatmu (hemat kuota & privat).
          </span>
        </div>
        <button
          type="button"
          onClick={runDemoVerification}
          className="inline-flex items-center gap-1.5 rounded-lg border border-accent/40 bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-accent transition hover:bg-accent/15 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Coba Simulasi Cepat
        </button>
      </div>

      {/* Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f) processFile(f);
        }}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        className={`glass-panel group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition ${
          isDragging
            ? 'border-accent bg-accent/10 scale-[1.005]'
            : 'border-border-subtle hover:border-accent/60 hover:bg-surface-elevated/40'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) processFile(f);
          }}
        />
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-accent/12 text-accent transition group-hover:scale-105">
          {isHashing ? (
            <Loader2 className="h-7 w-7 animate-spin" />
          ) : (
            <Upload className="h-7 w-7" />
          )}
        </div>
        <p className="font-display text-lg font-semibold text-ink">
          {isHashing
            ? 'Sedang menghitung sidik jari SHA-256...'
            : 'Tarik & lepas file di sini, atau klik untuk memilih'}
        </p>
        <p className="mt-1.5 max-w-md text-xs text-ink-muted">
          Mendukung semua jenis file: <code>.zip</code>, <code>.7z</code>, <code>.exe</code>,{' '}
          <code>.xdelta</code>, <code>.bps</code>, <code>.ips</code>, <code>.apk</code>, dll.
        </p>
        {fileInfo && !isHashing && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated px-3.5 py-1.5 font-mono text-xs text-ink">
            <FileCheck2 className="h-3.5 w-3.5 text-accent" />
            <span className="max-w-[240px] truncate">{fileInfo.name}</span>
            <span className="text-ink-faint">({formatBytes(fileInfo.size)})</span>
          </div>
        )}
      </div>

      {/* Expected Hash Input + Quick Preset */}
      <div className="glass-panel rounded-2xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="expected-hash" className="text-sm font-semibold text-ink">
            Kode SHA-256 Resmi (Opsional — untuk dicocokkan)
          </label>
          {expectedName && (
            <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
              Target: {expectedName}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <input
            id="expected-hash"
            type="text"
            value={expectedHash}
            onChange={(e) => {
              setExpectedHash(e.target.value);
              setExpectedName('');
            }}
            placeholder="Tempel 64 karakter kode SHA-256 dari halaman download..."
            className="w-full rounded-xl border border-border-subtle bg-bg/75 px-3.5 py-2.5 font-mono text-xs text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
          />
          {expectedHash && (
            <button
              type="button"
              onClick={() => {
                setExpectedHash('');
                setExpectedName('');
              }}
              aria-label="Hapus kode pembanding"
              className="rounded-xl border border-border-subtle bg-surface-elevated p-2.5 text-ink-muted hover:text-ink cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Preset pills from catalog */}
        {knownHashes.length > 0 && (
          <div className="pt-1">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-ink-faint">
              Atau pilih cepat dari katalog resmi:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {knownHashes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setExpectedHash(item.sha256.toLowerCase());
                    setExpectedName(`${item.title} v${item.version}`);
                  }}
                  className="rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-xs text-ink-muted transition hover:border-accent/50 hover:text-accent cursor-pointer"
                >
                  {item.title} <span className="font-mono text-[10px] opacity-75">v{item.version}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="flex items-start gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-300">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          <p>{errorMsg}</p>
        </div>
      )}

      {/* Result Card */}
      {computedHash && (
        <div
          className={`glass-panel rounded-2xl p-5 border ${
            hasComparison
              ? isMatch
                ? 'border-emerald-500/45 bg-emerald-500/8'
                : 'border-rose-500/45 bg-rose-500/8'
              : 'border-accent/35'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              {hasComparison ? (
                isMatch ? (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/20 text-rose-400">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                )
              ) : (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <FileCheck2 className="h-5 w-5" />
                </div>
              )}

              <div>
                <h3 className="font-display text-base font-bold text-ink">
                  {hasComparison
                    ? isMatch
                      ? 'COCOK — File Asli & Tidak Corrupt!'
                      : 'TIDAK COCOK — File Berbeda atau Rusak'
                    : 'Hash SHA-256 Berhasil Dihitung'}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {hasComparison
                    ? isMatch
                      ? 'Sidik jari file identik 100% dengan rilis resmi yang dibandingkan.'
                      : 'Unduhan mungkin terputus/corrupt atau bukan versi yang sesuai. Coba unduh ulang dari link utama.'
                    : 'Tempel kode SHA-256 resmi di atas untuk membandingkan, atau salin kode ini untuk catatan rilismu.'}
                  {durationMs !== null && (
                    <span className="ml-2 font-mono text-ink-faint">({durationMs} ms)</span>
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={copyHash}
              className="btn-ghost !py-1.5 !px-3 text-xs font-mono"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Salin Hash</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-border-subtle bg-bg/80 p-3 font-mono text-xs break-all text-accent">
            {computedHash}
          </div>

          {matchedKnown && (
            <div className="mt-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-300">
              Terdeteksi otomatis di katalog resmi: <strong>{matchedKnown.title}</strong> (v
              {matchedKnown.version})
            </div>
          )}
        </div>
      )}
    </div>
  );
}
