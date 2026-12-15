import { cn } from '@/lib/utils';
import { ArrowDown, ArrowRight } from '@/components/icons';

interface FlowDiagramProps {
  nodes: string[];
  caption?: string;
  className?: string;
  /** Optional heading shown in the top-right corner of the panel. */
  label?: string;
}

/**
 * Architecture / data-flow schematic built from plain HTML so it stays crisp, responsive and
 * readable by assistive technology. Node strings may be "Title · descriptor" — the descriptor
 * is rendered as a technical subtitle.
 *
 * Connector arrows are placed deterministically: the grid is 1 column on mobile, 2 on sm and
 * 3 on lg, so an arrow is only drawn when the next node actually sits to the right (or below).
 */
export function FlowDiagram({ nodes, caption, className, label }: FlowDiagramProps) {
  return (
    <figure
      className={cn(
        'overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900/80',
        className,
      )}
    >
      <div className="relative bg-dots px-4 py-6 sm:px-6 sm:py-8">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-cyan/[0.055] via-transparent to-transparent"
          aria-hidden="true"
        />
        {label ? (
          <span className="pointer-events-none absolute right-5 top-4 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600 sm:inline">
            {label}
          </span>
        ) : null}
        <ol className="relative grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-5">
          {nodes.map((node, index) => {
            const [rawTitle, ...rest] = node.split('·').map((part) => part.trim());
            const subtitle = rest.join(' · ');
            const isLast = index === nodes.length - 1;

            // Connector visibility per breakpoint
            const arrowSm = index % 2 === 1 && !isLast; // between columns in a 2-col row
            const arrowLg = (index + 1) % 3 !== 0 && !isLast; // between columns in a 3-col row
            const arrowMobile = !isLast;

            return (
              <li
                key={`${node}-${index}`}
                className="relative rounded-xl border border-white/[0.08] bg-ink-850/95 p-4 transition duration-300 hover:border-accent-cyan/30"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-accent-cyan/90">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent-cyan/50"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 break-words font-display text-[15px] font-medium leading-snug text-white">
                  {rawTitle}
                </p>
                {subtitle ? (
                  <p className="mt-1.5 break-words font-mono text-[11.5px] leading-relaxed text-slate-400">
                    {subtitle}
                  </p>
                ) : null}

                {arrowMobile ? (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-3.5 left-1/2 z-10 flex h-6 w-6 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-ink-950 text-accent-cyan sm:hidden"
                  >
                    <ArrowDown width={12} height={12} />
                  </span>
                ) : null}
                {arrowSm ? (
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-ink-950 text-accent-cyan sm:flex lg:hidden"
                  >
                    <ArrowRight width={12} height={12} />
                  </span>
                ) : null}
                {arrowLg ? (
                  <span
                    aria-hidden="true"
                    className="absolute -right-2.5 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-ink-950 text-accent-cyan lg:flex"
                  >
                    <ArrowRight width={12} height={12} />
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
      {caption ? (
        <figcaption className="border-t border-white/[0.06] px-5 py-4 text-[13px] leading-relaxed text-slate-500">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
