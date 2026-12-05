import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Icon from '../components/ui/Icon'
import PortfolioMock from '../components/ui/PortfolioMock'
import { PORTFOLIO_GROUPS } from '../data/portfolio'
import { ROUTES, SITE } from '../data/site'
import '../styles/catalog-page.css'
import '../styles/portfolio.css'

// /portfolio/ : work grouped by service. Each group is a row of framed cards
// with the client or work name underneath. Content lives in src/data/portfolio.js.
const Line = (props) => <Icon weight="regular" {...props} />

function Schema() {
  const url = `${SITE.url}/portfolio/`
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Portfolio', item: url },
    ],
  }
  return <script type="application/ld+json">{JSON.stringify(data)}</script>
}

function Frame({ item, shape }) {
  return (
    <span className={`pf-card__frame pf-card__frame--${shape}`}>
      {item.mock ? (
        <PortfolioMock {...item.mock} />
      ) : (
        <img
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          loading="lazy"
          decoding="async"
        />
      )}
    </span>
  )
}

function WorkCard({ item, shape }) {
  const body = (
    <span className="pf-card__body">
      <span className="pf-card__name">{item.name}</span>
      <span className="pf-card__type">{item.type}</span>
      {item.domain && (
        <span className="pf-card__visit">
          {item.domain}
          <Line name="ArrowUpRight" size={16} />
        </span>
      )}
    </span>
  )
  return (
    <li className="pf-card">
      {item.href ? (
        <a href={item.href} className="pf-card__link" target="_blank" rel="noopener noreferrer">
          <Frame item={item} shape={shape} />
          {body}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <Link to={item.to} className="pf-card__link">
          <Frame item={item} shape={shape} />
          {body}
        </Link>
      )}
    </li>
  )
}

export default function PortfolioPage() {
  const quote = `${SITE.whatsappHref}?text=${encodeURIComponent('Hi Coding Media, I saw your portfolio and have a project in mind.')}`
  return (
    <div className="cd pf">
      <Seo
        title="Portfolio: Catalogue, Logo, Website and AI Agent Work | Coding Media"
        description="Catalogues, brochures, packaging, logos, websites and AI agents by Coding Media, a Jaipur design and development studio working with businesses across India."
        path="/portfolio/"
      />
      <Schema />

      <section className="cd-hero" aria-labelledby="cd-title">
        <div className="cd-wrap">
          <nav aria-label="Breadcrumb" className="cd-crumbs">
            <ol>
              <li>
                <Link to={ROUTES.home}>Home</Link>
              </li>
              <li aria-current="page">Portfolio</li>
            </ol>
          </nav>
          <div className="cd-hub__hero">
            <h1 id="cd-title" className="cd-hero__title">
              Our <span className="cd-accent">Portfolio</span>
            </h1>
            <p className="cd-hero__intro">
              Catalogues, brochures, logos, websites and AI agents we make for businesses in India and abroad. Pick a type of work to jump to it.
            </p>
            <ul className="cd-hub__jump">
              {PORTFOLIO_GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#pf-${g.id}`}>
                    <Icon name={g.icon} size={18} />
                    {g.jump}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {PORTFOLIO_GROUPS.map((g, i) => (
        <section
          key={g.id}
          id={`pf-${g.id}`}
          className={`cd-sec pf-sec${i % 2 === 0 ? ' cd-sec--tint' : ''}`}
          aria-labelledby={`pf-${g.id}-title`}
        >
          <div className="cd-wrap">
            <div className="cd-head">
              <h2 id={`pf-${g.id}-title`} className="cd-head__title">
                {g.title[0]} <span className="cd-accent">{g.title[1]}</span>
              </h2>
              <span className="cd-head__bar" aria-hidden="true" />
              <p className="cd-head__sub">{g.sub}</p>
            </div>
            <ul className={`pf-grid pf-grid--${g.shape}`}>
              {g.items.map((item) => (
                <WorkCard key={item.key} item={item} shape={g.shape} />
              ))}
            </ul>
            <div className="pf-more">
              <Link to={g.more.to} className="cd-btn cd-btn--ghost">
                {g.more.label} <Line name="ArrowRight" size={18} />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <section className="cd-sec cd-sec--cta" aria-labelledby="cd-cta">
        <div className="cd-wrap">
          <div className="cd-cta cd-cta--solo">
            <div className="cd-cta__text-col is-visible">
              <h2 id="cd-cta" className="cd-cta__title">Want Work Like This for Your Business?</h2>
              <p className="cd-cta__text">Tell us what you need on WhatsApp. We will reply with a plan and a quote.</p>
              <div className="cd-actions">
                <a className="cd-btn cd-btn--wa" href={quote} target="_blank" rel="noopener noreferrer">
                  <Icon name="WhatsappLogo" size={22} />
                  Enquiry on WhatsApp
                </a>
                <Link className="cd-btn cd-btn--ghost" to={ROUTES.services}>
                  View our services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
