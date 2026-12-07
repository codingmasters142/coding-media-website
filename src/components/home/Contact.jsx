import ContactForm from './ContactForm'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { SITE } from '../../data/site'

const CHANNELS = [
  { icon: 'WhatsappLogo', label: 'WhatsApp', value: SITE.whatsapp, href: SITE.whatsappHref, external: true },
  { icon: 'Phone', label: 'Call us', value: SITE.phone, href: SITE.phoneHref },
  { icon: 'Envelope', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: 'MapPin', label: 'Location', value: `${SITE.streetAddress}, ${SITE.locality}, ${SITE.region} ${SITE.postalCode}`, href: SITE.mapsUrl, external: true },
  { icon: 'Clock', label: 'Open', value: SITE.hours },
]

export default function Contact({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2'
  return (
    <section className={`section contact${standalone ? ' contact--page' : ''}`} id="contact" aria-labelledby="contact-title">
      <div className="container contact__inner">
        <Reveal className="contact__info">
          <div className="section-head section-head--left">
            {standalone && <p className="contact__eyebrow">Contact us</p>}
            <Heading id="contact-title" className="section-head__title">
              Let&apos;s Talk About Your <span className="text-accent">Project</span>
            </Heading>
            <p className="section-head__desc">
              Tell us what you need, whether it is a catalog, a website or marketing, and we will reply with the next
              steps and a quote.
            </p>
          </div>
          <ul className="contact__channels">
            {CHANNELS.map((c) => {
              const body = (
                <>
                  <span className={`contact__icon${c.icon === 'WhatsappLogo' ? ' contact__icon--whatsapp' : ''}`}>
                    <Icon name={c.icon} size={22} />
                  </span>
                  <span>
                    <span className="contact__label">{c.label}</span>
                    <span className="contact__value">{c.value}</span>
                  </span>
                </>
              )
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      className="contact__channel"
                      href={c.href}
                      {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="contact__channel">{body}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>

        <ContactForm standalone={standalone} />
      </div>
    </section>
  )
}
