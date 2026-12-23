# Coding Media --- Claude Project Context

**Project name:** CodingMediaWebsite\
**Website:** https://codingmedia.in/\
**Primary location:** Jaipur, Rajasthan, India\
**Target markets:** Mumbai, Delhi, Pune, all of Rajasthan (Jaipur first) and Pan India

This file is the project-level context for Claude Code. Read it before
making project changes. Keep it updated when the actual architecture or
requirements change.

------------------------------------------------------------------------

## 1. Project overview and goals

Build and maintain a professional React JS website and frontend admin
dashboard for Coding Media.

The project has two main areas:

1.  **Public website:** presents Coding Media's services, builds trust
    and generates enquiries.
2.  **Admin dashboard:** manages locally stored leads and website
    SEO/content settings where supported by the frontend architecture.

The website should be modern, responsive, accessible, fast, easy to
maintain, SEO-friendly and GEO (Generative Engine Optimization)-aware.

### Business identity

-   Brand: Coding Media
-   Website: https://codingmedia.in/
-   Industry: Website development, digital marketing and creative design
-   Primary location: Jaipur, Rajasthan, India
-   Target service markets: Mumbai, Delhi, Pune, all of Rajasthan (Jaipur first) and Pan India

Do not invent business facts, office addresses, client names,
testimonials, awards, certifications, statistics or service
capabilities. Verify claims against supplied project content or
confirmed business information. Do not claim a physical office in Delhi, Pune
or Mumbai unless verified.

------------------------------------------------------------------------

## 2. Technology and frontend-only constraint

Preferred stack, subject to the existing codebase:

-   React JS
-   Vite
-   JavaScript
-   Tailwind CSS (if already used)
-   React Router
-   Context API and React hooks
-   LocalStorage for prototype/local browser persistence
-   Existing SEO metadata implementation (inspect before changing)

**Important: frontend-only project.**

-   Do not introduce a backend, Express server, Node.js API, MongoDB or
    remote database unless explicitly requested.
-   Inspect `package.json` before adding dependencies.
-   Reuse installed libraries and existing patterns.
-   Do not assume the suggested stack is already installed; inspect the
    real project first.

### LocalStorage limitations

LocalStorage data belongs to the current browser profile/device. It does
not synchronize between visitors, browsers or devices. It is not a
secure shared production database. Frontend-only login is not secure
production authentication. Do not describe this prototype as a secure,
multi-user lead system.

Do not store passwords, API keys or sensitive customer data in frontend
code or LocalStorage.

------------------------------------------------------------------------

## 3. Claude file-reading and change workflow

A key requirement is to avoid rereading the entire project for every
small request. Use targeted inspection while still checking dependencies
that can affect the change.

For every task:

1.  Understand the requested feature, page or issue.
2.  Read this `CLAUDE.md`.
3.  Check `docs/FILE_MAPPING.md` if it exists.
4.  Locate the relevant route, page, component and related imports.
5.  Read the target file and the direct dependencies needed to
    understand the change.
6.  Inspect shared components, hooks, contexts, services or styles only
    if they are involved.
7.  State or internally establish which files need changes before
    editing.
8.  Make the smallest safe change that solves the request.
9.  Test the affected behavior and run relevant build/lint checks where
    available.
10. Update documentation if file responsibilities, architecture or
    important behavior changed.

Rules:

-   Do not scan every file for a small change.
-   Do not guess file contents from filenames.
-   Do not edit unrelated files.
-   Do not rewrite working features without a reason.
-   Do not create duplicate components or utilities.
-   If the file map is missing or stale, inspect enough of the codebase
    to update it.
-   If a change affects shared behavior, inspect all directly affected
    consumers before editing.
-   Do not claim a test passed unless it was actually run.

### Recommended documentation

Maintain these files based on the actual project:

-   `docs/PROJECT_ARCHITECTURE.md`
-   `docs/FILE_MAPPING.md`
-   `docs/COMPONENTS_MAP.md`
-   `docs/DATA_FLOW.md`
-   `docs/SEO_GUIDELINES.md`
-   `docs/SEO_CLEANUP_REPORT.md`
-   `docs/HACKED_URLS.md`
-   `docs/REDIRECT_MAPPING.md`
-   `docs/CHANGELOG.md`

Do not invent files or architecture. Document what exists and clearly
mark planned or missing features.

------------------------------------------------------------------------

## 4. Existing live URLs that must be preserved

The following real Coding Media pages have existing Google indexing
history. Redesign their presentation, but preserve their exact URL paths
unless the user explicitly approves a URL change.

### Main pages

1.  https://codingmedia.in/
2.  https://codingmedia.in/our-services/
3.  https://codingmedia.in/about-us/
4.  https://codingmedia.in/careers/
5.  https://codingmedia.in/contact-us/

### Service pages

6.  https://codingmedia.in/furniture-websites-development/
7.  https://codingmedia.in/hospital-website-development-service/
8.  https://codingmedia.in/wordpress-website-development-service/
9.  https://codingmedia.in/book-cover-design-service/

### All genuine live pages (page-sitemap.xml, checked 27 Nov 2026)

Besides the nine above, these indexed pages exist and keep their exact URL
and H1: /online-catalog-designing-service/,
/shopify-website-development-services/, /website-development-services/,
/social-media-marketing-service/, /graphic-design-service/, /ui-ux-design/,
/digital-video-editing-service/, /e-commerce-website-design/,
/fashion-website-designing-service/, /label-design-service/,
/static-website-designing-service/, /website-redesigning-service/. The user
asked on 27 Nov 2026 that every indexed inner page keep the same URL and the
same heading. The home page is the exception: its H1 is "Website Development & Digital Marketing Company in India" (owner, 4 Dec 2026: "don't use Jaipur, we serve India"; the homepage title, meta, H2s, FAQs and copy say India, not Jaipur; the office address in the schema stays Jaipur), set in `src/data/hero.js`. Full table in `docs/REDIRECT_MAPPING.md`. The live post sitemap is
all casino spam (see `docs/HACKED_URLS.md`).

