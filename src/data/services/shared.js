// Shared building blocks for the service pages. Each category file calls svc()
// with the page's own content; svc() adds the sections every page shares.

import { PAGE_COPY } from './webCopy'
import { INDUSTRY_OWN } from './industry-own'

const STEPS = {
  design: {
    sub: 'Four steps from your brief to final files.',
    items: [
      { title: 'Tell us what you need', text: 'Share your content, size and how you plan to use the design, on WhatsApp or email.' },
      { title: 'First draft', text: 'We send a first design based on your brand colours and content.' },
      { title: 'Changes', text: 'You send feedback and we revise the design until it is right.' },
      { title: 'Final files', text: 'You get print-ready and digital files to use straight away.' },
    ],
  },
  web: {
    sub: 'Four steps from the first call to a live website.',
    items: [
      { title: 'Plan', text: 'We talk through your business, the pages you need and what visitors should do on the site.' },
      { title: 'Design', text: 'You see the page designs first and ask for changes before any code is written.' },
      { title: 'Build', text: 'We build the site, add your content and test it on phones and desktops.' },
      { title: 'Launch and support', text: 'We put the site live, show you how to update it and stay available for fixes.' },
    ],
  },
  marketing: {
    sub: 'Four steps from the first call to monthly reports.',
    items: [
      { title: 'Review', text: 'We look at your website, current accounts and the competitors you want to beat.' },
      { title: 'Plan', text: 'We agree on goals, budget and what gets done each month.' },
      { title: 'Run', text: 'We do the work and adjust it as the numbers come in.' },
      { title: 'Report', text: 'You get a regular report showing what was done and what changed.' },
    ],
  },
  ai: {
    sub: 'Four steps from your idea to a working AI agent.',
    items: [
      { title: 'Understand the task', text: 'We map the questions, tasks or steps you want the agent to take over.' },
      { title: 'Build', text: 'We set up the agent with your business information and connect it to your tools.' },
      { title: 'Test', text: 'You try it with real questions and we tune the answers before launch.' },
      { title: 'Launch and improve', text: 'We put it live and keep refining it from real conversations.' },
    ],
  },
  software: {
    sub: 'Four steps from your current process to software your team uses every day.',
    items: [
      { title: 'Map your process', text: 'We sit with your team, list how work moves today and agree the modules, users and reports you need.' },
      { title: 'Screens first', text: 'You see and approve the main screens before development starts, so there are no surprises later.' },
      { title: 'Build and test', text: 'We build in stages, load your real data and test each module with the people who will use it.' },
      { title: 'Go live and support', text: 'We train your staff, move you onto the new system and stay on WhatsApp for fixes and changes.' },
    ],
  },
  uiux: {
    sub: 'Four steps from your brief to design files your developers can build from.',
    items: [
      { title: 'Brief', text: 'We learn who your users are, what they need to do and what your business needs from them.' },
      { title: 'Wireframes', text: 'Simple page layouts to agree the structure before any visual design.' },
      { title: 'UI design', text: 'Full screen designs in your brand style, with changes until you approve them.' },
      { title: 'Handover', text: 'Organised design files and notes your developers can build from.' },
    ],
  },
}

const COMMON_WHY = [
  { icon: 'CalendarCheck', title: 'Experience since 2017', text: 'We have worked with businesses in Jaipur and across India since 2017, from small shops to manufacturers and exporters.' },
  { icon: 'WhatsappLogo', title: 'Fast WhatsApp support', text: 'Send content, feedback and approvals on WhatsApp. Photos and voice notes work too, so there are no long email threads.' },
  { icon: 'Globe', title: 'Work with us from anywhere', text: 'Our studio is in Jaipur, and the whole process runs online, so clients across India and abroad get the same service.' },
]

const WHY_EXTRA = {
  design: { icon: 'Printer', title: 'Print and digital in one go', text: 'Every design comes as a print-ready file and a light digital version for phones, email and WhatsApp.' },
  web: { icon: 'DeviceMobile', title: 'Built for phones first', text: 'Most visitors arrive on a phone, so every page is designed and tested on mobile before desktop.' },
  marketing: { icon: 'TrendUp', title: 'Reports you can follow', text: 'Plain reports that show what was done, what changed and what we will do next.' },
  ai: { icon: 'Robot', title: 'Trained on your business', text: 'The agent answers from your own products, prices and policies, and hands over to your team when it should.' },
  software: { icon: 'Database', title: 'Your software, your data', text: 'The software is built around how your business works, and your records stay yours, on a server you can control.' },
  uiux: { icon: 'Layout', title: 'Design before code', text: 'You see and approve every screen before development starts, which saves rework later.' },
}

