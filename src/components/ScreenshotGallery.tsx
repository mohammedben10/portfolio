'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Screenshot } from '@/data/types';
import { asset, cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Close, Expand } from '@/components/icons';

interface ScreenshotGalleryProps {
  shots: Screenshot[];
  fit?: 'cover' | 'contain';
}

/**
 * Thumbnail grid with an accessible lightbox: click a shot to open it full-size,
 * then move with the arrow keys / on-screen buttons and close with Esc or a backdrop click.
 */
export function ScreenshotGallery({ shots, fit = 'cover' }: ScreenshotGalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (direction: number) =>
      setIndex((current) =>
        current === null ? current : (current + direction + shots.length) % shots.length,
      ),
    [shots.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [index, close, step]);

  if (shots.length === 0) return null;

  const single = shots.length === 1;
  const current = index !== null ? shots[index] : null;

  return (
    <>
      <div className={cn('grid gap-5', single ? 'grid-cols-1' : 'sm:grid-cols-2')}>
        {shots.map((shot, i) => (
          <figure key={shot.src} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="relative block w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#06090e] text-left transition duration-300 hover:border-accent-cyan/35"
              aria-label={`Open screenshot ${i + 1} of ${shots.length} at full size: ${shot.alt}`}
            >
              <span className="relative block aspect-[16/10] w-full">
                <img
                  src={asset(shot.src)}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className={cn(
                    'absolute inset-0 h-full w-full select-none transition duration-500',
                    fit === 'cover'
                      ? 'object-cover object-top group-hover:scale-[1.015]'
                      : 'object-contain p-3 sm:p-5',
                  )}
                />
              </span>
              <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink-950/80 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-200 opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Expand width={13} height={13} />
                Expand
              </span>
            </button>
            <figcaption className="mt-3 flex gap-3 text-[13px] leading-relaxed text-slate-400">
              <span className="mt-px shrink-0 font-mono text-[11px] font-medium tracking-[0.12em] text-accent-cyan/80">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{shot.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot viewer: ${current.alt}`}
          className="fixed inset-0 z-[100] flex flex-col bg-ink-950/95 backdrop-blur-md"
          onClick={close}
        >
          <div
            className="flex items-center justify-between px-5 py-4 sm:px-8"
          >
            <span className="num font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
              {index! + 1} / {shots.length}
            </span>
            <button type="button" className="icon-btn" onClick={close} aria-label="Close screenshot viewer">
              <Close width={18} height={18} />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16"
            onClick={(event) => event.stopPropagation()}
          >
            {!single ? (
              <button
                type="button"
                className="icon-btn absolute left-2 z-10 sm:left-6"
                onClick={() => step(-1)}
                aria-label="Previous screenshot"
              >
                <ChevronLeft width={18} height={18} />
              </button>
            ) : null}
            <img
              src={asset(current.src)}
              alt={current.alt}
              className="max-h-full max-w-full rounded-xl border border-white/10 bg-ink-900 object-contain shadow-2xl"
            />
            {!single ? (
              <button
                type="button"
                className="icon-btn absolute right-2 z-10 sm:right-6"
                onClick={() => step(1)}
                aria-label="Next screenshot"
              >
                <ChevronRight width={18} height={18} />
              </button>
            ) : null}
          </div>

          <div
            className="px-6 pb-6 pt-4 text-center sm:pb-8"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="mx-auto max-w-3xl text-sm leading-relaxed text-slate-300">
              {current.caption}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
