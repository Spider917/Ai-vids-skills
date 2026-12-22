import { rick } from './rick.js';

const W = 1080, H = 1920, FPS = 30, DUR = 75.3;
const COL = {
  ink: '#2e211d', white: '#fff8ec', skyA: '#4fc3ee', skyB: '#c7f1ff', sun: '#ffd35a',
  teal: '#2fa89a', coral: '#ef6f5c', mustard: '#f4bd45', purple: '#7b5dc9', green: '#57aa5f',
  pink: '#f58da6', brick: '#e87858', navy: '#2b3154', cream: '#fff1d6', road: '#4a4f63',
  blue: '#3f7fe0', orange: '#f08a3c', red: '#d9433a', mint: '#73d6b2', dusk: '#6b58c9', yellow: '#ffd84d',
};
const CAST = {
  joma: { kid: false, outfit: 'suit', top: '#34528c', shirt: '#fff8ec', tie: '#d9433a', pants: '#2c3a66', hairStyle: 'hair', hair: '#231b18', glasses: 'round', shoes: '#241b18' },
  joma_old: { kid: false, outfit: 'trench', top: '#b98a55', shirt: '#fff8ec', tie: '#7b5dc9', pants: '#4c4a5a', hairStyle: 'hair', hair: '#d8d3c8', glasses: 'round', shoes: '#241b18' },
  evangelista: { kid: false, outfit: 'suit', top: '#6f7b78', shirt: '#fff1d6', tie: '#c7362f', trim: '#d9b45a', pants: '#4a3b3a', hat: 'cap', hatCol: '#6b4f3a', hairStyle: 'hair', hair: '#c9c2b6', moustache: '#d0c8bb', shoes: '#241b18' },
  taruc: { kid: false, outfit: 'tee', top: '#f2e2c4', pants: '#5a6b4a', hat: 'straw', moustache: '#2e211d', hairStyle: 'hair', hair: '#231b18', shoes: '#2b2522' },
  taruc1954: { kid: false, outfit: 'suit', top: '#8f8a75', shirt: '#fff1d6', tie: '#5d6b4a', pants: '#4d4b41', hairStyle: 'hair', hair: '#2a211d', moustache: '#2e211d', shoes: '#2b2522' },
  dante: { kid: false, outfit: 'tee', top: '#58734d', pants: '#3f4a3b', hat: 'cap', hatCol: '#3f4a3b', hairStyle: 'hair', hair: '#1f1a17', moustache: '#1f1a17', shoes: '#241b18' },
  marcos: { kid: false, outfit: 'suit', top: '#f1e3c8', shirt: '#fffdf6', tie: '#b33a3a', trim: '#d9b45a', pants: '#3a3440', hairStyle: 'spiky', hair: '#1a1310', glasses: 'aviator', shoes: '#231b18' },
  ramos: { kid: false, outfit: 'suit', top: '#e8e2d2', shirt: '#fffdf6', tie: '#2f5fb3', pants: '#3b4054', hairStyle: 'hair', hair: '#c9c3b8', glasses: 'round', shoes: '#231b18' },
  duterte: { kid: false, outfit: 'suit', top: '#274a78', shirt: '#fffdf6', tie: '#f2c14e', pants: '#2b3040', hairStyle: 'hair', hair: '#c9c3b8', moustache: '#c9c3b8', shoes: '#231b18' },
  general: { kid: false, outfit: 'suit', top: '#48678f', shirt: '#fffdf6', tie: '#1f2a44', trim: '#e5c158', pants: '#2f3a50', hat: 'cap', hatCol: '#3f5678', glasses: 'aviator', hairStyle: 'hair', hair: '#2a201c', shoes: '#1e1b19' },
  spokesman: { kid: false, outfit: 'tee', top: '#d9433a', pants: '#2b3154', hairStyle: 'hair', hair: '#231b18', glasses: 'round', shoes: '#231b18' },
  nia: { kid: false, outfit: 'tee', top: '#f08a3c', pants: '#3b5b9a', hairStyle: 'long', hair: '#2c1f1a', shoes: '#2b2522' },
  tomas: { kid: false, outfit: 'hoodie', top: '#2e8b75', pants: '#31384a', hairStyle: 'spiky', hair: '#221916', print: '#f2c14e', shoes: '#2b2522' },
  rosa: { kid: false, outfit: 'overalls', top: '#f2b733', pants: '#5d86b8', hairStyle: 'bun', hair: '#3a261d', shoes: '#2b2522', patch: '#d9433a' },
  mang: { kid: false, outfit: 'overalls', top: '#e2a13a', pants: '#4c6a8a', hat: 'straw', hairStyle: 'hair', hair: '#3a2a22', moustache: '#3a2a22', shoes: '#2b2522', patch: '#2e8b75' },
  huk1: { kid: false, outfit: 'tee', top: '#e6dcc4', pants: '#4a5c3b', hat: 'straw', hairStyle: 'hair', hair: '#2a1d18', moustache: '#2a1d18', shoes: '#241b18' },
  huk2: { kid: false, outfit: 'overalls', top: '#c9a15a', pants: '#4f5a6a', hat: 'cap', hatCol: '#5a6b4a', hairStyle: 'hair', hair: '#2a1d18', shoes: '#241b18', patch: '#c7362f' },
  npa1: { kid: false, outfit: 'tee', top: '#d9433a', pants: '#3f4a3b', hat: 'cap', hatCol: '#3f4a3b', hairStyle: 'hair', hair: '#231b18', shoes: '#241b18' },
  npa2: { kid: false, outfit: 'tee', top: '#f2c14e', pants: '#3f4a3b', hairStyle: 'long', hair: '#2c1f1a', shoes: '#241b18' },
  npa3: { kid: false, outfit: 'hoodie', top: '#4f7f4f', pants: '#3a4030', hairStyle: 'curly', hair: '#231b18', shoes: '#241b18' },
  soldier1: { kid: false, outfit: 'vest', top: '#5c6b7a', pants: '#3b3f4a', hat: 'cap', hatCol: '#6b5a3a', glasses: 'aviator', shoes: '#1e1b19' },
  soldier2: { kid: false, outfit: 'vest', top: '#5c6b7a', pants: '#3b3f4a', hat: 'cap', hatCol: '#6b5a3a', glasses: 'round', shoes: '#1e1b19' },
  jp: { kid: false, outfit: 'pilot', top: '#6b7a4a', pants: '#444f3a', hat: 'cap', hatCol: '#5b6b3a', hairStyle: 'hair', hair: '#1e1714', shoes: '#241b18' },
  reporter1: { kid: false, outfit: 'tee', top: '#57a773', pants: '#403b35', hairStyle: 'pigtails', hair: '#2b1f1a', glasses: 'round', shoes: '#2b2522' },
  reporter2: { kid: false, outfit: 'hoodie', top: '#7b5dc9', pants: '#31384a', hairStyle: 'curly', hair: '#2a1c17', print: '#f2c14e', shoes: '#2b2522' },
  delegate: { kid: false, outfit: 'suit', top: '#5f6f8f', shirt: '#fff8ec', tie: '#d9433a', pants: '#343b54', hairStyle: 'hair', hair: '#3a2a22', shoes: '#241b18' },
  elder: { kid: false, outfit: 'suit', top: '#7c6a55', shirt: '#fff1d6', tie: '#7b2630', pants: '#3d3830', hairStyle: 'bald', hair: '#d8d0c2', moustache: '#d8d0c2', shoes: '#241b18' },
  rebel: { kid: false, outfit: 'tee', top: '#6b7f8f', pants: '#3a3f48', hairStyle: 'spiky', hair: '#231b18', shoes: '#241b18' },
  sister: { kid: false, outfit: 'tee', top: '#f58da6', pants: '#4d3b63', hairStyle: 'bun', hair: '#3b2a22', shoes: '#2b2522' },
  mediator: { kid: false, outfit: 'suit', top: '#6b6f83', shirt: '#fffdf6', tie: '#f2c14e', pants: '#343b54', hairStyle: 'bald', hair: '#d8d0c2', glasses: 'round', shoes: '#231b18' },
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
// Drifting foreground paper bits, leaves and sparkles: living environment + parallax every frame.
function drawAmbient(t) {
  for (let i = 0; i < 24; i++) {
    const sp = 46 + (i * 37) % 88;
    const x = ((i * 193 + t * sp) % 1320) - 120;
    const y = 130 + ((i * 263) % 1680) + Math.sin(t * 1.3 + i * 1.7) * 42;
    const rot = t * (0.45 + (i % 5) * 0.13) + i;
    ctx.save(); ctx.globalAlpha = 0.78;
    if (i % 3 === 0) leafBit(x, y, 1.05 + (i % 4) * 0.2, rot, i % 2 ? '#4f9b58' : '#8fcf6a');
    else if (i % 3 === 1) paperBit(x, y, 0.85 + (i % 4) * 0.22, rot, i % 2 ? '#fff5dd' : COL.yellow);
    else star(x, y, 11 + (i % 4) * 3.5, i % 2 ? COL.yellow : COL.white, COL.ink, 3, rot);
    ctx.restore();
  }
}
// Foreground wipe objects (Ricks transition toolkit: foregroound colour wipe). Brief, on-model
// objects passing close to the lens at regular story beats so compositions change every ~1.5-2 s.
const WIPE_TIMES = [1.9, 3.8, 7.65, 10.9, 14.87, 20.08, 23.36, 26.1, 27.6, 30.5, 33.36, 36.4, 39.88, 43.46, 46.48, 49.58, 54.45, 56.25, 59.53, 62.8, 64.55, 67.95, 71.35, 72.95];
function drawWipe(t) {
  for (let k = 0; k < WIPE_TIMES.length; k++) {
    const t0 = WIPE_TIMES[k]; const half = 0.23;
    if (t < t0 - half || t > t0 + half) continue;
    const p = (t - (t0 - half)) / (2 * half);
    const e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p);
    const dir = k % 2 ? 1 : -1, v = k % 4;
    const col = [COL.red, COL.cream, COL.teal, COL.yellow][v];
    const cx = dir > 0 ? lerp(-780, 1820, e) : lerp(1820, -780, e);
    ctx.save();
    ctx.translate(cx, 960 + Math.sin(k * 1.7) * 48);
    ctx.rotate((dir > 0 ? -1 : 1) * 0.19 + Math.sin(k * 2.1) * 0.06);
    ctx.scale(0.58, 1);
    if (v === 0) {                       // painted banner band
      gbox(-560, -1500, 1120, 3000, 34, COL.ink, '#1b121c', COL.ink, 0, false);
      gbox(-510, -1420, 1020, 2840, 26, col, mulc2(col, 0.82), COL.ink, 14, false);
      for (let i = 0; i < 7; i++) { ell(-360 + (i % 2) * 720, -1150 + i * 380, 108, 108, null, i % 2 ? COL.yellow : COL.white, 22); }
    } else if (v === 1) {                // oversized printed leaflet / paper
      gbox(-520, -1420, 1040, 2840, 24, COL.cream, '#e8d3aa', COL.ink, 16, false);
      gbox(-460, -1340, 920, 210, 18, COL.red, '#b02d2d', COL.ink, 12, false);
      for (let i = 0; i < 22; i++) { line([[-410, -980 + i * 132], [410 - (i % 3) * 170, -980 + i * 132]], COL.ink, 16); }
    } else if (v === 2) {                // oversized waving flag
      gbox(-550, -1200, 1100, 2400, 18, col, mulc2(col, 0.78), COL.ink, 16, false);
      gbox(-478, -1120, 956, 2240, 8, null, null, COL.yellow, 16, false);
      star(0, 0, 240, COL.yellow, COL.ink, 16);
      for (let i = 0; i < 6; i++) line([[-500, -950 + i * 380], [500, -950 + i * 380]], 'rgba(255,255,255,.25)', 16);
    } else {                              // jungle frond
      gbox(-370, -1500, 150, 3000, 60, '#7a4b31', '#4f301b', COL.ink, 16, false);
      for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(0, -1240 + i * 310); ctx.rotate(0.4 * (i % 2 ? 1 : -1)); ell(0, 0, 500, 176, i % 2 ? COL.green : '#3f8f5a', COL.ink, 16); line([[-360, 0], [400, 0]], '#2b6b45', 12); ctx.restore(); }
      for (let i = 0; i < 5; i++) { ell(-130 + Math.sin(i * 2) * 70, -1200 + i * 560, 64, 64, COL.coral, COL.ink, 10); }
    }
    for (let i = 0; i < 8; i++) { const a = i * 0.8 + k, r = 760 + (i % 3) * 90; ell(Math.cos(a) * r, Math.sin(a) * r * 1.45, 44 + (i % 3) * 20, 44 + (i % 3) * 20, i % 2 ? col : COL.ink, COL.ink, 9); }
    ctx.restore();
  }
}
function applyCam(cam, par = 1) {
  ctx.translate(W / 2, H / 2);
  ctx.rotate(cam.roll * Math.PI / 180);
  ctx.scale(cam.zoom, cam.zoom);
  ctx.translate(-(540 + (cam.cx - 540) * par), -(960 + (cam.cy - 960) * par));
}
function withCam(cam, par, fn) { ctx.save(); applyCam(cam, par); fn(); ctx.restore(); }

