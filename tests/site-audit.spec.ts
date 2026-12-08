import { expect, test } from '@playwright/test';
import { expectAccessible } from './accessibility';

const project = '/projects/drug-test-scheduling/';
const routes = ['/', project, '/404.html'];

test('every public page has accessible landmarks, a meaningful outline, and a single origin', async ({
  page,
  baseURL,
}) => {
  const traffic: string[] = [];
  const errors: string[] = [];
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === baseURL) return route.continue();
    traffic.push(url.href);
    await route.abort();
  });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const expected404 =
      message.location().url.endsWith('/404.html') &&
      message.text().includes('404');
    if (!expected404) errors.push(message.text());
  });

  for (const path of routes) {
    await page.goto(path);
    for (const landmark of ['banner', 'main', 'contentinfo'] as const) {
      await expect(page.getByRole(landmark)).toHaveCount(1);
    }
    const levels = await page
      .locator('main :is(h1, h2, h3, h4, h5, h6)')
      .evaluateAll((headings) =>
        headings.map((heading) => Number(heading.tagName.slice(1))),
      );
    expect(levels[0]).toBe(1);
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
    for (const [index, level] of levels.entries()) {
      if (index > 0)
        expect(level).toBeLessThanOrEqual((levels[index - 1] ?? 0) + 1);
    }
    if (path === '/404.html') await expectAccessible(page);
    expect(
      await page.evaluate(() =>
        [...document.querySelectorAll('*')].some((node) =>
          node
            .getAttributeNames()
            .some((attribute) => attribute.startsWith('on')),
        ),
      ),
    ).toBe(false);
    expect(
      await page.evaluate(() =>
        [...document.querySelectorAll('[href], [src], [srcset]')].some((node) =>
          ['href', 'src', 'srcset'].some((name) =>
            /(?:^|\s)(?:http:|javascript:)/i.test(
              node.getAttribute(name) ?? '',
            ),
          ),
        ),
      ),
    ).toBe(false);
    await page.locator('a[href^="https://"]').evaluateAll((links) => {
      for (const link of links) {
        if (!(link as HTMLAnchorElement).relList.contains('noopener')) {
          throw new Error(
            `External link missing noopener: ${(link as HTMLAnchorElement).href}`,
          );
        }
      }
    });
  }
  expect(traffic).toEqual([]);
  expect(errors).toEqual([]);
});

test('keyboard focus follows the home and case study link order in both directions', async ({
  page,
}) => {
  test.slow();
  for (const path of ['/', project]) {
    await page.goto(path);
    const controls = await page
      .locator(
        'a[href], input[type="radio"]:checked, button[data-day][tabindex="0"], summary',
      )
      .all();
    for (const control of controls) {
      await page.keyboard.press('Tab');
      await expect(control).toBeFocused();
      const ring =
        (await control.getAttribute('type')) === 'radio'
          ? control.locator('+ .icon')
          : control;
      await expect(ring).toHaveCSS('outline-width', '2px');
      await expect(control).toBeInViewport();
    }
    expect(controls.length).toBeGreaterThan(1);
    for (const control of controls.slice(0, -1).reverse()) {
      await page.keyboard.press('Shift+Tab');
      await expect(control).toBeFocused();
      const ring =
        (await control.getAttribute('type')) === 'radio'
          ? control.locator('+ .icon')
          : control;
      await expect(ring).toHaveCSS('outline-width', '2px');
      await expect(control).toBeInViewport();
    }
  }
});

test('reflow at 200% and 400% preserves width and exposes the forced-colors focus indicator', async ({
  page,
}) => {
  for (const width of [640, 320]) {
    await page.setViewportSize({ width, height: 740 });
    for (const path of routes) {
      await page.goto(path);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
  }
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('internal links resolve and structured data contains only verified identity fields', async ({
  page,
  baseURL,
  request,
}) => {
  const destinations = new Set<string>();
  for (const path of routes) {
    await page.goto(path);
    const urls = await page
      .locator('a[href]')
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLAnchorElement).href),
      );
    for (const url of urls)
      if (new URL(url).origin === baseURL) destinations.add(url);
  }
  const checkedPages = new Set<string>();
  for (const url of destinations) {
    const target = new URL(url);
    const id = target.hash.slice(1);
    target.hash = '';
    if (!checkedPages.has(target.href)) {
      expect((await request.get(target.href)).ok(), url).toBe(true);
      checkedPages.add(target.href);
    }
    if (!id) continue;
    await page.goto(url);
    expect(
      await page.evaluate(
        (fragment) => document.getElementById(fragment) !== null,
        id,
      ),
      url,
    ).toBe(true);
  }
  await page.goto('/');
  const data = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  expect(JSON.parse(data ?? '{}')).toEqual({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Prince Jonas Nalog',
    url: 'https://p-jonas.github.io/',
    jobTitle: 'Aspiring Full-Stack Developer',
    email: 'princejonasnalog@gmail.com',
    homeLocation: { '@type': 'Place', name: 'Rizal, Philippines' },
    sameAs: [
      'https://github.com/P-Jonas',
      'https://www.linkedin.com/in/prince-jonas-nalog-405647354',
    ],
  });
});
