import type { StatusTone } from '@/data/types';
import { cn } from '@/lib/utils';

const toneClasses: Record<StatusTone, string> = {
  success: 'border-accent-mint/30 bg-[#06130f]/95 text-accent-mint',
  progress: 'border-accent-amber/30 bg-[#151006]/95 text-accent-amber',
  local: 'border-accent-cyan/30 bg-[#06131a]/95 text-accent-cyan',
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
    <span className={cn('pill backdrop-blur-sm', toneClasses[tone], className)}>
      <span className="relative flex h-1.5 w-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
      </span>
      {label ?? toneShortLabel[tone]}
    </span>
  );
}

export function AcademicChip({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'pill border-accent-violet/30 bg-[#0f0d1f]/95 text-[#b9adff] backdrop-blur-sm',
        className,
      )}
    >
      Academic
    </span>
  );
}
