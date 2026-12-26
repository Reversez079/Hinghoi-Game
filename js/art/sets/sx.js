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
})();
