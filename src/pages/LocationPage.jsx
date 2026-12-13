import { Link, useParams } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import { LOCATION_PAGES, FAMILIES, LOCAL_SERVICES, LOCAL_SERVICE_LINES, CASE_STUDY_TITLES, LOCATION_FAQS } from '../data/locations'
import { LOCATIONS_SEO } from '../data/pageSeo'
import { ROUTES, SITE } from '../data/site'
import { navService } from '../data/services/nav'
import { PROJECTS } from '../data/projects'
import { HERO_VISUALS } from '../data/services/heroVisuals'
import { HOME_PORTFOLIO } from '../data/portfolio'
import { LOCATION_CONTENT, LOCATION_HEROES, WHY_POINTS, processSteps } from '../data/locationContent'
import NotFoundPage from './NotFoundPage'
import '../styles/locations.css'

// Location pages (owner's 46-location brief, 10 Dec 2026). Data and copy in
// src/data/locations.js; static HTML and JSON-LD from scripts/prerender-head.mjs.

const states = [...new Set(LOCATION_PAGES.map((page) => page.state))].sort()

// Short label for a local service page link, e.g. "catalog design".
const localLabel = (s, city) => (s.footerLabel || s.name).replace(` in ${city}`, '').toLowerCase()

function Crumbs({ city }) {
  return (
    <nav aria-label="Breadcrumb" className="loc-crumbs">
      <ol>
        <li>
          <Link to={ROUTES.home}>Home</Link>
        </li>
        {city ? (
          <>
            <li>
              <Link to={ROUTES.locations}>Locations</Link>
            </li>
            <li aria-current="page">{city}</li>
          </>
        ) : (
          <li aria-current="page">Locations</li>
        )}
      </ol>
    </nav>
  )
}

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

function Checks({ items }) {
  return (
    <ul className="loc-checks">
      {items.map((item) => (
        <li key={item}>
          <Icon name="Check" size={18} />
          {item}
        </li>
      ))}
    </ul>
  )
}

