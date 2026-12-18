import { getCollection } from 'astro:content';

const staticPaths = [
  '/', '/articles.html', '/jobs.html', '/pages/scheme.html', '/pages/faq.html', '/pages/about-us.html',
  '/pages/contact-us.html', '/pages/privacy-policy.html', '/pages/terms.html', '/pages/disclaimer.html',
];

export async function GET({ site }) {
  const articles = await getCollection('articles', ({ data }) => data.draft !== true && Boolean(data.title?.trim()));
  const urls = [
    ...staticPaths.map((path) => ({ loc: new URL(path, site).href })),
    ...articles.map((article) => ({
      loc: new URL(`/articles/${article.id}.html`, site).href,
      lastmod: (article.data.updated || article.data.published)?.toISOString(),
    })),
  ];
  const entries = urls.map(({ loc, lastmod }) => `<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod.slice(0, 10)}</lastmod>` : ''}</url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}