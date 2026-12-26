// ด่าน 8 วันเมืองตื่น พระอาทิตย์ขึ้น: ฉาก ของ และเป้า
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly;
    Art.sets = Art.sets || {};
  D.dayTown = (c) => { const r = Q.rng(9), K = ['#ffb48c', '#8fd8c8', '#ffd98a', '#c8b0f0', '#9fd0f8']; for (const [n, y0] of [[0, 60], [1, 0]]) {
    let x = -780 + n * 40; while (x < 760) { const w = 84 + r() * 60, h = 110 + r() * 150 + y0; P(c, B(x, -h, w, h + 8, r() > 0.5 ? [30, 30, 0, 0] : 5),
      K[Math.floor(r() * 5)], 9); if (r() > 0.45) P(c, Y([[x - 8, -h], [x + w / 2, -h - 44], [x + w + 8, -h]]), '#e8604a', 5); for (let y = 26 - h;
        y < -24; y += 36) for (let q = x + 14; q < x + w - 22; q += 30) { c.fillStyle = r() > 0.3 ? '#fff6d0' : '#fffdf4'; B(q, y, 16, 20, 3)(c);
          c.fill(); } x += w + 5; } } };
  D.rays = (c) => { for (let i = 0; i < 18; i++) { c.save(); c.rotate(-3.05 + i * 0.172); c.fillStyle = '#fff0be'; Y([[90, -10], [900, -46], [900, 46],
    [90, 10]])(c); c.fill(); c.restore(); } P(c, O(0, 0, 96), g(c, 0, -96, 0, 96, '#fff6b0', '#ffc24a'), 14); for (const e of [-1, 1]) Q.curve(c,
      [e * 34 - 12, -26, e * 34, -44, e * 34 + 12, -26], 7, '#a85a2c'); Q.curve(c, [-22, -12, 0, 8, 22, -12], 7, '#a85a2c'); };
  Art.sets.s8 = { sky: ['#6ab0f0', '#ffd0a8', '#ffe8a8'], back: [[(c) => { c.translate(0, -210); D.rays(c); }, 0, 3.2, 1900, 1000, 0], [D.dayTown, 0,
    2.5, 1600, 420, 0]], floor: ['tile', ['#ffe6b8', '#e8a878']], night: '#8a80b0' };
  // ป้ายแนะนำตัวที่เด็กทำเอง
  D.poster = (c) => { P(c, B(-150, -112, 300, 224, 14), '#a8683c', 10); P(c, B(-142, -104, 284, 208, 10), g(c, 0, -104, 0, 104, '#fffdf4', '#ffeec8'),
    3); c.fillStyle = '#c9502c'; c.font = "700 40px Kodchasan, 'Noto Sans Thai Looped'"; c.textAlign = 'center'; c.fillText('ฉันชื่อ ส้ม', 0, -50);
      c.fillStyle = '#6b2f3c'; c.font = "700 29px Kodchasan, 'Noto Sans Thai Looped'"; c.fillText('ชอบแมว', -56, 8); c.fillStyle = '#2f7a9a';
        c.font = "700 36px 'Noto Sans Thai Looped'"; c.fillText('HELLO', -56, 66); c.save(); c.translate(76, 36); c.scale(1.15, 1.15); D.catDraw(c);
          c.restore(); };
})();