### Migration rules

-   Preserve all nine URL paths and their trailing-slash convention.
-   Do not remove genuine pages.
-   Do not create duplicate versions or alternate slugs.
-   Preserve useful content, search intent, metadata, canonical URLs,
    internal links and relevant structured data.
-   Improve layout, typography, responsiveness, accessibility,
    conversion paths and content presentation.
-   Each page may have a different layout suited to its purpose; do not
    force every page into an identical template.
-   Before migration, record the current page content, title, meta
    description, canonical URL, headings, internal links and schema
    where accessible.
-   After migration, verify the deployed URL, status code, rendered
    content, metadata, canonical and links.

Do not assume a React route alone guarantees SEO. Verify the actual
deployed HTML/rendering behavior and use prerendering or SSR if required
by the deployment environment.

------------------------------------------------------------------------

## 5. Brand identity and design system

### Brand colours

  Role                   Colour            HEX
  ---------------------- ----------------- -----------
  Main brand / accent    Sky blue          `#1FA4DD`
  Links and hover        Medium blue       `#248ACC`
  Deep / dark sections   Deep navy         `#12304A`
  Primary text           Dark grey         `#323232`
  Secondary text         Grey              `#667085`
  Main background        White             `#FFFFFF`
  Light background       Light blue-grey   `#F4F8FB`

`#12304A` is the suggested deep navy value because no exact navy value
was supplied. Treat it as a proposed design token, not a previously
confirmed official colour.

### Design direction

-   Clean, premium, modern, professional and minimal.
-   Clear typography and readable text.
-   Consistent spacing, buttons, forms, cards and navigation.
-   Use sky blue for important highlights and calls to action.
-   Use navy for selected dark sections and footer.
-   Use white space effectively.
-   Responsive layouts for desktop, laptop, tablet and mobile.
-   No eyebrow labels (small uppercase text above a heading) in any
    section. The user asked for this on 21 Nov 2026.
-   Icons must be flat SVG icons, always through `src/components/ui/Icon.jsx`
    (Flaticon UIcons, free licence, solid rounded; line pages use
    `LineIcon.jsx`, regular rounded). Arrows too. Only free icons, no paid
    Flaticon Premium; keep the "Uicons by Flaticon" credit in the Icon credits section of the Terms page (not the footer, owner 6 Dec 2026). Links change colour on hover, never underline. The hero picture never tilts with the cursor.
    New icons go in `scripts/uicons/map.py`, then regenerate
    `src/components/ui/icons/`. Never use text, emoji, letters, arrow
    characters or icon fonts as icons. The user asked for this on
    21 Nov 2026; Flaticon from 6 Dec 2026.
-   All text uses `#323232` by default through the `--c-text` token in
    `src/styles/tokens.css`. Keep white text only on dark or blue
    backgrounds (buttons, dark panels). The user asked for this on
    22 Nov 2026.
