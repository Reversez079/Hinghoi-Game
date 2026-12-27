(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s8, SEA = Art.sets.s8bay,
    isle = (k) => { const f = D.isle(k); return (c) => { c.translate(0, 60); f(c); }; }, cr = (c) => { const f = Art.friend('octo', 'awake');
      c.drawImage(f.img, -58, -66, 116, 116); };
  K.add('s8z1', T, (b) => { // รหัสลับ ไม่บอกใคร
    b.dark(0.35); b.prop(D.ship, 330, 1.75, 1.35, { w: 420, h: 380 }); b.prop(D.booth, -290, 1.4, 1.35); b.prop(D.barrel, 470, 1.15, 1);
      b.friend('octo', 'awake', -290, 1.4, 0.78, 150); b.actor('wab', 'happy', -130, 1.12, 118); const pr = (c) => { c.translate(0, 60); D.parrot(c); };
        b.target(pr, 1052, 470, 105);
    b.top((c = b.c) => { K.card(c, 500, 128, 330, 178, 'cream'); K.text(c, 'บัตรขึ้นเรือ', 524, 170, 28, K.PLUM, 'left'); P(c, B(524, 186, 282, 46, 9),
      '#fff', 2); K.text(c, 'ชื่อ  firefly', 540, 219, 26, K.PLUM, 'left'); P(c, B(524, 242, 282, 46, 9), '#fff', 2); K.text(c, 'รหัส', 540, 275, 26,
        K.PLUM, 'left'); for (let i = 0; i < 4; i++) { O(622 + i * 26, 266, 7)(c); c.fillStyle = K.PLUM; c.fill(); } K.card(c, 862, 250, 236, 64,
          'cream', 26); K.text(c, 'รหัสอะไรเหรอ?', 980, 293, 27); Y([[1010, 312], [1040, 312], [1036, 340]])(c); c.fillStyle = '#ffe2b4'; c.fill();
            K.card(c, 650, 408, 210, 66, 'go'); K.text(c, 'ไม่บอก', 755, 453, 32); }); b.wib(846, 462, 'happy'); b.mouse('left');
              b.goal('ใส่รหัส แล้วขึ้นเรือ', () => {}, 0, 0);
  });
  K.add('s8z2', SEA, (b) => { // แท็บคือธง
    b.dark(0.3); b.prop(D.ship, -310, 1.5, 1.1, { w: 420, h: 380 }); b.friend('octo', 'awake', 420, 1.15, 1); b.actor('wab', 'normal', 270, 1.15, 104);
    b.top((c = b.c) => { [['ภูเขาไฟ', 332, 0], ['มะพร้าว', 536, 1], ['ต้นสน', 740, 0]].forEach(([t, x, on]) => { K.card(c, x, 124, 192, 72,
      on ? 'go' : 'cream', 14); K.text(c, t, x + 18, 168, 27, K.PLUM, 'left'); Q.line(c, [[x + 160, 150], [x + 174, 164]], 4, K.PLUM); Q.line(c,
        [[x + 174, 150], [x + 160, 164]], 4, K.PLUM); }); K.card(c, 300, 186, 680, 300, 'cream', 18); K.card(c, 324, 206, 64, 54, 'nav', 12); Q.line(c,
          [[370, 233], [342, 233]], 6, '#fff'); Q.line(c, [[354, 221], [342, 233], [354, 245]], 6, '#fff'); P(c, B(406, 206, 550, 54, 27), '#fff', 2);
            K.text(c, 'เกาะมะพร้าว', 434, 243, 27, K.PLUM, 'left'); c.save(); c.beginPath(); c.roundRect(324, 276, 632, 190, 12); c.clip();
              c.fillStyle = g(c, 0, 276, 0, 466, '#a8dcff', '#4a9ad0'); c.fillRect(324, 276, 632, 190); c.translate(500, 460); c.scale(0.8, 0.8);
                D.isle('coco')(c); c.restore(); K.text(c, 'มีมะพร้าว 12 ลูก', 780, 380, 32, '#fff'); });
    b.wib(910, 164, 'happy'); b.mouse('left'); b.goal('เปิด 3 เกาะ แล้วปิดที่ไม่ไป', () => {}, 0, 0);
  });
  K.add('s8z3', SEA, (b) => { // คัดลอกจากเว็บไปวางในบันทึก
    b.dark(0.3); b.friend('octo', 'awake', 20, 1.05, 0.95); b.actor('wab', 'happy', 430, 1.05, 104);
    b.top((c = b.c) => { K.card(c, 214, 118, 420, 314, 'cream', 16); K.text(c, 'เกาะมะพร้าว', 240, 166, 32, '#c9502c', 'left'); c.fillStyle = '#a8d0ff';
      B(236, 188, 344, 52, 6)(c); c.fill(); K.text(c, 'มีมะพร้าว 12 ลูก', 244, 226, 32, K.PLUM, 'left'); K.text(c, 'น้ำใส มีปูเยอะ', 244, 284, 30,
      'rgba(107,47,60,.6)', 'left'); c.save(); c.translate(530, 418); c.scale(0.62, 0.62); D.isle('coco')(c); c.restore();
      K.card(c, 686, 118, 380, 314, 'cream', 16); K.text(c, 'การ์ดเชิญ', 712, 166, 32, '#2f7a9a', 'left'); c.save(); c.setLineDash([10, 8]);
        c.lineWidth = 4; c.strokeStyle = '#2f7fe0'; B(706, 188, 338, 52, 6)(c); c.stroke(); c.restore(); K.text(c, 'มีมะพร้าว 12 ลูก', 716, 226, 32,
        'rgba(107,47,60,.4)', 'left'); K.text(c, 'เอามาจาก coco.test', 712, 396, 27, '#a8583c', 'left');
      [[318, 'C', 'คัดลอก', 'on'], [778, 'V', 'วาง', 'hot']].forEach(([x, k, t, st]) => { K.card(c, x - 16, 462, 218, 124, 'nav'); K.key(c, x, 510, 92,
        62, 'Ctrl', null, st); K.text(c, '+', x + 103, 552, 34, '#ffe9a0'); K.key(c, x + 120, 510, 66, 62, k, null, st); K.text(c, t, x + 92, 498, 28,
        '#ffe9a0'); }); });
    b.arrow([560, 206, 640, 176, 694, 206]); b.goal('คัดลอกไปวางในการ์ดเชิญ', cr, 1, 3);
  });
  K.add('s8z4', null, (b) => b.desk(['มีป้ายแปลกโผล่มา ทำยังไงดี', 3], (c) => { // ป้ายหลอก
    K.running = ['web']; K.item(c, 'pc', 82, 136, 'พีซีเครื่องนี้', 0, '#fff'); K.item(c, 'bin', 82, 264, 'ถังขยะ', 0, '#fff'); K.win(c, 190, 112, 940,
      524, 'เกาะมะพร้าว', 'web', (d, w, h) => { d.fillStyle = '#eef1f6'; d.fillRect(0, 0, w, 58); Q.line(d, [[46, 29], [24, 29]], 3.4, '#1d2433');
        Q.line(d, [[33, 20], [24, 29], [33, 38]], 3.4, '#1d2433'); B(74, 9, w - 100, 40, 20)(d); d.fillStyle = '#fff'; d.fill(); K.ui(d,
          'coco.test', 96, 38, 24, '#5a6377'); d.fillStyle = g(d, 0, 58, 0, h, '#bfe6ff', '#5aa8dc'); d.fillRect(0, 58, w, h); d.save();
            d.translate(190, 440); d.scale(1.5, 1.5); D.isle('coco')(d); d.restore(); }, { back: 1 });
    c.save(); c.shadowColor = 'rgba(8,14,40,.5)'; c.shadowBlur = 30; B(470, 230, 540, 300, 12)(c); c.fillStyle = '#fff3b0'; c.fill(); c.restore();
      B(470, 230, 540, 46, [12, 12, 0, 0])(c); c.fillStyle = '#e2493b'; c.fill(); B(958, 230, 52, 46, [0, 12, 0, 0])(c); c.fillStyle = '#a82a26';
        c.fill(); Q.line(c, [[976, 245], [992, 261]], 3, '#fff'); Q.line(c, [[992, 245], [976, 261]], 3, '#fff');
    K.ui(c, 'คุณได้รางวัลใหญ่!!', 740, 350, 40, '#c9302c', 'center', 700); K.ui(c, 'กดรับ แล้วบอกรหัสของคุณ', 740, 396, 28, '#1d2433', 'center'); B(630,
      424, 220, 66, 33)(c); c.fillStyle = '#3fa563'; c.fill(); K.ui(c, 'กดรับเลย', 740, 468, 32, '#fff', 'center', 700); b.top(() => { K.card(c, 850,
        562, 256, 62, 'nav', 16); K.text(c, 'เรียกผู้ใหญ่', 978, 604, 30, '#fff'); }); K.cursor(c, 984, 254);
  }));

  // ---- วิธีเล่นซ้ำ
  const PL = K.PLUM, RED = '#b8442e', LAT = "'Noto Sans Thai Looped', sans-serif", DIM = 'rgba(107,47,60,.45)', FLAG = ['#ff9a86', '#ffd86a', '#8fd8c8',
    '#b9a4f0'],
    pic = (c, w, x, y, s) => Art.story(c, w, x, y, s / 100);
  const slip = (c, x, y, w, h, t) => { K.card(c, x, y, w, h, 'cream', 14); P(c, B(x + w / 2 - 74, y - 18, 148, 36, 10), '#e8604a', 5);
    K.text(c, t, x + w / 2, y + 9, 26, '#fff8e6'); };
  const hands = (b, wib, wab) => b.top((c = b.c) => { [[wib, '#ffd86a', 'วิบ'], [wab, '#9adcf4', 'วับ']].forEach(([t, k, n], i) => { const y = 632 + i * 44;
    P(c, B(24, y - 32, 68, 40, 11), k, 5); K.text(c, n, 58, y - 3, 25); P(c, B(98, y - 32, K.width(c, t, 25) + 30, 40, 11), '#fff6e2', 5);
    K.text(c, t, 113, y - 3, 25, PL, 'left'); }); });
  const num = (c, x, y, n) => { P(c, O(x, y, 19), '#9adcf4', 5); K.text(c, String(n), x, y + 9, 25); };
  const tick = (c, x, y, s, k) => Q.line(c, [[x - 10 * s, y], [x - 3 * s, y + 8 * s], [x + 11 * s, y - 9 * s]], 5 * s, k || '#2f8a5c');
  const cross = (c, x, y, s, k) => { Q.line(c, [[x - s, y - s], [x + s, y + s]], 4, k || PL); Q.line(c, [[x + s, y - s], [x - s, y + s]], 4, k || PL); };
  const say = (c, x, y, w, t) => { K.card(c, x, y, w, 60, 'cream', 26); K.text(c, t, x + w / 2, y + 40, 27); Y([[x + w - 76, y + 60], [x + w - 46, y + 60],
    [x + w - 48, y + 86]])(c); c.fillStyle = '#ffe2b4'; c.fill(); };
  const page = (c, x, y, w, h, url, fn) => { P(c, B(x - 10, y - 10, w + 20, h + 20, 16), '#a8683c', 9); P(c, B(x, y, w, h, 10), '#fffdf6', 2);
    P(c, B(x, y, w, 56, [10, 10, 0, 0]), '#dfeaf4', 0); P(c, B(x + 14, y + 8, w - 28, 40, 20), '#fff', 0); K.text(c, url, x + 34, y + 37, 26, '#3a6a8a',
      'left',
      LAT); fn(c); };
  const flags = (c, list, on, x, w) => list.forEach(([t, close], i) => { const X = x + i * (w + 10), up = i === on; P(c, B(X, up ? 118 : 126, w, 74,
    [14, 14, 0, 0]), FLAG[i], up ? 8 : 4); K.text(c, t, X + (close ? 18 : w / 2), 168, 28, up ? PL : 'rgba(107,47,60,.8)', close ? 'left' : 'center');
    if (close) cross(c, X + w - 26, 158, 8); });
  const combo = (c, x, y, k, t, st) => { K.card(c, x, y, 218, 112, 'nav'); K.text(c, t, x + 109, y + 34, 27, '#ffe9a0'); K.key(c, x + 16, y + 44, 92, 60,
    'Ctrl',
    null, st); K.text(c, '+', x + 119, y + 84, 32, '#ffe9a0'); K.key(c, x + 136, y + 44, 66, 60, k, null, st); };

  K.add('s8z5', T, (b) => { // บัตรขึ้นเรือ: ตามใบสั่ง
    b.dark(0.35); b.friend('octo', 'awake', -420, 1.03, 0.8); b.top((c = b.c) => { slip(c, 200, 136, 282, 320, 'ใบตรวจ'); tick(c, 232, 190, 1.1);
      K.text(c, 'บอกได้', 256, 200, 28, '#2f8a5c', 'left'); K.text(c, 'ชื่อเล่น ของที่ชอบ', 224, 240, 27, PL, 'left'); cross(c, 232, 284, 9, RED);
      K.text(c, 'เก็บเป็นความลับ', 256, 294, 28, RED, 'left'); ['รหัสผ่าน', 'บ้านอยู่ที่ไหน', 'เบอร์โทร'].forEach((t, i) => K.text(c, t, 224, 336 + i * 42,
        27, PL,
        'left')); K.card(c, 522, 118, 400, 376, 'cream', 18); K.text(c, 'เรือขนม ขอรู้ว่า', 722, 164, 31, RED); [['ชื่อเล่น', 0], ['บ้านอยู่ที่ไหน', 1],
          ['ขนมที่ชอบ',
        0]].forEach(([t, bad], i) => { const y = 186 + i * 74; P(c, B(544, y, 356, 62, 12), bad ? '#7a4a5c' : '#fff', 3); K.text(c, t, 568, y + 42, 30, bad
          ? 'rgba(255,240,220,.4)' : PL, 'left'); if (bad) { c.save(); c.translate(822, y + 31); c.rotate(-0.12); P(c, B(-52, -23, 104, 46, 10), '#e8604a',
          4);
            K.text(c, 'ไม่ให้', 0, 10, 28, '#fff8e6'); c.restore(); } }); K.card(c, 636, 418, 172, 60, 'go'); K.text(c, 'ให้ผ่าน', 722, 459, 30);
      pic(c, 'ลิง', 1010, 560, 130); pic(c, 'ขนม', 1072, 566, 66); });
    b.wib(884, 300, 'happy', 92); b.mouse('left'); b.goal('ปิดข้อที่ขอเกิน', (c) => pic(c, 'เรือ', 0, 52, 120), 1, 4);
    hands(b, 'คลิกปิดข้อที่เป็นความลับ', 'พิมพ์รหัสเปิดเครื่องตรวจ');
  });
  K.add('s8z6', T, (b) => { // บัตรขึ้นเรือ: จำลำดับ
    b.dark(0.35); b.friend('octo', 'awake', -420, 1.03, 0.8); const pr = (c) => { c.translate(0, 60); D.parrot(c); }; b.target(pr, 1040, 330, 92);
    b.top((c = b.c) => { K.card(c, 322, 118, 480, 176, 'cream', 18); K.text(c, 'รหัสรูปภาพของหนู', 346, 160, 28, RED, 'left'); K.card(c, 652, 128, 132, 48,
      'nav', 13);
      K.text(c, 'ดูอีกที', 718, 162, 26, '#fff6dc'); [0, 1, 2, 3].forEach((i) => { const x = 348 + i * 110; P(c, B(x, 188, 96, 90, 12),
        i === 2 ? '#fff0b0' : '#fff', 3);
        if (i < 2) { O(x + 48, 233, 12)(c); c.fillStyle = PL; c.fill(); } }); pic(c, 'ปลา', 616, 276, 74); c.fillStyle = '#d9493d'; c.fillRect(698, 206, 5,
          54);
      ['แมว', 'ดาว', 'ปลา', 'รถ', 'บ้าน', 'ไข่'].forEach((w, i) => { const x = 322 + (i % 3) * 164, y = 318 + (i > 2) * 128; K.card(c, x, y, 152, 114,
        i === 2 ? 'go'
        : 'cream', 14); pic(c, w, x + 82, y + 108, w === 'แมว' ? 62 : 82); num(c, x + 6, y + 8, i + 1); }); say(c, 850, 128, 232, 'รูปอะไรเหรอ?'); K.card(c,
          862, 380, 156, 62,
          'go'); K.text(c, 'ไม่บอก', 940, 422, 30); });
    b.wib(762, 390, 'happy'); b.mouse('left'); b.goal('จำรหัส แล้วใส่เอง', (c) => { c.translate(0, 46); D.barrel(c); }, 1, 4);
    hands(b, 'ใส่รูปที่ 1 กับ 3', 'กดเลข ใส่รูปที่ 2 กับ 4');
  });
  K.add('s8z7', SEA, (b) => { // ธงหลายแท็บ: ตามใบสั่ง
    b.dark(0.3); b.friend('octo', 'awake', -420, 1.02, 0.8); b.top((c = b.c) => { slip(c, 200, 136, 290, 312, 'ต้องมีครบ'); [['กล้วย', [1, 1, 1]], ['ปลา',
      [0, 1, 0]], ['บ้าน', [1, 1, 0]]].forEach(([w, on], i) => { const y = 180 + i * 86;
        pic(c, w, 234, y + 54, 46); K.text(c, w, 266, y + 44, 28, PL, 'left'); on.forEach((k, j) => { const x = 380 + j * 42; P(c, O(x, y + 34, 18),
          FLAG[j], 3);
          if (k) tick(c, x, y + 34, 0.9, PL); }); }); flags(c, [['เกาะลิง', 1], ['เกาะแมว', 1], ['เกาะรถ', 1]], 1, 530, 178); page(c, 530, 202, 554, 330,
          'cat.test',
          () => { K.text(c, 'เกาะแมวมีอะไรบ้าง', 807, 300, 30, RED); ['ปลา', 'บ้าน', 'กล้วย', 'ว่าว'].forEach((w, i) => { const x = 602 + i * 137; P(c,
          B(x - 60, 322, 120, 150, 12),
            i < 3 ? '#ffe9a0' : '#f2ece2', 3); pic(c, w, x, 420, 82); K.text(c, w, x, 458, 27); if (i < 3) { P(c, O(x + 48, 330, 17), '#fff', 4); tick(c,
          x + 48, 330, 0.9); } });
            K.text(c, 'ครบแล้ว ปิดอีกสองแท็บ', 807, 512, 26, '#2f8a5c'); }); });
    b.wib(1060, 164, 'happy', 92); b.mouse('left'); b.goal('หาเกาะที่มีของครบ', (c) => { c.scale(0.55, 0.55); c.translate(0, 60); D.isle('coco')(c); }, 1, 3);
    hands(b, 'คลิกของที่ตรงใบ แล้วปิดแท็บ', 'กดลูกศร สลับแท็บ');
  });
  K.add('s8z8', SEA, (b) => { // ธงหลายแท็บ: จำลำดับ
    b.dark(0.3); b.friend('octo', 'awake', -420, 1.02, 0.85); b.actor('wab', 'happy', 452, 1.03, 104); b.top((c = b.c) => { flags(c, [['?'], ['?'], ['?'],
      ['?']], 2, 296, 164);
      page(c, 296, 202, 686, 316, 'แท็บพลิกแล้ว จำได้ไหม', () => { pic(c, 'ปลา', 440, 452, 190); K.text(c, 'ปลา', 760, 344, 48, RED); K.text(c,
        'อยู่แท็บไหน', 760, 398, 36);
        K.card(c, 678, 430, 164, 60, 'nav', 14); K.text(c, 'ดูอีกที', 760, 471, 29, '#fff6dc'); }); });
    b.wib(748, 172, 'happy'); b.mouse('left'); b.goal('จำว่าแท็บไหนมีอะไร', (c) => { c.scale(0.55, 0.55); c.translate(0, 60); D.isle('coco')(c); }, 2, 5);
    hands(b, 'ตอบข้อคี่ คลิกแท็บ', 'ตอบข้อคู่ กดลูกศร แล้ว Enter');
  });
  const field = (c, y, name, t, st) => { K.text(c, name, 694, y + 36, 26, RED, 'left'); if (st) { c.save(); c.setLineDash([10, 8]); c.lineWidth = 4;
    c.strokeStyle = '#2f7fe0'; B(812, y, 258, 52, 8)(c); c.stroke(); c.restore(); } else P(c, B(812, y, 258, 52, 8), '#fff', 2); K.text(c, t, 824, y + 36, 28,
      st ? DIM : PL, 'left'); };
  K.add('s8z9', SEA, (b) => { // การ์ดเชิญ: ตามใบสั่ง
    b.dark(0.3); b.friend('octo', 'awake', 20, 1.05, 0.8); b.top((c = b.c) => { page(c, 214, 128, 424, 300, 'star.test', () => { K.text(c, 'เกาะดาว', 240,
      230, 34, RED, 'left');
      c.fillStyle = '#a8d0ff'; B(234, 250, 246, 48, 6)(c); c.fill(); ['ดูดาวตอนกลางคืน', 'เปิดสองทุ่ม', 'ขนมชิ้นละ 5 บาท'].forEach((t, i) => K.text(c, t,
        240, 284 + i * 52, 28,
        i ? 'rgba(107,47,60,.75)' : PL, 'left')); pic(c, 'ดาว', 588, 244, 72); }); K.card(c, 680, 118, 404, 320, 'cream', 16); K.text(c, 'การ์ดเชิญ', 882,
          164, 32, '#2f7a9a');
      field(c, 186, 'ไปที่', 'เกาะดาว'); field(c, 250, 'ทำอะไร', 'ดูดาวตอนกลางคืน', 1); field(c, 314, 'กี่โมง', ''); field(c, 378, 'มาจาก', ''); combo(c,
        330, 462, 'C', 'คัดลอก', 'on');
      combo(c, 790, 462, 'V', 'วาง', 'hot'); });
    b.arrow([486, 268, 640, 214, 806, 262]); b.wib(476, 292, 'happy', 84); b.mouse('hold'); b.goal('เติมการ์ดให้ตรงช่อง', cr, 1, 3);
    hands(b, 'ลากคลุม แล้วคลิกช่อง', 'กด Ctrl+C แล้ว Ctrl+V');
  });
  K.add('s8z10', SEA, (b) => { // การ์ดเชิญ: คิดเอง
    b.dark(0.3); b.top((c = b.c) => { page(c, 214, 128, 424, 330, 'cat.test', () => { ['แมวทุกสีรออยู่', 'มีปลาให้กินเยอะ', 'มาเล่นว่าวกัน'].forEach((t,
      i) => K.text(c, t, 240,
      226 + i * 46, 29, PL, 'left')); ['แมว', 'ปลา', 'ว่าว', 'บ้าน'].forEach((w, i) => { const x = 280 + i * 98; P(c, B(x - 43, 344, 86, 96, 10),
        i ? '#f2ece2' : '#a8d0ff', 3);
        pic(c, w, x, 432, i ? 72 : 56); }); }); P(c, B(690, 118, 390, 340, 18), '#ff9ab8', 9); for (let i = 0; i < 12; i++) for (const y of [131,
          445]) { O(712 + i * 31.5, y, 5)(c);
          c.fillStyle = '#fff3f7'; c.fill(); } P(c, B(710, 144, 350, 288, 12), '#fffaf0', 2); K.text(c, 'มางานเช้านี้นะ', 885, 190, 31, '#2f7a9a'); pic(c,
          'แมว', 885, 326, 80);
      K.text(c, 'มาเล่นว่าวกัน', 885, 362, 30); K.text(c, 'เอามาจาก cat.test', 885, 412, 25, '#a8583c'); K.card(c, 670, 484, 240, 62, 'nav', 14); Y([[684,
        515], [704, 502], [704,
        528]])(c); c.fillStyle = '#ffe9a0'; c.fill(); K.text(c, 'เปลี่ยนลาย', 790, 525, 27, '#fff6dc'); Y([[896, 515], [876, 502], [876, 528]])(c);
          c.fillStyle = '#ffe9a0'; c.fill();
      K.card(c, 930, 484, 150, 62, 'go', 14); K.text(c, 'ส่งการ์ด', 1005, 526, 29); pic(c, 'เรือ', 330, 590, 130); pic(c, 'ลิง', 316, 540, 50); pic(c,
        'เรือ', 520, 584, 110); pic(c,
        'หมา', 508, 542, 44); });
    b.arrow([300, 352, 540, 250, 818, 290]); b.wib(306, 396, 'happy', 84); b.mouse('left'); b.goal('ทำการ์ดของเราเอง', cr, 1, 3);
    hands(b, 'เลือกข้อความกับรูป', 'คัดลอก วาง และเลือกลายการ์ด');
  });
})();
