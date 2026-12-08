// Checks every prerendered page in dist/ for the on-page items SEO audit tools
// report: lang, title and description length, one canonical, no noindex, no
// hreflang, one H1, no skipped heading levels, and JSON-LD that parses with
// the fields Google needs. Run after `npm run build`: `npm run check:seo`.
// Added 8 Dec 2026 after an audit tool reported 0 words on the live site.
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(process.argv[2] || 'dist')
const files = []
;(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f)
    if (fs.statSync(p).isDirectory()) walk(p)
    else if (f === 'index.html') files.push(p)
  }
})(root)

const issues = {}
const add = (msg, file) => (issues[msg] ??= new Set()).add(path.relative(root, file))

function checkLd(n, f) {
  if (Array.isArray(n)) return n.forEach((x) => checkLd(x, f))
  if (!n || typeof n !== 'object') return
  const t = [].concat(n['@type'] || [])
  if (t.includes('Offer') && n.price !== undefined) {
    if (Number.isNaN(Number(n.price))) add(`Offer price is not a number (${n.price})`, f)
    if (!n.priceCurrency) add('Offer price without priceCurrency', f)
  }
  if (t.includes('BreadcrumbList'))
    (n.itemListElement || []).forEach((li) => {
      if (!li.name || li.position == null) add('Breadcrumb item without name or position', f)
    })
  if (t.includes('FAQPage'))
    (n.mainEntity || []).forEach((q) => {
      if (!q.name || !q.acceptedAnswer?.text) add('FAQ question without name or answer', f)
    })
  if (t.includes('AggregateRating') || t.includes('Review')) add('Rating or review schema (not allowed for own ratings)', f)
  for (const [k, v] of Object.entries(n)) if (typeof v === 'string' && !v.trim()) add(`Empty schema property "${k}"`, f)
  Object.values(n).forEach((v) => checkLd(v, f))
}

for (const f of files) {
  const h = fs.readFileSync(f, 'utf8')
  if (!/<html lang="[^"]+"/.test(h)) add('Missing <html lang>', f)
  if (/<meta[^>]+noindex/i.test(h) && !f.includes('404')) add('noindex', f)
  if ((h.match(/rel="canonical"/g) || []).length !== 1) add('Not exactly one canonical', f)
  if (/hreflang=/.test(h)) add('hreflang present (site is single-language)', f)
  const title = h.match(/<title>([^<]*)<\/title>/)?.[1] || ''
  if (title.length < 25 || title.length > 70) add(`Title length ${title.length}`, f)
  const desc = h.match(/name="description" content="([^"]*)"/)?.[1] || ''
  if (desc.length < 70 || desc.length > 165) add(`Meta description length ${desc.length}`, f)
  const levels = [...h.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]))
  if (levels.filter((l) => l === 1).length !== 1) add('Not exactly one H1', f)
  levels.forEach((l, i) => i && l > levels[i - 1] + 1 && add(`Heading skips h${levels[i - 1]} to h${l}`, f))
  for (const m of h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      checkLd(JSON.parse(m[1]), f)
    } catch {
      add('JSON-LD does not parse', f)
    }
  }
}

const entries = Object.entries(issues)
console.log(`check-seo: ${files.length} pages checked, ${entries.length} kinds of issue`)
for (const [msg, set] of entries) console.log(`- ${msg}: ${set.size} page(s), e.g. ${[...set].slice(0, 3).join(', ')}`)
process.exitCode = entries.length ? 1 : 0