// ============================================================
// EXTRA DRAWING HELPERS — all original, shaded + inked
// ============================================================
function gbox(x, y, w, h, r, c1, c2, stroke = COL.ink, lw = 8, shadow = true) {
  if (shadow) { ctx.fillStyle = 'rgba(20,12,28,.20)'; ctx.beginPath(); ctx.roundRect(x + 10, y + 12, w, h, r); ctx.fill(); }
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (c1 && c2) { const g = ctx.createLinearGradient(x, y, x + w * 0.35, y + h); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fill(); }
  if (stroke && lw) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
}
function gell(x, y, rx, ry, c1, c2, stroke = COL.ink, lw = 6, shadow = false) {
  if (shadow) { ctx.fillStyle = 'rgba(20,12,28,.18)'; ctx.beginPath(); ctx.ellipse(x + 6, y + 8, rx, ry, 0, 0, 7); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7);
  if (c1 && c2) { const g = ctx.createRadialGradient(x - rx * 0.35, y - ry * 0.4, rx * 0.1, x, y, Math.max(rx, ry) * 1.2); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fill(); }
  if (stroke && lw) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
function star(x, y, r, fill = COL.mustard, stroke = COL.ink, lw = 6, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke && lw) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
}
function calendar(x, y, w, h, top, big, sub, col, rot = 0, rings = 5) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
  ctx.fillStyle = 'rgba(20,12,28,.2)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 14); ctx.fill();
  gbox(-w / 2, -h / 2, w, h, 14, '#fffdf6', '#f2e7d0', COL.ink, 8, false);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h * 0.28, [14, 14, 0, 0]); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 7; ctx.stroke();
  for (let i = 0; i < rings; i++) { const rx = -w / 2 + w * (i + 0.5) / rings; gbox(rx - 8, -h / 2 - 18, 16, 40, 8, '#e8edf2', '#9aa7b8', COL.ink, 4, false); }
  text(top, 0, -h / 2 + h * 0.14, Math.min(44, h * 0.1), { fill: COL.white, stroke: COL.ink, lw: 5, maxW: w - 20 });
  text(big, 0, h * 0.06, h * 0.3, { fill: col, stroke: COL.ink, lw: 7, maxW: w - 22 });
  if (sub) text(sub, 0, h * 0.34, h * 0.105, { fill: COL.navy, stroke: null, lw: 0, maxW: w - 18 });
  ctx.restore();
}
function newspaper(x, y, w, h, masthead, headline, sub = '', rot = 0, accent = COL.red) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
  ctx.fillStyle = 'rgba(20,12,28,.2)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 10); ctx.fill();
  gbox(-w / 2, -h / 2, w, h, 8, '#fff9e8', '#eadfc6', COL.ink, 7, false);
  ctx.fillStyle = COL.ink; ctx.fillRect(-w / 2 + 14, -h / 2 + 16, w - 28, h * 0.12);
  text(masthead, 0, -h / 2 + 16 + h * 0.06, h * 0.085, { fill: COL.yellow, stroke: null, lw: 0, maxW: w - 36 });
  gbox(-w / 2 + 14, -h / 2 + h * 0.22, w - 28, h * 0.30, 5, accent, accent, COL.ink, 4, false);
  text(headline, 0, -h / 2 + h * 0.37, h * 0.155, { fill: COL.white, stroke: COL.ink, lw: 5, maxW: w - 40 });
  if (sub) text(sub, 0, -h / 2 + h * 0.61, h * 0.095, { fill: COL.ink, stroke: null, lw: 0, maxW: w - 36, weight: '' });
  for (let i = 0; i < 4; i++) line([[-w / 2 + 22, h * 0.06 + i * h * 0.075], [w / 2 - 22 - (i % 2) * w * 0.18, h * 0.06 + i * h * 0.075]], 'rgba(46,33,29,.42)', 4);
  ctx.restore();
}
function rifle(x, y, s = 1, rot = -28, flip = false, wood = '#8a5a34') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(flip ? -s : s, s);
  poly([[-16, 70], [10, 70], [16, -100], [-8, -100]], wood, COL.ink, 4);
  poly([[-9, -96], [13, -96], [9, -250], [-5, -250]], '#50586a', COL.ink, 4);
  line([[-4, -250], [-3, -310]], '#3d4352', 8); line([[-4, -250], [-3, -310]], '#8e98a8', 3);
  poly([[8, -42], [42, -66], [48, -54], [14, -26]], '#6b707c', COL.ink, 4);
  line([[0, -18], [0, 18]], COL.ink, 5); ctx.restore();
}
function bolo(x, y, s = 1, rot = -15) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s);
  rr(-9, -10, 18, 46, 6, '#8a5a34', COL.ink, 4);
  poly([[-14, -10], [-22, -86], [16, -118], [24, -82], [14, -10]], '#cfd8e2', COL.ink, 4);
  line([[-4, -18], [-2, -88]], '#f4fbff', 4); ctx.restore();
}
function candle(x, y, s, t, i = 0, col = '#ffdf7e') {
  const fl = Math.sin(t * 11 + i * 2.1) * 0.12;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  gbox(-13, -88, 26, 88, 7, '#fff6dd', '#e7cf9f', COL.ink, 4, false);
  for (let k = 0; k < 3; k++) line([[-9, -70 + k * 22], [8, -76 + k * 22]], '#d9433a', 5);
  line([[0, -88], [0, -108]], COL.ink, 4);
  ctx.save(); ctx.translate(0, -125); ctx.rotate(fl); const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 26); g.addColorStop(0, '#fffbe0'); g.addColorStop(0.45, col); g.addColorStop(1, 'rgba(255,140,40,.1)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 15, 25, 0, 0, 7); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  glow(0, -125, 80, 'rgba(255,220,110,.34)'); ctx.restore();
}
function birthdayCake(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // stand
  gell(0, 14, 236, 34, '#d7e2ee', '#8594a8', COL.ink, 7, true);
  gbox(-226, -36, 452, 52, 20, '#f5f8fb', '#aebccd', COL.ink, 7, false);
  // bottom tier
  gbox(-198, -160, 396, 130, 26, '#ffcf7d', '#e8994c', COL.ink, 8, false);
  for (let i = 0; i < 11; i++) gell(-176 + i * 35, -160, 25, 24, '#fff8ea', '#f6ddbf', COL.ink, 5);
  for (let i = 0; i < 6; i++) gell(-150 + i * 60, -102, 13, 13, i % 2 ? '#ef6f5c' : '#7b5dc9', COL.ink, 0);
  // middle tier
  gbox(-150, -292, 300, 138, 24, '#f9a7b8', '#e66d8b', COL.ink, 8, false);
  for (let i = 0; i < 9; i++) gell(-130 + i * 33, -290, 23, 20, '#fff8ea', '#f6ddbf', COL.ink, 5);
  for (let i = 0; i < 5; i++) gell(-112 + i * 56, -238, 11, 11, i % 2 ? '#f4bd45' : '#73d6b2', COL.ink, 0);
  // top tier
  gbox(-104, -410, 208, 124, 22, '#8fe3d3', '#34a89a', COL.ink, 8, false);
  for (let i = 0; i < 7; i++) gell(-82 + i * 28, -408, 21, 19, '#fff8ea', '#f6ddbf', COL.ink, 5);
  // topper + candles
  gbox(-110, -496, 220, 78, 16, COL.red, '#a72f2f', COL.ink, 8, false);
  text('MAO 75', 0, -457, 52, { fill: COL.yellow, stroke: COL.ink, lw: 6, maxW: 190 });
  for (let i = 0; i < 5; i++) candle(-88 + i * 44, -496, 0.9, t, i);
  ctx.restore();
}
function paperPlane(x, y, s, rot, col = COL.cream) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); poly([[-26, 8], [28, -14], [4, 20], [-4, 4]], col, COL.ink, 4); line([[-4, 4], [28, -14]], COL.ink, 3); ctx.restore(); }
function confetti(x, y, w, h, t, n = 18, seed = 0) {
  for (let i = 0; i < n; i++) {
    const px = x + ((i * 97 + seed * 31) % w), py = y + ((i * 53 + t * (60 + (i % 5) * 18)) % h);
    const cols = [COL.coral, COL.mustard, COL.teal, COL.pink, COL.blue, COL.mint];
    ctx.save(); ctx.translate(px + Math.sin(t * 2 + i) * 20, py); ctx.rotate(t * (1.5 + (i % 3)) + i); ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-9, -4, 18, 9); ctx.strokeStyle = COL.ink; ctx.lineWidth = 2; ctx.strokeRect(-9, -4, 18, 9); ctx.restore();
  }
}
function redFlag(x, y, h, t, label = '', col = COL.red, labelCol = COL.yellow) {
  line([[x, y], [x, y - h]], '#7a4b31', 12); line([[x, y], [x, y - h]], '#b07a45', 5); ell(x, y - h - 8, 12, 12, COL.mustard, COL.ink, 5);
  const top = y - h, wv = Math.sin(t * 4.2) * 14;
  gbox(x + 4, top + 8, 160, 96, 8, col, col === COL.red ? '#b52f2f' : '#2a8f80', COL.ink, 6, true);
  ctx.save(); ctx.translate(x + 4, top + 8); ctx.transform(1, 0, wv / 300, 1, 0, 0);
  poly([[24, 16], [158, 8 + wv * 0.12], [150, 100 + wv * 0.1], [18, 94]], 'rgba(255,255,255,.10)', null, 0);
  if (label) text(label, 82, 50, 34, { fill: labelCol, stroke: COL.ink, lw: 5, maxW: 136 });
  poly([[-8, 0], [14, 4], [10, 30], [-10, 22]], col, COL.ink, 5);
  ctx.restore();
}
function wheel(x, y, r, t, col = '#596275', spokes = 8, spin = 1) {
  gell(x, y, r, r, '#aeb9c8', '#4b566b', COL.ink, 7);
  gell(x, y, r * 0.74, r * 0.74, '#e8eef5', '#95a2b4', COL.ink, 4);
  for (let i = 0; i < spokes; i++) { const a = t * spin + i * Math.PI * 2 / spokes; line([[x + Math.cos(a) * r * 0.18, y + Math.sin(a) * r * 0.18], [x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7]], col, 6); }
  gell(x, y, r * 0.2, r * 0.2, '#f4bd45', '#d18d1f', COL.ink, 4);
}
function megaphone(x, y, s = 1, rot = 0, col = COL.mustard) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); poly([[-30, -18], [34, -48], [34, 48], [-30, 18]], col, COL.ink, 6); rr(-58, -20, 34, 40, 9, COL.coral, COL.ink, 5); line([[34, -48], [34, 48]], COL.ink, 8); ctx.restore(); }
function mic(x, y, s = 1, col = COL.ink) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line([[0, 60], [0, 10]], col, 9); gell(0, -8, 22, 28, '#7c8799', '#2f3645', COL.ink, 5); line([[-20, -10], [20, -10]], COL.ink, 4); line([[-18, 4], [18, 4]], COL.ink, 4); rr(-16, 28, 32, 16, 5, COL.red, COL.ink, 4); ctx.restore(); }
function tvCam(x, y, s = 1, t = 0, flip = false) { ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s); line([[0, 0], [-18, 90]], COL.ink, 10); line([[0, 0], [20, 90]], COL.ink, 10); line([[-28, 90], [30, 90]], COL.ink, 8); gbox(-52, -92, 98, 74, 14, '#7d8aa0', '#3f4a60', COL.ink, 7, false); gbox(42, -78, 42, 42, 10, '#4b566d', '#252d3f', COL.ink, 6, false); gell(88, -56, 16, 22, '#b7e3ff', '#5b9fd1', COL.ink, 5); gell(-22, -128, 12, 12, t > 0 && Math.sin(t * 8) > 0 ? COL.red : '#8a2d2d', COL.ink, 4); ctx.restore(); }
function bookBig(x, y, w, h, title, sub, col, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
  ctx.fillStyle = 'rgba(20,12,28,.25)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 12, -h / 2 + 14, w, h, 16); ctx.fill();
  gbox(-w / 2, -h / 2, w, h, 14, col, mulc2(col, 0.72), COL.ink, 9, false);
  gbox(-w / 2 + 22, -h / 2 + 18, w - 44, h - 36, 8, null, null, COL.yellow, 5, false);
  gbox(-w / 2 + 42, -h / 2 + 44, w - 84, h * 0.34, 10, '#fff5dc', '#ecd9b4', COL.ink, 6, false);
  text(title, 0, -h / 2 + 44 + h * 0.14, h * 0.16, { fill: COL.ink, stroke: null, lw: 0, maxW: w - 110 });
  text(sub, 0, -h / 2 + 44 + h * 0.27, h * 0.09, { fill: COL.red, stroke: null, lw: 0, maxW: w - 120 });
  star(0, h * 0.16, h * 0.14, COL.yellow, COL.ink, 6);
  ctx.restore();
}
function mulc2(hex, k) { const n = parseInt(hex.slice(1), 16); const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * k)))); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); }
function stampSeal(label, x, y, w, h, bg, fg, rot = -8, size = 48, sc = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(sc, sc);
  ctx.fillStyle = 'rgba(20,12,28,.22)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 10, w, h, 14); ctx.fill();
  gbox(-w / 2, -h / 2, w, h, 14, bg, mulc2(bg, 0.82), COL.ink, 9, false);
  gbox(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 8, null, null, 'rgba(255,255,255,.6)', 4, false);
  text(label, 0, 0, size, { fill: fg, stroke: COL.ink, lw: 7, maxW: w - 48 });
  ctx.restore();
}
function hillRange(y, col1, col2, amp = 1, shift = 0) {
  for (let layer = 0; layer < 2; layer++) {
    ctx.beginPath(); ctx.moveTo(-400, 1300);
    for (let i = 0; i <= 12; i++) { const x = -400 + i * 170 + shift * (layer ? 22 : 10); const yy = y + layer * 90 + Math.sin(i * 1.3 + layer * 2) * 55 * amp; ctx.lineTo(x, yy); }
    ctx.lineTo(1500, 1300); ctx.closePath(); ctx.fillStyle = layer ? col2 : col1; ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 7; ctx.stroke();
  }
}
function nipaHut(x, y, s = 1, col = '#d9a85a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  gbox(-150, -190, 300, 190, 8, '#c9a36d', '#8f6a3f', COL.ink, 8, false);
  for (let i = 0; i < 7; i++) line([[-120 + i * 40, -186], [-120 + i * 40, -6]], 'rgba(70,45,25,.35)', 4);
  poly([[-220, -180], [0, -390], [220, -180], [190, -150], [-190, -150]], col, COL.ink, 9);
  for (let i = 0; i < 8; i++) line([[-160 + i * 44, -182], [-40 + i * 34, -360 + Math.abs(i - 4) * 12]], 'rgba(90,55,25,.45)', 4);
  gbox(-46, -114, 92, 114, 6, '#5a3c25', '#3b2618', COL.ink, 6, false);
  gbox(-112, -140, 52, 50, 6, '#7ed4ef', '#4ba6c9', COL.ink, 5, false); gbox(64, -140, 52, 50, 6, '#7ed4ef', '#4ba6c9', COL.ink, 5, false);
  ctx.restore();
}
function barricade(x, y, w, n = 4, col = '#d9b67a') {
  for (let i = 0; i < n; i++) { const sx = x + i * (w / n); ctx.save(); ctx.translate(sx, y); ctx.rotate((i % 2 ? 1 : -1) * 0.08); gbox(0, -74, w / n - 6, 150, 10, i % 2 ? '#f2d195' : col, '#a7773f', COL.ink, 7, true); for (let k = 0; k < 3; k++) line([[12, -50 + k * 42], [w / n - 20, -50 + k * 42]], 'rgba(90,60,30,.4)', 4); ctx.restore(); }
}
function mountainCamp(x, y, s = 1, t = 0, flagLabel = 'NPA') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  nipaHut(0, 0, 0.9, '#c99b53');
  redFlag(210, 0, 360, t, flagLabel, COL.red, COL.yellow);
  for (let i = 0; i < 4; i++) tree(340 + i * 90, 10 + (i % 2) * 20, 0.8 + (i % 2) * 0.2, i % 2 ? COL.green : '#4b9a5b');
  ctx.restore();
}
function gradientFloor(y, c1, c2, h = 800) { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-500, y, 2100, h); line([[-500, y], [1600, y]], COL.ink, 8); }
function grassTufts(x0, x1, y0, y1, t, n = 22, col = '#3f9a55') {
  for (let i = 0; i < n; i++) { const x = x0 + ((i * 137) % (x1 - x0)), y = y0 + ((i * 71) % (y1 - y0)); const sw = Math.sin(t * 2.2 + i) * 6; line([[x, y], [x - 10 + sw, y - 28]], col, 5); line([[x + 4, y], [x + 10 + sw, y - 34]], col, 5); line([[x + 8, y], [x + 24 + sw, y - 22]], '#68bf6f', 4); }
}
function scanLines(x, y, w, h, a = 0.14) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = COL.ink; for (let yy = y; yy < y + h; yy += 12) ctx.fillRect(x, yy, w, 5); ctx.restore(); }
function screenGlow(x, y, w, h, col = '#bff0ff') { const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 10, x + w / 2, y + h / 2, Math.max(w, h)); g.addColorStop(0, col); g.addColorStop(1, 'rgba(160,230,255,0)'); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.35; ctx.fillStyle = g; ctx.fillRect(x - w * 0.5, y - h * 0.5, w * 2, h * 2); ctx.restore(); }

// ============================================================
// SCENE 0 — Mao's birthday, 1968: a professor restarts the movement
// ============================================================
scene(0, 0, 6.06, [
  [0.0, 600, 980, 1.18, -3.0], [1.1, 640, 950, 1.16, 2.0], [2.25, 520, 930, 1.03, -1.5],
  [3.45, 470, 880, 1.12, 1.8], [4.7, 620, 820, 1.20, -1.2], [6.06, 540, 880, 1.06, 1.4],
], (t, cam) => {
  const burst = pop(t, 3.36, 0.3);
  withCam(cam, 0.16, () => {
    const g = ctx.createLinearGradient(0, -150, 0, 1500); g.addColorStop(0, '#ffc65c'); g.addColorStop(0.55, '#ffe7a8'); g.addColorStop(1, '#e8805a'); ctx.fillStyle = g; ctx.fillRect(-600, -400, 2300, 2200);
    // wallpaper sunburst panels
    for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate(540, 900); ctx.rotate(i * Math.PI / 6 + t * 0.025); poly([[0, 0], [-90, -1100], [90, -1100]], i % 2 ? 'rgba(255,255,255,.12)' : 'rgba(217,67,58,.08)', null, 0); ctx.restore(); }
    // tropical windows
    gbox(40, 250, 330, 440, 18, '#8ee0ef', '#4aa9c9', COL.ink, 10, false);
    gbox(62, 272, 138, 190, 8, '#c9f4ff', '#7fd0e8', COL.ink, 6, false); gbox(212, 272, 138, 190, 8, '#c9f4ff', '#7fd0e8', COL.ink, 6, false);
    gbox(62, 476, 138, 194, 8, '#c9f4ff', '#7fd0e8', COL.ink, 6, false); gbox(212, 476, 138, 194, 8, '#c9f4ff', '#7fd0e8', COL.ink, 6, false);
    poly([[40, 250], [120, 200], [210, 250]], COL.coral, COL.ink, 8); poly([[210, 250], [300, 200], [370, 250]], COL.teal, COL.ink, 8);
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(340, 640); ctx.rotate(-0.35 + i * 0.3); ell(0, -60, 24, 90, i % 2 ? COL.green : '#6fc36d', COL.ink, 6); ctx.restore(); }
    gbox(704, 214, 330, 180, 16, '#d9433a', '#9f2a2a', COL.ink, 9, false);
    text('DEC 26', 869, 270, 72, { fill: COL.yellow, stroke: COL.ink, lw: 7 }); text('1968', 869, 342, 62, { fill: COL.white, stroke: COL.ink, lw: 7 });
    star(80, 180, 42, COL.yellow, COL.ink, 6, -Math.PI / 2 + 0.2); confetti(-100, -50, 1300, 900, t, 26, 2);
  });
  withCam(cam, 0.5, () => {
    // wall panel trim and bunting
    gbox(-300, 760, 1700, 90, 8, '#d88a4a', '#b6652f', COL.ink, 8, false);
    for (let i = 0; i < 20; i++) line([[-260 + i * 86, 766], [-260 + i * 86, 846]], 'rgba(80,40,20,.3)', 4);
    flagLine(-200, 560, 1250, 560, 17, t, [COL.red, COL.yellow, COL.teal, COL.coral, COL.blue]);
    // framed portrait of Mao with 75 sash
    gbox(700, 430, 260, 320, 16, '#7a4b31', '#4f2f1f', COL.ink, 10, false);
    gbox(722, 452, 216, 246, 10, '#ffe9b8', '#f1c987', COL.ink, 6, false);
    poly([[760, 698], [760, 560], [800, 520], [900, 520], [940, 560], [940, 698]], '#6b7c8f', COL.ink, 6);
    gell(830, 560, 58, 60, '#f8f6f2', '#d8d1c8', COL.ink, 7);
    // stylized hair + collar, no caricature
    ctx.save(); ctx.beginPath(); ctx.ellipse(830, 520, 60, 42, 0, Math.PI, 0); ctx.fillStyle = '#3a3f4a'; ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
    gbox(746, 668, 168, 52, 8, COL.red, '#a72f2f', COL.ink, 5, false); text('MAO 75', 830, 694, 34, { fill: COL.yellow, stroke: COL.ink, lw: 5 });
    // lanterns/bunting corners
    for (let i = 0; i < 3; i++) { const lx = 40 + i * 110, ly = 620 + Math.sin(t * 2 + i) * 8; line([[lx, 560], [lx, ly - 34]], COL.ink, 4); gell(lx, ly, 28, 38, COL.coral, '#b93a2e', COL.ink, 6); line([[lx - 16, ly - 34], [lx + 16, ly - 34]], COL.yellow, 5); }
  });
  withCam(cam, 0.8, () => {
    // floor + table
    gradientFloor(1250, '#c99a62', '#8f5f39', 800);
    for (let i = 0; i < 8; i++) line([[-300 + i * 240, 1250], [-420 + i * 240, 2000]], 'rgba(80,45,20,.24)', 5);
    // banner behind table
    // big table
    gbox(500, 1210, 520, 62, 18, '#b9783f', '#7f4d27', COL.ink, 9, true);
    gbox(540, 1272, 34, 250, 10, '#8a5a34', '#5d3b21', COL.ink, 7, false); gbox(946, 1272, 34, 250, 10, '#8a5a34', '#5d3b21', COL.ink, 7, false);
    gbox(580, 1320, 360, 22, 8, '#8a5a34', '#5d3b21', COL.ink, 5, false);
    // cake in place
    birthdayCake(772, 1220, 1.18, t);
    // dishes of food
    gell(560, 1198, 38, 15, '#fff8ea', '#d8c7a6', COL.ink, 5); gell(560, 1188, 26, 18, '#f2c14e', '#d1901f', COL.ink, 4);
    // drape
    poly([[420, 700], [480, 690], [500, 1240], [430, 1260]], COL.red, COL.ink, 8); poly([[440, 720], [462, 716], [478, 1220], [452, 1228]], 'rgba(255,255,255,.14)', null, 0);
  });
  withCam(cam, 1.0, () => {
    // extras behind
    actor('delegate', 560, 1580 + Math.sin(t * 3.1 + 1) * 4, 1.12, { expr: t > 2.4 ? 'shock' : 'smile', look: -0.5, L: 'hang', R: t > 3.3 ? 'up' : 'hip' });
    actor('nia', 900, 1630 + Math.sin(t * 3.5) * 4, 1.12, { expr: t > 3.3 ? 'grin' : 'smile', look: -0.5, L: 'hip', R: t > 3.4 ? 'up' : 'hold', propR: 'scroll' });
    actor('tomas', 1010, 1670 + Math.sin(t * 3.8 + 2) * 4, 1.0, { expr: t > 3.3 ? 'laugh' : 'smile', look: -0.45, L: 'hip', R: t > 3.4 ? 'wave' : 'hang' });
    actor('elder', 100, 1650 + Math.sin(t * 3.0) * 3, 1.04, { expr: t > 3.3 ? 'nervous' : 'stern', look: 0.5, L: 'hip', R: 'chin' });
    // Joma enters from left and plants the new party paper
    const enter = easeOut(seg(t, 1.85, 2.75)); const jx = lerp(80, 300, enter) + Math.sin(t * 2.8) * 4 - (t > 4.9 ? (t - 4.9) * 32 : 0);
    actor('joma', jx, 1610 + Math.sin(t * 3.2) * 4, 1.34, { expr: t > 3.3 ? 'grin' : 'smile', look: 0.42, L: t > 3.3 ? 'hip' : 'hang', R: t > 3.3 ? 'holdUp' : 'hold', propR: 'scroll', talk: t > 2.4 ? 0.42 : 0 });
    // new party document pop
    if (t > 3.36) { ctx.save(); ctx.translate(395, 1040); ctx.scale(0.4 + 0.6 * burst, 0.4 + 0.6 * burst); ctx.rotate(-0.06); gbox(-160, -98, 320, 196, 16, '#fff5dc', '#f0d9ae', COL.ink, 8, true); text('NEW CPP', 0, -34, 58, { fill: COL.red, stroke: COL.ink, lw: 6 }); text('DEC 26, 1968', 0, 34, 36, { fill: COL.navy, stroke: null, lw: 0 }); for (let i = 0; i < 4; i++) line([[-112, 64], [112, 64]], 'rgba(46,33,29,.25)', 3); ctx.restore(); }
    // sparkles + confetti foreground
    for (let i = 0; i < 7; i++) { const a = t * 1.6 + i, x = 540 + Math.cos(a) * (190 + i * 12), y = 890 + Math.sin(a * 1.3) * 140; star(x, y, 10 + (i % 3) * 5, i % 2 ? COL.yellow : COL.white, COL.ink, 3, a); }
    confetti(-50, 30, 1200, 1100, t, 16, 5);
    // foreground cake plate corner at right bottom
    gell(1040, 1820, 150, 30, '#f2d195', '#b68142', COL.ink, 6, true);
  });
});

// ============================================================
// SCENE 1 — 1930: Partido Komunista ng Pilipinas is formed
// ============================================================
scene(1, 6.06, 9.98, [
  [6.06, 520, 880, 1.10, -2.2], [7.2, 510, 850, 1.12, 1.6], [8.3, 560, 830, 1.12, -1.5], [9.98, 540, 895, 1.04, 1.2],
], (t, cam) => {
  withCam(cam, 0.22, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1300); g.addColorStop(0, '#7fd3e8'); g.addColorStop(1, '#e6f6d8'); ctx.fillStyle = g; ctx.fillRect(-500, -200, 2200, 1700);
    // brick back wall
    brickPattern(-200, 280, 1500, 820, '#e9b58d');
    // windows with tropical light
    gbox(720, 340, 280, 310, 14, '#b9efff', '#6bc5de', COL.ink, 9, false);
    line([[860, 340], [860, 650]], COL.ink, 7); line([[720, 495], [1000, 495]], COL.ink, 7);
    sun(1180, 180, 58, '#ffe27a', 12, t);
  });
  withCam(cam, 0.55, () => {
    // ceiling sign
    signBoard('PARTIDO KOMUNISTA NG PILIPINAS', 520, 240, 850, 112, COL.red, COL.yellow, { rot: -1.5, size: 52, maxW: 790, sub: 'MANILA · 1930', subCol: COL.white });
    // calendar
    calendar(880, 520, 200, 260, '1930', 'NOV', 'FOUNDED', COL.teal, 3, 4);
    // hanging bulbs
    for (let i = 0; i < 3; i++) { const x = 100 + i * 170; line([[x, 180], [x, 440]], COL.ink, 5); gell(x, 470, 34, 42, '#fff1a8', COL.mustard, COL.ink, 6); glow(x, 470, 130, 'rgba(255,230,130,.3)'); }
  });
  withCam(cam, 0.8, () => {
    gradientFloor(1110, '#b9895c', '#7a5035', 820);
    for (let i = 0; i < 7; i++) line([[-300 + i * 240, 1110], [-380 + i * 240, 1950]], 'rgba(60,35,20,.25)', 5);
    // printing press machine
    gbox(300, 640, 430, 480, 22, '#3f7f8f', '#224c5c', COL.ink, 10, true);
    gbox(330, 680, 370, 120, 12, '#f2c14e', '#c98f20', COL.ink, 8, false); text('KALAYAAN PRESS', 515, 742, 42, { fill: COL.ink, stroke: null, lw: 0 });
    gbox(360, 840, 310, 210, 12, '#fff5dd', '#ead8b7', COL.ink, 7, false);
    for (let i = 0; i < 5; i++) line([[384, 876 + i * 34], [646 - (i % 2) * 50, 876 + i * 34]], 'rgba(46,33,29,.45)', 5);
    wheel(255, 930, 112, t, '#596275', 10, 2.2);
    wheel(760, 930, 76, t, '#596275', 8, -2.6);
    // paper sheets flying off press
    for (let i = 0; i < 5; i++) { const p = ((t * 0.55 + i * 0.2) % 1); paperBit(750 + p * 220, 830 - Math.sin(p * Math.PI) * 130 + p * 130, 0.82, p * 4 + i, '#fff5dd'); }
  });
  withCam(cam, 1.0, () => {
    // workers
    actor('evangelista', 300, 1600 + Math.sin(t * 3.2) * 4, 1.34, { expr: 'grin', look: 0.45, L: 'hip', R: 'point', talk: 0.35 });
    actor('rosa', 800, 1630 + Math.sin(t * 3.6) * 4, 1.2, { expr: 'grin', look: -0.4, L: 'hold', R: 'hold', propL: 'scroll', propR: 'scroll' });
    actor('huk2', 1010, 1670 + Math.sin(t * 3.9 + 1) * 4, 1.06, { expr: 'smile', look: -0.45, L: 'hip', R: 'hold', propR: 'scroll' });
    actor('tomas', 570, 1680 + Math.sin(t * 3.4 + 2) * 4, 1.02, { expr: 'laugh', look: -0.35, L: 'hip', R: 'hold', propR: 'scroll' });
    // foreground table with printed leaflets and stamp
    gbox(690, 1430, 360, 56, 14, '#a66b3a', '#6f4424', COL.ink, 8, true);
    gbox(715, 1486, 26, 260, 9, '#7a4b2a', '#4f301b', COL.ink, 6, false); gbox(1000, 1486, 26, 260, 9, '#7a4b2a', '#4f301b', COL.ink, 6, false);
    for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(760 + i * 34, 1390 - i * 8); ctx.rotate(-0.08 + i * 0.04); gbox(-40, -24, 82, 46, 5, '#fff5dd', '#ead8b7', COL.ink, 4, true); text('PKP', 0, 0, 20, { fill: COL.red, stroke: null, lw: 0 }); ctx.restore(); }
    // red flag left
    redFlag(150, 1500, 500, t, '1930');
    // flying birds outside
    for (let i = 0; i < 4; i++) bird(1040 + i * 42 + Math.sin(t + i) * 12, 400 + i * 26, 0.8, t, i);
    // ink stamp pop at "1930"
    const p = pop(t, 8.78, 0.26); if (p > 0) { ctx.save(); ctx.translate(860, 1190); ctx.rotate(-0.13); ctx.scale(p, p); stampSeal('1930', 0, 0, 260, 112, COL.red, COL.yellow, 0, 68); ctx.restore(); }
    // foreground post + plant
    gbox(-40, 1750, 150, 240, 14, '#8a5a34', '#5d3b21', COL.ink, 7, true); plant(-20, 1720, 1.2);
  });
});

