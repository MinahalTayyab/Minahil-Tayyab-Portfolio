// Captures a homepage screenshot for every project in src/data/portfolio.js
// and saves it to public/projects/<slug>.png (1280x800, matching the 16:10 cards).
//
// Usage:  node scripts/screenshots.js
// Re-run any time a live site changes. Uses your installed Edge/Chrome browser.

import { chromium } from 'playwright'
import { projects } from '../src/data/portfolio.js'
import { mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'projects')
mkdirSync(outDir, { recursive: true })

const slug = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const browser = await chromium.launch({
  headless: true,
  channel: 'msedge', // use the Edge already installed on this machine
})

for (const project of projects) {
  if (!project.liveUrl) continue
  const file = join(outDir, `${slug(project.title)}.png`)

  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  try {
    await page.goto(project.liveUrl, { waitUntil: 'domcontentloaded', timeout: 30000 })
    // Let lazy-loaded content and animations settle before capturing.
    await page.waitForTimeout(4000)
    // Hide scrollbars so they don't appear in the screenshot.
    await page.addStyleTag({
      content: 'html, body { scrollbar-width: none; } ::-webkit-scrollbar { display: none; }',
    })
    await page.screenshot({ path: file })
    console.log(`OK   ${project.title} -> projects/${slug(project.title)}.png`)
  } catch (err) {
    console.log(`FAIL ${project.title}: ${err.message.split('\n')[0]}`)
  } finally {
    await page.close()
  }
}

await browser.close()
console.log('Done.')
