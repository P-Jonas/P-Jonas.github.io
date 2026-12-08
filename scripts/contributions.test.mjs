import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calendarWindow, validSnapshot } from '../src/data/contributions.mjs';

const now = new Date('2026-12-04T09:00:00Z');
const login = 'fixture-only';
const period = calendarWindow(now);
const fixture = () => ({
  login,
  updatedAt: now.toISOString(),
  ...period,
  total: 2,
  days: Array.from({ length: 365 }, (_, index) => ({
    date: new Date(Date.parse(period.from) + index * 86_400_000)
      .toISOString()
      .slice(0, 10),
    count: index === 7 ? 2 : 0,
    level: index === 7 ? 1 : 0,
  })),
});

test('calendar windows contain 365 complete days including leap days', () => {
  assert.deepEqual(calendarWindow(new Date('2024-03-01T14:12:00Z')), {
    from: '2023-03-02',
    through: '2024-02-29',
  });
});

test('only complete, attributable and recent contribution snapshots are accepted', () => {
  const data = fixture();
  assert.deepEqual(validSnapshot(data, login, now), data);
  assert.equal(validSnapshot(data, 'other-user', now), null);
  assert.equal(validSnapshot(data, login, new Date('2026-12-03')), null);
  assert.equal(validSnapshot(data, login, new Date('2027-02-01')), null);
  assert.equal(validSnapshot({ ...data, total: 3 }, login, now), null);
  assert.equal(
    validSnapshot({ ...data, days: data.days.slice(1) }, login, now),
    null,
  );

  data.days[7].date = data.days[6].date;
  assert.equal(validSnapshot(data, login, now), null);
  const invalidLevel = fixture();
  invalidLevel.days[7].level = 5;
  assert.equal(validSnapshot(invalidLevel, login, now), null);
});
