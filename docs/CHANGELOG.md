# Changelog

## 4 Dec 2026: Privacy Policy, Terms, Cookie Policy, cookie notice and FAQ page

**Task:** owner asked for privacy policy, terms and conditions, cookie and cache information, and an FAQ page.

**Files changed:** `src/data/legal.js` (new: text of the three legal pages, `legalSchema()`), `src/data/faqPage.js` (new: 18 questions in 5 groups, `faqSchema()`, prices read from `pricing.js` and `CATALOG_PRICE`), `src/pages/LegalPage.jsx`, `src/pages/FaqPage.jsx`, `src/styles/legal.css` (new), `src/components/layout/CookieNotice.jsx` (new), `src/components/layout/Layout.jsx`, `src/components/layout/Footer.jsx` (FAQ in quick links; FAQ and legal links in the bottom bar), `src/components/catalog/CdBlocks.jsx` (`Faq` takes an optional `link` per item and `firstOpen`), `src/styles/layout.css`, `src/data/site.js` (`ROUTES.faq`, `privacy`, `terms`, `cookies`), `src/App.jsx`, `scripts/prerender-head.mjs` (static head, JSON-LD and noscript text for the four pages; llms.txt links), `public/sitemap.xml`.

**URLs added:** `/faq/`, `/privacy-policy/`, `/terms-and-conditions/`, `/cookie-policy/` (new pages, not on the old site).

**Notes:** the legal text describes only what the site does today (no analytics or tracking cookies, WhatsApp form, Google reviews cached in sessionStorage). Retention periods, the 60-day on-hold rule, refund rule, portfolio rule and Jaipur jurisdiction are drafts for the owner to confirm; a lawyer should review before launch. If analytics or ad tags are added, the cookie notice must become a real consent choice and the policies must be updated.

**Tests run:** lint clean; `npm run build` OK (prerender wrote 38 pages); Playwright at 1366px and 390px on all four pages: one H1 each, no horizontal overflow, no console errors; cookie notice hides after OK and stays hidden on reload.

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
