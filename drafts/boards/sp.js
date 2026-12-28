(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.sp, TOWN = Art.sets.sptown;
  const env = (c) => { c.scale(0.86, 0.86); D.envelope(c); }, face = (c, n, x, y, s) => { const f = Art.friend(n, 'awake'); c.drawImage(f.img, x - s / 2,
    y - s / 2, s, s); };
  const small = (c, fn, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); fn(c); c.restore(); };
  const cap = (c, x, y, t, w) => K.key(c, x, y, w || 50, 46, t, null, '');
  K.add('spz1', T, (b) => { // เลือกงานจากจดหมายสามใบ
    b.dark(0.45); b.prop(D.pigeon, 0, 2, 1.55, { w: 640, h: 360 }); b.prop(D.counter, 0, 1.12, 1, { w: 900, h: 170 }); b.glow(640, 300, 900);
      b.actor('wab', 'happy', -430, 1.02, 118);
    const job = (c, x, who, name, task, gift, gs, hot, how) => { K.card(c, x, 122, 244, 304, hot ? 'go' : 'cream', 18); face(c, who, x + 72, 178, 150);
      P(c, O(x + 182, 184, 42), '#fffdf6', 4); small(c, gift, x + 182, 216, gs);
      K.text(c, name, x + 122, 284, 27, '#a8583c'); K.text(c, task, x + 122, 324, 30); how(c, x + 122); };
    b.top((c = b.c) => {
      job(c, 236, 'snail', 'อืดฝากมา', 'คัดกล่อง 4 ใบ', D.tree, 0.27, 0, (d, x) => K.mouse(d, x, 386, 0.42, 'hold'));
      job(c, 518, 'worm', 'แบ็กฝากมา', 'จ่าหน้าซอง', (d) => { d.translate(0, -108); D.lamp(d, true); }, 0.44, 1, (d, x) => { cap(d, x - 52, 354, 'ก');
        cap(d, x + 6, 354, 'A'); });
      job(c, 800, 'hamster', 'ตุ้ยฝากมา', 'ทำซ้ำ 3 อัน', D.flowers, 0.46, 0, (d, x) => { cap(d, x - 72, 354, 'Ctrl', 72); cap(d, x + 14, 354, 'C'); });
    });
    b.wib(712, 420, 'happy'); b.mouse('left'); b.goal('เลือกงานที่อยากทำ', env, 3, 5);
  });
  const CH = [D.chute('สวน', (c) => small(c, D.bloom(true, 0), 0, 8, 0.42), ['#8fdc9a', '#3a8a5c']), D.chute('หอ', (c) => small(c, (d) => face(d, 'owl',
    0, 0, 130), 0, -4, 0.62), ['#a898f4', '#5a46b8']),
    D.chute('ท่าเรือ', (c) => small(c, (d) => face(d, 'crab', 0, 0, 130), 0, -2, 0.62), ['#7cc8ff', '#2f78b8'])], PA = ['สวน', 'ท่าเรือ', 'หอ'].map((t,
      i) => D.parcel(t, [0, ['#ffc0a0', '#d9785a'], ['#d8c4ff', '#9478c8']][i]));
  K.add('spz2', T, (b) => { // งานสั้น: อ่านชื่อ ลากลงช่อง
    b.dark(0.5); CH.forEach((f, i) => b.prop(f, -330 + i * 330, 1.5, 1.35, { w: 200, h: 300 })); b.prop(D.belt, 0, 1.04, 1, { w: 900, h: 90 });
      b.glow(640, 380, 860); b.glow(860, 330, 300); b.friend('snail', 'awake', 690, 1.8, 0.95);
    b.target(PA[2], 400, 522, 88, { dim: 0.2 }); b.target(PA[0], 250, 522, 88, { dim: 0.2 }); b.arrow([700, 440, 780, 380, 840, 408]); b.target(PA[1],
      640, 482, 100); b.wib(690, 476, 'happy'); b.actor('wab', 'normal', 440, 1.04, 112); b.mouse('hold'); b.goal('ส่งกล่องให้ถูกช่อง', env, 1, 4);
  });
  K.add('spz3', T, (b) => { // งานสั้น: จ่าหน้าซองสองภาษา
    b.dark(0.5); b.prop(D.pigeon, 0, 2, 1.55, { w: 640, h: 360 }); b.glow(640, 300, 760); b.actor('wab', 'happy', -570, 1.72, 104); b.friend('worm',
      'awake', 600, 1.72, 0.9);
    b.top((c = b.c) => { K.card(c, 400, 122, 480, 282, 'cream', 14); small(c, D.stamp('owl', true, ['#e4dcff', '#b8a4f0']), 812, 190, 0.95); K.text(c,
      'ถึง', 430, 202, 30, '#a8583c', 'left'); P(c, B(492, 160, 246, 62, 10), '#fff', 3); K.text(c, 'ฮูก', 512, 204, 38, '#3a8a4a', 'left');
      K.text(c, 'ที่', 430, 292, 30, '#a8583c', 'left'); P(c, B(492, 248, 358, 68, 10), '#fff', 3); K.text(c, 'TOW', 512, 296, 42, '#3a8a4a', 'left');
        const w = K.width(c, 'TOW', 42); c.fillStyle = '#d9493d'; c.fillRect(516 + w, 260, 4, 44); K.text(c, 'ER', 526 + w, 296, 42, 'rgba(107,47,60,.3)',
        'left');
      K.text(c, 'ตอนนี้แป้นเป็น ENG', 430, 372, 28, K.PLUM, 'left'); });
    b.keys({ hot: ['e'], lang: 'en' }); b.goal('จ่าหน้าซองให้ถูก', env, 2, 4);
  });
  K.add('spz4', null, (b) => b.desk(['งานใหญ่: ทำป้ายกล่องตามที่ตุ้ยสั่ง', 2, 4], (c) => { // งานใหญ่ รวมหลายทักษะ ไม่มีคำใบ้
    K.running = ['note', 'paint']; [['pc', 'พีซีเครื่องนี้'], ['folder', 'รอส่ง'], ['folder', 'ส่งแล้ว']].forEach(([n, t], i) => K.item(c, n, 82,
      136 + i * 128, t, 0, '#fff'));
    K.win(c, 180, 118, 420, 400, 'ใบสั่งงาน', 'note', (d) => { ['1. พิมพ์ว่า ขนม', '2. พิมพ์ว่า CAKE', '3. ใส่รูปดาว 3 ดวง', '4. บันทึกในแฟ้ม',
      '    ส่งแล้ว'].forEach((t, i) => { K.ui(d, t, 30, 58 + i * 52, 27, i < 2 ? '#8a94a8' : '#1d2433'); if (i < 2) Q.line(d, [[262, 48 + i * 52], [272,
      58 + i * 52], [290, 36 + i * 52]], 5, '#3fa563'); }); }, { back: 1 });
    K.win(c, 520, 200, 680, 430, 'ป้ายกล่อง', 'paint', (d, w, h) => { d.fillStyle = '#eef1f6'; d.fillRect(0, 0, 118, h); [D.catDraw, D.carDraw,
      D.starDraw].forEach((f, i) => small(d, f, 59, 70 + i * 112, 0.8)); d.fillStyle = '#dfe5ee'; d.fillRect(118, 0, w, h); B(152, 34, 494, 314, 10)(d);
      d.fillStyle = '#fffdf4'; d.fill();
      K.text(d, 'ขนม', 400, 130, 76, '#c9502c'); K.text(d, 'CAKE', 400, 216, 60, '#2f7a9a'); [290, 400].forEach((x) => small(d, D.starDraw, x, 288,
        0.92)); d.save(); d.globalAlpha = 0.6; small(d, D.starDraw, 510, 288, 0.92); d.restore(); }); K.cursor(c, 1032, 540);
  }));
  const HOUSE = (c) => D.house(c), LAMP = (c) => { P(c, B(-6, -150, 12, 150, 3), '#8a5430', 4); c.save(); c.translate(0, -176); c.scale(0.8, 0.8);
    D.lamp(c, true); c.restore(); };
  K.add('spz5', TOWN, (b) => { // เมืองของฉัน: แต่งด้วยท่าเมาส์และปุ่มลัด
    b.dark(0); [[D.house, -470, 1.75, 1.2], [D.tree, -250, 1.9, 1.1], [HOUSE, 130, 1.8, 1.25], [D.tree, 420, 1.7, 1.2], [LAMP, -360, 1.3, 1], [LAMP, -80,
      1.4, 1], [D.flowers, -190, 1.2, 1.1], [D.flowers, 480, 1.3, 1.1]].forEach(([f, X, z, k]) => b.prop(f, X, z, k)); b.friend('chick', 'awake', -440,
      1.4, 0.8); b.friend('mole', 'awake', -20, 1.6, 0.7); b.actor('wab', 'happy', 60, 1.3, 104);
    b.top((c = b.c) => { K.card(c, 770, 236, 262, 208, 'cream', 14); ['เปลี่ยนสี', 'คัดลอก', 'เอาออก'].forEach((t, i) => { if (!i) {
      c.fillStyle = '#ffd27a'; B(778, 244, 246, 62, 10)(c); c.fill(); } K.text(c, t, 838, 287 + i * 64, 30, K.PLUM, 'left'); }); ['#ffb03a', '#7cc8ff',
      '#ff7a5a'].forEach((k, i) => P(c, O(804, 276 + i * 64, 14), k, 2));
      K.card(c, 250, 560, 780, 104, 'cream', 22); [[D.house, 0.27, 2], [D.tree, 0.26, 3], [LAMP, 0.36, 5], [D.flowers, 0.55, 4], [D.mailbox, 0.33,
        1]].forEach(([f, s, n], i) => { small(c, f, 318 + i * 150, 648, s); P(c, O(368 + i * 150, 582, 19), '#e2604a', 3); K.text(c, String(n),
        368 + i * 150, 592, 26, '#fff'); }); });
    b.wib(970, 286, 'happy'); b.mouse('right'); b.goal('เมืองของฉัน แต่งได้ตามใจ', env, 0, 0);
  });
  const ROW = [['chick', 3, 'คลิก'], ['mole', 2, 'เคาะ'], ['snail', 3, 'ลาก'], ['worm', 1, 'พิมพ์'], ['owl', 2, 'หน้าต่าง'], ['hamster', 1, 'ไฟล์'],
    ['crab', 1, 'เน็ต'], ['octo', 0, 'แท็บ'], ['all', 1, 'งานใหญ่'],
    ['owl', 0, 'ท้าทาย']], COL = [['#fff2b0', '#ffce5a'], ['#ffe0c0', '#e8a878'], ['#ffd8c8', '#f09a80'], ['#e8f8c8', '#a8d880'],
    ['#e4dcff', '#b8a4f0'], ['#d8ecff', '#90c0ec'], ['#d0f0f4', '#7cc4d8'], ['#ffd8e8', '#f09abf'], ['#ffe07a', '#ffa62e'], ['#c8d0f4', '#7a88d0']];
  K.add('spz6', T, (b) => { // สมุดแสตมป์: เห็นว่าอะไรเก่งแล้ว อะไรยังไม่ได้ลอง
    b.dark(0.55); b.prop(D.counter, 0, 1.05, 1.1, { w: 900, h: 170 }); b.glow(640, 340, 900);
    b.top((c = b.c) => { P(c, B(196, 108, 888, 500, 18), '#a8443c', 12); [212, 646].forEach((x) => P(c, B(x, 120, 422, 476, 12), g(c, x, 0, x + 422, 0,
      '#fffaf0', '#ffeccc'), 4)); Q.line(c, [[640, 124], [640, 592]], 6, 'rgba(107,47,60,.25)');
      ROW.forEach(([n, k, t], i) => { const x = 212 + Math.floor(i / 5) * 434, y = 170 + (i % 5) * 93; K.text(c, t, x + 16, y + 10, 27, K.PLUM, 'left');
        for (let j = 0; j < 3; j++) small(c, D.stamp(n, j < k, COL[i]), x + 186 + j * 91, y, 0.74); });
      K.card(c, 380, 632, 250, 66, 'go'); K.text(c, 'รับงานต่อ', 505, 676, 32); K.card(c, 656, 632, 250, 66, 'nav'); K.text(c, 'พอแค่นี้', 781, 676, 32,
        '#fff'); });
    b.goal('สมุดแสตมป์วันนี้', env, 0, 0);
  });
  // ---- ร่างใหม่ (S16) งานต๊อกระดับ 3: ของหน้าบ้าน 5 อย่าง ดูหน้าตาแล้วเลือกท่าเอง
  const door = (kind, col) => (c) => { c.save(); c.translate(0, 118); D.door(kind, col)(c); c.restore(); if (kind === 'open') { c.save(); c.beginPath();
    c.rect(-69, -100, 138, 218); c.clip(); face(c, 'chick', 0, 60, 150); c.restore(); } }, post = (bad) => (c) => { c.translate(0, 118); D.postbox(bad)(c); };
  const town = (b) => { b.dark(0.4); b.prop(D.tree, -520, 1.9, 1.2); b.prop(D.tree, 540, 1.9, 1.2); b.friend('mole', 'awake', -470, 1.12, 0.85);
    b.target(door('open', 0), 376, 392, 92, { box: 300 }); b.target(door('bell', 2), 536, 412, 92, { box: 300 });
    b.target(post(''), 696, 392, 92, { box: 330 }); b.target(door('knock', 1), 852, 412, 92, { box: 300 }); };
  K.add('spz7', TOWN, (b) => { town(b); b.glow(980, 400, 280); b.target(post('fix'), 1000, 396, 92, { box: 330 });
    b.top((c = b.c) => { [[536, 'คลิก 1 ที', 'left'], [852, 'เคาะ 2 ที', 'double'], [1000, 'คลิกขวา', 'right']].forEach(([x, t, how],
      i) => { const y = 206 - (i % 2) * 58,
      w = K.width(c, t, 26) + 62; K.card(c, x - w / 2, y - 30, w, 54, 'cream', 12); K.mouse(c, x - w / 2 + 27, y, 0.32, how); K.text(c, t, x - w / 2 + 50,
        y + 7, 26,
        K.PLUM, 'left'); }); K.text(c, 'ป้าย 3 ใบนี้อธิบายในภาพร่างเท่านั้น ในเกมไม่มีบอก', 640, 676, 25, '#ffe9a0'); });
    b.wib(700, 500, 'normal'); b.mouse(''); b.goal('ดูให้ดี ใช้ท่าไหนนะ', env, 2, 5); });
  K.add('spz8', TOWN, (b) => { town(b); b.glow(980, 400, 280); b.target(post('fix'), 1000, 396, 92, { box: 330 });
    b.top((c = b.c) => { K.card(c, 716, 300, 208, 202, 'cream', 14); c.fillStyle = '#ffd27a'; B(724, 370, 192, 62, 10)(c); c.fill();
      [['paint', 'ทาสี'], ['fix', 'ซ่อม'], ['wash', 'ล้าง']].forEach(([k, t], i) => { small(c, D.tool(k), 760, 339 + i * 62, 1); K.text(c, t, 796,
        350 + i * 62, 31,
        K.PLUM, 'left'); }); });
    b.wib(880, 410, 'happy', 70); b.mouse('left'); b.goal('ดูให้ดี ใช้ท่าไหนนะ', env, 2, 5); });
})();
