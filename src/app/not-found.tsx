import type { Metadata } from 'next';
import { asset } from '@/lib/utils';
import { ArrowLeft, ArrowRight } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[78vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">404 · page not found</p>
      <h1 className="mt-5 max-w-3xl font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-slate-400">
        The address may be out of date. Return home or browse the project case studies.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a href={asset('/')} className="btn-primary px-5 py-3">
          <ArrowLeft width={16} height={16} />
          Back to home
        </a>
        <a href={asset('/#projects')} className="btn-secondary px-5 py-3">
          Browse projects
          <ArrowRight width={15} height={15} />
        </a>
      </div>
    </section>
  );
}
