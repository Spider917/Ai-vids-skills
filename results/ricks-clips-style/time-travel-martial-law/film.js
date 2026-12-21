import { rick } from './rick.js';

const W = 1080, H = 1920, FPS = 30, DUR = 65.3;
const COL = {
  ink: '#2e211d', white: '#fff8ec', skyA: '#4fc3ee', skyB: '#c7f1ff', sun: '#ffd35a',
  teal: '#2fa89a', coral: '#ef6f5c', mustard: '#f4bd45', purple: '#7b5dc9', green: '#57aa5f',
  pink: '#f58da6', brick: '#e87858', navy: '#2b3154', cream: '#fff1d6', road: '#4a4f63',
  blue: '#3f7fe0', orange: '#f08a3c', red: '#d9433a', mint: '#73d6b2', dusk: '#6b58c9',
};
const CAST = {
  miko: { kid: false, outfit: 'school', top: '#fffdf6', tie: '#c7362f', pants: '#2d4a8a', backpack: '#f0a12c', hairStyle: 'spiky', hair: '#241a17', shoes: '#2b2522' },
  eli: { kid: true, outfit: 'school', top: '#fffdf6', tie: '#2b6cb0', pants: '#3a4567', hairStyle: 'curly', hair: '#3a261d', shoes: '#2b2522' },
  lina: { kid: false, outfit: 'tee', top: '#e45b3e', pants: '#34495e', hairStyle: 'long', hair: '#2c1f1a', backpack: '#2e8b75', shoes: '#2b2522' },
  ben: { kid: true, outfit: 'hoodie', top: '#2e8b75', pants: '#31384a', hairStyle: 'spiky', hair: '#221916', print: '#f2c14e' },
  lola: { kid: false, outfit: 'tee', top: '#8e6bb8', pants: '#4d3b63', hairStyle: 'bun', hair: '#bdb3a8', shoes: '#2b2522' },
  soldier1: { kid: false, outfit: 'vest', top: '#5c6b7a', pants: '#3b3f4a', hat: 'cap', hatCol: '#6b5a3a', glasses: 'aviator', shoes: '#1e1b19' },
  soldier2: { kid: false, outfit: 'vest', top: '#5c6b7a', pants: '#3b3f4a', hat: 'cap', hatCol: '#6b5a3a', glasses: 'round', shoes: '#1e1b19' },
  marcos: { kid: false, outfit: 'suit', top: '#f3ead7', shirt: '#fffdf6', tie: '#b33a3a', trim: '#d9b45a', hairStyle: 'spiky', hair: '#1a1310', glasses: 'aviator', shoes: '#231b18' },
  aquino: { kid: true, outfit: 'suit', top: '#f7f4ee', tie: '#2f5fb3', hairStyle: 'spiky', hair: '#1e1714', glasses: 'round', shoes: '#231b18' },
  barber: { kid: false, outfit: 'tee', top: '#f2c14e', pants: '#4a3b52', moustache: '#3a2a22', hairStyle: 'bald', hair: '#cfc7ba', glasses: 'round' },
  vendor: { kid: true, outfit: 'tee', top: '#57a773', pants: '#403b35', hat: 'straw', hairStyle: 'hair', hair: '#3a2a22' },
  teacher: { kid: false, outfit: 'lab', top: '#f4f6f8', shirt: '#8dbbe4', pants: '#3a4d6e', hairStyle: 'bun', hair: '#5b3a2a', glasses: 'round' },
  guard: { kid: false, outfit: 'vest', top: '#6d7b8c', pants: '#333b48', hat: 'cap', hatCol: '#4f6aa3', hairStyle: 'hair', hair: '#2a201c' },
  student2: { kid: true, outfit: 'school', top: '#fffdf6', tie: '#3a9a6a', pants: '#434b66', hairStyle: 'long', hair: '#4a2c20' },
  student3: { kid: true, outfit: 'school', top: '#fffdf6', tie: '#d09a2a', pants: '#3e4a6a', hairStyle: 'pigtails', hair: '#2b1f1a' },
  elder: { kid: false, outfit: 'tee', top: '#e2a13a', pants: '#5a4e64', hairStyle: 'bald', hair: '#ddd2c3', moustache: '#c9bfb1' },
};

const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, p) => a + (b - a) * p;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = p => p * p * p * (p * (p * 6 - 15) + 10);
const easeOut = p => 1 - Math.pow(1 - p, 3);
const easeBack = p => { const c = 1.7; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const pop = (t, t0, d = 0.28) => t < t0 ? 0 : easeBack(clamp((t - t0) / d));

// ---------------- textures / drawing helpers ----------------
function rr(x, y, w, h, r, fill, stroke = COL.ink, lw = 6) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke && lw) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
function ell(x, y, rx, ry, fill, stroke = COL.ink, lw = 6, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke && lw) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
function line(pts, col = COL.ink, lw = 6) {
  ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}
function poly(pts, fill, stroke = COL.ink, lw = 6) {
  ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke && lw) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
}
function text(str, x, y, size, o = {}) {
  const { fill = COL.white, stroke = COL.ink, lw = 8, align = 'center', base = 'middle', font = 'Lilita One', maxW = 0, rot = 0, weight = '' } = o;
  ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot * Math.PI / 180);
  let s = size; ctx.font = `${weight} ${s}px "${font}"`;
  if (maxW) { while (s > 18 && ctx.measureText(str).width > maxW) { s -= 2; ctx.font = `${weight} ${s}px "${font}"`; } }
  ctx.textAlign = align; ctx.textBaseline = base;
  if (stroke && lw) { ctx.lineJoin = 'round'; ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.strokeText(str, 0, 0); }
  ctx.fillStyle = fill; ctx.fillText(str, 0, 0); ctx.restore();
}
function signBoard(str, x, y, w, h, bg, fg, o = {}) {
  const { rot = 0, size = 54, post = false, postH = 220, maxW = w - 36, sub = '', subCol = COL.white } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
  if (post) { rr(-12, h / 2 - 6, 24, postH, 8, '#8a5a34', COL.ink, 6); line([[-6, h / 2 + 20], [-4, h / 2 + postH - 10]], '#6d4528', 3); }
  ctx.fillStyle = 'rgba(20,15,25,.22)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 12, w, h, 14); ctx.fill();
  rr(-w / 2, -h / 2, w, h, 14, bg, COL.ink, 8);
  rr(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 8, null, 'rgba(255,255,255,.28)', 3);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) ell(sx * (w / 2 - 18), sy * (h / 2 - 18), 5, 5, '#f2e1b8', COL.ink, 2.5);
  const yy = sub ? -h * 0.08 : 0;
  text(str, 0, yy, size, { fill: fg, stroke: COL.ink, lw: 7, maxW });
  if (sub) text(sub, 0, h * 0.27, size * 0.45, { fill: subCol, stroke: COL.ink, lw: 5, maxW: maxW * 0.95 });
  ctx.restore();
}
function bubble(str, x, y, w, o = {}) {
  const { bg = COL.white, fg = COL.ink, size = 46, tail = 'left', rot = 0, lw = 7 } = o;
  const words = str.split(' '); const lines = []; let cur = '';
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
  ctx.font = `900 ${size}px "Lilita One"`;
  for (const wd of words) { const test = cur ? cur + ' ' + wd : wd; if (ctx.measureText(test).width > w - 44 && cur) { lines.push(cur); cur = wd; } else cur = test; }
  if (cur) lines.push(cur);
  const lh = size * 1.08, h = lines.length * lh + 34;
  ctx.fillStyle = 'rgba(20,15,25,.2)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 9, w, h, 24); ctx.fill();
  rr(-w / 2, -h / 2, w, h, 24, bg, COL.ink, lw);
  const tx = tail === 'left' ? -w / 2 + 70 : w / 2 - 70;
  poly([[tx - 26, h / 2 - 4], [tx + 22, h / 2 - 4], [tx + (tail === 'left' ? -34 : 34), h / 2 + 52]], bg, COL.ink, lw);
  rr(-w / 2 + 4, h / 2 - 12, w - 8, 16, 6, bg, null, 0);
  lines.forEach((ln, i) => text(ln, 0, -h / 2 + 17 + lh * (i + 0.55), size, { fill: fg, stroke: null, lw: 0, weight: 900 }));
  ctx.restore();
}
function cloud(x, y, s, col = '#ffffff', a = 0.9) {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(x, y, 80 * s, 36 * s, 0, 0, 7); ctx.ellipse(x - 60 * s, y + 12 * s, 48 * s, 26 * s, 0, 0, 7); ctx.ellipse(x + 62 * s, y + 8 * s, 55 * s, 30 * s, 0, 0, 7); ctx.ellipse(x + 10 * s, y - 22 * s, 45 * s, 28 * s, 0, 0, 7); ctx.fill(); ctx.restore();
}
function sun(x, y, r, col = COL.sun, rays = 12, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.15);
  for (let i = 0; i < rays; i++) { ctx.rotate(Math.PI * 2 / rays); poly([[0, -r * 1.05], [-r * 0.14, -r * 1.55], [r * 0.14, -r * 1.55]], col, COL.ink, 5); }
  ctx.restore(); ell(x, y, r, r, col, COL.ink, 8);
}
function sky(top = COL.skyA, bottom = COL.skyB, y0 = -300, y1 = 1920) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(-600, y0, 2280, 1920 - y0 + 300);
}
function brickPattern(x, y, w, h, base, lineCol = 'rgba(60,30,35,.18)') {
  ctx.save(); ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = lineCol; ctx.lineWidth = 3;
  for (let j = 0; j < h / 34; j++) { ctx.beginPath(); ctx.moveTo(x, y + j * 34); ctx.lineTo(x + w, y + j * 34); ctx.stroke();
    for (let i = 0; i < w / 72; i++) { const ox = (j % 2) * 36; ctx.beginPath(); ctx.moveTo(x + i * 72 + ox, y + j * 34); ctx.lineTo(x + i * 72 + ox, y + (j + 1) * 34); ctx.stroke(); } }
  ctx.restore();
}
function building(x, y, w, h, col, roof = COL.brick, o = {}) {
  const { rows = 2, cols = 3, winCol = '#c9efff', awning = null, door = true, label = '', labelCol = COL.ink } = o;
  ctx.fillStyle = 'rgba(20,15,25,.18)'; ctx.fillRect(x + 12, y + 14, w, h);
  rr(x, y, w, h, 10, col, COL.ink, 8);
  poly([[x - 16, y], [x + w / 2, y - 58], [x + w + 16, y], [x + w, y + 20], [x, y + 20]], roof, COL.ink, 8);
  const cw = (w - 60) / cols, ch = Math.min(120, (h - 110) / rows);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const wx = x + 30 + c * cw + cw * 0.12, wy = y + 54 + r * ch, ww = cw * 0.76, wh = ch * 0.62;
    rr(wx, wy, ww, wh, 7, winCol, COL.ink, 6);
    line([[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], COL.ink, 4); line([[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], COL.ink, 4);
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(wx + 6, wy + 6, ww * 0.25, wh * 0.18);
  }
  if (awning) { rr(x - 12, y + h - 128, w + 24, 44, 8, awning, COL.ink, 6); for (let i = 0; i < 6; i++) ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.32)' : 'rgba(0,0,0,.08)', ctx.fillRect(x - 4 + i * (w + 8) / 6, y + h - 122, (w + 8) / 6, 32); }
  if (door) rr(x + w * 0.38, y + h - 92, w * 0.24, 92, 8, '#6b4329', COL.ink, 6);
  if (label) text(label, x + w / 2, y - 22, 36, { fill: labelCol, stroke: COL.ink, lw: 6, maxW: w - 30 });
}
function tree(x, y, s = 1, col = COL.green) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-14, -150, 28, 160, 10, '#8a5a34', COL.ink, 6);
  ell(-48, -190, 58, 46, col, COL.ink, 7); ell(42, -198, 64, 52, col, COL.ink, 7); ell(-4, -244, 70, 54, '#6fc36d', COL.ink, 7); ell(10, -180, 58, 44, '#76cc70', COL.ink, 6);
  ctx.restore();
}
function lamp(x, y, lit = true, col = COL.mustard) {
  rr(x - 10, y - 420, 20, 420, 8, '#4a5268', COL.ink, 6); rr(x - 52, y - 438, 104, 26, 12, '#4a5268', COL.ink, 6);
  rr(x - 36, y - 424, 72, 38, 12, lit ? col : '#d7d2c2', COL.ink, 6);
  if (lit) { const g = ctx.createRadialGradient(x, y - 400, 20, x, y - 400, 250); g.addColorStop(0, 'rgba(255,226,120,.34)'); g.addColorStop(1, 'rgba(255,226,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 40, y - 385); ctx.lineTo(x + 40, y - 385); ctx.lineTo(x + 230, y + 120); ctx.lineTo(x - 230, y + 120); ctx.closePath(); ctx.fill(); }
}
function flagLine(x1, y1, x2, y2, n, t, cols = [COL.coral, COL.mustard, COL.teal, COL.blue, COL.pink]) {
  const pts = []; for (let i = 0; i <= 20; i++) { const p = i / 20; pts.push([lerp(x1, x2, p), lerp(y1, y2, p) + Math.sin(p * Math.PI) * 60]); }
  line(pts, COL.ink, 4);
  for (let i = 0; i < n; i++) {
    const p = (i + 0.5) / n; const x = lerp(x1, x2, p), y = lerp(y1, y2, p) + Math.sin(p * Math.PI) * 60;
    const sw = Math.sin(t * 3 + i * 1.2) * 10;
    poly([[x - 16, y], [x + 16, y + sw * 0.3], [x + 10, y + 38], [x - 22, y + 36 + sw]], cols[i % cols.length], COL.ink, 4);
  }
}
function jeepney(x, y, s = 1, col = COL.mustard, flip = false, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  // shadow
  ctx.fillStyle = 'rgba(20,15,25,.22)'; ctx.beginPath(); ctx.ellipse(0, 96, 210, 26, 0, 0, 7); ctx.fill();
  // body
  rr(-200, -90, 400, 130, 22, col, COL.ink, 8);
  rr(-150, -150, 285, 86, 18, col, COL.ink, 8);
  rr(-140, -136, 88, 56, 8, '#d7f4ff', COL.ink, 6); rr(-42, -136, 88, 56, 8, '#d7f4ff', COL.ink, 6); rr(56, -136, 62, 56, 8, '#d7f4ff', COL.ink, 6);
  // chrome hood
  rr(160, -66, 58, 68, 12, '#cfd7e2', COL.ink, 6); ell(214, -18, 14, 14, '#ffe58a', COL.ink, 5);
  // stripe
  rr(-194, -20, 390, 22, 8, COL.coral, COL.ink, 4);
  for (let i = 0; i < 6; i++) ell(-140 + i * 50, 8, 6, 6, COL.white, COL.ink, 3);
  // wheels
  for (const wx of [-118, 118]) { ell(wx, 48, 46, 46, '#2c2b38', COL.ink, 7); ell(wx, 48, 20, 20, '#cfd7e2', COL.ink, 5); }
  // roof rack & banners
  rr(-140, -172, 260, 18, 8, '#7a4b31', COL.ink, 5);
  for (let i = 0; i < 3; i++) rr(-126 + i * 84, -166, 66, 24, 6, i === 1 ? COL.coral : COL.teal, COL.ink, 4);
  // driver silhouette
  ell(-106, -104, 22, 22, '#f8f6f2', COL.ink, 5); rr(-128, -88, 44, 34, 9, COL.blue, COL.ink, 5);
  // moving exhaust puffs
  for (let i = 0; i < 3; i++) { const p = ((t * 1.5 + i * 0.33) % 1); ell(236 + p * 40, 34 - p * 20, 10 + p * 14, 8 + p * 10, 'rgba(255,255,255,.55)', null, 0); }
  ctx.restore();
}
function plant(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-34, -34, 68, 48, 10, COL.coral, COL.ink, 5);
  for (let i = -2; i <= 2; i++) { ctx.save(); ctx.translate(i * 14, -34); ctx.rotate(i * 0.35); ell(0, -52, 18, 58, i % 2 ? COL.green : '#71c66e', COL.ink, 5); ctx.restore(); }
  ctx.restore();
}
function bird(x, y, s, t, i = 0) {
  const f = Math.sin(t * 6 + i * 1.7) * 10 * s;
  line([[x - 18 * s, y - f], [x, y], [x + 18 * s, y - f]], COL.ink, 4 * s);
}
function paperBit(x, y, s, rot, col = COL.white) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(-16 * s, -22 * s, 32 * s, 44 * s, 3 * s, col, COL.ink, 4 * s); line([[-8 * s, -10 * s], [8 * s, -10 * s]], 'rgba(40,40,60,.5)', 2.5 * s); line([[-8 * s, 0], [6 * s, 0]], 'rgba(40,40,60,.5)', 2.5 * s); ctx.restore(); }
function leafBit(x, y, s, rot, col = COL.green) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 16 * s, 8 * s, 0, 0, 7); ctx.fill(); ctx.restore(); }
function actor(key, x, y, s = 1.2, opts = {}, flip = false) {
  s *= 0.76;
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(20,15,28,.25)'; ctx.beginPath(); ctx.ellipse(0, 8 * s, 92 * s, 22 * s, 0, 0, 7); ctx.fill();
  ctx.scale(flip ? -s : s, s);
  rick(ctx, CAST[key], opts);
  ctx.restore();
}
function glow(x, y, r, col = 'rgba(255,225,120,.45)') {
  const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,225,120,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
function curveArrow(x1, y1, x2, y2, col = COL.coral, lw = 12, bend = 80) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - bend;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx, my, x2, y2); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.stroke();
  const ang = Math.atan2(y2 - my, x2 - mx);
  ctx.save(); ctx.translate(x2, y2); ctx.rotate(ang); poly([[-34, -24], [10, 0], [-34, 24]], col, COL.ink, 5); ctx.restore();
}

