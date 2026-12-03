import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Seo from '../components/ui/Seo'
import GoogleReviews from '../components/home/GoogleReviews'
import { ClientLogoGrid } from '../components/home/ClientLogos'
import { PROJECTS } from '../data/projects'
import { ROUTES, SITE } from '../data/site'
import '../styles/catalog-page.css'
import '../styles/company-pages.css'
import '../styles/about-studio.css'

const title = 'About Coding Media | Jaipur Digital Agency Since 2017'
const description = 'Get to know Coding Media, a Jaipur agency for website development, catalog design and digital marketing, serving businesses across India since 2017.'
const project = PROJECTS[0]
const projectUrl = ROUTES.caseStudy(project.slug)
const facts = [
  ['2017', 'Working with businesses since'],
  ['10 years', 'Team experience'],
  ['100+', 'Clients served'],
  ['Pan India', 'Service coverage'],
]
const storyPoints = [
  ['ListChecks', 'Compare options', 'Product ranges, sizes and specifications laid out side by side.'],
  ['MagnifyingGlass', 'Find answers', 'Clear sections so buyers reach the detail they need quickly.'],
  ['ChatCircleDots', 'Get in touch', 'Enquiry, call and WhatsApp options placed where people decide.'],
]
const strengths = [
  ['PaintBrush', 'Design around the buyer', 'A catalog for a purchasing team and a website for a patient answer different questions. The work starts with how people will use it.'],
  ['CheckCircle', 'Review before delivery', 'Designers and developers check the work against the brief, from product information in print to navigation and enquiry forms on mobile.'],
  ['ChatCircleDots', 'Agree on the next step', 'Define what’s included, agree when to review it, and discuss what support you’ll need after handover.'],
]
const industries = [
  ['Factory', 'Manufacturing and packaging', 'Help purchasing teams compare product lines and specifications.', 'Explore brochure design', project.servicePath],
  ['Heartbeat', 'Healthcare', 'Make services and appointment information easier for patients to find.', 'Explore hospital websites', ROUTES.hospitalWebsites],
  ['Couch', 'Furniture and retail', 'Show product ranges clearly so buyers know what to enquire about.', 'Explore furniture websites', ROUTES.furnitureWebsites],
  ['Lightning', 'Engineering and electricals', 'Organise technical products, models and ratings for dealers and contractors.', 'Explore catalog design', '/online-catalog-designing-service/'],
  ['TShirt', 'Textiles and fashion', 'Present collections, fabrics and ranges for buyers and retail customers.', 'Explore fashion websites', '/fashion-website-designing-service/'],
  ['Diamond', 'Jewellery and machinery', 'Explain equipment, features and applications so buyers can compare models.', 'Explore catalog websites', '/catalog-website-development-service/'],
  ['GraduationCap', 'Education', 'Help parents, students and schools understand programmes and how to enrol.', 'Explore website development', '/website-development-services/'],
  ['Code', 'IT and technology', 'Explain services and solutions clearly so business buyers know who to contact.', 'Explore SEO services', '/seo-service/'],
  ['ForkKnife', 'Hospitality', 'Show rooms, menus and offers so guests can book or get in touch.', 'Explore social media marketing', '/social-media-marketing-service/'],
]
const values = [
  ['Target', 'Mission', 'Help businesses explain what they offer through useful websites, catalogs and campaigns.'],
  ['Eye', 'Vision', 'Build long-term client relationships by delivering work clients can use and build on.'],
  ['Handshake', 'Values', 'Agree on the scope, communicate decisions clearly and take responsibility for checking the details.'],
]
const faq = [
  ['What services does Coding Media provide?', 'Coding Media develops websites and online stores, designs catalogs and brand materials, and offers digital marketing, SEO, UI/UX design and AI automation.'],
  ['What kinds of businesses do you work with?', 'Clients include manufacturers, packaging suppliers, clinics, hospitals, retailers and hospitality businesses.'],
  ['Can I work with you from outside Jaipur?', 'Yes. Coding Media works with clients across India and abroad. Briefs, reviews and approvals can be handled by email, WhatsApp and video call.'],
  ['Who checks the work before delivery?', 'Coding Media’s designers and developers review deliverables against the project brief before sharing them with the client.'],
  ['How do I start a project?', 'Send an enquiry with what you need, who it’s for and any timing requirements. The team can then discuss scope and pricing.'],
]

