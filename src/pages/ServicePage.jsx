import { Link } from 'react-router-dom'
import '../styles/service-page.css'
import Seo from '../components/ui/Seo'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import { ROUTES, SITE } from '../data/site'

// Shared template for every sub-service page (content in src/data/servicePages.js).
export default function ServicePage({ page }) {
  return (
    <>
      <Seo title={page.seoTitle} description={page.seoDescription} path={page.path} />

      <section className="section svc-hero">
        <div className="container svc-hero__inner">
          <nav className="svc-crumbs" aria-label="Breadcrumb">
            <Link to={ROUTES.home}>Home</Link>
            <span aria-hidden="true">/</span>
            <Link to={ROUTES.services}>Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.title}</span>
          </nav>
          <span className="svc-hero__icon">
            <Icon name={page.icon} size={32} />
          </span>
          <h1 className="svc-hero__title">
            {page.title} <span className="text-accent">Service</span>
          </h1>
          <p className="svc-hero__desc">{page.intro}</p>
          <div className="svc-hero__actions">
            <Button to={ROUTES.contact}>
              Free Quote
              <Icon name="ArrowRight" size={18} />
            </Button>
            <Button href={SITE.whatsappHref} variant="secondary" target="_blank" rel="noopener noreferrer">
              <Icon name="WhatsappLogo" size={20} />
              WhatsApp
            </Button>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="offer-title">
        <div className="container">
          <div className="section-head">
            <h2 id="offer-title" className="section-head__title">
              {page.offerTitle}
            </h2>
            <p className="section-head__desc">{page.offerDesc}</p>
          </div>
          <ul className="svc-grid">
            {page.offers.map((o) => (
              <li key={o.title} className="svc-card">
                <Icon name="CheckCircle" size={24} className="svc-card__icon" />
                <h3 className="svc-card__title">{o.title}</h3>
                <p className="svc-card__text">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <div className="section-head">
            <h2 id="steps-title" className="section-head__title">
              How It <span className="text-accent">Works</span>
            </h2>
            <p className="section-head__desc">{page.steps.desc}</p>
          </div>
          <ol className="svc-steps">
            {page.steps.items.map((s, i) => (
              <li key={s.title} className="svc-step">
                <span className="svc-step__num">{i + 1}</span>
                <h3 className="svc-card__title">{s.title}</h3>
                <p className="svc-card__text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="cta-title">
        <div className="container">
          <div className="svc-cta">
            <h2 id="cta-title" className="section-head__title">
              Start Your <span className="text-accent">{page.title}</span> Project
            </h2>
            <p className="section-head__desc">
              Send us your details on WhatsApp or the contact form and we will reply with a quote.
            </p>
            <div className="svc-hero__actions">
              <Button to={ROUTES.contact}>
                Free Quote
                <Icon name="ArrowRight" size={18} />
              </Button>
              <Button href={SITE.whatsappHref} variant="secondary" target="_blank" rel="noopener noreferrer">
                <Icon name="WhatsappLogo" size={20} />
                {SITE.whatsapp}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
