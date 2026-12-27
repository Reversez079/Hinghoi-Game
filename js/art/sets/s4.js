// ด่าน 4 ป่าตัวอักษร ตีสาม: ฉาก ของ และเป้า ของต้องอยู่เหนือ y 440 เพราะด้านล่างเป็นแป้นพิมพ์
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52',
    CR = '#fff0d0', PL = '#6b2f3c', FONT = "Kodchasan, 'Noto Sans Thai Looped', sans-serif"; Art.sets = Art.sets || {};
  D.woods = (c) => { for (let i = 0; i < 14; i++) { const x = -760 + i * 117, h = 330 + ((i * 53) % 90); P(c, B(x - 16, -h, 32, h, 4),
    i % 2 ? '#2a5a6a' : '#23506a', 6); P(c, O(x, -h, 96, 82), g(c, 0, -h - 80, 0, -h + 80, '#3f8f84', '#215a66'), 9); } };
  D.bush = (c) => { for (let i = 0; i < 18; i++) P(c, O(-800 + i * 94, -20, 72, 58 + (i % 3) * 12), g(c, 0, -90, 0, 20, i % 2 ? '#4aa87a' : '#3b9670',
    '#1d5f58'), 8); };
  Art.sets.s4 = { sky: ['#14304e', '#1f6a72', '#7cc0a0'], stars: 24, moon: [640, 158, 34, '#eafff0'], back: [[D.woods, 0, 2.9, 1700, 520, 0], [D.bush,
    0, 2.15, 1700, 120, 0]], floor: ['grass', ['#3d8a68', '#2f7560']], night: '#4a5a98' };
  Art.sets.s4cave = { sky: ['#2a1a50', '#3a2468'], back: [], wall: ['#4a3a7c', '#6a5298'], brick: 1, trim: '#b79aff', roof: '#1d1440', floor: ['stone',
    ['#6a5a98', '#3a2c68']], night: '#4a4296' };
  // แผ่นตัวอักษร st: done ทำแล้ว, now ตัวนี้, wait รอ, bad ตัวผิด
  // t เป็นข้อความ หรือรายการ [ข้อความ, สี] ที่วาดทับกันจากชิ้นเต็มไปหาพยัญชนะ สระและวรรณยุกต์จึงอยู่ถูกที่และมีสีของตัวเองได้
  const MARK = /^[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/; // สระบนล่างและวรรณยุกต์ ถ้าอยู่ลำพังต้องมีวงกลมประรอง
  Art.lone = (ch) => (MARK.test(ch) ? '◌' + ch : ch); Art.joins = (ch) => MARK.test(ch) || ch === 'ำ'; // เกาะพยัญชนะตัวหน้า
  // ขนาดและเส้นบรรทัดของทั้งคำ ทุกแผ่นจึงเสมอกัน: มีสองชั้นบน (ที่ น้ำ) ย่อลง มีตัวบนเลื่อนลง มีสระล่างเลื่อนขึ้น
  Art.fit = (w) => { const up = /[ัิีึื่้๊๋็์ำ]/.test(w), low = /[ฺุู]/.test(w);
    return [/[ิีึืั][่้๊๋์]|[่้๊๋]ำ/.test(w) ? 50 : up || low ? 58 : 62, up ? (low ? 14 : 22) : low ? 8 : 16]; };
  D.tile = (t, st, fit) => (c) => { const k = { done: ['#d2f59a', '#74c05a'], now: ['#fff6c8', '#ffb93e'], wait: ['#cdbcd8', '#94809f'], bad: ['#ffd9c8',
    '#f0906a'] }[st]; P(c, B(-48, -50, 96, 104, 16), st === 'now' ? '#c9702c' : '#7c6488', 7); P(c, B(-48, -54, 96, 98, 16), g(c, 0, -54, 0, 44, ...k),
      3); const list = typeof t === 'string' ? [[Art.lone(t), PL]] : t, full = list.length ? list[0][0] : '';
    const [px, y] = fit || Art.fit(full); c.font = `700 ${px}px ${FONT}`;
    c.textAlign = 'left'; const x = -c.measureText(full).width / 2; list.forEach(([s, col]) => { c.fillStyle = col; c.fillText(s, x, y); });
    if (t === ' ') Q.line(c, [[-24, 2], [-24, 20], [24, 20], [24, 2]], 7, st === 'now' ? '#c2361f' : PL); // เว้นวรรค
    if (t === '\n') { Q.line(c, [[24, -26], [24, 4], [-22, 4]], 9, PL); Q.line(c, [[-6, -14], [-24, 4], [-6, 22]], 9, PL); } }; // Enter
  D.stump = (c) => { P(c, Y([[-54, 0], [-42, -50], [42, -50], [54, 0]]), g(c, -54, 0, 54, 0, '#b8763f', '#7d4a2c'), 6); P(c, O(0, -50, 43, 13),
    '#f0c890', 4); c.lineWidth = 3; c.strokeStyle = '#c98a50'; O(0, -50, 25, 7)(c); c.stroke(); };
  // ประตูสองภาษา ซ้ายกลางวัน ก ขวากลางคืน A
  D.gate = (c) => { P(c, B(-190, -330, 380, 330, [190, 190, 0, 0]), CR, 10); for (const e of [-1, 1]) { c.save(); c.beginPath();
    c.rect(e < 0 ? -176 : 4, -330, 172, 330); c.clip(); P(c, B(-176, -316, 352, 316, [176, 176, 0, 0]), e < 0 ? g(c, 0, -316, 0, 0, '#8fdcff',
      '#ffe9a8') : g(c, 0, -316, 0, 0, '#2a2f8e', '#8a5ac8'), 3); c.restore(); }
    P(c, O(-92, -222, 30), '#ffcf4a', 6); P(c, O(94, -222, 28), '#fff0b4', 6); O(106, -232, 24)(c); c.fillStyle = '#3f3a9a'; c.fill();
      c.font = `700 118px ${FONT}`; c.textAlign = 'center'; for (const [t, x, k] of [['ก', -90, '#c9502c'], ['A', 92, '#ffe9a0']]) {
        c.shadowColor = 'rgba(30,8,50,.4)'; c.shadowBlur = 7; c.shadowOffsetY = 4; c.fillStyle = k; c.fillText(t, x, -78);
          c.shadowColor = 'transparent'; } P(c, B(-7, -322, 14, 322, 2), '#d99a5c', 5); P(c, O(-20, -30, 8), '#ffcf4a', 3); P(c, O(20, -30, 8),
            '#ffcf4a', 3); };
  D.capsTower = (c, big, small) => { P(c, B(-92, -372, 184, 372, 10), g(c, -92, 0, 92, 0, '#ffb48c', '#cf5a4a'), 9); P(c, Y([[-112, -362], [0, -448], [112,
    -362]]),
    g(c, 0, -448, 0, -362, '#8f7cf0', '#5a46b8'), 8); P(c, O(0, -398, 20), '#3fdc6a', 8); for (const y of [-330, -196]) { P(c, B(-72, y, 144, 118, 12),
      CR, 5); P(c, B(-62, y + 10, 124, 98, 8), g(c, 0, y, 0, y + 118, '#ffe9a0', '#ffc45a'), 2); } P(c, B(-32, -68, 64, 68, [32, 32, 0, 0]), '#7d3a4a',
        4); c.fillStyle = PL; c.font = `700 86px ${FONT}`; c.textAlign = 'center'; c.fillText(big === undefined ? 'A' : big, 0, -242);
        c.fillText(small === undefined ? 'a' : small, 0, -118); };
  D.safe = (c) => { P(c, B(-130, -270, 260, 260, 20), g(c, 0, -270, 0, -10, '#a8b8d8', '#5a6a98'), 10); P(c, B(-112, -252, 224, 224, 14), g(c, 0, -252,
    0, -28, '#c8d4ec', '#7a8ab8'), 5); for (const x of [-96, 70]) P(c, B(x, -12, 28, 14, 3), '#3f4a78', 4); P(c, B(-88, -232, 176, 66, 10), '#23305a',
      4); P(c, O(0, -100, 48), '#e6ecf5', 6); for (let i = 0; i < 4; i++) { c.save(); c.translate(0, -100); c.rotate(i * 1.57); P(c, B(-6, -54, 12, 40,
        5), '#ffcf4a', 4); c.restore(); } P(c, O(0, -100, 16), '#e8952a', 3); };
  D.crystal = (k) => (c) => { for (const [x, h, w] of [[-30, 70, 18], [26, 90, 22], [0, 130, 26]]) P(c, Y([[x - w, 0], [x - w * 0.8, -h * 0.7], [x, -h],
    [x + w * 0.8, -h * 0.7], [x + w, 0]]), g(c, x - w, 0, x + w, 0, ...(k || ['#b8f0ff', '#5aa0e0'])), 6); };
  D.gemBlue = D.crystal(); D.gemPink = D.crystal(['#ffc8f0', '#c05ab0']); D.gemGreen = D.crystal(['#d2ffb8', '#5ab07a']);
  D.post = (c) => { P(c, B(-14, -150, 28, 150, 4), '#a8683c', 6); P(c, O(0, -154, 20), '#ffcf4a', 5); };
})();