// ---------------- camera ----------------
const SCENES = [];
function scene(id, start, end, cams, draw) { SCENES.push({ id, start, end, cams, draw }); }
function camFor(sc, t) {
  const K = sc.cams;
  let tt = t;
  if (tt <= K[0][0]) {
    const a = K[0], b = K[1] || K[0]; const dt = b[0] - a[0] || 1; const p = (tt - a[0]) / dt;
    return { cx: a[1] + (b[1] - a[1]) * p, cy: a[2] + (b[2] - a[2]) * p, zoom: a[3] + (b[3] - a[3]) * p, roll: a[4] + (b[4] - a[4]) * p };
  }
  if (tt >= K[K.length - 1][0]) {
    const a = K[K.length - 2] || K[K.length - 1], b = K[K.length - 1]; const dt = b[0] - a[0] || 1; const p = (tt - b[0]) / dt;
    return { cx: b[1] + (b[1] - a[1]) * p, cy: b[2] + (b[2] - a[2]) * p, zoom: b[3] + (b[3] - a[3]) * p, roll: b[4] + (b[4] - a[4]) * p };
  }
  let i = 0; while (i < K.length - 2 && tt > K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1]; const p = ease(clamp((tt - a[0]) / (b[0] - a[0])));
  return { cx: lerp(a[1], b[1], p), cy: lerp(a[2], b[2], p), zoom: lerp(a[3], b[3], p), roll: lerp(a[4], b[4], p) };
}
function applyCam(cam, par = 1) {
  ctx.translate(W / 2, H / 2);
  ctx.rotate(cam.roll * Math.PI / 180);
  ctx.scale(cam.zoom, cam.zoom);
  ctx.translate(-(540 + (cam.cx - 540) * par), -(960 + (cam.cy - 960) * par));
}
function withCam(cam, par, fn) { ctx.save(); applyCam(cam, par); fn(); ctx.restore(); }

// ============================================================
// SCENE 0 — present-day walk to school
// ============================================================
scene(0, 0, 2.15, [
  [0.0, 500, 980, 1.02, -2.2], [1.2, 560, 950, 1.08, 1.2], [2.15, 660, 900, 1.16, -1.4],
], (t, cam) => {
  withCam(cam, 0.25, () => {
    sky('#42b9ec', '#c7f1ff');
    sun(860, 300, 88, COL.sun, 12, t);
    cloud(140 + t * 14, 270, 1.0); cloud(540 + t * 8, 200, 0.7, '#ffffff', 0.75); cloud(980 + t * 10, 360, 0.8);
    // distant modern skyline
    for (let i = 0; i < 9; i++) { const x = -80 + i * 140, h = 160 + hash(i + 2) * 180; rr(x, 780 - h, 110, h + 200, 6, i % 2 ? '#9fd8ea' : '#86cfe6', null, 0); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) rr(x + 16 + c * 28, 790 - h + 24 + r * 48, 16, 24, 3, 'rgba(255,255,255,.5)', null, 0); }
  });
  withCam(cam, 0.65, () => {
    cloud(320 - t * 5, 520, 0.55, '#ffffff', 0.65);
    // school building right
    brickPattern(600, 480, 560, 620, '#f4d8a8');
    rr(600, 440, 560, 60, 10, COL.teal, COL.ink, 8);
    text('MANILA HIGH', 880, 470, 58, { fill: COL.mustard, stroke: COL.ink, lw: 8, maxW: 520 });
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const wx = 650 + c * 150, wy = 550 + r * 180; rr(wx, wy, 108, 120, 8, '#d4f2ff', COL.ink, 7); line([[wx + 54, wy], [wx + 54, wy + 120]], COL.ink, 4); line([[wx, wy + 60], [wx + 108, wy + 60]], COL.ink, 4); }
    rr(770, 870, 200, 230, 12, '#7b4b30', COL.ink, 8); rr(800, 900, 140, 170, 8, '#9a6040', COL.ink, 6);
    signBoard('SCHOOL', 880, 370, 270, 84, COL.coral, COL.white, { rot: -2, size: 46, post: false });
    // tree left & bushes
    tree(110, 1110, 1.15); tree(1030, 1130, 0.9, '#68bb68');
    plant(520, 1100, 1.0); plant(590, 1110, 0.8);
    // school kids extras (3+ characters)
    actor('eli', 760, 1320 + Math.sin(t * 4) * 4, 0.82, { expr: 'grin', look: -0.4, walk: t * 1.8, L: 'hang', R: 'hold', propR: 'book' }, false);
    actor('student2', 920, 1300 + Math.sin(t * 4.4) * 4, 0.78, { expr: 'smile', look: -0.6, walk: t * 1.6, L: 'wave', R: 'hang' }, true);
    actor('elder', 700, 1260, 0.86, { expr: 'smile', look: 0, L: 'hip', R: 'hold', propR: 'clipboard' });
  });
  withCam(cam, 1.0, () => {
    // ground & road
    rr(-400, 1090, 1900, 900, 0, '#6fcf72', null, 0); rr(-400, 1230, 1900, 120, 0, '#4a4f63', COL.ink, 8);
    for (let i = 0; i < 10; i++) rr(-260 + i * 190, 1282, 100, 18, 8, COL.white, COL.ink, 4);
    rr(-400, 1340, 1900, 760, 0, '#f2c67e', null, 0);
    for (let i = 0; i < 12; i++) rr(-300 + i * 180, 1380 + (i % 2) * 60, 120, 16, 6, 'rgba(180,120,80,.25)', null, 0);
    // time ripple / flicker over street
    if (t > 1.25) {
      const k = seg(t, 1.25, 2.15);
      ctx.save(); ctx.globalAlpha *= 0.65 * k;
      for (let i = 0; i < 9; i++) { const y = 180 + i * 190 + Math.sin(t * 9 + i) * 18; ctx.fillStyle = i % 2 ? '#ffe27a' : '#6df0e0'; ctx.fillRect(-400, y, 1900, 14 + 12 * Math.sin(i + t * 6)); }
      ctx.restore();
      ctx.save(); ctx.globalAlpha *= 0.55 * k; ell(500, 1020, 130 + 80 * k + Math.sin(t * 18) * 16, 250 + 130 * k, null, '#ffffff', 12); ell(500, 1020, 90 + 50 * k, 190 + 90 * k, null, COL.mint, 8); ctx.restore();
    }
    // protagonist walking
    const mx = 340 + easeOut(seg(t, 0, 1.4)) * 150, bob = Math.abs(Math.sin(t * 5.2)) * 10;
    glow(mx, 1430, 240, 'rgba(255,255,255,.18)');
    actor('miko', mx, 1530 - bob, 1.45, { expr: t > 1.25 ? 'shock' : 'smile', look: t > 1.25 ? 0.2 : 0.65, walk: t * 2.0, L: 'hang', R: t > 1.25 ? 'wave' : 'hold', propR: t > 1.25 ? null : 'book', talk: 0 });
    if (t > 1.25) { const k = seg(t, 1.25, 1.8); bubble('WAIT—', mx - 190, 1040 - k * 20, 230, { bg: COL.white, size: 50, tail: 'right', rot: -6 }); }
    // foreground bench/plant for parallax
    plant(-60, 1700, 1.4); plant(1110, 1650, 1.2);
    for (let i = 0; i < 4; i++) bird(120 + i * 150 + t * 30, 520 + Math.sin(t * 2 + i) * 16, 0.7, t, i);
  });
});

