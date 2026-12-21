import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const root = resolve('dist');
const articleSourceFiles = readdirSync('src/content/articles').filter((file) => file.endsWith('.md'));
const pages = [
  'index.html', 'articles.html', 'jobs.html', 'pages/scheme.html', 'pages/faq.html', 'pages/about-us.html',
  'pages/contact-us.html', 'pages/privacy-policy.html', 'pages/terms.html', 'pages/disclaimer.html',
  'google87b8911ba34a0b25.html', 'robots.txt', 'sitemap.xml',
];
const articleFiles = readdirSync(join(root, 'articles')).filter((file) => file.endsWith('.html'));
assert.equal(articleFiles.length, articleSourceFiles.length, `Expected one generated route per Markdown article; found ${articleFiles.length} routes for ${articleSourceFiles.length} entries`);
for (const path of pages) assert.ok(existsSync(join(root, path)), `Missing generated path: ${path}`);

const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
assert.equal((sitemap.match(/<url>/g) || []).length, 10 + articleSourceFiles.length, 'Sitemap must list all static pages and Markdown article routes');
assert.match(readFileSync(join(root, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/cm-kamal-yojana\.vercel\.app\/sitemap\.xml/);
assert.match(readFileSync(join(root, 'google87b8911ba34a0b25.html'), 'utf8'), /google-site-verification: google87b8911ba34a0b25\.html/);

const htmlFiles = [
  ...pages.filter((path) => path.endsWith('.html') && !path.startsWith('google')),
  ...articleFiles.map((file) => `articles/${file}`),
].map((path) => join(root, path));
const allHtml = htmlFiles.map((path) => readFileSync(path, 'utf8'));
const joinedHtml = allHtml.join('\n');
assert.ok(allHtml.every((html) => /<link rel="canonical" href="https:\/\//.test(html)), 'Every HTML page must have an absolute canonical');
assert.ok(allHtml.every((html) => /property="og:title"/.test(html) && /property="og:description"/.test(html)), 'Open Graph title/description missing');
assert.ok(joinedHtml.includes('Abhi-Update'), 'New site branding missing from generated pages');
assert.ok(!/Pakki Jankari|पक्की जानकारी/i.test(joinedHtml), 'Old site branding remains in generated pages');

const adPages = allHtml.filter((html) => html.includes('ca-pub-6091539371407530'));
const sourceFiles = [
  'index.html', 'articles.html',
  ...readdirSync('pages').filter((file) => file.endsWith('.html')).map((file) => join('pages', file)),
  ...readdirSync('articles').filter((file) => file.endsWith('.html')).map((file) => join('articles', file)),
];
const sourceAdPages = sourceFiles.filter((path) => readFileSync(path, 'utf8').includes('ca-pub-6091539371407530')).length;
assert.equal(adPages.length, sourceAdPages, 'The generated pages must preserve AdSense publisher setup page-by-page');
assert.ok(allHtml.some((html) => html.includes('data-ad-placement="home-between-sections"')), 'Home ad placeholder missing');
assert.ok(allHtml.some((html) => html.includes('data-ad-placement="article-below-byline"')), 'Article ad placeholder missing');
for (const marker of ['quge5.com/88/tag.min.js', 'data-zone="325209"', "dataset.zone='12516901'", "dataset.zone='12516980'", '5gvci.com/act/files/tag.min.js?z=12516908']) {
  assert.ok(joinedHtml.includes(marker), `Original advertising script marker missing: ${marker}`);
}
assert.ok(joinedHtml.includes('/_vercel/insights/script.js') && joinedHtml.includes('/_vercel/speed-insights/script.js'), 'Original Vercel analytics script references missing');

const available = new Set(htmlFiles.map((path) => `/${relative(root, path).split(sep).join('/')}`));
available.add('/');
const broken = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const fileUrl = new URL(`/${relative(root, file).split(sep).join('/')}`, 'https://local.test');
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) continue;
    const target = new URL(href, fileUrl);
    if (target.origin !== 'https://local.test') continue;
    const route = decodeURIComponent(target.pathname);
    if (!available.has(route)) broken.push(`${relative(root, file)} -> ${href} (${route})`);
  }
}
assert.deepEqual(broken, [], `Broken internal links:\n${broken.join('\n')}`);

assert.match(readFileSync(join(root, 'jobs.html'), 'utf8'), /Government jobs, admit cards &#38; results|Government jobs, admit cards &amp; results/);
console.log(`Validated ${htmlFiles.length} HTML files, ${articleFiles.length} article routes, the jobs/admit-cards/results page, sitemap entries, ad placements, SEO metadata, and internal links.`);