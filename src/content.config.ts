import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { peopleGroups } from './lib/people';

const people = defineCollection({
  loader: glob({
    base: './src/content/people',
    pattern: '*.md',
    generateId: ({ entry, data }) => String(data.person_slug || entry.replace(/\.md$/, '')),
  }),
  schema: z.object({
    title: z.string().min(1),
    person_slug: z.string().optional(),
    group: z.enum(peopleGroups.map(({ id }) => id)).optional(),
    listed: z.boolean().default(true),
    order: z.number().int().nonnegative().optional(),
    role: z.string().optional(),
    affiliation: z.string().optional(),
    email: z.string().optional(),
    photo: z.string().optional(),
    author_key: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    research_keywords: z.array(z.string()).optional(),
  }),
});

const pages = defineCollection({
  loader: glob({
    base: './src/content/pages',
    pattern: '*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
  }),
});

const research = defineCollection({
  loader: glob({
    base: './src/content/research',
    pattern: '*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    illustration: z.object({
      src: image(),
      alt: z.string().trim().min(1),
    }).optional(),
  }),
});

const talks = defineCollection({
  loader: glob({ base: './src/content/talks', pattern: '*.md' }),
  schema: z.object({
    title: z.string().min(1),
    date: z.union([z.string(), z.date()]).optional(),
  }),
});

export const collections = { people, pages, research, talks };