// ============================================================
// SCENE 1 — 1972 Manila street, morning of Sept 23
// ============================================================
scene(1, 2.15, 9.95, [
  [2.15, 520, 940, 1.03, -2.0], [2.72, 690, 560, 1.18, 1.2], [4.4, 690, 580, 1.34, -1.2],
  [5.25, 650, 620, 1.30, 0.8], [7.4, 660, 650, 1.36, -0.8], [7.85, 370, 720, 1.16, 1.4],
  [9.15, 770, 760, 1.18, -1.2], [9.95, 770, 760, 1.26, 1.2],
], (t, cam) => {
  const T = (a, b) => seg(t, a, b);
  withCam(cam, 0.22, () => {
    sky('#ffb54d', '#ffe3a0');
    sun(140, 310, 86, '#fff0b8', 14, t);
    cloud(320 + t * 10, 270, 1.0); cloud(840 + t * 7, 360, 0.8); cloud(620 + t * 12, 180, 0.55, '#fff', 0.75);
    // distant old Manila roofs
    for (let i = 0; i < 8; i++) { const x = -120 + i * 160; rr(x, 700, 130, 240, 8, i % 2 ? '#e6a15c' : '#d5884a', COL.ink, 6); poly([[x - 12, 700], [x + 65, 640], [x + 142, 700]], '#b75a3e', COL.ink, 6); }
  });
  withCam(cam, 0.6, () => {
    // left radio shop
    brickPattern(-120, 340, 450, 760, '#8edbd0');
    rr(-120, 300, 450, 58, 10, COL.coral, COL.ink, 8);
    text('RADIO', 100, 330, 54, { fill: COL.white, stroke: COL.ink, lw: 7 });
    signBoard('RADIO SHOP', 100, 430, 330, 76, COL.mustard, COL.ink, { rot: -2, size: 42 });
    rr(20, 560, 240, 270, 14, '#bdeeff', COL.ink, 8);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const rx = 40 + i * 74, ry = 590 + j * 110; rr(rx, ry, 58, 76, 8, i % 2 ? '#7a4b31' : '#6b5a8a', COL.ink, 5); ell(rx + 29, ry + 32, 17, 17, '#f4d48a', COL.ink, 4); rr(rx + 8, ry + 58, 42, 8, 3, COL.ink, null, 0); }
    rr(-60, 900, 310, 160, 12, '#e9b87c', COL.ink, 7); // shop counter
    // center building with calendar / posters
    brickPattern(350, 380, 350, 720, '#f2b38c');
    rr(350, 342, 350, 54, 10, COL.teal, COL.ink, 8); text('BARANGAY', 525, 370, 38, { fill: COL.white, stroke: COL.ink, lw: 6 });
    // calendar big
    const cg = 1 + 0.06 * Math.exp(-(((t - 2.5) / 0.16) ** 2)) + 0.06 * Math.exp(-(((t - 3.9) / 0.16) ** 2));
    ctx.save(); ctx.translate(536, 560); ctx.scale(cg, cg); ctx.rotate(-2 * Math.PI / 180);
    rr(-122, -140, 244, 290, 12, COL.white, COL.ink, 8); rr(-122, -140, 244, 64, 12, COL.coral, COL.ink, 8);
    for (let i = 0; i < 5; i++) ell(-84 + i * 42, -146, 7, 12, '#d7d0c4', COL.ink, 3);
    text('SEPTEMBER', 0, -106, 28, { fill: COL.white, stroke: COL.ink, lw: 5 });
    text('23', 0, 16, 142, { fill: t > 2.48 ? COL.red : COL.ink, stroke: COL.ink, lw: 8 });
    text('1972', 0, 112, 48, { fill: COL.navy, stroke: null, lw: 0 });
    ctx.restore();
    // poster MARTIAL LAW
    if (t > 5.25) {
      const p = pop(t, 5.28, 0.26); ctx.save(); ctx.translate(540, 830); ctx.scale(p, p); ctx.rotate(3 * Math.PI / 180);
      signBoard('MARTIAL LAW!', 0, 0, 280, 112, COL.red, COL.yellow, { rot: 0, size: 46, maxW: 240 });
      text('PROCLAMATION 1081', 0, 76, 24, { fill: COL.cream, stroke: COL.ink, lw: 5 });
      ctx.restore();
    }
    // right newsstand kiosk
    brickPattern(760, 430, 430, 680, '#7dbfe8');
    rr(730, 392, 430, 58, 10, COL.mustard, COL.ink, 8);
    text('BALITA', 945, 420, 46, { fill: COL.navy, stroke: COL.ink, lw: 6 });
    rr(790, 560, 270, 320, 14, '#ffe9bd', COL.ink, 8);
    rr(812, 590, 226, 40, 8, COL.ink, null, 0); text('DAILY NEWS', 925, 610, 25, { fill: COL.yellow, stroke: null, lw: 0 });
    if (t < 8.7) { for (let i = 0; i < 3; i++) { rr(806, 650 + i * 60, 210, 46, 4, COL.white, COL.ink, 4); for (let j = 0; j < 3; j++) line([[818, 662 + i * 60 + j * 10], [990 - j * 24, 662 + i * 60 + j * 10]], 'rgba(40,40,60,.5)', 3); } }
    else { text('EMPTY', 925, 720, 40, { fill: COL.red, stroke: COL.ink, lw: 5, rot: -6 }); for (let i = 0; i < 5; i++) { const p = (t - 8.7) * 0.8 + i * 0.2; paperBit(800 + p * 180, 640 - Math.sin(p * 3) * 110 + i * 40, 0.7, t * 2 + i, COL.white); } }
    // street lamp & wires
    lamp(740, 1260, false); line([[-200, 380], [300, 430], [740, 380], [1300, 440]], COL.ink, 5); line([[-200, 420], [300, 470], [740, 420], [1300, 480]], COL.ink, 3);
    flagLine(-100, 300, 1180, 340, 15, t);
  });
  withCam(cam, 1.0, () => {
    // ground road & sidewalk
    rr(-400, 1100, 1900, 900, 0, '#6e6a72', null, 0);
    rr(-400, 1110, 1900, 140, 0, '#d9cba8', COL.ink, 7);
    for (let i = 0; i < 8; i++) rr(-260 + i * 200, 1260, 110, 20, 8, COL.mustard, COL.ink, 4);
    for (let i = 0; i < 12; i++) line([[-300 + i * 180, 1360 + (i % 2) * 80], [-260 + i * 180, 1450 + (i % 2) * 80]], '#55515a', 5);
    // jeepney passing in background
    jeepney(180 + (t - 2.15) * 42, 1245, 0.78, COL.mustard, false, t);
    // characters
    actor('vendor', 880, 1450 + Math.sin(t * 4) * 3, 1.08, { expr: t < 8.7 ? 'bored' : 'shock', look: -0.5, L: 'hip', R: 'hold', propR: t < 8.7 ? 'book' : null, blink: Math.sin(t * 2.2) > 0.96 });
    actor('lola', 150, 1420 + Math.sin(t * 3.2) * 3, 1.0, { expr: t > 7.5 ? 'shock' : 'neutral', look: 0.5, L: 'hip', R: 'wave', talk: 0 });
    actor('student2', 700, 1390 + Math.sin(t * 3.8) * 2, 0.9, { expr: 'nervous', look: -0.6, L: 'hang', R: 'chin' });
    actor('guard', 1010 - (t - 2.15) * 8, 1380, 0.96, { expr: 'stern', look: -0.7, walk: t * 1.8, L: 'hang', R: 'point' }, true);
    // Miko
    const jump = t > 2.4 ? Math.max(0, 1 - Math.abs(t - 2.55) * 5) * 16 : 0;
    actor('miko', 470 + (t > 5.2 ? Math.sin((t - 5.2) * 2) * 4 : 0), 1490 - jump, 1.38, { expr: t < 5.2 ? 'shock' : t < 7.4 ? 'nervous' : 'think', look: t < 5.2 ? 0.25 : t < 7.4 ? 0.5 : -0.6, L: 'hang', R: t > 5.3 && t < 7.4 ? 'point' : 'chin', talk: 0, headTilt: t > 5.2 && t < 7.4 ? 3 : 0 });
    // radio on crate with sound waves
    rr(250, 1040, 130, 96, 10, '#7a4b31', COL.ink, 7); ell(315, 1078, 28, 28, '#f4d48a', COL.ink, 5); rr(270, 1114, 40, 8, 3, COL.ink, null, 0);
    for (let i = 0; i < 3; i++) { const a = Math.sin(t * 5 + i) * 8; ctx.strokeStyle = t < 7.5 ? COL.ink : COL.red; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(380, 1088, 16 + i * 16, -0.7 + a * 0.01, 0.7); ctx.stroke(); }
    if (t > 7.5) { line([[372, 1050], [400, 1120]], COL.red, 7); line([[400, 1050], [372, 1120]], COL.red, 7); }
    // foreground foliage / crate for parallax
    plant(-100, 1730, 1.45); rr(960, 1560, 200, 180, 14, '#a16b40', COL.ink, 8); line([[980, 1600], [1140, 1760]], '#7a4b30', 5); line([[1140, 1600], [980, 1760]], '#7a4b30', 5);
    for (let i = 0; i < 4; i++) bird(140 + i * 190 + t * 24, 540 + Math.sin(t * 2.4 + i) * 18, 0.75, t, i);
    // pop sparkle on calendar
    if (t > 2.4 && t < 4.6) { const k = seg(t, 2.48, 2.9); ctx.save(); ctx.globalAlpha *= 1 - seg(t, 4.0, 4.6); for (let i = 0; i < 6; i++) { const a = i * 1.05 + t; line([[536 + Math.cos(a) * (170 + 20 * k), 560 + Math.sin(a) * (190 + 20 * k)], [536 + Math.cos(a) * 230, 560 + Math.sin(a) * 250]], COL.yellow, 8); } ctx.restore(); }
  });
});

