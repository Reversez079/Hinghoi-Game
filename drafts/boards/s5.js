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
})();
