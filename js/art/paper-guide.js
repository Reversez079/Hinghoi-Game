// ตัวชี้เป้าของโรงละครกระดาษ: ป้ายกระดาษ ไฟนำทาง และเศษกระดาษโปรย ทำจากวัสดุเดียวกับฉาก
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, P = V.piece, B = V.box2, Y = V.poly, O = V.disc, grad = Art.paperProps.grad;
  const G = (Art.paperGuide = {}), cache = {}, W = 156, H = 76;
  const sign = (side, down) => (c) => { // หางป้ายชี้ไปทางเป้า
    const t = { left: [[W / 2 - 4, -15], [W / 2 + 20, 0], [W / 2 - 4, 15]], right: [[-W / 2 + 4, -15], [-W / 2 - 20, 0], [-W / 2 + 4, 15]] }[side];
    P(c, Y(t), grad(c, 0, -15, 0, 15, '#ffc45a', '#e2882c'), 5); P(c, B(-W / 2, -H / 2, W, H, 16), grad(c, 0, -H / 2, 0, H / 2, '#ffd27a', '#e2882c'), 6);
    P(c, B(-W / 2 + 7, -H / 2 + 7, W - 14, H - 14, 11), grad(c, 0, -H / 2, 0, H / 2, '#fffaf0', '#ffe6bd'), 3);
    c.save(); c.translate(-41, 1); Q.curve(c, [0, -22, 1, -32, 9, -29], 3.4, '#a8683c'); P(c, B(-16, -23, 32, 46, 16), grad(c, 0, -23, 0, 23, '#ffffff',
      '#dccbe4'), 5);
    const btn = (d) => { d.beginPath(); d.moveTo(-1.5, -23); d.arcTo(-16, -23, -16, -7, 15); d.lineTo(-16, -2); d.lineTo(-1.5, -2); d.closePath(); };
    P(c, btn, down ? '#d9493d' : grad(c, 0, -23, 0, -2, '#ffa078', '#e8604a'), down ? 0 : 5); Q.line(c, [[1, -22], [1, -3]], 1.6,
      'rgba(110,60,110,.4)'); Q.line(c, [[-15, 0], [15, 0]], 1.6, 'rgba(110,60,110,.4)'); c.restore();
    c.fillStyle = '#6b2f3c'; c.font = "700 31px Kodchasan, 'Noto Sans Thai Looped', sans-serif"; c.textAlign = 'left'; c.fillText('คลิก', -12, 12);
  };
  G.bubble = (c, x, y, r, side, t) => {
    const down = t % 1 < 0.4, key = side + down, s = cache[key] || (cache[key] = V.cutout(250, 140, 125, 70, sign(side, down), 1));
    const d = r + 34 + W / 2 + Math.abs(Math.sin(t * 2.6)) * 9; V.paste(c, s, x + (side === 'left' ? -d : d), y, 250, 140, 7);
  };
  G.ring = () => {}; // ใช้ไฟสปอตไลต์ในฉากแทนวงแหวน
  G.trail = (c, a, b, stop, t) => { // แสงหิ่งห้อยดวงเล็กลอยไปหาเป้า
    const L = Math.hypot(b.x - a.x, b.y - a.y), n = Math.floor((L - stop) / 36); c.save(); c.globalCompositeOperation = 'screen';
    for (let i = 0; i < n; i++) { const u = ((i + 0.6 + ((t * 1.5) % 1)) * 36) / L; if (u * L > L - stop) continue;
      const q = 17 + Math.sin(t * 6 + i) * 3, w = Math.sin(u * 9 + t * 2) * 6; c.drawImage(G.spark, a.x + (b.x - a.x) * u - q,
        a.y + (b.y - a.y) * u - q + w, q * 2, q * 2); }
    c.restore();
  };
  { const [v, c] = Q.canvas(64, 64), g = c.createRadialGradient(32, 32, 0, 32, 32, 32); [[0, '#fffbe0'], [0.26, '#ffe38a'], [0.45,
    'rgba(255,180,70,.45)'], [1, 'rgba(255,150,40,0)']].forEach(([s, k]) => g.addColorStop(s, k)); c.fillStyle = g; c.fillRect(0, 0, 64, 64); G.spark = v; }
  G.burst = (c, x, y, r, age) => { // กระดาษสี
    const K = ['#ffcf4a', '#ff8a5e', '#7fdc9a', '#7cc8ff', '#fff0d0']; c.save(); c.globalAlpha = Math.min(1, 2 - age * 2);
    for (let i = 0; i < 16; i++) { const a = i * 0.393, d = r + 8 + age * (60 + (i % 3) * 22); c.save(); c.translate(x + Math.cos(a) * d,
      y + Math.sin(a) * d + age * age * 60); c.rotate(a + age * 7); c.scale(1, Math.cos(age * 11 + i)); c.fillStyle = K[i % 5]; c.fillRect(-7, -5, 14,
        10); c.restore(); }
    c.restore();
  };
  // แสงที่ปลายลูกศร on = ปลายอยู่บนเป้าแล้ว
  G.dot = (c, x, y, on) => { const r = on ? 46 : 24; c.save(); c.globalCompositeOperation = 'screen'; c.drawImage(G.spark, x - r, y - r, r * 2, r * 2);
    c.restore(); };
})();
