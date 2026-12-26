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
})();
