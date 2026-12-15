'use client';

import { useMemo, useState } from 'react';
import type { Category, Project } from '@/data/types';
import { projectFilters } from '@/data/site';
import { cn } from '@/lib/utils';
import { ProjectCard } from '@/components/ProjectCard';

interface ProjectExplorerProps {
  category: Category;
  projects: Project[];
}

/**
 * Filter pills + case-study grid for one category at a time.
 * Only projects of the given category are ever passed in, so Personal and Academic work
 * can never mix. All cards are server-rendered for the default "All" filter.
 */
export function ProjectExplorer({ category, projects }: ProjectExplorerProps) {
  const filters = projectFilters[category];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = filters[activeIndex] ?? filters[0];

  const visible = useMemo(() => {
    if (!active.slugs) return projects;
    const allowed = new Set(active.slugs);
    return projects.filter((project) => allowed.has(project.slug));
  }, [active, projects]);

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label={`Filter ${category} projects`}
      >
        {filters.map((filter, index) => {
          const count = filter.slugs
            ? projects.filter((project) => filter.slugs!.includes(project.slug)).length
            : projects.length;
          const isActive = index === activeIndex;
          return (
            <button
              key={filter.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition',
                isActive
                  ? 'border-white bg-white text-ink-950'
                  : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white',
              )}
            >
              {filter.label}
              <span
                className={cn(
                  'num font-mono text-[11px] font-medium',
                  isActive ? 'text-ink-950/60' : 'text-slate-500',
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {projects.length} {category} projects.
      </p>

      <div
        key={active.label}
        className="mt-8 grid animate-fade-up grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2"
      >
        {visible.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            featured={category === 'personal' && project.order === 1}
            index={String(project.order).padStart(2, '0')}
          />
        ))}
      </div>
    </div>
  );
}
