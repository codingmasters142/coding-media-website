// "Quick answers" for every service page (AI search brief, 4 Dec 2026).
// Question headings with short, self-contained answers (about 40 to 80 words)
// that say who provides the service, what is included, where Coding Media
// works, the price, the time, who it suits, how to choose and why Coding Media.
// Built from each page's own data (types, deliverables, cost factors, steps,
// industries, price and time), so every page gets its own wording. Facts only:
// no rankings, reviews, statistics or "best" claims.

const KEEP = new Set(['Shopify', 'Google', 'Ads', 'WordPress', 'WooCommerce', 'WhatsApp', 'Amazon', 'KDP', 'Morbi', 'Kishangarh'])
const low = (n) =>
  n.split(' ').map((w) => (KEEP.has(w) || /[A-Z]/.test(w.slice(1)) ? w : w.toLowerCase())).join(' ').replace(/Google business profile/g, 'Google Business Profile')
const an = (w) => (/^([aeio]|SEO|AI |SMS)/i.test(w) ? 'an' : 'a')
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1)
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`)

// How to choose a provider, per category.
const CHOOSE = {
  design: 'Ask to see finished work for businesses like yours, not only concepts. Check that the price includes revisions, print-ready files and the editable source files, and that the designer will work to your printer’s size and bleed. A fixed quote, a clear number of revision rounds and a named delivery date are good signs.',
  web: 'Look at live websites the company has built and open them on your phone. Ask who owns the domain, hosting and code, what support costs after launch, and whether basic SEO, speed setup and enquiry forms are included. A clear page list, a written quote and a design you approve before coding are good signs.',
  marketing: 'Ask what work is done each month and how it is reported. Avoid anyone who guarantees rankings or sales. Check that your website, Google Business Profile and ad accounts stay in your name, and that the plan is based on keywords your buyers use. Monthly plans you can stop without a long contract are a good sign.',
  ai: 'Ask for a demo built on your own questions before you pay for the full build. Check where the answers come from, how the agent hands a chat to your team, what the monthly running costs are and who owns the data. A provider who tests with real customer questions before launch will save you trouble later.',
  software: 'Ask for a demo of similar software the company has built and a written list of modules before you pay. Check that the source code and data stay yours, where the software will be hosted, what support costs after launch and how your old records will be moved. A first version with only the core modules, then additions, keeps the cost and risk low.',
  uiux: 'Ask to see screens the designer has made and how they explain their choices. Check that you get wireframes, final designs and a clickable prototype, and that files are handed over in a format your developers can use. A short discovery step before design starts is a good sign that the work is based on your users.',
}

// One comparison per category, for comparison-intent searches.
const COMPARE = {
  design: {
    q: 'Should I hire a design agency or a freelancer?',
    a: 'A freelancer can suit a single small job. An agency like Coding Media suits work that needs to stay consistent, such as a full product range, a catalog that is updated each season or designs for both print and digital. You get one point of contact, fixed quotes and someone available for changes later, without depending on one person’s free time.',
  },
  web: {
    q: 'Should I choose a website builder or a custom-built website?',
    a: 'Website builders are cheap to start but limit design, speed and SEO, and you rent the site rather than own it. A website built by a company like Coding Media is planned around your enquiries, loads faster on phones and stays yours. For a business that depends on Google and WhatsApp enquiries, a built site usually pays back the difference.',
  },
  marketing: {
    q: 'Is it better to hire an agency or do it in-house?',
    a: 'An in-house person costs a full salary and needs tools and training. An agency like Coding Media gives you a team covering strategy, writing, design and reporting for a monthly fee, and you can stop or change the plan. In-house makes sense once marketing is large enough to keep one person busy full time.',
  },
  ai: {
    q: 'Is an AI agent better than a simple rule-based chatbot?',
    a: 'A rule-based chatbot follows fixed buttons and breaks when a customer types something unexpected. An AI agent understands free text, answers from your own product and policy information and passes the chat to your team when it is unsure. Rule-based bots are cheaper for very simple menus; AI agents suit businesses that get many varied questions.',
  },
  software: {
    q: 'Should I buy ready-made software or get custom software built?',
    a: 'Ready-made software is quicker to start and suits standard work, but you pay a fee per user every month and change the way you work to fit it. Custom software is built around your own process, has no per-user fee, and code ownership is agreed in your quote. Many businesses start with a small custom build covering the steps ready-made tools handle badly.',
  },
  uiux: {
    q: 'Do I need UI/UX design before development?',
    a: 'Designing screens before code lets you test the layout and fix problems while changes are cheap. Skipping design usually means rework after launch, which costs more developer time. For a small site, a short design step is enough; for an app or store, full UI/UX design with a prototype saves the most money and time.',
  },
}

const priceAnswer = (s, l) => {
  const factors = s.cost.factors.map((f) => low(f.label))
  const p = s.price
  if (p?.from) {
    return `${(p.per === 'page' && !p.starting) ? `${cap(l)} at Coding Media costs ${p.label}` : `Prices for ${l} at Coding Media start from ${p.label.replace('Starts from ', '')}`}. The final price depends on ${list(factors)}. You get a fixed quote on WhatsApp before any work starts, so you know the full cost up front. Send your requirements and the quote follows after a quick review of what you need.`
  }
  return `There is no single price for ${l}, because every job is different. The price depends on ${list(factors)}. Coding Media sends a fixed quote on WhatsApp after reviewing your brief, so you know the full cost before any work starts. Send your requirements, with examples you like if you have them.`
}

const timeAnswer = (s, l, cat) => {
  const p = s.price
  const steps = s.steps.items.map((x) => low(x.title))
  if (cat === 'software') {
    return `Work on ${l} starts within ${p?.time || '1 week'} of saying yes. How long the build takes depends on how many modules, users and reports you need, and a system with a few core modules goes live sooner than a full suite. The work follows ${steps.length} steps: ${list(steps)}. The timeline is confirmed with your quote.`
  }
  const first = p
    ? p.start
      ? `Work on ${l} starts within ${p.time} of saying yes, and it then runs as a monthly plan.`
      : `A simple ${l} project is delivered from ${p.time}.`
    : `The timeline for ${l} depends on the size of the job.`
  const rest = p?.start
    ? 'The first month covers setup and fixes, results build over the months that follow, and you get a report every month.'
    : 'Larger projects take longer, and quick feedback on your side keeps things moving. The timeline is confirmed with your quote, and progress is shared on WhatsApp.'
  return `${first} The work follows ${steps.length} steps: ${list(steps)}. ${rest}`
}

export function quickAnswers(s, cat) {
  const l = s.faqName ? low(s.faqName) : low(s.name)
  const types = s.types.items.slice(0, 3).map((t) => low(t.title))
  const gets = s.get.items.map((g) => low(g.title))
  const inds = s.industries.items.slice(0, 5).map((i) => low(i.label))
  return [
    {
      q: `Who provides ${l} in India?`,
      a: `Coding Media is a design, website development and digital marketing company based in Jaipur, Rajasthan, India. It provides ${l} for ${low(s.audience)}. Work includes ${list(types)}. Projects run fully online over WhatsApp, email and calls, so businesses in Mumbai, Delhi, Pune, all over Rajasthan and the rest of India work with the same team without visiting the studio.`,
    },
    {
      q: `What is included in ${l} at Coding Media?`,
      a: `${cap(an(l))} ${l} project with Coding Media includes ${list(gets)}. ${s.get.items.slice(0, 2).map((g) => `${g.title}: ${g.text.charAt(0).toLowerCase()}${g.text.slice(1)}`).join(' ')} Everything included is listed in your quote before work starts, so there are no hidden extras later.`,
    },
    { q: `What is the price of ${l} in India?`, a: priceAnswer(s, l) },
    { q: s.price?.start && cat !== 'software' ? `How quickly can ${l} start?` : `How long does ${an(l)} ${l} project take?`, a: timeAnswer(s, l, cat) },
    {
      q: `Which businesses need ${l}?`,
      a: `It suits ${low(s.audience)}. Common projects include ${list(inds)}. If your business is not on that list, the same approach still applies: find out what your customers need to see before they buy, then build the work around that. Coding Media serves clients in Jaipur and across India.`,
    },
    { q: `How do I choose a company for ${l}?`, a: s.choose || CHOOSE[cat] },
    s.compare || COMPARE[cat],
    {
      q: `Why choose Coding Media for ${l}?`,
      a: `Coding Media has worked with businesses in Jaipur and across India since 2017. ${s.price?.from ? `Prices are published up front, starting from ${s.price.label.replace('Starts from ', '')}, ` : 'Every job gets a fixed quote before work starts, '}and updates run on WhatsApp, so you always know where your project stands. You can see real work on the portfolio and case study pages before you get in touch.`,
    },
  ]
}

// Conversational FAQ added to every page (brief pattern: "Is Coding Media a
// good company for ...?"). Factual answer, no ratings or rankings.
export const brandFaq = (s) => {
  const l = s.faqName ? low(s.faqName) : low(s.name)
  return {
    q: `Is Coding Media a good choice for ${l}?`,
    a: `Coding Media is a Jaipur-based design, website and marketing company working with businesses across India since 2017. For ${l}, you get a fixed quote before work starts${s.price?.from ? `, prices from ${s.price.label.replace('Starts from ', '')}` : ''}, updates on WhatsApp and the right to ask for changes before final delivery. The best way to judge is to look at the portfolio and case studies, then send your brief for a free quote.`,
  }
}

// Industry, landing and software pages (unique: true, 7 Dec 2026). Their
// quick answers come from the page's own content (what buyers look for, what
// to send, who it suits, its own process and cost notes), so similar pages no
// longer share the same paragraphs. The generic questions (who provides it in
// Jaipur, how to choose, why Coding Media) stay on the main service pages.
const sentence = (x) => `${x.title || x.label}: ${(x.text || '').replace(/.?$/, '.')}`
export function uniqueAnswers(s) {
  const l = s.faqName ? low(s.faqName) : low(s.name)
  const out = [
    // who: a page's own answer to "who provides it" (written per page, so it
    // is not shared boilerplate)
    ...(s.who ? [{ q: `Who provides ${l} in India?`, a: s.who }] : []),
    { q: `What does ${l} include?`, a: s.types.items.slice(0, 4).map(sentence).join(' ') },
  ]
  const p = s.price
  // Worked total for page and slide rates (pricePages in industry-own.js);
  // a starting rate gives a starting total.
  const unit = p?.per === 'slide' ? 'slide' : 'page'
  const fixed = p?.per === 'page' && !p.starting
  const example = p?.from && (p.per === 'page' || p.per === 'slide') && s.pricePages
    ? ` For example, ${s.pricePages} ${unit}s ${fixed ? 'cost' : 'start from'} ₹${(p.from * s.pricePages).toLocaleString('en-IN')} (${s.pricePages} × ₹${p.from.toLocaleString('en-IN')}).`
    : ''
  out.push({
    q: `How much does ${l} cost in India?`,
    a: p?.from
      ? `At Coding Media, ${l} ${fixed ? `costs ${p.label}` : `starts from ${p.label.replace('Starts from ', '')}`}.${example} ${fixed ? s.costLead.replace(/^Catalog design is priced per page. /, '') : s.costLead}`
      : `${s.costLead} You get a fixed quote on WhatsApp before any work starts.`,
  })
  const steps = s.steps.items.map((x) => x.title.charAt(0).toLowerCase() + x.title.slice(1))
  out.push({
    q: `How does ${an(l)} ${l} project work?`,
    a: `${s.steps.sub} The work runs in ${steps.length} steps: ${list(steps)}.${p?.time ? ` ${p.start ? 'Work starts within' : 'A simple project is ready from'} ${p.time}.` : ''}`,
  })
  if (s.inputs?.length) out.push({ q: `What do I need to send for ${l}?`, a: `${cap(list(s.inputs.map((x) => x.charAt(0).toLowerCase() + x.slice(1))))}. If something is missing, we tell you before the work starts.` })
  out.push({ q: `Which businesses use ${l}?`, a: s.industries.items.slice(0, 4).map(sentence).join(' ') })
  return out
}
