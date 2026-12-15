import React, { useEffect, useState } from 'react';
import { Check, Copy, Lightbulb, RotateCcw, Terminal } from 'lucide-react';

export interface InstallPlatformGroup {
  platform: string;
  steps: Array<{
    title: string;
    detail: string;
    copyText?: string;
    tip?: string;
  }>;
}

interface InstallWizardProps {
  projectSlug: string;
  groups: InstallPlatformGroup[];
}

export default function InstallWizard({ projectSlug, groups }: InstallWizardProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const storageKey = `aetherloka-install-${projectSlug}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setCheckedMap(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, [storageKey]);

  const toggleStep = (key: string) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetCurrentTab = () => {
    const group = groups[activeTab];
    if (!group) return;
    setCheckedMap((prev) => {
      const next = { ...prev };
      group.steps.forEach((_, idx) => {
        delete next[`${group.platform}-${idx}`];
      });
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const currentGroup = groups[activeTab];
  if (!currentGroup) return null;

  const totalSteps = currentGroup.steps.length;
  const doneSteps = currentGroup.steps.filter(
    (_, idx) => checkedMap[`${currentGroup.platform}-${idx}`]
  ).length;
  const pct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <div className="glass-panel overflow-hidden rounded-2xl">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {groups.map((grp, idx) => (
            <button
              key={grp.platform}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                idx === activeTab
                  ? 'bg-accent/15 text-accent ring-1 ring-accent/40'
                  : 'text-ink-muted hover:bg-surface-elevated hover:text-ink'
              }`}
            >
              {grp.platform}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5 font-mono text-xs">
          <span className={doneSteps === totalSteps ? 'text-emerald-400' : 'text-ink-muted'}>
            {doneSteps}/{totalSteps} selesai
          </span>
          {doneSteps > 0 && (
            <button
              type="button"
              onClick={resetCurrentTab}
              title="Ulangi checklist"
              className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-surface-elevated px-2 py-1 text-[11px] text-ink-muted transition hover:text-ink cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Slim completion line */}
      <div className="h-1 w-full bg-surface-elevated">
        <div
          className="h-full bg-gradient-to-r from-accent to-emerald-400 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Checklist Steps */}
      <ol className="divide-y divide-border-subtle p-2 sm:p-3">
        {currentGroup.steps.map((step, idx) => {
          const key = `${currentGroup.platform}-${idx}`;
          const isDone = Boolean(checkedMap[key]);
          return (
            <li key={key} className="py-3 first:pt-2 last:pb-2">
              <div className="flex items-start gap-3.5 px-2">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  onClick={() => toggleStep(key)}
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition cursor-pointer ${
                    isDone
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-400'
                      : 'border-border-subtle bg-surface-elevated text-ink-muted hover:border-accent/60 hover:text-accent'
                  }`}
                >
                  {isDone ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </button>

                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => toggleStep(key)}
                    className={`text-left text-sm font-semibold transition cursor-pointer ${
                      isDone ? 'text-ink-faint line-through' : 'text-ink hover:text-accent'
                    }`}
                  >
                    {step.title}
                  </button>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{step.detail}</p>

                  {step.copyText && (
                    <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-bg/75 px-3 py-2">
                      <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-accent">
                        <Terminal className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                        <span className="truncate">{step.copyText}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(step.copyText!, key)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border-subtle bg-surface-elevated px-2 py-1 font-mono text-[11px] text-ink-muted transition hover:border-accent/50 hover:text-ink cursor-pointer"
                      >
                        {copiedKey === key ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span className="text-emerald-400">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {step.tip && (
                    <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-accent/20 bg-accent/8 px-3 py-2 text-xs text-ink-muted">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{step.tip}</span>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {doneSteps === totalSteps && totalSteps > 0 && (
        <div className="border-t border-emerald-500/25 bg-emerald-500/10 px-5 py-3 text-center text-xs font-medium text-emerald-400">
          Semua langkah instalasi selesai dicentang — selamat menikmati!
        </div>
      )}
    </div>
  );
}
