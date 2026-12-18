import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const SITE_URL = 'https://cm-kamal-yojana.vercel.app';
const decodeEntities = (value = '') => value.replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => ({
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'",
})[entity]);

export function readLegacyPage(relativePath) {
  const html = readFileSync(resolve(root, relativePath), 'utf8');
  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  const mainMatch = html.match(/<main([^>]*)>([\s\S]*?)<\/main>/i);
  const attr = (source, name) => source.match(new RegExp(`${name}=["']([^"']*)["']`, 'i'))?.[1] ?? '';
  const meta = (name) => {
    const tag = head.match(new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]*>`, 'i'))?.[0] ?? '';
    return attr(tag, 'content');
  };
  const title = decodeEntities(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? 'CM Kamal Yojana | Pakki Jankari').replace(/Hackthic/g, 'Pakki Jankari');
  const canonical = head.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];
  const scripts = [...head.matchAll(/<script\b[\s\S]*?<\/script>/gi)]
    .map(([script]) => script)
    .filter((script) => !/assets\/site\.js|type=["']application\/ld\+json["']/i.test(script))
    .join('\n');
  const structuredData = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi)]
    .map(([script]) => script)
    .join('\n');

  if (!mainMatch) throw new Error(`Could not find a <main> element in ${relativePath}`);

  const adPlacement = relativePath === 'index.html' ? 'home-between-sections' : 'article-below-byline';
  const body = mainMatch[2].replace(/<div class="adslot">([\s\S]*?)<\/div>/gi, (_, label) => `<!--ASTRO_AD_SLOT:${label}::${adPlacement}-->`);

  return {
    title,
    description: decodeEntities(meta('description')).replace(/Hackthic/g, 'Pakki Jankari'),
    robots: meta('robots') || 'index,follow,max-image-preview:large',
    ogTitle: decodeEntities(meta('og:title') || title).replace(/Hackthic/g, 'Pakki Jankari'),
    ogDescription: decodeEntities(meta('og:description') || meta('description')).replace(/Hackthic/g, 'Pakki Jankari'),
    ogType: meta('og:type') || 'website',
    adsenseAccount: meta('google-adsense-account'),
    themeColor: meta('theme-color') || '#176b45',
    mainClass: attr(mainMatch[1], 'class'),
    body: body.replace(/Hackthic/g, 'Pakki Jankari'),
    headScripts: scripts,
    structuredData: structuredData.replace(/Hackthic/g, 'Pakki Jankari'),
    canonical: canonical || new URL(relativePath === 'index.html' ? '/' : `/${relativePath.replace(/\\/g, '/')}`, SITE_URL).href,
  };
}

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

export function getLegacyPagePaths() {
  return [
    'scheme', 'faq', 'about-us', 'contact-us', 'privacy-policy', 'terms', 'disclaimer',
  ];
}

export function splitAdSlots(html) {
  return html.split(/<!--ASTRO_AD_SLOT:([\s\S]*?)::([\w-]+)-->/g).reduce((segments, part, index, parts) => {
    if (index % 3 === 0 && part) segments.push({ type: 'html', value: part });
    if (index % 3 === 1) segments.push({ type: 'ad', label: part, placement: parts[index + 1] });
    return segments;
  }, []);
}

export function legacySourceExists(relativePath) {
  return existsSync(resolve(root, relativePath));
}