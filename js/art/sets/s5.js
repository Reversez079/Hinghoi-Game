// ด่าน 5 หอหน้าต่าง ตีสี่: ฉาก ของ และเป้า
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, CR = '#fff0d0',
    PL = '#6b2f3c', FONT = "Kodchasan, 'Noto Sans Thai Looped', sans-serif"; Art.sets = Art.sets || {};
  Art.sets.s5 = { sky: ['#2f3f9e', '#8a6ac8', '#f0a0a8'], stars: 24, back: [[D.town, 0, 2.9, 1540, 360, 40]], wall: ['#5a4a9e', '#8a78cc'], hole: [-150,
    -520, 300, 230], trim: '#ffcf7a', roof: '#2a2064', floor: ['tile', ['#c8b8f0', '#8a78c8']], night: '#5650a0' };
  // หน้าต่างกระดาษ ปุ่มสามปุ่มเรียงเหมือน Windows hot: 0 ย่อ 1 ขยาย 2 ปิด 3 แถบบน   จุด 0,0 อยู่กลางหน้าต่าง
  D.pwin = (t, w, h, k, fn, hot) => (c) => {
    const x = -w / 2, y = -h / 2; P(c, B(x - 7, y - 7, w + 14, h + 14, 20), CR, 12); P(c, B(x, y, w, h, 14), g(c, 0, y, 0, y + h, '#fffaf0', '#ffe6c4'),
      3); c.save(); B(x, y + 48, w, h - 48, [0, 0, 14, 14])(c); c.clip(); c.translate(0, 24); if (fn) fn(c, w, h - 48); c.restore();
    P(c, B(x, y, w, 50, [14, 14, 0, 0]), hot === 3 ? g(c, 0, y, 0, y + 50, '#ffe07a', '#ffa62e') : g(c, 0, y, 0, y + 50, ...k), 5);
      c.fillStyle = hot === 3 ? PL : '#fff8e6'; c.font = `700 26px ${FONT}`; c.textAlign = 'left'; c.fillText(t, x + 18, y + 34);
    for (let i = 0; i < 3; i++) { const u = x + w - 128 + i * 42, q = i === hot; P(c, B(u, y + 8, 35, 34, 8), q ? '#d9493d' : 'rgba(255,248,230,.92)',
      q ? 5 : 2); const z = q ? '#fff' : PL; if (i === 0) Q.line(c, [[u + 10, y + 27], [u + 25, y + 27]], 4, z); else if (i === 1) { c.lineWidth = 3.4;
        c.strokeStyle = z; c.strokeRect(u + 11, y + 18, 13, 13); } else { Q.line(c, [[u + 11, y + 18], [u + 24, y + 32]], 4, z); Q.line(c, [[u + 24,
          y + 18], [u + 11, y + 32]], 4, z); } }
  };
  D.stairs = (c) => { for (let i = 5; i >= 0; i--) P(c, B(-150, -44 * (i + 1), 300 - i * 50, 46, 4), g(c, 0, -44 * (i + 1), 0, -44 * i, '#ffd9a0',
    '#c98a58'), 6); P(c, B(-150, -330, 100, 68, [40, 40, 0, 0]), '#ffc45a', 4); };
  D.appIcon = (k, fn) => (c) => { P(c, B(-46, -46, 92, 92, 22), CR, 8); P(c, B(-38, -38, 76, 76, 17), g(c, 0, -38, 0, 38, ...k), 3); if (fn) fn(c); };
  D.roomIn = (k) => (c, w, h) => { c.fillStyle = g(c, 0, -h / 2, 0, h / 2, ...k); c.fillRect(-w / 2, -h / 2, w, h); c.fillStyle = '#c98a58';
    c.fillRect(-w / 2, h / 2 - 40, w, 40); P(c, B(-w / 2 + 24, -h / 2 + 22, 64, 58, 6), '#fff0d0', 4); c.fillStyle = '#ffd86a'; B(-w / 2 + 31,
      -h / 2 + 29, 50, 44, 3)(c); c.fill(); };
})();
