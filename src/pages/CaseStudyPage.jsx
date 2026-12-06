import { Link, useParams } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Icon from '../components/ui/Icon'
import LineIcon from '../components/ui/LineIcon.jsx'
import Reveal from '../components/ui/Reveal'
import NotFoundPage from './NotFoundPage'
import { Head, Faq } from '../components/catalog/CdBlocks'
import { serviceById } from '../data/services/index'
import { CTA_IMAGES, PROJECTS } from '../data/projects'
import { ROUTES, SITE } from '../data/site'
import { CASE_STUDY_BRANDS } from '../data/caseStudyBrands'
import '../styles/catalog-page.css'

// Short client case study at /case-studies/<slug>/, in the catalog page design:
// intro with one full cover, the brief and design decisions, what was delivered,
// then optional SEO sections (at a glance, page guide, product lines, FAQ, related
// services) and one WhatsApp quote button. Optional parts render only when supplied.
const Line = LineIcon

function Schema({ p }) {
  const url = `${SITE.url}${ROUTES.caseStudy(p.slug)}`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${SITE.url}/case-studies/` },
          { '@type': 'ListItem', position: 3, name: p.title, item: url },
        ],
      },
      {
        '@type': 'CreativeWork',
        name: p.title,
        url,
        description: p.seo?.description || p.summary,
        image: `${SITE.url}${p.page.image?.src || p.cover.src}`,
        genre: p.category,
        about: p.industry,
        locationCreated: { '@type': 'Place', name: 'Jaipur, Rajasthan, India' },
        creator: {
          '@type': 'Organization',
          '@id': `${SITE.url}/#organization`,
          name: SITE.name,
          url: `${SITE.url}/`,
          address: { '@type': 'PostalAddress', streetAddress: SITE.streetAddress, addressLocality: SITE.locality, postalCode: SITE.postalCode, addressRegion: SITE.region, addressCountry: SITE.country },
        },
      },
      ...(p.page.faq?.length
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: p.page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            },
          ]
        : []),
    ],
  }
  return <script type="application/ld+json">{JSON.stringify(data)}</script>
}

