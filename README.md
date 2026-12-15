# Mohammed Benkharraz — Portfolio

A portfolio for **Mohammed Benkharraz — Data Engineering & AI Engineering**, built with Next.js and deployed as a static site on GitHub Pages.

**Live site:** https://mohammedben10.github.io/portfolio/

## Portfolio contents

- Personal and Academic projects are presented in separate sections with filters; additional academic, team, forked, and experimental repositories remain linked below them.
- Ten detailed case studies at `/projects/<slug>/` document each project's problem, solution, architecture, data flow, implementation, challenges, status, results, limitations, visuals, and local run instructions.
- Professional experience, education, skills, contact information, and a downloadable CV.
- Project visuals use screenshots from local runs where available. Architecture diagrams and report figures are identified as such rather than presented as application screenshots.
- Project status and results are described in context; dynamic applications are not presented as publicly hosted.

## Stack

- Next.js 15 App Router, React 19, TypeScript (strict)
- Tailwind CSS 3 and custom styles in `src/app/globals.css`
- Self-hosted Inter, Space Grotesk, and JetBrains Mono fonts
- Static export configured for GitHub Pages under `/portfolio`

## Project structure

```text
.github/workflows/deploy.yml   # Build and deploy to GitHub Pages
public/
  cv/                          # Downloadable CV
  projects/<slug>/             # Project screenshots, diagrams, and reports
src/
  app/                         # Homepage, case studies, metadata, and styles
  components/                  # Navigation, project cards, galleries, and UI
  data/                        # Profile and ten detailed project case studies
  lib/                          # Base-path and shared utilities
tests/                          # Desktop and mobile Playwright QA
```

## Local development

Requires Node.js 20+.

```bash
npm ci
npm run dev
npm run build
npm run test:qa
```

The production build exports the site to `out/` with the `/portfolio` base path. The Playwright suite serves that export under the same path and checks all 11 routes at desktop and 390×844 mobile sizes.

## Deployment

The workflow at `.github/workflows/deploy.yml` builds the static export and deploys it to the `github-pages` environment on pushes to `main`; it also supports manual dispatch. Set **Settings → Pages → Build and deployment** to **GitHub Actions**.

The site includes self-hosted fonts, page metadata, Open Graph artwork, a favicon, `sitemap.xml`, `robots.txt`, and a custom 404 page.

## Contact

- Email: benkharrazmohammed2@gmail.com
- LinkedIn: https://www.linkedin.com/in/mohammedben10/
- GitHub: https://github.com/mohammedben10
