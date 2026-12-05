import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../ui/Icon'

// Shared pieces of the catalog page design (.cd), used by the service pages
// and the case study pages.
const Line = (props) => <Icon weight="regular" {...props} />

// Heading text as [before, accent, after]; the middle part is shown in blue.
export function T({ t }) {
  const [a, b, c] = t
  return (
    <>
      {a}
      {a && b ? ' ' : ''}
      {b && <span className="cd-accent">{b}</span>}
      {c ? `${/^[?.,!]/.test(c) ? '' : ' '}${c}` : ''}
    </>
  )
}

export function Head({ id, t, sub }) {
  return (
    <div className="cd-head">
      <h2 id={id} className="cd-head__title">
        <T t={t} />
      </h2>
      <span className="cd-head__bar" aria-hidden="true" />
      {sub && <p className="cd-head__sub">{sub}</p>}
    </div>
  )
}

// An item may carry link: { to, label } (used on the /faq/ page).
export function Faq({ items, firstOpen = true }) {
  const [open, setOpen] = useState(firstOpen ? 0 : -1)
  const base = useId()
  return (
    <div className="cd-faq">
      {items.map((f, i) => {
        const isOpen = open === i
        const btn = `${base}-q${i}`
        const panel = `${base}-a${i}`
        return (
          <div key={f.q} className={`cd-faq__item ${isOpen ? 'is-open' : ''}`}>
            <h3 className="cd-faq__q">
              <button id={btn} type="button" aria-expanded={isOpen} aria-controls={panel} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span>{f.q}</span>
                <span className="cd-faq__sign" aria-hidden="true">
                  <Line name={isOpen ? 'Minus' : 'Plus'} size={18} />
                </span>
              </button>
            </h3>
            <div id={panel} role="region" aria-labelledby={btn} className="cd-faq__panel" inert={!isOpen}>
              <div>
                <p>{f.a}</p>
                {f.link && (
                  <Link to={f.link.to} className="cd-faq__link">
                    {f.link.label}
                    <Line name="ArrowRight" size={16} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// Worked price example for per-page catalogue pricing (catalog page and the
// catalogue keyword pages): page plan, total, what is included, and the totals
// for other page counts. Data: CATALOG_PACKAGE in src/data/catalogDesign.js.
export function PriceExample({ pkg }) {
  return (
    <div className={`cd-pkg${pkg.sizes ? '' : ' cd-pkg--single'}`}>
      <div className="cd-pkg__main">
        <h3 className="cd-pkg__title">{pkg.heading || `${pkg.title} design cost`}</h3>
        <p className="cd-pkg__sum">
          <span className="cd-pkg__total">{pkg.totalLabel}</span>
          <span className="cd-pkg__calc">{pkg.calc || `${pkg.pages} pages × ${pkg.rateLabel} per page`}</span>
        </p>
        <ol className="cd-pkg__plan">
          {pkg.plan.map((p) => (
            <li key={p.pages}>
              <strong>{p.pages}</strong>
              <span>{p.text}</span>
            </li>
          ))}
        </ol>
        <ul className="cd-pkg__inc" aria-label="Included in the price">
          {pkg.includes.map((t) => (
            <li key={t}>
              <Line name="Check" size={16} weight="bold" />
              {t}
            </li>
          ))}
        </ul>
      </div>
      {pkg.sizes && (
      <table className="cd-table cd-pkg__sizes">
        <caption>Catalogue design cost by number of pages</caption>
        <thead>
          <tr>
            <th scope="col">Pages</th>
            <th scope="col">Design cost</th>
          </tr>
        </thead>
        <tbody>
          {pkg.sizes.map((r) => (
            <tr key={r.pages} className={r.pages === pkg.pages ? 'is-current' : undefined}>
              <th scope="row">{r.pages} pages</th>
              <td>{r.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
      )}
    </div>
  )
}