// ============================================================
// SCENE 2 — 1942: farmers form the Hukbalahap to fight Japan
// ============================================================
scene(2, 9.98, 12.6, [
  [9.98, 470, 900, 1.12, -2.0], [10.7, 520, 870, 1.22, 1.5], [11.6, 760, 820, 1.18, -1.2], [12.6, 690, 880, 1.06, 1.5],
], (t, cam) => {
  const fire = t > 11.75;
  withCam(cam, 0.2, () => {
    sky('#62c7ee', '#fff0bd', -200, 1500); sun(860, 270, 70, '#ffe27a', 14, t); cloud(180 + t * 9, 260, 1.0, '#fff', 0.9); cloud(980 + t * 7, 190, 0.65, '#fff', 0.9);
    for (let i = 0; i < 5; i++) bird(250 + i * 110 + t * 16, 380 + Math.sin(t * 2 + i) * 22, 0.7, t, i);
  });
  withCam(cam, 0.45, () => {
    hillRange(870, '#7dcf85', '#4faa68', 1.1, t);
    // rice terraces
    for (let k = 0; k < 3; k++) { const yy = 1020 + k * 90; poly([[-300, yy], [450, yy - 40 - k * 10], [1400, yy + 20], [1400, yy + 130], [-300, yy + 120]], k % 2 ? '#9fdb7e' : '#c7e57c', COL.ink, 7); for (let i = 0; i < 12; i++) line([[-200 + i * 130, yy + 20], [-220 + i * 130, yy + 92]], '#6fbf56', 4); }
    nipaHut(900, 950, 0.62, '#d9a85a');
  });
  withCam(cam, 0.75, () => {
    // Japanese flag on pole right
    const tilt = fire ? Math.min(28, (t - 11.75) * 22) : 0;
    ctx.save(); ctx.translate(1010, 980); ctx.rotate(tilt * Math.PI / 180);
    line([[0, 0], [0, -470]], '#6b4329', 11); line([[0, 0], [0, -470]], '#a66b3a', 5);
    gbox(4, -466, 250, 166, 8, '#fffdf6', '#e8e2d2', COL.ink, 8, true);
    for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(128, -384); ctx.rotate(i * Math.PI / 4); poly([[0, 0], [-18, -72], [18, -72]], COL.red, COL.ink, 3); ctx.restore(); }
    gell(128, -384, 30, 30, COL.red, '#b52f2f', COL.ink, 5); ctx.restore();
    signBoard('HUKBALAHAP · 1942', 620, 760, 600, 98, COL.red, COL.yellow, { rot: -2, size: 48, maxW: 550, sub: 'FARMERS WHO FOUGHT JAPAN', subCol: COL.white });
    // smoke and clash puffs on right
    if (fire) for (let i = 0; i < 5; i++) { const p = ((t * 1.6 + i * 0.2) % 1); gell(900 + i * 32, 1040 - p * 160, 34 + p * 30, 26 + p * 24, 'rgba(255,236,190,.9)', 'rgba(220,180,140,.6)', null, 0); }
  });
  withCam(cam, 1.0, () => {
    gradientFloor(1180, '#68c26f', '#3e8f55', 800);
    grassTufts(-100, 1200, 1230, 1800, t, 26, '#2f8a4a');
    // main farmers
    actor('taruc', 400, 1590 + Math.sin(t * 3.3) * 4, 1.38, { expr: fire ? 'angry' : 'stern', look: 0.45, L: 'hip', R: fire ? 'up' : 'point', propR: fire ? 'pitchfork' : null, talk: t < 11.4 ? 0.45 : 0 });
    actor('mang', 155, 1650 + Math.sin(t * 3.7) * 4, 1.12, { expr: fire ? 'angry' : 'grin', look: 0.4, L: 'hold', R: 'holdUp', propL: 'pitchfork', propR: 'scroll' });
    actor('rosa', 630, 1640 + Math.sin(t * 3.5 + 1) * 4, 1.18, { expr: fire ? 'stern' : 'grin', look: -0.35, L: 'hip', R: fire ? 'up' : 'hold', propR: 'scroll' });
    actor('huk1', 860, 1600 + Math.sin(t * 3.9 + 2) * 4, 1.2, { expr: fire ? 'angry' : 'stern', look: 0.25, L: 'hip', R: fire ? 'up' : 'point' });
    actor('huk2', 1030, 1680 + Math.sin(t * 3.4 + 3) * 4, 1.08, { expr: 'grin', look: -0.3, L: 'hip', R: 'wave' });
    // rifles held by farmers (drawn separately in front of arms for readable action)
    if (t > 10.9) { const k = easeOut(seg(t, 10.9, 11.6)); ctx.save(); ctx.translate(lerp(500, 560, k), lerp(1550, 1270, k)); rifle(0, 0, 1.05, -26 - k * 12); ctx.restore(); }
    if (fire) { const fx = 590 + Math.sin(t * 46) * 6, fy = 1270 + Math.cos(t * 39) * 6; star(fx + 78, fy - 138, 44 + Math.sin(t * 30) * 8, COL.yellow, COL.coral, 7, t * 3); star(fx + 82, fy - 140, 22, '#fffbe0', null, 0, -t * 4); }
    // fallen Japanese helmet? Keep distant silhouettes of soldiers behind smoke
    if (fire) { for (let i = 0; i < 2; i++) { const px = 900 + i * 90; actor('jp', px, 1220 - i * 12, 0.5, { expr: 'shock', look: -0.6, L: 'up', R: 'up' }); } }
    // foreground rice stalks parallax
    for (let i = 0; i < 10; i++) { const x = -20 + i * 135, sw = Math.sin(t * 2 + i) * 12; line([[x, 1920], [x + sw, 1640]], '#3f8c48', 7); for (let k = 0; k < 3; k++) gell(x + sw + (k - 1) * 16, 1660 + k * 14, 11, 26, '#f4d35e', '#d9a92f', COL.ink, 4); }
  });
});

// ============================================================
// SCENE 3 — after the war: the Huk rebellion
// ============================================================
scene(3, 12.6, 13.92, [
  [12.6, 760, 880, 1.08, 2.0], [13.1, 540, 850, 1.24, -2.2], [13.92, 300, 900, 1.30, 2.0],
], (t, cam) => {
  withCam(cam, 0.25, () => {
    sky('#ff9d68', '#ffe6a8', -100, 1500); sun(180, 330, 66, '#ffe58a', 13, t);
    for (let i = 0; i < 3; i++) { const p = ((t * 0.9 + i * 0.3) % 1); gell(420 + i * 240, 720 - p * 190, 54 + p * 40, 40 + p * 30, 'rgba(90,70,80,.35)', 'rgba(90,70,80,.12)', null, 0); }
  });
  withCam(cam, 0.55, () => {
    hillRange(840, '#b8a36a', '#7f8a58', 0.8, t);
    nipaHut(160, 1010, 0.66, '#b98a4a');
    for (let i = 0; i < 4; i++) tree(840 + i * 90, 1030, 0.7, '#5a8f55');
    signBoard('HUK REBELLION', 550, 760, 460, 88, COL.navy, COL.yellow, { rot: 2, size: 48, maxW: 410, sub: 'POSTWAR · 1946–54', subCol: COL.white });
  });
  withCam(cam, 1.0, () => {
    gradientFloor(1120, '#8f9b58', '#59653f', 820);
    barricade(330, 1500, 700, 4, '#d0a66c');
    // Huk fighters firing from behind barricade
    actor('taruc', 560, 1430 + Math.sin(t * 3.8) * 4, 1.28, { expr: 'angry', look: 0.35, L: 'hip', R: 'up' });
    actor('huk1', 300, 1440 + Math.sin(t * 4.1) * 4, 1.12, { expr: 'angry', look: 0.45, L: 'hip', R: 'up' });
    actor('rosa', 820, 1450 + Math.sin(t * 3.6) * 4, 1.1, { expr: 'stern', look: -0.4, L: 'hip', R: 'up' });
    // muzzle flashes from behind barricade
    for (let i = 0; i < 3; i++) { const ph = (t * 8 + i * 1.7) % 1; if (ph < 0.28) { const x = 380 + i * 210, y = 1280 - (i % 2) * 20; star(x, y, 34, COL.yellow, COL.coral, 5, t * 5 + i); star(x, y, 15, COL.white, null, 0, -t * 4); } }
    // distant govt soldiers behind barricade right
    actor('soldier1', 960, 1370, 0.82, { expr: 'nervous', look: -0.5, L: 'up', R: 'up' });
    actor('soldier2', 1050, 1400, 0.74, { expr: 'shock', look: -0.4, L: 'up', R: 'hang' });
    if (t > 13.1) { const p = pop(t, 13.05, 0.23); ctx.save(); ctx.translate(230, 1210); ctx.scale(p, p); stampSeal('REBELLION', 0, 0, 330, 92, COL.red, COL.yellow, -7, 46); ctx.restore(); }
    // foreground leaves
    for (let i = 0; i < 6; i++) leafBit(80 + i * 180, 1840 + Math.sin(t * 3 + i) * 15, 1.2, 0.4 + i, i % 2 ? '#4c8f50' : '#8fae4f');
  });
});

// ============================================================
// SCENE 4 — 1954: Luis Taruc surrenders
// ============================================================
scene(4, 13.92, 16.54, [
  [13.92, 700, 1130, 1.30, -2.5], [14.35, 650, 1050, 1.22, 1.8], [15.0, 520, 900, 1.12, -1.2], [15.8, 540, 870, 1.2, 1.4], [16.54, 560, 900, 1.08, -1.0],
], (t, cam) => {
  withCam(cam, 0.2, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1300); g.addColorStop(0, '#f3c989'); g.addColorStop(1, '#fff0c8'); ctx.fillStyle = g; ctx.fillRect(-500, -200, 2200, 1600);
    // provincial hall wall panels
    gbox(-200, 620, 1500, 150, 6, '#c9794c', '#a65734', COL.ink, 8, false);
    for (let i = 0; i < 12; i++) gbox(-140 + i * 120, 300, 80, 320, 10, '#f7e4bf', '#e3c89b', COL.ink, 5, false);
    // windows
    gbox(80, 330, 250, 270, 14, '#9fe4ef', '#5bb7d1', COL.ink, 8, false); line([[205, 330], [205, 600]], COL.ink, 6); line([[80, 465], [330, 465]], COL.ink, 6);
    gbox(830, 340, 250, 260, 14, '#9fe4ef', '#5bb7d1', COL.ink, 8, false); line([[955, 340], [955, 600]], COL.ink, 6); line([[830, 470], [1080, 470]], COL.ink, 6);
  });
  withCam(cam, 0.5, () => {
    signBoard('SURRENDER · 1954', 560, 400, 540, 100, COL.red, COL.yellow, { rot: -1.5, size: 46, maxW: 490, sub: 'LUIS TARUC · MAY 17, 1954', subCol: COL.white });
    calendar(930, 460, 190, 240, '1954', 'MAY', '17', COL.coral, 4, 4);
    // hanging lamps
    for (let i = 0; i < 2; i++) { const x = 360 + i * 390; line([[x, 140], [x, 400]], COL.ink, 5); poly([[x - 60, 450], [x + 60, 450], [x + 34, 400], [x - 34, 400]], COL.teal, COL.ink, 6); gell(x, 462, 26, 24, '#fff3b0', COL.mustard, COL.ink, 5); glow(x, 466, 120, 'rgba(255,230,130,.3)'); }
    // cabinet flags
    for (let i = 0; i < 1; i++) { const x = 200 + i * 700; line([[x, 740], [x, 340]], '#6b4329', 9); ctx.save(); ctx.translate(x, 350); ctx.transform(1, 0, Math.sin(t * 3 + i) * 0.08, 1, 0, 0); gbox(0, 0, 150, 92, 6, i ? COL.blue : COL.red, i ? '#2b5fb0' : '#a72f2f', COL.ink, 6, true); if (i) gbox(0, 0, 88, 92, 0, COL.blue, '#2b5fb0', null, 0, false), poly([[0, 0], [88, 46], [0, 92]], COL.white, COL.ink, 4), star(34, 46, 18, COL.yellow, COL.ink, 3); else poly([[0, 0], [66, 46], [0, 92]], COL.blue, COL.ink, 4), star(32, 46, 15, COL.yellow, COL.ink, 3); ctx.restore(); }
  });
  withCam(cam, 0.8, () => {
    gradientFloor(1150, '#b9895c', '#755033', 800);
    // long table
    gbox(260, 1040, 600, 60, 16, '#a66b3a', '#6f4424', COL.ink, 9, true);
    gbox(300, 1100, 30, 280, 9, '#7a4b2a', '#4f301b', COL.ink, 6, false); gbox(790, 1100, 30, 280, 9, '#7a4b2a', '#4f301b', COL.ink, 6, false);
    gbox(420, 1050, 300, 24, 8, '#6b4329', COL.ink, 5, false);
    // document + pen on table
    ctx.save(); ctx.translate(760, 1020); ctx.rotate(-0.06); gbox(-78, -32, 156, 58, 5, '#fff8ea', '#e8d9ba', COL.ink, 5, true); text('AMNESTY', 0, -5, 22, { fill: COL.navy, stroke: null, lw: 0 }); line([[-46, 16], [44, 16]], 'rgba(46,33,29,.4)', 3); ctx.restore();
    // Taruc's rifle being laid down (story object close-up early)
    const lay = easeOut(seg(t, 14.1, 15.0));
    ctx.save(); ctx.translate(lerp(570, 560, lay), lerp(700, 1016, lay)); ctx.rotate(lerp(-48, -86, lay) * Math.PI / 180); rifle(0, 0, 0.96, 0); ctx.restore();
    if (t > 14.9) { const p = pop(t, 14.94, 0.24); ctx.save(); ctx.translate(555, 930); ctx.scale(p, p); star(0, 0, 44, COL.yellow, COL.ink, 5, t); ctx.restore(); }
  });
  withCam(cam, 1.0, () => {
    actor('taruc1954', 420, 1560 + Math.sin(t * 3.3) * 4, 1.34, { expr: t > 14.9 ? 'nervous' : 'stern', look: 0.25, L: 'hip', R: t > 14.1 ? 'hold' : 'hang', talk: t > 14.3 && t < 15.2 ? 0.32 : 0 });
    actor('mediator', 800, 1580 + Math.sin(t * 3.6 + 1) * 4, 1.16, { expr: t > 14.9 ? 'smile' : 'neutral', look: -0.4, L: 'hip', R: 'point' });
    actor('soldier1', 980, 1620 + Math.sin(t * 3.9 + 2) * 4, 1.05, { expr: 'stern', look: -0.5, L: 'hang', R: 'hold', propR: 'clipboard' }, true);
    actor('rosa', 140, 1650 + Math.sin(t * 3.1) * 4, 1.0, { expr: 'nervous', look: 0.5, L: 'hang', R: 'mouth' });
    // reporters cameras / flashes
    actor('reporter1', 1040, 1710 + Math.sin(t * 3.7) * 4, 0.98, { expr: 'think', look: -0.4, L: 'hip', R: 'hold', propR: 'phone' });
    if (t > 14.8 && t < 15.25) { const p = 1 - Math.abs(t - 15.0) / 0.25; gell(860, 1280, 90 * p, 64 * p, 'rgba(255,255,255,.8)', 'rgba(255,255,255,.2)', null, 0); star(860, 1280, 36 * p, '#fff', null, 0, t * 4); }
    // foreground table corner + plant
    gbox(-60, 1760, 280, 210, 18, '#a66b3a', '#6f4424', COL.ink, 8, true); plant(30, 1755, 0.9);
    for (let i = 0; i < 3; i++) paperBit(640 + i * 24, 1810 + Math.sin(t * 3 + i) * 10, 0.8, i * 0.4, '#fff8ea');
  });
});

