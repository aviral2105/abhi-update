import { escapeHtml } from './legacy.js';

const categoryNames = {
  basics: ['Basics', 'मूल जानकारी'], apply: ['Apply', 'आवेदन'], benefits: ['Benefits', 'लाभ'], safety: ['Safety', 'सुरक्षा'],
  schemes: ['Schemes', 'योजनाएं'], news: ['News', 'समाचार'], announcements: ['Announcements', 'घोषणाएं'], education: ['Education', 'शिक्षा'],
};

export function sortArticles(articles) {
  return [...articles].sort((a, b) => {
    if (a.data.order && b.data.order) return a.data.order - b.data.order;
    if (a.data.order) return -1;
    if (b.data.order) return 1;
    return (b.data.published?.valueOf() || 0) - (a.data.published?.valueOf() || 0);
  });
}

export function isPublishedArticle(article) {
  return article.data.draft !== true && Boolean(article.data.title?.trim());
}

export function articlePath(article) {
  return `/articles/${article.id}.html`;
}

export function articleLinkMarkup(articles) {
  return sortArticles(articles.filter(isPublishedArticle)).map((article) => {
    const category = article.data.category;
    return `<a class="article-link" href="${articlePath(article)}" data-category="${escapeHtml(category)}"><strong>${escapeHtml(article.data.listingTitle || article.data.title)}</strong><span class="meta">${escapeHtml(article.data.subtitle || categoryNames[category]?.[0] || category)}</span></a>`;
  }).join('');
}

export function articleToolsMarkup(articles) {
  const preferredOrder = ['basics', 'apply', 'benefits', 'safety'];
  const categories = [...new Set(articles.map(({ data }) => data.category))];
  categories.sort((a, b) => {
    const aIndex = preferredOrder.indexOf(a);
    const bIndex = preferredOrder.indexOf(b);
    if (aIndex === -1 && bIndex === -1) return a.localeCompare(b);
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });
  const chips = ['all', ...categories].map((category, index) => {
    const names = category === 'all' ? ['All', 'सभी'] : categoryNames[category] || [category, category];
    return `<button class="filter-chip${index === 0 ? ' active' : ''}" data-filter="${escapeHtml(category)}" data-hi="${escapeHtml(names[1])}" data-en="${escapeHtml(names[0])}" type="button">${escapeHtml(names[0])}</button>`;
  }).join('');
  return `<div class="article-tools"><input class="article-search" type="search" placeholder="Search articles" data-placeholder-en="Search articles" data-placeholder-hi="लेख खोजें" aria-label="Search articles" data-article-search>${chips}</div>`;
}