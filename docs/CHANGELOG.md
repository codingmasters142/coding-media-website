# Changelog

## 3 Dec 2026: service pages SEO rollout

**Task:** apply the master service page prompt (full section set, SEO, GEO, schema) to the catalog design page, then to every service page, with a shorter hero.

**Files changed**
- `src/data/catalogDesign.js`, `src/pages/CatalogDesignPage.jsx`: rebuilt catalog design page (short hero, portfolio of real catalogue case studies, problem section, 12 FAQs, connected schema). Live H1 and URL kept.
- `src/data/services/extras.js` (new), `src/data/services/schema.js` (new), `src/data/services/index.js`, `src/data/services/shared.js`, `src/pages/ServiceDetailPage.jsx`: short hero, problem section, tighter meta titles, category FAQs, connected schema, View Portfolio button and real packaging images across all 32 service pages.
- `src/components/ui/Seo.jsx`, `index.html`: per-page og:image, twitter:image and their alt text.
- `src/components/ui/Icon.jsx`: ArrowDown icon.
- `src/styles/catalog-page.css`: 6-step grid, 4-column related grid, portfolio link card.
- `scripts/prerender-head.mjs` (new), `package.json`: static head tags for 33 pages after build.
- `public/brand/og/` (33 social images), `public/og-image.png`, `public/portfolio/packaging/` (2 images).

**Tests run:** `npm run lint` clean. `npm run build` wrote 33 prerendered pages. Titles unique at 40 to 59 characters. Every og:image file exists. No em dashes in the new copy. Sitemap covers every service URL. Playwright check of the packaging, SEO and hospital pages at 1366px and 390px: one H1, 8 to 9 FAQs, static JSON-LD removed on load, no overflow, no console errors.

**Not done:** full-body prerendering. Organization schema still lacks logo, contactPoint and sameAs. Main JS chunk is about 859 kB.
