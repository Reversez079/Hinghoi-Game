// ของที่ใช้มากกว่าหนึ่งด่าน โหลดก่อนไฟล์ฉากของทุกด่าน
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52',
    CR = '#fff0d0'; Art.sets = Art.sets || {};
  // ดอกไม้หน้าเดียว ตูม = ยังไม่ทำ บาน = ทำแล้ว
  const PET = [['#ff9fc0', '#d8487e'], ['#ffd86a', '#e8952a'], ['#cdb0ff', '#8459d6'], ['#8fd8ff', '#3a8fd0']];
  D.bloom = (on, k) => (c) => {
    P(c, B(-5, 20, 10, 74, 3), '#3fa563', 4); P(c, Y([[0, 84], [36, 56], [6, 52]]), '#74d07a', 4); P(c, Y([[0, 88], [-34, 64], [-6, 58]]), '#49b268',
      4); const [a, b] = PET[k % 4];
    if (on) { for (let i = 0; i < 8; i++) P(c, O(Math.cos(i * 0.785) * 34, Math.sin(i * 0.785) * 34, 22), g(c, 0, -56, 0, 56, a, b), 5); P(c, O(0, 0,
      26), g(c, 0, -26, 0, 26, '#fff8dc', '#ffe0a0'), 5); for (const e of [-1, 1]) { O(e * 9, -3, 3.2, 5)(c); c.fillStyle = I; c.fill();
        } c.beginPath(); c.arc(0, 5, 5, 0.1, 3); c.closePath(); c.fillStyle = '#c23b3f'; c.fill(); return; }
    P(c, Y([[-26, 26], [-32, -16], [-15, 0], [0, -34], [15, 0], [32, -16], [26, 26]]), g(c, 0, -34, 0, 30, a, b), 6); P(c, (d) => { d.beginPath();
      d.ellipse(0, 24, 30, 16, 0, 0, 3.15); d.closePath(); }, '#3fa563', 4); for (const e of [-1, 1]) Q.curve(c, [e * 10 - 5, 10, e * 10, 15,
        e * 10 + 5, 10], 3.4, I);
  };
  // รูปที่เด็กวาดหรือลากมาใช้: แมว รถ ดาว
  D.catDraw = (c) => { P(c, O(0, 6, 40, 34), '#ffb86a', 4); for (const e of [-1, 1]) { P(c, Y([[e * 36, -8], [e * 34, -42], [e * 10, -24]]), '#ffb86a',
    3); O(e * 14, 2, 4, 6)(c); c.fillStyle = I; c.fill(); for (const y of [12, 20]) Q.line(c, [[e * 22, y], [e * 46, y + (y - 16)]], 3, I); } P(c, O(0,
      13, 6, 4), '#ff7f8a', 0); Q.curve(c, [-8, 18, 0, 26, 8, 18], 3.4, I); };
  D.carDraw = (c) => { P(c, B(-44, -8, 88, 30, 9), '#ff7a5a', 4); P(c, B(-24, -32, 46, 28, [12, 12, 0, 0]), '#7cc8ff', 3); for (const x of [-24,
    24]) P(c, O(x, 22, 12), I, 3); }; D.starDraw = (c) => { const p = []; for (let i = 0; i < 10; i++) { const q = i % 2 ? 20 : 42;
      p.push([Math.sin(i * 0.628) * q, -Math.cos(i * 0.628) * q]); } P(c, Y(p), '#ffcf4a', 4); };
  // เนินและเมืองกลางวัน ใช้เป็นฉากหลังได้หลายด่าน
  D.hills = (c, k) => { const K = k || ['#3a5a9a', '#2c4684']; for (const [x, w, h, j] of [[-520, 420, 210, 1], [80, 520, 250, 0], [560, 380, 190, 1],
    [-220, 400, 160, 0]]) P(c, (d) => { d.beginPath(); d.moveTo(x - w, 10); d.quadraticCurveTo(x - w * 0.4, -h, x, -h); d.quadraticCurveTo(x + w * 0.4,
      -h, x + w, 10); d.closePath(); }, g(c, 0, -h, 0, 0, K[j], K[1]), 10); };
  D.home = D.house; D.knoll = D.hills; // sl.js ใช้ชื่อ house กับ hills ซ้ำและทับของเดิม ไปรษณีย์ใช้สองชื่อนี้แทน
  D.dayTown = (c) => { const r = Q.rng(9), K = ['#ffb48c', '#8fd8c8', '#ffd98a', '#c8b0f0', '#9fd0f8']; for (const [n, y0] of [[0, 60], [1, 0]]) {
    let x = -780 + n * 40; while (x < 760) { const w = 84 + r() * 60, h = 110 + r() * 150 + y0; P(c, B(x, -h, w, h + 8, r() > 0.5 ? [30, 30, 0, 0] : 5),
      K[Math.floor(r() * 5)], 9); if (r() > 0.45) P(c, Y([[x - 8, -h], [x + w / 2, -h - 44], [x + w + 8, -h]]), '#e8604a', 5); for (let y = 26 - h;
        y < -24; y += 36) for (let q = x + 14; q < x + w - 22; q += 30) { c.fillStyle = r() > 0.3 ? '#fff6d0' : '#fffdf4'; B(q, y, 16, 20, 3)(c);
          c.fill(); } x += w + 5; } } };
  // ทะเลและท่าเรือ ใช้ในด่าน 7 และ 8
  D.isle = (k) => (c) => { P(c, (d) => { d.beginPath(); d.moveTo(-100, 0); d.quadraticCurveTo(-50, -58, 0, -56); d.quadraticCurveTo(56, -56, 100, 0);
    d.closePath(); }, g(c, 0, -58, 0, 0, '#ffe6b0', '#dca868'), 7); if (k === 'coco') { Q.curve(c, [0, -48, 20, -100, 6, -150], 13, '#b8763f');
      for (const a of [-2.9, -2.2, -0.9, -0.2]) { c.save(); c.translate(6, -152); c.rotate(a); P(c, (d) => { d.beginPath(); d.moveTo(0, 0);
        d.quadraticCurveTo(38, -26, 78, 8); d.quadraticCurveTo(38, 4, 0, 0); d.closePath(); }, '#4ab870', 4); c.restore(); } for (const x of [-4,
          14]) P(c, O(x, -142, 10), '#8a5430', 3); } else if (k === 'volcano') { P(c, Y([[-62, -36], [-20, -132], [20, -132], [62, -36]]), g(c, 0, -132,
            0, -36, '#a86a7a', '#6a3a5a'), 5); P(c, Y([[-20, -132], [20, -132], [12, -106], [0, -118], [-12, -100]]), '#ff8a3c', 3);
              } else for (const [x, h] of [[-38, 80], [0, 110], [38, 78]]) { c.save(); c.translate(x, -44); c.scale(0.34, 0.34); D.tree(c); c.restore(); } };
  D.far = (c) => { P(c, B(-900, -40, 1800, 60), '#4a9ac8', 0); for (const [x, k, s] of [[-470, 'coco', 1.5], [430, 'volcano', 1.7]]) { c.save();
    c.translate(x, -30); c.scale(s, s); D.isle(k)(c); c.restore(); } };
  D.wave = (c) => { for (const [y, a, b] of [[-30, '#63b8e0', '#3f8cc8'], [0, '#8ad0f0', '#4a9ad0']]) { P(c, (d) => { d.beginPath(); d.moveTo(-860, 20);
    d.lineTo(-860, y - 10); for (let x = -860; x < 860; x += 86) d.quadraticCurveTo(x + 43, y - 46, x + 86, y - 10); d.lineTo(860, 20); d.closePath();
      }, g(c, 0, y - 40, 0, 20, a, b), 7); } };
  Art.sets.port = { sky: ['#5a7ad0', '#f0a8b8', '#ffe0a0'], stars: 0, moon: [640, 330, 46, '#ffe9a0'], back: [[D.far, 0, 2.9, 1800, 400, 0], [D.wave, 0,
    2.2, 1800, 90, 0]], floor: ['plank', ['#d8a878', '#c08e60']], night: '#7a78b0' };
  Art.sets.sea = { ...Art.sets.port, floor: ['water', ['#4a9ad0', '#6ab8e4']] };
  D.ship = (c) => { P(c, B(-7, -330, 14, 260, 3), '#a8683c', 5); P(c, Y([[-190, -78], [190, -78], [140, 0], [-140, 0]]), g(c, 0, -78, 0, 0, '#ff936a',
    '#c43c3a'), 9); P(c, B(-196, -92, 392, 18, 6), CR, 5); for (const x of [-90, 0, 90]) P(c, O(x, -44, 15), g(c, 0, -60, 0, -30, '#d8f6ff', '#7cc8ff'), 4); };
})();
