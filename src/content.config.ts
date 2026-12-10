import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { slugOf } from './i18n/content.mjs';

// Dates stay as written ("2026-04-26 19:27:05 -0300") to keep the author's offset.
const date = z.union([z.string(), z.date().transform((value) => value.toISOString())]);

// Documentation lives at src/content/docs/<product>/documentation/<version>/<page>.md,
// mirroring the public URL. The id keeps the dots of the version number.
const docs = defineCollection({
  loader: docsLoader({ generateId: ({ entry }) => entry.replace(/\.mdx?$/, '').replace(/\/index$/, '') }),
  schema: docsSchema({
    extend: z.object({
      part: z.number(),
      section: z.string(),
      menu: z.string(),
      version: z.string(),
      doc_product: z.string(),
      logo: z.string().optional(),
      date: date.optional(),
      published: z.boolean().optional(),
      last_updated: z.string().optional(),
    }),
  }),
});

const posts = defineCollection({
  loader: glob({
    base: './src/content/posts',
    pattern: '*.md',
    generateId: ({ entry }) => entry.replace(/^\d{4}-\d\d-\d\d-/, '').replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date,
    banner: z.string().optional(),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    // Key of the related product in data/catalog.yml; guessed from the title when absent.
    product: z.string().optional(),
    author: z.object({
      name: z.string(),
      avatar: z.string().optional(),
      description: z.string().optional(),
      socials: z.array(z.object({ title: z.string(), icon: z.string(), url: z.string() })).default([]),
    }),
    comments: z.boolean().default(true),
    published: z.boolean().default(true),
  }),
});

const legal = defineCollection({
  loader: glob({ base: './src/content/legal', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    updated_at: z.string().optional(),
    intro: z.string().optional(),
    published: z.boolean().default(true),
  }),
});

const licenses = defineCollection({
  loader: glob({ base: './src/content/licenses', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    menu: z.string(),
    width: z.string().optional(),
    date,
    published: z.boolean().default(true),
  }),
});

// Translations live in a folder per language: <collection>/<locale>/<slug>.md. Only
// what differs from the English original is written; the rest comes from it.
const translations = (base: string, extend: z.ZodRawShape) =>
  defineCollection({
    loader: glob({
      base,
      pattern: '*/*.md',
      generateId: ({ entry }) => {
        const [locale, file] = entry.split('/');
        return `${locale}/${slugOf(file)}`;
      },
    }),
    schema: z.strictObject({
      title: z.string().min(1),
      description: z.string().min(1).optional(),
      source_hash: z.string().length(12),
      ...extend,
    }),
  });

const postTranslations = translations('./src/content/posts', { author_description: z.string().optional() });
const legalTranslations = translations('./src/content/legal', { intro: z.string().optional() });

export const collections = { docs, posts, legal, licenses, postTranslations, legalTranslations };
