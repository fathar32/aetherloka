import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal, RotateCcw } from 'lucide-react';

export interface ComparisonItem {
  label: string;
  beforeLabel: string;
  afterLabel: string;
  before: string;
  after: string;
  caption?: string;
}

interface BeforeAfterSliderProps {
  items: ComparisonItem[];
  accentColor?: string;
}

export default function BeforeAfterSlider({
  items,
  accentColor = '#22D3EE',
}: BeforeAfterSliderProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = items[selectedIndex];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, ratio)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(10);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(90);
    }
  };

  if (!current) return null;

  return (
    <div className="glass-panel overflow-hidden rounded-2xl">
      {/* Header & Scene Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setSelectedIndex(idx);
                setPosition(50);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                idx === selectedIndex
                  ? 'bg-accent/15 text-accent ring-1 ring-accent/40'
                  : 'text-ink-muted hover:bg-surface-elevated hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-faint">
          <span className="hidden sm:inline">Geser untuk bandingkan</span>
          <button
            type="button"
            onClick={() => setPosition(50)}
            title="Reset ke tengah (50%)"
            className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-surface-elevated px-2 py-1 text-ink-muted transition hover:text-ink cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{Math.round(position)}%</span>
          </button>
        </div>
      </div>

      {/* Interactive Viewport */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Bandingkan ${current.beforeLabel} dan ${current.afterLabel}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={() => setPosition(50)}
        onKeyDown={handleKeyDown}
        className="relative aspect-video w-full select-none overflow-hidden bg-bg touch-none cursor-ew-resize"
      >
        {/* Base Layer: AFTER (Indonesian Translation — right side visible) */}
        <img
          src={current.after}
          alt={`${current.label} — ${current.afterLabel}`}
          draggable={false}
          className="pointer-events-none h-full w-full object-cover"
        />

        {/* Overlay Layer: BEFORE (Original Language — left side clipped) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={current.before}
            alt={`${current.label} — ${current.beforeLabel}`}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Corner Labels */}
        <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-md">
          {current.beforeLabel}
        </div>
        <div
          className="pointer-events-none absolute top-3 right-3 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-md"
          style={{
            backgroundColor: 'rgba(7, 9, 15, 0.72)',
            borderColor: `${accentColor}66`,
            color: accentColor,
          }}
        >
          {current.afterLabel}
        </div>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2"
          style={{
            left: `${position}%`,
            backgroundColor: accentColor,
            boxShadow: `0 0 18px ${accentColor}`,
          }}
        >
          <div
            className={`absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-[#07090F]/90 text-white shadow-xl backdrop-blur-md transition-transform ${
              isDragging ? 'scale-110' : 'scale-100'
            }`}
            style={{
              borderColor: accentColor,
              boxShadow: `0 0 24px ${accentColor}66`,
            }}
          >
            <MoveHorizontal className="h-4 w-4" style={{ color: accentColor }} />
          </div>
        </div>
      </div>

      {/* Caption */}
      {current.caption && (
        <div className="flex items-center justify-between gap-3 border-t border-border-subtle bg-surface-elevated/40 px-4 py-2.5 text-xs text-ink-muted">
          <span>{current.caption}</span>
          <span className="hidden shrink-0 font-mono text-[10px] text-ink-faint sm:inline">
            Klik 2× untuk reset
          </span>
        </div>
      )}
    </div>
  );
}
