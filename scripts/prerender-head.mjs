// Runs after `vite build`. Writes a static copy of dist/index.html for each
// listed page, with that page's title, description, canonical, Open Graph,
// Twitter and JSON-LD already in <head>, so crawlers and link previews that
// do not run JavaScript still see the right metadata. React takes over as
// usual once the page loads (the page removes #ld-static-page and renders its
// own JSON-LD).
//
// Pages: /online-catalog-designing-service/ and every service page in
// src/data/services (3 Dec 2026), plus /faq/ and the three legal pages
// (4 Dec 2026). Add a page by giving it the same fields
// (seo + schema + noscript text).
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createServer } from 'vite'

const DIST = new URL('../dist/', import.meta.url)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function setTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender-head: ${label} not found in dist/index.html`)
  return html.replace(pattern, () => replacement)
}

function pageHtml(base, { siteUrl, seo, schema, noscript }) {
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
  const ld = JSON.stringify(schema).replace(/</g, '\\u003c')
  html = setTag(html, /<\/head>/, `  <script type="application/ld+json" id="ld-static-page">${ld}</script>\n  </head>`, '</head>')
  html = setTag(html, /<noscript>[\s\S]*?<\/noscript>/, `<noscript>${noscript}</noscript>`, 'noscript')
  return html
}

const DEFAULT_OG = { image: '/og-image.png', imageAlt: 'Coding Media: website development, digital marketing and creative design in Jaipur' }

async function companyPages({ SITE, esc, box, contact, qa }) {
  const seo = await server.ssrLoadModule('/src/data/pageSeo.js')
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
  const careers = seo.pendingSeo('Careers', ROUTES.careers)
  const studies = PROJECTS.filter((p) => p.page)
  return [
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
      seo: { ...DEFAULT_OG, ...careers },
      schema: webPage('WebPage', careers, 'Careers'),
      noscript: box(`<h1>Careers</h1>${contact}`),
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

const server = await createServer({ logLevel: 'error', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } })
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
  const { blogCards, blogSeo, catalogueCost, guidePosts, articleSchema } = await server.ssrLoadModule('/src/data/blog.js')

  const pages = [
    {
      siteUrl: SITE.url,
      seo: blogSeo,
      schema: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Coding Media Blog', url: `${SITE.url}${blogSeo.path}` },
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
        `<h1>${esc(post.headline)}</h1><p>${esc(post.intro)}</p>`,
        ...post.sections.map(([title, copy]) => `<h2>${esc(title)}</h2><p>${esc(copy)}</p>`),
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
      seo: { path: doc.path, title: doc.title, description: doc.description, image: '/og-image.png', imageAlt: 'Coding Media: website development, digital marketing and creative design in Jaipur' },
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
  ]

  for (const page of pages) {
    const dir = new URL(`.${page.seo.path}`, DIST)
    await mkdir(dir, { recursive: true })
    await writeFile(new URL('index.html', dir), pageHtml(base, page))
  }
  console.log(`prerender-head: wrote ${pages.length} pages`)

  // llms.txt (optional, experimental): a plain list of the service pages with
  // starting prices, built from the same data so it never goes stale.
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
    llmLine(cat.CATALOG_NAME, cat.CATALOG_SEO.path, 'Product catalogues for print and WhatsApp PDF.', cat.CATALOG_PRICE),
    ...ALL_SERVICES.map((s) => llmLine(s.name, s.path, s.short || s.seo.description, s.price?.from ? s.price : null)),
    '',
    '## Company',
    '',
    `- [About Coding Media](${SITE.url}/about-us/)`,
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
  const homeHtml = setTag(base, /<noscript>[\s\S]*?<\/noscript>/, `<noscript>${homeNoscript}</noscript>`, 'noscript')
  await writeFile(new URL('index.html', DIST), homeHtml)
  console.log('prerender-head: wrote homepage noscript')

  await writeFile(new URL('llms.txt', DIST), llms)
  console.log('prerender-head: wrote llms.txt')
} finally {
  await server.close()
}
