import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Seo from '../components/ui/Seo'
import { ROUTES } from '../data/site'
import '../styles/company-pages.css'

export default function AboutPage() {
  return (
    <div className="about-page">
      <Seo
        title="About Coding Media | Digital Agency in Jaipur"
        description="Meet Coding Media, a Jaipur agency building websites, designing catalogs and running digital marketing for businesses across India since 2017."
        path={ROUTES.about}
      />
      <section className="container about-page__hero" aria-labelledby="about-page-title">
        <div>
          <h1 id="about-page-title" className="company-page-title">About Coding Media</h1>
          <p className="about-page__lead">
            We’re a digital agency in Jaipur, working with businesses across India since 2017.
            We build websites, design catalogs and brand materials, and run digital marketing campaigns.
          </p>
          <div className="about-page__actions">
            <Button to={ROUTES.services}>View our services <Icon name="ArrowRight" size={18} /></Button>
            <Button to={ROUTES.contact} variant="secondary">Contact us</Button>
          </div>
        </div>
        <aside className="about-page__location" aria-label="Studio location">
          <Icon name="MapPin" size={24} />
          <strong>Jaipur, Rajasthan</strong>
          <p>Working with businesses across India</p>
        </aside>
      </section>
      <section className="container about-page__approach" aria-labelledby="about-approach-title">
        <h2 id="about-approach-title">How we work</h2>
        <p>
          We start with what your business needs and agree on the scope before work begins.
          We use AI tools where they help, and our designers and developers review every deliverable before sharing it with you.
        </p>
      </section>
    </div>
  )
}
