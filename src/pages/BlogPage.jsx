import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Services from '../components/home/Services'
import Icon from '../components/ui/Icon'
import { ROUTES, SITE } from '../data/site'
import Seo from '../components/ui/Seo'
import { blogIndexSchema, articleSchema, blogCards, blogSeo, catalogueCost, faqSchema, guidePosts } from '../data/blog'
import { CATALOG_PRICE, CATALOG_SEO } from '../data/catalogDesign'
import '../styles/blog.css'

// Featured picture under the post title (owner, 5 Dec 2026): a real piece of
// our work that matches the topic (COVERS in src/data/blog.js).
function Featured({ pic }) {
  if (!pic) return null
  return (
    <figure className="blog__featured">
      <img src={pic.src} alt={pic.alt} width={pic.width} height={pic.height} fetchPriority="high" decoding="async" />
    </figure>
  )
}

// Sidebar quote card (owner, 6 Dec 2026). No name or phone fields: WhatsApp
// already shows us both. Two one-tap questions, then the chat opens with the
// answers and the article title filled in. Call us is the second choice.
const CONTENT_OPTIONS = ['Text and photos ready', 'Need help with content']

function ChoiceGroup({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="wq__group">
      <legend>{legend}</legend>
      <div className="wq__chips">
        {options.map((o) => (
          <label key={o} className={`wq__chip${value === o ? ' is-on' : ''}`}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function WhatsAppQuote({ quote, article }) {
  const [type, setType] = useState('')
  const [content, setContent] = useState('')
  const lines = [
    `Hi Coding Media, I read "${article}" and I need ${quote.need}.`,
    type && `What I need: ${type}`,
    content && `Content: ${content}`,
    'Please share a quote.',
  ].filter(Boolean)
  const href = `${SITE.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`
  return (
    <div className="wq">
      <h2 className="wq__title">Get a quote on WhatsApp</h2>
      <p className="wq__note">Tap your answers and send. No forms to fill.</p>
      <ChoiceGroup legend="What do you need?" name="wq-type" options={quote.options} value={type} onChange={setType} />
      <ChoiceGroup legend="Is your content ready?" name="wq-content" options={CONTENT_OPTIONS} value={content} onChange={setContent} />
      <a className="btn btn--md wq__send" href={href} target="_blank" rel="noopener noreferrer">
        <Icon name="WhatsappLogo" size={20} />
        Chat on WhatsApp
      </a>
      <a className="wq__call" href={SITE.phoneHref}>
        <Icon name="Phone" size={16} />
        Call us: {SITE.phone}
      </a>
      <p className="wq__trust">
        <Icon name="SealCheck" size={16} />
        Working with businesses since 2017, 100+ clients across India
      </p>
    </div>
  )
}

// Tinted title band at the top of every post (owner, 6 Dec 2026).
// Fixed format so the server and the browser print the same text.
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const longDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}` }

function PostHero({ title, lede, post }) {
  return (
    <section className="blog__hero">
      <div className="container">
        <div className="section-head section-head--left blog__post-heading">
          <h1 className="section-head__title">{title}</h1>
          {lede && <p className="section-head__desc">{lede}</p>}
          {post?.published && (
            <p className="blog__dates">
              By {SITE.founder.name}, founder and CEO of Coding Media. Published <time dateTime={post.published}>{longDate(post.published)}</time>
              {post.updated && post.updated !== post.published && <>, updated <time dateTime={post.updated}>{longDate(post.updated)}</time></>}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

// Same accordion as the homepage and service pages (<details>, works without JS).
function FaqAccordion({ items }) {
  if (!items?.length) return null
  return (
    <section className="blog__faq faq">
      <h2>Frequently asked questions</h2>
      <ul className="faq__list">
        {items.map(([q, a], i) => (
          <li key={q}>
            <details className="faq-item" open={i === 0}>
              <summary className="faq-item__q">
                <span>{q}</span>
                <span className="faq-item__icon" aria-hidden="true" />
              </summary>
              <div className="faq-item__a"><p>{a}</p></div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  )
}

// At least four pictures of real client work, then the enquiry button
// (owner, 6 Dec 2026). Plain pictures with no link, like other portfolios.
function WorkGallery({ work, article }) {
  if (!work) return null
  return (
    <section className="blog__work" aria-labelledby="blog-work-title">
      <h2 id="blog-work-title">{work.title}</h2>
      <p>Real projects for our clients. Your brand can be presented with the same care.</p>
      <ul className="blog__work-grid">
        {work.items.map((img) => (
          <li key={img.src}>
            <img src={img.src} srcSet={img.srcSet} sizes="(max-width: 640px) 100vw, 380px" alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
      {/* WhatsApp and phone right in the article: on phones the sidebar card sits below the whole post */}
      <div className="blog__work-actions">
        <a className="btn btn--md wq__send" href={`${SITE.whatsappHref}?text=${encodeURIComponent(`Hi Coding Media, I read "${article}" and would like a quote.`)}`} target="_blank" rel="noopener noreferrer">
          <Icon name="WhatsappLogo" size={20} />
          Chat on WhatsApp
        </a>
        <a className="btn btn--secondary btn--md" href={SITE.phoneHref}>
          <Icon name="Phone" size={18} />
          Call us: {SITE.phone}
        </a>
      </div>
    </section>
  )
}

export function BlogIndex() {
  return (
    <>
    <section className="blog container">
      <Seo {...blogSeo} />
      <script type="application/ld+json">{JSON.stringify(blogIndexSchema())}</script>
      <header className="section-head">
        <h1 className="section-head__title">Coding Media <span className="text-accent">Blog</span></h1>
      </header>
      <div className="blog__grid">
        {blogCards.map((card) => (
          <article className="blog__card" key={card.path}>
            <Link className="blog__card-link" to={card.path}>
              <img src={card.cover?.src || card.image} alt="" width={card.cover?.width || 1200} height={card.cover?.height || 800} loading="lazy" decoding="async" />
              <div className="blog__card-copy">
                <h2>{card.label}</h2>
                <p>{card.description}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
    <Services />
    </>
  )
}

export function CatalogueCostPost() {
  useEffect(() => {
    document.getElementById('ld-static-page')?.remove()
  }, [])

  return (
    <>
    <Seo {...catalogueCost} />
    <script type="application/ld+json">{JSON.stringify(articleSchema())}</script>
    <script type="application/ld+json">{JSON.stringify(faqSchema(catalogueCost))}</script>
    <PostHero title={<>Product Catalog Design <span className="text-accent">Costs in India</span></>} lede={catalogueCost.lede} post={catalogueCost} />
    <div className="blog blog--post container">
      <div className="blog__detail">
        <article className="blog__article">
          <Featured pic={catalogueCost.cover} />
          <div className="blog__body">
            <p className="blog__intro">{catalogueCost.intro}</p>
            <section>
              <h2>Product catalog design price examples</h2>
              <table>
                <thead>
                  <tr><th scope="col">Catalog size</th><th scope="col">Minimum rate</th><th scope="col">Design budget</th></tr>
                </thead>
                <tbody>
                  {catalogueCost.priceRows.map(([size, rate, total]) => (
                    <tr key={size}><th scope="row">{size}</th><td>{rate}</td><td>{total}</td></tr>
                  ))}
                </tbody>
              </table>
              <p>Coding Media lists its catalog design package at {CATALOG_PRICE.label}. Ask whether the quote includes the front and back covers, revisions and any additional pages.</p>
            </section>
            {catalogueCost.sections.filter((s) => s.title !== 'Frequently asked questions').map(({ title, items }, idx) => (
              <Fragment key={title}>
              {idx === 1 && <WorkGallery work={catalogueCost.work} article={catalogueCost.headline} />}
              <section>
                <h2>{title}</h2>
                {items.map(([heading, copy]) => (
                  <div key={heading}><h3>{heading}</h3><p>{copy}</p></div>
                ))}
              </section>
              </Fragment>
            ))}
            <FaqAccordion items={catalogueCost.faqs} />
            <section>
              <h2>Get a product catalog design quote</h2>
              <p>Share your product list and a few sample photos with Coding Media for an estimated page count and design cost.</p>
              <Link className="btn btn--primary btn--md blog__cta" to={CATALOG_SEO.path}>Explore catalog design <Icon name="ArrowRight" size={18} /></Link>
            </section>
          </div>
        </article>
        <aside className="blog__sidebar" aria-label="Catalog quote">
          <WhatsAppQuote quote={catalogueCost.quote} article={catalogueCost.headline} />
        </aside>
      </div>
    </div>
    <Services />
    </>
  )
}

// A paragraph is a string, or an array mixing strings and { label, to } links.
function Para({ p }) {
  if (!Array.isArray(p)) return <p>{p}</p>
  return (
    <p>
      {p.map((part, i) => (typeof part === 'string' ? part : <Link key={i} to={part.to}>{part.label}</Link>))}
    </p>
  )
}

// Long-form article body (guides with `article`): paragraphs, h3 items, a
// comparison table, a checklist and an FAQ built from the same list as its schema.
function ArticleBody({ post }) {
  const intro = Array.isArray(post.intro) ? post.intro : [post.intro]
  return (
    <>
      {intro.map((p, i) => <p key={i} className={i === 0 ? 'blog__intro' : undefined}>{p}</p>)}
      {post.article.map((s, idx) => (
        <Fragment key={s.h2}>
        <section>
          <h2>{s.h2}</h2>
          {s.paras?.map((p, i) => <Para key={i} p={p} />)}
          {s.table && (
            <div className="blog__table-wrap">
              <table>
                <thead>
                  <tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {s.table.rows.map(([first, ...cells]) => (
                    <tr key={first}><th scope="row">{first}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.items?.map(([h, copy]) => (
            <div key={h}><h3>{h}</h3><p>{copy}</p></div>
          ))}
          {s.list && (
            <ul className="blog__checklist">
              {s.list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </section>
        {/* Our work sits inside the article, after the first section (owner, 6 Dec 2026) */}
        {idx === 0 && <WorkGallery work={post.work} article={post.headline} />}
        </Fragment>
      ))}
      <FaqAccordion items={post.faqs} />
    </>
  )
}

export function BuyingGuidePost({ post }) {
  useEffect(() => {
    document.getElementById('ld-static-page')?.remove()
  }, [])

  return (
    <>
    <Seo {...post} />
    <script type="application/ld+json">{JSON.stringify(articleSchema(post))}</script>
    {faqSchema(post) && <script type="application/ld+json">{JSON.stringify(faqSchema(post))}</script>}
    <PostHero title={post.headline} lede={post.lede || post.description} post={post} />
    <div className="blog blog--post container">
      <div className="blog__detail">
        <article className="blog__article">
          <Featured pic={post.cover} />
          <div className="blog__body">
            {post.article ? (
              <ArticleBody post={post} />
            ) : (
              <>
                <p className="blog__intro">{post.intro}</p>
                {post.sections.map(([title, copy], idx) => (
                  <Fragment key={title}>
                    <section><h2>{title}</h2><p>{copy}</p></section>
                    {idx === 0 && <WorkGallery work={post.work} article={post.headline} />}
                  </Fragment>
                ))}
              </>
            )}
            <section>
              <h2>Get a quote for your project</h2>
              <p>Send your requirements and any reference files so Coding Media can estimate your scope.</p>
              <Link className="btn btn--primary btn--md blog__cta" to={post.servicePath}>Explore {post.serviceName.toLowerCase()} <Icon name="ArrowRight" size={18} /></Link>
            </section>
          </div>
        </article>
        <aside className="blog__sidebar" aria-label="Project quote">
          <WhatsAppQuote quote={post.quote} article={post.headline} />
        </aside>
      </div>
    </div>
    <Services />
    </>
  )
}

// Router entry for a buying guide post: App.jsx only knows the light path
// list (nav.json), so the post data is looked up here, inside the lazy chunk.
export function GuidePostRoute({ path }) {
  const post = guidePosts.find((p) => p.path === path)
  return <BuyingGuidePost key={path} post={post} />
}
