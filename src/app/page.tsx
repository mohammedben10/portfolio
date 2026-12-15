import {
  about,
  courseworkSkills,
  education,
  exploring,
  experience,
  learningSkills,
  moreRepos,
  site,
  usedSkillGroups,
} from '@/data/site';
import { academicProjects, personalProjects } from '@/data/projects';
import { asset } from '@/lib/utils';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CircleDot,
  Compass,
  Download,
  Folder,
  GithubIcon,
  GraduationCap,
  LinkedinIcon,
} from '@/components/icons';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectExplorer } from '@/components/ProjectExplorer';
import { ContactSection } from '@/components/ContactSection';

function Hero() {
  return (
    <section className="pt-28 sm:pt-32">
      <div className="container-page">
        <div className="grid items-center gap-10 border-b border-white/[0.09] pb-14 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 lg:pb-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-200">
              <span className="h-2 w-2 rounded-full bg-accent-cyan" aria-hidden="true" />
              {site.availability}
            </p>

            <h1 className="mt-6 font-display text-[2.65rem] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.7rem]">
              Mohammed Benkharraz
            </h1>
            <p className="mt-3 text-lg font-medium text-accent-cyan sm:text-xl">
              Data Engineering &amp; AI Engineering
            </p>

            <p className="mt-6 max-w-2xl text-[16px] leading-[1.8] text-slate-300 sm:text-[17px]">
              Master&apos;s student in Data Analysis &amp; AI at Université Ibn Zohr in Agadir,
              focused on building reliable data platforms and practical AI systems. Seeking a
              2027 PFE internship.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary px-5 py-3">
                View projects
                <ArrowRight width={15} height={15} />
              </a>
              <a
                href={asset(site.cvPath)}
                download="Mohammed_Benkharraz_CV.pdf"
                className="btn-secondary px-5 py-3"
              >
                <Download width={16} height={16} />
                Download CV
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white"
              >
                <GithubIcon width={16} height={16} />
                GitHub
                <ArrowUpRight width={13} height={13} />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white"
              >
                <LinkedinIcon width={16} height={16} />
                LinkedIn
                <ArrowUpRight width={13} height={13} />
              </a>
            </div>
          </div>

          <figure className="justify-self-center lg:justify-self-end">
            <div className="overflow-hidden rounded-lg border border-white/10 bg-ink-900">
              <Image
                src={asset('/mohammed-benkharraz.jpg')}
                alt="Mohammed Benkharraz"
                width={1231}
                height={1279}
                priority
                sizes="(min-width: 1024px) 280px, 72vw"
                className="h-auto w-[min(72vw,280px)] object-cover"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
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
            <div>
              <h3 className="font-display text-lg font-semibold">At a glance</h3>
              <dl className="mt-4 divide-y divide-white/[0.09] border-y border-white/[0.09]">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="py-3.5">
                    <dt className="text-xs font-medium text-slate-500">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[14px] leading-relaxed text-slate-200">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-12 grid border-y border-white/[0.09] sm:grid-cols-3 sm:divide-x sm:divide-white/[0.09]">
          {about.principles.map((principle) => (
            <div key={principle.title} className="py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
              <h3 className="font-display text-[16.5px] font-semibold">{principle.title}</h3>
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

        <div className="mt-12 overflow-hidden border-y border-white/[0.09]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.09] py-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                Used in projects
              </h3>
              <p className="mt-0.5 text-[13px] text-slate-500">
                Technologies shown in the portfolio&apos;s project code, tests, and reports.
              </p>
            </div>
            <span className="text-sm text-slate-500">Project-based experience</span>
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

          <div className="surface p-6 sm:p-7">
            <div className="flex items-start gap-3.5">
              <span className="icon-tile text-accent-violet">
                <Compass width={17} height={17} />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-[17px] font-semibold text-white">
                    {learningSkills.title}
                  </h3>
                  <span className="pill border-white/10 bg-white/[0.025] text-slate-400">
                    Not claimed as experience
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
                  {learningSkills.blurb}
                </p>
              </div>
            </div>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {learningSkills.items.map((item) => (
                <li
                  key={item}
                  className="chip border-white/[0.06] bg-white/[0.02] text-slate-300"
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
          title="Built independently"
          description="All five personal case studies, with screenshots, implementation details, technical decisions, and locally verified results."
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
                className="surface-2 group flex flex-col p-5 transition-colors hover:border-white/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex min-w-0 items-start gap-2 break-all font-mono text-[12.5px] font-medium leading-relaxed text-slate-100">
                    <GithubIcon width={15} height={15} className="mt-0.5 shrink-0 text-slate-500" />
                    {repo.name}
                  </span>
                  <ArrowUpRight
                    width={15}
                    height={15}
                    className="mt-0.5 shrink-0 text-slate-500 transition-colors group-hover:text-accent-cyan"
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

function ProjectsSection() {
  return (
    <section id="projects" className="pt-16 sm:pt-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="All projects"
          title="Personal work and academic projects"
          description="Browse all ten detailed case studies by technical area. Personal builds and academic or team projects stay clearly separated; additional collaborations and experimental repositories are listed below."
        />
      </div>
      <PersonalSection />
      <AcademicSection />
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
                className="surface-2 p-5"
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
      <ProjectsSection />
      <JourneySection />
      <ContactSection />
    </>
  );
}
