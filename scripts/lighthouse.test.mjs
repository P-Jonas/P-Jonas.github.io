import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import lighthouseAssertions from '@lhci/utils/src/assertions.js';

test('Lighthouse enforces the performance floor and median independently per page', async () => {
  const { ci } = JSON.parse(await readFile('.lighthouserc.json', 'utf8'));
  const [home, study] = ci.collect.url;
  assert.equal(ci.collect.numberOfRuns, 3);

  const results = (url, scores) =>
    scores.map((score) => ({
      finalUrl: url,
      categories: {
        performance: { score },
        accessibility: { score: 1 },
        'best-practices': { score: 1 },
        seo: { score: 1 },
      },
      audits: {
        'largest-contentful-paint': { numericValue: 1000 },
        'cumulative-layout-shift': { numericValue: 0 },
      },
    }));

  const verify = (studyScores) =>
    lighthouseAssertions.getAllAssertionResults(ci.assert, [
      ...results(home, [0.96, 0.97, 0.98]),
      ...results(study, studyScores),
    ]);

  assert.deepEqual(verify([0.9, 0.95, 1]), []);
  for (const [scores, threshold] of [
    [[0.89, 0.97, 1], 0.9],
    [[0.93, 0.94, 0.97], 0.95],
  ]) {
    const failures = verify(scores);
    assert.equal(failures.length, 1);
    assert.equal(failures[0].url, study);
    assert.equal(failures[0].expected, threshold);
    assert.equal(failures[0].level, 'error');
  }
});
