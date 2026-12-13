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
    const wrap = Array.from(s.children).filter((c) => !c.classList.contains('grain')).pop()
    const kids = Array.from(wrap.children)
    let max = 0
    kids.forEach((el) => {
      const r = el.getBoundingClientRect()
      const b = (r.bottom - sr.top) * k
      if (b > max) max = b
    })
    return {
      label: labels[i],
      screenH: s.offsetHeight,
      wrapH: Math.round(wrap.getBoundingClientRect().height * k),
      lastBottom: Math.round(max),
      slack: Math.round(s.offsetHeight - max),
      kids: kids.map((el) => Math.round(el.getBoundingClientRect().height * k)),
    }
  })
})
console.log(JSON.stringify(data, null, 1))
await browser.close()