// Decorative illustration built from HTML, CSS and site icons: a product page
// that is organised for buyers. Hidden from screen readers.
function StoryGraphic() {
  return (
    <div className="story-art" aria-hidden="true">
      <div className="story-art__window">
        <div className="story-art__bar"><i /><i /><i /><span /></div>
        <div className="story-art__body">
          <div className="story-art__tabs"><b>All products</b><span>Packaging</span><span>Pharma</span></div>
          <div className="story-art__grid">
            {['Package', 'Pill', 'Lamp'].map((icon) => (
              <div key={icon} className="story-art__tile">
                <span className="story-art__thumb"><Icon name={icon} size={26} /></span>
                <span className="story-art__line" />
                <span className="story-art__line story-art__line--short" />
              </div>
            ))}
          </div>
          <div className="story-art__table">
            {[0, 1, 2].map((row) => (
              <div key={row} className="story-art__row"><span /><span /><Icon name="Check" size={14} /></div>
            ))}
          </div>
          <div className="story-art__cta"><Icon name="PaperPlaneTilt" size={14} /> Send enquiry</div>
        </div>
      </div>
      <div className="story-art__badge story-art__badge--top">
        <span><Icon name="ListChecks" size={18} /></span> Easy to compare
      </div>
      <div className="story-art__badge story-art__badge--bottom">
        <span><Icon name="Envelope" size={18} /></span> New enquiry
      </div>
    </div>
  )
}

// Decorative stack of three cards (website, catalog, marketing) for the closing CTA.
function EndGraphic() {
  return (
    <div className="cd-cta__media end-art" aria-hidden="true">
      <div className="end-art__card end-art__card--web">
        <div className="end-art__bar"><i /><i /><i /></div>
        <div className="end-art__web">
          <span className="end-art__hero"><Icon name="Browser" size={28} /></span>
          <span className="end-art__line" /><span className="end-art__line end-art__line--short" />
        </div>
      </div>
      <div className="end-art__card end-art__card--book">
        <span className="end-art__cover"><Icon name="BookOpen" size={30} /></span>
        <span className="end-art__line" /><span className="end-art__line end-art__line--short" />
      </div>
      <div className="end-art__card end-art__card--chart">
        <span className="end-art__chip"><Icon name="TrendUp" size={16} /> Growth</span>
        <div className="end-art__bars"><i /><i /><i /><i /><i /></div>
      </div>
    </div>
  )
}

function AboutSchema() {
  const home = `${SITE.url}/`
  const url = `${SITE.url}${ROUTES.about}`
  const organization = `${home}#organization`
  const breadcrumbs = `${url}#breadcrumbs`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': organization, name: SITE.name, url: home,
        logo: `${SITE.url}${SITE.logo}`, email: SITE.email, telephone: SITE.phone,
        address: { '@type': 'PostalAddress', addressLocality: SITE.locality, addressRegion: SITE.region, addressCountry: SITE.country },
        areaServed: { '@type': 'Country', name: SITE.countryName },
      },
      {
        '@type': 'AboutPage', '@id': `${url}#webpage`, url, name: title, description,
        mainEntity: { '@id': organization }, breadcrumb: { '@id': breadcrumbs },
      },
      {
        '@type': 'BreadcrumbList', '@id': breadcrumbs,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: home },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: url },
        ],
      },
    ],
  }
  return <script type="application/ld+json">{JSON.stringify(data)}</script>
}

