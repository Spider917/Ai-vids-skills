#!/usr/bin/env node
// Local review screenshot helper with explicit Chromium path (headless shell 1243 in this codespace).
// usage: node shot.mjs <page.html> <outPrefix> [--w 1280 --h 720] [--states state1,state2] [--film t1,t2]
import { resolve, relative, dirname } from 'node:path'
import { mkdirSync } from 'node:fs'
import { chromium } from '/home/codespace/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs'
import { serve } from '../../../tools/machine-skill/scripts/lib/serve.mjs'
import { guardPage } from '../../../tools/machine-skill/scripts/lib/guard.mjs'
const a = process.argv.slice(2)
const opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d }
const pos = a.filter((x, i) => !x.startsWith('--') && !(i > 0 && a[i - 1].startsWith('--')))
const [PAGE, OUT] = pos
const W = Number(opt('--w', 1280)), H = Number(opt('--h', 720))
const root = resolve(opt('--root', '/workspaces/Ai-vids-skills'))
const file = resolve(PAGE)
const srv = await serve(root, 0)
const browser = await chromium.launch({
  headless: true,
  executablePath: '/home/codespace/.cache/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
  args: ['--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', ],
})
const page = guardPage(await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }))
page.setDefaultTimeout(180000)
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message.split('\n')[0]))
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('CONSOLE', m.text().slice(0, 500)) })
const film = opt('--film')
const url = `${srv.url}/${relative(root, file).split('\\').join('/')}${film ? '?film=1&shot=' + opt('--shot', 'main') : ''}${opt('--ss') ? (film ? '&' : '?') + 'ss=' + opt('--ss') : ''}`
console.log('open', url)
await page.goto(url, { waitUntil: 'load', timeout: 180000 })
if (film) {
  await page.waitForFunction(() => window.__film?.ready && window.__film.loaded(), null, { timeout: 180000, polling: 500 })
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(() => window.__film.start())
  for (let k = 0; k < 6; k++) await page.evaluate(() => window.__film.step(0))
  await page.waitForTimeout(500)
  for (const t of film.split(',').map(Number)) {
    await page.evaluate((t) => {
      const lab = window.__lab
      if (!window.__realRender) window.__realRender = lab.render.bind(lab)
      lab.render = function (dt) { this._update(dt); this.camera.updateMatrixWorld(); this._updateLabels(); this._updateScale() }
      window.__film.seek(t)
      lab.render = window.__realRender
      lab.render(0.016)
    }, t)
    const f = `${OUT}_${t.toFixed(1)}.png`
    await page.screenshot({ path: f, type: 'png', timeout: 180000 })
    console.log('still', f)
  }
} else {
  await page.waitForFunction(() => window.__lab?.renderer, null, { timeout: 180000 })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(Number(opt('--wait', 4)) * 1000)
  const states = opt('--states')
  if (states) {
    for (const st of states.split(',')) {
      const js = {
        front: "lab.setView({az:37,el:14,dist:1.58,target:[-0.05,0.93,0]}); lab.toggle('xray',false); lab.toggle('cut',false); lab.toggle('labels',false)",
        engine: "lab.setView({az:35,el:14,dist:0.30,target:[1.70,0.93,0]}); lab.toggle('xray',true); lab.o.cut.center=[1.72,0.95,0]; lab.toggle('cut',true); lab.toggle('labels',true)",
        muffler: "lab.setView({az:38,el:12.5,dist:0.262,target:[-0.95,0.405,-0.55]}); lab.toggle('xray',true); lab.o.cut.center=[-0.95,0.40,-0.55]; lab.toggle('cut',true); lab.toggle('labels',true)",
        exploded: "lab.toggle('explode',true)",
        rear: "lab.setView({az:203,el:12.5,dist:1.30,target:[-0.35,0.90,-0.05]}); lab.toggle('xray',false); lab.toggle('cut',false); lab.toggle('labels',false)",
      }[st] || st
      await page.evaluate((s) => { const lab = window.__lab; return eval(s) }, js)
      await page.waitForTimeout(Number(opt('--then', 2.5)) * 1000)
      const info = await page.evaluate(async () => {
        const lab = window.__lab; const t0 = performance.now(); let n = 0
        await new Promise((r) => { const f = () => { n++; if (performance.now() - t0 < 1000) requestAnimationFrame(f); else r() }; requestAnimationFrame(f) })
        return { fps: n, parts: lab.partCount(), tris: lab.tris, calls: lab.renderer.info.render.calls }
      })
      console.log('state', st, info)
      const f = `${OUT}_${st}.png`
      await page.screenshot({ path: f, type: 'png', timeout: 180000 })
      console.log('shot', f)
    }
  } else {
    const info = await page.evaluate(async () => {
      const lab = window.__lab; const t0 = performance.now(); let n = 0
      await new Promise((r) => { const f = () => { n++; if (performance.now() - t0 < 1000) requestAnimationFrame(f); else r() }; requestAnimationFrame(f) })
      return { fps: n, parts: lab.partCount(), tris: lab.tris, calls: lab.renderer.info.render.calls }
    })
    console.log(info)
    await page.screenshot({ path: `${OUT}.png`, type: 'png', timeout: 180000 })
    console.log('shot', `${OUT}.png`)
  }
}
await browser.close(); srv.server.close()
