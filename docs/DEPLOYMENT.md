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

## How to deploy (Git, the normal way)

Hostinger pulls the `deploy` branch, which holds only the built site.

1. Commit the change on `main` and push it.
2. Run `npm run deploy`. It builds the site and replaces the `deploy` branch
   with the contents of `dist/` (one commit, `scripts/push-deploy.mjs`).
3. Hostinger publishes it (automatically if auto-deploy is on, or click
   Deploy in hPanel → Websites → codingmedia.in → Advanced → Git).

One-time setup in hPanel → Advanced → Git: repository
`codingmasters142/coding-media-website`, branch **`deploy`** (not `main`),
install path empty (`public_html`). Never point Hostinger at `main`: it would
publish the source code and the site goes blank.

## How to deploy by hand (if Git deployment is off)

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
`npm run build`. That is why it must use the `deploy` branch, never `main`.

## Live check, 6 Dec 2026

codingmedia.in served the repository source, not the build: the home page
loads `/src/main.jsx` (blank page), every inner page returns 404, and
`/CLAUDE.md` and `/package.json` are public. Fix: replace `public_html` with
the contents of `dist/` as above. Set up 6 Dec 2026: the `deploy` branch and
`npm run deploy`; Hostinger's Git branch must be switched from `main` to
`deploy`.

## Security rules on hosting (23 Dec 2026)

`public/.htaccess` sets a Content-Security-Policy and refuses PHP files.

- **Adding an outside service** (chat widget, Meta Pixel, YouTube or map embed):
  add its domain to the Content-Security-Policy line first, or the browser
  blocks it. Do not write `onclick=""` style handlers in HTML; the build stops.
- **Always deploy a build.** `npm run build` fills in the script hashes. An
  `.htaccess` copied straight from `public/` would block the script that loads
  the full styles.
- **Installing WordPress or any PHP app on codingmedia.in** will not work until
  the PHP rule is changed.
- After a deploy, check that the home page, contact form and Google Analytics
  work, and that `https://codingmedia.in/test.php` gives 403.
