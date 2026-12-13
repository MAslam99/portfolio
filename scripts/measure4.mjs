import puppeteer from 'puppeteer-core'
import { startServer } from './serve.mjs'

const srv = await startServer('dist', 4182)
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox'],
  defaultViewport: { width: 6400, height: 3660, deviceScaleFactor: 1 },
})
const page = await browser.newPage()
await page.goto(srv.url + '/showcase.html', { waitUntil: 'networkidle0' })
await page.evaluate(() => document.fonts.ready)

const data = await page.evaluate(() => {
  const out = []
  const screens = Array.from(document.querySelectorAll('.frame-shell .screen'))
  screens.forEach((s, i) => {
    const sr = s.getBoundingClientRect()
    const k = s.offsetHeight / sr.height
    const rel = (r) => ({ top: Math.round((r.top - sr.top) * k), bottom: Math.round((r.bottom - sr.top) * k), h: Math.round(r.height * k) })
    const wrap = Array.from(s.children).filter((c) => !c.classList.contains('grain')).pop()
    const kids = Array.from(wrap.children).map((el) => ({ c: (el.className || '').toString().slice(0, 22), ...rel(el.getBoundingClientRect()) }))
    out.push({ i: i + 1, screenH: s.offsetHeight, wrap: rel(wrap.getBoundingClientRect()), kids })
  })
  return out
})
console.log(JSON.stringify(data[5], null, 1))
console.log(JSON.stringify(data[8], null, 1))
await browser.close()
srv.close()
