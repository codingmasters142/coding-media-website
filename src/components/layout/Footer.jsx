import { Link, useLocation } from 'react-router-dom'
import Wordmark from '../ui/Wordmark'
import Icon from '../ui/Icon'
import { FOOTER_LINKS, ROUTES, SITE } from '../../data/site'
import { openCookieSettings } from '../../lib/analytics'
import { servicePath, FOOTER_ONLY_SERVICES, footerGroupFor } from '../../data/services/nav'

const SERVICE_LINKS = [
  { label: 'Catalog design', to: servicePath('catalog-design') },
  { label: 'Brochure design', to: servicePath('brochure-design') },
  { label: 'Packaging design', to: servicePath('packaging-design') },
  { label: 'WordPress websites', to: ROUTES.wordpressWebsites },
  { label: 'SEO', to: servicePath('seo') },
  { label: 'AI chatbots', to: servicePath('ai-chatbot') },
  { label: 'ERP and CRM software', to: servicePath('erp-software-development') },
]

// Keyword and industry pages that are linked from the footer only, not the
// header menu (owner, 4 and 6 Dec 2026), grouped by service. Only service
// pages show the band, with the group of the page's own main category. Pages come from
// src/data/services/landing.js and industries-*.js (footerGroup).
const INDUSTRY_GROUPS = [
  ['web', 'Website design'],
  ['social', 'Social media marketing'],
  ['catalog', 'Catalog design'],
  ['graphic', 'Graphic design'],
  ['brochure', 'Brochure design'],
  ['ai', 'AI agent development'],
  // Morbi location pages (src/data/services/morbi.js, 10 Dec 2026).
  ['morbi', 'Services in Morbi'],
  // Kishangarh location pages (src/data/services/kishangarh.js, 10 Dec 2026).
  ['kishangarh', 'Services in Kishangarh'],
]
  .map(([id, title]) => ({
    id,
    title,
    links: FOOTER_ONLY_SERVICES.filter((s) => s.footerGroup === id).map((s) => ({ label: s.footerLabel || s.name, to: s.path })),
  }))
  .filter((g) => g.links.length > 0)

const LEGAL_LINKS = [
  { label: 'FAQ', to: ROUTES.faq },
  { label: 'Privacy Policy', to: ROUTES.privacy },
  { label: 'Terms and Conditions', to: ROUTES.terms },
  { label: 'Cookie Policy', to: ROUTES.cookies },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const groupId = footerGroupFor(useLocation().pathname)
  const industries = INDUSTRY_GROUPS.find((g) => g.id === groupId)
  return (
    <>
      <div className="trust-band">
          <ul className="container trust-band__list" aria-label="Ratings and track record">
            {SITE.trust.map((t) => (
              <li key={t.label} className="trust-band__item">
                {t.stars ? (
                  <span className="trust-band__stars" role="img" aria-label={`${t.value} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Icon key={n} name={t.stars >= n ? 'Star' : t.stars > n - 1 ? 'StarHalf' : 'Star'} size={26} className={t.stars > n - 1 ? '' : 'is-empty'} />
                    ))}
                  </span>
                ) : (
                  <span className="trust-band__icon" aria-hidden="true">
                    <Icon name={t.icon} size={28} />
                  </span>
                )}
                <span className="trust-band__text">
                  <strong>{t.value}</strong> {t.label}
                </span>
              </li>
            ))}
          </ul>
      </div>
      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div className="site-footer__brand">
            <div className="site-footer__logo">
              <Wordmark />
            </div>
            <p>
              A Jaipur agency for website development, digital marketing and creative design, working with businesses
              since 2017.
            </p>
            <a className="site-footer__wa" href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">
              <Icon name="WhatsappLogo" size={20} />
              Chat on WhatsApp
            </a>
            <ul className="site-footer__social" aria-label="Social media">
              {SITE.social.map((s) => (
                <li key={s.name}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Coding Media on ${s.name}`}>
                      <Icon name={s.icon} size={18} />
                    </a>
                  ) : (
                    <span title={`${s.name} link coming soon`}>
                      <Icon name={s.icon} size={18} />
                      <span className="sr-only">{s.name}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <nav className="site-footer__col" aria-label="Footer">
            <h2 className="site-footer__title">Quick links</h2>
            <ul>
              {FOOTER_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="site-footer__title">Services</h2>
            <ul>
              {SERVICE_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col site-footer__col--contact">
            <h2 className="site-footer__title">Contact</h2>
            <ul className="site-footer__contact">
              <li>
                <span className="site-footer__ci">
                  <Icon name="Phone" size={16} />
                </span>
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
              <li>
                <span className="site-footer__ci">
                  <Icon name="Envelope" size={16} />
                </span>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <span className="site-footer__ci">
                  <Icon name="MapPin" size={16} />
                </span>
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {SITE.streetAddress}, {SITE.locality}, {SITE.region} {SITE.postalCode}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {industries && (
          <nav className="container site-footer__industries" aria-label={`${industries.title} by industry`}>
            <h2 className="site-footer__title site-footer__industries-title">{industries.title} by industry</h2>
            <ul className="site-footer__industries-list">
              {industries.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="container site-footer__bottom">
          <div className="site-footer__bottom-inner">
            <p>© {year} Coding Media. All rights reserved.</p>
            <ul className="site-footer__legal" aria-label="Legal">
              {LEGAL_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
              <li>
                <button type="button" onClick={openCookieSettings}>
                  Cookie settings
                </button>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  )
}
