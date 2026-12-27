// ด่าน 3 สวนผลไม้ ตีสอง: ฉาก ของ และเป้า
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52';
    Art.sets = Art.sets || {};
  D.field = (c) => { for (const [x, h, k] of [[-420, 190, '#4a7ab0'], [380, 230, '#41699f'], [-60, 140, '#5a93a8']]) P(c, (d) => { d.beginPath();
    d.moveTo(x - 560, 10); d.quadraticCurveTo(x, -h * 2, x + 560, 10); d.closePath(); }, k, 9); for (let i = 0; i < 13; i++) { P(c, B(-700 + i * 116,
      -46, 10, 40, 2), '#7d5a4a', 3); P(c, O(-695 + i * 116, -62, 34, 28), i % 2 ? '#4aa06a' : '#3a8a62', 5); } };
  D.fence = (c) => { for (let i = 0; i < 17; i++) P(c, Y([[-800 + i * 100, 0], [-800 + i * 100, -74], [-786 + i * 100, -92], [-772 + i * 100, -74],
    [-772 + i * 100, 0]]), '#f3dcae', 6); for (const y of [-62, -30]) P(c, B(-800, y, 1600, 13, 3), '#e2bd88', 5); };
  Art.sets.s3 = { sky: ['#243a86', '#5a7ac0', '#e0a0b0'], stars: 34, moon: [330, 160, 32], back: [[D.field, 0, 2.8, 1700, 420, 0], [D.fence, 0, 2.15,
    1700, 110, 0]], floor: ['grass', ['#6aae56', '#549a4c']], night: '#5a559c' };
  // ผลไม้สามชนิด ต่างทั้งสีและรูป
  const F = {
    apple: (c) => { P(c, (d) => { d.beginPath(); d.moveTo(0, -24); d.bezierCurveTo(24, -46, 52, -22, 40, 10); d.bezierCurveTo(32, 38, 12, 40, 0, 32);
      d.bezierCurveTo(-12, 40, -32, 38, -40, 10); d.bezierCurveTo(-52, -22, -24, -46, 0, -24); d.closePath(); }, g(c, 0, -40, 0, 38, '#ff8a70',
        '#cf3038'), 6); },
    pear: (c) => { P(c, (d) => { d.beginPath(); d.moveTo(0, -44); d.bezierCurveTo(20, -44, 18, -14, 32, 2); d.bezierCurveTo(48, 24, 28, 42, 0, 42);
      d.bezierCurveTo(-28, 42, -48, 24, -32, 2); d.bezierCurveTo(-18, -14, -20, -44, 0, -44); d.closePath(); }, g(c, 0, -44, 0, 42, '#fff08a',
        '#e0b02c'), 6); },
    plum: (c) => { P(c, O(0, 0, 38, 38), g(c, 0, -38, 0, 38, '#b89aff', '#6a48c0'), 6); Q.curve(c, [-4, -36, 14, 0, -2, 36], 4, 'rgba(60,20,110,.3)'); }
  };
  D.fruit = (n) => (c) => { F[n](c); Q.curve(c, [0, -30, 2, -46, 10, -54], 6, '#8a5430'); P(c, (d) => { d.beginPath(); d.moveTo(6, -44);
    d.quadraticCurveTo(24, -66, 42, -52); d.quadraticCurveTo(26, -36, 6, -44); d.closePath(); }, '#5fbe5a', 4); c.fillStyle = 'rgba(255,255,255,.45)';
      O(-17, -13, 8, 11)(c); c.fill(); for (const e of [-1, 1]) { O(e * 11, 3, 3.6, 5.6)(c); c.fillStyle = I; c.fill(); } Q.curve(c, [-6, 13, 0, 19, 6,
        13], 3.4, I); };
  D.orchard = (c) => { P(c, Y([[-22, 0], [-14, -120], [-40, -170], [40, -170], [14, -120], [22, 0]]), g(c, -22, 0, 22, 0, '#c98a50', '#8a5430'), 7);
    for (const [x, y, a, b, k] of [[-70, -190, 80, 62, '#3f9a5c'], [72, -196, 82, 64, '#48a864'], [0, -250, 98, 76, '#5cc070'], [0, -178, 90, 58,
      '#6ccc7a']]) P(c, O(x, y, a, b), g(c, 0, y - b, 0, y + b, k, '#2c7a50'), 9); };
  // ตะกร้า ป้ายบอกชนิด  sign = เขียนข้อความแทน
  D.crate = (n, sign) => (c) => { P(c, O(0, -74, 76, 18), '#7d4a2c', 5); P(c, Y([[-78, -76], [78, -76], [64, 0], [-64, 0]]), g(c, 0, -76, 0, 0, '#e8b070',
    '#a8683c'), 8); for (const y of [-56, -32]) Q.line(c, [[-72 + (y + 56) * 0.2, y], [72 - (y + 56) * 0.2, y]], 5, 'rgba(110,60,30,.4)'); P(c, B(-36,
      -66, 72, 58, 9), '#fff6e2', 5); if (sign) { Art.board.text(c, sign, 0, -26, 28, '#a8583c'); return; } c.save(); c.translate(0, -34); c.scale(0.5,
        0.5); F[n](c); c.restore(); };
  D.cart = (load) => (c) => { if (load) for (const [x, y, n] of [[-42, -96, 'apple'], [0, -104, 'pear'], [40, -96, 'plum'], [-20, -124, 'plum'], [20,
    -126, 'apple']].slice(0, load.length || +load).map(([x, y, n], i) => [x, y, load[i] || n])) { c.save();
      c.translate(x, y); c.scale(0.62, 0.62); F[n](c); c.restore(); } P(c, Y([[-92, -84], [92, -84], [76, -26], [-76, -26]]),
      g(c, 0, -84, 0, -26, '#ffb070', '#cf5f3a'), 8); Q.line(c, [[-84, -56], [84, -56]], 6, 'rgba(110,30,30,.3)'); Q.line(c, [[88,
        -60], [134, -46]], 9, '#8a5430'); for (const x of [-46, 46]) { P(c, O(x, -22, 25), '#6b3f5a', 6); P(c, O(x, -22, 15), '#ffdf9e', 3); P(c, O(x,
          -22, 6), '#8a5430', 2); } };
  // ทางดิน p = จุดเรียงตามทาง w = กว้าง
  D.road = (p, w) => (c) => { const line = (k, col) => { c.lineWidth = k; c.strokeStyle = col; c.stroke(); }; c.lineCap = 'butt'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(168, 427, 944, 201); c.clip(); c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    line(w + 10, 'rgba(60,30,60,.35)'); line(w, '#f0c890'); line(w - 14, '#e2ae72'); c.setLineDash([22, 20]); line(5, '#fff3d2'); c.restore(); };
  // ไม้กั้นทาง จากเสา a ถึงเสา b  up 0 ปิด 1 ยกขึ้น  วาดทุกเฟรมจึงใช้ภาพที่เก็บไว้
  D.barrier = (c, a, b, up) => { const U = Art.board, n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1])), post = ([x, y]) => U.put(c, 'post', 60, 90, x, y,
    1, (d) => { P(d, B(-7, -30, 14, 48, 4), '#a8683c', 5); P(d, O(0, -32, 10), '#ffcf4a', 4); }); post(a); post(b); c.save(); c.translate(a[0], a[1] - 18);
    c.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]) - up * 2.5); U.put(c, 'pole' + n, n + 40, 50, n / 2, 0, 1, (d) => { P(d, B(-n / 2 - 6, -8, n + 12, 16, 8),
      '#fff6e2', 5); d.fillStyle = '#e8604a'; for (let x = 6 - n / 2; x < n / 2 - 8; x += 26) d.fillRect(x, -7, 13, 14); }); c.restore(); };
  D.stall = (c) => { for (const x of [-92, 80]) P(c, B(x, -200, 12, 200, 3), '#a8683c', 5); P(c, B(-104, -76, 208, 76, 6), g(c, 0, -76, 0, 0, '#7fc8a8',
    '#3a8a78'), 7); for (let i = 0; i < 6; i++) P(c, (d) => { d.beginPath(); d.moveTo(-114 + i * 38, -224); d.lineTo(-76 + i * 38, -224);
      d.lineTo(-76 + i * 38, -170); d.arc(-95 + i * 38, -170, 19, 0, 3.14); d.closePath(); }, i % 2 ? '#fff6e0' : '#ff7a5a', 5); };
  // ---- วิธีเล่นซ้ำ
  D.lid = (c) => { P(c, B(-37, -67, 74, 60, 9), '#fff6e2', 5); Art.board.text(c, '?', 0, -21, 46, '#c9a890'); P(c, B(-88, -96, 176, 26, 11), '#e8b070', 7);
    P(c, B(-18, -110, 36, 16, 7), '#a8683c', 5); };
  D.duck = (small) => (c) => { const k = small ? '#ffe07a' : '#fffaf0', e = small ? '#e8b83a' : '#e8d8c0', leg = '#f08a3a'; if (small) c.scale(0.62, 0.62);
    Q.line(c, [[-8, 20], [-8, 36]], 6, leg); Q.line(c, [[10, 20], [10, 36]], 6, leg); P(c, (d) => { d.beginPath(); d.moveTo(-46, -8);
      d.quadraticCurveTo(-30, 30, 8, 28); d.quadraticCurveTo(42, 24, 34, -10); d.quadraticCurveTo(0, 0, -46, -8); d.closePath(); }, k, 6);
    P(c, O(28, -26, 21), k, 5); P(c, O(-4, 8, 17, 10), e, 0); P(c, Y([[46, -30], [70, -22], [46, -16]]), leg, 3); P(c, O(33, -31, 4), I, 0); };
  // ธงบอกทาง จุด 0,0 คือโคนเสา
  D.wayFlag = (t, k) => (c) => { const w = Art.board.width(c, t, 26) + 26; Q.line(c, [[0, 0], [0, -92]], 7, '#8a5430'); P(c, B(-4, -96, w, 42, 8), k, 5);
    Art.board.text(c, t, w / 2 - 4, -65, 26); };
  // รูปที่เอามาตัดเป็นชิ้น 12 รูป วาดในกรอบกว้าง 408 สูง 272 จุด 0,0 อยู่มุมซ้ายบน  ทุกมุมต่างกัน เด็กจึงดูออกว่าชิ้นไหนอยู่ตรงไหน
  const pal = (n, s, x, y) => (c) => c.drawImage(Art.friend(n, 'awake').img, x - s / 2, y - s * 0.864, s, s);
  const thing = (f, k, x, y) => (c) => { c.save(); c.translate(x, y); c.scale(k, k); f(c); c.restore(); };
  const SKY = [['#8fd0e8', '#d8f0c8', '#7fc06a'], ['#ffc890', '#ffe9b8', '#d8a060'], ['#5a6ac0', '#c0a0e0', '#5a9a7a'], ['#8ae0d8', '#e0f8f0', '#e8cc88']];
  D.JIG = [['snail', 0, pal('snail', 280, 150, 262), thing(D.orchard, 0.62, 336, 250)], ['chick', 1, pal('chick', 270, 260, 258), thing(D.orchard, 0.6, 76,
    246)],
    ['mole', 2, pal('mole', 280, 140, 262), thing(D.door('knock', 1), 0.72, 324, 240)], ['worm', 3, pal('worm', 270, 250, 258), thing(D.fruit('apple'), 1.3,
      76, 188)],
    ['house', 1, thing(D.hut({ roof: 'red', wall: 'yellow', door: 'blue', win: 'green', chim: 'blue', fence: 'green' }), 0.78, 216, 262)],
    ['owl', 2, pal('owl', 280, 262, 262), thing(D.starDraw, 1.3, 80, 92)], ['cart', 0, thing(D.cart(5), 1.5, 184, 264), pal('snail', 120, 350, 130)],
    ['hamster', 3, pal('hamster', 280, 146, 262), thing(D.cart(3), 0.8, 316, 240)], ['crab', 3, pal('crab', 280, 214, 256)],
    ['tree', 0, thing(D.orchard, 0.88, 150, 262), pal('chick', 130, 332, 250)], ['octo', 2, pal('octo', 270, 206, 254)],
    ['car', 1, thing(D.carDraw, 3, 200, 196), pal('chick', 110, 352, 120)]].map(([name, k, ...list]) => ({ name, draw: (c) => { const [a, b, land] = SKY[k];
    c.fillStyle = g(c, 0, 0, 0, 272, a, b); c.fillRect(0, 0, 408, 272); c.fillStyle = 'rgba(255,255,255,.22)'; // แสงเป็นแฉกออกจากมุมบนซ้าย
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * 0.28 + 0.05) * 560, Math.sin(i * 0.28 + 0.05) * 560);
      c.lineTo(Math.cos(i * 0.28 + 0.19) * 560, Math.sin(i * 0.28 + 0.19) * 560); c.fill(); }
    c.fillStyle = '#fff'; for (const [x, y, r] of [[330, 40, 20], [354, 34, 26], [380, 44, 18]]) { O(x, y, r)(c); c.fill(); } c.fillStyle = land;
    c.beginPath(); c.moveTo(0, 226); c.quadraticCurveTo(130, 196, 260, 220); c.quadraticCurveTo(340, 234, 408, 206); c.lineTo(408, 272); c.lineTo(0, 272);
      c.fill();
    list.forEach((f) => f(c)); } }));
})();
