// Connected JSON-LD for a service page (src/pages/ServiceDetailPage.jsx).
// Also used by scripts/prerender-head.mjs, which writes it into the static
// HTML for each service URL. Every fact comes from the page's visible content.
import { ROUTES, SITE } from '../site'
import { navService } from './nav'

export function serviceSchema(s) {
  const url = `${SITE.url}${s.path}`
  const image = s.ogImage ? `${SITE.url}${s.ogImage}` : null
  // Same trail as the visible breadcrumb: industry pages add their parent service.
  const parent = s.parent && navService(s.parent)
  // City service pages (Morbi, Kishangarh) sit under Locations instead.
  const middle = s.location
    ? [['Locations', `${SITE.url}${ROUTES.locations}`], [s.location.name, `${SITE.url}${s.location.path}`]]
    : [['Services', `${SITE.url}${ROUTES.services}`], ...(parent ? [[parent.name, `${SITE.url}${parent.path}`]] : [])]
  const trail = [['Home', `${SITE.url}/`], ...middle, [s.crumb || s.name, url]]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: s.seo.title,
        description: s.seo.description,
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': `${url}#service` },
        mainEntity: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        ...(image && { primaryImageOfPage: { '@id': `${url}#primaryimage` } }),
        inLanguage: 'en-IN',
      },
      ...(image
        ? [{ '@type': 'ImageObject', '@id': `${url}#primaryimage`, url: image, contentUrl: image, width: 1200, height: 630, caption: s.ogAlt }]
        : []),
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: s.name,
        serviceType: s.name,
        url,
        description: s.intro,
        provider: { '@id': `${SITE.url}/#organization` },
        ...(image && { image: { '@id': `${url}#primaryimage` } }),
        // Location pages (Morbi) name their own area.
        areaServed: s.areaServed || [...SITE.areaServed, { '@type': 'Place', name: 'Worldwide' }],
        ...(s.audience && { audience: { '@type': 'BusinessAudience', audienceType: s.audience } }),
        availableChannel: {
          '@type': 'ServiceChannel',
          name: 'WhatsApp and phone',
          serviceUrl: SITE.whatsappHref,
          servicePhone: { '@type': 'ContactPoint', telephone: SITE.phone.replace(/\s/g, ''), contactType: 'sales' },
        },
        // Starting price, only where the owner has given one (pricing.js).
        ...(s.price?.from && {
          offers: {
            '@type': 'Offer',
            url,
            priceCurrency: 'INR',
            price: s.price.from,
            availability: 'https://schema.org/InStock',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              priceCurrency: 'INR',
              price: s.price.from,
              minPrice: s.price.from,
              ...(s.price.per === 'month' && { unitCode: 'MON', unitText: 'month' }),
              ...(s.price.per === 'page' && { unitText: 'page' }),
              ...(s.price.per === 'product' && { unitText: 'product' }),
              ...(s.price.per === 'slide' && { unitText: 'slide' }),
              description: s.price.label,
            },
          },
        }),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: s.types.t.filter(Boolean).join(' '),
          itemListElement: s.types.items.map((o) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: o.title, description: o.text },
          })),
        },
        ...(s.caseStudy && { subjectOf: { '@type': 'CreativeWork', name: s.caseStudy.label, url: `${SITE.url}${s.caseStudy.to}` } }),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        isPartOf: { '@id': `${url}#webpage` },
        mainEntity: s.faq.items.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}
