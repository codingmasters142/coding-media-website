import { useState } from 'react'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { SITE } from '../../data/site'

// Enquiry form used on the homepage, the contact page and the blog.
// With SITE.formKey set (a Web3Forms access key, owner, 5 Dec 2026) the form
// emails the enquiry to the business inbox: the site has no backend, so the
// Web3Forms service sends the email. Without a key it falls back to opening
// WhatsApp with the details filled in, as before.
const ENDPOINT = 'https://api.web3forms.com/submit'
const PHONE_OK = /^[+\d][\d\s()-]{6,}$/

export default function ContactForm({ standalone = false, service = '', title = 'Send us your enquiry', titleId = 'contact-form-title', className = '' }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service, message: '', botcheck: false })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')
  const update = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }
  const FormHeading = standalone || service ? 'h2' : 'h3'
  const byEmail = Boolean(SITE.formKey)

  const lines = () =>
    [
      `Hi Coding Media, my name is ${form.name.trim()}.`,
      form.service && `I'm interested in ${form.service}.`,
      form.message.trim(),
      form.phone.trim() && `My phone number: ${form.phone.trim()}`,
      form.email.trim() && `My email: ${form.email.trim()}`,
    ].filter(Boolean)
  const waHref = () => `${SITE.whatsappHref}?text=${encodeURIComponent(lines().join('\n'))}`

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!PHONE_OK.test(form.phone.trim())) {
      setStatus('error')
      setError('Please enter a valid phone number.')
      return
    }
    if (!byEmail) {
      window.open(waHref(), '_blank', 'noopener,noreferrer')
      return
    }
    setStatus('sending')
    setError('')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: SITE.formKey,
          subject: `New enquiry from ${form.name.trim()}${form.service ? ` (${form.service})` : ''}`,
          from_name: 'Coding Media website',
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim() || undefined,
          service: form.service || 'Not chosen',
          message: form.message.trim(),
          page: window.location.href,
          botcheck: form.botcheck,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) throw new Error(data.message || 'Send failed')
      setStatus('sent')
      setForm((f) => ({ ...f, name: '', phone: '', email: '', message: '' }))
    } catch {
      setStatus('error')
      setError('Your enquiry could not be sent. Please try again, or send it on WhatsApp.')
    }
  }

  // toolname / tooldescription: declarative WebMCP, naming this form as a tool
  // for in-browser AI agents (7 Dec 2026). Browsers without it ignore them.
  return (
    <Reveal
      as="form"
      className={['contact__form', className].filter(Boolean).join(' ')}
      onSubmit={onSubmit}
      aria-labelledby={titleId}
      noValidate={false}
      toolname="send_enquiry_to_coding_media"
      tooldescription="Send a project enquiry to Coding Media with the visitor's name, phone number and project details."
    >
      <FormHeading id={titleId} className="contact__form-title">{title}</FormHeading>
      <p className="contact__form-note">
        {byEmail ? 'We reply within one working day.' : 'Review and send your message in WhatsApp.'}
      </p>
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
      {byEmail && (
        <label className="field">
          <span>Email (optional)</span>
          <input name="email" value={form.email} onChange={update} type="email" autoComplete="email" />
        </label>
      )}
      {standalone && (
        <label className="field">
          <span>Service (optional)</span>
          <select name="service" value={form.service} onChange={update}>
            <option value="">Choose a service</option>
            <option value="website development">Website development</option>
            <option value="an online store">Online store (e-commerce)</option>
            <option value="business software or a CRM">Business software or CRM</option>
            <option value="an AI agent or chatbot">AI agent or chatbot</option>
            <option value="SEO and digital marketing">SEO and digital marketing</option>
            <option value="catalog design">Catalog design</option>
            <option value="graphic, logo or packaging design">Graphic, logo or packaging design</option>
            <option value="UI/UX design">UI/UX design</option>
            <option value="video editing">Video editing</option>
            <option value="another project">Something else</option>
          </select>
        </label>
      )}
      <label className="field">
        <span>Description</span>
        <textarea name="message" value={form.message} onChange={update} rows={5} required placeholder="Tell us about your project" />
      </label>
      {/* Spam trap: people never see or tick this box */}
      <input type="checkbox" name="botcheck" checked={form.botcheck} onChange={update} className="contact__trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button
        type="submit"
        className={`btn btn--primary btn--lg contact__submit${byEmail ? ' contact__submit--email' : ''}`}
        disabled={status === 'sending'}
      >
        <Icon name={byEmail ? 'PaperPlaneTilt' : 'WhatsappLogo'} size={20} />
        {byEmail ? (status === 'sending' ? 'Sending...' : 'Send enquiry') : 'Send on WhatsApp'}
      </button>
      <div aria-live="polite">
        {status === 'sent' && (
          <p className="contact__status contact__status--ok">
            <Icon name="CheckCircle" size={18} /> Thank you. Your enquiry has reached our inbox and we will call or email you soon.
          </p>
        )}
        {status === 'error' && (
          <p className="contact__status contact__status--error" role="alert">
            {error}{' '}
            {byEmail && (
              <a href={waHref()} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
            )}
          </p>
        )}
      </div>
    </Reveal>
  )
}
