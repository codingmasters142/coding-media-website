import '../styles/contact-page.css'
import Contact from '../components/home/Contact'
import Seo from '../components/ui/Seo'
import { ROUTES } from '../data/site'

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us | Coding Media Jaipur"
        description="Get a quote for website development, digital marketing or catalog design. Contact Coding Media in Jaipur by WhatsApp, phone or email."
        path={ROUTES.contact}
      />
      <Contact standalone />
    </>
  )
}
