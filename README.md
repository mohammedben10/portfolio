# Mohammed Benkharraz — Portfolio

Premium dark portfolio for **Mohammed Benkharraz — Data Engineering & AI Engineering**, built as a statically exported Next.js application and deployed on GitHub Pages.

**Live site:** https://mohammedben10.github.io/portfolio/

## What is in here

- **Homepage** — positioning ("Building Intelligent Data Systems."), system overview card, about, skills split into *used in projects / academic coursework / currently learning*, separate **Personal projects** (5) and **Academic projects** (5) sections with working filters, experience, education, currently exploring, contact and a "More on GitHub" row.
- **10 project case studies** under `/projects/<slug>/` — problem, solution, architecture schematic, data flow, implementation, technical challenges, verified results, limitations, screenshot gallery with lightbox, copyable run-locally commands and GitHub links.
- **Honest reporting** — every metric comes from a verified local run, a committed report or an explicit label. Dynamic applications are **not publicly hosted** and are labelled as such; forked / in-development academic work is identified; RoomIQ's seeded analytics KPIs are never presented as measurements.
- **Static export** for GitHub Pages with `basePath: /portfolio`, trailing slashes and self-hosted fonts (no runtime Google Fonts requests).
- Favicon, Apple touch icon, Open Graph card, `sitemap.xml`, `robots.txt`, custom 404 page and a downloadable CV (`public/cv/Mohammed_Benkharraz_CV.pdf`).

## Stack

- Next.js 15 (App Router, `output: 'export'`) · React 19 · TypeScript (strict)
- Tailwind CSS 3 with a small custom design system in `src/app/globals.css`
- Self-hosted `Inter`, `Space Grotesk`, `JetBrains Mono` through `next/font/local` (`src/app/fonts/`)
- Zero runtime third-party services; the exported `out/` directory is fully static

## Project structure

```
portfolio/
├─ .github/workflows/deploy.yml   # build + deploy to GitHub Pages on push to main
├─ public/
│  ├─ cv/                         # downloadable CV PDF
│  ├─ projects/<slug>/            # real screenshots, figures, architecture diagrams, logs
│  ├─ favicon.svg · og.png · apple-touch-icon.png
│  └─ .nojekyll
└─ src/
   ├─ app/
   │  ├─ layout.tsx               # metadata, fonts, nav + footer shell
   │  ├─ page.tsx                 # homepage sections
   │  ├─ projects/[slug]/page.tsx # statically generated case studies
   │  ├─ not-found.tsx · sitemap.ts · robots.ts
   │  ├─ globals.css · fonts.ts · fonts/*.woff2
   ├─ components/                 # Nav, Footer, ProjectCard/Explorer/Cover, FlowDiagram,
   │                              # ScreenshotGallery, CopyButton, ContactSection, icons
   ├─ data/
   │  ├─ site.ts                  # profile, skills, experience, education, filters
   │  ├─ projects.ts              # 10 audited case studies
   │  └─ types.ts
   └─ lib/utils.ts                # asset() base-path helper, SITE_URL, cn()
```

## Local development

Requires Node.js 20+ (CI uses Node 22).

```bash
npm install
npm run dev       # http://localhost:3000/ (basePath is empty in development)
npm run build     # static export → ./out with basePath /portfolio
```

To preview the exported site the way GitHub Pages serves it (project site under `/portfolio/`), serve `out/` under that prefix — any static server that maps `/portfolio/*` to `out/*` and falls back to `404.html` works.

## Deployment

Pushing to `main` (or running the workflow manually) triggers `.github/workflows/deploy.yml`:

1. `npm ci` and `npm run build`
2. upload `out/` as the Pages artifact
3. deploy with `actions/deploy-pages` to the `github-pages` environment

Repository **Settings → Pages → Build and deployment** must stay on **GitHub Actions**. The custom domain is `https://mohammedben10.github.io/portfolio/`; canonical, Open Graph and sitemap URLs are generated from `SITE_URL` in `src/lib/utils.ts`.

## Asset notes

- All URLs that reference `public/` files or exported routes go through `asset()` so the `/portfolio` base path is applied consistently (images, CV, favicon, OG image, internal links).
- `og.png` and `apple-touch-icon.png` are pre-rendered raster files committed in `public/`.
- `public/projects/learnsight-dropout-prediction/learnsight-architecture.png` is an **architecture diagram**, not a screenshot, because LearnSight is an in-development group platform without a hosted UI.
- Project results were verified locally on 2026-12-15; screenshots in `public/projects/` come from those local runs (or committed reports/figures where stated).

## Contact

- Email: benkharrazmohammed2@gmail.com
- LinkedIn: https://www.linkedin.com/in/mohammedben10/
- GitHub: https://github.com/mohammedben10
