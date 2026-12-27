(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s5, fr = (n, m, x, y, s) => (c) => {
    const f = Art.friend(n, m), w = 220 * s; c.drawImage(f.img, x - w / 2, y - 190 * s, w, w); }, owl = (c, on) => fr('owl', on ? 'awake' : 'sleep', 0,
    62, 0.72)(c);
  const star = (c) => { const p = []; for (let i = 0; i < 10; i++) { const q = i % 2 ? 13 : 26; p.push([Math.sin(i * 0.628) * q,
    -Math.cos(i * 0.628) * q]); } P(c, Y(p), '#fff6d0', 3); }, moon = (c) => { P(c, O(0, 0, 22), '#fff6d0', 3); O(10, -7, 18)(c); c.fillStyle = '#6a58c8';
    c.fill(); }, leaf = (c) => P(c, (d) => { d.beginPath(); d.moveTo(-22, 20); d.quadraticCurveTo(-20, -22, 24, -24); d.quadraticCurveTo(22, 20, -22, 20);
    d.closePath(); }, '#eaffd0', 3), drop = (c) => P(c, (d) => { d.beginPath(); d.moveTo(0, -28); d.quadraticCurveTo(26, 4, 0, 24);
    d.quadraticCurveTo(-26, 4, 0, -28); d.closePath(); }, '#e8f8ff', 3);
  const APP = [D.appIcon(['#ffb06a', '#e8604a'], star), D.appIcon(['#8f7cf0', '#5a46b8'], moon), D.appIcon(['#8fdc7a', '#3f9a5c'], leaf),
    D.appIcon(['#7cc8ff', '#3a84c8'], drop)];
  const W1 = D.pwin('ห้องดาว', 430, 300, ['#ff936a', '#cf4038'], (c, w, h) => { D.roomIn(['#ffd9b0', '#ff9a8a'])(c, w, h); fr('owl', 'awake', 40, 112,
    1.1)(c); }, 2);
  K.add('s5z1', T, (b) => { // เปิดจากไอคอน ปิดด้วยกากบาท
    b.dark(0.6); b.glow(560, 330, 640); APP.forEach((f, i) => b.target(f, 232, 176 + i * 112, 84, { dim: i ? 0.2 : 0 })); b.arrow([282, 190, 330, 200,
      352, 236]); b.target(W1, 600, 340, 116, { box: 520 }); b.wib(828, 212, 'happy'); b.actor('wab', 'normal', 400, 1.3, 104); b.mouse('left');
      b.sign(850, 194, 'right', 'ปิด', 'left'); b.goal('เปิดห้อง ทักฮูก แล้วปิด', owl, 1, 4);
  });
  const W2 = D.pwin('ห้องเก็บฝน', 380, 260, ['#7cc8ff', '#3a84c8'], (c, w, h) => { D.roomIn(['#c8e8ff', '#8ab8e8'])(c, w, h); for (const [x, y] of [[-20,
    -10], [60, 20], [120, -30], [20, 60]]) { c.save(); c.translate(x, y); drop(c); c.restore(); } }, 3);
  K.add('s5z2', T, (b) => { // ลากหน้าต่างหลบบันได
    b.dark(0.55); b.prop(D.stairs, -330, 1.45, 1.5, { h: 380 }); b.glow(420, 340, 520); b.friend('owl', 'awake', -500, 1.45, 0.95, 330); b.friend('owl',
      'sleep', 440, 1.2, 0.9); b.glow(720, 330, 420); b.target(W2, 650, 400, 112, { box: 520 }); b.arrow([700, 268, 820, 210, 924, 262]); b.wib(612, 290,
      'happy'); b.mouse('hold'); b.sign(590, 246, 'up', 'จับแถบบน ลากไป'); b.goal('เปิดทางให้ฮูกลงบันได', owl, 2, 4);
  });
  const W3 = D.pwin('ห้องใบไม้', 340, 230, ['#8fdc7a', '#3f9a5c'], (c, w, h) => { D.roomIn(['#e2f8c8', '#a8d890'])(c, w, h); fr('owl', 'awake', 40, 84,
    0.86)(c); });
  const W4 = D.pwin('ห้องนอนฮูก', 300, 250, ['#ffb06a', '#e8604a'], (c, w, h) => { D.roomIn(['#ffe6c0', '#ffc49a'])(c, w, h); fr('owl', 'awake', -20, 92,
    0.95)(c); fr('owl', 'sleep', 78, 92, 0.95)(c); });
  K.add('s5z3', T, (b) => { // ยืดหน้าต่างที่มุม
    b.dark(0.55); b.glow(560, 340, 640); b.target(W4, 480, 330, 122, { box: 480 }); b.actor('wab', 'happy', 430, 1.3, 104);
    b.top((c = b.c) => { c.save(); c.setLineDash([16, 12]); c.lineWidth = 6; c.strokeStyle = '#ffe07a'; B(289, 168, 580, 382, 20)(c); c.stroke();
      c.restore(); for (const [x, y, r] of [[663, 483, 1]]) { P(c, O(x, y, 25), '#ffb93e', 7); c.save(); c.translate(x, y); c.rotate(0.62 * r);
      for (const e of [-1, 1]) { Y([[e * 19, 0], [e * 8, -9], [e * 8, 9]])(c); c.fillStyle = K.PLUM; c.fill(); } Q.line(c, [[-10, 0], [10, 0]], 5,
      K.PLUM); c.restore(); } });
    b.arrow([700, 502, 760, 528, 826, 536]); b.wib(676, 494, 'happy'); b.mouse('hold'); b.sign(690, 432, 'right', 'จับมุม ดึงออก');
      b.goal('ยืดห้องให้ฮูกอยู่ได้ครบ', owl, 1, 4);
  });
  K.add('s5z4', T, (b) => { // หน้าต่างที่ย่อไว้ หลับอยู่ที่แถบล่าง
    b.dark(0.6); b.glow(430, 320, 520); b.target(W3, 410, 330, 112, { box: 480 }); b.spot(816, 560, 0.9, 600); b.actor('wab', 'happy', 470, 1.35, 108);
    b.top((c = b.c) => { K.card(c, 384, 556, 512, 96, 'cream', 22); APP.forEach((f, i) => { c.save(); c.translate(462 + i * 118, 600); c.scale(0.8, 0.8);
      f(c); c.restore(); if (i !== 2) K.text(c, 'z z', 500 + i * 118, 566, 26, '#8a6aa8'); else { c.fillStyle = '#3f9a5c'; B(440 + i * 118, 641, 44, 6,
      3)(c); c.fill(); } }); });
    b.wib(822, 612); b.mouse('left'); b.sign(816, 548, 'up', 'ปลุก', 'left'); b.goal('หาฮูกที่ซ่อนอยู่', owl, 2, 4);
  });
  K.add('s5z5', null, (b) => b.desk(['ดูสีในบันทึก แล้วระบายในโปรแกรมวาดรูป', 3], (c) => {
    K.running = ['note', 'paint']; K.item(c, 'pc', 82, 136, 'พีซีเครื่องนี้', 0, '#fff'); K.item(c, 'bin', 82, 264, 'ถังขยะ', 0, '#fff'); K.win(c, 180,
      128, 520, 390, 'รายการสี', 'note', (d) => { ['ดาว = สีเหลือง', 'ใบไม้ = สีเขียว', 'บ้าน = สีแดง'].forEach((t, i) => K.ui(d, t, 34, 62 + i * 54,
      28)); }, { back: 1 });
    K.win(c, 480, 210, 700, 420, 'วาดรูป', 'paint', (d, w, h) => { d.fillStyle = '#eef1f6'; d.fillRect(0, 0, 86, h); ['#e2493b', '#ffc83a', '#3fa563',
      '#3a8fd8'].forEach((k, i) => { B(22, 20 + i * 62, 44, 44, 8)(d); d.fillStyle = k; d.fill(); if (i === 1) { d.lineWidth = 4;
      d.strokeStyle = '#2f7fe0'; B(17, 77, 54, 54, 11)(d); d.stroke(); } }); d.lineWidth = 5; d.strokeStyle = '#333'; const p = []; for (let i = 0;
      i < 10; i++) { const q = i % 2 ? 38 : 78; p.push([250 + Math.sin(i * 0.628) * q, 150 - Math.cos(i * 0.628) * q]); } Y(p)(d);
      d.fillStyle = '#ffd84d'; d.fill(); d.stroke(); Y([[420, 180], [500, 100], [580, 180], [560, 180], [560, 280], [440, 280], [440, 180]])(d);
      d.stroke(); }); K.cursor(c, 712, 690);
  }));

  // ---- วิธีเล่นซ้ำ: ใช้หน้าต่างแบบเดียวกับที่เล่นจริง (Art.paperProps.pane)
  const HAT = { red: '#e8483f', blue: '#3f8fe0', gold: '#ffc83a', green: '#4fae4c' }, PL = K.PLUM, RED = '#b8442e';
  // หมวกฮูก ฐานอยู่ที่ x, y กว้าง w
  const hat = (c, x, y, w, k) => { P(c, Y([[x - w * 0.34, y], [x + w * 0.34, y], [x + w * 0.06, y - w * 0.62]]), HAT[k], 4);
    P(c, B(x - w * 0.42, y - 7, w * 0.84, 13, 6),
    '#fff6e2', 3); P(c, O(x + w * 0.06, y - w * 0.62, w * 0.09), '#fff6e2', 3); };
  const bird = (c, x, y, s, k, m) => { c.drawImage(Art.friend('owl', m || 'awake').img, x - s / 2, y - s * 0.864, s, s);
    if (k) hat(c, x, y - s * 0.56, s * 0.42, k); };
  // หน้าต่างหนึ่งบาน มุมซ้ายบนที่ x, y  o: { hot ปุ่มที่สว่าง, bar แถบบนสว่าง, name, fill(c) วาดในห้อง (0,0 = มุมซ้ายบน) }
  const pane = (c, app, x, y, w, h, o) => { o = o || {}; c.save(); c.translate(x, y); c.save(); c.shadowColor = 'rgba(20,6,40,.45)'; c.shadowBlur = 14;
    c.shadowOffsetY = 7;
    B(0, 0, w, h, 14)(c); c.fillStyle = '#fff6e2'; c.fill(); c.restore(); D.pane(app, w, h, o.bar)(c); if (o.fill) { c.save(); c.beginPath();
      c.rect(0, 51, w, h - 51);
      c.clip(); o.fill(c); c.restore(); } c.save(); c.translate(w - 68, 25); D.paneBtns(o.hot, [], false)(c); c.restore();
    if (w > 250) K.text(c, o.name || Game.text.pane.rooms[app], 18, 34, 26, o.bar ? PL : '#fff8e6', 'left'); c.restore(); };
  const Game = window.Game && window.Game.text ? window.Game : { text: { pane: { rooms: ['ห้องดาว', 'ห้องเดือน', 'ห้องใบไม้', 'ห้องเก็บฝน'] } } };
  const app = (c, i, x, y, s, dim) => { c.save(); c.translate(x, y); c.scale(s, s); if (dim) c.globalAlpha = 0.45;
    D.appIcon(D.ROOM[i].bar, D.ROOM[i].art)(c); c.restore(); };
  const tick = (c, x, y) => { c.lineWidth = 7; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#3f9a5c'; c.beginPath(); c.moveTo(x - 13, y);
    c.lineTo(x - 3, y + 11);
    c.lineTo(x + 16, y - 13); c.stroke(); };
  const zz = (c, x, y) => K.text(c, 'z z', x, y, 26, '#8a6aa8');
  const again = (b, x, y, w) => b.top((c = b.c) => { K.card(c, x, y, w || 196, 66, 'cream', 16);
    K.text(c, w ? 'ลืมแล้ว ดูอีกที' : 'ดูอีกที', x + (w || 196) / 2, y + 43, 28); });

  K.add('s5z6', T, (b) => { // เปิดปิดห้อง: ตามใบสั่ง
    b.dark(0.55); b.glow(620, 340, 700); b.actor('wab', 'happy', 520, 1.25, 100); b.top((c = b.c) => { [0, 1, 2, 3].forEach((i) => app(c, i, 232,
      176 + i * 112, 0.9));
      pane(c, 3, 560, 146, 390, 270, { fill: (d) => bird(d, 220, 250, 150) }); pane(c, 0, 390, 276, 400, 280, { hot: 2, fill: (d) => bird(d, 200, 258, 160) });
      K.card(c, 884, 330, 196, 236, 'cream'); K.text(c, 'ใบนัด', 982, 370, 30, RED); [[0, 1], [3, 1], [1, 0]].forEach(([i, ok], k) => { app(c, i, 938,
        408 + k * 56, 0.42);
        if (ok) tick(c, 1020, 408 + k * 56); else { c.setLineDash([6, 6]); c.lineWidth = 4; c.strokeStyle = '#c9a890'; B(998, 386 + k * 56, 42, 42, 8)(c);
          c.stroke(); c.setLineDash([]); } }); });
    b.wib(724, 306, 'happy'); b.mouse('left'); b.goal('เปิดห้องในใบนัด แล้วปิดให้ครบ', owl, 1, 3);
  });
  K.add('s5z7', T, (b) => { // เปิดปิดห้อง: จำคู่หมวก
    b.dark(0.6); b.glow(640, 340, 620); const door = (c, n, x, y, k, on) => { P(c, B(x - 50, y - 52, 100, 104, 18),
      on ? '#ffe07a' : k ? '#d8cdea' : '#8f7cf0', 6);
      K.text(c, String(n), x, y + 17, 46, on || k ? PL : '#fff8e6'); if (k) hat(c, x + 34, y - 30, 40, k); };
    b.top((c = b.c) => { [[1, 270, 180, 'red'], [2, 270, 320], [3, 270, 460], [4, 1010, 180], [5, 1010, 320, 0, 1], [6, 1010, 460,
      'red']].forEach((a) => door(c, ...a));
      pane(c, 1, 430, 190, 420, 330, { name: 'ห้อง 5', hot: 2, fill: (d) => bird(d, 210, 308, 210, 'blue') }); });
    again(b, 542, 540); b.wib(784, 220, 'happy'); b.mouse('left'); b.goal('หาฮูกหมวกเหมือนกัน', owl, 1, 3);
  });
  K.add('s5z8', T, (b) => { // บันไดโดนบัง: หาในที่มืด
    b.dark(0.9); b.spot(560, 380, 0.01, 10, 0); b.top((c = b.c) => { pane(c, 1, 216, 150, 330, 236); pane(c, 3, 746, 134, 330, 236);
      pane(c, 2, 800, 350, 290, 220);
      c.save(); c.translate(470, 470); c.scale(0.34, 0.34); D.bell(c); c.restore(); pane(c, 0, 560, 250, 340, 250, { bar: 1 });
      const [v, d] = Q.canvas(1280, 720); d.fillStyle = 'rgba(14,6,44,.84)'; d.fillRect(170, 98, 940, 530); d.globalCompositeOperation = 'destination-out';
      const r = d.createRadialGradient(610, 340, 60, 610, 340, 250); r.addColorStop(0, '#000'); r.addColorStop(0.75, 'rgba(0,0,0,.9)');
        r.addColorStop(1, 'rgba(0,0,0,0)');
      d.fillStyle = r; d.fillRect(300, 60, 640, 560); c.drawImage(v, 0, 0);
      K.card(c, 196, 508, 292, 92, 'cream', 16); K.text(c, 'หา', 232, 566, 28, RED); [0, 1, 2].forEach((i) => { c.save();
        c.translate(296 + i * 74, 540 + (i ? 14 : 6));
        c.scale(0.2, 0.2); c.globalAlpha = i === 2 ? 0.35 : 1; if (i !== 1) D.bell(c); c.restore(); if (i === 1) { P(c, O(370, 548, 15), '#ffc83a', 5);
          P(c, B(366, 560, 8, 30, 3), '#ffc83a', 4);
          P(c, B(372, 574, 14, 7, 2), '#ffc83a', 3); } }); }); b.arrow([500, 392, 560, 330, 640, 282]); b.wib(690, 276, 'happy');
    b.mouse('hold'); b.goal('ย้ายห้อง หาของที่ซ่อน', D.starDraw, 1, 3);
  });
  // ภาพที่ตัดเป็นหน้าต่าง: กลางคืน พระจันทร์ หอนาฬิกา
  const scene = (c, w, h) => { c.fillStyle = g(c, 0, 0, 0, h, '#2f3a8e', '#e08ab8'); c.fillRect(0, 0, w, h); c.fillStyle = '#4a9a72';
    O(w / 2, h * 1.36, w * 0.74, h * 0.6)(c); c.fill();
    P(c, O(w * 0.8, h * 0.2, h * 0.1), '#fff0b4', 5); P(c, B(w * 0.38, h * 0.3, w * 0.24, h * 0.56, 8), '#c98a68', 7);
      P(c, Y([[w * 0.34, h * 0.31], [w * 0.5, h * 0.06],
      [w * 0.66, h * 0.31]]), '#8f5ac0', 7); P(c, O(w * 0.5, h * 0.44, h * 0.095), '#fff6e2', 6);
        Q.line(c, [[w * 0.5, h * 0.44], [w * 0.5, h * 0.38]], 6, PL); Q.line(c, [[w * 0.5,
      h * 0.44], [w * 0.535, h * 0.46]], 6, PL); bird(c, w * 0.18, h * 0.94, h * 0.3, 'red'); bird(c, w * 0.84, h * 0.94, h * 0.3, 'gold'); };
  const part = (W, H, i, j, w, h) => (d) => { d.translate(-i * w, -j * h); scene(d, W, H); };
  K.add('s5z9', T, (b) => { // บันไดโดนบัง: ต่อเป็นภาพ
    b.dark(0.5); b.glow(640, 330, 760); b.actor('wab', 'happy', -560, 1.4, 96); b.top((c = b.c) => { const x0 = 360, y0 = 116, w = 262, h = 176;
      c.save(); c.setLineDash([14, 12]); c.lineWidth = 5; c.strokeStyle = '#ffe07a'; B(x0 - 6, y0 - 6, w * 2 + 12, h * 2 + 112, 16)(c); c.stroke(); c.restore();
      const at = (i, j, x, y, o) => pane(c, [0, 3, 2, 1][i + j * 2], x, y, w, h + 50, { name: ' ', ...o, fill: part(w * 2, h * 2 + 100, i, j, w, h + 50) });
      at(0, 0, x0, y0); at(1, 0, x0 + w, y0); at(0, 1, x0, y0 + h + 50); at(1, 1, 786, 368, { bar: 1 }); }); b.arrow([838, 372, 780, 340, 724, 352]);
        b.wib(852, 394, 'happy');
    b.mouse('hold'); b.goal('ลากหน้าต่างมาต่อเป็นภาพ', owl, 3, 4);
  });
  K.add('s5z10', T, (b) => { // ห้องแคบไป: ตามใบสั่ง
    b.dark(0.55); b.glow(520, 340, 700); const foot = (c, x, y, on) => { c.globalAlpha = on ? 1 : 0.5;
      for (const e of [-1, 1]) P(c, O(x + e * 15, y, 11, 8),
      on ? '#ffe07a' : '#fff6e2', 3); c.globalAlpha = 1; };
    b.top((c = b.c) => { pane(c, 2, 226, 150, 420, 330, { fill: (d) => { [0, 1].forEach((j) => [0, 1, 2].forEach((i) => foot(d, 88 + i * 122, 190 + j * 100,
      1))); } });
      c.save(); c.translate(646, 480); c.scale(1.05, 1.05); D.grip('se')(c); c.restore(); K.card(c, 820, 112, 244, 196, 'cream');
        K.text(c, 'ใบสั่ง', 942, 152, 30, RED);
      K.text(c, '8', 890, 254, 88, PL); K.text(c, 'ตัว', 978, 246, 40, PL); [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => bird(c, 806 + (i % 4) * 74,
        470 + Math.floor(i / 4) * 92, 84)); });
    b.arrow([672, 494, 712, 512, 752, 508]); b.wib(656, 492, 'happy'); b.mouse('hold'); b.goal('ยืดห้องให้พอดี 8 ตัว', owl, 1, 4);
  });
  K.add('s5z11', T, (b) => { // ห้องแคบไป: ต่อเป็นภาพแบบกระเบื้อง
    b.dark(0.5); b.glow(640, 330, 800); b.top((c = b.c) => { const x0 = 330, y0 = 112, w = 620, h = 440;
      P(c, B(x0 - 20, y0 - 20, w + 40, h + 40, 20), '#4a3678', 9);
      c.fillStyle = '#2a1c50'; c.fillRect(x0, y0, w, h); c.save(); c.setLineDash([12, 10]); c.lineWidth = 4; c.strokeStyle = 'rgba(255,224,122,.7)';
      Q.line(c, [[x0 + 310, y0], [x0 + 310, y0 + h]], 4, 'rgba(255,224,122,.7)'); Q.line(c, [[x0 + 310, y0 + 220], [x0 + w, y0 + 220]], 4,
        'rgba(255,224,122,.7)'); c.restore();
      pane(c, 0, x0, y0, 310, h, { name: ' ', fill: (d) => scene(d, w, h) }); pane(c, 3, x0 + 310, y0, 310, 220, { name: ' ', fill: (d) => {
        d.translate(-310, 0); scene(d, w, h); } });
      pane(c, 2, x0 + 310, y0 + 220, 220, 220, { name: ' ', fill: (d) => { d.translate(-310, -220); scene(d, w, h); } });
      c.save(); c.translate(x0 + 530, y0 + 340); D.grip('e')(c); c.restore(); }); b.arrow([884, 440, 910, 424, 940, 436]);
        b.actor('wab', 'happy', -560, 1.3, 96); b.wib(872, 462, 'happy');
    b.mouse('hold'); b.goal('ดึงขอบให้เต็มจอพอดี', owl, 2, 3);
  });
  const dock = (c, list) => { const n = list.length, w = n * 118 + 40; K.card(c, 640 - w / 2, 526, w, 92, 'cream', 22);
    list.forEach(([i, up, z], k) => { const x = 640 + (k - (n - 1) / 2) * 118;
    app(c, i, x, 570 - (up || 0), 0.78); if (z) zz(c, x + 36, 534); }); };
  K.add('s5z12', T, (b) => { // ห้องที่หลับ: จำลำดับ
    b.dark(0.55); b.glow(640, 320, 640); b.actor('wab', 'normal', -500, 1.35, 104); b.top((c = b.c) => { K.card(c, 516, 128, 248, 252, 'cream');
      K.text(c, 'ฮูกตัวนี้อยู่ห้องไหน', 640, 166, 25, RED);
      bird(c, 640, 356, 170, 'gold'); dock(c, [[0, 0, 1], [1, 0, 1], [2, 0, 1], [3, 0, 1]]);
        [['red', 0], ['blue', 0], ['', 1]].forEach(([k, q], i) => bird(c, 930 + i * 62, 470, 74, k,
        q ? 'sleep' : 'awake')); }); again(b, 820, 150, 250); b.wib(704, 580, 'happy'); b.mouse('left'); b.goal('เรียกฮูกที่ถามหา', owl, 2, 5);
  });
  K.add('s5z13', T, (b) => { // ห้องที่หลับ: ของขยับ
    b.dark(0.55); b.glow(520, 320, 640); b.actor('wab', 'normal', 480, 1.35, 104); b.top((c = b.c) => { pane(c, 2, 330, 150, 400, 290, { fill: (d) => {
      [[120, 226], [190, 196], [262, 226]].forEach(([x,
      y]) => { d.globalAlpha = 0.55; for (const e of [-1, 1]) P(d, O(x + e * 12, y, 9, 7), '#6b4a3c', 0); d.globalAlpha = 1; });
        K.text(d, 'ออกไปแล้ว', 200, 140, 32, PL); } });
      dock(c, [[0, 0, 1], [1, 0, 1], [2, 0], [3, 20]]); c.save(); c.lineWidth = 6; c.strokeStyle = '#ffb93e'; B(760, 498, 114, 112, 20)(c); c.stroke();
        c.restore(); bird(c, 817, 508, 74); });
    b.arrow([700, 520, 740, 440, 800, 446]); b.wib(842, 566, 'happy'); b.mouse('left'); b.goal('ฮูกย้ายห้อง ตามให้ทัน', owl, 1, 4);
  });
})();
