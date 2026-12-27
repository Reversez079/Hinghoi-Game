(function () { // ลานซ้อม และวิธีเล่นซ้ำของ s4z2 ที่ยังไม่เคยมีร่าง
  const K = window.Boards, { P, B, O, Y } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.sl, F = Art.sets.s4, none = () => {},
    PL = K.PLUM, RED = '#c9502c', BLUE = '#2a6fa8';
  const row = (b, list, y, s, x0) => list.forEach(([t, st], i) => b.target(D.tile(t, st), (x0 || 640 - ((list.length - 1) * s * 1.12) / 2) + i * s * 1.12, y,
    s));
  const lamps = (b, on, n, mine) => b.top((c = b.c) => D.lampRow(c, on, n, mine)), duo = (c, who, x, y, s) => { const w = s * Art.PAPER_PAD;
    c.drawImage(Art.paperDuo(who, 'happy', s * 2, 0, false).img, x - w / 2, y - w / 2, w, w); };
  const hands = (b, side, use) => b.top((c = b.c) => { K.small(c, D.hand(-1, side < 0 ? use : -1), 112, 580, 1.15); K.small(c, D.hand(1,
    side > 0 ? use : -1), 1168, 580, 1.15); });
  const tag = (c, x, y, t, k) => { const w = K.width(c, t, 27) + 36; P(c, B(x - w / 2, y, w, 50, 14), k, 6); K.text(c, t, x, y + 35, 27); };
  // ป้าย "ตอนนี้แป้นเป็น" แบบเดียวกับประตูสองภาษา
  const state = (b, x, y, from, to) => b.top((c = b.c) => { K.card(c, x, y, 296, 104, 'cream'); K.text(c, 'ตอนนี้แป้นเป็น', x + 22, y + 40, 26, PL, 'left');
    K.text(c, from, x + 30, y + 86, 36, RED, 'left'); Q.line(c, [[x + 124, y + 74], [x + 162, y + 74]], 6, '#a8683c'); Y([[x + 158, y + 62], [x + 180, y + 74],
      [x + 158, y + 86]])(c); c.fillStyle = '#a8683c'; c.fill(); K.text(c, to, x + 200, y + 86, 34, PL, 'left'); });

  K.add('slz1', T, (b) => {
    b.dark(0.4); lamps(b, 3, 10); b.top((c = b.c) => {
      [['แป้นไทย', 'ก', '#c9502c', 'go'], ['แป้นอังกฤษ', 'A', '#4b44a4', 'cream'], ['สลับภาษา', '', '', 'cream']].forEach(([t, k, col, kind], i) => {
        const x = 206 + i * 296; K.card(c, x, 206, 276, 250, kind, 20); if (k) { K.small(c, D.tile(k, 'now'), x + 138, 300, 1.25); } else {
          K.small(c, D.tile('ก', 'now'), x + 82, 290, 0.95); K.small(c, D.tile('A', 'wait'), x + 194, 318, 0.95); Q.curve(c, [x + 116, 232, x + 140, 212,
            x + 170, 222, x + 188, 250], 6, '#a8683c'); }
        K.text(c, t, x + 138, 426, 38, col || PL); });
      K.card(c, 206, 490, 420, 84, 'cream'); K.small(c, D.starDraw, 252, 534, 0.42); K.text(c, 'เช็กฝีมือ 1 นาที', 440, 543, 32);
      K.card(c, 654, 490, 420, 84, 'cream'); duo(c, 'wib', 704, 534, 58); duo(c, 'wab', 762, 534, 58); K.text(c, 'เล่นสองคน', 920, 543, 32); });
    b.wib(440, 262, 'happy', 84); b.goal('วันนี้ซ้อมอะไรดี', none, 0, 0);
  });
  K.add('slz2', T, (b) => {
    b.dark(0.5); b.glow(640, 310, 520); lamps(b, 4, 10); row(b, [['ด', 'done'], ['า', 'now'], ['ว', 'wait']], 318, 118); b.actor('wab', 'happy', -330, 1.75,
      104);
    b.friend('worm', 'awake', 400, 1.72, 0.85, 46); hands(b, 1, 2); b.keys({ hot: ['k'], fingers: 1 }); b.goal('พิมพ์คำว่า ดาว', none, 0, 0);
  });
  K.add('slz3', T, (b) => {
    b.dark(0.5); b.glow(640, 310, 520); lamps(b, 6, 10); row(b, [['ก', 'now'], ['า', 'wait']], 318, 118); b.target(D.tile('d', 'bad'), 400, 330, 70);
    b.friend('worm', 'awake', -470, 1.72, 0.85, 46); state(b, 790, 236, 'ENG', 'ไทย'); b.keys({ hot: ['`'], dim: 1, lang: 'en' }); b.sign(246, 452, 'up',
      'กดปุ่มนี้', 'key');
    b.goal('พิมพ์คำว่า กา', none, 0, 0);
  });
  K.add('slz4', T, (b) => {
    b.dark(0.5); b.glow(640, 310, 520); lamps(b, 5, 10, (i) => i % 2); row(b, [['h', 'done'], ['a', 'now'], ['t', 'wait']], 318, 118);
    b.actor('wib', 'normal', -430, 1.75, 92); b.actor('wab', 'happy', 430, 1.75, 116); b.top((c = b.c) => { tag(c, 285, 214, 'คนที่ 1', '#ffd86a');
      tag(c, 988, 204, 'ตาคนที่ 2', '#9adcf4'); });
    hands(b, -1, 0); b.keys({ hot: ['a'], fingers: 1, lang: 'en' }); b.goal('พิมพ์คำว่า hat', none, 0, 0);
  });
  K.add('slz5', T, (b) => {
    b.dark(0.35); lamps(b, 10, 10); b.top((c = b.c) => {
      K.card(c, 206, 206, 420, 250, 'cream', 20); K.text(c, 'พิมพ์แม่น', 416, 254, 30); K.text(c, '92%', 416, 350, 88, '#3a8a4a'); K.text(c, 'รอบก่อน 84%',
        416, 402, 28);
      K.text(c, 'นาทีละ 14 ตัว', 416, 440, 26, BLUE);
      K.card(c, 654, 206, 420, 250, 'cream', 20); K.text(c, 'ปุ่มที่ควรซ้อมอีก', 864, 254, 30); [['ว', ';'], ['ห', 's'], ['่', 'j']].forEach(([t, k], i) => {
        K.key(c, 706 + i * 110, 286, 100, 92, t, k); }); K.text(c, 'รอบหน้าจะเจอบ่อยขึ้น', 864, 430, 27);
      K.card(c, 206, 494, 270, 82, 'go'); K.text(c, 'ซ้อมอีกรอบ', 341, 546, 34); K.card(c, 505, 494, 270, 82, 'cream'); K.text(c, 'ฝึกอย่างอื่น', 640, 546, 34);
      K.card(c, 804, 494, 270, 82, 'nav'); K.text(c, 'กลับหน้าแรก', 939, 546, 34, '#fff'); });
    b.wib(440, 578, 'happy', 70); b.goal('โคมสว่างครบแล้ว!', none, 0, 0);
  });
  K.add('slz6', F, (b) => {
    b.dark(0.5); b.prop(D.gate, 0, 1.72, 1.3, { w: 460, h: 380 }); b.prop(D.tree, -560, 1.7, 1.2); b.prop(D.tree, 560, 1.7, 1.2); b.glow(640, 300, 460);
    b.actor('wab', 'normal', -330, 1.75, 104); b.friend('worm', 'awake', 330, 1.7, 0.85, 46); row(b, [['c', 'wait'], ['a', 'wait'], ['t', 'wait']], 172, 62);
    b.top((c = b.c) => { [['ก', '#ffcf4a', 262], ['A', '#79c4f2', 938]].forEach(([t, k, y]) => { P(c, O(y, 268, 46, 46), k, 8); K.text(c, t, y, 286, 52); });
      tag(c, 1042, 146, 'วิบ คลิก', '#ffd86a'); tag(c, 262, 146, 'วับ พิมพ์', '#9adcf4'); });
    b.wib(950, 290, 'happy', 100); b.keys({ hot: ['`'], dim: 1 }); b.goal('ประตูนี้ภาษาอะไร', none, 0, 0);
  });
  K.add('slz7', F, (b) => {
    b.dark(0.45); b.prop(D.house('ก'), -250, 1.7, 1.05, { w: 420, h: 300 }); b.prop(D.house('A'), 80, 1.7, 1.05, { w: 420, h: 300 }); b.glow(660, 290, 460);
    b.actor('wab', 'happy', -480, 1.75, 96); row(b, [['m', 'done'], ['a', 'now'], ['p', 'wait']], 172, 68);
    b.top((c = b.c) => { K.card(c, 850, 122, 234, 292, 'cream'); K.text(c, 'ใบสั่ง', 967, 162, 30, RED); [['กา', 'ก', 1], ['map', 'A', 0], ['สาว', 'ก',
      0]].forEach(([w, f, ok], i) => { const y = 180 + i * 76; P(c, B(868, y, 198, 64, 8), i === 1 ? '#ffe07a' : '#fff', 4); K.text(c, w, 936, y + 44, 34, ok
      ? '#3a8a4a' : PL); if (ok) Q.line(c, [[1012, y + 34], [1026, y + 48], [1050, y + 18]], 7, '#3a8a4a'); else P(c, B(1014, y + 14, 36, 36, 5),
      f === 'ก' ? '#ffcf4a' : '#79c4f2', 2); }); });
    b.keys({ hot: ['a'], lang: 'en' }); b.goal('ส่งจดหมายให้ครบ', none, 0, 0);
  });
  K.add('slz8', F, (b) => {
    b.dark(0.6); b.prop(D.gate, 0, 1.72, 1.3, { w: 460, h: 380 }); b.prop(D.tree, -560, 1.7, 1.2); b.prop(D.tree, 560, 1.7, 1.2); b.glow(640, 300, 460);
    b.actor('wab', 'normal', -330, 1.75, 104); row(b, [['ห', 'done'], ['', 'now'], ['', 'wait']], 172, 72);
    b.top((c = b.c) => { K.card(c, 846, 332, 236, 78, 'cream'); c.drawImage(Art.paperUI.icon('again', 42), 862, 350, 42, 42); K.text(c, 'ดูอีกครั้ง', 990,
      382, 31); });
    b.keys({}); b.goal('เมื่อกี้คำว่าอะไร', none, 0, 0);
  });

  // ---- เพิ่มตามที่ผู้ใช้ขอ 27 ธ.ค. 2569: Shift และ Caps Lock สองภาษา กับพิมพ์เป็นประโยค
  const GREEN = '#2f8a3e', NOW = '#c2361f', PALE = 'rgba(107,47,60,.38)', EN = ['`1234567890-=', 'qwertyuiop[]', "asdfghjkl;'", 'zxcvbnm,./'],
    UP = ['%+๑๒๓๔ู฿๕๖๗๘๙', '๐"ฎฑธํ๊ณฯญฐ,', 'ฤฆฏโฌ็๋ษศซ.', '()ฉฮฺ์?ฒฬฦ'], lone = (t) => (/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(t) ? '◌' + t : t);
  // กด Shift ค้าง ตัวบนปุ่มเปลี่ยนเป็นชุดบนทั้งแป้น
  const upper = (b, hot) => b.top((c = b.c) => EN.forEach((r, j) => [...r].forEach((k, i) => { const [x, y, w, h] = K.keyBox(k);
    K.key(c, x, y, w, h, lone([...UP[j]][i]), k, k === hot ? 'hot' : '', 'th'); })));
  const note = (b, x, y, w, a, t) => b.top((c = b.c) => { K.card(c, x, y, w, 104, 'cream'); K.text(c, a, x + w / 2, y + 42, 28, RED);
    K.text(c, t, x + w / 2, y + 82, 26); });
  const strip = (b, parts) => b.top((c = b.c) => { const all = parts.map((q) => q[0]).join(''), w = K.width(c, all, 40) + 72, x = 640 - w / 2;
    K.card(c, x, 196, w, 72, 'cream'); let at = x + 36; parts.forEach(([t, col]) => { K.text(c, t, at, 246, 40, col, 'left'); const n = K.width(c, t, 40);
      if (col === NOW) { P(c, B(at, 256, n, 6, 3), NOW, 0); } at += n; }); });
  K.add('slz9', T, (b) => {
    b.dark(0.4); lamps(b, 3, 10); b.top((c = b.c) => {
      const tile = (t, st, x, y, k) => K.small(c, D.tile(t, st), x, y, k), M = [['แป้นไทย', (x, y) => tile('ก', 'now', x, y, 0.82)],
        ['แป้นอังกฤษ', (x, y) => tile('A', 'now', x, y, 0.82)], ['สลับภาษา', (x, y) => { tile('ก', 'now', x - 42, y, 0.72); tile('A', 'wait', x + 42,
      y, 0.72); }],
        ['Shift / Caps', (x, y) => { tile('a', 'wait', x - 58, y + 6, 0.62); K.text(c, '+', x, y + 14, 40); tile('A', 'now', x + 58, y - 2, 0.82); }],
        ['พิมพ์ประโยค', (x, y) => { K.card(c, x - 104, y - 34, 208, 62, 'cream', 12); K.text(c, 'แมว', x - 88, y + 10, 32, GREEN, 'left');
          K.text(c, 'กินปลา', x - 88 + K.width(c, 'แมว', 32), y + 10, 32, PL, 'left'); }],
        ['เช็กฝีมือ 1 นาที', (x, y) => K.small(c, D.starDraw, x, y, 0.7)]];
      M.forEach(([t, pic], i) => { const x = 206 + (i % 3) * 296, y = 190 + Math.floor(i / 3) * 172; K.card(c, x, y, 276, 154, i ? 'cream' : 'go', 18);
        pic(x + 138, y + 56); K.text(c, t, x + 138, y + 134, 31); });
      K.card(c, 430, 536, 420, 72, 'cream'); duo(c, 'wib', 494, 572, 52); duo(c, 'wab', 548, 572, 52); K.text(c, 'เล่นสองคน', 690, 583, 32); });
    b.wib(420, 236, 'happy', 78); b.goal('วันนี้ซ้อมอะไรดี', none, 0, 0);
  });
  K.add('slz10', T, (b) => {
    b.dark(0.4); lamps(b, 3, 10); b.top((c = b.c) => { [['ภาษาไทย', 'เป็ด งู โต๊ะ', 'ก', 'go'], ['ภาษาอังกฤษ', 'Cat Dog STOP', 'A',
      'cream']].forEach(([t, ex, k,
      kind], i) => { const x = 236 + i * 420; K.card(c, x, 206, 388, 280, kind, 20); K.small(c, D.tile(k, 'now'), x + 194, 292, 1.1);
      K.text(c, t, x + 194, 402, 36); K.text(c, ex, x + 194, 454, 29, RED); }); K.card(c, 490, 522, 300, 76, 'cream'); K.text(c, 'ฝึกอย่างอื่น', 640,
      571, 32); });
    b.wib(470, 262, 'happy', 84); b.goal('ฝึก Shift ภาษาไหนดี', none, 0, 0);
  });
  K.add('slz11', T, (b) => {
    b.dark(0.5); b.glow(640, 310, 520); lamps(b, 2, 10); row(b, [['เ', 'done'], [[['ป็', NOW], ['ป', GREEN]], 'now'], ['ด', 'wait']], 338, 116);
    b.actor('wab', 'happy', -440, 1.75, 104); b.friend('worm', 'awake', 400, 1.72, 0.85, 46); hands(b, -1, 0); b.keys({ on: ['Shift'], lang: 'th' });
    upper(b, 'h'); note(b, 812, 150, 280, 'กด Shift อยู่', 'แป้นเป็นตัวบน'); b.sign(740, 548, 'up', 'กด Shift ค้าง แล้วกด ◌็', 'key');
    b.goal('พิมพ์คำว่า เป็ด', none, 0, 0);
  });
  K.add('slz12', T, (b) => {
    b.dark(0.5); b.glow(640, 310, 520); lamps(b, 6, 10); row(b, [['S', 'now'], ['T', 'wait'], ['O', 'wait'], ['P', 'wait']], 344, 108);
    b.actor('wab', 'happy', -520, 1.75, 96); b.friend('worm', 'awake', 450, 1.72, 0.85, 46); b.keys({ hot: ['Caps'], lang: 'en' });
    note(b, 480, 160, 320, 'ตัวใหญ่ทั้งคำ', 'ใช้ Caps Lock'); b.sign(290, 548, 'up', 'กด 1 ที ให้ไฟติด', 'key'); b.goal('พิมพ์คำว่า STOP', none, 0, 0);
  });
  K.add('slz13', T, (b) => {
    b.dark(0.5); b.glow(640, 320, 540); lamps(b, 4, 10); strip(b, [['แมว', GREEN], ['กิน', NOW], ['ปลาในจาน', PALE]]);
    row(b, [[[['กิ', NOW], ['ก', GREEN]], 'now'], ['น', 'wait']], 350, 104); b.actor('wab', 'happy', -330, 1.75, 104);
    b.friend('worm', 'awake', 400, 1.72, 0.85, 46); hands(b, -1, 3); b.keys({ hot: ['b'], fingers: 1 }); b.goal('พิมพ์ประโยคนี้', none, 0, 0);
  });
  K.add('slz14', T, (b) => {
    b.dark(0.5); b.glow(640, 320, 540); lamps(b, 6, 10); strip(b, [['The', GREEN], [' ', NOW], ['cat is red.', PALE]]);
    row(b, [['T', 'done'], ['h', 'done'], ['e', 'done'], ['', 'now']], 350, 104); b.top((c = b.c) => Q.line(c, [[794, 346], [794, 362], [834, 362], [834, 346]],
      6, NOW)); b.actor('wab', 'happy', -520, 1.75, 96); b.friend('worm', 'awake', 450, 1.72, 0.85, 46); b.keys({ hot: ['Space'], lang: 'en', fingers: 1 });
    b.sign(640, 642, 'up', 'เคาะ Space เว้นวรรค', 'key'); b.goal('พิมพ์ประโยคนี้', none, 0, 0);
  });

  // ---- Numpad ในลานซ้อม (S8)
  K.add('slz15', T, (b) => {
    b.dark(0.4); lamps(b, 3, 10); b.top((c = b.c) => { const tile = (t, st, x, y, k) => K.small(c, D.tile(t, st), x, y, k), M = [['แป้นไทย', (x,
      y) => tile('ก', 'now', x, y, 0.8)],
      ['แป้นอังกฤษ', (x, y) => tile('A', 'now', x, y, 0.8)], ['สลับภาษา', (x, y) => { tile('ก', 'now', x - 38, y, 0.66); tile('A', 'wait', x + 38, y, 0.66);
        }], ['แป้นตัวเลข', (x, y) => ['7', '8',
        '9'].forEach((n, i) => K.key(c, x - 80 + i * 54, y - 28, 54, 56, n, null, i === 1 ? 'hot' : ''))], ['Shift / Caps', (x, y) => { tile('a', 'wait',
          x - 50, y + 6, 0.58);
        K.text(c, '+', x, y + 14, 36); tile('A', 'now', x + 50, y - 2, 0.74); }], ['พิมพ์ประโยค', (x, y) => { K.card(c, x - 92, y - 32, 184, 60, 'cream', 12);
        K.text(c, 'แมว', x - 78, y + 10, 29, GREEN, 'left'); K.text(c, 'กินปลา', x - 78 + K.width(c, 'แมว', 29), y + 10, 29, PL, 'left');
          }], ['เช็กฝีมือ', (x, y) => K.small(c, D.starDraw, x, y, 0.66)],
      ['เล่นสองคน', (x, y) => { duo(c, 'wib', x - 36, y, 70); duo(c, 'wab', x + 36, y, 70); }]];
    M.forEach(([t, pic], i) => { const x = 192 + (i % 4) * 226, y = 200 + Math.floor(i / 4) * 184;
      K.card(c, x, y, 212, 164, i === 3 ? 'go' : i === 7 ? 'nav' : 'cream', 18); pic(x + 106, y + 60);
      K.text(c, t, x + 106, y + 142, 30, i === 7 ? '#fff' : PL); }); });
    b.goal('วันนี้ซ้อมอะไรดี', none, 0, 0);
  });
  K.add('slz16', T, (b) => {
    b.dark(0.5); b.glow(500, 330, 560); lamps(b, 4, 10); row(b, [['4', 'done'], ['0', 'done'], ['7', 'now']], 318, 118, 366);
      b.actor('wab', 'happy', -470, 1.3, 116); b.friend('worm', 'awake', 60, 1.3, 1);
    b.pad({ hot: ['7'], x: 826, y: 236 }); b.sign(822, 336, 'left', 'กด 7', 'key'); b.goal('กดเลข 407', none, 0, 0);
  });
})();
