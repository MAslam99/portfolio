import puppeteer from 'puppeteer-core'
import { startServer } from './serve.mjs'

const W = Number(process.env.SHOT_W || 1440)
const OUT = process.env.SHOT_OUT || '../portfolio-site.png'

const srv = await startServer('dist', 4183)
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--hide-scrollbars', '--no-sandbox', '--force-color-profile=srgb'],
  defaultViewport: { width: W, height: 1000, deviceScaleFactor: 1 },
})
const page = await browser.newPage()
page.on('console', (m) => { if (m.type() === 'error') console.log('ERR', m.text()) })
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message))
await page.goto(srv.url + '/index.html', { waitUntil: 'networkidle0' })
await page.evaluate(async () => {
  await document.fonts.ready
  await Promise.all(Array.from(document.images).filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r })))
})
await new Promise((r) => setTimeout(r, 900))
const h = await page.evaluate(() => document.documentElement.scrollHeight)
console.log('page height', h)
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
console.log('horizontal overflow', overflow)
await page.screenshot({ path: OUT, clip: { x: 0, y: 0, width: W, height: Math.min(h, 12000) }, captureBeyondViewport: true })
console.log('saved', OUT)
await browser.close()
srv.close()
