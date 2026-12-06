# Deployment: what goes to GitHub and what goes to hosting

Hosting: Hostinger (hPanel), Apache, `public_html` for codingmedia.in.
Checked 6 Dec 2026.

## The one rule

**Only the contents of `dist/` go to hosting.** `dist/` is made by
`npm run build`. The browser cannot run the source files (`src/*.jsx`), so
uploading the GitHub repository as it is gives a blank page.

## What goes where

| File or folder | GitHub | Hosting (`public_html`) | Why |
|---|---|---|---|
| Contents of `dist/` (`index.html`, page folders, `assets/`, `brand/`, `fonts/`, `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `.htaccess`, favicons) | No (ignored, rebuilt) | **Yes, all of it**, straight into `public_html` (not into a `dist` subfolder) | This is the built website |
| `src/` | Yes | No | Source code; the build turns it into `dist/assets/` |
| `public/` | Yes | No (copied into `dist/` by the build) | Images, fonts, `.htaccess`, sitemap |
| `index.html` (project root) | Yes | No | Template; the built `dist/index.html` replaces it |
| `scripts/` | Yes | No | Build and icon scripts |
| `package.json`, `package-lock.json`, `vite.config.js`, `eslint.config.js` | Yes | No | Build settings |
| `node_modules/` | No | No | Installed with `npm install` |
| `docs/`, `CLAUDE.md`, `AGENTS.md`, `README.md` | Yes | **No** | Internal notes, including the hacked-URL list |
| `.claude/` (`launch.json`, `skills/`), `skills/` | Yes (not `settings.local.json`) | No | Claude Code settings and project skills |
| `.env`, `.env.local`, any `.env.*` | **No** | **No** | Secrets (API keys). Only `.env.example` is in Git |
| `.env.example` | Yes | No | Lists the setting names, no values |
| `.git/`, `.gitignore` | (Git itself) | No | Version control |
| Logs, caches, `*.zip`, editor and OS files | No | No | See `.gitignore` |

`.gitignore` holds the full list of files that never go to GitHub.

## How to deploy

1. `npm install` (first time only), then `npm run build`.
2. In hPanel, open File Manager for `public_html`.
3. Delete what is there now (back it up first if anything else lives there).
4. Upload everything **inside** `dist/`, including the hidden `.htaccess`. A
   quick way: zip the contents of `dist/`, upload the zip, extract it in
   `public_html`, then delete the zip.
5. Check `https://codingmedia.in/`, `/our-services/`, `/robots.txt`,
   `/sitemap.xml` and an unknown address (it should show the 404 page with a
   404 status).

Hostinger's Git deployment copies the repository as it is and does not run
`npm run build`, so it cannot deploy this project from `main` directly. If you
want Git deployment, the built files need their own branch (for example
`deploy`) that holds only the contents of `dist/`.

## Live check, 6 Dec 2026

codingmedia.in served the repository source, not the build: the home page
loads `/src/main.jsx` (blank page), every inner page returns 404, and
`/CLAUDE.md` and `/package.json` are public. Fix: replace `public_html` with
the contents of `dist/` as above.
