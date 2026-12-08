import { readFile } from 'node:fs/promises';

export const cachePath = '.cache/contributions.json';
const dayMs = 86_400_000;
const daysInYear = 365;

/** @param {Date} date */
const dateString = (date) => date.toISOString().slice(0, 10);

/** @param {Date} now */
export function calendarWindow(now) {
  const today = Date.parse(dateString(now));
  return {
    from: dateString(new Date(today - daysInYear * dayMs)),
    through: dateString(new Date(today - dayMs)),
  };
}

/**
 * @typedef {{date: string, count: number, level: number}} Day
 * @typedef {{login: string, updatedAt: string, from: string, through: string, total: number, days: Day[]}} Snapshot
 */

/**
 * @param {unknown} value
 * @param {string} login
 * @param {Date} now
 * @returns {Snapshot | null}
 */
export function validSnapshot(value, login, now) {
  const snapshot = /** @type {Snapshot | null} */ (value);
  if (!snapshot || snapshot.login !== login || !Array.isArray(snapshot.days))
    return null;
  const updated = new Date(snapshot.updatedAt);
  const age = now.getTime() - updated.getTime();
  if (!Number.isFinite(age) || age < 0 || age > 45 * dayMs) return null;
  const { from, through } = calendarWindow(updated);
  if (
    snapshot.from !== from ||
    snapshot.through !== through ||
    snapshot.days.length !== daysInYear
  )
    return null;
  const start = Date.parse(from);
  for (const [index, day] of snapshot.days.entries()) {
    if (
      !day ||
      day.date !== dateString(new Date(start + index * dayMs)) ||
      !Number.isSafeInteger(day.count) ||
      day.count < 0 ||
      !Number.isInteger(day.level) ||
      day.level < 0 ||
      day.level > 4 ||
      (day.level === 0) !== (day.count === 0)
    )
      return null;
  }
  return snapshot.total ===
    snapshot.days.reduce((total, day) => total + day.count, 0)
    ? snapshot
    : null;
}

/** @param {string} login */
export async function readContributions(login) {
  const now = new Date();
  try {
    const snapshot = validSnapshot(
      JSON.parse(await readFile(cachePath, 'utf8')),
      login,
      now,
    );
    if (!snapshot) return null;
    return {
      ...snapshot,
      cached: now.getTime() - Date.parse(snapshot.updatedAt) >= 8 * dayMs,
    };
  } catch {
    return null;
  }
}
