import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';
import { walk } from './files.mjs';

const js = new Set(['.js', '.mjs']);
const image = new Set([
  '.avif',
  '.gif',
  '.jpeg',
  '.jpg',
  '.png',
  '.svg',
  '.webp',
]);
const compressedSize = (source) =>
  source.length ? gzipSync(source).byteLength : 0;

test('the build stays within its compressed script, style, and image budgets', async (t) => {
  const output = 'dist';
  const pages = [];
  const images = new Map();
  let externalJs = 0;
  let externalCss = 0;

  for await (const file of walk(output)) {
    const extension = extname(file).toLowerCase();
    if (js.has(extension)) externalJs += compressedSize(await readFile(file));
    if (extension === '.css')
      externalCss += compressedSize(await readFile(file));
    if (extension === '.html')
      pages.push({ file, html: await readFile(file, 'utf8') });
    if (image.has(extension))
      images.set(
        '/' + relative(output, file).split(sep).join('/'),
        (await stat(file)).size,
      );
  }

  let maxJs = 0;
  let maxCss = 0;
  for (const { file, html } of pages) {
    const inlineJs = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
      .filter(([, attributes]) => !attributes.includes('application/ld+json'))
      .map(([, , code]) => code)
      .join('\n')
      .trim();
    const inlineCss = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)]
      .map(([, code]) => code)
      .join('\n')
      .trim();
    const totalJs = externalJs + compressedSize(inlineJs);
    const totalCss = externalCss + compressedSize(inlineCss);
    maxJs = Math.max(maxJs, totalJs);
    maxCss = Math.max(maxCss, totalCss);
    assert.ok(
      totalJs <= 20 * 1024,
      `${file}: ${totalJs} bytes of gzip JavaScript`,
    );
    assert.ok(totalCss <= 25 * 1024, `${file}: ${totalCss} bytes of gzip CSS`);
  }

  const caseStudy = pages.find(
    ({ file }) =>
      file === join(output, 'projects', 'drug-test-scheduling', 'index.html'),
  );
  assert.ok(caseStudy, 'case study output must exist');
  const figures = [
    ...caseStudy.html.matchAll(
      /<figure[^>]*>[\s\S]*?<img[^>]+\bsrc="([^"]+)"[\s\S]*?<\/figure>/gi,
    ),
  ]
    .map(([, src]) => ({ src, size: images.get(src) ?? 0 }))
    .sort((first, second) => second.size - first.size);
  for (const [src, size] of images) {
    const limit = src === figures[0]?.src ? 400 : 200;
    assert.ok(size < limit * 1024, `${src} exceeds ${limit} KB`);
  }
  t.diagnostic(
    `Largest page uses ${maxJs} bytes of gzip JS and ${maxCss} bytes of gzip CSS. Largest image uses ${Math.max(0, ...images.values())} bytes.`,
  );
});
