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
