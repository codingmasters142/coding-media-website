# Changelog


## 25 Dec 2026: Hero picture on the international pages

- Every `/international/` page shows its first real client project as the hero picture, beside the text on desktop and under the buttons on phones (`src/pages/InternationalPage.jsx`, `src/styles/international.css`).
- Tests: eslint, `npm run build`, browser check at desktop and 375px.
## 25 Dec 2026: University of Delhi logo

- Client logos (`src/data/clients.js`, homepage and About page): University of Delhi (owner's file) replaces Alpha Roofing Industries and sits first, before DP World. Added `public/clients/university-of-delhi.webp`, deleted `alpha-roofing.webp`.
- Tests: eslint clean, `npm run build`, homepage and About checked at 1366px and 390px.

## 25 Dec 2026: Christmas look on the header logo

- Santa hat and a string of lights over the header logo, including the one in the phone menu (owner). Drawn in `src/components/ui/ChristmasTrim.jsx`, shown by the `festive` prop of `Wordmark.jsx`, styled by `.wordmark__festive` in `layout.css`. The logo files, footer logo, favicon and schema logo are unchanged.
- To remove after the holidays: set `CHRISTMAS_LOGO` to `false` in `src/data/site.js`, rebuild and deploy.

## 24 Dec 2026: Accept button on the left

- Cookie notice: Accept is now on the left and Reject on the right, at the owner's request (`CookieNotice.jsx`). Same size and behaviour as before. The two buttons no longer lift on hover, which could make them flicker when the notice opened under the pointer.
- Tests: lint, build, check:seo; Chromium at 1366, 820, 375 and 320px (order, choice remembered, analytics only after Accept).

## 23 Dec 2026: cookie notice with Accept and Reject

- Google Analytics now loads only after the visitor presses Accept (new `src/lib/analytics.js`; tag removed from `index.html`). Reject after Accept stops it and deletes the `_ga` cookies. Google signals and ad features are off. Visitors who reject or ignore the notice are not counted in GA4.
- `CookieNotice.jsx` redesigned: short question as the title, two equal 50px buttons, card on desktop, full width above the bottom bar on phones. The choice is kept in localStorage `cm-cookie-choice` and asked again after a year. "Cookie settings" in the footer opens it again.
- Cookie Policy, Privacy Policy and the cookie FAQ said there were no tracking cookies; corrected. Each legal page now has its own "Last updated" date.
- Tests: lint, build, check:seo (173 pages, 0 issues); Chromium at 1366, 820, 375 and 320px under the live security policy: no Google request before Accept or after Reject, choice remembered, no overflow, no console errors.

## 23 Dec 2026: security check and hardening

- Checked: no keys or passwords in the code or Git history; live site serves no `.git`, `.env`, source maps or WordPress files; all 1,000 spam URLs in `docs/HACKED_URLS.md` return 404; Googlebot and visitors get the same pages (home, services, about, contact and one spam URL compared).
- `public/.htaccess`: Content-Security-Policy, Cross-Origin-Opener-Policy, no directory listing, and a 403 for PHP and other server scripts, hidden files and backup or archive files.
- New `scripts/secure-html.mjs` (last build step): replaces the inline stylesheet `onload` handlers and writes the inline script hashes into `dist/.htaccess`.
- `package-lock.json`: `npm audit fix` (react-router 7.18.8, vite 6.4.6, cross-spawn 7.1.2). `npm audit` went from 4 known issues to 0.
- Tests: lint, build, check:seo (173 pages, 0 issues). Built site served by a local Apache: 173 pages and an unknown address opened in Chromium with no policy violations; an injected script, `onerror` handler and outside request were blocked. Not tested on Hostinger's own server until deployed.

## 23 Dec 2026: Google Analytics 4

- GA4 tag `G-PWTN1SKZPH` (owner's key, 21 Dec 2026) added to `<head>` in `index.html`, so every prerendered page and `404.html` carry it. In-app route changes count as page views through GA4 enhanced measurement (browser history events, on by default).
- Tests: eslint clean, `npm run build`, tag present in every prerendered page and `404.html`.

## 18 Dec 2026: Free sample is for catalogs only

- Owner: no free sample for packaging. The 6 packaging pages no longer offer one (CTAs say "get a fixed USD quote"); the trust card is now "Free sample catalog page" and is hidden on packaging pages (`trustFor()` in `src/data/international.js`). Hub, pricing, white-label and country pages say the free sample is for catalogs. Owner also confirmed the white-label portfolio promise and asked to keep the UAE Arabic wording as it is.
- Files: `src/data/international.js`, `src/pages/InternationalPage.jsx`, `src/data/intl/{hub,packaging,countries}.js`, `docs/INTERNATIONAL_PAGES.md`.
- Tests: lint, build, check:seo (173 pages, 0 issues); built packaging pages have no "free sample", catalog and country pages keep it.

## 18 Dec 2026: City links show 6, then "See more"

- "This service in your city" on service pages now shows the first 6 city links and a "See more (N)" button that opens the rest ("See fewer" closes them), at the owner's request. All links stay in the prerendered HTML for crawlers; the extra ones are hidden with CSS. Files: `src/components/catalog/LocationLinks.jsx`, `src/styles/catalog-page.css`.
- Tests: lint, build, check:seo (173 pages, 0 issues); browser on the catalog page: 6 of 19 visible, button opens all 19 and closes again, aria-expanded updates, no console errors.

## 18 Dec 2026: International link in the footer

- Footer Quick links now include "International" (`/international/`), after Locations, at the owner's request. `ROUTES.international` and `FOOTER_LINKS` in `src/data/site.js`. This is the only site-wide link to the 20 international pages.
- Tests: build, check:seo (173 pages, 0 issues), link present in the built homepage, a service page, a location page and an international page.

## 18 Dec 2026: 20 international pages for catalog and packaging buyers outside India

- New pages under `/international/` (owner's brief): hub, pricing, white-label for agencies, 7 catalog pages, 6 packaging pages and USA, UK, UAE and Australia pages. New pages only; no existing page changed.
- Files: `src/data/intl/{hub,catalog,packaging,countries}.js` (copy), `src/data/international.js` (shared data, real work list, trust terms, JSON-LD), `src/pages/InternationalPage.jsx`, `src/styles/international.css`, routes in `src/App.jsx`, build-time HTML and llms.txt section in `scripts/prerender-head.mjs`, 20 URLs in `public/sitemap.xml`, `INTL_PRICE` in `src/data/services/pricing.js`.
- Prices (owner): catalog design USD 20 per page, packaging design USD 120 per master design; GBP, AED and AUD shown as approximate December 2026 conversions. "Catalogue" on UK and Australia pages only.
- Each page: unique title and meta (no "India" in titles), one H1, body sections, USD price block, real client work only, trust terms (NDA, free sample page, 50% advance, Wise/PayPal/bank, client owns files), 6 or 7 FAQs, related links and CTA. JSON-LD: WebPage, BreadcrumbList, Service with USD offers, FAQPage from the visible FAQs.
- Review doc: `docs/INTERNATIONAL_PAGES.md` (summary table, keywords, Google Ads top 10, research sources, open items).
- Tests: eslint, build (172 prerendered pages), check:seo (173 pages, 0 issues), titles at most 60 and descriptions at most 155 characters, 805 to 1,330 words per page, at least 68% unique 8-word phrases per page across the 20; browser: UK page at desktop width (prices, work images, schema), food packaging page at 375px (no overflow, no console errors).

## 17 Dec 2026: local proof on the Jaipur location page

- `src/data/locationContent.js`: Jaipur gets the FAQ "Have you designed for Jaipur businesses?" naming Helium Foils (Jaipur, from `src/data/projects.js`). It is the only client in the project data based in a location-page city; other clients are in Vasai, Mumbai, New Delhi and Mandideep, or have no city recorded. Shown as text, not a case study card (owner rule: case study cards only on the homepage and /case-studies/).
- Tests: build, check:seo (153 pages, 0 issues), FAQ in the page and its FAQPage schema.

## 17 Dec 2026: founder and CEO is Tushar Kumawat

- Owner: the founder and CEO is Tushar Kumawat, not "Lokesh". Changed `SITE.founder` (`src/data/site.js`, feeds blog bylines and the blog Person schema), the Organization founder in `index.html` and the byline wording in `src/pages/BlogPage.jsx` ("founder and CEO of Coding Media").
- Tests: build, check:seo (153 pages, 0 issues), no "Lokesh" left in dist; schema and byline checked on a blog post.

## 17 Dec 2026: city-specific content on the 28 catalog location pages

- `src/data/locationContent.js`: industry overview (2 paragraphs), 4 business benefits, 3 new FAQs and a closing line for Makrana, Jalore, Jhalawar, Khurja, Firozabad, Tiruppur, Ludhiana, Panipat, Bhilwara, Varanasi, Bhadohi, Agra, Kanpur, Rajkot, Jamnagar, Coimbatore, Aligarh, Jalandhar, Jamshedpur, Bhilai, Jaipur, Jodhpur, Saharanpur, Moradabad, Meerut, Chittoor, Yamunanagar-Jagadhri and Surat. All 44 non-hub location pages now have their own sections; the FAQs feed the FAQPage schema. Facts are general, public knowledge of each cluster (GI tags named only for Banaras sarees and Bhadohi carpets); no client, office or result claimed; prices use the ₹599 rate.
- Uniqueness (unique 6-word phrases among location pages): lowest page 31% to 47%, average 42% to 52%; catalog city pages grew from about 800 to 1,050 words.
- Tests: build, check:seo (153 pages, 0 issues), Varanasi page at 375px (sections, 5 FAQ schema entries, no overflow, no console errors).

## 17 Dec 2026: full SEO, AEO, GEO, AIO and SXO audit and fixes

- Audit with nine claude-seo specialist agents: `docs/SEO_AUDIT_2026-12-17.md` (scores, owner actions, open items).
- Fixed: Markdown copies keep FAQ questions (`scripts/build-markdown.mjs`); pages link their Markdown copy; 404.html has its own description (`scripts/prerender-head.mjs`); Quick Answers say India, name Coding Media in cost answers, show worked totals for page and slide rates, and PPT, pitch deck and magazine pages have their own "who provides it" answer (`src/data/services/answers.js`, `landing.js`, `industry-own.js`); brochure cost guide states the ₹599 starting price (`src/data/buyingGuides.js`); lastmod on location URLs in the sitemap.
- Tests: build, check:seo (153 pages, 0 issues), no empty FAQ headings in index.md, worked totals and India questions present in the built HTML.

## 17 Dec 2026: ₹599 rate, PPT, pitch deck and magazine pages, Google 5.0

- Owner: every ₹959 rate is now ₹599 on old and new pages (catalog and brochure design, catalog industry pages, location pages, buying guide). 8-page catalog example now ₹4,792. Schema, llms.txt and the Markdown copies are built from the same data. Not applied to video work (owner).
- New footer-only pages (graphic design group) in `src/data/services/landing.js`: /ppt-presentation-design-service/ and /pitch-deck-design-service/ (from ₹599 per slide, new `per: 'slide'` unit in pricing, index and schema) and /magazine-design-service/ (from ₹599 per page). No portfolio section: there is no real PPT, deck or magazine work yet, and each page says so. Hero, share and CTA pictures are real Seizo, Intellibyte and Robotek print work, labelled as what they are. No 3D walkthrough page (owner: not for video).
- Luxury catalog and lookbook page: Custom quote replaced by from ₹599 per page.
- Google rating 5.0 (was 4.9) in `SITE.trust` and on location pages; IndiaMART 4.7 unchanged.
- Sitemap: 3 new URLs (153), lastmod 2026-12-17 on every repriced page.
- Tests: eslint, build (153 pages), check:seo 0 issues, no "959" left in dist, schema price 599 with unitText slide/page, sentence duplicate check against related pages (template lines only), pitch deck page at 1366px and magazine page at 375px, no overflow or console errors.

## 17 Dec 2026: catalog keyword coverage, digital and luxury catalog pages

- Owner's catalog keyword lists checked against all pages. /online-catalog-designing-service/: "Types of Catalog Design" now covers B2B and wholesale, digital and interactive e-catalogs, WhatsApp catalogs, price lists and price guides, modern and minimalist layouts and luxury catalogs and lookbooks (9 types, three linking to their own pages), plus 3 new FAQs (B2B and wholesale, digital-only catalogs, price lists).
- New footer-only pages (`menu: false`, footer group catalog) in `src/data/services/landing.js`: /digital-catalog-design-service/ (interactive PDF e-catalog, WhatsApp catalog, flipbook-ready, digital wholesale catalog, interactive product presentation; ₹959 per page) and /luxury-catalog-lookbook-design-service/ (Custom quote, no owner price). Only real work in the portfolios; the luxury page says there is no jewellery or fashion lookbook in the portfolio yet. Flipbook hosting is not promised: the PDF is made for flipbook viewers and the client uploads it to their own account.
- Owner rule, 17 Dec 2026: no duplicate content or pages. The new pages have their own "what you get" lists and FAQs; the main page points to them in one line instead of repeating them. A sentence check against the other catalog pages finds only the shared template lines used on every service page.
- `public/sitemap.xml` has the two new URLs (150 in all).
- Files: `src/data/catalogDesign.js`, `src/pages/CatalogDesignPage.jsx`, `src/data/services/landing.js`, `pricing.js`, `industry-own.js`, `heroVisuals.js`, `src/data/ctaImages.js`, `public/sitemap.xml`.
- Tests: eslint, `npm run build` (150 pages), `npm run check:seo` (0 issues), both pages and the catalog types section checked in the browser, no console errors.

## 13 Dec 2026: location pages, new sections and sample catalog pictures

- Every location page now has more than 3,000 characters of text (3,742 to 6,522; before, 16 were under). New `src/data/locationContent.js`: an industry overview, four business benefits, three more FAQs and a closing line for the 16 website, brochure and packaging pages (Nashik, Namakkal, Guntur, Baddi, Kannauj, Sriperumbudur, Ratnagiri-Sindhudurg, Sivakasi, Rourkela, Kolhapur, Chennai, Belagavi, Hyderabad, Bharuch-Ankleshwar, Noida, Pune), plus a six-step process and "Why Choose Coding Media" (verified facts only) on all 44 non-hub pages, and a "Start Your ... Project" box with Project Enquiry and WhatsApp on all 46. The extra FAQs are merged into `LOCATION_FAQS`, so the FAQPage schema matches the page.
- The 16 non-catalog pages show real work of their own type from the homepage portfolio (live client websites, brochures, packaging); live website cards link to the client's site.
- The 30 catalog and industrial pages use the owner's sample catalog layouts (13 Dec 2026) as the desktop hero picture, labelled "Sample catalog layout" (`public/brand/location-heroes/`, see `docs/ASSET_SOURCES.md`).
- Shared process copy run through the humanizer.
- Files: `src/data/locationContent.js` (new), `src/data/locations.js`, `src/pages/LocationPage.jsx`, `src/styles/locations.css`, `public/brand/location-heroes/` (60 files), `docs/ASSET_SOURCES.md`.

## 13 Dec 2026: build no longer marks locationLinks.json as changed; location SEO map

- `scripts/gen-service-nav.mjs` ignores CRLF line endings when it compares the old file, so a build on a Windows checkout no longer rewrites `src/data/locationLinks.json` and blocks `npm run deploy` ("commit your changes first"). New `.gitattributes` keeps both generated JSON files LF.
- New `docs/LOCATION_SEO_MAP.md`: audit of the 46 location pages against the owner's two SEO, GEO and AI-search briefs, master keyword map, content plan and the decisions needed from the owner. Draft; nothing in it is implemented yet.
- Tests: `node scripts/gen-service-nav.mjs` leaves `git status` clean; location pages measured on the `ec90eb6` build (30 of 46 over 3,000 characters).

## 13 Dec 2026: "catalog design company" keyword on the catalog page

- /online-catalog-designing-service/: title "Catalog Design Company & Services in India | ₹959/Page", new meta description, hero intro, "Why Choose Coding Media as Your Catalog Design Company?" heading and a new FAQ "How do I choose a catalog design company?" (also in the FAQPage schema). URL and H1 unchanged. Owner request, 13 Dec 2026.
- Files: `src/data/catalogDesign.js` (commit `ec90eb6`).
- Tests: eslint, `npm run build`, `npm run check:seo` (148 pages, 0 issues), new title, meta, heading and FAQ checked in the prerendered HTML and on the live page.

## 12 Dec 2026: hero picture on location pages (desktop)

- All 46 location pages show a real-work picture beside the hero text above 900px (the right side was empty, owner 12 Dec 2026). The picture is the hero image of the first related service that shows our own client work (`HERO_VISUALS` in `src/data/services/heroVisuals.js`), else one per family (catalog: AG Light, industrial: AS Technology, website: four live client sites, brochure: Helium Foils, packaging: Cleome). At 900px and below the hero stays text only.
- Files: `src/pages/LocationPage.jsx`, `src/styles/locations.css`.
- Tests: eslint, `npm run build` (picture in the prerendered HTML of all 46 pages), screenshots of /locations/meerut/ at 1366, 1024 and 390px and /locations/pune-pimpri-chinchwad/ at 1366px.

## 12 Dec 2026: catalog design portfolio on the catalog location pages

- The 30 catalog and industrial location pages (/locations/<slug>/ with family `catalog` or `industrial`, including the Morbi and Kishangarh hubs) now show a "Catalog Design Portfolio" section: the six real catalog covers from `src/data/projects.js` (the page's own case study first), plain cards with no link, then a "Chat on WhatsApp" enquiry box. Pictures show on desktop, tablet (2 columns) and phones (1 column). Owner request, 12 Dec 2026.
- Section backgrounds on location pages now alternate white and tint in render order (`bg()` in `LocationPage.jsx`), so the new section fits in.
- The service pages for catalog design (online catalog, industrial, electrical, mattress, furniture, lighting, textile, tile and sanitaryware, handicraft export, Morbi and Kishangarh) already had a portfolio with pictures; unchanged.
- Files: `src/pages/LocationPage.jsx`, `src/styles/locations.css`.
- Tests: `npx eslint src/pages/LocationPage.jsx`, `npm run build` (30 location pages carry the section in the prerendered HTML), screenshots of /locations/makrana/ and /locations/morbi/ at 1366 and 390px.

## 11 Dec 2026: content and internal linking audit, top 4 fixes

- Headings on the 10 Morbi and Kishangarh pages and /seo-service/ read correctly ("How Much Does Website Development in Morbi Cost?", "How Our SEO Process Works"). New optional `label` / `labelIn` fields in `src/data/services/shared.js`, set by the wrappers in `morbi.js` and `kishangarh.js` and on SEO in `marketing.js`.
- /locations/morbi/ and /locations/kishangarh/ are now city hubs ("Design, Website and Marketing Services in ..."): the five local service pages with one line each, the businesses served and three hub FAQs. They no longer target the catalog keyword that /catalog-designing-services-morbi/ and /catalog-designing-services-kishangarh/ own. The two catalog FAQs moved to those service pages. URLs unchanged.
- Service pages link to their location pages: `src/components/catalog/LocationLinks.jsx` under Related services on `ServiceDetailPage.jsx` and `CatalogDesignPage.jsx`, from `src/data/locationLinks.json` (written by `scripts/gen-service-nav.mjs` from each location's `related` list). "More in <state>" on location pages now rotates through the state and tops up with the same service family, so every location page has at least 2 in-content links (17 had only 1).
- Related services: school website now links to school management software (it had no links in the prerendered HTML, because the header shows only 4 items per group); website development, custom website, WordPress, landing page, social media and content marketing now link to the old indexed pages /website-redesigning-service/, /static-website-designing-service/ and /digital-video-editing-service/.
- Tests: `npm run lint`, `npm run build` (147 pages), link audit over the built HTML (no broken links, all 46 location pages linked from non-location pages, no bad headings), screenshots of /locations/morbi/ at 1366 and 390px.

## 10 Dec 2026: SEO skill audit of the location pages

- Two page-specific FAQs on each of the 46 location pages, shown on the page and as FAQPage JSON-LD (`LOCATION_FAQS` in `src/data/locations.js`, `src/pages/LocationPage.jsx`, `src/styles/locations.css`, `scripts/prerender-head.mjs`).
- Shorter shared card text per service family; body-copy uniqueness against the nearest sibling page rose from 34 to 50% to 50 to 64%.
- Location pages listed in `llms.txt`.
- Tests: eslint, `npm run build`, `npm run check:seo` (0 issues), FAQPage and H1/canonical checks on all location pages. Report: `docs/SEO_AUDIT_2026-12-10.md`.

## 10 Dec 2026: 46 location pages rewritten around one service each

- Every page under `/locations/` now follows the owner's mapping: 24 product catalog, 6 industrial catalog, 9 website, 4 brochure or company profile and 3 packaging pages. URLs unchanged; Surat stays one page with separate textile and diamond sections.
- Each page has its own H1 (service plus location), meta title (60 characters or fewer) and description (160 or fewer), intro, "what to include" list, quote checklist and related links. Shared per-family sections cover what the buyer receives (photos, variants, specs, print file and WhatsApp PDF for catalogs; model tables, part numbers and drawings for industrial catalogs; product pages and enquiry flows for websites; facilities and process for brochures; dieline artwork and pack text for packaging). Prices come from `pricing.js`; Belagavi (company profile) shows "Custom quote".
- Main CTA "Project Enquiry". Links: parent or industry service page, a real case study where one fits (Helium Foils, Aditya Enterprises, AS Technology, Maral Overseas, Tri6), other pages in the same state and the directory. Links change colour on hover and no longer underline.
- Breadcrumb Home > Locations > City, visible and in JSON-LD, with a Service node per page (`scripts/prerender-head.mjs`).
- Morbi and Kishangarh: the location pages link to the five local service pages, and those ten pages now show the breadcrumb Home > Locations > Morbi/Kishangarh (`location` field in `morbi.js` / `kishangarh.js`, read by `ServiceDetailPage.jsx` and `schema.js`). The directory lists them under each city.
- Files: `src/data/locations.js`, `src/pages/LocationPage.jsx`, `src/styles/locations.css`, `scripts/prerender-head.mjs`, `src/data/services/morbi.js`, `src/data/services/kishangarh.js`, `src/data/services/schema.js`, `src/pages/ServiceDetailPage.jsx`.
- Checks: `npm run lint`, `npm run build` (147 pages), `npm run check:seo` (148 pages, 0 issues), a script over all 47 location URLs in the sitemap (one H1, self canonical, breadcrumb JSON-LD, unique titles and descriptions, no broken internal links), and the browser at desktop and 375px (Morbi, Pune, Kannauj, Belagavi, Surat, directory; no horizontal overflow).

## 10 Dec 2026: hero picture first on phones

- On screens 900px and below, the hero picture now sits above the heading, text and buttons on every service and landing page and the catalog page (`.cd-hero__media` in `catalog-page.css`), case studies (`.cd-cs__figure`) and /our-services/ (`our-services.css`). The homepage already did this.

## 10 Dec 2026: design links order in the Services menu

- The header Services menu (desktop and mobile) now lists Graphic Design links as Catalog, Brochure, Packaging, Book Cover, Graphic, Label, Logo design, at the owner's request.
- Files: `src/data/services/index.js` (SERVICE_GROUPS), `src/data/services/nav.json` (regenerated).
- Checks: eslint on the changed file, `npm run build`, menu order read from the prerendered homepage.

## 10 Dec 2026: packaging, book and brochure design starting prices

- Owner prices: packaging design from ₹4,000 per product (`packaging-design` and `cosmetics-packaging-design`), book design from ₹600 per page (`book-cover-design`), brochure design from ₹959 per page (`brochure-design` and `pharma-brochure-design`; 8-page example now "From ₹7,672"). Set in `src/data/services/pricing.js` (`PACK_PRODUCT`, `BOOK_PAGE`, `BROCHURE_PAGE`, new `per: 'product'` and `starting: true` for a starting page rate), so the cost section, at-a-glance box, Quick Answers, FAQs, meta descriptions, Offer schema (`unitText`), prerendered HTML and llms.txt all follow.
- Cost text and FAQ answers on those pages now say "priced per product" / "priced per page" instead of "quoted per project/book" (`design.js`, `industries-design.js`, brochure buying guide FAQ in `buyingGuides.js`); the general FAQ page lists the new prices (`faqPage.js`).

## 8 Dec 2026: SEO audit tool report checked

- An audit tool reported 0 words, no title, no lang, no robots.txt, sitemap or favicon, and a noindex. The live site serves all of these correctly (full prerendered HTML, `lang="en-IN"`, `index, follow`, robots.txt and sitemap.xml 200), so the tool did not read the page. Details in `docs/SEO_AUDIT_2026-12-08.md`.
- New `npm run check:seo` (`scripts/check-seo.mjs`) checks every prerendered page for lang, title and description length, canonical, noindex, hreflang, H1, heading order and JSON-LD.
- Book cover meta description shortened from 170 to 151 characters (`src/data/services/pricing.js`).
- Tests: `npm run build`, `npm run check:seo` (91 pages, 0 issues), `eslint scripts/check-seo.mjs`.
## 10 Dec 2026: industry-cluster location pages

- Added a footer-linked location directory and 46 city or regional pages with industry-specific design briefs, enquiry links, sitemap entries and prerendered HTML.

## 7 Dec 2026: new default share image

- Owner-supplied logo image (AI Agent Development, Website Development, Catalog Design, Packaging Design) is the new default social, WhatsApp and ad preview: `public/og-brand-3.png`, 1200x630, resized from the owner's 1729x910 file. Pages without their own share image (homepage, about, contact, blog index, FAQ, legal) use it; alt text matches the picture. `og-brand-2.png` stays on the server so old shared links keep their picture.
- Files: `index.html`, `src/components/ui/Seo.jsx`, `scripts/prerender-head.mjs`, `src/data/blog.js`, `src/data/faqPage.js`, `CLAUDE.md`.

## 7 Dec 2026: website card titles, hero points on small phones

- Live website cards read "<Industry> Website Design for <Client>" (owner), for example "Real Estate Website Design for JaipurPlotsDekho". One list, `SITE_TITLES` in `src/data/portfolio.js`, feeds the homepage Website filter and the website portfolio on every service and industry page (`ServiceDetailPage.jsx` shows `w.title`). The domain line under each card stays.
- Homepage hero points are 1px smaller on phones (`calc(1em - 1px)`, 11.8px) so the three points take two lines at 360px wide instead of three (owner, OnePlus).
- Tests: `npm run build`; card titles read from the built WordPress page; hero points measured at 360px and 412px (two lines each).

## 7 Dec 2026: IndiaMART logo in the hero ratings

- The homepage hero shows IndiaMART's own mark beside the 4.7 rating, as Google's G sits beside 4.9 (owner). The mark is cut from IndiaMART's official 192px app icon (m.indiamart.com), with the folded corner and white tile removed: `public/brand/indiamart-mark.webp` (72x67, lossless). Used in `src/components/home/Hero.jsx`.
- Tests: `npm run build`; hero checked in the preview on desktop and at 375px (both marks 15px on phones).

## 7 Dec 2026: opening hours corrected

- Owner: open Monday to Saturday, 10am to 7pm (closed Sunday). Updated `SITE.hours` and `openingHoursSpecification` in `index.html`.
- Tests: `npm run build`, live contact page and schema checked after deploy.

## 7 Dec 2026: opening hours and blog author

- Opening hours (owner): every day, 9am to 7pm. Shown as "Open" in the contact section (`SITE.hours`) and as `openingHoursSpecification` (Monday to Sunday, 09:00 to 19:00) on the site-wide business entity in `index.html`.
- Blog author (owner): Lokesh, founder. Each post shows "By Lokesh, founder of Coding Media" above the dates; BlogPosting `author` is a Person (`#founder`) who works for `#organization`, and the Organization lists him as `founder`. No author page or LinkedIn link yet (no bio or profile link supplied).
- Address stays Sanganer (owner: the GST registration says Balawala, but the office is in Sanganer). No geo coordinates: the point on the Google Maps page (26.9976, 75.6796) does not match Sanganer, so it was not used.
- Tests: eslint clean, `npm run build`, schema read from the built HTML, contact page checked in the preview with no console errors.

## 7 Dec 2026: mobile hero order, blog dates, schema clean-up, HSTS

- Homepage hero: the photo card sits above the heading on every width up to 900px (it was only on top below 520px), in `src/styles/home.css`.
- Blog posts show "Published 5 December 2026, updated 6 December 2026" under the heading, and the BlogPosting schema carries `datePublished` and `dateModified` (dates from the project history, `DATES` in `src/data/blog.js`). The blog index has a Blog schema that lists every post.
- The business entity is declared once, in `index.html` (`#organization`), now typed Organization and ProfessionalService with the Google Maps pin (`hasMap`). The About page, blog posts and case studies point to it by `@id` instead of repeating it.
- The contact page has ContactPage and BreadcrumbList schema.
- `.htaccess` sends `Strict-Transport-Security: max-age=31536000` (no includeSubDomains).
- Not done yet: opening hours and the named blog author wait for the owner's details. No geo coordinates added (none supplied).
- Tests: `npm run build`; schema types and dates read from the built HTML; homepage at 690px and a blog post checked in the preview, no console errors.

## 7 Dec 2026: unique industry pages, Bing verification

- 33 industry, landing and software pages (`unique: true`) now carry their own material: a four-step process per industry and real case study links (`src/data/services/industry-own.js`), worked per-page price examples on catalog pages, and quick answers built from the page's own content (`uniqueAnswers` in `answers.js`). They drop the shared Why Choose block, the shared cost line and the category, abroad and brand FAQs. Six pages show a real case study box under the portfolio (AG Light, Maral Overseas, Adarsh Udyog, Tri6, Helium Foils, Aditya Enterprises). No page removed.
- Shared wording between similar industry pages fell from 55-62% to 20-35% (5-word overlap on the Markdown copies).
- `public/BingSiteAuth.xml` for Bing Webmaster Tools verification.
- Tests: eslint clean, `npm run build`, lighting page checked in the preview.

## 7 Dec 2026: logo portfolio and portfolio headings

- Logo page portfolio: HBI hospital and Vihan Child & Neuro Clinic first, then The Wonder Horse, Cut & Gloww, SRK Jurispath, VMT Fashion House and N.T. Electricals, as clean 1200x800 logo files (`public/portfolio/logos/`). The old blurry mockups and the Cut & Gloww concepts picture were removed (owner).
- Portfolio headings: pages that show our general live websites say "Website Design Portfolio" instead of the page name (`portfolioT`, set by `web()` in `extras.js` and `industries-web.js`). Industry catalog, brochure and packaging pages say "Catalog Design", "Brochure Design" or "Packaging Design Portfolio" (owner: apply to all pages).
- Tests: eslint clean, `npm run build`, headings listed from every built page, logo page checked in the preview.

## 7 Dec 2026: low-quality images removed

- Every image in `public/` was scored for sharpness (how much detail survives halving and scaling back). The blurry ones were the old 640x480 portfolio pictures and the 600x480 Soft Comfort mattress brochure.
- Mattress catalog page: hero now shows the sharp Nakhtal Living catalog (same file as the furniture catalog page), the blurry Soft Comfort card is gone from the portfolio, and the share image is `furniture-catalog-design.jpg`.
- Brochure page: the unused blurry mattress and industrial covers removed from `design.js` (the page shows the sharp mockups from `extras.js`). Unused `CATALOG_PORTFOLIO` list removed from `catalogDesign.js`.
- Service page heroes: the small corner animation (`LottieAccent`) removed; it showed as a near-empty white card. CSS removed from `catalog-page.css`. The homepage laptop hero keeps its own.
- Deleted: `portfolio/{mattress,industrial,lighting,furniture}-catalogue.webp`, `service-heroes/mattress-catalogue-design(.webp, -640.webp)`, `og/mattress-catalogue-design.jpg`.
- Tests: eslint clean, `npm run build`, mattress page checked in the preview (sharp hero, no console errors), every image referenced by the built pages exists.

## 7 Dec 2026: agent readiness (Markdown copies, WebMCP, Content-Signal)

- An AI-readability scan listed 10 checks. Six already passed on the live site when rechecked (sitemap, llms.txt heading, Organization phone and address, sameAs, Terms link, one H1); the scan was older than the 7 Dec deploy.
- `robots.txt`: `Content-Signal: search=yes, ai-input=yes, ai-train=yes`, matching the existing Allow rules for GPTBot and Google-Extended.
- New `scripts/build-markdown.mjs` (last step of `npm run build`) writes `index.md` beside every prerendered page; `.htaccess` serves it for `Accept: text/markdown`, with `Cache-Control: private, no-store`, `X-Robots-Tag: noindex` and `Vary: Accept`.
- New `src/lib/webmcp.js`, registered from `Layout.jsx`: read-only WebMCP tools `list_services`, `get_contact_details` and `prepare_whatsapp_enquiry` (builds a link, sends nothing). The enquiry form carries `toolname` and `tooldescription`.
- Not done: MCP Server Card. The site has no MCP server, so publishing a card would point agents at an endpoint that does not exist.
- Tests: eslint clean, `npm run build` (91 Markdown copies), contact page in the preview with no console errors, tools checked with a stand-in `navigator.modelContext`.

## 6 Dec 2026: mobile hero photo on top, facts side by side

- Homepage hero on phones: the photo card is back on top (max 360px), heading and buttons below, soft tint kept (`home.css`).
- "Why Businesses Choose" facts on phones: one per row, number on the left and label beside it (`home.css`).
- Tests: `npm run build`, homepage checked at 375px, no horizontal overflow.

## 6 Dec 2026: mobile menu sidebar, mobile layout fixes, share banner

- Header: menu icon 10% smaller (25px); on phones the menu is a left sidebar with the logo and close button at the top, "Build digital trust", Chat on WhatsApp and Call us at the bottom, a dimmed backdrop, no page scroll behind it (`Header.jsx`, `layout.css`).
- Homepage hero on phones: heading and buttons first, smaller photo card below, soft tint (`home.css`). 9 client logos plus the 100+ card on phones.
- No subtitle under the "why choose" headings on phones (`home.css`, `catalog-page.css`, `ServiceDetailPage.jsx`). Smaller ratings strip and two-column footer links on phones (`layout.css`, `Footer.jsx`).
- New share banner `public/og-home.png` replaces `og-image.png` (new name so WhatsApp refreshes); `icon-192.png`, `icon-512.png`, `site.webmanifest`, manifest MIME type in `.htaccess`.
- Tests: eslint clean, `npm run build`, homepage checked at 375px (sidebar open and close, 10 cards in the logo grid, footer, ratings strip, no horizontal overflow).

## 6 Dec 2026: deploy branch

- `npm run deploy` builds the site and force-pushes only the contents of `dist/` to the `deploy` branch (`scripts/push-deploy.mjs`), for Hostinger's Git deployment. `docs/DEPLOYMENT.md` updated with the one-time hPanel setting (branch `deploy`).
- Tests: eslint clean, `npm run deploy` run, `deploy` branch checked on GitHub.

## 6 Dec 2026: target markets, .gitignore, deployment guide

- Target markets from the owner: Mumbai, Delhi, Pune, all of Rajasthan and all of India. `SITE.serviceAreas` and `SITE.areaServed` (`site.js`) feed the Service and catalog schema; Organization `areaServed` in `index.html`; city mentions in `answers.js`, `faqPage.js`, `faqs.js` and `catalogDesign.js`; CLAUDE.md updated. No new offices or city pages.
- `.gitignore` covers secrets (`.env.*` except `.env.example`), build output, caches, logs, Python, editor and OS files. New `docs/DEPLOYMENT.md` lists what goes to GitHub and what goes to hosting.
- Live check: codingmedia.in serves the repository source instead of `dist/` (blank home page, 404 on inner pages, CLAUDE.md public). Steps to fix are in `docs/DEPLOYMENT.md`.
- Tests: eslint clean, `npm run build`, JSON-LD parses on the homepage and a service page.

## 6 Dec 2026: own copy for each website page, business address

- Website and online store pages (13 pages built with `svc('web')`) now have their own process steps, "how to choose" answer, comparison question, "what do I need to send" and "can I update it" answers and why-us card, from the new `src/data/services/webCopy.js`. `svc()` in `shared.js` and `quickAnswers()` in `answers.js` use them and fall back to the shared category copy for other pages. A page that asks "Can I update ..." in its own FAQ no longer gets the shared question too (static website page, which also fixes a wrong "yes, you can edit it" answer there).
- Shared sentences across the 8 core website pages: 974 words before, 772 after (what is left is section subtitles, client site names and the closing lines). Highest 5-word-shingle similarity between core website pages: 0.45 before, 0.32 after.
- Business address from the owner: Near Nagar Nigam Office, Sanganer, Jaipur, Rajasthan 302029. Added to `SITE` (`streetAddress`, `postalCode`), the footer, the contact section and the PostalAddress schema in `index.html`, `AboutStudioPage.jsx` and `CaseStudyPage.jsx`.
- Google Business Profile from the owner (Place ID confirmed to match `googlePlace.js`): `SITE.mapsUrl`, `hasMap` in the Organization schema, and the footer and contact addresses open it on Google Maps.
- Tests: eslint clean, `npm run build`, static page FAQ and address checked in `dist/`, contact page checked at 375px (no horizontal overflow).

## 6 Dec 2026: SEO and GEO audit fixes (`docs/SEO_AUDIT_2026-12-06.md`)

- Alt text on the real-work pictures in every closing CTA box (service pages, About, case studies, catalog page).
- Case studies link to their own industry service page first (`projects.js`).
- `llms.txt` lists case studies, buying guides and Careers (`scripts/prerender-head.mjs`).
- Contact form service list covers every service group (`ContactForm.jsx`).
- Colour contrast fixes from Lighthouse (`catalog-page.css`, `layout.css`, `home.css`).
- Tests: eslint clean, `npm run build`, static crawl of 91 pages (no broken links, unique titles, one H1, valid JSON-LD), Lighthouse mobile: service page 100/100/100/100, homepage 96/100/100/100 (brand blue H1 words left for the owner).

## 6 Dec 2026: centred icons, Careers roles removed, footer WhatsApp button

- Icons: each UIcons glyph is now centred in a square box when converted (`scripts/uicons/gen.py`), so icons sit in the middle of their blue circles. `icons/fill.js` and `icons/line.js` regenerated.
- Careers: removed the "Jobs in Web Development, Design and Marketing" roles section at the owner's request (`CareersPage.jsx`).
- Footer WhatsApp button now matches the site CTA: "Chat on WhatsApp", 50px pill, 16px text (`Footer.jsx`, `.site-footer__wa` in `layout.css`).
- Tests: eslint clean, build, careers page, footer and homepage service icons checked in the browser (all icon centres offset 0).

## 6 Dec 2026: still hero, scroll mouse, shorter One Partner intro, no hover underline

- Homepage hero picture no longer tilts or shifts with the cursor (cursor parallax removed from `Hero.jsx` and `home.css`). Only the small badges still float.
- Hero scroll mouse: 24 by 38px, 24px from the bottom so it is never cut off, dot centred inside it.
- "One Partner" section intro cut to one sentence (`src/data/compare.js`).
- Flaticon credit moved out of the footer (owner did not want it there) into an "Icon credits" section of the Terms and Conditions page (`src/data/legal.js`), which keeps the free licence's credit on the site.
- Links no longer underline on hover: blog cards, breadcrumbs, footer legal links, legal contents list, FAQ links, Our Services links. They change colour instead.

## 6 Dec 2026: Flaticon icons, hamburger menu, Google 4.9, scroll cue

- Every icon on the site, arrows included, is now a free Flaticon UIcons icon (solid rounded; regular rounded on line-icon pages; brand logos from UIcons brands). The font glyphs are turned into SVG paths by `scripts/uicons/gen.py` from `scripts/uicons/map.py` into `src/components/ui/icons/fill.js` and `line.js`; no icon font is loaded. `Icon.jsx` rewritten, new `LineIcon.jsx`, `@phosphor-icons/react` removed. Main script went from 865 KB to 452 KB.
- Footer bottom bar: "Uicons by Flaticon" credit, required by the free licence (`Footer.jsx`).
- Phone menu button: plain three-line (hamburger) icon, no circle or fill, narrower, tight focus ring for keyboard only (`Header.jsx`, `layout.css`).
- Ratings strip: Google rating 4.9 (`SITE.trust`).
- Homepage hero scroll mouse now goes to the services section instead of the client logos (`Hero.jsx`).
- Tests: eslint clean, `npm run build` (90 pages prerendered), homepage, furniture and catalog pages checked at desktop and 375px, no empty icons, no overflow.

## 6 Dec 2026: ratings band, "One Partner" section, mobile header and type

- Ratings strip moved out of the navy footer into its own grey `#F3F3F3` band above it, with 26px stars and 28px icons in blue circles (`Footer.jsx`, `.trust-band` in `layout.css`).
- Homepage "Why Businesses Hire Us" section replaced with the owner's "One Partner for Design, Digital Marketing and Web Development" copy, run through the humanizer (`src/data/compare.js`). The humanizer pattern scan of the software page copy found no tells.
- Homepage hero photo no longer moves (removed the rise and "breathe" animation that made it look like it was hanging, `home.css`).
- Phones and tablets: the menu button is a three-dot icon on the left of the logo; on phones the WhatsApp button says "WhatsApp" instead of the number (`Header.jsx`, `layout.css`, `DotsThreeVertical` in `Icon.jsx`).
- Phones (640px and below): root font size 80%, so headings, buttons and rem spacing are 20% smaller; body copy stays at 14px, small text at least 12px, form fields 16px; section space 40px (`tokens.css`, `base.css`). Client logos show 10 on phones, with the 100+ card across the row (`home.css`).
- Tests: eslint clean, `npm run build`, homepage at 375px (no overflow, 10 logos, header layout, band) and desktop checked in the browser, no console errors.

## 6 Dec 2026: business software pages, merged homepage card, ratings strip

- 10 new service pages in a new `software` category (`src/data/services/software.js`): hospital management software and clinic CRM, restaurant POS, hotel management (PMS), HRMS and payroll, real estate CRM, custom ERP, custom CRM, event management, manufacturing management and school management software. Category defaults (steps, why us, CTA, related, FAQs) in `shared.js`; quick answers (how to choose, ready-made vs custom, timeline) in `answers.js`; titles and descriptions in `pricing.js` (no price, "Custom quote", work starts within 1 week); sample hero pictures in `heroVisuals.js`; share images in `public/brand/og/`; sitemap updated (91 URLs). No portfolio section until real software work exists. WhatsApp automation links to the existing WhatsApp AI agent page.
- Header Services menu: "Website and E-commerce" is now one group, plus a new "Business Software and CRM" group (`SERVICE_GROUPS` in `src/data/services/index.js`, `nav.json` regenerated).
- Homepage services: the Website and E-commerce cards are merged into "Website and E-commerce Development" (WordPress, custom websites, Shopify, WooCommerce) and a new "Business Software and CRM" card links Hospital management, Restaurant POS, ERP and Custom CRM (`src/data/services.js`).
- Footer ratings strip on every page, as stated by the owner: 5.0 rating on Google, 4.7 on IndiaMART, 100% projects delivered, client satisfaction as our goal (`SITE.trust` in `src/data/site.js`, `Footer.jsx`, `.site-footer__trust` in `layout.css`). No AggregateRating schema, since these are our own figures.
- New Phosphor icons in `Icon.jsx` for the software pages and stars.
- Tests: eslint clean, `npm run build` (90 pages + 404 + homepage), each software page has one H1, its own title and FAQPage schema, ratings strip in every page, homepage cards and a software page checked in the browser at desktop and 375px (no horizontal overflow).

## 6 Dec 2026: real pictures instead of drawn skeleton mock-ups

- About page "Websites and Catalogs That Help Customers Choose You": the drawn product-page mock-up (grey boxes, lines and badges) is replaced by our real Helium Foils brochure and Aditya Enterprises website picture (`StoryGraphic` in `src/pages/AboutStudioPage.jsx`, `.story-photo` in `src/styles/about-studio.css`; old `.story-art` styles removed).
- Logo Design and Mobile App UI Design were the last service pages on the drawn hero card. They now use real work: the Cleome packaging photo and our four live client websites (`src/data/services/heroVisuals.js`, `public/brand/service-heroes/logo-design*.webp`, `app-ui*.webp`). No built page uses the drawn card now.
- Catalog design page, "What is online catalog design": the drawn page diagram (grey circle, placeholder lines, label pills) is replaced by the real AS Technology catalog picture with a caption (`PageAnatomy` in `src/pages/CatalogDesignPage.jsx`, `.cd-anatomy` in `src/styles/catalog-page.css`).
- Tests: eslint clean, `npm run build`, no `cd-art` markup in any built page, About, Logo Design and App UI pages checked in the browser with no console errors.

## 6 Dec 2026: critical CSS and page speed

- Every prerendered page now links the CSS of its own page chunk (Vite manifest, `build.manifest` in `vite.config.js`). Before, service, blog, about and other inner pages got their main stylesheet only after JavaScript loaded, so the static HTML painted unstyled first.
- `scripts/prerender-head.mjs` runs `beasties` (new devDependency) on every page: the CSS rules the page uses are inlined in `<head>` and the full stylesheets load without blocking the first paint (media swap, with a noscript fallback).
- Images below the first screen were already `loading="lazy"`; the logo and hero image stay eager and preloaded.
- Tests: `npx eslint .` clean, `npm run build` (80 pages + 404 + homepage), all 205 referenced assets exist, page checked with only its inlined critical CSS (styled correctly), client-side navigation loads page CSS with no console errors, homepage at 375px has no overflow.

## 6 Dec 2026: footer industry links only on service pages

- The footer industry band no longer shows on the homepage or other pages. On a service page it shows only the industry links of that page's own main category ("Catalog design by industry" and so on). `footerGroupFor()` in `src/data/services/nav.js`; `src/components/layout/Footer.jsx`; `src/styles/layout.css`.
- Removed the duplicate Earth Shine card from the Cosmetics Packaging Design portfolio (`industries-design.js`).
- Tests: eslint clean, `npm run build` (80 pages), homepage and About page have no band, catalog, hospital and AI pages show their own group.
- Page changes now jump straight to the top (`behavior: 'instant'` in `src/components/layout/Layout.jsx`); the smooth scroll in base.css is left for in-page links only.
- SEO audit of all 81 built pages (ecc:seo checklist: titles, descriptions, H1, canonicals, robots, sitemap, JSON-LD, alt text, image sizes, internal links, orphans). No high or medium issues. Fixed: BreadcrumbList added to blog posts, the blog index, Careers and Our Services; industry pages' breadcrumb schema now includes the parent service like the visible trail; blog posts get a publisher; five case study titles, four guide titles, the blog index title and description, seven case study descriptions and the company profile description trimmed to 60 / 160 characters. Homepage title shortened to "Web Development & Digital Marketing in India | Coding Media" (59 characters) with the owner's OK (`src/data/hero.js`, `index.html`); the H1 is unchanged.

## 6 Dec 2026: industry service pages (owner's 60-topic brief) and footer links

- 19 new industry pages, built on the shared service page design and linked from the footer only (`menu: false`). Website design: real estate, restaurant, school, hotel, diagnostic lab, jewellery e-commerce. Social media: dentists, coaching institutes, Facebook ads for car dealers. Catalog design: furniture, lighting, textile and fabric, tile and sanitaryware, handicraft export. Graphic design: cosmetics packaging. Brochure design: pharmaceutical brochures. AI agents: WhatsApp booking for car service, candidate screening for recruiters, quotation assistant for chemical distributors.
- The other 38 topics are merged into 16 existing pages (`src/data/services/industry-topics.js`). Each one gets an industry card listed first, one buyer FAQ (in the FAQPage schema too) and Related links to the new pages.
- Page template (`ServiceDetailPage.jsx`):
  - Optional `ctaLabel` ("Website enquiry", "Catalog enquiry", "Discuss your project").
  - Parent service in the breadcrumb.
  - "What to send us for a quote" list (`inputs`).
  - Labelled example workflow for AI pages (`workflow`).
  - Industry pages drop the shared "Why choose" block.
- Footer: a new "Industries we serve" band groups every footer-only page by service (`footerGroup`, written to `nav.json` by `gen-service-nav.mjs`). The old "Catalog and profile design" column moved into it.
- Images: hero (`public/brand/service-heroes/`) and share images (`public/brand/og/`) for the new pages, made from our own client work or the parent page's sample picture. Sources are in `docs/ASSET_SOURCES.md`.
- Prices come from `pricing.js` only: websites from ₹24,000, catalogs ₹959 per page, AI agents from ₹96,000. Social media, packaging and brochure pages are quoted.
- Sitemap: 19 URLs added.
- Files:
  - New: `src/data/services/industries-shared.js`, `industries-web.js`, `industries-marketing.js`, `industries-design.js`, `industries-ai.js`, `industry-topics.js`.
  - Changed: `src/data/services/index.js`, `pricing.js`, `heroVisuals.js`, `landing.js`, `src/data/ctaImages.js`, `src/pages/ServiceDetailPage.jsx`, `src/components/layout/Footer.jsx`, `src/components/ui/Icon.jsx`, `src/styles/catalog-page.css`, `src/styles/layout.css`, `scripts/gen-service-nav.mjs`, `public/sitemap.xml`.
- Tests:
  - eslint is clean.
  - `npm run build` passed (80 pages prerendered).
  - No duplicate titles, H1s or paths.
  - Titles are 60 characters or fewer and descriptions 160 or fewer on the new pages.
  - The built HTML has one H1, a canonical tag, FAQPage schema and its own share image on each page checked.
  - Checked in the browser at desktop width and 375px: real estate, car service agent, furniture catalog, dentists, and social media with its merged topics.







## 6 Dec 2026: WhatsApp quote card on blog posts

- The blog sidebar form (name, mobile, message) is replaced by `WhatsAppQuote`: the buyer taps what they need and whether their content is ready, then sends a prefilled WhatsApp message. WhatsApp already gives us their name and number. The card also has a "Call us" link and the 2017 / 100+ clients trust line from About. Options per post: `QUOTE` in `src/data/blog.js`.
- The mid-article work gallery now ends with "Chat on WhatsApp" (message names the article) and "Call us: +91 83064 71487" in place of "Get a free quote", because on phones the sidebar card sat below the whole article.
- On desktop the card stays in view while scrolling (sticky). On phones it stays below the article (owner asked to keep it there); the gallery buttons cover mid-article enquiries.
- Files: `src/pages/BlogPage.jsx`, `src/data/blog.js`, `src/styles/blog.css`.
- Tests: eslint clean; `npm run build` passed (61 pages prerendered). Checked in the browser at 1024px and 375px: chips toggle, the WhatsApp link carries the chosen answers, no horizontal overflow.

## 6 Dec 2026: blog post layout for buyers

- Every blog post (catalog cost post and all buying guides) now opens with a tinted (#F3F3F3) title band (`PostHero`) holding the H1 and a description line (`lede`, no prices), then the article and sidebar.
- FAQs use the site accordion (`FaqAccordion`, the homepage `.faq-item` design). The catalog cost post's FAQ now also outputs FAQPage JSON-LD.
- Sidebar quote form: same width, about 20% shorter (565px to 450px measured at 1366px) with smaller text, padding and a shorter message box.
- New "work" gallery (`WorkGallery`, `WORK` in src/data/blog.js) inside each post after the first section: four real client pictures per topic (brochures, catalogs, company profiles, packaging, labels, websites), plain pictures with no link, then Get a free quote. The catalog post's two linked case study images were replaced by this gallery (case studies stay on the homepage and /case-studies/ only).
- Tests: eslint clean; `npm run build` OK; dev server: brochure, catalog and website posts show the band, gallery mid-article (4 images loaded), accordion FAQ, one H1; 375px no horizontal overflow; brochure article body still 6,209 characters.

## 6 Dec 2026: brochure design cost article (blog series, post 1)

- /blog/brochure-design-quotation-india/ (URL kept) rewritten in place as "How Much Does Professional Brochure Design Cost in India?" for decision-makers (owners, marketing heads, purchase managers). SEO title "Brochure Design Cost in India: What Drives the Quote | Coding Media", new meta description. Sections: cost drivers, finished content versus agency-built content (comparison table and two worked examples, no prices), print file versus WhatsApp PDF, approval checklist, how to get a quote with an inline link to /brochure-design-service/, three FAQs with FAQPage JSON-LD. No brochure rate is confirmed (`from: null` in pricing.js), so the article gives none. Promises match legal.js and the brochure service data. Body text 6,209 characters (p, li and table cells, headings and CTA excluded), counted in the browser and in dist.
- Template: `BuyingGuidePost` renders guides with an `article` field as long-form posts (`ArticleBody` in BlogPage.jsx), `faqSchema` and `plain` in blog.js, `seoTitle` override, prerender noscript reads the new fields, new `.blog__table-wrap` and `.blog__checklist` styles. Other guides unchanged.
- Series plan (owner, 6 Dec 2026): two buyer-intent articles each for brochure, company profile, PowerPoint and pitch deck, website development, social media marketing, AI agent development and packaging design; review the catalog articles before adding new ones. Remaining: everything after this first brochure article.
- Tests: eslint clean; `npm run build` OK; dist: title, canonical, one H1, FAQPage, service link; dev server desktop and 375px (table scrolls inside its box, no page overflow), listing card shows the new title, no console errors.

## 6 Dec 2026: project design skill

- New project skill `.claude/skills/coding-media-design/SKILL.md`: the design system as it exists in the code (colour tokens and where each is used, Plus Jakarta Sans type scale, 80/48px section spacing, section heads, radius, reusable components, button colours and approved labels, icons, real-work image rules, breakpoints, motion, accessibility) and a finish checklist. The SEO skill and CLAUDE.md point to it.

## 6 Dec 2026: project SEO skill

- New project skill `.claude/skills/coding-media-seo/SKILL.md` (owner's request): the order to work in for any page copy, meta, FAQ, new route or SEO audit. It points to the CLAUDE.md rules, the humanizer skill, the data files that hold prices and promises, the prerender and sitemap steps, the build checks, and which claude-seo plugin skill to use for each kind of audit.

## 6 Dec 2026: header and footer menus

- Header menu (`NAV_LINKS` in src/data/site.js): Case Studies removed (owner). Now Services, About Us, Blogs, Contact Us.
- Footer Quick links use the new `FOOTER_LINKS`: Services (opens /our-services/), Case Studies, About Us, Careers, Blogs, Contact Us. The separate "Our Services" and FAQ items are gone; FAQ stays in the footer bottom row.
- Tests: eslint clean; dev server: header and footer links as listed, no console errors.

## 6 Dec 2026: Our Services page at /our-services/

- New `src/pages/OurServicesPage.jsx` + `src/styles/our-services.css` from the owner's brief, replacing the browser redirect to /#services. H1 "Design, Development and Marketing Services"; hero with Send enquiry (WhatsApp, green) and Explore services (scrolls to the grid); hero picture `public/brand/our-services-hero.webp` composed from real work (Helium Foils catalog mockup, Aditya Enterprises website screenshot), no text overlay, shown after the copy on phones. Six service cards (3/2/1 columns) with 16 links to existing service pages; four "Why Businesses Choose Coding Media" cards with AEM and AG Light examples; six FAQs with FAQPage JSON-LD (prices from pricing.js and catalogDesign.js); closing enquiry line.
- SEO: `OUR_SERVICES_SEO` (title and meta from the brief); prerender writes full HTML with CollectionPage and breadcrumb JSON-LD; added to public/sitemap.xml.
- Linked from the footer Quick links only: the footer "Services" link now opens /our-services/ (owner). Header unchanged.
- Tests: eslint clean; `npm run build` OK (61 pages; title, canonical, H1 and FAQPage in dist/our-services/index.html); dev server desktop and 375px (no horizontal overflow, image after copy on mobile), Explore services scroll works, footer link present, no console errors.

## 6 Dec 2026: buyer-focused copy for About story and homepage "why hire us"

- About page story section (`AboutStudioPage.jsx`): heading "Good design makes it easier to buy" replaced by "Websites and Catalogs That Help Customers Choose You", with a new description line.
- Homepage section (`Compare.jsx`, `src/data/compare.js`): heading now "Why Businesses Hire Us for Websites and Design" (`STRENGTHS_HEAD`). Six cards rewritten around what new buyers ask before hiring: cost known upfront, easy enquiries on phones, built to be found on Google, ownership of the finished work, one team, help after launch. Each promise matches the Terms and FAQ pages. No prices or delivery times (homepage rule).
- Pending: new image for the About story section (owner to supply from Figma).
- Tests: eslint clean; dev server, both sections render, no console errors.

## 6 Dec 2026: Careers page, brand colours and typography on every case study

- /careers/ (live URL, kept) is now a full page, `src/pages/CareersPage.jsx` + `src/styles/careers.css`, built with the homepage's section heads, service cards and FAQ accordion (owner's request). H1 kept from the live page: "Be Part of Our Growing Tech Team". Sections: hero with Chat on WhatsApp (prefilled apply message) and Email your CV, the kinds of work we hire for, Core Values (Integrity, Excellence, Innovation, from the live page), How to Apply in three steps, four FAQs with FAQPage JSON-LD. No vacancies are listed because none are confirmed. New `CAREERS_SEO` in `src/data/pageSeo.js`, used by the page and `scripts/prerender-head.mjs`. `PENDING_PAGES` in App.jsx is now empty. `FilmSlate` added to Icon.jsx.
- Every case study gets a "<Client> Brand Colours and Typography" section before the CTA (`BrandSection` in `CaseStudyPage.jsx`, data in new `src/data/caseStudyBrands.js`, styles `.cd-cs__brand*` in catalog-page.css). Colours and font names were read from each client's final print PDF (main fills and text colours by area, embedded font names). AG Light's PDF has unnamed fonts (Figma export), so it shows the colour palette only. Fonts are named, not loaded.
- Tests: eslint clean; `npm run build` OK (dist/careers has the new H1, title and FAQPage; all case studies have the brand section); dev server at desktop and 375px, no horizontal overflow, no console errors.

## 6 Dec 2026: AG Light case study in snapshot, background, problem, solution, results order

- Owner's request, AG Light only (/case-studies/led-lighting-catalogue-design/, URL unchanged). New optional `page.story` field in `src/data/projects.js` (snapshot, snapshotFacts, background, problem, solution, results). When a project has it, `CaseStudyPage.jsx` shows the outcome headline and a Client/Service/Result snapshot in the hero, then Background, Problem (with three "why" cards), Solution (five numbered steps) and Results (four counts) in place of the at-a-glance and brief sections. Other case studies are unchanged.
- H1 now "LED Lighting Catalog Design for AG Light: 7 Series, Every Size in One Catalog". Results are counts from the finished catalog only; no sales figures were invented (a note says client numbers are shared only with approval). Copy run through the humanizer skill.
- Styles: `.cd-cs__snapshot`, `__why`, `__steps`, `__stepno`, `__stats`, `__note` in `src/styles/catalog-page.css`.
- Tests: eslint clean; `npm run build` OK, prerendered HTML has all four sections; dev server at 1366px and 375px (no horizontal overflow, no console errors).

## 6 Dec 2026: Case Studies in the menu

- `NAV_LINKS` in `src/data/site.js` gets "Case Studies" (/case-studies/, new `ROUTES.caseStudies`) after Services, at the owner's request. It shows in the desktop header, the mobile menu and the footer Quick links, and is highlighted on /case-studies/ and every case study page.
- Tests: eslint clean; dev server at 1024px and 1366px (fits on one line, no overflow, active on a case study page) and 375px (mobile menu).

## 6 Dec 2026: portfolio cards no longer link, enquiry instead

- Owner's request: case studies appear only in the homepage case study section (first three) and on /case-studies/ (all). Portfolio cards are plain pictures with no link, so visitors enquire from the page.
- Catalog page (`CatalogDesignPage.jsx`, `CATALOG_CASE_STUDIES` in catalogDesign.js): cards no longer open case studies; new "Want a catalog like this for your business?" box with the Get a free quote button under the grid; section line rewritten to point to WhatsApp.
- Service pages (`ServiceDetailPage.jsx`): `WorkCard` no longer links, and the "Read the ... case study" button beside the quote button is gone (the case study still appears in the Service JSON-LD `subjectOf`).
- Homepage portfolio (`OurWork.jsx`): print and packaging cards no longer link to service pages. Live client website cards still open the client's site in a new tab.
- Homepage case studies (`CaseStudies.jsx`): removed the unused "design sample" filler cards; it shows the first three case studies and the View all case studies button.
- Tests: eslint clean; `npm run build` OK; dev server: catalog page 6 cards with 0 links and the quote box, brochure page 6 cards with 0 links and only Get a free quote, homepage portfolio 6 cards with 0 links, homepage case studies 3 cards plus View all; no console errors.

## 6 Dec 2026: "catalog" spelling site-wide, solid header

- Visible text now says "catalog" / "catalogs" instead of "catalogue" / "catalogues" everywhere (394 changes in src/data, pages, components and prerender-head.mjs), at the owner's request. The catalog page H1 and title are now "Product Catalog Design Services in India". Unchanged: every URL and slug (case studies, blog post, industrial/electrical/mattress landing pages), image file names, code identifiers, and the client's printed title "AG's Customz Catalogue". The `kind` value 'Catalogue' and the blog `COVERS.catalogue` key were renamed together with their readers.
- Header is solid white with no blur, so content scrolling under it no longer shows through (layout.css).
- Tests: eslint clean; `npm run build` OK; built HTML has no visible "catalogue" left except the client title; catalog page in dev: H1 and title correct, no console errors.

## 6 Dec 2026: mobile bottom bar, full static HTML, lazy pages, real 404

- Mobile bottom bar (`MobileBar.jsx`, `.mbar` in layout.css) at 900px and below: Home, Services, WhatsApp, Our work, Call us. Replaces the floating WhatsApp button at those widths; the cookie notice moves above it. The homepage portfolio section got `id="work"`.
- Full prerender: `src/entry-server.jsx` renders each page with React at build time and `prerender-head.mjs` writes it into `#root`, so crawlers and AI tools that do not run JavaScript read the whole page (H1, copy, FAQs, prices). The noscript copies are gone; the browser hydrates the HTML (`main.jsx` uses `hydrateRoot` when `#root` has content).
- Real 404: `dist/404.html` (noindex, no canonical). `public/.htaccess` serves it with a 404 status on Apache and sets nosniff, Referrer-Policy, Permissions-Policy and X-Frame-Options headers. Other hosts need their own setting (see remaining items).
- Lazy pages: every page except the homepage is its own chunk. Header, footer, router and homepage now use `src/data/services/nav.js` (from the generated `nav.json`, written by `scripts/gen-service-nav.mjs` in `predev` and `build`). Main JavaScript bundle 1.09 MB to 732 KB (gzip 297 KB to 204 KB).
- Counters show the real numbers (10 Yrs, 100+) in the HTML and animate from 0 only when the animation starts (About.jsx, useCountUp). The hero badges no longer repeat their text in a screen reader copy.
- Tests: eslint clean; `npm run build` OK; all 61 sitemap URLs in dist have one H1, over 200 words of body text, a self canonical and no noscript block; 404.html is noindex with no canonical. Browser (vite preview, 375px and 1024px): no console or hydration errors on the homepage, a service page and About; bar shows on mobile and is hidden on desktop; Services, Our work and Home scroll to the right place and mark the active tab; no horizontal overflow; no link or button without an accessible name.

## 5 Dec 2026: removed unused files and an extra package

- Deleted source files nothing imported: `src/pages/AboutPage.jsx`, `PortfolioPage.jsx`, `ServicePage.jsx`, `ServicesHubPage.jsx`, `src/components/home/StudioShowcase.jsx`, `src/components/ui/PortfolioMock.jsx`, `src/data/servicePages.js`, `src/styles/case-study.css`, `portfolio.css`, `service-page.css`, and a duplicate font (`src/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2`; the copy in `public/fonts/` is the one in use).
- Deleted 173 public images (about 16 MB) that no code, data file, sitemap or index.html uses: the case study page scans in `public/projects/*/page-02...` onwards (the case studies show a text page guide, not page images; covers and `page-01-cover` stay), client logos no longer in `clients.js`, old brand images (`about-*`, `catalog-*hero*`, `coding-media-logo-tagline*`) and old drawn samples in `public/portfolio/`.
- Deleted working leftovers: `_claude_src.tar`, `site.tar`, two AG Light PNGs in the project root and `docs/_tmp_claude/`.
- `npm prune` removed `@fontsource-variable/manrope`, which was installed but not in package.json. All seven packages in package.json are used, so it is unchanged.
- How unused files were found: an import graph from `src/main.jsx` (including `import.meta.glob` and CSS `url()`), and every data module loaded through Vite so paths built from template strings were resolved.
- Tests: eslint clean, build OK (60 pages + homepage), no file in `dist/` references any deleted path.

## 5 Dec 2026: SEO audit (claude-seo), static HTML for company pages and case studies

- Audit of the production build with the claude-seo plugin: `docs/SEO_AUDIT_2026-12-05.md` (findings, what was fixed, open items).
- /about-us/, /contact-us/, /careers/, /case-studies/ and the 7 case studies had no static HTML and were served the homepage's title and canonical until JavaScript ran. `scripts/prerender-head.mjs` now writes them (`companyPages`) with their own head, JSON-LD and noscript text. Their titles and descriptions moved to the new `src/data/pageSeo.js` (used by AboutStudioPage.jsx, ContactPage.jsx, CaseStudiesPage.jsx and PendingPage.jsx). `Seo.jsx` removes `#ld-static-page` on load so no page has two copies.
- Tests: eslint clean on changed files, build OK (60 pages + homepage); crawl of dist: all 61 sitemap URLs built, unique titles and descriptions, self canonicals, one H1 each, JSON-LD parses; browser check of /about-us/, /contact-us/, /careers/ and a case study after load: correct title, canonical and H1, only React's JSON-LD, no console errors.

## 5 Dec 2026: consistent buttons

- One button style everywhere: `.btn--md`, `.btn--lg` (`src/styles/base.css`) and `.cd-btn` (`src/styles/catalog-page.css`) are all 50px tall (`--btn-h`), 16px (`--fs-btn`), 24px side padding, 1.5px border. All WhatsApp buttons use one green, `--c-whatsapp` #15803d with hover `--c-whatsapp-hover` (tokens.css), replacing five different greens in home.css, contact-page.css, blog.css, layout.css and catalog-page.css.
- Labels in sentence case, one wording per action, checked against the humanizer rules (no title case on every item, plain verb first): Get a Quote, Get a Free Quote, Free Quote, Talk to Us, Fix My Catalog, Get a Catalogue/Brochure Quote, Enquiry on WhatsApp and Discuss your project became "Get a free quote"; Ask/Message us on WhatsApp became "Chat on WhatsApp"; Call Us became "Call us"; View Portfolio (jumps to the work section) became "See our work"; See all case studies became "View all case studies"; Explore services became "View our services"; Back to Home and Home became "Back to home"; More About Us became "More about us"; the WhatsApp form button became "Send on WhatsApp". Files: Hero.jsx, HeroCentered.jsx, Compare.jsx, About.jsx, ContactForm.jsx, AboutStudioPage.jsx, AboutPage.jsx, PendingPage.jsx, CaseStudyPage.jsx, CaseStudiesPage.jsx, CatalogDesignPage.jsx, ServicesHubPage.jsx, FaqPage.jsx, NotFoundPage.jsx, ServiceDetailPage.jsx, BlogPage.jsx.
- Tests: eslint clean, build OK; Playwright inventory of every button on every sitemap page, a case study and the 404 page: all are 50px tall, 16px, 600 weight, with one green and one navy.

## 5 Dec 2026: TSS Vision, DP World and Seizo logos added

- Owner-supplied logos trimmed of white space and saved as `public/clients/tss-vision.webp`, `dp-world.webp` and `seizo.webp`. In `src/data/clients.js` DP World is 1st, Seizo Technology 4th and TSS Vision 6th (owner moved TSS Vision from 1st the same day); 23 logos in all.
- Tests: eslint clean, build OK; homepage screenshot at 1366px shows the new order.

## 5 Dec 2026: three client logos removed

- Removed the Era93, Microtek Transformers and Roadrock logos from the homepage client logos (`src/data/clients.js`); `ClientLogos.jsx` now shows the whole list (20 logos). Their brochure mockups in service page portfolios are unchanged.
- Tests: eslint clean, build OK; homepage renders 20 logos and none of the three.

## 5 Dec 2026: sharp logo (slogan removed)

- Header and footer logo is the owner's 1536x344 logo artwork only, no slogan (the owner tried "Build Digital Trust" under the logo, then asked for the logo alone the same day). `public/brand/coding-media-logo.webp` is that file (lossless, also used by the Organization schema); `coding-media-logo-304.webp` and `-456.webp` are lossless 2x and 3x copies for the 34px tall logo, served by `src/components/ui/Wordmark.jsx` with srcset.
- Tests: eslint clean, build OK; Playwright at 1366px and 390px loads the sharp file at 152x34.

## 5 Dec 2026: no prices in heroes, Services dropdown hover fix

- Hero points on every service page now show the delivery time only (`points` in `src/data/services/index.js`); the catalogue page hero point (`src/data/catalogDesign.js`) and the electrical and mattress hero intros (`src/data/services/landing.js`) no longer say ₹959 per page. Prices stay in the cost sections, FAQs and meta descriptions.
- Header: clicking About, Blogs or Contact set the Services menu's "held shut" flag, so the dropdown only opened on the second hover. The flag is now set only for clicks inside the dropdown and cleared after navigation when the pointer is not over it (`src/components/layout/Header.jsx`).
- Tests: eslint clean, build OK; Playwright scan of every sitemap page found no ₹ amount in any service hero; Services opens on the first hover after clicking About, Blogs and Contact, and stays shut right after a dropdown link click.

## 5 Dec 2026: portfolio page removed, footer Home link removed, blog card images, email enquiry form

- Removed the /portfolio/ page at the owner's request: deleted `src/pages/PortfolioPage.jsx` and `src/styles/portfolio.css`, the route in `src/App.jsx`, `ROUTES.portfolio` and the Portfolio nav link in `src/data/site.js`, the sitemap entry, the llms.txt line (`scripts/prerender-head.mjs`), the homepage "View full portfolio" button (`OurWork.jsx`), the catalog page "View Portfolio" button, the service page note link and the 404 page card. Page-only data removed from `src/data/portfolio.js`. The URL now shows the 404 page. It was a new page (2 Dec 2026), not an indexed live URL. The homepage portfolio section and service page portfolios stay.
- Removed the Home link from the footer Quick links (`Footer.jsx`).
- Blog list cards: pictures now use their real 3:2 shape with real width and height (`BlogPage.jsx`, `blog.css`), so they are no longer cut into a short 1200x630 strip.
- Enquiry form (`ContactForm.jsx`): emails enquiries through Web3Forms when `SITE.formKey` is set, WhatsApp fallback otherwise; blue Send button, sent and error states, honeypot (`home.css`).
- Tests: eslint clean; build wrote 49 pages (the blog pages and their sitemap entries from the PC copy are now in the repo too); Playwright image audit of every sitemap page at 1366px (DPR 1) and 390px (DPR 3) using real file pixel sizes: no stretched images, no low-resolution card images; only the three small client logos (Splash, Shambhu Engineering, HBI) are below 2x on phones, and the About hero photo is cropped on purpose.

## 5 Dec 2026: Sharp card pictures site-wide, favicon

**Task:** owner: card picture ratio was cropping and blurring pictures (homepage case study cards); add a favicon.

**Files changed:** `src/styles/home.css` (case study card picture frame follows the 16:10 cover instead of a fixed 200px strip; homepage portfolio photo cards 3:2 to match the mockups; no zoom or lift on hover), `src/styles/catalog-page.css` (service page portfolio pictures 3:2 instead of 4:3; no lift on portfolio and case study list cards), `src/styles/portfolio.css` (no lift on /portfolio/ cards). Favicon: `public/favicon.svg` redrawn as the Coding Media diamond mark (was a placeholder), `public/favicon.ico` (16, 32, 48), `public/favicon-32x32.png`, `public/apple-touch-icon.png`, links in `index.html` (all 43 prerendered pages carry them).

**Tests run:** `npm run build`; Playwright: case study picture frame 382 x 239 at 1366px (16:10, full cover visible), favicon served (200), no console errors.

## 5 Dec 2026: Watermark-free pictures, no dummy portfolios

**Task:** owner: remove watermarked pictures across the site and use the right ones; remove the portfolio section from any page that only has dummy work.

**Files changed:** `public/projects/helium-foils/cover.webp` and `page-01-cover.webp` (the only watermarked pictures in use; rebuilt from the owner's clean Helium Foils mockup), `public/brand/og/brochure-design.jpg` (same), `src/data/projects.js` (Helium Foils cover alt and size). `src/pages/ServiceDetailPage.jsx`: drawn sample layouts are never shown; a service page with no real work has no portfolio section and no View Portfolio button (video editing, UI/UX, book cover, SEO, social media, Google Ads, content marketing, the four AI agent pages, website UI, app UI, UX audit, landing page). `src/data/portfolio.js`, `src/pages/PortfolioPage.jsx`: the AI agents block of /portfolio/ (drawn samples) removed, copy updated.

**Checked:** contact sheets of every case study cover, page samples, service hero and share image; only Helium Foils carried the watermark. The other Helium Foils inside pages are still watermarked but no page shows them.

**Tests run:** `npm run build`; Playwright crawl of all sitemap pages: no drawn samples left in any portfolio, no broken images, no overflow, no console errors.

## 5 Dec 2026: Blog title size, sticky quote form, Explore buttons

**Task:** owner: smaller blog title, sticky quote form on the right, an Explore brochure design button.

**Files changed:** `src/styles/blog.css` (post and index H1 at the homepage section title size, 36px; quote form sticky below the header from 901px; `.blog__cta`), `src/pages/BlogPage.jsx` (the "Explore ..." link at the end of each post is now a button), `src/pages/PortfolioPage.jsx`, `src/data/portfolio.js`, `src/styles/portfolio.css` (/portfolio/ catalogue block shows Explore catalogue design and Explore brochure design buttons).

**Tests run:** `npm run build`; Playwright 1366px: H1 36px, form stays 96px from the top while scrolling, button white on blue; 390px: no overflow, no console errors.

## 5 Dec 2026: Portfolio cards no longer open case studies

**Task:** owner: don't merge the case studies and the portfolio.

**Files changed:** `src/data/portfolio.js`: homepage portfolio cards (AG Light, Maral Overseas, Tri6, AS Technology, Helium Foils) and the /portfolio/ catalogue cards open the catalogue or brochure design service page instead of a case study; the /portfolio/ catalogue block's button is "Explore catalogue design" instead of "View all case studies". Case studies stay in their own homepage section and at /case-studies/.

**Tests run:** `npm run build`; Playwright: every homepage portfolio tab links to service pages or live sites, /portfolio/ has no case study links, no console errors.

## 5 Dec 2026: Blog posts and site-wide typography match the homepage

**Task:** owner: blog post typography should match the homepage, add a picture, remove the "Blogs" link above the title; homepage typography on all pages; services cards at the bottom of every blog page.

**Files changed:** `src/pages/BlogPage.jsx` (breadcrumb link removed; featured picture under the H1 from `COVERS` in `src/data/blog.js`, real work matched to each topic; blog index cards use the same pictures; the homepage `Services` section at the bottom of the blog index and every post), `src/data/blog.js` (catalogue cost post reads the owner's rate from `CATALOG_PRICE`, so it shows ₹959 per page instead of the old ₹800), `src/styles/blog.css`, `src/styles/catalog-page.css` (service, portfolio, FAQ, legal and case study pages: page H1 at the homepage display size, section titles and body text at the homepage sizes), `src/styles/contact-page.css` (contact H1 at the display size). Blog files came from the PC copy (built outside this repo) and are now in git.

**Tests run:** eslint, `npm run build`, Playwright at 1366px and 390px: computed H1/H2/H3/body sizes now match the homepage (53px / 36px / 18.4px / 17.28px at 1366px) on 12 pages; blog posts have one H1, no breadcrumb, the featured picture loads, 6 service cards at the bottom, no overflow, no console errors.

## 5 Dec 2026: Keyword and service pages focused on enquiries

**Task:** owner (screenshot of the electrical catalogue page): don't show catalogue details; every page should focus on buyer intent and enquiries.

**Files changed:** `src/data/services/landing.js` (Project Sample blocks with spec tables removed from the industrial, electrical, mattress and company profile pages; inside-page portfolio cards replaced with finished mockups: AG Light, TSS Vision, Seizo, Roadrock; hero points now give delivery time; copy and FAQs rewritten around price, time and what to send for a quote; "Jaipur" dropped from the copy), `src/pages/ServiceDetailPage.jsx` (`Sample` removed; every service page gets an enquiry box under the portfolio with Get a Quote and the case study link), `src/data/services/schema.js`, `src/styles/catalog-page.css` (`.cd-sample*` and `.cd-work__page` removed, `.cd-work__ask` added).

**Tests run:** eslint, `npm run build` (42 pages prerendered), Playwright at 1366px and 390px on the four keyword pages, brochure design and catalog design: one H1, no spec tables, no broken images, no overflow, no console errors.

## 4 Dec 2026: keyword pages for catalogue, brochure and company profile buyers

**Task:** owner's buyer-intent keyword plan (catalogue price per page, 8-page catalogue cost, industrial, electrical and mattress catalogues, brochure company, corporate brochure cost, company profile design). Owner chose India-wide headings, no Jaipur in titles. New pages linked from the footer only.

**Files:** `src/data/services/landing.js` (new), `src/data/services/index.js`, `pricing.js`, `shared.js` (`costT`, `costSub`), `schema.js` (unitText page), `answers.js`, `design.js` (brochure H1, about, cost section, example), `extras.js` (brochure intro and title), `heroVisuals.js`, `src/data/catalogDesign.js` (title, H1 name, ₹959 per page, `CATALOG_PACKAGE`, cost section, two price FAQs), `src/data/faqPage.js`, `src/data/ctaImages.js`, `src/pages/CatalogDesignPage.jsx`, `src/pages/ServiceDetailPage.jsx`, `src/components/catalog/CdBlocks.jsx`, `src/components/layout/Footer.jsx`, `src/components/ui/Icon.jsx` (12 icons), `src/styles/catalog-page.css`, `src/styles/layout.css`, `scripts/prerender-head.mjs`, `public/sitemap.xml`, 4 hero and 4 share images.

**Changes:** catalogue page title "Product Catalogue Design Services in India | ₹959/Page" and H1 "Product Catalogue Design Services in India" (URL unchanged, owner's request overrides the keep-the-H1 rule for this page); "Catalogue Design Price Per Page in India" section with the 8-page example. Brochure page H1 "Brochure Design Company in India" and a "Corporate Brochure Design Cost in India" section with an 8-page example and no rupee figure (no owner price yet). Four new pages with real samples: AS Technology burnout furnace spec table, AG Light round donut light table, Helium Foils profile page figures, standard Indian mattress size chart.

**Tests:** `npm run build` (prerender wrote all pages), eslint on the changed folders, Playwright at 1366 and 390 px on the six pages: H1s correct, no horizontal overflow, no console errors.

**To confirm with the owner:** ₹959 is now shown as a per-page rate; brochure and company profile prices; that the Soft Comfort mattress brochure images are our work.

## 4 Dec 2026: Privacy Policy, Terms, Cookie Policy, cookie notice and FAQ page

**Task:** owner asked for privacy policy, terms and conditions, cookie and cache information, and an FAQ page.

**Files changed:** `src/data/legal.js` (new: text of the three legal pages, `legalSchema()`), `src/data/faqPage.js` (new: 18 questions in 5 groups, `faqSchema()`, prices read from `pricing.js` and `CATALOG_PRICE`), `src/pages/LegalPage.jsx`, `src/pages/FaqPage.jsx`, `src/styles/legal.css` (new), `src/components/layout/CookieNotice.jsx` (new), `src/components/layout/Layout.jsx`, `src/components/layout/Footer.jsx` (FAQ in quick links; FAQ and legal links in the bottom bar), `src/components/catalog/CdBlocks.jsx` (`Faq` takes an optional `link` per item and `firstOpen`), `src/styles/layout.css`, `src/data/site.js` (`ROUTES.faq`, `privacy`, `terms`, `cookies`), `src/App.jsx`, `scripts/prerender-head.mjs` (static head, JSON-LD and noscript text for the four pages; llms.txt links), `public/sitemap.xml`.

**URLs added:** `/faq/`, `/privacy-policy/`, `/terms-and-conditions/`, `/cookie-policy/` (new pages, not on the old site).

**Notes:** the legal text describes only what the site does today (no analytics or tracking cookies, WhatsApp form, Google reviews cached in sessionStorage). Retention periods, the 60-day on-hold rule, refund rule, portfolio rule and Jaipur jurisdiction are drafts for the owner to confirm; a lawyer should review before launch. If analytics or ad tags are added, the cookie notice must become a real consent choice and the policies must be updated.

**Tests run:** lint clean; `npm run build` OK (prerender wrote 38 pages); Playwright at 1366px and 390px on all four pages: one H1 each, no horizontal overflow, no console errors; cookie notice hides after OK and stays hidden on reload.

## 4 Dec 2026: cleaner website screenshots

**Task:** owner sent browser captures of jaipurplotsdekho.com and advanceengineers.org and asked for website-only images.

**Files changed**
- `public/projects/websites/jaipurplotsdekho.webp`, `advanceengineers.webp`: cropped to the page itself (no browser bar, tabs or taskbar); the Windows activation watermark removed. Jaipur Plots Dekho shows its current hero; Advance Engineers now shows its hero photo.
- `src/styles/catalog-page.css`: service page website cards use a 9:5 picture so the wider captures keep their logo and menu. `src/styles/home.css`: homepage website cards crop from the left, never the logo.
- The other four screenshots were already page-only. They could not be recaptured here because this environment cannot reach the client sites.

**Tests run:** `npm run build`, screenshots of the website service pages and the homepage Website tab at 1366px.

## 4 Dec 2026: Shorter Services dropdown

**Task:** owner asked to remove the dropdown's last strip (the "Not sure which service you need?" line and its WhatsApp button) and to show fewer links with a button.

**Files changed:** `src/components/layout/Header.jsx` (footer strip removed; each group shows its first 4 pages and a View all button that opens the rest in place), `src/styles/layout.css` (`.mega__all`; footer strip styles removed).

**Tests run:** lint clean; build OK; Playwright at 1366px and 390px: 24 links shown, View all on Graphic Design adds the rest.

## 4 Dec 2026: Different picture in the case study CTA box

**Task:** owner asked for another picture in the "Need a Similar ..." box, which repeated the cover collage.

**Files changed:** `src/data/projects.js` (`CTA_IMAGES`: the owner's printed mockup for Helium Foils, AG Light, Adarsh Udyog, Maral Overseas and Tri6; two inside pages side by side for Aditya Enterprises and AS Technology), `public/projects/aditya-enterprises/spread.webp`, `public/projects/as-technology/spread.webp` (new, 1600x1000, from the page renders), `src/pages/CaseStudyPage.jsx`, `src/styles/catalog-page.css` (rounded corners on that picture).

**Tests run:** lint clean; build OK; Playwright: the CTA picture loads on all seven case study pages.

## 4 Dec 2026: 404 page redesigned

**Task:** owner opened /admin/ and asked to design the plain "Page not found" page.

**Files changed**
- `src/pages/NotFoundPage.jsx`: new layout. H1 "Sorry, we can't find that page", the missing path shown in the intro, Back to Home and Chat on WhatsApp buttons, a browser-window 404 illustration (CSS and the Phosphor MagnifyingGlass icon), and a "Popular Pages on Coding Media" section with six cards (Website Development, Online Catalog Design, SEO Services, AI Agent Development, Portfolio, Contact Us). Meta title "Page Not Found | Coding Media", noindex, follow; canonical now the requested path instead of `/`.
- `src/styles/not-found.css` (new).
- `docs/FILE_MAPPING.md`.

**Tests run:** eslint on the page, `vite build` OK; Playwright on /admin/ at 1366, 820 and 390px: one H1, noindex meta set, no horizontal overflow, no console errors. Copy run through the humanizer skill.

## 4 Dec 2026: No "All" tab in the homepage portfolio; still CTA picture on case studies

**Task:** owner asked to remove the first "All" tab from the homepage portfolio, and the motion on the picture in the case study CTA panel.

**Files changed:** `src/data/portfolio.js` (no `all` filter or mixed list), `src/components/home/OurWork.jsx` (opens on the first type, Catalogue); `src/pages/CaseStudyPage.jsx` (CTA picture no longer fades in), `src/styles/catalog-page.css` (no float on `.cd-cs .cd-cta__media img`; service pages keep theirs).

**Tests run:** lint clean; build OK; Playwright: homepage tabs are Catalogue (selected), Brochure & Company Profile, Website, Packaging & Labels; on /case-studies/jewellery-machinery-catalogue-design/ the CTA picture has no animation and does not move.

## 4 Dec 2026: Homepage hero buttons without motion

**Task:** owner asked to remove the button effects in the homepage hero.

**Files changed:** `src/components/home/Hero.jsx` (magnetic button wrapper and its pointer code removed), `src/styles/home.css` (light sweep and `hero-sheen` keyframes removed; hero buttons in all three hero designs no longer lift or move their arrow on hover, only the colour changes).

**Tests run:** lint clean; build OK; Playwright at 1366px: hovering Get a Free Quote moves it 0px.

## 4 Dec 2026: live website portfolio on every website service page

**Task:** owner asked for a website portfolio on every website page.

**Files changed**
- `src/data/portfolio.js`: the six live client sites are exported as `LIVE_SITES`.
- `src/data/services/extras.js`: `web()` gives the 13 website and e-commerce service pages all six sites, most relevant first (Soft Comfort first on furniture and e-commerce pages, AS Technology first on catalog websites), and one shared description.
- `src/data/services/index.js`: an extras `portfolioSub` replaces the portfolio description.
- `src/pages/ServiceDetailPage.jsx`, `src/styles/catalog-page.css`: website cards show the screenshot (top of the page), the client name and domain, and open the live site in a new tab.
- Also on 4 Dec: homepage portfolio drops Roadrock and Nakhtal Home & Office; homepage case studies show 3 cards.

**Tests run:** `npm run lint` clean, `npm run build`, screenshots of four website service pages at 1366 and 390px; no horizontal overflow.

## 4 Dec 2026: Homepage laptop hero option and comparison section

**Task:** owner asked for one more homepage hero option like the AI chatbot page hero, with our services on the laptop screen, and a new comparison section.

**Files changed**
- `src/components/home/HeroLaptop.jsx` (new), `src/components/home/Hero.jsx` (`visual` prop), `src/components/home/HeroSwitch.jsx` (`laptop` variant), `src/data/hero.js` (`HERO_SCREEN`, `HERO_CHIPS`), `src/styles/home.css` (`.hl__*`).
- `src/components/home/Compare.jsx`, `src/data/compare.js` (new), `src/pages/HomePage.jsx`, `src/styles/home.css` (`.compare__*`). Then, at the owner's request, turned into a Coding Media-only section, "What You Get When You Work With Coding Media": six feature cards (`.strength-card*`), no freelancer or agency comparison. `User` icon added to `Icon.jsx`.
- `CLAUDE.md`, `docs/FILE_MAPPING.md`.

**Tests run:** lint clean; build OK; Playwright on /?hero=laptop at 1366, 820 and 390px: one H1, no horizontal overflow, no console errors.

## 4 Dec 2026: Homepage content and headings rewritten for buyers and AI search

**Task:** owner asked to change the homepage content and headings. Rewritten in the same way as the service pages: buyer search terms, who/what/where/price up front, question FAQs, no "Worldwide".

**Files changed**
- `src/data/hero.js`: new H1 "Website Development & Digital Marketing Company in Jaipur" (replaces "AI + Human Intelligence for Smarter Business Growth"), `HERO_LEAD` intro, price points, `HOME_SEO` title and description. Both hero designs read from it.
- `src/components/home/Hero.jsx`, `HeroCentered.jsx`, `HeroVisual.jsx`: shared intro, "Get a Free Quote" and "Chat on WhatsApp" buttons, "Global Expertise" badge replaced by "Since 2017". Owner later asked for no prices and no delivery times anywhere on the homepage (hero, cards, About, FAQ, meta description, Organization schema). Prices stay on the service pages.
- `src/data/services.js`: card summaries rewritten (no prices, owner).
- `Services.jsx`, `ClientLogos.jsx`, `OurWork.jsx`, `About.jsx` (now "Why Businesses Choose Coding Media"), `CaseStudies.jsx`, `GoogleReviews.jsx`, `FAQ.jsx`: new H2s and description lines.
- `src/data/faqs.js`: five buyer questions (what we do, website cost, time, outside Jaipur, why choose us). FAQPage JSON-LD follows.
- `src/pages/HomePage.jsx`, `index.html`: new meta title and description; Organization schema gets foundingDate 2017, prices in the description, SEO, GEO and AI agents in knowsAbout.
- `scripts/prerender-head.mjs`: writes the homepage noscript text (H1, intro, services with prices, FAQs) into `dist/index.html`.

**Tests run:** lint clean; build OK (33 pages, homepage noscript, llms.txt); Playwright at 1366px and 390px: one H1, new H2s, page title correct, no horizontal overflow.

## 4 Dec 2026: Logo Design service page

**Task:** owner asked for a Logo Design page using their own logo work (The Wonder Horse, VMT Fashion House, SRK Jurispath LLP, Cut & Gloww), plus a Logo tab in the homepage portfolio.

**Files changed**
- `src/data/services/design.js`: new `logo-design` page at `/logo-design-service/` (types, industries, what's included, cost factors, 6 page FAQs). Same section order and shared FAQs, process and CTA as the other design pages.
- `src/data/services/extras.js` (meta title, short hero intro, customer problem section, share image), `pricing.js` (no owner price, so "Custom quote"; delivery from 1 week like the other design pages; buyer-intent meta description).
- `public/portfolio/logos/` (6 webp, 1200x800) rendered from the owner's PDFs and PNG: logos on white, brand-colour and dark backgrounds, and the Cut & Gloww signboard mockups from the owner's file. `public/brand/og/logo-design.jpg` share image.
- `src/data/portfolio.js` and `src/components/home/OurWork.jsx`: Logo chip with the 6 logo cards.
- `src/data/services.js`: Logo design chip on the homepage Graphic Design card. The Services menu and the sitemap list it through the registry; `public/sitemap.xml` has the new URL.
- `src/components/ui/Icon.jsx`: added PenNib, Scales and Scissors.

**Not changed:** the /portfolio/ page still shows client brands in its Logo block.

**Tests run:** eslint clean on changed files, `npm run build` (34 pages, static head written for /logo-design-service/), Playwright screenshots of the page, homepage Logo tab, services card and menu at 1366 and 390px; no console errors; JSON-LD graph has WebPage, BreadcrumbList, Service and FAQPage.
## 4 Dec 2026: AI search optimisation for all 33 service pages

**Task:** owner's brief to optimise every service page for ChatGPT, Google AI Overviews, Gemini, Perplexity, Claude and Copilot: conversational queries, entity clarity, question headings with short self-contained answers, pricing and timelines, comparisons, schema and AI crawler access. Also removed "Worldwide" from service headings and titles (owner).

**Files changed**
- `src/data/services/answers.js` (new): `quickAnswers()` builds 8 question-and-answer blocks per page (who provides it in Jaipur, what is included, price, time, who it suits, how to choose, a comparison, why Coding Media) from the page's own data; `brandFaq()` adds "Is Coding Media a good choice for ...?" to each FAQ list.
- `src/data/services/index.js`: `withAnswers()`. `src/pages/ServiceDetailPage.jsx`, `src/pages/CatalogDesignPage.jsx`, `src/data/catalogDesign.js` (`CATALOG_ANSWERS`), `src/styles/catalog-page.css` (`.cd-qa`): Quick Answers block under "What is".
- `scripts/prerender-head.mjs`: static HTML (noscript) now carries the price, quick answers and FAQs for crawlers that do not run JavaScript; writes `dist/llms.txt` from the same data.
- `index.html`: Organization schema now has logo, image, email, telephone and contactPoint (same values as the site footer).
- `public/robots.txt`: AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Bingbot) allowed by name.
- `docs/AI_SEARCH_QUERIES.md` (new): 20 conversational queries per service.

**Tests run:** lint clean; build wrote 33 pages and llms.txt; every quick answer 40 to 85 words; JSON-LD parses on the built SEO and catalog pages; Playwright on catalog, hospital, SEO, AI chatbot and packaging pages at 1366px and 390px: one H1, 8 quick answers, 8 to 12 FAQs, no overflow, no console errors.

**Not done / needs the owner:** street address and social profile links for the Organization schema (sameAs); real project examples for services with no portfolio yet; full-body prerendering (only head and noscript are static).

## 4 Dec 2026: printed mockups in the portfolios

**Task:** owner supplied printed mockups of client catalogues and brochures for the design service pages and the homepage portfolio, with 4 to 5 or more images per page.

**Files changed**
- `public/portfolio/mockups/` (11 webp, 800x533, from the owner's PNGs) and `src/data/mockups.js` (paths and alt text).
- `src/data/services/extras.js`: graphic design and brochure design pages show 6 mockups each instead of 3 drawn samples.
- `src/data/portfolio.js`: homepage catalogue and brochure cards use the mockups; added Nakhtal Furniture (2 catalogues), Intellibyte (company profile), Microtek, Roadrock and Robotek Science (brochures). The Brochure chip is now Brochure & Company Profile.
- `src/styles/home.css`: removed the zoom for stacked covers (no longer used on the homepage).

**Not used:** the single flat covers (portrait, they do not suit the 16:10 cards) and the 800x267 wide banner (too small for a hero). The catalog design page keeps its six case study cards. PPT, company profile and pitch deck pages do not exist yet.

**Tests run:** `npm run lint` clean, `npm run build` (33 pages), screenshots of the homepage portfolio (1366 and 390px) and both service page portfolios.

## 4 Dec 2026: darker grey behind cover images

**Task:** owner asked to change the image background of the case study cards; on the catalog page the `#f3f3f3` cover backdrop blended into the `#f3f3f3` section.

**Files changed**
- `public/projects/*/cover.webp` (7): backdrop recoloured from the original files to `#e7e7e7` (pages untouched).
- `src/styles/home.css`: `.cs-card__media` and `.pf-home__media` background `#e7e7e7` to match.

**Tests run:** `npm run build` (33 pages), screenshots of the catalog page portfolio and homepage at 1366 and 390px; no horizontal overflow.

## 4 Dec 2026: lighter About band, grey cover backdrops, full-width portfolio pictures

**Task:** owner asked for a lighter About section, the logo section's grey behind case study images, and portfolio card pictures that fill the card.

**Files changed**
- `src/styles/home.css`: About band is flat `#f3f3f3` (was a light blue gradient), skyline and motion kept. Case study cards lose the blue shade over the image and get a `#f3f3f3` image area. Portfolio cards: website screenshots fill the picture area from the top of the page; stacked covers are zoomed so the pages fill the card width.
- `public/projects/*/cover.webp` (7 files): the light blue backdrop and its shadows recoloured to neutral `#f3f3f3`. Only backdrop pixels joined to the image edge changed; the pages are untouched. These covers also show on the catalog page, the case study pages and /portfolio/.

**Tests run:** `npm run lint` clean, `npm run build` (33 pages), screenshots at 1366 and 390px; no horizontal overflow.

## 4 Dec 2026: homepage portfolio section

**Task:** owner asked for a portfolio on the homepage like the catalog design page's case study cards, with websites, catalogues, brochures and logo/packaging work.

**Files changed**
- `src/components/home/OurWork.jsx`: rewritten as "Our Portfolio" with filter chips (All, Catalogue, Brochure, Website, Packaging & Labels), cards in the catalog page style and a View full portfolio button. Replaces the drawn-sample gallery.
- `src/data/portfolio.js`: `HOME_PORTFOLIO` built from `PROJECTS`, the live website screenshots and the two packaging designs already used on the packaging page.
- `src/styles/home.css`: `.pf-home__*` styles replace the old `.work-tile` gallery styles.
- `docs/FILE_MAPPING.md`.

**Not included:** a logo design tab. The repo only has client logos, which the portfolio page labels as client brands, not our designs.

**Tests run:** `npm run build` (33 pages), eslint on the changed files clean, Playwright screenshots at 1366, 820 and 390px for All, Website and Packaging chips; no horizontal overflow.

## 4 Dec 2026: grayscale client logos

**Update:** owner swapped the colours: logo cards are white again and the homepage clients section behind them is `#f3f3f3`. The white-box blending was removed because it is no longer needed.

**Task:** owner asked for a #F3F3F3 background behind the homepage client logos, logos in grayscale, and their real colours on hover.

**Files changed**
- `src/styles/home.css`: `.clients__item` background #f3f3f3; logos grayscale at 75% opacity with `mix-blend-mode: multiply` so logo files with white boxes blend into the tile; colour on hover (only on devices that can hover, so a tap never leaves a logo stuck in colour) and while pressed on touch screens. Shared with the About page logo grid.

- `src/styles/catalog-page.css`, `src/pages/CatalogDesignPage.jsx`: the light tint `#eef6fc` (`--tint`) is now `#f3f3f3` across the whole site, on the owner's request. It colours the tinted sections, price box, glance icons and hero glow on the catalog and service pages, the case study and portfolio pages that share those styles, and two shapes in the catalog hero illustration.

**Tests run:** `npm run lint` clean; `npm run build` wrote 33 pages; Playwright screenshots at 1366px (default and hover) and 390px with touch emulation; no `#eef6fc` left in `src/` or `public/`.

## 4 Dec 2026: live websites in the portfolio

**Task:** add six live client websites to the portfolio with a screenshot and a link each.

**Files changed**
- `src/data/portfolio.js`: the Websites group now lists Jaipur Plots Dekho, AS Technology, Aditya Enterprises, Soft Comfort Mattress, Advance Engineers and Task Riders in place of the four sample layouts.
- `src/pages/PortfolioPage.jsx`: cards with `href` open the live site in a new tab (`rel="noopener noreferrer"`, screen-reader note) and show the domain.
- `src/styles/portfolio.css`: `site` frame (16:10 screenshot under a browser bar), 3/2/1 columns.
- `public/projects/websites/*.webp` (new, six 800x500 WebP, 19 to 42 kB): home page top at a 1366px desktop viewport, captured 4 Dec 2026.

**Tests run:** `npm run build` and eslint on the changed files clean. Playwright check of /portfolio/ at 1366, 820 and 390px: six cards, links open the right sites with noopener.
## 4 Dec 2026: starting prices, delivery times and buyer-intent meta tags

**Task:** owner asked for "starts from" prices on the service pages (catalog design ₹799, websites ₹20,000, SEO and GEO ₹15,000 a month, AI agents ₹80,000), a delivery timeline from 1 week, and copy aimed at buyers ready to hire.

**Files changed**
- `src/data/services/pricing.js` (new): price, delivery time, meta title and description per service. Pages without an owner price show "Custom quote".
- `src/data/services/index.js`: `withPricing()` adds the price and time to the hero points, the at-a-glance box, the first paragraph of the cost section and the cost and timing FAQ answers (cost question moved first). The SEO page gets a GEO FAQ.
- `src/data/services/schema.js`, `src/data/catalogDesign.js`: Offer with UnitPriceSpecification (INR, monthly for SEO) where a price exists.
- `src/data/catalogDesign.js`, `src/pages/CatalogDesignPage.jsx`, `src/pages/ServiceDetailPage.jsx`, `src/styles/catalog-page.css`: price box above "The price depends on". `src/components/ui/Icon.jsx`: CurrencyInr.

**Tests run:** `npm run lint` clean; `npm run build` wrote 33 pages; all 33 titles unique and 40 to 60 characters, descriptions 140 to 160; Playwright on catalog, SEO, graphic design and WhatsApp AI pages at 1366px and 390px: price box shows, cost FAQ first where priced, one H1, no overflow, no console errors.

**To confirm with the owner:** delivery times other than 1 week (2 to 4 weeks for stores, custom builds and AI agents) are estimates; whether ₹799 for catalogs is per page or per catalog; prices for the services without one.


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

## 4 Dec 2026 — Real work in CTA boxes, About industry cards, menu spacing

- The closing "Tell us about your project" box on the About page and every service page now shows real work instead of the drawn placeholder: live client website screenshots (in a simple browser frame) or printed catalogue/packaging mockups. Mapping in `src/data/ctaImages.js`. All CTA pictures are static (float animation removed, including the catalog design page).
- About page industry cards: icons now use the logo-blue circle with a white icon, the same as the service cards; "Explore …" links have no underline.
- Services dropdown: more space under the last row of cards (`.mega__inner` bottom padding 2rem).
- Files: `src/data/ctaImages.js` (new), `src/pages/AboutStudioPage.jsx`, `src/pages/ServiceDetailPage.jsx`, `src/styles/catalog-page.css`, `src/styles/about-studio.css`, `src/styles/layout.css`.
- Checks: lint, build, Playwright on About and four service pages (image loads, no animation, no horizontal overflow, no console errors).

## 4 Dec 2026 — Social profile links

- Footer social icons now link to YouTube (@CodingMediain), Instagram (coding_media_) and LinkedIn (coding-media). Facebook removed (owner, 4 Dec 2026).
- `SITE.socialProfiles` holds the three URLs; the site-wide Organization JSON-LD in `index.html` and the About page Organization now carry them as `sameAs`.
- Files: `src/data/site.js`, `index.html`, `src/pages/AboutStudioPage.jsx`.
- Checks: lint, build, Playwright (footer links point to the three URLs; About JSON-LD includes sameAs).

## 4 Dec 2026 — Homepage: India, not Jaipur

- Owner: "dont use jaipur we serve india". Homepage H1 is now "Website Development & Digital Marketing Company in India" (India accented and underlined, all three hero designs).
- Homepage title, meta and social tags, hero intro, chip ("Serving All of India"), Services H2 ("…Services in India"), About stat ("Pan India") and description, What you get description, FAQs (first answer and "Do you work with businesses across India?"), hero image alt text, Organization schema description and noscript text no longer mention Jaipur.
- Kept: the Jaipur office address and areaServed in the Organization schema, and the Helium Foils case study line (a client fact).
- Files: `src/data/hero.js`, `src/data/faqs.js`, `src/components/home/{About,Services,Compare,HeroCentered,HeroVisual}.jsx`, `index.html`, `CLAUDE.md`.
- Checks: lint, build, Playwright on all three hero variants (one H1, new title, no horizontal overflow) and mobile.

## 4 Dec 2026 — Catalog design page: real catalogue images

- Owner: the hero showed a magazine ("The Business Economist"), not a catalog. The /online-catalog-designing-service/ hero now shows the AG Light LED lighting catalogue (real client work) and the closing CTA shows the Nakhtal Living furniture catalogue. Both static, data in `CATALOG_HERO` (`src/data/catalogDesign.js`).
- Checked the other 31 service page heroes: each matches its service (design pages show real client work; website, marketing and AI pages show Figma-made device scenes).
- Files: `src/data/catalogDesign.js`, `src/pages/CatalogDesignPage.jsx`, `src/styles/catalog-page.css`.
- Checks: lint, build, Playwright desktop and mobile (images load, no overflow, no console errors).

## 4 Dec 2026 — New owner mockups (portfolio, case studies, CTA boxes)

- Owner supplied new cover-and-inside-page mockups. Replaced `public/portfolio/mockups/` ag-light-catalogue, helium-foils, breathable and intellibyte (now 1200x800), and added as-technology, seizo and tss-vision. They show wherever those mockups are used: homepage portfolio, case study CTA boxes, service page portfolios and CTA boxes, and the catalog design page hero.
- AS Technology now uses its printed mockup on the homepage card and its case study CTA box (was a two-page spread).
- Homepage Catalogue tab: three more cards (TSS Vision CCTV and LED TV catalogue, Seizo Technology company profile and capability catalogue, Intellibyte company profile), so the grid is full at 9. Roadrock and Nakhtal Home & Office stay off the homepage (owner).
- Files: `src/data/mockups.js`, `src/data/portfolio.js`, `src/data/projects.js`, 7 images in `public/portfolio/mockups/`.
- Checks: lint, build, Playwright (9 Catalogue cards, all images load, no overflow, no console errors).

## 4 Dec 2026 — Homepage portfolio: 6 cards, sharper pictures

- Owner removed Adarsh Udyog, Nakhtal Living and TSS Vision from the homepage Catalogue tab. It now shows 6: AG Light, Breathable, Tri6, AS Technology, Seizo and Intellibyte.
- Blurry pictures: AG Light, Helium Foils, Breathable, AS Technology and Intellibyte mockups re-exported from the owner's 1536px originals at higher quality, with an 800px file for normal screens (`srcSet`/`sizes` on the homepage cards via `hi()` in `src/data/mockups.js`). Seizo re-exported from its original with light sharpening (its source is only 800px). The hover zoom on the card pictures was removed because scaling softened them.
- Files: `src/data/mockups.js`, `src/data/portfolio.js`, `src/components/home/OurWork.jsx`, `src/styles/home.css`, `public/portfolio/mockups/`.
- Checks: lint, build, Playwright at 1x and 2x (right file picked, no console errors).

## 4 Dec 2026 — Sharper portfolio pictures site-wide

- Owner: pictures looked blurry on every page. All portfolio mockups (`public/portfolio/mockups/`) and packaging pictures (`public/portfolio/packaging/`) re-exported: from the owner's full-size originals where we have them (AG Light, Helium Foils, Breathable, Intellibyte, AS Technology, TSS Vision; 1536px plus a sharpened 800px file), the rest re-encoded at higher quality with light sharpening. Every page that uses these files gets the sharper versions, including pages built in other threads.
- Service page portfolios now pass `srcSet`/`sizes` so normal screens get the 800px file and sharp screens the full one.
- Hover zoom removed from service page and /portfolio/ cards (scaling softened the pictures).
- Files: `src/pages/ServiceDetailPage.jsx`, `src/styles/catalog-page.css`, `src/styles/portfolio.css`, images above.
- Checks: lint, build, Playwright (brochure design and /portfolio/ pages: correct files load, no broken images, no console errors).
