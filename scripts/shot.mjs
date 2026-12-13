import puppeteer from 'puppeteer-core'
import { startServer } from './serve.mjs'

const W = Number(process.env.SHOT_W || 1536)
const H = Number(process.env.SHOT_H || 1024)
const SCALE = Number(process.env.SHOT_SCALE || 3)
const OUT = process.env.SHOT_OUT || '../portfolio-showcase.png'

const srv = await startServer('dist', 4181)

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: [
    '--hide-scrollbars',
    '--force-color-profile=srgb',
    '--font-render-hinting=none',
    '--disable-lcd-text',
    '--no-sandbox',
  ],
  defaultViewport: { width: W, height: H, deviceScaleFactor: SCALE },
})

const page = await browser.newPage()
page.on('pageerror', (e) => console.log('PAGE EXCEPTION:', e.message))

await page.goto(srv.url + '/showcase.html', { waitUntil: 'networkidle0', timeout: 180000 })
await page.evaluate(async () => {
  await document.fonts.ready
  await Promise.all(
    Array.from(document.images)
      .filter((i) => !i.complete)
      .map((i) => new Promise((res) => { i.onload = i.onerror = res })),
  )
})
await new Promise((r) => setTimeout(r, 1200))

const el = await page.$('#board')
if (!el) throw new Error('No #board element')
const box = await el.boundingBox()
console.log('board box:', JSON.stringify(box))

await page.screenshot({ path: OUT, clip: box, captureBeyondViewport: true })
console.log('saved', OUT)

await browser.close()
srv.close()
