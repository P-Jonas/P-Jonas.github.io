import { readFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { walk } from './files.mjs';

const root = process.argv[2] ?? '.';
let found = false;

for (const directory of ['src', 'public']) {
  for await (const path of walk(
    join(root, directory),
    directory === 'public',
  )) {
    if (/placeholder/i.test(basename(path))) {
      console.error(`${path}: placeholder filename`);
      found = true;
    }

    const contents = await readFile(path, 'utf8');
    for (const [index, line] of contents.split(/\r?\n/).entries()) {
      if (line.includes('TODO(PJ)')) {
        console.error(`${path}:${index + 1}: ${line.trim()}`);
        found = true;
      }
    }
  }
}

if (found) process.exitCode = 1;
