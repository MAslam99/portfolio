import puppeteer from 'puppeteer-core'
import { readFileSync, existsSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const photoPath = resolve(root, 'src/assets/aslam-face.png')
const outPath = resolve(root, 'public/Muhammad-Aslam-CV.pdf')
mkdirSync(resolve(root, 'public'), { recursive: true })

const photo = existsSync(photoPath)
  ? `data:image/png;base64,${readFileSync(photoPath).toString('base64')}`
  : ''

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body {
    margin: 0; font-family: "Inter", Arial, sans-serif; color: #17202f;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
    font-size: 10.2px; line-height: 1.55;
  }
  .page { width: 210mm; min-height: 297mm; padding: 0; background: #fff; position: relative; }
  .band {
    background: linear-gradient(120deg, #0a1a33 0%, #0d2a54 55%, #0f4c96 100%);
    color: #fff; padding: 18mm 16mm 12mm; display: flex; gap: 10mm; align-items: center;
  }
  .band .who { flex: 1; }
  .band h1 { margin: 0; font-size: 30px; letter-spacing: -0.03em; line-height: 1.05; font-weight: 800; }
  .band .role { margin-top: 4px; font-size: 13.5px; color: #9fc9ff; font-weight: 600; letter-spacing: 0.01em; }
  .band .contact { margin-top: 10px; display: flex; flex-wrap: wrap; gap: 5px 16px; font-size: 9.6px; color: #dbe8fa; }
  .band .contact b { color: #fff; font-weight: 600; }
  .photo {
    width: 30mm; height: 36mm; border-radius: 4mm; overflow: hidden; flex: none;
    background: linear-gradient(160deg, #4d9bff, #17489c);
    border: 1.2mm solid rgba(255,255,255,.85);
  }
  .photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; }
  .body { padding: 9mm 16mm 24mm; }
  .sec { margin-bottom: 6.2mm; }
  .sec h2 {
    margin: 0 0 2.6mm; font-size: 10.5px; letter-spacing: 0.16em; text-transform: uppercase;
    color: #0a65fa; font-weight: 700; display: flex; align-items: center; gap: 3mm;
  }
  .sec h2::after { content: ""; flex: 1; height: 1px; background: #d9e4f4; }
  .summary { font-size: 10.1px; color: #3b4759; margin: 0; }
  .row { display: flex; justify-content: space-between; gap: 6mm; }
  .item { margin-bottom: 3.6mm; }
  .item:last-child { margin-bottom: 0; }
  .item .t { font-size: 11.2px; font-weight: 700; color: #101a2a; }
  .item .o { font-size: 10.2px; color: #0a65fa; font-weight: 600; }
  .item .d { font-size: 9.2px; color: #6c7a8e; white-space: nowrap; }
  .item ul { margin: 1.2mm 0 0; padding-left: 4.5mm; color: #3b4759; }
  .item li { margin-bottom: 0.7mm; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 2mm 8mm; }
  .kv { display: flex; gap: 2.5mm; align-items: baseline; font-size: 9.9px; color: #3b4759; }
  .kv b { color: #101a2a; font-weight: 600; min-width: 26mm; }
  .chips { display: flex; flex-wrap: wrap; gap: 1.6mm; }
  .chip {
    padding: 0.9mm 2.4mm; border-radius: 999px; background: #eef4fd; color: #14498f;
    border: 1px solid #d7e5f8; font-size: 9.1px; font-weight: 500;
  }
  .skill-row { display: flex; gap: 3mm; margin-bottom: 1.8mm; font-size: 9.9px; }
  .skill-row b { min-width: 30mm; color: #101a2a; font-weight: 600; }
  .skill-row span { color: #3b4759; }
  .foot {
    position: absolute; left: 16mm; right: 16mm; bottom: 7mm;
    border-top: 1px solid #e2eaf5; padding-top: 2mm;
    display: flex; justify-content: space-between; font-size: 8.2px; color: #8a97a9;
  }
  .cert { display: flex; justify-content: space-between; font-size: 9.8px; margin-bottom: 1.4mm; }
  .cert b { color: #101a2a; font-weight: 600; }
  .cert span { color: #6c7a8e; }
</style>
</head>
<body>
<div class="page">
  <div class="band">
    <div class="who">
      <h1>Muhammad Aslam</h1>
      <div class="role">Full Stack Developer &amp; AI Enthusiast</div>
      <div class="contact">
        <span><b>Email:</b> aslammushaikh@gmail.com</span>
        <span><b>Location:</b> Pakistan</span>
        <span><b>GitHub:</b> github.com/MAslam99</span>
        <span><b>LinkedIn:</b> linkedin.com/in/muhammadaslam99</span>
      </div>
    </div>
    ${photo ? `<div class="photo"><img src="${photo}" alt="" /></div>` : ''}
  </div>

  <div class="body">
    <div class="sec">
      <h2>Profile</h2>
      <p class="summary">
        Dedicated Full Stack Developer with a strong passion for technology, innovation and
        problem-solving. I build scalable, responsive web applications and secure APIs with
        React, Node.js and modern databases, and I am continuously exploring AI and the latest
        web technologies.
      </p>
    </div>

    <div class="sec">
      <h2>Experience</h2>
      <div class="item">
        <div class="row"><div class="t">Software Developer</div><div class="d">2023 – Present</div></div>
        <div class="o">Ishraq Innovation</div>
        <ul>
          <li>Build and maintain modern, responsive web applications for real-world clients.</li>
          <li>Design REST APIs with Node.js and Express and model data in MongoDB and MySQL.</li>
          <li>Collaborate on UI/UX, performance and accessibility improvements across products.</li>
        </ul>
      </div>
    </div>

    <div class="sec">
      <h2>Education</h2>
      <div class="item">
        <div class="row"><div class="t">BS Computer Science</div><div class="d">2021 – 2025</div></div>
        <div class="o">University of Larkano</div>
        <div style="font-size:9.6px;color:#3b4759;margin-top:.8mm">CGPA: 3.72 / 4.00</div>
      </div>
    </div>

    <div class="sec">
      <h2>Selected Projects</h2>
      <div class="item">
        <div class="row"><div class="t">University Admission Portal</div><div class="d">React · Node.js · MongoDB</div></div>
        <div style="color:#3b4759">Complete admission system for University of Larkano with a 7-step wizard, automated exam venue allocation and a modern dashboard.</div>
      </div>
      <div class="item">
        <div class="row"><div class="t">Blockchain Land Record</div><div class="d">Blockchain · Web</div></div>
        <div style="color:#3b4759">Tamper-proof land registry with transparent ownership records and an administrative dashboard.</div>
      </div>
      <div class="item">
        <div class="row"><div class="t">ThinkBoard · Live Chat App · E-Commerce Store</div><div class="d">Web Apps</div></div>
        <div style="color:#3b4759">Kanban workspace, real-time messaging platform and a full storefront with cart and checkout.</div>
      </div>
    </div>

    <div class="sec">
      <h2>Technical Skills</h2>
      <div class="skill-row"><b>Frontend</b><span>React, Next.js, TypeScript, HTML5, Tailwind CSS</span></div>
      <div class="skill-row"><b>Backend</b><span>Node.js, Express, Python, C#, REST APIs</span></div>
      <div class="skill-row"><b>Databases</b><span>MongoDB, MySQL, PostgreSQL</span></div>
      <div class="skill-row"><b>Tools</b><span>Git, GitHub, Docker, VS Code, Postman</span></div>
      <div class="skill-row"><b>Soft skills</b><span>Problem solving, team collaboration, communication, project management</span></div>
    </div>

    <div class="sec">
      <h2>Certifications</h2>
      <div class="cert"><b>Google AI Essentials</b><span>Google</span></div>
      <div class="cert"><b>Meta Front-End Developer</b><span>Meta</span></div>
      <div class="cert"><b>Machine Learning</b><span>Coursera</span></div>
    </div>

    <div class="sec" style="margin-bottom:0">
      <h2>Achievements &amp; Languages</h2>
      <div class="grid2">
        <div class="kv"><b>Achievements</b><span>5+ awards and recognitions</span></div>
        <div class="kv"><b>Languages</b><span>English, Urdu</span></div>
        <div class="kv"><b>Highlight</b><span>1st position — university project showcase</span></div>
        <div class="kv"><b>Availability</b><span>Open for work</span></div>
      </div>
    </div>
  </div>

  <div class="foot">
    <span>Muhammad Aslam — Curriculum Vitae</span>
    <span>aslammushaikh@gmail.com · github.com/MAslam99</span>
  </div>
</div>
</body>
</html>`

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--font-render-hinting=none'],
})
const page = await browser.newPage()
await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 })
await page.setContent(html, { waitUntil: 'networkidle0' })
mkdirSync(resolve(root, '.shots'), { recursive: true })
await page.screenshot({ path: resolve(root, '.shots/cv-preview.png'), fullPage: true })
await page.pdf({
  path: outPath,
  format: 'A4',
  printBackground: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
})
await browser.close()
console.log('wrote', outPath)
