import assert from 'node:assert/strict';
import { test } from 'node:test';
import { projectSchema } from '../src/content/project-schema.mjs';

test('a project must include explicit limitations', () => {
  const fixture = {
    title: 'Fixture project',
    summary: 'Fixture summary',
    role: 'Fixture role',
    team: 'Fixture team',
    scope: 'Fixture scope',
    stack: ['Fixture tool'],
    status: 'Fixture status',
    dataNote: 'Fixture data note',
    notice: 'Fixture notice',
    repoUrl: 'https://example.com/project',
    results: {
      caption: 'Fixture results',
      methodHeading: 'Strategy',
      waitHeading: 'Mean wait',
      scenario: 'Fixture scenario',
      limitations: ['Fixture comparison limit'],
      unavailable: 'Unavailable',
      pending: 'Fixture unresolved wait values',
      rows: [{ strategy: 'Fixture strategy', minutes: null }],
    },
  };
  const rejected = projectSchema.safeParse(fixture);
  assert.equal(rejected.success, false);
  assert.deepEqual(
    rejected.error.issues.map(({ path }) => path),
    [['limitations']],
  );
  assert.equal(
    projectSchema.safeParse({ ...fixture, limitations: 'Fixture limits' })
      .success,
    true,
  );
});