// ============================================================
// SCENE 2 — sealed TV stations + Aquino on the screen
// ============================================================
scene(2, 9.95, 16.45, [
  [9.95, 520, 940, 1.03, 1.5], [10.65, 450, 790, 1.14, -1.2], [12.3, 560, 660, 1.20, 1.0],
  [12.85, 630, 770, 1.22, -1.2], [14.6, 640, 810, 1.18, 1.0], [16.45, 610, 880, 1.12, -1.2],
], (t, cam) => {
  withCam(cam, 0.25, () => {
    sky('#6f8fe8', '#ffd28a'); cloud(200 + t * 12, 300, 0.9); cloud(860 + t * 8, 220, 0.7); sun(110, 250, 70, '#ffe38a', 12, t);
  });
  withCam(cam, 0.65, () => {
    // electronics store building
    brickPattern(20, 300, 1040, 900, '#f1c06c');
    rr(-20, 250, 1120, 72, 12, COL.purple, COL.ink, 8);
    text('ELECTRONICS · TV · RADIO', 540, 288, 48, { fill: COL.white, stroke: COL.ink, lw: 7, maxW: 980 });
    // shop window
    rr(70, 420, 940, 620, 18, '#bfefff', COL.ink, 10);
    ctx.save(); ctx.globalAlpha *= 0.25; for (let i = 0; i < 8; i++) line([[60 + i * 150, 420], [240 + i * 150, 1040]], COL.white, 10); ctx.restore();
    // TVs in shelf
    const tvPos = [[140, 560, 150], [320, 540, 170], [520, 570, 150], [700, 540, 160], [890, 560, 140]];
    tvPos.forEach(([tx, ty, ts], i) => { rr(tx, ty, ts * 1.35, ts, 14, '#5a3a2c', COL.ink, 7); rr(tx + ts * 0.1, ty + ts * 0.12, ts * 0.9, ts * 0.58, 8, i === 2 && t > 12.5 ? COL.navy : '#d9d9e2', COL.ink, 5); rr(tx + ts * 0.95, ty + ts * 0.75, ts * 0.2, ts * 0.12, 4, COL.ink, null, 0); if (!(i === 2 && t > 12.5)) { line([[tx + ts * 0.2, ty + ts * 0.55], [tx + ts * 0.85, ty + ts * 0.2]], 'rgba(60,60,80,.35)', 3); } });
    // big TV screen with Aquino after 12.55
    const scrX = 560, scrY = 680, scrW = 430, scrH = 320;
    if (t > 12.5) {
      const p = pop(t, 12.58, 0.3);
      ctx.save(); ctx.translate(scrX + scrW / 2, scrY + scrH / 2); ctx.scale(p, p); ctx.translate(-(scrX + scrW / 2), -(scrY + scrH / 2));
      glow(scrX + scrW / 2, scrY + scrH / 2, 360, 'rgba(255,245,170,.5)');
      rr(scrX - 26, scrY - 26, scrW + 52, scrH + 52, 26, '#53382a', COL.ink, 10);
      rr(scrX, scrY, scrW, scrH, 12, '#faf3dc', COL.ink, 7);
      ctx.save(); ctx.beginPath(); ctx.roundRect(scrX, scrY, scrW, scrH, 12); ctx.clip();
      rr(scrX, scrY, scrW, 64, 0, COL.red, null, 0); text('NEWS FLASH', scrX + scrW / 2, scrY + 34, 38, { fill: COL.white, stroke: COL.ink, lw: 6 });
      // Aquino on screen
      ctx.save(); ctx.translate(scrX + 160, scrY + 292); ctx.scale(0.62, 0.62); rick(ctx, CAST.aquino, { expr: 'stern', look: 0.1, L: 'cross', R: 'cross' }); ctx.restore();
      for (let i = 0; i < 5; i++) rr(scrX + 30 + i * 62, scrY + 68, 18, scrH - 72, 4, 'rgba(50,45,55,.8)', null, 0);
      text('SEN. AQUINO', scrX + scrW - 116, scrY + 128, 30, { fill: COL.navy, stroke: null, lw: 0, maxW: 190 });
      text('ARRESTED', scrX + scrW - 116, scrY + 190, 44, { fill: COL.red, stroke: COL.ink, lw: 6, maxW: 220 });
      text('MARTIAL LAW', scrX + scrW - 116, scrY + 250, 28, { fill: COL.navy, stroke: null, lw: 0, maxW: 200 });
      ctx.restore(); ctx.restore();
    }
    // sign sealed
    if (t > 10.3) {
      const p = pop(t, 10.32, 0.26);
      ctx.save(); ctx.translate(455, 905); ctx.scale(p, p);
      signBoard('TV STATIONS SEALED', 0, 0, 330, 86, COL.red, COL.white, { rot: -4, size: 31, maxW: 300 });
      ctx.restore();
    }
  });
  withCam(cam, 1.0, () => {
    rr(-400, 1040, 1900, 980, 0, '#6a6570', null, 0); rr(-400, 1060, 1900, 100, 0, '#d8c8a4', COL.ink, 7);
    for (let i = 0; i < 6; i++) rr(-200 + i * 240, 1310, 150, 18, 7, COL.mustard, COL.ink, 4);
    // soldiers sealing
    actor('soldier1', 740, 1510 + Math.sin(t * 3) * 2, 1.02, { expr: 'stern', look: -0.4, L: t > 10.3 && t < 12.2 ? 'point' : 'hip', R: 'hold', propR: t > 10.3 && t < 12.2 ? 'clipboard' : null });
    actor('soldier2', 910, 1505, 1.0, { expr: 'bored', look: -0.6, L: 'hip', R: t > 10.3 && t < 12.2 ? 'wave' : 'hang', talk: 0 });
    // tape across shop door
    if (t > 10.3) { const w = easeOut(seg(t, 10.3, 11.2)); ctx.save(); ctx.globalAlpha *= 0.95; rr(610, 972, 380 * w, 42, 8, COL.mustard, COL.ink, 5); text('SEALED', 800, 993, 28, { fill: COL.ink, stroke: null, lw: 0 }); ctx.restore(); }
    // Miko & Eli & crowd
    actor('eli', 360, 1560 + Math.sin(t * 4.1) * 3, 0.96, { expr: t > 12.6 ? 'shock' : 'nervous', look: t > 12.6 ? 0.7 : 0.2, L: 'hang', R: 'mouth' });
    actor('teacher', 490, 1500, 0.88, { expr: 'stern', look: 0.6, L: 'hip', R: 'hold', propR: 'book' });
    actor('miko', 140, 1600 + Math.sin(t * 3.4) * 3, 1.28, { expr: t > 12.55 ? 'shock' : 'nervous', look: t > 12.55 ? 0.75 : 0.4, L: 'hang', R: t > 12.55 ? 'mouth' : 'chin', talk: 0 });
    // foreground lamp & plant
    lamp(60, 1810, true, COL.mustard); plant(1010, 1700, 1.3);
    for (let i = 0; i < 3; i++) bird(150 + i * 230 + t * 22, 480 + Math.sin(t * 2 + i) * 16, 0.7, t, i);
  });
});

// ============================================================
// SCENE 3 — Camp Crame: 100 of 400
// ============================================================
scene(3, 16.45, 19.95, [
  [16.45, 500, 920, 1.03, -1.2], [17.2, 545, 810, 1.18, 1.0], [18.3, 600, 850, 1.26, -1.0], [19.95, 650, 820, 1.16, 1.2],
], (t, cam) => {
  withCam(cam, 0.25, () => {
    sky('#7a6bd6', '#ffbf77'); cloud(160, 260, 0.9, '#fff', 0.7); cloud(880, 300, 0.7, '#ffd8c0', 0.7); sun(860, 270, 60, '#ffea9e', 12, t);
  });
  withCam(cam, 0.65, () => {
    // camp wall & gate
    brickPattern(-200, 560, 1500, 560, '#c9bfae');
    rr(-200, 520, 1500, 46, 8, '#7a7268', COL.ink, 7);
    for (let i = 0; i < 20; i++) { const x = -170 + i * 70; line([[x, 520], [x + 24, 450]], '#5b544d', 4); line([[x + 24, 450], [x + 38, 520]], '#5b544d', 4); }
    signBoard('CAMP CRAME', 540, 480, 560, 110, COL.navy, COL.yellow, { rot: -1.5, size: 60, post: false });
    // gate
    rr(340, 650, 420, 480, 18, '#3e4656', COL.ink, 10);
    for (let i = 0; i < 9; i++) rr(360 + i * 44, 665, 20, 450, 4, '#5d6678', COL.ink, 4);
    rr(330, 850, 440, 22, 8, '#7f8899', COL.ink, 5);
    // clock 4:00 AM
    const cg = 1 + 0.07 * Math.exp(-(((t - 17.1) / 0.18) ** 2));
    ctx.save(); ctx.translate(870, 760); ctx.scale(cg, cg);
    ell(0, 0, 108, 108, COL.cream, COL.ink, 9); ell(0, 0, 92, 92, null, COL.ink, 4);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line([[Math.cos(a) * 78, Math.sin(a) * 78], [Math.cos(a) * 90, Math.sin(a) * 90]], COL.ink, 4); }
    line([[0, 0], [Math.cos(-Math.PI / 2 + 4) * 52, Math.sin(-Math.PI / 2 + 4) * 52]], COL.ink, 9); line([[0, 0], [Math.cos(-Math.PI / 2 + 0.1) * 74, Math.sin(-Math.PI / 2 + 0.1) * 74]], COL.red, 6); ell(0, 0, 9, 9, COL.ink, null, 0);
    ctx.restore(); text('4:00 A.M.', 870, 900, 38, { fill: COL.cream, stroke: COL.ink, lw: 6 });
    // searchlight beam
    poly([[950, 570], [1300, 700], [1300, 1120], [950, 820]], 'rgba(255,245,180,.18)', null, 0);
  });
  withCam(cam, 1.0, () => {
    // ground
    rr(-400, 1100, 1900, 920, 0, '#6c6572', null, 0); rr(-400, 1120, 1900, 90, 0, '#d6c6a3', COL.ink, 7);
    // crowd behind fence (8+ characters)
    const crowd = [
      ['lina', 310, 1240, 0.72], ['ben', 380, 1250, 0.68], ['student2', 450, 1238, 0.7], ['teacher', 520, 1245, 0.72],
      ['elder', 592, 1235, 0.72], ['vendor', 664, 1246, 0.68], ['student3', 734, 1240, 0.68], ['miko', 800, 1250, 0.72],
    ];
    crowd.forEach(([k, x, y, s], i) => { const wob = Math.sin(t * 2.4 + i * 0.8) * 4; actor(k, x, y + wob, s, { expr: i % 3 === 0 ? 'nervous' : i % 3 === 1 ? 'stern' : 'bored', look: 0, L: i % 2 ? 'hip' : 'hang', R: i % 3 === 0 ? 'mouth' : 'hang', blink: Math.sin(t * 2 + i) > 0.94 }, i % 2 === 1); });
    // fence bars in front of crowd
    for (let i = 0; i < 16; i++) rr(274 + i * 36, 1030, 12, 250, 5, '#3a3f4c', COL.ink, 4);
    rr(260, 1030, 570, 16, 6, '#3a3f4c', COL.ink, 4); rr(260, 1265, 570, 16, 6, '#3a3f4c', COL.ink, 4);
    // sign 100 of 400
    if (t > 17.55) { const p = pop(t, 17.62, 0.28); ctx.save(); ctx.translate(540, 930); ctx.scale(p, p); signBoard('100 OF 400 ROUNDED UP', 0, 0, 460, 90, COL.mustard, COL.ink, { rot: 2, size: 35, maxW: 420 }); ctx.restore(); }
    // guards at gate sides
    actor('guard', 170, 1460, 1.05, { expr: 'stern', look: 0.5, L: 'hip', R: 'hold', propR: 'clipboard' });
    actor('soldier2', 960, 1450, 1.05, { expr: 'bored', look: -0.3, L: 'cross', R: 'hang' }, true);
    // Miko & Eli foreground
    actor('eli', 330, 1680, 0.95, { expr: 'shock', look: 0.35, L: 'hang', R: 'point' });
    actor('miko', 150, 1720 + Math.sin(t * 3) * 3, 1.3, { expr: 'shock', look: 0.4, L: 'hang', R: 'point', talk: 0 });
    // foreground truck / barrier / plant
    rr(860, 1540, 300, 180, 16, '#5c8a5c', COL.ink, 8); rr(900, 1490, 200, 90, 12, '#6e9e6e', COL.ink, 8); ell(930, 1730, 40, 40, '#2c2b38', COL.ink, 7); ell(1030, 1730, 40, 40, '#2c2b38', COL.ink, 7);
    plant(-70, 1780, 1.3);
  });
});

// ============================================================
// SCENE 4 — disclaimer / dramatized what-if
// ============================================================
scene(4, 19.95, 24.85, [
  [19.95, 540, 950, 1.02, -2.0], [21.1, 540, 880, 1.15, 1.2], [22.7, 560, 850, 1.22, -1.0], [24.85, 540, 920, 1.08, 1.2],
], (t, cam) => {
  withCam(cam, 0.25, () => {
    sky('#47c7f0', '#d4f6ff'); sun(880, 280, 88, COL.sun, 14, t); cloud(180 + t * 10, 280, 1.0); cloud(700 + t * 7, 200, 0.65, '#fff', 0.8);
    for (let i = 0; i < 5; i++) bird(120 + i * 220 + t * 18, 500 + Math.sin(t * 2.2 + i) * 16, 0.8, t, i);
  });
  withCam(cam, 0.7, () => {
    // plaza stage
    rr(-300, 1120, 1700, 860, 0, '#69c57a', null, 0);
    rr(-200, 1060, 1500, 120, 0, '#f0c987', COL.ink, 7);
    plant(60, 1100, 1.1); plant(1010, 1100, 1.1);
    // big top sign
    const s1 = 1 + 0.04 * Math.sin(t * 3);
    ctx.save(); ctx.translate(540, 430); ctx.scale(s1, s1);
    signBoard('DRAMATIZED WHAT-IF', 0, 0, 900, 140, COL.mustard, COL.red, { rot: -1.5, size: 74, maxW: 820 });
    ctx.restore();
    // tape strips
    rr(100, 520, 260, 34, 8, COL.pink, COL.ink, 5); text('DRAMA!', 230, 538, 24, { fill: COL.white, stroke: COL.ink, lw: 4 });
    rr(720, 520, 250, 34, 8, COL.teal, COL.ink, 5); text('FACTS!', 845, 538, 24, { fill: COL.white, stroke: COL.ink, lw: 4 });
  });
  withCam(cam, 1.0, () => {
    // two big signs: history real / time travel not
    const p1 = pop(t, 22.52, 0.26), p2 = pop(t, 23.72, 0.26);
    ctx.save(); ctx.translate(335, 820); ctx.scale(0.6 + 0.4 * p1, 0.6 + 0.4 * p1);
    signBoard('HISTORY', 0, -46, 390, 96, COL.green, COL.white, { rot: -2.5, size: 56, post: true, postH: 240 });
    signBoard('IS REAL', 0, 84, 350, 84, COL.cream, COL.green, { rot: 1.5, size: 46 });
    ctx.restore();
    // check mark
    if (t > 22.54) { const c = easeOut(seg(t, 22.55, 23.0)); ctx.save(); ctx.globalAlpha *= c; ell(520, 850, 52, 52, COL.green, COL.ink, 7); line([[492, 852], [514, 876], [552, 826]], COL.white, 12); ctx.restore(); }
    ctx.save(); ctx.translate(790, 880); ctx.scale(0.6 + 0.4 * p2, 0.6 + 0.4 * p2);
    signBoard('TIME TRAVEL', 0, -54, 430, 92, COL.coral, COL.white, { rot: 2.2, size: 46, post: true, postH: 240 });
    signBoard("ISN'T REAL", 0, 80, 380, 86, COL.cream, COL.coral, { rot: -1.4, size: 46 });
    ctx.restore();
    if (t > 23.74) { const c = easeOut(seg(t, 23.75, 24.2)); ctx.save(); ctx.globalAlpha *= c; ell(600, 900, 52, 52, COL.red, COL.ink, 7); line([[574, 874], [626, 926]], COL.white, 12); line([[626, 874], [574, 926]], COL.white, 12); ctx.restore(); }
    // characters: Miko, Eli, teacher
    actor('eli', 250, 1580 + Math.sin(t * 3.7) * 4, 1.05, { expr: t > 23.7 ? 'grin' : 'smile', look: 0.4, L: 'hip', R: t > 21 ? 'wave' : 'hang', talk: 0 });
    actor('teacher', 840, 1560 + Math.sin(t * 3.2) * 4, 1.08, { expr: 'smile', look: -0.4, L: 'hip', R: 'hold', propR: 'clipboard' });
    actor('miko', 520, 1690 + Math.sin(t * 3.4) * 4, 1.42, { expr: t > 23.6 ? 'nervous' : 'smile', look: Math.sin(t * 1.7) * 0.4, L: 'hang', R: t > 21 && t < 22 ? 'point' : 'hold', propR: 'clipboard', talk: 0 });
    // foreground time machine prop: swirl clock
    const sw = t * 0.9;
    ctx.save(); ctx.translate(120, 1340); ctx.rotate(sw);
    ell(0, 0, 100, 100, '#ffe18a', COL.ink, 8); ell(0, 0, 76, 76, null, COL.purple, 8); for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); rr(-8, -92, 16, 20, 5, COL.purple, COL.ink, 4); }
    ctx.restore(); text('?', 120, 1340, 86, { fill: COL.red, stroke: COL.ink, lw: 7 });
    plant(1020, 1780, 1.3); plant(-50, 1780, 1.2);
  });
});

