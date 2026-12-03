import { useId, useState } from 'react'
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

export function Faq({ items }) {
  const [open, setOpen] = useState(0)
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
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
