(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s1, F3 = Art.sets.s3, none = () => {};
  const LON = (c) => D.lamp(c, true), LOFF = (c) => D.lamp(c, false), A = D.fruit('apple'), PE = D.fruit('pear'), PL = D.fruit('plum');
  const duo = (c, who, x, y, s, m) => { const w = s * Art.PAPER_PAD; c.drawImage(Art.paperDuo(who, m || 'happy', s * 2, 0, false).img, x - w / 2, y - w / 2,
    w, w); };
  const mini = (c, x, y, s) => { P(c, B(x - 62 * s, y - 24 * s, 124 * s, 52 * s, 9), '#5b4390', 5);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) P(c, B(x + (-54 + i * 15.6) * s, y + (-17 + j * 14) * s, 12.5 * s, 11 * s, 2), '#fff', 0); };
  const star = (c, x, y, s) => K.small(c, D.starDraw, x, y, s);
  // ป้ายบอกว่าใครถืออะไร
  const tag = (c, x, y, t, k) => { const w = K.width(c, t, 27) + 36; P(c, B(x, y, w, 50, 14), k, 6); K.text(c, t, x + w / 2, y + 35, 27); };
  K.add('srz1', T, (b) => { // เลือกก่อนเริ่มทุกโซน
    b.dark(0.4); b.top((c = b.c) => {
      K.card(c, 220, 116, 404, 372, 'cream', 22); K.card(c, 656, 116, 404, 372, 'go', 22);
      K.text(c, 'คนเดียว', 422, 178, 46, '#c9502c'); K.text(c, 'สองคน', 858, 178, 46, '#8a2f3c');
      duo(c, 'wib', 366, 270, 128); duo(c, 'wab', 478, 270, 128); K.mouse(c, 356, 390, 0.5); mini(c, 470, 390, 0.9);
      K.text(c, 'ฉันคุมทั้งสองตัว', 422, 466, 30);
      duo(c, 'wib', 762, 270, 128); duo(c, 'wab', 954, 270, 128); K.mouse(c, 762, 390, 0.5); mini(c, 954, 390, 0.9);
      Q.line(c, [[858, 222], [858, 424]], 5, '#c9762c'); K.text(c, 'คนละตัว แล้วสลับกัน', 858, 466, 30);
      K.card(c, 400, 518, 480, 72, 'nav', 16); K.text(c, 'เปลี่ยนใจได้ตลอด ที่ปุ่มพัก', 640, 565, 29, '#fff'); });
    b.wib(1036, 330, 'happy'); b.mouse('left'); b.goal('วันนี้เล่นกี่คน', none, 0, 0);
  });
  K.add('srz2', T, (b) => { // จบโซน เลือกวิธีเล่นรอบต่อไป
    b.dark(0.4); b.top((c = b.c) => { [['ปลุกโคม', 0, 1], ['จำลำดับ', 'memo', 0], ['ต่อเป็นภาพ', 'pic', 0]].forEach(([t, w, done], i) => {
      const x = 212 + i * 292; K.card(c, x, 116, 272, 330, i === 2 ? 'go' : 'cream', 20); P(c, B(x + 18, 134, 236, 176, 14), i === 2 ? '#fff3c8' : '#fff', 3);
      if (w) K.small(c, D.way[w], x + 136, 222, 1); else K.small(c, LON, x + 136, 222, 0.95); K.text(c, t, x + 136, 360, 36);
      if (done) { star(c, x + 86, 406, 0.5); K.text(c, 'ได้แล้ว', x + 160, 417, 28, '#3a8a4a'); }
      else { c.save(); c.globalAlpha = 0.3; star(c, x + 70, 406, 0.5); c.restore(); K.text(c, 'ลองแบบนี้', x + 160, 417, 28, '#a8583c'); } });
      K.card(c, 212, 480, 272, 88, 'cream', 16); duo(c, 'wib', 262, 522, 66); duo(c, 'wab', 312, 522, 66); K.text(c, 'สองคน', 404, 535, 31);
      K.card(c, 504, 480, 272, 88, 'cream', 16); K.text(c, 'กลับแผนที่', 640, 535, 31); K.card(c, 796, 480, 272, 88, 'nav', 16);
      K.text(c, 'โซนถัดไป', 932, 535, 32, '#fff'); });
    b.wib(1046, 340, 'happy'); b.mouse('left'); b.goal('เล่นอีกแบบไหนดี', (c) => D.starDraw(c), 1, 3);
  });
  const trees = (b) => { b.prop(D.tree, -520, 1.7, 1.3); b.prop(D.tree, 540, 1.8, 1.3); b.prop(D.mush, 440, 1.3, 1); b.prop(D.flowers, -330, 1.4, 1); };
  K.add('srz3', T, (b) => { // จำลำดับ ทักษะเดิมคือชี้แล้วคลิก
    trees(b); b.dark(0.7); const L = [[290, 300, 1], [470, 230, 1], [650, 330, 0], [830, 220, 0], [990, 320, 0]];
    L.forEach(([x, y, on]) => { if (on) b.glow(x, y, 280); b.target(on ? LON : LOFF, x, y, 84, { halo: on ? 120 : 0 }); });
    b.friend('chick', 'awake', -400, 1.15, 1.05);
    b.top((c = b.c) => { K.card(c, 400, 508, 528, 78, 'cream', 16);
      K.text(c, 'จุดร้อง', 470, 558, 28, '#a8583c'); [0, 1, 2, 3].forEach((i) => { const x = 572 + i * 92; P(c, O(x, 547, 27),
        i < 2 ? '#ffcf4a' : '#e8d8e0', 5);
        K.text(c, String(i + 1), x, 558, 31, i < 2 ? K.PLUM : 'rgba(107,47,60,.5)'); }); });
    [[290, 300, '1'], [470, 230, '2']].forEach(([x, y, n]) => b.top((c = b.c) => { P(c, O(x - 44, y - 40, 20), '#ffcf4a', 4); K.text(c, n, x - 44, y - 30,
      26); }));
    b.wib(676, 352, 'happy'); b.mouse('left'); b.goal('โคมไหนสว่างก่อน', (c, on) => D.lamp(c, on), 2, 4);
  });
  K.add('srz4', T, (b) => { // ต่อเป็นภาพ คลิกตามจุด แล้วภาพโผล่
    b.dark(0.75); b.prop(D.tree, -580, 1.8, 1.3); b.prop(D.tree, 590, 1.85, 1.3); b.actor('wab', 'happy', -430, 1.12, 104); b.friend('chick', 'awake',
      430, 1.12, 0.95);
    const L = [[400, 330], [500, 230], [640, 190], [770, 240], [838, 296], [956, 226], [956, 440], [838, 376], [740, 430], [580, 440]];
    b.glow(620, 320, 760); b.later(() => { const c = b.c; c.save(); c.beginPath(); L.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.closePath();
      c.fillStyle = 'rgba(255,210,110,.22)'; c.fill(); c.restore(); Q.line(c, L.slice(0, 8), 7, '#ffd86a'); c.save(); c.setLineDash([12, 12]);
      Q.line(c, [L[7], L[8], L[9], L[0]], 5, 'rgba(255,240,200,.55)'); c.restore(); P(c, O(490, 310, 11), '#fff2c0', 3); });
    L.forEach(([x, y], i) => b.target(i < 8 ? LON : LOFF, x, y, i < 8 ? 46 : 56, { halo: i < 8 ? 62 : 0 })); b.top((c = b.c) => { P(c, O(780, 394, 21),
      '#ffcf4a', 4);
      K.text(c, '9', 780, 404, 27); });
    b.wib(752, 446, 'happy'); b.mouse('left'); b.goal('คลิกให้ครบ จะเป็นรูปอะไร', none, 0, 0);
  });
  // ใบสั่งผลไม้ ใช้โซนเดียวกันสองภาพ: คนเดียว และสองคน
  const order = (c, x, y, did) => { K.card(c, x, y, 250, 218, 'cream', 14); P(c, B(x + 85, y - 16, 80, 28, 9), '#e8604a', 5); K.text(c, 'ใบสั่ง', x + 125,
    y + 50, 30, '#a8583c');
    [[A, 2], [PE, 1], [PL, 1]].forEach(([f, n], i) => { const yy = y + 82 + i * 48; K.small(c, f, x + 48, yy, 0.5); for (let k = 0; k < n; k++) {
      const on = did[i] > k;
      P(c, O(x + 112 + k * 50, yy, 18), on ? '#3fa563' : '#fff', 4); if (on) Q.line(c, [[x + 103 + k * 50, yy], [x + 110 + k * 50, yy + 8],
        [x + 122 + k * 50, yy - 8]], 5, '#fff'); } }); };
  const field = (b, cx) => { b.dark(0.5); b.prop(D.orchard, -200, 1.6, 1.5, { h: 380 }); b.prop(D.orchard, 560, 1.95, 1.2, { h: 380 }); b.glow(620, 320,
    520); b.spot(cx, 480, 1.7, 580);
    b.target((c) => { c.translate(0, 60); D.cart(2)(c); }, cx, 500, 112, { box: 320 }); b.target(A, 520, 240, 60); b.target(PL, 610, 200, 60);
      b.target(PL, 700, 262, 60); };
  K.add('srz5', F3, (b) => { // ตามใบสั่ง คนเดียว
    field(b, 800); b.friend('snail', 'awake', 440, 1.13, 1.15); b.top((c = b.c) => { order(c, 206, 130, [1, 0, 1]); K.small(c, PE, 596, 356, 1); });
      b.arrow([640, 350, 720, 340, 776, 412]);
    b.actor('wab', 'happy', -390, 1.1, 104); b.wib(612, 366, 'happy'); b.mouse('hold'); b.goal('ส่งให้ตรงใบสั่ง', (c) => A(c), 2, 4);
  });
  K.add('srz6', F3, (b) => { // ตามใบสั่ง สองคน ใบสั่งอยู่กับวับ
    field(b, 800); b.friend('snail', 'awake', 440, 1.13, 1.15); b.actor('wab', 'happy', -395, 1.1, 116);
    b.top((c = b.c) => { order(c, 206, 130, [1, 0, 1]); K.small(c, PE, 596, 356, 1); tag(c, 220, 556, 'คนที่ 2 แป้น', '#9adcf4'); tag(c, 690, 296,
      'คนที่ 1 เมาส์', '#ffd86a');
      K.card(c, 414, 448, 236, 128, 'nav', 14); [['◀', 432], ['▶', 500]].forEach(([k, x]) => K.key(c, x, 490, 66, 58, k, null, 'on'));
      K.key(c, 568, 490, 72, 58, '␣', null, 'hot'); K.text(c, 'เลื่อนรถ', 498, 482, 24, '#ffe9a0'); K.text(c, 'ส่ง', 602, 482, 24, '#ffe9a0'); });
    b.arrow([640, 356, 720, 366, 776, 424]); b.wib(612, 366, 'happy'); b.mouse('hold'); b.goal('บอกเพื่อนว่าต้องใส่อะไร', (c) => A(c), 2, 4);
  });
  K.add('srz7', Art.sets.s4, (b) => { // ของขยับ: คำลอยมา พิมพ์คำไหนก่อนก็ได้
    b.dark(0.45); b.glow(640, 280, 900); b.actor('wab', 'happy', -700, 1.72, 108); b.friend('worm', 'awake', 690, 1.72, 0.9);
    b.top((c = b.c) => { [['ปลา', 330, 196, '#ffb0a0', ''], ['มานี', 560, 300, '#ffe07a', 'มา'], ['ตาดี', 790, 180, '#a8e4b8', ''], ['งู', 960, 306,
      '#b8d0ff', '']].forEach(([t, x, y, k, on]) => {
      c.save(); c.setLineDash([10, 10]); Q.curve(c, [x - 118, y + 20, x - 92, y - 16, x - 74, y + 8], 5, 'rgba(255,246,214,.75)'); c.restore();
      P(c, (d) => { d.beginPath(); d.moveTo(x - 78, y); d.quadraticCurveTo(x, y - 84, x + 88, y); d.quadraticCurveTo(x, y + 84, x - 78, y); d.closePath();
        }, k, on ? 10 : 6);
      const w = K.width(c, t, 42); K.text(c, t, x - w / 2, y + 14, 42, on ? 'rgba(107,47,60,.45)' : K.PLUM, 'left'); if (on) K.text(c, on, x - w / 2,
        y + 14, 42, '#2f8a4a', 'left'); }); });
    b.keys({ hot: ['o'], lang: 'th' }); b.goal('คำลอยมา พิมพ์คำไหนก่อนก็ได้', none, 0, 0);
  });
  K.add('srz8', T, (b) => { // สลับที่
    b.dark(0.4); b.top((c = b.c) => { K.card(c, 236, 118, 808, 336, 'cream', 22); [['wib', 'เมาส์', 390, '#ffd86a'], ['wab', 'แป้น', 890,
      '#9adcf4']].forEach(([w, t, x, k]) => {
      duo(c, w, x, 232, 168); tag(c, x - 58, 332, t, k); }); K.mouse(c, 508, 356, 0.5); mini(c, 770, 356, 0.85);
      Q.curve(c, [508, 196, 640, 130, 762, 192], 12, '#e8604a'); P(c, Y([[752, 170], [786, 206], [738, 210]]), '#e8604a', 4);
      Q.curve(c, [770, 252, 640, 316, 520, 256], 12, '#2f9a9a'); P(c, Y([[530, 278], [496, 242], [544, 238]]), '#2f9a9a', 4); K.text(c, 'ลุกสลับที่กัน',
        640, 432, 34, '#c9502c');
      K.card(c, 268, 484, 348, 96, 'go', 16); K.mouse(c, 316, 532, 0.44, 'left'); K.text(c, 'คนเมาส์ คลิก', 352, 544, 31, K.PLUM, 'left');
      K.card(c, 664, 484, 348, 96, 'cream', 16); K.key(c, 686, 506, 118, 54, 'Space', null, 'hot'); K.text(c, 'คนแป้น กด', 820, 544, 31, K.PLUM, 'left'); });
    b.wib(556, 566, 'happy'); b.goal('พร้อมทั้งคู่ แล้วไปต่อ', none, 0, 0);
  });
  K.add('srz9', T, (b) => { // ของขยับ ด่าน 1: ผีเสื้อละเมอบินช้า ๆ บินตามไปแตะ
    trees(b); b.dark(0.72); const L = [[330, 236, 0, 1, 96], [560, 420, 2, 1, 96], [742, 250, 1, 0, 96], [930, 400, 3, 0, 96], [1036, 164, 0, 0, 90]];
    const path = (c, p) => { c.save(); c.setLineDash([3, 15]); Q.curve(c, p, 6, 'rgba(255,240,200,.6)'); c.restore(); };
    b.later(() => { path(b.c, [560, 330, 610, 190, 690, 268]); path(b.c, [1040, 480, 1050, 400, 976, 414]); path(b.c, [1060, 330, 1090, 270, 1050, 226]); });
    L.forEach(([x, y, k, on, s]) => { if (on) b.glow(x, y, 230); b.target(D.fly(on, k, on ? 0.8 : 1), x, y, s, { halo: on ? 96 : 0 }); });
    b.glow(742, 250, 330); b.actor('wab', 'happy', -430, 1.12, 104); b.burst(560, 420, 0.4, 44); b.arrow([640, 384, 676, 352, 706, 300]);
    b.wib(716, 292, 'happy'); b.mouse('move'); b.sign(796, 246, 'right', 'บินตามไป');
    b.goal('ปลุกผีเสื้อละเมอ', (c, on) => D.fly(on, 0)(c), 2, 5);
  });
  K.add('srz10', T, (b) => { // หาในที่มืด ด่าน 1: หยุดนิ่งแล้วแสงแผ่กว้าง เห็นไข่ที่ซ่อน
    trees(b); b.prop(D.nest, 30, 1.2, 1.3); b.prop(D.nest, -330, 1.25, 1.1); b.dark(0.6); b.friend('chick', 'awake', -330, 1.25, 0.9);
    b.target(D.egg(1, 0.4), 664, 474, 104); b.later(() => { // ความมืดบังทุกอย่างบนเวที เจาะแสงรอบวิบและไข่ที่ฟักแล้ว
      const [v, m] = Q.canvas(944, 552), hole = (x, y, r) => { const k = m.createRadialGradient(x, y,
        r * 0.55, x, y, r); k.addColorStop(0, '#000'); k.addColorStop(1, 'rgba(0,0,0,0)'); m.fillStyle = k; m.fillRect(x - r, y - r, r * 2, r * 2); };
      m.fillStyle = 'rgba(12,7,40,.95)'; m.fillRect(0, 0, 944, 552); m.globalCompositeOperation = 'destination-out'; hole(482, 380, 250); hole(208, 410, 105);
      b.c.drawImage(v, 168, 76); });
    b.wib(652, 462); b.mouse(); b.sign(566, 380, 'left', 'หยุดนิ่ง ๆ'); b.goal('ไข่ซ่อนอยู่ไหน', (c, on) => D.egg(0)(c), 1, 4);
  });
  // ---- งานของวับในด่าน 1 (S3) แถบล่างนอกเวที: ซ้ายปุ่มของคนแป้น ขวาเมาส์ของคนเมาส์
  const hands = (b, keys, how, word) => b.top((c = b.c) => { // keys: [[หน้าปุ่ม, กว้าง, สว่างไหม]]
    const w = keys.reduce((n, k) => n + k[1], 0) + K.width(c, word, 27) + 44; K.card(c, 214, 640, w, 68, 'nav', 14); let x = 228;
    keys.forEach(([t, kw, hot]) => { K.key(c, x, 648, kw, 58, t, null, hot ? 'hot' : 'on'); x += kw; }); K.text(c, word, x + 10, 684, 27, '#fff', 'left');
    tag(c, 30, 650, 'คนที่ 2 แป้น', '#9adcf4'); tag(c, 958, 650, 'คนที่ 1 เมาส์', '#ffd86a'); K.mouse(c, 1206, 640, 0.95, how); });
  const cloud = (c, x, y, e) => { // เมฆเป่าลม e = 1 เป่าไปทางขวา
    c.save(); c.translate(x, y); c.scale(e, 1); [[-34, 8, 30], [0, -12, 38], [30, 6, 32]].forEach(([a, d, r]) => P(c, O(a, d, r), '#e8ecff', 6));
    P(c, B(-60, 4, 118, 34, 17), '#e8ecff', 0); for (const a of [2, 26]) Q.curve(c, [a - 6, -8, a, -15, a + 6, -8], 4, '#4a2f52');
    P(c, O(48, 14, 9), '#c9708a', 0); c.restore(); };
  const gust = (c, x, y, e, n) => [0, 1, 2].slice(0, n || 3).forEach((i) => { const u = x + i * 26 * e, v = y + i * 34; Q.curve(c, [u, v, u + 50 * e, v - 18,
    u + 90 * e, v + 14, u + 150 * e, v - 4], 6, 'rgba(235,242,255,.8)'); });
  const brolly = (c, x, y, e) => { c.save(); c.translate(x, y); c.rotate(e * 1.05); Q.line(c, [[0, 0], [0, 78]], 7, '#a8683c');
    P(c, (d) => { d.beginPath(); d.arc(0, 8, 66, 3.14, 6.28); d.quadraticCurveTo(44, -8, 22, 8); d.quadraticCurveTo(0, -8, -22, 8);
      d.quadraticCurveTo(-44, -8, -66, 8); d.closePath(); }, g(c, 0, -58, 0, 8, '#a8e4ff', '#4a9fe8'), 7); c.restore(); };
  const wring = (c, x, y, r, u, k) => { c.lineWidth = 12; c.strokeStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
    c.strokeStyle = k || '#ffcf4a'; c.beginPath(); c.arc(x, y, r, -1.571, -1.571 + u * 6.283); c.stroke(); };
  const bl = [0, 1, 2, 3].map((k) => [D.bloom(false, k), D.bloom(true, k)]);
  const num = (c, n, x, y, k) => { P(c, O(x, y, 21), k, 4); K.text(c, String(n), x, y + 10, 27); };
  K.add('srz11', T, (b) => { // ดอกไม้หลับ: ลมมาทางซ้าย คนแป้นกดลูกศรซ้ายค้าง วับไปกางร่มทางซ้าย
    trees(b); b.dark(0.6); [[420, 250, 0, 1], [600, 400, 1, 1], [760, 220, 2, 0], [930, 330, 3, 0], [860, 500, 1, 0]].forEach(([x, y, k, on]) => {
      if (on) b.glow(x, y, 230); b.target(bl[k][on], x, y, 92, { halo: on ? 90 : 0 }); }); b.glow(300, 480, 260);
    b.later(() => { gust(b.c, 200, 360, 1, 2); }); b.actor('wab', 'happy', -330, 1.16, 118);
    b.top(() => { cloud(b.c, 246, 250, 1); brolly(b.c, 262, 430, -1); });
    b.wib(716, 270, 'happy'); b.sign(806, 200, 'right', 'บินไปหา'); hands(b, [['◀', 66, 1], ['▶', 66, 0]], 'move', 'กดค้าง กันลม'); b.goal('ปลุกดอกไม้',
      (c, on) => D.bloom(on, 0)(c), 2, 5);
  });
  K.add('srz12', T, (b) => { // รังไข่: Space ค้าง วับกางปีกให้รังอุ่น วงแหวนจึงเดิน
    trees(b); b.dark(0.66); b.glow(640, 440, 420); b.glow(400, 470, 200); b.friend('chick', 'awake', -250, 1.2, 0.9);
    [[640, 470, 112, 1], [900, 480, 92, 0]].forEach(([x, y, s, now]) => b.target((c) => { c.save(); c.translate(0, 72); c.scale(1.15, 1.15); D.nest(c);
      c.restore(); D.egg(now ? 2 : 0)(c); }, x, y, s, { dim: now ? 0 : 0.25, halo: now ? 170 : 0 }));
    b.later(() => { const c = b.c; [[540, 420], [560, 330], [720, 330], [745, 430]].forEach(([x, y]) => Q.curve(c, [x, y, x - 14, y - 20, x + 14, y - 38, x,
      y - 58], 7, 'rgba(255,170,90,.85)')); });
    b.top(() => { duo(b.c, 'wab', 512, 494, 118); wring(b.c, 640, 470, 96, 0.62); }); b.wib(640, 462, 'happy');
    hands(b, [['Space', 150, 1]], 'none', 'กดค้าง ให้รังอุ่น'); b.goal('ฟักไข่ให้ครบ', (c) => D.egg(0)(c), 1, 3);
  });
  K.add('srz13', T, (b) => { // โคมไฟ: ลมมาทางขวา ยังไม่มีใครบัง โคมเอนและคลิกไม่ติด ปุ่มที่ต้องกดเด้งบอก
    trees(b); b.dark(0.72); [[330, 240], [480, 420]].forEach(([x, y]) => { b.glow(x, y, 280); b.target(LON, x, y, 88, { halo: 120 }); });
    b.spot(690, 300, 1.1, 560); b.target((c) => { c.rotate(-0.4); D.lamp(c, false, true); }, 690, 300, 88);
    b.target((c) => { c.rotate(-0.4); LOFF(c); }, 860, 440, 80); b.actor('wab', 'oops', -330, 1.16, 112);
    b.later(() => gust(b.c, 1010, 262, -1)); b.top(() => { cloud(b.c, 1036, 214, -1); K.key(b.c, 1000, 330, 76, 66, '▶', null, 'hot'); });
    b.wib(640, 410, 'oops'); hands(b, [['◀', 66, 0], ['▶', 66, 1]], 'left', 'กดค้าง กันลม'); b.goal('ปลุกโคมให้ครบ', (c, on) => D.lamp(c, on), 2, 5);
  });
  K.add('srz14', T, (b) => { // ผีเสื้อละเมอ: Space ค้าง ผีเสื้อหยุดลอยนิ่ง คนเมาส์จึงแตะปลุกได้
    trees(b); b.dark(0.72); const L = [[330, 236, 0, 1], [560, 420, 2, 1], [742, 250, 1, 0], [930, 400, 3, 0], [1010, 200, 0, 0]];
    L.forEach(([x, y, k, on]) => { if (on) b.glow(x, y, 230); b.target(D.fly(on, k, on ? 0.8 : 1), x, y, 96, { halo: on ? 96 : 0 }); });
    b.later(() => L.slice(2).forEach(([x, y]) => { b.c.strokeStyle = 'rgba(170,230,255,.9)'; b.c.lineWidth = 6; b.c.setLineDash([14, 12]); b.c.beginPath();
      b.c.arc(x, y, 66, 0, 7); b.c.stroke(); b.c.setLineDash([]); }));
    b.actor('wab', 'happy', -330, 1.16, 118); b.wib(714, 300, 'happy'); hands(b, [['Space', 150, 1]], 'move', 'กดค้าง ให้หยุดบิน');
    b.goal('ปลุกผีเสื้อละเมอ', (c, on) => D.fly(on, 0)(c), 2, 5);
  });
  K.add('srz15', T, (b) => { // หาในที่มืด: คนแป้นเลื่อนไฟฉายด้วยลูกศร คนเมาส์ฟักไข่ในวงแสง
    trees(b); b.dark(0.5); b.target(D.egg(1, 0.4), 700, 430, 104); b.friend('chick', 'awake', -250, 1.2, 0.9);
    b.later(() => { const [v, m] = Q.canvas(944, 552), hole = (x, y, r) => { const k = m.createRadialGradient(x, y, r * 0.8, x, y, r);
      k.addColorStop(0, '#000'); k.addColorStop(1, 'rgba(0,0,0,0)'); m.fillStyle = k; m.fillRect(x - r, y - r, r * 2, r * 2); };
    m.fillStyle = 'rgba(12,7,40,.95)'; m.fillRect(0, 0, 944, 552); m.globalCompositeOperation = 'destination-out'; hole(532, 350, 170); hole(270, 420, 90);
    hole(84, 470, 90); b.c.drawImage(v, 168, 76); b.c.globalAlpha = 0.16; b.c.fillStyle = '#bfeaff'; Y([[288, 520], [640, 282], [660, 574]])(b.c); b.c.fill();
    b.c.globalAlpha = 1; b.c.strokeStyle = '#9adcf4'; b.c.lineWidth = 6; b.c.beginPath(); b.c.arc(700, 426, 160, 0, 7); b.c.stroke(); });
    b.top(() => { duo(b.c, 'wab', 252, 548, 112); wring(b.c, 700, 430, 90, 0.4); }); b.wib(700, 424, 'happy');
    hands(b, [['◀', 58, 0], ['▲', 58, 0], ['▼', 58, 0], ['▶', 58, 1]], 'none', 'เลื่อนไฟฉาย'); b.goal('ไข่ซ่อนอยู่ไหน', (c, on) => D.egg(0)(c), 1, 4);
  });
  K.add('srz16', T, (b) => { // จำลำดับ: คนละครึ่ง เลขเหลืองคนเมาส์คลิก เลขฟ้าคนแป้นเลื่อนกรอบแล้วกด Space
    trees(b); b.dark(0.7); [[300, 300, 1], [470, 230, 1], [650, 330, 1], [830, 220, 0], [990, 320, 0]].forEach(([x, y, on]) => { if (on) b.glow(x, y, 280);
      b.target(on ? LON : LOFF, x, y, 84, { halo: on ? 120 : 0 }); });
    b.top((c = b.c) => { num(c, 1, 256, 260, '#ffcf4a'); num(c, 2, 426, 190, '#7fd0f4'); num(c, 3, 606, 290, '#ffcf4a');
      c.strokeStyle = '#7fd0f4'; c.lineWidth = 9;
      B(774, 160, 112, 122, 22)(c); c.stroke(); duo(c, 'wab', 832, 344, 84); K.card(c, 420, 508, 500, 78, 'cream', 16); K.text(c, 'ตาคนแป้น', 502, 558, 28,
        '#2c66bd'); [0, 1, 2, 3].forEach((i) => { const x = 612 + i * 82; P(c, O(x, 547, 27), i > 2 ? '#e8d8e0' : i % 2 ? '#7fd0f4' : '#ffcf4a', 5);
        K.text(c, String(i + 1), x, 558, 31, i < 3 ? K.PLUM : '#2c66bd');
        c.strokeStyle = i % 2 ? '#2c8ad0' : '#e09a20'; c.lineWidth = 4; O(x, 547, 28)(c); c.stroke(); }); });
    b.wib(560, 420, 'normal'); hands(b, [['◀', 66, 1], ['▶', 66, 1], ['Space', 120, 0]], 'left', 'เลือก แล้วกด'); b.goal('โคมไหนสว่างก่อน',
      (c, on) => D.lamp(c, on), 3, 4);
  });
  K.add('srz17', T, (b) => { // ต่อเป็นภาพ: ผลัดกันคนละดวง ตาคนแป้นกดลูกศรไปทางโคมดวงถัดไป
    b.dark(0.75); b.actor('wab', 'happy', -330, 1.16, 108); const L = [[400, 330], [500, 230], [640, 190], [770, 240], [838, 296], [956, 226], [956, 440],
      [838, 376], [740, 430], [580, 440]]; b.glow(620, 320, 760);
    b.later(() => { const c = b.c; L.slice(1, 6).forEach((q, i) => Q.line(c, [L[i], q], 8, i % 2 ? '#ffd86a' : '#7fd0f4')); c.save(); c.setLineDash([12, 12]);
      Q.line(c, [L[5], L[6]], 6, '#9adcf4'); c.restore(); });
    L.forEach(([x, y], i) => b.target(i < 6 ? LON : LOFF, x, y, i < 6 ? 46 : 56, { halo: i < 6 ? 62 : 0 }));
    b.top((c = b.c) => { K.key(c, 990, 300, 72, 64, '▼', null, 'hot'); num(c, 7, 1000, 410, '#7fd0f4'); num(c, 8, 838, 334, '#ffcf4a'); });
    b.wib(700, 330, 'normal'); hands(b, [['◀', 58, 0], ['▲', 58, 0], ['▼', 58, 1], ['▶', 58, 0]], 'left', 'พาแสงไปโคมถัดไป');
    b.goal('คลิกให้ครบ จะเป็นรูปอะไร', none, 0, 0);
  });
  K.add('srz18', null, (b) => b.desk(['', 2], (c) => { // จอจริง: คนแป้นเปิดป้ายแล้วบอกเพื่อน คนเมาส์คลิก ครึ่งทางสลับที่
    b.top(() => { K.card(c, 330, 10, 236, 54, 'go', 12); K.key(c, 342, 14, 100, 48, 'Space', null, 'hot'); K.text(c, 'เปิดป้าย', 504, 46, 27);
      tag(c, 130, 12, 'คนที่ 2 แป้น', '#9adcf4'); });
    [['pc', 'พีซีเครื่องนี้'], ['bin', 'ถังขยะ'], ['folder', 'งานของฉัน'], ['note', 'บันทึก']].forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t, false,
      '#fff')); K.cursor(c, 300, 330);
  }));
  K.add('srz19', T, (b) => { // จบรอบ: ใครได้ถืออะไรแล้ว ยังไม่ครบชวนสลับ
    b.dark(0.4); b.top((c = b.c) => { [['ปลุกโคม', 0, 1], ['จำลำดับ', 'memo', 0], ['ต่อเป็นภาพ', 'pic', 0]].forEach(([t, w, done], i) => {
      const x = 212 + i * 292; K.card(c, x, 116, 272, 330, i === 1 ? 'go' : 'cream', 20); P(c, B(x + 18, 134, 236, 176, 14), '#fff', 3);
      if (w) K.small(c, D.way[w], x + 136, 222, 1); else K.small(c, LON, x + 136, 222, 0.95); K.text(c, t, x + 136, 360, 36);
      c.save(); c.globalAlpha = done ? 1 : 0.3; star(c, x + (done ? 86 : 70), 406, 0.5); c.restore();
      K.text(c, done ? 'ได้แล้ว' : 'ลองแบบนี้', x + 160, 417, 28, done ? '#3a8a4a' : '#a8583c'); });
    [['คนเดียว', 212, 'cream'], ['กลับแผนที่', 504, 'cream'], ['โซนถัดไป', 796, 'nav']].forEach(([t, x, k]) => { K.card(c, x, 480, 272, 74, k, 16);
      K.text(c, t, x + 136, 528, 31, k === 'nav' ? '#fff' : K.PLUM); });
    K.card(c, 212, 590, 856, 74, 'cream', 16); [['คนที่ 1', 1, 0], ['คนที่ 2', 0, 1]].forEach(([t, m, k], i) => { const x = 236 + i * 290;
      K.text(c, t, x, 637, 28, K.PLUM, 'left'); c.save(); c.globalAlpha = m ? 1 : 0.28; K.mouse(c, x + 122, 630, 0.4); c.restore(); c.save();
      c.globalAlpha = k ? 1 : 0.28; mini(c, x + 206, 628, 0.62); c.restore(); });
    K.card(c, 822, 602, 232, 50, 'go', 12); K.text(c, 'รอบหน้าสลับที่', 938, 637, 27); });
    b.wib(1080, 340, 'happy'); b.goal('เล่นอีกแบบไหนดี', (c) => D.starDraw(c), 1, 3);
  });
})();
