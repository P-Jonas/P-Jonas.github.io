import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

export function pdfText(path) {
  const args = ['-enc', 'UTF-8', '-layout', path, '-'];
  const options = {
    encoding: 'utf8',
    maxBuffer: 8 * 1024 * 1024,
    windowsHide: true,
  };
  let result = spawnSync(process.env.PDFTOTEXT || 'pdftotext', args, options);

  if (
    process.platform === 'win32' &&
    !process.env.PDFTOTEXT &&
    result.error?.code === 'ENOENT'
  ) {
    const git = spawnSync('git', ['--exec-path'], options);
    if (git.status === 0) {
      const bundled = join(
        git.stdout.trim(),
        '..',
        '..',
        'bin',
        'pdftotext.exe',
      );
      result = spawnSync(bundled, args, options);
    }
  }

  if (result.error?.code === 'ENOENT') {
    throw new Error(
      'Install Poppler (pdftotext) or set PDFTOTEXT to its executable.',
    );
  }
  if (result.error || result.status !== 0)
    throw new Error('Could not extract PDF text.');
  if (!result.stdout.trim())
    throw new Error('PDF has no extractable text for the privacy check.');
  return result.stdout;
}
