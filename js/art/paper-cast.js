// เพื่อนประจำด่าน ด่านละตัว: Art.friend(name, mood) คืนชิ้นกระดาษ 220x220 เท้าอยู่ที่ (110, 190) ท่า: awake sleep
(function () {
  const Art = window.Art, V = Art.view, Q = Art.paper, g = Art.paperProps.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52', CR = '#fff0d0';
  const face = (c, x, y, s, m, k) => { // หน้าแบบเดียวกันทั้งเรื่อง
    for (const e of [-1, 1]) {
      if (m === 'sleep') Q.curve(c, [x + e * 12 * s - 6 * s, y, x + e * 12 * s, y + 6 * s, x + e * 12 * s + 6 * s, y], 3.4 * s, I);
      else { O(x + e * 12 * s, y, 4 * s, 6.4 * s)(c); c.fillStyle = I; c.fill(); O(x + e * 12 * s - 1.4 * s, y - 2.4 * s, 1.6 * s, 2.2 * s)(c);
        c.fillStyle = '#fff'; c.fill(); }
      O(x + e * 21 * s, y + 8 * s, 5 * s, 3.6 * s)(c); c.fillStyle = 'rgba(240,90,90,.5)'; c.fill();
    }
    if (k) return; c.beginPath(); if (m === 'sleep') { c.arc(x, y + 12 * s, 2.6 * s, 0, 7); c.lineWidth = 2.6 * s; c.strokeStyle = I; c.stroke();
      } else { c.arc(x, y + 7 * s, 6 * s, 0.15, 3); c.closePath(); c.fillStyle = '#c23b3f'; c.fill(); }
  };
  const foot = (c, k) => { for (const e of [-1, 1]) P(c, B(e * 15 - 11, -9, 22, 11, 5), k, 4); };
  const CAST = {
    chick: (c, m) => { // จุด ลูกเจี๊ยบเปลือกไข่
      foot(c, '#ff9a4a'); P(c, O(0, -46, 42, 42), g(c, 0, -88, 0, -4, '#fff2a0', '#ffc13a'), 7); for (const e of [-1, 1]) P(c, O(e * 41, -40, 11, 18),
        g(c, 0, -60, 0, -20, '#ffe07a', '#f0a02c'), 5);
      P(c, Y([[-43, -34], [-28, -22], [-14, -36], [0, -22], [14, -36], [28, -22], [43, -34], [34, -8], [14, 1], [-14, 1], [-34, -8]]), g(c, 0, -36, 0,
        0, '#ffffff', '#d9cce6'), 5); face(c, 0, -58, 1, m, 1); P(c, Y([[-8, -48], [8, -48], [0, -38]]), '#ff8a3c', 3); P(c, Y([[-10, -84], [-4, -104],
          [3, -88], [12, -100], [10, -82]]), '#ffb53e', 3);
    },
    mole: (c, m) => { // ต๊อก ตุ่นช่าง
      foot(c, '#5b3a4e'); P(c, B(-42, -84, 84, 82, [40, 40, 26, 26]), g(c, 0, -84, 0, 0, '#9a7488', '#6b4a66'), 7); P(c, B(-26, -42, 52, 38, 12), g(c,
        0, -42, 0, 0, '#f0a24a', '#d0703a'), 5); P(c, B(-13, -32, 26, 16, 5), CR, 3);
      P(c, O(0, -56, 17, 12), '#f3c9b8', 4); P(c, O(0, -62, 8, 6), '#ff7f8a', 3); face(c, 0, -70, 0.9, m, 1); P(c, B(-44, -98, 88, 13, 6), '#e8a52c',
        5); P(c, B(-34, -120, 68, 26, [30, 30, 0, 0]), g(c, 0, -120, 0, -94, '#ffe07a', '#f0a52c'), 5); P(c, O(0, -106, 9), '#fffbe0', 3);
      c.save(); c.translate(50, -34); c.rotate(0.5); P(c, B(-4, -40, 8, 52, 3), '#b8763f', 4); P(c, B(-19, -54, 38, 20, 5), g(c, 0, -54, 0, -34,
        '#e6ecf5', '#8f9ab5'), 5); c.restore();
    },
    snail: (c, m) => { // อืด หอยทากลากรถ
      P(c, (d) => { d.beginPath(); d.moveTo(-74, 0); d.quadraticCurveTo(-84, -14, -60, -18); d.lineTo(16, -20); d.quadraticCurveTo(28, -20, 30, -62);
        d.quadraticCurveTo(34, -90, 60, -88); d.quadraticCurveTo(86, -84, 80, -54); d.quadraticCurveTo(76, -8, 56, 0); d.closePath(); }, g(c, 0, -88, 0,
          0, '#ffd9a8', '#e09a6a'), 7);
      P(c, O(-18, -52, 44, 42), g(c, 0, -94, 0, -10, '#ff9a7a', '#c9484e'), 7); P(c, O(-18, -50, 30, 28), g(c, 0, -80, 0, -22, '#ffe2b0', '#eaa25e'),
        4); P(c, O(-18, -48, 16, 15), g(c, 0, -64, 0, -32, '#ff9a7a', '#c9484e'), 4);
      for (const x of [48, 70]) { Q.line(c, [[x, -84], [x + 3, -108]], 6, '#e8ab7c'); P(c, O(x + 3, -110, 7), '#ffd9a8', 3); } face(c, 58, -66, 0.72, m);
    },
    worm: (c, m) => { // แบ็ก หนอนกินตัวผิด
      for (let i = 0; i < 4; i++) P(c, O(-62 + i * 30, -20 - (i % 2) * 12, 22, 20), g(c, 0, -52, 0, 0, i % 2 ? '#a8e070' : '#c8f08a',
        i % 2 ? '#5fae4a' : '#7cc25a'), 5); P(c, O(54, -46, 34, 34), g(c, 0, -80, 0, -12, '#d2f59a', '#74c05a'), 7);
      for (const e of [-1, 1]) { Q.line(c, [[54 + e * 12, -76], [54 + e * 18, -94]], 5, '#5fae4a'); P(c, O(54 + e * 18, -96, 6), '#ffcf4a', 3);
        } face(c, 54, -50, 0.95, m); for (const e of [-1, 1]) { c.lineWidth = 3; c.strokeStyle = '#8a5430'; O(54 + e * 12, -50, 11)(c); c.stroke();
          } Q.line(c, [[51, -50], [57, -50]], 3, '#8a5430');
    },
    owl: (c, m) => { // ฮูก นกฮูกเฝ้าหอ
      foot(c, '#ffb53e'); P(c, B(-44, -98, 88, 96, [44, 44, 36, 36]), g(c, 0, -98, 0, 0, '#8f7cf0', '#5a46b8'), 7); for (const e of [-1, 1]) { P(c,
        Y([[e * 40, -88], [e * 44, -122], [e * 14, -98]]), '#7a66e0', 4); P(c, O(e * 42, -44, 12, 30), g(c, 0, -74, 0, -14, '#7a66e0', '#46349a'), 5); }
      P(c, O(0, -34, 26, 28), '#d9ccff', 4); for (const e of [-1, 1]) P(c, O(e * 17, -68, 18), CR, 5); for (const e of [-1, 1]) {
        if (m === 'sleep') Q.curve(c, [e * 17 - 8, -68, e * 17, -60, e * 17 + 8, -68], 4, I); else { O(e * 17, -67, 7, 9)(c); c.fillStyle = I; c.fill();
          O(e * 17 - 2, -71, 2.6)(c); c.fillStyle = '#fff'; c.fill(); } } P(c, Y([[-7, -58], [7, -58], [0, -46]]), '#ffb53e', 3); for (let i = 0; i < 3;
            i++) Q.curve(c, [-14 + i * 10, -30, -9 + i * 10, -24, -4 + i * 10, -30], 3, '#9a86e8');
    },
    hamster: (c, m) => { // ตุ้ย แฮมสเตอร์เก็บของ
      foot(c, '#f0a08a'); for (const e of [-1, 1]) { P(c, O(e * 30, -90, 14), '#e8a45e', 5); P(c, O(e * 30, -90, 7), '#ffc0b0', 0); } P(c, O(0, -48, 50,
        47), g(c, 0, -96, 0, 0, '#ffd08a', '#e0924a'), 7); P(c, O(0, -34, 34, 32), CR, 4);
      for (const e of [-1, 1]) P(c, O(e * 31, -52, 21, 18), g(c, 0, -70, 0, -34, '#fff6e2', '#ffdcb8'), 4); face(c, 0, -66, 1, m); P(c, B(-16, -34, 32,
        26, 4), g(c, 0, -34, 0, -8, '#6fc0f0', '#3a84c8'), 5); P(c, B(-8, -34, 16, 10, 2), '#eef4fa', 2); for (const e of [-1, 1]) P(c, O(e * 20, -22,
          8), '#ffd08a', 4);
    },
    crab: (c, m) => { // ก้าม กัปตันปู
      for (const e of [-1, 1]) { for (let i = 0; i < 2; i++) Q.line(c, [[e * (28 + i * 14), -22], [e * (46 + i * 14), -12], [e * (50 + i * 14), 0]], 8,
        '#d0504a'); Q.line(c, [[e * 42, -40], [e * 66, -62]], 11, '#e06055'); P(c, O(e * 72, -78, 20, 18), g(c, 0, -96, 0, -60, '#ff9a80', '#d9463e'),
          6); P(c, Y([[e * 72, -80], [e * 60, -102], [e * 82, -102]]), '#7a3050', 0); }
      P(c, O(0, -38, 56, 36), g(c, 0, -74, 0, -2, '#ff9a80', '#d9463e'), 7); face(c, 0, -46, 1.1, m); P(c, B(-34, -86, 68, 13, 5), '#2f4a8a', 4); P(c,
        B(-28, -110, 56, 28, [16, 16, 4, 4]), g(c, 0, -110, 0, -82, '#ffffff', '#cfd8ea'), 5); P(c, O(0, -95, 9), '#ffcf4a', 3);
    }
  };
  CAST.octo = (c, m) => { // หนวด ปลาหมึกถือธงหลายผืน
    for (let i = 0; i < 6; i++) { const x = -45 + i * 18, e = i < 3 ? -1 : 1; Q.curve(c, [x, -30, x + e * 10, -6, x + e * (20 - Math.abs(i - 2.5) * 2),
      -4], 17, i % 2 ? '#e87aa8' : '#d8649a'); }
    for (const e of [-1, 1]) { Q.curve(c, [e * 34, -44, e * 70, -40, e * 66, -78], 13, '#e87aa8'); Q.line(c, [[e * 66, -74], [e * 66, -116]], 4,
      '#a8683c'); P(c, Y([[e * 66, -116], [e * 98, -106], [e * 66, -94]]), e < 0 ? '#ffcf4a' : '#5cc8d8', 4); }
    P(c, (d) => { d.beginPath(); d.moveTo(-48, -26); d.bezierCurveTo(-66, -128, 66, -128, 48, -26); d.quadraticCurveTo(0, -10, -48, -26); d.closePath();
      }, g(c, 0, -106, 0, -18, '#ffa8cc', '#d8649a'), 7);
    for (const [x, y, r] of [[-22, -84, 6], [16, -90, 8], [30, -72, 5]]) { O(x, y, r)(c); c.fillStyle = 'rgba(255,255,255,.4)'; c.fill(); } face(c, 0,
      -52, 1.15, m);
  };
  const cache = {};
  Art.friend = (name, mood) => cache[name + mood] || (cache[name + mood] = V.cutout(220, 220, 110, 190, (c) => CAST[name](c,
    mood === 'sleep' ? 'sleep' : 'awake'), 2));
  Art.FRIENDS = Object.keys(CAST);
})();
