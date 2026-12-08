import { appendFile, mkdir, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import {
  cachePath,
  calendarWindow,
  validSnapshot,
} from '../src/data/contributions.mjs';

const login = 'P-Jonas';
const token = process.env.CONTRIBUTIONS_TOKEN;
const levels = [
  'NONE',
  'FIRST_QUARTILE',
  'SECOND_QUARTILE',
  'THIRD_QUARTILE',
  'FOURTH_QUARTILE',
];

async function refresh() {
  const now = new Date();
  const { from, through } = calendarWindow(now);
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify({
      query: `query ($login: String!, $from: DateTime!, $to: DateTime!) {
        viewer { login }
        user(login: $login) {
          login
          contributionsCollection(from: $from, to: $to) {
            hasAnyRestrictedContributions
            contributionCalendar {
              totalContributions
              weeks { contributionDays { date contributionCount contributionLevel } }
            }
          }
        }
      }`,
      variables: {
        login,
        from: `${from}T00:00:00Z`,
        to: `${through}T23:59:59Z`,
      },
    }),
  });
  if (!response.ok) throw new Error('GitHub could not provide the calendar.');
  const { data, errors } = await response.json();
  const collection = data?.user?.contributionsCollection;
  // Use a viewer that cannot access PJ's private repositories and exclude restricted counts.
  if (
    errors?.length ||
    data?.viewer?.login?.toLowerCase() === login.toLowerCase() ||
    data?.user?.login !== login ||
    collection?.hasAnyRestrictedContributions !== false
  ) {
    throw new Error(
      'GitHub did not confirm an unrestricted calendar from a separate viewer.',
    );
  }
  const calendar = collection.contributionCalendar;
  const days = calendar.weeks
    .flatMap(({ contributionDays }) => contributionDays)
    .filter(({ date }) => date >= from && date <= through)
    .map(({ date, contributionCount: count, contributionLevel }) => ({
      date,
      count,
      level: levels.indexOf(contributionLevel),
    }));
  const snapshot = validSnapshot(
    {
      login,
      from,
      through,
      updatedAt: now.toISOString(),
      total: calendar.totalContributions,
      days,
    },
    login,
    now,
  );
  if (!snapshot)
    throw new Error('GitHub returned an incomplete or inconsistent calendar.');
  await mkdir(dirname(cachePath), { recursive: true });
  const pending = `${cachePath}.${process.pid}.tmp`;
  await writeFile(pending, JSON.stringify(snapshot));
  await rename(pending, cachePath);
  if (process.env.GITHUB_OUTPUT)
    await appendFile(process.env.GITHUB_OUTPUT, 'updated=true\n');
  console.log('GitHub contribution snapshot refreshed.');
}

if (!token)
  console.log(
    'Contribution refresh skipped. A cached snapshot can still be used.',
  );
else {
  try {
    await refresh();
  } catch {
    // Keep any last-known-good snapshot and avoid logging request data or credentials.
    console.warn(
      'Could not refresh contributions. The build will use a valid cached snapshot when available.',
    );
  }
}
