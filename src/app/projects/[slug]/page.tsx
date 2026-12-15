import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getProject, projects } from '@/data/projects';
import type { Project } from '@/data/types';
import { site } from '@/data/site';
import { asset, cn } from '@/lib/utils';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  GithubIcon,
  Info,
  Sparkles,
  Terminal,
} from '@/components/icons';
import { StatusChip } from '@/components/StatusChip';
import { ProjectCover } from '@/components/ProjectCover';
import { FlowDiagram } from '@/components/FlowDiagram';
import { ScreenshotGallery } from '@/components/ScreenshotGallery';
import { CopyButton } from '@/components/CopyButton';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const path = `/projects/${project.slug}/`;
  const image = project.cover ?? '/og.png';
  const ogTitle = `${project.title} · Mohammed Benkharraz`;

  return {
    title: project.title,
    description: project.tagline,
    keywords: [...project.keywords, 'Mohammed Benkharraz'],
    alternates: { canonical: asset(path) },
    openGraph: {
      type: 'article',
      url: asset(path),
      title: ogTitle,
      description: project.tagline,
      images: [
        {
          url: asset(image),
          alt: project.coverAlt ?? project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: project.tagline,
      images: [asset(image)],
    },
  };
}

function DetailSection({
  id,
  index,
  title,
  lead,
  children,
}: {
  id?: string;
  index: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-white/[0.07] pt-10 sm:pt-12">
      <div className="flex items-baseline gap-3">
        <span className="num font-mono text-[11px] font-medium tracking-[0.18em] text-accent-cyan/80">
          {index}
        </span>
        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-[1.75rem]">
          {title}
        </h2>
      </div>
      {lead ? (
        <p className="mt-3 max-w-3xl text-[15px] leading-[1.75] text-slate-400">{lead}</p>
      ) : null}
      <div className="mt-6 sm:mt-7">{children}</div>
    </section>
  );
}

function OverviewCards({ project }: { project: Project }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="surface p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent-rose/25 bg-accent-rose/[0.07] text-accent-rose">
            <AlertTriangle width={17} height={17} />
          </span>
          <h3 className="font-display text-[17px] font-semibold text-white">The problem</h3>
        </div>
        <p className="mt-4 text-[14.5px] leading-[1.8] text-slate-400">{project.problem}</p>
      </div>
      <div className="surface border-accent-cyan/[0.16] bg-gradient-to-b from-accent-cyan/[0.055] to-transparent p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent-cyan/25 bg-accent-cyan/[0.08] text-accent-cyan">
            <Sparkles width={17} height={17} />
          </span>
          <h3 className="font-display text-[17px] font-semibold text-white">The solution</h3>
        </div>
        <p className="mt-4 text-[14.5px] leading-[1.8] text-slate-300">{project.solution}</p>
      </div>
    </div>
  );
}

