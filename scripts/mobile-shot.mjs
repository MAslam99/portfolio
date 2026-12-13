import puppeteer from 'puppeteer-core'
import { startServer } from './serve.mjs'

const W = Number(process.env.SHOT_W || 390)
const srv = await startServer('dist', 4185)
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--hide-scrollbars', '--no-sandbox', '--force-color-profile=srgb'],
  defaultViewport: { width: W, height: 900, deviceScaleFactor: 1 },
})
const page = await browser.newPage()
page.on('console', (m) => { if (m.type() === 'error') console.log('ERR', m.text()) })
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message))
await page.goto(srv.url + '/index.html', { waitUntil: 'networkidle0' })
await page.evaluate(async () => {
  await document.fonts.ready
  await Promise.all(Array.from(document.images).filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r })))
})
await new Promise((r) => setTimeout(r, 700))
const info = await page.evaluate(() => ({
  h: document.documentElement.scrollHeight,
  overflow: document.documentElement.scrollWidth - window.innerWidth,
}))
console.log(info)

const chunk = 3200
const parts = Math.ceil(info.h / chunk)
for (let i = 0; i < parts; i++) {
  const y = i * chunk
  const h = Math.min(chunk, info.h - y)
  await page.screenshot({ path: `../mobile-${i + 1}.png`, clip: { x: 0, y, width: W, height: h }, captureBeyondViewport: true })
}
console.log('saved', parts, 'parts')
await browser.close()
srv.close()
