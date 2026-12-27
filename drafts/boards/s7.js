(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s7, SEA = Art.sets.s7sea,
    LAT = "'Noto Sans Thai Looped', sans-serif", LINK = '#1f6fc0';
  const isle = (c) => { c.translate(0, 46); c.scale(0.5, 0.5); D.isle('coco')(c); }, CH = (() => { const f = D.browserBoat('Google', 'Chrome', ['#6cc08a',
    '#2f8a5c']); return (c) => { c.translate(0, 160); f(c); }; })(), ED = (() => { const f = D.browserBoat('Microsoft', 'Edge', ['#7cc8ff', '#2f78b8']);
    return (c) => { c.translate(0, 160); f(c); }; })();
  K.add('s7z1', SEA, (b) => { // เบราว์เซอร์คือเรือ ลำไหนก็ไปเกาะเดียวกัน
    b.dark(0.25); b.friend('crab', 'awake', 0, 1.12, 0.95); b.target(CH, 392, 400, 100, { box: 360 }); b.target(ED, 888, 400, 100, { box: 360 });
      b.actor('wab', 'happy', 425, 1.04, 100);
    b.top((c = b.c) => { K.card(c, 510, 112, 260, 150, 'cream'); K.text(c, 'เรือไปอินเทอร์เน็ต', 640, 152, 26); K.text(c, 'เรียกว่า', 640, 192, 26);
      K.text(c, 'เบราว์เซอร์', 640, 240, 40, '#c9502c'); }); b.wib(470, 460, 'happy'); b.mouse('double'); b.sign(392, 220, 'up', 'เคาะ 2 ที', 'double');
      b.goal('ขึ้นเรือไปเกาะมะพร้าว', isle, 1, 2);
  });
  const S1 = D.linkSign('หน้าแรก'), S2 = D.linkSign('ผลไม้', 1), S3 = D.linkSign('แผนที่');
  K.add('s7z2', SEA, (b) => { // เว็บไซต์คือเกาะ หนึ่งเกาะมีหลายหน้า
    b.dark(0.25); b.prop(D.bigIsle, 0, 1.3, 1.15, { w: 880, h: 220 }); const palm = (c) => { c.scale(1.9, 1.9); D.isle('coco')(c); }; b.prop(palm, -10,
      1.45, 1, { w: 420, h: 400, y: 110 }); b.friend('crab', 'awake', -410, 1.06, 0.9); b.actor('wab', 'happy', 430, 1.06, 100);
    b.target(S1, 420, 420, 100); b.target(S2, 640, 440, 100, { halo: 130 }); b.target(S3, 856, 420, 100); b.top((c = b.c) => { K.card(c, 214, 112, 300,
      132, 'cream'); K.text(c, 'เกาะมะพร้าว', 364, 156, 34, '#c9502c'); K.text(c, '1 เว็บไซต์ มี 3 หน้า', 364, 208, 28); });
    b.wib(684, 456, 'happy'); b.mouse('left'); b.sign(640, 392, 'up', 'ไปหน้าผลไม้', 'left'); b.goal('เที่ยวให้ครบทุกหน้า', isle, 1, 3);
  });
  const urlBar = (c, x, y, w, parts, s) => { P(c, B(x, y, w, 76, 38), '#fff', 5); c.lineWidth = 4; c.strokeStyle = '#ffcf7a'; B(x, y, w, 76, 38)(c);
    c.stroke(); let u = x + 34; parts.forEach(([t, k]) => { c.font = `700 ${s}px ${LAT}`; c.textAlign = 'left'; c.fillStyle = k; c.fillText(t, u, y + 54);
    u += c.measureText(t).width; }); return u; };
  K.add('s7z3', T, (b) => { // URL คือที่อยู่เกาะ
    b.dark(0.4); b.glow(640, 280, 900); b.actor('wab', 'happy', -700, 1.72, 104); b.friend('crab', 'awake', 700, 1.72, 0.9);
    b.top((c = b.c) => { K.card(c, 296, 108, 688, 296, 'cream', 18); K.text(c, 'ที่อยู่เว็บ เรียกว่า URL', 640, 156, 34, '#a8583c'); const e = urlBar(c,
      330, 184, 620, [['coco.test', '#c9502c'], ['/', K.PLUM], ['fru', LINK], ['it', 'rgba(31,111,192,.3)']], 52); void e;
      Q.line(c, [[364, 276], [364, 288], [594, 288], [594, 276]], 5, '#c9502c'); Q.line(c, [[622, 276], [622, 288], [728, 288], [728, 276]], 5, LINK);
        K.text(c, 'ชื่อเกาะ', 479, 334, 34, '#c9502c'); K.text(c, 'หน้าไหน', 676, 334, 34, LINK); K.text(c, 'พิมพ์ถูกทุกตัว ถึงไปถูกเกาะ', 640, 384, 27); });
    b.keys({ hot: ['i'], lang: 'en' }); b.goal('พิมพ์ที่อยู่ไปเกาะ', isle, 2, 3);
  });
  K.add('s7z4', SEA, (b) => { // เว็บค้นหาคือประภาคาร
    b.dark(0.3); b.prop(D.lighthouse, 420, 1.3, 1.2, { h: 390 }); b.friend('crab', 'awake', -405, 1.03, 0.8); b.actor('wab', 'happy', 250, 1.06, 100);
    b.top((c = b.c) => { c.save(); c.globalAlpha = 0.45; Y([[930, 176], [300, 108], [300, 300]])(c); c.fillStyle = '#fff2a0'; c.fill(); c.restore(); P(c,
      B(250, 116, 560, 68, 34), '#fff', 6); c.lineWidth = 6; c.strokeStyle = K.PLUM; O(288, 147, 12)(c); c.stroke(); Q.line(c, [[297, 157], [308, 168]],
      6, K.PLUM); K.text(c, 'เกาะ มะพร้าว', 326, 162, 33, K.PLUM, 'left');
      [['เกาะมะพร้าว', 'coco.test', 'ทะเล ต้นมะพร้าว', 1], ['ขนมมะพร้าว', 'khanom.test', 'วิธีทำขนม', 0], ['ตุ๊กตามะพร้าว', 'toy.test', 'ร้านขายของเล่น',
        0]].forEach(([t, u, d, on], i) => { const y = 206 + i * 112; K.card(c, 250, y, 560, 98, on ? 'go' : 'cream', 14); K.text(c, t, 276, y + 42, 32,
        LINK, 'left'); const w = K.width(c, t, 32); Q.line(c, [[276, y + 51], [276 + w, y + 51]], 3, LINK); K.text(c, u, 786, y + 40, 24, '#3a7a5a',
        'right', LAT); K.text(c, d, 276, y + 84, 25, K.PLUM, 'left'); }); });
    b.wib(506, 264, 'happy'); b.mouse('left'); b.goal('ไม่รู้ที่อยู่ ถามประภาคาร', isle, 1, 3);
  });
  K.add('s7z5', null, (b) => b.desk(['เปิดเบราว์เซอร์ แล้วค้นหา เกาะมะพร้าว', 2], (c) => { // จอจริง: ช่องที่อยู่ กับช่องค้นหา
    K.running = ['web']; [['web', 'Chrome'], ['web', 'Edge'], ['bin', 'ถังขยะ']].forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t, i === 0, '#fff'));
    K.win(c, 190, 108, 990, 536, 'แท็บใหม่', 'web', (d, w, h) => { d.fillStyle = '#eef1f6'; d.fillRect(0, 0, w, 62); Q.line(d, [[46, 31], [24, 31]], 3.4,
      '#1d2433'); Q.line(d, [[33, 22], [24, 31], [33, 40]], 3.4, '#1d2433'); B(78, 10, w - 108, 42, 21)(d); d.fillStyle = '#fff'; d.fill(); K.ui(d,
      'พิมพ์ที่อยู่เว็บ หรือคำค้นหา', 104, 40, 24, '#8a94a8');
      ['ค้น', 'หา', 'เว็บ'].reduce((x, t, i) => { d.font = "700 68px 'Noto Sans Thai Looped'"; d.textAlign = 'left'; d.fillStyle = ['#c9502c', '#2f7a9a',
        '#3a8a4a'][i]; d.fillText(t, x, 196); return x + d.measureText(t).width; }, w / 2 - 128); B(w / 2 - 300, 236, 600, 64, 32)(d);
        d.fillStyle = '#fff'; d.fill(); d.lineWidth = 3; d.strokeStyle = '#2f7fe0'; d.stroke(); d.strokeStyle = '#5a6377'; d.lineWidth = 3.4;
        O(w / 2 - 266, 265, 9)(d); d.stroke(); Q.line(d, [[w / 2 - 259, 272], [w / 2 - 251, 281]], 3.4, '#5a6377'); K.ui(d, 'เกาะมะพร้าว', w / 2 - 234,
        279, 30); B(w / 2 - 82, 334, 164, 54, 8)(d); d.fillStyle = '#eef1f6'; d.fill(); K.ui(d, 'ค้นหา', w / 2, 370, 26, '#1d2433', 'center'); });
    K.cursor(c, 704, 520);
  }));

  // ---- วิธีเล่นซ้ำ
  const PL = K.PLUM, RED = '#b8442e', pic = (c, w, x, y, s) => Art.story(c, w, x, y, s / 100), at = (c, fn, x, y, s) => K.small(c, fn, x, y, s);
  const PAINT = (() => { const f = D.browserBoat('Paint', 'วาดรูป', ['#ffcf4a', '#d98f1f']); return (c) => { c.translate(0, 160); f(c); }; })();
  const slip = (c, x, y, w, h, t) => { K.card(c, x, y, w, h, 'cream', 14); P(c, B(x + w / 2 - 66, y - 18, 132, 36, 10), '#e8604a', 5);
    K.text(c, t, x + w / 2, y + 9, 26, '#fff8e6'); };
  // งานของสองคน แถบซ้ายล่าง: วิบเมาส์ วับแป้น
  const hands = (b, wib, wab) => b.top((c = b.c) => { [[wib, '#ffd86a', 'วิบ'], [wab, '#9adcf4', 'วับ']].forEach(([t, k, n], i) => { const y = 632 + i * 44;
    P(c, B(24, y - 32, 68, 40, 11), k, 5); K.text(c, n, 58, y - 3, 25); P(c, B(98, y - 32, K.width(c, t, 25) + 30, 40, 11), '#fff6e2', 5);
    K.text(c, t, 113, y - 3, 25, PL, 'left'); }); });
  const lens = (c, x, y, s) => { c.lineWidth = 5 * s; c.strokeStyle = PL; O(x, y, 11 * s)(c); c.stroke(); Q.line(c, [[x + 8 * s, y + 9 * s], [x + 18 * s,
    y + 19 * s]], 5 * s, PL); };
  // คำบนกระดาษ กดเลขได้
  const word = (c, x, y, w, t, n, on) => { K.card(c, x, y, w, 66, on ? 'go' : 'cream', 14); K.text(c, t, x + w / 2, y + 44, 31); P(c, O(x + 2, y + 2, 20),
    '#9adcf4', 5); K.text(c, String(n), x + 2, y + 12, 26); };
  // หน้าเว็บบนเวที: แถบที่อยู่ แล้วเนื้อหา
  const page = (c, x, y, w, h, url, fn) => { P(c, B(x - 10, y - 10, w + 20, h + 20, 16), '#a8683c', 9); P(c, B(x, y, w, h, 10), '#fffdf6', 2);
    P(c, B(x, y, w, 56, [10, 10, 0, 0]), '#dfeaf4', 0); P(c, B(x + 14, y + 8, w - 28, 40, 20), '#fff', 0); c.font = `700 26px ${LAT}`; c.textAlign = 'left';
    c.fillStyle = '#3a6a8a'; c.fillText(url, x + 34, y + 37); fn(c); };

  K.add('s7z6', SEA, (b) => { // เลือกเรือ: ตามใบสั่ง
    b.dark(0.25); b.friend('crab', 'awake', -470, 1.03, 0.8); [[CH, 300], [PAINT, 640], [ED, 980]].forEach(([f, x]) => b.target(f, x, 440, 86, { box: 360,
      halo: x === 980 ? 190 : 0 })); b.top((c = b.c) => { slip(c, 450, 124, 380, 156, 'ตั๋วเรือ'); K.text(c, 'ไปเกาะแมว ขึ้นเรือ', 610, 184, 27);
      K.text(c, 'Microsoft Edge', 610, 240, 36, RED); pic(c, 'แมว', 780, 252, 70); });
    b.wib(1000, 470, 'happy'); b.mouse('double'); b.goal('ขึ้นเรือให้ตรงกับตั๋ว', isle, 1, 4); hands(b, 'เคาะ 2 ที เปิดเรือ', 'กด Space เปิดตั๋ว แล้วอ่านให้ฟัง');
  });
  const fog = (c) => { for (const [x, y, r, a] of [[260, 330, 130, 0.9], [420, 270, 150, 0.85], [600, 340, 160, 0.9], [780, 280, 150, 0.85], [960, 340, 150, 0.9],
    [1070, 280, 90, 0.8], [360, 420, 130, 0.92], [880, 430, 130, 0.92], [620, 440, 120, 0.9]]) { const G = c.createRadialGradient(x, y, 10, x, y, r);
    G.addColorStop(0, `rgba(238,240,250,${a})`); G.addColorStop(0.6, `rgba(228,230,246,${a * 0.8})`); G.addColorStop(1, 'rgba(228,230,246,0)');
    c.fillStyle = G; c.fillRect(x - r, y - r, r * 2, r * 2); } };
  K.add('s7z7', SEA, (b) => { // เลือกเรือ: หาในที่มืด
    b.dark(0.35); b.target(CH, 392, 400, 92, { box: 360 }); b.target(ED, 888, 400, 92, { box: 360 }); b.later(() => fog(b.c)); b.top((c = b.c) => {
      K.card(c, 400, 108, 480, 58, 'nav', 14); K.text(c, 'หมอกบังเรือ เรียกจากแถบล่าง', 640, 147, 28, '#fff6dc'); K.card(c, 420, 186, 400, 288, 'cream', 18); P(c, B(442, 208, 356, 60, 30), '#fff', 4);
      lens(c, 474, 234, 0.9); K.text(c, 'edge', 506, 250, 32, PL, 'left', LAT); c.fillStyle = '#d9493d'; c.fillRect(582, 220, 4, 36);
      K.text(c, 'เจอแล้ว', 444, 308, 25, RED, 'left'); P(c, B(442, 326, 356, 86, 12), '#ffe07a', 4); at(c, ED, 500, 388, 0.2); K.text(c, 'Microsoft Edge', 552,
        380, 30, PL, 'left'); K.text(c, 'กด Enter', 620, 452, 27, RED); P(c, B(300, 510, 680, 82, 20), '#eef2fa', 9); P(c, B(420, 524, 200, 54, 27), '#fff',
        3); lens(c, 450, 547, 0.8); K.text(c, 'ค้นหา', 480, 561, 28, PL, 'left'); [['start', 370], ['folder', 670], ['web', 750], ['note', 830], ['paint',
        910]].forEach(([n, x]) => { if (K.icons) K.put(c, n, x, 551, 0.95); }); });
    b.wib(600, 574, 'happy'); b.mouse('left'); b.goal('เรียกเรือออกจากหมอก', isle, 1, 4); hands(b, 'คลิกไอคอน หรือช่องค้นหา', 'พิมพ์ชื่อเรือ แล้วกด Enter');
  });
  const tabs = (c, list, on) => list.forEach(([t, x, y]) => at(c, D.linkSign(t, t === on), x, y, 0.94));
  K.add('s7z8', SEA, (b) => { // เกาะคือเว็บไซต์: ตามใบสั่ง
    b.dark(0.3); b.friend('crab', 'awake', -440, 1.03, 0.85); b.top((c = b.c) => { slip(c, 200, 132, 270, 150, 'คำถาม'); K.text(c, 'แมวส้ม', 335, 202, 36, RED);
      K.text(c, 'ชอบกินอะไร', 335, 250, 30); tabs(c, [['หน้าแรก', 590, 156], ['บ้านแมว', 800, 156], ['ของกิน', 1010, 156]], 'ของกิน');
      page(c, 510, 212, 580, 330, 'cat.test/food', () => { K.text(c, 'ของกินของแมว', 800, 312, 32, RED); [['แมวดำ', 'ไข่', 610], ['แมวส้ม', 'ปลา', 800], ['แมวขาว',
        'ไก่', 990]].forEach(([n, w, x], i) => { P(c, B(x - 84, 334, 168, 186, 14), i === 1 ? '#ffe9a0' : '#f2ece2', 4); pic(c, w, x, 460, 100);
        K.text(c, n, x, 504, 29); }); }); });
    b.wib(858, 440, 'happy'); b.mouse('left'); b.goal('คำตอบอยู่หน้าไหน', isle, 1, 3); hands(b, 'คลิกป้าย แล้วคลิกคำตอบ', 'กดลูกศรเลื่อนหน้าลงไปดู');
  });
  // แผนที่สมบัติ ตัดเป็น 4 ชิ้น
  const chart = (c, s) => { P(c, B(0, 0, s, s, 10), '#8ad0f0', 0); P(c, O(s * 0.5, s * 0.55, s * 0.4, s * 0.3), '#ffe0a0', 3); P(c, O(s * 0.42, s * 0.5, s * 0.22,
    s * 0.15), '#7ac870', 2); c.save(); c.setLineDash([12, 10]); Q.curve(c, [s * 0.16, s * 0.2, s * 0.4, s * 0.42, s * 0.52, s * 0.66], 7, '#c9502c');
    c.restore(); pic(c, 'ต้นไม้', s * 0.34, s * 0.56, s * 0.24); pic(c, 'บ้าน', s * 0.72, s * 0.52, s * 0.22); Q.line(c, [[s * 0.52, s * 0.66], [s * 0.64,
      s * 0.78]], 11, '#d9302c'); Q.line(c, [[s * 0.64, s * 0.66], [s * 0.52, s * 0.78]], 11, '#d9302c'); };
  const part = (c, i, x, y, s) => { c.save(); B(x, y, s, s, 6)(c); c.clip(); c.translate(x - (i % 2) * s, y - (i > 1) * s); chart(c, s * 2); c.restore();
    c.lineWidth = 4; c.strokeStyle = '#fff6e2'; B(x, y, s, s, 6)(c); c.stroke(); };
  K.add('s7z9', SEA, (b) => { // เกาะคือเว็บไซต์: ต่อเป็นภาพ
    b.dark(0.3); b.friend('crab', 'happy', -440, 1.03, 0.85); b.top((c = b.c) => { K.card(c, 200, 126, 270, 304, 'cream'); K.text(c, 'แผนที่สมบัติ', 335, 166, 29, RED);
      [0, 1, 2, 3].forEach((i) => { const x = 220 + (i % 2) * 118, y = 182 + (i > 1) * 118; if (i === 0 || i === 3) part(c, i, x, y, 112); else { P(c, B(x, y, 112,
        112, 6), '#ead8c4', 0); } }); tabs(c, [['หน้าแรก', 590, 156], ['ชายหาด', 800, 156], ['ในป่า', 1010, 156]], 'ในป่า'); page(c, 510, 212, 580, 330,
        'coco.test/forest', () => { K.text(c, 'ในป่ามีอะไร', 800, 312, 32, RED); [[570, 150], [680, 190], [1030, 170]].forEach(([x, s]) => pic(c, 'ต้นไม้', x, 520,
          s)); pic(c, 'ลิง', 780, 516, 100); part(c, 1, 862, 398, 108); }); });
    b.arrow([850, 440, 640, 350, 412, 250]); b.wib(916, 456, 'happy'); b.mouse('hold'); b.goal('เก็บชิ้นแผนที่ทุกหน้า', isle, 2, 4);
    hands(b, 'คลิกป้าย แล้วลากชิ้นไปต่อ', 'กดลูกศรเลื่อนหน้าหาชิ้น');
  });
  const addr = (c, x, y, w, t, bad, fix) => { P(c, B(x, y, w, 76, 38), '#fff', 5); c.lineWidth = 4; c.strokeStyle = '#ffcf7a'; B(x, y, w, 76, 38)(c); c.stroke();
    c.font = `700 52px ${LAT}`; let u = x + 34; [...t].forEach((k, i) => { const m = c.measureText(k).width; if (i === bad) { P(c, B(u - 4, y + 10, m + 8, 56, 8),
      '#ffd0b0', 0); } c.font = `700 52px ${LAT}`; c.textAlign = 'left'; c.fillStyle = i === bad ? '#d9302c' : PL; c.fillText(k, u, y + 54); u += m; }); void fix; };
  K.add('s7z10', T, (b) => { // ที่อยู่เกาะ: ตามใบสั่ง
    b.dark(0.4); b.glow(640, 280, 900); b.friend('crab', 'oops', 720, 1.72, 0.9); b.actor('wab', 'happy', -700, 1.72, 104); b.top((c = b.c) => { K.card(c, 250, 108,
      780, 306, 'cream', 18); K.text(c, 'ตั๋วเขียนว่า', 290, 164, 28, RED, 'left'); c.font = `700 46px ${LAT}`; c.fillStyle = PL; c.textAlign = 'left';
      c.fillText('cat.test/fish', 456, 168); pic(c, 'แมว', 960, 194, 80); K.text(c, 'ก้ามพิมพ์มา ผิดหนึ่งตัว', 290, 226, 28, RED, 'left'); addr(c, 290, 246, 560,
        'cat.tast/fish', 5); K.text(c, 'คลิกตัวที่ผิด แล้วพิมพ์ตัวที่ถูก', 730, 388, 28); });
    b.wib(438, 312, 'happy'); b.mouse('left'); b.keys({ hot: ['e'], lang: 'en' }); b.goal('แก้ที่อยู่ให้ถูก', isle, 1, 4);
  });
  K.add('s7z11', T, (b) => { // ที่อยู่เกาะ: จำ
    b.dark(0.4); b.glow(640, 280, 900); b.friend('crab', 'awake', 720, 1.72, 0.9); b.actor('wab', 'happy', -700, 1.72, 104); b.top((c = b.c) => { K.card(c, 250, 108,
      780, 306, 'cream', 18); K.text(c, 'ป้ายที่อยู่ เปิดให้ดู 5 วินาที แล้วพลิก', 640, 156, 28, RED); P(c, B(330, 176, 480, 92, 14), '#8a5430', 5); P(c, B(340, 186,
        460, 72, 10), '#c98a52', 0); K.text(c, '?   ?   ?', 570, 238, 44, '#ffe9a0'); K.card(c, 838, 190, 164, 64, 'nav', 14); K.text(c, 'ดูอีกที', 920, 232, 29,
        '#fff6dc'); addr(c, 330, 292, 620, 'star.te', -1); c.fillStyle = '#d9493d'; c.fillRect(544, 308, 4, 44); K.text(c, 'จำได้แค่ไหน พิมพ์แค่นั้นก่อน', 640,
        400, 26); }); b.wib(934, 224, 'normal'); b.mouse('left'); b.keys({ lang: 'en' }); b.goal('จำที่อยู่ แล้วพิมพ์เอง', isle, 1, 4);
  });
  const results = (c, list, on) => list.forEach(([t, u, d], i) => { const y = 312 + i * 94; K.card(c, 250, y, 560, 84, i === on ? 'go' : 'cream', 14); K.text(c, t,
    276, y + 38, 30, LINK, 'left'); const w = K.width(c, t, 30); Q.line(c, [[276, y + 46], [276 + w, y + 46]], 3, LINK); K.text(c, u, 786, y + 36, 24, '#3a7a5a',
    'right', LAT); K.text(c, d, 276, y + 73, 24, PL, 'left'); });
  const pill = (c, t, y) => { P(c, B(250, y, 560, 64, 32), '#fff', 6); lens(c, 288, y + 28, 1); K.text(c, t, 326, y + 43, 32, PL, 'left'); };
  K.add('s7z12', SEA, (b) => { // ประภาคาร: ตามใบสั่ง
    b.dark(0.3); b.prop(D.lighthouse, 420, 1.3, 1.2, { h: 390 }); b.friend('chick', 'awake', 200, 1.03, 0.8); b.top((c = b.c) => { K.card(c, 830, 118, 250, 128,
      'cream'); K.text(c, 'อยากรู้ว่า', 955, 158, 27, RED); K.text(c, 'ปลากินอะไร', 955, 210, 36); [['ปลา', 250, 1, 1], ['อยาก', 398, 2, 0], ['อาหาร', 546, 3, 1],
      ['หน่อย', 694, 4, 0]].forEach(([t, x, n, on]) => word(c, x, 118, 132, t, n, on)); pill(c, 'ปลา อาหาร', 218); results(c, [['อาหารปลา', 'fish.test/food',
      'ปลากินอะไรบ้าง'], ['ร้านอาหาร', 'food.test', 'ข้าวและก๋วยเตี๋ยว'], ['ตุ๊กตาปลา', 'toy.test/fish', 'ร้านขายของเล่น']], 0); });
    b.wib(470, 362, 'happy'); b.mouse('left'); b.goal('เลือกคำไปถามประภาคาร', isle, 1, 4); hands(b, 'อ่านผล แล้วเลือกเกาะ', 'กดเลข เลือกคำค้น');
  });
  K.add('s7z13', SEA, (b) => { // ประภาคาร: คิดเอง
    b.dark(0.3); b.prop(D.lighthouse, 440, 1.3, 1.2, { h: 390 }); b.friend('crab', 'happy', -455, 1.03, 0.8); b.top((c = b.c) => { [['แมว', 1], ['บ้าน', 0], ['บิน', 1],
      ['ปลา', 0], ['ยักษ์', 1], ['ขนม', 0]].forEach(([t, on], i) => word(c, 232 + i * 138, 118, 122, t, i + 1, on)); P(c, B(330, 214, 560, 64, 32), '#fff', 6);
      lens(c, 368, 242, 1); K.text(c, 'แมว บิน ยักษ์', 406, 257, 32, PL, 'left'); page(c, 330, 306, 560, 244, 'cat.test/fly', () => { K.text(c,
        'เกาะแมวยักษ์บินได้', 610, 396, 32, RED); pic(c, 'บ้าน', 420, 536, 64); pic(c, 'ต้นไม้', 800, 536, 76); pic(c, 'แมว', 610, 540, 88); for (const e of [-1,
        1]) P(c, Y([[610 + e * 26, 496], [610 + e * 96, 452], [610 + e * 88, 502], [610 + e * 66, 520]]), '#cfe8ff', 4); });
      K.card(c, 912, 498, 176, 66, 'go', 16); K.text(c, 'เกาะต่อไป', 1000, 541, 29); });
    b.wib(850, 172, 'happy'); b.mouse('left'); b.goal('ผสมคำ แล้วดูว่าเจออะไร', isle, 1, 3); hands(b, 'คลิกเลือกคำ', 'กดเลข เลือกอีกคำ');
  });
})();
