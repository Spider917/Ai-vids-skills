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
