// Runs after `vite build`. Writes a static copy of dist/index.html for each
// listed page, with that page's title, description, canonical, Open Graph,
// Twitter and JSON-LD already in <head>, and (6 Dec 2026) the whole page body
// rendered into #root by src/entry-server.jsx. Crawlers and AI tools that do
// not run JavaScript read the real page; in the browser React hydrates it
// (src/main.jsx). When the body carries the page's own JSON-LD, the head copy
// is left out so there is only one. Also writes dist/404.html (noindex).
//
// Pages: /online-catalog-designing-service/ and every service page in
// src/data/services (3 Dec 2026), plus /faq/ and the three legal pages
// (4 Dec 2026). Add a page by giving it the same fields
// (seo + schema + noscript text).
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import Beasties from 'beasties'

const DIST = new URL('../dist/', import.meta.url)

// Speed (6 Dec 2026): each page links the CSS of its own lazy page chunk
// (from Vite's manifest), so it is styled before JavaScript runs. Beasties
// then inlines the rules the page's HTML uses into <head> (critical CSS) and
// loads the full stylesheets without blocking the first paint.
const manifest = JSON.parse(await readFile(new URL('.vite/manifest.json', DIST), 'utf8'))
const cssOf = (key, seen = new Set()) => {
  if (!key || key === 'index.html' || seen.has(key) || !manifest[key]) return []
  seen.add(key)
  const e = manifest[key]
  return [...(e.css || []), ...(e.imports || []).flatMap((k) => cssOf(k, seen))]
}
const PAGE_MODULE = {
  '/about-us/': 'AboutStudioPage',
  '/careers/': 'CareersPage',
  '/our-services/': 'OurServicesPage',
  '/contact-us/': 'ContactPage',
  '/faq/': 'FaqPage',
  '/case-studies/': 'CaseStudiesPage',
  '/online-catalog-designing-service/': 'CatalogDesignPage',
  '/404/': 'NotFoundPage',
}
let legalPaths = new Set()
const pageModule = (path) => {
  if (path === '/') return null
  const name =
    PAGE_MODULE[path] ||
    (path.startsWith('/blog/') && 'BlogPage') ||
    (path.startsWith('/case-studies/') && 'CaseStudyPage') ||
    (path.startsWith('/locations/') && 'LocationPage') ||
    (path.startsWith('/international/') && 'InternationalPage') ||
    (legalPaths.has(path) && 'LegalPage') ||
    'ServiceDetailPage'
  return `src/pages/${name}.jsx`
}
const beasties = new Beasties({
  path: fileURLToPath(DIST),
  publicPath: '/',
  preload: 'media',
  pruneSource: false,
  reduceInlineStyles: false,
  inlineFonts: false,
  preloadFonts: false,
  logLevel: 'warn',
})
async function optimise(html, path) {
  const files = [...new Set(cssOf(pageModule(path)))]
  if (files.length) {
    const links = files.map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`).join('')
    const main = /<link rel="stylesheet"[^>]*\/assets\/index-[^>]*>/
    const tag = html.match(main)?.[0]
    if (!tag) throw new Error('prerender-head: main stylesheet not found in dist/index.html')
    html = html.replace(main, () => tag + links)
  }
  return beasties.process(html)
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function setTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender-head: ${label} not found in dist/index.html`)
  return html.replace(pattern, () => replacement)
}

