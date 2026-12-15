import type { StatusTone } from '@/data/types';
import { cn } from '@/lib/utils';

const toneClasses: Record<StatusTone, string> = {
  success: 'border-accent-cyan/25 bg-ink-950/90 text-accent-cyan',
  progress: 'border-accent-cyan/25 bg-ink-950/90 text-accent-cyan',
  local: 'border-accent-cyan/25 bg-ink-950/90 text-accent-cyan',
};

const toneShortLabel: Record<StatusTone, string> = {
  success: 'Verified locally',
  progress: 'In development',
  local: 'Runs locally',
};

export function StatusChip({
  tone,
  label,
  className,
}: {
  tone: StatusTone;
  label?: string;
  className?: string;
}) {
  return (
    <span className={cn('pill', toneClasses[tone], className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {label ?? toneShortLabel[tone]}
    </span>
  );
}

export function AcademicChip({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'pill border-white/15 bg-ink-950/90 text-slate-200',
        className,
      )}
    >
      Academic
    </span>
  );
}
