import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Icon from '../components/ui/Icon'
import { ROUTES, SITE } from '../data/site'
import { SERVICE_GROUPS } from '../data/services/index'
import '../styles/catalog-page.css'
import '../styles/company-pages.css'

// /our-services/ : every service, grouped, in the catalog page design.
const Line = (props) => <Icon weight="regular" {...props} />

const GROUP_SUB = {
  design: 'Catalogs, brochures, packaging and book covers, delivered as print-ready and digital files.',
  web: 'Business websites built from your own design or on WordPress, made for phones first.',
  ecommerce: 'Online stores on Shopify, WooCommerce or a custom build, plus catalog websites for B2B.',
  marketing: 'SEO, social media, Google Ads and content that bring buyers to your website.',
  ai: 'AI chatbots, WhatsApp agents and automations that answer customers and save staff time.',
  uiux: 'Website, app and landing page designs in Figma, plus UX audits of existing sites.',
}

const FAQ = [
  { q: 'What services does Coding Media offer?', a: 'Coding Media offers graphic design (catalogs, brochures, packaging and book covers), website and e-commerce development, digital marketing and SEO, AI chatbots and automation, and UI/UX design. Each service has its own page with what is included, the process and how pricing works.' },
  { q: 'Do you work with businesses outside India?', a: 'Yes. Our studio is in Jaipur and the whole process runs online, so we work with businesses across India and abroad. Briefs, reviews and approvals happen on WhatsApp, email and video calls.' },
  { q: 'How do I get a quote?', a: 'Send us a message on WhatsApp with what you need. We reply with questions or a clear quote before any work starts.' },
  { q: 'Can I combine several services in one project?', a: 'Yes. Many clients order a website with SEO, or a catalog with a catalog website. We plan combined projects together so the design and content stay consistent.' },
]

function Faq() {
  const [open, setOpen] = useState(0)
  const base = useId()
  return (
    <div className="cd-faq">
      {FAQ.map((f, i) => {
        const isOpen = open === i
        const btn = `${base}-q${i}`
        const panel = `${base}-a${i}`
        return (
          <div key={f.q} className={`cd-faq__item ${isOpen ? 'is-open' : ''}`}>
            <h3 className="cd-faq__q">
              <button id={btn} type="button" aria-expanded={isOpen} aria-controls={panel} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span>{f.q}</span>
                <span className="cd-faq__sign" aria-hidden="true">
                  <Line name={isOpen ? 'Minus' : 'Plus'} size={18} />
                </span>
              </button>
            </h3>
            <div id={panel} role="region" aria-labelledby={btn} className="cd-faq__panel" inert={!isOpen}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Schema() {
  const url = `${SITE.url}${ROUTES.services}`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: url },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Coding Media services',
        itemListElement: SERVICE_GROUPS.flatMap((g) => g.items).map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: s.name,
          url: `${SITE.url}${s.path}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }
  return <script type="application/ld+json">{JSON.stringify(data)}</script>
}

export default function ServicesHubPage() {
  const quote = `${SITE.whatsappHref}?text=${encodeURIComponent('Hi Coding Media, I have an enquiry about your services.')}`
  return (
    <div className="cd services-page">
      <Seo
        title="Design, Website, Marketing and AI Services Worldwide | Coding Media"
        description="All Coding Media services: catalog and packaging design, websites and online stores, SEO and digital marketing, AI chatbots and UI/UX design, for businesses worldwide."
        path={ROUTES.services}
      />
      <Schema />

      <section className="cd-hero" aria-labelledby="cd-title">
        <div className="cd-wrap">
          <nav aria-label="Breadcrumb" className="cd-crumbs">
            <ol>
              <li>
                <Link to={ROUTES.home}>Home</Link>
              </li>
              <li aria-current="page">Services</li>
            </ol>
          </nav>
          <div className="cd-hub__hero">
            <h1 id="cd-title" className="company-page-title">
              Our services
            </h1>
            <p className="cd-hero__intro">
              Coding Media designs, builds and markets for businesses in India and abroad. Pick a service below to see what is included, how the work runs and what changes the price.
            </p>
            <ul className="cd-hub__jump">
              {SERVICE_GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#svc-${g.id}`}>
                    <Icon name={g.icon} size={18} />
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {SERVICE_GROUPS.map((g) => (
        <section key={g.id} id={`svc-${g.id}`} className="cd-sec" aria-labelledby={`h-${g.id}`}>
          <div className="cd-wrap">
            <div className="cd-head">
              <h2 id={`h-${g.id}`} className="cd-head__title">
                <span className="cd-accent">{g.title}</span> Services
              </h2>
              <p className="cd-head__sub">{GROUP_SUB[g.id]}</p>
            </div>
            <ul className="cd-grid cd-grid--3">
              {g.items.map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="cd-card cd-card--link">
                    <span className="cd-card__icon">
                      <Icon name={s.icon} size={24} />
                    </span>
                    <h3>{s.name}</h3>
                    <p>{s.short}</p>
                    <span className="cd-card__more">
                      View service <Line name="ArrowRight" size={16} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="cd-sec" aria-labelledby="cd-faq">
        <div className="cd-wrap">
          <div className="cd-head">
            <h2 id="cd-faq" className="cd-head__title">
              Questions About Our <span className="cd-accent">Services</span>
            </h2>
            <p className="cd-head__sub">Straight answers to what clients ask before they start.</p>
          </div>
          <Faq />
        </div>
      </section>

      <section className="cd-sec cd-sec--cta" aria-labelledby="cd-cta">
        <div className="cd-wrap">
          <div className="cd-cta cd-cta--solo">
            <div className="cd-cta__text-col is-visible">
              <h2 id="cd-cta" className="cd-cta__title">Not Sure Which Service You Need?</h2>
              <p className="cd-cta__text">Tell us about your business and what you want to achieve on WhatsApp. We will suggest the right service and send a quote.</p>
              <div className="cd-actions">
                <a className="cd-btn cd-btn--wa" href={quote} target="_blank" rel="noopener noreferrer">
                  <Icon name="WhatsappLogo" size={22} />
                  Enquiry on WhatsApp
                </a>
                <a className="cd-btn cd-btn--ghost" href={SITE.phoneHref}>
                  <Line name="Phone" size={18} />
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <a className="cd-float-wa" href={quote} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <Icon name="WhatsappLogo" size={30} />
      </a>
    </div>
  )
}
