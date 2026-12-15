/**
 * Base path injected at build time by next.config.mjs (`/portfolio` in production, empty in dev).
 * Every URL that points at a file in `public/` or at a statically exported route must go through
 * `asset()` so GitHub Pages project sites resolve it under /portfolio/.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const SITE_URL = 'https://mohammedben10.github.io/portfolio/';

/** Prefix a root-relative public path with the deployment base path. */
export function asset(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

/** Absolute canonical URL for a root-relative site path. */
export function absoluteUrl(path = ''): string {
  const clean = path.replace(/^\/+/, '');
  return new URL(clean, SITE_URL).toString();
}

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
