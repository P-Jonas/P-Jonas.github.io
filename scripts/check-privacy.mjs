import { readFile } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';
import { walk } from './files.mjs';
import { pdfText } from './pdf-text.mjs';

const root = process.argv[2] ?? '.';
const forbiddenAsset = /campus[-_]photo|logo/i;
const checks = [
  [
    'Philippine phone number',
    /(?<![\p{L}\d])(?:\+63[ -]?9|09)(?:[ -]?\d){9}(?!\d)/u,
  ],
  [
    'private repository URL',
    /github\.com\/p-jonas\/(?=[\w.-])(?!(?:dt-system-portfolio|p-jonas\.github\.io)(?:[/?#\s"'<>]|$))/i,
  ],
  ['forbidden asset', forbiddenAsset],
  [
    'street address',
    /\b(?:\d+[a-z]?\s+(?:[\p{L}.'-]+\s+){1,5}(?:street|st\.|avenue|ave\.|road|rd\.|boulevard|blvd\.|lane|drive|court)(?![\p{L}])|(?:block|blk\.?)\s*\d+[a-z]?\s*[,/-]?\s*lot\s*\d+)/iu,
  ],
];
const textExtensions = new Set([
  '.astro',
  '.css',
  '.csv',
  '.htm',
  '.html',
  '.js',
  '.json',
  '.map',
  '.md',
  '.mjs',
  '.svg',
  '.txt',
  '.webmanifest',
  '.xml',
  '.yaml',
  '.yml',
]);

for (const directory of ['public', 'dist']) {
  for await (const path of walk(
    join(root, directory),
    directory === 'public',
  )) {
    if (forbiddenAsset.test(basename(path))) {
      console.error(`${path}: forbidden asset filename`);
      process.exitCode = 1;
    }
    const extension = extname(path).toLowerCase();
    if (extension !== '.pdf' && !textExtensions.has(extension)) continue;

    let contents;
    try {
      contents =
        extension === '.pdf'
          ? pdfText(path).replace(/\s+/g, ' ')
          : await readFile(path, 'utf8');
    } catch (error) {
      console.error(`${path}: ${error.message}`);
      process.exitCode = 1;
      continue;
    }
    for (const [index, line] of contents.split(/\r?\n/).entries()) {
      for (const [label, pattern] of checks) {
        if (!pattern.test(line)) continue;
        console.error(`${path}:${index + 1}: ${label}`);
        process.exitCode = 1;
      }
    }
  }
}
