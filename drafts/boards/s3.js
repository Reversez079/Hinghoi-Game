(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s3, A = D.fruit('apple'),
    PE = D.fruit('pear'), PL = D.fruit('plum'), ic = (f) => (c) => { c.scale(1.1, 1.1); f(c); }, crates = ['apple', 'pear', 'plum'].map((n) => {
    const f = D.crate(n); return (c) => { c.translate(0, 45); f(c); }; });
  K.add('s3z1', T, (b) => { // คลิกหยิบ คลิกวาง
    b.dark(0.6); b.prop(D.orchard, -330, 1.5, 1.5, { h: 380 }); b.prop(D.orchard, 520, 1.95, 1.3, { h: 380 }); b.spot(560, 500, 1.3, 566); b.glow(560,
      330, 300);
    b.target(PE, 350, 236, 62); b.target(PL, 460, 210, 62); b.target(PL, 500, 290, 62); crates.forEach((f, i) => b.target(f, [560, 745, 930][i], 520, 96,
      { dim: i === 0 ? 0 : 0.28 })); b.glow(560, 520, 260); b.arrow([420, 330, 480, 330, 552, 446]); b.top((c = b.c) => { c.save(); c.translate(410, 300);
      c.scale(0.74, 0.74); A(c); c.restore(); }); b.wib(424, 312, 'happy'); b.mouse('left'); b.sign(498, 530, 'left', 'วางตรงนี้', 'left');
      b.goal('เก็บให้ตรงตะกร้า', ic(A), 3, 6);
  });
  K.add('s3z2', T, (b) => { // กดค้างแล้วลาก
    b.dark(0.6); b.prop(D.orchard, -420, 1.45, 1.5, { h: 380 }); b.prop(D.orchard, 560, 1.95, 1.2, { h: 380 }); b.glow(560, 300, 280); b.spot(800, 480,
      1.7, 580); b.friend('snail', 'awake', 340, 1.15, 1.35); const cart = (c) => { c.translate(0, 60); D.cart(3)(c); }; b.target(cart, 768, 512, 120, {
      box: 320 }); b.target(A, 300, 230, 60); b.target(PE, 420, 200, 60);
    b.arrow([560, 330, 680, 300, 752, 420]); b.top((c = b.c) => { c.save(); c.translate(530, 326); A(c); c.restore(); }); b.wib(548, 340, 'happy');
      b.actor('wab', 'normal', -60, 1.3, 96); b.mouse('hold'); b.sign(768, 408, 'up', 'ปล่อยในรถ'); b.goal('ลากใส่รถอืด', ic(A), 3, 5);
  });
  const road = (c) => { // ทางโค้งบนพื้นหญ้า
    const p = () => { c.beginPath(); c.moveTo(150, 612); c.bezierCurveTo(420, 640, 470, 520, 400, 486); c.bezierCurveTo(320, 446, 600, 420, 720, 470);
      c.bezierCurveTo(860, 530, 860, 600, 1130, 560); }; c.save(); c.beginPath(); c.rect(168, 427, 944, 201); c.clip(); c.lineCap = 'butt'; p();
      c.lineWidth = 84; c.strokeStyle = 'rgba(60,30,60,.35)'; c.stroke(); p(); c.lineWidth = 74; c.strokeStyle = '#f0c890'; c.stroke(); p();
      c.lineWidth = 60; c.strokeStyle = '#e2ae72'; c.stroke(); c.setLineDash([22, 20]); p(); c.lineWidth = 5; c.strokeStyle = '#fff3d2'; c.stroke();
      c.restore();
  };
  K.add('s3z3', T, (b) => { // ลากรถไปตามทาง
    b.dark(0.55); b.prop(D.stall, 470, 1.35, 1.25); b.prop(D.orchard, -520, 1.7, 1.25, { h: 380 }); b.prop(D.orchard, 60, 2.05, 1, { h: 380 });
      b.later(() => road(b.c)); b.glow(560, 460, 360); b.glow(960, 460, 300); b.friend('snail', 'awake', 392, 1.12, 0.95); const cart = (c) => {
      c.translate(0, 60); D.cart(5)(c); }; b.target(cart, 560, 428, 74, { box: 320 }); b.arrow([648, 440, 760, 460, 822, 520]); b.wib(560, 420, 'happy');
      b.mouse('hold'); b.sign(560, 350, 'up', 'กดค้าง ลากไป'); b.goal('พารถไปตลาด', () => {}, 0, 0);
  });
  K.add('s3z4', null, (b) => b.desk(['ลากรูปผลไม้ 3 รูป เข้าแฟ้มสวน', 1, 3], (c) => {
    [['pc', 'พีซีเครื่องนี้'], ['bin', 'ถังขยะ'], ['folder', 'สวน']].forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t, i === 2, '#fff'));
      K.item(c, 'pic', 560, 250, 'มะม่วง', 0, '#fff'); K.item(c, 'pic', 760, 250, 'ส้ม', 0, '#fff');
    c.save(); c.globalAlpha = 0.75; K.item(c, 'pic', 236, 372, 'ส้ม', 1, '#fff'); c.restore(); b.arrow([700, 300, 520, 400, 312, 392], '#fff');
      K.cursor(c, 246, 380);
  }));
  // ---- วิธีเล่นซ้ำ และงานของคนแป้น (S7)  ตามใบสั่งของ s3z2 ร่างไว้แล้วใน sr.js
  const say = (c, x, y, t, k) => { const w = K.width(c, t, 27) + 32; P(c, B(x, y, w, 50, 14), k, 6); K.text(c, t, x + 16, y + 35, 27, K.PLUM, 'left'); };
  const hands = (b, keys, how, word) => b.top((c = b.c) => { const w = keys.reduce((n, k) => n + k[1], 0) + K.width(c, word, 27) + 44;
    K.card(c, 214, 640, w, 68, 'nav', 14); let x = 228; keys.forEach(([t, kw, hot]) => { K.key(c, x, 648, kw, 58, t, null, hot ? 'hot' : 'on'); x += kw; });
    K.text(c, word, x + 10, 684, 27, '#fff', 'left'); say(c, 30, 650, 'คนที่ 2 แป้น', '#9adcf4'); say(c, 958, 650, 'คนที่ 1 เมาส์', '#ffd86a');
    K.mouse(c, 1206, 640, 0.95, how); });
  const fly = (c, x, y, s) => { const w = s * Art.PAPER_PAD; c.drawImage(Art.paperDuo('wab', 'happy', s * 2, 0, false).img, x - w / 2, y - w / 2, w, w); };
  const at = (c, f, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); f(c); c.restore(); };
  const btn = (c, x, y, w, t) => { K.card(c, x, y, w, 70, 'go', 16); K.text(c, t, x + w / 2, y + 46, 30); };
  const tick = (c, x, y, on) => { P(c, O(x, y, 17), on ? '#3fa563' : '#fff', 4); if (on) Q.line(c, [[x - 9, y], [x - 2, y + 8], [x + 10, y - 8]], 5, '#fff'); };
  const grove = (b) => { b.dark(0.5); b.prop(D.orchard, -170, 1.5, 1.6, { h: 380 }); b.prop(D.orchard, 540, 1.95, 1.3, { h: 380 }); b.glow(560, 300, 420); };
  K.add('s3z5', T, (b) => { // เก็บลงตะกร้า ตามใบสั่ง: ตะกร้าใบเดียว หยิบเฉพาะที่สั่ง
    grove(b); b.glow(780, 500, 300); [[A, 470, 262], [PL, 560, 210], [PL, 640, 290], [PE, 540, 300], [A, 930, 262], [PE, 1000, 300]].forEach(([f, x, y]) =>
      b.target(f, x, y, 60)); b.target((c) => { c.translate(0, 45); D.crate('apple')(c); P(c, B(-37, -67, 74, 60, 9), '#fff6e2', 5);
      K.text(c, 'ช่าง', 0, -27, 27, '#a8583c'); }, 780, 520, 104);
    b.top((c = b.c) => { K.card(c, 190, 118, 214, 250, 'cream', 14); P(c, B(257, 102, 80, 28, 9), '#e8604a', 5); K.text(c, 'ใบสั่ง', 297, 170, 30, '#a8583c');
      [[A, 2, 1], [PE, 1, 0], [PL, 1, 1]].forEach(([f, n, got], i) => { const y = 212 + i * 56; at(c, f, 234, y, 0.5);
        for (let k = 0; k < n; k++) tick(c, 298 + k * 52, y, k < got); }); at(c, PE, 666, 392, 0.74); });
    b.arrow([690, 372, 750, 380, 778, 440]); b.wib(680, 404, 'happy'); b.mouse('left'); b.goal('เก็บให้ครบตามใบสั่ง', ic(A), 2, 4);
  });
  const lidded = (b, open, dim) => [[A, 'apple'], [PE, 'pear'], [PL, 'plum']].forEach(([f, n], i) => b.target((c) => { c.translate(0, 45); D.crate(n)(c);
    if (i !== open) { P(c, B(-37, -67, 74, 60, 9), '#fff6e2', 5); K.text(c, '?', 0, -22, 44, '#c9a890'); P(c, B(-88, -96, 176, 26, 11), '#e8b070', 7);
      P(c, B(-18, -110, 36, 16, 7), '#a8683c', 5); } else { at(c, f, -24, -96, 0.5); at(c, f, 26, -94, 0.5); } }, [560, 745, 930][i], 520, 100, { dim }));
  K.add('s3z6', T, (b) => { // เก็บลงตะกร้า จำลำดับ: ดูของในตะกร้า ปิดฝา แล้ววางให้ตรงใบ
    grove(b); b.glow(745, 500, 520); lidded(b, 0, 0); [[PL, 460, 230], [PE, 600, 214], [A, 940, 270]].forEach(([f, x, y]) => b.target(f, x, y, 62));
    b.top((c = b.c) => { at(c, PL, 846, 372, 0.76); btn(c, 200, 128, 190, 'ดูอีกที'); K.text(c, 'ลูกพลัมอยู่ใบไหนนะ', 900, 160, 32, '#ffe9a0'); });
    b.arrow([868, 388, 916, 396, 930, 436]); b.wib(860, 384, 'happy'); b.mouse('left'); b.actor('wab', 'happy', -375, 1.1, 90);
    b.goal('จำไว้ แล้ววางให้ตรง', ic(PL), 1, 4);
  });
  // ภาพอืดตัดเป็น 6 ชิ้น 3 x 2
  const G = { x: 632, y: 142, s: 136 }, shot = Q.canvas(G.s * 3, G.s * 2), sc = shot[1]; sc.fillStyle = g(sc, 0, 0, 0, G.s * 2, '#8fd0e8', '#d8f0c8');
  sc.fillRect(0, 0, G.s * 3, G.s * 2); sc.fillStyle = '#7fc06a'; sc.fillRect(0, G.s * 1.62, G.s * 3, G.s); at(sc, D.orchard, 330, 250, 0.62);
  sc.drawImage(Art.friend('snail', 'awake').img, 18, -8, 290, 290);
  const piece = (c, k, x, y, a, z) => { const s = G.s; c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(z || 1, z || 1); P(c, B(-s / 2 - 5,
      -s / 2 - 5, s + 10,
    s + 10, 8), '#fff8e6', 5); c.drawImage(shot[0], (k % 3) * s, Math.floor(k / 3) * s, s, s, -s / 2, -s / 2, s, s); c.restore(); };
  const spot = (k) => [G.x + (k % 3) * G.s + G.s / 2, G.y + Math.floor(k / 3) * G.s + G.s / 2];
  const album = (b, put, loose, aim) => { b.dark(0.55); b.glow(836, 290, 460); b.glow(400, 440, 340); b.top((c = b.c) => {
    P(c, B(G.x - 20, G.y - 20, G.s * 3 + 40, G.s * 2 + 40, 16), '#a8683c', 9); P(c, B(G.x - 6, G.y - 6, G.s * 3 + 12, G.s * 2 + 12, 8), '#6b4a63', 0);
    for (let k = 0; k < 6; k++) { const [x, y] = spot(k); if (put.includes(k)) { piece(c, k, x, y); continue; } c.save(); c.setLineDash([12, 10]);
      c.lineWidth = k === aim ? 7 : 4; c.strokeStyle = k === aim ? '#ffcf4a' : 'rgba(255,246,214,.5)'; B(x - 58, y - 58, 116, 116, 10)(c); c.stroke();
      c.restore(); }
    loose.forEach((v) => piece(c, ...v)); }); };
  K.add('s3z7', T, (b) => { // ลากใส่รถ ต่อเป็นภาพ: ลากชิ้นกระดาษไปวางในกรอบ
    album(b, [0, 3], [[2, 280, 500, -0.16, 0.86], [5, 470, 520, 0.12, 0.86], [1, 330, 300, 0.1, 0.86], [4, 520, 356, 0, 1]], 4);
    b.arrow([596, 372, 680, 420, 786, 380]); b.wib(528, 366, 'happy'); b.mouse('hold'); b.actor('wab', 'happy', 330, 1.12, 96);
    b.goal('ต่อเป็นรูปอะไรนะ', ic(A), 2, 6);
  });
  // เส้นโค้งผ่านทุกจุด
  const curve = (p) => { const out = []; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], d = p[i], e = p[i + 1], f = p[i + 2] || e;
    for (let k = 0; k < 24; k++) { const u = k / 24; out.push([0, 1].map((j) => 0.5 * (2 * d[j] + (e[j] - a[j]) * u + (2 * a[j] - 5 * d[j] + 4 * e[j] - f[j])
      * u * u + (3 * d[j] - a[j] - 3 * e[j] + f[j]) * u * u * u))); } } out.push(p[p.length - 1]); return out; };
  const duck = (small) => (c) => { const k = small ? '#ffe07a' : '#fffaf0', e = small ? '#e8b83a' : '#e8d8c0'; c.save(); if (small) c.scale(0.62, 0.62);
    Q.line(c, [[-8, 20], [-8, 36]], 6, '#f08a3a'); Q.line(c, [[10, 20], [10, 36]], 6, '#f08a3a'); P(c, (d) => { d.beginPath(); d.moveTo(-46, -8);
      d.quadraticCurveTo(-30, 30, 8, 28); d.quadraticCurveTo(42, 24, 34, -10); d.quadraticCurveTo(0, 0, -46, -8); d.closePath(); }, k, 6);
    P(c, O(28, -26, 21), k, 5); P(c, O(-4, 8, 17, 10), e, 0); P(c, Y([[46, -30], [70, -22], [46, -16]]), '#f08a3a', 3); P(c, O(33, -31, 4), '#5a3045', 0);
    c.restore(); };
  const WAY = [[150, 560], [300, 590], [420, 520], [560, 478], [700, 520], [830, 578], [960, 540], [1130, 566]];
  const lane = (b, pts) => { b.dark(0.5); b.prop(D.stall, 470, 1.35, 1.25); b.prop(D.orchard, -520, 1.7, 1.25, { h: 380 }); b.prop(D.orchard, 60, 2.05, 1,
    { h: 380 }); b.later(() => D.road(curve(pts), 74)(b.c)); b.glow(560, 460, 400); b.glow(900, 460, 340); };
  const wagon = (c) => { c.translate(0, 60); D.cart(5)(c); };
  const ducks = (c, y, wait) => { [[0, 0], [-64, 26], [-112, 40], [-158, 50]].forEach(([dx, dy], i) => at(c, duck(i > 0), 740 + (wait ? dx * 0.9 : dx * 0.45),
    y + (wait ? 0 : dy * 1.6), 1.05)); };
  K.add('s3z8', T, (b) => { // ไปตลาด ของขยับ: เป็ดข้ามทาง หยุดรอทั้งที่ยังกดค้าง
    lane(b, WAY); b.friend('snail', 'awake', 392, 1.12, 0.95); b.target(wagon, 500, 452, 74, { box: 320 });
    b.top((c = b.c) => { ducks(c, 470, 0); say(c, 750, 330, 'ก้าบ ก้าบ', '#fff6e2'); }); b.wib(500, 440, 'happy'); b.mouse('hold');
    b.sign(500, 366, 'up', 'หยุดก่อน ยังไม่ปล่อย'); b.goal('พารถไปตลาด', () => {}, 0, 0); b.actor('wab', 'normal', -400, 1.12, 80);
  });
  const MINE = [[270, 560], [360, 470], [470, 480], [520, 580], [640, 590], [700, 480], [790, 462]], flag = (c, x, y, t, k) => { Q.line(c, [[x, y], [x,
      y - 92]], 7,
    '#8a5430'); P(c, B(x - 4, y - 96, K.width(c, t, 26) + 26, 42, 8), k, 5); K.text(c, t, x + 9, y - 65, 26, K.PLUM, 'left'); };
  const yard = (b, pts) => { lane(b, pts); b.friend('snail', 'awake', 300, 1.75, 0.95); };
  K.add('s3z9', T, (b) => { // ไปตลาด คิดเอง: กดค้างวาดทาง แล้วพารถวิ่งตาม
    yard(b, MINE); b.top((c = b.c) => { flag(c, 250, 540, 'เริ่ม', '#a8e4b8'); flag(c, 1000, 590, 'ตลาด', '#ffcf4a'); c.save(); c.setLineDash([14, 14]);
      Q.curve(c, [808, 462, 910, 470, 990, 560], 6, 'rgba(255,246,214,.7)'); c.restore(); [[590, 500], [440, 560], [860, 566]].forEach(([x, y], i) =>
      at(c, i === 1 ? A : i ? PE : PL, x, y, 0.5)); btn(c, 200, 118, 190, 'วาดใหม่'); });
    b.wib(800, 452, 'happy'); b.mouse('hold'); b.sign(800, 384, 'up', 'กดค้าง วาดทาง'); b.actor('wab', 'happy', -400, 1.12, 80);
    b.goal('วาดทางไปตลาดเอง', () => {}, 0, 0);
  });
  // ---- สองคน
  K.add('s3z10', T, (b) => { // จำลำดับ: ผลัดกันวาง คนแป้นเลือกตะกร้าด้วยลูกศร
    grove(b); b.glow(745, 500, 520); lidded(b, -1, 0); [[PL, 460, 230], [PE, 600, 214]].forEach(([f, x, y]) => b.target(f, x, y, 62));
    b.top((c = b.c) => { c.strokeStyle = '#7fd0f4'; c.lineWidth = 9; B(646, 408, 198, 196, 24)(c); c.stroke(); at(c, A, 745, 376, 0.7); fly(c, 806, 340, 92);
      btn(c, 200, 128, 190, 'ดูอีกที'); K.text(c, 'ตาของวับ', 806, 270, 32, '#bfeaff'); });
    b.wib(960, 300, 'happy'); hands(b, [['◀', 66, 1], ['▶', 66, 1], ['Space', 120, 0]], 'left', 'เลือกตะกร้า แล้ววาง'); b.goal('ผลัดกันจำ', ic(A), 1, 4);
  });
  K.add('s3z11', T, (b) => { // ต่อเป็นภาพ: คนเมาส์อุ้มชิ้น คนแป้นหมุนให้ตั้งตรง
    album(b, [0, 3], [[2, 280, 500, -0.16, 0.86], [5, 470, 520, 0.12, 0.86], [1, 330, 300, 0.1, 0.86], [4, 560, 400, 0.62, 1]], 4);
    b.top((c = b.c) => { fly(c, 452, 392, 96); K.key(c, 526, 270, 70, 62, '◀', null, 'hot'); }); b.wib(568, 410, 'happy');
    hands(b, [['◀', 66, 1], ['▶', 66, 0]], 'hold', 'หมุนชิ้นที่เพื่อนอุ้ม'); b.goal('ต่อเป็นรูปอะไรนะ', ic(A), 2, 6);
  });
  K.add('s3z12', T, (b) => { // ของขยับ: คนแป้นกด Space ค้าง เป็ดหยุดรอข้างทาง รถจึงผ่านได้
    lane(b, WAY); b.friend('snail', 'awake', 392, 1.12, 0.95); b.target(wagon, 560, 440, 74, { box: 320 });
    b.top((c = b.c) => { [[0, 0], [58, 8], [106, 10], [152, 10]].forEach(([dx, dy], i) => at(c, duck(i > 0), 740 + dx, 410 + dy, 1.05)); fly(c, 700, 330, 96);
      say(c, 770, 316, 'รอก่อนนะ', '#9adcf4'); });
    b.arrow([660, 470, 720, 510, 800, 556]); b.wib(560, 426, 'happy'); hands(b, [['Space', 150, 1]], 'hold', 'กดค้าง ให้เป็ดหยุดรอ');
    b.goal('พารถไปตลาด', () => {}, 0, 0);
  });
  K.add('s3z13', T, (b) => { // คิดเอง: คนเมาส์วาดทาง คนแป้นขับรถด้วยลูกศร
    yard(b, [...MINE, [900, 520], [1010, 570], [1080, 575]]); b.target(wagon, 500, 520, 66, { box: 320 });
    b.top((c = b.c) => { flag(c, 250, 540, 'เริ่ม', '#a8e4b8'); flag(c, 1000, 590, 'ตลาด', '#ffcf4a'); fly(c, 500, 402, 92);
      K.key(c, 566, 372, 70, 62, '▶', null, 'hot'); }); b.wib(1000, 330, 'happy');
    hands(b, [['◀', 66, 0], ['▶', 66, 1], ['▲', 66, 0], ['▼', 66, 0]], 'hold', 'ขับรถไปตามทาง'); b.goal('เพื่อนวาด เราขับ', () => {}, 0, 0);
  });
})();
