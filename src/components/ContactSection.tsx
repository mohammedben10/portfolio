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
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="mt-4 max-w-2xl font-display text-[2rem] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-4xl">
              Looking for a 2027 PFE internship.
            </h2>
            <p className="mt-5 max-w-xl text-[15.5px] leading-[1.8] text-slate-400">
              I&apos;m interested in Data Engineering and AI Engineering opportunities where I can
              contribute to practical data platforms and applied AI systems.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a className="btn-primary px-5 py-3" href={mailtoHref}>
                <Mail width={16} height={16} />
                Email me
              </a>
              <CopyButton
                text={site.email}
                label="Copy email"
                copiedLabel="Email copied"
                className="h-auto px-5 py-3 text-sm"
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

            <p className="mt-5 flex items-center gap-2 text-sm text-slate-500">
              <MapPin width={14} height={14} />
              {site.location} · Available for a six-month PFE internship in 2027
            </p>
          </div>

          <div>
            <ul className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group flex items-center gap-3 py-4"
                    >
                      <Icon width={17} height={17} className="shrink-0 text-slate-400" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-slate-500">{channel.label}</span>
                        <span className="mt-1 block break-all text-sm font-medium text-slate-200">
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        width={15}
                        height={15}
                        className="shrink-0 text-slate-500 transition-colors group-hover:text-accent-cyan"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
