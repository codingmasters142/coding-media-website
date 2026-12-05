import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ContactForm from '../components/home/ContactForm'
import Services from '../components/home/Services'
import Icon from '../components/ui/Icon'
import { PROJECTS } from '../data/projects'
import Seo from '../components/ui/Seo'
import { articleSchema, blogCards, blogSeo, catalogueCost } from '../data/blog'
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

export function BlogIndex() {
  return (
    <>
    <section className="blog container">
      <Seo {...blogSeo} />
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

const catalogueExamples = ['led-lighting-catalogue-design', 'facade-panel-catalogue-design'].map(
  (slug) => PROJECTS.find((project) => project.slug === slug),
)

export function CatalogueCostPost() {
  useEffect(() => {
    document.getElementById('ld-static-page')?.remove()
  }, [])

  return (
    <>
    <div className="blog container">
      <Seo {...catalogueCost} />
      <script type="application/ld+json">{JSON.stringify(articleSchema())}</script>
      <div className="blog__detail">
        <article className="blog__article">
          <header className="section-head section-head--left blog__post-heading">
            <h1 className="section-head__title">Product Catalogue Design <span className="text-accent">Costs in India</span></h1>
          </header>
          <Featured pic={catalogueCost.cover} />
          <div className="blog__body">
            <p className="blog__intro">{catalogueCost.intro}</p>
            <div className="blog__examples">
              {catalogueExamples.map(({ slug, cover }) => (
                <Link className="blog__example" key={slug} to={`/case-studies/${slug}/`}>
                  <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} loading="lazy" />
                </Link>
              ))}
            </div>
            <section>
              <h2>Product catalogue design price examples</h2>
              <table>
                <thead>
                  <tr><th scope="col">Catalogue size</th><th scope="col">Minimum rate</th><th scope="col">Design budget</th></tr>
                </thead>
                <tbody>
                  {catalogueCost.priceRows.map(([size, rate, total]) => (
                    <tr key={size}><th scope="row">{size}</th><td>{rate}</td><td>{total}</td></tr>
                  ))}
                </tbody>
              </table>
              <p>Coding Media lists its catalogue design package at {CATALOG_PRICE.label}. Ask whether the quote includes the front and back covers, revisions and any additional pages.</p>
            </section>
            {catalogueCost.sections.map(({ title, items }) => (
              <section key={title}>
                <h2>{title}</h2>
                {items.map(([heading, copy]) => (
                  <div key={heading}><h3>{heading}</h3><p>{copy}</p></div>
                ))}
              </section>
            ))}
            <section>
              <h2>Get a product catalogue design quote</h2>
              <p>Share your product list and a few sample photos with Coding Media for an estimated page count and design cost.</p>
              <Link className="btn btn--primary btn--md blog__cta" to={CATALOG_SEO.path}>Explore catalogue design <Icon name="ArrowRight" size={18} /></Link>
            </section>
          </div>
        </article>
        <aside className="blog__sidebar" aria-label="Catalogue quote">
          <ContactForm service="catalogue design" title="Get a free catalogue quote" titleId="blog-quote" className="blog__contact-form" />
        </aside>
      </div>
    </div>
    <Services />
    </>
  )
}

export function BuyingGuidePost({ post }) {
  useEffect(() => {
    document.getElementById('ld-static-page')?.remove()
  }, [])

  return (
    <>
    <div className="blog container">
      <Seo {...post} />
      <script type="application/ld+json">{JSON.stringify(articleSchema(post))}</script>
      <div className="blog__detail">
        <article className="blog__article">
          <header className="section-head section-head--left blog__post-heading">
            <h1 className="section-head__title">{post.headline}</h1>
          </header>
          <Featured pic={post.cover} />
          <div className="blog__body">
            <p className="blog__intro">{post.intro}</p>
            {post.sections.map(([title, copy]) => (
              <section key={title}><h2>{title}</h2><p>{copy}</p></section>
            ))}
            <section>
              <h2>Get a quote for your project</h2>
              <p>Send your requirements and any reference files so Coding Media can estimate your scope.</p>
              <Link className="btn btn--primary btn--md blog__cta" to={post.servicePath}>Explore {post.serviceName.toLowerCase()} <Icon name="ArrowRight" size={18} /></Link>
            </section>
          </div>
        </article>
        <aside className="blog__sidebar" aria-label="Project quote">
          <ContactForm service={post.serviceName} title="Get a Project Quote" titleId="blog-quote" className="blog__contact-form" />
        </aside>
      </div>
    </div>
    <Services />
    </>
  )
}