// Puts the rendered page into #root. The noscript text is dropped because
// the body now carries the same facts.
function withBody(html, body) {
  html = setTag(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`, '#root')
  return html.replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '')
}

function pageHtml(base, { siteUrl, seo, schema, noscript, body }) {
  const url = `${siteUrl}${seo.path}`
  const image = `${siteUrl}${seo.image}`
  let html = base
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`, 'title')
  const metas = [
    [/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(seo.description)}" />`, 'description'],
    [/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${esc(url)}" />`, 'canonical'],
    [/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${esc(url)}" />`, 'og:url'],
    [/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(seo.title)}" />`, 'og:title'],
    [/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(seo.description)}" />`, 'og:description'],
    [/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${esc(image)}" />`, 'og:image'],
    [/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${esc(seo.imageAlt)}" />`, 'og:image:alt'],
    [/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(seo.title)}" />`, 'twitter:title'],
    [/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(seo.description)}" />`, 'twitter:description'],
    [/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${esc(image)}" />`, 'twitter:image'],
    [/<meta name="twitter:image:alt" content="[^"]*" \/>/, `<meta name="twitter:image:alt" content="${esc(seo.imageAlt)}" />`, 'twitter:image:alt'],
  ]
  for (const [re, tag, label] of metas) html = setTag(html, re, tag, label)
  if (!body?.includes('application/ld+json')) {
    const ld = JSON.stringify(schema).replace(/</g, '\\u003c')
    html = setTag(html, /<\/head>/, `  <script type="application/ld+json" id="ld-static-page">${ld}</script>\n  </head>`, '</head>')
  }
  html = setTag(html, /<noscript>[\s\S]*?<\/noscript>/, `<noscript>${noscript}</noscript>`, 'noscript')
  return body ? withBody(html, body) : html
}

const DEFAULT_OG = { image: '/og-brand-3.png', imageAlt: 'Coding Media logo: AI agent development, website development, catalog design and packaging design' }

async function companyPages({ SITE, esc, box, contact, qa }) {
  const seo = await server.ssrLoadModule('/src/data/pageSeo.js')
  const { LOCATION_PAGES, LOCATION_FAQS } = await server.ssrLoadModule('/src/data/locations.js')
  const { ROUTES } = await server.ssrLoadModule('/src/data/site.js')
  const { PROJECTS } = await server.ssrLoadModule('/src/data/projects.js')
  const home = `${SITE.url}/`
  const crumbs = (...items) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', home], ...items].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  })
  const webPage = (type, s, name) => ({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': type, name, url: `${SITE.url}${s.path}`, description: s.description, about: { '@id': `${SITE.url}/#organization` } },
      crumbs([name, `${SITE.url}${s.path}`]),
    ],
  })
  const careers = seo.CAREERS_SEO
  const hub = seo.OUR_SERVICES_SEO
  const studies = PROJECTS.filter((p) => p.page)
  return [
    // Location pages (10 Dec 2026): breadcrumb Home > Locations > City, the
    // same trail as the visible one, plus the page's one Service.
    {
      siteUrl: SITE.url,
      seo: { ...DEFAULT_OG, ...seo.LOCATIONS_SEO },
      schema: webPage('CollectionPage', seo.LOCATIONS_SEO, 'Locations'),
      noscript: box(`<h1>Design Services by Location</h1><p>${esc(seo.LOCATIONS_SEO.description)}</p>${contact}`),
    },
    ...LOCATION_PAGES.map((page) => {
      const url = `${SITE.url}${page.path}`
      return {
        siteUrl: SITE.url,
        seo: { ...DEFAULT_OG, ...page },
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebPage', name: page.title, url, description: page.description, about: { '@id': `${url}#service` } },
            crumbs(['Locations', `${SITE.url}${ROUTES.locations}`], [page.city, url]),
            {
              '@type': 'Service',
              '@id': `${url}#service`,
              name: `${page.service} in ${page.city}`,
              serviceType: page.service,
              url,
              description: page.intro,
              provider: { '@id': `${SITE.url}/#organization` },
              areaServed: { '@type': 'Place', name: `${page.city}, ${page.state}, India` },
              audience: { '@type': 'BusinessAudience', audienceType: page.audience },
            },
            ...((LOCATION_FAQS[page.slug] || []).length
              ? [{
                  '@type': 'FAQPage',
                  '@id': `${url}#faq`,
                  mainEntity: LOCATION_FAQS[page.slug].map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                  })),
                }]
              : []),
          ],
        },
        noscript: box(`<h1>${esc(page.service)} in ${esc(page.city)}</h1><p>${esc(page.intro)}</p>${contact}`),
      }
    }),
    {
      siteUrl: SITE.url,
      seo: { ...DEFAULT_OG, ...seo.ABOUT_SEO },
      schema: webPage('AboutPage', seo.ABOUT_SEO, 'About Us'),
      noscript: box(`<h1>About Coding Media</h1><p>${esc(seo.ABOUT_SEO.description)}</p>${contact}`),
    },
    {
      siteUrl: SITE.url,
      seo: { ...DEFAULT_OG, ...seo.CONTACT_SEO },
      schema: webPage('ContactPage', seo.CONTACT_SEO, 'Contact Us'),
      noscript: box(`<h1>Let's Talk About Your Project</h1><p>${esc(seo.CONTACT_SEO.description)}</p>${contact}`),
    },
    {
      siteUrl: SITE.url,
      seo: { ...DEFAULT_OG, ...hub },
      schema: webPage('CollectionPage', hub, 'Our Services'),
      noscript: box(`<h1>Design, Development and Marketing Services</h1><p>${esc(hub.description)}</p>${contact}`),
    },
    {
      siteUrl: SITE.url,
      seo: { ...DEFAULT_OG, ...careers },
      schema: webPage('WebPage', careers, 'Careers'),
      noscript: box(`<h1>Be Part of Our Growing Tech Team</h1><p>${esc(careers.description)}</p>${contact}`),
    },
    {
      siteUrl: SITE.url,
      seo: { ...DEFAULT_OG, ...seo.CASE_STUDIES_SEO },
      schema: webPage('CollectionPage', seo.CASE_STUDIES_SEO, 'Case Studies'),
      noscript: box(
        [
          '<h1>Coding Media Case Studies</h1>',
          `<p>${esc(seo.CASE_STUDIES_SEO.description)}</p>`,
          ...studies.map((p) => `<h2><a href="${esc(ROUTES.caseStudy(p.slug))}">${esc(p.title)}</a></h2><p>${esc(p.summary)}</p>`),
        ].join(''),
      ),
    },
    ...studies.map((p) => {
      const path = ROUTES.caseStudy(p.slug)
      const url = `${SITE.url}${path}`
      const faq = p.page.faq || []
      return {
        siteUrl: SITE.url,
        seo: { path, title: p.seo.title, description: p.seo.description, image: p.page.image?.src || p.cover.src, imageAlt: p.cover.alt || p.title },
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            crumbs(['Case Studies', `${SITE.url}/case-studies/`], [p.title, url]),
            { '@type': 'CreativeWork', name: p.title, url, description: p.seo.description, creator: { '@id': `${SITE.url}/#organization` } },
            ...(faq.length
              ? [{ '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
              : []),
          ],
        },
        noscript: box(
          [
            `<h1>${esc(p.page.h1.filter(Boolean).join(' '))}</h1>`,
            `<p>${esc(p.summary)}</p>`,
            ...[].concat(p.page.intro || []).map((t) => `<p>${esc(t)}</p>`),
            qa(`${p.title}: questions`, faq),
            contact,
          ].join(''),
        ),
      }
    }),
  ]
}

