import { expect, test } from '@playwright/test';
import { expectAccessible } from './accessibility';

const route = '/projects/drug-test-scheduling/';

test('case study describes team scope, status, and evidence with accessible semantics', async ({
  page,
}) => {
  expect((await page.goto(route))?.status()).toBe(200);
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveCount(1);
  const headings = await main
    .getByRole('heading', { level: 2 })
    .allTextContents();
  expect(headings).toEqual([
    'Problem and constraints',
    'What I built and tested',
    'How the system fits together',
    'Simulation comparison',
    'Screenshots',
    'How I tested it',
    'How I used AI tools',
    'Limits and next steps',
    'Source code',
  ]);
  await expect(
    main.getByText('Student thesis prototype. Not an official ICCT service.', {
      exact: true,
    }),
  ).toBeVisible();
  await expect(main.getByText('Limits', { exact: true })).toBeVisible();
  const pageCopy = await main.innerText();
  const copyWithoutNegations = pageCopy.replace(
    /not (?:deployed|live|in use|an official ICCT service)/gi,
    '',
  );
  expect(copyWithoutNegations).not.toMatch(
    /\b(?:deployed|live|in use|built the entire|official)\b/i,
  );
  await expect(
    main.getByText(
      'These are simulation results, not measured campus outcomes.',
    ),
  ).toBeVisible();
  await expect(
    main.getByText(/assumed fewer no-shows and shorter service times/),
  ).toHaveCount(2);

  const table = main.getByRole('table', {
    name: 'Mean projected wait by scheduling strategy',
  });
  await expect(table.locator('caption')).toBeVisible();
  await expect(table.locator('thead th[scope="col"]')).toHaveCount(2);
  await expect(table.locator('tbody th[scope="row"]')).toHaveCount(3);
  await expect(table.locator('tbody td')).toHaveText([
    '238.70',
    '251.68',
    '224.33',
  ]);
  await expect(main.getByText(/Table 4\.3 of the manuscript/)).toContainText(
    'nine saved comparisons',
  );
  const figure = main.locator('figure');
  await expect(figure).toHaveCount(1);
  await expect(figure.locator('figcaption')).toContainText('Synthetic data');
  const screenshot = figure.getByRole('img', {
    name: /Prototype admin dashboard/,
  });
  await main
    .getByRole('heading', { name: 'Screenshots' })
    .evaluate((heading) => heading.scrollIntoView({ block: 'start' }));
  await expect(screenshot).toBeInViewport();
  await expect
    .poll(() =>
      screenshot.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  const source = main.getByRole('link', {
    name: 'View the public source code on GitHub',
  });
  await expect(source).toHaveAttribute(
    'href',
    'https://github.com/P-Jonas/dt-system-portfolio',
  );
  await expect(source).toHaveAttribute('rel', 'noopener');
  await expectAccessible(page);
});
