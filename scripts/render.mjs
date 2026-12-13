import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const V = 'C:/Users/ishfa/AppData/Local/Temp/opencode/video';
const FFMPEG = path.join(V, 'ffmpeg', 'bin', 'ffmpeg.exe');
const FPS = 30;
const TOTAL = JSON.parse(fs.readFileSync(path.join(V, 'timeline.json'), 'utf8')).total;
const OUT = path.join(V, 'out');
fs.mkdirSync(OUT, { recursive: true });

const mode = process.argv[2] || 'stills';
const stillsArg = process.argv[3] || '1.5,3,9,20,32,42,47,54,60,63';

/* ---------- static server ---------- */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};
const ROOT = path.resolve(V);
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const file = path.resolve(ROOT, '.' + (urlPath === '/' ? '/stage.html' : urlPath));
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { console.log('404', file); res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
console.log('server on', PORT);

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none'],
  defaultViewport: { width: 1080, height: 1920, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
page.on('console', (m) => { if (m.type() === 'error') console.log('PAGE:', m.text()); });
page.on('pageerror', (e) => console.log('PAGEERR:', e.message));
await page.goto(`http://127.0.0.1:${PORT}/stage.html`, { waitUntil: 'networkidle2', timeout: 120000 });
await page.waitForFunction('window.__ready === true', { timeout: 120000 });
console.log('stage ready');

if (mode === 'stills') {
  const times = stillsArg.split(',').map(Number);
  for (const t of times) {
    await page.evaluate((tt) => window.__seek(tt), t);
    await new Promise((r) => setTimeout(r, 120));
    const p = path.join(OUT, `still-${t.toFixed(2)}.png`);
    await page.screenshot({ path: p, type: 'png' });
    console.log('still', t, p);
  }
} else {
  const videoPath = path.join(OUT, 'video-silent.mp4');
  const ff = spawn(FFMPEG, [
    '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart', videoPath,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });

  const N = Math.ceil(TOTAL * FPS);
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    const t = i / FPS;
    await page.evaluate((tt) => window.__seek(tt), t);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92, optimizeForSpeed: true, captureBeyondViewport: false });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 150 === 0) {
      const el = (Date.now() - t0) / 1000;
      console.log(`frame ${i}/${N}  ${(i / el).toFixed(1)} fps  eta ${((N - i) / (i / el)).toFixed(0)}s`);
    }
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg ' + c)))));
  console.log('video written', videoPath);
}

await browser.close();
server.close();
