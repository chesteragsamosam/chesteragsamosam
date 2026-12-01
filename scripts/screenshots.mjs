// Captures desktop and mobile screenshots of the portfolio projects into
// public/projects/<slug>-desktop.jpg and public/projects/<slug>-mobile.jpg.
//
// Usage: pnpm run screenshots [slug ...]
// Local-only projects (ai-agents, palworld-query, the news site) must be
// running first; set their URLs with SHOT_<SLUG>_URL, e.g.
//   SHOT_AI_AGENTS_URL=http://localhost:3000 pnpm run screenshots ai-agents
import { mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Playwright is resolved from the global install so it is not a project dependency.
const require = createRequire(import.meta.url)
const { chromium, devices } = require('playwright')

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'projects')

const targets = [
  { slug: 'caissa', url: 'https://caissaits.com/' },
  { slug: 'thankz', url: 'https://thankz.com/' },
  {
    slug: 'chess-pair-manager',
    url: 'https://chess-pair-manager.chesteragsamosam.workers.dev/',
    // Close the "Ready to work offline" toast so it does not cover the page.
    prepare: page => page.getByRole('button', { name: 'Dismiss' }).click({ timeout: 3000 }).catch(() => {}),
  },
  { slug: 'rezumind', url: 'https://rezumind.vercel.app/' },
  {
    // Private app: set SHOT_SCHEDULER_URL to capture it.
    slug: 'scheduler',
    // Hide the owner's name shown under the page title.
    prepare: page => page.evaluate(() => {
      for (const el of document.querySelectorAll('p')) {
        if (/agsamosam/i.test(el.textContent || '')) el.style.visibility = 'hidden'
      }
    }),
  },
  { slug: 'news', url: 'http://localhost:5173/', local: true },
  { slug: 'ai-agents', url: 'http://localhost:3000/', local: true },
  { slug: 'palworld-query', url: 'http://localhost:3000/', local: true },
]

function urlFor(target) {
  const key = `SHOT_${target.slug.toUpperCase().replace(/-/g, '_')}_URL`
  return process.env[key] || target.url
}

async function capture(browser, target, variant) {
  const options = variant === 'mobile'
    ? { ...devices['iPhone 14'], deviceScaleFactor: 2 }
    : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }
  const context = await browser.newContext({ ...options, colorScheme: 'dark' })
  const page = await context.newPage()
  await page.goto(urlFor(target), { waitUntil: 'networkidle', timeout: 60_000 }).catch(() => {})
  // Let entrance animations and lazy content settle.
  await page.waitForTimeout(2500)
  if (target.prepare) {
    await target.prepare(page)
    await page.waitForTimeout(500)
  }
  const file = path.join(outDir, `${target.slug}-${variant}.jpg`)
  await page.screenshot({ path: file, type: 'jpeg', quality: 80 })
  await context.close()
  console.log(`saved ${path.relative(root, file)}`)
}

const only = process.argv.slice(2)
const selected = (only.length ? targets.filter(t => only.includes(t.slug)) : targets.filter(t => !t.local))
  .filter(t => urlFor(t))

await mkdir(outDir, { recursive: true })
const browser = await chromium.launch()
for (const target of selected) {
  await capture(browser, target, 'desktop')
  await capture(browser, target, 'mobile')
}
await browser.close()
