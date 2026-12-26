// ด่าน 8 อ่าวปลาหมึก แสงแรก: ฉาก ของ และเป้า
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52',
    CR = '#fff0d0'; Art.sets = Art.sets || {};
  Art.sets.s8 = { ...Art.sets.port, sky: ['#5a9ae0', '#ffc0b0', '#fff0b8'] }; Art.sets.s8bay = { ...Art.sets.sea, sky: ['#5a9ae0', '#ffc0b0', '#fff0b8'] };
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
