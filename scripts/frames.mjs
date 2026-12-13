import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
import { startServer } from './serve.mjs'

const OUTDIR = 'C:/Users/ishfa/Downloads/aslam-portfolio/.shots'
mkdirSync(OUTDIR, { recursive: true })

const srv = await startServer('dist', 4180)

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--hide-scrollbars', '--no-sandbox', '--force-color-profile=srgb'],
  defaultViewport: { width: 6400, height: 3660, deviceScaleFactor: 1 },
})
const page = await browser.newPage()
await page.goto(srv.url + '/showcase.html', { waitUntil: 'networkidle0' })
await page.evaluate(async () => {
  await document.fonts.ready
  await Promise.all(Array.from(document.images).filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r })))
})
await new Promise((r) => setTimeout(r, 600))

const boxes = await page.evaluate(() => Array.from(document.querySelectorAll('.frame-shell')).map((el) => {
  const r = el.getBoundingClientRect()
  return { x: r.x, y: r.y, width: r.width, height: r.height }
}))

for (let i = 0; i < boxes.length; i++) {
  await page.screenshot({ path: `${OUTDIR}/f${String(i + 1).padStart(2, '0')}.png`, clip: boxes[i], captureBeyondViewport: true })
}
console.log('captured', boxes.length)
await browser.close()
srv.close()
