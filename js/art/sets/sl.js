// ลานซ้อม: ลานหญ้าหลังโรงละคร มีเชือกแขวนโคม พิมพ์ได้หนึ่งคำ โคมสว่างหนึ่งดวง ของต้องอยู่เหนือ y 440 เพราะด้านล่างเป็นแป้นพิมพ์
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, PL = '#6b2f3c',
    FONT = "Kodchasan, 'Noto Sans Thai Looped', sans-serif";
  D.hills = (c) => { for (let i = 0; i < 6; i++) P(c, O(-760 + i * 300, 30, 230, 150 + (i % 3) * 34), g(c, 0, -170, 0, 40, i % 2 ? '#5f7fc0' : '#4d6cae',
    '#33508c'), 9); };
  D.hedge = (c) => { for (let i = 0; i < 18; i++) P(c, O(-800 + i * 94, -16, 74, 50 + (i % 3) * 10), g(c, 0, -80, 0, 20, i % 2 ? '#56a88c' : '#479680',
    '#246060'), 8); };
  Art.sets.sl = { sky: ['#2b2f78', '#5a5cb0', '#c79ad0'], stars: 30, moon: [1030, 226, 30, '#fff4cf'], back: [[D.hills, 0, 2.9, 1700, 420, 0],
    [D.hedge, 0, 2.1, 1700, 110, 0]], floor: ['grass', ['#4d8f86', '#35707a']], night: '#565aa4' };
  // เชือกแขวนโคม n ดวง ติดแล้ว on ดวง  mine(i) = ดวงของคนที่สอง (ฟ้า)
  D.lampRow = (c, on, n, mine) => {
    const at = (i) => { const u = (i + 0.5) / n; return [250 + u * 780, 122 + Math.sin(u * 3.14) * 26]; };
    Q.curve(c, [190, 104, 420, 166, 860, 166, 1090, 104], 5, '#a8683c');
    for (let i = 0; i < n; i++) { const [x, y] = at(i), lit = i < on, blue = mine && mine(i); P(c, B(x - 5, y - 4, 10, 12, 2), '#8a5430', 2);
      P(c, O(x, y + 28, 21, 23), lit ? g(c, 0, y, 0, y + 52, ...(blue ? ['#e2f8ff', '#6cc6f0'] : ['#fff6c0', '#ffb93e'])) : '#6f62a4', 5);
      if (lit) { c.fillStyle = PL; for (const e of [-7, 7]) { O(x + e, y + 26, 2.6)(c); c.fill(); } Q.curve(c, [x - 5, y + 33, x, y + 39, x + 5, y + 33], 3,
        PL); } }
  };
  // มือบอกนิ้ว side -1 ซ้าย 1 ขวา use = นิ้วที่ใช้ (0 ก้อย 1 นาง 2 กลาง 3 ชี้)
  D.FINGER = ['#f29ac0', '#8fd07a', '#ffb45a', '#79c4f2'];
  D.hand = (side, use) => (c) => { c.scale(side, 1); // วาดมือขวาแล้วพลิก
    [[-33, -52, 74], [-11, -66, 90], [11, -58, 80], [33, -38, 60]].forEach(([x, y, h], i) => { const f = 3 - i, up = f === use ? -14 : 0;
      P(c, B(x - 10, y + up, 20, h - up, 10), use === undefined || f === use ? D.FINGER[f] : '#d9c9e0', 5); });
    P(c, B(-44, 6, 88, 62, 24), '#ffe6cf', 5); c.save(); c.translate(-44, 34); c.rotate(-0.75); P(c, B(-11, -46, 22, 58, 11), '#ffe6cf', 4); c.restore(); };
  // บ้านมีธงบอกภาษา t = ก หรือ A
  D.house = (t) => (c) => { const th = t === 'ก'; P(c, B(-80, -130, 160, 130, 8), g(c, 0, -130, 0, 0, ...(th ? ['#fff0d0', '#ffc98a'] : ['#dcd6ff',
    '#a893e0'])), 8); P(c, Y([[-102, -122], [0, -208], [102, -122]]), g(c, 0, -208, 0, -122, ...(th ? ['#ff9a6a', '#cf5040'] : ['#7f78e0', '#4b44a4'])), 8);
    P(c, B(-60, -72, 46, 72, [23, 23, 0, 0]), '#8a4a3c', 4); P(c, B(10, -86, 52, 30, 6), '#5b2f3c', 3); P(c, B(16, -78, 40, 7, 3), '#fff', 0);
    P(c, B(88, -236, 9, 236, 3), '#a8683c', 4); P(c, Y([[97, -236], [184, -236], [168, -200], [184, -164], [97, -164]]), th ? '#ffcf4a' : '#79c4f2', 6);
    c.fillStyle = PL; c.font = `700 52px ${FONT}`; c.textAlign = 'center'; c.fillText(t, 134, -182); };
})();
