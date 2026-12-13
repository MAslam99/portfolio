import puppeteer from 'puppeteer-core'
import { startServer } from './serve.mjs'

const srv = await startServer('dist', 4183)
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--hide-scrollbars', '--no-sandbox', '--force-color-profile=srgb'],
  defaultViewport: { width: 1600, height: 1000, deviceScaleFactor: 1 },
})
const page = await browser.newPage()
page.on('console', (m) => { if (m.type() === 'error') console.log('ERR', m.text()) })
await page.goto(srv.url + '/index.html', { waitUntil: 'networkidle0' })
await page.evaluate(async () => {
  await document.fonts.ready
  await Promise.all(Array.from(document.images).filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r })))
})
await new Promise((r) => setTimeout(r, 800))
const h = await page.evaluate(() => document.documentElement.scrollHeight)
console.log('page height', h)
await page.screenshot({ path: '../portfolio-site.png', clip: { x: 0, y: 0, width: 1600, height: Math.min(h, 9000) }, captureBeyondViewport: true })
console.log('saved site shot')
await browser.close()
srv.close()
