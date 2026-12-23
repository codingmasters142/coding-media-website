// Last build step (23 Dec 2026). Makes the built pages work under the strict
// Content-Security-Policy in public/.htaccess, which only runs scripts it can
// recognise. An injected <script> or onclick="" is refused by the browser.
//
// 1. Beasties loads the full stylesheets with onload="this.media='all'". The
//    policy refuses every inline handler, so that job moves to one small
//    script at the end of <head>.
// 2. The hash of every inline script goes into dist/.htaccess in place of
//    __INLINE_SCRIPT_HASHES__, so editing a snippet in index.html (such as the
//    Google Analytics one) never needs a manual hash update.
// The build stops if a page still has an inline event handler.
import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const DIST = fileURLToPath(new URL('../dist/', import.meta.url))
const HTACCESS = join(DIST, '.htaccess')
const PLACEHOLDER = '__INLINE_SCRIPT_HASHES__'
const ONLOAD = ` onload="this.media='all'"`
const SHOW_CSS =
  `<script>document.querySelectorAll('link[rel="stylesheet"][media="print"]').forEach(function(l){` +
  `function on(){l.media='all'}l.sheet?on():l.addEventListener('load',on)})</script>`

const files = (await readdir(DIST, { recursive: true })).filter((f) => f.endsWith('.html'))
const hashes = new Set()

for (const file of files) {
  const path = join(DIST, file)
  let html = await readFile(path, 'utf8')
  if (html.includes(ONLOAD)) {
    html = html.replaceAll(ONLOAD, '').replace('</head>', () => `${SHOW_CSS}</head>`)
    await writeFile(path, html)
  }
  const markup = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (_, attrs, code) => {
    // JSON-LD is data, not code, so the policy does not apply to it.
    if (!/\bsrc=/.test(attrs) && !/type="application\/ld\+json"/.test(attrs)) {
      hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`)
    }
    return ''
  })
  const handler = markup.match(/<[a-z][^<>]*\son[a-z]+="[^"]*"/i)
  if (handler) throw new Error(`secure-html: inline event handler in ${file}: ${handler[0].slice(0, 200)}`)
}

const htaccess = await readFile(HTACCESS, 'utf8')
if (!htaccess.includes(PLACEHOLDER)) throw new Error(`secure-html: ${PLACEHOLDER} not found in dist/.htaccess`)
await writeFile(HTACCESS, htaccess.replaceAll(PLACEHOLDER, [...hashes].join(' ')))
console.log(`secure-html: checked ${files.length} pages, ${hashes.size} inline scripts allowed by hash`)
