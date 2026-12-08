import { expect, test } from '@playwright/test';
import { site } from '../src/data/site';
import { readCv } from '../src/data/cv.mjs';

test('contact links and evidenced skills resolve without a dead CV or mail link', async ({
  page,
  request,
}) => {
  await page.goto('/');
  const contact = page.locator('#contact');
  const cv = await readCv('public');
  const cvLink = contact.getByRole('link', { name: /CV \(PDF,/ });
  if (cv) {
    await expect(cvLink).toHaveAttribute('href', cv.href);
    await expect(cvLink).toHaveText(`CV (PDF, ${cv.kilobytes} KB)`);
    await expect(cvLink).toHaveAttribute('download', '');
    const response = await request.get(cv.href);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('application/pdf');
  } else {
    await expect(cvLink).toHaveCount(0);
  }
  const mail = contact.locator('a[href^="mailto:"]');
  await expect(mail).toHaveAttribute('href', `mailto:${site.email}`);
  await mail.focus();
  await expect(mail).toBeFocused();
  await expect(contact.locator('form')).toHaveCount(0);
  for (const section of [page.locator('#intro'), contact]) {
    const linkedin = section.getByRole('link', { name: 'LinkedIn' });
    await expect(linkedin).toHaveAttribute('href', site.linkedin.href);
    await expect(linkedin).toHaveAttribute('rel', 'noopener');
    await expect(section.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      site.github.href,
    );
  }
  await expect(page.locator('#about')).toContainText('Expected 2027');
  await expect(page.locator('#intro')).toContainText(site.availability);
  const portrait = page.getByRole('img', { name: site.photo.alt });
  await expect(portrait).toBeVisible();
  await expect
    .poll(() =>
      portrait.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);

  const skills = page.locator('#skills a');
  await expect(skills).toHaveCount(site.skills[0].items.length);
  const targets = await skills.evaluateAll((links) =>
    links.map((link) => (link as HTMLAnchorElement).href),
  );
  for (const href of new Set(targets)) {
    await page.goto(href);
    const hash = new URL(href).hash;
    await expect(
      page.getByRole('heading', { level: 2, name: 'What I built and tested' }),
    ).toHaveAttribute('id', hash.slice(1));
  }
});
