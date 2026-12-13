import puppeteer from 'puppeteer-core'

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--hide-scrollbars', '--no-sandbox'],
  defaultViewport: { width: 1600, height: 1000, deviceScaleFactor: 1 },
})
const page = await browser.newPage()
await page.goto('http://localhost:4173/showcase.html', { waitUntil: 'networkidle0' })
await page.evaluate(() => document.fonts.ready)

const data = await page.evaluate(() => {
  const labels = Array.from(document.querySelectorAll('.frame-label')).map((l) => l.innerText.split('\n')[0])
  const screens = Array.from(document.querySelectorAll('.frame-shell .screen'))
  return screens.map((s, i) => {
    const sr = s.getBoundingClientRect()
    const k = s.offsetHeight / sr.height
    let max = 0
    let worst = ''
    s.querySelectorAll('*').forEach((el) => {
      const cs = getComputedStyle(el)
      if (cs.position === 'absolute' || cs.position === 'fixed') return
      if (el.classList.contains('grain')) return
      const r = el.getBoundingClientRect()
      if (r.height === 0) return
      const b = (r.bottom - sr.top) * k
      if (b > max) { max = b; worst = (el.className || el.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) }
    })
    return { label: labels[i], h: s.offsetHeight, contentBottom: Math.round(max), worst }
  })
})
console.log(JSON.stringify(data, null, 1))
await browser.close()
