(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s2, mole = (c, on) => {
    const s = Art.friend('mole', on ? 'awake' : 'sleep'); c.drawImage(s.img, -78, -88, 156, 156); };
  const doorK = (c) => { c.translate(0, 118); D.door('knock', 1)(c); };
  K.add('s2z1', T, (b) => { // เคาะสองที
    b.prop(D.door('open', 0), -430, 1.7, 1.25); b.prop(D.door('bell', 2), 430, 1.7, 1.25); b.prop(D.bench, 560, 1.2, 0.8); b.spot(640, 340, 2, 500);
      b.glow(388, 380, 300); b.friend('mole', 'awake', -330, 1.45, 1); b.target(doorK, 640, 372, 104, { box: 300 });
    b.top((c = b.c) => { for (const [i, r] of [[0, 1], [1, 0]]) { P(c, O(612 + i * 56, 176, 22), r ? '#ffcf4a' : '#8a6a9a', 6); K.text(c, String(i + 1),
      612 + i * 56, 187, 30, r ? K.PLUM : '#e8d8ee'); } K.text(c, 'ก๊อก!', 540, 268, 34, '#ffe9a0'); }); b.wib(652, 300, 'happy'); b.mouse('double');
      b.sign(748, 300, 'right', 'เคาะ 2 ที', 'double'); b.goal('ปลุกช่างทุกบ้าน', mole, 1, 3);
  });
  K.add('s2z2', T, (b) => { // หมุนล้อ ลิฟต์ขึ้นลง
    b.dark(0.6); b.prop(D.shaft, 0, 1.12, 1.12, { h: 440 }); b.glow(640, 250, 420); b.glow(420, 250, 260); [[-250, 262], [-250, 0], [250,
      131]].forEach(([X, y], i) => { b.prop(D.ledge, X, 1.12, 1.12, { y: y * 1.12 + 6, thin: 1 }); });
    b.friend('mole', 'awake', -250, 1.12, 0.9, 302); b.friend('mole', 'sleep', 250, 1.12, 0.9, 154); b.friend('mole', 'sleep', -250, 1.12, 0.9, 6);
      const lift = (c) => { c.translate(0, 60); D.lift(c); }; b.target(lift, 640, 378, 104); b.target(D.gear, 960, 520, 105); b.arrow([752, 440, 768, 360,
      752, 290]); b.actor('wab', 'happy', 440, 1.15, 0, 0);
    b.wib(640, 372, 'happy'); b.mouse('wheel'); b.sign(884, 556, 'left', 'หมุนล้อ', 'wheel'); b.goal('พาช่างขึ้นลิฟต์', mole, 1, 3);
  });
  K.add('s2z3', T, (b) => { // คลิกขวาที่ของเสีย เลือกเครื่องมือ
    b.prop(D.bench, -330, 1.3, 1.15); b.prop(D.toolrack, -470, 1.9, 1.2); b.spot(540, 330, 1.8, 560); b.friend('mole', 'awake', -400, 1.12, 1.05);
      b.target(D.pane, 540, 320, 112);
    b.top((c = b.c) => { K.card(c, 640, 330, 236, 216, 'cream', 14); [['ทาสี', (d) => { P(d, B(-4, -4, 8, 26, 3), '#b8763f', 2); P(d, B(-13, -20, 26, 18,
      4), '#7cc8ff', 3); }], ['ซ่อม', (d) => { d.rotate(0.5); P(d, B(-4, -14, 8, 36, 3), '#b8763f', 2); P(d, B(-16, -22, 32, 15, 4), '#8f9ab5', 3); }],
      ['ล้าง', (d) => { P(d, Y([[-15, -14], [15, -14], [11, 18], [-11, 18]]), '#5fc0b0', 3); P(d, O(0, -14, 15, 5), '#d8f6ff', 0); }]].forEach(([t, f],
      i) => { if (i === 1) { c.fillStyle = '#ffd27a'; B(648, 338 + i * 67, 220, 66, 10)(c); c.fill(); } c.save(); c.translate(684, 372 + i * 67); f(c);
      c.restore(); K.text(c, t, 722, 383 + i * 67, 32, K.PLUM, 'left'); }); });
    b.wib(800, 452); b.mouse('right'); b.sign(434, 320, 'left', 'คลิกขวา', 'right'); b.goal('ช่วยช่างซ่อมบ้าน', (c, on) => { c.translate(0, 50);
      D.house(c); }, 0, 0);
  });
  K.add('s2z4', null, (b) => b.desk(['เปิดแฟ้มงานช่าง แล้วลบรูปที่ซ้ำ', 2], (c) => {
    K.running = ['folder']; [['pc', 'พีซีเครื่องนี้'], ['bin', 'ถังขยะ'], ['folder', 'งานช่าง']].forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t,
      i === 2, '#fff'));
    K.win(c, 250, 120, 860, 500, 'งานช่าง', 'folder', (d, w, h) => { [['pic', 'บ้าน'], ['pic', 'บ้าน (2)'], ['pic', 'ประตู'], ['note', 'รายการ'],
      ['folder', 'สี'], ['pic', 'ลิฟต์'], ['note', 'ราคา'], ['pic', 'ค้อน']].forEach(([n, t], i) => K.item(d, n, 118 + (i % 4) * 196,
      70 + Math.floor(i / 4) * 160, t, i === 1)); d.fillStyle = '#e6e9f0'; d.fillRect(w - 18, 0, 18, h); d.fillStyle = '#a9b2c4'; B(w - 14, 8, 10, 190,
      5)(d); d.fill(); });
    K.menu(c, 590, 262, ['เปิด', 'คัดลอก', 'ลบ', 'เปลี่ยนชื่อ'], 2); K.cursor(c, 690, 386);
  }));
})();
