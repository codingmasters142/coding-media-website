import '../styles/home.css'
import Seo from '../components/ui/Seo'
import HeroSwitch from '../components/home/HeroSwitch'
import ClientLogos from '../components/home/ClientLogos'
import OurWork from '../components/home/OurWork'
import Services from '../components/home/Services'
import About from '../components/home/About'
import CaseStudies from '../components/home/CaseStudies'
import GoogleReviews from '../components/home/GoogleReviews'
import FAQ from '../components/home/FAQ'

// Homepage sections, top to bottom.
export default function HomePage() {
  return (
    <div className="home-page">
      <Seo
        title="Website, Marketing & Catalog Design Company in Jaipur | Coding Media"
        description="Jaipur agency for website development, digital marketing and catalog design, working with businesses across India since 2017. Get a free quote on WhatsApp."
        path="/"
      />
      <HeroSwitch />
      <Services />
      <ClientLogos />
      <OurWork />
      <About />
      <CaseStudies />
      <GoogleReviews />
      <FAQ />
    </div>
  )
}