// Case study story layout (page.story, AG Light first; owner, 6 Dec 2026):
// Background, Problem, Solution and Results, each with a heading and a short
// description line. The Snapshot sits in the hero.
function StorySections({ story }) {
  const { background, problem, solution, results } = story
  return (
    <>
      <section className="cd-sec cd-sec--tint cd-cs__sec" aria-labelledby="cs-background">
        <div className="cd-wrap cd-cs__narrow">
          <Head id="cs-background" t={background.title} sub={background.sub} />
          {background.paras.map((t) => (
            <p key={t.slice(0, 24)} className="cd-cs__para">
              {t}
            </p>
          ))}
        </div>
      </section>

      <section className="cd-sec cd-cs__sec" aria-labelledby="cs-problem">
        <div className="cd-wrap">
          <Head id="cs-problem" t={problem.title} sub={problem.sub} />
          {problem.paras.map((t) => (
            <p key={t.slice(0, 24)} className="cd-cs__para cd-cs__narrow">
              {t}
            </p>
          ))}
          <ul className="cd-grid cd-grid--3 cd-cs__why">
            {problem.why.map((w) => (
              <li key={w.text} className="cd-card">
                <span className="cd-card__icon" aria-hidden="true">
                  <Icon name={w.icon} size={24} />
                </span>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cd-sec cd-sec--tint cd-cs__sec" aria-labelledby="cs-solution">
        <div className="cd-wrap">
          <Head id="cs-solution" t={solution.title} sub={solution.sub} />
          <ol className="cd-cs__steps">
            {solution.steps.map((s, i) => (
              <li key={s.title} className="cd-card">
                <span className="cd-cs__stepno" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cd-sec cd-cs__sec" aria-labelledby="cs-results">
        <div className="cd-wrap">
          <Head id="cs-results" t={results.title} sub={results.sub} />
          <ul className="cd-cs__stats">
            {results.stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
          <p className="cd-cs__note">{results.note}</p>
        </div>
      </section>
    </>
  )
}

// Brand colours and typefaces read from the client's print file
// (src/data/caseStudyBrands.js). Fonts are named, not loaded, to keep the page light.
function BrandSection({ client, brand }) {
  if (!brand) return null
  const { colors, fonts } = brand
  return (
    <section className="cd-sec cd-cs__sec" aria-labelledby="cs-brand">
      <div className="cd-wrap">
        <Head
          id="cs-brand"
          t={['', `${client} Brand`, fonts.length ? 'Colours and Typography' : 'Colour Palette']}
          sub={fonts.length
            ? `The colour palette and typefaces used in the ${client} design, matched to their logo.`
            : `The colour palette used in the ${client} design, matched to their logo.`}
        />
        <div className={fonts.length ? 'cd-cs__brand' : 'cd-cs__brand cd-cs__brand--solo'}>
          <div>
            <h3 className="cd-cs__brandh">Colour palette</h3>
            <ul className="cd-cs__swatches">
              {colors.map(([hex, name]) => (
                <li key={hex}>
                  <span className="cd-cs__chip" style={{ background: hex }} aria-hidden="true" />
                  <strong>{name}</strong>
                  <span>{hex}</span>
                </li>
              ))}
            </ul>
          </div>
          {fonts.length > 0 && (
            <div>
              <h3 className="cd-cs__brandh">Typography</h3>
              <ul className="cd-cs__fonts">
                {fonts.map(([name, use, weights]) => (
                  <li key={name}>
                    <span className="cd-cs__aa" aria-hidden="true">Aa</span>
                    <div>
                      <strong>{name}</strong>
                      <span>{use}</span>
                      <span className="cd-cs__weights">{weights}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default function CaseStudyPage() {
  const { slug } = useParams()
  const p = PROJECTS.find((x) => x.slug === slug)
  if (!p?.page) return <NotFoundPage />
  const pg = p.page
  const story = pg.story
  const ctaImg = CTA_IMAGES[p.slug] || p.cover
  const [h1a, h1b, h1c] = pg.h1
  const related = (pg.related || []).map(serviceById).filter(Boolean)
  // 'Brochure' or 'Catalog': the kind of document the case study is about.
  const kind = pg.kind || 'Brochure'
  const kindLc = kind.toLowerCase()
  const quote = `${SITE.whatsappHref}?text=${encodeURIComponent(
    `Hi Coding Media, I saw the ${pg.ctaIndustry} ${kindLc} case study and would like a quote for my business.`,
  )}`

  return (
    <div className="cd cd-cs">
      <Seo title={p.seo.title} description={p.seo.description} path={ROUTES.caseStudy(p.slug)} />
      <Schema p={p} />

      <section className="cd-hero cd-cs__intro" aria-labelledby="cd-title">
        <div className="cd-wrap">
          <nav aria-label="Breadcrumb" className="cd-crumbs">
            <ol>
              <li>
                <Link to={ROUTES.home}>Home</Link>
              </li>
              <li>
                <Link to="/case-studies/">Case Studies</Link>
              </li>
              <li aria-current="page">{p.title}</li>
            </ol>
          </nav>
          <div className={`cd-hero__grid${pg.image ? '' : ' cd-cs__grid--text'}`}>
            <div className="cd-hero__copy">
              <p className="cd-cs__label">Client Case Study</p>
              <h1 id="cd-title" className="cd-hero__title cd-cs__title">
                {h1a} {h1b && <span className="cd-accent">{h1b}</span>} {h1c}
              </h1>
              {story ? (
                <>
                  <p className="cd-hero__intro">{story.snapshot}</p>
                  <dl className="cd-cs__snapshot" aria-label="Snapshot">
                    {story.snapshotFacts.map((f) => (
                      <div key={f.label}>
                        <dt>{f.label}</dt>
                        <dd>{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : (
                pg.intro.map((t) => (
                  <p key={t.slice(0, 24)} className="cd-hero__intro">
                    {t}
                  </p>
                ))
              )}
              {!story && pg.facts?.length > 0 && (
                <ul className="cd-cs__facts" aria-label="Project facts">
                  {pg.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
            </div>
            {pg.image && (
              <figure className="cd-cs__figure">
                <img src={pg.image.src} alt={pg.image.alt} width={pg.image.width} height={pg.image.height} fetchPriority="high" />
                <figcaption>{pg.image.caption}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {story && <StorySections story={story} />}

      {!story && pg.glance?.length > 0 && (
        <section className="cd-sec cd-sec--tint cd-cs__sec" aria-labelledby="cs-glance">
          <div className="cd-wrap">
            <Head id="cs-glance" t={['', `${p.client} ${kind}`, 'at a Glance']} sub={`The key facts of this ${kindLc} project in one place.`} />
            <dl className="cd-cs__glance">
              {pg.glance.map((g) => (
                <div key={g.label} className="cd-cs__fact">
                  <span className="cd-card__icon" aria-hidden="true">
                    <Icon name={g.icon} size={22} />
                  </span>
                  <dt>{g.label}</dt>
                  <dd>{g.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {!story && (
        <section className="cd-sec cd-cs__sec" aria-labelledby="cs-brief">
          <div className="cd-wrap">
            <Head id="cs-brief" t={pg.brief.title} sub={pg.brief.challenge} />
            <ul className="cd-grid cd-grid--2 cd-cs__decisions">
              {pg.brief.decisions.map((d) => (
                <li key={d.title} className="cd-card">
                  <span className="cd-card__icon" aria-hidden="true">
                    <Icon name={d.icon} size={24} />
                  </span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {pg.pages?.length > 0 && (
        <section className="cd-sec cd-sec--tint cd-cs__sec" aria-labelledby="cs-pages">
          <div className="cd-wrap">
            <Head
              id="cs-pages"
              t={pg.pagesTitle || ['Inside the', `Product ${kind}`, '']}
              sub={pg.pagesSub || `What each page of the ${kindLc} shows, from the cover to the back page, in reading order.`}
            />
            <ol className="cd-cs__pages">
              {pg.pages.map((pp, i) => (
                <li key={pp.file}>
                  <span className="cd-cs__pageno">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{pp.title}</h3>
                    <p>{pp.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {pg.products?.length > 0 && (
        <section className="cd-sec cd-cs__sec" aria-labelledby="cs-products">
          <div className="cd-wrap">
            <Head
              id="cs-products"
              t={['15 Packaging', 'Product Lines', '']}
              sub="The brochure groups the range the way buyers look for it, by use and material."
            />
            <ul className="cd-grid cd-grid--2 cd-cs__groups">
              {pg.products.map((g) => (
                <li key={g.title} className="cd-card">
                  <div className="cd-cs__group-head">
                    <span className="cd-card__icon" aria-hidden="true">
                      <Icon name={g.icon} size={24} />
                    </span>
                    <h3>{g.title}</h3>
                    <span className="cd-cs__count">
                      {g.items.length} {g.items.length === 1 ? 'product' : 'products'}
                    </span>
                  </div>
                  <ul className="cd-cs__chips">
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <BrandSection client={p.client} brand={CASE_STUDY_BRANDS[p.slug]} />

      <section className="cd-sec cd-sec--cta" aria-labelledby="cs-cta">
        <div className="cd-wrap">
          <div className="cd-cta">
            <Reveal className="cd-cta__text-col">
              <h2 id="cs-cta" className="cd-cta__title">
                Need a Similar {kind} for Your Business?
              </h2>
              <p className="cd-cta__text">Send us your product list on WhatsApp. We will reply with a page plan and a quote.</p>
              <ul className="cd-cta__points">
                <li>
                  <Line name="Clock" size={18} />
                  Reply within a few hours
                </li>
                <li>
                  <Line name="FilePdf" size={18} />
                  Print file and WhatsApp PDF
                </li>
                <li>
                  <Line name="MapPin" size={18} />
                  India and worldwide
                </li>
              </ul>
              <div className="cd-actions">
                <a className="cd-btn cd-btn--wa" href={quote} target="_blank" rel="noopener noreferrer">
                  <Icon name="WhatsappLogo" size={22} />
                  Get a free quote
                </a>
                <a className="cd-btn cd-btn--ghost" href={SITE.phoneHref}>
                  <Line name="Phone" size={18} />
                  Call us
                </a>
              </div>
            </Reveal>
            {/* Static picture: no fade-in or float (owner, 4 Dec 2026) */}
            <div className="cd-cta__media">
              <img src={ctaImg.src} width={ctaImg.width} height={ctaImg.height} loading="lazy" decoding="async" alt={ctaImg.alt} />
            </div>
          </div>
        </div>
      </section>

      {pg.faq?.length > 0 && (
        <section className="cd-sec cd-sec--tint cd-cs__sec" aria-labelledby="cs-faq">
          <div className="cd-wrap">
            <Head id="cs-faq" t={pg.faqTitle || ['', p.category, 'FAQs']} sub={`Short answers to what buyers ask before they order a product ${kindLc}.`} />
            <Faq items={pg.faq} />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="cd-sec cd-cs__sec" aria-labelledby="cs-rel">
          <div className="cd-wrap">
            <Head id="cs-rel" t={['Related', 'Design Services', '']} sub="Other print and product design work we do for manufacturers and suppliers." />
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
            <p className="cd-work__cta">
              <Link className="cd-btn cd-btn--ghost" to="/case-studies/">
                View all case studies <Line name="ArrowRight" size={18} />
              </Link>
            </p>
          </div>
        </section>
      )}

      <a className="cd-float-wa" href={quote} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <Icon name="WhatsappLogo" size={30} />
      </a>
    </div>
  )
}
