import { chromium } from 'playwright-core';
import { spawn, spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const P = (...a) => path.join(DIR, ...a);
const opt = (k, d) => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : d; };
const LANG = opt('--lang', '');
const URL = 'file://' + P('index.html') + (LANG ? '?lang=' + LANG : '');
const FPS = 30, DUR = 68.9, TOTAL = Math.round(FPS * DUR);
const W = 1080, H = 1920;
const args = process.argv.slice(2);
const mode = args[0];

if (mode === 'mux') {
  const outFile = path.resolve(args[1] || P('new-year-fireworks-philippines.mp4'));
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', P('out', 'video_noaudio.mp4'), '-i', P('out', 'mix.wav'),
    '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-t', String(DUR), '-movflags', '+faststart', outFile], { stdio: 'inherit' });
  console.log(r.status === 0 ? `mux ok → ${outFile}` : 'mux failed');
  process.exit(r.status ?? 1);
}

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  page.on('console', m => { if (m.type() === 'error') console.error('[page]', m.text()); });
  page.on('pageerror', e => console.error('[pageerror]', e.message));
  await page.goto(URL);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  return page;
}

const browser = await chromium.launch({ args: ['--font-render-hinting=none', '--force-color-profile=srgb'] });
if (mode === 'stills') {
  const di = args.indexOf('--dir');
  const outDir = di > 0 ? path.resolve(DIR, args[di + 1]) : P('stills');
  const times = [];
  for (let i = 1; i < args.length; i++) {
    if (args[i].startsWith('--')) { i++; continue; }
    times.push(args[i]);
  }
  fs.mkdirSync(outDir, { recursive: true });
  const page = await openPage(browser);
  for (const ts of times) {
    const t0 = Date.now();
    await page.evaluate(t => window.render(t), parseFloat(ts));
    await page.screenshot({ path: path.join(outDir, `t_${ts}.png`) });
    console.log(`t=${ts}  ${Date.now() - t0} ms`);
  }
} else if (mode === 'video') {
  const workers = parseInt(args[1] || '2');
  fs.mkdirSync(P('out'), { recursive: true });
  const per = Math.ceil(TOTAL / workers);
  const t0 = Date.now();
  await Promise.all([...Array(workers)].map(async (_, w) => {
    const a = w * per, b = Math.min(TOTAL, a + per);
    const page = await openPage(browser);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '12', '-pix_fmt', 'yuv420p', P('out', `seg_${w}.mp4`)]);
    for (let f = a; f < b; f++) {
      await page.evaluate(t => window.render(t), f / FPS);
      const buf = await page.screenshot({ type: 'png' });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (w === 0 && (f - a) % 60 === 0) console.log(`w0 ${f - a}/${b - a}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
  }));
  fs.writeFileSync(P('out', 'list.txt'), [...Array(workers)].map((_, w) => `file 'seg_${w}.mp4'`).join('\n'));
  spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', P('out', 'list.txt'), '-c', 'copy', P('out', 'video_noaudio.mp4')], { stdio: 'inherit' });
  console.log('done', ((Date.now() - t0) / 1000).toFixed(0) + 's → out/video_noaudio.mp4');
}
await browser.close();
