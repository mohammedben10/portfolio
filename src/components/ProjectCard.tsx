import type { Project } from '@/data/types';
import { projectTracks } from '@/data/site';
import { asset, cn } from '@/lib/utils';
import { ArrowRight, GithubIcon } from '@/components/icons';
import { ProjectCover } from '@/components/ProjectCover';
import { AcademicChip, StatusChip } from '@/components/StatusChip';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  index: string;
}

/**
 * Case-study card. The title link stretches over the whole card (`after:absolute after:inset-0`)
 * while the GitHub button sits above it with z-20, so the two links never nest.
 */
export function ProjectCard({ project, featured = false, index }: ProjectCardProps) {
  const track = projectTracks[project.slug] ?? project.context;
  const stackLimit = featured ? 6 : 3;

  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-850/70 transition duration-300 hover:-translate-y-0.5 hover:border-white/[0.15] hover:bg-ink-850 hover:shadow-card',
        featured && 'md:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch',
      )}
    >
      <div className={cn('relative overflow-hidden', featured && 'lg:col-span-7')}>
        <ProjectCover
          src={project.cover ?? ''}
          alt={project.coverAlt ?? project.title}
          fit={project.coverFit ?? 'cover'}
          aspectClass={featured ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]' : 'aspect-[16/10]'}
          imgClassName="transition duration-700 ease-out group-hover:scale-[1.025]"
          className={featured ? 'h-full' : undefined}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-ink-950/20"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <StatusChip tone={project.statusTone} />
          {project.category === 'academic' ? <AcademicChip /> : null}
        </div>
        <span className="pointer-events-none absolute right-4 top-4 font-mono text-[11px] font-medium tracking-[0.18em] text-white/70">
          {index}
        </span>
      </div>

      <div className={cn('flex flex-1 flex-col p-5 sm:p-6', featured && 'lg:col-span-5 lg:p-8')}>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-500">
          <span className="text-accent-cyan/90">{track}</span>
          <span className="text-slate-700">/</span>
          <span>{project.category === 'personal' ? 'Personal' : 'Academic'}</span>
        </p>

        <h3
          className={cn(
            'mt-3 font-display font-semibold leading-[1.18] tracking-[-0.015em] text-white',
            featured ? 'text-2xl sm:text-[1.85rem]' : 'text-[1.3rem]',
          )}
        >
          <a
            href={asset(`/projects/${project.slug}/`)}
            className="rounded-md after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-accent-cyan"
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

        {featured ? (
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.07]">
            {project.metrics.slice(0, 4).map((metric) => (
              <div key={metric.label} className="bg-ink-900/95 px-4 py-3">
                <dt className="sr-only">{metric.label}</dt>
                <dd className="num font-display text-[1.05rem] font-semibold leading-tight text-white">
                  {metric.value}
                </dd>
                <dd className="mt-1 text-[11.5px] leading-snug text-slate-500">{metric.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}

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
            <ArrowRight
              width={15}
              height={15}
              className="transition duration-300 group-hover:translate-x-0.5"
            />
          </span>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-20 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-950/40 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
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