export function LocationsIndex() {
  return (
    <div className="loc">
      <Seo {...LOCATIONS_SEO} />
      <section className="loc-hero">
        <div className="container">
          <Crumbs />
          <h1 className="loc-hero__title">
            Design Services by <span className="text-accent">Location</span>
          </h1>
          <p className="loc-hero__intro">
            Catalog, website, brochure and packaging design for manufacturers, suppliers and exporters across India, planned around what each industry cluster sells.
          </p>
        </div>
      </section>
      <section className="section" aria-labelledby="loc-states">
        <div className="container">
          <Head id="loc-states" title="Cities and Industry Clusters by" accent="State" desc="Each page covers one city or industrial belt and the service its businesses ask us for most." />
          <div className="loc-grid">
            {states.map((state) => (
              <section key={state} className="loc-card">
                <h3>{state}</h3>
                <ul className="loc-list">
                  {LOCATION_PAGES.filter((page) => page.state === state).map((page) => (
                    <li key={page.path}>
                      <Link to={page.path}>{page.city}</Link>
                      <span>{page.titleService || page.service}</span>
                      {page.localServices.length > 0 && (
                        <span className="loc-list__local">
                          {page.city} service pages:{' '}
                          {page.localServices.map((id, i) => {
                            const s = navService(id)
                            return (
                              <span key={id}>
                                {i > 0 && ', '}
                                <Link to={s.path}>{localLabel(s, page.city)}</Link>
                              </span>
                            )
                          })}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// Hero picture (owner, 12 Dec 2026: the right side of the hero was empty on
// desktop). Real client work only: the first related service whose hero
// picture shows our own work, else one per service family.
const FAMILY_PICTURE = {
  catalog: 'lighting-catalog-design',
  industrial: 'industrial-catalogue-design',
  website: 'app-ui',
  brochure: 'brochure-design',
  packaging: 'packaging-design',
}
const isRealWork = (v) => v && /(designed|built) by Coding Media/.test(v.alt)

function heroPicture(page) {
  // Owner-supplied sample catalog layout for this city (13 Dec 2026), labelled as a sample.
  if (LOCATION_HEROES.has(page.slug)) {
    return {
      sample: true,
      src: `/brand/location-heroes/${page.slug}.webp`,
      srcSmall: `/brand/location-heroes/${page.slug}-640.webp`,
      width: 800,
      height: 533,
      alt: `Sample ${(page.titleService || page.service).toLowerCase()} layout: printed catalog cover and open pages`,
    }
  }
  const id = page.related.find((r) => isRealWork(HERO_VISUALS[r]))
  return HERO_VISUALS[id] || HERO_VISUALS[FAMILY_PICTURE[page.family]]
}

// Real website, brochure and packaging work for the other location pages
// (homepage portfolio cards, src/data/portfolio.js). Only live website cards
// link, to the client's site; the rest are plain pictures.
const WORK_TITLE = { website: 'Website Design', brochure: 'Brochure Design', packaging: 'Packaging Design' }

function WorkPortfolio({ page, bg }) {
  const items = HOME_PORTFOLIO.items.filter((c) => c.type === page.family)
  if (!items.length) return null
  return (
    <section className={`section${bg}`} aria-labelledby="loc-portfolio">
      <div className="container">
        <Head
          id="loc-portfolio"
          title={WORK_TITLE[page.family]}
          accent="Portfolio"
          desc={`Real ${page.noun} work for our clients. Your ${page.city} project is planned the same way, around what your buyers check.`}
        />
        <ul className="loc-work">
          {items.map((c) => (
            <li key={c.key} className="loc-work__item">
              <figure>
                <img src={c.image.src} width={c.image.width} height={c.image.height} loading="lazy" decoding="async" alt={c.image.alt} />
                <figcaption>
                  <h3>{c.href ? <a href={c.href} target="_blank" rel="noopener noreferrer">{c.title}</a> : c.title}</h3>
                  <p>{c.line}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function IconCards({ items }) {
  return (
    <ul className="loc-cards">
      {items.map((item) => (
        <li key={item.title} className="loc-cards__item">
          <h3>
            <span className="loc-cards__icon">
              <Icon name={item.icon || 'CheckCircle'} size={20} />
            </span>
            {item.title}
          </h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

// Real catalogs from projects.js (covers only), for every catalog design
// location page (owner, 12 Dec 2026). The page's own case study comes first.
const CATALOGS = PROJECTS.filter((p) => p.page?.kind === 'Catalog')
const SHOWS_CATALOGS = ['catalog', 'industrial']

function CatalogPortfolio({ page, bg }) {
  const items = [...CATALOGS].sort((a, b) => (b.slug === page.study) - (a.slug === page.study))
  return (
    <section className={`section${bg}`} aria-labelledby="loc-portfolio">
      <div className="container">
        <Head
          id="loc-portfolio"
          title="Catalog Design"
          accent="Portfolio"
          desc={`Real catalogs we designed for manufacturers and exporters. Your ${page.city} catalog gets the same care with photos, codes and sizes.`}
        />
        <ul className="loc-work">
          {items.map((p) => (
            <li key={p.slug} className="loc-work__item">
              <figure>
                <img src={p.cover.src} width={p.cover.width} height={p.cover.height} loading="lazy" decoding="async" alt={p.cover.alt} />
                <figcaption>
                  <h3>{p.title}</h3>
                  <p>{p.industry}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="loc-work__ask">
          <p>
            <strong>Want a catalog like this for your business?</strong>
            Send your product list on WhatsApp and get a price and delivery date.
          </p>
          <Button href={SITE.whatsappHref} variant="whatsapp" target="_blank" rel="noopener noreferrer">
            <Icon name="WhatsappLogo" size={18} />
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}

// Up to 4 other location pages: the next ones in the same state, wrapping
// round, so every page in a state is linked from its neighbours (content
// audit, 11 Dec 2026: taking the first 4 left most pages with one link in).
// States with fewer pages are topped up with the next pages of the same
// service family.
function nearbyPages(page) {
  const after = (list) => {
    const i = list.indexOf(page)
    return [...list.slice(i + 1), ...list.slice(0, i)]
  }
  const sameState = after(LOCATION_PAGES.filter((p) => p.state === page.state))
  const sameFamily = after(LOCATION_PAGES.filter((p) => p.family === page.family || p === page)).filter((p) => p.state !== page.state)
  return [...sameState, ...sameFamily].slice(0, 4)
}

export default function LocationPage() {
  const { city } = useParams()
  const page = LOCATION_PAGES.find(({ path }) => path === `/locations/${city}/`)
  if (!page) return <NotFoundPage />

  const fam = FAMILIES[page.family]
  const Noun = page.noun.replace(/\b\w/g, (c) => c.toUpperCase())
  const isJaipur = page.slug === 'jaipur'
  const related = page.related.map(navService).filter(Boolean)
  const nearby = nearbyPages(page)
  const local = (LOCAL_SERVICES[page.slug] || []).map(navService).filter(Boolean)
  const quoteItems = [...fam.quote, ...page.quote]
  const short = page.titleService || page.service
  const faqs = LOCATION_FAQS[page.slug] || []
  const pic = heroPicture(page)
  const showWork = SHOWS_CATALOGS.includes(page.family)
  const extra = LOCATION_CONTENT[page.slug]
  const helps = page.family === 'packaging' ? 'Good Packaging' : `a ${Noun}`
  // Sections alternate white and tint in the order they render.
  let bgIndex = 0
  const bg = () => (bgIndex++ % 2 ? ' section--tint' : '')

  return (
    <div className="loc">
      <Seo title={page.title} description={page.description} path={page.path} />

      <section className="loc-hero" aria-labelledby="loc-title">
        <div className={`container${pic ? ' loc-hero__grid' : ''}`}>
          <div className="loc-hero__text">
            <Crumbs city={page.city} />
            <h1 id="loc-title" className="loc-hero__title">
              <span className="text-accent">{page.service}</span> in {page.city}
            </h1>
            <p className="loc-hero__intro">{page.intro}</p>
            <ul className="loc-hero__points">
              {!page.hub && (
                <li>
                  <Icon name="CheckCircle" size={18} />
                  {page.time}
                </li>
              )}
              <li>
                <Icon name="MapPin" size={18} />
                {isJaipur ? 'Studio in Sanganer, Jaipur' : `Jaipur studio, working with ${page.city} online`}
              </li>
            </ul>
            <div className="loc-actions">
              <Button to={ROUTES.contact} size="lg">
                Project Enquiry
                <Icon name="ArrowRight" size={18} />
              </Button>
              <Button href={SITE.whatsappHref} variant="secondary" size="lg" target="_blank" rel="noopener noreferrer">
                <Icon name="WhatsappLogo" size={18} />
                Chat on WhatsApp
              </Button>
            </div>
          </div>
          {pic && (
            <figure className={`loc-hero__photo${pic.sample ? ' loc-hero__photo--sample' : ''}`}>
              <img
                src={pic.src}
                srcSet={`${pic.srcSmall} 640w, ${pic.src} ${pic.width}w`}
                sizes="(max-width: 900px) 1px, 520px"
                width={pic.width}
                height={pic.height}
                alt={pic.alt}
                decoding="async"
              />
              {pic.sample && <figcaption>Sample catalog layout</figcaption>}
            </figure>
          )}
        </div>
      </section>

      {page.hub ? (
        <>
          <section className={`section${bg()}`} aria-labelledby="loc-local">
            <div className="container">
              <Head
                id="loc-local"
                title="Our Services in"
                accent={page.city}
                desc={`Each service has its own ${page.city} page with prices, work samples and FAQs. Ask for a quote on one service or several.`}
              />
              <ul className="loc-cards">
                {local.map((sv) => (
                  <li key={sv.id} className="loc-cards__item">
                    <h3>
                      <span className="loc-cards__icon">
                        <Icon name="CheckCircle" size={20} />
                      </span>
                      <Link to={sv.path}>{sv.name}</Link>
                    </h3>
                    <p>{LOCAL_SERVICE_LINES[sv.id]}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className={`section${bg()}`} aria-labelledby="loc-include">
            <div className="container">
              <Head id="loc-include" title="Businesses We Work With in" accent={page.city} desc={page.brief} />
              <div className="loc-panel loc-panel--narrow">
                <Checks items={page.include} />
              </div>
            </div>
          </section>
          {showWork && <CatalogPortfolio page={page} bg={bg()} />}
        </>
      ) : (
        <>
      {extra && (
        <section className={`section${bg()}`} aria-labelledby="loc-overview">
          <div className="container">
            <Head
              id="loc-overview"
              title="What Buyers Check Before Contacting"
              accent={`${page.city} Suppliers`}
              desc={`The ${page.city} industry in brief, and what its buyers want to see.`}
            />
            <div className="loc-overview">
              {extra.overview.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`section${bg()}`} aria-labelledby="loc-receive">
        <div className="container">
          <Head id="loc-receive" title="What You Get With" accent={short} desc={`Every ${page.noun} we make for ${page.audience} includes these four parts.`} />
          <ul className="loc-cards">
            {fam.receive.map((item) => (
              <li key={item.title} className="loc-cards__item">
                <h3>
                  <span className="loc-cards__icon">
                    <Icon name="CheckCircle" size={20} />
                  </span>
                  {item.title}
                </h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {showWork ? <CatalogPortfolio page={page} bg={bg()} /> : <WorkPortfolio page={page} bg={bg()} />}

      {extra && (
        <section className={`section${bg()}`} aria-labelledby="loc-benefits">
          <div className="container">
            <Head
              id="loc-benefits"
              title={`How ${helps} Helps`}
              accent={`${page.city} Businesses`}
              desc="What changes for your sales team and for the buyers you send it to."
            />
            <IconCards items={extra.benefits} />
          </div>
        </section>
      )}

      <section className={`section${bg()}`} aria-labelledby="loc-include">
        <div className="container">
          <Head id="loc-include" title="What to Include in Your" accent={`${page.city} ${Noun}`} desc={page.brief} />
          {page.split ? (
            <div className="loc-split">
              {page.split.map((col) => (
                <div key={col.title} className="loc-panel">
                  <h3>{col.title}</h3>
                  <Checks items={col.items} />
                </div>
              ))}
            </div>
          ) : (
            <div className="loc-panel loc-panel--narrow">
              <Checks items={page.include} />
            </div>
          )}
        </div>
      </section>

      <section className={`section${bg()}`} aria-labelledby="loc-quote">
        <div className="container">
          <Head id="loc-quote" title="What We Need to" accent={`Quote Your ${Noun}`} desc="Send these on WhatsApp or email. We reply with the scope, the price and a delivery date." />
          <div className="loc-quote">
            <div className="loc-panel">
              <Checks items={quoteItems} />
            </div>
            <aside className="loc-price" aria-label="Price and delivery time">
              <p className="loc-price__label">{fam.name}</p>
              <p className="loc-price__value">{page.price}</p>
              <p className="loc-price__time">{page.time}</p>
              <Button to={ROUTES.contact}>
                Project Enquiry
                <Icon name="ArrowRight" size={18} />
              </Button>
            </aside>
          </div>
        </div>
      </section>

      <section className={`section${bg()}`} aria-labelledby="loc-process">
        <div className="container">
          <Head
            id="loc-process"
            title={`How Your ${Noun} Project`}
            accent="Works"
            desc={`Six steps from first message to final files, all handled online with ${page.city} clients.`}
          />
          <IconCards items={processSteps(page.family)} />
        </div>
      </section>

      <section className={`section${bg()}`} aria-labelledby="loc-why">
        <div className="container">
          <Head
            id="loc-why"
            title="Why Choose"
            accent="Coding Media"
            desc="Facts you can check before you send a brief."
          />
          <IconCards items={WHY_POINTS} />
        </div>
      </section>
        </>
      )}

      {faqs.length > 0 && (
        <section className={`section${bg()}`} aria-labelledby="loc-faq">
          <div className="container">
            <Head
              id="loc-faq"
              title={page.hub ? 'Questions From' : `${short} Questions From`}
              accent={page.hub ? `${page.city} Businesses` : page.city}
              desc={`Short answers to what ${page.audience} ask before they send a brief.`}
            />
            <dl className="loc-faq">
              {faqs.map((f) => (
                <div key={f.q} className="loc-faq__item">
                  <dt>{f.q}</dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className={`section${bg()}`} aria-labelledby="loc-work">
        <div className="container">
          <Head
            id="loc-work"
            title="Working With Us From"
            accent={page.city}
            desc={
              isJaipur
                ? 'Coding Media is based in Sanganer, Jaipur. Jaipur clients can meet us at the studio or work with us on WhatsApp, phone and email.'
                : `Coding Media is a Jaipur-based studio serving businesses across India. We have no office in ${page.city}, so ${page.city} clients work with us on WhatsApp, phone, video calls and email.`
            }
          />
          <div className="loc-related">
            <div>
              <h3>Related services</h3>
              <ul className="loc-list">
                {related.map((s) => (
                  <li key={s.id}>
                    <Link to={s.path}>{s.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            {page.study && (
              <div>
                <h3>Related case study</h3>
                <ul className="loc-list">
                  <li>
                    <Link to={ROUTES.caseStudy(page.study)}>{CASE_STUDY_TITLES[page.study]}</Link>
                  </li>
                  <li>
                    <Link to={ROUTES.caseStudies}>View all case studies</Link>
                  </li>
                </ul>
              </div>
            )}
            <div>
              <h3>{nearby.every((p) => p.state === page.state) ? `More in ${page.state}` : 'More locations'}</h3>
              <ul className="loc-list">
                {nearby.map((p) => (
                  <li key={p.path}>
                    <Link to={p.path}>
                      {p.titleService || p.service} in {p.city}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to={ROUTES.locations}>All locations</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={`section${bg()}`} aria-labelledby="loc-cta">
        <div className="container">
          <div className="loc-cta">
            <div>
              <h2 id="loc-cta" className="loc-cta__title">
                Start Your <span className="text-accent">{page.hub ? `${page.city} Project` : `${Noun} Project`}</span>
              </h2>
              <p>{extra?.cta || 'Send your details on WhatsApp or through the enquiry form, and get a fixed price and delivery date before any work starts.'}</p>
            </div>
            <div className="loc-actions">
              <Button to={ROUTES.contact} size="lg">
                Project Enquiry
                <Icon name="ArrowRight" size={18} />
              </Button>
              <Button href={SITE.whatsappHref} variant="whatsapp" size="lg" target="_blank" rel="noopener noreferrer">
                <Icon name="WhatsappLogo" size={18} />
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
