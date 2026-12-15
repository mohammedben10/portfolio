import { cn } from '@/lib/utils';

/** Brand mark: an "M" monogram with a data-node dot, used in the nav, footer and 404 page. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-ink-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-[22px] w-[22px]" fill="none">
        <path
          d="M13 43V22.5c0-1.4 1.7-2 2.6-1L32 40l16.4-18.5c.9-1 2.6-.4 2.6 1V43"
          stroke="#EAF2FB"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="51.5" r="3.6" fill="#5AD1FF" />
      </svg>
    </span>
  );
}
