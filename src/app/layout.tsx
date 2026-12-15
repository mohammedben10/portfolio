import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { inter, jetbrainsMono, spaceGrotesk } from './fonts';
import { site } from '@/data/site';
import { asset } from '@/lib/utils';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';

const defaultTitle = 'Mohammed Benkharraz — Data Engineering & AI Engineering';
const ogAlt =
  'Mohammed Benkharraz — Data Engineering & AI Engineering. Building Intelligent Data Systems.';

export const metadata: Metadata = {
  metadataBase: new URL('https://mohammedben10.github.io/'),
  title: {
    default: defaultTitle,
    template: '%s · Mohammed Benkharraz',
  },
  description: site.description,
  applicationName: 'Mohammed Benkharraz — Portfolio',
  authors: [{ name: 'Mohammed Benkharraz', url: site.github }],
  creator: 'Mohammed Benkharraz',
  publisher: 'Mohammed Benkharraz',
  keywords: [
    'Mohammed Benkharraz',
    'Data Engineering',
    'AI Engineering',
    'Data Engineer portfolio',
    'AI Engineer portfolio',
    'Apache Airflow',
    'dbt',
    'Apache Kafka',
    'Apache Spark',
    'FastAPI',
    'RAG',
    'LLM',
    'Agadir',
    'Morocco',
    'PFE internship',
  ],
  alternates: {
    canonical: asset('/'),
  },
  icons: {
    icon: [{ url: asset('/favicon.svg'), type: 'image/svg+xml' }],
    shortcut: asset('/favicon.svg'),
    apple: asset('/apple-touch-icon.png'),
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: asset('/'),
    siteName: 'Mohammed Benkharraz — Portfolio',
    title: defaultTitle,
    description: site.description,
    images: [
      {
        url: asset('/og.png'),
        width: 1200,
        height: 630,
        alt: ogAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: site.description,
    images: [asset('/og.png')],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#05070a',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-ink-950 font-sans text-slate-300 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-accent-cyan focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
