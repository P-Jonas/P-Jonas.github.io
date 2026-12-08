import { expect, test } from '@playwright/test';
import { expectAccessible } from './accessibility';

const study = '/projects/drug-test-scheduling/';
const routes = ['/', study, '/404.html'];

test('themes follow system changes, persist and update document metadata', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const root = page.locator('html');
  const theme = (name: string) =>
    page.getByRole('radio', { name: `${name} theme` });
  const themeTints = page.locator('meta[name="theme-color"]');

  await expect(root).toHaveAttribute('data-theme', 'system');
  await expect(theme('System')).toBeChecked();
  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(16, 18, 16)',
  );
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(250, 250, 249)',
  );

  await theme('System').focus();
  await page.keyboard.press('ArrowLeft');
  await expect(theme('Dark')).toBeChecked();
  for (const tint of await themeTints.all()) {
    await expect(tint).toHaveAttribute('content', '#101210');
  }
  await page.getByRole('link', { name: 'Read the case study' }).click();
  await expect(page).toHaveURL(new RegExp(study + '$'));
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await expect(theme('Dark')).toBeChecked();
  await page.reload();
  await expect(theme('Dark')).toBeChecked();

  await theme('Light').check();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expect(root).toHaveCSS('color-scheme', 'light');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(250, 250, 249)',
  );
});

test('the saved theme is applied without waiting for bundled JavaScript', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => localStorage.setItem('pj-theme', 'dark'));
  await page.route(/\/_astro\/[^/]+\.js$/, (route) => route.abort());
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(16, 18, 16)',
  );
});

test('both themes pass contrast checks and reflow at the redesign widths', async ({
  page,
}) => {
  test.setTimeout(120_000);
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    for (const width of [375, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        await page.goto(route);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBe(width);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        if (width === 390 || width === 1440) await expectAccessible(page);
      }
    }
  }
});

test('reduced motion keeps the signature field still and the GitHub panel usable', async ({
  page,
}) => {
  await page.goto('/');
  const field = page.locator('[data-hero-field]');
  await field.hover();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(field).not.toHaveAttribute('data-lit', '');
  const panel = page.getByRole('region', { name: 'GitHub activity' });
  await expect(
    panel.getByRole('link', { name: 'View GitHub profile' }),
  ).toHaveAttribute('href', 'https://github.com/P-Jonas');
  const graph = panel.getByRole('group', {
    name: 'GitHub contribution calendar',
  });
  if (await graph.count()) {
    const days = graph.getByRole('button');
    await expect(days).toHaveCount(365);
    await days.first().focus();
    await page.keyboard.press('ArrowRight');
    await expect(days.nth(7)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(
      panel.getByRole('status').or(panel.locator('[data-day-status]')),
    ).not.toBeEmpty();
  } else {
    await expect(
      panel.getByText('The contribution calendar is currently unavailable.'),
    ).toBeVisible();
  }
});

test('the system theme and navigation work without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    colorScheme: 'dark',
  });
  try {
    const page = await context.newPage();
    await page.goto(new URL('/', baseURL).href);
    await expect(page.locator('body')).toHaveCSS(
      'background-color',
      'rgb(16, 18, 16)',
    );
    await expect(
      page.getByRole('radio', { name: 'System theme' }),
    ).toBeHidden();
    await page.getByRole('link', { name: 'Read the case study' }).click();
    await expect(page).toHaveURL(new RegExp(study + '$'));
    await expect(page.locator('body')).toHaveCSS(
      'background-color',
      'rgb(16, 18, 16)',
    );
  } finally {
    await context.close();
  }
});
