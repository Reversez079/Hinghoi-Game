// ด่าน 7 ท่าเรือเน็ต ฟ้าสาง: เรือ = เบราว์เซอร์ เกาะ = เว็บไซต์ ที่อยู่เกาะ = URL ประภาคาร = เว็บค้นหา
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, CR = '#fff0d0',
    PL = '#6b2f3c', FONT = "Kodchasan, 'Noto Sans Thai Looped', sans-serif";
  const text = (c, t, x, y, s, k) => { c.fillStyle = k || PL; c.font = `700 ${s}px ${FONT}`; c.textAlign = 'center'; c.fillText(t, x, y); };
  Art.sets.s7 = Art.sets.port; Art.sets.s7sea = Art.sets.sea;
  // เรือมีชื่อเบราว์เซอร์บนใบ ไอคอนวาดเองทั้งหมด ไม่ใช้โลโก้จริง
  D.browserBoat = (l1, l2, k) => (c) => { P(c, B(-6, -300, 12, 230, 3), '#a8683c', 5); P(c, (d) => { d.beginPath(); d.moveTo(-128, -286); d.lineTo(128,
    -286); d.quadraticCurveTo(146, -196, 128, -112); d.quadraticCurveTo(0, -90, -128, -112); d.quadraticCurveTo(-110, -196, -128, -286); d.closePath(); },
    g(c, 0, -286, 0, -100, '#fffdf4', '#ffe6c0'), 8);
    text(c, l1, 0, -204, 38); text(c, l2, 0, -152, 38); P(c, B(-100, -272, 200, 24, 10), k[0], 3); P(c, Y([[-150, -70], [150, -70], [108, 0], [-108, 0]]),
      g(c, 0, -70, 0, 0, ...k), 9); P(c, B(-156, -82, 312, 17, 6), CR, 5); };
  D.lighthouse = (c) => { P(c, Y([[-62, 0], [-42, -250], [42, -250], [62, 0]]), g(c, -62, 0, 62, 0, '#fffdf4', '#e8c8c0'), 9); for (const [y, a,
    b] of [[-70, 57, 51], [-168, 49, 43]]) P(c, Y([[-a, y], [-b, y - 48], [b, y - 48], [a, y]]), '#e8604a', 0); P(c, B(-56, -266, 112, 18, 5), '#8a5430',
    5); P(c, B(-34, -326, 68, 60, 8), '#fff2a0', 5); P(c, Y([[-48, -324], [0, -368], [48, -324]]), '#e8604a', 6); P(c, B(-18, -52, 36, 52, [18, 18, 0,
    0]), '#8a5430', 3); };
  D.bigIsle = (c) => { P(c, (d) => { d.beginPath(); d.moveTo(-430, 0); d.quadraticCurveTo(-330, -120, -120, -128); d.quadraticCurveTo(180, -150, 320,
    -84); d.quadraticCurveTo(400, -50, 430, 0); d.closePath(); }, g(c, 0, -140, 0, 0, '#ffe6b0', '#dca868'), 9); P(c, (d) => { d.beginPath();
    d.moveTo(-250, -92); d.quadraticCurveTo(0, -190, 260, -88); d.quadraticCurveTo(0, -60, -250, -92); d.closePath(); }, g(c, 0, -160, 0, -70, '#9ad87a',
    '#5fae58'), 5); };
  // ป้ายทางไปแต่ละหน้า ตัวหนังสือขีดเส้นใต้แบบลิงก์
  D.linkSign = (t, on) => (c) => { P(c, B(-7, 0, 14, 74, 3), '#8a5430', 4); P(c, Y([[-86, -40], [66, -40], [98, -8], [66, 24], [-86, 24]]), on ? g(c, 0,
    -40, 0, 24, '#ffe07a', '#ffb03a') : g(c, 0, -40, 0, 24, '#fffaf0', '#ffe2b4'), 7); text(c, t, -8, 3, 32, '#1f6fc0'); const w = c.measureText(t).width;
    Q.line(c, [[-8 - w / 2, 12], [-8 + w / 2, 12]], 3, '#1f6fc0'); };
})();