const CTA = {
  design: { text: 'Send us your brief on WhatsApp. We will look at it and reply with a quote.', extra: { icon: 'FilePdf', label: 'Print and digital files' } },
  web: { text: 'Tell us about your business and the website you need on WhatsApp. We will reply with a plan and a quote.', extra: { icon: 'DeviceMobile', label: 'Mobile-first websites' } },
  marketing: { text: 'Share your website and goals on WhatsApp. We will review them and reply with a plan and a quote.', extra: { icon: 'TrendUp', label: 'Monthly reports' } },
  ai: { text: 'Tell us which questions or tasks you want to hand over. We will reply with what an agent can do and a quote.', extra: { icon: 'Robot', label: 'Trained on your business' } },
  software: { text: 'Tell us how your team works today and what slows it down. We will reply with the modules we suggest and a quote.', extra: { icon: 'Database', label: 'Built around your process' } },
  uiux: { text: 'Share your website, app or idea on WhatsApp. We will reply with how we would approach it and a quote.', extra: { icon: 'Layout', label: 'Developer-ready files' } },
}

const RELATED_SUB = {
  design: 'Other design work clients often order with this.',
  web: 'Other services that work well with a new website.',
  marketing: 'Other services that help bring in more enquiries.',
  ai: 'Other services that work well with an AI agent.',
  software: 'Other software and services businesses often add.',
  uiux: 'Other services that work well with UI/UX design.',
}

const INDUSTRY_NOTE = 'Not on the list? Message us anyway. We use the same approach for any business: find out what your customers need, then build around that.'

// Two more genuine questions per category (master prompt asks for 8 to 12 FAQs).
// Answers never promise a time or a price.
const an = (w) => (/^[aeio]/i.test(w) ? 'an' : 'a')
const CAT_FAQ = {
  design: (l) => [
    { q: `How long does ${an(l)} ${l} project take?`, a: 'It depends on the size of the job and how quickly content and feedback come in. A single design moves faster than a full range or a long document. The timeline is agreed with you before work starts, and progress is shared on WhatsApp.' },
    { q: 'What do I need to send to get started?', a: 'Your logo, brand colours if you have them, the text and photos you want to use, and where the design will be used. Rough notes are fine. Anything missing is pointed out before the design starts, so nothing holds up the work.' },
    { q: 'Can you update a design I already have?', a: 'Yes. Send your current file, or a clear photo of the printed piece. It can be refreshed with new content and a cleaner layout, or redrawn if the original files are lost. You are told before work starts if anything needs to be recreated.' },
  ],
  web: (l) => [
    { q: `How long does ${an(l)} ${l} project take?`, a: 'It depends on the number of pages and features and on how quickly your content is ready. A small business site moves faster than a store or a custom build. You get a timeline with the quote, and the design is approved before development starts.' },
    { q: 'What do I need to send to get started?', a: 'Your logo, the services or products you want to show, photos, contact details and a few websites you like. If some text is missing, you get a simple list of what each page needs, so content does not hold up the build.' },
    { q: 'Can I update the website myself after launch?', a: 'Yes, for everyday changes. At launch you are shown how to change text, photos and products yourself. For bigger changes or new features, send a message on WhatsApp and you get a quote before any work starts.' },
  ],
  marketing: (l) => [
    { q: `How soon will I see results from ${l}?`, a: 'It depends on the channel and how competitive your market is. Paid campaigns can bring clicks soon after launch, while SEO and content usually take months to build up. Nobody can honestly guarantee rankings or sales, so you get regular reports to see what is working.' },
    { q: 'What do I need to share to get started?', a: 'Your website, your main services and locations, a few competitors you know, and access to your Google Business Profile, ad or social accounts if you have them. If an account does not exist yet, it can be set up in your name.' },
    { q: 'Can you work with my existing website and accounts?', a: 'Yes. Work starts from what you already have, and your website, Google Business Profile and ad or social accounts stay in your name. If something needs fixing first, such as tracking or page speed, you are told before the work starts.' },
  ],
  ai: () => [
    { q: 'How long does it take to build and launch?', a: 'It depends on how many tasks the agent handles and which tools it connects to. An agent that answers common questions is quicker than one linked to your CRM or order system. The timeline is agreed after the first call, before any work starts.' },
    { q: 'What do I need to share to get started?', a: 'Your common customer questions, product or service details, prices and policies you are happy for the agent to share, and access to the tools it should connect to. Your team reviews the answers before anything goes live.' },
    { q: 'Will the AI give customers wrong answers?', a: 'It answers only from the information you approve, and it is tested with real questions before launch. When it is unsure, it passes the chat to your team instead of guessing. Answers keep improving from real conversations after launch.' },
  ],
  software: (l) => [
    { q: `How long does ${an(l)} ${l} project take?`, a: 'It depends on the number of modules, users and reports, and on how quickly your team can review screens. A system with a few core modules goes live sooner than a full suite. You get a stage-by-stage timeline with the quote.' },
    { q: 'Who owns the software and our data?', a: 'Your records are yours. The system can run on a cloud server in your name, and you can export your data at any time. Ownership of the code and the hosting setup are written into the quote before work starts.' },
    { q: 'Can you move our data from Excel or old software?', a: 'Yes. Send a sample of your sheets or an export from your current software. We check what can be imported, clean it with your team and load it before go-live, so you do not start from zero.' },
  ],
  uiux: (l) => [
    { q: `How long does ${an(l)} ${l} project take?`, a: 'It depends on the number of screens and how quickly feedback comes in. A single landing page is quicker than a full website or app. The timeline is agreed with you before work starts, and you review the screens as they are designed.' },
    { q: 'What do I need to share to get started?', a: 'Your goals, your current website or app if you have one, brand files, and any user feedback or analytics you can share. A short call is enough to agree the main user tasks before design starts.' },
    { q: 'Can you work with my existing developers?', a: 'Yes. Designs are handed over as organised files with notes, so your own developers or agency can build from them. If you need development as well, Coding Media can quote for that too.' },
  ],
}

