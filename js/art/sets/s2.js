// ด่าน 2 บ้านช่างเคาะ ตีหนึ่ง: ฉาก ของ และเป้า
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52',
    CR = '#fff0d0'; Art.sets = Art.sets || {};
  Art.sets.s2 = { sky: ['#1f2470', '#6a4bb0', '#c46aa8'], stars: 30, back: [[D.town, 0, 2.9, 1540, 360, 40]], wall: ['#8c4660', '#c2705f'], brick: 1,
    hole: [360, -490, 300, 240], roof: '#3a1f4c', floor: ['plank', ['#c98a58', '#b87848']], night: '#544a96' };
  // ประตู kind: knock = ห่วงเคาะ (สองที) bell = กระดิ่ง (ทีเดียว) open = คนตื่นแล้ว
  D.door = (kind, k, sym) => (c) => {
    const col = [['#3fb3ae', '#1a7078'], ['#ff936a', '#cf4038'], ['#8f7cf0', '#5a46b8']][k % 3]; P(c, B(-84, -236, 168, 236, [84, 84, 0, 0]), CR, 8);
    if (kind === 'open') { P(c, B(-70, -222, 140, 222, [70, 70, 0, 0]), g(c, 0, -222, 0, 0, '#fff3a8', '#ffb53e'), 0); P(c, Y([[-70, -170], [-112,
      -186], [-112, 10], [-70, 0]]), g(c, -112, 0, -70, 0, ...col), 6); return; }
    P(c, B(-70, -222, 140, 222, [70, 70, 0, 0]), g(c, 0, -222, 0, 0, ...col), 5); if (sym) { P(c, O(0, -58, 42), CR, 4); D.mark(sym, 0, -58, 0.86)(c);
      } else for (const x of [-34, 34]) { c.fillStyle = 'rgba(255,255,255,.16)'; B(x - 25, -96, 50, 78, 6)(c); c.fill(); } P(c, O(48, -112, 8), '#ffcf4a', 4);
    if (kind === 'knock') { P(c, O(0, -164, 13), '#ffcf4a', 4); c.lineWidth = 9; c.strokeStyle = '#e8952a'; c.beginPath(); c.arc(0, -142, 23, 0, 7);
      c.stroke(); c.lineWidth = 4; c.strokeStyle = '#ffe9a0'; c.beginPath(); c.arc(0, -143, 23, 0, 7); c.stroke(); } else { P(c, (d) => { d.beginPath();
        d.moveTo(-26, -140); d.quadraticCurveTo(-18, -148, -18, -166); d.arc(0, -166, 18, 3.14, 0); d.quadraticCurveTo(18, -148, 26, -140);
          d.closePath(); }, g(c, 0, -184, 0, -140, '#ffe07a', '#e8952a'), 5); P(c, O(0, -135, 7), '#c9702c', 3); }
  };
  // ปล่องลิฟต์สามชั้น สูงชั้นละ 120
  D.shaft = (c) => { P(c, B(-94, -400, 188, 400, 8), g(c, -94, 0, 94, 0, '#6b4a86', '#3f2a62'), 9); for (const x of [-94, 80]) P(c, B(x, -404, 14, 404,
    3), '#d99a5c', 5); for (let i = 0; i < 4; i++) P(c, B(-100, -404 + i * 131, 200, 11, 3), '#ffcf7a', 5); for (const x of [-46, 46]) Q.line(c, [[x,
      -396], [x, 0]], 5, 'rgba(255,230,170,.35)'); };
  D.ledge = (c) => { P(c, B(-80, -14, 160, 15, 4), '#d99a5c', 6); for (const x of [-56, 56]) P(c, Y([[x - 9, 0], [x + 9, 0], [x, 24]]), '#a8683c', 4); };
  D.lift = (c) => { P(c, B(-72, -98, 144, 100, 10), g(c, 0, -98, 0, 0, '#ffd27a', '#e2882c'), 7); P(c, B(-60, -86, 120, 76, 6), g(c, 0, -86, 0, 0,
    '#fff8dc', '#ffdf9e'), 3); Q.line(c, [[0, -98], [0, -130]], 7, '#ffe9c4'); for (const x of [-36, 0, 36]) Q.line(c, [[x, -48], [x, -10]], 5,
      '#e2882c'); Q.line(c, [[-60, -48], [60, -48]], 6, '#e2882c'); };
  D.gear = (c) => { const p = []; for (let i = 0; i < 48; i++) { const a = (i / 48) * 6.283, q = i % 4 < 2 ? 66 : 52; p.push([Math.cos(a) * q,
    Math.sin(a) * q]); } P(c, Y(p), g(c, 0, -66, 0, 66, '#ffe07a', '#d9822c'), 8); P(c, O(0, 0, 32), '#fff0d0', 5); P(c, O(0, 0, 12), '#8a5430', 4); };
  D.bench = (c) => { for (const x of [-140, 122]) P(c, B(x, -92, 18, 92, 3), '#8a5430', 5); P(c, B(-160, -108, 320, 20, 5), g(c, 0, -108, 0, -88,
    '#e8b070', '#b8763f'), 7); P(c, B(-130, -140, 58, 32, 5), '#cf4038', 5); P(c, B(-112, -152, 22, 12, [6, 6, 0, 0]), '#8f2a38', 3); for (const [x,
      k] of [[60, '#7cc8ff'], [92, '#7fdc9a'], [124, '#ffcf4a']]) { P(c, B(x - 13, -138, 26, 30, 4), '#e6ecf5', 4); P(c, B(x - 13, -138, 26, 12, 4), k, 0); } };
  D.toolrack = (c) => { P(c, B(-110, -300, 220, 150, 8), '#a8683c', 8); for (let i = 0; i < 4; i++) { const x = -78 + i * 52; P(c, B(x - 4, -270, 8, 80,
    3), '#f0c890', 4); P(c, i % 2 ? O(x, -274, 17) : B(x - 18, -290, 36, 22, 4), i % 2 ? '#ffcf4a' : g(c, 0, -290, 0, -268, '#e6ecf5', '#8f9ab5'), 4); } };
  // ของเสียที่ต้องคลิกขวา
  D.pane = (c) => { P(c, B(-86, -86, 172, 172, 12), '#fff0d0', 8); P(c, B(-72, -72, 144, 144, 6), g(c, 0, -72, 0, 72, '#9fc8f0', '#5a7ac0'), 3);
    c.fillStyle = CR; c.fillRect(-4, -72, 8, 144); c.fillRect(-72, -4, 144, 8); Q.line(c, [[-60, -60], [-30, -34], [-44, -14], [-12, 4], [-30, 34], [-8,
      62]], 5, '#fff'); Q.line(c, [[-30, -34], [2, -50], [26, -36]], 4, '#fff'); for (const e of [-1, 1]) Q.curve(c, [e * 34 - 8, 26, e * 34, 18,
        e * 34 + 8, 26], 4.5, I); c.beginPath(); c.arc(0, 52, 8, 3.4, 6); c.lineWidth = 4; c.strokeStyle = I; c.stroke(); };
  // รูปหน้าบ้าน ใช้คู่กันบนประตูและในใบนัด
  D.marks = ['star', 'heart', 'moon', 'fish', 'leaf', 'drop'];
  D.mark = (n, x, y, s) => (c) => { c.save(); c.translate(x || 0, y || 0); c.scale(s || 1, s || 1); const q = (col, fn) => P(c, (d) => { d.beginPath(); fn(d);
    d.closePath(); }, col, 3);
    if (n === 'star') { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 14 : 31; p.push([Math.sin(i * 0.628) * r, -Math.cos(i * 0.628) * r]); }
      P(c, Y(p), '#ffb52e', 3); }
    if (n === 'heart') q('#ef5a78', (d) => { d.moveTo(0, 28); d.bezierCurveTo(-46, -2, -26, -36, 0, -14); d.bezierCurveTo(26, -36, 46, -2, 0, 28); });
    if (n === 'moon') q('#6a7ae0', (d) => { d.arc(0, 0, 28, 0.9, 5.4); d.quadraticCurveTo(-14, -2, 17, 22); });
    if (n === 'fish') { q('#2fa8c8', (d) => { d.moveTo(12, 0); d.lineTo(32, -17); d.lineTo(32, 17); }); P(c, O(-6, 0, 25, 17), '#2fa8c8', 3);
      P(c, O(-17, -4, 4), '#fff', 0); }
    if (n === 'leaf') { q('#46b05e', (d) => { d.moveTo(-26, 22); d.quadraticCurveTo(-30, -26, 26, -26); d.quadraticCurveTo(28, 26, -26, 22); });
      Q.line(c, [[-28, 26], [14, -14]], 4, '#fff'); }
    if (n === 'drop') q('#4a8ff0', (d) => { d.moveTo(0, -32); d.bezierCurveTo(34, 8, 22, 30, 0, 30); d.bezierCurveTo(-22, 30, -34, 8, 0, -32); });
      c.restore(); };
  // บ้านทาสี: o = สีของแต่ละส่วน ไม่ใส่ = กระดาษเปล่า  D.hutAt = จุดกลางของแต่ละส่วน [x, y, กว้าง, สูง]  ฐานอยู่ที่ 0,0
  D.hutAt = { roof: [0, -262, 200, 84], wall: [0, -186, 236, 44], win: [70, -96, 78, 78], door: [-54, -66, 84, 132], chim: [98, -310, 46, 82],
    fence: [-196, -32, 100, 64] };
  D.PAINT = { red: ['#ff8a72', '#dd4a44'], blue: ['#7cc4ff', '#3a86dc'], yellow: ['#ffe27a', '#f2ac2c'], green: ['#8fe0a0', '#3aa868'],
    pink: ['#ffb4d4', '#e8689c'] };
  D.hut = (o) => (c) => {
    const k = (n, y0, y1) => (o[n] ? g(c, 0, y0, 0, y1, ...D.PAINT[o[n]]) : g(c, 0, y0, 0, y1, '#fffaf2', '#ded2dc'));
    P(c, B(78, -350, 40, 100, 4), k('chim', -350, -250), 6); P(c, B(70, -360, 56, 16, 5), k('chim', -360, -344), 4);
    P(c, B(-130, -214, 260, 214, 6), k('wall', -214, 0), 8); P(c, Y([[-158, -204], [0, -322], [158, -204]]), k('roof', -322, -204), 9);
    P(c, B(-96, -132, 84, 132, [42, 42, 0, 0]), CR, 5); P(c, B(-88, -124, 68, 124, [34, 34, 0, 0]), k('door', -124, 0), 3); P(c, O(-34, -56, 6), '#fff6d0', 3);
    P(c, B(28, -138, 84, 84, 8), k('win', -138, -54), 5); P(c, B(38, -128, 64, 64, 4), g(c, 0, -128, 0, -64, '#fff3a8', '#ffb53e'), 2);
    c.fillStyle = CR; c.fillRect(67, -128, 6, 64); c.fillRect(38, -99, 64, 6);
    P(c, B(-250, -46, 112, 12, 3), k('fence', -46, -34), 4); for (let i = 0; i < 4; i++) P(c, Y([[-248 + i * 29, 0], [-248 + i * 29, -56], [-237 + i * 29,
      -70], [-226 + i * 29, -56], [-226 + i * 29, 0]]), k('fence', -70, 0), 4);
  };
  // เครื่องมือในเมนู กว้างราว 40
  D.tool = (n) => (c) => { c.scale(0.95, 0.95); if (D.PAINT[n]) P(c, O(0, 0, 17), g(c, 0, -17, 0, 17, ...D.PAINT[n]), 4);
    if (n === 'paint') { P(c, B(-4, -4, 8, 26, 3), '#b8763f', 2); P(c, B(-14, -20, 28, 18, 4), '#7cc8ff', 3); }
    if (n === 'fix') { c.rotate(0.5); P(c, B(-4, -14, 8, 36, 3), '#b8763f', 2); P(c, B(-16, -22, 32, 15, 4), '#8f9ab5', 3); }
    if (n === 'wash') { P(c, Y([[-15, -14], [15, -14], [11, 18], [-11, 18]]), '#5fc0b0', 3); P(c, O(0, -14, 15, 5), '#d8f6ff', 0); } };
  // ของเสียบนผนัง 6 ชิ้น ชิ้นละอาการ: แตก (fix) สีลอก (paint) เปื้อนโคลน (wash)  on = ซ่อมแล้ว
  D.NEED = ['fix', 'paint', 'wash', 'fix', 'paint', 'wash'];
  D.broken = (k, on) => (c) => {
    const need = D.NEED[k], glass = on ? ['#fff3a8', '#ffc95e'] : ['#9fc8f0', '#5a7ac0'], coat = on ? [['#7cdcb0', '#2f9c84'], ['#ff9c8a', '#d9524a']][+(k > 2)]
      : ['#cfc3cc', '#9c8ca0'];
    if (k === 0) { P(c, B(-82, -82, 164, 164, 12), CR, 8); P(c, B(-68, -68, 136, 136, 6), g(c, 0, -68, 0, 68, ...glass), 3); c.fillStyle = CR;
      c.fillRect(-4, -68, 8, 136); c.fillRect(-68, -4, 136, 8); }
    if (k === 3) { P(c, O(0, 0, 84), '#e8a052', 8); P(c, O(0, 0, 68), g(c, 0, -68, 0, 68, ...(on ? ['#fffdf0', '#ffe0a0'] : ['#d4def0', '#94a4cc'])), 3);
      for (let i = 0; i < 12; i++) { O(Math.sin(i * 0.5236) * 56, -Math.cos(i * 0.5236) * 56, 4)(c); c.fillStyle = I; c.fill(); }
      Q.line(c, on ? [[0, 0], [0, -42]] : [[0, 0], [-22, -32]], 6, I); }
    if (k === 1) { P(c, B(-84, -62, 168, 140, 10), g(c, 0, -62, 0, 78, ...coat), 8); P(c, Y([[-100, -56], [0, -100], [100, -56]]), g(c, 0, -100, 0, -56,
      ...coat), 6);
      P(c, O(0, 46, 17), I, 0); }
    if (k === 4) { P(c, B(-88, -70, 176, 140, 14), g(c, 0, -70, 0, 70, ...coat), 8); for (const x of [-70, 70]) P(c, O(x, -54, 5), '#fff0c0', 2);
      P(c, B(-60, 34, 120, 14, 6), 'rgba(255,255,255,.4)', 0); }
    if (k === 2) { P(c, O(0, 0, 70, 86), '#f0b050', 8); P(c, O(0, 0, 56, 72), g(c, 0, -72, 0, 72, ...(on ? ['#f2fdff', '#a8e4f4'] : ['#a8b4c8', '#7c86a8'])),
      3); }
    if (k === 5) { P(c, O(0, 0, 84), on ? '#ffffff' : '#c9bfcc', 8); P(c, O(0, 0, 58), on ? '#d8f0ff' : '#aa9fb4', 2); }
    if (!on && need === 'fix') { Q.line(c, [[-56, -58], [-28, -34], [-42, -12], [-12, 4], [-28, 32], [-8, 58]], 6, '#fff'); Q.line(c, [[-28, -34], [4, -50],
      [28, -34]], 5, '#fff'); }
    if (!on && need === 'paint') for (const [x, y, w, h] of [[-52, -34, 44, 26], [30, -46, 34, 20], [44, 20, 36, 34], [-62, 44, 34, 20]]) P(c, Y([[x - w / 2,
      y],
      [x - w / 5, y - h / 2], [x + w / 2, y - h / 4], [x + w / 3, y + h / 2], [x - w / 4, y + h / 3]]), '#8a5a3c', 0);
    if (!on && need === 'wash') for (const [x, y, r] of [[-34, -40, 24], [38, -30, 17], [30, 44, 26], [-40, 34, 16]]) { P(c, O(x, y, r, r * 0.8), '#7a5038', 3);
      P(c, O(x + r * 0.9, y + r * 0.7, r * 0.36), '#7a5038', 0); P(c, O(x - r * 0.3, y + r * 1.15, r * 0.24, r * 0.4), '#7a5038', 0); }
    const y = k === 3 ? 16 : 0; for (const e of [-1, 1]) { if (on) { O(e * 20, y + 4, 5, 8)(c); c.fillStyle = I; c.fill(); } else Q.curve(c, [e * 22 - 9, y + 6,
      e * 22, y - 2, e * 22 + 9, y + 6], 5, I); }
    c.beginPath(); if (on) { c.arc(0, y + 14, 10, 0.15, 3); c.closePath(); c.fillStyle = '#c23b3f'; c.fill(); } else { c.arc(0, y + 30, 9, 3.5, 5.93);
      c.lineWidth = 4.5;
      c.strokeStyle = I; c.stroke(); } };
  // ขบวนช่าง: หมวกสีเดียวกับประตู และของที่ถือ tool 0 = ค้อนของช่างเอง  จุด 0,0 อยู่ที่เท้า
  D.CAP = ['#3fb3ae', '#ff7a55', '#8f7cf0', '#ffcf4a'];
  D.cap = (k) => (c) => { P(c, (d) => { d.beginPath(); d.arc(0, 0, 36, 3.14, 0); d.closePath(); }, D.CAP[k], 5); P(c, B(-46, -4, 92, 12, 5), D.CAP[k], 4); };
  D.hold = [null, (c) => { Q.line(c, [[0, 34], [0, -50]], 6, '#8a5430'); P(c, Y([[2, -50], [52, -34], [2, -16]]), '#ffcf4a', 4); },
    (c) => { c.scale(0.6, 0.6); D.lamp(c, true); }, (c) => { Q.line(c, [[0, 34], [0, -26]], 6, '#8a5430'); c.translate(0, -40); c.scale(0.62, 0.62);
      D.starDraw(c); }, (c) => { c.scale(0.56, 0.56); D.bloom(true, 0)(c); }];
  D.worker = (k, tool) => (c) => { c.drawImage(Art.friend('mole', 'awake').img, -88, -162, 176, 176); c.save(); c.translate(-2, -112); D.cap(k)(c);
    c.restore(); if (tool) { c.translate(58, -62); D.hold[tool](c); } };
})();
