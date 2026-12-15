import { asset, cn } from '@/lib/utils';

interface ProjectCoverProps {
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
  /** Optional window-chrome bar shown above the image (used on detail pages). */
  chrome?: { path: string; badge?: string } | false;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Renders a project screenshot inside a fixed-ratio dark stage.
 * Screenshots use object-cover anchored to the top; charts and figures use object-contain so
 * labels are never cropped. Paths are passed through `asset()` for the GitHub Pages base path.
 */
export function ProjectCover({
  src,
  alt,
  fit = 'cover',
  chrome = false,
  aspectClass = 'aspect-[16/10]',
  className,
  imgClassName,
  priority = false,
}: ProjectCoverProps) {
  const image = (
    <div className={cn('relative w-full overflow-hidden bg-[#06090e]', aspectClass)}>
      <img
        src={asset(src)}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className={cn(
          'absolute inset-0 h-full w-full select-none',
          fit === 'cover'
            ? 'object-cover object-top'
            : 'object-contain p-4 pb-5 sm:p-6 sm:pb-7',
          imgClassName,
        )}
      />
    </div>
  );

  if (!chrome) {
    return <div className={cn('w-full', className)}>{image}</div>;
  }

  return (
    <figure
      className={cn(
        'overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900 shadow-card',
        className,
      )}
    >
      <div className="flex h-10 items-center gap-3 border-b border-white/[0.07] bg-ink-900 px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#fb7185]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]/70" />
        </div>
        <div className="mx-auto flex min-w-0 items-center gap-2 rounded-md border border-white/[0.06] bg-ink-950/70 px-3 py-1 font-mono text-[11px] text-slate-400">
          <span className="truncate">{chrome.path}</span>
        </div>
        {chrome.badge ? (
          <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 sm:inline">
            {chrome.badge}
          </span>
        ) : (
          <span className="w-[42px] shrink-0" aria-hidden="true" />
        )}
      </div>
      {image}
    </figure>
  );
}
