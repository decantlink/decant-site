import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const privacy = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/privacy' }),
  schema: z.object({
    lang: z.enum(['en', 'pt']),
    version: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    draft: z.boolean(),
  }),
});

const support = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/support' }),
  schema: z.object({
    lang: z.enum(['en', 'pt']),
    draft: z.boolean(),
  }),
});

export const collections = { privacy, support };