// ============================================================
// SCENE 5 — Jose Maria Sison breaks away from the old PKP
// ============================================================
scene(5, 16.54, 18.4, [
  [16.54, 720, 850, 1.22, 2.5], [17.2, 510, 870, 1.18, -1.8], [18.4, 430, 900, 1.08, 1.4],
], (t, cam) => {
  withCam(cam, 0.25, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1300); g.addColorStop(0, '#8fd4e8'); g.addColorStop(1, '#d9f1d5'); ctx.fillStyle = g; ctx.fillRect(-500, -200, 2200, 1700);
    // university / old party building exterior
    brickPattern(-250, 280, 1600, 900, '#e6b68b');
    gbox(720, 330, 360, 610, 16, '#3f6a78', '#264b5d', COL.ink, 10, true);
    gbox(744, 354, 312, 562, 10, '#7a4b31', '#5a3524', COL.ink, 7, false);
    gbox(790, 400, 216, 120, 10, COL.cream, '#e6d2ae', COL.ink, 5, false); text('OLD PKP', 898, 460, 48, { fill: COL.red, stroke: COL.ink, lw: 5 });
    for (let i = 0; i < 4; i++) line([[792 + i * 55, 540], [792 + i * 55, 910]], 'rgba(30,20,15,.35)', 5);
    gell(1012, 680, 12, 12, COL.mustard, COL.ink, 4);
    signBoard('OLD PKP HEADQUARTERS', 880, 238, 520, 80, COL.navy, COL.yellow, { rot: 1.5, size: 40, maxW: 470 });
    // windows with sun
    gbox(40, 380, 250, 300, 14, '#b9efff', '#6bc5de', COL.ink, 8, false); line([[165, 380], [165, 680]], COL.ink, 6); line([[40, 530], [290, 530]], COL.ink, 6);
  });
  withCam(cam, 0.65, () => {
    // sidewalk & street
    gradientFloor(1080, '#c9b08c', '#8f7559', 860);
    gbox(-400, 1140, 1900, 96, 0, '#e6d3ad', '#caae7f', COL.ink, 8, false);
    for (let i = 0; i < 12; i++) line([[-380 + i * 170, 1144], [-420 + i * 170, 1234]], 'rgba(80,55,35,.22)', 4);
    // puddle
    gell(600, 1570, 190, 42, '#9fdcf0', '#5fa6c8', COL.ink, 6);
    // old guard at door
    actor('elder', 900, 1280 + Math.sin(t * 3.2) * 3, 0.96, { expr: 'shock', look: -0.5, L: 'up', R: 'mouth', talk: t < 17.3 ? 0.4 : 0 });
    if (t < 17.2) { const p = pop(t, 16.62, 0.22); ctx.save(); ctx.translate(1000, 1000); ctx.scale(p, p); bubble('YOU\'RE LEAVING?!', 0, 0, 300, { bg: COL.white, fg: COL.red, size: 36, tail: 'right', rot: 3 }); ctx.restore(); }
    // Joma striding out with the red book
    const walkX = lerp(840, 300, easeOut(seg(t, 16.54, 17.7))) - (t > 17.7 ? (t - 17.7) * 40 : 0);
    actor('joma', walkX, 1580 + Math.sin(t * 3.4) * 4, 1.4, { expr: t > 17.2 ? 'grin' : 'stern', look: -0.4, L: 'hip', R: 'holdUp', propR: 'book', walk: t * 2.2, talk: t < 17.0 ? 0.3 : 0 }, true);
    // Nia & Tomas waiting left, join him
    actor('nia', 120, 1640 + Math.sin(t * 3.6) * 4, 1.1, { expr: 'grin', look: 0.45, L: 'hip', R: 'wave' });
    actor('tomas', 470, 1680 + Math.sin(t * 3.8 + 1) * 4, 1.02, { expr: 'grin', look: 0.2, L: 'hip', R: 'up' });
    // split poster / slogan
    signBoard('BREAK AWAY', 240, 860, 300, 80, COL.red, COL.yellow, { rot: -5, size: 44 });
    // rolling jeepney foreground right-to-left
    jeepney(lerp(1300, 260, seg(t, 16.54, 18.4)), 1430, 0.78, COL.mustard, true, t);
    plant(60, 1780, 1.25); lamp(980, 1760, true, COL.mustard);
  });
});
// ============================================================
// SCENE 6 — December 26, 1968: Mao's 75th birthday
// ============================================================
scene(6, 18.4, 22.48, [
  [18.4, 760, 600, 1.32, 2.0], [19.3, 660, 650, 1.18, -1.7], [20.35, 760, 610, 1.28, 1.5],
  [21.3, 520, 820, 1.08, -1.4], [22.48, 550, 850, 1.16, 1.3],
], (t, cam) => {
  const flip = seg(t, 18.62, 19.24);
  withCam(cam, 0.18, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1300); g.addColorStop(0, '#2d7fa3'); g.addColorStop(1, '#8fd7c4'); ctx.fillStyle = g; ctx.fillRect(-500, -200, 2200, 1700);
    // wooden meeting hall roof
    for (let i = 0; i < 12; i++) poly([[-400 + i * 180, -200], [-320 + i * 180, 80], [-220 + i * 180, -200]], '#b7773d', COL.ink, 7);
    gbox(-300, 60, 1700, 52, 10, '#8a5a34', '#5d3b21', COL.ink, 8, false);
    for (let i = 0; i < 3; i++) { const lx = 160 + i * 380; line([[lx, 110], [lx, 300]], COL.ink, 5); gell(lx, 326, 38, 42, '#fff2a8', COL.mustard, COL.ink, 6); glow(lx, 330, 160, 'rgba(255,230,120,.3)'); }
  });
  withCam(cam, 0.45, () => {
    // wall with planks
    brickPattern(-200, 420, 1500, 640, '#e9b27a', 'rgba(80,40,25,.25)');
    // big wall calendar — the star prop
    calendar(760, 500, 420, 500, 'DECEMBER 1968', flip < 0.5 ? '25' : '26', flip < 0.5 ? 'WEDNESDAY' : 'THURSDAY', COL.red, -2, 6);
    // flipping page
    if (flip > 0 && flip < 1) { ctx.save(); ctx.translate(760, 760); ctx.scale(1, Math.cos(flip * Math.PI)); ctx.translate(-760, -760); calendar(760, 500, 420, 500, 'DECEMBER 1968', flip < 0.5 ? '25' : '26', flip < 0.5 ? 'WEDNESDAY' : 'THURSDAY', COL.red, -2, 6); ctx.restore(); }
    // Mao 75 poster board
    gbox(170, 420, 360, 390, 18, '#7a4b31', '#4f2f1f', COL.ink, 10, true);
    gbox(194, 444, 312, 306, 12, '#ffe4a8', '#efc47e', COL.ink, 7, false);
    // stylized portrait bust built from shaded shapes
    poly([[240, 750], [240, 610], [300, 540], [450, 540], [510, 610], [510, 750]], '#6b7c8f', COL.ink, 7);
    poly([[300, 610], [450, 610], [480, 750], [270, 750]], '#8fa2b4', null, 0);
    gell(375, 520, 74, 78, '#fff4e0', '#e8c9a4', COL.ink, 8);
    // hair sweep
    poly([[302, 520], [304, 456], [360, 430], [444, 448], [452, 502], [410, 482], [356, 478], [326, 512]], '#3b3f4a', COL.ink, 6);
    // collar
    poly([[318, 592], [375, 624], [432, 592], [446, 622], [375, 660], [304, 622]], '#f1e3c8', COL.ink, 5);
    gbox(202, 764, 296, 64, 10, COL.red, '#a72f2f', COL.ink, 6, false); text('MAO · 75', 350, 796, 44, { fill: COL.yellow, stroke: COL.ink, lw: 6 });
    // banner
    signBoard('DEC 26 · MAO\'S 75TH', 470, 250, 700, 92, COL.red, COL.yellow, { rot: -1.2, size: 48, maxW: 650 });
    // golden rays behind calendar
    for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(760, 500); ctx.rotate(-1.2 + i * 0.3 + Math.sin(t * 1.5) * 0.02); poly([[0, 0], [-28, -520], [28, -520]], i % 2 ? 'rgba(255,235,150,.22)' : 'rgba(255,255,255,.12)', null, 0); ctx.restore(); }
    // string lights
    for (let i = 0; i < 10; i++) { const x = 40 + i * 115, y = 420 + Math.sin(i * 1.2) * 24; gell(x, y, 12, 12, i % 2 ? '#fff2a8' : '#ffd0c0', i % 2 ? COL.mustard : COL.coral, COL.ink, 4); }
  });
  withCam(cam, 0.8, () => {
    gradientFloor(1160, '#c99a62', '#8a5c38', 800);
    // red stage drape
    poly([[40, 860], [560, 860], [530, 1340], [20, 1340]], COL.red, COL.ink, 9); for (let i = 0; i < 6; i++) line([[80 + i * 86, 870], [64 + i * 82, 1320]], 'rgba(70,15,15,.35)', 6);
    gbox(90, 1010, 420, 82, 12, COL.yellow, '#d99b22', COL.ink, 7, true); text('FOUNDING CONGRESS', 300, 1052, 44, { fill: COL.ink, stroke: null, lw: 0, maxW: 390 });
  });
  withCam(cam, 1.0, () => {
    // delegates behind
    actor('delegate', 700, 1500 + Math.sin(t * 3.1) * 4, 1.1, { expr: 'grin', look: -0.35, L: 'hip', R: t > 21.2 ? 'up' : 'hold', propR: 'book' });
    actor('tomas', 870, 1560 + Math.sin(t * 3.5 + 1) * 4, 1.08, { expr: t > 21.2 ? 'laugh' : 'grin', look: -0.3, L: 'hip', R: t > 21.2 ? 'up' : 'hang' });
    actor('nia', 1010, 1620 + Math.sin(t * 3.8 + 2) * 4, 1.04, { expr: 'grin', look: -0.35, L: 'hip', R: 'wave' });
    actor('rosa', 150, 1640 + Math.sin(t * 3.3 + 3) * 4, 1.04, { expr: 'grin', look: 0.4, L: 'hip', R: t > 21.2 ? 'up' : 'hold', propR: 'scroll' });
    // Joma at podium
    actor('joma', 390, 1610 + Math.sin(t * 3.2) * 4, 1.36, { expr: 'grin', look: 0.35, L: 'hip', R: t > 21.2 ? 'up' : 'holdUp', propR: 'book', talk: 0.42 });
    // podium
    gbox(250, 1390, 280, 270, 18, '#a66b3a', '#6f4424', COL.ink, 9, true);
    gbox(286, 1424, 208, 86, 10, COL.cream, '#e6d2ae', COL.ink, 6, false); text('CPP', 390, 1468, 58, { fill: COL.red, stroke: COL.ink, lw: 5 });
    mic(470, 1340, 1.0);
    // banner across front of podium
    gbox(250, 1510, 280, 82, 10, COL.red, '#a72f2f', COL.ink, 6, false); text('DEC 26, 1968', 390, 1552, 38, { fill: COL.yellow, stroke: COL.ink, lw: 5, maxW: 250 });
    // floating 75 numerals / confetti
    if (t > 20.2) { const p = pop(t, 20.3, 0.26); ctx.save(); ctx.translate(650, 720); ctx.scale(p, p); star(0, 0, 76, COL.yellow, COL.ink, 7, t * 0.3); text('75', 0, 4, 66, { fill: COL.red, stroke: COL.ink, lw: 6 }); ctx.restore(); }
    confetti(620, 380, 460, 380, t, 12, 7);
    plant(20, 1800, 1.2);
  });
});

// ============================================================
// SCENE 7 — December 26, 1968: the new CPP is founded
// ============================================================
scene(7, 22.48, 24.96, [
  [22.48, 520, 760, 1.26, -2.0], [23.15, 500, 850, 1.14, 1.8], [23.85, 690, 860, 1.2, -1.5], [24.96, 560, 870, 1.1, 1.3],
], (t, cam) => {
  withCam(cam, 0.18, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1400); g.addColorStop(0, '#b23a3a'); g.addColorStop(0.55, '#e8765e'); g.addColorStop(1, '#ffd58a'); ctx.fillStyle = g; ctx.fillRect(-500, -250, 2300, 1800);
    for (let i = 0; i < 18; i++) { ctx.save(); ctx.translate(540, 900); ctx.rotate(i * Math.PI / 9 + t * 0.05); poly([[0, 0], [-50, -1300], [50, -1300]], i % 2 ? 'rgba(255,220,120,.15)' : 'rgba(255,255,255,.08)', null, 0); ctx.restore(); }
    // giant red banner overhead
    ctx.save(); ctx.translate(540, 300); ctx.transform(1, 0, Math.sin(t * 2) * 0.03, 1, 0, 0);
    gbox(-470, -112, 940, 190, 18, COL.red, '#8f2424', COL.ink, 12, true);
    gbox(-444, -88, 888, 142, 10, null, null, COL.yellow, 5, false);
    text('COMMUNIST PARTY', 0, -34, 72, { fill: COL.yellow, stroke: COL.ink, lw: 8, maxW: 830 }); text('OF THE PHILIPPINES', 0, 34, 54, { fill: COL.white, stroke: COL.ink, lw: 7, maxW: 820 });
    ctx.restore();
    // side flags / buntings
    flagLine(-300, 500, 1400, 500, 16, t, [COL.yellow, COL.red, COL.mustard, COL.teal, COL.mint]);
  });
  withCam(cam, 0.55, () => {
    // stage floor and back wall beams
    gbox(-300, 980, 1700, 280, 0, '#8a4f3a', '#5a2f2a', COL.ink, 8, false);
    for (let i = 0; i < 10; i++) gbox(-220 + i * 160, 620, 46, 380, 8, '#b9783f', '#7f4d27', COL.ink, 6, false);
    // giant star emblem
    star(540, 700, 138, COL.yellow, COL.ink, 10, -Math.PI / 2 + Math.sin(t * 1.5) * 0.05);
    star(540, 700, 58, COL.red, COL.ink, 6, -Math.PI / 2);
    // year boards either side
    signBoard('1968', 170, 720, 200, 110, COL.navy, COL.yellow, { rot: -5, size: 58 });
    signBoard('DEC 26', 740, 720, 210, 110, COL.teal, COL.white, { rot: 4, size: 54 });
  });
  withCam(cam, 0.85, () => {
    gradientFloor(1240, '#d6a164', '#8f5c36', 760);
    // delegates on both sides cheering
    actor('nia', 760, 1570 + Math.sin(t * 3.7) * 5, 1.08, { expr: 'laugh', look: -0.3, L: 'up', R: 'up' });
    actor('tomas', 900, 1540 + Math.sin(t * 3.9 + 1) * 5, 1.12, { expr: 'laugh', look: -0.3, L: 'hip', R: 'up' });
    actor('rosa', 1020, 1610 + Math.sin(t * 3.4 + 2) * 4, 1.02, { expr: 'grin', look: -0.25, L: 'up', R: 'wave' });
    actor('delegate', 100, 1580 + Math.sin(t * 3.2 + 3) * 4, 1.1, { expr: 'grin', look: 0.4, L: 'hip', R: 'up' });
    actor('huk2', 210, 1630 + Math.sin(t * 3.6) * 4, 1.0, { expr: 'grin', look: 0.35, L: 'up', R: 'up' });
    // Joma at center podium, book raised
    actor('joma', 470, 1610 + Math.sin(t * 3.2) * 4, 1.42, { expr: 'laugh', look: 0.15, L: 'hip', R: 'holdUp', propR: 'book', talk: 0.4 });
    // podium
    gbox(330, 1410, 280, 240, 18, '#62a6a0', '#2f6f72', COL.ink, 9, true);
    star(470, 1490, 46, COL.yellow, COL.ink, 6);
    text('CPP', 470, 1568, 58, { fill: COL.white, stroke: COL.ink, lw: 6 });
    mic(565, 1340, 1.05);
    // confetti and flashbulbs
    confetti(0, 300, 1080, 900, t, 24, 11);
    for (let i = 0; i < 4; i++) { const ph = (t * 2.2 + i * 0.27) % 1; if (ph < 0.16) { const fx = 650 + i * 100, fy = 1080 + (i % 2) * 120; star(fx, fy, 44 * (1 - ph / 0.16) + 10, '#fff', COL.yellow, 4, t * 6); } }
    // foreground shoulders / flags
    redFlag(1000, 1810, 430, t, 'CPP', COL.red, COL.yellow);
    gell(-20, 1870, 200, 70, '#8f5c36', '#5d3b21', COL.ink, 7, true);
  });
});

// ============================================================
// SCENE 8 — March 29, 1969: Sison and Dante launch the NPA
// ============================================================
scene(8, 24.96, 29.48, [
  [24.96, 380, 860, 1.2, 1.8], [25.9, 400, 840, 1.28, -1.5], [27.1, 530, 840, 1.18, 1.6],
  [28.3, 760, 800, 1.2, -1.5], [29.48, 620, 850, 1.08, 1.2],
], (t, cam) => {
  const launch = t > 28.08;
  withCam(cam, 0.2, () => {
    sky('#4fc3ee', '#d7f4ff', -150, 1450); sun(850, 250, 72, '#ffe27a', 14, t); cloud(180 + t * 9, 240, 1.0, '#fff', 0.92); cloud(980 + t * 7, 170, 0.62, '#fff', 0.9);
    for (let i = 0; i < 5; i++) bird(180 + i * 145 + t * 18, 390 + Math.sin(t * 2 + i) * 20, 0.7, t, i);
  });
  withCam(cam, 0.45, () => {
    hillRange(900, '#76ca80', '#4aa160', 1.15, t);
    hillRange(1030, '#5eb26c', '#3f8855', 0.9, t + 3);
    // wooden camp gate
    gbox(-40, 620, 60, 600, 10, '#8a5a34', '#5d3b21', COL.ink, 8, false); gbox(560, 620, 60, 600, 10, '#8a5a34', '#5d3b21', COL.ink, 8, false); gbox(-80, 590, 760, 70, 14, '#a66b3a', '#6f4424', COL.ink, 8, true);
    // calendar on gate
    calendar(290, 510, 190, 230, '1969', 'MAR', '29', COL.teal, -2, 4);
    signBoard('3 MONTHS LATER', 290, 730, 380, 76, COL.navy, COL.yellow, { rot: 1.5, size: 40 });
  });
  withCam(cam, 0.72, () => {
    // big banner; unfurls at launch
    if (!launch) {
      signBoard('HUK COMMANDER · DANTE', 730, 620, 480, 86, COL.navy, COL.yellow, { rot: 2, size: 36, maxW: 430, sub: 'BERNABE BUSCAYNO', subCol: COL.white });
    } else {
      const p = easeBack(seg(t, 28.1, 28.7));
      ctx.save(); ctx.translate(720, 620); ctx.scale(0.4 + 0.6 * p, 0.4 + 0.6 * p);
      gbox(-380, -108, 760, 220, 16, COL.red, '#9f2a2a', COL.ink, 11, true);
      gbox(-354, -82, 708, 168, 10, null, null, COL.yellow, 5, false);
      text('NEW PEOPLE\'S ARMY', 0, -28, 72, { fill: COL.yellow, stroke: COL.ink, lw: 8, maxW: 690 }); text('NPA · MARCH 29, 1969', 0, 44, 42, { fill: COL.white, stroke: COL.ink, lw: 6, maxW: 660 });
      ctx.restore();
    }
    redFlag(1010, 1150, 430, t, 'NPA', COL.red, COL.yellow);
    // mountain camp huts
    nipaHut(100, 1120, 0.55, '#d9a85a');
  });
  withCam(cam, 1.0, () => {
    gradientFloor(1170, '#6cc474', '#3d8c54', 820);
    grassTufts(-80, 1200, 1280, 1780, t, 24, '#2f8a4a');
    // two leaders shaking hands / launching
    const shakeX = 460 + Math.sin(t * 2.5) * 3;
    actor('joma', 380, 1600 + Math.sin(t * 3.3) * 4, 1.36, { expr: launch ? 'laugh' : 'grin', look: 0.4, L: launch ? 'up' : 'hip', R: launch ? 'up' : 'point', talk: !launch ? 0.38 : 0 });
    actor('dante', 570, 1600 + Math.sin(t * 3.5 + 1) * 4, 1.32, { expr: launch ? 'grin' : 'smile', look: -0.4, L: launch ? 'up' : 'hip', R: launch ? 'up' : 'hold', talk: !launch ? 0.35 : 0 }, true);
    // handshake clasp between them
    if (!launch) { const hx = 478, hy = 1360; gell(hx, hy, 28, 24, '#fff4e0', '#e3c6a4', COL.ink, 6); line([[hx - 14, hy - 8], [hx + 14, hy + 8]], COL.ink, 4); }
    // fighters behind raising rifles on launch
    actor('npa1', 790, 1560 + Math.sin(t * 3.7 + 2) * 4, 1.1, { expr: launch ? 'grin' : 'smile', look: -0.4, L: 'hip', R: launch ? 'up' : 'hang' });
    actor('npa2', 920, 1600 + Math.sin(t * 3.9 + 3) * 4, 1.08, { expr: 'grin', look: -0.35, L: launch ? 'up' : 'hip', R: launch ? 'up' : 'hang' });
    actor('npa3', 1040, 1660 + Math.sin(t * 3.4 + 4) * 4, 1.0, { expr: launch ? 'laugh' : 'grin', look: -0.35, L: 'hip', R: launch ? 'up' : 'hang' });
    if (launch) {
      const k = easeOut(seg(t, 28.2, 28.9));
      ctx.save(); ctx.translate(700, lerp(1570, 1340, k)); rifle(0, 0, 1.0, -12 + Math.sin(t * 4) * 3); ctx.restore();
      ctx.save(); ctx.translate(840, lerp(1610, 1320, k)); rifle(0, 0, 1.05, -20 + Math.sin(t * 4 + 1) * 3); ctx.restore();
      const p = pop(t, 28.55, 0.26); ctx.save(); ctx.translate(610, 1080); ctx.scale(p, p); stampSeal('LAUNCHED!', 0, 0, 300, 92, COL.yellow, COL.red, -6, 50); ctx.restore();
    }
    // foreground foliage
    for (let i = 0; i < 7; i++) leafBit(60 + i * 155, 1840 + Math.sin(t * 3 + i) * 14, 1.25, 0.35 + i * 0.2, i % 2 ? '#3f8f4a' : '#70b85c');
  });
});

// ============================================================
// SCENE 9 — "About 60 fighters and 35 guns"
// ============================================================
scene(9, 29.48, 32.32, [
  [29.48, 720, 1040, 1.3, -2.0], [30.15, 690, 960, 1.2, 1.5], [30.95, 480, 820, 1.06, -1.3], [31.65, 560, 780, 1.14, 1.5], [32.32, 600, 830, 1.08, -1.0],
], (t, cam) => {
  const cnt = Math.min(1, seg(t, 29.55, 30.6)), guns = Math.min(1, seg(t, 30.95, 31.55));
  withCam(cam, 0.2, () => {
    sky('#52c5ed', '#e3f7ff', -150, 1450); sun(170, 260, 68, '#ffe27a', 14, t); cloud(740 + t * 8, 230, 0.95, '#fff', 0.9); cloud(1050 + t * 6, 300, 0.55, '#fff', 0.85);
    for (let i = 0; i < 4; i++) bird(300 + i * 170 + t * 15, 360 + Math.sin(t * 2 + i) * 18, 0.7, t, i);
  });
  withCam(cam, 0.45, () => {
    hillRange(790, '#7acb82', '#4c9f62', 1.25, t);
    hillRange(980, '#5db06a', '#3b8250', 1.0, t + 2);
    // giant banner
    signBoard('NPA · 1969', 540, 600, 720, 132, COL.red, COL.yellow, { rot: -1.2, size: 70, maxW: 660, sub: 'NEW PEOPLE\'S ARMY', subCol: COL.white });
    redFlag(970, 1120, 420, t, 'NPA', COL.red, COL.yellow);
    // stacked logs & hut
    nipaHut(100, 1120, 0.55, '#d9a85a');
  });
  withCam(cam, 0.8, () => {
    gradientFloor(1190, '#6cc474', '#3f8f56', 780);
    // formation rows of fighters (back small, front large)
    const rows = [
      { y: 1370, s: 0.72, xs: [660, 760, 860, 960, 1050, 1140], keys: ['npa1', 'npa2', 'npa3', 'npa1', 'npa2', 'npa3'] },
      { y: 1470, s: 0.9, xs: [110, 230, 350, 480, 600, 720, 840, 950, 1060], keys: ['npa2', 'npa1', 'npa3', 'tomas', 'rosa', 'npa1', 'npa2', 'npa3', 'npa1'] },
    ];
    rows.forEach((row, ri) => row.xs.forEach((x, i) => actor(row.keys[i], x, row.y + Math.sin(t * 3.2 + i * 0.7 + ri) * 3, row.s, { expr: i % 3 === 0 ? 'grin' : 'stern', look: 0.2, L: 'hip', R: i % 2 ? 'holdUp' : 'up' })));
    // foreground leaders
    actor('joma', 410, 1690 + Math.sin(t * 3.2) * 4, 1.32, { expr: 'grin', look: 0.25, L: 'hip', R: 'point' });
    actor('dante', 600, 1680 + Math.sin(t * 3.5 + 1) * 4, 1.3, { expr: 'grin', look: -0.1, L: 'hip', R: 'holdUp' }, true);
    actor('nia', 820, 1730 + Math.sin(t * 3.8 + 2) * 4, 1.14, { expr: 'grin', look: -0.3, L: 'hip', R: 'wave' });
    actor('mang', 1010, 1760 + Math.sin(t * 3.4 + 3) * 4, 1.02, { expr: 'smile', look: -0.3, L: 'hip', R: 'holdUp' });
  });
  withCam(cam, 1.0, () => {
    // rifle rack close-up left
    gbox(30, 1300, 240, 40, 10, '#a66b3a', '#6f4424', COL.ink, 7, true); gbox(50, 1340, 22, 300, 8, '#7a4b2a', '#4f301b', COL.ink, 5, false); gbox(228, 1340, 22, 300, 8, '#7a4b2a', '#4f301b', COL.ink, 5, false);
    for (let i = 0; i < 5; i++) rifle(72 + i * 36, 1280 + i * 6, 0.66, -8 + i * 3);
    // counters
    ctx.save(); ctx.translate(540, 800); gbox(-170, -72, 340, 144, 18, COL.navy, '#1f2545', COL.ink, 9, true); text(String(Math.round(60 * cnt)).padStart(2, '0'), -88, 2, 86, { fill: COL.yellow, stroke: COL.ink, lw: 7 }); text('FIGHTERS', 50, -22, 32, { fill: COL.white, stroke: COL.ink, lw: 5 }); text('ABOUT', 50, 22, 26, { fill: '#b9c6e6', stroke: null, lw: 0 }); ctx.restore();
    if (t > 30.9) { const p = pop(t, 30.95, 0.24); ctx.save(); ctx.translate(540, 960); ctx.scale(p, p); gbox(-160, -64, 320, 128, 18, COL.coral, '#b84036', COL.ink, 9, true); text(String(Math.round(35 * guns)).padStart(2, '0'), -86, 0, 86, { fill: COL.white, stroke: COL.ink, lw: 7 }); text('GUNS', 54, 0, 42, { fill: COL.yellow, stroke: COL.ink, lw: 6 }); ctx.restore(); }
    // foreground grass
    for (let i = 0; i < 9; i++) leafBit(30 + i * 135, 1860 + Math.sin(t * 3 + i) * 12, 1.1, 0.3 + i * 0.2, i % 2 ? '#3f8f4a' : '#7cc067');
  });
});