export default function AboutStudioPage() {
  return (
    <article className="studio">
      <Seo title={title} description={description} path={ROUTES.about} />
      <AboutSchema />
      <section className="studio__hero" aria-labelledby="studio-title">
        <img
          className="studio__hero-image"
          src="/brand/about-hawa-mahal-hero.webp"
          alt=""
          width="1920"
          height="819"
          fetchPriority="high"
          decoding="async"
        />
        <div className="container studio__hero-inner">
          <div className="section-head studio__hero-copy">
            <nav className="studio__crumbs" aria-label="Breadcrumb">
              <Link to={ROUTES.home}>Home</Link><span aria-hidden="true">/</span><span aria-current="page">About Us</span>
            </nav>
            <h1 id="studio-title" className="section-head__title">About <span className="text-accent">Coding Media</span></h1>
            <p className="section-head__desc">We build websites, design catalogs and run digital marketing for businesses across India. Based in Jaipur, we’ve worked with clients since 2017.</p>
            <div className="studio__actions">
              <Button to={ROUTES.contact}>Discuss your project <Icon name="ArrowRight" size={18} /></Button>
              <Button to={ROUTES.services} variant="secondary">Explore services</Button>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <dl className="studio__stats">
          {facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <section className="studio__section studio__story" aria-labelledby="studio-story">
          <div className="studio__story-copy">
            <div className="section-head studio__section-head">
              <h2 id="studio-story" className="section-head__title">Good design makes it <span className="text-accent">easier to buy</span></h2>
              <p className="section-head__desc">Coding Media helps businesses organise product details and service information so customers can compare options, find answers and get in touch.</p>
            </div>
            <ul className="studio__story-points">
              {storyPoints.map(([icon, heading, copy]) => (
                <li key={heading}>
                  <span className="studio__icon"><Icon name={icon} size={20} /></span>
                  <div><h3>{heading}</h3><p>{copy}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <StoryGraphic />
        </section>
      </div>

      <section className="studio__section studio__tint" aria-labelledby="studio-strengths">
        <div className="container">
          <div className="section-head studio__section-head">
            <h2 id="studio-strengths" className="section-head__title">What you can <span className="text-accent">expect</span></h2>
          </div>
          <ul className="studio__columns studio__cards">
            {strengths.map(([icon, heading, copy]) => (
              <li key={heading}><span className="studio__icon"><Icon name={icon} size={22} /></span><h3>{heading}</h3><p>{copy}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container">
        <section className="studio__section" aria-labelledby="studio-industries">
          <div className="section-head studio__section-head">
            <h2 id="studio-industries" className="section-head__title"><span className="text-accent">Industries</span> we work with</h2>
            <p className="section-head__desc">Projects span manufacturing, healthcare, retail, engineering, textiles, education and more. Each starts with what customers need to know before they buy, book or get in touch.</p>
          </div>
          <ul className="studio__columns studio__cards studio__industry-links">
            {industries.map(([icon, heading, copy, label, href]) => (
              <li key={heading}><span className="studio__icon"><Icon name={icon} size={22} /></span><h3>{heading}</h3><p>{copy}</p><Link to={href}>{label} <Icon name="ArrowRight" size={16} /></Link></li>
            ))}
          </ul>
        </section>
      </div>

      <section className="studio__section studio__tint" aria-labelledby="studio-clients">
        <div className="container">
          <div className="section-head studio__section-head">
            <h2 id="studio-clients" className="section-head__title">Clients and <span className="text-accent">completed work</span></h2>
          </div>
          <ClientLogoGrid />
          <div className="studio__case">
            <div><h3>{project.title}</h3><p>{project.summary}</p></div>
            <Button to={projectUrl} variant="secondary">Read the case study <Icon name="ArrowRight" size={18} /></Button>
          </div>
        </div>
      </section>
      <GoogleReviews />

      <div className="container">
        <section className="studio__section" aria-labelledby="studio-values">
          <div className="section-head studio__section-head">
            <h2 id="studio-values" className="section-head__title">What guides <span className="text-accent">the work</span></h2>
          </div>
          <dl className="studio__columns studio__cards studio__values">
            {values.map(([icon, term, copy], i) => (
              <div key={term}>
                <span className="studio__value-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="studio__icon"><Icon name={icon} size={28} /></span>
                <dt>{term}</dt>
                <dd>{copy}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="studio__section studio__border" aria-labelledby="studio-faq">
          <div className="section-head studio__section-head">
            <h2 id="studio-faq" className="section-head__title">Frequently asked <span className="text-accent">questions</span></h2>
          </div>
          <div className="studio__faq">
            {faq.map(([question, answer], i) => (
              <details key={question} className="faq-item" open={i === 0}>
                <summary className="faq-item__q"><span>{question}</span><span className="faq-item__icon" aria-hidden="true" /></summary>
                <div className="faq-item__a"><p>{answer}</p></div>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="cd studio__end" aria-labelledby="studio-contact">
        <div className="container">
          <div className="cd-cta">
            <div className="cd-cta__text-col is-visible">
              <h2 id="studio-contact" className="cd-cta__title">Tell us about your project</h2>
              <p className="cd-cta__text">
                Send us a WhatsApp message about the website, catalog or campaign you have in mind, and when you need it. We’ll look it over and reply with a quote.
              </p>
              <ul className="cd-cta__points">
                <li><Icon name="Clock" size={18} weight="regular" />We usually reply within a few hours</li>
                <li><Icon name="SquaresFour" size={18} weight="regular" />Websites, design and marketing</li>
                <li><Icon name="MapPin" size={18} weight="regular" />Clients across India and abroad</li>
              </ul>
              <div className="cd-actions">
                <a className="cd-btn cd-btn--wa" href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">
                  <Icon name="WhatsappLogo" size={22} /> Message us on WhatsApp
                </a>
                <a className="cd-btn cd-btn--ghost" href={SITE.phoneHref}>
                  <Icon name="Phone" size={18} weight="regular" /> Call us
                </a>
              </div>
            </div>
            <EndGraphic />
          </div>
        </div>
      </section>
    </article>
  )
}
