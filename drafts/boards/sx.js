(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.sx, R = Art.sets.sxroom,
    LAT = "'Noto Sans Thai Looped', sans-serif", ST = [0, 1, 2].map((k) => D.topicStar(k));
  const starI = (c, on) => D.topicStar(on ? 1 : 0)(c), chip = (c, x, y, w, h, t, s, k, col, f) => { P(c, B(x, y, w, h, 12), k, 5); K.text(c, t, x + w / 2,
    y + h * 0.5 + s * 0.35, s, col || K.PLUM, 'center', f); };
  K.add('sxz1', T, (b) => { // แผนที่ดาว เลือกเรื่องที่อยากท้าทาย
    b.dark(0.25); b.prop(D.scope, -250, 1.12, 1.05); b.friend('owl', 'awake', -80, 1.12, 0.95); b.actor('wab', 'happy', 230, 1.1, 108);
    const L = [['ผ่าที่อยู่เว็บ', 300, 164, 2], ['ปุ่มลัดมือไว', 520, 236, 1], ['นามสกุลไฟล์', 740, 160, 0], ['แบ่งครึ่งจอ', 960, 232, 0], ['ค้นให้ตรงใจ',
      330, 338, 0], ['ที่อยู่เต็มของไฟล์', 570, 400, 0], ['ถ่ายภาพหน้าจอ', 800, 346, 0], ['เว็บนี้เชื่อได้ไหม', 1000, 420, 0]];
    b.later(() => { const c = b.c; c.save(); c.setLineDash([4, 12]); for (const [a, e] of [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [1, 5], [5, 6], [6, 7],
      [3, 7]]) Q.line(c, [[L[a][1], L[a][2]], [L[e][1], L[e][2]]], 4, 'rgba(255,240,190,.6)'); c.restore(); });
    L.forEach(([t, x, y, s]) => b.target(ST[s], x, y, s ? 78 : 66, { halo: s ? 90 : 0 })); b.top((c = b.c) => L.forEach(([t, x, y]) => {
      const w = K.width(c, t, 25) + 26; P(c, B(x - w / 2, y + 40, w, 40, 10), '#fffaf0', 4); K.text(c, t, x, y + 69, 25); })); b.wib(1030, 210, 'happy');
      b.mouse('left'); b.goal('เลือกดาวที่อยากลอง', starI, 2, 8);
  });
  K.add('sxz2', R, (b) => { // ผ่าที่อยู่เว็บเป็นชิ้น
    b.dark(0.35); b.friend('owl', 'awake', -400, 1.04, 0.9); b.actor('wab', 'normal', 420, 1.04, 104);
    b.top((c = b.c) => { K.card(c, 236, 120, 808, 176, 'cream', 18); let x = 270; [['https://', '#e4dcff', 'ส่งแบบเข้ารหัส'], ['wibwab', '#ffe0a0',
      'ชื่อ'], ['.ac.th', '#c8f0c0', 'ใครเป็นเจ้าของ'], ['/news', '#c8e4ff', 'หน้าไหน']].forEach(([t, k, m]) => { c.font = `700 40px ${LAT}`;
      const w = Math.max(c.measureText(t).width + 34, K.width(c, m, 25) + 8); chip(c, x, 146, w, 74, t, 40, k, K.PLUM, LAT); K.text(c, m, x + w / 2, 268,
      25, '#a8583c'); Q.line(c, [[x + w / 2, 226], [x + w / 2, 240]], 4, '#a8583c'); x += w + 14; });
      [['.ac.th', 'โรงเรียน มหาวิทยาลัย', '#c8f0c0'], ['.go.th', 'หน่วยงานของรัฐ', '#ffd0c0'], ['.com', 'ร้านและเว็บทั่วไป', '#ffe0a0']].forEach(([t, m,
        k], i) => { K.card(c, 330, 346 + i * 78, 620, 66, i === 0 ? 'go' : 'cream', 14); chip(c, 344, 354 + i * 78, 130, 50, t, 30, k, K.PLUM, LAT);
        K.text(c, m, 500, 390 + i * 78, 29, K.PLUM, 'left'); }); });
    b.wib(800, 392, 'happy'); b.mouse('hold'); b.goal('ชิ้นนี้บอกอะไรเรา', starI, 1, 4);
  });
  K.add('sxz3', R, (b) => { // ปุ่มลัดชุดใหม่
    b.dark(0.4); b.actor('wab', 'happy', -700, 1.72, 104); b.friend('owl', 'awake', 720, 1.72, 0.9);
    b.top((c = b.c) => { [['A', 'เลือกทั้งหมด'], ['X', 'ตัดไปที่อื่น'], ['S', 'บันทึก'], ['F', 'หาคำในหน้า']].forEach(([k, t], i) => {
      const x = 322 + (i % 2) * 324, y = 118 + Math.floor(i / 2) * 146; K.card(c, x, y, 306, 130, i === 1 ? 'go' : 'cream', 16); K.key(c, x + 48, y + 18,
      92, 56, 'Ctrl', null, i === 1 ? 'hot' : 'on'); K.text(c, '+', x + 156, y + 56, 32); K.key(c, x + 176, y + 18, 66, 56, k, null,
      i === 1 ? 'hot' : 'on'); K.text(c, t, x + 153, y + 112, 28); }); });
    b.keys({ hot: ['Ctrl', 'x'], on: ['a', 's', 'f'], lang: 'en', dim: 1 }); b.goal('ตัดคำนี้ไปวางที่อื่น', starI, 2, 4);
  });
  const JPG = D.fileCard('', '.jpg', D.catDraw, '#e8604a'), MP3 = D.fileCard('', '.mp3', D.noteDraw, '#8459d6'), DOC = D.fileCard('', '.docx', D.pageDraw,
    '#2f78c8');
  K.add('sxz4', R, (b) => { // นามสกุลไฟล์บอกชนิด
    b.dark(0.45); b.glow(640, 340, 900); [['ดูรูป', ['#ff936a', '#cf4038'], -290], ['ฟังเพลง', ['#a898f4', '#6a48c0'], 0], ['เปิดเอกสาร', ['#7cc8ff',
      '#2f78b8'], 290]].forEach(([t, k, X]) => b.prop(D.bin(t, '', k), X, 1.2, 1.1, { w: 260, h: 170 })); b.friend('owl', 'awake', -625, 1.5, 0.8);
      b.actor('wab', 'normal', 600, 1.4, 96);
    b.target(DOC, 420, 236, 92, { dim: 0.25 }); b.target(JPG, 860, 236, 92, { dim: 0.25 }); b.target(MP3, 640, 250, 118); b.arrow([640, 344, 660, 380,
      642, 412]); b.top((c = b.c) => [['รายงาน', 420, 338], ['แมว', 860, 338]].forEach(([t, x, y]) => K.text(c, t, x, y, 28, '#fff3da'))); b.wib(694, 296,
      'happy'); b.mouse('hold'); b.goal('ไฟล์นี้เปิดด้วยอะไร', starI, 1, 5);
  });
  K.add('sxz5', null, (b) => b.desk(['ลากหน้าต่างไปชนขอบซ้าย ให้แบ่งครึ่งจอ', 2, 4], (c) => { // จัดหน้าต่างสองข้าง
    K.running = ['web', 'note']; B(10, 94, 624, 554, 14)(c); c.fillStyle = 'rgba(210,230,255,.4)'; c.fill(); c.lineWidth = 4; c.setLineDash([14, 10]);
      c.strokeStyle = '#fff'; c.stroke(); c.setLineDash([]);
    K.win(c, 646, 94, 624, 554, 'เกาะมะพร้าว', 'web', (d, w, h) => { d.fillStyle = g(d, 0, 0, 0, h, '#bfe6ff', '#5aa8dc'); d.fillRect(0, 0, w, h);
      K.small(d, D.isle('coco'), 420, 470, 1.6); K.text(d, 'มีมะพร้าว 12 ลูก', 40, 80, 34, '#1d3a5c', 'left'); K.text(d, 'น้ำใส มีปูเยอะ', 40, 134, 30,
      '#1d3a5c', 'left'); }, { back: 1 });
    K.win(c, 90, 210, 480, 320, 'บันทึกของฉัน', 'note', (d) => { ['เกาะมะพร้าว', '- มะพร้าว 12 ลูก', '- '].forEach((t, i) => K.ui(d, t, 30, 60 + i * 52,
      30)); }); b.arrow([330, 186, 190, 172, 66, 188], '#fff'); K.cursor(c, 336, 226);
  }));
  K.add('sxz6', R, (b) => { // เว็บนี้เชื่อได้ไหม เทียบสองเว็บ
    b.dark(0.35); b.friend('owl', 'awake', 0, 1.04, 1.05); b.actor('wab', 'normal', -400, 1.04, 100);
    b.top((c = b.c) => { [[214, 'ปลาวาฬเป็นปลา!!', 'ไม่บอกว่าใครเขียน', 'ไม่มีวันที่', 0], [654, 'วาฬเลี้ยงลูกด้วยนม', 'เขียนโดย พิพิธภัณฑ์',
      'แก้ไขเมื่อเดือนนี้', 1]].forEach(([x, h, w1, w2, ok]) => { K.card(c, x, 118, 412, 330, ok ? 'go' : 'cream', 16); P(c, B(x + 20, 138, 372, 128, 10),
      g(c, 0, 138, 0, 266, '#a8dcff', '#4a8ac8'), 3); P(c, (d) => { d.beginPath(); d.moveTo(x + 110, 214); d.bezierCurveTo(x + 120, 150, x + 250, 160,
      x + 280, 206); d.quadraticCurveTo(x + 296, 206, x + 312, 178); d.quadraticCurveTo(x + 318, 226, x + 280, 236); d.quadraticCurveTo(x + 180, 262,
      x + 110, 214); d.closePath(); }, '#3a4a84', 5); O(x + 146, 208, 5)(c); c.fillStyle = '#fff'; c.fill(); K.text(c, h, x + 206, 312, 33, '#c9502c');
      [w1, w2].forEach((t, i) => { const y = 362 + i * 50; P(c, O(x + 44, y - 9, 16), ok ? '#3fa563' : '#b8a4c0', 3); if (ok) Q.line(c, [[x + 36, y - 9],
        [x + 42, y - 2], [x + 53, y - 17]], 4.5, '#fff'); else K.text(c, '?', x + 44, y + 1, 26, '#fff'); K.text(c, t, x + 74, y, 28, K.PLUM, 'left'); });
        }); });
    b.wib(930, 436, 'happy'); b.mouse('left'); b.goal('นักสืบเว็บ เชื่ออันไหนดี', starI, 3, 5);
  });
  // ---- ดาว 5 6 7 ร่างเพิ่มใน S19
  const cat = (c, k, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); P(c, O(0, 6, 40, 34), k, 4); for (const e of [-1, 1]) { P(c, Y([[e * 36, -8],
    [e * 34, -42], [e * 10, -24]]), k, 4); O(e * 14, 2, 6, 8)(c); c.fillStyle = '#ffe07a'; c.fill(); O(e * 14, 3, 2.6, 6)(c); c.fillStyle = '#2a1a34';
      c.fill(); }
    P(c, Y([[-5, 14], [5, 14], [0, 20]]), '#ff9ab8', 2); c.restore(); }, INKY = '#4a4360', OR = '#ffb86a', WH = '#fff6ea';
  const thing = (w, x, s) => (c) => Art.story(c, w, x, 36, s);
  const WEB = [['แมวส้ม', (c) => cat(c, OR, 0, 0, 0.8), 0], ['แมวกับ|หมาดำ', (c) => { cat(c, OR, -24, 4, 0.6); c.save(); c.translate(30, 4); c.scale(0.6, 0.6);
    P(c, O(0, 6, 36, 34), INKY, 4); for (const e of [-1, 1]) { P(c, O(e * 36, 0, 11, 24), '#332c48', 3); O(e * 12, 0, 5)(c); c.fillStyle = '#fff'; c.fill(); }
    P(c, O(0, 16, 9, 6), '#1c1628', 2); c.restore(); }, 1], ['อาหารแมว', (c) => { cat(c, WH, -26, 4, 0.6); thing('ปลา', 32, 0.55)(c); }, 0], ['แมวขาว',
    (c) => cat(c, WH, 0, 0, 0.8), 0], ['แมวดำ', (c) => cat(c, INKY, 0, 0, 0.8), 2], ['บ้านแมว', (c) => { thing('บ้าน', 26, 0.75)(c); cat(c, OR, -32, 6, 0.55);
      }, 0],
    ['แมวใน|รถดำ', (c) => { cat(c, WH, 0, -14, 0.55); P(c, B(-46, 6, 92, 24, 9), INKY, 4); for (const e of [-1, 1]) P(c, O(e * 26, 32, 10), '#1c1628', 3); },
      1],
    ['ขนม|รูปแมว', (c) => { thing('ขนม', 28, 0.6)(c); cat(c, OR, -30, 4, 0.55); }, 0], ['วาด|รูปแมว', (c) => { P(c, B(-40, -34, 80, 68, 5), '#fffdf6', 4);
      cat(c, '#bfe0ff', 0, 0, 0.55); }, 0]];
  K.add('sxz7', R, (b) => { // ค้นให้ตรงใจ: เพิ่มคำแล้วเว็บที่ไม่ใช่หล่นไป
    b.dark(0.5); b.friend('owl', 'awake', -440, 1.04, 0.8); b.actor('wab', 'happy', 470, 1.04, 100);
    b.top((c = b.c) => { K.card(c, 236, 104, 808, 76, 'cream', 38); c.strokeStyle = '#a8583c'; c.lineWidth = 6; O(280, 138, 13)(c); c.stroke(); Q.line(c,
      [[290, 148], [300, 159]], 6, '#a8583c'); K.text(c, 'แมว ดำ', 322, 155, 38, K.PLUM, 'left', LAT); chip(c, 842, 114, 188, 56, 'เจอ 3 เว็บ', 28, '#c8f0c0');
      WEB.forEach(([t, f, m], i) => { const x = 262 + (i % 3) * 258, y = 204 + Math.floor(i / 3) * 106; c.save(); if (!m) { c.globalAlpha = 0.26;
        c.translate(x + 120,
        y + 47); c.rotate((i % 2 ? 1 : -1) * 0.05); c.translate(-x - 120, -y - 47); } P(c, B(x, y, 240, 94, 12), m ? '#fffdf6' : '#c9bfe0', m ? 7 : 2);
          c.save();
        c.translate(x + 60, y + 47); f(c); c.restore(); t.split('|').forEach((v, j, a) => K.text(c, v, x + 174,
          y + (a[1] ? 42 + j * 33 : 58), 26)); c.restore(); });
      [['แมว ดำ นะ', 'เพิ่มคำ'], ['"แมวดำ"', 'คำติดกัน']].forEach(([t, m], i) => { const x = 346 + i * 304; K.card(c, x, 532, 284, 84, 'cream', 16);
        K.text(c, t, x + 142, 569, 32, K.PLUM, 'center', LAT); K.text(c, m, x + 142, 603, 25, '#a8583c'); }); });
    b.wib(905, 578, 'happy'); b.mouse('left'); b.goal('หาแมวดำให้เจอเว็บเดียว', starI, 2, 5);
  });
  const FOLD = (k, ic) => (c) => { P(c, B(-92, -112, 84, 40, 10), '#d98f1f', 5); P(c, B(-92, -92, 184, 124, 12), g(c, 0, -92, 0, 32, '#ffdf7a', '#f0a52a'), 8);
    P(c, B(-34, -62, 68, 62, 10), 'rgba(255,253,246,.92)', 0); c.save(); c.translate(0, -31); c.scale(0.6, 0.6); ic(c); c.restore(); void k; };
  K.add('sxz8', R, (b) => { // ที่อยู่เต็มของไฟล์: อ่านทีละชิ้น เปิดแฟ้มตามจนถึงไฟล์
    b.dark(0.42); b.glow(640, 420, 760); b.friend('owl', 'awake', -560, 1.45, 0.75); b.actor('wab', 'normal', 555, 1.45, 96);
    b.top((c = b.c) => { K.card(c, 204, 104, 872, 146, 'cream', 18); let x = 226; const L = [['C:', 'ไดรฟ์', 0], ['Users', 'ผู้ใช้', 0], ['wibwab', 'ชื่อเรา',
      0],
      ['Pictures', 'รูปภาพ', 1], ['แมว.jpg', 'ไฟล์', 2]]; L.forEach(([t, m, s], i) => { c.font = `700 34px ${LAT}`; const w = Math.max(c.measureText(t).width,
        62) + 30;
      if (s === 1) { c.fillStyle = 'rgba(255,190,60,.55)'; B(x - 8, 112, w + 16, 130, 16)(c); c.fill(); } chip(c, x, 122, w, 62, t, 34, ['#c8f0c0', '#ffe07a',
        '#ece4f4'][s], K.PLUM, LAT); K.text(c, m, x + w / 2, 224, 26, s === 1 ? K.PLUM : '#a8583c'); x += w; if (i < 4) K.text(c,
          '\\', x + 16, 168, 40, '#a8583c',
        'center', LAT); x += 32; });
      chip(c, 516, 270, 248, 50, 'อยู่ใน wibwab', 27, '#c8f0c0'); });
    [['Music', D.noteDraw, 380], ['Pictures', (c) => { P(c, B(-40, -32, 80, 64, 5), '#bfe6ff', 3); P(c, Y([[-36, 28], [-10, -8], [8, 14], [18, 2], [36, 28]]),
      '#3fa563', 0); O(18, -14, 8)(c);
      c.fillStyle = '#ffc23e'; c.fill(); }, 640], ['Documents', D.pageDraw, 900]].forEach(([t, f, x], i) => { b.target(FOLD(t, f), x, 476,
      i === 1 ? 122 : 104, { halo: i === 1 ? 150 : 0, dim: i === 1 ? 0 : 0.2 }); b.top((c = b.c) => { c.font = `700 30px ${LAT}`;
        const w = c.measureText(t).width + 28;
        P(c, B(x - w / 2, 528, w, 46, 10), '#fffaf0', 4); K.text(c, t, x, 561, 30, K.PLUM, 'center', LAT); }); });
    b.wib(716, 408, 'happy'); b.mouse('double'); b.goal('เดินตามที่อยู่ไปหาแมว', starI, 2, 4);
  });
  K.add('sxz9', null, (b) => b.desk(['ลากกรอบ ให้ได้เกาะทั้งเกาะ', 2, 4], (c) => { // ถ่ายภาพหน้าจอ
    K.running = ['web']; const [x0, y0, x1, y1] = [588, 208, 966, 548];
    K.win(c, 90, 118, 1000, 520, 'เกาะมะพร้าว', 'web', (d, w, h) => { d.fillStyle = g(d, 0, 0, 0, h, '#d8f0ff', '#8cc8ec'); d.fillRect(0, 0, w, h); K.ui(d,
      'เกาะมะพร้าว', 40, 84, 42, '#1d3a5c', 'left', 700); ['มีมะพร้าว 12 ลูก', 'น้ำใส มีปูเยอะ', 'เปิดหกโมงเช้า'].forEach((t, i) => K.ui(d, t, 40,
        150 + i * 52, 30,
      '#1d3a5c')); K.small(d, D.isle('coco'), 688, 356, 1.35); });
    c.save(); c.beginPath(); c.rect(0, 84, 1280, 572); c.rect(x0, y0, x1 - x0, y1 - y0); c.fillStyle = 'rgba(8,12,30,.56)'; c.fill('evenodd'); c.restore();
    c.lineWidth = 4; c.strokeStyle = '#fff'; c.strokeRect(x0, y0, x1 - x0, y1 - y0); for (const [x, y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) { O(x, y,
      9)(c);
      c.fillStyle = '#fff'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#2f7fe0'; c.stroke(); }
    B(500, 98, 280, 62, 12)(c); c.fillStyle = '#f6f8fc'; c.fill(); B(508, 105, 60, 48, 9)(c); c.fillStyle = '#cfe0fa'; c.fill(); c.strokeStyle = '#1d2433';
      c.lineWidth = 3;
    c.strokeRect(524, 117, 28, 24); c.strokeRect(592, 117, 28, 24); Q.line(c, [[592, 124], [620, 124]], 3, '#1d2433'); c.strokeRect(658, 114, 32, 22);
      Q.line(c, [[666, 144],
      [682, 144]], 3, '#1d2433'); Q.line(c, [[732, 120], [750, 138]], 3, '#1d2433'); Q.line(c, [[750, 120], [732, 138]], 3, '#1d2433');
    K.card(c, 28, 554, 446, 88, 'cream', 16); [['', 92], ['Shift', 104], ['S', 62]].reduce((x, [t, w], i) => { K.key(c, x, 570, w, 56, t, null, 'on'); if (!i)
      K.put(c, 'start', x + 43, 595, 0.85); if (i < 2) K.text(c, '+', x + w + 13, 608, 30); return x + w + 30; }, 48); K.text(c, 'กดแล้ว', 412, 607, 26,
        '#2f7a4a');
    K.cursor(c, x1, y1); }));
})();
