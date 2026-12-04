import Icon from '../ui/Icon'
import useCountUp from '../../lib/useCountUp'

// Real facts only. `count` badges count up from 0 on load.
const BADGES = [
  { icon: 'UsersThree', className: 'hv__badge--a', count: 10, text: (n) => `${n} Years' Experience` },
  { icon: 'Handshake', className: 'hv__badge--b', count: 100, text: (n) => `${n}+ Clients` },
  { icon: 'CalendarCheck', className: 'hv__badge--c', text: () => 'Since 2017' },
]

function Badge({ badge, index }) {
  const n = useCountUp(badge.count, 600 + index * 150)
  return (
    <li className={`hv__badge ${badge.className}`} style={{ '--in': index }}>
      <span className="hv__badge-icon">
        <Icon name={badge.icon} size={16} />
      </span>
      <span className="sr-only">{badge.text(badge.count)}</span>
      <span aria-hidden="true">{badge.text(n)}</span>
    </li>
  )
}

// Right column of the hero: logo-blue gradient panel with two thin rings,
// photo of a man holding a laptop (supplied by the client, background
// removed), glass fact badges and small shapes. Layers move at different
// depths with the cursor (--mx/--my set in Hero.jsx). Motion is CSS only and
// stops under prefers-reduced-motion.
export default function HeroVisual() {
  return (
    <div className="hero__visual">
      <div className="hv__layer hv__layer--back">
        <div className="hv__panel" aria-hidden="true">
          <span className="hv__orbit hv__orbit--1" />
          <span className="hv__orbit hv__orbit--2" />
        </div>
        <svg className="hv__squiggle" viewBox="0 0 60 14" aria-hidden="true" focusable="false">
          <path d="M2 7c5-6 9-6 14 0s9 6 14 0 9-6 14 0 9 6 14 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="hv__plus" aria-hidden="true" />
      </div>

      <div className="hv__layer hv__layer--mid">
        <span className="hv__ring" aria-hidden="true" />
        <span className="hv__sparkle" aria-hidden="true"><Icon name="Sparkle" size={18} /></span>
        <span className="hv__sparkle hv__sparkle--sm" aria-hidden="true"><Icon name="Sparkle" size={11} /></span>
        <img
          className="hv__person"
          src="/brand/hero-man-laptop.webp"
          alt="Man working on a laptop, for Coding Media website and design services across India"
          width="881"
          height="900"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <ul className="hv__layer hv__layer--front hv__badges">
        {BADGES.map((b, i) => (
          <Badge key={b.className} badge={b} index={i} />
        ))}
      </ul>
    </div>
  )
}
