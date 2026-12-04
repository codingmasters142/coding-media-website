import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import PortfolioMock from '../components/ui/PortfolioMock'
import LottieAccent from '../components/ui/LottieAccent'
import { T, Head, Faq, PriceExample } from '../components/catalog/CdBlocks'
import { ROUTES, SITE } from '../data/site'
import { serviceById } from '../data/services/index'
import { serviceSchema } from '../data/services/schema'
import { heroVisualFor } from '../data/services/heroVisuals'
import { ctaImageFor } from '../data/ctaImages'
import '../styles/catalog-page.css'

// Shared service page in the same design as the catalog design page.
// Content for each service lives in src/data/services/*.js.
const Line = (props) => <Icon weight="regular" {...props} />

// The built HTML for each service URL carries the same JSON-LD in <head> for
// crawlers that do not run JavaScript (scripts/prerender-head.mjs). Once React
// renders its own copy, the static one is removed so the page never has two.
function Schema({ s }) {
  useEffect(() => {
    document.getElementById('ld-static-page')?.remove()
  }, [])
  return <script type="application/ld+json">{JSON.stringify(serviceSchema(s))}</script>
}

// Drawn hero picture for services without a photo: a page card with the
// service icon, a few content lines and three labelled badges around it.
function HeroArt({ s, small = false }) {
  return (
    <div className={`cd-art${small ? ' cd-art--small' : ''}`} aria-hidden="true">
      <span className="cd-art__glow" />
      <div className="cd-art__card">
        <div className="cd-art__bar">
          <span />
          <span />
          <span />
        </div>
        <span className="cd-art__icon">
          <Icon name={s.icon} size={small ? 40 : 56} />
        </span>
        <span className="cd-art__title">{s.name}</span>
        <span className="cd-art__line cd-art__line--w80" />
        <span className="cd-art__line cd-art__line--w60" />
        <span className="cd-art__line cd-art__line--w80" />
        <span className="cd-art__chips">
          {s.types.items.slice(0, small ? 3 : 2).map((o) => (
            <span key={o.title}>
              <Icon name={o.icon} size={14} />
              {o.title}
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}

// Hero picture (src/data/services/heroVisuals.js) with a small Lottie
// animation in its corner. It is the page's largest image, so it loads first.
function HeroPhoto({ v }) {
  return (
    <figure className="cd-hero__photo">
      <img
        src={v.src}
        srcSet={`${v.srcSmall} 640w, ${v.src} ${v.width}w`}
        sizes="(max-width: 640px) 92vw, 560px"
        width={v.width}
        height={v.height}
        alt={v.alt}
        fetchPriority="high"
        decoding="async"
      />
      <LottieAccent name={v.lottie} className="cd-hero__lottie" />
    </figure>
  )
}

// Portfolio card for real work: picture, title and one line. Whole catalogue
// pages (w.page) are shown uncropped. Links to the case study when w.to is set.
function WorkCard({ w }) {
  const fig = (
    <figure>
      <img
        className={w.page ? 'cd-work__page' : undefined}
        src={w.src}
        width={w.width || 640}
        height={w.height || 480}
        loading="lazy"
        decoding="async"
        alt={w.alt}
      />
      <figcaption>
        <h3>{w.title}</h3>
        {w.text && <p>{w.text}</p>}
      </figcaption>
    </figure>
  )
  return w.to ? (
    <Link to={w.to} className="cd-work__link">
      {fig}
    </Link>
  ) : (
    fig
  )
}

// Project sample (keyword pages, 4 Dec 2026), shown inside the portfolio
// section: one real page from a client
// catalogue next to the table printed on it, retyped as an HTML table so
// buyers and search engines can read it.
function Sample({ sample }) {
  return (
    <div className="cd-sample-block">
        <Head id="cd-sample" t={sample.t} sub={sample.sub} />
        <div className={`cd-sample${sample.wide ? ' cd-sample--wide' : ''}`}>
          <figure className="cd-sample__fig">
            <img
              src={sample.image.src}
              width={sample.image.width}
              height={sample.image.height}
              loading="lazy"
              decoding="async"
              alt={sample.image.alt}
            />
            <figcaption>{sample.title}</figcaption>
          </figure>
          <div className="cd-sample__text">
            {sample.paras.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <table className="cd-table">
              <caption>{sample.table.caption}</caption>
              <thead>
                <tr>
                  {sample.table.head.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sample.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((c, i) =>
                      i === 0 ? (
                        <th key={i} scope="row">
                          {c}
                        </th>
                      ) : (
                        <td key={i}>{c}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            {sample.note && <p className="cd-note cd-sample__note">{sample.note}</p>}
            {sample.to && (
              <div className="cd-actions">
                <Link to={sample.to} className="cd-btn cd-btn--ghost">
                  {sample.toLabel} <Line name="ArrowRight" size={18} />
                </Link>
              </div>
            )}
          </div>
        </div>
    </div>
  )
}

function QuoteBtn({ href, children = 'Get a Quote' }) {
  return (
    <a className="cd-btn cd-btn--wa" href={href} target="_blank" rel="noopener noreferrer">
      <Icon name="WhatsappLogo" size={22} />
      {children}
    </a>
  )
}

export default function ServiceDetailPage({ s }) {
  const [showAllInds, setShowAllInds] = useState(false)
  const quote = `${SITE.whatsappHref}?text=${encodeURIComponent(`Hi Coding Media, I have an enquiry about ${s.waTopic}.`)}`
  const related = s.related.items.map(serviceById).filter(Boolean)
  const badgeClass = ['a', 'c', 'b']
  const heroVisual = heroVisualFor(s)
  const ctaImg = ctaImageFor(s.id)

  return (
    <div className="cd">
      <Seo title={s.seo.title} description={s.seo.description} path={s.path} image={s.ogImage} imageAlt={s.ogAlt} />
      <Schema s={s} />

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
              <li aria-current="page">{s.name}</li>
            </ol>
          </nav>
          <div className="cd-hero__grid">
            <div className="cd-hero__copy">
              <h1 id="cd-title" className="cd-hero__title">
                <T t={s.h1} />
              </h1>
              <p className="cd-hero__intro">{s.intro}</p>
              <ul className="cd-checks cd-hero__points">
                {s.points.map((p) => (
                  <li key={p}>
                    <Line name="Check" size={18} weight="bold" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="cd-actions">
                <QuoteBtn href={quote} />
                <a className="cd-btn cd-btn--ghost" href="#cd-work">
                  View Portfolio <Line name="ArrowDown" size={18} />
                </a>
              </div>
            </div>
            <div className={`cd-hero__media ${heroVisual ? 'cd-hero__media--photo' : 'cd-hero__media--art'}`}>
              {s.badges.map((b, i) => (
                <span key={b.label} className={`cd-badge cd-badge--${badgeClass[i]}`} aria-hidden="true">
                  <span className={`cd-badge__icon${b.icon === 'WhatsappLogo' ? ' cd-badge__icon--green' : ''}`}>
                    <Icon name={b.icon} size={16} />
                  </span>
                  {b.label}
                </span>
              ))}
              {heroVisual ? <HeroPhoto v={heroVisual} /> : <HeroArt s={s} />}
            </div>
          </div>
        </div>
      </section>

      <section className="cd-sec" aria-labelledby="cd-about">
        <div className="cd-wrap">
          <Head id="cd-about" t={s.about.t} sub={s.about.sub} />
          <div className="cd-split">
            <div className="cd-split__text">
              {s.about.paras.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="cd-glance">
              <h3 className="cd-glance__title">{s.name} at a glance</h3>
              <dl>
                {s.glance.map((g) => (
                  <div key={g.label} className="cd-glance__row">
                    <dt>
                      <span className="cd-glance__icon" aria-hidden="true">
                        <Icon name={g.icon} size={18} />
                      </span>
                      {g.label}
                    </dt>
                    <dd>{g.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          {s.answers && (
            <div className="cd-qa">
              <Head
                id="cd-qa"
                t={['Quick Answers About', s.name, '']}
                sub="Who provides it, what it costs, how long it takes and how to choose, in short answers."
              />
              <div className="cd-qa__grid">
                {s.answers.map((a) => (
                  <article key={a.q} className="cd-qa__item">
                    <h3>{a.q}</h3>
                    <p>{a.a}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="cd-sec cd-sec--tint" aria-labelledby="cd-work">
        <div className="cd-wrap">
          <Head id="cd-work" t={s.portfolio.t} sub={s.portfolio.sub} />
          <ul className="cd-grid cd-grid--3 cd-work">
            {s.portfolio.items.map((w) => (
              <li key={w.alt} className="cd-work__item">
                {w.href ? (
                  // Live client website: screenshot plus name, opens the site in a new tab
                  <a className="cd-work__link" href={w.href} target="_blank" rel="noopener noreferrer">
                    <figure>
                      <img className="cd-work__shot" src={w.src} width="800" height="500" loading="lazy" decoding="async" alt={w.alt} />
                      <figcaption>
                        <h3>{w.name}</h3>
                        <p>{w.domain}<span className="sr-only"> (opens in a new tab)</span></p>
                      </figcaption>
                    </figure>
                  </a>
                ) : w.to || w.title ? (
                  // Real work with a caption; links to its case study when it has one
                  <WorkCard w={w} />
                ) : (
                  <figure>
                    {w.src ? (
                      <img src={w.src} width="640" height="480" loading="lazy" decoding="async" alt={w.alt} />
                    ) : (
                      <PortfolioMock kind={w.kind} tone={w.tone} label={w.label} alt={w.alt} />
                    )}
                  </figure>
                )}
              </li>
            ))}
          </ul>
          {s.caseStudy && (
            <div className="cd-work__cta">
              <Link to={s.caseStudy.to} className="cd-btn cd-btn--ghost">
                {s.caseStudy.label} <Line name="ArrowRight" size={18} />
              </Link>
            </div>
          )}
          {s.sample && <Sample sample={s.sample} />}
        </div>
      </section>

      <section className="cd-sec" aria-labelledby="cd-design">
        <div className="cd-wrap">
          <Head id="cd-design" t={s.types.t} sub={s.types.sub} />
          <ul className="cd-grid cd-grid--3">
            {s.types.items.map((o) => (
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

      <section className="cd-sec cd-sec--tint" aria-labelledby="cd-ind">
        <div className="cd-wrap">
          <Head id="cd-ind" t={s.industries.t} sub={s.industries.sub} />
          <Reveal as="ul" id="cd-inds-list" className={`cd-inds${showAllInds ? ' is-all' : ''}`}>
            {s.industries.items.map((c) => (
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
            {showAllInds ? 'Show fewer industries' : `Show all ${s.industries.items.length} industries`}
          </button>
          <p className="cd-note">{s.industries.note}</p>
        </div>
      </section>

      <section className="cd-sec" aria-labelledby="cd-why">
        <div className="cd-wrap">
          <Head id="cd-why" t={s.why.t} sub={s.why.sub} />
          <ul className="cd-grid cd-grid--2">
            {s.why.items.map((o) => (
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

      <section className="cd-sec cd-sec--tint" aria-labelledby="cd-steps">
        <div className="cd-wrap">
          <Head id="cd-steps" t={s.steps.t} sub={s.steps.sub} />
          <ol className="cd-steps">
            {s.steps.items.map((st, i) => (
              <li key={st.title}>
                <span className="cd-steps__num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cd-sec" aria-labelledby="cd-get">
        <div className="cd-wrap">
          <Head id="cd-get" t={s.get.t} sub={s.get.sub} />
          <Reveal as="ul" className="cd-get">
            {s.get.items.map((d) => (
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

      {s.problem && (
        <section className="cd-sec cd-sec--tint" aria-labelledby="cd-problem">
          <div className="cd-wrap">
            <Head id="cd-problem" t={s.problem.t} sub={s.problem.sub} />
            <div className="cd-split cd-split--cost">
              <div className="cd-split__text">
                {s.problem.paras.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                <div className="cd-actions">
                  <QuoteBtn href={quote}>Talk to Us</QuoteBtn>
                </div>
              </div>
              <div className="cd-factors">
                <h3 className="cd-factors__title">What changes</h3>
                <ul>
                  {s.problem.results.map((f) => (
                    <li key={f.label}>
                      <span className="cd-factors__icon" aria-hidden="true">
                        <Icon name={f.icon} size={18} />
                      </span>
                      {f.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={`cd-sec${s.problem ? '' : ' cd-sec--tint'}`} aria-labelledby="cd-cost">
        <div className="cd-wrap">
          <Head id="cd-cost" t={s.cost.t} sub={s.cost.sub} />
          <div className="cd-split cd-split--cost">
            <div className="cd-split__text">
              {s.cost.paras.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <div className="cd-actions">
                <QuoteBtn href={quote} />
              </div>
            </div>
            <div className="cd-factors">
              {s.price && (
                <div className="cd-price">
                  <p className="cd-price__amount">{s.price.label}</p>
                  <p className="cd-price__time">
                    <Icon name="Clock" size={16} />
                    {s.price.timeLabel}
                  </p>
                </div>
              )}
              <h3 className="cd-factors__title">The price depends on</h3>
              <ul>
                {s.cost.factors.map((f) => (
                  <li key={f.label}>
                    <span className="cd-factors__icon">
                      <Icon name={f.icon} size={18} />
                    </span>
                    {f.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {s.package && <PriceExample pkg={s.package} />}
        </div>
      </section>

      <section className={`cd-sec${s.problem ? ' cd-sec--tint' : ''}`} aria-labelledby="cd-faq">
        <div className="cd-wrap">
          <Head id="cd-faq" t={s.faq.t} sub={s.faq.sub} />
          <Faq items={s.faq.items} />
        </div>
      </section>

      <section className={`cd-sec${s.problem ? '' : ' cd-sec--tint'}`} aria-labelledby="cd-rel">
        <div className="cd-wrap">
          <Head id="cd-rel" t={s.related.t} sub={s.related.sub} />
          <ul className="cd-grid cd-grid--3">
            {related.map((r) => (
              <li key={r.id}>
                <Link to={r.path} className="cd-card cd-card--link">
                  <span className="cd-card__icon">
                    <Icon name={r.icon} size={24} />
                  </span>
                  <h3>{r.name}</h3>
                  <p>{r.short}</p>
                  <span className="cd-card__more">
                    View service <Line name="ArrowRight" size={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="cd-note">
            Want to know more first? Read <Link to={ROUTES.about}>about Coding Media</Link>, see the{' '}
            <Link to={ROUTES.portfolio}>portfolio</Link> or <Link to={ROUTES.contact}>contact the team</Link>.
          </p>
        </div>
      </section>

      <section className="cd-sec cd-sec--cta" aria-labelledby="cd-cta">
        <div className="cd-wrap">
          <div className="cd-cta">
            <Reveal className="cd-cta__text-col">
              <h2 id="cd-cta" className="cd-cta__title">{s.cta.title}</h2>
              <p className="cd-cta__text">{s.cta.text}</p>
              <ul className="cd-cta__points">
                {s.cta.points.map((p) => (
                  <li key={p.label}>
                    <Line name={p.icon} size={18} />
                    {p.label}
                  </li>
                ))}
              </ul>
              <div className="cd-actions">
                <QuoteBtn href={quote} />
                <a className="cd-btn cd-btn--ghost" href={SITE.phoneHref}>
                  <Line name="Phone" size={18} />
                  Call Us
                </a>
              </div>
            </Reveal>
            <div className={`cd-cta__media cta-work cta-work--${ctaImg.kind}`} aria-hidden="true">
              {ctaImg.kind === 'site' && <span className="cta-work__bar"><i /><i /><i /></span>}
              <img src={ctaImg.src} width={ctaImg.width} height={ctaImg.height} loading="lazy" decoding="async" alt="" />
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
