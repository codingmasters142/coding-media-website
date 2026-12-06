import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/fonts.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import App from './App'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Built pages arrive with their HTML already in #root (scripts/prerender-head.mjs
// with src/entry-server.jsx), so React hydrates it. The dev server and pages
// without prerendered HTML start empty and render from scratch.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
