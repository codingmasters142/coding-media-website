import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Wordmark from '../ui/Wordmark'
import Icon from '../ui/Icon'
import { NAV_LINKS, ROUTES, SITE } from '../../data/site'
import { SERVICE_GROUPS, SERVICE_PATHS as ALL_SERVICE_PATHS } from '../../data/services/nav'

// Service detail pages keep "Services" highlighted in the menu.
const SERVICE_PATHS = new Set(ALL_SERVICE_PATHS)

// Each group in the dropdown shows its first few pages; its View all button
// opens the rest in place (owner, 4 Dec 2026). No footer strip.
const MENU_LINKS = 4

// "Services" opens a dropdown listing every service page, grouped. On desktop
// it opens on hover or click; on phones it expands inside the mobile menu.
function ServicesMenu({ active, open, setOpen, held, setHeld }) {
  const ref = useRef(null)
  const [expanded, setExpanded] = useState({})

  // Close when clicking anywhere outside the dropdown.
  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open, setOpen])

  return (
    // After a link is clicked the panel stays shut, even while the pointer is
    // still over it, until the pointer leaves the menu.
    <li
      ref={ref}
      className={`site-nav__item--menu${open ? ' is-open' : ''}${held ? ' is-held' : ''}`}
      onMouseLeave={() => setHeld(false)}
    >
      <button
        type="button"
        className={`site-nav__link site-nav__trigger${active ? ' active' : ''}`}
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => {
          setHeld(false)
          setOpen((v) => !v)
        }}
      >
        Services
        <Icon name="CaretDown" size={14} className="site-nav__caret" />
      </button>
      <div id="services-menu" className="mega">
        <div className="mega__inner">
          <div className="mega__panes">
            {SERVICE_GROUPS.map((g) => (
              <div key={g.id} className="mega__group">
                <p className="mega__title">{g.title}</p>
                <ul className="mega__list">
                  {(expanded[g.id] ? g.items : g.items.slice(0, MENU_LINKS)).map((s) => (
                    <li key={s.path}>
                      <Link to={s.path} className="mega__link">
                        {s.name}
                        <Icon name="ArrowRight" size={12} className="mega__link-arrow" />
                      </Link>
                    </li>
                  ))}
                </ul>
                {g.items.length > MENU_LINKS && (
                  <button
                    type="button"
                    className="mega__all"
                    aria-expanded={!!expanded[g.id]}
                    onClick={() => setExpanded((x) => ({ ...x, [g.id]: !x[g.id] }))}
                  >
                    {expanded[g.id] ? 'Show less' : `View all ${g.items.length}`}
                    <Icon name="CaretDown" size={12} className="mega__all-caret" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </li>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [servicesHeld, setServicesHeld] = useState(false)

  // Any link in the menu closes both menus and drops focus, so the dropdown
  // doesn't stay open on the new page (also when the link is the current page).
  const onNavClick = (e) => {
    const a = e.target.closest('a')
    if (!a) return
    setOpen(false)
    setServicesOpen(false)
    // Keep the dropdown shut only when the clicked link is inside it (the
    // pointer is still over the menu). A click on About, Blogs or Contact must
    // not block the next hover on Services.
    setServicesHeld(Boolean(a.closest('.site-nav__item--menu')))
    a.blur()
  }
  const location = useLocation()

  // Close the menus after navigating.
  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
    if (!document.querySelector('.site-nav__item--menu')?.matches(':hover')) setServicesHeld(false)
  }, [location.pathname, location.hash])

  // Escape closes both menus, including a dropdown opened by hover or focus.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      setServicesOpen(false)
      const item = document.querySelector('.site-nav__item--menu')
      if (item?.matches(':hover')) setServicesHeld(true)
      const el = document.activeElement
      if (el && el.closest('.site-nav__item--menu')) el.blur()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const servicesActive = SERVICE_PATHS.has(location.pathname) || (location.pathname === '/' && location.hash === '#services')

  return (
    <header className={`site-header ${open ? 'is-open' : ''}`.trim()}>
      <div className="container site-header__inner">
        {/* Phones and tablets: three-dot menu on the left of the logo (owner, 6 Dec 2026) */}
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav-list"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'X' : 'List'} size={28} weight="bold" />
        </button>
        <Wordmark />
        <nav className="site-nav" aria-label="Main" onClick={onNavClick}>
          <ul id="site-nav-list" className="site-nav__list">
            {NAV_LINKS.map((link) =>
              link.to === ROUTES.services ? (
                <ServicesMenu key={link.label} active={servicesActive} open={servicesOpen} setOpen={setServicesOpen} held={servicesHeld} setHeld={setServicesHeld} />
              ) : (
                <li key={link.label}>
                  {link.to.includes('#') ? (
                    <Link to={link.to} className="site-nav__link">
                      {link.label}
                    </Link>
                  ) : (
                    <NavLink to={link.to} className={({ isActive }) => `site-nav__link${isActive ? ' active' : ''}`}>
                      {link.label}
                    </NavLink>
                  )}
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="site-header__actions">
          <a
            href={SITE.whatsappHref}
            className="site-header__whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat on WhatsApp: ${SITE.whatsapp}`}
          >
            <Icon name="WhatsappLogo" size={22} />
            <span className="site-header__whatsapp-num">{SITE.whatsapp}</span>
            <span className="site-header__whatsapp-label">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  )
}
