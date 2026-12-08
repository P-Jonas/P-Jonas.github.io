import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { test } from 'node:test';
import { colorTokens, contrast } from '../src/styles/contrast.mjs';
import { walk } from './files.mjs';

const tokenPath = join('src', 'styles', 'tokens.css');

test('text and interactive accents meet their contrast thresholds', async () => {
  const colors = colorTokens(await readFile(tokenPath, 'utf8'));
  for (const theme of ['light', 'dark']) {
    for (const surface of ['paper', 'surface', 'wash']) {
      for (const name of ['ink', 'muted', 'accent']) {
        assert.ok(
          contrast(
            colors.get(`${theme}-${name}`),
            colors.get(`${theme}-${surface}`),
          ) >= 4.5,
          `${theme} ${name} on ${surface}`,
        );
      }
    }
    for (const surface of ['paper', 'surface']) {
      for (const name of ['accent', 'control']) {
        assert.ok(
          contrast(
            colors.get(`${theme}-${name}`),
            colors.get(`${theme}-${surface}`),
          ) >= 3,
          `${theme} ${name} component boundary on ${surface}`,
        );
      }
    }
  }
});

test('hex colors live only in the design tokens', async () => {
  for await (const path of walk('src')) {
    if (path === tokenPath || !['.css', '.astro'].includes(extname(path)))
      continue;
    assert.doesNotMatch(await readFile(path, 'utf8'), /#[\da-f]{3,8}\b/i, path);
  }
});

test('the style guide is absent from the production build', async () => {
  await access('dist/index.html');
  await assert.rejects(access('dist/style-guide'), { code: 'ENOENT' });
  await assert.rejects(access('dist/style-guide.html'), { code: 'ENOENT' });
  assert.doesNotMatch(
    await readFile('dist/sitemap-0.xml', 'utf8'),
    /style-guide/,
  );
});
