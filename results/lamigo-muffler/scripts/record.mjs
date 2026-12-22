#!/usr/bin/env node
// Final film renderer for this codespace: explicit chromium headless shell + ffmpeg from tools/ffmpeg.
// usage: node record.mjs [--w 1280 --h 720 --fps 24 --out out/lamigo-muffler.silent.mp4 --from 0 --to 52.9]
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { dirname, resolve, relative } from 'node:path'
import { chromium } from '/home/codespace/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs'
import { serve } from '../../../tools/machine-skill/scripts/lib/serve.mjs'
const a = process.argv.slice(2)
const opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d }
const root = resolve('/workspaces/Ai-vids-skills')
const pagePath = 'results/lamigo-muffler/lamigo-muffler.html'
const W = Number(opt('--w', 1280)), H = Number(opt('--h', 720)), FPS = Number(opt('--fps', 24))
const OUT = resolve(opt('--out', '/workspaces/Ai-vids-skills/results/lamigo-muffler/out/lamigo-muffler.silent.mp4'))
const FROM = Number(opt('--from', 0)), TO = Number(opt('--to', -1)), SHOT = opt('--shot', 'main')
const FFMPEG = process.env.FFMPEG || '/workspaces/Ai-vids-skills/tools/ffmpeg/bin/ffmpeg'
mkdirSync(dirname(OUT), { recursive: true })
const srv = await serve(root, 0)
const browser = await chromium.launch({
  headless: true,
  executablePath: '/home/codespace/.cache/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
  args: ['--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'],
})
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 })
page.setDefaultTimeout(240000)
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message.split('\n')[0]))
const url = `${srv.url}/${relative(root, resolve(root, pagePath)).split('\\').join('/')}?film=1&shot=${SHOT}`
console.log('open', url)
await page.goto(url, { waitUntil: 'load', timeout: 180000 })
await page.waitForFunction(() => window.__film?.ready && window.__film.loaded(), null, { timeout: 180000, polling: 500 })
await page.evaluate(() => document.fonts.ready)
const LEN = await page.evaluate(() => window.__film.len)
const END = TO > 0 ? Math.min(TO, LEN) : LEN
await page.evaluate(() => window.__film.start())
for (let k = 0; k < 4; k++) await page.evaluate(() => window.__film.step(0))
if (FROM > 0) {
  // fast-forward without GPU renders, then render one clean frame at FROM
  await page.evaluate((t) => {
    const lab = window.__lab
    const real = lab.render.bind(lab)
    lab.render = function (dt) { this._update(dt); this.camera.updateMatrixWorld(); this._updateLabels(); this._updateScale() }
    window.__film.seek(t)
    lab.render = real
    lab.render(0.0)
  }, FROM)
}
const N = Math.round((END - FROM) * FPS)
const ff = spawn(FFMPEG, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', 'pipe:0',
  '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], { stdio: ['pipe', 'inherit', 'inherit'] })
const t0 = Date.now()
for (let i = 0; i < N; i++) {
  if (i > 0) await page.evaluate((dt) => window.__film.step(dt), 1 / FPS)
  const png = await page.screenshot({ type: 'png', timeout: 180000 })
  if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r))
  if (i % 60 === 0) {
    const el = (Date.now() - t0) / 1000
    console.log(`frame ${i}/${N}  t=${(FROM + i / FPS).toFixed(1)}s  ${el.toFixed(0)}s elapsed  ${((el / Math.max(1, i)) * (N - i)).toFixed(0)}s left`)
  }
}
ff.stdin.end()
await new Promise((r) => ff.on('close', r))
await browser.close(); srv.server.close()
console.log('done', OUT, `${((Date.now() - t0) / 1000).toFixed(0)} s`)