// ============================================================
// SCENE 5 — rules: school closed / demonstrations banned / curfew
// ============================================================
scene(5, 24.85, 29.55, [
  [24.85, 500, 950, 1.03, -1.2], [25.6, 390, 700, 1.16, 1.2], [26.65, 560, 720, 1.2, -1.0], [27.9, 760, 760, 1.2, 1.0], [29.55, 740, 760, 1.32, -1.2],
], (t, cam) => {
  withCam(cam, 0.25, () => {
    sky('#5fb7e8', '#ffe1a3'); cloud(180 + t * 10, 280, 0.9); cloud(820 + t * 8, 210, 0.65); sun(860, 300, 70, '#ffe28a', 12, t);
  });
  withCam(cam, 0.65, () => {
    // school building left
    brickPattern(-80, 360, 480, 760, '#f0d39a');
    rr(-80, 320, 480, 58, 10, COL.coral, COL.ink, 8); text('SCHOOL', 160, 350, 48, { fill: COL.white, stroke: COL.ink, lw: 6 });
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) rr(40 + i * 150, 460 + j * 180, 110, 120, 8, '#d1efff', COL.ink, 6);
    rr(110, 820, 220, 240, 12, '#7a4a2e', COL.ink, 8); rr(130, 842, 180, 218, 6, '#9b6640', COL.ink, 5);
    // chain across gate
    for (let i = 0; i < 12; i++) ell(122 + i * 16, 930 + Math.sin(i * 0.9) * 10, 11, 7, '#9aa3b0', COL.ink, 4, (i % 2 ? 0.6 : -0.6));
    rr(198, 956, 46, 54, 9, COL.mustard, COL.ink, 6); ell(221, 974, 8, 8, COL.ink, null, 0);
    const p1 = pop(t, 24.78, 0.25);
    ctx.save(); ctx.translate(300, 700); ctx.scale(0.5 + 0.5 * p1, 0.5 + 0.5 * p1);
    signBoard('SCHOOLS CLOSED', 0, 0, 350, 96, COL.red, COL.white, { rot: -4, size: 38, maxW: 310 });
    ctx.restore();
    // center wall / no demonstrations sign
    brickPattern(420, 500, 330, 620, '#8ad7c7');
    const p2 = pop(t, 26.32, 0.25);
    ctx.save(); ctx.translate(585, 730); ctx.scale(0.5 + 0.5 * p2, 0.5 + 0.5 * p2);
    signBoard('NO DEMONSTRATIONS', 0, 0, 340, 100, COL.yellow, COL.red, { rot: 2, size: 32, maxW: 300 });
    // crossed protest placard icon
    poly([[-70, 130], [70, 130], [70, 210], [-70, 210]], COL.cream, COL.ink, 5);
    line([[-52, 170], [52, 170]], COL.ink, 5); line([[-84, 130], [84, 210]], COL.red, 10); line([[84, 130], [-84, 210]], COL.red, 10);
    ctx.restore();
    // clock tower right
    brickPattern(760, 420, 300, 760, '#e9a98f');
    rr(760, 294, 300, 136, 14, COL.navy, COL.ink, 8); text('CURFEW', 910, 340, 42, { fill: COL.yellow, stroke: COL.ink, lw: 6 }); text('12AM – 4AM', 910, 394, 30, { fill: COL.white, stroke: COL.ink, lw: 5 });
    const cg = 1 + 0.06 * Math.exp(-(((t - 28.0) / 0.16) ** 2));
    ctx.save(); ctx.translate(910, 620); ctx.scale(cg, cg);
    ell(0, 0, 102, 102, COL.cream, COL.ink, 9); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line([[Math.cos(a) * 76, Math.sin(a) * 76], [Math.cos(a) * 90, Math.sin(a) * 90]], COL.ink, 4); }
    const hand = t > 27.96 ? -Math.PI / 2 : -Math.PI / 2 + (t - 24.85) * 0.2;
    line([[0, 0], [Math.cos(hand) * 52, Math.sin(hand) * 52]], COL.ink, 9); line([[0, 0], [Math.cos(hand + 1.2) * 74, Math.sin(hand + 1.2) * 74]], COL.red, 6); ell(0, 0, 9, 9, COL.ink, null, 0);
    ctx.restore();
    // crescent moon
    if (t > 27.95) { const p = pop(t, 27.98, 0.25); ctx.save(); ctx.translate(850, 860); ctx.scale(p, p); ctx.fillStyle = COL.yellow; ctx.beginPath(); ctx.arc(0, 0, 62, 0.4, Math.PI * 1.75); ctx.arc(26, -10, 50, Math.PI * 1.72, 0.5, true); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
  });
  withCam(cam, 1.0, () => {
    rr(-400, 1120, 1900, 900, 0, '#6d6577', null, 0); rr(-400, 1140, 1900, 100, 0, '#d9c8a7', COL.ink, 7);
    for (let i = 0; i < 7; i++) rr(-200 + i * 220, 1320, 100, 18, 8, COL.mustard, COL.ink, 4);
    // characters
    actor('eli', 360, 1560 + Math.sin(t * 3.7) * 4, 1.02, { expr: 'nervous', look: 0.4, L: 'hang', R: 'chin' });
    actor('student2', 620, 1500, 0.95, { expr: 'bored', look: -0.2, L: 'hip', R: 'hold', propR: 'book' });
    actor('guard', 930, 1490, 1.04, { expr: 'stern', look: -0.5, L: 'hip', R: 'point' }, true);
    actor('miko', 200, 1690 + Math.sin(t * 3.2) * 4, 1.36, { expr: t > 27.96 ? 'shock' : 'nervous', look: t < 26.2 ? -0.4 : 0.45, L: 'hang', R: t > 27.96 ? 'mouth' : 'chin', talk: 0 });
    // foreground bicycle / plant
    ell(90, 1750, 55, 55, null, COL.ink, 8); ell(230, 1750, 55, 55, null, COL.ink, 8); line([[90, 1750], [160, 1690], [230, 1750]], COL.ink, 6); line([[160, 1690], [180, 1740]], COL.ink, 6);
    plant(1020, 1790, 1.2);
  });
});

// ============================================================
// SCENE 6 — Kabataang Makabayan activists / underground / NPA
// ============================================================
scene(6, 29.55, 37.15, [
  [29.55, 500, 950, 1.03, -1.2], [30.2, 360, 760, 1.16, 1.2], [31.8, 330, 720, 1.26, -1.0],
  [33.5, 360, 760, 1.18, 1.0], [34.25, 700, 820, 1.16, -1.2], [35.45, 820, 760, 1.24, 1.0], [37.15, 760, 780, 1.16, -1.0],
], (t, cam) => {
  withCam(cam, 0.25, () => {
    sky('#5cc4ec', '#ffe0a6'); cloud(200 + t * 10, 280, 0.9); cloud(820 + t * 7, 210, 0.7); sun(860, 290, 68, '#ffe388', 12, t);
  });
  withCam(cam, 0.65, () => {
    // alley walls
    brickPattern(-220, 380, 640, 820, '#f0c59b');
    rr(-220, 340, 640, 55, 10, COL.coral, COL.ink, 8); text('ALLEY 7', 100, 368, 38, { fill: COL.white, stroke: COL.ink, lw: 6 });
    // big mural banner KABATAANG MAKABAYAN
    ctx.save(); ctx.translate(170, 560); ctx.rotate(-2 * Math.PI / 180);
    rr(-250, -64, 500, 128, 14, COL.teal, COL.ink, 8); rr(-236, -50, 472, 100, 8, null, COL.yellow, 4);
    text('KABATAANG', 0, -20, 50, { fill: COL.yellow, stroke: COL.ink, lw: 7 });
    text('MAKABAYAN', 0, 32, 50, { fill: COL.white, stroke: COL.ink, lw: 7 });
    ctx.restore();
    // table with printing press / typewriter / leaflets
    rr(60, 1040, 400, 140, 14, '#8a5a34', COL.ink, 8); rr(90, 1000, 340, 46, 10, '#b07a45', COL.ink, 7);
    rr(130, 890, 150, 116, 14, '#6b6f83', COL.ink, 7); rr(150, 866, 110, 40, 8, '#8e93a8', COL.ink, 6); for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) ell(162 + c * 15, 902 + r * 20, 4, 4, COL.cream, COL.ink, 2);
    for (let i = 0; i < 5; i++) paperBit(340 + i * 24, 960 + (i % 2) * 12, 0.75, 0.1 + i * 0.08, COL.cream);
    // right side: underground trapdoor and far hills
    brickPattern(660, 520, 500, 700, '#a9c9e6'); rr(640, 480, 540, 50, 8, '#7a879b', COL.ink, 7);
    // trapdoor with lantern
    rr(700, 1040, 180, 190, 12, '#3d2f2a', COL.ink, 8); rr(716, 1058, 148, 174, 8, '#1d2433', COL.ink, 4);
    for (let i = 0; i < 4; i++) rr(730, 1080 + i * 36, 120 - i * 18, 12, 4, '#58657a', COL.ink, 3);
    glow(900, 1030, 150, 'rgba(255,220,120,.4)'); rr(880, 1010, 44, 54, 10, COL.yellow, COL.ink, 6); line([[902, 1010], [902, 986]], COL.ink, 5); ell(902, 986, 8, 8, null, COL.ink, 5);
    signBoard('UNDERGROUND', 850, 930, 250, 58, COL.purple, COL.white, { rot: 2, size: 27, maxW: 220 });
    curveArrow(790, 960, 790, 1120, COL.yellow, 10, -40);
    // hills visible upper right
    if (t > 35.1) {
      const p = pop(t, 35.1, 0.3); ctx.save(); ctx.globalAlpha *= p;
      poly([[760, 990], [860, 720], [960, 900], [1040, 760], [1160, 990]], '#6cbf73', COL.ink, 8);
      poly([[820, 800], [860, 720], [905, 790]], '#9fe0a0', COL.ink, 5);
      signBoard('NPA', 1000, 780, 140, 66, COL.red, COL.yellow, { rot: -3, size: 38 });
      for (let i = 0; i < 3; i++) { const x = 880 + i * 58, y = 900 + (i % 2) * 14; ctx.save(); ctx.translate(x, y); ctx.scale(0.4, 0.4); ctx.fillStyle = '#2e2a3a'; ctx.beginPath(); ctx.ellipse(0, -350, 80, 90, 0, 0, 7); ctx.fill(); ctx.fillRect(-70, -270, 140, 250); ctx.fillRect(-50, -20, 40, 120); ctx.fillRect(15, -20, 40, 120); ctx.restore(); }
      ctx.restore();
    }
    // hunt stamp after 32.3
    if (t > 32.3) { const p = pop(t, 32.34, 0.25); ctx.save(); ctx.translate(480, 810); ctx.scale(p, p); signBoard('HUNTED', 0, 0, 230, 84, COL.red, COL.yellow, { rot: 6, size: 48 }); ctx.restore(); }
  });
  withCam(cam, 1.0, () => {
    rr(-400, 1120, 1900, 900, 0, '#6c6575', null, 0); rr(-400, 1140, 1900, 100, 0, '#d9c8a7', COL.ink, 7);
    // student activists
    actor('lina', 310, 1460 + Math.sin(t * 3.6) * 4, 1.18, { expr: t > 32.3 ? 'nervous' : 'grin', look: t > 34 ? 0.7 : -0.4, L: 'hip', R: t > 32 ? 'mouth' : 'hold', propR: 'scroll', talk: t > 29.7 && t < 31.5 ? 0.45 : 0 });
    actor('ben', 470, 1440 + Math.sin(t * 4.0) * 4, 0.98, { expr: t > 32.3 ? 'shock' : 'smile', look: -0.4, L: 'hold', R: 'hold', propL: 'book', propR: 'scroll' });
    actor('student3', 620, 1430 + Math.sin(t * 4.4) * 4, 0.92, { expr: 'nervous', look: t > 34 ? 0.7 : -0.5, L: 'hang', R: 'hold', propR: 'scroll' });
    // activists moving toward trapdoor / hills
    if (t > 34.0) { const k = easeOut(seg(t, 34.05, 35.1)); actor('ben', lerp(470, 760, k), 1440 - k * 150, 0.92 - k * 0.18, { expr: 'nervous', look: 0.5, L: 'hang', R: 'hang' }); }
    // soldiers approaching left
    actor('soldier1', Math.min(280, -160 + (t - 29.55) * 95), 1450 + Math.sin(t * 4) * 3, 1.05, { expr: 'stern', look: 0.6, walk: t * 1.8, L: 'hang', R: 'point' });
    actor('soldier2', Math.min(380, -100 + (t - 29.55) * 95), 1420, 0.94, { expr: 'bored', look: 0.5, walk: t * 1.8, L: 'cross', R: 'hang' });
    // Miko & Eli watching
    actor('eli', 210, 1670 + Math.sin(t * 3.4) * 3, 0.95, { expr: 'shock', look: 0.5, L: 'hang', R: 'mouth' });
    actor('miko', 90, 1720 + Math.sin(t * 3.0) * 3, 1.3, { expr: t > 34 ? 'think' : 'nervous', look: t > 34 ? 0.7 : 0.45, L: 'hang', R: 'chin' });
    // falling leaflets in scene
    for (let i = 0; i < 6; i++) { const p = ((t * 0.5 + i * 0.18) % 1); paperBit(540 + Math.sin(i * 2 + t) * 120, 1050 + p * 380, 0.65, t * 1.5 + i, COL.cream); }
    plant(-70, 1790, 1.2);
  });
});

