import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // dist/.vite/manifest.json tells scripts/prerender-head.mjs which CSS files
  // each lazy page needs, so it can link them in that page's HTML.
  build: { manifest: true },
})
