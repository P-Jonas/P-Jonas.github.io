import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';
import { cvPath, readCv } from '../src/data/cv.mjs';

function samplePdf(text) {
  const content = deflateSync(
    Buffer.from(`BT /F1 12 Tf 72 720 Td (${text}) Tj ET`),
  );
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    Buffer.concat([
      Buffer.from(
        `<< /Length ${content.length} /Filter /FlateDecode >>\nstream\n`,
      ),
      content,
      Buffer.from('\nendstream'),
    ]),
  ];
  const pieces = [Buffer.from('%PDF-1.4\n')];
  const xref = ['0000000000 65535 f \n'];
  let offset = pieces[0].length;
  for (const [index, object] of objects.entries()) {
    const record = Buffer.concat([
      Buffer.from(`${index + 1} 0 obj\n`),
      Buffer.from(object),
      Buffer.from('\nendobj\n'),
    ]);
    xref.push(`${String(offset).padStart(10, '0')} 00000 n \n`);
    pieces.push(record);
    offset += record.length;
  }
  pieces.push(
    Buffer.from(
      `xref\n0 ${xref.length}\n${xref.join('')}trailer\n<< /Size ${xref.length} /Root 1 0 R >>\nstartxref\n${offset}\n%%EOF\n`,
    ),
  );
  return Buffer.concat(pieces);
}

for (const [label, contents, issue] of [
  ['clean', 'Portfolio sample', null],
  ['phone', '0912-345-6789', /phone number/],
  ['address', '123 Sample Street', /street address/],
  [
    'block and lot address',
    'Blk 7 Lot 18, Example Subdivision',
    /street address/,
  ],
  ['image-only text layer', '', /no extractable text/],
]) {
  test(`CV handling checks a ${label} fixture`, async (t) => {
    const root = await mkdtemp(join(tmpdir(), 'portfolio-cv-'));
    t.after(() => rm(root, { recursive: true, force: true }));
    const publicDirectory = join(root, 'public');
    await mkdir(join(publicDirectory, 'cv'), { recursive: true });
    await mkdir(join(root, 'dist'));
    assert.equal(await readCv(publicDirectory), undefined);
    const file = samplePdf(contents);
    await writeFile(join(publicDirectory, cvPath.slice(1)), file);
    assert.deepEqual(await readCv(publicDirectory), {
      href: cvPath,
      kilobytes: Math.ceil(file.length / 1024),
    });
    const script = fileURLToPath(
      new URL('./check-privacy.mjs', import.meta.url),
    );
    const result = spawnSync(process.execPath, [script, root], {
      encoding: 'utf8',
    });
    assert.equal(result.status, issue ? 1 : 0, result.stderr);
    if (issue) assert.match(result.stderr, issue);
  });
}
