// คน สัตว์ และของที่มีชื่อเป็นคำพิมพ์ได้ ใช้ในสะพานคำไทย (ต่อเป็นภาพ และคิดเอง)
// Art.story(c, คำ, x, y เท้า, ขนาด, หันซ้าย) ใช้ภาพที่เก็บไว้ เรียกทุกเฟรมได้
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52';
  const eyes = (c, y, dx) => { for (const e of [-1, 1]) { O(e * dx, y, 4.4, 6)(c); c.fillStyle = I; c.fill(); O(e * (dx + 11), y + 13, 6, 4)(c);
    c.fillStyle = 'rgba(255,120,110,.55)'; c.fill(); } }, smile = (c, y) => Q.curve(c, [-8, y, 0, y + 8, 8, y], 3.4, I);
  // ตัวละครยืน เท้าอยู่ที่ 0 สูงราว 150: [สีตัว, สีเข้ม, ส่วนหลังหัว, หน้า]
  const PAL = {
    แมว: ['#ffb86a', '#e88a3a', (c, k) => { Q.curve(c, [26, -14, 62, -10, 52, -48], 11, k); for (const e of [-1, 1]) P(c, Y([[e * 38, -104], [e * 36, -146],
      [e * 8, -124]]), k, 4); }, (c) => { eyes(c, -98, 14); P(c, O(0, -88, 5, 4), '#ff7f8a', 0); smile(c, -82);
      for (const e of [-1, 1]) for (const y of [-86, -78]) Q.line(c, [[e * 22, y], [e * 46, y + (y + 82)]], 2.6, I); }],
    หมา: ['#f0c890', '#a8683c', (c, k) => Q.curve(c, [28, -14, 52, -26, 50, -46], 10, k), (c, k) => { for (const e of [-1, 1]) P(c, O(e * 38, -88, 13, 28), k,
      4);
      eyes(c, -100, 13); P(c, O(0, -88, 8, 6), I, 0); smile(c, -80); P(c, O(0, -68, 5, 7), '#ff7f8a', 0); }],
    ลิง: ['#a8683c', '#7d4a2c', (c, k) => { Q.curve(c, [26, -12, 66, -4, 56, -44], 8, k); for (const e of [-1, 1]) { P(c, O(e * 40, -98, 15), k, 4);
      P(c, O(e * 40, -98, 8), '#ffd9a4', 0); } }, (c) => { P(c, O(0, -90, 28, 25), '#ffd9a4', 0); eyes(c, -98, 11); smile(c, -84); }],
    ช้าง: ['#a8bce0', '#7a90c0', (c, k) => { for (const e of [-1, 1]) P(c, O(e * 46, -98, 26, 32), k, 5); }, (c, k) => { eyes(c, -102, 17);
      Q.curve(c, [0, -92, 2, -58, 26, -56], 17, k); Q.curve(c, [0, -92, 2, -60, 24, -57], 12, '#a8bce0'); }],
    วัว: ['#fff6ea', '#6b4a5a', (c, k) => { for (const e of [-1, 1]) { P(c, Y([[e * 22, -120], [e * 38, -146], [e * 34, -112]]), '#ffe07a', 3);
      P(c, O(e * 46, -104, 15, 9), k, 3); } }, (c, k) => { P(c, O(-20, -110, 13, 12), k, 0); eyes(c, -102, 14); P(c, O(0, -78, 24, 14), '#ffb0b8', 0);
      for (const e of [-1, 1]) P(c, O(e * 8, -78, 3, 4), I, 0); P(c, O(12, -30, 10, 12), k, 0); }],
    ยาย: ['#b48af0', '#7d5ac8', (c) => { P(c, O(0, -136, 18, 15), '#e6e2f0', 4); P(c, O(0, -100, 44, 36), '#e6e2f0', 4); }, (c) => { eyes(c, -92, 13);
      for (const e of [-1, 1]) { O(e * 13, -92, 11)(c); c.lineWidth = 3; c.strokeStyle = '#c9702c'; c.stroke(); } Q.line(c, [[-2, -92], [2, -92]], 3,
      '#c9702c'); smile(c, -76); }, '#ffd9b4'],
    ตา: ['#5cc09a', '#2f8a6a', (c) => { for (const e of [-1, 1]) P(c, O(e * 35, -96, 13, 17), '#e6e2f0', 3); }, (c) => { eyes(c, -98, 13);
      for (const e of [-1, 1]) Q.curve(c, [0, -82, e * 10, -88, e * 20, -78], 8, '#e6e2f0'); smile(c, -74); }, '#ffd9b4']
  };
  const pal = (n) => (c) => { const [k, dark, back, face, skin] = PAL[n]; for (const e of [-1, 1]) P(c, O(e * 15, -5, 14, 8), dark, 4);
    back(c, dark); P(c, B(-32, -68, 64, 64, [28, 28, 16, 16]), g(c, 0, -68, 0, 0, k, n === 'วัว' ? '#e6d4dc' : dark), 5); for (const e of [-1, 1]) P(c, O(e * 32, -40, 9, 15),
      skin || k, 4); P(c, O(0, -94, 39, 33), skin || k, 5); face(c, dark); };
  // ของ: วาดรอบ 0,0 กว้างสูงราว 90
  const THING = {
    ดาว: D.starDraw, รถ: D.carDraw,
    กล้วย: (c) => { for (const [r, k] of [[-0.34, '#f0b83a'], [0.1, '#ffd84a'], [0.5, '#ffe68a']]) { c.save(); c.translate(0, -34); c.rotate(r); P(c, (d) => {
      d.beginPath(); d.moveTo(-8, 0); d.quadraticCurveTo(-34, 44, 6, 78); d.quadraticCurveTo(16, 78, 15, 68); d.quadraticCurveTo(-4, 40, 9, 0);
      d.closePath(); }, k, 4); c.restore(); } P(c, B(-9, -44, 20, 16, 4), '#8a5430', 3); },
    ปลา: (c) => { P(c, Y([[22, 0], [54, -26], [46, 0], [54, 26]]), '#ff8a5e', 4); P(c, O(-4, 0, 38, 26), g(c, 0, -26, 0, 26, '#ffb48c', '#f0683f'), 5);
      Q.curve(c, [-14, -18, -4, 0, -14, 18], 4, 'rgba(120,30,20,.35)'); O(-25, -6, 4.4, 6)(c); c.fillStyle = I; c.fill();
        Q.curve(c, [-36, 8, -30, 12, -26, 8], 3,
      I); },
    เรือ: (c) => { P(c, B(-3, -48, 7, 62, 2), '#8a5430', 3); P(c, Y([[8, -46], [8, 4], [42, 4]]), '#fffaf0', 4); P(c, Y([[-8, -34], [-8, 4], [-32, 4]]),
      '#ffcf4a', 4); P(c, Y([[-52, 10], [52, 10], [34, 40], [-34, 40]]), g(c, 0, 10, 0, 40, '#ff936a', '#cf4038'), 6); },
    ขนม: (c) => { P(c, B(-38, -4, 76, 40, 8), g(c, 0, -4, 0, 36, '#ffd9b4', '#e8a870'), 5); P(c, (d) => { d.beginPath(); d.moveTo(-42, 6);
      d.quadraticCurveTo(-46, -26, 0, -28); d.quadraticCurveTo(46, -26, 42, 6); for (let i = 0; i < 4; i++) d.quadraticCurveTo(32 - i * 21, 20, 21 - i * 21, 6);
      d.closePath(); }, '#ff9ab8', 4); P(c, O(0, -34, 10), '#e8304a', 3); },
    ว่าว: (c) => { Q.curve(c, [0, 34, 22, 40, 8, 52], 4, '#6b2f3c'); P(c, Y([[0, -50], [36, -10], [0, 36], [-36, -10]]), '#5cc8d8', 5);
      P(c, Y([[0, -50], [36, -10], [0, -10]]), '#ffcf4a', 0); P(c, Y([[0, 36], [-36, -10], [0, -10]]), '#ff8a5e', 0); },
    ไข่: (c) => { P(c, O(0, 4, 28, 36), g(c, 0, -32, 0, 40, '#fffdf4', '#f0d8b8'), 6); for (const [x, y] of [[-10, -8], [10, 4], [-4, 20]]) P(c, O(x, y, 5, 4),
      '#ffcf8a', 0); },
    บ้าน: (c) => { P(c, B(-34, -12, 68, 50, 4), g(c, 0, -12, 0, 38, '#fff0d0', '#ffc98a'), 5); P(c, Y([[-48, -8], [0, -48], [48, -8]]), '#e8604a', 5);
      P(c, B(-10, 8, 20, 30, [10, 10, 0, 0]), '#8a4a3c', 3); P(c, B(16, 2, 12, 12, 2), '#8fdcff', 2); },
    ต้นไม้: (c) => { P(c, B(-8, 8, 16, 34, 3), '#a8683c', 4); for (const [x, y, r] of [[-20, 0, 24], [20, 0, 24], [0, -22, 28]]) P(c, O(x, y, r),
      g(c, 0, y - r, 0, y + r, '#7fdc8a', '#3f9a5c'), 5); },
    ดอกไม้: (c) => { c.scale(0.62, 0.62); c.translate(0, -20); D.bloom(1, 1)(c); }
  };
  const FRIEND = { ไก่: 'chick', หนอน: 'worm' }, cut = {};
  Art.stories = [...Object.keys(PAL), ...Object.keys(THING), ...Object.keys(FRIEND)];
  const make = (w) => cut[w] || (cut[w] = V.cutout(200, 200, 100, 180, (c) => { if (PAL[w]) pal(w)(c); else if (THING[w]) { c.translate(0, -52); THING[w](c); }
    else c.drawImage(Art.friend(FRIEND[w], 'awake').img, -88, -152, 176, 176); }, 2));
  Art.story = (c, w, x, y, s, flip) => { const a = make(w); if (V.draft) return; const m = a.img; c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); c.drawImage(m, -100, -180, 200, 200);
    c.restore(); };
})();
