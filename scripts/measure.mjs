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
  const labels = Array.from(document.querySelectorAll('.frame-label')).map((l) => l.innerText.replace(/\n/g, ' '))
  const screens = Array.from(document.querySelectorAll('.frame-shell .screen'))
  return screens.map((s, i) => {
    const inner = s.firstElementChild
    let maxBottom = 0
    Array.from(s.querySelectorAll('*')).forEach((el) => {
      const r = el.getBoundingClientRect()
      const sr = s.getBoundingClientRect()
      const b = (r.bottom - sr.top) / (sr.height / s.offsetHeight)
      if (b > maxBottom) maxBottom = b
    })
    return { label: labels[i], h: s.offsetHeight, scroll: s.scrollHeight, maxBottom: Math.round(maxBottom) }
  })
})
console.log(JSON.stringify(data, null, 1))
await browser.close()
