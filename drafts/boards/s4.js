(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s4, C = Art.sets.s4cave,
    leaf = (c) => { c.translate(0, 48); c.scale(0.44, 0.44); D.tree(c); };
  const row = (b, list, y, s, x0) => list.forEach(([t, st], i) => b.target(D.tile(t, st), (x0 || 640 - ((list.length - 1) * s * 1.12) / 2) + i * s * 1.12,
    y, s));
  K.add('s4z1', T, (b) => { // แป้นเหย้า: พิมพ์แล้วต้นไม้โต
    b.dark(0.6); b.prop(D.tree, -420, 1.75, 1.2); b.prop(D.tree, 400, 1.85, 1); b.prop(D.stump, -40, 1.75, 1); b.prop(D.stump, 170, 1.75, 1); b.glow(640,
      300, 520); row(b, [['ด', 'done'], ['า', 'now'], ['ว', 'wait']], 290, 112); b.friend('worm', 'awake', 520, 1.72, 0.92); b.target(D.tile('ห', 'bad'),
      1010, 250, 60); b.actor('wab', 'happy', -330, 1.75, 104);
    b.keys({ hot: ['k'], on: ['a', 's', 'd', 'f', 'j', 'l', ';'] }); b.sign(640, 228, 'up', 'กดปุ่ม า', 'key'); b.goal('พิมพ์คำว่า ดาว', leaf, 2, 5);
  });
  K.add('s4z2', T, (b) => { // เปลี่ยนภาษา
    b.dark(0.5); b.prop(D.gate, 0, 1.72, 1.3, { w: 460, h: 380 }); b.prop(D.tree, -560, 1.7, 1.2); b.prop(D.tree, 560, 1.7, 1.2); b.glow(700, 300, 420);
      b.actor('wab', 'normal', -330, 1.75, 104); b.friend('worm', 'awake', 420, 1.7, 0.85);
    b.top((c = b.c) => { K.card(c, 800, 128, 296, 104, 'cream'); K.text(c, 'ตอนนี้แป้นเป็น', 822, 168, 26, K.PLUM, 'left'); K.text(c, 'ไทย', 846, 214, 36,
      '#c9502c', 'left'); Q.line(c, [[922, 202], [962, 202]], 6, '#a8683c'); Y([[958, 190], [980, 202], [958, 214]])(c); c.fillStyle = '#a8683c';
      c.fill(); K.text(c, 'ENG', 996, 214, 34, K.PLUM, 'left'); });
    b.keys({ hot: ['`'], dim: 1 }); b.sign(246, 452, 'up', 'กดปุ่มนี้', 'key'); b.goal('ประตูนี้ขอ A ภาษาอังกฤษ', () => {}, 0, 0);
  });
  K.add('s4z3', T, (b) => { // Caps Lock
    b.dark(0.5); b.prop(D.capsTower, 0, 1.75, 1.18, { h: 480, w: 300 }); b.prop(D.tree, -540, 1.7, 1.2); b.prop(D.tree, 520, 1.8, 1.1); b.glow(640, 250,
      480); b.actor('wab', 'oops', -260, 1.75, 104); b.friend('worm', 'awake', 330, 1.72, 0.9); row(b, [['c', 'done'], ['A', 'bad'], ['t', 'wait']], 240,
      78, 862);
    b.keys({ hot: ['Caps'], on: ['Shift'], lang: 'en', dim: 1, caps: 1 }); b.sign(272, 548, 'up', 'ไฟติดอยู่ กดปิด', 'key'); b.goal('พิมพ์ cat ตัวเล็ก',
      () => {}, 0, 0);
  });
  K.add('s4z4', C, (b) => { // ถ้ำ Numpad
    b.prop(D.crystal(), -520, 1.6, 1.4); b.prop(D.crystal(['#ffc8f0', '#c05ab0']), 100, 1.95, 1.3); b.prop(D.crystal(['#d2ffb8', '#5ab07a']), -300, 1.9,
      1); b.prop(D.safe, -170, 1.3, 1.25); b.spot(510, 330, 2, 540); b.glow(890, 420, 460); b.actor('wab', 'happy', -480, 1.15, 116); b.friend('worm',
      'awake', 40, 1.12, 0.85);
    b.top((c = b.c) => { [['3', 1], ['+', 1], ['4', 1], ['=', 1], ['?', 0]].forEach(([t, on], i) => K.text(c, t, 444 + i * 33, 362, 40,
      on ? '#ffe9a0' : '#7cf0e0')); }); b.pad({ hot: ['7'], x: 826, y: 236 }); b.sign(822, 336, 'left', 'กด 7', 'key'); b.goal('ไขตู้สมบัติ', (c, on) => {
      c.translate(0, 52); c.scale(0.36, 0.36); D.safe(c); }, 1, 3);
  });
  K.add('s4z5', T, (b) => { // สะพานคำไทย
    b.dark(0.55); b.prop(D.post, -330, 1.75, 1.1); b.prop(D.post, 330, 1.75, 1.1); b.glow(640, 330, 560); b.actor('wab', 'happy', -440, 1.75, 104);
      b.friend('worm', 'sleep', 470, 1.72, 0.9);
    b.later(() => { const c = b.c; c.fillStyle = g(c, 0, 440, 0, 480, '#3f8cc8', '#2a5a9c'); c.fillRect(454, 432, 372, 60); for (const y of [338,
      410]) Q.curve(c, [452, y, 640, y + 34, 828, y], 7, '#f0c890'); }); row(b, [['บ', 'done'], ['้', 'done'], ['า', 'now'], ['น', 'wait']], 366, 84);
      b.top((c = b.c) => { K.card(c, 330, 118, 220, 132, 'cream'); K.text(c, 'บ้', 412, 208, 74, '#3a8a4a'); K.text(c, 'า', 460, 208, 74,
      'rgba(107,47,60,.28)'); });
    b.keys({ hot: ['k'] }); b.sign(687, 312, 'up', 'ต่อด้วย า', 'key'); b.goal('พิมพ์คำว่า บ้าน', () => {}, 0, 0);
  });

  // ---- วิธีเล่นซ้ำที่ยังไม่เคยร่าง (S8)
  const none = () => {}, PL = K.PLUM, GREEN = '#2f8a3e', RED = '#c9502c', trees = (b, k) => { b.prop(D.tree, -560, 1.7, k || 1.1);
    b.prop(D.tree, 560, 1.7, k || 1.1); },
    tag = (c, x, y, t, k) => { const w = K.width(c, t, 27) + 36; P(c, B(x - w / 2, y, w, 50, 14), k, 6); K.text(c, t, x, y + 35, 27); },
    tick = (c, x, y) => Q.line(c, [[x - 12, y], [x - 2, y + 11], [x + 16, y - 14]], 7, '#3a8a4a');
  const again = (b, x, y) => b.top((c = b.c) => { K.card(c, x, y, 236, 74, 'cream'); c.drawImage(Art.paperUI.icon('again', 42), x + 16, y + 16, 42, 42);
    K.text(c, 'ดูอีกครั้ง', x + 144, y + 48, 31); });
  K.add('s4z6', T, (b) => { // ปลูกต้นไม้: ต่อเป็นภาพ
    b.dark(0.55); trees(b, 1); b.glow(640, 270, 700); b.actor('wab', 'happy', -640, 1.72, 104); b.friend('worm', 'awake', 640, 1.72, 0.85);
    b.top((c = b.c) => { const x0 = 370, y0 = 112, w = 180, h = 154; K.card(c, x0 - 14, y0 - 14, w * 3 + 28, h * 2 + 28, 'cream', 18); c.save();
      B(x0, y0, w * 3, h * 2, 8)(c); c.clip();
      c.fillStyle = g(c, 0, y0, 0, y0 + h * 2, '#8fdcff', '#fff0c0'); c.fillRect(x0, y0, w * 3, h * 2);
        c.drawImage(Art.friend('snail', 'awake').img, x0 + 90, y0 - 40, 380, 380);
      c.fillStyle = '#6cc07a'; c.fillRect(x0, y0 + 268, w * 3, 60); c.restore();
      [['เสา', 1], ['', 0], ['ก้าง', 0], ['หาด', 0], ['', 0], ['ฟาง', 0]].forEach(([t, on], i) => { if (!t) return;
        const x = x0 + (i % 3) * w, y = y0 + Math.floor(i / 3) * h;
        P(c, B(x + 3, y + 3, w - 6, h - 6, 14), on ? '#ffe07a' : i % 2 ? '#7fcf94' : '#5fb98a', 7);
          Q.curve(c, [x + 22, y + h - 24, x + w / 2, y + h / 2 + 34, x + w - 22, y + 24], 4, 'rgba(40,90,60,.3)');
        const L = K.width(c, t, 50), at = x + w / 2 - L / 2; K.text(c, t, at, y + h / 2 + 16, 50, on ? 'rgba(107,47,60,.45)' : PL, 'left');
          if (on) K.text(c, 'เส', at, y + h / 2 + 16, 50, GREEN, 'left'); }); });
    b.keys({ hot: ['k'] }); b.goal('พิมพ์คำบนใบไม้ เปิดดูรูป', none, 0, 0);
  });
  const shop = (c, x, k, w, ok) => { P(c, B(x - 76, 262, 152, 176, 8), g(c, 0, 262, 0, 438, '#fff0d0', '#ffc98a'), 8);
    P(c, Y([[x - 94, 268], [x, 206], [x + 94, 268]]), k, 8);
    P(c, B(x - 26, 368, 52, 70, [26, 26, 0, 0]), '#8a4a3c', 4); P(c, B(x - 66, 288, 132, 58, 9), ok === 1 ? '#ffe9a0' : ok ? '#ffffff' : '#c9b8d4', 5);
    if (w) K.text(c, w, x, 328, 34, ok === 1 ? GREEN : PL); };
  K.add('s4z7', T, (b) => { // หอ: ตามใบสั่ง ป้ายร้าน
    b.dark(0.4); trees(b, 1); b.glow(560, 300, 760); b.actor('wab', 'happy', -690, 1.75, 92); b.later(() => { const c = b.c;
      shop(c, 330, '#e8604a', 'Fish', 1); shop(c, 520, '#5a8fe0', 'OP', 2);
      shop(c, 710, '#8f7cf0', '', 0); });
    row(b, [['O', 'done'], ['P', 'done'], ['E', 'now'], ['N', 'wait']], 158, 74, 396);
    b.top((c = b.c) => { K.card(c, 850, 112, 234, 300, 'cream'); K.text(c, 'แบบป้ายร้าน', 967, 152, 29, RED);
      [['Fish', 1], ['OPEN', 2], ['cake', 0]].forEach(([w, st], i) => { const y = 170 + i * 78;
      P(c, B(868, y, 198, 66, 8), st === 2 ? '#ffe07a' : '#fff', 4); K.text(c, w, 946, y + 45, 36, st === 1 ? '#3a8a4a' : PL);
        if (st === 1) tick(c, 1036, y + 32); }); });
    b.keys({ lang: 'en', hot: ['e'], caps: 1 }); b.goal('พิมพ์ป้ายให้เหมือนแบบ', (c, on) => { c.scale(0.62, 0.62);
      P(c, B(-66, -34, 132, 68, 9), on ? '#ffe9a0' : '#c9b8d4', 5); }, 1, 3);
  });
  K.add('s4z8', T, (b) => { // หอ: หาในที่มืด
    b.dark(0.97); b.prop(D.capsTower, 0, 1.75, 1.18, { h: 480, w: 300 }); trees(b); b.later(() => { const c = b.c, h = c.createRadialGradient(640, 196, 0,
      640, 196, 150); h.addColorStop(0, 'rgba(90,240,130,.75)');
      h.addColorStop(1, 'rgba(90,240,130,0)'); c.fillStyle = h; c.fillRect(480, 66, 320, 300); O(640, 196, 15)(c); c.fillStyle = '#5cf08a'; c.fill(); });
    row(b, [['b', 'now'], ['e', 'wait'], ['e', 'wait']], 306, 82, 814); b.actor('wab', 'normal', -260, 1.75, 104);
    b.top((c = b.c) => { K.card(c, 196, 124, 292, 104, 'cream'); K.text(c, 'ไฟเขียวติดอยู่', 342, 166, 29, RED);
      K.text(c, 'จะได้ตัวใหญ่หรือเล็ก', 342, 206, 25); });
    b.keys({ lang: 'en', dim: 1 }); b.goal('ดูไฟก่อน แล้วพิมพ์ bee', none, 0, 0);
  });
  K.add('s4z9', C, (b) => { // ถ้ำ: ตามใบสั่ง ขายผลไม้
    b.glow(480, 420, 720); b.actor('wab', 'happy', 150, 1.15, 104); b.friend('mole', 'awake', -478, 1.2, 0.85); b.later(() => { const c = b.c;
      P(c, B(300, 440, 400, 120, 10), g(c, 0, 440, 0, 560, '#c98a50', '#8a5430'), 9); P(c, B(284, 424, 432, 32, 8), '#e8b070', 6);
      [['apple', 370, 12], ['pear', 500, 8], ['plum', 630, 25]].forEach(([n, x, p], i) => { K.small(c, D.fruit(n), x, 378, i === 1 ? 1.15 : 0.95);
        P(c, B(x - 34, 466, 68, 52, 8), i === 1 ? '#ffe07a' : '#fff', 4);
        K.text(c, String(p), x, 504, 34); }); });
    b.top((c = b.c) => { K.card(c, 196, 104, 232, 204, 'cream'); K.text(c, 'ใบสั่ง', 312, 138, 28, RED);
      [['apple', '12', 1], ['pear', '', 2], ['plum', '', 0]].forEach(([n, t, st], i) => { const y = 148 + i * 50;
      if (st === 2) P(c, B(210, y, 204, 48, 8), '#ffe07a', 3); K.small(c, D.fruit(n), 246, y + 28, 0.38);
        K.text(c, t || '?', 322, y + 36, 31, st === 1 ? '#3a8a4a' : '#b89a90'); if (st === 1) tick(c, 386, y + 25); });
      K.card(c, 540, 124, 220, 96, 'nav'); K.text(c, 'ราคา', 584, 184, 26, '#ffe9a0'); K.text(c, '_', 700, 186, 44, '#ffffff'); });
    b.pad({ hot: ['8'], x: 826, y: 236 }); b.goal('กดราคาตามป้าย', none, 0, 0);
  });
  K.add('s4z10', C, (b) => { // ถ้ำ: จำลำดับ
    b.prop(D.crystal(), -520, 1.6, 1.4); b.prop(D.crystal(['#ffc8f0', '#c05ab0']), 100, 1.95, 1.3); b.prop(D.safe, -170, 1.3, 1.25); b.glow(509, 380, 560);
      b.actor('wab', 'normal', -480, 1.15, 116);
    b.friend('worm', 'awake', 40, 1.12, 0.85);
    b.top((c = b.c) => { [['4', '#8af06a'], ['?', '#ffe07a'], ['?', '#7cc8f4']].forEach(([t, k], i) => K.text(c, t, 455 + i * 54, 368, 46, k)); });
      again(b, 390, 130);
    b.pad({ x: 826, y: 236 }); b.goal('เมื่อกี้รหัสอะไร', (c) => { c.translate(0, 52); c.scale(0.36, 0.36); D.safe(c); }, 1, 5);
  });
  K.add('s4z11', T, (b) => { // สะพาน: ต่อเป็นภาพเล่าเรื่อง
    b.dark(0.55); trees(b, 1); b.glow(640, 260, 760); b.actor('wab', 'happy', -640, 1.72, 104); b.friend('worm', 'awake', 640, 1.72, 0.85);
    b.top((c = b.c) => { K.card(c, 356, 104, 568, 232, 'cream', 16); c.save(); B(370, 118, 540, 204, 8)(c); c.clip();
      c.fillStyle = g(c, 0, 118, 0, 322, '#2f3a8e', '#c08ac8'); c.fillRect(370, 118, 540, 204);
      c.fillStyle = '#3f8f6a'; O(640, 372, 420, 104)(c); c.fill(); c.fillStyle = '#fff0b4'; O(840, 162, 26)(c); c.fill(); K.small(c, D.tree, 440, 306, 0.6);
        K.small(c, D.house('ก'), 590, 312, 0.52); c.restore();
      c.save(); c.setLineDash([9, 9]); c.lineWidth = 5; c.strokeStyle = '#ffe9a0'; B(704, 206, 116, 96, 12)(c); c.stroke(); c.restore();
        K.text(c, 'หมา', 762, 268, 38, '#ffe9a0'); });
    row(b, [['ห', 'done'], ['ม', 'now'], ['า', 'wait']], 392, 74); b.keys({ hot: [','] }); b.goal('พิมพ์คำ ให้ของโผล่ในภาพ', D.starDraw, 3, 5);
  });
  K.add('s4z12', T, (b) => { // สะพาน: คิดเอง เลือกคำมาต่อประโยค
    b.dark(0.5); trees(b, 1); b.glow(640, 260, 800); b.actor('wab', 'happy', -660, 1.75, 98); b.friend('worm', 'awake', 660, 1.72, 0.8);
    b.top((c = b.c) => { [['ใคร', ['แมว', 'ลิง', 'ยาย'], 0, 420], ['ทำอะไร', ['กิน', 'อุ้ม', 'วาด'], 2, 640], ['อะไร', ['กล้วย', 'ปลา', 'ดาว'], -1,
      860]].forEach(([h, list, on, x]) => {
      K.card(c, x - 100, 104, 200, 236, 'cream', 14); K.text(c, h, x, 138, 26, RED); list.forEach((w, i) => { P(c, B(x - 82, 150 + i * 62, 164, 54, 10),
        i === on ? '#ffd45a' : '#fff', 4);
        K.text(c, w, x, 189 + i * 62, 35, i === on ? GREEN : PL); }); });
      K.card(c, 400, 362, 480, 74, 'cream'); const s = 'แมววาด', w = K.width(c, s + '...', 42), x = 640 - w / 2; K.text(c, s, x, 414, 42, PL, 'left');
        K.text(c, '...', x + K.width(c, s, 42), 414, 42, '#c9a890', 'left'); });
    b.wib(890, 262, 'happy', 92); b.keys({ dim: 1 }); b.goal('เลือกคำ แต่งประโยคเอง', none, 0, 0);
  });
})();
