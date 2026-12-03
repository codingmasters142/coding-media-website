import { useState } from 'react'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { SITE } from '../../data/site'

const CHANNELS = [
  { icon: 'WhatsappLogo', label: 'WhatsApp', value: SITE.whatsapp, href: SITE.whatsappHref, external: true },
  { icon: 'Phone', label: 'Call us', value: SITE.phone, href: SITE.phoneHref },
  { icon: 'Envelope', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: 'MapPin', label: 'Location', value: `${SITE.locality}, ${SITE.region}, ${SITE.countryName}` },
]

// The site has no backend, so the form opens WhatsApp with the details
// filled in. The visitor sends the message themselves.
export default function Contact({ standalone = false }) {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })
  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const Heading = standalone ? 'h1' : 'h2'
  const FormHeading = standalone ? 'h2' : 'h3'

  const onSubmit = (e) => {
    e.preventDefault()
    const lines = [
      `Hi Coding Media, my name is ${form.name.trim()}.`,
      form.service && `I'm interested in ${form.service}.`,
      form.message.trim(),
      form.phone.trim() && `My phone number: ${form.phone.trim()}`,
    ].filter(Boolean)
    const url = `${SITE.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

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

        <Reveal as="form" className="contact__form" onSubmit={onSubmit} aria-labelledby="contact-form-title">
          <FormHeading id="contact-form-title" className="contact__form-title">Send us your enquiry</FormHeading>
          <p className="contact__form-note">Review and send your message in WhatsApp.</p>
          <div className="contact__row">
            <label className="field">
              <span>Name</span>
              <input name="name" value={form.name} onChange={update} required autoComplete="name" />
            </label>
            <label className="field">
              <span>Phone number</span>
              <input name="phone" value={form.phone} onChange={update} type="tel" autoComplete="tel" inputMode="tel" required />
            </label>
          </div>
          {standalone && (
            <label className="field">
              <span>Service (optional)</span>
              <select name="service" value={form.service} onChange={update}>
                <option value="">Choose a service</option>
                <option value="website development">Website development</option>
                <option value="digital marketing">Digital marketing</option>
                <option value="catalog design">Catalog design</option>
                <option value="another project">Something else</option>
              </select>
            </label>
          )}
          <label className="field">
            <span>Description</span>
            <textarea name="message" value={form.message} onChange={update} rows={5} required placeholder="Tell us about your project" />
          </label>
          <button type="submit" className="btn btn--primary btn--lg contact__submit">
            <Icon name="WhatsappLogo" size={20} />
            Continue to WhatsApp
          </button>
        </Reveal>
      </div>
    </section>
  )
}
