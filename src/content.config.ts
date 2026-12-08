import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { nonempty, projectSchema } from './content/project-schema.mjs';

export const collections = {
  projects: defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
    schema: ({ image }) =>
      projectSchema.extend({
        screenshots: z
          .array(z.object({ image: image(), alt: nonempty, caption: nonempty }))
          .default([]),
        screenshotLabel: nonempty,
      }),
  }),
};
