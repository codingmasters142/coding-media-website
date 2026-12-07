// WebMCP (7 Dec 2026): read-only tools for AI agents running inside the
// visitor's browser (navigator.modelContext, an early W3C community draft).
// Browsers without it skip this entirely. Nothing here sends anything: the
// enquiry tool only builds a WhatsApp link that the visitor opens and sends
// themselves. Called once from Layout's effect, so it never runs on the
// server. Facts come from SITE and the service nav list, never typed here.
import NAV from '../data/services/nav.json'
import { SITE } from '../data/site'

const text = (value) => ({ content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] })

const TOOLS = [
  {
    name: 'list_services',
    description: 'List the services Coding Media offers (website development, catalog and brochure design, digital marketing, AI agents, business software and more), each with its page URL.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () =>
      text(NAV.services.map((s) => ({ name: s.name, url: `${SITE.url}${s.path}` }))),
  },
  {
    name: 'get_contact_details',
    description: 'Get Coding Media contact details: phone, WhatsApp, email, office address in Jaipur and the contact page.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () =>
      text({
        company: SITE.name,
        phone: SITE.phone,
        whatsapp: SITE.whatsappHref,
        email: SITE.email,
        address: `${SITE.streetAddress}, Jaipur, Rajasthan ${SITE.postalCode}, India`,
        contactPage: `${SITE.url}/contact-us/`,
      }),
  },
  {
    name: 'prepare_whatsapp_enquiry',
    description: 'Build a WhatsApp link with an enquiry message to Coding Media. It sends nothing: the visitor opens the link and sends the message themselves.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: "The visitor's name" },
        service: { type: 'string', description: 'The service they want, for example "product catalog design"' },
        message: { type: 'string', description: 'Project details' },
      },
      required: ['name', 'message'],
    },
    annotations: { readOnlyHint: true },
    execute: async ({ name = '', service = '', message = '' } = {}) => {
      const body = [
        `Hi Coding Media, my name is ${String(name).trim()}.`,
        service && `I'm interested in ${String(service).trim()}.`,
        String(message).trim(),
      ].filter(Boolean).join('\n')
      return text({ whatsappLink: `${SITE.whatsappHref}?text=${encodeURIComponent(body)}` })
    },
  },
]

let registered = false
export function registerWebMcpTools() {
  const mc = typeof navigator !== 'undefined' ? navigator.modelContext : undefined
  if (registered || !mc) return
  registered = true
  try {
    if (typeof mc.registerTool === 'function') TOOLS.forEach((tool) => mc.registerTool(tool))
    else if (typeof mc.provideContext === 'function') mc.provideContext({ tools: TOOLS })
  } catch {
    // An early draft API; a browser that changes it must not break the page.
  }
}
