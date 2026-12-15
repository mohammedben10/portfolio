'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { navItems, site } from '@/data/site';
import { asset, cn } from '@/lib/utils';
import { Close, Download, GithubIcon, LinkedinIcon, Menu } from '@/components/icons';
import { Monogram } from '@/components/Monogram';

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const isHome = pathname === '/';

  const close = useCallback(() => setOpen(false), []);

  // Close the mobile menu on Escape and lock background scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Highlight the nav item of the section currently crossing the middle of the viewport.
  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  useEffect(() => {
    if (!isHome) {
      setActive(null);
      return;
    }
    const ids = navItems.map((item) => item.href.split('#')[1]);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    const onScroll = () => {
      if (window.scrollY < 320) setActive(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [isHome]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <a
          href={asset('/')}
          className="flex min-w-0 items-center gap-3 rounded-lg"
          aria-label="Mohammed Benkharraz — home"
          onClick={close}
        >
          <Monogram />
          <span className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="truncate font-display text-[15px] font-semibold tracking-tight text-white">
              Mohammed Benkharraz
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Data · AI Engineering
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const id = item.href.split('#')[1];
            const isActive = isHome && active === id;
            return (
              <a
                key={item.href}
                href={asset(item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'rounded-full px-3 py-1.5 text-[13.5px] transition',
                  isActive
                    ? 'bg-white/[0.07] text-white'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-white',
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            className="icon-btn hidden sm:inline-flex"
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <GithubIcon width={16} height={16} />
          </a>
          <a
            className="icon-btn hidden sm:inline-flex"
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <LinkedinIcon width={16} height={16} />
          </a>
          <a
            className="btn-secondary hidden px-4 py-2 text-[13px] sm:inline-flex"
            href={asset(site.cvPath)}
            download="Mohammed_Benkharraz_CV.pdf"
          >
            <Download width={15} height={15} />
            CV
          </a>
          <button
            type="button"
            className="icon-btn md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {open ? <Close width={18} height={18} /> : <Menu width={18} height={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-white/[0.06] bg-ink-950/95 shadow-2xl backdrop-blur-xl md:hidden"
        >
          <nav className="container-page py-4" aria-label="Mobile">
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={asset(item.href)}
                    onClick={(event) => {
                      event.preventDefault();
                      close();
                      const id = item.href.split('#')[1];
                      window.requestAnimationFrame(() => {
                        const section = id ? document.getElementById(id) : null;
                        if (section) {
                          const previousBehavior = document.documentElement.style.scrollBehavior;
                          document.documentElement.style.scrollBehavior = 'auto';
                          section.scrollIntoView({ behavior: 'auto', block: 'start' });
                          document.documentElement.style.scrollBehavior = previousBehavior;
                        }
                        if (id) window.history.replaceState(null, '', `${asset(item.href)}`);
                      });
                    }}
                    className="flex items-center gap-4 border-b border-white/[0.05] py-3.5 text-[15px] text-slate-200 transition hover:text-white"
                  >
                    <span className="font-mono text-[11px] text-accent-cyan/80">{item.index}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2 pt-5">
              <a
                className="btn-primary flex-1 px-4 py-2.5 text-[13.5px]"
                href={asset(site.cvPath)}
                download="Mohammed_Benkharraz_CV.pdf"
                onClick={close}
              >
                <Download width={15} height={15} />
                Download CV
              </a>
              <a
                className="btn-secondary px-4 py-2.5 text-[13.5px]"
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
              >
                <GithubIcon width={15} height={15} />
                GitHub
              </a>
              <a
                className="btn-secondary px-4 py-2.5 text-[13.5px]"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
              >
                <LinkedinIcon width={15} height={15} />
                LinkedIn
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
