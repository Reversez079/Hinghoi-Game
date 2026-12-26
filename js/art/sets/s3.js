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
  // ตะกร้า ป้ายบอกชนิด
  D.crate = (n) => (c) => { P(c, O(0, -74, 76, 18), '#7d4a2c', 5); P(c, Y([[-78, -76], [78, -76], [64, 0], [-64, 0]]), g(c, 0, -76, 0, 0, '#e8b070',
    '#a8683c'), 8); for (const y of [-56, -32]) Q.line(c, [[-72 + (y + 56) * 0.2, y], [72 - (y + 56) * 0.2, y]], 5, 'rgba(110,60,30,.4)'); P(c, B(-36,
      -66, 72, 58, 9), '#fff6e2', 5); c.save(); c.translate(0, -34); c.scale(0.5, 0.5); F[n](c); c.restore(); };
  D.cart = (load) => (c) => { if (load) for (const [x, y, n] of [[-42, -96, 'apple'], [0, -104, 'pear'], [40, -96, 'plum'], [-20, -124, 'plum'], [20,
    -126, 'apple']].slice(0, load)) { c.save(); c.translate(x, y); c.scale(0.62, 0.62); F[n](c); c.restore(); } P(c, Y([[-92, -84], [92, -84], [76,
      -26], [-76, -26]]), g(c, 0, -84, 0, -26, '#ffb070', '#cf5f3a'), 8); Q.line(c, [[-84, -56], [84, -56]], 6, 'rgba(110,30,30,.3)'); Q.line(c, [[88,
        -60], [134, -46]], 9, '#8a5430'); for (const x of [-46, 46]) { P(c, O(x, -22, 25), '#6b3f5a', 6); P(c, O(x, -22, 15), '#ffdf9e', 3); P(c, O(x,
          -22, 6), '#8a5430', 2); } };
  D.stall = (c) => { for (const x of [-92, 80]) P(c, B(x, -200, 12, 200, 3), '#a8683c', 5); P(c, B(-104, -76, 208, 76, 6), g(c, 0, -76, 0, 0, '#7fc8a8',
    '#3a8a78'), 7); for (let i = 0; i < 6; i++) P(c, (d) => { d.beginPath(); d.moveTo(-114 + i * 38, -224); d.lineTo(-76 + i * 38, -224);
      d.lineTo(-76 + i * 38, -170); d.arc(-95 + i * 38, -170, 19, 0, 3.14); d.closePath(); }, i % 2 ? '#fff6e0' : '#ff7a5a', 5); };
})();
