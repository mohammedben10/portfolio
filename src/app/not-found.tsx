import type { Metadata } from 'next';
import { asset } from '@/lib/utils';
import { ArrowLeft, ArrowUpRight, Terminal } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(90,209,255,0.12),transparent)] blur-2xl" />
      </div>

      <div className="container-page flex min-h-[78vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-mono text-[11.5px] uppercase tracking-[0.24em] text-accent-cyan">
          404 · route not found
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]">
          This pipeline ends in a dead end.
        </h1>
        <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-slate-400">
          The page you asked for doesn&apos;t exist, was moved, or never made it past the quality
          gate. Nothing was left half-loaded — let&apos;s route you back to something that works.
        </p>

        <div className="mt-8 w-full max-w-lg overflow-hidden rounded-xl border border-white/[0.08] bg-[#04070b] text-left shadow-card">
          <div className="flex items-center gap-2.5 border-b border-white/[0.07] bg-ink-900 px-4 py-2.5">
            <Terminal width={14} height={14} className="text-slate-500" />
            <span className="font-mono text-[11px] text-slate-500">404.log</span>
          </div>
          <pre className="overflow-x-auto whitespace-pre p-4 font-mono text-[12.5px] leading-relaxed text-slate-300">
            <span className="text-accent-cyan">$</span> request --path{' '}
            <span className="text-slate-500">&lt;unknown&gt;</span>
            {'\n'}
            <span className="text-accent-rose">404</span> no route matches this request
            {'\n'}
            <span className="text-accent-cyan">$</span> suggest --next
            {'\n'}
            → <span className="text-slate-100">/</span> · home · all case studies
            {'\n'}
            → <span className="text-slate-100">/#work</span> · personal projects
            {'\n'}
            → <span className="text-slate-100">/#academic</span> · academic projects
          </pre>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href={asset('/')} className="btn-primary px-6 py-3">
            <ArrowLeft width={16} height={16} />
            Back to home
          </a>
          <a href={asset('/#work')} className="btn-secondary px-6 py-3">
            Explore the projects
            <ArrowUpRight width={15} height={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
