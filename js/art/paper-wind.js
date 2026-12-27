// ของที่วับใช้ในโหมดสองคน: เมฆเป่าลม เส้นลม และร่ม
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, P = V.piece, O = V.disc;
  D.windCloud = (c, e) => { c.scale(e, 1); [[-34, 8, 30], [0, -12, 38], [30, 6, 32]].forEach(([a, d, r]) => P(c, O(a, d, r), '#e8ecff', 6)); // e = 1 เป่าไปขวา
    P(c, V.box2(-60, 4, 118, 34, 17), '#e8ecff', 0); for (const a of [2, 26]) Q.curve(c, [a - 6, -8, a, -15, a + 6, -8], 4, '#4a2f52');
    P(c, O(48, 14, 9), '#c9708a', 0); };
  D.brolly = (c, e) => { c.rotate(e * 1.05); Q.line(c, [[0, 0], [0, 78]], 7, '#a8683c'); P(c, (d) => { d.beginPath(); d.arc(0, 8, 66, 3.14, 6.28);
    d.quadraticCurveTo(44, -8, 22, 8); d.quadraticCurveTo(0, -8, -22, 8); d.quadraticCurveTo(-44, -8, -66, 8); d.closePath(); },
  D.grad(c, 0, -58, 0, 8, '#a8e4ff', '#4a9fe8'), 7); };
  // เส้นลม far = ลมไปถึงไหน (โดนร่มแล้วสั้น)
  D.gust = (c, x, y, e, far, t) => { c.save(); c.lineCap = 'round'; for (let i = 0; i < 6; i++) { const u = (t * 0.5 + i * 0.37) % 1, a = x + e * u * far,
    v = y + ((i * 67) % 260), k = Math.min(60, far * 0.4); c.globalAlpha = Math.sin(u * 3.14) * 0.75; Q.curve(c, [a, v, a + k * e, v - 18, a + k * 1.7 * e,
    v + 14, a + k * 2.6 * e, v - 4], 6, '#ebf2ff'); } c.restore(); };
})();
