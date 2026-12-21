// Render 1080x1920 JPEG frames from index.html using headless Chromium (Canvas2D, no GPU needed).
// usage: node render.mjs stills 1.2 5.0 ... [--dir stills]
//        node render.mjs video [workers] [outdir=frames]
import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
const FPS = 30, DUR = 65.3, TOTAL = 1958;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.css': 'text/css', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(DIR, p);
  if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL = `http://127.0.0.1:${server.address().port}/index.html`;
const args = process.argv.slice(2); const mode = args[0];
const browser = await chromium.launch({ args: ['--force-color-profile=srgb'] });
async function openPage() {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('[pageerror]', e.message));
  page.on('console', m => { if (m.type() === 'error') console.error('[page]', m.text()); });
  await page.goto(URL);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  return page;
}
if (mode === 'stills') {
  const di = args.indexOf('--dir');
  const outDir = di > 0 ? path.resolve(DIR, args[di + 1]) : path.join(DIR, 'stills');
  const times = args.slice(1).filter((a, i) => !(di > 0 && (i + 1 === di || i + 1 === di + 1)));
  fs.mkdirSync(outDir, { recursive: true });
  const page = await openPage();
  for (const ts of times) {
    const t0 = Date.now();
    const d = await page.evaluate(t => { window.renderFrame(Math.round(t * 30)); return document.getElementById('c').toDataURL('image/jpeg', 0.92); }, parseFloat(ts));
    fs.writeFileSync(path.join(outDir, `t_${ts}.jpg`), Buffer.from(d.split(',')[1], 'base64'));
    console.log(`t=${ts}  ${Date.now() - t0} ms`);
  }
} else if (mode === 'video') {
  const W = parseInt(args[1] || '2');
  const outDir = path.resolve(DIR, args[2] || 'frames');
  fs.mkdirSync(outDir, { recursive: true });
  const pages = await Promise.all([...Array(W)].map(() => openPage()));
  const per = Math.ceil(TOTAL / W);
  const t0 = Date.now();
  await Promise.all(pages.map(async (page, w) => {
    const a = w * per, b = Math.min(TOTAL, a + per);
    for (let f = a; f < b; f++) {
      const out = path.join(outDir, `f${String(f).padStart(4, '0')}.jpg`);
      if (process.env.RESUME && fs.existsSync(out)) continue;
      const d = await page.evaluate(f => { window.renderFrame(f); return document.getElementById('c').toDataURL('image/jpeg', 0.94); }, f);
      fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64'));
      if (w === 0 && (f - a) % 90 === 0) console.log(`w0 ${f - a}/${b - a} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
  }));
  console.log(`done ${TOTAL} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
await browser.close();
server.close();
