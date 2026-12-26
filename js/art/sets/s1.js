// ด่าน 1 สวนมืด เที่ยงคืน: ฉาก ของ และเป้า
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52';
    Art.sets = Art.sets || {};
  D.hedge = (c) => { for (let i = 0; i < 15; i++) P(c, O(-770 + i * 110, -30 - (i % 3) * 14, 84, 66), g(c, 0, -110, 0, 10,
    i % 2 ? '#3f9a62' : '#348a5c', '#1c5a4a'), 9); for (let i = 0; i < 26; i++) { O(-760 + i * 61, -40 - ((i * 37) % 50), 7)(c);
      c.fillStyle = ['#ff9fb8', '#ffe07a', '#d8c4ff'][i % 3]; c.fill(); } };
  Art.sets.s1 = { sky: ['#1b1e63', '#4a3f9a', '#a35bb0'], stars: 70, moon: [890, 150, 34], back: [[D.hills, 0, 2.9, 1700, 300, 0], [D.hedge, 0, 2.15,
    1700, 170, 0]], floor: ['grass', ['#4a9a5e', '#3a8452']], night: '#474a9c' };
  // ไข่: crack 0-3 รอยร้าวตามเวลาที่หยุดนิ่ง ring 0-1
  D.egg = (crack, ring) => (c) => {
    if (ring) { c.lineWidth = 11; c.strokeStyle = 'rgba(255,255,255,.25)'; O(0, 0, 84)(c); c.stroke(); c.beginPath(); c.arc(0, 0, 84, -1.57,
      -1.57 + ring * 6.283); c.strokeStyle = '#ffcf4a'; c.stroke(); }
    P(c, (d) => { d.beginPath(); d.ellipse(0, 8, 42, 50, 0, 0, 7); }, g(c, 0, -42, 0, 58, '#fffdf4', '#ffe9c8', '#e0b9a8'), 7); for (const [x, y,
      r] of [[-18, 24, 7], [16, 32, 5], [22, -8, 6], [-8, -26, 5]]) { O(x, y, r)(c); c.fillStyle = 'rgba(255,160,120,.6)'; c.fill(); }
    if (crack) Q.line(c, [[-40, 0], [-24, -9], [-13, 5], [0, -8], [12, 6], [24, -7], [40, 2]].slice(0, 3 + crack * 2), 4, '#8a5430');
      if (!crack) for (const e of [-1, 1]) Q.curve(c, [e * 12 - 5, 2, e * 12, 7, e * 12 + 5, 2], 3.4, I);
  };
  D.nest = (c) => { for (let i = 0; i < 3; i++) P(c, O(0, -14 - i * 5, 66 - i * 5, 19), i % 2 ? '#c98a50' : '#a8683c', 5); for (let i = 0; i < 16;
    i++) Q.line(c, [[-62 + i * 8, -10 - (i % 3) * 7], [-50 + i * 8, -20 - (i % 4) * 4]], 3, i % 2 ? '#e8b878' : '#7d4a2c'); };
  D.mush = (c) => { P(c, B(-13, -40, 26, 40, 9), '#fff0d0', 5); P(c, (d) => { d.beginPath(); d.arc(0, -36, 40, 3.14, 0); d.closePath(); }, g(c, 0, -76,
    0, -36, '#ff8a6a', '#d0443f'), 6); for (const [x, y, r] of [[-18, -48, 7], [6, -60, 8], [22, -44, 5]]) P(c, O(x, y, r), '#fff6e2', 2); };
  // ผีเสื้อ: หลับ = ละเมอบิน ปีกม่วงหม่น ตื่น = ปีกสีสด k = สี w = ปีกกางแค่ไหน (0.3-1)
  const WING = [['#ffb0cc', '#e2558c'], ['#ffe07a', '#f0932a'], ['#a8e4ff', '#3a93dc'], ['#b8f0b0', '#3fa870']];
  D.fly = (on, k, w) => (c) => {
    const [a, b] = on ? WING[k % 4] : ['#d9c4d8', '#94779f'];
    for (const e of [-1, 1]) { c.save(); c.scale(e * (w || 1), 1);
      P(c, (d) => { d.beginPath(); d.moveTo(4, 8); d.bezierCurveTo(16, 6, 50, 14, 44, 36); d.bezierCurveTo(38, 56, 10, 46, 4, 16); d.closePath(); },
        g(c, 0, 8, 0, 48, b, a), 5);
      P(c, (d) => { d.beginPath(); d.moveTo(4, 10); d.bezierCurveTo(4, -28, 34, -56, 54, -42); d.bezierCurveTo(72, -28, 52, 14, 4, 14); d.closePath(); },
        g(c, 0, -46, 0, 14, a, b), 6);
      P(c, O(41, -24, 9), on ? '#fff6d8' : '#b9a0bd', 2); P(c, O(29, 32, 6), on ? '#fff6d8' : '#b9a0bd', 2); c.restore();
      Q.curve(c, [e * 5, -26, e * 8, -46, e * 20, -48], 4, I); O(e * 21, -48, 4.5)(c); c.fillStyle = on ? '#ffcf4a' : '#a58aa8'; c.fill(); }
    P(c, B(-9, -4, 18, 46, 9), on ? '#a8683c' : '#80586e', 4); P(c, O(0, -14, 19, 17), on ? '#fff0c8' : '#ead6dc', 5);
    for (const e of [-1, 1]) { if (on) { O(e * 7, -15, 2.8, 4.4)(c); c.fillStyle = I; c.fill(); }
    else Q.curve(c, [e * 7 - 4, -15, e * 7, -11, e * 7 + 4, -15], 3, I); }
    if (on) { c.beginPath(); c.arc(0, -9, 4.2, 0.1, 3); c.closePath(); c.fillStyle = '#c23b3f'; c.fill(); }
  };
})();
