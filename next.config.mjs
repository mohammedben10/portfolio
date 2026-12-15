/** @type {import('next').NextConfig} */
const repo = 'portfolio';
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  // Static HTML export served by GitHub Pages from https://mohammedben10.github.io/portfolio/
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isProd ? `/${repo}` : '',
  env: {
    // Inlined at build time; consumed by asset() in src/lib/utils.ts for public files and links.
    NEXT_PUBLIC_BASE_PATH: isProd ? `/${repo}` : '',
  },
};

export default nextConfig;
