import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { walk } from './files.mjs';

test('motion is limited to the introduction, navigation, theme, dot field, and link feedback', async () => {
  const allowed = new Map([
    [join('src', 'pages', 'index.astro'), 4],
    [join('src', 'components', 'SectionIndex.astro'), 1],
    [join('src', 'components', 'HeroField.astro'), 1],
    [join('src', 'components', 'ProjectSummary.astro'), 1],
    [join('src', 'styles', 'base.css'), 1],
  ]);
  for await (const path of walk('src')) {
    if (!/\.(?:astro|css|[cm]?[jt]sx?|mdx)$/.test(path)) continue;
    const source = await readFile(path, 'utf8');
    assert.doesNotMatch(
      source,
      /addEventListener\(\s*['"]scroll['"]|\.onscroll\s*=|transition\s*:\s*all\b|\binfinite\b/,
      path,
    );
    const motion =
      source.match(
        /\b(?:animation|transition)(?:-[\w-]+)?\s*:|@keyframes|\.animate\s*\(/g,
      ) ?? [];
    assert.equal(motion.length, allowed.get(path) ?? 0, path);
    if (motion.length)
      assert.match(source, /\(prefers-reduced-motion: no-preference\)/, path);

    if (/\bIntersectionObserver\b/.test(source))
      assert.equal(path, join('src', 'components', 'SectionIndex.astro'));
    if (/\brequestAnimationFrame\b/.test(source))
      assert.equal(path, join('src', 'components', 'HeroField.astro'));
  }
});