// ============================================================
// SCENE 10 — September 1972: Marcos declares martial law
// ============================================================
scene(10, 32.32, 35.18, [
  [32.32, 700, 620, 1.32, 2.2], [33.0, 560, 790, 1.14, -1.8], [33.85, 470, 850, 1.2, 1.5], [34.5, 700, 780, 1.16, -1.3], [35.18, 610, 850, 1.08, 1.2],
], (t, cam) => {
  const news = pop(t, 33.15, 0.27);
  withCam(cam, 0.2, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1300); g.addColorStop(0, '#7c3b62'); g.addColorStop(0.55, '#d96b6b'); g.addColorStop(1, '#ffd495'); ctx.fillStyle = g; ctx.fillRect(-500, -250, 2300, 1800);
    // heavy curtains
    for (let i = 0; i < 8; i++) { const x = -260 + i * 220; gbox(x, 80, 150, 1100, 30, i % 2 ? '#b33a4f' : '#8f2c43', '#5e1e33', COL.ink, 9, false); line([[x + 50, 110], [x + 46, 1150]], 'rgba(255,220,180,.18)', 8); line([[x + 100, 110], [x + 104, 1150]], 'rgba(30,10,20,.25)', 8); }
    // chandelier
    line([[540, 80], [540, 250]], COL.mustard, 9); for (let i = 0; i < 5; i++) { const x = 380 + i * 80; line([[540, 250], [x, 310]], COL.mustard, 5); gell(x, 326, 22, 28, '#fff4b0', COL.mustard, COL.ink, 5); }
  });
  withCam(cam, 0.5, () => {
    // flags of the Philippines-style tricolor (blue/red/white with sun) flanking stage
    for (const x of [130, 950]) {
      line([[x, 1050], [x, 380]], '#6b4329', 11); line([[x, 1050], [x, 380]], '#b07a45', 5); gell(x, 368, 14, 14, COL.mustard, COL.ink, 5);
      ctx.save(); ctx.translate(x, 390); ctx.transform(1, 0, Math.sin(t * 3 + x) * 0.07, 1, 0, 0);
      gbox(0, 0, 150, 94, 8, COL.blue, '#2b5fb0', COL.ink, 6, true); gbox(0, 94, 150, 94, 8, COL.red, '#a72f2f', COL.ink, 6, true);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 150, 188); ctx.clip(); poly([[0, 0], [94, 94], [0, 188]], COL.white, COL.ink, 5); star(30, 94, 18, COL.yellow, COL.ink, 3); ctx.restore(); ctx.restore();
    }
    // TV screen left showing the address (named object we open on)
    gbox(40, 520, 330, 290, 22, '#5b4b56', '#2e2632', COL.ink, 10, true); gbox(62, 542, 286, 210, 14, '#bfeaff', '#63a9d1', COL.ink, 6, false);
    ctx.save(); ctx.beginPath(); ctx.roundRect(68, 548, 274, 198, 10); ctx.clip();
    const sg = ctx.createLinearGradient(0, 548, 0, 746); sg.addColorStop(0, '#ffe1a0'); sg.addColorStop(1, '#f39a6b'); ctx.fillStyle = sg; ctx.fillRect(68, 548, 274, 198);
    ctx.save(); ctx.translate(140, 742); ctx.scale(0.42, 0.42); rick(ctx, CAST.marcos, { expr: 'stern', look: 0.2, L: 'hip', R: 'point', talk: 0.4 }); ctx.restore();
    rr(68, 700, 274, 46, 0, COL.red, null, 0); text('LIVE · MALACAÑANG', 205, 723, 24, { fill: COL.white, stroke: null, lw: 0 });
    scanLines(68, 548, 274, 198, 0.12); ctx.restore();
    ell(120, 780, 14, 14, COL.mustard, COL.ink, 5); ell(165, 780, 14, 14, COL.coral, COL.ink, 5); rr(200, 770, 100, 18, 8, COL.ink, null, 0);
    // proclamation banner
    signBoard('PROCLAMATION 1081 · 1972', 540, 270, 760, 100, COL.navy, COL.yellow, { rot: -1.2, size: 46, maxW: 710, sub: 'MARTIAL LAW', subCol: COL.white });
  });
  withCam(cam, 0.82, () => {
    gradientFloor(1140, '#8f5b4a', '#522f38', 840);
    // red carpet
    poly([[390, 1140], [690, 1140], [900, 1950], [180, 1950]], COL.red, COL.ink, 8); poly([[420, 1150], [660, 1150], [820, 1950], [260, 1950]], 'rgba(255,220,150,.12)', null, 0);
    // podium with seal
    gbox(380, 1010, 320, 260, 18, '#a66b3a', '#6f4424', COL.ink, 10, true);
    gbox(414, 1042, 252, 92, 10, COL.cream, '#e7d2aa', COL.ink, 6, false); star(470, 1088, 32, COL.yellow, COL.ink, 4); text('DUTY', 580, 1088, 36, { fill: COL.navy, stroke: null, lw: 0 });
    mic(560, 958, 1.05); mic(640, 968, 1.0);
  });
  withCam(cam, 1.0, () => {
    // Marcos at podium
    actor('marcos', 480, 1530 + Math.sin(t * 3.1) * 4, 1.38, { expr: t > 33.2 ? 'smirk' : 'stern', look: 0.15, L: 'hip', R: 'point', talk: 0.42 });
    actor('soldier1', 790, 1540 + Math.sin(t * 3.5 + 1) * 4, 1.12, { expr: 'stern', look: -0.4, L: 'hip', R: 'holdUp' });
    actor('soldier2', 940, 1600 + Math.sin(t * 3.7 + 2) * 4, 1.02, { expr: 'bored', look: -0.4, L: 'hip', R: 'holdUp' });
    actor('reporter1', 200, 1630 + Math.sin(t * 3.3 + 3) * 4, 1.04, { expr: 'shock', look: 0.45, L: 'hip', R: 'holdUp', propR: 'phone' });
    actor('reporter2', 90, 1580 + Math.sin(t * 3.8) * 4, 1.0, { expr: 'nervous', look: 0.4, L: 'holdUp', R: 'hold' });
    // TV cameras foreground
    tvCam(860, 1410, 0.82, t, true); tvCam(150, 1440, 0.78, t, false);
    // newspaper pop
    if (t > 33.12) { ctx.save(); ctx.translate(820, 1010); ctx.scale(0.45 + 0.55 * news, 0.45 + 0.55 * news); newspaper(0, 0, 350, 270, 'DAILY NEWS', 'MARTIAL LAW', 'SEPT 23, 1972', -0.07 + Math.sin(t * 2) * 0.01, COL.red); ctx.restore(); }
    // flash pops
    for (let i = 0; i < 3; i++) { const ph = (t * 2.4 + i * 0.31) % 1; if (ph < 0.14) { const fx = 260 + i * 260, fy = 1200 + (i % 2) * 70; star(fx, fy, 42 * (1 - ph / 0.14) + 8, '#fff', COL.yellow, 4, t * 5); } }
    plant(20, 1810, 1.25); plant(1050, 1830, 1.15);
  });
});

// ============================================================
// SCENE 11 — underground and growing: the cutaway street
// ============================================================
scene(11, 35.18, 38.4, [
  [35.18, 540, 500, 1.24, -2.0], [36.0, 560, 660, 1.16, 1.6], [36.9, 500, 950, 1.14, -1.5], [37.65, 660, 1040, 1.24, 1.7], [38.4, 590, 1010, 1.12, -1.2],
], (t, cam) => {
  const down = seg(t, 36.3, 37.0);
  withCam(cam, 0.2, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 900); g.addColorStop(0, '#4fc3ee'); g.addColorStop(1, '#ffe6b0'); ctx.fillStyle = g; ctx.fillRect(-500, -200, 2300, 1100);
    sun(840, 220, 64, '#ffe27a', 13, t); cloud(180 + t * 8, 200, 0.9, '#fff', 0.9);
    // buildings across top
    building(-120, 280, 300, 430, '#f2c48d', COL.coral, { rows: 2, cols: 2, winCol: '#b9efff' });
    building(200, 340, 260, 370, '#8fd3c8', COL.teal, { rows: 2, cols: 2, winCol: '#d7f6ff' });
    building(900, 260, 320, 450, '#f4a9b8', COL.purple, { rows: 2, cols: 3, winCol: '#c9efff' });
    signBoard('MANILA', 250, 170, 290, 80, COL.navy, COL.yellow, { rot: -3, size: 46 });
    // birds
    for (let i = 0; i < 4; i++) bird(430 + i * 120 + t * 14, 330 + Math.sin(t * 2 + i) * 16, 0.7, t, i);
  });
  withCam(cam, 0.55, () => {
    // street surface and cross-section cut
    gbox(-400, 740, 1900, 130, 26, '#7b8398', '#4f566a', COL.ink, 10, false);
    for (let i = 0; i < 6; i++) { const x = 100 + i * 190; line([[x, 804], [x + 96, 804]], COL.white, 7); }
    // sidewalk
    gbox(-400, 720, 1900, 30, 0, '#e6d3ad', '#caae7f', COL.ink, 7, false);
    // patrol jeepney + soldiers on the street
    jeepney(760 + Math.sin(t * 1.8) * 40, 676, 0.54, COL.teal, false, t);
    actor('soldier1', 190 + Math.sin(t * 2) * 10, 724, 0.68, { expr: 'stern', look: 0.4, walk: t * 2.2, L: 'hip', R: 'holdUp' });
    actor('soldier2', 310 + Math.sin(t * 2 + 0.8) * 10, 726, 0.64, { expr: 'bored', look: 0.35, walk: t * 2.2 + 0.2, L: 'hang', R: 'holdUp' });
    // trapdoor open on street with ladder
    gbox(430, 730, 150, 30, 8, '#3d2f2a', COL.ink, 7, true); gbox(448, 746, 114, 20, 6, '#181c28', COL.ink, 4, false);
    signBoard('UNDERGROUND', 720, 600, 290, 62, COL.purple, COL.yellow, { rot: 2, size: 34 });
    curveArrow(660, 650, 560, 770, COL.yellow, 11, -28);
  });
  withCam(cam, 0.85, () => {
    // earth cross-section in rich saturated layers
    const g = ctx.createLinearGradient(0, 870, 0, 1950); g.addColorStop(0, '#7a4a54'); g.addColorStop(0.35, '#5b3866'); g.addColorStop(1, '#25295a'); ctx.fillStyle = g; ctx.fillRect(-500, 870, 2100, 1200);
    for (let i = 0; i < 22; i++) { const x = -300 + (i * 131) % 1700, y = 930 + (i * 79) % 900; gell(x, y, 10 + (i % 4) * 6, 7 + (i % 3) * 4, i % 3 ? '#8a5a72' : '#4f6f9a', '#3a2f5a', COL.ink, 3); }
    // cave room with warm lamp
    gbox(260, 960, 700, 700, 42, '#2e6f7a', '#1b3d5c', COL.ink, 12, true);
    gbox(300, 1000, 620, 620, 30, '#3f8a8a', '#234a66', COL.ink, 7, false);
    // timber supports
    for (const x of [330, 850]) { gbox(x, 1000, 36, 620, 6, '#b9783f', '#6f4424', COL.ink, 6, false); }
    gbox(300, 1040, 620, 34, 6, '#b9783f', '#6f4424', COL.ink, 6, false);
    // ladder from trapdoor
    for (const x of [510, 580]) line([[x, 870], [x + 30, 1080]], '#b9783f', 10);
    for (let i = 0; i < 5; i++) line([[500 + i * 5, 890 + i * 36], [580 + i * 6, 890 + i * 36]], COL.ink, 7);
    // lantern
    line([[610, 1000], [610, 1120]], COL.ink, 5); gell(610, 1150, 44, 52, '#fff2a8', COL.mustard, COL.ink, 7); glow(610, 1150, 280, 'rgba(255,220,120,.3)');
    // underground printing press
    gbox(620, 1240, 240, 210, 16, '#6b7f9f', '#354766', COL.ink, 8, true); wheel(700, 1330, 54, t, '#c9d3e3', 8, 3); gbox(750, 1270, 96, 120, 8, '#fff5dd', '#e8d2a8', COL.ink, 5, false); for (let i = 0; i < 3; i++) line([[764, 1292 + i * 24], [832, 1292 + i * 24]], 'rgba(46,33,29,.5)', 4);
    signBoard('KALAYAAN', 445, 1110, 200, 56, COL.red, COL.yellow, { rot: -3, size: 30 });
    // growth chart on wall, arrow rises at "grew"
    gbox(340, 1220, 220, 170, 12, '#fff5dd', '#ead5b1', COL.ink, 6, false);
    const pts = [[364, 1360], [404, 1328], [454, 1340], [504, 1272], [534, 1248]];
    line(pts.slice(0, 2 + Math.floor(seg(t, 36.6, 38.0) * 3)), COL.red, 9);
    for (let i = 0; i < 4; i++) line([[368 + i * 44, 1372], [368 + i * 44, 1300 + i * 10]], i < 2 + Math.floor(seg(t, 36.6, 38.0) * 2) ? COL.teal : 'rgba(46,33,29,.2)', 18);
    // foreground pipes / roots
    for (let i = 0; i < 4; i++) line([[-100 + i * 90, 1850], [100 + i * 90, 1500]], '#1d3550', 22);
  });
  withCam(cam, 1.0, () => {
    // Joma + cadres going down / working inside
    const drop = easeOut(seg(t, 36.3, 37.1));
    actor('joma', lerp(520, 430, drop), lerp(1050, 1600, drop), 1.08, { expr: 'think', look: 0.35, L: 'hip', R: drop > 0.7 ? 'holdUp' : 'hold', propR: 'scroll', talk: 0.3 });
    actor('nia', 760, 1640 + Math.sin(t * 3.5) * 4, 1.12, { expr: 'grin', look: -0.3, L: 'hip', R: 'hold', propR: 'scroll' });
    actor('tomas', 900, 1680 + Math.sin(t * 3.8 + 1) * 4, 0.98, { expr: 'smile', look: -0.3, L: 'hold', R: 'holdUp', propL: 'scroll' });
    // foreground dirt edge with grass
    gbox(-100, 1720, 420, 240, 20, '#5b3866', '#2c2452', COL.ink, 8, true); for (let i = 0; i < 5; i++) leafBit(30 + i * 70, 1718, 1.2, -0.5 + i * 0.3, '#57aa5f');
    // growing arrow overlay after 37
    if (t > 36.95) { const p = pop(t, 37.0, 0.26); ctx.save(); ctx.translate(820, 1130); ctx.scale(p, p); signBoard('GROWING', 0, 0, 280, 84, COL.red, COL.yellow, { rot: 5, size: 48 }); ctx.restore(); }
  });
});

// ============================================================
// SCENE 12 — 1987: peak of about 25,000 fighters
// ============================================================
scene(12, 38.4, 42.1, [
  [38.4, 620, 760, 1.32, 1.8], [39.2, 580, 760, 1.22, -1.4], [40.0, 540, 860, 1.02, 1.1],
  [40.85, 560, 760, 1.14, -1.5], [41.55, 720, 690, 1.24, 1.2], [42.1, 620, 760, 1.16, -1.0],
], (t, cam) => {
  const grow = easeOut(seg(t, 39.5, 40.95));
  withCam(cam, 0.18, () => {
    sky('#ffb65c', '#ffe9b0', -150, 1450); sun(840, 280, 84, '#fff0a0', 15, t);
    cloud(160 + t * 7, 260, 1.0, '#fff4e0', 0.9); cloud(1040 + t * 5, 210, 0.62, '#fff4e0', 0.86);
    for (let i = 0; i < 5; i++) bird(200 + i * 140 + t * 14, 420 + Math.sin(t * 2 + i) * 18, 0.7, t, i);
  });
  withCam(cam, 0.42, () => {
    hillRange(880, '#7acb82', '#4a9860', 1.3, t);
    hillRange(1010, '#5aa76a', '#3a7f50', 1.0, t + 4);
    // giant peak board
    gbox(200, 480, 780, 270, 22, '#fff5dc', '#ecd4a8', COL.ink, 11, true);
    gbox(224, 504, 732, 222, 12, COL.navy, '#1f2545', COL.ink, 7, false);
    text('1987', 330, 584, 88, { fill: COL.yellow, stroke: COL.ink, lw: 8 });
    text('PEAK', 630, 562, 44, { fill: COL.white, stroke: COL.ink, lw: 6 });
    text('~25,000', 490, 678, 94, { fill: COL.coral, stroke: COL.ink, lw: 9, maxW: 520 });
    // bar chart on board
    const bh = 150 * grow;
    gbox(760, 714 - 42, 40, 42, 5, '#73d6b2', COL.ink, 4, false); gbox(820, 714 - bh, 60, bh, 5, COL.red, COL.ink, 5, false);
    text('60', 780, 696, 20, { fill: COL.white, stroke: COL.ink, lw: 4 }); if (grow > 0.5) text('25K', 850, 714 - bh - 16, 24, { fill: COL.yellow, stroke: COL.ink, lw: 4 });
    redFlag(1010, 1180, 470, t, 'NPA', COL.red, COL.yellow);
  });
  withCam(cam, 0.75, () => {
    gradientFloor(1180, '#68bf70', '#3c8952', 840);
    // camp: huts and tents left and right
    nipaHut(100, 1160, 0.6, '#d9a85a'); nipaHut(1010, 1150, 0.55, '#c99b53');
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(260 + i * 250, 1140); poly([[-70, 0], [0, -88], [70, 0]], i % 2 ? COL.mustard : COL.teal, COL.ink, 6); line([[0, 0], [0, -34]], COL.ink, 5); ctx.restore(); }
    // smoke from cooking fires
    for (let i = 0; i < 4; i++) { const p = ((t * 0.35 + i * 0.24) % 1); gell(160 + i * 250, 1030 - p * 260, 34 + p * 42, 26 + p * 30, 'rgba(255,245,225,.55)', 'rgba(230,210,190,.15)', null, 0); }
  });
  withCam(cam, 0.9, () => {
    // huge crowd of fighters in formation rows
    const rowDefs = [
      { y: 1335, s: 0.62, xs: [80, 190, 300, 410, 520, 630, 740, 850, 960, 1065], keys: ['npa1', 'npa2', 'npa3', 'tomas', 'nia', 'npa1', 'npa2', 'npa3', 'rosa', 'npa1'] },
      { y: 1430, s: 0.78, xs: [40, 160, 280, 400, 520, 640, 760, 880, 1000, 1110], keys: ['npa2', 'npa3', 'npa1', 'rosa', 'mang', 'npa2', 'npa3', 'npa1', 'npa2', 'tomas'] },
      { y: 1535, s: 0.94, xs: [110, 250, 390, 530, 670, 810, 950], keys: ['npa3', 'npa1', 'npa2', 'huk1', 'npa1', 'npa3', 'npa2'] },
    ];
    rowDefs.forEach((row, ri) => row.xs.forEach((x, i) => actor(row.keys[i], x, row.y + Math.sin(t * 3.1 + i * 0.8 + ri) * 3, row.s, { expr: (i + ri) % 3 === 0 ? 'laugh' : 'grin', look: i % 2 ? 0.25 : -0.2, L: 'hip', R: (i + ri) % 2 ? 'up' : 'holdUp' })));
    // foreground leaders on a low platform
    gbox(310, 1620, 460, 70, 16, '#a66b3a', '#6f4424', COL.ink, 8, true);
    actor('joma', 430, 1680 + Math.sin(t * 3.2) * 4, 1.36, { expr: 'laugh', look: 0.2, L: 'hip', R: 'wave' });
    actor('dante', 630, 1680 + Math.sin(t * 3.5 + 1) * 4, 1.32, { expr: 'grin', look: -0.2, L: 'hip', R: 'point' }, true);
    // foreground flags & leaves
    redFlag(80, 1840, 480, t, 'CPP', COL.red, COL.yellow); redFlag(1000, 1850, 470, t, 'NPA', COL.red, COL.yellow);
    for (let i = 0; i < 7; i++) leafBit(180 + i * 125, 1860 + Math.sin(t * 3 + i) * 12, 1.1, 0.3 + i * 0.25, i % 2 ? '#3f8f4a' : '#7cc067');
  });
  withCam(cam, 1.0, () => {
    // pop counter badge
    if (t > 40.25) { const p = pop(t, 40.3, 0.28); ctx.save(); ctx.translate(800, 860); ctx.scale(p, p); stampSeal('~25,000 FIGHTERS', 0, 0, 390, 102, COL.red, COL.yellow, 5, 38); ctx.restore(); }
    // confetti-leaves
    for (let i = 0; i < 8; i++) { const p = ((t * 0.3 + i * 0.13) % 1); leafBit(80 + ((i * 197 + t * 40) % 920), 200 + p * 780, 0.8, t + i, i % 2 ? '#ffd35a' : '#ff8a6a'); }
  });
});

