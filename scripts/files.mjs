import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

export async function* walk(directory, optional = false) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (optional && error.code === 'ENOENT') return;
    throw error;
  }

  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (entry.isFile()) yield path;
    else throw new Error(`Cannot audit non-regular file: ${path}`);
  }
}
