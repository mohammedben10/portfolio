import { cn } from '@/lib/utils';
import { ArrowDown, ArrowRight } from '@/components/icons';

interface FlowDiagramProps {
  nodes: string[];
  caption?: string;
  className?: string;
}

/**
 * Architecture / data-flow schematic built from plain HTML so it stays crisp, responsive and
 * readable by assistive technology. Node strings may be "Title · descriptor" — the descriptor
 * is rendered as a technical subtitle.
 *
 * Connector arrows are placed deterministically: the grid is 1 column on mobile, 2 on sm and
 * 3 on lg, so an arrow is only drawn when the next node actually sits to the right (or below).
 */
export function FlowDiagram({ nodes, caption, className }: FlowDiagramProps) {
  return (
    <figure
      className={cn('overflow-hidden rounded-lg border border-white/[0.09] bg-ink-900', className)}
    >
      <div className="px-4 py-5 sm:px-6 sm:py-7">
        <ol className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-5">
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
                className="relative rounded-md border border-white/[0.09] bg-ink-850 p-4"
              >
                <p className="break-words font-display text-[15px] font-medium leading-snug text-white">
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
                    className="absolute -bottom-3.5 left-1/2 z-10 flex h-6 w-6 -translate-x-1/2 translate-y-1/2 items-center justify-center bg-ink-900 text-accent-cyan sm:hidden"
                  >
                    <ArrowDown width={12} height={12} />
                  </span>
                ) : null}
                {arrowSm ? (
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 translate-x-1/2 items-center justify-center bg-ink-900 text-accent-cyan sm:flex lg:hidden"
                  >
                    <ArrowRight width={12} height={12} />
                  </span>
                ) : null}
                {arrowLg ? (
                  <span
                    aria-hidden="true"
                    className="absolute -right-2.5 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 translate-x-1/2 items-center justify-center bg-ink-900 text-accent-cyan lg:flex"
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
