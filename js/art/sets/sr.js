// เล่นซ้ำและ 1-2 คน: ใช้ฉากด่าน 1 และ 3 รูปย่อของวิธีเล่น 6 แบบ
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly;
  Art.sets = Art.sets || {}; Art.sets.sr = Art.sets.s1;
  const lamp = (c, x, y, s, on) => { c.save(); c.translate(x, y); c.scale(s, s); D.lamp(c, on); c.restore(); };
  // รูปย่อกว้างราว 200 สูง 150 จุด 0,0 อยู่กลาง
  D.way = {
    order: (c) => { P(c, B(-62, -70, 124, 140, 10), '#fffaf0', 6); P(c, B(-24, -80, 48, 22, 7), '#e8604a', 4);
      ['apple', 'pear', 'plum'].forEach((n, i) => { c.save(); c.translate(-32, -32 + i * 38); c.scale(0.36, 0.36); D.fruit(n)(c); c.restore();
        Q.line(c, [[-6, -30 + i * 38], [42, -30 + i * 38]], 6, i ? '#d8b8a0' : '#3fa563'); }); },
    memo: (c) => { [[-66, 1], [0, 1], [66, 0]].forEach(([x, on], i) => { lamp(c, x, 8, 0.5, on); P(c, O(x, -58, 17), '#ffcf4a', 4); c.fillStyle = '#6b2f3c';
      c.font = '700 24px Kodchasan'; c.textAlign = 'center'; c.fillText(String(i + 1), x, -49); }); },
    pic: (c) => { const L = [[-70, 10], [-20, -40], [40, -30], [70, 10], [40, 48], [-20, 50], [-70, 10]]; Q.line(c, L.slice(0, 5), 7, '#ffb93e');
      c.save(); c.setLineDash([8, 8]); Q.line(c, L.slice(4), 5, '#c9a890'); c.restore();
      L.slice(0, 6).forEach(([x, y], i) => P(c, O(x, y, 13), i < 5 ? '#ffe07a' : '#fff', 4)); },
    move: (c) => { for (const x of [-64, -34]) { c.globalAlpha = x < -50 ? 0.25 : 0.5; lamp(c, x, 6, 0.6, 1); } c.globalAlpha = 1; lamp(c, 20, 6, 0.72, 1);
      Q.curve(c, [-70, 62, 10, 78, 78, 58], 6, '#e8604a'); P(c, Y([[70, 46], [92, 54], [74, 72]]), '#e8604a', 3); },
    dark: (c) => { P(c, B(-90, -66, 180, 132, 14), '#2a1f58', 5); P(c, O(8, 0, 46), '#ffe9a0', 0); c.save(); c.translate(8, 6); c.scale(0.6, 0.6); D.egg(0)(c);
      c.restore(); },
    make: (c) => { P(c, B(-76, -58, 152, 116, 10), '#fffdf6', 6); c.save(); c.translate(-22, 8); c.scale(0.8, 0.8); D.catDraw(c); c.restore();
      c.save(); c.translate(48, 10); c.rotate(0.6); P(c, B(-9, -62, 18, 74, 4), '#5cc8d8', 5); P(c, Y([[-9, 12], [9, 12], [0, 32]]), '#ffd9a0', 4);
        c.restore(); }
  };
})();
