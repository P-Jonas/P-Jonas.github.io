import { expect, test } from '@playwright/test';
import { expectAccessible } from './accessibility';

test('style guide has stable accessible type and working keyboard controls', async ({
  page,
  baseURL,
}) => {
  const external: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== baseURL) external.push(request.url());
  });
  await page.addInitScript(() => {
    const changes: { value: number; sources: string[] }[] = [];
    Object.assign(window, { layoutShifts: changes });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const shift = entry as PerformanceEntry & {
          hadRecentInput: boolean;
          value: number;
          sources: {
            node: Node | null;
            previousRect: DOMRectReadOnly;
            currentRect: DOMRectReadOnly;
          }[];
        };
        if (!shift.hadRecentInput) {
          changes.push({
            value: shift.value,
            sources: shift.sources.map(
              ({ node, previousRect, currentRect }) =>
                `${node?.nodeName}: ${previousRect.x},${previousRect.y} → ${currentRect.x},${currentRect.y}`,
            ),
          });
        }
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
  expect((await page.goto('/style-guide/'))?.status()).toBe(200);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
  });
  const measure = await page.locator('.reading').evaluate((element) => {
    const reference = document.createElement('div');
    reference.style.width = '66ch';
    element.append(reference);
    const sizes = [
      element.getBoundingClientRect().width,
      reference.getBoundingClientRect().width,
    ];
    reference.remove();
    return sizes;
  });
  expect(measure[0]).toBeLessThanOrEqual(measure[1] ?? 0);
  expect(
    await page.evaluate(() => Reflect.get(window, 'layoutShifts')),
  ).toEqual([]);
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await expectAccessible(page);
  expect(external).toEqual([]);
});
