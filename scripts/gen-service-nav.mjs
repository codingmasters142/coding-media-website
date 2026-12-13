// Writes src/data/services/nav.json: the light list of service and blog
// routes (id, path, name, menu group) that the header, footer and router need
// on every page. The full service content (src/data/services/*.js) is then
// only downloaded on the service pages themselves. Runs before `vite` and
// `vite build` (package.json predev / build), so the list never goes stale.
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const OUT = new URL('../src/data/services/nav.json', import.meta.url)
// Location pages for each service id (from each location's related list), so
// service pages can link to them without loading all location data.
const LOC_OUT = new URL('../src/data/locationLinks.json', import.meta.url)
const server = await createServer({ logLevel: 'error', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } })
try {
  const reg = await server.ssrLoadModule('/src/data/services/index.js')
  const blog = await server.ssrLoadModule('/src/data/blog.js')
  const pick = (s) => ({
    id: s.id,
    path: s.path,
    name: s.name,
    ...(s.footerLabel && { footerLabel: s.footerLabel }),
    ...(s.menu === false && { menu: false }),
    ...(s.footerGroup && { footerGroup: s.footerGroup }),
  })
  const catalog = reg.serviceById('catalog-design')
  const nav = {
    services: [catalog, ...reg.ALL_SERVICES].map(pick),
    groups: reg.SERVICE_GROUPS.map((g) => ({ id: g.id, title: g.title, icon: g.icon, items: g.items.map((s) => s.id) })),
    blog: { catalogueCost: blog.catalogueCost.path, guides: blog.guidePosts.map((p) => p.path) },
  }
  const { LOCATION_PAGES } = await server.ssrLoadModule('/src/data/locations.js')
  const locLinks = {}
  for (const p of LOCATION_PAGES) {
    for (const id of p.related) {
      ;(locLinks[id] ||= []).push({ path: p.path, label: `${p.titleService || p.service} in ${p.city}`.replace(/^./, (c) => c.toUpperCase()) })
    }
  }
  const write = async (url, data, name) => {
    const json = `${JSON.stringify(data, null, 2)}\n`
    // Ignore CRLF from a Windows checkout, or every build marks the file changed
    const old = (await readFile(url, 'utf8').catch(() => '')).replace(/\r\n/g, '\n')
    if (old !== json) {
      await writeFile(url, json)
      console.log(`gen-service-nav: wrote ${name}`)
    }
  }
  await write(OUT, nav, 'src/data/services/nav.json')
  await write(LOC_OUT, locLinks, 'src/data/locationLinks.json')
} finally {
  await server.close()
}
