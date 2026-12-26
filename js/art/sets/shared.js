// ของที่ใช้มากกว่าหนึ่งด่าน โหลดก่อนไฟล์ฉากของทุกด่าน
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52';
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
})();
