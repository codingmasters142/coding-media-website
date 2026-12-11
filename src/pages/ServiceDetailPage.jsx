import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Icon from '../components/ui/Icon'
import LineIcon from '../components/ui/LineIcon.jsx'
import Reveal from '../components/ui/Reveal'
import { T, Head, Faq, PriceExample } from '../components/catalog/CdBlocks'
import { ROUTES, SITE } from '../data/site'
import { serviceById } from '../data/services/index'
import { serviceSchema } from '../data/services/schema'
import { heroVisualFor } from '../data/services/heroVisuals'
import { ctaImageFor } from '../data/ctaImages'
import LocationLinks from '../components/catalog/LocationLinks'
import '../styles/catalog-page.css'

// Shared service page in the same design as the catalog design page.
// Content for each service lives in src/data/services/*.js.
const Line = LineIcon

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

// Hero picture (src/data/services/heroVisuals.js). No corner animation since
// 7 Dec 2026: it showed as a near-empty white card. It is the page's largest
// image, so it loads first.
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
    </figure>
  )
}

// Portfolio card for real work: picture, title and one line. Links to the case
// study when w.to is set.
function WorkCard({ w }) {
  const fig = (
    <figure>
      <img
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
  // No link to a case study: visitors enquire from the page (owner, 6 Dec 2026).
  return (
    fig
  )
}

function QuoteBtn({ href, children = 'Get a free quote' }) {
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
  // Real work only (owner, 5 Dec 2026): drawn sample layouts (items with no
  // picture) are dropped, and a page with no real work has no portfolio section.
  const work = s.portfolio.items.filter((w) => w.src)
  // Industry pages carry a short enquiry label such as "Catalog enquiry".
  const quoteBtn = <QuoteBtn href={quote}>{s.ctaLabel || 'Get a free quote'}</QuoteBtn>
  const parent = s.parent && serviceById(s.parent)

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
              {s.location ? (
                <>
                  <li>
                    <Link to={ROUTES.locations}>Locations</Link>
                  </li>
                  <li>
                    <Link to={s.location.path}>{s.location.name}</Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to={ROUTES.services}>Services</Link>
                  </li>
                  {parent && (
                    <li>
                      <Link to={parent.path}>{parent.name}</Link>
                    </li>
                  )}
                </>
              )}
              <li aria-current="page">{s.crumb || s.name}</li>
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
                {quoteBtn}
                {work.length > 0 && (
                  <a className="cd-btn cd-btn--ghost" href="#cd-work">
                    See our work <Line name="ArrowDown" size={18} />
                  </a>
                )}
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

      {work.length > 0 && (
      <section className="cd-sec cd-sec--tint" aria-labelledby="cd-work">
        <div className="cd-wrap">
          <Head id="cd-work" t={s.portfolio.t} sub={s.portfolio.sub} />
          <ul className="cd-grid cd-grid--3 cd-work">
            {work.map((w) => (
              <li key={w.alt} className="cd-work__item">
                {w.href ? (
                  // Live client website: screenshot plus name, opens the site in a new tab
                  <a className="cd-work__link" href={w.href} target="_blank" rel="noopener noreferrer">
                    <figure>
                      <img className="cd-work__shot" src={w.src} width="800" height="500" loading="lazy" decoding="async" alt={w.alt} />
                      <figcaption>
                        <h3>{w.title || w.name}</h3>
                        <p>{w.domain}<span className="sr-only"> (opens in a new tab)</span></p>
                      </figcaption>
                    </figure>
                  </a>
                ) : w.to || w.title ? (
                  // Real work with a caption (no link)
                  <WorkCard w={w} />
                ) : (
                  <figure>
                    <img src={w.src} srcSet={w.srcSet} sizes={w.srcSet ? '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px' : undefined} width="640" height="480" loading="lazy" decoding="async" alt={w.alt} />
                  </figure>
                )}
              </li>
            ))}
          </ul>
          {/* The real project closest to this industry (industry-own.js, 7 Dec 2026) */}
          {s.caseStudy?.summary && (
            <div className="cd-work__case">
              <h3>{s.caseStudy.title}</h3>
              <p>{s.caseStudy.note} {s.caseStudy.summary}</p>
              <Link className="btn btn--primary btn--lg" to={s.caseStudy.to}>Read the case study</Link>
            </div>
          )}
          {/* Enquiry prompt right after the proof (owner, 5 Dec 2026) */}
          <div className="cd-work__ask">
            <p>
              <strong>Want work like this for your business?</strong>
              Send your requirement on WhatsApp and get a price and delivery date.
            </p>
            <div className="cd-work__ask-btns">
              {quoteBtn}
            </div>
          </div>
        </div>
      </section>
      )}

      {s.workflow && (
        <section className="cd-sec cd-sec--tint" aria-labelledby="cd-flow">
          <div className="cd-wrap">
            <Head id="cd-flow" t={s.workflow.t} sub={s.workflow.sub} />
            <figure className="cd-flow">
              <ol className="cd-flow__steps">
                {s.workflow.steps.map((st, i) => (
                  <li key={st.title} className="cd-flow__step">
                    <span className="cd-flow__num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="cd-flow__icon" aria-hidden="true">
                      <Icon name={st.icon} size={22} />
                    </span>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                  </li>
                ))}
              </ol>
              <figcaption className="cd-flow__note">
                <Icon name="Lightbulb" size={16} />
                {s.workflow.note}
              </figcaption>
            </figure>
          </div>
        </section>
      )}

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

      {s.areas && (
      <section className="cd-sec" aria-labelledby="cd-areas">
        <div className="cd-wrap">
          <Head id="cd-areas" t={s.areas.t} sub={s.areas.sub} />
          <ul className="cd-inds">
            {s.areas.items.map((c) => (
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
          </ul>
          <p className="cd-note">
            {s.areas.note} Call or WhatsApp <a href={SITE.phoneHref}>{SITE.phone}</a>.
          </p>
        </div>
      </section>
      )}

      {s.why && (
      <section className="cd-sec cd-sec--why" aria-labelledby="cd-why">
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
      )}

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
                  {quoteBtn}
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
              {s.inputs && (
                <div className="cd-inputs">
                  <h3 className="cd-inputs__title">What to send us for a quote</h3>
                  <ul className="cd-checks">
                    {s.inputs.map((x) => (
                      <li key={x}>
                        <Line name="Check" size={18} weight="bold" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="cd-actions">
                {quoteBtn}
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
          <LocationLinks id={s.id} />
          <p className="cd-note">
            Want to know more first? Read <Link to={ROUTES.about}>about Coding Media</Link> or{' '}
            <Link to={ROUTES.contact}>contact the team</Link>.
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
                {quoteBtn}
                <a className="cd-btn cd-btn--ghost" href={SITE.phoneHref}>
                  <Line name="Phone" size={18} />
                  Call us
                </a>
              </div>
            </Reveal>
            <div className={`cd-cta__media cta-work cta-work--${ctaImg.kind}`}>
              {ctaImg.kind === 'site' && <span className="cta-work__bar" aria-hidden="true"><i /><i /><i /></span>}
              <img src={ctaImg.src} width={ctaImg.width} height={ctaImg.height} loading="lazy" decoding="async" alt={ctaImg.alt} />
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

// Router entry: App.jsx only has the service id (nav.json), so the full
// service data is read here, inside this page's lazy chunk.
export function ServiceRoute({ id }) {
  return <ServiceDetailPage key={id} s={serviceById(id)} />
}
