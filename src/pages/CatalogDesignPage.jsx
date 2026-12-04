import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import { Head, Faq, PriceExample } from '../components/catalog/CdBlocks'
import { ROUTES, SITE } from '../data/site'
import {
  CATALOG_ABOUT, CATALOG_ANSWERS, CATALOG_PACKAGE, CATALOG_CASE_STUDIES, CATALOG_COST, CATALOG_PRICE, CATALOG_CTA, CATALOG_DELIVERABLES, CATALOG_FAQS, CATALOG_HERO,
  CATALOG_INDUSTRIES, CATALOG_OFFERS, CATALOG_PROBLEM, CATALOG_QUOTE_HREF, CATALOG_RELATED, CATALOG_SEO, CATALOG_STEPS,
  CATALOG_WHY, catalogSchema,
} from '../data/catalogDesign'
import '../styles/catalog-page.css'

// Landing page for /online-catalog-designing-service/ (live indexed URL; H1 kept
// as on the live site). Content, SEO and JSON-LD live in src/data/catalogDesign.js.
// Line icons (Phosphor regular) and its own colour tokens, scoped to .cd.
const Line = (props) => <Icon weight="regular" {...props} />

// The built HTML for this URL carries the same JSON-LD in <head> for crawlers
// that do not run JavaScript (scripts/prerender-head.mjs). Once React renders
// its own copy, the static one is removed so the page never has two.
function Schema() {
  useEffect(() => {
    document.getElementById('ld-static-page')?.remove()
  }, [])
  return <script type="application/ld+json">{JSON.stringify(catalogSchema())}</script>
}

// Drawn catalog page with labels pointing at each part a buyer looks for.
function PageAnatomy() {
  const tags = [
    { y: 58, text: 'Product photo' },
    { y: 150, text: 'Product code' },
    { y: 186, text: 'Size and finish' },
    { y: 222, text: 'Price or MOQ' },
    { y: 300, text: 'Tap to WhatsApp' },
  ]
  return (
    <svg className="cd-anatomy" viewBox="0 0 460 360" role="img" aria-label="Parts of a catalog product page: photo, code, size, price and a WhatsApp link">
      <defs>
        <linearGradient id="cdA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1fa4dd" />
          <stop offset="1" stopColor="#194075" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="190" r="150" fill="#f3f3f3" />
      <rect x="30" y="20" width="200" height="320" rx="14" fill="#fff" stroke="#e3e8ef" />
      <rect x="48" y="38" width="164" height="110" rx="10" fill="url(#cdA)" />
      <path d="M110 70 h40 l-8 30 h-24z M128 100 h4 v28 h-4z M116 128 h28 v5 h-28z" fill="#fff" />
      <rect x="48" y="160" width="70" height="9" rx="4" fill="#194075" />
      <rect x="48" y="180" width="140" height="7" rx="3.5" fill="#e3e8ef" />
      <rect x="48" y="196" width="110" height="7" rx="3.5" fill="#e3e8ef" />
      <rect x="48" y="216" width="60" height="12" rx="6" fill="#f3f3f3" />
      <rect x="48" y="244" width="164" height="1" fill="#e3e8ef" />
      <rect x="48" y="258" width="150" height="7" rx="3.5" fill="#e3e8ef" />
      <rect x="48" y="274" width="120" height="7" rx="3.5" fill="#e3e8ef" />
      <rect x="48" y="292" width="164" height="30" rx="15" fill="#1a8a3a" />
      <text x="130" y="312" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Chat on WhatsApp</text>
      {tags.map((t, i) => (
        <g key={t.text} className="cd-anatomy__tag" style={{ '--i': i }}>
          <line x1="214" y1={t.y + (i === 0 ? 30 : 0)} x2="268" y2={t.y} stroke="#0b84c6" strokeDasharray="3 4" />
          <circle cx="214" cy={t.y + (i === 0 ? 30 : 0)} r="4" fill="#0b84c6" />
          <rect x="268" y={t.y - 15} width="168" height="30" rx="15" fill="#fff" stroke="#cfe3f3" />
          <text x="352" y={t.y + 4} textAnchor="middle" fill="#323232" fontSize="13" fontWeight="600">
            {t.text}
          </text>
        </g>
      ))}
    </svg>
  )
}

