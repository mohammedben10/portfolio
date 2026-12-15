import { expect, test } from '@playwright/test';

const projectSlugs = [
  'ecommerce-elt-airflow-dbt',
  'enterprise-rag-assistant',
  'smartstock',
  'kafka-spark-realtime-pipeline',
  'analytics-engine',
  'covoiturage',
  'learnsight-dropout-prediction',
  'supportai-rag-assistant',
  'roomiq-smarthotel',
  'nanogpt-scaling-laws',
];

const routes = [
  '/portfolio/',
  ...projectSlugs.map((slug) => `/portfolio/projects/${slug}/`),
];

test.describe('static pages', () => {
  for (const route of routes) {
    test(`${route} renders with loaded images and no horizontal overflow`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1').first()).toBeVisible();

      const failedImages = await page.locator('img').evaluateAll(async (images) => {
        const results = await Promise.all(
          images.map(async (image) => {
            const img = image as HTMLImageElement;
            img.loading = 'eager';
            try {
              await img.decode();
            } catch {
              return img.currentSrc || img.src;
            }
            return img.naturalWidth > 0 ? null : img.currentSrc || img.src;
          }),
        );
        return results.filter((src): src is string => Boolean(src));
      });

      expect(failedImages).toEqual([]);
      const width = await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      );
      expect(width).toBe(true);
    });
  }
});

test('homepage exposes the complete, separated project collection and filters', async ({ page }) => {
  await page.goto('/portfolio/');
  await expect(page.locator('#projects').getByText('All projects', { exact: true })).toBeVisible();

  const personal = page.locator('#work');
  await expect(personal.locator('article')).toHaveCount(5);
  await personal.getByRole('button', { name: /Data Engineering/ }).click();
  await expect(personal.locator('article')).toHaveCount(2);
  await expect(personal.getByRole('link', { name: 'Enterprise RAG Assistant' })).toHaveCount(0);
  await personal.getByRole('button', { name: /^All/ }).click();
  await expect(personal.locator('article')).toHaveCount(5);

  const academic = page.locator('#academic');
  await expect(academic.locator('article')).toHaveCount(5);
  await academic.getByRole('button', { name: 'Big Data' }).click();
  await expect(academic.locator('article')).toHaveCount(1);
  await expect(academic.getByRole('link', { name: 'LearnSight · Learning Analytics' })).toBeVisible();
  await academic.getByRole('button', { name: /^All/ }).click();
  await expect(academic.locator('article')).toHaveCount(5);

  const repositoryLinks = page.locator('a[href^="https://github.com/mohammedben10/"]');
  await expect(repositoryLinks).toHaveCount(13);
  const secureExternalLinks = await repositoryLinks.evaluateAll((links) =>
    links.every((link) => {
      const anchor = link as HTMLAnchorElement;
      return anchor.target === '_blank' && anchor.rel.includes('noopener');
    }),
  );
  expect(secureExternalLinks).toBe(true);
});

test('project screenshot gallery opens, navigates, and closes', async ({ page }) => {
  await page.goto('/portfolio/projects/ecommerce-elt-airflow-dbt/');
  await page.getByRole('button', { name: /Open screenshot 1 of/ }).click();

  const dialog = page.getByRole('dialog', { name: /Screenshot viewer/ });
  await expect(dialog).toBeVisible();
  const firstAlt = await dialog.locator('img').getAttribute('alt');
  await page.keyboard.press('ArrowRight');
  await expect(dialog.locator('img')).not.toHaveAttribute('alt', firstAlt ?? '');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('contact email can be copied and the CV is downloadable', async ({ page }) => {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/portfolio/');
  await page.getByRole('button', { name: 'Copy email' }).click();
  await expect(page.getByRole('button', { name: 'Email copied' })).toBeVisible();

  const cv = await page.request.get('/portfolio/cv/Mohammed_Benkharraz_CV.pdf');
  expect(cv.status()).toBe(200);
  expect(cv.headers()['content-type']).toContain('application/pdf');
  expect((await cv.body()).subarray(0, 4).toString()).toBe('%PDF');
});

test('metadata, favicon, robots, and sitemap are available', async ({ page }) => {
  await page.goto('/portfolio/');
  await expect(page).toHaveTitle(/Mohammed Benkharraz/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /2027 PFE internship/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /\/portfolio\/og\.png$/,
  );

  const favicon = await page.request.get('/portfolio/favicon.svg');
  expect(favicon.status()).toBe(200);
  const robots = await page.request.get('/portfolio/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('Sitemap:');
  const sitemap = await page.request.get('/portfolio/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain('/portfolio/projects/ecommerce-elt-airflow-dbt/');
});

test('custom 404 page is served for unknown routes', async ({ page }) => {
  const response = await page.goto('/portfolio/route-that-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: "This page doesn't exist." })).toBeVisible();
});

test('navigation works on desktop and in the mobile menu', async ({ page }, testInfo) => {
  await page.goto('/portfolio/');

  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Academic' }).click();
    await expect(page).toHaveURL(/#academic$/);
  } else {
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL(/#projects$/);
  }
});
