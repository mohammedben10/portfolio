import type { Project } from '@/data/types';
import { projectTracks } from '@/data/site';
import { asset, cn } from '@/lib/utils';
import { ArrowRight, GithubIcon } from '@/components/icons';
import { ProjectCover } from '@/components/ProjectCover';
import { StatusChip } from '@/components/StatusChip';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

/**
 * The case-study link covers the card while the GitHub link remains independently clickable.
 */
export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const track = projectTracks[project.slug] ?? project.context;
  const stackLimit = featured ? 5 : 3;

  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-lg border border-white/[0.09] bg-ink-900 transition-colors hover:border-white/20',
        featured && 'md:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch',
      )}
    >
      <div className={cn('relative overflow-hidden', featured && 'lg:col-span-7')}>
        <ProjectCover
          src={project.cover ?? ''}
          alt={project.coverAlt ?? project.title}
          fit={project.coverFit ?? 'cover'}
          aspectClass={featured ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]' : 'aspect-[16/10]'}
          imgClassName="transition-transform duration-300 group-hover:scale-[1.01]"
          className={featured ? 'h-full' : undefined}
        />
      </div>

      <div className={cn('flex flex-1 flex-col p-5 sm:p-6', featured && 'lg:col-span-5 lg:p-8')}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-slate-400">
            <span>{project.category === 'personal' ? 'Personal project' : 'Academic project'}</span>
            <span aria-hidden="true">·</span>
            <span>{track}</span>
          </p>
          <StatusChip tone={project.statusTone} />
        </div>

        <h3
          className={cn(
            'mt-3 font-display font-semibold leading-[1.2] tracking-[-0.015em] text-white',
            featured ? 'text-2xl sm:text-[1.85rem]' : 'text-[1.3rem]',
          )}
        >
          <a
            href={asset(`/projects/${project.slug}/`)}
            className="rounded-md after:absolute after:inset-0 after:z-10 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-accent-cyan"
          >
            {project.cardTitle}
          </a>
        </h3>

        <p
          className={cn(
            'mt-3 text-sm leading-relaxed text-slate-400',
            featured ? 'sm:text-[15px] sm:leading-[1.7]' : 'line-clamp-3',
          )}
        >
          {project.tagline}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, stackLimit).map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
          {project.stack.length > stackLimit ? (
            <span className="chip border-dashed text-slate-400">
              +{project.stack.length - stackLimit}
            </span>
          ) : null}
        </div>

        <div
          className={cn(
            'mt-auto flex items-center justify-between gap-3 pt-6',
            featured && 'lg:pt-8',
          )}
        >
          <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-accent-cyan">
            Read case study
            <ArrowRight width={15} height={15} />
          </span>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-20 inline-flex items-center gap-1.5 rounded-md border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
            aria-label={`${project.title} — source code on GitHub (opens in a new tab)`}
          >
            <GithubIcon width={14} height={14} />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