// Green WhatsApp quote button used for every enquiry action on this page.
function QuoteBtn({ children = 'Get a Quote' }) {
  return (
    <a className="cd-btn cd-btn--wa" href={CATALOG_QUOTE_HREF} target="_blank" rel="noopener noreferrer">
      <Icon name="WhatsappLogo" size={22} />
      {children}
    </a>
  )
}

function IconList({ title, items, price }) {
  return (
    <div className="cd-factors">
      {price && (
        <div className="cd-price">
          <p className="cd-price__amount">{price.label}</p>
          <p className="cd-price__time">
            <Icon name="Clock" size={16} />
            {price.timeLabel}
          </p>
        </div>
      )}
      <h3 className="cd-factors__title">{title}</h3>
      <ul>
        {items.map((f) => (
          <li key={f.label}>
            <span className="cd-factors__icon" aria-hidden="true">
              <Icon name={f.icon} size={18} />
            </span>
            {f.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function CatalogDesignPage() {
  const [showAllInds, setShowAllInds] = useState(false)

  return (
    <div className="cd">
      <Seo
        title={CATALOG_SEO.title}
        description={CATALOG_SEO.description}
        path={CATALOG_SEO.path}
        image={CATALOG_SEO.image}
        imageAlt={CATALOG_SEO.imageAlt}
      />
      <Schema />

      {/* 1. Hero */}
      <section className="cd-hero" aria-labelledby="cd-title">
        <div className="cd-wrap">
          <nav aria-label="Breadcrumb" className="cd-crumbs">
            <ol>
              <li>
                <Link to={ROUTES.home}>Home</Link>
              </li>
              <li>
                <Link to={ROUTES.services}>Services</Link>
              </li>
              <li aria-current="page">Catalog Design</li>
            </ol>
          </nav>
          <div className="cd-hero__grid">
            <div className="cd-hero__copy">
              <h1 id="cd-title" className="cd-hero__title">
                Product <span className="cd-accent">Catalogue Design</span> Services in India
              </h1>
              <p className="cd-hero__intro">{CATALOG_HERO.intro}</p>
              <ul className="cd-checks cd-hero__points">
                {CATALOG_HERO.points.map((p) => (
                  <li key={p}>
                    <Line name="Check" size={18} weight="bold" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="cd-actions">
                <QuoteBtn />
                <a className="cd-btn cd-btn--ghost" href="#cd-work">
                  View Portfolio <Line name="ArrowDown" size={18} />
                </a>
              </div>
            </div>
            <div className="cd-hero__media">
              <span className="cd-badge cd-badge--a" aria-hidden="true">
                <span className="cd-badge__icon">
                  <Icon name="Printer" size={16} />
                </span>
                Print-ready file
              </span>
              <span className="cd-badge cd-badge--c" aria-hidden="true">
                <span className="cd-badge__icon">
                  <Icon name="ListChecks" size={16} />
                </span>
                Codes, sizes, prices
              </span>
              <span className="cd-badge cd-badge--b" aria-hidden="true">
                <span className="cd-badge__icon cd-badge__icon--green">
                  <Icon name="WhatsappLogo" size={16} />
                </span>
                PDF for WhatsApp
              </span>
              <img
                className="cd-hero__work"
                src={CATALOG_HERO.image.src}
                width={CATALOG_HERO.image.width}
                height={CATALOG_HERO.image.height}
                alt={CATALOG_HERO.image.alt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. What is */}
      <section className="cd-sec" aria-labelledby="cd-about">
        <div className="cd-wrap">
          <Head id="cd-about" t={CATALOG_ABOUT.t} sub={CATALOG_ABOUT.sub} />
          <div className="cd-split">
            <div className="cd-split__text">
              {CATALOG_ABOUT.paras.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="cd-split__art">
              <PageAnatomy />
            </div>
          </div>
          <div className="cd-qa">
            <Head
              id="cd-qa"
              t={['Quick Answers About', 'Catalog Design', '']}
              sub="Who provides it, what it costs, how long it takes and how to choose, in short answers."
            />
            <div className="cd-qa__grid">
              {CATALOG_ANSWERS.map((a) => (
                <article key={a.q} className="cd-qa__item">
                  <h3>{a.q}</h3>
                  <p>{a.a}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Portfolio: real catalogue case studies */}
      <section className="cd-sec cd-sec--tint" aria-labelledby="cd-work">
        <div className="cd-wrap">
          <Head id="cd-work" t={CATALOG_CASE_STUDIES.t} sub={CATALOG_CASE_STUDIES.sub} />
          <ul className="cd-grid cd-grid--3 cd-work">
            {CATALOG_CASE_STUDIES.items.map((w) => (
              <li key={w.slug} className="cd-work__item">
                <Link to={w.to} className="cd-work__link">
                  <figure>
                    <img src={w.cover.src} width={w.cover.width} height={w.cover.height} loading="lazy" decoding="async" alt={w.cover.alt} />
                    <figcaption>
                      <h3>{w.title}</h3>
                      <p>{w.industry}</p>
                    </figcaption>
                  </figure>
                </Link>
              </li>
            ))}
          </ul>
          <div className="cd-work__cta">
            <Link to={ROUTES.portfolio} className="cd-btn cd-btn--ghost">
              View Portfolio <Line name="ArrowRight" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Types */}
      <section className="cd-sec" aria-labelledby="cd-design">
        <div className="cd-wrap">
          <Head id="cd-design" t={CATALOG_OFFERS.t} sub={CATALOG_OFFERS.sub} />
          <ul className="cd-grid cd-grid--3">
            {CATALOG_OFFERS.items.map((o) => (
              <li key={o.title} className="cd-card">
                <span className="cd-card__icon">
                  <Icon name={o.icon} size={24} />
                </span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Industries */}
      <section className="cd-sec cd-sec--tint" aria-labelledby="cd-ind">
        <div className="cd-wrap">
          <Head id="cd-ind" t={CATALOG_INDUSTRIES.t} sub={CATALOG_INDUSTRIES.sub} />
          <Reveal as="ul" id="cd-inds-list" className={`cd-inds${showAllInds ? ' is-all' : ''}`}>
            {CATALOG_INDUSTRIES.items.map((c) => (
              <li key={c.label} className="cd-inds__card">
                <span className="cd-inds__icon" aria-hidden="true">
                  <Icon name={c.icon} size={22} />
                </span>
                <div>
                  <h3>{c.label}</h3>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
          <button
            type="button"
            className="cd-btn cd-btn--ghost cd-inds__more"
            aria-expanded={showAllInds}
            aria-controls="cd-inds-list"
            onClick={() => setShowAllInds((v) => !v)}
          >
            {showAllInds ? 'Show fewer industries' : `Show all ${CATALOG_INDUSTRIES.items.length} industries`}
          </button>
          <p className="cd-note">{CATALOG_INDUSTRIES.note}</p>
        </div>
      </section>

      {/* 6. Why choose */}
      <section className="cd-sec" aria-labelledby="cd-why">
        <div className="cd-wrap">
          <Head id="cd-why" t={CATALOG_WHY.t} sub={CATALOG_WHY.sub} />
          <ul className="cd-grid cd-grid--2">
            {CATALOG_WHY.items.map((o) => (
              <li key={o.title} className="cd-card cd-card--row">
                <span className="cd-card__icon">
                  <Icon name={o.icon} size={24} />
                </span>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Process */}
      <section className="cd-sec cd-sec--tint" aria-labelledby="cd-steps">
        <div className="cd-wrap">
          <Head id="cd-steps" t={CATALOG_STEPS.t} sub={CATALOG_STEPS.sub} />
          <ol className="cd-steps cd-steps--6">
            {CATALOG_STEPS.items.map((s, i) => (
              <li key={s.title}>
                <span className="cd-steps__num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. What's included */}
      <section className="cd-sec" aria-labelledby="cd-get">
        <div className="cd-wrap">
          <Head id="cd-get" t={CATALOG_DELIVERABLES.t} sub={CATALOG_DELIVERABLES.sub} />
          <Reveal as="ul" className="cd-get">
            {CATALOG_DELIVERABLES.items.map((d) => (
              <li key={d.title} className="cd-get__card">
                <span className="cd-get__icon" aria-hidden="true">
                  <Icon name={d.icon} size={26} />
                </span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 9. Customer problem and solution */}
      <section className="cd-sec cd-sec--tint" aria-labelledby="cd-problem">
        <div className="cd-wrap">
          <Head id="cd-problem" t={CATALOG_PROBLEM.t} sub={CATALOG_PROBLEM.sub} />
          <div className="cd-split cd-split--cost">
            <div className="cd-split__text">
              {CATALOG_PROBLEM.paras.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <div className="cd-actions">
                <QuoteBtn>Fix My Catalog</QuoteBtn>
              </div>
            </div>
            <IconList title={CATALOG_PROBLEM.resultsTitle} items={CATALOG_PROBLEM.results} />
          </div>
        </div>
      </section>

      {/* 10. Cost */}
      <section className="cd-sec" aria-labelledby="cd-cost">
        <div className="cd-wrap">
          <Head id="cd-cost" t={CATALOG_COST.t} sub={CATALOG_COST.sub} />
          <div className="cd-split cd-split--cost">
            <div className="cd-split__text">
              {CATALOG_COST.paras.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <div className="cd-actions">
                <QuoteBtn />
              </div>
            </div>
            <IconList title="The price depends on" items={CATALOG_COST.factors} price={CATALOG_PRICE} />
          </div>
          <PriceExample pkg={CATALOG_PACKAGE} />
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="cd-sec cd-sec--tint" aria-labelledby="cd-faq">
        <div className="cd-wrap">
          <Head id="cd-faq" t={CATALOG_FAQS.t} sub={CATALOG_FAQS.sub} />
          <Faq items={CATALOG_FAQS.items} />
        </div>
      </section>

      {/* 12. Related */}
      <section className="cd-sec" aria-labelledby="cd-rel">
        <div className="cd-wrap">
          <Head id="cd-rel" t={CATALOG_RELATED.t} sub={CATALOG_RELATED.sub} />
          <ul className="cd-grid cd-grid--4">
            {CATALOG_RELATED.items.map((r) => (
              <li key={r.title}>
                <Link to={r.to} className="cd-card cd-card--link">
                  <span className="cd-card__icon">
                    <Icon name={r.icon} size={24} />
                  </span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  <span className="cd-card__more">
                    View service <Line name="ArrowRight" size={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="cd-note">
            Want to know more first? Read <Link to={ROUTES.about}>about Coding Media</Link> or{' '}
            <Link to={ROUTES.contact}>contact the team</Link> with your questions.
          </p>
        </div>
      </section>

      {/* 13. CTA */}
      <section className="cd-sec cd-sec--cta" aria-labelledby="cd-cta">
        <div className="cd-wrap">
          <div className="cd-cta">
            <Reveal className="cd-cta__text-col">
              <h2 id="cd-cta" className="cd-cta__title">{CATALOG_CTA.title}</h2>
              <p className="cd-cta__text">{CATALOG_CTA.text}</p>
              <ul className="cd-cta__points">
                {CATALOG_CTA.points.map((p) => (
                  <li key={p.label}>
                    <Line name={p.icon} size={18} />
                    {p.label}
                  </li>
                ))}
              </ul>
              <div className="cd-actions">
                <QuoteBtn />
                <a className="cd-btn cd-btn--ghost" href={SITE.phoneHref}>
                  <Line name="Phone" size={18} />
                  Call Us
                </a>
              </div>
            </Reveal>
            <Reveal className="cd-cta__media" delay={150} aria-hidden="true">
              <img className="cd-cta__work" src={CATALOG_HERO.ctaImage.src} width={CATALOG_HERO.ctaImage.width} height={CATALOG_HERO.ctaImage.height} loading="lazy" decoding="async" alt="" />
            </Reveal>
          </div>
        </div>
      </section>

      <a className="cd-float-wa" href={CATALOG_QUOTE_HREF} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <Icon name="WhatsappLogo" size={30} />
      </a>
    </div>
  )
}
