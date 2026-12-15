import {
  about,
  courseworkSkills,
  education,
  exploring,
  experience,
  heroStack,
  heroStats,
  learningSkills,
  moreRepos,
  site,
  systemLayers,
  usedSkillGroups,
} from '@/data/site';
import { academicProjects, personalProjects } from '@/data/projects';
import { asset } from '@/lib/utils';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CircleDot,
  Compass,
  Database,
  Download,
  Folder,
  GithubIcon,
  GraduationCap,
  Inbox,
  LinkedinIcon,
  Sparkles,
  Workflow,
} from '@/components/icons';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectExplorer } from '@/components/ProjectExplorer';
import { ContactSection } from '@/components/ContactSection';

const layerIcons = {
  inbox: Inbox,
  workflow: Workflow,
  database: Database,
  sparkles: Sparkles,
} as const;

function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-70" />
        <div className="absolute -top-48 left-1/2 h-[620px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(90,209,255,0.16),transparent)] blur-2xl" />
        <div className="absolute right-[-12%] top-20 h-[440px] w-[440px] rounded-full bg-[radial-gradient(closest-side,rgba(155,140,255,0.10),transparent)] blur-2xl" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-24">
          <div className="lg:col-span-7">
            <p className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-2 pr-3.5 text-[12.5px] text-slate-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-mint opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-mint" />
              </span>
              {site.availability}
            </p>

            <p className="animate-fade-up animation-delay-100 mt-8 font-mono text-[11.5px] uppercase tracking-[0.22em] text-slate-400">
              {site.name}
              <span className="mx-2 text-slate-700">/</span>
              <span className="text-accent-cyan">Data Engineering &amp; AI Engineering</span>
            </p>

            <h1 className="animate-fade-up animation-delay-200 mt-5 font-display text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.4rem]">
              Building <span className="text-[#7fdcff]">Intelligent</span>
              <br className="hidden sm:block" /> Data Systems.
            </h1>

            <p className="animate-fade-up animation-delay-300 mt-6 max-w-xl text-[16px] leading-[1.75] text-slate-400 sm:text-[17px]">
              I&apos;m <span className="font-medium text-slate-200">Mohammed Benkharraz</span>, a
              Data Engineering &amp; AI Engineering student in Agadir. I build the full path from
              raw data to dependable systems — ELT pipelines, event streaming, analytical engines,
              transactional APIs and grounded RAG applications.
            </p>

            <div className="animate-fade-up animation-delay-400 mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-primary px-6 py-3">
                Explore my work
                <ArrowDown width={16} height={16} />
              </a>
              <a
                href={asset(site.cvPath)}
                download="Mohammed_Benkharraz_CV.pdf"
                className="btn-secondary px-6 py-3"
              >
                <Download width={16} height={16} />
                Download CV
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-4 py-3"
              >
                <GithubIcon width={17} height={17} />
                GitHub
                <ArrowUpRight width={14} height={14} className="text-slate-500" />
              </a>
            </div>

            <dl className="animate-fade-up animation-delay-500 mt-10 grid grid-cols-1 gap-x-5 gap-y-3 border-t border-white/[0.06] pt-6 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="flex min-w-0 items-baseline gap-2 whitespace-nowrap">
                  <dt className="order-2 min-w-0 text-[13px] leading-snug text-slate-500">{stat.label}</dt>
                  <dd className="num order-1 shrink-0 font-display text-[1.55rem] font-semibold leading-none text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-fade-up animation-delay-300 lg:col-span-5">
            <SystemCard />
          </div>
        </div>
      </div>

      <div className="border-y border-white/[0.06] bg-ink-950/60">
        <div className="container-page flex flex-wrap items-center gap-x-7 gap-y-2.5 py-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600">
            Core stack
          </span>
          {heroStack.map((item) => (
            <span
              key={item}
              className="font-mono text-[12px] uppercase tracking-[0.14em] text-slate-400"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function SystemCard() {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-accent-cyan/[0.07] blur-2xl"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-ink-900/90 shadow-card backdrop-blur">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent-mint" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
              system.overview
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">
            how I build
          </span>
        </div>

        <div className="px-5 py-5 sm:px-6">
          <ol>
            {systemLayers.map((layer, index) => {
              const Icon = layerIcons[layer.icon];
              return (
                <li key={layer.title}>
                  <div className="flex items-start gap-3.5 px-1 py-2.5">
                    <span className="icon-tile">
                      <Icon width={17} height={17} />
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500">
                        {layer.title}
                      </p>
                      <p className="mt-1 text-[14px] font-medium leading-snug text-slate-100">
                        {layer.detail}
                      </p>
                    </div>
                  </div>
                  {index < systemLayers.length - 1 ? (
                    <div className="ml-[21px] flex h-4 items-center" aria-hidden="true">
                      <span className="h-full w-px bg-gradient-to-b from-accent-cyan/50 to-accent-cyan/10" />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] bg-ink-950/50 px-5 py-3 font-mono text-[10.5px] text-slate-500 sm:px-6">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-mint" aria-hidden="true" />7
            projects verified locally
          </span>
          <span className="num">2026-12-15</span>
        </div>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section-pad">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">About</p>
            <h2 className="mt-4 font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-4xl lg:text-[2.65rem]">
              From raw events to systems people can trust.
            </h2>
            <div className="prose-copy mt-6 space-y-4">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a className="btn-secondary px-4 py-2 text-[13px]" href="#journey">
                Experience &amp; education
                <ArrowRight width={14} height={14} />
              </a>
              <a
                className="btn-secondary px-4 py-2 text-[13px]"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedinIcon width={14} height={14} />
                LinkedIn
                <ArrowUpRight width={13} height={13} className="text-slate-500" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="surface p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="icon-tile h-8 w-8">
                  <CircleDot width={16} height={16} />
                </span>
                <h3 className="font-display text-lg font-semibold">At a glance</h3>
              </div>
              <dl className="mt-6 space-y-5">
                {about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-[14px] leading-relaxed text-slate-200">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {about.principles.map((principle, index) => (
            <div key={principle.title} className="surface-2 p-5 sm:p-6">
              <span className="num font-mono text-[11px] font-medium tracking-[0.16em] text-accent-cyan/80">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-display text-[16.5px] font-semibold">{principle.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">{principle.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="section-pad hairline bg-ink-900/40">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          title="Evidence first. Then tools."
          description="Only technologies that appear in the case studies are listed as used. Academic coursework and areas I'm still learning are kept in separate groups — no inflated claims."
        />

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/[0.07]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-ink-900/80 px-6 py-4 sm:px-7">
            <div>
              <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                Used in projects
              </h3>
              <p className="mt-0.5 text-[13px] text-slate-500">
                Backed by code, tests or committed reports in the seven verified projects.
              </p>
            </div>
            <span className="pill border-accent-mint/25 bg-accent-mint/[0.06] text-accent-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              7 verified projects
            </span>
          </div>
          <div className="grid gap-px bg-white/[0.06] md:grid-cols-2">
            {usedSkillGroups.map((group) => (
              <div key={group.title} className="bg-ink-950/80 p-6 sm:p-7">
                <h4 className="font-display text-[17px] font-semibold text-white">{group.title}</h4>
                <p className="mt-1.5 text-[13px] text-slate-500">{group.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="surface p-6 sm:p-7">
            <div className="flex items-start gap-3.5">
              <span className="icon-tile">
                <BookOpen width={17} height={17} />
              </span>
              <div>
                <h3 className="font-display text-[17px] font-semibold text-white">
                  {courseworkSkills.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
                  {courseworkSkills.blurb}
                </p>
              </div>
            </div>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {courseworkSkills.items.map((item) => (
                <li key={item} className="chip border-white/[0.06] bg-white/[0.02] text-slate-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="surface relative overflow-hidden p-6 sm:p-7">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-violet/[0.10] blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex items-start gap-3.5">
              <span className="icon-tile text-accent-violet">
                <Compass width={17} height={17} />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-[17px] font-semibold text-white">
                    {learningSkills.title}
                  </h3>
                  <span className="pill border-accent-violet/25 bg-accent-violet/[0.06] text-[#b9adff]">
                    Not claimed as experience
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
                  {learningSkills.blurb}
                </p>
              </div>
            </div>
            <ul className="relative mt-5 flex flex-wrap gap-1.5">
              {learningSkills.items.map((item) => (
                <li
                  key={item}
                  className="chip border-accent-violet/20 bg-accent-violet/[0.05] text-[#cfc7ff]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function PersonalSection() {
  return (
    <section id="work" className="section-pad">
      <div className="container-page">
        <SectionHeading
          eyebrow="Personal projects"
          title="Selected personal work"
          description="Five systems I designed and built end to end — pipeline, storage, serving and interface. Each one runs locally, ships with real screenshots and reports numbers from a verified run."
          aside={
            <a
              className="btn-secondary px-4 py-2 text-[13px]"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon width={15} height={15} />
              All repositories
              <ArrowUpRight width={13} height={13} className="text-slate-500" />
            </a>
          }
        />
        <div className="mt-10">
          <ProjectExplorer category="personal" projects={personalProjects} />
        </div>
        <p className="mt-6 flex items-start gap-2 text-[13px] leading-relaxed text-slate-500">
          <CircleDot width={14} height={14} className="mt-0.5 shrink-0 text-accent-mint" />
          Dynamic applications are not publicly hosted: each case study states how to run it
          locally and shows screenshots captured from the verified run.
        </p>
      </div>
    </section>
  );
}

function AcademicSection() {
  return (
    <section id="academic" className="section-pad hairline bg-ink-900/40">
      <div className="container-page">
        <SectionHeading
          eyebrow="Academic projects"
          title="Academic & team work"
          description="Coursework, challenge and group-research projects — kept strictly separate from personal work. Forked and in-development repositories are labelled, and every case study states exactly which part is mine."
          aside={
            <span className="pill border-accent-violet/25 bg-accent-violet/[0.06] text-[#b9adff]">
              Separate from personal projects
            </span>
          }
        />
        <div className="mt-10">
          <ProjectExplorer category="academic" projects={academicProjects} />
        </div>

        <div className="mt-16">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="icon-tile h-8 w-8">
              <Folder width={16} height={16} />
            </span>
            <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
              More on GitHub
            </h3>
            <span className="text-[13px] text-slate-500">
              — additional academic &amp; team repositories outside the case studies
            </span>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {moreRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-2 group flex flex-col p-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-ink-850"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex min-w-0 items-start gap-2 break-all font-mono text-[12.5px] font-medium leading-relaxed text-slate-100">
                    <GithubIcon width={15} height={15} className="mt-0.5 shrink-0 text-slate-500" />
                    {repo.name}
                  </span>
                  <ArrowUpRight
                    width={15}
                    height={15}
                    className="mt-0.5 shrink-0 text-slate-500 transition group-hover:text-accent-cyan"
                  />
                </div>
                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-slate-400">
                  {repo.description}
                </p>
                <span className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-500">
                  {repo.meta}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function JourneySection() {
  return (
    <section id="journey" className="section-pad">
      <div className="container-page">
        <SectionHeading
          eyebrow="Journey"
          title="Experience & education"
          description="Internships where I worked on real data flows and production web modules, and the academic path that led me to data engineering and AI."
        />

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="icon-tile">
                <Briefcase width={17} height={17} />
              </span>
              <h3 className="font-display text-xl font-semibold">Experience</h3>
            </div>
            <ol className="mt-7 space-y-9 border-l border-white/[0.08] pl-6">
              {experience.map((job) => (
                <li key={job.company} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink-950 bg-accent-cyan"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    {job.period} · {job.location}
                  </p>
                  <h4 className="mt-2 font-display text-[19px] font-semibold leading-snug text-white">
                    {job.role}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-accent-cyan/90">{job.company}</p>
                  <ul className="mt-3.5 space-y-2">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2.5 text-[14px] leading-relaxed text-slate-400"
                      >
                        <span
                          className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-slate-600"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="icon-tile text-accent-violet">
                <GraduationCap width={17} height={17} />
              </span>
              <h3 className="font-display text-xl font-semibold">Education</h3>
            </div>
            <ol className="mt-7 space-y-7 border-l border-white/[0.08] pl-6">
              {education.map((item) => (
                <li key={item.degree} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink-950 bg-accent-violet"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    {item.period}
                  </p>
                  <h4 className="mt-2 font-display text-[18px] font-semibold leading-snug text-white">
                    {item.degree}
                  </h4>
                  <p className="mt-1 text-sm text-slate-300">{item.school}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-500">{item.focus}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div id="exploring" className="mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Currently exploring</p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-[1.75rem]">
                What I&apos;m learning next
              </h3>
            </div>
            <p className="max-w-md text-[13.5px] leading-relaxed text-slate-500 sm:text-right">
              Studied through courses and unfinished local exercises — learning areas, not claimed
              professional skills.
            </p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {exploring.map((item) => (
              <div
                key={item.name}
                className="surface-2 p-5 transition duration-300 hover:border-white/[0.15] hover:bg-ink-850"
              >
                <div className="flex items-center justify-between gap-3">
                  <Compass width={17} height={17} className="text-accent-violet" />
                  <span className="pill border-accent-violet/25 bg-accent-violet/[0.06] text-[#b9adff]">
                    {item.tag}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-[17px] font-semibold text-white">
                  {item.name}
                </h4>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <PersonalSection />
      <AcademicSection />
      <JourneySection />
      <ContactSection />
    </>
  );
}
