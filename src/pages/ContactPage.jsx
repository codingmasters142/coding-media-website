import '../styles/contact-page.css'
import Contact from '../components/home/Contact'
import Seo from '../components/ui/Seo'
import { CONTACT_SEO } from '../data/pageSeo'

export default function ContactPage() {
  return (
    <>
      <Seo {...CONTACT_SEO} />
      <Contact standalone />
    </>
  )
}
