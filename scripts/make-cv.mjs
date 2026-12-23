import puppeteer from 'puppeteer-core'
import { readFileSync, existsSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const outPath = resolve(root, 'public/Mohammad-Aslam-CV.pdf')
mkdirSync(resolve(root, 'public'), { recursive: true })

/* Computer Modern Serif (SIL OFL) — same typeface family as the
   Ashfaque-Ali-CV-Template, bundled under scripts/fonts so the PDF is
   reproducible offline. */
const fontDir = resolve(root, 'scripts/fonts')
const font = (file) => {
  const p = resolve(fontDir, file)
  if (!existsSync(p)) throw new Error(`Missing CV font: ${p}`)
  return `data:font/woff;base64,${readFileSync(p).toString('base64')}`
}

const fontFaces = `
  @font-face { font-family: 'CMU Serif'; src: url(${font('cmunrm.woff')}) format('woff'); font-weight: 400; font-style: normal; }
  @font-face { font-family: 'CMU Serif'; src: url(${font('cmunbx.woff')}) format('woff'); font-weight: 700; font-style: normal; }
  @font-face { font-family: 'CMU Serif'; src: url(${font('cmunti.woff')}) format('woff'); font-weight: 400; font-style: italic; }
  @font-face { font-family: 'CMU Serif'; src: url(${font('cmunbi.woff')}) format('woff'); font-weight: 700; font-style: italic; }
`

/* Small-caps section heading exactly like the template: first letter at
   12 pt, remaining capitals at 8.25 pt. */
const sc = (text) =>
  text
    .split(' ')
    .map((word) => `<span class="sc-word"><span class="sc-big">${word[0]}</span>${word.slice(1).toUpperCase()}</span>`)
    .join(' ')

const section = (title, body) => `
    <section class="sec">
      <h2 class="sec-head">${sc(title)}</h2>
      <div class="sec-body">${body}</div>
    </section>`

const education = `
      <div class="entry">
        <div class="row">
          <div class="t">Quaid-e-Awam University of Engineering, Science &amp; Technology (QUEST)</div>
          <div class="loc">Nawabshah, Sindh</div>
        </div>
        <div class="row">
          <div class="o">Bachelor of Science in Computer Science; 3rd Position (3.22 CGPA)</div>
          <div class="d">2022 – 2026</div>
        </div>
        <div class="note">Relevant coursework: Data Structures, Algorithms, Databases, Operating Systems, Software Engineering, AI/ML</div>
      </div>
      <div class="entry">
        <div class="row">
          <div class="t">Government Degree College Larkana</div>
          <div class="loc">Larkana, Sindh</div>
        </div>
        <div class="row">
          <div class="o">Intermediate (HSSC)</div>
          <div class="d">2020</div>
        </div>
      </div>`

const experience = `
      <div class="entry">
        <div class="row">
          <div class="t">Software Developer</div>
          <div class="loc">2023 – Present</div>
        </div>
        <div class="row">
          <div class="o">Ishraq Innovation</div>
        </div>
        <ul>
          <li>Build and maintain modern, responsive web applications for real-world clients.</li>
          <li>Design REST APIs with Node.js and Express and model data in MongoDB and MySQL.</li>
          <li>Collaborate on UI/UX, performance and accessibility improvements across products.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="row">
          <div class="t">Internship Program</div>
          <div class="loc">Jan 2026 – Feb 2026</div>
        </div>
        <div class="row">
          <div class="o">Inter Services Public Relations (ISPR)</div>
        </div>
        <ul>
          <li>Successfully completed the Inter Services Public Relations (ISPR) Internship Program (12 January – 20 February 2026).</li>
        </ul>
      </div>`

const projects = `
      <div class="entry">
        <div class="row">
          <div class="t">AI-Driven Distributed Smart Coach Service Management System <span class="pipe">|</span> <span class="tech">Final Year Project</span></div>
        </div>
        <ul class="plist">
          <li>Final-year project: an AI-driven, distributed platform digitising intercity bus booking, live GPS tracking, and fleet analytics across Pakistan.</li>
          <li>Developed AI ETA prediction (LSTM + Transformer) and Urdu/Roman-Urdu voice booking (Whisper + NLP).</li>
          <li>Contributed to data processing, feature engineering, model evaluation, and research documentation.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="row">
          <div class="t">Point of Sale Desktop Application <span class="pipe">|</span> <span class="tech">Point-of-Sale, Desktop</span></div>
        </div>
        <ul class="plist">
          <li>Desktop point-of-sale application for general-store billing, inventory management, and sales tracking.</li>
        </ul>
      </div>`

const skills = `
      <div class="skills">
        <div class="skill"><b>Languages:</b> JavaScript (ES6+), TypeScript, Python, C#, SQL, HTML/CSS</div>
        <div class="skill"><b>Frameworks:</b> React, Next.js, Node.js, Express, .NET, Tailwind CSS, Vite</div>
        <div class="skill"><b>Databases:</b> MongoDB, MySQL, PostgreSQL, Redis, SQLite</div>
        <div class="skill"><b>Libraries:</b> PyTorch, pandas, NumPy, Scikit-learn, Whisper, LangChain</div>
        <div class="skill"><b>Developer Tools:</b> Git, GitHub, Docker, Postman, VS Code, Figma, Linux</div>
      </div>`

const certifications = `
      <div class="entry">
        <div class="row">
          <div class="t">Google Cybersecurity Professional Certificate</div>
          <div class="loc">Nov 2024</div>
        </div>
        <div class="row">
          <div class="o">Google · Coursera (8-course professional certificate)</div>
        </div>
      </div>
      <div class="entry">
        <div class="row">
          <div class="t">Google AI Essentials</div>
          <div class="loc">Oct 2024</div>
        </div>
        <div class="row">
          <div class="o">Google · Coursera (online course)</div>
        </div>
      </div>
      <div class="entry">
        <div class="row">
          <div class="t">Certificate of Academic Excellence — 3rd Position</div>
          <div class="loc">Nov 2026</div>
        </div>
        <div class="row">
          <div class="o">Quaid-e-Awam University (QUEST), 16th Convocation</div>
        </div>
      </div>`

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Mohammad Aslam - CV</title>
<style>
${fontFaces}
  @page { size: 8.5in 11in; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: #fff; }
  body {
    font-family: 'CMU Serif', 'Latin Modern Roman', 'Times New Roman', serif;
    color: #000;
    font-size: 9.96pt;
    line-height: 1.43;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page { width: 8.5in; min-height: 11in; padding: 0 36pt; background: #fff; }

  /* ---------- header ---------- */
  .name {
    font-weight: 700;
    font-size: 24.8pt;
    line-height: 1;
    text-align: center;
    padding-top: 34pt;
  }
  .contact {
    text-align: center;
    font-size: 9.96pt;
    line-height: 1.2;
    margin-top: 0.1pt;
    white-space: nowrap;
  }
  .contact .sep { padding: 0 2.6pt; }
  .contact a {
    color: #000;
    text-decoration: underline;
    text-decoration-thickness: 0.55pt;
    text-underline-offset: 2pt;
  }

  /* ---------- sections ---------- */
  .sec { margin-top: 10.4pt; }
  .sec-head {
    font-size: 8.25pt;
    font-weight: 400;
    line-height: 1;
    padding-bottom: 2.95pt;
    border-bottom: 0.9pt solid #000;
    display: flex;
    align-items: baseline;
    column-gap: 2.2pt;
  }
  .sc-big { font-size: 11.95pt; }
  .sec-body { padding: 0 5.4pt 0 10.8pt; }

  .entry { margin-top: 4.35pt; }
  .row { display: flex; align-items: baseline; justify-content: space-between; gap: 4pt; }
  .t { font-weight: 700; font-size: 10.9pt; line-height: 1.18; }
  .loc { font-size: 9.96pt; white-space: nowrap; }
  .o { font-style: italic; font-size: 9.96pt; line-height: 1.45; }
  .d { font-style: italic; font-size: 9.96pt; white-space: nowrap; }
  .note { font-style: italic; font-size: 9.19pt; line-height: 1.5; }
  .pipe { font-weight: 400; font-size: 9.4pt; }
  .tech { font-style: italic; font-weight: 400; font-size: 9.6pt; }

  ul { list-style: none; margin: 0; padding: 0; }
  .plist { margin-top: 2.2pt; }
  li {
    position: relative;
    padding-left: 24pt;
    font-size: 9.96pt;
    line-height: 14.25pt;
  }
  li::before {
    content: "•";
    position: absolute;
    left: 12pt;
    top: 0;
  }

  .skills { margin-top: 0; }
  .skill { font-size: 9.96pt; line-height: 12.75pt; }
  .skill b { font-weight: 700; }
</style>
</head>
<body>
<div class="page">
  <div class="name">Mohammad Aslam</div>
  <div class="contact">
    <a href="mailto:aslammushaikh@gmail.com">aslammushaikh@gmail.com</a><span class="sep">|</span><a href="https://www.linkedin.com/in/mohammad-aslam-shaikh">linkedin.com/in/mohammad-aslam-shaikh</a><span class="sep">|</span><a href="https://github.com/MAslam99">github.com/MAslam99</a>
  </div>
${section('Education', education)}
${section('Experience', experience)}
${section('Projects', projects)}
${section('Technical Skills', skills)}
${section('Certifications', certifications)}
</div>
</body>
</html>`

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--font-render-hinting=none'],
})
const page = await browser.newPage()
await page.setViewport({ width: 816, height: 1056, deviceScaleFactor: 2 })
await page.setContent(html, { waitUntil: 'networkidle0' })
await page.evaluate(() => document.fonts.ready)
mkdirSync(resolve(root, '.shots'), { recursive: true })
await page.screenshot({ path: resolve(root, '.shots/cv-preview.png'), fullPage: true })
await page.pdf({
  path: outPath,
  format: 'Letter',
  printBackground: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
})
await browser.close()
console.log('wrote', outPath)
