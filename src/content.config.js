import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    listingTitle: z.string().optional(),
    subtitle: z.string().optional(),
    description: z.string(),
    category: z.enum(['basics', 'apply', 'benefits', 'safety', 'schemes', 'news', 'announcements', 'education'])
      .nullable()
      .optional()
      .transform((value) => value?.trim() || 'news'),
    tags: z.array(z.string()).default([]),
    author: z.string().default('Pakki Jankari Editorial Desk'),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    featuredImage: image().optional(),
    imageAlt: z.string().optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    sourceHtml: z.string().optional(),
    order: z.number().optional(),
  }),
});

const jobNotices = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jobs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    noticeType: z.enum(['job', 'admit-card', 'result']),
    draft: z.boolean().default(false),
    organization: z.string(),
    officialUrl: z.string().url(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    applicationStart: z.coerce.date().optional(),
    applicationEnd: z.coerce.date().optional(),
    examDate: z.coerce.date().optional(),
    resultDate: z.coerce.date().optional(),
    status: z.enum(['open', 'upcoming', 'closed', 'released']).default('open'),
  }),
});

export const collections = { articles, jobNotices };