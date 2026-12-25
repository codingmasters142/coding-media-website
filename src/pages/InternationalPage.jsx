import { Link, useParams } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import { ROUTES, SITE } from '../data/site'
import { INTL_BASE, intlPage, intlSchema, priceRows, RATE_NOTE, WORK, trustFor, localize } from '../data/international'
import NotFoundPage from './NotFoundPage'
import '../styles/locations.css'
import '../styles/international.css'

// International catalog and packaging pages (owner's brief, 17 Dec 2026).
// Copy in src/data/intl/*.js, shared data in src/data/international.js.
// Reuses the location page styles (locations.css) plus international.css.

function Head({ title, accent, desc, id }) {
  return (
    <header className="section-head">
      <h2 id={id} className="section-head__title">
        {title} <span className="text-accent">{accent}</span>
      </h2>
      <p className="section-head__desc">{desc}</p>
    </header>
  )
}

function Crumbs({ page }) {
  return (
    <nav aria-label="Breadcrumb" className="loc-crumbs">
      <ol>
        <li>
          <Link to={ROUTES.home}>Home</Link>
        </li>
        {page.slug ? (
          <>
            <li>
              <Link to={INTL_BASE}>International</Link>
            </li>
            <li aria-current="page">{page.nav}</li>
          </>
        ) : (
          <li aria-current="page">International</li>
        )}
      </ol>
    </nav>
  )
}

function Actions() {
  return (
    <div className="loc-actions">
      <Button to={ROUTES.contact} size="lg">
        Get a free quote
        <Icon name="ArrowRight" size={18} />
      </Button>
      <Button href={SITE.whatsappHref} variant="whatsapp" size="lg" target="_blank" rel="noopener noreferrer">
        <Icon name="WhatsappLogo" size={18} />
        Chat on WhatsApp
      </Button>
    </div>
  )
}

function Body({ section }) {
  return (
    <div className="intl-body">
      {section.p?.map((text) => (
        <p key={text.slice(0, 40)}>{text}</p>
      ))}
      {section.items && (
        <div className="intl-items">
          {section.items.map(([title, text]) => (
            <div key={title} className="intl-items__item">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      )}
      {section.list && (
        <ul className="loc-checks">
          {section.list.map((item) => (
            <li key={item}>
              <Icon name="Check" size={18} />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function InternationalPage({ slug: fixedSlug }) {
  const { slug: paramSlug } = useParams()
  const page = intlPage(fixedSlug ?? paramSlug)
  if (!page) return <NotFoundPage />
  const sp = page.spelling
  let bgIndex = 1
  const bg = () => (bgIndex++ % 2 ? ' section--tint' : '')
  const rows = priceRows(page)
  const links = page.links.map(intlPage).filter(Boolean)
  // Hero picture: the page's first real client project (owner, 25 Dec 2026).
  const pic = page.work?.length ? WORK[page.work[0]].image : null

  return (
    <div className="loc-page intl-page">
      <Seo title={page.title} description={page.description} path={page.path} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(intlSchema(page)).replace(/</g, '\\u003c') }} />

      <section className="loc-hero" aria-labelledby="intl-title">
        <div className={`container${pic ? ' loc-hero__grid' : ''}`}>
          <div className="loc-hero__text">
            <Crumbs page={page} />
            <h1 id="intl-title" className="loc-hero__title">
              {page.h1[0]} <span className="text-accent">{page.h1[1]}</span>
            </h1>
            <p className="loc-hero__intro">{page.intro}</p>
            <ul className="loc-hero__points">
              {page.points.map((point) => (
                <li key={point}>
                  <Icon name="CheckCircle" size={18} />
                  {point}
                </li>
              ))}
            </ul>
            <Actions />
          </div>
          {pic && (
            <figure className="loc-hero__photo intl-hero__photo">
              <img src={pic.src} width={pic.width} height={pic.height} alt={localize(pic.alt, sp)} decoding="async" fetchPriority="high" />
            </figure>
          )}
        </div>
      </section>

      {page.sections.map((section, i) => (
        <section key={section.h[0]} className={`section${bg()}`} aria-labelledby={`intl-s${i}`}>
          <div className="container">
            <Head id={`intl-s${i}`} title={section.h[0]} accent={section.h[1]} desc={section.d} />
            <Body section={section} />
          </div>
        </section>
      ))}

      <section className={`section${bg()}`} aria-labelledby="intl-price">
        <div className="container">
          <Head id="intl-price" title="Price in" accent="USD" desc={page.priceNote} />
          <div className="intl-price">
            {rows.map((r) => (
              <div key={r.label} className="loc-price intl-price__card">
                <p className="loc-price__label">{r.label}</p>
                <p className="loc-price__value">
                  USD {r.usd} <span className="intl-price__unit">{r.unit}</span>
                </p>
                {r.local.length > 0 && <p className="intl-price__local">{r.local.join(' · ')}</p>}
              </div>
            ))}
          </div>
          {rows.some((r) => r.local.length) && <p className="intl-note">{RATE_NOTE}</p>}
          <div className="intl-center">
            <Button to={ROUTES.contact} size="lg">
              Get a free quote
              <Icon name="ArrowRight" size={18} />
            </Button>
          </div>
        </div>
      </section>

      {page.work?.length > 0 && (
        <section className={`section${bg()}`} aria-labelledby="intl-work">
          <div className="container">
            <Head id="intl-work" title="Real Work From" accent="Our Studio" desc={localize('Client projects designed by Coding Media. No mockups of work that was never made.', sp)} />
            <ul className="intl-work">
              {page.work.map((key) => {
                const w = WORK[key]
                return (
                  <li key={key} className="intl-work__item">
                    <img src={w.image.src} width={w.image.width} height={w.image.height} alt={localize(w.image.alt, sp)} loading="lazy" decoding="async" />
                    <div>
                      <h3>{localize(w.title, sp)}</h3>
                      <p>{localize(w.line, sp)}</p>
                      {w.study && <Link to={ROUTES.caseStudy(w.study)}>Read the case study</Link>}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      <section className={`section${bg()}`} aria-labelledby="intl-trust">
        <div className="container">
          <Head id="intl-trust" title="Working With Us" accent="From Abroad" desc={page.trustNote} />
          <ul className="loc-cards">
            {trustFor(page).map((item) => (
              <li key={item.title} className="loc-cards__item">
                <h3>
                  <span className="loc-cards__icon">
                    <Icon name={item.icon} size={20} />
                  </span>
                  {item.title}
                </h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section${bg()}`} aria-labelledby="intl-faq">
        <div className="container">
          <Head id="intl-faq" title={page.faqTitle[0]} accent={page.faqTitle[1]} desc="Short, direct answers to what buyers ask before they send a brief." />
          <dl className="loc-faq">
            {page.faqs.map(([q, a]) => (
              <div key={q} className="loc-faq__item">
                <dt>{q}</dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`section${bg()}`} aria-labelledby="intl-links">
        <div className="container">
          <Head id="intl-links" title="Related" accent="Pages" desc="More on pricing, services and working with a studio in India." />
          <ul className="intl-links">
            {links.map((p) => (
              <li key={p.path}>
                <Link to={p.path}>
                  {p.linkText}
                  <Icon name="ArrowRight" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section${bg()}`} aria-labelledby="intl-cta">
        <div className="container">
          <div className="loc-cta">
            <div>
              <h2 id="intl-cta" className="loc-cta__title">
                {page.ctaTitle[0]} <span className="text-accent">{page.ctaTitle[1]}</span>
              </h2>
              <p>{page.cta}</p>
            </div>
            <Actions />
          </div>
        </div>
      </section>
    </div>
  )
}
