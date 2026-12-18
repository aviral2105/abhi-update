# Pakki Jankari

Static Astro website migrated from the original HTML/CSS/vanilla JavaScript site. Original source pages and article files remain in place as content backups; Astro writes the deployable site to `dist/`.

The home page is a bilingual schemes/news/updates information portal rather than a single-scheme landing page. Readers can switch between Hindi and English and select persistent light or dark mode from the header.

## Local development

Requires Node.js 22.19+ and npm 9.6.5+.

1. Run `npm install` once.
2. Run `npm run dev` to start Astro's local development server.
3. Run `npm run build` to generate the production site in `dist/`.
4. Run `npm run preview` to preview the production build locally.

## Publish a new article

Create a Markdown file in `src/content/articles/`. Its filename becomes the URL slug and it is automatically included in the home-page article list, searchable article index, related-article lists, and XML sitemap.

Example frontmatter:

```yaml
---
title: Article title
description: Search and social description.
category: news # basics, apply, benefits, safety, news, or education
tags: [scheme, update]
author: Pakki Jankari Editorial Desk
published: '2026-12-18'
updated: '2026-12-18'
# featuredImage: ../../assets/article-images/article-cover.jpg
# imageAlt: Describe the image for screen readers and search engines.
# seoTitle: Optional title override
# seoDescription: Optional description override
---

Write article content in Markdown below the frontmatter.
```

For an article thumbnail, upload the original image to `src/assets/article-images/` and set `featuredImage` to its path relative to the Markdown file. For example, `src/content/articles/my-update.md` references `src/assets/article-images/my-update-cover.jpg` as `../../assets/article-images/my-update-cover.jpg`. Add a clear `imageAlt` description. Astro generates responsive AVIF/WebP sizes for the page and a resized WebP for social previews. Prefer a 1200×675 (16:9) source image, compressed JPEG/WebP/AVIF, ideally under 300 KB; do not upload huge camera originals. The lead thumbnail is eager-loaded because it is above the fold; images inside the article body should use Astro's `<Image>`/`<Picture>` with lazy loading below the fold.

Existing articles have Markdown collection records with metadata. Their complete legacy HTML remains the rendered source to guarantee no article content, heading, or wording was shortened during migration. The existing articles already contain Hindi and English sections; their full body is retained. For new posts, omit `sourceHtml` and author the body directly in Markdown. Use `schemes`, `news`, or `announcements` categories to have new posts automatically appear in the matching homepage feed; supported categories also include `basics`, `apply`, `benefits`, `safety`, and `education`.

## Pages CMS configuration

The repository includes `.pages.yml` for Pages CMS. Article and job fields are optional, and the Astro schemas tolerate empty/missing values. New entries default to **Draft**, so you can save an incomplete entry without publishing a blank page; fill in the details and set Draft off when it is ready. Article categories default to `news`, job type defaults to `job`, and status defaults to `open`. Drafts and title-less entries are excluded from public pages, the article sitemap, and job listings. Its media library stores uploaded article images in `src/assets/article-images/` and writes paths relative to each article Markdown file, so Astro can optimize the image at build time. Keep that `media.input`/`media.output` pairing together; changing the output to `/uploads` would make the frontmatter path incompatible with the current Astro content-image schema.

## Publish a government job, admit card, or result

Create a Markdown file in `src/content/jobs/`. It will appear automatically on `/jobs.html`, sorted by its updated/published date, and can be filtered by notice type. Only publish verified information and link directly to the responsible department's official notice page. Do not copy application or download links from unofficial sources.

The collection has a draft-only starter file at `src/content/jobs/_template.md`; it does not display as a vacancy. Copy and complete it for each verified notice, then set `draft: false` to publish.

```yaml
---
title: Recruitment notice title
description: Briefly summarize the post and eligibility/next step.
noticeType: job # job, admit-card, or result
draft: false
organization: Recruiting department or board
officialUrl: https://official-department.gov.in/notice
published: '2026-12-18'
updated: '2026-12-18'
status: open # open, upcoming, closed, released
applicationStart: '2026-12-18' # optional
applicationEnd: '2027-01-18' # optional
examDate: '2027-02-15' # optional
resultDate: '2027-03-30' # optional
---

Add the verified notice details here.
```

## Routes, SEO, and advertising

- Existing `.html` paths are retained; see [MIGRATION.md](MIGRATION.md) for the full URL mapping and audit.
- `sitemap.xml`, `robots.txt`, canonical, Open Graph, Twitter, and article structured data are generated from Astro routes and collection metadata.
- The original AdSense publisher ID and per-page third-party tags remain as in the source pages. Existing visible ad placeholders use a shared component at their original locations. No ad-unit IDs existed in the original site.
- The Google Search Console verification URL is preserved.
- Do not deploy the legacy `sw.js` without reviewing its third-party worker provider first.

## Deploy

For Cloudflare Pages, use `npm run build` as the build command and `dist` as the output directory. The Vercel configuration is also set to `dist`. The canonical site origin remains `https://cm-kamal-yojana.vercel.app`; update `astro.config.mjs` and regenerate before deploying to a different domain. No production deployment or DNS changes are performed by this project setup.

Vercel Analytics and Speed Insights script references are retained for existing Vercel usage; those integrations only report data when the matching Vercel runtime endpoints are available.

## Important content cautions

This is an independent information website, not a government website. It does not accept applications or collect Aadhaar, OTP, or bank information. The contact form is still a non-transmitting demo and the listed email remains a placeholder. Verify time-sensitive scheme claims against the official government portal before publishing updates.

Official scheme portal: https://cmkamal.up.gov.in/
