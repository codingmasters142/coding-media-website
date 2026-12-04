import '../styles/home.css'
import Seo from '../components/ui/Seo'
import HeroSwitch from '../components/home/HeroSwitch'
import ClientLogos from '../components/home/ClientLogos'
import OurWork from '../components/home/OurWork'
import Services from '../components/home/Services'
import About from '../components/home/About'
import Compare from '../components/home/Compare'
import CaseStudies from '../components/home/CaseStudies'
import GoogleReviews from '../components/home/GoogleReviews'
import FAQ from '../components/home/FAQ'
import { HOME_SEO } from '../data/hero'

// Homepage sections, top to bottom.
export default function HomePage() {
  return (
    <div className="home-page">
      <Seo
        title={HOME_SEO.title}
        description={HOME_SEO.description}
        path="/"
      />
      <HeroSwitch />
      <Services />
      <ClientLogos />
      <OurWork />
      <About />
      <Compare />
      <CaseStudies />
      <GoogleReviews />
      <FAQ />
    </div>
  )
}
