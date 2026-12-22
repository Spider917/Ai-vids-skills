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

