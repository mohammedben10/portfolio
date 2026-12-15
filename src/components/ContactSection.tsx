import { site } from '@/data/site';
import { asset } from '@/lib/utils';
import { ArrowUpRight, Download, GithubIcon, LinkedinIcon, Mail, MapPin } from '@/components/icons';
import { CopyButton } from '@/components/CopyButton';

const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
  'Hello Mohammed — opportunity from your portfolio',
)}`;

const channels = [
  {
    label: 'Email',
    value: site.email,
    href: mailtoHref,
    icon: Mail,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/mohammedben10',
    href: site.linkedin,
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/mohammedben10',
    href: site.github,
    icon: GithubIcon,
    external: true,
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="section-pad hairline">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900 px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <div
            className="pointer-events-none absolute inset-0 bg-grid opacity-40 mask-fade-edges"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-accent-cyan/[0.12] blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-accent-violet/[0.08] blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow">Contact</p>
              <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem]">
                Let&apos;s build reliable data systems together.
              </h2>
              <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-slate-400">
                I&apos;m looking for a 6-month PFE internship in Data Engineering or AI Engineering.
                If you have a pipeline to make dependable, a RAG assistant to ground in real
                documents, or a data platform to design and ship — I&apos;d be glad to talk.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a className="btn-primary px-6 py-3" href={mailtoHref}>
                  <Mail width={16} height={16} />
                  Email me
                </a>
                <CopyButton
                  text={site.email}
                  label="Copy email"
                  copiedLabel="Email copied"
                  className="h-auto rounded-full px-5 py-3 text-sm"
                />
                <a
                  className="btn-secondary px-5 py-3"
                  href={asset(site.cvPath)}
                  download="Mohammed_Benkharraz_CV.pdf"
                >
                  <Download width={16} height={16} />
                  Download CV
                </a>
              </div>

              <p className="mt-5 flex items-center gap-2 text-[13px] text-slate-500">
                <MapPin width={14} height={14} className="text-slate-500" />
                Based in {site.location} · Available for a 6-month internship in 2027
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/[0.08] bg-ink-950/70 p-2 backdrop-blur-sm">
                <ul className="divide-y divide-white/[0.06]">
                  {channels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <li key={channel.label}>
                        <a
                          href={channel.href}
                          {...(channel.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="group flex items-center gap-3.5 rounded-xl px-3.5 py-3.5 transition hover:bg-white/[0.04]"
                        >
                          <span className="icon-tile h-9 w-9">
                            <Icon width={16} height={16} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                              {channel.label}
                            </span>
                            <span className="mt-0.5 block break-all text-[13.5px] font-medium text-slate-200">
                              {channel.value}
                            </span>
                          </span>
                          <ArrowUpRight
                            width={15}
                            height={15}
                            className="shrink-0 text-slate-600 transition group-hover:text-accent-cyan"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex items-center justify-between gap-3 px-3.5 py-3.5">
                  <span className="flex min-w-0 items-center gap-3.5">
                    <span className="icon-tile h-9 w-9">
                      <MapPin width={16} height={16} />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                        Location
                      </span>
                      <span className="mt-0.5 block text-[13.5px] font-medium text-slate-200">
                        {site.location}
                      </span>
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
