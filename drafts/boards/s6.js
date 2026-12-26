(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s6, ST = Art.sets.s6storm,
    CAT = D.fbox('แมว', D.catDraw, 'glow'), CAR = D.fbox('รถ', D.carDraw, 'glow'), STAR = D.fbox('ดาว', D.starDraw, 'glow'), CATN = D.fbox('แมว',
    D.catDraw), bx = (c, on) => { c.scale(0.62, 0.62); D.fbox('', null)(c); };
  const keys2 = (c, x, y, a, z, st) => { K.key(c, x, y, 92, 62, a, null, st); K.text(c, '+', x + 103, y + 42, 34, '#ffe9a0'); K.key(c, x + 120, y, 66, 62,
    z, null, st); };
  K.add('s6z1', T, (b) => { // วาด ตั้งชื่อ บันทึก
    b.dark(0.6); b.glow(470, 330, 640); const e = (c) => { c.translate(0, 150); D.easel(c); c.translate(0, -160); c.scale(1.35, 1.35); D.catDraw(c); };
      b.target(e, 440, 368, 116, { box: 400 }); b.friend('hamster', 'awake', -440, 1.12, 1); b.actor('wab', 'happy', 180, 1.15, 116);
    b.top((c = b.c) => { K.card(c, 660, 210, 372, 92, 'cream'); K.text(c, 'ชื่อ', 688, 268, 30, K.PLUM, 'left'); P(c, B(746, 226, 262, 60, 10), '#fff',
      3); K.text(c, 'แมว', 764, 268, 34, K.PLUM, 'left'); c.fillStyle = '#d9493d'; c.fillRect(826, 238, 4, 38); }); b.target(D.saveBtn, 846, 374, 112);
      b.wib(900, 398, 'happy'); b.mouse('left'); b.sign(746, 374, 'left', 'กด', 'left'); b.goal('ตั้งชื่อ แล้วบันทึก', bx, 1, 3);
  });
  K.add('s6z2', ST, (b) => { // ไฟดับ ของที่ไม่บันทึกหาย
    b.dark(0.92); b.top((c = b.c) => { c.fillStyle = 'rgba(210,225,255,.35)'; for (let i = 0; i < 26; i++) Q.line(c, [[446 + ((i * 47) % 128),
      176 + ((i * 31) % 80)], [442 + ((i * 47) % 128), 192 + ((i * 31) % 80)]], 2, 'rgba(220,232,255,.6)'); P(c, Y([[520, 168], [496, 214], [514, 214],
      [502, 252], [540, 202], [520, 202], [534, 168]]), '#ffe97a', 8); });
    b.target(D.lampOff(false), 760, 190, 90); [[420, CAT], [640, CAR]].forEach(([x, f]) => { b.glow(x, 440, 330); b.target(f, x, 440, 108, { halo: 150 });
      }); b.target(D.fbox('', D.starDraw, 'ghost'), 868, 440, 108); b.friend('hamster', 'awake', -420, 1.12, 0.95); b.actor('wab', 'oops', 400, 1.12,
      110); b.wib(780, 330, 'oops'); b.mouse(); b.sign(868, 340, 'up', 'หายไปแล้ว ยังไม่ได้บันทึก'); b.sign(530, 340, 'up', 'ยังอยู่!');
      b.goal('ไฟมาแล้ว ดูกล่องไหนยังอยู่', () => {}, 0, 0);
  });
  K.add('s6z3', T, (b) => { // เก็บเข้าแฟ้มตามชื่อ
    b.dark(0.55); b.prop(D.shelf6(['สัตว์', 'รถ', 'ผลไม้']), 80, 1.5, 1.5, { w: 560, h: 360 }); b.glow(700, 330, 640); b.friend('hamster', 'awake', -440,
      1.15, 1.1); b.actor('wab', 'normal', 470, 1.15, 112); b.arrow([500, 500, 560, 520, 544, 440]); b.target(CATN, 470, 540, 76); b.wib(516, 520,
      'happy'); b.mouse('hold'); b.sign(533, 262, 'up', 'แมวอยู่แฟ้มสัตว์'); b.goal('เก็บกล่องเข้าแฟ้ม', bx, 2, 6);
  });
  const FOLD = (t, on) => (c) => { P(c, B(-84, -66, 76, 30, 9), on ? '#e8952a' : '#c98a3a', 4); P(c, B(-84, -44, 168, 112, 12), on ? g(c, 0, -44, 0, 68,
    '#ffe07a', '#ffb03a') : g(c, 0, -44, 0, 68, '#f0c878', '#d09a48'), 7); K.text(c, t, 0, 24, 33); };
  const F1 = FOLD('สัตว์', 1), F2 = FOLD('บ้านเรา', 1), F3 = FOLD('สวนสัตว์'), F4 = FOLD('รถ'), F5 = FOLD('ผลไม้');
  K.add('s6z4', T, (b) => { // ตำแหน่งไฟล์: เดินตามที่อยู่
    b.dark(0.55); b.glow(640, 400, 900); b.friend('hamster', 'awake', -430, 1.1, 0.95); b.actor('wab', 'normal', 470, 1.15, 104);
    b.target(F1, 410, 312, 92); b.target(F4, 640, 312, 92, { dim: 0.3 }); b.target(F5, 870, 312, 92, { dim: 0.3 }); b.target(F2, 530, 446, 92);
      b.target(F3, 760, 446, 92, { dim: 0.3 }); b.target(CATN, 640, 560, 66);
    b.arrow([420, 372, 440, 404, 456, 420]); b.arrow([560, 502, 574, 530, 592, 548]);
    b.top((c = b.c) => { K.card(c, 236, 122, 808, 86, 'cream', 18); let x = 262; [['ที่อยู่', 0], ['โรงเก็บของ', 1], ['สัตว์', 1], ['บ้านเรา', 1], ['แมว',
      2]].forEach(([t, k], i) => { const w = K.width(c, t, 30); if (i > 1) { Y([[x + 2, 152], [x + 16, 165], [x + 2, 178]])(c); c.fillStyle = '#a8683c';
      c.fill(); x += 26; } if (k) { P(c, B(x, 140, w + 28, 50, 12), k === 2 ? '#ffcf4a' : '#fff', 3); K.text(c, t, x + 14, 176, 30, K.PLUM, 'left');
      x += w + 38; } else { K.text(c, t, x, 176, 28, '#a8583c', 'left'); x += w + 14; } }); });
    b.wib(668, 566, 'happy'); b.mouse('double'); b.goal('เดินตามที่อยู่ หากล่องแมว', bx, 1, 3);
  });
  K.add('s6z5', T, (b) => { // คัดลอก วาง เลิกทำ
    b.dark(0.6); b.prop(D.cloner, -80, 1.2, 1.15, { w: 560 }); b.glow(570, 400, 640); const FL = (c) => D.bloom(true, 1)(c); b.target(FL, 430, 420, 92);
      b.target(FL, 716, 420, 92, { halo: 120 }); b.target(D.rewind, 950, 330, 105); b.actor('wab', 'happy', 390, 1.12, 112); b.friend('hamster', 'awake',
      -425, 1.1, 0.9);
    b.top((c = b.c) => { [[336, 'C', 'คัดลอก', 'on'], [622, 'V', 'วาง', 'hot'], [858, 'Z', 'ย้อนกลับ', 'on']].forEach(([x, k, t, st]) => { K.card(c,
      x - 16, 128, 218, 124, 'nav'); keys2(c, x, 176, 'Ctrl', k, st); K.text(c, t, x + 92, 164, 28, '#ffe9a0'); }); }); b.burst(716, 420, 0.4, 60);
      b.goal('ปลูกดอกไม้ให้เต็มกระถาง', (c, on) => { c.scale(0.9, 0.9); D.bloom(on, 1)(c); }, 2, 5);
  });
  K.add('s6z6', null, (b) => b.desk(['บันทึกเรื่องแมว ปิดโปรแกรม แล้วเปิดกลับมา', 2], (c) => {
    K.running = ['note']; [['pc', 'พีซีเครื่องนี้'], ['bin', 'ถังขยะ'], ['folder', 'งานของฉัน']].forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t,
      0, '#fff')); K.win(c, 210, 124, 760, 420, 'ไม่มีชื่อ', 'note', (d, w) => { ['ไฟล์', 'แก้ไข', 'มุมมอง'].forEach((t, i) => K.ui(d, t, 24 + i * 92, 34,
      24)); d.fillStyle = '#e2e7f0'; d.fillRect(0, 50, w, 2); B(26, 74, 262, 44, 4)(d); d.fillStyle = '#bcd6ff'; d.fill(); K.ui(d, 'แมวของฉันชื่อส้ม', 32,
      106, 30); }, { back: 1 });
    K.win(c, 420, 270, 660, 320, 'บันทึกเป็น', 'folder', (d) => { K.ui(d, 'ที่เก็บ', 28, 58, 26); B(150, 24, 480, 50, 7)(d); d.fillStyle = '#eef1f6';
      d.fill(); K.put(d, 'folder', 182, 49, 0.6); K.ui(d, 'งานของฉัน', 214, 58, 26); K.ui(d, 'ชื่อไฟล์', 28, 130, 26); B(150, 96, 480, 50, 7)(d);
      d.fillStyle = '#fff'; d.fill(); d.lineWidth = 3; d.strokeStyle = '#2f7fe0'; d.stroke(); K.ui(d, 'แมวส้ม', 166, 130, 28); for (const [x, t, k,
      z] of [[330, 'บันทึก', '#2f7fe0', '#fff'], [486, 'ยกเลิก', '#eef1f6', '#1d2433']]) { B(x, 190, 144, 56, 8)(d); d.fillStyle = k; d.fill(); K.ui(d, t,
      x + 72, 227, 26, z, 'center'); } }); K.cursor(c, 822, 540);
  }));
})();