// ============================================================
// SCENE 7 — seatmate whispers + haircut
// ============================================================
scene(7, 37.15, 41.2, [
  [37.15, 520, 950, 1.03, -1.0], [38.25, 470, 960, 1.15, 1.0], [39.8, 520, 920, 1.22, -0.8],
  [40.05, 720, 900, 1.16, 1.2], [41.2, 760, 880, 1.28, -1.0],
], (t, cam) => {
  const wipeK = seg(t, 39.88, 40.12);
  withCam(cam, 0.25, () => {
    sky('#f3a85d', '#ffe8b5'); cloud(180 + t * 8, 280, 0.9); cloud(840 + t * 6, 200, 0.6); sun(840, 280, 64, '#ffecab', 12, t);
  });
  withCam(cam, 0.65, () => {
    // left street wall + posters
    brickPattern(-160, 400, 460, 760, '#d8c4a2');
    signBoard('DAILY NEWS', 100, 500, 300, 78, COL.navy, COL.yellow, { rot: -2, size: 40 });
    rr(40, 580, 230, 280, 10, '#f2e6cf', COL.ink, 7); text('CURFEW', 155, 640, 44, { fill: COL.red, stroke: COL.ink, lw: 6 }); text('12 AM – 4 AM', 155, 700, 30, { fill: COL.navy, stroke: null, lw: 0 }); for (let i = 0; i < 5; i++) line([[66, 754 + i * 18], [244, 754 + i * 18]], 'rgba(40,40,60,.5)', 4);
    // center wall clock/posters
    brickPattern(300, 500, 390, 700, '#f2bd9f');
    signBoard('OBEY', 495, 570, 200, 74, COL.red, COL.yellow, { rot: 2, size: 42 });
    rr(380, 690, 230, 200, 12, COL.cream, COL.ink, 7); text('KEEP', 495, 742, 42, { fill: COL.navy, stroke: null, lw: 0 }); text('CALM', 495, 794, 42, { fill: COL.navy, stroke: null, lw: 0 }); text('AND QUIET', 495, 846, 26, { fill: COL.red, stroke: null, lw: 0 });
    // barber shop right
    brickPattern(740, 420, 520, 760, '#8edbd0');
    rr(740, 380, 520, 60, 10, COL.coral, COL.ink, 8); text('BARBER', 1000, 410, 46, { fill: COL.white, stroke: COL.ink, lw: 6 });
    // barber pole
    rr(800, 620, 46, 260, 14, COL.white, COL.ink, 7);
    for (let i = 0; i < 8; i++) { ctx.save(); ctx.beginPath(); ctx.rect(802, 622, 42, 256); ctx.clip(); line([[790 + i * 38 + (t * 40) % 38, 620], [750 + i * 38 + (t * 40) % 38, 900]], i % 2 ? COL.red : COL.blue, 14); ctx.restore(); }
    rr(790, 590, 66, 34, 10, COL.navy, COL.ink, 7); rr(790, 874, 66, 34, 10, COL.navy, COL.ink, 7);
    // barber mirror & chair
    rr(900, 700, 220, 220, 18, '#cdefff', COL.ink, 8); rr(920, 720, 180, 180, 10, null, COL.ink, 4);
    rr(880, 1100, 270, 230, 20, '#7a4b31', COL.ink, 9); rr(900, 1080, 230, 70, 18, COL.coral, COL.ink, 7);
    rr(960, 1320, 110, 50, 12, '#4a4f63', COL.ink, 7); ell(1015, 1360, 60, 18, '#3a3d4a', COL.ink, 5);
    if (t > 40.0) { text('SNIP!', 1050, 1010, 52, { fill: COL.red, stroke: COL.ink, lw: 7, rot: -8 + Math.sin(t * 12) * 4 }); }
  });
  withCam(cam, 1.0, () => {
    rr(-400, 1140, 1900, 880, 0, '#6e6878', null, 0); rr(-400, 1150, 1900, 100, 0, '#d8c8a4', COL.ink, 7);
    // background jeepney passing (wipe)
    if (t < 40.12) jeepney(lerp(1100, -340, wipeK), 1370, 1.25, COL.teal, true, t);
    if (t < 39.95) {
      // whisper two-shot
      actor('eli', 350, 1540 + Math.sin(t * 3.8) * 3, 1.06, { expr: 'nervous', look: 0.5, L: 'hip', R: t > 38.8 ? 'mouth' : 'hold', talk: t > 38.85 && t < 39.7 ? 0.5 : 0 });
      actor('miko', 620, 1570 + Math.sin(t * 3.4) * 3, 1.38, { expr: 'nervous', look: -0.5, L: 'hang', R: 'chin', headTilt: -3 });
      if (t > 38.86) { const p = pop(t, 38.88, 0.24); ctx.save(); ctx.translate(520, 1040); ctx.scale(p, p); bubble('KEEP YOUR HEAD DOWN', 0, 0, 360, { bg: COL.white, fg: COL.red, size: 42, tail: 'left', rot: -3 }); ctx.restore(); }
      actor('guard', 920, 1500 + Math.sin(t * 4) * 2, 1.03, { expr: 'stern', look: -0.5, walk: t * 1.2, L: 'hang', R: 'hold', propR: 'clipboard' }, true);
      actor('lola', 120, 1560 + Math.sin(t * 3.1) * 3, 0.98, { expr: 'nervous', look: 0.4, L: 'hip', R: 'mouth' });
    } else {
      // barber chair scene, wipe done
      // Miko seated in chair (seat pose origin)
      actor('barber', 790, 1410 + Math.sin(t * 3.8) * 2, 1.14, { expr: 'smile', look: 0.4, L: 'point', R: 'hold', propR: 'magnifier' });
      ctx.save(); ctx.translate(1050, 1410); ctx.scale(1.28, 1.28); ctx.translate(-1050, -1410);
      // seat pose: origin at seat (y=1350)
      ctx.save(); ctx.translate(1015, 1260); ctx.scale(1.28, 1.28); rick(ctx, CAST.miko, { pose: 'sit', expr: 'nervous', look: -0.4, L: 'hang', R: 'hang', talk: 0 }); ctx.restore();
      ctx.restore();
      // barber cape
      poly([[900, 1260], [1130, 1260], [1150, 1430], [880, 1430]], '#8fd3e8', COL.ink, 7);
      // snipping scissors + falling hair
      const sn = Math.sin(t * 16) * 0.25;
      ctx.save(); ctx.translate(1040, 1110); ctx.rotate(sn); line([[-16, 0], [52, -18]], '#d6dde6', 8); line([[-16, 0], [52, 18]], '#d6dde6', 8); ell(-16, 0, 8, 8, COL.red, COL.ink, 4); ctx.restore();
      for (let i = 0; i < 7; i++) { const p = ((t - 40.05) * 1.1 + i * 0.16) % 1; ctx.save(); ctx.translate(1020 + Math.sin(i * 3 + t * 3) * 70, 1120 + p * 280); ctx.rotate(p * 5 + i); ell(0, 0, 12, 24, '#241a17', COL.ink, 4); ctx.restore(); }
      actor('eli', 520, 1580 + Math.sin(t * 3.7) * 3, 1.0, { expr: 'grin', look: 0.6, L: 'hip', R: 'hold', propR: 'magnifier' });
      actor('lola', 250, 1630 + Math.sin(t * 3.0) * 3, 0.95, { expr: 'nervous', look: 0.5, L: 'hip', R: 'mouth' });
    }
    plant(-60, 1790, 1.2); lamp(40, 1770, true, COL.mustard);
  });
});