function ResultTableBlock({
  table,
}: {
  table: NonNullable<Project['results']['table']>;
}) {
  return (
    <div className="mt-8">
      <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-ink-900/70">
        <table className="w-full min-w-[620px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-white/[0.08] bg-ink-900">
              {table.headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="whitespace-nowrap px-4 py-3.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-slate-400"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr
                key={row.join('|')}
                className={cn(
                  'border-t border-white/[0.06] align-top',
                  rowIndex % 2 === 1 && 'bg-white/[0.018]',
                )}
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={`${rowIndex}-${cellIndex}`}
                    className={cn(
                      'num px-4 py-3.5 leading-relaxed',
                      cellIndex === 0 ? 'font-medium text-slate-100' : 'text-slate-300',
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.caption ? (
        <p className="mt-3 text-[12.5px] leading-relaxed text-slate-500">{table.caption}</p>
      ) : null}
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    // Unreachable with dynamicParams = false, kept as a type-safe guard.
    return null;
  }

  const isPersonal = project.category === 'personal';
  const categoryLabel = isPersonal ? 'Personal project' : 'Academic project';
  const backHref = asset(isPersonal ? '/#work' : '/#academic');

  const peers = projects
    .filter((item) => item.category === project.category)
    .sort((a, b) => a.order - b.order);
  const position = peers.findIndex((item) => item.slug === project.slug);
  const previous = peers[(position - 1 + peers.length) % peers.length];
  const next = peers[(position + 1) % peers.length];

  const repoName = project.repo.split('/').pop() ?? project.repo;
  const hasScreenshots = project.screenshots.length > 0;
  const hasTable = Boolean(project.results.table);
  const hasTerminals = Boolean(project.results.terminals?.length);
  const hasLimitations = Boolean(project.limitations?.length);

  let counter = 6;
  const screenshotsIndex = hasScreenshots ? String(++counter).padStart(2, '0') : null;
  const limitationsIndex = hasLimitations ? String(++counter).padStart(2, '0') : null;
  const runIndex = String(++counter).padStart(2, '0');

  return (
    <article className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]" aria-hidden="true">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-50" />
        <div className="absolute left-1/2 top-[-180px] h-[460px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(90,209,255,0.12),transparent)] blur-2xl" />
      </div>

      <div className="container-page pb-20 sm:pb-24">
        <div className="mx-auto max-w-5xl">
          {/* ───────────────────────── Header */}
          <a
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full text-[13px] text-slate-400 transition hover:text-white"
          >
            <ArrowLeft width={15} height={15} />
            {isPersonal ? 'Personal projects' : 'Academic projects'}
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'pill',
                isPersonal
                  ? 'border-accent-cyan/30 bg-accent-cyan/[0.07] text-accent-cyan'
                  : 'border-accent-violet/30 bg-accent-violet/[0.08] text-[#b9adff]',
              )}
            >
              {categoryLabel}
            </span>
            <StatusChip tone={project.statusTone} label={project.status} className="bg-ink-900" />
            <span className="pill border-white/10 bg-white/[0.03] text-slate-400">
              {project.period}
            </span>
          </div>

          <h1 className="mt-6 font-display text-[2.25rem] font-semibold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.4rem]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-[17px] leading-[1.7] text-slate-300 sm:text-[18px]">
            {project.tagline}
          </p>

          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-3">
            <div className="bg-ink-900/90 px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Context
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-200">
                {project.context}
              </p>
            </div>
            <div className="bg-ink-900/90 px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                My role
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-200">{project.role}</p>
            </div>
            <div className="bg-ink-900/90 px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Repository
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-0 items-start gap-1.5 font-medium text-accent-cyan hover:underline"
                >
                  <GithubIcon width={14} height={14} className="mt-1 shrink-0" />
                  <span className="min-w-0 break-all font-mono text-[12px] leading-relaxed">
                    {repoName}
                  </span>
                  <ArrowUpRight width={13} height={13} className="mt-1 shrink-0" />
                </a>
              </p>
              <p className="mt-0.5 font-mono text-[11.5px] text-slate-500">
                github.com/mohammedben10
              </p>
              {project.upstream ? (
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500">
                  Fork of{' '}
                  <a
                    href={project.upstream.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/20 underline-offset-2 transition hover:text-slate-300"
                  >
                    {project.upstream.label}
                  </a>
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              className="btn-primary px-5 py-2.5"
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon width={16} height={16} />
              View source on GitHub
              <ArrowUpRight width={14} height={14} />
            </a>
            {project.live ? (
              <a
                className="btn-primary px-5 py-2.5"
                href={project.live.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.live.label}
                <ArrowUpRight width={14} height={14} />
              </a>
            ) : null}
            <a className="btn-secondary px-5 py-2.5" href="#run">
              <Terminal width={16} height={16} />
              Run it locally
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.stack.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>

          {/* ───────────────────────── Hero visual */}
          <div className="mt-10">
            {project.cover ? (
              <ProjectCover
                src={project.cover}
                alt={project.coverAlt ?? project.title}
                fit={project.coverFit ?? 'cover'}
                chrome={{
                  path: `~/projects/${project.slug}`,
                  badge: project.coverFit === 'contain' ? 'figure' : 'screenshot',
                }}
                priority
              />
            ) : project.diagram ? (
              <FlowDiagram
                nodes={project.diagram}
                label="target architecture"
                caption={project.architecture.caption}
              />
            ) : null}
          </div>

          {/* ───────────────────────── Honest deployment status */}
          {!project.live ? (
            <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-accent-cyan/20 bg-accent-cyan/[0.045] px-5 py-4">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-accent-cyan/25 bg-accent-cyan/[0.08] text-accent-cyan">
                <Info width={15} height={15} />
              </span>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent-cyan/90">
                  Not publicly hosted
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-slate-300">
                  {project.demoNote}
                </p>
              </div>
            </div>
          ) : null}

          {/* ───────────────────────── Metrics */}
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col bg-ink-900/90 px-5 py-5">
                <span className="num font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.02em] text-white">
                  {metric.value}
                </span>
                <span className="mt-1.5 text-[12px] leading-snug text-slate-500">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          {/* ───────────────────────── Body */}
          <div className="mt-16 space-y-14 sm:space-y-16">
            <DetailSection index="01" title="Overview">
              <OverviewCards project={project} />
            </DetailSection>

            <DetailSection index="02" title="Architecture" lead={project.architecture.caption}>
              <FlowDiagram
                nodes={project.architecture.nodes}
                label={isPersonal ? 'pipeline schematic' : 'system schematic'}
              />
            </DetailSection>

            <DetailSection index="03" title="Data flow">
              <ol>
                {project.dataFlow.map((step, index) => (
                  <li
                    key={step.title}
                    className="grid grid-cols-[36px_1fr] gap-4 pb-8 last:pb-0 sm:grid-cols-[40px_1fr] sm:gap-6"
                  >
                    <div className="flex flex-col items-center">
                      <span className="num grid h-9 w-9 shrink-0 place-items-center rounded-full border border-accent-cyan/30 bg-ink-900 font-mono text-[11.5px] font-medium text-accent-cyan">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {index < project.dataFlow.length - 1 ? (
                        <span
                          className="mt-2 w-px flex-1 bg-gradient-to-b from-white/10 to-white/[0.03]"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <div className="pt-1">
                      <h3 className="font-display text-[17px] font-semibold leading-snug text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-3xl text-[14.5px] leading-[1.8] text-slate-400">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </DetailSection>

            <DetailSection index="04" title="Implementation">
              <div className="space-y-8">
                {project.implementation.map((block, index) => (
                  <div
                    key={block.title}
                    className="grid gap-4 border-t border-white/[0.06] pt-7 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-8"
                  >
                    <div className="md:col-span-4">
                      <span className="num font-mono text-[11px] tracking-[0.16em] text-accent-cyan/70">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-2 font-display text-[18px] font-semibold leading-snug text-white">
                        {block.title}
                      </h3>
                    </div>
                    <ul className="space-y-3 md:col-span-8">
                      {block.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-[14.5px] leading-[1.8] text-slate-400"
                        >
                          <span
                            className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full border border-accent-cyan/60 bg-accent-cyan/20"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </DetailSection>

            <DetailSection index="05" title="Technical challenges">
              <div className="grid gap-4 md:grid-cols-2">
                {project.challenges.map((challenge) => (
                  <div key={challenge.title} className="surface flex flex-col p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent-amber/20 bg-accent-amber/[0.06] text-accent-amber">
                        <AlertTriangle width={15} height={15} />
                      </span>
                      <h3 className="pt-1 font-display text-[16.5px] font-semibold leading-snug text-white">
                        {challenge.title}
                      </h3>
                    </div>
                    <p className="mt-3.5 text-[14px] leading-[1.8] text-slate-400">
                      {challenge.body}
                    </p>
                  </div>
                ))}
              </div>
            </DetailSection>

            <DetailSection
              index="06"
              title={project.statusTone === 'success' ? 'Verified results' : 'Results & current status'}
              lead={project.results.intro}
            >
              {project.results.bullets?.length ? (
                <ul className="space-y-3.5">
                  {project.results.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-[14.5px] leading-[1.8] text-slate-300"
                    >
                      <CheckCircle
                        width={18}
                        height={18}
                        className="mt-[5px] shrink-0 text-accent-mint"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {hasTable && project.results.table ? (
                <ResultTableBlock table={project.results.table} />
              ) : null}

              {hasTerminals && project.results.terminals ? (
                <div className="mt-8 space-y-4">
                  {project.results.terminals.map((terminal) => (
                    <div
                      key={terminal.title}
                      className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#04070b]"
                    >
                      <div className="flex items-center gap-3 border-b border-white/[0.07] bg-ink-900 px-4 py-2.5">
                        <span className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-[#fb7185]/60" />
                          <span className="h-2 w-2 rounded-full bg-[#fbbf24]/60" />
                          <span className="h-2 w-2 rounded-full bg-[#34d399]/60" />
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {terminal.title}
                        </span>
                      </div>
                      <pre className="terminal border-t-0">{terminal.text}</pre>
                    </div>
                  ))}
                </div>
              ) : null}
            </DetailSection>

            {hasScreenshots && screenshotsIndex ? (
              <DetailSection
                id="screenshots"
                index={screenshotsIndex}
                title="Screenshots & figures"
                lead="Real screenshots and technical figures captured from the projects — click any image to open it full-size."
              >
                <ScreenshotGallery shots={project.screenshots} fit="contain" />
              </DetailSection>
            ) : null}

            {hasLimitations && limitationsIndex && project.limitations ? (
              <DetailSection index={limitationsIndex} title="Limitations & honest notes">
                <div className="rounded-2xl border border-accent-amber/20 bg-accent-amber/[0.04] p-5 sm:p-6">
                  <ul className="space-y-3">
                    {project.limitations.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[14.5px] leading-[1.8] text-slate-300"
                      >
                        <AlertTriangle
                          width={17}
                          height={17}
                          className="mt-[5px] shrink-0 text-accent-amber"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </DetailSection>
            ) : null}

            <DetailSection
              id="run"
              index={runIndex}
              title="Run it locally"
              lead="Nothing here is publicly hosted. These are the commands that reproduce the project on a local machine — copy any of them with one click."
            >
              <ol className="space-y-3">
                {project.run.map((step, index) => (
                  <li
                    key={step.label}
                    className="overflow-hidden rounded-xl border border-white/[0.08] bg-ink-900/80"
                  >
                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
                      <span className="flex items-center gap-3 text-[13.5px] font-medium text-slate-200">
                        <span className="num font-mono text-[11px] text-accent-cyan/80">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {step.label}
                      </span>
                      <CopyButton
                        text={step.command}
                        iconOnly
                        label={`Copy command: ${step.label}`}
                        copiedLabel="Command copied"
                      />
                    </div>
                    <pre className="overflow-x-auto whitespace-pre border-t border-white/[0.06] bg-[#04070b] px-4 py-3.5 font-mono text-[12.5px] leading-relaxed text-slate-300 sm:px-5">
                      {step.command}
                    </pre>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-[13.5px] leading-relaxed text-slate-500">
                Full setup notes, environment variables and troubleshooting live in the{' '}
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  README on GitHub
                </a>
                . Questions or feedback?{' '}
                <a href={`mailto:${site.email}`} className="link">
                  {site.email}
                </a>
              </p>
            </DetailSection>
          </div>

          {/* ───────────────────────── Prev / next within the same category */}
          <nav
            className="mt-16 grid gap-4 border-t border-white/[0.07] pt-8 sm:grid-cols-2"
            aria-label={`More ${project.category} projects`}
          >
            <a
              href={asset(`/projects/${previous.slug}/`)}
              className="surface-2 group flex flex-col p-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-ink-850"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-slate-500">
                <ArrowLeft width={13} height={13} />
                Previous {isPersonal ? 'personal' : 'academic'} project
              </span>
              <span className="mt-2.5 font-display text-[18px] font-semibold leading-snug text-white transition group-hover:text-accent-cyan">
                {previous.cardTitle}
              </span>
            </a>
            <a
              href={asset(`/projects/${next.slug}/`)}
              className="surface-2 group flex flex-col p-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-ink-850 sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-slate-500">
                Next {isPersonal ? 'personal' : 'academic'} project
                <ArrowRight width={13} height={13} />
              </span>
              <span className="mt-2.5 font-display text-[18px] font-semibold leading-snug text-white transition group-hover:text-accent-cyan">
                {next.cardTitle}
              </span>
            </a>
          </nav>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-ink-900/70 px-5 py-4">
            <p className="text-sm text-slate-400">
              Building something similar?{' '}
              <a href={asset('/#contact')} className="font-medium text-accent-cyan hover:underline">
                Let&apos;s talk
              </a>
              .
            </p>
            <a
              href={backHref}
              className="inline-flex items-center gap-1.5 text-[13px] text-slate-400 transition hover:text-white"
            >
              <ArrowLeft width={14} height={14} />
              All {isPersonal ? 'personal' : 'academic'} projects
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
