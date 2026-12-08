import { expect, test } from '@playwright/test';
import { expectAccessible } from './accessibility';

test('the homepage has an accessible structure and responsive reading order', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('banner')).toHaveCount(1);
  await expect(
    page.getByRole('navigation', { name: 'On this page' }),
  ).toHaveCount(1);
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('contentinfo')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Prince Jonas Nalog',
  );
  const viewport = page.viewportSize();
  if (viewport && viewport.width >= 1024) {
    await expect(
      page.getByRole('link', { name: 'Read the case study' }),
    ).toBeInViewport();
  }
  await expectAccessible(page);
  await page.setViewportSize({ width: 320, height: 640 });
  await page.locator('#contact').scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test('the section index follows scrolling and preserves keyboard focus', async ({
  page,
}) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(
    page
      .getByRole('banner')
      .getByRole('link', { name: 'PJ, Prince Jonas Nalog' }),
  ).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('radio', { name: 'System theme' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Projects' })).toBeFocused();
  await page.locator('#skills').evaluate((section) => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top - window.innerHeight * 0.4);
  });
  await expect(
    page.getByRole('link', { name: 'Skills', exact: true }),
  ).toHaveAttribute('aria-current', 'location');
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await expect(
    page.getByRole('link', { name: 'Contact', exact: true }),
  ).toHaveAttribute('aria-current', 'location');
});

test('home anchors and the case study work without JavaScript', async ({
  browser,
  baseURL,
  viewport,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: viewport ?? null,
  });
  try {
    const page = await context.newPage();
    await page.goto(new URL('/', baseURL).href);
    const links = page.getByRole('navigation').getByRole('link');
    const hashes = await links.evaluateAll((anchors) =>
      anchors.map((anchor) => (anchor as HTMLAnchorElement).hash),
    );
    for (const [index, hash] of hashes.entries()) {
      await links.nth(index).click();
      expect(new URL(page.url()).hash).toBe(hash);
      await expect(page.locator(hash)).toBeInViewport();
    }
    await page.getByRole('link', { name: 'Read the case study' }).click();
    await expect(page).toHaveURL(/\/projects\/drug-test-scheduling\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Drug Test Scheduling',
    );
  } finally {
    await context.close();
  }
});

test('the introduction runs once per session and honors reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-home-intro', '');
  await page.reload();
  await expect(page.locator('html')).not.toHaveAttribute('data-home-intro', '');
  await page.evaluate(() => sessionStorage.clear());
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
