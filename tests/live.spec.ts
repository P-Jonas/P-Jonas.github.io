import { expect, test } from '@playwright/test';

test('the deployed home, case study, and error document serve the right canonical URLs', async ({
  page,
  baseURL,
}) => {
  const origin = new URL(baseURL ?? 'https://p-jonas.github.io').origin;
  const canonicalOrigin = 'https://p-jonas.github.io';
  const external: string[] = [];
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    external.push(url.href);
    await route.abort();
  });
  for (const path of ['/', '/projects/drug-test-scheduling/', '/404.html']) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${canonicalOrigin}${path}`,
    );
  }
  expect((await page.goto('/portfolio-smoke-missing/'))?.status()).toBe(404);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Page not found' }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${canonicalOrigin}/404.html`,
  );
  expect(external).toEqual([]);
});
