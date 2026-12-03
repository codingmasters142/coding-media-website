import Seo from '../components/ui/Seo'
import Button from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <section className="pending section">
      <Seo title="Page not found | Coding Media" description="The page you are looking for could not be found." path="/" robots="noindex, follow" />
      <div className="container pending__inner">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <div className="pending__actions">
          <Button to="/">Home</Button>
        </div>
      </div>
    </section>
  )
}
