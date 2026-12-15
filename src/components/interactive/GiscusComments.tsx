import React, { useEffect, useRef } from 'react';
import { MessageSquare, ExternalLink } from 'lucide-react';

interface GiscusCommentsProps {
  enabled: boolean;
  repo: string;
  repoId: string;
  category: string;
  categoryId: string;
}

export default function GiscusComments({
  enabled,
  repo,
  repoId,
  category,
  categoryId,
}: GiscusCommentsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || !repoId || !categoryId || !containerRef.current) return;

    const getTheme = () =>
      document.documentElement.getAttribute('data-theme') === 'light'
        ? 'light'
        : 'transparent_dark';

    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-repo', repo);
    script.setAttribute('data-repo-id', repoId);
    script.setAttribute('data-category', category);
    script.setAttribute('data-category-id', categoryId);
    script.setAttribute('data-mapping', 'pathname');
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'top');
    script.setAttribute('data-theme', getTheme());
    script.setAttribute('data-lang', 'id');

    const el = containerRef.current;
    el.innerHTML = '';
    el.appendChild(script);

    const onThemeChange = () => {
      const iframe = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
      iframe?.contentWindow?.postMessage(
        { giscus: { setConfig: { theme: getTheme() } } },
        'https://giscus.app'
      );
    };

    window.addEventListener('aetherloka-theme-change', onThemeChange);
    return () => window.removeEventListener('aetherloka-theme-change', onThemeChange);
  }, [enabled, repo, repoId, category, categoryId]);

  if (!enabled || !repoId || !categoryId) {
    return (
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/12 text-accent">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-ink">
                Diskusi & Komentar (Giscus — Siap Aktifkan)
              </h3>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-ink-muted">
                Kolom komentar gratis berbasis <strong>GitHub Discussions</strong> (anti-spam,
                mendukung reaksi emoji, otomatis mengikuti mode gelap/terang). Aktifkan nanti setelah
                repo website diunggah ke GitHub dengan mengisi <code>repoId</code> &{' '}
                <code>categoryId</code> di <code>src/data/site.ts</code>.
              </p>
            </div>
          </div>
          <a
            href="https://giscus.app/id"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost !py-2 !px-3 text-xs shrink-0"
          >
            Setup Giscus Gratis
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl p-5">
      <div ref={containerRef} />
    </div>
  );
}
