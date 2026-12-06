---
name: coding-media-seo
description: SEO, AEO and GEO workflow for the Coding Media website. Use when writing or rewriting any page, heading, meta title or description, FAQ, case study or service page, when adding a new page or route, or when auditing SEO, schema, sitemap or prerendered HTML in this project.
---

# Coding Media SEO, AEO and GEO workflow

Project-specific steps that tie together the rules in `CLAUDE.md`, the
`humanizer:humanizer` skill and the `claude-seo` plugin skills. `CLAUDE.md`
stays the source of truth; this skill is the order to work in. For layout,
colour, typography, spacing and components, follow the `coding-media-design`
skill.

## 1. Before writing

- Read the CLAUDE.md sections 4 (protected URLs), 8 (SEO standards), 9 (GEO)
  and the owner rules at the end (buyer-focused copy, catalog spelling,
  no prices on the homepage or in heroes, buttons, footer-only pages).
- Check `docs/REDIRECT_MAPPING.md`: an indexed URL keeps its exact path and,
  for inner pages, its H1. Never change a live URL without the owner's OK.
- Find the buyer's search intent: what they type into Google and ask AI tools
  (service + "company", "agency", "cost", "price", "near me", "in India").
- Collect facts only from the project data or the client's files. Never invent
  clients, numbers, results, reviews, offices or vacancies.
  - Prices and delivery times: `src/data/services/pricing.js` and
    `CATALOG_PRICE` / `CATALOG_PACKAGE` in `src/data/catalogDesign.js`.
    Import them; never type a price into copy by hand.
  - Business facts: `SITE` in `src/data/site.js`.
  - Promises (quotes, ownership, revisions, support): `src/data/legal.js` and
    `src/data/faqPage.js`. Copy must not promise more than these say.

## 2. Writing the page

- One H1, then H2 sections, then H3 cards. Headings are keyword or question
  phrases; the accent words go in `<span className="text-accent">`.
- Every section heading has a one-line description under it (`.section-head`).
- Open each section with a direct answer sentence (AEO): 40 to 80 words that
  can be quoted on their own.
- FAQs answer real buyer questions in 2 or 3 sentences. Build the visible FAQ
  and its FAQPage JSON-LD from the same array.
- Spell it "catalog". Use India in homepage and service headings and Jaipur
  only where CLAUDE.md allows it. Never write "Worldwide".
- Run all new or rewritten visible text through `humanizer:humanizer`
  (embedded mode): no em dashes, no "not X but Y", no "seamless" or
  "cutting-edge", no unsupported "best" or "No. 1".

## 3. Wiring a new page

- Title and description: add a `*_SEO` object to `src/data/pageSeo.js`
  (service pages use `pricing.js` / `extras.js`). Titles target buyers ready to
  hire and stay unique.
- Route: lazy import in `src/App.jsx`; shared layout code imports service
  routes from `src/data/services/nav.js`, never `services/index.js`.
- Static HTML: add the page to `companyPages` (or the matching list) in
  `scripts/prerender-head.mjs` with schema and noscript text. Components must
  render the same on server and browser: touch `window`, `document` and
  `localStorage` only in effects or handlers.
- Sitemap: add the URL to `public/sitemap.xml`. Spam, demo and subdomain URLs
  never go in (see `docs/HACKED_URLS.md`).
- Internal links: link only to routes in `src/data/services/nav.json` or
  `ROUTES`. Footer-only pages (`menu: false`) are linked from the footer only.
- Images: real client work only, WebP, width and height set, descriptive alt
  text, a smaller `-640`/`-700` copy for phones.

## 4. Verify

Run and report the actual results:

```bash
npx eslint <changed files>
npm run build
f=dist/<path>/index.html
grep -o "<title>[^<]*" $f
grep -o '<link rel="canonical"[^>]*>' $f
grep -c "<h1" $f          # must be 1
grep -c "FAQPage" $f      # when the page has FAQs
```

Then open the page in the dev server (localhost:5173) at desktop and 375px:
one H1, no horizontal overflow, no console errors.

## 5. Audits

For deeper checks use the installed `claude-seo` plugin on the local build
(`dist/`), not the live WordPress site:

| Need | Skill |
|---|---|
| Whole-site audit | `claude-seo:seo-audit` |
| One page | `claude-seo:seo-page` |
| Schema / JSON-LD | `claude-seo:seo-schema` |
| AI search, llms.txt, citability | `claude-seo:seo-geo` |
| Jaipur / local signals | `claude-seo:seo-local` |
| Crawlability, rendering, CWV | `claude-seo:seo-technical` |
| Content quality, E-E-A-T | `claude-seo:seo-content` |
| Sitemap | `claude-seo:seo-sitemap` |

Write findings to a dated `docs/SEO_AUDIT_<date>.md` and mark each item fixed,
open or needs owner access (hosting, Search Console, GA4).

## 6. Document

Add an entry to `docs/CHANGELOG.md` (what changed, files, tests) and update
`docs/FILE_MAPPING.md` when a file's job changes. If the owner gives a new
standing rule, add it to `CLAUDE.md` with the date.
