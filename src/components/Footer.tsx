import { site } from '@/data/site';
import { asset } from '@/lib/utils';
import { ArrowUpRight, Download, GithubIcon, LinkedinIcon, Mail } from '@/components/icons';
import { Monogram } from '@/components/Monogram';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-ink-950">
      <div className="container-page py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <a href={asset('/')} className="inline-flex items-center gap-3 rounded-lg" aria-label="Mohammed Benkharraz — home">
              <Monogram />
              <span className="flex flex-col leading-tight">
                <span className="font-display text-[15px] font-semibold tracking-tight text-white">
                  Mohammed Benkharraz
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  Data · AI Engineering
                </span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-relaxed text-slate-500">
              Building intelligent data systems — from ingestion and transformation to grounded AI
              serving. Based in {site.location}.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              Project results were verified with local runs on 2026-12-15. Forked, collaborative and
              in-development work is labelled as such, and nothing here is presented as publicly
              hosted when it is not.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a className="text-slate-300 transition hover:text-white" href={asset('/#about')}>
                    About
                  </a>
                </li>
                <li>
                  <a className="text-slate-300 transition hover:text-white" href={asset('/#work')}>
                    Personal projects
                  </a>
                </li>
                <li>
                  <a className="text-slate-300 transition hover:text-white" href={asset('/#academic')}>
                    Academic projects
                  </a>
                </li>
                <li>
                  <a className="text-slate-300 transition hover:text-white" href={asset('/#journey')}>
                    Experience &amp; education
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500">
                Elsewhere
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    className="inline-flex items-center gap-2 text-slate-300 transition hover:text-white"
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon width={15} height={15} /> GitHub
                    <ArrowUpRight width={13} height={13} className="text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex items-center gap-2 text-slate-300 transition hover:text-white"
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkedinIcon width={15} height={15} /> LinkedIn
                    <ArrowUpRight width={13} height={13} className="text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex items-center gap-2 text-slate-300 transition hover:text-white"
                    href={`mailto:${site.email}`}
                  >
                    <Mail width={15} height={15} /> Email
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex items-center gap-2 text-slate-300 transition hover:text-white"
                    href={asset(site.cvPath)}
                    download="Mohammed_Benkharraz_CV.pdf"
                  >
                    <Download width={15} height={15} /> Download CV
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/[0.05] pt-6 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Mohammed Benkharraz. All rights reserved.</span>
          <span className="font-mono text-[11px] tracking-wide">
            Next.js · TypeScript · Tailwind CSS · GitHub Pages
          </span>
        </div>
      </div>
    </footer>
  );
}
