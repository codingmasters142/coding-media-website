import { Link, useLocation } from 'react-router-dom'
import Icon from '../ui/Icon'
import { SITE } from '../../data/site'

// App-style bottom bar on phones and tablets (900px and below, styles in
// layout.css). Home, Services, WhatsApp (green, in the middle), Our work and
// Call stay on screen on every page. Replaces the floating WhatsApp button
// at these widths.
const LINKS = [
  { to: '/', hash: '', icon: 'House', label: 'Home' },
  { to: '/#services', hash: 'services', icon: 'SquaresFour', label: 'Services' },
  null, // WhatsApp sits here
  { to: '/#work', hash: 'work', icon: 'FolderOpen', label: 'Our work' },
]

export default function MobileBar() {
  const { pathname, hash } = useLocation()
  const onHome = pathname === '/'

  // A new address goes through the router as usual, and Layout scrolls to the
  // hash (or the top). Tapping the link that is already in the address bar
  // changes nothing in the router, so scroll by hand then.
  const scrollTo = (id) => (e) => {
    if (!onHome || hash.slice(1) !== id) return
    e.preventDefault()
    const target = id ? document.getElementById(id) : null
    if (target) target.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className="mbar" aria-label="Bottom menu">
      <ul className="mbar__list">
        {LINKS.map((l) =>
          l ? (
            <li key={l.label}>
              <Link
                to={l.to}
                className="mbar__item"
                onClick={scrollTo(l.hash)}
                aria-current={onHome && hash.slice(1) === l.hash ? 'page' : undefined}
              >
                <Icon name={l.icon} size={22} />
                <span>{l.label}</span>
              </Link>
            </li>
          ) : (
            <li key="whatsapp">
              <a className="mbar__item mbar__item--wa" href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">
                <span className="mbar__wa-icon">
                  <Icon name="WhatsappLogo" size={26} />
                </span>
                <span>WhatsApp</span>
              </a>
            </li>
          ),
        )}
        <li>
          <a className="mbar__item" href={SITE.phoneHref}>
            <Icon name="Phone" size={22} />
            <span>Call us</span>
          </a>
        </li>
      </ul>
    </nav>
  )
}
