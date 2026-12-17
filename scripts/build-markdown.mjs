// Runs last in `npm run build`, after prerender-head.mjs (7 Dec 2026).
// Writes an index.md next to every prerendered dist/**/index.html: the page's
// <main> content as plain Markdown (headings, paragraphs, lists, links,
// tables), with the title and canonical URL on top. public/.htaccess serves
// it in place of the HTML when a request sends "Accept: text/markdown", so AI
// agents can read a page without the markup. Browsers never ask for it.
// No dependencies: a small tag tokenizer is enough for our own prerendered
// HTML, which has no inline scripts inside <main>.
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const DIST = fileURLToPath(new URL('../dist/', import.meta.url))
const SITE = 'https://codingmedia.in'

const SKIP = new Set(['script', 'style', 'svg', 'noscript', 'template', 'button', 'select', 'textarea', 'form', 'iframe'])
const BLOCK = new Set(['p', 'div', 'section', 'article', 'header', 'footer', 'aside', 'figure', 'figcaption', 'ul', 'ol', 'dl', 'table', 'blockquote', 'nav', 'details', 'summary', 'address'])
const VOID = new Set(['br', 'img', 'input', 'hr', 'meta', 'link', 'source', 'wbr'])

const ENTITY = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…', middot: '·', rarr: '→', copy: '©', reg: '®', trade: '™', times: '×' }
const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10))
    return ENTITY[e.toLowerCase()] ?? m
  })
const attr = (attrs, name) => decode(attrs.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1] ?? '')
const absolute = (href) => (href.startsWith('/') && !href.startsWith('//') ? SITE + href : href)

function toMarkdown(html) {
  let out = ''
  let skip = 0 // depth inside a skipped element (forms, svg, buttons...)
  let hidden = 0 // depth inside aria-hidden="true"
  const stack = [] // open tags, so a close tag undoes the right counters
  const links = [] // { start, href }
  const lists = [] // { type: 'ul' | 'ol', n }
  const tagRe = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>|([^<]+)/g
  let m
  while ((m = tagRe.exec(html))) {
    if (m[0].startsWith('<!--')) continue
    const [, close, rawTag, attrs = '', selfClose, text] = m
    if (text !== undefined) {
      if (!skip && !hidden) out += decode(text).replace(/\s+/g, ' ')
      continue
    }
    const tag = rawTag.toLowerCase()
    if (!close) {
      const isVoid = VOID.has(tag) || selfClose === '/'
      if (!isVoid) {
        // FAQ questions sit in <h3><button>: keep a button's text inside a heading
        const inHeading = stack.some((e) => /^h[1-6]$/.test(e.tag))
        const entry = { tag, skip: SKIP.has(tag) && !(tag === 'button' && inHeading), hidden: /\saria-hidden="true"/.test(attrs) }
        stack.push(entry)
        if (entry.skip) skip++
        if (entry.hidden) hidden++
      }
      if (skip || hidden) continue
      if (/^h[1-6]$/.test(tag)) out += `\n\n${'#'.repeat(+tag[1])} `
      else if (tag === 'li') {
        const l = lists[lists.length - 1]
        const indent = '  '.repeat(Math.max(lists.length - 1, 0))
        out += `\n${indent}${l && l.type === 'ol' ? `${++l.n}.` : '-'} `
      } else if (tag === 'ul' || tag === 'ol') {
        lists.push({ type: tag, n: 0 })
        out += '\n'
      } else if (tag === 'tr') out += '\n|'
      else if (tag === 'td' || tag === 'th') out += ' '
      else if (tag === 'br') out += '\n'
      else if (tag === 'strong' || tag === 'b') out += '**'
      else if (tag === 'a') {
        if (/\S$/.test(out)) out += ' ' // keep two links side by side apart
        links.push({ start: out.length, href: attr(attrs, 'href') })
      }
      else if (tag === 'dt') out += '\n\n**'
      else if (tag === 'dd') out += '\n'
      else if (BLOCK.has(tag)) out += '\n\n'
      continue
    }
    // Closing tag: pop back to its matching open tag.
    let idx = stack.length - 1
    while (idx >= 0 && stack[idx].tag !== tag) idx--
    if (idx < 0) continue
    const wasHidden = skip || hidden
    for (const p of stack.splice(idx)) {
      if (p.skip) skip--
      if (p.hidden) hidden--
    }
    if (wasHidden) continue
    if (/^h[1-6]$/.test(tag)) out += '\n\n'
    else if (tag === 'ul' || tag === 'ol') {
      lists.pop()
      out += '\n\n'
    } else if (tag === 'td' || tag === 'th') out += ' |'
    else if (tag === 'span' || tag === 'small') out += ' ' // label and value spans sit side by side
    else if (tag === 'strong' || tag === 'b' || tag === 'dt') out += '**'
    else if (tag === 'a') {
      const link = links.pop()
      if (!link) continue
      const inner = out.slice(link.start)
      const label = inner.trim().replace(/\s+/g, ' ')
      const href = absolute(link.href)
      if (!label || !href || href.startsWith('#') || href.startsWith('javascript:')) continue
      out = `${out.slice(0, link.start)}${inner.match(/^\s*/)[0]}[${label}](${href})`
    } else if (BLOCK.has(tag)) out += '\n\n'
  }
  return out
    .replace(/\*\*\s*\*\*/g, '')
    // A list item that holds a card (heading, text) leaves an empty bullet.
    .replace(/^[ \t]*(?:-|\d+\.)[ \t]*$/gm, '')
    .replace(/(\S) {2,}/g, '$1 ')
    .replace(/ +([.,;:!?)])/g, '$1')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+(?![-\d])/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name.startsWith('.')) continue
      yield* htmlFiles(full)
    } else if (entry.name === 'index.html') yield full
  }
}

let count = 0
for await (const file of htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8')
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i)?.[1]
  if (!main) continue
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim()
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? '').trim()
  const rel = relative(DIST, file).split(sep).slice(0, -1).join('/')
  const url = `${SITE}/${rel ? `${rel}/` : ''}`
  const head = [`> ${title}`, description && `> ${description}`, `> Source: ${url}`].filter(Boolean).join('\n>\n')
  await writeFile(join(file, '..', 'index.md'), `${head}\n\n${toMarkdown(main)}\n`)
  // Point agents at the Markdown copy (audit, 17 Dec 2026)
  const alt = `<link rel="alternate" type="text/markdown" href="/${rel ? `${rel}/` : ''}index.md" />`
  if (!html.includes('type="text/markdown"')) await writeFile(file, html.replace('</head>', `${alt}\n</head>`))
  count++
}
console.log(`build-markdown: wrote ${count} Markdown copies`)
