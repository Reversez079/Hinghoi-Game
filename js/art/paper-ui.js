// ชิ้นส่วนหน้าจอของโรงละครกระดาษ: ชื่อเกมตัวอักษรแขวน ไอคอน โปสเตอร์ด่าน และเมาส์สอนมุมจอ
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, g = D.grad;
  const U = (Art.paperUI = {}), PLUM = '#6b2f3c', CREAM = '#fff0d0';
  U.FONT = "Kodchasan, 'Noto Sans Thai Looped', sans-serif";
  const cv = (w, h, k) => { const [v, c] = Q.canvas(w * k, h * k); c.scale(k, k); return [v, c]; };

  // ลายเนื้อกระดาษสำหรับ CSS
  U.grain = () => { const [v, c] = Q.canvas(220, 220); c.fillStyle = 'rgba(255,255,255,.004)'; c.fillRect(0, 0, 220, 220); Q.texture(c, 220, 220);
    const [w, d] = Q.canvas(220, 220), r = Q.rng(9);
    for (let i = 0; i < 700; i++) { const x = r() * 220, y = r() * 220, a = r() * 6.3, l = 2 + r() * 7; Q.line(d, [[x, y], [x + Math.cos(a) * l,
      y + Math.sin(a) * l]], 0.8, r() > 0.5 ? 'rgba(255,255,255,.4)' : 'rgba(120,60,40,.1)'); } return w.toDataURL(); };

  // ชื่อเกม: ตัดเป็นตัวอักษรภาพทีละตัว แขวนเชือก สีเปลี่ยนตามคำให้เด็กแยกคำออก แผ่นรองสีเข้มทำให้อ่านชัด
  U.title = (words, size, w, h) => {
    const [v, c] = cv(w, h, 2), seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('th', { granularity: 'grapheme' }) : null, r = Q.rng(21), parts = [];
    c.font = `700 ${size}px ${U.FONT}`;
    words.forEach(([t, col], i) => {
      (seg ? [...seg.segment(t)].map((q) => q.segment) : [t]).forEach((q) => parts.push({ q, col, w: c.measureText(q).width }));
      if (i < words.length - 1) parts.push({ gap: size * 0.16 });
    });
    let x = (w - parts.reduce((n, p) => n + (p.gap || p.w + size * 0.05), 0)) / 2; const base = h - size * 0.46, all = [];
    parts.forEach((p, i) => { if (p.gap) { x += p.gap; return; } p.x = x + p.w / 2; p.y = base + (i % 2 ? 1 : -1) * size * 0.03;
      p.a = (r() - 0.5) * 0.07; x += p.w + size * 0.05; all.push(p); });
    all.forEach((p, i) => { if (i % 2 === 0) for (const e of [-1, 1]) Q.line(c, [[p.x + e * p.w * 0.2, 0], [p.x + e * p.w * 0.2, p.y - size * 0.5]], 3,
      '#d9a878'); });
    c.textAlign = 'center'; c.lineJoin = 'round';
    const layer = (dy, wide, col, blur) => all.forEach((p) => {
      c.save(); c.translate(p.x, p.y + dy); c.rotate(p.a); if (blur) { c.shadowColor = 'rgba(12,4,40,.75)'; c.shadowBlur = blur; c.shadowOffsetY = blur / 2; }
      c.fillStyle = c.strokeStyle = typeof col === 'string' ? col : g(c, 0, -size * 0.85, 0, size * 0.2, ...p.col);
      if (wide) { c.lineWidth = size * wide; c.strokeText(p.q, 0, 0); } c.fillText(p.q, 0, 0); c.restore();
    });
    layer(size * 0.07, 0.24, '#a8683c', 26); layer(0, 0.24, '#ffcf7a'); layer(0, 0.185, '#5a1f3c'); layer(size * 0.035, 0.045, '#2f0c26', 4); layer(0,
      0.045, null);
    return v;
  };

  const ICON = {
    home: (c, k) => { P(c, Y([[-25, -1], [0, -25], [25, -1], [18, 4], [18, 24], [-18, 24], [-18, 4]]), k, 3); c.clearRect(-6, 6, 12, 18); },
    full: (c, k) => { c.lineWidth = 7; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = k; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      c.beginPath(); c.moveTo(x * 21, y * 9); c.lineTo(x * 21, y * 21); c.lineTo(x * 9, y * 21); c.stroke(); } },
    small: (c, k) => { c.lineWidth = 7; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = k; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      c.beginPath(); c.moveTo(x * 8, y * 22); c.lineTo(x * 8, y * 8); c.lineTo(x * 22, y * 8); c.stroke(); } },
    map: (c, k) => { for (const [x, y] of [[-22, -22], [3, -22], [-22, 3], [3, 3]]) P(c, B(x, y, 19, 19, 4), k, 3); },
    gear: (c, k) => { const p = []; for (let i = 0; i < 32; i++) { const a = (i / 32) * 6.283, q = i % 4 < 2 ? 25 : 18; p.push([Math.cos(a) * q,
      Math.sin(a) * q]); } P(c, Y(p), k, 3); c.globalCompositeOperation = 'destination-out'; O(0, 0, 8)(c); c.fill(); },
    pause: (c, k) => { for (const x of [-18, 5]) P(c, B(x, -21, 13, 42, 4), k, 3); },
    play: (c, k) => { P(c, (d) => { d.lineJoin = 'round'; Y([[-13, -22], [23, 0], [-13, 22]])(d); }, k, 3); },
    again: (c, k) => { c.lineWidth = 8.5; c.strokeStyle = k; c.beginPath(); c.arc(0, 1, 17, -0.9, 4.1); c.stroke(); Y([[-1, -29], [-1, -4], [-20,
      -15]])(c); c.fillStyle = k; c.fill(); },
    keys: (c, k) => { P(c, B(-27, -17, 54, 36, 7), k, 3); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 4;
      i++) c.fillRect(-20 + i * 11, -9, 7, 7); c.fillRect(-13, 5, 26, 7); },
    sound: (c, k) => { P(c, Y([[-24, -8], [-13, -8], [1, -21], [1, 21], [-13, 8], [-24, 8]]), k, 3); c.lineWidth = 5; c.strokeStyle = k;
      for (const q of [10, 19]) { c.beginPath(); c.arc(4, 0, q, -0.8, 0.8); c.stroke(); } },
    mute: (c, k) => { P(c, Y([[-24, -8], [-13, -8], [1, -21], [1, 21], [-13, 8], [-24, 8]]), k, 3); Q.line(c, [[10, -9], [25, 9]], 5.5, k); Q.line(c,
      [[25, -9], [10, 9]], 5.5, k); }
  };
  U.icon = (name, px, col) => { const [v, c] = cv(px, px, 2); c.scale(px / 64, px / 64); c.translate(32, 32); c.lineCap = 'round'; ICON[name](c,
    col || PLUM); return v; };
  U.star = (on, px) => { const [v, c] = cv(px, px, 2); c.scale(px / 100, px / 100); c.translate(50, 53); const p = (q) => { const a = [];
    for (let i = 0; i < 10; i++) { const e = i % 2 ? q * 0.52 : q; a.push([Math.sin(i * 0.628) * e, -Math.cos(i * 0.628) * e]); } return a; };
      c.lineJoin = 'round'; P(c, Y(p(46)), on ? '#e08a28' : '#d8bda4', 6); P(c, Y(p(36)), on ? g(c, 0, -36, 0, 30, '#fff3b0', '#ffc23e') : '#efdcc4',
        3); return v; };

  // เมาส์สอนมุมจอ ปุ่มซ้ายยุบตามที่เด็กกดจริง
  const mice = {};
  U.mouse = (c, x, y, down) => {
    const s = mice[down] || (mice[down] = V.cutout(130, 170, 65, 95, (d) => {
      Q.curve(d, [0, -56, 2, -92, 40, -70, 34, -92], 7, '#8a5430'); P(d, B(-40, -58, 80, 116, 40), g(d, 0, -58, 0, 58, '#ffffff', '#cdbbd8'), 8);
      const b = (e) => (q) => { q.beginPath(); q.moveTo(e * 2, -56); q.arcTo(e * 38, -56, e * 38, -18, 36); q.lineTo(e * 38, -6); q.lineTo(e * 2, -6);
        q.closePath(); };
      P(d, b(-1), down ? '#d9493d' : g(d, 0, -56, 0, -6, '#ffb48c', '#ee6f52'), down ? 0 : 7); P(d, b(1), g(d, 0, -56, 0, -6, '#ffffff', '#e4d6ea'), 5);
        P(d, B(-6, -44, 12, 26, 6), g(d, 0, -44, 0, -18, '#8d7ab8', '#5f4c96'), 3);
    }, 1)); V.paste(c, s, x, y + (down ? 3 : 0), 130, 170, 7);
  };

  // โปสเตอร์ 8 ด่าน 250x150 จุด 0,0 อยู่กลางพื้น
  const key = (c, x, y, t, k, s) => { P(c, B(x - 22 * s, y - 40 * s, 44 * s, 44 * s, 9 * s), '#a8683c', 5); P(c, B(x - 22 * s, y - 45 * s, 44 * s,
    42 * s, 9 * s), k, 3); c.fillStyle = PLUM; c.font = `700 ${27 * s}px ${U.FONT}`; c.textAlign = 'center'; c.fillText(t, x, y - 14 * s); };
  const use = (c, n, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); D[n](c, true); c.restore(); };
  const win = (c, x, y, w, h, k) => { P(c, B(x, y, w, h, 7), CREAM, 7); P(c, B(x, y, w, 17, [7, 7, 0, 0]), k, 0); c.fillStyle = '#fff';
    for (const i of [0, 1, 2]) { O(x + w - 11 - i * 12, y + 8.5, 3.4)(c); c.fill(); } };
  const folder = (c, x, y, s, k) => { c.save(); c.translate(x, y); c.scale(s, s); P(c, B(-34, -54, 30, 16, 5), k[1], 3); P(c, B(-34, -46, 68, 46, 6),
    k[1], 5); P(c, B(-26, -52, 48, 30, 3), '#fff', 3); P(c, B(-36, -36, 72, 38, 6), k[0], 5); c.restore(); };
  const SKY = [['#2d2a80', '#a050a8'], ['#31508e', '#7fb6c8'], ['#5c8fd0', '#ffd9a0'], ['#1f5668', '#5fae8c'], ['#4a3aa0', '#d88ac0'], ['#8a4a50',
    '#ffb87a'], ['#23407e', '#7cc0dc'], ['#5a2f8e', '#ff9a72'], ['#3f5aa8', '#f6b8a0']];
  const ART = [
    (c) => { use(c, 'tree', -84, 0, 0.42); use(c, 'flowers', 82, 0, 0.6); use(c, 'lamp', 0, -58, 0.95); },
    (c) => { use(c, 'house', -20, 0, 0.42); c.save(); c.translate(84, -34); c.rotate(-0.6); P(c, B(-5, -10, 10, 52, 3), '#c98a50', 4); P(c, B(-26, -28,
      52, 24, 5), g(c, 0, -28, 0, -4, '#d6dbea', '#8f9ab5'), 5); c.restore(); },
    (c) => { P(c, B(-66, -60, 16, 60, 3), '#a8683c', 4); P(c, O(-58, -80, 54, 42), g(c, 0, -120, 0, -40, '#8fdc7a', '#3f9a5c'), 7); for (const [x,
      y] of [[-84, -84], [-48, -98], [-30, -68], [-64, -58]]) P(c, O(x, y, 11), g(c, 0, y - 11, 0, y + 11, '#ff9a7a', '#d9433d'), 4); P(c, Y([[24, -42],
        [104, -42], [92, 0], [36, 0]]), g(c, 0, -42, 0, 0, '#e0aa66', '#a8683c'), 6); for (const x of [44, 64, 84]) P(c, O(x, -46, 11), g(c, 0, -57, 0,
          -35, '#ff9a7a', '#d9433d'), 4); },
    (c) => { use(c, 'tree', -92, -4, 0.44); use(c, 'tree', 94, -4, 0.4); key(c, -34, 0, 'ก', '#ffe07a', 1.15); key(c, 26, 0, 'A', '#9fe3d6', 1.15);
      key(c, -4, -50, 'ฟ', '#ffb9a0', 1); },
    (c) => { c.translate(0, -18); win(c, -92, -104, 96, 66, '#4a9fe8'); win(c, 6, -84, 90, 60, '#ff8a5e'); win(c, -52, -58, 104, 60, '#7fbf6a');
      c.save(); c.translate(0,
      -18); for (const s of [-1, 1]) Q.curve(c, [s * 15 - 6, 0, s * 15, -9, s * 15 + 6, 0], 4, PLUM); c.restore(); },
    (c) => { P(c, B(-108, -58, 216, 8, 2), '#a8683c', 5); folder(c, -66, -60, 0.95, ['#ffd45e', '#e09a2c']); folder(c, 14, -60, 0.95, ['#8fd0ff',
      '#4a8fd0']); folder(c, -30, 0, 1, ['#ff9a7a', '#d9583d']); folder(c, 60, 0, 1, ['#a8e08a', '#5fae5a']); },
    (c) => { P(c, O(74, -98, 17), '#fff0b4', 6); for (const [y, k] of [[-26, '#5fb4e0'], [-10, '#3f8cc8']]) { c.beginPath(); c.moveTo(-130, 10);
      for (let i = 0; i < 9; i++) { const x = -130 + i * 32; c.lineTo(x, y); c.quadraticCurveTo(x + 16, y - 13, x + 32, y); } c.lineTo(160, 10);
        c.closePath(); c.fillStyle = k; c.fill(); if (y === -26) { P(c, Y([[-12, -112], [-12, -44], [-58, -44]]), '#fff6e2', 5); P(c, Y([[-6, -124],
          [-6, -44], [44, -44]]), '#ffb48c', 5); P(c, Y([[-70, -40], [58, -40], [36, -8], [-48, -8]]), g(c, 0, -40, 0, -8, '#ff8a5e', '#c9433d'), 6); } } },
    (c) => { use(c, 'tower', 62, 0, 0.32); use(c, 'house', -70, 0, 0.32); use(c, 'lamp', 0, -88, 0.62); const K = ['#ffcf4a', '#ff8a5e', '#7fdc9a',
      '#7cc8ff', '#fff0d0'], r = Q.rng(4); for (let i = 0; i < 26; i++) { c.save(); c.translate(-118 + r() * 236, -140 + r() * 80); c.rotate(r() * 3);
        c.fillStyle = K[i % 5]; c.fillRect(-4, -3, 8, 6); c.restore(); } },
    // อ่าวปลาหมึก ต่อท้ายไว้ เลขของโปสเตอร์เดิมจึงไม่เลื่อน (ลำดับจริงอยู่ที่ js/map.js)
    (c) => { P(c, O(-84, -96, 15), '#fff0b4', 6); for (const [x, k, t] of [[-70, '#ffcf4a', 0], [70, '#7fdc9a', 0], [100, '#ff8a5e', -26]]) {
      P(c, B(x - 2, -92 + t, 5, 80, 2), '#a8683c', 3); P(c, Y([[x + 3, -92 + t], [x + 40, -80 + t], [x + 3, -66 + t]]), k, 4); }
    c.drawImage(Art.friend('octo', 'awake').img, -78, -128, 150, 150); for (const [y, k] of [[-22, '#4fa8c8'], [-6, '#2f7fae']]) { c.beginPath();
      c.moveTo(-130, 14); for (let i = 0; i < 9; i++) { const x = -130 + i * 32; c.lineTo(x, y); c.quadraticCurveTo(x + 16, y - 13, x + 32, y); }
      c.lineTo(160, 14); c.closePath(); c.fillStyle = k; c.fill(); } }
  ];
  U.poster = (i, w, h) => {
    const [v, c] = cv(w, h, 2), k = w / 250; c.scale(k, k); const H = h / k; c.fillStyle = g(c, 0, 0, 0, H, ...SKY[i]); c.fillRect(0, 0, 250, H);
    c.fillStyle = 'rgba(255,248,220,.7)'; const r = Q.rng(i + 3); for (let j = 0; j < 14; j++) { O(r() * 250, r() * H * 0.5, 0.8 + r())(c); c.fill(); }
    P(c, (d) => { d.beginPath(); d.moveTo(0, H); d.lineTo(0, H - 26); d.quadraticCurveTo(125, H - 40, 250, H - 24); d.lineTo(250, H); d.closePath(); },
      g(c, 0, H - 40, 0, H, 'rgba(255,240,208,.95)', '#d9a878'), 6);
    c.save(); c.translate(125, H - 14); ART[i](c); c.restore(); Q.texture(c, v.width, v.height); return v;
  };
})();