// ============================================================
// SCENE 8 — inside, state TV promises a New Society
// ============================================================
scene(8, 41.2, 44.55, [
  [41.2, 520, 950, 1.03, 1.2], [42.0, 500, 890, 1.16, -1.0], [42.85, 680, 860, 1.26, 1.2], [44.55, 700, 860, 1.32, -0.8],
], (t, cam) => {
  withCam(cam, 0.35, () => {
    // wallpaper
    rr(-300, -200, 1700, 2200, 0, '#e9a46f', null, 0);
    for (let i = 0; i < 17; i++) for (let j = 0; j < 13; j++) { const x = -180 + i * 100, y = -80 + j * 150 + (i % 2) * 70; ell(x, y, 18, 26, i % 2 ? '#f5c08a' : '#d98a59', null, 0); }
    // window with patrol searchlight
    rr(40, 360, 350, 500, 16, '#22314f', COL.ink, 9); rr(60, 380, 145, 220, 8, '#7db8e8', COL.ink, 6); rr(225, 380, 145, 220, 8, '#7db8e8', COL.ink, 6); rr(60, 630, 145, 210, 8, '#7db8e8', COL.ink, 6); rr(225, 630, 145, 210, 8, '#7db8e8', COL.ink, 6);
    // curtains
    poly([[10, 330], [120, 340], [95, 900], [10, 920]], COL.teal, COL.ink, 8); poly([[420, 330], [330, 340], [355, 900], [420, 920]], COL.teal, COL.ink, 8);
    // searchlight sweep
    const sx = 120 + Math.sin(t * 2.5) * 40; poly([[sx, 500], [sx + 190, 380], [sx + 230, 760], [sx, 620]], 'rgba(255,245,180,.25)', null, 0);
    // shelf & family photo/clock
    rr(30, 960, 360, 30, 8, '#8a5a34', COL.ink, 6); rr(90, 880, 90, 80, 8, COL.cream, COL.ink, 5); ell(135, 920, 24, 24, COL.ink, null, 0); line([[135, 920], [135, 902]], COL.red, 4); line([[135, 920], [152, 932]], COL.ink, 4);
  });
  withCam(cam, 0.75, () => {
    // floor & rug
    rr(-300, 1260, 1700, 400, 0, '#7a4b31', null, 0); ell(540, 1520, 620, 210, '#c95c55', COL.ink, 8); ell(540, 1520, 500, 155, null, '#f4bd45', 6); ell(540, 1520, 380, 110, null, '#f4bd45', 4);
    // TV cabinet right
    rr(600, 760, 420, 360, 24, '#6b4329', COL.ink, 10); rr(620, 780, 380, 290, 14, '#222a3c', COL.ink, 8);
    // TV screen content with Marcos
    ctx.save(); ctx.beginPath(); ctx.roundRect(636, 796, 348, 258, 10); ctx.clip();
    rr(636, 796, 348, 258, 0, '#ffe6a6', null, 0);
    for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate(810, 900); ctx.rotate(i * Math.PI / 6 + t * 0.3); poly([[0, 0], [-18, -180], [18, -180]], i % 2 ? 'rgba(255,255,255,.35)' : 'rgba(240,138,60,.35)', null, 0); ctx.restore(); }
    ctx.save(); ctx.translate(740, 1030 + Math.sin(t * 4) * 4); ctx.scale(0.58, 0.58); rick(ctx, CAST.marcos, { expr: 'grin', look: 0.1, L: 'hip', R: 'wave', talk: 0.45 }); ctx.restore();
    text('NEW SOCIETY!', 900, 862, 36, { fill: COL.red, stroke: COL.ink, lw: 6, rot: -3 });
    rr(636, 1014, 348, 40, 0, COL.red, null, 0); text('MARCOS ON TV', 810, 1034, 25, { fill: COL.white, stroke: null, lw: 0 });
    ctx.restore();
    // knobs
    ell(890, 1138, 16, 16, COL.mustard, COL.ink, 5); ell(950, 1138, 16, 16, COL.coral, COL.ink, 5); rr(720, 1120, 80, 20, 8, COL.ink, null, 0);
  });
  withCam(cam, 1.0, () => {
    // characters: Miko (on floor hugging knees), Eli, Lola
    actor('miko', 340, 1520 + Math.sin(t * 3.1) * 3, 1.25, { pose: 'sit', expr: t > 42.7 ? 'bored' : 'nervous', look: 0.55, L: 'cross', R: 'cross', talk: 0 });
    actor('eli', 510, 1540 + Math.sin(t * 3.6) * 3, 0.98, { pose: 'sit', expr: t > 42.7 ? 'shock' : 'nervous', look: 0.6, L: 'hang', R: 'mouth' });
    actor('lola', 180, 1500 + Math.sin(t * 3.2) * 3, 1.02, { expr: 'smile', look: 0.5, L: 'hip', R: 'hold', propR: 'coffee' });
    // speech bubble from TV
    if (t > 42.7) { const p = pop(t, 42.7, 0.25); ctx.save(); ctx.translate(690, 700); ctx.scale(p, p); bubble('A NEW SOCIETY!', 0, 0, 330, { bg: COL.yellow, fg: COL.ink, size: 42, tail: 'right', rot: -3 }); ctx.restore(); }
    // coffee table
    rr(580, 1530, 280, 34, 10, '#a16b40', COL.ink, 7); rr(620, 1564, 22, 100, 6, '#8a5a34', COL.ink, 5); rr(800, 1564, 22, 100, 6, '#8a5a34', COL.ink, 5);
    plant(70, 1690, 1.1);
  });
});

// ============================================================
// SCENE 9 — Wait, what can one student do?
// ============================================================
scene(9, 44.55, 47.3, [
  [44.55, 540, 960, 1.02, -2.0], [45.05, 540, 900, 1.14, 2.0], [45.85, 540, 890, 1.3, -1.0], [47.3, 540, 900, 1.18, 1.2],
], (t, cam) => {
  withCam(cam, 0.2, () => {
    sky('#2f348a', '#6b5cc9'); // deep thought space
    for (let i = 0; i < 24; i++) { const x = (i * 197 + Math.sin(t * 0.6 + i) * 40) % 1300 - 100, y = (i * 113 + t * 24) % 1800; ell(x, y, 4 + (i % 3) * 3, 4 + (i % 3) * 3, i % 2 ? '#ffe08a' : '#8ff0e0', null, 0); }
  });
  withCam(cam, 0.65, () => {
    // swirling thought cloud rings
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(540, 940); ctx.rotate(t * (0.2 + i * 0.08) * (i % 2 ? -1 : 1)); ell(0, 0, 300 + i * 110, 110 + i * 30, null, i % 2 ? 'rgba(255,224,138,.4)' : 'rgba(143,240,224,.35)', 10); ctx.restore(); }
  });
  withCam(cam, 1.0, () => {
    // three thought bubbles/choices
    const bubs = [
      ['lina', 210, 610, COL.mint, 'SPEAK?'],
      ['ben', 880, 610, COL.mustard, 'FIGHT?'],
      ['lola', 220, 1320, COL.pink, 'HIDE?'],
    ];
    bubs.forEach(([k, x, y, col, lab], i) => {
      const p = pop(t, 44.58 + i * 0.14, 0.28);
      ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
      ell(0, 0, 150, 150, 'rgba(255,255,255,.15)', COL.white, 6);
      ctx.save(); ctx.translate(0, 120); ctx.scale(0.72, 0.72); rick(ctx, CAST[k], { expr: i === 0 ? 'grin' : i === 1 ? 'stern' : 'nervous', look: i === 0 ? 0.5 : -0.5, L: 'hang', R: i === 2 ? 'mouth' : 'point', talk: 0 }); ctx.restore();
      bubble(lab, 0, -155, 170, { bg: col, fg: COL.ink, size: 38, tail: 'left', rot: i % 2 ? 4 : -4 });
      ctx.restore();
    });
    // Miko center thinking
    actor('miko', 540, 1660 + Math.sin(t * 3.3) * 4, 1.42, { expr: 'think', look: Math.sin(t * 2) * 0.45, L: 'hip', R: 'chin', talk: 0 });
    for (let i = 0; i < 5; i++) { const a = t * 1.4 + i * 1.25, x = 540 + Math.cos(a) * 300, y = 980 + Math.sin(a) * 200; text('?', x, y, 64 + i * 6, { fill: i % 2 ? COL.yellow : COL.pink, stroke: COL.ink, lw: 8, rot: Math.sin(a) * 18 }); }
    // desk/smoke motif small at bottom right? skip; focused thought space
    // sparkles
    for (let i = 0; i < 12; i++) { const x = 100 + (i * 167) % 900, y = 300 + (i * 149 + Math.sin(t * 2 + i) * 20) % 1400; line([[x - 12, y], [x + 12, y]], COL.yellow, 5); line([[x, y - 12], [x, y + 12]], COL.yellow, 5); }
  });
});

// ============================================================
// SCENE 10 — remembering / history wall / determination
// ============================================================
scene(10, 47.3, 57.55, [
  [47.3, 540, 960, 1.02, 1.0], [48.4, 360, 780, 1.16, -1.0], [50.0, 360, 780, 1.28, 1.0], [51.55, 640, 760, 1.2, -1.0],
  [53.0, 830, 780, 1.24, 1.0], [54.2, 540, 950, 1.08, -1.2], [56.0, 540, 910, 1.16, 1.0], [57.55, 540, 900, 1.26, -1.2],
], (t, cam) => {
  withCam(cam, 0.25, () => {
    sky('#4bb8e8', '#ffe1a0'); cloud(160 + t * 8, 270, 0.9); cloud(880 + t * 6, 210, 0.65); sun(850, 270, 64, '#ffe58a', 12, t);
  });
  withCam(cam, 0.65, () => {
    // giant memory wall panels
    rr(-200, 360, 1500, 700, 18, '#e9d7b8', COL.ink, 9);
    rr(-200, 330, 1500, 48, 10, COL.purple, COL.ink, 8);
    // 1972 panel
    rr(20, 420, 360, 580, 14, '#c95c55', COL.ink, 8); rr(36, 436, 328, 548, 8, '#fff1d6', COL.ink, 5);
    text('1972', 200, 500, 70, { fill: COL.red, stroke: COL.ink, lw: 7 }); text('MARTIAL LAW', 200, 560, 32, { fill: COL.navy, stroke: null, lw: 0 });
    // mini Marcos + soldiers + newspaper
    ctx.save(); ctx.translate(130, 930); ctx.scale(0.55, 0.55); rick(ctx, CAST.marcos, { expr: 'stern', look: 0.3, L: 'hip', R: 'point', talk: 0.2 }); ctx.restore();
    ctx.save(); ctx.translate(280, 930); ctx.scale(0.48, 0.48); rick(ctx, CAST.soldier1, { expr: 'stern', look: -0.3, L: 'cross', R: 'hang' }); ctx.restore();
    rr(70, 660, 260, 70, 6, COL.cream, COL.ink, 4); text('PROCLAMATION 1081', 200, 696, 22, { fill: COL.navy, stroke: null, lw: 0 });
    // center newspaper headlines
    rr(410, 420, 340, 580, 14, '#f3ead6', COL.ink, 8);
    rr(426, 436, 308, 48, 6, COL.ink, null, 0); text('DAILY RECORD', 580, 461, 26, { fill: COL.yellow, stroke: null, lw: 0 });
    const pA = pop(t, 48.24, 0.26), pB = pop(t, 49.7, 0.26);
    ctx.save(); ctx.translate(580, 560); ctx.scale(0.45 + 0.55 * pA, 0.45 + 0.55 * pA); rr(-150, -44, 300, 88, 8, COL.red, COL.ink, 6); text('THOUSANDS DETAINED', 0, 0, 30, { fill: COL.white, stroke: COL.ink, lw: 4, maxW: 280 }); ctx.restore();
    ctx.save(); ctx.translate(580, 680); ctx.scale(0.45 + 0.55 * pB, 0.45 + 0.55 * pB); rr(-160, -48, 320, 96, 8, COL.mustard, COL.ink, 6); text('3,240 KILLED', 0, -10, 38, { fill: COL.red, stroke: COL.ink, lw: 5 }); text('1972–1981', 0, 28, 20, { fill: COL.navy, stroke: null, lw: 0 }); ctx.restore();
    for (let i = 0; i < 3; i++) line([[440, 760 + i * 26], [720 - i * 30, 760 + i * 26]], 'rgba(40,40,60,.45)', 4);
    // candle / flowers
    rr(520, 850, 22, 70, 4, COL.cream, COL.ink, 4); ell(531, 842, 10, 16, COL.yellow, COL.ink, 4); ell(600, 890, 24, 24, COL.pink, COL.ink, 4); plant(680, 920, 0.55);
    // right timeline panel 1981 / 1986
    rr(780, 420, 430, 580, 14, '#8edbd0', COL.ink, 8);
    const pC = pop(t, 51.48, 0.26), pD = pop(t, 52.4, 0.26);
    ctx.save(); ctx.translate(995, 520); ctx.scale(0.5 + 0.5 * pC, 0.5 + 0.5 * pC); signBoard('1981', 0, 0, 240, 86, COL.yellow, COL.navy, { rot: -2, size: 54, sub: 'MARTIAL LAW LIFTED', subCol: COL.red }); ctx.restore();
    ctx.save(); ctx.translate(995, 680); ctx.scale(0.5 + 0.5 * pD, 0.5 + 0.5 * pD); signBoard('1986', 0, 0, 260, 92, COL.coral, COL.white, { rot: 2, size: 58, sub: 'PEOPLE POWER', subCol: COL.yellow }); ctx.restore();
    // mini 1986 crowd on panel
    ctx.save(); ctx.translate(850, 920); ctx.scale(0.38, 0.38); rick(ctx, CAST.lina, { expr: 'grin', look: 0.4, L: 'up', R: 'up' }); ctx.restore();
    ctx.save(); ctx.translate(970, 920); ctx.scale(0.38, 0.38); rick(ctx, CAST.ben, { expr: 'grin', look: -0.3, L: 'up', R: 'up' }); ctx.restore();
    ctx.save(); ctx.translate(1080, 920); ctx.scale(0.38, 0.38); rick(ctx, CAST.lola, { expr: 'smile', look: 0.1, L: 'wave', R: 'hang' }); ctx.restore();
  });
  withCam(cam, 1.0, () => {
    rr(-400, 1100, 1900, 920, 0, '#68c274', null, 0); rr(-400, 1120, 1900, 110, 0, '#f0c987', COL.ink, 7);
    // Miko observing then stepping forward determined
    const k = easeOut(seg(t, 54.0, 54.9));
    const mx = lerp(190, 540, k), my = lerp(1500, 1460, k);
    if (t < 54.6) {
      actor('eli', 120, 1660 + Math.sin(t * 3.2) * 3, 0.95, { expr: 'think', look: 0.5, L: 'hang', R: 'chin' });
    } else {
      actor('eli', 260, 1660 + Math.sin(t * 3.6) * 4, 1.02, { expr: 'grin', look: 0.4, L: 'up', R: 'wave' });
      actor('lina', 380, 1640 + Math.sin(t * 3.8) * 4, 1.05, { expr: 'grin', look: 0.5, L: 'hip', R: 'up' });
      actor('ben', 700, 1650 + Math.sin(t * 4.0) * 4, 0.92, { expr: 'smile', look: 0.3, L: 'up', R: 'hip' });
      actor('lola', 830, 1680 + Math.sin(t * 3.0) * 4, 0.96, { expr: 'smile', look: 0.2, L: 'hip', R: 'wave' });
    }
    actor('miko', mx, my + Math.sin(t * 3.4) * 4, 1.4 + k * 0.06, { expr: t < 54.2 ? 'think' : 'grin', look: t < 54.2 ? 0.45 : 0.2, L: t < 54.2 ? 'chin' : 'hip', R: t < 54.2 ? 'hang' : 'point', talk: 0 });
    if (t < 54.2) actor('miko', 920, 1700, 0.9, { expr: 'nervous', look: -0.5, L: 'hang', R: 'mouth' });
    if (t > 54.3) { const p = pop(t, 54.26, 0.3); ctx.save(); ctx.translate(760, 1260); ctx.scale(p, p); signBoard('SPEAK UP', 0, 0, 260, 84, COL.mustard, COL.ink, { rot: -5, size: 46 }); ctx.restore(); }
    for (let i = 0; i < 5; i++) bird(120 + i * 190 + t * 20, 500 + Math.sin(t * 2 + i) * 18, 0.7, t, i);
    plant(-70, 1780, 1.3); plant(1030, 1790, 1.2);
  });
});

