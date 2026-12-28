// วิบกับวับแนวกระดาษซ้อนชั้น วัสดุเดียวกับฉาก: ไม่มีเส้นดำ แยกชั้นด้วยเงา ไล่แสงจากบนลงล่าง มีสันกระดาษ
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, P = V.piece, B = V.box2, O = V.disc, Y = V.poly;
  const DARK = '#4a2f52', CREAM = '#fff0d0';
  const g = (c, y0, y1, ...s) => { const q = c.createLinearGradient(0, y0, 0, y1); s.forEach((k, i) => q.addColorStop(i / (s.length - 1), k)); return q; };
  const PAL = {
    wib: { hood: ['#ffe07a', '#ffbe3a', '#ec8f28'], coat: ['#ff936a', '#cf4038'], boot: ['#9a4a3a', '#6b2f34'], face: ['#fff6dc', '#ffd9a4'],
      glow: ['#fffbd6', '#ffc23e'] },
    wab: { hood: ['#93d6ff', '#4a9fe8', '#2c66bd'], coat: ['#a184f6', '#6544c4'], boot: ['#4a3f94', '#2f2768'], face: ['#d6fff3', '#6fdccb'],
      glow: ['#f0fffb', '#66d9e8'] }
  };
  Art.PAPER_PAD = 1.8;
  // ตัวชี้: ปลายลูกศรคือจุดที่คลิกจริง วิบตัวเล็กเกาะท้าย  BODY = กลางตัววิบ ใช้จับว่าเด็กเอาตัวไปวางบนเป้าแทนปลาย
  Art.PAPER_TIP = { x: -0.5, y: -0.5 }; Art.PAPER_BODY = { x: 0.2, y: 0.3 };
  const ARROW = [[0, 0], [0, 50], [11.5, 39.5], [20, 59], [30, 54.5], [21.5, 36], [37, 35]];

  function face(c, x, y, mood) {
    c.lineCap = 'round';
    for (const s of [-1, 1]) {
      const e = x + s * 10.5;
      if (mood === 'happy') Q.curve(c, [e - 5, y + 3, e, y - 8, e + 5, y + 3], 3.8, DARK);
      else if (mood === 'sleep' || mood === 'blink') Q.curve(c, [e - 5, y - 1, e, y + 5, e + 5, y - 1], 3.6, DARK);
      else if (mood === 'oops') Q.line(c, [[e + s * 4.5, y - 5], [e - s * 3.5, y], [e + s * 4.5, y + 5]], 3.6, DARK);
      else { O(e, y - 1, 4.4, 7.6)(c); c.fillStyle = DARK; c.fill(); O(e - 1.3, y - 4, 1.7, 2.3)(c); c.fillStyle = '#fff'; c.fill(); }
      O(x + s * 18.5, y + 9, 4.6, 3.6)(c); c.fillStyle = 'rgba(255,120,110,.75)'; c.fill();
    }
    if (mood === 'happy') { c.beginPath(); c.arc(x, y + 7, 6.5, 0.1, 3.04); c.closePath(); c.fillStyle = '#c23b3f'; c.fill(); }
    else if (mood === 'oops') Q.line(c, [[x - 5, y + 11], [x - 2, y + 8], [x + 2, y + 11], [x + 5, y + 8]], 2.8, DARK);
    else if (mood === 'sleep') { O(x, y + 10, 2.4, 3)(c); c.fillStyle = '#c23b3f'; c.fill(); }
    else Q.curve(c, [x - 4.5, y + 8, x, y + 13, x + 4.5, y + 8], 2.8, DARK);
  }

  function draw(c, who, mood, flap) {
    const p = PAL[who], wib = who === 'wib', lift = [0, -8, -15][flap];
    for (const s of [-1, 1]) { // ปีกพับสองทบ
      P(c, Y([[s * 8, 14], [s * 50, -4 + lift], [s * 46, 20 + lift * 0.5]]), g(c, -6 + lift, 24, '#ffffff', '#dfe6fb'), 4);
      P(c, Y([[s * 8, 14], [s * 46, 20 + lift * 0.5], [s * 32, 34 + lift * 0.3]]), g(c, 12, 34, '#c9d2f2', '#a9b3e0'), 3);
    }
    // โคมก้น เรืองแสง
    c.save(); c.shadowColor = p.glow[1]; c.shadowBlur = 12; (wib ? O(25, 35, 13, 12) : B(13, 24, 24, 23, 5))(c); c.fillStyle = g(c, 22, 48, ...p.glow);
      c.fill(); c.restore();
    for (const d of [-5, 0, 5]) wib ? Q.curve(c, [25 + d, 24, 25 + d * 2, 35, 25 + d, 46], 1.3, 'rgba(210,110,20,.55)') : Q.line(c, [[15, 35 + d * 1.3],
      [35, 35 + d * 1.3]], 1.3, 'rgba(20,110,150,.5)');
    const leg = (x, r) => { c.save(); c.translate(x, 36); c.rotate(r); P(c, B(-5, -3, 10, 14, 2), p.coat[1], 2); P(c, B(-7, 8, 15, 11, [5, 6, 3, 3]),
      g(c, 8, 19, ...p.boot), 3); c.restore(); };
    leg(-8, mood === 'oops' ? 0.35 : 0.05); leg(8, mood === 'oops' ? -0.35 : -0.05);
    const arm = (x, r) => {
      c.save(); c.translate(x, 18); c.rotate(r);
      P(c, B(-5.5, -5, 11, 21, 5), g(c, -5, 16, ...p.coat), 3); P(c, B(-6, 11, 12, 4.5, 2), CREAM, 1.5); P(c, O(0, 19, 5.6), g(c, 13, 25, '#fff8e8',
        '#ffdcae'), 2); c.restore();
    };
    arm(-14, mood === 'happy' ? 2.5 : mood === 'oops' ? 1.4 : 0.35);
    // เสื้อคลุม ชายครีม กระดุมทองแบบขอบหน้าต่างในฉาก
    P(c, wib ? Y([[-13, 9], [13, 9], [20, 40], [-20, 40]]) : B(-18, 9, 36, 31, 4), g(c, 9, 40, ...p.coat), 5);
    P(c, wib ? Y([[-18.6, 34], [18.6, 34], [20, 40], [-20, 40]]) : B(-18, 34, 36, 6, 2), CREAM, 2); c.fillStyle = 'rgba(70,10,50,.14)'; c.fillRect(0,
      11, wib ? 14 : 17, 23);
    P(c, O(0, 24, 3), '#ffcf7a', 2); P(c, O(0, 31, 2.4), '#ffcf7a', 1.5);
    arm(14, mood === 'happy' ? -2.5 : mood === 'oops' ? -1.4 : -0.35);
    P(c, Y([[-15, 8], [15, 8], [11, 17], [5, 13], [0, 19], [-5, 13], [-11, 17]]), wib ? CREAM : '#ffcf7a', 3);
    for (const s of [-1, 1]) { // หนวด
      if (wib) { Q.curve(c, [s * 8, -42, s * 9, -62, s * 27, -60, s * 23, -50], 3.6, '#a8683c'); P(c, O(s * 22, -49, 5.4), g(c, -55, -44, '#fff0b0',
        '#ffb53e'), 3); }
      else { Q.line(c, [[s * 12, -44], [s * 17, -58]], 3.6, '#3c4fa0'); P(c, B(s * 18 - 5.5, -68, 11, 11, 2.5), g(c, -68, -57, '#eafff8', '#66d9e8'), 3); }
    }
    // หัวสามชั้น: ฮู้ด ขอบครีม แผ่นหน้า (วับเป็นจอเหมือนตึกจอยิ้ม)
    P(c, wib ? O(0, -18, 35, 30) : B(-34, -47, 68, 58, 12), g(c, -48, 12, ...p.hood), 6);
    c.save(); (wib ? O(0, -18, 35, 30) : B(-34, -47, 68, 58, 12))(c); c.clip(); c.fillStyle = 'rgba(255,255,255,.34)'; Y([[-40, -50], [-4, -50], [-40,
      -12]])(c); c.fill(); c.restore();
    P(c, wib ? O(0, -13, 28, 21.5) : B(-28, -37, 56, 43, 9), CREAM, 3); P(c, wib ? O(0, -12.5, 25.5, 19) : B(-25, -34, 50, 37, 7), g(c, -34, 6, ...p.face), 3);
    face(c, 0, -17, mood);
  }
  const cache = {};
  Art.paperDuo = (who, mood, size, flap, wand) => {
    const key = [who, mood, size, flap || 0, !!wand].join(), w = 100 * Art.PAPER_PAD;
    return cache[key] || (cache[key] = V.cutout(w, w, w / 2, w / 2, (c) => {
      if (!wand) { draw(c, who, mood, flap || 0); return; } const { x, y } = Art.PAPER_BODY; c.save(); c.translate(x * 100, y * 100); c.scale(0.6, 0.6);
      draw(c, who, mood, flap || 0); c.restore(); c.save(); c.translate(Art.PAPER_TIP.x * 100, Art.PAPER_TIP.y * 100); c.lineJoin = 'round'; Y(ARROW)(c);
      c.lineWidth = 9; c.strokeStyle = '#5a1f3c'; c.stroke(); c.fillStyle = g(c, 0, 50, '#ffffff', '#ffe9a0'); c.fill(); c.restore(); }, size / 100));
  };
})();