const server = await createServer({
  logLevel: 'error',
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
  // react-router-dom's Node entry is CommonJS; module-sync picks its ES build,
  // which entry-server.jsx needs for named imports such as StaticRouter.
  ssr: { resolve: { externalConditions: ['module-sync'], conditions: ['module-sync'] } },
})
try {
  const { SITE } = await server.ssrLoadModule('/src/data/site.js')
  const cat = await server.ssrLoadModule('/src/data/catalogDesign.js')
  const { ALL_SERVICES } = await server.ssrLoadModule('/src/data/services/index.js')
  const { serviceSchema } = await server.ssrLoadModule('/src/data/services/schema.js')
  const contact = `<p>WhatsApp or call ${esc(SITE.phone)}. Email ${esc(SITE.email)}.</p>`
  const box = (inner) => `<div style="padding:24px;font-family:sans-serif;max-width:760px">${inner}</div>`
  const h1Text = (h1) => h1.filter(Boolean).join(' ')
  // Quick answers, price and FAQs as plain HTML, so crawlers that do not run
  // JavaScript (most AI crawlers) still read the main facts of the page.
  const qa = (title, items) =>
    items.length ? [`<h2>${esc(title)}</h2>`, ...items.map((x) => `<h3>${esc(x.q)}</h3><p>${esc(x.a)}</p>`)].join('') : ''
  const priceLine = (p) => (p ? `<p>${esc(p.label)}. ${esc(p.timeLabel)}.</p>` : '')
  const base = await readFile(new URL('index.html', DIST), 'utf8')
  const faqMod = await server.ssrLoadModule('/src/data/faqPage.js')
  const legal = await server.ssrLoadModule('/src/data/legal.js')
  const { blogCards, blogSeo, catalogueCost, guidePosts, articleSchema, plain } = await server.ssrLoadModule('/src/data/blog.js')

  const pages = [
    {
      siteUrl: SITE.url,
      seo: blogSeo,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'CollectionPage', name: 'Coding Media Blog', url: `${SITE.url}${blogSeo.path}`, description: blogSeo.description },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [['Home', `${SITE.url}/`], ['Blogs', `${SITE.url}${blogSeo.path}`]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
          },
        ],
      },
      noscript: box([
        '<h1>Coding Media Blog</h1>',
        ...blogCards.map((card) => `<h2><a href="${esc(card.path)}">${esc(card.label)}</a></h2><p>${esc(card.description)}</p>`),
      ].join('')),
    },
    {
      siteUrl: SITE.url,
      seo: catalogueCost,
      schema: articleSchema(),
      noscript: box([
        `<h1>${esc(catalogueCost.headline)}</h1><p>${esc(catalogueCost.intro)}</p>`,
        ...catalogueCost.priceRows.map((row) => `<p>${esc(row.join(' · '))}</p>`),
        ...catalogueCost.sections.map(({ title, items }) => qa(title, items.map(([q, a]) => ({ q, a })))),
      ].join('')),
    },
    ...guidePosts.map((post) => ({
      siteUrl: SITE.url,
      seo: post,
      schema: articleSchema(post),
      noscript: box([
        `<h1>${esc(post.headline)}</h1>`,
        ...[].concat(post.intro).map((p) => `<p>${esc(p)}</p>`),
        ...post.sections.map(([title, copy]) => `<h2>${esc(title)}</h2><p>${esc(copy)}</p>`),
        ...(post.article || []).map((s) => `<h2>${esc(s.h2)}</h2>` + (s.paras || []).map((p) => `<p>${esc(plain(p))}</p>`).join('')),
        `<a href="${esc(post.servicePath)}">${esc(post.serviceName)}</a>`,
      ].join('')),
    })),
    {
      siteUrl: SITE.url,
      seo: cat.CATALOG_SEO,
      schema: cat.catalogSchema(),
      noscript: [
        '<div style="padding:24px;font-family:sans-serif;max-width:760px">',
        `<h1>${esc(cat.CATALOG_NAME)}</h1>`,
        `<p>${esc(cat.CATALOG_HERO.intro)}</p>`,
        ...cat.CATALOG_ABOUT.paras.map((p) => `<p>${esc(p)}</p>`),
        priceLine(cat.CATALOG_PRICE),
        qa('Quick answers about catalog design', cat.CATALOG_ANSWERS),
        qa('Catalog design FAQs', cat.CATALOG_FAQS.items),
        contact,
        '</div>',
      ].join(''),
    },
    ...ALL_SERVICES.map((s) => ({
      siteUrl: SITE.url,
      seo: { path: s.path, title: s.seo.title, description: s.seo.description, image: s.ogImage, imageAlt: s.ogAlt },
      schema: serviceSchema(s),
      noscript: box(
        [
          `<h1>${esc(h1Text(s.h1))}</h1>`,
          `<p>${esc(s.intro)}</p>`,
          ...s.about.paras.map((p) => `<p>${esc(p)}</p>`),
          priceLine(s.price),
          qa(`Quick answers about ${s.name}`, s.answers || []),
          qa(`${s.name} FAQs`, s.faq.items),
          contact,
        ].join(''),
      ),
    })),
    // FAQ page (4 Dec 2026): every question and answer as plain HTML.
    {
      siteUrl: SITE.url,
      seo: faqMod.FAQ_SEO,
      schema: faqMod.faqSchema(),
      noscript: box(
        [
          '<h1>Frequently Asked Questions</h1>',
          `<p>${esc(faqMod.FAQ_INTRO)}</p>`,
          ...faqMod.FAQ_GROUPS.map((g) => qa(h1Text(g.title), g.items)),
          contact,
        ].join(''),
      ),
    },
    // Privacy Policy, Terms and Conditions, Cookie Policy (4 Dec 2026).
    ...legal.LEGAL_PAGES.map((doc) => ({
      siteUrl: SITE.url,
      seo: { path: doc.path, title: doc.title, description: doc.description, image: '/og-brand-3.png', imageAlt: 'Coding Media logo: AI agent development, website development, catalog design and packaging design' },
      schema: legal.legalSchema(doc),
      noscript: box(
        [
          `<h1>${esc(doc.name)}</h1>`,
          `<p>Last updated: ${esc(legal.LEGAL_UPDATED)}</p>`,
          `<p>${esc(doc.intro)}</p>`,
          ...doc.sections.map((sec) => `<h2>${esc(sec.h)}</h2>` + sec.body.flatMap(legal.bodyText).map((t) => `<p>${esc(t)}</p>`).join('')),
        ].join(''),
      ),
    })),
    // About, Contact, Careers and the case studies (5 Dec 2026, SEO audit):
    // before this they were served the homepage's title and canonical until
    // JavaScript ran. The page's own fuller JSON-LD replaces this one on load.
    ...(await companyPages({ SITE, esc, box, contact, qa })),
    // International pages (17 Dec 2026): the page renders its own JSON-LD
    // (intlSchema), so the static copy here is only a fallback.
    ...(await server.ssrLoadModule('/src/data/international.js')).INTL_PAGES.map((page) => ({
      siteUrl: SITE.url,
      seo: { ...DEFAULT_OG, title: page.title, description: page.description, path: page.path },
      schema: {},
      noscript: box(`<h1>${esc(page.h1.join(' '))}</h1><p>${esc(page.intro)}</p>${contact}`),
    })),
  ]

  const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
  legalPaths = new Set(legal.LEGAL_PAGES.map((d) => d.path))
  for (const page of pages) {
    const dir = new URL(`.${page.seo.path}`, DIST)
    await mkdir(dir, { recursive: true })
    const html = pageHtml(base, { ...page, body: await render(page.seo.path) })
    await writeFile(new URL('index.html', dir), await optimise(html, page.seo.path))
  }
  console.log(`prerender-head: wrote ${pages.length} pages with full HTML`)

  // 404.html: the not-found page, noindex, no canonical. The host must serve
  // it with a 404 status for unknown paths (public/.htaccess does this on
  // Apache; Netlify, Vercel and Cloudflare Pages use 404.html by themselves).
  let notFound = setTag(base, /<title>[\s\S]*?<\/title>/, '<title>Page Not Found | Coding Media</title>', 'title')
  notFound = setTag(notFound, /<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />', 'robots')
  notFound = setTag(notFound, /\s*<link rel="canonical" href="[^"]*" \/>/, '', 'canonical')
  notFound = setTag(notFound, /<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="This page does not exist on the Coding Media website. Use the links below to find our services, work and contact details." />', 'description')
  await writeFile(new URL('404.html', DIST), await optimise(withBody(notFound, await render('/404/')), '/404/'))
  console.log('prerender-head: wrote 404.html')


  // llms.txt (optional, experimental): a plain list of the service pages with
  // starting prices, built from the same data so it never goes stale.
  const { PROJECTS: llmProjects } = await server.ssrLoadModule('/src/data/projects.js')
  const { blogCards: llmGuides } = await server.ssrLoadModule('/src/data/blog.js')
  const { ROUTES: llmRoutes } = await server.ssrLoadModule('/src/data/site.js')
  const { LOCATION_PAGES: llmPlaces } = await server.ssrLoadModule('/src/data/locations.js')
  const llmLine = (name, path, short, price) =>
    `- [${name}](${SITE.url}${path}): ${short}${price ? ` ${price.label}, ${price.timeLabel.toLowerCase()}.` : ''}`
  const llms = [
    '# Coding Media',
    '',
    '> Coding Media is a design, website development and digital marketing company based in Jaipur, Rajasthan, India. It works with businesses across India, fully online over WhatsApp, email and calls.',
    '',
    `Contact: WhatsApp or call ${SITE.phone}, email ${SITE.email}. Website: ${SITE.url}/`,
    '',
    '## Services',
    '',
    llmLine(cat.CATALOG_NAME, cat.CATALOG_SEO.path, 'Product catalogs for print and WhatsApp PDF.', cat.CATALOG_PRICE),
    ...ALL_SERVICES.map((s) => llmLine(s.name, s.path, s.short || s.seo.description, s.price?.from ? s.price : null)),
    '',
    '## Case studies (real client projects)',
    '',
    `- [All case studies](${SITE.url}/case-studies/)`,
    ...llmProjects.filter((p) => p.page).map((p) => `- [${p.title}](${SITE.url}${llmRoutes.caseStudy(p.slug)}): ${p.summary}`),
    '',
    '## Locations (served online from the Jaipur studio; no office in other cities)',
    '',
    `- [All locations](${SITE.url}${llmRoutes.locations})`,
    ...llmPlaces.map((p) => `- [${p.titleService || p.service} in ${p.city}](${SITE.url}${p.path}): ${p.intro}`),
    '',
    '## International (catalog and packaging design for buyers outside India, priced in USD)',
    '',
    ...(await server.ssrLoadModule('/src/data/international.js')).INTL_PAGES.map((p) => `- [${p.linkText}](${SITE.url}${p.path}): ${p.description}`),
    '',
    '## Buying guides',
    '',
    ...llmGuides.map((c) => `- [${c.label}](${SITE.url}${c.path}): ${c.description}`),
    '',
    '## Company',
    '',
    `- [About Coding Media](${SITE.url}/about-us/)`,
    `- [Careers](${SITE.url}/careers/)`,
    `- [Contact](${SITE.url}/contact-us/)`,
    `- [FAQ](${SITE.url}/faq/)`,
    `- [Privacy Policy](${SITE.url}/privacy-policy/)`,
    `- [Terms and Conditions](${SITE.url}/terms-and-conditions/)`,
    '',
  ].join('\n')
  // Homepage (dist/index.html): noscript text with the H1, intro, services
  // with starting prices and the five FAQs, from the same data the page uses.
  const hero = await server.ssrLoadModule('/src/data/hero.js')
  const { SERVICES } = await server.ssrLoadModule('/src/data/services.js')
  const { FAQS } = await server.ssrLoadModule('/src/data/faqs.js')
  const homeNoscript = box(
    [
      `<h1>${esc(h1Text(hero.HERO_WORDS.map((w) => w.t)))}</h1>`,
      `<p>${esc(hero.HERO_LEAD)}</p>`,
      '<h2>Services</h2><ul>',
      ...SERVICES.map((s) => `<li><strong>${esc(s.title)}</strong>: ${esc(s.summary)}</li>`),
      '</ul>',
      qa('Questions about our services and prices', FAQS),
      contact,
    ].join(''),
  )
  // The homepage body is rendered in full now; the noscript text stays only
  // if rendering produced nothing.
  const homeBody = await render('/')
  const homeHtml = homeBody
    ? withBody(base, homeBody)
    : setTag(base, /<noscript>[\s\S]*?<\/noscript>/, `<noscript>${homeNoscript}</noscript>`, 'noscript')
  await writeFile(new URL('index.html', DIST), await optimise(homeHtml, '/'))
  console.log('prerender-head: wrote homepage with full HTML')

  await writeFile(new URL('llms.txt', DIST), llms)
  console.log('prerender-head: wrote llms.txt')
} finally {
  await server.close()
}
