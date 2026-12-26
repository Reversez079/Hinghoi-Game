// ด่าน 6 โรงเก็บของ ตีห้า: ฉาก ของ และเป้า
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, I = '#4a2f52',
    CR = '#fff0d0', PL = '#6b2f3c', FONT = "Kodchasan, 'Noto Sans Thai Looped', sans-serif"; Art.sets = Art.sets || {};
  const base = { back: [[D.town, 0, 2.9, 1540, 360, 40]], wall: ['#8a5a48', '#c89068'], hole: [-420, -500, 280, 230], trim: '#ffcf7a', roof: '#3a2440',
    floor: ['plank', ['#c08a60', '#a87650']] };
  Art.sets.s6 = { ...base, sky: ['#4a5ab0', '#c08ac0', '#ffc0a0'], stars: 10, night: '#5a5098' }; Art.sets.s6storm = { ...base, sky: ['#23284a',
    '#4a5478', '#7a86a0'], night: '#343a72' };
  const text = (c, t, x, y, s, k) => { c.fillStyle = k || PL; c.font = `700 ${s}px ${FONT}`; c.textAlign = 'center'; c.fillText(t, x, y); };
  // กล่องเก็บงาน มีป้ายชื่อ glow = บันทึกแล้ว ghost = ยังไม่บันทึก
  D.fbox = (name, fn, st) => (c) => {
    if (st === 'ghost') { c.save(); c.globalAlpha = 0.55; c.setLineDash([12, 10]); c.lineWidth = 6; c.strokeStyle = '#cfd6f0'; B(-74, -78, 148, 150,
      14)(c); c.stroke(); c.globalAlpha = 0.35; if (fn) fn(c); c.restore(); return; }
    P(c, B(-78, -62, 156, 138, 12), g(c, 0, -62, 0, 76, '#f0c890', '#c08a50'), 9); P(c, Y([[-78, -58], [-58, -86], [58, -86], [78, -58]]), '#ffe0b0',
      4); P(c, B(-16, -86, 32, 50, 2), 'rgba(255,248,220,.7)', 0); c.save(); c.translate(0, -6); c.scale(0.86, 0.86); if (fn) fn(c); c.restore(); P(c,
        B(-66, 36, 132, 34, 8), '#fffaf0', 4); text(c, name, 0, 62, 25); if (st === 'glow') { P(c, O(62, -66, 21), '#3fc870', 5); Q.line(c, [[52, -66],
          [60, -57], [73, -75]], 5.5, '#fff'); }
  };
  D.easel = (c) => { for (const e of [-1, 1]) Q.line(c, [[e * 30, -250], [e * 104, 0]], 13, '#a8683c'); P(c, B(-128, -250, 256, 180, 10), CR, 9); P(c,
    B(-116, -238, 232, 156, 5), '#ffffff', 2); P(c, B(-138, -74, 276, 15, 4), '#c98a58', 5); };
  D.saveBtn = (c) => { P(c, B(-86, -38, 172, 80, 20), '#a8683c', 8); P(c, B(-86, -44, 172, 78, 20), g(c, 0, -44, 0, 34, '#ffe07a', '#ffa62e'), 3); P(c,
    B(-68, -30, 48, 48, 6), '#3a84c8', 4); P(c, B(-58, -30, 26, 17, 2), '#e8eef6', 0); P(c, B(-60, -4, 32, 22, 3), '#fff', 0); text(c, 'บันทึก', 30, 6, 29); };
  D.shelf6 = (names) => (c) => { P(c, B(-250, -310, 500, 310, 10), g(c, 0, -310, 0, 0, '#a86a48', '#7a4636'), 9); names.forEach((t, i) => {
    const x = -160 + (i % 3) * 160; P(c, B(x - 72, -296, 144, 212, 8), '#5a3040', 0); P(c, B(x - 66, -122, 132, 40, 7), '#fffaf0', 5); text(c, t, x,
      -93, 28); P(c, B(x - 62, -200, 60, 22, 7), '#e09a2c', 3); P(c, B(x - 62, -184, 124, 58, 8), g(c, 0, -184, 0, -126, '#ffd86a', '#f0a83a'), 5); });
        P(c, B(-250, -76, 500, 12, 2), '#d99a68', 4); };
  D.cloner = (c) => { P(c, B(-240, -44, 480, 46, 10), g(c, 0, -44, 0, 0, '#8f7cf0', '#5a46b8'), 8); for (const x of [-150, 150]) { P(c, O(x, -44, 88,
    21), '#c8bcff', 5); P(c, O(x, -47, 66, 14), '#7cf0e0', 0); } P(c, B(-46, -150, 92, 108, [30, 30, 4, 4]), '#ffcf4a', 6); P(c, O(0, -104, 26), '#fff',
      4); Y([[-14, -114], [4, -114], [4, -124], [20, -104], [4, -84], [4, -94], [-14, -94]])(c); c.fillStyle = '#5a46b8'; c.fill(); };
  D.rewind = (c) => { P(c, O(0, 0, 66), '#ffcf7a', 8); P(c, O(0, 0, 54), '#fffaf0', 3); for (let i = 0; i < 12; i++) { const a = i * 0.5236; Q.line(c,
    [[Math.cos(a) * 43, Math.sin(a) * 43], [Math.cos(a) * 49, Math.sin(a) * 49]], 4, PL); } c.beginPath(); c.arc(0, 0, 26, -0.4, 3.9, false);
      c.lineWidth = 9; c.strokeStyle = '#d9493d'; c.stroke(); Y([[12, -30], [40, -18], [14, 4]])(c); c.fillStyle = '#d9493d'; c.fill(); };
  D.lampOff = (on) => (c) => { Q.line(c, [[0, -120], [0, -34]], 5, '#8a5430'); P(c, Y([[-22, -36], [22, -36], [52, 6], [-52, 6]]),
    on ? '#ffb04a' : '#6a6a90', 6); P(c, O(0, 14, 16), on ? '#fff6c0' : '#4a4a70', 3); };
})();
