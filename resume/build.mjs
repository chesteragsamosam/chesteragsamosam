// Renders resume/resume.html to the one-page PDF linked from the site.
// Run with `pnpm run resume`. Needs Playwright with Chromium available
// (e.g. `npx playwright install chromium` once on a fresh machine).
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
// createRequire also honours NODE_PATH, so a globally installed Playwright works.
const { chromium } = createRequire(import.meta.url)('playwright')
const source = join(here, 'resume.html')
const output = join(here, '..', 'public', 'Chester Agsamosam Resume.pdf')

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.goto(pathToFileURL(source).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: output, format: 'A4', printBackground: true, preferCSSPageSize: true })
  console.log(`Wrote ${output}`)
} finally {
  await browser.close()
}
