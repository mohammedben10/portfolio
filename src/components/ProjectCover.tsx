import { asset, cn } from '@/lib/utils';

interface ProjectCoverProps {
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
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
  aspectClass = 'aspect-[16/10]',
  className,
  imgClassName,
  priority = false,
}: ProjectCoverProps) {
  const image = (
    <div className={cn('relative w-full overflow-hidden bg-ink-800', aspectClass)}>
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

  return (
    <figure
      className={cn('w-full overflow-hidden rounded-lg border border-white/[0.09] bg-ink-900', className)}
    >
      {image}
    </figure>
  );
}
