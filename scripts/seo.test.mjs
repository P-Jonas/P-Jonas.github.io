import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { test } from 'node:test';
import { walk } from './files.mjs';

test('the sitemap contains each built content route and robots names the sitemap', async () => {
  const origin = 'https://p-jonas.github.io';
  const sitemapIndex = await readFile('dist/sitemap-index.xml', 'utf8');
  const sitemap = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)];
  assert.ok(sitemap.length > 0);
  const found = new Set();
  for (const [, loc] of sitemap) {
    const url = new URL(loc);
    assert.equal(url.origin, origin);
    const xml = await readFile(join('dist', url.pathname.slice(1)), 'utf8');
    for (const [, entry] of xml.matchAll(/<loc>([^<]+)<\/loc>/g))
      found.add(entry);
  }
  const expected = new Set();
  for await (const path of walk('dist')) {
    if (path.endsWith('.html'))
      assert.doesNotMatch(
        await readFile(path, 'utf8'),
        /TODO\(PJ\)|photo-placeholder/,
      );
    if (!path.endsWith('index.html')) continue;
    const route = relative('dist', path)
      .split(sep)
      .join('/')
      .replace(/index\.html$/, '');
    expected.add(`${origin}/${route}`);
  }
  assert.deepEqual(found, expected);
  assert.match(
    await readFile('dist/robots.txt', 'utf8'),
    /^Sitemap: https:\/\/p-jonas\.github\.io\/sitemap-index\.xml$/m,
  );
});
