// Pushes the built site (the contents of dist/) to the `deploy` branch on
// GitHub. Hostinger's Git deployment for codingmedia.in pulls that branch into
// public_html, so only built files reach hosting (docs/DEPLOYMENT.md).
// Run with `npm run deploy`, which builds first. The deploy branch holds one
// commit and is replaced on every run, so it never grows.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const branch = 'deploy'

const git = (args, cwd) => execFileSync('git', args, { cwd, stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim()

if (!existsSync(join(dist, 'index.html'))) {
  console.error('push-deploy: dist/index.html is missing. Run npm run build first.')
  process.exit(1)
}
if (git(['status', '--porcelain'], root)) {
  console.error('push-deploy: commit your changes first, so the deploy matches a commit on main.')
  process.exit(1)
}

const remote = git(['remote', 'get-url', 'origin'], root)
const source = git(['rev-parse', '--short', 'HEAD'], root)
const name = git(['config', 'user.name'], root)
const email = git(['config', 'user.email'], root)

const work = mkdtempSync(join(tmpdir(), 'cm-deploy-'))
try {
  cpSync(dist, work, { recursive: true })
  // Build-time file only (read by prerender-head.mjs); not needed on hosting.
  rmSync(join(work, '.vite'), { recursive: true, force: true })
  git(['init', '-q', '-b', branch], work)
  git(['add', '-A'], work)
  git(['-c', `user.name=${name}`, '-c', `user.email=${email}`, 'commit', '-q', '-m', `Built site from main ${source}`], work)
  git(['push', '--force', remote, `${branch}:${branch}`], work)
  console.log(`push-deploy: pushed dist/ from main ${source} to the ${branch} branch`)
} finally {
  rmSync(work, { recursive: true, force: true })
}