// ============================================================
// SCENE 11 — three choices + comment below
// ============================================================
scene(11, 57.55, 65.3, [
  [57.55, 540, 960, 1.02, 1.0], [58.35, 215, 740, 1.16, -1.2], [59.7, 230, 750, 1.22, 1.0],
  [60.65, 540, 740, 1.16, -1.0], [61.55, 540, 750, 1.22, 1.0], [62.45, 865, 750, 1.16, -1.0],
  [63.7, 870, 760, 1.22, 1.0], [64.12, 540, 940, 1.04, 0.5], [65.3, 540, 925, 1.09, -1.0],
], (t, cam) => {
  withCam(cam, 0.25, () => {
    sky('#4ec6ef', '#ffe8ae'); sun(860, 280, 78, '#ffe58a', 14, t); cloud(180 + t * 8, 260, 0.9); cloud(660 + t * 6, 190, 0.6); flagLine(-200, 300, 1300, 330, 14, t);
  });
  withCam(cam, 0.65, () => {
    // plaza ground
    rr(-400, 1020, 1900, 940, 0, '#6fc878', null, 0); rr(-400, 1010, 1900, 80, 0, '#f2cd8a', COL.ink, 7);
    // top banner
    signBoard('WHAT WOULD YOU DO?', 540, 350, 780, 110, COL.purple, COL.yellow, { rot: -1.5, size: 56, maxW: 700 });
    // three choice panels
    const panel = (x, y, w, h, col, num, title, sub, i) => {
      const p = pop(t, 57.6 + i * 0.12, 0.3);
      ctx.save(); ctx.translate(x, y); ctx.scale(0.65 + 0.35 * p, 0.65 + 0.35 * p);
      ctx.fillStyle = 'rgba(20,15,25,.2)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 18); ctx.fill();
      rr(-w / 2, -h / 2, w, h, 18, col, COL.ink, 9); rr(-w / 2 + 10, -h / 2 + 10, w - 20, 70, 10, COL.cream, COL.ink, 6);
      text(num, -w / 2 + 44, -h / 2 + 46, 46, { fill: COL.red, stroke: COL.ink, lw: 5 });
      text(title, 24, -h / 2 + 46, 30, { fill: COL.ink, stroke: null, lw: 0, maxW: w - 110 });
      text(sub, 0, h / 2 - 22, 22, { fill: COL.ink, stroke: null, lw: 0, maxW: w - 24 });
      ctx.restore();
    };
    panel(200, 690, 310, 360, COL.mint, '1', 'SPREAD INFO', '', 0);
    panel(540, 690, 310, 360, COL.mustard, '2', 'ARMED RESISTANCE', '', 1);
    panel(880, 690, 310, 360, COL.pink, '3', 'STAY SILENT', '', 2);
    // mini scenes inside panels (kept inside each panel frame)
    // 1 leaflets / activists
    ctx.save(); ctx.translate(190, 835); ctx.scale(0.34, 0.34); rick(ctx, CAST.lina, { expr: 'grin', look: 0.4, L: 'hip', R: 'hold', propR: 'scroll', talk: 0.3 }); ctx.restore();
    ctx.save(); ctx.translate(120, 830); ctx.scale(0.26, 0.26); rick(ctx, CAST.ben, { expr: 'smile', look: 0.5, L: 'hold', R: 'hold', propL: 'book', propR: 'scroll' }); ctx.restore();
    for (let i = 0; i < 4; i++) { const p = ((t * 0.6 + i * 0.25) % 1); paperBit(200 + Math.sin(i * 2 + t) * 60, 710 + p * 100, 0.42, t + i, COL.cream); }
    text('STUDENT ACTIVISTS', 200, 612, 21, { fill: COL.ink, stroke: null, lw: 0 });
    // 2 hills + backpackers
    poly([[410, 838], [470, 720], [530, 810], [600, 735], [675, 838]], '#6cbf73', COL.ink, 4);
    ctx.save(); ctx.translate(485, 842); ctx.scale(0.28, 0.28); rick(ctx, CAST.ben, { expr: 'stern', look: 0.2, L: 'hang', R: 'hang' }); ctx.restore();
    ctx.save(); ctx.translate(575, 838); ctx.scale(0.28, 0.28); rick(ctx, CAST.lina, { expr: 'stern', look: -0.2, L: 'hang', R: 'hang' }); ctx.restore();
    text('NPA', 540, 706, 30, { fill: COL.red, stroke: COL.ink, lw: 4, rot: -3 });
    text('HISTORICAL · NPA', 540, 612, 21, { fill: COL.ink, stroke: null, lw: 0 });
    // 3 silent figure under lamp
    ctx.save(); ctx.translate(885, 842); ctx.scale(0.34, 0.34); rick(ctx, CAST.eli, { pose: 'sit', expr: 'nervous', look: -0.4, L: 'cross', R: 'cross' }); ctx.restore();
    ell(805, 715, 22, 22, COL.yellow, COL.ink, 4); line([[805, 715], [840, 715]], COL.ink, 4); text('SHHH', 930, 742, 26, { fill: COL.purple, stroke: COL.ink, lw: 4, rot: 5 });
    text('FOLLOW ORDERS', 880, 612, 21, { fill: COL.ink, stroke: null, lw: 0 });
  });
  withCam(cam, 1.0, () => {
    // Miko + crowd at bottom
    if (t > 64.0) { const p = pop(t, 64.28, 0.26); ctx.save(); ctx.translate(540, 1072); ctx.scale(p, p); ctx.fillStyle = 'rgba(20,15,25,.2)'; ctx.beginPath(); ctx.roundRect(-350 + 8, -44 + 10, 700, 88, 16); ctx.fill(); rr(-350, -44, 700, 88, 16, COL.red, COL.ink, 8); text('COMMENT YOUR CHOICE BELOW', 0, 0, 44, { fill: COL.yellow, stroke: COL.ink, lw: 6, maxW: 660 }); poly([[-32, 72], [32, 72], [0, 112]], COL.red, COL.ink, 6); ctx.restore(); }
    actor('miko', 240, 1770 + Math.sin(t * 3.4) * 4, 1.22, { expr: 'think', look: 0.35, L: 'hip', R: 'chin', talk: 0 });
    actor('eli', 420, 1750 + Math.sin(t * 3.7) * 4, 0.92, { expr: 'grin', look: 0.3, L: 'hip', R: 'wave' });
    actor('lina', 590, 1760 + Math.sin(t * 3.5) * 4, 1.02, { expr: 'grin', look: -0.3, L: 'hip', R: 'point' });
    actor('ben', 760, 1750 + Math.sin(t * 4.0) * 4, 0.88, { expr: 'smile', look: -0.2, L: 'hip', R: 'hold', propR: 'scroll' });
    actor('lola', 930, 1760 + Math.sin(t * 3.1) * 4, 0.94, { expr: 'smile', look: -0.3, L: 'hip', R: 'wave' });
    // disclaimer strip
    rr(54, 1828, 972, 60, 10, 'rgba(255,248,236,.95)', COL.ink, 4);
    text('DRAMATIZED WHAT-IF · HISTORY SOURCED IN DESCRIPTION · NOT A CALL TO ACTION', 540, 1858, 23, { fill: COL.navy, stroke: null, lw: 0, maxW: 930 });
    plant(-60, 1800, 1.2); plant(1030, 1800, 1.1);
  });
});

// ---------------- captions + render ----------------
function captionAt(t) {
  const words = window.WORDS || [];
  if (!words.length) return null;
  let idx = -1;
  for (let i = 0; i < words.length; i++) if (words[i].s <= t + 0.02) idx = i; else break;
  if (idx < 0) return null;
  const w = words[idx], nx = words[idx + 1];
  const end = nx ? Math.min(nx.s, w.e + 0.55) : w.e + 0.7;
  if (t > end + 0.35) return null;
  return { w, t0: w.s };
}
function drawCaption(t) {
  const c = captionAt(t); if (!c) return;
  const p = clamp((t - c.t0) / 0.09);
  const sc = 0.88 + 0.12 * easeBack(p);
  const str = c.w.w.replace(/[.,!?]+$/, '');
  let size = 104; ctx.font = `104px "Lilita One"`; if (ctx.measureText(str).width > 920) size = Math.max(58, size * 920 / ctx.measureText(str).width);
  ctx.save(); ctx.translate(540, 1275); ctx.scale(sc, sc);
  ctx.font = `${size}px "Lilita One"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = '#120d0b'; ctx.strokeText(str, 0, 6);
  ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.strokeText(str, 0, 0);
  ctx.fillStyle = '#ffffff'; ctx.fillText(str, 0, 0);
  ctx.restore();
}
function drawBrand() {
  ctx.save(); ctx.globalAlpha = 0.85; text('PHISTORY', 70, 84, 30, { fill: COL.white, stroke: COL.ink, lw: 5, align: 'left' }); ctx.restore();
}
function renderFrame(f) {
  const t = f / FPS;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
  let idx = 0; for (let i = 0; i < SCENES.length; i++) if (t >= SCENES[i].start) idx = i;
  const tr = 0.26;
  if (idx > 0 && t < SCENES[idx].start + tr / 2) {
    const b = SCENES[idx].start, p = clamp((t - (b - tr / 2)) / tr);
    drawScene(SCENES[idx - 1], t, 1); drawScene(SCENES[idx], t, p);
  } else if (idx < SCENES.length - 1 && t > SCENES[idx].end - tr / 2) {
    const b = SCENES[idx].end, p = clamp((t - (b - tr / 2)) / tr);
    drawScene(SCENES[idx], t, 1); drawScene(SCENES[idx + 1], t, p);
  } else drawScene(SCENES[idx], t, 1);
  ctx.globalAlpha = 1;
  drawBrand();
  drawCaption(t);
  // soft film fade in/out
  if (t < 0.25) { ctx.fillStyle = '#0c1020'; ctx.globalAlpha = 1 - t / 0.25; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (t > 64.65) { ctx.fillStyle = '#0c1020'; ctx.globalAlpha = clamp((t - 64.65) / 0.55); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}
function drawScene(sc, t, alpha) {
  const cam = camFor(sc, t);
  cam.cx += Math.sin(t * 1.7) * 4 + Math.sin(t * 3.1) * 2;
  cam.cy += Math.cos(t * 1.3) * 3;
  cam.roll += Math.sin(t * 2.2) * 0.45;
  ctx.save(); ctx.globalAlpha = alpha; sc.draw(t, cam); ctx.restore();
}
window.renderFrame = renderFrame;
async function init() {
  await document.fonts.load('104px "Lilita One"');
  await document.fonts.ready;
  renderFrame(0);
  window.READY = true;
}
init();
