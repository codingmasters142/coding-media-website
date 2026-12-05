import { useState } from 'react'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { SITE } from '../../data/site'

// The site has no backend, so the form opens WhatsApp with the details
// filled in. The visitor sends the message themselves.
export default function ContactForm({ standalone = false, service = '', title = 'Send us your enquiry', titleId = 'contact-form-title', className = '' }) {
  const [form, setForm] = useState({ name: '', phone: '', service, message: '' })
  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const FormHeading = standalone || service ? 'h2' : 'h3'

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
    <Reveal as="form" className={["contact__form", className].filter(Boolean).join(" ")} onSubmit={onSubmit} aria-labelledby={titleId}>
      <FormHeading id={titleId} className="contact__form-title">{title}</FormHeading>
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
  )
}
