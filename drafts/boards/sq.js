(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.sq, MAP = Art.sets.sqmap,
    LAT = "'Noto Sans Thai Looped', sans-serif", none = () => {}, ASK = window.Game.text.askCats;
  const badge = (c, n, x, y, k, s) => { P(c, B(x, y, s * 1.5, s, s * 0.28), k, 4); K.text(c, String(n), x + s * 0.75, y + s * 0.75, s * 0.7, K.PLUM); };
  const step = (c, n, x, y) => { P(c, O(x, y, 23), '#ffcf4a', 5); K.text(c, String(n), x, y + 11, 30); };
  K.add('sqz1', MAP, (b) => { // แผนที่ใหม่ 9 ด่าน กับ 3 ที่พิเศษ
    b.dark(0.35); b.top((c = b.c) => { const N = [['1', 'สวนมืด', 'chick'], ['2', 'ช่างเคาะ', 'mole'], ['3', 'สวนผลไม้', 'snail'], ['4', 'ป่าอักษร',
      'worm'], ['5', 'หอหน้าต่าง', 'owl'], ['6', 'โรงเก็บของ', 'hamster'], ['7', 'ท่าเรือเน็ต', 'crab'], ['8', 'อ่าวหมึก', 'octo'], ['9', 'เมืองตื่น', 0]];
      N.forEach(([n, t, f], i) => { const x = 196 + (i % 5) * 180, y = i < 5 ? 112 : 272; K.card(c, x, y, 164, 142, 'cream', 14); if (f) K.face(c, f,
        x + 82, y + 46, 118); else K.small(c, D.starDraw, x + 82, y + 54, 0.9); K.text(c, t, x + 82, y + 130, 25); P(c, O(x + 8, y + 10, 20), '#ffcf4a',
        4); K.text(c, n, x + 8, y + 20, 27); });
      [['ไปรษณีย์', 'เล่นรอเพื่อน', D.envelope, 'nav', 0.58], ['หอดูดาว', 'ท้าทาย', D.topicStar(1), 'nav', 0.95], ['ถามวับ', 'สงสัยตรงไหน', 0, 'go',
        1]].forEach(([t, d, f, k, s], i) => { const x = 236 + i * 276, y = 448; K.card(c, x, y, 256, 150, k, 18); if (f) K.small(c, f, x + 58, y + 74, s);
        else K.text(c, '?', x + 62, y + 104, 88, '#c9484e'); K.text(c, t, x + 178, y + 68, 32, k === 'go' ? K.PLUM : '#fff'); K.text(c, d, x + 178,
        y + 110, 24, k === 'go' ? '#8a4a3c' : '#d8fff8'); }); });
    b.wib(1034, 566, 'happy'); b.mouse('left'); b.goal('จะไปไหนดี', none, 0, 0);
  });
  K.add('sqz2', T, (b) => { // เลือกคำถาม หรือกดเลขที่ครูบอก
    b.dark(0.3); b.top((c = b.c) => { ASK.forEach(([n, t, k], i) => { const on = i === 1, y = 110 + i * 84; P(c, B(180, y, on ? 232 : 216, 74, 14),
      on ? '#fffaf0' : 'rgba(255,250,240,.82)', 6); P(c, O(214, y + 37, 21), k, 3); K.text(c, n, 214, y + 47, 28); K.text(c, t, 246, y + 47, 27, K.PLUM,
      'left'); });
      K.card(c, 420, 110, 440, 494, 'cream', 16); ASK[1][3].forEach(([n, t], i) => { const y = 124 + i * 79; if (!i) { c.fillStyle = '#ffd27a'; B(430,
        y, 420, 72, 12)(c); c.fill(); } badge(c, n, 444, y + 14, '#ffb93e', 44); K.text(c, t, 526, y + 47, 28, K.PLUM, 'left'); });
      K.card(c, 882, 110, 210, 494, 'go', 16); K.text(c, 'ครูบอกเลข', 987, 154, 30); [['2', 1], ['1', 1]].forEach(([t], i) => { P(c, B(906 + i * 86, 172,
        76, 84, 12), '#fff', 4); K.text(c, t, 944 + i * 86, 234, 56, '#c9502c'); }); for (let i = 0; i < 9; i++) K.key(c, 902 + (i % 3) * 59,
        276 + Math.floor(i / 3) * 58, 57, 56, String(i + 1), null, ''); K.key(c, 902, 450, 57, 56, '0', null, ''); K.key(c, 961, 450, 116, 56, '⌫', null,
        ''); K.card(c, 906, 524, 162, 60, 'nav', 14); K.text(c, 'ไปเลย', 987, 566, 31, '#fff'); });
    b.wib(1040, 572, 'happy'); b.mouse('left'); b.goal('ถามวับ สงสัยเรื่องอะไร', none, 0, 0);
  });
  K.add('sqz3', T, (b) => { // 21 กด ด แต่ได้ โ
    b.dark(0.35); b.actor('wab', 'happy', -720, 1.72, 108);
    b.top((c = b.c) => { K.card(c, 330, 108, 250, 300, 'cream', 18); P(c, B(362, 132, 186, 206, 24), '#7c6488', 6); P(c, B(362, 126, 186, 196, 24), g(c,
      0, 126, 0, 322, '#ffffff', '#e4d5e2'), 0); K.text(c, 'โ', 420, 206, 72, '#d9493d'); K.text(c, 'ด', 420, 302, 78, '#3a8a4a'); K.text(c, 'F', 506,
      188, 42, 'rgba(107,47,60,.4)'); K.text(c, 'ปุ่มเดียว มี 2 ตัว', 455, 384, 27);
      K.card(c, 604, 108, 424, 300, 'cream', 18); [['ดูไฟที่ปุ่ม Caps Lock', 1], ['ไฟติดอยู่ กด 1 ที ให้ดับ', 1], ['ลองกด ด อีกครั้ง', 0]].forEach(([t],
        i) => { step(c, i + 1, 642, 156 + i * 72); K.text(c, t, 680, 167 + i * 72, 29, K.PLUM, 'left'); }); P(c, B(630, 336, 372, 54, 10), '#fff', 3);
        K.text(c, 'โ', 650, 376, 36, '#d9493d', 'left'); K.text(c, 'พิมพ์ตอนกด Shift ค้างไว้', 690, 373, 25, '#a8583c', 'left'); });
    b.keys({ hot: ['Caps'], on: ['f'], dim: 1, caps: 1 }); b.sign(272, 548, 'left', 'กด 1 ที', 'key'); b.goal('21  กด ด แต่ได้ โ', none, 0, 0);
  });
  K.add('sqz4', T, (b) => { // 53 URL คืออะไร
    b.dark(0.35); b.prop(D.askDesk, -330, 1.12, 0.75, { w: 520, h: 150 }); b.actor('wab', 'happy', -330, 1.35, 122, 26);
    b.top((c = b.c) => { K.card(c, 214, 108, 300, 230, 'cream', 16); K.small(c, D.house, 364, 280, 0.52); P(c, B(322, 182, 84, 40, 6), '#fff', 3);
      K.text(c, '12/3', 364, 212, 27); K.text(c, 'บ้านเลขที่ 12/3', 364, 324, 28); K.card(c, 544, 108, 522, 230, 'cream', 16); K.text(c,
      'บ้านมีบ้านเลขที่', 574, 160, 31, '#a8583c', 'left');
      K.text(c, 'เว็บก็มีที่อยู่ เรียกว่า URL', 574, 210, 31, K.PLUM, 'left'); P(c, B(570, 236, 470, 72, 36), '#fff', 4); K.text(c, 'coco.test/fruit',
      606, 286, 40, '#c9502c', 'left', LAT);
      K.card(c, 544, 366, 522, 96, 'go', 16); K.text(c, 'ลองเลย: คลิกที่อยู่เว็บในภาพ', 805, 425, 32); K.card(c, 544, 490, 252, 92, 'nav', 16); K.text(c,
        'กลับไปเล่นต่อ', 670, 547, 31, '#fff'); K.card(c, 814, 490, 252, 92, 'cream', 16); K.text(c, 'เล่นยาวที่ด่าน 7', 940, 547, 30); });
    b.wib(1004, 280, 'happy'); b.mouse('left'); b.goal('53  URL คืออะไร', none, 0, 0);
  });
  K.add('sqz5', null, (b) => b.desk(['31  เปิดโปรแกรมยังไง  มี 3 ทาง', 1, 3], (c) => { // เปิดโปรแกรมได้สามทาง
    [['web', 'Chrome'], ['web', 'Edge'], ['folder', 'งานของฉัน']].forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t, i === 0, '#fff'));
      b.top(() => { [[1, 236, 150, 'เคาะ 2 ที ที่รูปบนจอ', 178, 150], [2, 776, 500, 'คลิก 1 ที ที่แถบล่าง', 0, 0], [3, 214, 400,
      'กดปุ่ม Start แล้วพิมพ์ชื่อ', 0, 0]].forEach(([n, x, y, t]) => { const w = K.width(c, t, 30) + 92; K.card(c, x, y - 38, w, 76,
      n === 1 ? 'go' : 'cream', 16); step(c, n, x + 40, y); K.text(c, t, x + 74, y + 11, 30, K.PLUM, 'left'); });
      for (const [p] of [[[226, 150, 200, 150, 170, 146]], [[812, 548, 800, 600, 776, 650]], [[420, 448, 440, 560, 449, 644]]]) { c.save();
        c.setLineDash([14, 11]); Q.curve(c, p, 7, '#ffe07a'); c.restore(); const a = Math.atan2(p[5] - p[3], p[4] - p[2]); c.save(); c.translate(p[4],
        p[5]); c.rotate(a); P(c, Y([[-4, -14], [18, 0], [-4, 14]]), '#ffe07a', 4); c.restore(); } }); K.cursor(c, 92, 142);
  }));
  K.add('sqz6', T, (b) => { // โปสเตอร์ติดห้อง ครูบอกแค่เลข
    b.dark(0.2); b.top((c = b.c) => { P(c, B(176, 104, 928, 508, 10), '#fffdf6', 12); ASK.forEach(([n, t, k, list], i) => {
      const x = 194 + (i % 3) * 304, y = 116 + Math.floor(i / 3) * 248; P(c, B(x, y, 288, 38, 9), k, 0); K.text(c, `${n}  ${t}`, x + 14, y + 29, 26,
      K.PLUM, 'left'); list.forEach(([m, s], j) => { K.text(c, String(m), x + 8, y + 68 + j * 33, 25, '#c9502c', 'left'); K.text(c, s, x + 48,
      y + 68 + j * 33, 24, K.PLUM, 'left', LAT); }); }); });
    b.goal('โปสเตอร์ติดห้อง กด ? แล้วใส่เลข', none, 0, 0);
  });
})();