// ============================================================
// SCENE 13 — "Wait, why didn't they win?" The bloody purge
// ============================================================
scene(13, 42.1, 45.58, [
  [42.1, 540, 760, 1.22, -2.0], [42.8, 540, 830, 1.12, 1.8], [43.5, 370, 900, 1.26, -1.6], [44.2, 760, 880, 1.28, 1.8], [45.0, 600, 920, 1.14, -1.2], [45.58, 540, 900, 1.2, 1.3],
], (t, cam) => {
  const purge = pop(t, 43.68, 0.28), tally = seg(t, 44.3, 44.85);
  withCam(cam, 0.2, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1400); g.addColorStop(0, '#2f3f8f'); g.addColorStop(0.55, '#5b58b0'); g.addColorStop(1, '#c06a8f'); ctx.fillStyle = g; ctx.fillRect(-500, -250, 2300, 1800);
    // moon and clouds
    gell(840, 250, 74, 74, '#fff4c4', '#f2d38a', COL.ink, 8); for (let i = 0; i < 4; i++) cloud(220 + i * 260 + Math.sin(t * 0.6 + i) * 18, 260 + (i % 2) * 90, 0.8, '#6f77c9', 0.5);
    // rain streaks
    ctx.save(); ctx.strokeStyle = 'rgba(190,225,255,.35)'; ctx.lineWidth = 4; for (let i = 0; i < 28; i++) { const x = ((i * 83 + t * 240) % 1300) - 100, y = ((i * 127 + t * 520) % 1500) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 18, y + 46); ctx.stroke(); } ctx.restore();
  });
  withCam(cam, 0.5, () => {
    // forest silhouettes and tribunal hut frame
    for (let i = 0; i < 9; i++) { const x = -180 + i * 170; poly([[x - 70, 1100], [x, 760 - (i % 3) * 40], [x + 80, 1100]], i % 2 ? '#2f5f6a' : '#27505f', COL.ink, 8); }
    // red banner
    signBoard('INTERNAL PURGE', 540, 310, 610, 102, COL.red, COL.yellow, { rot: -2, size: 54, maxW: 560, sub: 'WHO IS LOYAL?', subCol: COL.white });
    // hanging lanterns swing
    for (const x of [160, 920]) { ctx.save(); ctx.translate(x, 430); ctx.rotate(Math.sin(t * 1.8 + x) * 0.08); line([[0, 0], [0, 130]], COL.ink, 5); gell(0, 166, 34, 42, '#ffe9a0', COL.mustard, COL.ink, 6); glow(0, 166, 130, 'rgba(255,220,120,.3)'); ctx.restore(); }
  });
  withCam(cam, 0.8, () => {
    gradientFloor(1160, '#3f5a6a', '#26324f', 820);
    // muddy puddles
    gell(540, 1720, 260, 42, '#7f9fc9', '#41648f', COL.ink, 6); gell(900, 1810, 140, 28, '#7f9fc9', '#41648f', COL.ink, 5);
    grassTufts(-80, 1200, 1750, 1850, t, 10, '#3f7f6a');
  });
  withCam(cam, 1.0, () => {
    // accused fighter on stool center, nervous
    actor('rebel', 560, 1510 + Math.sin(t * 4.0) * 2, 1.18, { pose: 'sit', expr: t > 43.7 ? 'shock' : 'nervous', look: Math.sin(t * 2.4) * 0.5, L: 'cross', R: 'cross' });
    gbox(505, 1510, 110, 26, 10, '#8a5a34', '#5d3b21', COL.ink, 6, false); gbox(520, 1536, 18, 120, 6, '#7a4b2a', COL.ink, 5, false); gbox(582, 1536, 18, 120, 6, '#7a4b2a', COL.ink, 5, false);
    // accusers left and right pointing
    actor('npa1', 250, 1570 + Math.sin(t * 3.5) * 4, 1.24, { expr: 'angry', look: 0.45, L: 'hip', R: 'point', talk: 0.35 });
    actor('npa3', 90, 1640 + Math.sin(t * 3.8 + 1) * 4, 1.08, { expr: 'angry', look: 0.45, L: 'hold', R: 'point', propL: 'clipboard' });
    actor('npa2', 850, 1560 + Math.sin(t * 3.6 + 2) * 4, 1.2, { expr: 'stern', look: -0.4, L: 'hip', R: 'point' }, true);
    actor('rosa', 1010, 1650 + Math.sin(t * 3.3 + 3) * 4, 1.0, { expr: 'nervous', look: -0.4, L: 'hang', R: 'mouth' });
    // giant red "PURGE" stamp
    if (t > 43.64) { ctx.save(); ctx.translate(540, 760); ctx.scale(0.5 + 0.5 * purge, 0.5 + 0.5 * purge); stampSeal('PURGE', 0, 0, 470, 160, COL.red, COL.yellow, -5, 92); ctx.restore(); }
    // tally board right with red strokes
    gbox(690, 1150, 310, 250, 16, '#fff5dc', '#ead5b1', COL.ink, 8, true);
    text('KILLED', 845, 1198, 44, { fill: COL.red, stroke: COL.ink, lw: 6 });
    const strokes = Math.floor(tally * 15);
    for (let i = 0; i < strokes; i++) { const col = i % 5, row = Math.floor(i / 5); line([[720 + col * 34, 1240 + row * 44], [738 + col * 34, 1280 + row * 44]], COL.red, 9); if (col === 4) line([[714 + row * 0, 1252 + row * 44], [866, 1272 + row * 44]], COL.red, 9); }
    if (t > 44.6) { const p = pop(t, 44.62, 0.26); ctx.save(); ctx.translate(845, 1355); ctx.scale(p, p); text('HUNDREDS', 0, 0, 44, { fill: COL.red, stroke: COL.ink, lw: 7 }); ctx.restore(); }
    // big question bubble "WHY?" from sky/left
    if (t < 44.0) { const p = pop(t, 42.12, 0.3); ctx.save(); ctx.translate(250, 700); ctx.scale(p, p); bubble('WAIT — WHY?', 0, 0, 380, { bg: COL.yellow, fg: COL.ink, size: 54, tail: 'left', rot: -5 }); ctx.restore(); }
    // foreground wet leaves
    for (let i = 0; i < 6; i++) leafBit(60 + i * 190, 1850 + Math.sin(t * 3 + i) * 12, 1.1, 0.4 + i * 0.3, i % 2 ? '#3f7f7a' : '#6aa38f');
  });
});

// ============================================================
// SCENE 14 — 1990s: rival factions split
// ============================================================
scene(14, 45.58, 48.16, [
  [45.58, 540, 900, 1.08, -1.5], [46.3, 420, 880, 1.16, 1.6], [47.0, 540, 800, 1.3, -1.8], [47.65, 720, 880, 1.18, 1.4], [48.16, 540, 900, 1.08, -1.0],
], (t, cam) => {
  const rip = seg(t, 46.45, 47.35), split = easeOut(seg(t, 47.05, 47.65));
  withCam(cam, 0.2, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1500); g.addColorStop(0, '#48b8e8'); g.addColorStop(0.5, '#f6d4a0'); g.addColorStop(1, '#ef8f7a'); ctx.fillStyle = g; ctx.fillRect(-500, -250, 2300, 1900);
    // storm clouds on both sides + sun
    for (let i = 0; i < 4; i++) { cloud(140 + i * 60 + t * 6, 300 + i * 18, 0.8, '#7a6fb5', 0.55); cloud(940 - i * 50 - t * 6, 300 + i * 18, 0.8, '#7a6fb5', 0.55); }
    sun(540, 250, 64, '#ffe58a', 12, t);
    // lightning bolt at split
    if (rip > 0.25) { const fl = Math.sin(t * 24) > 0.2; line([[540, 260], [500, 430], [560, 440], [510, 620], [570, 640], [520, 820]], fl ? '#fff7a8' : COL.yellow, 14); line([[540, 260], [500, 430], [560, 440], [510, 620], [570, 640], [520, 820]], COL.ink, 4); }
  });
  withCam(cam, 0.55, () => {
    // ground cliff split in the middle
    gradientFloor(1160, '#7acb82', '#3f8855', 860);
    poly([[540 - 20 - split * 130, 1160], [540 + 20 + split * 130, 1160], [540 + 90 + split * 200, 1950], [540 - 90 - split * 200, 1950]], '#2f3f7a', COL.ink, 8);
    // torn giant CPP banner halves
    const dx = split * 170;
    ctx.save(); ctx.translate(540 - dx, 610); ctx.rotate(-0.04 - split * 0.08);
    poly([[-430, -110], [-170, -110], [-200, -20], [-164, 40], [-196, 110], [-430, 110]], COL.red, COL.ink, 10); poly([[-404, -80], [-190, -80], [-176, 80], [-404, 80]], null, COL.yellow, 5); text('CPP', -285, 0, 92, { fill: COL.yellow, stroke: COL.ink, lw: 8 }); ctx.restore();
    ctx.save(); ctx.translate(540 + dx, 610); ctx.rotate(0.04 + split * 0.08);
    poly([[430, -110], [170, -110], [200, -20], [164, 40], [196, 110], [430, 110]], COL.red, COL.ink, 10); poly([[404, -80], [190, -80], [176, 80], [404, 80]], null, COL.yellow, 5); text('SPLIT', 285, 0, 74, { fill: COL.yellow, stroke: COL.ink, lw: 8 }); ctx.restore();
    // dates
    signBoard('1990s', 540, 310, 300, 96, COL.navy, COL.yellow, { rot: -1.5, size: 56 });
    calendar(170, 470, 180, 220, '1990s', '1992', 'SPLITS', COL.purple, -4, 4);
    calendar(920, 470, 180, 220, '1990s', '1995', 'SPLITS', COL.teal, 4, 4);
  });
  withCam(cam, 0.9, () => {
    // left camp (REAFFIRM) pulling left
    actor('npa1', 190, 1600 + Math.sin(t * 3.4) * 4, 1.28, { expr: 'angry', look: 0.45, L: 'hip', R: 'hold' });
    actor('rosa', 360, 1660 + Math.sin(t * 3.7 + 1) * 4, 1.1, { expr: 'stern', look: 0.45, L: 'hang', R: 'hold' });
    actor('tomas', 80, 1700 + Math.sin(t * 3.9) * 4, 0.98, { expr: 'angry', look: 0.4, L: 'hang', R: 'point' });
    redFlag(70, 1550, 430, t, 'REAFFIRM', COL.red, COL.yellow);
    // right camp (REJECT) pulling right
    actor('npa3', 890, 1600 + Math.sin(t * 3.5 + 2) * 4, 1.28, { expr: 'angry', look: -0.45, L: 'hold', R: 'hip' }, true);
    actor('nia', 720, 1660 + Math.sin(t * 3.8 + 3) * 4, 1.1, { expr: 'stern', look: -0.45, L: 'hold', R: 'hang' });
    actor('npa2', 1010, 1700 + Math.sin(t * 3.2 + 4) * 4, 0.98, { expr: 'angry', look: -0.4, L: 'point', R: 'hang' }, true);
    redFlag(870, 1550, 430, t, 'REJECT', COL.orange, COL.ink);
    // rope pulled to each side / seam sparks
    const sy = 1290 + Math.sin(t * 4) * 8;
    if (rip > 0.3) { star(540, 1280, 44 + Math.sin(t * 16) * 8, COL.yellow, COL.ink, 6, t * 3); star(540, 1280, 20, '#fff', null, 0, -t * 4); for (let i = 0; i < 4; i++) paperBit(500 + i * 28, 1320 + i * 24 + Math.sin(t * 5 + i) * 12, 0.7, t * 2 + i, '#fff5dc'); }
    // torn confetti bits
    for (let i = 0; i < 6; i++) { const p = ((t * 0.8 + i * 0.17) % 1); paperBit(540 + Math.sin(i * 2 + t * 2) * 220 * p, 720 + p * 420, 0.65, t * 2 + i, '#ffd35a'); }
    // foreground bushes
    for (let i = 0; i < 7; i++) leafBit(60 + i * 165, 1850 + Math.sin(t * 3 + i) * 12, 1.15, 0.3 + i * 0.25, i % 2 ? '#3f8f4a' : '#7cc067');
  });
});
// ============================================================
// SCENE 15 — 1992: Manila repeals the Anti-Subversion Act
// ============================================================
scene(15, 48.16, 51.78, [
  [48.16, 300, 760, 1.28, 1.8], [48.95, 450, 790, 1.18, -1.5], [49.65, 630, 900, 1.28, 1.5],
  [50.45, 560, 860, 1.14, -1.2], [51.15, 720, 880, 1.22, 1.4], [51.78, 560, 870, 1.08, -1.0],
], (t, cam) => {
  const stamp = pop(t, 49.52, 0.28), flash = t > 49.52 && t < 49.95;
  withCam(cam, 0.18, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1300); g.addColorStop(0, '#2f9a9a'); g.addColorStop(0.6, '#7fd3c4'); g.addColorStop(1, '#ffe4a8'); ctx.fillStyle = g; ctx.fillRect(-500, -250, 2300, 1800);
    // formal room wall panelling
    for (let i = 0; i < 5; i++) gbox(-160 + i * 300, 330, 230, 650, 16, '#f0dcc0', '#d6b98e', COL.ink, 8, false);
    gbox(-400, 960, 1900, 70, 8, '#c99a5c', '#8f6236', COL.ink, 8, false);
    // tall windows with palm trees
    gbox(760, 360, 250, 470, 14, '#b9efff', '#65bdd8', COL.ink, 9, false); line([[885, 360], [885, 830]], COL.ink, 7); line([[760, 595], [1010, 595]], COL.ink, 7);
    ctx.save(); ctx.translate(940, 780); for (let i = -2; i <= 2; i++) { ctx.save(); ctx.rotate(i * 0.36 + Math.sin(t * 1.4 + i) * 0.04); ell(0, -50, 18, 72, i % 2 ? COL.green : '#6fc36d', COL.ink, 6); ctx.restore(); } ctx.restore();
    // chandelier
    line([[520, 60], [520, 250]], COL.mustard, 9); for (let i = 0; i < 5; i++) { const x = 360 + i * 80; line([[520, 250], [x, 310]], COL.mustard, 5); gell(x, 330, 22, 28, '#fff4b0', COL.mustard, COL.ink, 5); }
  });
  withCam(cam, 0.48, () => {
    calendar(380, 560, 230, 300, '1992', 'SEPT', '22', COL.teal, -4, 5);
    signBoard('MALACAÑANG · MANILA', 560, 250, 650, 96, COL.navy, COL.yellow, { rot: -1.3, size: 46, maxW: 600, sub: 'REPUBLIC ACT NO. 7636', subCol: COL.white });
    // flags
    for (const x of [120, 980]) { line([[x, 1100], [x, 420]], '#6b4329', 11); line([[x, 1100], [x, 420]], '#b07a45', 5); gell(x, 408, 14, 14, COL.mustard, COL.ink, 5); ctx.save(); ctx.translate(x, 430); ctx.transform(1, 0, Math.sin(t * 3 + x) * 0.07, 1, 0, 0); gbox(0, 0, 150, 90, 8, COL.blue, '#2b5fb0', COL.ink, 6, true); gbox(0, 90, 150, 90, 8, COL.red, '#a72f2f', COL.ink, 6, true); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 150, 180); ctx.clip(); poly([[0, 0], [92, 90], [0, 180]], COL.white, COL.ink, 5); star(30, 90, 17, COL.yellow, COL.ink, 3); ctx.restore(); ctx.restore(); }
    // bookshelf
    gbox(0, 720, 380, 350, 12, '#7a4b31', '#4f2f1f', COL.ink, 9, true); for (let r = 0; r < 3; r++) { gbox(18, 744 + r * 106, 344, 82, 6, '#5d3b26', '#3a2417', COL.ink, 5, false); for (let i = 0; i < 11; i++) gbox(28 + i * 30, 756 + r * 106, 24, 62 - (i % 3) * 6, 5, [COL.red, COL.mustard, COL.teal, COL.blue, COL.coral, COL.purple][(i + r) % 6], '#333', COL.ink, 3, false); }
  });
  withCam(cam, 0.82, () => {
    gradientFloor(1150, '#a66b3a', '#5f3a24', 820);
    poly([[260, 1150], [880, 1150], [1040, 1950], [120, 1950]], COL.teal, COL.ink, 8); ell(590, 1540, 280, 150, null, '#f2c14e', 7); poly([[320, 1160], [820, 1160], [920, 1950], [220, 1950]], 'rgba(255,255,255,.08)', null, 0);
    // big executive desk
    gbox(230, 1040, 610, 90, 20, '#a66b3a', '#6f4424', COL.ink, 10, true);
    gbox(280, 1130, 54, 360, 12, '#7a4b2a', '#4f301b', COL.ink, 7, false); gbox(736, 1130, 54, 360, 12, '#7a4b2a', '#4f301b', COL.ink, 7, false);
    // giant law book on desk
    bookBig(650, 965, 440, 270, 'ANTI-SUBVERSION ACT', 'R.A. 1700 · 1957', COL.purple, -0.05);
    // broken chain links on book corners
    for (let i = 0; i < 4; i++) { const cx = 460 + i * 120, cy = 1085 + Math.sin(i * 2) * 8; gell(cx, cy, 20, 11, '#d7e2ee', '#8594a8', COL.ink, 5, i % 2 ? -0.5 : 0.5); }
    if (t > 49.48) { ctx.save(); ctx.translate(700, 930); ctx.scale(0.4 + 0.6 * stamp, 0.4 + 0.6 * stamp); stampSeal('REPEALED', 0, 0, 430, 150, COL.red, COL.yellow, -9, 86); ctx.restore(); }
    // gavel
    ctx.save(); ctx.translate(350, 992); ctx.rotate(-0.25 + (t > 49.52 ? Math.sin((t - 49.52) * 26) * Math.exp(-(t - 49.52) * 7) * 0.3 : 0)); gbox(-44, -18, 88, 44, 10, '#8a5a34', '#5d3b21', COL.ink, 6, true); line([[0, 26], [48, 76]], '#7a4b2a', 13); ctx.restore();
    gbox(300, 1072, 120, 18, 6, '#d9b67a', COL.ink, 5, false);
  });
  withCam(cam, 1.0, () => {
    actor('ramos', 420, 1560 + Math.sin(t * 3.2) * 4, 1.36, { expr: t > 49.52 ? 'grin' : 'smile', look: 0.25, L: 'hip', R: t > 49.52 ? 'holdUp' : 'point', propR: t > 49.52 ? 'scroll' : null, talk: 0.4 });
    actor('elder', 800, 1590 + Math.sin(t * 3.6 + 1) * 4, 1.12, { expr: 'grin', look: -0.35, L: 'hip', R: t > 49.52 ? 'wave' : 'chin' });
    actor('nia', 960, 1650 + Math.sin(t * 3.8 + 2) * 4, 1.0, { expr: 'laugh', look: -0.4, L: 'hip', R: 'up' });
    actor('reporter1', 150, 1630 + Math.sin(t * 3.4 + 3) * 4, 1.06, { expr: 'smile', look: 0.45, L: 'hip', R: 'holdUp', propR: 'phone' });
    actor('tomas', 70, 1690 + Math.sin(t * 3.7) * 4, 0.98, { expr: 'grin', look: 0.4, L: 'hip', R: 'holdUp', propR: 'clipboard' });
    // confetti + flash
    confetti(300, 300, 800, 900, t, 18, 13);
    if (flash) { const k = 1 - (t - 49.52) / 0.43; star(700, 930, 180 * k + 20, 'rgba(255,255,255,.7)', COL.yellow, 5, t * 3); }
    // foreground desk items
    gbox(-40, 1760, 300, 220, 18, '#a66b3a', '#6f4424', COL.ink, 8, true); gell(110, 1760, 88, 20, '#f2c14e', '#c98f20', COL.ink, 6); plant(980, 1810, 1.2);
  });
});

