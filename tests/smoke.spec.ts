import { expect, test } from '@playwright/test';

test('the home document loads with one heading and no external traffic or browser errors', async ({
  page,
  baseURL,
}) => {
  const issues: string[] = [];
  page.on('pageerror', (error) => issues.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') issues.push(message.text());
  });
  await page.route('**/*', async (route) => {
    const url = route.request().url();
    if (new URL(url).origin === baseURL) return route.continue();
    issues.push(url);
    await route.abort();
  });

  expect((await page.goto('/'))?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  expect(issues).toEqual([]);
});
