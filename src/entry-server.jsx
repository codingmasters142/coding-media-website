import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

// Build-time only: scripts/prerender-head.mjs loads this through Vite and
// renders each page to HTML, so crawlers that do not run JavaScript (most AI
// crawlers) read the real page. prerenderToNodeStream waits for the lazy page
// chunks (see render below), so the full page is in the output.
// main.jsx then hydrates that HTML in the browser.
const app = (url) => (
  <StrictMode>
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  </StrictMode>
)

// prerenderToNodeStream waits for the lazy page chunks to load but writes big
// Suspense blocks out of line, to be swapped in by a script that crawlers do
// not run. So it only warms the chunks; renderToString then writes the whole
// page inline. If a chunk is still missing, the fallback shows, so retry.
export async function render(url) {
  for (let i = 0; i < 4; i += 1) {
    const { prelude } = await prerenderToNodeStream(app(url))
    for await (const chunk of prelude) void chunk
    const html = renderToString(app(url))
    if (!html.includes('class="page-loading"')) return html
  }
  throw new Error(`entry-server: ${url} still shows the loading placeholder`)
}
