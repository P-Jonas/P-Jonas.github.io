import { expect, test } from '@playwright/test';

test('home, project and 404 pages publish consistent metadata', async ({
  page,
  request,
}) => {
  for (const route of ['/', '/projects/drug-test-scheduling/', '/404.html']) {
    await page.goto(route);
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
    await expect(page.locator('head title')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://p-jonas.github.io${route}`,
    );
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute('content');
    expect(description?.length).toBeGreaterThan(0);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      title,
    );
    await expect(
      page.locator('meta[property="og:description"]'),
    ).toHaveAttribute('content', description ?? '');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://p-jonas.github.io/social.png',
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    );
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
      'href',
      '/favicon.svg',
    );
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  }
  expect((await request.get('/favicon.svg')).ok()).toBe(true);
  expect((await request.get('/social.png')).ok()).toBe(true);
});

test('missing routes return the real 404 with a working link to the home page', async ({
  page,
}) => {
  const response = await page.goto('/missing-test-route/');
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Page not found' }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Prince Jonas Nalog' }),
  ).toBeVisible();
});

test('print uses a single readable column without the section index', async ({
  page,
}) => {
  await page.emulateMedia({ media: 'print' });
  await page.goto('/');
  await expect(page.getByRole('navigation')).toBeHidden();
  await expect(page.locator('#intro')).toHaveCSS('display', 'block');
  await expect(page.locator('[data-hero-field]')).toBeHidden();
  await expect(page.locator('#featured-project')).toBeVisible();
  await expect(page.getByRole('main')).toBeVisible();
  await page.goto('/projects/drug-test-scheduling/');
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('table')).toBeVisible();
});