-   Every section heading has a short description line under it
    (`.section-head` in `src/styles/home.css`: title in `#323232`, accent
    words in the logo's top blue `#1FA4DD`). The user asked for this on
    22 Nov 2026.
-   Every section has 80px of space at the top and 80px at the bottom (48px on phones, 640px and below), set by the `--section-y` token in `src/styles/tokens.css`. New sections add the `section` class (`src/styles/base.css`) and never set padding of their own. Two sections next to each other share a single 80px gap (`.section + .section` drops the second one's top padding), so the space between sections is 80px, not 160px. The user asked for this on 22 Nov 2026. The hero is the exception because it is sized to fit the first screen.
-   Service cards put the icon and the title on one line (icon on the left, title beside it, vertically centred). The icon sits in a solid logo-blue `#1FA4DD` circle and the icon itself is white. The description, chips and link go underneath. The user asked for this on 22 Nov 2026.
-   The hero's right panel uses the client-supplied photo
    `public/brand/hero-man-laptop.webp` (man holding a laptop). Do not
    remove or replace it unless the user asks. The user asked for this on
    22 Nov 2026.
-   Client logo cards are white on a `#F3F3F3` homepage section background; logos show in grayscale and in their real colours on hover (pressed on touch screens). The user asked for this on 4 Dec 2026.
-   The closing CTA box on the About page and every service page shows a real piece of our work (live client website screenshot or print mockup, `src/data/ctaImages.js`), never a drawn placeholder, and it does not animate. The user asked for this on 4 Dec 2026.
-   Light tinted backgrounds use `#F3F3F3` (the `--tint` token in `src/styles/catalog-page.css`), not the old `#eef6fc`. The user asked for this on 4 Dec 2026.
-   Avoid excessive gradients, clutter, unnecessary animations and
    overcomplicated layouts.
-   Reuse existing components and design tokens.
-   Keep page layouts appropriate to their content and conversion goals.

Do not invent typography or logo rules if the project already has
approved brand guidelines; inspect existing assets and styles first.

------------------------------------------------------------------------

## 6. Lead management --- frontend-only

### Public website enquiry form

Suggested fields:

-   Full name
-   Mobile number
-   Email address
-   Service required
-   Company name (optional)
-   Message
-   Submission date/time

Validate required fields and basic input formats. Provide clear success
and error states.

### Admin lead dashboard

Where implemented, support:

-   Total leads
-   New leads
-   Contacted leads
-   Follow-up leads
-   Converted leads
-   Lost leads
-   Lead listing and details
-   Edit and delete
-   Search and filtering
-   Status updates
-   CSV export

Suggested statuses:

-   New
-   Contacted
-   Follow-up
-   Converted
-   Lost

Use the existing state-management approach and a dedicated storage
service where appropriate. Keep logic reusable and avoid duplicating
LocalStorage operations across components.

### Limitations

The frontend-only implementation stores data in the current browser. It
does not collect all visitors' enquiries into one central admin account.
Do not imply otherwise. A real shared lead inbox requires a backend or
external service, which is outside the current scope unless separately
approved.

------------------------------------------------------------------------

## 7. SEO management interface

The admin may provide frontend controls for SEO settings, depending on
the existing implementation.

Potential features:

-   Meta title
-   Meta description
-   Focus keyword and related terms (editorial fields, not ranking
    guarantees)
-   URL slug
-   Canonical URL
-   Robots directives
-   Open Graph metadata
-   Image alt text
-   Schema configuration
-   Internal-link management
-   Sitemap status or generation workflow
-   Robots.txt status or configuration
-   Redirect mapping
-   Content/article metadata

### Important technical limitations

LocalStorage cannot directly change server files or hosting
configuration. In particular:

-   `sitemap.xml`
-   `robots.txt`
-   Server-level redirects
-   HTTP response status codes

These require build/deployment configuration, hosting access or a
server-side mechanism. Do not present a LocalStorage setting as if it
has changed the live website.

Use accurate, valid structured data only. Add Organization,
LocalBusiness, Service, Article or Breadcrumb schema only where
appropriate and supported by visible page content. Use FAQPage schema
only when it complies with current search-engine requirements; do not
promise FAQ rich results.

Client-side metadata libraries do not automatically guarantee that
search engines receive fully rendered metadata. Verify the deployed
output.

------------------------------------------------------------------------

## 8. Global SEO content standards

These rules apply to homepage, service pages, landing pages, location
pages, blogs, articles, FAQs, headings, metadata, CTA text and image alt
text.

Every page should have:

-   A clear audience and search intent.
-   One primary topic/keyword.
-   Relevant secondary terms and semantic variations.
-   A unique, descriptive title.
-   A unique meta description.
-   One clear H1 and logical H2/H3 hierarchy.
-   Useful, original body content.
-   Relevant internal links.
-   Descriptive image alt text where an image conveys information.
-   Correct canonical URL.
-   Relevant structured data where justified.
-   Useful FAQs where they answer real questions.
-   A relevant enquiry or next-step CTA.

### Keyword use

-   Use keywords naturally.
-   Avoid keyword stuffing and artificial density targets.
-   Include the main topic in headings where it reads naturally.
-   Use related terms and variations without repetition.
-   Prioritize readability, accuracy and usefulness over keyword
    frequency.
-   Do not create content solely to repeat search phrases.

### Search intent

Identify whether the visitor wants information, a service provider,
pricing, comparison, a solution, a quotation or a consultation. Answer
that need directly.

------------------------------------------------------------------------

## 9. GEO --- Generative Engine Optimization

Make information clear, structured, factual and easy for people and
search/AI systems to understand. GEO is an optimization practice, not a
guarantee of inclusion or citation in AI answers.

### Content structure

Use, where helpful:

-   Descriptive headings
-   Direct answers near the relevant question
-   Short and medium paragraphs
-   Lists and comparison tables
-   Step-by-step explanations
-   Clear definitions
-   Relevant examples
-   Question-and-answer sections

### Brand and entity clarity

Use consistent, verified information:

-   Brand: Coding Media
-   Website: `https://codingmedia.in/`
-   Industry: Website development, digital marketing and creative design
-   Primary location: Jaipur, Rajasthan, India
-   Target markets: Mumbai, Delhi, Pune, all of Rajasthan (Jaipur first) and Pan India

Mention location and brand details naturally where relevant. Do not
force the company name or location into every paragraph.

### Expertise and trust

-   Explain real services, processes and deliverables.
-   Use genuine project examples only when available.
-   Use verified business information.
-   Do not fabricate statistics, testimonials, client logos, awards or
    certifications.
-   Do not claim offices or local presence without evidence.
-   Explain limitations honestly.
-   Make factual claims specific and supportable.

### FAQs

Create FAQs from genuine customer questions. Answers should be direct,
accurate, clear and useful. Do not add FAQs merely to increase word
count or repeat the page.

------------------------------------------------------------------------

## 10. Humanized writing and existing `/humanize` GitHub tool

An existing GitHub-based `/humanize` command or skill is reportedly
already available in the Claude environment.

### Located tool (21 Nov 2026)

The humanize tool is the `humanizer:humanizer` skill (plugin id
`8522bbee-a491-445e-9400-615770e76ef5:humanizer`). The user's standing
rule: run every piece of visible site text through it before it ships,
including headings, body copy, buttons, labels, meta titles and
descriptions. Keep verified facts and keywords; do not invent details.

### Required first step

-   Locate the existing `/humanize` implementation.
-   Inspect its actual instructions and usage.
-   Check the available Claude skills/commands and relevant project
    configuration.
-   Use its documented syntax only after verifying it.
-   Do not install another humanization tool.
-   Do not create a duplicate skill.
-   Do not assume the command exists in every Claude session; report
    clearly if it cannot be found.

### Content workflow

1.  Research and understand the topic.
2.  Identify audience and search intent.
3.  Draft accurate, useful content.
4.  Apply the existing `/humanize` workflow to substantial new or
    rewritten content.
5.  Review the result manually.
6.  Check facts, keywords, search intent, SEO and GEO structure.
7.  Finalize only after quality review.

Do not blindly humanize unchanged content or every line. Preserve
technical facts, business details, prices, service scope, important
keywords and search intent.

### Writing style

-   Use simple, natural English suitable for Indian business audiences.
-   Sound professional, helpful and confident.
-   Use short and medium-length sentences.
-   Explain technical terms in everyday language.
-   Avoid generic AI-style introductions and conclusions.
-   Avoid repetitive sentence structures and filler.
-   Avoid excessive adjectives and marketing buzzwords.
-   Avoid unnecessary em dashes.
-   Avoid unsupported claims such as "number one" or "best company".
-   Do not repeat the brand name in every paragraph.

Avoid formulaic phrases when they add no value, such as "In today's
digital world", "not just X but Y", "cutting-edge solutions" and
"seamless experiences". Use any phrase only when it genuinely fits.

Do not claim content is AI-undetectable or guaranteed to rank. The goal
is useful, original and natural writing.

------------------------------------------------------------------------

## 11. Local SEO and location-based content

Primary location: Jaipur, Rajasthan, India. Target markets: Jaipur,
Delhi, Mumbai, Pune, all of Rajasthan and Pan India.

For location pages:

-   Use genuine local search intent.
-   Explain service availability accurately.
-   Include location-specific information only when verified.
-   Use genuinely distinct content for each location.
-   Avoid changing only the city name to create duplicate pages.
-   Do not invent addresses, offices, local teams or local projects.
-   Avoid doorway pages created only to target multiple city keywords.
-   Make each page useful to people in that area.

------------------------------------------------------------------------

## 12. Unique service-page content

Each service page must explain its own service rather than reuse generic
paragraphs.

Examples of existing services include:

-   Furniture Website Development
-   Hospital Website Development
-   WordPress Website Development
-   Book Cover Design Service

Where relevant, cover:

1.  What the service includes.
2.  Who needs it.
3.  Common customer requirements.
4.  Features and deliverables.
5.  Process and workflow.
6.  Practical business benefits.
7.  Relevant examples or portfolio evidence.
8.  Genuine FAQs.
9.  Relevant enquiry CTA.

Use a consistent design system but write unique, accurate content for
each service.

------------------------------------------------------------------------

## 13. Unwanted subdomain --- astechnologyorg.codingmedia.in

Subdomain identified for removal:

`https://astechnologyorg.codingmedia.in/`

This subdomain is not required in the new Coding Media website. Audit it
and verify dependencies before removal.

### Identified paths

-   `/`
-   `/about/`
-   `/jewellery-casting-machine/`
-   `/jewellery-3d-printer/`
-   `/category/website-designing/`
-   `/category/mobile-application/`
-   `/tag/creative/`
-   `/author/astech/`

### Required actions

1.  Audit hosting, DNS, deployment and dependencies.
2.  Confirm that the subdomain is not used by the new application or
    another required service.
3.  Identify who owns and manages the hosting/DNS.
4.  Back up anything that must be retained.
5.  Remove the unwanted site/content only after confirmation.
6.  Remove associated DNS/hosting configuration only when verified safe.
7.  Ensure removed URLs return an appropriate 404 or 410 response.
8.  Remove unwanted URLs from sitemaps and internal links.
9.  Monitor Google Search Console.
10. Check that the main `codingmedia.in` website remains unaffected.

Do not delete the main domain, unrelated client websites, email services
or DNS records without verifying their purpose. A React code change
alone cannot remove a separately hosted subdomain.

------------------------------------------------------------------------

## 14. Theme demo pages and sample posts

The following public URLs should not appear in Google:

-   `/header/header-one/`
-   `/footer/footer-one/`

Three sample blog posts from the original theme demo are also unwanted.
One example:

-   `/going-forward-out-of-the-loop-pull-in-ten-extra-bodies/`

### Required actions

-   Audit for all theme demo pages and sample posts, not only the
    examples above.
-   Remove unwanted demo content.
-   Remove internal links to demo content.
-   Remove demo URLs from XML sitemaps.
-   Use 404/410 for permanently deleted pages.
-   Use `noindex` only if a page must remain accessible.
-   Verify the final HTTP response and indexing state.

Do not delete genuine header/footer components used by the website.
Remove only unwanted public demo URLs and content.

------------------------------------------------------------------------

## 15. Critical security issue --- hacked casino spam URLs

The original Coding Media website appears to have been compromised. The
following casino/gambling-related paths were supplied as examples of
spam URLs indexed on `codingmedia.in`. They are not Coding Media pages
and must not be recreated or migrated.

### Known sample paths

-   `/casino-amsterdam/`
-   `/casino-schaffhausen/`
-   `/wild-casino-004/`
-   `/wild-casino-012/`
-   `/wild-casino-013/`
-   `/casino-roulette-004/`
-   `/casino777-ch-004/`
-   `/baccarat-casino-009/`
-   `/casin-svizzera-online/`
-   `/22bet-casino-009/`
-   `/craps-casino-006/`
-   `/casino-blackjack-001/`
-   `/poker-palace-005/`
-   `/live-casino-online-009/`
-   `/live-casino-online-010/`
-   `/live-casino-online-011/`
-   `/krypto-casino-schweiz-007/`
-   `/poker-online-schweiz-006/`
-   `/online-casino-paypal-002/`
-   `/loto-casino-montreux-002/`
-   `/loto-casino-montreux-004/`
-   `/loto-casino-montreux-010/`
-   `/loto-casino-montreux-011/`
-   `/online-casino-vergleich-012/`
-   `/neteller-casino-online-001/`
-   `/spielautomaten-gratis-spielen-001/`
-   `/bet365-casino-schweiz-001/`
-   `/playzilla-casino-login-004/`
-   `/casino-jackpot-z-rich-001/`
-   `/meilleur-casino-en-ligne-004/`
-   `/boomerang-casino-bonus-code-003/`
-   `/das-beste-online-casino-001/`
-   `/online-casino-schweiz-legal-003/`
-   `/casino-online-schweiz-legal-001/`
-   `/online-casinos-schweiz-legal-005/`
-   `/swiss-casino-online-poker-002/`
-   `/casino-avec-bonus-sans-depot-001/`
-   `/bestes-play-n-go-online-casino-001/`
-   `/ma-chance-casino-bonus-sans-d-p-t-002/`

These are examples, not a complete inventory. Search for additional
malicious URLs and patterns.

### This is a security issue, not only an SEO issue

Do not merely hide spam URLs in the React frontend. Investigate the
original WordPress/hosting source where authorized access is available.

#### A. Investigate the source

Check:

-   Unknown or suspicious WordPress plugins and themes.
-   Modified PHP and JavaScript files.
-   Unknown administrator accounts.
-   Unexpected database entries or injected content.
-   Unexpected redirects and cloaking.
-   Modified `.htaccess` or server configuration.
-   Unknown cron jobs.
-   Suspicious sitemap entries.
-   Hidden spam pages and generated routes.
-   Unknown files and folders.

Create and verify a backup before destructive changes. Preserve evidence
where appropriate. Do not delete files or database records without
understanding their purpose.

#### B. Remove malicious content and persistence

-   Identify the source of each spam URL.
-   Find whether content is stored in files, database, plugins, theme
    code or generated dynamically.
-   Remove malicious content, scripts and injected links.
-   Check for cloaking and different responses to Googlebot and
    visitors.
-   Check whether spam URLs can be recreated.
-   Remove the persistence mechanism, not just the visible pages.
-   Recheck the site after cleanup.

For permanently removed spam URLs with no relevant replacement, use an
actual 404 or 410 response. Do not redirect unrelated spam URLs to the
homepage or unrelated service pages.

#### C. Secure the original environment

Where authorized:

-   Update WordPress core, plugins and themes.
-   Remove unused or suspicious components after review.
-   Review admin accounts and privileges.
-   Change compromised passwords.
-   Rotate exposed hosting, FTP, database and other credentials.
-   Review file permissions.
-   Scan for malware.
-   Review hosting, DNS and server configuration.
-   Investigate the initial entry point and patch it.

#### D. Google cleanup after source cleanup

-   Remove spam URLs from the sitemap.
-   Use Search Console URL Removals for temporary hiding where
    appropriate.
-   Allow Google to recrawl the corrected URLs.
-   Check Search Console Security Issues and Manual Actions.
-   Monitor indexing and verify the actual HTTP status.
-   Do not confuse temporary removal from search results with permanent
    source cleanup.

The React project alone cannot clean the original WordPress
installation, hosting account, database or Search Console.

------------------------------------------------------------------------

## 16. URL classification and migration rules

Keep these categories separate:

1.  **Genuine Coding Media pages:** preserve and redesign.
2.  **Unwanted subdomain pages:** audit and remove after dependency
    checks.
3.  **Theme demo pages/posts:** remove or exclude appropriately.
4.  **Hacked casino spam pages:** investigate, clean at source and
    return 404/410 where appropriate.

Rules:

-   Preserve genuine indexed Coding Media URL paths.
-   Do not migrate hacked spam URLs.
-   Do not redirect spam pages to unrelated pages.
-   Do not include unwanted URLs in the new sitemap.
-   Use 301 redirects only for a genuinely relevant replacement.
-   Use 404/410 for permanently removed URLs with no suitable
    replacement.
-   Do not rely on `robots.txt` to remove URLs from Google's index.
-   Do not claim Google deindexed a URL until verified.

------------------------------------------------------------------------

## 17. Content quality checklist

Before publishing a new or substantially rewritten page, check:

-   [ ] Search intent is clear.
-   [ ] Audience is clear.
-   [ ] Primary topic/keyword is relevant.
-   [ ] Secondary terms are natural.
-   [ ] Title and meta description are unique.
-   [ ] H1 and heading hierarchy are correct.
-   [ ] Content is useful and original.
-   [ ] Existing `/humanize` workflow was used where appropriate and
    verified.
-   [ ] Wording is natural and easy to understand.
-   [ ] No keyword stuffing or filler.
-   [ ] Facts and business claims are verified.
-   [ ] GEO-friendly structure is present where useful.
-   [ ] FAQs answer genuine questions.
-   [ ] Internal links are relevant.
-   [ ] Local information is accurate.
-   [ ] Image alt text is descriptive and appropriate.
-   [ ] Canonical URL is correct.
-   [ ] Structured data matches visible content.
-   [ ] CTA is relevant.
-   [ ] Content helps a real customer make a decision.

------------------------------------------------------------------------

## 18. Responsive design and accessibility

Support desktop, laptop, tablet and mobile.

Check:

-   Responsive header and navigation.
-   Readable typography.
-   Responsive grids and cards.
-   Proper image scaling.
-   Mobile-friendly forms.
-   No horizontal overflow.
-   Keyboard-accessible controls.
-   Visible focus states.
-   Accessible labels and form errors.
-   Sufficient colour contrast.
-   Semantic HTML and sensible heading order.

Do not use colour alone to communicate important status.

------------------------------------------------------------------------

## 19. Performance

Maintain a lightweight website.

-   Optimize image formats and dimensions.
-   Use lazy loading where appropriate.
-   Avoid unnecessarily large JavaScript bundles.
-   Use code splitting where useful.
-   Avoid unnecessary dependencies.
-   Prevent avoidable React re-renders.
-   Use caching and compression through appropriate deployment settings.
-   Keep animations limited and purposeful.
-   Measure performance rather than claiming the site is fast without
    testing.

------------------------------------------------------------------------

## 20. Security and data handling

-   Never expose API keys or credentials in frontend code.
-   Do not store passwords or secrets in LocalStorage.
-   Validate and sanitize user input.
-   Avoid unsafe HTML rendering.
-   Do not expose customer information unnecessarily.
-   Treat imported content and files as untrusted.
-   Do not claim frontend-only login is secure authentication.
-   Back up before destructive cleanup or migrations.

------------------------------------------------------------------------

## 21. Project documentation to maintain

Create/update these files based on actual implementation:

### `docs/PROJECT_ARCHITECTURE.md`

Actual folder structure, technology, routes, layouts, state management
and feature architecture.

### `docs/FILE_MAPPING.md`

Feature name, exact file path, file responsibility and related
dependencies. This is the main reference for targeted file reading.

### `docs/COMPONENTS_MAP.md`

Reusable components, relationships and shared dependencies.

### `docs/DATA_FLOW.md`

Enquiry form, LocalStorage, Context API, admin dashboard and SEO
settings data flow.

### `docs/SEO_GUIDELINES.md`

SEO, GEO, metadata, schema, URL and content rules.

### `docs/SEO_CLEANUP_REPORT.md`

Unwanted URLs, status, classification, action and verification.

### `docs/HACKED_URLS.md`

Known and newly discovered spam URLs, source, cleanup and verification
status.

### `docs/REDIRECT_MAPPING.md`

Old URL, replacement URL if relevant, redirect type, reason and
verification.

### `docs/CHANGELOG.md`

Date, task, files changed, summary and tests.

Documentation must describe the real project. Clearly distinguish
completed, pending, planned and unverified items.

------------------------------------------------------------------------

## 22. Verification and completion reporting

After every development task, report:

### Changes made

Briefly explain what changed.

### Files modified

List exact file paths.

### Verification

List checks actually run and their results. Mention anything not tested.

### SEO impact

State whether URLs, metadata, canonical tags, schema, content or
internal links were affected.

### Documentation

List documentation files updated.

### Remaining issues

Mention blockers, external access requirements or unverified items.

Never claim completion without evidence.

------------------------------------------------------------------------

## 23. Priority order

1.  **Security:** audit the original WordPress website and investigate
    the compromise.
2.  **SEO cleanup:** classify subdomain, demo and spam URLs; clean the
    source and indexing signals.
3.  **React website:** establish the design system and recreate the nine
    genuine live pages with exact URL paths.
4.  **Admin dashboard:** implement frontend lead management and SEO
    interface within the stated limitations.
5.  **Content:** apply SEO, GEO and existing `/humanize` workflow to new
    or substantially rewritten content.
6.  **Verification:** test URLs, metadata, rendering, responsiveness,
    accessibility, performance and security.

Do not perform destructive external actions without the required access,
backup and explicit authorization.

------------------------------------------------------------------------

## 24. First-time project audit instructions

On the first run after adding this file:

-   Read this `CLAUDE.md`.
-   Inspect the project folder structure and `package.json`.
-   Identify actual routes, pages, components, contexts, hooks and
    services.
-   Map features to exact file paths.
-   Inspect the current SEO implementation.
-   Identify lead-management implementation, if any.
-   Locate and inspect the existing `/humanize` GitHub skill/command. Do
    not install or create a duplicate. If it cannot be found, report
    that clearly.
-   Identify which requirements are implemented, missing or only
    planned.
-   Separate work possible inside the React project from work requiring
    WordPress, hosting, DNS or Google Search Console access.

Create the documentation listed in Section 21. Do not modify application
code during this initial audit. Do not invent functionality or claim
that external URLs, indexing, hosting or security have been verified
without checking them.

------------------------------------------------------------------------

## 25. Final instruction

Work like a careful senior React developer and technical SEO/content
specialist maintaining an existing business website.

Understand before editing. Locate before reading. Read relevant
dependencies before modifying. Make targeted changes. Test what changed.
Document important updates.

Preserve genuine indexed URLs and existing business value. Keep the
project frontend-only unless explicitly instructed otherwise. Write
accurate, useful, natural content that serves real customers. Use the
existing `/humanize` tool only after inspecting its actual instructions.

The goal is a professional Coding Media website that generates qualified
enquiries, communicates services clearly, maintains search visibility
and remains easy to develop and maintain.
-   The homepage has three hero designs. `HERO_VARIANT` in `src/data/hero.js` picks `'classic'` (default), `'centered'` or `'laptop'` (added 4 Dec 2026: classic left column with a CSS laptop whose screen lists our services, `HeroLaptop.jsx`); `?hero=` in the address previews any of them. Keep both working and keep the content in `src/data/hero.js` shared. The user asked for this on 25 Nov 2026.
-   The homepage FAQ shows 5 questions; its FAQPage JSON-LD is built from the same list. The user asked for this on 26 Nov 2026.
-   Write all site copy for the buyer: the person who searches for and lands on the page. Use the words they search with, answer what they want to know before they enquire (what they get, cost, time, process), and run the copy through the humanizer skill. The user asked for this on 27 Nov 2026.
-   SEO, AEO and GEO content is the main focus for every page. Use the keywords and questions buyers type into Google and ask AI tools, open each section with a direct answer sentence, write headings as keyword or question phrases, and keep FAQs and their FAQPage schema built from the same list. The user asked for this on 27 Nov 2026.

-   Service page heroes stay short: the H1, one intro of about 20 to 28 words, a few points, and the Get a Quote and View Portfolio buttons. No trust line or note under the buttons. Every service page also has a Customer Problem and Solution section, a page-specific meta title, a social image in `public/brand/og/` and the connected JSON-LD graph (`src/data/services/extras.js`, `schema.js`). The user asked for this on 3 Dec 2026.
-   Starting prices and delivery times live only in `src/data/services/pricing.js` (catalog design in `CATALOG_PRICE` in `src/data/catalogDesign.js`). Owner prices, 4 Dec 2026, raised 20% the same day: catalog design ₹599 per page since 17 Dec 2026 (8 pages ₹4,792, `CATALOG_PACKAGE`), websites from ₹24,000, SEO and GEO from ₹18,000 a month, AI agents from ₹96,000. Owner prices, 10 Dec 2026: packaging design from ₹4,000 per product, book design (book cover design page) from ₹600 per page, brochure design (and pharma brochure page) from ₹599 per page (owner, 17 Dec 2026: every ₹959 rate became ₹599; PPT and pitch deck design from ₹599 per slide, magazine and luxury lookbook design from ₹599 per page; never for video work) (`per: 'product'` / `per: 'page', starting: true` in `pricing.js`). No prices on the homepage (owner, 4 Dec 2026). Services without an owner price say "Custom quote"; never invent one. Meta titles and descriptions target buyers ready to hire (company, agency, hire, price) rather than general traffic.
-   Every service page has a Quick Answers block (question headings, answers of about 40 to 80 words) built by `src/data/services/answers.js`, and the same answers, price and FAQs go into the static HTML through `scripts/prerender-head.mjs` for AI crawlers. Do not write "Worldwide" in service headings or titles; keep the Jaipur and India focus. The user asked for this on 4 Dec 2026.

## Case study URLs

- Case studies live at `/case-studies/<slug>/`, data in `src/data/projects.js`.
- Slug pattern: `<industry>-<service>`, short, lowercase, hyphenated, built from the primary keyword. No city in the URL (owner's decision, 27 Nov 2026); Jaipur goes in the page copy instead. Example: `/case-studies/pharma-packaging-brochure-design/` (Helium Foils). Add a number or client word only if two projects would clash.
- Never change the URL of a page that is already indexed on codingmedia.in.
- Each case study page uses the service page heading style and carries, in order: hero with one cover, at a glance (includes what was delivered), the brief, inside the brochure (text page guide, no page images), the service-style CTA panel (no product lines section, removed by the owner on 27 Nov 2026), FAQs (with FAQPage schema) and related services. No total page count. Flat colours, no gradients; text #323232 on white or light grey (#f6f7f9); blue only on accent heading words, icons and buttons (owner, 27 Nov 2026). Facts come only from the client's files.
-   Footer-only keyword pages (owner, 4 Dec 2026): industrial, electrical and mattress catalogue design and company profile design live in `src/data/services/landing.js` with `menu: false`. Link them from the footer only, never the header Services menu. Headings and titles say India, not Jaipur (owner's choice, 4 Dec 2026). The catalog page H1 changed to "Product Catalogue Design Services in India", then to "Product Catalog Design Services in India" (6 Dec 2026) and the brochure page H1 to "Brochure Design Company in India" at the owner's request; URLs unchanged.
-   Portfolios show real client work only (owner, 5 Dec 2026). A page with no real work for its service has no portfolio section; never show drawn sample layouts or placeholders. Never use a watermarked picture anywhere on the site. Portfolio cards are plain pictures with no link (only live client website cards open the client's site), followed by an enquiry button; case studies appear only in the homepage case study section (first three) and on /case-studies/ (owner, 6 Dec 2026).
-   There is no /portfolio/ page (removed by the owner, 5 Dec 2026): do not link to it or add it back. Work is shown in the homepage portfolio section and on each service page. The footer has no Home link (the logo goes home).
-   No prices in any page hero (owner, 5 Dec 2026). The hero points show the delivery time only; prices stay in the cost section, at-a-glance box, FAQs and blog content lower down.
-   Buttons are consistent site-wide (owner, 5 Dec 2026): every button is a 50px tall pill (`--btn-h`), 16px semibold text (`--fs-btn`), 24px side padding. Green `--c-whatsapp` (#15803d) only for buttons that open WhatsApp; navy `--c-cta` for buttons that go to a page; white with a grey border for second choices. Labels are sentence case, verb first, through the humanizer: "Get a free quote" (main enquiry), "Chat on WhatsApp", "Call us", "See our work", "View all case studies", "Read the case study", "View our services", "Back to home", "Send on WhatsApp" (form). Do not add new wordings for the same action.
-   Phones and tablets (900px and below) show an app-style bottom bar on every page (`src/components/layout/MobileBar.jsx`): Home, Services, WhatsApp in the middle, Our work, Call us. The user asked for this on 6 Dec 2026.
-   Every page is prerendered to full HTML at build (`src/entry-server.jsx`, `scripts/prerender-head.mjs`) and hydrated in the browser. Components must render the same on the server and in the browser: read `window`, `document` and `localStorage` only inside effects or event handlers. Anything loaded on every page imports service routes from `src/data/services/nav.js`, never `services/index.js`.
-   Spell it "catalog" / "catalogs" in all visible text, headings, titles, meta, alt text and FAQs, never "catalogue" (owner, 6 Dec 2026). URLs, slugs, image file names and code names that already contain "catalogue" stay unchanged, and a client's own printed title keeps its spelling (AG's Customz Catalogue).
-   /our-services/ is a full page again (owner's brief, 6 Dec 2026: `src/pages/OurServicesPage.jsx`), linked from the footer Quick links only, never the header. Header menu: Services, About Us, Blogs, Contact Us (Case Studies removed, owner 6 Dec 2026). Footer Quick links (`FOOTER_LINKS`): Services (/our-services/), Case Studies, Locations, International (owner, 18 Dec 2026), About Us, Careers, Blogs, Contact Us; no FAQ there.
-   Project skills (owner, 6 Dec 2026): `.claude/skills/coding-media-seo/SKILL.md` for SEO, AEO, GEO and page copy, and `.claude/skills/coding-media-design/SKILL.md` for UI/UX, colours, typography, spacing, buttons, icons, images, responsive and accessibility. Keep both in step with this file when rules change.
-   No drawn skeleton or wireframe pictures (grey boxes, placeholder lines, fake app windows) anywhere on the site; use real work or a properly licensed photo (owner, 6 Dec 2026). The 404 page illustration is the only drawn visual left.
-   Industry pages (owner's 60-topic brief, 6 Dec 2026): dedicated pages live in `src/data/services/industries-*.js` (footer-only, `menu: false`, grouped by `footerGroup`; the footer band shows only on service pages, with just the links of that page's own main category, via `footerGroupFor()` in `nav.js`, owner 6 Dec 2026; never on the homepage or other pages). Topics answered on an existing page live in `industry-topics.js`. Before adding an industry page, check both files for an existing page with the same buyer intent. Industry pages use a short enquiry label ("Website enquiry", "Catalog enquiry", "Discuss your project"), show only real client work with honest captions, and AI pages show a labelled example workflow instead of a portfolio.
-   Business software pages (owner, 6 Dec 2026): ERP, CRM, hospital, restaurant POS, hotel, HRMS, real estate CRM, event, manufacturing and school software live in `src/data/services/software.js` (header group "Business Software and CRM"). They show no portfolio until real software work exists, and their hero pictures are labelled samples. The footer ratings strip (`SITE.trust`: Google 5.0 since 17 Dec 2026, IndiaMART 4.7, 100% projects delivered) uses the owner's figures; never add AggregateRating schema for them.
-   Mobile (owner, 6 Dec 2026): three-line (hamburger) menu icon on the left of the logo, header WhatsApp button shows the word "WhatsApp" on phones, type 20% smaller on phones (root 80% in `tokens.css`, body 14px), 9 client logos plus the 100+ card on phones. The ratings strip is a grey `#F3F3F3` band above the footer. The homepage hero photo does not animate.
-   Target markets (owner, 6 Dec 2026): "we serve all India but we target Mumbai, Delhi, Pune, all Rajasthan and all India". `SITE.serviceAreas` and `SITE.areaServed` in `src/data/site.js` feed the Service and catalog schema; the Organization schema in `index.html` lists the same places. The only office is in Sanganer, Jaipur: never claim an office, team or local address in Mumbai, Delhi or Pune, and do not create city pages that only swap the city name.
-   Git (owner, 6 Dec 2026): commit directly on `main` and push `main`; no pull requests and no other branches. Never add `Co-Authored-By: Claude` or "Generated with Claude Code" lines to commits, and commit as the repo user (Coding Media), so Claude is not listed as a GitHub contributor. The history was rewritten to remove it on 6 Dec 2026.
-   Deploy (6 Dec 2026): Hostinger Git deployment pulls the `deploy` branch, which `npm run deploy` (`scripts/push-deploy.mjs`) replaces with the built `dist/` after each change on `main`. Never point hosting at `main` and never commit build files to `main`. Details in `docs/DEPLOYMENT.md`.
-   Mobile (owner, 6 Dec 2026, second round): the menu icon is 25px; the menu opens as a left sidebar with the logo and a round close button at the top and "Build digital trust", Chat on WhatsApp and Call us at the bottom. The homepage hero shows the photo card (max 360px) on top, then the heading and buttons, on a soft `#F4F8FB` tint. "Why Businesses Choose" facts show the number beside its label, one per row, on phones. No subtitle under "Why Businesses Choose" (homepage) or "Why Choose Coding Media" (service pages) on phones, the only exception to the section subtitle rule. Ratings strip smaller on phones; footer Quick links and Services side by side on phones.
-   Share image (7 Dec 2026): `public/og-brand-3.png` (1200x630, the owner-supplied logo with AI Agent Development, Website Development, Catalog Design and Packaging Design) is the default social, WhatsApp and ad preview; it replaced `og-brand-2.png` (kept on the server for old shares), which replaced `og-home.png`. Give a new share image a new file name so WhatsApp and Facebook do not show their cached copy. App icons: `icon-192.png`, `icon-512.png` and `site.webmanifest`.
-   Location pages (owner, 10 Dec 2026): 46 pages at `/locations/<slug>/`, one primary service each per the owner's mapping (`src/data/locations.js`), H1 "<service> in <city>", main CTA "Project Enquiry". Never change these URLs or claim an office, client or result outside Jaipur. The Morbi and Kishangarh service pages sit under Locations in the breadcrumb (`location` field) and are linked from their location pages; keep the location page as the city hub and the service page as the priced service, so they do not compete.
-   International pages (owner, 17 Dec 2026): 20 pages under `/international/` for buyers outside India, catalog and packaging only. Prices in USD from `INTL_PRICE` in `src/data/services/pricing.js` (catalog USD 20 per page, packaging USD 120 per master design, versions quoted); GBP, AED and AUD only as dated approximate conversions. No "India" in their titles; "catalogue" on the UK and Australia pages only. Copy in `src/data/intl/*.js`; the owner asked that existing pages are not changed for this work. Details in `docs/INTERNATIONAL_PAGES.md`.
-   Security (23 Dec 2026): `public/.htaccess` has a strict Content-Security-Policy and refuses PHP files. Any new outside service (chat widget, pixel, video or map embed) needs its domain added there, and no inline `onclick`/`onload` handlers in HTML. `scripts/secure-html.mjs` writes the script hashes at build.
-   Cookies (owner, 23 Dec 2026): Google Analytics loads only after Accept in the cookie notice (`src/lib/analytics.js`). Any new analytics or advertising tag must wait for consent the same way, never go straight into `index.html`, and be added to the Cookie Policy in the same change. Accept is on the left and Reject on the right (owner, 24 Dec 2026), both the same size.
