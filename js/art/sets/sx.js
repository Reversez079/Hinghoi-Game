// โหมดท้าทาย หอดูดาว กลางคืนบนยอดเขา: ฉากและของ
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, PL = '#6b2f3c',
    FONT = "Kodchasan, 'Noto Sans Thai Looped', sans-serif"; Art.sets = Art.sets || {};
  Art.sets.sx = { sky: ['#0f1a4c', '#2f3f96', '#8a6ac0'], stars: 120, back: [[(c) => D.hills(c, ['#3a4a94', '#2c3a7c']), 0, 3, 1800, 240, 0]],
    floor: ['stone', ['#6a78b8', '#3a4684']], night: '#5a5aa8' };
  Art.sets.sxroom = { sky: ['#0f1a4c', '#2f3f96'], stars: 60, back: [], wall: ['#2f3f86', '#5a6ab8'], hole: [-150, -520, 300, 200], trim: '#ffcf7a',
    roof: '#1a2258', floor: ['plank', ['#7a6aa8', '#66589a']], night: '#5a5aa0' };
  D.scope = (c) => { for (const x of [-60, 0, 60]) Q.line(c, [[0, -120], [x, 0]], 11, '#a8683c'); c.save(); c.translate(0, -130); c.rotate(-0.55); P(c,
    B(-110, -28, 170, 56, 8), g(c, 0, -28, 0, 28, '#ffd98a', '#d98a3a'), 8); P(c, B(56, -38, 70, 76, 8), g(c, 0, -38, 0, 38, '#ff936a', '#cf4038'), 7);
    P(c, B(-136, -18, 30, 36, 6), '#5a3a6a', 5); c.restore(); P(c, O(0, -126, 16), '#ffcf4a', 4); };
  // ดาวหัวข้อ st: 0 ยังไม่ลอง 1 ลองแล้ว 2 เก่งแล้ว
  D.topicStar = (st) => (c) => { const p = []; for (let i = 0; i < 10; i++) { const q = i % 2 ? 24 : 48; p.push([Math.sin(i * 0.628) * q,
    -Math.cos(i * 0.628) * q]); } P(c, Y(p), g(c, 0, -48, 0, 40, ...[['#c8d0f4', '#8a98d0'], ['#fff6c0', '#ffc23e'], ['#fff6c0', '#ff9a3a']][st]), 6);
    if (st) for (const e of [-1, 1]) { O(e * 9, -1, 3.2, 4.8)(c); c.fillStyle = '#4a2f52'; c.fill(); } if (st) Q.curve(c, [-7, 9, 0, 15, 7, 9], 3.4,
    '#4a2f52'); };
  // ชั้นวางตามชนิดไฟล์
  D.bin = (t, sub, k) => (c) => { P(c, B(-120, -150, 240, 150, 14), g(c, 0, -150, 0, 0, ...k), 9); P(c, B(-104, -136, 208, 60, 10), 'rgba(30,14,60,.55)',
    0); P(c, B(-104, -66, 208, 54, 9), '#fffaf0', 4); c.fillStyle = PL; c.textAlign = 'center'; c.font = `700 28px ${FONT}`; c.fillText(t, 0, -30); void sub; };
  D.fileCard = (name, ext, fn, k) => (c) => { P(c, (d) => { d.beginPath(); d.moveTo(-56, -72); d.lineTo(30, -72); d.lineTo(56, -46); d.lineTo(56, 72);
    d.lineTo(-56, 72); d.closePath(); }, '#fffdf6', 7); P(c, Y([[30, -72], [30, -46], [56, -46]]), '#d8cce4', 2); c.save(); c.translate(0, -18);
    c.scale(0.66, 0.66); fn(c); c.restore(); P(c, B(-50, 28, 100, 38, 7), k, 0); c.fillStyle = '#fff'; c.textAlign = 'center';
    c.font = `700 26px ${FONT}`; c.fillText(ext, 0, 56); c.fillStyle = PL; void name; };
  D.noteDraw = (c) => { Q.line(c, [[-14, 26], [-14, -30], [28, -40], [28, 16]], 7, '#8459d6'); P(c, O(-25, 26, 14, 11), '#8459d6', 3); P(c, O(17, 17, 14,
    11), '#8459d6', 3); };
  D.pageDraw = (c) => { for (let i = 0; i < 4; i++) Q.line(c, [[-36, -26 + i * 17], [36 - (i === 3) * 26, -26 + i * 17]], 6, '#3a84c8'); };
  // ---- ดาว 5: หัวสัตว์สี ๆ บนการ์ดเว็บ  INK = [สีตัว, สีหูข้างใน, สีตา]
  const INK = { ดำ: ['#4a4360', '#332c48', '#ffe07a'], ขาว: ['#fff6ea', '#e8d4dc', '#4a2f52'], ส้ม: ['#ffb86a', '#e88a3a', '#4a2f52'],
    ฟ้า: ['#a8d8ff', '#6aa8dc', '#4a2f52'] };
  D.skyHead = (kind, col) => (c) => { const [k, dark, eye] = INK[col], both = (fn) => { fn(-1); fn(1); };
    if (kind === 'กระต่าย') both((e) => { P(c, O(e * 16, -42, 11, 32), k, 4); O(e * 16, -40, 5, 22)(c); c.fillStyle = dark; c.fill(); });
    if (kind === 'หมี') both((e) => { P(c, O(e * 30, -24, 14), k, 4); O(e * 30, -24, 7)(c); c.fillStyle = dark; c.fill(); });
    if (kind === 'แมว') both((e) => P(c, Y([[e * 37, -4], [e * 35, -42], [e * 9, -26]]), k, 4));
    P(c, O(0, 6, 40, 34), k, 4); if (kind === 'หมา') both((e) => P(c, O(e * 38, 2, 12, 26), dark, 3));
    both((e) => { O(e * 14, 2, 5, 7)(c); c.fillStyle = eye; c.fill(); }); P(c, kind === 'แมว' || kind === 'กระต่าย' ? Y([[-5, 13], [5, 13], [0, 19]])
      : O(0, 16, 8, 6), kind === 'แมว' || kind === 'กระต่าย' ? '#ff9ab8' : '#2a1a34', 2); };
  D.skyCar = (col) => (c) => { P(c, B(-46, 6, 92, 24, 9), INK[col][0], 4); for (const e of [-1, 1]) P(c, O(e * 26, 32, 10), '#1c1628', 3); };

  // ---- ดาว 6: แฟ้มและไดรฟ์ มีรูปบอกว่าข้างในคืออะไร
  const man = (c, x, y, s, k) => { P(c, O(x, y - 12 * s, 13 * s), k, 3); P(c, B(x - 20 * s, y + 5 * s, 40 * s, 26 * s, [18 * s, 18 * s, 4, 4]), k, 3); };
  const MARK = { Music: D.noteDraw, Documents: D.pageDraw, Pictures: (c) => { P(c, B(-40, -32, 80, 64, 5), '#bfe6ff', 3); P(c, Y([[-36, 28], [-10, -8],
    [8, 14], [18, 2], [36, 28]]), '#3fa563', 0); O(18, -14, 8)(c); c.fillStyle = '#ffc23e'; c.fill(); }, Users: (c) => { man(c, -16, 0, 0.9, '#5cc09a');
      man(c, 18, 4, 0.9, '#3a84c8'); }, wibwab: (c) => { P(c, O(-20, -10, 15, 20), '#e4f4ff', 3); P(c, O(20, -10, 15, 20), '#e4f4ff', 3);
        P(c, O(0, 0, 15, 26), '#ffcf4a', 4); O(0, 14, 9, 8)(c); c.fillStyle = '#fff6b0'; c.fill(); }, Public: (c) => man(c, 0, 0, 1.2, '#8459d6'),
    Windows: (c) => { for (let i = 0; i < 8; i++) { c.save(); c.rotate(i * 0.785); P(c, B(-6, -34, 12, 16, 3), '#8a98b8', 0); c.restore(); }
      P(c, O(0, 0, 25), '#8a98b8', 4); O(0, 0, 10)(c); c.fillStyle = '#fffaf0'; c.fill(); } };
  D.skyFold = (name) => (c) => { P(c, B(-92, -78, 84, 40, 10), '#d98f1f', 5); P(c, B(-92, -58, 184, 124, 12), g(c, 0, -58, 0, 66, '#ffdf7a', '#f0a52a'), 8);
    if (!MARK[name]) return; P(c, B(-34, -28, 68, 62, 10), 'rgba(255,253,246,.92)', 0); c.save(); c.translate(0, 3); c.scale(0.6, 0.6); MARK[name](c);
    c.restore(); };
  D.skyDrive = (name) => (c) => { P(c, B(-92, -40, 184, 92, 14), g(c, 0, -40, 0, 52, '#e4e8f8', '#98a4cc'), 8); P(c, B(-76, 18, 152, 18, 9), '#5a628c', 0);
    P(c, O(66, 27, 5), '#8af0a8', 0); c.fillStyle = PL; c.textAlign = 'center'; c.font = `700 40px ${FONT}`; c.fillText(name, 0, 6); };

  // ---- ดาว 8: วาฬ แม่กุญแจ และแว่นขยาย
  D.whale = (c) => { P(c, (d) => { d.beginPath(); d.moveTo(-100, 4); d.bezierCurveTo(-90, -60, 40, -50, 70, -4); d.quadraticCurveTo(86, -4, 102, -32);
    d.quadraticCurveTo(108, 16, 70, 26); d.quadraticCurveTo(-30, 52, -100, 4); d.closePath(); }, '#3a4a84', 5); O(-64, -2, 5)(c); c.fillStyle = '#fff';
      c.fill();
    Q.curve(c, [-40, -46, -44, -66, -60, -62], 5, '#e4f4ff'); Q.curve(c, [-40, -46, -36, -66, -20, -62], 5, '#e4f4ff'); };
  D.lockDraw = (c) => { c.strokeStyle = '#7a5a2a'; c.lineWidth = 5; c.beginPath(); c.arc(0, -8, 8, Math.PI, 0); c.stroke(); P(c, B(-13, -8, 26, 21, 5),
    '#ffcf4a', 2); };
  D.lensDraw = (col) => (c) => { c.strokeStyle = col; c.lineWidth = 5; O(-3, -3, 10)(c); c.stroke(); Q.line(c, [[5, 5], [14, 14]], 6, col); };
})();
