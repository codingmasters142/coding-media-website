// Connected JSON-LD for a service page (src/pages/ServiceDetailPage.jsx).
// Also used by scripts/prerender-head.mjs, which writes it into the static
// HTML for each service URL. Every fact comes from the page's visible content.
import { ROUTES, SITE } from '../site'

export function serviceSchema(s) {
  const url = `${SITE.url}${s.path}`
  const image = s.ogImage ? `${SITE.url}${s.ogImage}` : null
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
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}${ROUTES.services}` },
          { '@type': 'ListItem', position: 3, name: s.name, item: url },
        ],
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
        areaServed: [
          { '@type': 'City', name: 'Jaipur' },
          { '@type': 'Country', name: 'India' },
          { '@type': 'Place', name: 'Worldwide' },
        ],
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
        ...(s.sample?.to && { subjectOf: { '@type': 'CreativeWork', name: s.sample.title, url: `${SITE.url}${s.sample.to}` } }),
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
