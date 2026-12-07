import '../styles/contact-page.css'
import Contact from '../components/home/Contact'
import Seo from '../components/ui/Seo'
import { CONTACT_SEO } from '../data/pageSeo'
import { SITE } from '../data/site'

// ContactPage schema that points to the site-wide business entity in index.html.
function ContactSchema() {
  const home = `${SITE.url}/`
  const url = `${SITE.url}${CONTACT_SEO.path}`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage', '@id': `${url}#webpage`, url, name: CONTACT_SEO.title, description: CONTACT_SEO.description,
        isPartOf: { '@id': `${home}#website` }, about: { '@id': `${home}#organization` }, mainEntity: { '@id': `${home}#organization` },
        breadcrumb: { '@id': `${url}#breadcrumbs` },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`,
        itemListElement: [['Home', home], ['Contact Us', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
    ],
  }
  return <script type="application/ld+json">{JSON.stringify(data)}</script>
}

export default function ContactPage() {
  return (
    <>
      <Seo {...CONTACT_SEO} />
      <ContactSchema />
      <Contact standalone />
    </>
  )
}
