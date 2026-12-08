import { z } from 'astro/zod';

export const nonempty = z.string().trim().min(1);

export const projectSchema = z.object({
  title: nonempty,
  summary: nonempty,
  role: nonempty,
  team: nonempty,
  scope: nonempty,
  stack: z.array(nonempty).min(1),
  status: nonempty,
  dataNote: nonempty,
  limitations: nonempty,
  notice: nonempty,
  repoUrl: z.url({ protocol: /^https$/ }),
  homeSummary: z
    .object({
      role: nonempty,
      stack: nonempty,
      limitations: nonempty,
    })
    .optional(),
  pending: z
    .object({
      team: nonempty.optional(),
      architecture: nonempty.optional(),
      screenshots: nonempty.optional(),
      verification: nonempty.optional(),
      nextSteps: nonempty.optional(),
    })
    .default({}),
  results: z
    .object({
      caption: nonempty,
      methodHeading: nonempty,
      waitHeading: nonempty,
      scenario: nonempty,
      limitations: z.array(nonempty).min(1),
      unavailable: nonempty,
      rows: z
        .array(
          z.object({
            strategy: nonempty,
            minutes: z.number().nonnegative().nullable(),
          }),
        )
        .min(1),
      pending: nonempty.optional(),
    })
    .refine(
      ({ rows, pending }) =>
        Boolean(pending) || rows.every(({ minutes }) => minutes !== null),
      {
        message:
          'Complete all wait values before resolving a draft comparison.',
      },
    )
    .optional(),
});
