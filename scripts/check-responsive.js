// Responsiveness audit: loads the site at several viewport sizes and reports
// horizontal overflow (with offending elements), navbar state and mobile menu
// behavior. Run with the dev server up:  node scripts/check-responsive.js
import { chromium } from 'playwright'

const url = process.env.URL || 'http://localhost:5174'
const viewports = [
  { name: 'small-phone', width: 320, height: 640 },
  { name: 'phone', width: 390, height: 844 },
  { name: 'large-phone', width: 430, height: 932 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'tablet-landscape', width: 1024, height: 768 },
  { name: 'laptop', width: 1280, height: 800 },
  { name: 'desktop', width: 1440, height: 900 },
]

const browser = await chromium.launch({ headless: true, channel: 'msedge' })
const page = await browser.newPage()
const problems = []

page.on('pageerror', (err) => problems.push({ type: 'pageerror', detail: err.message }))

for (const vp of viewports) {
  await page.setViewportSize({ width: vp.width, height: vp.height })
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1800)

  const result = await page.evaluate(() => {
    const doc = document.documentElement
    const overflow = doc.scrollWidth - doc.clientWidth
    const offenders = []
    if (overflow > 1) {
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect()
        if (r.right > doc.clientWidth + 2 && r.width > 0) {
          const cs = getComputedStyle(el)
          if (cs.position === 'fixed') continue // navbar links can sit off-screen while hidden
          offenders.push(
            `${el.tagName.toLowerCase()}.${[...el.classList].join('.')} (right=${Math.round(r.right)}px, w=${Math.round(r.width)}px)`,
          )
        }
      }
    }
    const burger = document.querySelector('.navbar__burger')
    const links = document.querySelector('.navbar__links')
    return {
      overflow,
      offenders: [...new Set(offenders)].slice(0, 8),
      burgerVisible: !!burger && getComputedStyle(burger).display !== 'none',
      linksVisible: !!links && getComputedStyle(links).display !== 'none',
    }
  })

  let menu = null
  if (result.burgerVisible) {
    await page.click('.navbar__burger')
    await page.waitForTimeout(300)
    menu = await page.evaluate(() => {
      const links = document.querySelector('.navbar__links')
      return {
        open: links.classList.contains('is-open'),
        visible: getComputedStyle(links).display !== 'none',
        bodyLocked: document.body.style.overflow === 'hidden',
        lastLinkVisible: [...links.querySelectorAll('a')].at(-1)?.getBoundingClientRect().height > 0,
      }
    })
    await page.click('.navbar__burger')
    await page.waitForTimeout(200)
  }

  const flag = result.overflow > 1 ? '!! OVERFLOW' : 'ok'
  const menuFlag =
    menu && (!menu.open || !menu.visible || !menu.bodyLocked) ? '!! MENU ISSUE' : menu ? 'menu ok' : 'n/a'
  console.log(
    `${vp.name.padEnd(16)} ${String(vp.width).padStart(4)}px  ${flag.padEnd(13)} burger:${result.burgerVisible}  ${menuFlag}`,
  )
  if (result.offenders.length) {
    console.log('      offenders:')
    for (const o of result.offenders) console.log('        ' + o)
    problems.push({ vp: `${vp.name} (${vp.width}px)`, offenders: result.offenders })
  }
  if (menu && (!menu.open || !menu.visible || !menu.bodyLocked)) {
    problems.push({ vp: `${vp.name} (${vp.width}px)`, menu })
  }
}

await browser.close()
console.log(problems.length ? `\n${problems.length} problem(s) found` : '\nAll clean')
