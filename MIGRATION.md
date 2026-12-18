# Astro migration report

## Migration approach

The original HTML pages, articles, stylesheet, script, sitemap, robots file, and verification file remain unchanged as source backups. The Vercel output directory was intentionally changed to `dist/` for the Astro build. Astro builds a separate static site there. Legacy page bodies are rendered from their original HTML source at build time to avoid rewriting or shortening any article; new articles are authored as Markdown in `src/content/articles/` and use the same article route/template.

The home page is now a bilingual public-information portal branded **Pakki Jankari**, for schemes, guides, news/update entries, and announcements. It includes a persistent light/dark theme switch and Hindi/English UI switch. Existing article bodies remain untouched and already carry their original Hindi/English content; displayed publisher references and Markdown author metadata use the new brand. New collection categories include `schemes`, `news`, and `announcements` for homepage feeds.

## URL mapping

All existing indexable URLs retain their `.html` paths:

| Existing URL | Astro route/source |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/articles.html` | `src/pages/articles.html.astro` |
| `/pages/scheme.html` | `src/pages/pages/[page].html.astro` |
| `/pages/faq.html` | `src/pages/pages/[page].html.astro` |
| `/pages/about-us.html` | `src/pages/pages/[page].html.astro` |
| `/pages/contact-us.html` | `src/pages/pages/[page].html.astro` |
| `/pages/privacy-policy.html` | `src/pages/pages/[page].html.astro` |
| `/pages/terms.html` | `src/pages/pages/[page].html.astro` |
| `/pages/disclaimer.html` | `src/pages/pages/[page].html.astro` |
| `/articles/cm-kamal-yojana-kya-hai.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-eligibility.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-documents.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-apply-online.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-benefits.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-first-installment-date.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-status.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-application-rejected.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-form-correction.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-voter-id.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-bank-account.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-fake-website.html` | Markdown collection slug + legacy HTML source |
| `/articles/cm-kamal-yojana-faq.html` | Markdown collection slug + legacy HTML source |

The Google Search Console verification URL is preserved separately at `/google87b8911ba34a0b25.html`.

## Existing advertising and third parties

- Google AdSense publisher: `ca-pub-6091539371407530`; original loader and any page-specific placement scripts are read from each original page's head and emitted on that same Astro page.
- Original visible ad placeholders remain in their exact page-body positions; no ad units or placements have been invented.
- Additional existing script zones are preserved page-by-page: `quge5.com` zone `325209`, `al5sm.com` zone `12516901`, `nap5k.com` zone `12516980`, and `5gvci.com` zone `12516908`.
- Existing Vercel Analytics and Speed Insights head scripts remain where originally present.
- `sw.js` points to a third-party worker on `5gvci.com`; the source is preserved but it is not copied into the generated site because the repository contains no local registration for it. Verify this worker/provider before deliberately enabling it.

## SEO and content notes

- Existing page titles, descriptions, robots directives, Open Graph title/description, structured data and article body HTML are carried over from source.
- Canonicals are kept when present; missing canonicals use the existing sitemap origin `https://cm-kamal-yojana.vercel.app` and matching route.
- `sitemap.xml` and `robots.txt` are generated for the Astro routes. The verification token is retained.
- The contact form remains explicitly demo-only, and the placeholder email and time-sensitive scheme claims remain untouched. Update them only after the owner verifies new information.
- The legacy article bodies stay byte-for-byte in the original HTML sources and are served through Astro; their Markdown collection records hold their publishing metadata. Newly authored entries use normal Markdown body content. This bridge preserves existing content exactly while allowing future Markdown publishing.