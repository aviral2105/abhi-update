import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const optionalText = (fallback = '') => z.preprocess(
  (value) => typeof value === 'string' && value.trim() === '' ? undefined : value,
  z.string().optional(),
).transform((value) => value ?? fallback);

const optionalDate = z.preprocess(
  (value) => value === '' || value === null ? undefined : value,
  z.coerce.date().optional(),
);

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) => z.object({
    title: optionalText(),
    listingTitle: optionalText(),
    subtitle: optionalText(),
    description: optionalText(),
    category: z.preprocess(
      (value) => typeof value === 'string' && value.trim() === '' ? undefined : value,
      z.enum(['basics', 'apply', 'benefits', 'safety', 'schemes', 'news', 'announcements', 'education']).optional(),
    ).transform((value) => value || 'news'),
    tags: z.preprocess((value) => value == null || value === '' ? [] : value, z.array(z.string()).default([])),
    author: optionalText('Pakki Jankari Editorial Desk'),
    published: optionalDate,
    updated: optionalDate,
    featuredImage: z.preprocess((value) => value === '' ? undefined : value, image().optional()),
    imageAlt: optionalText(),
    seoTitle: optionalText(),
    seoDescription: optionalText(),
    sourceHtml: optionalText(),
    order: z.preprocess((value) => value === '' || value === null ? undefined : value, z.number().optional()),
    draft: z.boolean().default(true),
  }),
});

const jobNotices = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jobs' }),
  schema: z.object({
    title: optionalText(),
    description: optionalText(),
    noticeType: z.preprocess((value) => {
      const noticeType = typeof value === 'string' ? value.trim().toLowerCase() : '';
      if (noticeType.includes('admit')) return 'admit-card';
      if (noticeType.includes('result')) return 'result';
      return 'job';
    }, z.enum(['job', 'admit-card', 'result']).default('job')),
    draft: z.boolean().default(true),
    organization: optionalText(),
    officialUrl: z.preprocess(
      (value) => typeof value === 'string' && value.trim() === '' ? undefined : value,
      z.string().url().optional(),
    ),
    published: optionalDate,
    updated: optionalDate,
    applicationStart: optionalDate,
    applicationEnd: optionalDate,
    examDate: optionalDate,
    resultDate: optionalDate,
    status: z.preprocess(
      (value) => typeof value === 'string' && value.trim() === '' ? undefined : value,
      z.enum(['open', 'upcoming', 'closed', 'released']).default('open'),
    ),
  }),
});

export const collections = { articles, jobNotices };