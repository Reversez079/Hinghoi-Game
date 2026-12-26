// ด่าน 7 ท่าเรืออินเทอร์เน็ต ฟ้าสาง: ฉาก ของ และเป้า
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52',
    CR = '#fff0d0'; Art.sets = Art.sets || {};
  D.isle = (k) => (c) => { P(c, (d) => { d.beginPath(); d.moveTo(-100, 0); d.quadraticCurveTo(-50, -58, 0, -56); d.quadraticCurveTo(56, -56, 100, 0);
    d.closePath(); }, g(c, 0, -58, 0, 0, '#ffe6b0', '#dca868'), 7); if (k === 'coco') { Q.curve(c, [0, -48, 20, -100, 6, -150], 13, '#b8763f');
      for (const a of [-2.9, -2.2, -0.9, -0.2]) { c.save(); c.translate(6, -152); c.rotate(a); P(c, (d) => { d.beginPath(); d.moveTo(0, 0);
        d.quadraticCurveTo(38, -26, 78, 8); d.quadraticCurveTo(38, 4, 0, 0); d.closePath(); }, '#4ab870', 4); c.restore(); } for (const x of [-4,
          14]) P(c, O(x, -142, 10), '#8a5430', 3); } else if (k === 'volcano') { P(c, Y([[-62, -36], [-20, -132], [20, -132], [62, -36]]), g(c, 0, -132,
            0, -36, '#a86a7a', '#6a3a5a'), 5); P(c, Y([[-20, -132], [20, -132], [12, -106], [0, -118], [-12, -100]]), '#ff8a3c', 3);
              } else for (const [x, h] of [[-38, 80], [0, 110], [38, 78]]) { c.save(); c.translate(x, -44); c.scale(0.34, 0.34); D.tree(c); c.restore(); } };
  D.far = (c) => { P(c, B(-900, -40, 1800, 60), '#4a9ac8', 0); for (const [x, k, s] of [[-470, 'coco', 1.5], [430, 'volcano', 1.7]]) { c.save();
    c.translate(x, -30); c.scale(s, s); D.isle(k)(c); c.restore(); } };
  D.wave = (c) => { for (const [y, a, b] of [[-30, '#63b8e0', '#3f8cc8'], [0, '#8ad0f0', '#4a9ad0']]) { P(c, (d) => { d.beginPath(); d.moveTo(-860, 20);
    d.lineTo(-860, y - 10); for (let x = -860; x < 860; x += 86) d.quadraticCurveTo(x + 43, y - 46, x + 86, y - 10); d.lineTo(860, 20); d.closePath();
      }, g(c, 0, y - 40, 0, 20, a, b), 7); } };
  Art.sets.s7 = { sky: ['#5a7ad0', '#f0a8b8', '#ffe0a0'], stars: 0, moon: [640, 330, 46, '#ffe9a0'], back: [[D.far, 0, 2.9, 1800, 400, 0], [D.wave, 0,
    2.2, 1800, 90, 0]], floor: ['plank', ['#d8a878', '#c08e60']], night: '#7a78b0' };
  Art.sets.s7sea = { ...Art.sets.s7, floor: ['water', ['#4a9ad0', '#6ab8e4']] };
  D.ship = (c) => { P(c, B(-7, -330, 14, 260, 3), '#a8683c', 5); P(c, Y([[-190, -78], [190, -78], [140, 0], [-140, 0]]), g(c, 0, -78, 0, 0, '#ff936a',
    '#c43c3a'), 9); P(c, B(-196, -92, 392, 18, 6), CR, 5); for (const x of [-90, 0, 90]) P(c, O(x, -44, 15), g(c, 0, -60, 0, -30, '#d8f6ff', '#7cc8ff'), 4); };
  D.booth = (c) => { P(c, B(-120, -250, 240, 250, 10), g(c, 0, -250, 0, 0, '#5fc0b8', '#23807f'), 9); P(c, B(-92, -206, 184, 104, 10), '#23405a', 4);
    P(c, B(-134, -96, 268, 20, 5), '#ffd9a0', 6); for (let i = 0; i < 7; i++) P(c, (d) => { d.beginPath(); d.moveTo(-140 + i * 40, -282);
      d.lineTo(-100 + i * 40, -282); d.lineTo(-100 + i * 40, -232); d.arc(-120 + i * 40, -232, 20, 0, 3.14); d.closePath(); },
        i % 2 ? '#fff6e0' : '#ff7a5a', 5); };
  D.parrot = (c) => { P(c, O(0, -52, 36, 48), g(c, 0, -100, 0, -4, '#ff7a6a', '#cf3a4a'), 7); P(c, O(26, -44, 15, 34), g(c, 0, -78, 0, -10, '#ffd24a',
    '#3fa8d8'), 5); P(c, Y([[-10, -8], [14, -8], [18, 26], [-2, 30]]), '#3f7ad0', 4); P(c, O(-8, -92, 30, 28), g(c, 0, -120, 0, -64, '#ff8a7a',
      '#d9434a'), 5); P(c, O(-14, -94, 13), '#fff', 3); O(-15, -94, 5, 7)(c); c.fillStyle = I; c.fill(); P(c, (d) => { d.beginPath(); d.moveTo(-32,
        -100); d.quadraticCurveTo(-58, -96, -46, -70); d.quadraticCurveTo(-38, -80, -30, -80); d.closePath(); }, '#ffcf4a', 4); for (const x of [-12,
          8]) Q.line(c, [[x, -6], [x, 4]], 5, '#f0a040'); };
  D.barrel = (c) => { P(c, B(-34, -80, 68, 80, 16), g(c, -34, 0, 34, 0, '#c98a50', '#8a5430'), 6); for (const y of [-64, -24]) P(c, B(-36, y, 72, 9, 3),
    '#ffcf7a', 3); };
})();