// Skip the timing question when the page already answers one.
const TIME_Q = /^how (long|soon|quickly)/i
const UPDATE_Q = /^Can I update/

const catFaq = (cat, lower, own) => {
  const hasTime = own.some((f) => TIME_Q.test(f.q))
  // A page that answers "Can I update ..." itself skips the shared one.
  const hasUpdate = own.some((f) => UPDATE_Q.test(f.q))
  return CAT_FAQ[cat](lower).filter((f) => !(hasTime && TIME_Q.test(f.q)) && !(hasUpdate && UPDATE_Q.test(f.q)))
}

const abroadFaq = (name) => ({
  q: `Do you offer ${lowerName(name)} for businesses outside India?`,
  a: `Yes. We work fully online with businesses in India and abroad. You share your brief and content on WhatsApp or email, review the work online and get the final files or access the same way. Our studio is in Jaipur, and calls are arranged at a time that suits your time zone.`,
})

// Lower-case a service name for use mid-sentence, keeping brand names and
// acronyms as written (WhatsApp, AI, SEO, Shopify, Google...).
const KEEP = new Set(['Shopify', 'Google', 'Ads', 'WordPress', 'WooCommerce', 'WhatsApp'])
const lowerName = (n) => n.split(' ').map((w) => (KEEP.has(w) || /[A-Z]/.test(w.slice(1)) ? w : w.toLowerCase())).join(' ')

// Placeholder portfolio entries (no src) for services without real work.
// A page passes its own real images instead: portfolio: [{ src, alt }].
const MOCK_KIND = {
  'packaging-design': 'box',
  'book-cover-design': 'book',
  shopify: 'shop',
  woocommerce: 'shop',
  'custom-ecommerce': 'shop',
  'catalog-website': 'shop',
  seo: 'report',
  'google-ads': 'report',
  'social-media': 'social',
  'content-marketing': 'doc',
  'ai-chatbot': 'chat',
  'whatsapp-ai-agent': 'chat',
  'lead-generation-agent': 'chat',
  'business-automation': 'flow',
  'app-ui': 'phone',
  'ux-audit': 'audit',
  'graphic-design': 'social',
  'label-design': 'box',
  'video-editing': 'social',
  'fashion-website': 'shop',
  'e-commerce-website-design': 'shop',
  'ui-ux-design': 'phone',
}
const TONES = ['#0b84c6', '#1f9d6b', '#f08a24']

const portfolioItems = (p) =>
  p.portfolio ||
  p.types.items.slice(0, 3).map((o, i) => ({
    kind: MOCK_KIND[p.id] || 'browser',
    tone: TONES[i],
    label: o.title,
    alt: `${p.name} example layout: ${o.title.toLowerCase()}`,
  }))