// ============================================================
// SCENE 16 — peace talks keep failing
// ============================================================
scene(16, 51.78, 53.12, [
  [51.78, 300, 860, 1.24, -2.0], [52.3, 540, 800, 1.14, 1.8], [52.82, 790, 860, 1.26, -1.5], [53.12, 600, 880, 1.14, 1.2],
], (t, cam) => {
  const crash = seg(t, 52.34, 52.75), fail = pop(t, 52.32, 0.25);
  withCam(cam, 0.2, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1300); g.addColorStop(0, '#6fb7e8'); g.addColorStop(1, '#ffe6b5'); ctx.fillStyle = g; ctx.fillRect(-500, -250, 2300, 1700);
    // negotiation hall wall
    gbox(-200, 420, 1500, 640, 20, '#f2ddbf', '#dcc098', COL.ink, 9, false);
    for (let i = 0; i < 6; i++) gbox(-140 + i * 240, 620, 180, 360, 12, '#b9e6ef', '#7bbfd4', COL.ink, 7, false);
    signBoard('PEACE TALKS', 540, 300, 620, 116, COL.purple, COL.yellow, { rot: -1.5, size: 68, maxW: 560 });
    // clock with spinning hands
    gell(870, 560, 76, 76, '#fff8ea', '#e6d0a8', COL.ink, 9); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line([[870 + Math.cos(a) * 56, 560 + Math.sin(a) * 56], [870 + Math.cos(a) * 64, 560 + Math.sin(a) * 64]], COL.ink, 4); } line([[870, 560], [870 + Math.cos(t * 14) * 44, 560 + Math.sin(t * 14) * 44]], COL.ink, 7); line([[870, 560], [870 + Math.cos(t * 14 + 1.4) * 30, 560 + Math.sin(t * 14 + 1.4) * 30]], COL.red, 6); gell(870, 560, 9, 9, COL.yellow, COL.ink, 3);
  });
  withCam(cam, 0.6, () => {
    gradientFloor(1140, '#b9895c', '#755033', 820);
    // round table, splitting at crash
    ctx.save(); ctx.translate(540, 1080); ctx.rotate(-crash * 0.13); gell(-crash * 90, 0, 250, 46, '#f2d195', '#b68142', COL.ink, 9, true); ctx.restore();
    ctx.save(); ctx.translate(540, 1080); ctx.rotate(crash * 0.2); gell(crash * 90, crash * 26, 250, 46, '#f2d195', '#b68142', COL.ink, 9, true); ctx.restore();
    // papers flying
    for (let i = 0; i < 8; i++) { const p = ((t * 0.9 + i * 0.13) % 1); paperBit(300 + i * 90 + Math.sin(t * 5 + i) * 60, 1040 - p * 420 + (i % 2) * 90, 0.9, t * 4 + i, i % 2 ? '#fff8ea' : '#ffe6a0'); }
    // broken gavel
    if (crash > 0.2) { ctx.save(); ctx.translate(540, 1010); ctx.rotate(-0.3); gbox(-90, -18, 80, 36, 9, '#8a5a34', '#5d3b21', COL.ink, 6, true); line([[20, -30], [80, -56]], '#7a4b2a', 12); ctx.restore(); }
  });
  withCam(cam, 1.0, () => {
    actor('general', 210, 1540 + Math.sin(t * 3.4) * 4, 1.14, { expr: t > 52.3 ? 'angry' : 'stern', look: 0.45, L: 'hip', R: t > 52.3 ? 'up' : 'point', talk: 0.35 });
    actor('spokesman', 870, 1540 + Math.sin(t * 3.7 + 1) * 4, 1.14, { expr: t > 52.3 ? 'angry' : 'stern', look: -0.4, L: 'hip', R: t > 52.3 ? 'up' : 'point', talk: 0.35 }, true);
    actor('mediator', 540, 1500 + Math.sin(t * 3.5 + 2) * 4, 1.06, { expr: t > 52.3 ? 'shock' : 'nervous', look: Math.sin(t * 6) * 0.4, L: 'up', R: 'up' });
    actor('reporter2', 380, 1690 + Math.sin(t * 3.8) * 4, 0.94, { expr: 'shock', look: 0.25, L: 'hip', R: 'holdUp', propR: 'phone' });
    actor('reporter1', 700, 1710 + Math.sin(t * 3.3 + 1) * 4, 0.94, { expr: 'shock', look: -0.25, L: 'hip', R: 'hold', propR: 'clipboard' });
    if (t > 52.28) { ctx.save(); ctx.translate(540, 780); ctx.scale(0.5 + 0.5 * fail, 0.5 + 0.5 * fail); stampSeal('FAILED', 0, 0, 420, 150, COL.red, COL.yellow, -7, 88); ctx.restore(); }
    // foreground chair back / plant
    gbox(-60, 1770, 220, 220, 22, '#8a5a34', '#5d3b21', COL.ink, 8, true); plant(1000, 1810, 1.15);
  });
});

// ============================================================
// SCENE 17 — 2017: Duterte ends talks, designates CPP-NPA
// ============================================================
scene(17, 53.12, 58.34, [
  [53.12, 270, 740, 1.24, 2.0], [54.0, 470, 840, 1.14, -1.6], [54.9, 500, 900, 1.2, 1.4], [55.8, 590, 840, 1.18, -1.5],
  [56.7, 760, 750, 1.24, 1.5], [57.5, 610, 790, 1.14, -1.2], [58.34, 540, 840, 1.08, 1.2],
], (t, cam) => {
  const des = pop(t, 55.82, 0.3), ended = pop(t, 54.42, 0.26);
  withCam(cam, 0.18, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1400); g.addColorStop(0, '#7c2f4a'); g.addColorStop(0.55, '#c24e5e'); g.addColorStop(1, '#ffc987'); ctx.fillStyle = g; ctx.fillRect(-500, -250, 2300, 1800);
    // curtains left/right, wood panel centre
    for (let i = 0; i < 3; i++) gbox(-220 + i * 150, 60, 120, 1150, 26, i % 2 ? '#a3324a' : '#7f243a', '#55152a', COL.ink, 8, false);
    for (let i = 0; i < 3; i++) gbox(1010 + i * 150, 60, 120, 1150, 26, i % 2 ? '#a3324a' : '#7f243a', '#55152a', COL.ink, 8, false);
    gbox(180, 180, 720, 880, 16, '#e8b47c', '#c98850', COL.ink, 9, false);
    for (let i = 0; i < 7; i++) line([[210 + i * 110, 190], [210 + i * 110, 1050]], 'rgba(90,45,25,.25)', 5);
    // chandelier
    line([[540, 60], [540, 200]], COL.mustard, 9);
    for (let i = 0; i < 5; i++) { const x = 380 + i * 80; line([[540, 200], [x, 260]], COL.mustard, 5); gell(x, 278, 22, 28, '#fff4b0', COL.mustard, COL.ink, 5); }
  });
  withCam(cam, 0.46, () => {
    calendar(240, 560, 220, 280, '2017', 'NOV', '2017', COL.coral, -4, 5);
    signBoard('PROCLAMATION 360 · ENDS PEACE TALKS', 600, 300, 820, 106, COL.navy, COL.yellow, { rot: -1.2, size: 44, maxW: 770, sub: 'NOVEMBER 2017', subCol: COL.white });
    // presidential seal on wall
    gell(850, 560, 84, 84, '#fff2c8', '#e2b761', COL.ink, 9); star(850, 560, 46, COL.yellow, COL.ink, 5);
    // flags
    for (const x of [120, 960]) { line([[x, 1100], [x, 430]], '#6b4329', 11); line([[x, 1100], [x, 430]], '#b07a45', 5); gell(x, 418, 14, 14, COL.mustard, COL.ink, 5); ctx.save(); ctx.translate(x, 440); ctx.transform(1, 0, Math.sin(t * 3 + x) * 0.07, 1, 0, 0); gbox(0, 0, 150, 90, 8, COL.blue, '#2b5fb0', COL.ink, 6, true); gbox(0, 90, 150, 90, 8, COL.red, '#a72f2f', COL.ink, 6, true); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 150, 180); ctx.clip(); poly([[0, 0], [92, 90], [0, 180]], COL.white, COL.ink, 5); star(30, 90, 17, COL.yellow, COL.ink, 3); ctx.restore(); ctx.restore(); }
  });
  withCam(cam, 0.82, () => {
    gradientFloor(1150, '#8f5b4a', '#4f2f38', 840);
    // red carpet & podium
    poly([[360, 1150], [720, 1150], [900, 1950], [180, 1950]], COL.red, COL.ink, 8);
    gbox(350, 1020, 380, 270, 20, '#a66b3a', '#6f4424', COL.ink, 10, true);
    gbox(388, 1056, 304, 96, 10, '#fff2d8', '#e7d2aa', COL.ink, 6, false); star(450, 1104, 36, COL.yellow, COL.ink, 4); text('PRESIDENT', 600, 1104, 34, { fill: COL.navy, stroke: null, lw: 0, maxW: 190 });
    mic(540, 966, 1.08); mic(630, 976, 1.0);
    if (t < 55.2) { ctx.save(); ctx.translate(690, 1290); ctx.scale(0.5 + 0.5 * ended, 0.5 + 0.5 * ended); stampSeal('TALKS ENDED', 0, 0, 330, 96, COL.red, COL.yellow, 5, 42); ctx.restore(); }
  });
  withCam(cam, 1.0, () => {
    actor('duterte', 470, 1540 + Math.sin(t * 3.1) * 4, 1.4, { expr: t > 55.8 ? 'stern' : 'smirk', look: 0.15, L: 'hip', R: t > 55.8 ? 'point' : 'up', talk: 0.42 });
    actor('general', 790, 1570 + Math.sin(t * 3.5 + 1) * 4, 1.12, { expr: 'stern', look: -0.4, L: 'hip', R: 'holdUp' });
    actor('reporter1', 180, 1620 + Math.sin(t * 3.4 + 2) * 4, 1.04, { expr: 'shock', look: 0.45, L: 'hip', R: 'holdUp', propR: 'phone' });
    actor('reporter2', 920, 1670 + Math.sin(t * 3.8 + 3) * 4, 0.98, { expr: 'shock', look: -0.4, L: 'holdUp', R: 'hold', propL: 'clipboard' });
    tvCam(120, 1430, 0.78, t, false); tvCam(990, 1450, 0.76, t, true);
    // giant designation stamp — main visual
    if (t > 55.8) { ctx.save(); ctx.translate(690, 740); ctx.scale(0.3 + 0.7 * des, 0.3 + 0.7 * des); stampSeal('TERRORIST', 0, -48, 520, 150, COL.red, COL.yellow, -5, 86); ctx.save(); ctx.translate(0, 76); gbox(-260, -56, 520, 112, 16, COL.ink, '#111', COL.yellow, 7, true); text('CPP–NPA DESIGNATED · 2017', 0, 0, 42, { fill: COL.yellow, stroke: COL.ink, lw: 6, maxW: 480 }); ctx.restore(); ctx.restore(); }
    // flashes
    for (let i = 0; i < 4; i++) { const ph = (t * 2.2 + i * 0.23) % 1; if (ph < 0.14) { const fx = 240 + i * 190, fy = 1180 + (i % 2) * 90; star(fx, fy, 44 * (1 - ph / 0.14) + 8, '#fff', COL.yellow, 4, t * 5); } }
    // foreground plants
    plant(20, 1810, 1.25); plant(1050, 1830, 1.15);
  });
});

// ============================================================
// SCENE 18 — 2022: Jose Maria Sison dies in exile
// ============================================================
scene(18, 58.34, 61.46, [
  [58.34, 720, 760, 1.32, -1.8], [59.15, 560, 740, 1.2, 1.4], [60.0, 500, 890, 1.1, -1.2], [60.75, 650, 900, 1.2, 1.5], [61.46, 550, 900, 1.08, -1.0],
], (t, cam) => {
  withCam(cam, 0.2, () => {
    sky('#57c7ee', '#dff6ff', -150, 1500); cloud(160 + t * 6, 250, 1.0, '#fff', 0.92); cloud(860 + t * 5, 190, 0.66, '#fff', 0.9);
    // Dutch canal houses: tall narrow gabled facades in 4 hues
    const cols = ['#e87858', '#f4bd45', '#5aa9c9', '#b77ac9', '#6fbf7f', '#ef8a6a'];
    for (let i = 0; i < 6; i++) {
      const x = -120 + i * 230, y = 380 + (i % 2) * 36, w = 210, h = 700;
      gbox(x, y, w, h, 6, cols[i], mulc2(cols[i], 0.72), COL.ink, 9, true);
      poly([[x - 18, y], [x + w / 2, y - 120], [x + w + 18, y]], COL.cream, COL.ink, 8);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { gbox(x + 34 + c * 82, y + 70 + r * 180, 58, 112, 10, '#c9f1ff', '#7cc3de', COL.ink, 6, false); line([[x + 63 + c * 82, y + 70 + r * 180], [x + 63 + c * 82, y + 182 + r * 180]], COL.ink, 4); line([[x + 34 + c * 82, y + 126 + r * 180], [x + 92 + c * 82, y + 126 + r * 180]], COL.ink, 4); }
      gbox(x + 78, y + h - 132, 62, 132, 8, '#5a3b2a', '#3a2519', COL.ink, 6, false); gell(x + 128, y + h - 66, 6, 6, COL.yellow, COL.ink, 3);
    }
    // windmill far right
    gbox(1000, 560, 120, 280, 16, '#f2e3c8', '#c9b28c', COL.ink, 8, true); poly([[984, 566], [1060, 470], [1136, 566]], COL.coral, COL.ink, 7);
    ctx.save(); ctx.translate(1060, 560); ctx.rotate(t * 0.5); for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); gbox(-8, -170, 16, 150, 5, '#fff5dc', '#d9c5a3', COL.ink, 5, false); line([[-22, -120], [22, -120]], COL.ink, 5); ctx.restore(); } gell(0, 0, 14, 14, COL.yellow, COL.ink, 4); ctx.restore();
    for (let i = 0; i < 5; i++) bird(150 + i * 130 + t * 18, 330 + Math.sin(t * 2 + i) * 20, 0.7, t, i);
  });
  withCam(cam, 0.55, () => {
    // canal
    gbox(-400, 1080, 1900, 250, 0, '#3f9fc9', '#1e5d8f', COL.ink, 9, false);
    for (let i = 0; i < 8; i++) { const x = -60 + i * 180, yy = 1130 + (i % 3) * 50; line([[x + Math.sin(t * 2 + i) * 18, yy], [x + 80 + Math.sin(t * 2 + i) * 18, yy]], 'rgba(200,240,255,.65)', 7); }
    // bridge arch
    gbox(-100, 1260, 700, 64, 14, '#c9a15a', '#8f6a3f', COL.ink, 8, true); for (let i = 0; i < 7; i++) gbox(-70 + i * 98, 1180, 22, 90, 6, '#8a5a34', COL.ink, 5, false);
    // cobblestone quay
    gradientFloor(1310, '#d9c49f', '#a58d6c', 700); for (let i = 0; i < 26; i++) gell(-80 + (i * 127) % 1240, 1340 + (i * 53) % 560, 34, 15, 'rgba(255,255,255,.22)', 'rgba(120,95,70,.15)', null, 0);
    // tulip beds foreground
    for (let i = 0; i < 14; i++) { const x = -20 + i * 88, yy = 1760 + (i % 3) * 46; line([[x, yy], [x + Math.sin(t * 2 + i) * 6, yy - 88]], '#3f8f4a', 7); gell(x - 22, yy - 56, 16, 8, '#57aa5f', COL.ink, 4, -0.5); gell(x + 22, yy - 68, 16, 8, '#57aa5f', COL.ink, 4, 0.5); gell(x + Math.sin(t * 2 + i) * 6, yy - 104, 20, 28, [COL.coral, COL.mustard, COL.pink, COL.purple][i % 4], null, 0, COL.ink, 5); }
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(90 + i * 290 + Math.sin(t * 1.2 + i) * 20, 420 - i * 10); ctx.rotate(-0.45 + i * 0.02); gell(0, 0, 14, 36, i % 2 ? '#f58da6' : '#f4bd45', null, COL.ink, 5); line([[0, 22], [0, 190]], '#3f8a4a', 8); ctx.restore(); }
  });
  withCam(cam, 0.85, () => {
    // easel monument with portrait of old Joma + candle + white flowers
    gbox(210, 760, 500, 520, 24, '#7a4b31', '#4f2f1f', COL.ink, 11, true);
    gbox(238, 788, 444, 464, 16, '#ffe8b8', '#f2c987', COL.ink, 8, false);
    ctx.save(); ctx.translate(460, 1420); ctx.scale(1.1, 1.1); rick(ctx, CAST.joma_old, { expr: 'smile', look: 0.1, L: 'hip', R: 'hold', propR: 'book' }); ctx.restore();
    gbox(430, 860, 60, 20, 8, COL.red, COL.ink, 4, false);
    // candle & flowers in front
    candle(690, 1300, 1.15, t, 3);
    for (let i = 0; i < 3; i++) { gell(760 + i * 24, 1320 - i * 10, 26, 20, '#fffdf6', COL.ink, 5, i * 0.4 - 0.4); gell(760 + i * 24, 1320 - i * 10, 10, 8, COL.yellow, null, 0); }
    // newspaper headline — opening named object
    ctx.save(); ctx.translate(790, 760 + Math.sin(t * 1.6) * 8); ctx.scale(1.0, 1.0); newspaper(0, 0, 430, 360, 'THE DAILY', 'JOMA SISON', '1939 – 2022 · DIES IN EXILE AT 83', 0.05 + Math.sin(t * 1.2) * 0.015, COL.navy); ctx.restore();
    signBoard('THE HAGUE · NETHERLANDS', 700, 1010, 400, 64, COL.navy, COL.yellow, { rot: 1.5, size: 27, maxW: 350 });
  });
  withCam(cam, 1.0, () => {
    // mourners
    actor('nia', 230, 1640 + Math.sin(t * 3.2) * 3, 1.14, { expr: 'nervous', look: 0.35, L: 'hold', R: 'hold', propR: 'scroll', talk: 0 });
    actor('tomas', 400, 1660 + Math.sin(t * 3.6 + 1) * 3, 1.08, { expr: 'nervous', look: 0.15, L: 'hang', R: 'chin' });
    actor('rosa', 570, 1680 + Math.sin(t * 3.4 + 2) * 3, 1.08, { expr: 'nervous', look: -0.1, L: 'hold', R: 'hold' });
    // flower laid at easel base
    const lay = easeOut(seg(t, 59.0, 59.6));
    gell(360, lerp(1560, 1370, lay), 34, 20, '#fffdf6', COL.ink, 5); gell(360, lerp(1560, 1370, lay), 14, 10, COL.yellow, null, 0);
    actor('delegate', 760, 1690 + Math.sin(t * 3.5 + 3) * 3, 0.98, { expr: 'nervous', look: -0.35, L: 'hang', R: 'hold', propR: 'scroll' });
    actor('sister', 900, 1700 + Math.sin(t * 3.1) * 3, 1.0, { expr: 'nervous', look: -0.4, L: 'hold', R: 'hang' });
    // floating petals
    for (let i = 0; i < 7; i++) { const p = ((t * 0.35 + i * 0.15) % 1); leafBit(760 + Math.sin(i * 2 + t) * 100, 520 + p * 520, 0.75, t * 2 + i, i % 2 ? '#fffdf6' : '#f7c6d2'); }
    plant(-40, 1830, 1.25);
  });
});

