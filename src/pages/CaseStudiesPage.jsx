import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Icon from '../components/ui/Icon'
import { PROJECTS } from '../data/projects'
import { ROUTES, SITE } from '../data/site'
import '../styles/catalog-page.css'

// /case-studies/ : every real project from src/data/projects.js.
const Line = (props) => <Icon weight="regular" {...props} />

function Schema() {
  const url = `${SITE.url}/case-studies/`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Case Studies', item: url },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Coding Media case studies',
        itemListElement: PROJECTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.title,
          url: `${SITE.url}${ROUTES.caseStudy(p.slug)}`,
        })),
      },
    ],
  }
  return <script type="application/ld+json">{JSON.stringify(data)}</script>
}

export default function CaseStudiesPage() {
  const quote = `${SITE.whatsappHref}?text=${encodeURIComponent('Hi Coding Media, I saw your case studies and have a project in mind.')}`
  return (
    <div className="cd cd-cs-list">
      <Seo
        title="Design and Website Case Studies | Coding Media"
        description="Case studies of real brochure, catalog and website projects by Coding Media, with every page of the finished work and what each design had to do."
        path="/case-studies/"
      />
      <Schema />

      <section className="cd-hero" aria-labelledby="cd-title">
        <div className="cd-wrap">
          <nav aria-label="Breadcrumb" className="cd-crumbs">
            <ol>
              <li>
                <Link to={ROUTES.home}>Home</Link>
              </li>
              <li aria-current="page">Case Studies</li>
            </ol>
          </nav>
          <div className="cd-hub__hero">
            <h1 id="cd-title" className="cd-hero__title">
              Coding Media <span className="cd-accent">Case Studies</span>
            </h1>
            <p className="cd-hero__intro">
              Real projects we have designed and built for clients. Each case study shows the finished work, who it was for and what it had to do.
            </p>
          </div>
        </div>
      </section>

      <section className="cd-sec cd-sec--tint" aria-labelledby="cs-list">
        <div className="cd-wrap">
          <div className="cd-head">
            <h2 id="cs-list" className="cd-head__title">
              Our <span className="cd-accent">Projects</span>
            </h2>
            <span className="cd-head__bar" aria-hidden="true" />
            <p className="cd-head__sub">Brochure, catalog and website work for businesses in India and abroad.</p>
          </div>
          <ul className="cd-grid cd-grid--3 cd-work">
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <Link to={ROUTES.caseStudy(p.slug)} className="cd-card cd-card--link cd-cs__card">
                  <img src={p.cover.src} alt={p.cover.alt} width={p.cover.width} height={p.cover.height} loading="lazy" decoding="async" />
                  <span className="cd-cs__tag">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <span className="cd-card__more">
                    Read the case study <Line name="ArrowRight" size={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cd-sec cd-sec--cta" aria-labelledby="cd-cta">
        <div className="cd-wrap">
          <div className="cd-cta cd-cta--solo">
            <div className="cd-cta__text-col is-visible">
              <h2 id="cd-cta" className="cd-cta__title">Have a Project Like These?</h2>
              <p className="cd-cta__text">Tell us what you need on WhatsApp. We will reply with a plan and a quote.</p>
              <div className="cd-actions">
                <a className="cd-btn cd-btn--wa" href={quote} target="_blank" rel="noopener noreferrer">
                  <Icon name="WhatsappLogo" size={22} />
                  Get a free quote
                </a>
                <Link className="cd-btn cd-btn--ghost" to={ROUTES.services}>
                  View our services <Line name="ArrowRight" size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