const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1)

export const svc = (cat, p) => {
  const o = PAGE_COPY[p.id] || {}
  // unique: true (industry, landing and software pages, 7 Dec 2026): own
  // process, no shared why block, no shared cost line or category FAQs.
  // Pages can carry their own process (own), as the Morbi pages do.
  const own = p.unique ? p.own || INDUSTRY_OWN[p.id] : null
  if (p.unique && !own?.steps) throw new Error(`industry-own.js has no steps for ${p.id}`)
  const steps = own?.steps || p.steps || o.steps || STEPS[cat]
  const lower = p.lower || lowerName(p.name)
  const getTitles = p.get.items.slice(0, 3).map((g) => lowerName(g.title))
  const ownAnswer = (f) => {
    if (o.send && f.q.startsWith('What do I need to send')) return { ...f, a: o.send }
    if (o.update && f.q.startsWith('Can I update')) return { ...f, a: o.update }
    return f
  }
  return {
    ...p,
    choose: p.choose || o.choose,
    compare: p.compare || o.compare,
    group: p.group || cat,
    waTopic: p.waTopic || lower,
    glance: [
      { icon: p.icon, label: 'What it is', value: p.glanceWhat },
      { icon: 'UsersThree', label: 'Who it is for', value: p.audience },
      { icon: 'Package', label: 'What you get', value: cap(`${getTitles.slice(0, -1).join(', ')} and ${getTitles.at(-1)}`) },
      { icon: 'Globe', label: 'Where we work', value: p.whereWeWork || 'From Jaipur, for clients across India and abroad, fully online' },
      { icon: 'WhatsappLogo', label: 'How to start', value: 'Send your enquiry on WhatsApp' },
    ],
    portfolio: {
      t: p.portfolioT || [p.name, 'Portfolio', ''],
      sub: p.portfolioSub || `Examples of the ${lower.replace(/^an? /, '')} work we deliver for businesses in India and abroad.`,
      items: portfolioItems(p),
    },
    about: { sub: `What ${lower} does for your business, and how we deliver it.`, ...p.about },
    industries: {
      t: [`${p.name} for`, 'Every Industry', ''],
      sub: p.industriesSub,
      note: INDUSTRY_NOTE,
      ...p.industries,
    },
    pricePages: own?.pricePages,
    caseStudy: own?.caseStudy ? { ...own.caseStudy, to: `/case-studies/${own.caseStudy.slug}/`, label: 'Read the case study' } : p.caseStudy,
    why: p.unique ? null : {
      t: ['Why Choose', 'Coding Media', `for ${p.whyFor || p.name}`],
      sub: 'What you can expect when you work with us.',
      items: [...COMMON_WHY, p.whyExtra || o.whyExtra || WHY_EXTRA[cat]],
    },
    // label: the service in plain words for sentence headings ("SEO",
    // "Website Development"); labelIn adds the place ("Website Development
    // in Morbi"). Page names such as "Website Development Company in Morbi"
    // break these sentences, so local pages set both.
    steps: { t: [`How Our ${p.label || p.name}`, 'Process', 'Works'], sub: steps.sub, items: steps.items },
    get: { t: p.labelIn ? ["What's Included in", p.labelIn, ''] : ["What's Included in Our", p.name, ''], ...p.get },
    cost: {
      t: p.costT || ['How Much Does', p.labelIn || p.label || p.name, 'Cost?'],
      sub: p.costSub || `What changes the price of ${lower}, and how we quote.`,
      paras: [
        p.costLead,
        !p.unique && 'Tell us what you need on WhatsApp and we will send a clear quote before any work starts, wherever you are.',
        `When you compare quotes, check what each one includes. Ours covers ${p.costIncludes}.`,
      ].filter(Boolean),
      factors: p.factors,
    },
    faq: {
      t: [p.name, 'FAQs', ''],
      sub: 'Straight answers to what clients ask us before they start.',
      items: p.unique ? [...p.faq] : [...p.faq, ...catFaq(cat, lower, p.faq).map(ownAnswer), abroadFaq(p.faqName || p.name)],
    },
    related: { t: ['Related', 'Services', ''], sub: RELATED_SUB[cat], items: p.related },
    cta: {
      title: `Start Your ${p.label || p.name} Project`,
      text: p.ctaText || CTA[cat].text,
      points: [{ icon: 'Clock', label: 'Reply within a few hours' }, CTA[cat].extra, { icon: 'MapPin', label: 'India and worldwide' }],
    },
  }
}
