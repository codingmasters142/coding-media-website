import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Icon from '../components/ui/Icon'
import { T } from '../components/catalog/CdBlocks'
import { ROUTES, SITE } from '../data/site'
import { LEGAL_PAGES, LEGAL_UPDATED, LEGAL_UPDATED_ISO, legalSchema } from '../data/legal'
import '../styles/catalog-page.css'
import '../styles/legal.css'

// Privacy Policy, Terms and Conditions and Cookie Policy. Text lives in
// src/data/legal.js. Long reading pages: a contents list on the left (top on
// phones) and plain numbered sections.

function Schema({ doc }) {
  useEffect(() => {
    document.getElementById('ld-static-page')?.remove()
  }, [])
  return <script type="application/ld+json">{JSON.stringify(legalSchema(doc))}</script>
}

function Body({ item }) {
  if (typeof item === 'string') return <p>{item}</p>
  if (item.list)
    return (
      <ul className="legal__list">
        {item.list.map((li) => (
          <li key={li}>{li}</li>
        ))}
      </ul>
    )
  const { head, rows } = item.table
  return (
    <div className="legal__table-wrap">
      <table className="legal__table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (i === 0 ? <th key={i} scope="row"><code>{c}</code></th> : <td key={i} data-label={head[i]}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function LegalPage({ doc }) {
  const others = LEGAL_PAGES.filter((d) => d.id !== doc.id)
  return (
    <div className="cd legal">
      <Seo title={doc.title} description={doc.description} path={doc.path} />
      <Schema doc={doc} />

      <section className="cd-hero" aria-labelledby="legal-title">
        <div className="cd-wrap">
          <nav aria-label="Breadcrumb" className="cd-crumbs">
            <ol>
              <li>
                <Link to={ROUTES.home}>Home</Link>
              </li>
              <li aria-current="page">{doc.name}</li>
            </ol>
          </nav>
          <div className="cd-hub__hero">
            <h1 id="legal-title" className="cd-hero__title">
              <T t={doc.h1} />
            </h1>
            <p className="cd-hero__intro">{doc.intro}</p>
            <p className="legal__updated">
              Last updated: <time dateTime={LEGAL_UPDATED_ISO}>{LEGAL_UPDATED}</time>
            </p>
          </div>
        </div>
      </section>

      <section className="cd-sec cd-sec--tint legal__main" aria-label={doc.name}>
        <div className="cd-wrap legal__grid">
          <aside className="legal__aside">
            <nav className="legal__toc" aria-labelledby="legal-toc-title">
              <h2 id="legal-toc-title" className="legal__toc-title">
                On this page
              </h2>
              <ol>
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.h}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="legal__content">
            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="legal__section" aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>
                  <span className="legal__num">{i + 1}.</span> {s.h}
                </h2>
                {s.body.map((item, j) => (
                  <Body key={j} item={item} />
                ))}
              </section>
            ))}

            <div className="legal__more">
              <h2 className="legal__more-title">Related pages</h2>
              <ul>
                {others.map((d) => (
                  <li key={d.id}>
                    <Link to={d.path}>
                      <Icon name="FileText" size={18} />
                      {d.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to={ROUTES.faq}>
                    <Icon name="ChatCircleDots" size={18} />
                    Frequently asked questions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
