// ภาพประกอบคำตอบของถามวับ เลขข้อละภาพ ขนาด 300x230 จุด 0,0 อยู่กลางภาพ  ข้อใหม่ที่ไม่มีภาพได้รูปวับกับเครื่องหมาย ?
(function () {
  const Game = window.Game, Art = window.Art, A = Game.ask, T = Game.text, K = T.askPic, U = Art.board, V = Art.view, Q = Art.paper, D = Art.paperProps,
    P = V.piece, B = V.box2, O = V.disc, Y = V.poly, S = Game.store, RED = '#d9302c', BLUE = '#2b8de0', LAT = S.port.LAT;
  const say = (c, t, x, y, s, k, f) => U.text(c, t, x, y, s || 28, k, 'center', f), at = (c, x, y, s, fn) => U.small(c, fn, x, y, s);
  const mouse = (c, x, y, how, s) => U.mouse(c, x, y, s || 0.8, how), key = (c, t, x, y, w, hot) => U.key(c, x - w / 2, y - 29, w, 58, t, null, hot ? 'hot'
    : '');
  const arrow = (c, p, k) => U.arrow(c, p, k || '#e8604a'), cross = (c, x, y, r, k, w) => { Q.line(c, [[x - r, y - r], [x + r, y + r]], w || 6, k);
    Q.line(c, [[x + r, y - r], [x - r, y + r]], w || 6, k); }, tick = (c, x, y) => Q.line(c, [[x - 14, y], [x - 4, y + 11], [x + 16, y - 13]], 8, '#3a8a4a');
  const folder = (c, x, y, s, t) => at(c, x, y, s, (d) => { P(d, B(-60, -52, 56, 30, 8), '#d98a1f', 4); P(d, B(-60, -36, 120, 84, 9), '#ffc83d', 6);
    if (t) say(d, t, 0, 18, 32); });
  // หน้าต่างโปรแกรม hot = ปุ่มมุมขวาบนที่ต้องกด 'x' หรือ 'max'
  const win = (c, x, y, w, h, hot, k) => { P(c, B(x, y, w, h, 9), '#fff', 7); P(c, B(x, y, w, 34, [9, 9, 0, 0]), k || '#cfe0fa', 0);
    const X = x + w - 22, M = X - 38; if (hot) { c.fillStyle = hot === 'x' ? RED : '#ffcf4a'; B((hot === 'x' ? X : M) - 18, y + 1, 36, 32, 5)(c); c.fill(); }
    Q.line(c, [[M - 46, y + 17], [M - 30, y + 17]], 3, PL); c.strokeStyle = PL; c.lineWidth = 3; c.strokeRect(M - 8, y + 9, 16, 16);
    cross(c, X, y + 17, 7, hot === 'x' ? '#fff' : PL, 3); }, PL = '#4a4058';
  const lines = (c, x, y, w, n) => { for (let i = 0; i < n; i++) { c.fillStyle = '#c4cbdc'; B(x, y + i * 20, w * (i % 2 ? 0.7 : 1), 8, 4)(c); c.fill(); } };
  // แถบล่างของจอ on = ช่องที่ชี้อยู่
  const bar = (c, y, on) => { P(c, B(-130, y, 260, 50, 10), '#e9eef8', 5); [0, 1, 2, 3].forEach((i) => { const x = -72 + i * 48; if (i === on) {
    c.fillStyle = '#ffcf4a'; B(x - 21, y + 4, 42, 42, 8)(c); c.fill(); } P(c, B(x - 14, y + 10, 28, 28, 6), ['#5bc8ff', '#ffc83d', '#6cc08a', '#ff936a'][i],
    2); }); };
  const page = (c, x, y, w, h) => { P(c, B(x, y, w, h, 6), '#fff', 5); }, duo = (c, who, x, y, s) => { const w = s * Art.PAPER_PAD;
    c.drawImage(Art.paperDuo(who, 'happy', s * 2, 0, false).img, x - w / 2, y - w / 2, w, w); };
  const pill = (c, t, y, w) => { P(c, B(-w / 2, y, w, 54, 27), '#fff', 5); say(c, t, 0, y + 37, 28, '#c9502c', LAT); };

  const PIC = {
    11: (c) => { c.fillStyle = 'rgba(255,214,90,.45)'; O(0, -4, 88)(c); c.fill(); c.fillStyle = 'rgba(255,240,170,.7)'; O(0, -4, 60)(c); c.fill();
      duo(c, 'wib', 0, -4, 108); arrow(c, [70, 84, 98, 84, 118, 84]); arrow(c, [-70, 84, -98, 84, -118, 84]); mouse(c, 0, 84, '', 0.36); },
    12: (c) => { folder(c, -72, -50, 0.86); say(c, K.icon, -72, 14, 26); mouse(c, -68, 72, 'double', 0.55); U.card(c, 20, -82, 108, 58, 'go', 14);
      say(c, K.button, 74, -44, 28); say(c, K.button, 74, 14, 26); mouse(c, 74, 72, 'left', 0.55); Q.line(c, [[0, -90], [0, 96]], 3, '#e8c89a'); },
    13: (c) => { mouse(c, -80, 6, 'right', 1.15); P(c, B(2, -76, 128, 158, 8), '#fff', 7); K.menu.forEach((t, i) => { if (!i) { c.fillStyle = '#ffe07a';
      B(8, -70, 116, 44, 6)(c); c.fill(); } U.text(c, t, 20, -38 + i * 50, 27, U.PLUM, 'left'); }); },
    14: (c) => { at(c, -92, -40, 0.9, D.fruit('apple')); mouse(c, -70, 56, 'hold', 0.62); arrow(c, [-52, -42, 0, -96, 54, -34]); at(c, 88, 44, 0.86,
      (d) => { P(d, Y([[-56, -30], [56, -30], [42, 44], [-42, 44]]), '#c98a50', 7); Q.line(d, [[-48, -4], [48, -4]], 5, '#8a5430'); }); },
    15: (c) => { mouse(c, -80, 6, 'wheel', 1.15); page(c, 6, -88, 118, 176); lines(c, 20, -68, 70, 8); c.fillStyle = '#d6dbe8'; B(102, -82, 16, 164, 8)(c);
      c.fill(); c.fillStyle = '#e8604a'; B(102, -46, 16, 58, 8)(c); c.fill(); },
    21: (c) => { P(c, B(-84, -92, 168, 178, 22), '#7c6488', 6); P(c, B(-84, -98, 168, 168, 22), D.grad(c, 0, -98, 0, 70, '#fff', '#e4d5e2'), 0);
      say(c, 'โ', -30, -28, 62, RED); say(c, 'ด', -30, 54, 68, '#3a8a4a'); say(c, 'F', 48, -42, 38, 'rgba(107,47,60,.4)'); },
    22: (c) => { at(c, -84, -34, 1, D.tile('ก', 'now')); at(c, 84, -34, 1, D.tile('A', 'now')); arrow(c, [-22, -44, 0, -44, 18, -44]);
      key(c, '~  `', 0, 66, 84, true); },
    23: (c) => { key(c, 'Shift', -70, 34, 124, true); say(c, '+', 12, 44, 40); key(c, 'a', 62, 34, 62, true); at(c, 0, -52, 0.86, D.tile('A', 'now')); },
    24: (c) => { key(c, 'Num', -80, -44, 92, true); c.fillStyle = '#3fdc6a'; O(-46, -64, 7)(c); c.fill(); arrow(c, [-80, 0, -80, 40, -30, 50]);
      ['7', '8', '9', '4', '5', '6', '1', '2', '3'].forEach((n, i) => key(c, n, 16 + (i % 3) * 54, -58 + Math.floor(i / 3) * 58, 54)); },
    25: (c) => { page(c, -122, -78, 244, 80); U.text(c, 'กา', -60, -20, 56, U.PLUM, 'left'); const x = -60 + U.width(c, 'กา', 56); U.text(c, 'ส', x, -20, 56,
      RED, 'left'); c.fillStyle = U.PLUM; c.fillRect(x + U.width(c, 'ส', 56) + 4, -68, 5, 60); key(c, '⌫  Backspace', 0, 60, 214, true); },
    26: (c) => { S.flower(c, 1, -78, -38, 0.62); S.flower(c, 1, 78, -38, 0.62); arrow(c, [-32, -46, 0, -62, 28, -48]); key(c, 'Ctrl', -98, 70, 78, true);
      key(c, 'C', -34, 70, 50, true); key(c, 'Ctrl', 42, 70, 78, true); key(c, 'V', 106, 70, 50, true); },
    31: (c) => { folder(c, -78, -44, 0.8); mouse(c, -8, -44, 'double', 0.52); arrow(c, [-78, 20, -78, 26, -78, 34]); win(c, 40, -88, 92, 76); bar(c, 52, 2); },
    32: (c) => { win(c, -122, -84, 244, 168, 'x'); lines(c, -100, -32, 150, 5); mouse(c, 100, 34, 'left', 0.62); },
    33: (c) => { c.save(); c.globalAlpha = 0.4; win(c, -84, -92, 168, 104); c.restore(); arrow(c, [24, 40, 24, 16, 0, -28]); bar(c, 48, 2); },
    34: (c) => { win(c, -122, -88, 244, 172, 'max', '#e4e9f4'); c.fillStyle = '#eef2fa'; c.fillRect(-122, -54, 244, 138); win(c, -104, -40, 126, 82);
      arrow(c, [26, 46, 60, 60, 88, 68]); },
    35: (c) => { win(c, -124, -92, 160, 104, '', '#ffd9a0'); win(c, -30, -62, 156, 98); bar(c, 54, 2); },
    41: (c) => { key(c, 'Ctrl', -66, -48, 96, true); say(c, '+', 0, -38, 38); key(c, 'S', 48, -48, 62, true); at(c, 0, 48, 0.84, D.saveBtn); },
    42: (c) => { folder(c, -88, -52, 0.68); folder(c, 0, 0, 0.68); page(c, 62, 20, 58, 74); lines(c, 72, 38, 36, 3); arrow(c, [-46, -28, -44, -18, -44, -10]);
      arrow(c, [38, 34, 40, 44, 46, 52]); },
    43: (c) => { page(c, -118, -84, 100, 116); S.pic(c, 'แมว', -68, -26, 82); page(c, 18, -84, 100, 116); S.pic(c, 'แมว', 68, -26, 82); say(c, K.good,
      -68, 66, 28);
      say(c, K.bad, 68, 66, 28); tick(c, -68, 90); cross(c, 68, 88, 11, RED, 7); },
    44: (c) => { S.pic(c, 'แมว', -58, -66, 74); S.pic(c, 'ปลา', 58, -66, 74); arrow(c, [-44, -20, -34, -10, -26, -2]); arrow(c, [44, -20, 34, -10, 26, -2]);
      folder(c, 0, 48, 1.02); },
    45: (c) => { key(c, 'Ctrl', -56, 62, 96, true); say(c, '+', 12, 72, 38); key(c, 'Z', 60, 62, 62, true); c.lineWidth = 14; c.strokeStyle = '#e8604a';
      c.beginPath(); c.arc(4, -36, 44, -2.4, 1.9); c.stroke(); Y([[-60, -70], [-14, -92], [-18, -42]])(c); c.fillStyle = '#e8604a'; c.fill(); },
    51: (c) => { S.port.boat(c, 'chrome', -68, 0, 0.44); S.port.boat(c, 'edge', 70, 0, 0.44); },
    52: (c) => { S.port.isle(c, 'coco', 0, 96, 0.72); },
    53: (c) => { S.pic(c, 'บ้าน', 0, -28, 140); P(c, B(62, -66, 78, 40, 6), '#fff', 3); say(c, K.no, 101, -36, 27); say(c, K.house, 0, 98, 27); },
    54: (c) => { pill(c, 'ปลา', -84, 220); P(c, O(76, -57, 11), '#fff', 0); c.lineWidth = 5; c.strokeStyle = BLUE; O(76, -58, 10)(c); c.stroke();
      Q.line(c, [[83, -50], [92, -41]], 5, BLUE); [0, 1].forEach((i) => { P(c, B(-110, -10 + i * 52, 220, 44, 8), i ? '#fff' : '#ffe07a', 4);
        S.pic(c, i ? 'เรือ' : 'ปลา', -84, 12 + i * 52, 34); lines(c, -54, 2 + i * 52, 130, 2); }); },
    55: (c) => { K.tabs.forEach((t, i) => { P(c, B(-124 + i * 82, -78, 78, 48, [10, 10, 0, 0]), i === 1 ? '#fff' : '#cbd6ea', 3); say(c, t,
      -85 + i * 82, -46, 26);
    }); P(c, B(-124, -34, 248, 116, [0, 8, 8, 8]), '#fff', 5); S.pic(c, K.shown, 0, 24, 92); mouse(c, 98, 34, 'left', 0.5); },
    56: (c) => { win(c, -118, -80, 236, 138, 'x', '#ffd23f'); say(c, K.prize, 0, 4, 32, RED); U.card(c, -56, 18, 112, 30, 'red', 9);
      c.strokeStyle = '#e8604a'; c.lineWidth = 7; O(96, -63, 28)(c); c.stroke(); cross(c, 0, 33, 24, 'rgba(70,20,40,.8)', 7); },
    61: (c) => { P(c, B(-120, -84, 240, 140, 12), '#f3f5fb', 7); lines(c, -100, -62, 90, 4); c.strokeStyle = RED; c.lineWidth = 10; c.beginPath();
      c.arc(70, 2, 26, -1, 4.14); c.stroke(); Q.line(c, [[70, -34], [70, -6]], 10, RED); c.strokeStyle = '#ffcf4a'; c.lineWidth = 6; O(70, 0, 44)(c);
        c.stroke();
      bar(c, 52, 0); },
    62: (c) => { P(c, O(0, -22, 70), '#fff', 7); c.strokeStyle = '#e8604a'; c.lineWidth = 8; O(0, -22, 62)(c); c.stroke(); for (let i = 0; i < 12; i++) {
      const a = i * 0.5236; Q.line(c, [[Math.sin(a) * 48, -22 - Math.cos(a) * 48], [Math.sin(a) * 54, -22 - Math.cos(a) * 54]], 5, U.PLUM); }
    Q.line(c, [[0, -22], [0, -62]], 7, U.PLUM); Q.line(c, [[0, -22], [26, -8]], 7, U.PLUM); say(c, K.minute, 0, 92, 34); },
    63: (c) => { mouse(c, -76, -8, '', 1.05); P(c, B(-22, -30, 150, 76, 10), '#5b4390', 6); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++)
      P(c, B(-12 + i * 22, -20 + j * 20, 18, 15, 3), '#fff', 0); say(c, '?', -76, 104, 54, RED); say(c, '?', 54, 104, 54, RED); }
  };
  const none = (c) => { duo(c, 'wab', -44, 0, 150); say(c, '?', 74, 42, 130, '#c9484e'); };
  A.pic = (box, no) => { const [v, c] = Q.canvas(600, 460); c.scale(2, 2); c.translate(150, 115); c.lineCap = c.lineJoin = 'round'; (PIC[no] || none)(c);
    v.style.width = '300px'; v.style.height = '230px'; box.append(v); };
})();
