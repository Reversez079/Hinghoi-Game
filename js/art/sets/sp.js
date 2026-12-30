// ด่านพิเศษ ไปรษณีย์หิ่งห้อย เช้าวันใหม่: ฉาก ของ และแสตมป์
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly;
  const CR = '#fff0d0', PL = '#6b2f3c', FONT = "Kodchasan, 'Noto Sans Thai Looped', sans-serif"; Art.sets = Art.sets || {};
  const text = (c, t, x, y, s, k, al) => { c.fillStyle = k || PL; c.font = `700 ${s}px ${FONT}`; c.textAlign = al || 'center'; c.fillText(t, x, y); };
  Art.sets.sp = { sky: ['#6ab8f0', '#bfe6ff', '#fff0c8'], back: [[D.dayTown, 0, 2.9, 1600, 420, 30]], wall: ['#c9705a', '#f0b078'], hole: [-150, -500,
    300, 220],
    trim: '#fff0c4', roof: '#7a3a4c', floor: ['tile', ['#ffe6b8', '#e8a878']], night: '#8a78a8' };
  Art.sets.sptown = { sky: ['#5ab0ee', '#bfe6ff', '#fff2cc'], back: [[(c) => D.knoll(c, ['#8fd08a', '#6fb87a']), 0, 3, 1800, 300, 0]], floor: ['grass',
    ['#7cc46a', '#5fae58']], night: '#8a80b0' };
  D.envelope = (c) => { P(c, B(-60, -40, 120, 82, 8), g(c, 0, -40, 0, 42, '#fffdf4', '#ffe4bc'), 6); Q.line(c, [[-56, 38], [-14, 2]], 3, '#e0b088');
    Q.line(c, [[56, 38], [14, 2]], 3, '#e0b088');
    P(c, Y([[-58, -38], [58, -38], [0, 12]]), '#fff3d8', 4); P(c, O(0, 6, 13), '#e2493b', 3); };
  // ชั้นช่องจดหมายหลังเคาน์เตอร์
  D.pigeon = (c) => { P(c, B(-300, -330, 600, 330, 10), g(c, 0, -330, 0, 0, '#a8583c', '#743726'), 9);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) { const x = -286 + i * 82, y = -316 + j * 78; P(c, B(x, y, 74, 68, 6), '#4a2438', 0);
      if ((i * 3 + j * 5) % 4) for (let k = 0; k < 3; k++) P(c, B(x + 8 + k * 7, y + 30 - k * 6, 46, 34 + k * 6, 3), ['#fff3d8', '#bfe6ff',
        '#ffd0c0'][(i + k) % 3], 2); } };
  D.counter = (c) => { P(c, B(-420, -118, 840, 118, 8), g(c, 0, -118, 0, 0, '#3fb3ae', '#14686f'), 9); for (let i = 0; i < 6; i++) P(c, B(-400 + i * 136,
    -86, 120, 72, 8), 'rgba(255,255,255,.14)', 0);
    P(c, B(-440, -136, 880, 26, 7), g(c, 0, -136, 0, -110, '#ffd9a0', '#d9985c'), 7); };
  D.mailbox = (c) => { P(c, B(-14, -70, 28, 70, 4), '#8a5430', 5); P(c, B(-58, -210, 116, 146, [54, 54, 10, 10]), g(c, 0, -210, 0, -64, '#ff7a5a',
    '#cf3a3a'), 9); P(c, B(-38, -156, 76, 14, 6), '#5a1a2c', 0);
    c.save(); c.translate(0, -104); c.scale(0.5, 0.5); D.envelope(c); c.restore(); P(c, B(56, -176, 10, 58, 3), '#ffcf4a', 4); P(c, B(58, -180, 36, 24,
      4), '#ffcf4a', 4); };
  // ตู้จดหมายหน้าบ้านที่เสีย bad = fix เอียงและร้าว paint สีลอก wash เปื้อนโคลน ''  ดีแล้ว มีจดหมายอยู่ข้างใน  ฐานอยู่ที่ 0,0
  D.postbox = (bad) => (c) => { const lean = bad === 'fix' ? -0.2 : 0, coat = bad === 'paint' ? ['#d8ccd0', '#a08e9c'] : ['#ff7a5a', '#cf3a3a'];
    P(c, B(-13, -72, 26, 72, 4), '#8a5430', 5); c.save(); c.translate(0, -66); c.rotate(lean); P(c, B(-66, -138, 132, 138, [62, 62, 10, 10]), g(c, 0, -138, 0,
      0,
      ...coat), 9); P(c, B(-44, -84, 88, 15, 6), '#5a1a2c', 0); const flag = bad ? [54, -40, 0.9] : [58, -112, 0]; c.save(); c.translate(flag[0], flag[1]);
    c.rotate(flag[2]); P(c, B(0, -4, 9, 56, 3), '#ffcf4a', 4); P(c, B(1, -8, 36, 24, 4), '#ffcf4a', 4); c.restore();
    if (!bad) { c.save(); c.translate(0, -34); c.scale(0.52, 0.52); D.envelope(c); c.restore(); }
    if (bad === 'fix') { Q.line(c, [[-34, -128], [-14, -104], [-30, -88], [-6, -58], [-20, -36], [2, -10]], 6, PL); Q.line(c, [[-14, -104], [14, -98]], 5,
      PL); }
    if (bad === 'paint') [[-40, -108, 20, 12], [22, -118, 24, 13], [-26, -30, 26, 14], [36, -44, 15, 20]].forEach(([x, y, w, h]) => { O(x, y, w, h)(c);
      c.fillStyle = '#e2543f'; c.fill(); });
    if (bad === 'wash') [[-36, -104, 22, 17], [28, -52, 28, 20], [-22, -26, 24, 15], [36, -112, 13, 11], [0, -122, 11, 9]].forEach(([x, y, w,
      h]) => { O(x, y, w, h)(c);
      c.fillStyle = '#7a5334'; c.fill(); });
    c.restore(); };
  // พัสดุ มีชื่อที่ส่ง
  D.parcel = (t, k) => (c) => { P(c, B(-66, -56, 132, 116, 9), g(c, 0, -56, 0, 60, ...(k || ['#f0c890', '#c08a50'])), 8);
    c.fillStyle = 'rgba(255,248,220,.65)'; c.fillRect(-13, -54, 26, 112);
    P(c, B(-54, -8, 108, 46, 7), '#fffaf0', 4); text(c, t, 0, 25, 28); P(c, B(28, -48, 28, 30, 3), '#e2604a', 2); };
  // ช่องหย่อนพัสดุ
  D.chute = (t, fn, k) => (c) => { P(c, B(-88, -250, 176, 250, [60, 60, 8, 8]), g(c, 0, -250, 0, 0, ...k), 9); P(c, B(-64, -146, 128, 126, 14), '#3a1f3c',
    0); P(c, B(-64, -34, 128, 18, 5), '#ffd9a0', 4);
    c.save(); c.translate(0, -212); fn(c); c.restore(); P(c, B(-70, -168, 140, 42, 9), '#fffaf0', 5); text(c, t, 0, -137, 29); };
  D.belt = (c) => { P(c, B(-430, -58, 860, 58, 26), g(c, 0, -58, 0, 0, '#7a6a98', '#443660'), 8); for (let i = 0; i < 13; i++) P(c, O(-396 + i * 66, -27,
    16), '#b8a8d0', 3); P(c, B(-440, -74, 880, 20, 9), '#5a4a78', 5); };
  // แสตมป์ on = ได้แล้ว
  D.stamp = (name, on, k) => (c) => { if (!on) { c.save(); c.setLineDash([9, 8]); c.lineWidth = 3.5; c.strokeStyle = 'rgba(107,47,60,.32)'; B(-42, -48,
    84, 96, 8)(c); c.stroke(); c.restore(); return; }
    P(c, (d) => { d.beginPath(); d.rect(-46, -52, 92, 104); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { d.moveTo(-39 + i * 13 + 4, s * 52);
      d.arc(-39 + i * 13, s * 52, 4, 0, 7); } }, '#fffdf6', 5);
    P(c, B(-37, -43, 74, 86, 4), g(c, 0, -43, 0, 43, ...k), 0); if (name === 'all') { c.scale(0.72, 0.72); D.starDraw(c); return; }
    if (name === 'sky') { c.scale(0.76, 0.76); D.topicStar(2)(c); return; }
    const f = Art.friend(name, 'awake'); c.save(); B(-37, -43, 74, 86, 4)(c); c.clip(); c.drawImage(f.img, -52, -56, 104, 104); c.restore(); };
})();
