import { stat } from 'node:fs/promises';
import { join } from 'node:path';

export const cvPath = '/cv/PJ-Nalog-CV.pdf';

/** @param {string} publicDirectory */
export async function readCv(publicDirectory) {
  try {
    const file = await stat(join(publicDirectory, cvPath.slice(1)));
    if (!file.isFile()) throw new Error(`The CV path is not a file: ${cvPath}`);
    return { href: cvPath, kilobytes: Math.ceil(file.size / 1024) };
  } catch (error) {
    if (error.code === 'ENOENT') return undefined;
    throw error;
  }
}
