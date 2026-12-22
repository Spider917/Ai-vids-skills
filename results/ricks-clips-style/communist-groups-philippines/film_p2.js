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
