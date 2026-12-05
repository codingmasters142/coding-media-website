import Seo from '../components/ui/Seo'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'

// Temporary page that keeps a live URL working until its full content is rebuilt.
// Do not deploy the new site while these are still in place (see docs/HOMEPAGE_CONTENT_NEEDED.md).
export default function PendingPage({ title, path }) {
  return (
    <section className="pending section">
      <Seo title={`${title} | Coding Media`} description={`${title} at Coding Media, Jaipur.`} path={path} />
      <div className="container pending__inner">
        <h1>{title}</h1>
        <p>This page is being rebuilt as part of the new Coding Media website.</p>
        <div className="pending__actions">
          <Button to="/contact-us/">
            Get a free quote
            <Icon name="ArrowRight" size={18} />
          </Button>
          <Button to="/" variant="secondary">
            Back to home
          </Button>
        </div>
      </div>
    </section>
  )
}