// ============================================================
// SCENE 19 — 2025: government estimate — about 780 fighters left
// ============================================================
scene(19, 61.46, 66.66, [
  [61.46, 620, 600, 1.30, 1.8], [62.5, 580, 710, 1.18, -1.5], [63.4, 610, 760, 1.24, 1.5], [64.2, 720, 800, 1.28, -1.4],
  [65.0, 540, 830, 1.12, 1.3], [65.7, 430, 860, 1.18, -1.2], [66.66, 600, 850, 1.08, 1.2],
], (t, cam) => {
  const drop = easeOut(seg(t, 63.1, 64.25)), num = Math.round(lerp(25000, 780, drop));
  withCam(cam, 0.18, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1400); g.addColorStop(0, '#2f8fb8'); g.addColorStop(0.55, '#7fd6dc'); g.addColorStop(1, '#ffe9ba'); ctx.fillStyle = g; ctx.fillRect(-500, -250, 2300, 1800);
    // briefing room wall with panel lines
    gbox(-300, 300, 1700, 820, 0, '#e9dcc4', '#cdbb9c', COL.ink, 8, false);
    for (let i = 0; i < 9; i++) line([[-280 + i * 200, 310], [-280 + i * 200, 1110]], 'rgba(90,70,50,.15)', 5);
    // ceiling lights
    for (let i = 0; i < 4; i++) { gbox(80 + i * 250, 180, 160, 34, 12, '#fffbe0', COL.mustard, COL.ink, 6, false); glow(160 + i * 250, 200, 130, 'rgba(255,240,180,.32)'); }
  });
  withCam(cam, 0.48, () => {
    // giant briefing screen
    gbox(120, 330, 840, 440, 22, '#34405e', '#1d2540', COL.ink, 12, true);
    gbox(146, 356, 788, 388, 14, '#fff8e8', '#ecdcbc', COL.ink, 7, false);
    text('GOVERNMENT ESTIMATE · 2025', 540, 396, 36, { fill: COL.navy, stroke: null, lw: 0 });
    // chart bars 1969, 1987, 2025
    line([[220, 690], [880, 690]], COL.ink, 5);
    gbox(250, 638, 86, 52, 7, COL.teal, COL.ink, 4, false); text('60', 293, 664, 28, { fill: COL.white, stroke: COL.ink, lw: 5 }); text('1969', 293, 716, 26, { fill: COL.ink, stroke: null, lw: 0 });
    gbox(430, 466, 120, 224, 8, COL.red, COL.ink, 5, false); text('25,000', 490, 560, 38, { fill: COL.yellow, stroke: COL.ink, lw: 6 }); text('1987', 490, 716, 26, { fill: COL.ink, stroke: null, lw: 0 });
    const bh = Math.max(14, 224 * lerp(1, 780 / 25000, drop));
    gbox(690, 690 - bh, 120, bh, 8, COL.purple, COL.ink, 5, false);
    text('780', 750, 650, 50, { fill: COL.red, stroke: COL.ink, lw: 6 }); text('2025', 750, 716, 26, { fill: COL.ink, stroke: null, lw: 0 });
    text('*', 860, 404, 32, { fill: COL.red, stroke: null, lw: 0 });
    // red downward arrow
    curveArrow(560, 500, 680, 620, COL.coral, 12, 40);
    // date board left
    calendar(230, 610, 190, 250, '2025', '2025', 'ESTIMATE', COL.purple, -4, 4);
    // podium sign
    signBoard('NTF-ELCAC BRIEFING', 520, 1100, 520, 74, COL.navy, COL.yellow, { rot: -1.2, size: 38, maxW: 470 });
  });
  withCam(cam, 0.82, () => {
    gradientFloor(1140, '#b6a487', '#7a6c59', 820);
    // podium
    gbox(320, 1010, 390, 260, 20, '#8a6a45', '#5a422a', COL.ink, 10, true);
    gbox(356, 1044, 318, 94, 10, COL.cream, '#e7d2aa', COL.ink, 6, false); text('PHILIPPINES', 515, 1091, 42, { fill: COL.navy, stroke: null, lw: 0 });
    mic(470, 956, 1.05); mic(580, 966, 1.0);
  });
  withCam(cam, 1.0, () => {
    actor('general', 470, 1530 + Math.sin(t * 3.1) * 4, 1.36, { expr: t > 63.4 ? 'smile' : 'stern', look: t < 63.4 ? 0.45 : 0.1, L: 'hip', R: t < 64.0 ? 'up' : 'point', talk: 0.42 });
    actor('reporter1', 160, 1620 + Math.sin(t * 3.5 + 1) * 4, 1.04, { expr: 'think', look: 0.45, L: 'hip', R: 'holdUp', propR: 'phone' });
    actor('reporter2', 870, 1610 + Math.sin(t * 3.8 + 2) * 4, 1.06, { expr: 'shock', look: -0.4, L: 'holdUp', R: 'hold', propL: 'clipboard' });
    actor('sister', 1000, 1680 + Math.sin(t * 3.3 + 3) * 4, 0.98, { expr: 'think', look: -0.35, L: 'hip', R: 'chin' });
    actor('delegate', 70, 1660 + Math.sin(t * 3.6) * 4, 0.98, { expr: 'think', look: 0.4, L: 'hip', R: 'hold', propR: 'clipboard' });
    tvCam(870, 1430, 0.8, t, true);
    // big counter placard pop
    if (t > 63.85) { const p = pop(t, 63.9, 0.28); ctx.save(); ctx.translate(725, 955); ctx.scale(p, p); gbox(-170, -90, 340, 180, 20, COL.purple, '#5b3fa3', COL.ink, 10, true); gbox(-148, -68, 296, 136, 10, null, null, COL.yellow, 5, false); text('780', 0, -10, 88, { fill: COL.yellow, stroke: COL.ink, lw: 8 }); text('GOVT ESTIMATE', 0, 52, 26, { fill: COL.white, stroke: COL.ink, lw: 5 }); ctx.restore(); }
    // flashes
    for (let i = 0; i < 4; i++) { const ph = (t * 2.0 + i * 0.25) % 1; if (ph < 0.13) { const fx = 220 + i * 200, fy = 1150 + (i % 2) * 90; star(fx, fy, 42 * (1 - ph / 0.13) + 8, '#fff', COL.yellow, 4, t * 5); } }
    plant(10, 1810, 1.25); plant(1050, 1820, 1.15);
  });
});

// ============================================================
// SCENE 20 — the CPP rejects the number but admits setbacks
// ============================================================
scene(20, 66.66, 69.98, [
  [66.66, 320, 860, 1.22, 1.8], [67.3, 380, 860, 1.24, -1.5], [68.1, 600, 880, 1.12, 1.5], [68.8, 620, 890, 1.12, -1.5], [69.4, 620, 880, 1.08, 1.2], [69.98, 620, 870, 1.04, -1.0],
], (t, cam) => {
  const rej = pop(t, 67.05, 0.26), setb = pop(t, 68.68, 0.28);
  withCam(cam, 0.2, () => {
    const g = ctx.createLinearGradient(0, -100, 0, 1500); g.addColorStop(0, '#4fb7e8'); g.addColorStop(0.5, '#ffe1a8'); g.addColorStop(1, '#9ad8a0'); ctx.fillStyle = g; ctx.fillRect(-500, -250, 2300, 1900);
    sun(860, 260, 72, '#ffe27a', 13, t); cloud(180 + t * 7, 240, 0.95, '#fff', 0.9); cloud(1040 + t * 5, 200, 0.6, '#fff', 0.88);
    for (let i = 0; i < 5; i++) bird(200 + i * 150 + t * 14, 380 + Math.sin(t * 2 + i) * 18, 0.7, t, i);
  });
  withCam(cam, 0.45, () => {
    hillRange(900, '#7acb82', '#4a9860', 1.2, t); hillRange(1060, '#5aa76a', '#3a7f50', 0.95, t + 3);
    // left: press backdrop panel
    gbox(-260, 360, 850, 760, 24, '#2f6f8a', '#1d4663', COL.ink, 11, true);
    for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(-200 + i * 110, 400); ctx.rotate(0.35); line([[0, 0], [0, 680]], 'rgba(255,255,255,.08)', 34); ctx.restore(); }
    signBoard('CPP RESPONSE', 320, 460, 400, 86, COL.red, COL.yellow, { rot: -2, size: 42, maxW: 350 });
    redFlag(920, 1240, 400, t, 'CPP', COL.red, COL.yellow);
    // right: misty mountain with a few fighters
    for (let i = 0; i < 4; i++) { const p = ((t * 0.3 + i * 0.24) % 1); gell(800 + i * 60, 900 - p * 100, 70 + p * 30, 24 + p * 14, 'rgba(255,255,255,.5)', 'rgba(255,255,255,.1)', null, 0); }
  });
  withCam(cam, 0.8, () => {
    gradientFloor(1220, '#68c274', '#3a8552', 780);
    grassTufts(-80, 1200, 1320, 1800, t, 20, '#2f8a4a');
    // press desk left
    gbox(60, 1020, 460, 280, 20, '#a66b3a', '#6f4424', COL.ink, 10, true);
    gbox(94, 1054, 392, 90, 10, COL.cream, '#e7d2aa', COL.ink, 6, false); text('CPP · INFORMATION', 290, 1099, 36, { fill: COL.red, stroke: null, lw: 0, maxW: 360 });
    mic(200, 960, 1.05); mic(330, 970, 1.0); mic(450, 984, 0.92);
  });
  withCam(cam, 1.0, () => {
    // spokesman pushing the 780 number away
    actor('spokesman', 220, 1560 + Math.sin(t * 3.2) * 4, 1.32, { expr: t > 67.05 ? 'angry' : 'stern', look: 0.4, L: 'hip', R: t > 67.05 ? 'point' : 'hold', talk: 0.42 });
    // placard 780 gets pushed and stamped rejected
    if (t > 66.9) { const p = pop(t, 66.98, 0.28); const push = easeOut(seg(t, 67.05, 67.6)); ctx.save(); ctx.translate(560 + push * 40, 1210 + Math.sin(t * 3.4) * 5); ctx.rotate(0.06 + push * 0.12); ctx.scale(p, p); gbox(-140, -100, 280, 200, 18, COL.purple, '#5b3fa3', COL.ink, 9, true); text('780', 0, 0, 100, { fill: COL.yellow, stroke: COL.ink, lw: 8 }); ctx.restore(); }
    if (t > 67.02) { ctx.save(); ctx.translate(480, 1040); ctx.scale(0.4 + 0.6 * rej, 0.4 + 0.6 * rej); stampSeal('REJECTED', 0, 0, 340, 112, COL.red, COL.yellow, 8, 62); ctx.restore(); }
    // right side: three NPA fighters in mist, subdued, plus setback sign
    actor('npa1', 840, 1630 + Math.sin(t * 3.5 + 1) * 3, 1.04, { expr: 'nervous', look: 0.3, L: 'hip', R: 'hang' });
    actor('npa2', 960, 1660 + Math.sin(t * 3.7 + 2) * 3, 0.98, { expr: 'nervous', look: -0.2, L: 'hang', R: 'hang' });
    actor('npa3', 750, 1680 + Math.sin(t * 3.3 + 3) * 3, 0.94, { expr: 'nervous', look: 0.35, L: 'hang', R: 'chin' });
    redFlag(970, 1740, 320, t, 'NPA', COL.red, COL.yellow);
    if (t > 68.6) { ctx.save(); ctx.translate(850, 1000); ctx.scale(0.4 + 0.6 * setb, 0.4 + 0.6 * setb); signBoard('SETBACKS ADMITTED', 0, 0, 400, 112, COL.red, COL.yellow, { rot: 3, size: 38, maxW: 350, sub: 'CPP SPOKESMAN', subCol: COL.white }); ctx.restore(); }
    // foreground foliage
    for (let i = 0; i < 8; i++) leafBit(50 + i * 145, 1850 + Math.sin(t * 3 + i) * 12, 1.15, 0.3 + i * 0.25, i % 2 ? '#3f8f4a' : '#7cc067');
  });
});

// ============================================================
// SCENE 21 — FINALE: 60 -> 25,000 -> 780; the revolution outlived him
// ============================================================
scene(21, 69.98, 75.3, [
  [69.98, 170, 1060, 1.32, 2.2], [70.7, 220, 1040, 1.22, -1.6], [71.3, 540, 920, 1.04, 1.3], [72.0, 860, 1000, 1.2, -1.5],
  [72.6, 860, 1010, 1.28, 1.5], [73.25, 540, 900, 1.03, -1.2], [73.95, 490, 760, 1.14, 1.4], [74.55, 540, 800, 1.06, -1.2], [75.3, 540, 840, 1.0, 1.0],
], (t, cam) => {
  const final = t > 73.32, title = pop(t, 73.34, 0.3), boom = pop(t, 73.9, 0.32);
  withCam(cam, 0.16, () => {
    sky('#3fb5e8', '#ffe3a0', -150, 1600); sun(540, 560, 150, '#ffe27a', 18, t);
    for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate(540, 520); ctx.rotate(i * Math.PI / 6 + t * 0.04); poly([[0, 0], [-70, -1300], [70, -1300]], i % 2 ? 'rgba(255,235,130,.2)' : 'rgba(255,255,255,.1)', null, 0); ctx.restore(); }
    cloud(160 + t * 5, 260, 0.95, '#fff', 0.9); cloud(930 + t * 4, 210, 0.62, '#fff', 0.88);
    for (let i = 0; i < 7; i++) bird(140 + i * 130 + t * 18, 400 + Math.sin(t * 2 + i) * 24, 0.72, t, i);
  });
  withCam(cam, 0.4, () => {
    hillRange(1120, '#7acb82', '#4a9860', 1.1, t); hillRange(1260, '#5aa76a', '#3a7f50', 0.9, t + 3);
    // alternating flags strung across
    for (let i = 0; i < 10; i++) { const x = -60 + i * 135, h = 330 + (i % 2) * 50; line([[x, 1150], [x, 1150 - h]], '#8a5a34', 8); ctx.save(); ctx.translate(x + 4, 1150 - h); ctx.transform(1, 0, Math.sin(t * 3 + i) * 0.08, 1, 0, 0); gbox(0, 0, 104, 64, 6, i % 2 ? COL.red : COL.teal, mulc2(i % 2 ? COL.red : COL.teal, 0.8), COL.ink, 5, true); ctx.restore(); }
  });
  withCam(cam, 0.8, () => {
    // portrait arch of the young professor
    ctx.save(); ctx.translate(540, 590); ctx.beginPath(); ctx.arc(0, 0, 196, Math.PI, 0); ctx.lineTo(196, 150); ctx.lineTo(-196, 150); ctx.closePath(); ctx.fillStyle = '#ffe8b8'; ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 11; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 182, Math.PI, 0); ctx.lineTo(182, 136); ctx.lineTo(-182, 136); ctx.closePath(); ctx.clip();
    const pg = ctx.createLinearGradient(0, -190, 0, 140); pg.addColorStop(0, '#9fe4f4'); pg.addColorStop(1, '#ffe0a0'); ctx.fillStyle = pg; ctx.fillRect(-200, -200, 400, 360);
    star(-112, -96, 36, COL.yellow, COL.ink, 5, t * 0.2); star(118, -110, 28, COL.yellow, COL.ink, 5, -t * 0.2);
    ctx.save(); ctx.translate(0, 260); ctx.scale(1.22, 1.22); rick(ctx, CAST.joma, { expr: final ? 'smile' : 'grin', look: 0.0, L: 'hip', R: 'holdUp', propR: 'book', talk: 0 }); ctx.restore();
    ctx.restore();
    // arch frame ornaments
    for (let i = 0; i < 5; i++) { const a = Math.PI + (i + 1) * Math.PI / 6; star(Math.cos(a) * 214, Math.sin(a) * 214, 18, i % 2 ? COL.yellow : COL.coral, COL.ink, 4, a); }
    ctx.restore();
    signBoard('JOMA SISON · 1939–2022', 540, 805, 440, 70, COL.teal, COL.white, { rot: -1.5, size: 32, maxW: 390 });
  });
  withCam(cam, 0.92, () => {
    // three exhibit windows / diorama columns
    const ex = (x, w, col, yr, big, sub, active) => {
      gbox(x - w / 2, 880, w, 440, 22, '#fff3d8', '#e6cc9f', COL.ink, 11, true);
      gbox(x - w / 2 + 14, 894, w - 28, 92, 12, col, mulc2(col, 0.8), COL.ink, 7, false);
      text(yr, x, 940, 46, { fill: COL.yellow, stroke: COL.ink, lw: 6 });
      text(big, x, 1082, big.length > 4 ? 62 : 80, { fill: col === COL.red ? COL.red : COL.navy, stroke: COL.ink, lw: 7, maxW: w - 30 });
      text(sub, x, 1246, 26, { fill: COL.ink, stroke: null, lw: 0, maxW: w - 24 });
      if (active) { const gl = ctx.createRadialGradient(x, 1080, 10, x, 1080, w * 0.7); gl.addColorStop(0, 'rgba(255,225,110,.45)'); gl.addColorStop(1, 'rgba(255,225,110,0)'); ctx.fillStyle = gl; ctx.fillRect(x - w, 880, w * 2, 460); }
    };
    ex(180, 280, COL.teal, '1969', '60', 'FIGHTERS', t < 70.8);
    ex(510, 320, COL.red, '1987', '25,000', 'FIGHTERS AT PEAK', t >= 70.8 && t < 72.3);
    ex(860, 300, COL.purple, '2025', '780', 'GOVT ESTIMATE', t >= 72.3);
    if (t > 72.1) { const p = pop(t, 72.14, 0.27); ctx.save(); ctx.translate(860, 880); ctx.scale(p, p); stampSeal('*', 0, 0, 80, 80, COL.coral, COL.yellow, 0, 54); ctx.restore(); }
  });
  withCam(cam, 1.0, () => {
    // ground plaza
    gradientFloor(1320, '#6fc477', '#2f6f4f', 700);
    for (let i = 0; i < 9; i++) leafBit(50 + i * 130, 1850 + Math.sin(t * 3 + i) * 12, 1.2, 0.3 + i * 0.25, i % 2 ? '#2f8a4a' : '#7cc067');
    // center pedestal under windows
    gbox(60, 1300, 960, 48, 16, '#c99a5c', '#8a5c36', COL.ink, 9, true);
    // witness crowd looking at the professor's portrait
    actor('nia', 200, 1740 + Math.sin(t * 3.2) * 4, 1.08, { expr: final ? 'grin' : 'smile', look: 0.1, L: 'hip', R: final ? 'up' : 'hold', propR: 'scroll' });
    actor('tomas', 370, 1750 + Math.sin(t * 3.5 + 1) * 4, 1.0, { expr: final ? 'laugh' : 'grin', look: 0.15, L: 'hip', R: final ? 'up' : 'wave' });
    actor('rosa', 560, 1760 + Math.sin(t * 3.7 + 2) * 4, 1.06, { expr: final ? 'grin' : 'smile', look: 0.05, L: 'hip', R: final ? 'up' : 'hip' });
    actor('mang', 750, 1750 + Math.sin(t * 3.3 + 3) * 4, 0.98, { expr: final ? 'laugh' : 'grin', look: 0.1, L: 'hip', R: final ? 'up' : 'holdUp' });
    actor('dante', 930, 1770 + Math.sin(t * 3.6 + 4) * 4, 1.06, { expr: 'grin', look: -0.15, L: 'hip', R: final ? 'up' : 'point' });
    // giant open book and candle foreground corners
    bookBig(140, 1770, 250, 160, 'HISTORY', 'FACTS · SOURCES', COL.navy, -0.12);
    candle(980, 1830, 1.5, t, 5);
    // final spectacle: burst rings, confetti, paper planes, stars
    if (final) {
      const k = boom; const ringR = 180 + k * 420;
      for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(540, 590); ctx.globalAlpha *= 0.55 - i * 0.1; ell(0, 0, ringR + i * 90, ringR * 0.72 + i * 70, null, i % 2 ? COL.yellow : COL.white, 14); ctx.restore(); }
      confetti(-50, 100, 1200, 1300, t, 34, 21);
      for (let i = 0; i < 5; i++) paperPlane(200 + i * 180 + Math.sin(t * 2 + i) * 40, 300 + Math.sin(t * 2.4 + i * 1.3) * 60, 1.3, -0.3 + Math.sin(t + i) * 0.2, i % 2 ? COL.cream : COL.yellow);
    }
    // floating stars throughout for life
    for (let i = 0; i < 9; i++) { const a = t * 0.8 + i * 0.7, x = 100 + (i * 197) % 880, y = 720 + (i * 131) % 560 + Math.sin(a) * 16; star(x, y, 11 + (i % 3) * 5, i % 2 ? COL.yellow : COL.white, COL.ink, 3, a); }
    // foreground fireworks-like sparkles at final line
    if (final) for (let i = 0; i < 8; i++) { const ph = ((t * 1.4 + i * 0.13) % 1); const cx = 150 + (i * 137) % 800, cy = 420 + (i * 97) % 380; star(cx, cy, 18 + ph * 30, 'rgba(255,245,180,.8)', COL.yellow, 4, ph * 6); }
    // small bottom disclaimer strip (keeps sourcing visible on-screen)
    rr(54, 1838, 972, 58, 10, 'rgba(255,248,236,.95)', COL.ink, 4);
    text('FACTS SOURCED IN DESCRIPTION · 2025 FIGURE = GOVERNMENT ESTIMATE, DISPUTED BY CPP', 540, 1867, 21, { fill: COL.navy, stroke: null, lw: 0, maxW: 930 });
  });
  // top banner drawn in screen space so the camera never crops it
  if (!final) { ctx.save(); ctx.translate(540, 190); signBoard('60  →  25,000  →  780', 0, 0, 840, 122, COL.navy, COL.yellow, { rot: -1.2, size: 64, maxW: 790, sub: 'FIGHTERS · 1969 → 1987 → 2025 GOVT ESTIMATE', subCol: COL.white }); ctx.restore(); }
  else { ctx.save(); ctx.translate(540, 196); ctx.scale(0.45 + 0.55 * title, 0.45 + 0.55 * title); gbox(-460, -80, 920, 160, 20, COL.red, '#9f2a2a', COL.ink, 11, true); gbox(-434, -56, 868, 112, 10, null, null, COL.yellow, 5, false); text('THE PROFESSOR\'S REVOLUTION', 0, -26, 54, { fill: COL.yellow, stroke: COL.ink, lw: 7, maxW: 820 }); text('OUTLIVED HIM', 0, 32, 54, { fill: COL.white, stroke: COL.ink, lw: 7 }); ctx.restore(); }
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
  let size = 96; ctx.font = `96px "Lilita One"`; if (ctx.measureText(str).width > 860) size = Math.max(56, size * 860 / ctx.measureText(str).width);
  ctx.save(); ctx.translate(540, 1300); ctx.scale(sc, sc);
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
  drawWipe(t);
  drawAmbient(t);
  drawBrand();
  drawCaption(t);
  // soft film fade in/out
  if (t < 0.25) { ctx.fillStyle = '#0c1020'; ctx.globalAlpha = 1 - t / 0.25; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (t > DUR - 0.28) { ctx.fillStyle = '#0c1020'; ctx.globalAlpha = clamp((t - (DUR - 0.28)) / 0.28); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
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
