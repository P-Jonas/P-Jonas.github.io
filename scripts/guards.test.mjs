import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

export async function runGuard(t, script, file, contents) {
  const root = await mkdtemp(join(tmpdir(), 'portfolio-guard-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await Promise.all(
    ['src', 'dist'].map((directory) => mkdir(join(root, directory))),
  );
  const target = join(root, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, contents);
  return spawnSync(
    process.execPath,
    [fileURLToPath(new URL(script, import.meta.url)), root],
    {
      encoding: 'utf8',
    },
  );
}

for (const [label, file, contents, issue] of [
  ['clean content', 'src/page.astro', '<h1>Portfolio</h1>', null],
  [
    'unfinished copy',
    'src/page.astro',
    '\nTODO(PJ): confirm copy',
    /page\.astro:2/,
  ],
  [
    'placeholder file',
    'public/demo-placeholder.svg',
    '',
    /placeholder filename/,
  ],
]) {
  test(`placeholder guard checks ${label}`, async (t) => {
    const result = await runGuard(t, 'check-placeholders.mjs', file, contents);
    assert.equal(result.status, issue ? 1 : 0, result.stderr);
    if (issue) assert.match(result.stderr, issue);
  });
}

for (const [label, file, contents, issue] of [
  [
    'public link',
    'dist/index.html',
    'https://github.com/P-Jonas/dt-system-portfolio',
    null,
  ],
  ['public profile', 'dist/index.html', 'https://github.com/P-Jonas/', null],
  ['local phone', 'dist/index.html', '0912-345-6789', /phone number/],
  [
    'international phone',
    'public/contact.txt',
    '+63 912 345 6789',
    /phone number/,
  ],
  [
    'private link',
    'dist/index.html',
    'https://github.com/P-Jonas/fixture-private-project',
    /private repository/,
  ],
  [
    'private link lookalike',
    'dist/index.html',
    'https://github.com/P-Jonas/dt-system-portfolio-copy',
    /private repository/,
  ],
  ['asset name', 'public/school-logo.png', '', /forbidden asset filename/],
]) {
  test(`privacy guard checks ${label}`, async (t) => {
    const result = await runGuard(t, 'check-privacy.mjs', file, contents);
    assert.equal(result.status, issue ? 1 : 0, result.stderr);
    if (issue) assert.match(result.stderr, issue);
  });
}
