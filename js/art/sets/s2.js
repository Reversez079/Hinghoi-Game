// ด่าน 2 บ้านช่างเคาะ ตีหนึ่ง: ฉาก ของ และเป้า
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52',
    CR = '#fff0d0'; Art.sets = Art.sets || {};
  Art.sets.s2 = { sky: ['#1f2470', '#6a4bb0', '#c46aa8'], stars: 30, back: [[D.town, 0, 2.9, 1540, 360, 40]], wall: ['#8c4660', '#c2705f'], brick: 1,
    hole: [360, -490, 300, 240], roof: '#3a1f4c', floor: ['plank', ['#c98a58', '#b87848']], night: '#544a96' };
  // ประตู kind: knock = ห่วงเคาะ (สองที) bell = กระดิ่ง (ทีเดียว) open = คนตื่นแล้ว
  D.door = (kind, k) => (c) => {
    const col = [['#3fb3ae', '#1a7078'], ['#ff936a', '#cf4038'], ['#8f7cf0', '#5a46b8']][k % 3]; P(c, B(-84, -236, 168, 236, [84, 84, 0, 0]), CR, 8);
    if (kind === 'open') { P(c, B(-70, -222, 140, 222, [70, 70, 0, 0]), g(c, 0, -222, 0, 0, '#fff3a8', '#ffb53e'), 0); P(c, Y([[-70, -170], [-112,
      -186], [-112, 10], [-70, 0]]), g(c, -112, 0, -70, 0, ...col), 6); return; }
    P(c, B(-70, -222, 140, 222, [70, 70, 0, 0]), g(c, 0, -222, 0, 0, ...col), 5); for (const x of [-34, 34]) { c.fillStyle = 'rgba(255,255,255,.16)';
      B(x - 25, -96, 50, 78, 6)(c); c.fill(); } P(c, O(48, -112, 8), '#ffcf4a', 4);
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
})();
