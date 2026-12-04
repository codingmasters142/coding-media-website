import { Link, useLocation } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import { SITE, ROUTES } from '../data/site'
import '../styles/not-found.css'

// Pages a lost visitor most likely wanted. Paths are live routes (see App.jsx).
const POPULAR = [
  { icon: 'Code', title: 'Website Development', text: 'Business websites, online stores and redesigns, built in Jaipur.', to: '/website-development-services/' },
  { icon: 'BookOpen', title: 'Online Catalog Design', text: 'Product catalogs for print and WhatsApp PDF.', to: '/online-catalog-designing-service/' },
  { icon: 'MagnifyingGlass', title: 'SEO Services', text: 'Help people find your business on Google and AI search tools.', to: '/seo-service/' },
  { icon: 'Robot', title: 'AI Agent Development', text: 'Chatbots and WhatsApp agents that reply to your customers.', to: '/ai-chatbot-development-service/' },
  { icon: 'FolderOpen', title: 'Portfolio', text: 'Websites, catalogs and designs we have made for clients.', to: ROUTES.portfolio },
  { icon: 'ChatCircleDots', title: 'Contact Us', text: 'Tell us what you need and get a quote.', to: ROUTES.contact },
]

export default function NotFoundPage() {
  const { pathname } = useLocation()

  return (
    <>
      <Seo
        title="Page Not Found | Coding Media"
        description="This page does not exist. Go to the Coding Media home page, browse our services or contact us on WhatsApp."
        path={pathname}
        robots="noindex, follow"
      />

      <section className="nf-hero section">
        <div className="container nf-hero__grid">
          <div className="nf-hero__copy">
            <h1 className="nf-hero__title">
              Sorry, we can't find <span className="text-accent">that page</span>
            </h1>
            <p className="nf-hero__lead">
              There is no page at <code className="nf-hero__path">{pathname}</code>. The link may be old, or the
              address may have a small typo. Try one of the pages below, or message us and we'll help.
            </p>
            <div className="nf-hero__actions">
              <Button to={ROUTES.home} size="lg">
                Back to Home
                <Icon name="ArrowRight" size={18} />
              </Button>
              <Button href={SITE.whatsappHref} variant="secondary" size="lg" target="_blank" rel="noopener noreferrer">
                <Icon name="WhatsappLogo" size={20} className="nf-hero__wa" />
                Chat on WhatsApp
              </Button>
            </div>
          </div>

          <div className="nf-visual" aria-hidden="true">
            <div className="nf-visual__window">
              <div className="nf-visual__bar">
                <span className="nf-visual__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="nf-visual__url">codingmedia.in{pathname}</span>
              </div>
              <div className="nf-visual__body">
                <div className="nf-visual__code">
                  <span>4</span>
                  <span className="nf-visual__zero">
                    <Icon name="MagnifyingGlass" size={56} />
                  </span>
                  <span>4</span>
                </div>
                <div className="nf-visual__lines">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="nf-links section section--tint">
        <div className="container">
          <div className="section-head">
            <h2 className="section-head__title">
              Popular Pages on <span className="text-accent">Coding Media</span>
            </h2>
            <p className="section-head__desc">Pick the page you were looking for.</p>
          </div>
          <ul className="nf-links__grid">
            {POPULAR.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="nf-card">
                  <span className="nf-card__head">
                    <span className="nf-card__icon">
                      <Icon name={p.icon} size={22} />
                    </span>
                    <span className="nf-card__title">{p.title}</span>
                  </span>
                  <span className="nf-card__text">{p.text}</span>
                  <span className="nf-card__more">
                    Open page
                    <Icon name="ArrowRight" size={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
