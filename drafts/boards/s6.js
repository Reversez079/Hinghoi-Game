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

  // ---- วิธีเล่นซ้ำ
  const PL = K.PLUM, RED = '#b8442e', GR = '#3f9a5c', pic = (c, w, x, y, s) => Art.story(c, w, x, y, s / 100), at = (c, fn, x, y, s) => K.small(c, fn, x, y, s);
  const tick = (c, x, y, s) => { s = s || 1; Q.line(c, [[x - 13 * s, y], [x - 3 * s, y + 11 * s], [x + 16 * s, y - 13 * s]], 7 * s, GR); };
  const name = (c, x, y, w, t) => { K.card(c, x, y, w, 80, 'cream'); K.text(c, 'ชื่อ', x + 22, y + 52, 28, PL, 'left'); P(c, B(x + 78, y + 12, w - 96, 56, 10), '#fff',
    3); K.text(c, t, x + 94, y + 52, 32, PL, 'left'); c.fillStyle = '#d9493d'; c.fillRect(x + 100 + K.width(c, t, 32), y + 22, 4, 36); };
  const paper = (c, x, y, w, h) => { P(c, B(x - 12, y - 12, w + 24, h + 24, 10), '#a8683c', 9); P(c, B(x, y, w, h, 5), '#fff', 2); };
  const lock = (c, x, y, t, on, s) => at(c, D.fbox(t, null, on ? 'glow' : ''), x, y, s || 1); // กล่องปิดฝา เห็นแค่ชื่อ
  const boxOf = (c, x, y, t, w, on, s) => at(c, D.fbox(t, (d) => pic(d, w, 0, 34, 92), on ? 'glow' : ''), x, y, s || 1);
  // แฟ้มเปิดปิด n = เลขที่คนแป้นกด
  const fold = (c, x, y, t, o) => { o = o || {}; at(c, FOLD(t, o.on), x, y, o.s || 1); if (o.n) { P(c, O(x + 66, y - 56, 22), '#9adcf4', 5);
    K.text(c, String(o.n), x + 66, y - 46, 28); } };
  // งานของสองคน แถบซ้ายล่าง: วิบเมาส์ วับแป้น
  const hands = (b, wib, wab) => b.top((c = b.c) => { [[wib, '#ffd86a', 'วิบ'], [wab, '#9adcf4', 'วับ']].forEach(([t, k, n], i) => { const y = 632 + i * 44;
    P(c, B(24, y - 32, 68, 40, 11), k, 5); K.text(c, n, 58, y - 3, 25); P(c, B(98, y - 32, K.width(c, t, 25) + 30, 40, 11), '#fff6e2', 5);
    K.text(c, t, 113, y - 3, 25, PL, 'left'); }); });
  const addr = (c, x, y, list, w) => { K.card(c, x, y, w || 808, 86, 'cream', 18); let q = x + 24; K.text(c, 'ที่อยู่', q, y + 54, 28, '#a8583c', 'left');
    q += K.width(c, 'ที่อยู่', 28) + 14; list.forEach(([t, k], i) => { if (i) { Y([[q + 2, y + 30], [q + 16, y + 43], [q + 2, y + 56]])(c);
      c.fillStyle = '#a8683c'; c.fill(); q += 26; } const m = t ? K.width(c, t, 30) : 96; P(c, B(q, y + 18, m + 28, 50, 12), k === 2 ? '#ffcf4a' :
      k === 3 ? '#e9dccf' : '#fff', 3); if (t) K.text(c, t, q + 14, y + 54, 30, PL, 'left'); q += m + 38; }); };
  const slip = (c, x, y, w, h, t) => { K.card(c, x, y, w, h, 'cream', 14); P(c, B(x + w / 2 - 56, y - 16, 112, 32, 9), '#e8604a', 5);
    K.text(c, t || 'ใบสั่ง', x + w / 2, y + 8, 25, '#fff8e6'); };

  K.add('s6z7', T, (b) => { // ใส่กล่อง: ตามใบสั่ง
    b.dark(0.55); b.glow(560, 340, 720); b.top((c = b.c) => { slip(c, 206, 150, 226, 268); pic(c, 'ปลา', 270, 270, 92); pic(c, 'ดาว', 366, 270, 92);
      K.text(c, 'ชื่อ', 319, 322, 26, RED); K.text(c, 'ปลาดาว', 319, 372, 40, PL); paper(c, 490, 136, 326, 236); pic(c, 'ปลา', 590, 330, 150);
      c.save(); c.setLineDash([10, 9]); c.lineWidth = 4; c.strokeStyle = '#d8b8a0'; B(676, 206, 118, 122, 14)(c); c.stroke(); c.restore();
      name(c, 490, 398, 326, 'ปลา'); at(c, D.saveBtn, 652, 532, 0.95); K.card(c, 866, 130, 216, 330, 'cream', 18); ['ดาว', 'บ้าน', 'รถ', 'ว่าว', 'ไก่', 'เรือ'].forEach((w,
        i) => pic(c, w, 922 + (i % 2) * 104, 226 + Math.floor(i / 2) * 102, 78)); });
    b.arrow([900, 190, 830, 150, 752, 232]); b.wib(748, 262, 'happy'); b.mouse('hold'); b.goal('ทำรูปตามใบสั่ง', bx, 1, 3);
    hands(b, 'ลากรูปมาแปะ แล้วกดบันทึก', 'กด Space เปิดใบสั่ง แล้วพิมพ์ชื่อ');
  });
  K.add('s6z8', T, (b) => { // ใส่กล่อง: คิดเอง
    b.dark(0.55); b.glow(640, 380, 860); b.friend('hamster', 'happy', -440, 1.12, 1); b.top((c = b.c) => { K.card(c, 500, 122, 280, 170, 'cream');
      K.text(c, 'รูปนี้อยู่กล่องไหน', 640, 160, 28, RED); pic(c, 'บ้าน', 598, 274, 96); pic(c, 'ไก่', 688, 274, 84);
      [[430, 'ปลายิ้ม'], [640, 'บ้านไก่'], [850, 'รถดาว']].forEach(([x, t], i) => lock(c, x, 420, t, i === 0, 1.18)); K.card(c, 384, 522, 512, 62, 'nav', 14);
      K.text(c, 'ชื่อที่ตั้งเอง ช่วยให้หาเจอไหม', 640, 563, 29, '#fff6dc'); });
    b.wib(690, 372, 'happy'); b.mouse('left'); b.goal('เปิดกล่องที่ตั้งชื่อเอง', bx, 1, 3); hands(b, 'แปะรูปเอง แล้วทายจากชื่อ', 'คิดและพิมพ์ชื่อกล่อง');
  });
  const cloud = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); for (const [a, d, r] of [[-62, 6, 40], [-18, -20, 52], [40, -8, 46], [74, 12, 32]])
    P(c, O(a, d, r), '#5a6a9a', 5); P(c, B(-96, 4, 196, 42, 21), '#5a6a9a', 0); P(c, Y([[8, 44], [-18, 88], [0, 88], [-12, 128], [28, 74], [8, 74], [24, 44]]), '#ffe97a', 6);
    c.restore(); };
  K.add('s6z9', ST, (b) => { // พายุมา: ของขยับ
    b.dark(0.72); b.glow(700, 430, 760); b.top((c = b.c) => { K.text(c, 'เมฆขยับทีละช่อง เมื่อเราทำหนึ่งอย่าง', 640, 140, 28, '#ffe9a0'); const X = [256, 448, 640, 832, 1024];
      X.forEach((x, i) => { P(c, B(x - 84, 506, 168, 22, 9), i < 2 ? '#4a5a8a' : '#8f7cf0', 5); }); cloud(c, 448, 230, 1.05); at(c, D.fbox('', D.starDraw, 'ghost'), 256, 424, 1);
      boxOf(c, 448, 424, 'ปลา', 'ปลา', 1, 1); boxOf(c, 640, 424, 'บ้าน', 'บ้าน', 0, 1.08); boxOf(c, 832, 424, 'รถ', 'รถ', 0, 1); boxOf(c, 1024, 424, 'ไก่', 'ไก่', 1, 1);
      at(c, D.saveBtn, 640, 562, 0.8); }); b.arrow([566, 220, 600, 214, 640, 262]);
    b.wib(668, 572, 'oops'); b.mouse('left'); b.goal('บันทึกกล่องที่เมฆใกล้ก่อน', bx, 2, 4); hands(b, 'เลือกกล่อง แล้วกดบันทึก', 'กดลูกศรเป่าเมฆถอยหนึ่งช่อง');
  });
  K.add('s6z10', ST, (b) => { // พายุมา: จำ
    b.dark(0.72); b.glow(640, 380, 800); b.top((c = b.c) => { [['ปลา', 'ปลา'], ['บ้าน', 'บ้าน'], ['รถ', 'รถ'], ['ไก่', 'ไก่'], ['ว่าว', 'ว่าว'], ['เรือ', 'เรือ']].forEach(([t, w], i) => {
        const x = 400 + (i % 3) * 240, y = 250 + Math.floor(i / 3) * 196; boxOf(c, x, y, t, w, i === 1, 1); P(c, O(x - 84, y - 62, 21), '#9adcf4', 5);
        K.text(c, String(i + 1), x - 84, y - 52, 27); }); K.card(c, 208, 540, 212, 58, 'cream', 14); K.text(c, 'ดูอีกที', 314, 579, 28); });
    b.wib(690, 232, 'normal'); b.mouse('left'); b.goal('กล่องไหนยังไม่บันทึก', bx, 1, 3); hands(b, 'จำครึ่งซ้าย คลิกกล่อง', 'จำครึ่งขวา กดเลขกล่อง');
  });
  K.add('s6z11', T, (b) => { // จัดเข้าแฟ้ม: ตามใบสั่ง
    b.dark(0.55); b.glow(620, 350, 820); b.friend('chick', 'awake', 440, 1.12, 1.15); b.top((c = b.c) => { slip(c, 868, 146, 214, 150, 'ขอหน่อย'); K.text(c, 'แมวส้ม', 975, 236, 42);
      K.text(c, 'อยู่แฟ้มสัตว์', 975, 276, 25, RED); fold(c, 260, 220, 'สัตว์', { on: 1 }); fold(c, 260, 366, 'รถ'); fold(c, 260, 512, 'ผลไม้');
      K.card(c, 384, 142, 444, 430, 'cream', 20); [['แมวดำ', 480, 250], ['แมวส้ม', 730, 250], ['หมาส้ม', 480, 446], ['ปลาทอง', 730, 446]].forEach(([t, x, y],
        i) => lock(c, x, y, t, 0, i === 1 ? 1.2 : 1.08)); });
    b.arrow([800, 300, 860, 420, 940, 440]); b.wib(770, 250, 'happy'); b.mouse('hold'); b.goal('หยิบกล่องให้เพื่อน', bx, 2, 5);
    hands(b, 'เปิดแฟ้ม แล้วลากกล่องไปให้', 'กด Space เปิดใบขอ แล้วอ่านชื่อ');
  });
  K.add('s6z12', T, (b) => { // จัดเข้าแฟ้ม: จำ
    b.dark(0.55); b.glow(640, 380, 860); b.friend('hamster', 'awake', -450, 1.12, 1); b.top((c = b.c) => { K.card(c, 506, 122, 268, 176, 'cream'); K.text(c, 'เก็บไว้แฟ้มไหน', 640, 162, 28, RED);
      pic(c, 'ว่าว', 582, 282, 92); K.text(c, 'ว่าว', 690, 240, 42); ['ของเล่น', 'ท้องฟ้า', 'ในบ้าน'].forEach((t, i) => fold(c, 420 + i * 220, 430, t, { n: i + 1, s: 1.15, on: i === 0 }));
      K.card(c, 396, 530, 488, 58, 'nav', 14); K.text(c, 'แฟ้มไหนก็ได้ ถ้าจำที่เก็บได้', 640, 569, 28, '#fff6dc'); });
    b.wib(440, 446, 'happy'); b.mouse('double'); b.goal('หยิบของที่เก็บไว้เอง', bx, 1, 4); hands(b, 'ตาตัวเอง เคาะเปิดแฟ้ม', 'ตาตัวเอง กดเลขแฟ้ม');
  });
  K.add('s6z13', T, (b) => { // ที่อยู่กล่อง: หาในที่มืด
    b.dark(0.9); b.top((c = b.c) => { [['สัตว์', 380, 330], ['รถ', 640, 330], ['ผลไม้', 900, 330], ['บ้านเรา', 380, 484], ['สวนสัตว์', 640, 484], ['ทะเล', 900, 484]].forEach(([t, x, y]) => fold(c,
        x, y, t, { s: 1.12 })); const [v, d] = Q.canvas(1280, 720); d.fillStyle = 'rgba(14,6,44,.9)'; d.fillRect(170, 98, 940, 530); d.globalCompositeOperation = 'destination-out';
      const r = d.createRadialGradient(640, 480, 40, 640, 480, 150); r.addColorStop(0, '#000'); r.addColorStop(0.75, 'rgba(0,0,0,.9)'); r.addColorStop(1, 'rgba(0,0,0,0)');
      d.fillStyle = r; d.fillRect(480, 320, 320, 320); c.drawImage(v, 0, 0); addr(c, 236, 122, [['โรงเก็บของ', 1], ['สัตว์', 1], ['สวนสัตว์', 2], ['ช้าง', 3]]); });
    b.wib(664, 500, 'happy'); b.mouse('double'); b.goal('เดินในที่มืดตามที่อยู่', bx, 1, 3); hands(b, 'เคาะเปิดแฟ้มที่ใช่', 'กดลูกศรส่องไฟหาชื่อแฟ้ม');
  });
  K.add('s6z14', T, (b) => { // ที่อยู่กล่อง: คิดเอง
    b.dark(0.55); b.glow(640, 380, 860); b.friend('hamster', 'awake', -450, 1.12, 1.05); b.top((c = b.c) => { addr(c, 236, 122, [['โรงเก็บของ', 1], ['สัตว์', 1], ['', 3], ['', 3]]);
      K.text(c, 'บอกที่อยู่ให้ตุ้ยเดินไปหา', 640, 250, 28, '#ffe9a0'); ['ทะเล', 'บ้านเรา', 'ปลา', 'รถ', 'สวนสัตว์'].forEach((t, i) => { const x = 420 + i * 146; K.card(c, x - 66,
        282, 132, 62, i === 1 ? 'go' : 'cream', 13); K.text(c, t, x, 323, 28); }); fold(c, 470, 470, 'สัตว์', { on: 1 }); fold(c, 680, 470, 'บ้านเรา', { on: 1 });
      boxOf(c, 880, 466, 'ปลา', 'ปลา', 0, 0.92); });
    b.arrow([566, 470, 576, 470, 590, 470]); b.arrow([774, 470, 784, 470, 796, 470]); b.wib(588, 330, 'happy'); b.mouse('left'); b.goal('ซ่อนกล่อง แล้วบอกที่อยู่', bx, 1, 3);
    hands(b, 'ซ่อนกล่องในแฟ้ม', 'กดลูกศรเรียงที่อยู่ให้เพื่อน');
  });
  const C1 = ['#ffc83a', '#e8604a'], C2 = ['#6ad0e8', '#3a78c8'];
  const tile = (c, x, y, s, k, q) => { P(c, B(x, y, s, s, 8), k[0], 4); c.save(); B(x, y, s, s, 8)(c); c.clip(); c.fillStyle = k[1]; c.beginPath();
    c.arc(x + (q % 2 ? s : 0), y + (q > 1 ? s : 0), s * 0.62, 0, 7); c.fill(); c.restore(); };
  const keyRow = (b, hot) => b.top((c = b.c) => { [['C', 'คัดลอก'], ['V', 'วาง'], ['Z', 'ย้อนกลับ']].forEach(([k, t], i) => { const x = 870, y = 122 + i * 122; K.card(c, x, y, 212, 110, 'nav');
    K.text(c, t, x + 106, y + 34, 26, '#ffe9a0'); K.key(c, x + 14, y + 44, 88, 58, 'Ctrl', null, hot === k ? 'hot' : 'on'); K.text(c, '+', x + 116, y + 82, 30, '#ffe9a0');
    K.key(c, x + 132, y + 44, 64, 58, k, null, hot === k ? 'hot' : 'on'); }); });
  K.add('s6z15', T, (b) => { // แท่นโคลน: ต่อเป็นภาพ
    b.dark(0.5); b.glow(620, 350, 820); b.top((c = b.c) => { K.card(c, 196, 122, 196, 236, 'cream'); K.text(c, 'ปูให้เหมือน', 294, 160, 27, RED);
      const q = (i, j) => (i % 2) + (j % 2) * 2; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) tile(c, 214 + i * 40, 180 + j * 40, 38, (Math.floor(i / 2) + Math.floor(j / 2)) % 2 ? C2 : C1,
        3 - q(i, j)); P(c, B(424, 122, 414, 414, 16), '#4a3678', 9); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = 435 + i * 98, y = 133 + j * 98, n = j * 4 + i;
        if (n < 9) tile(c, x, y, 94, (Math.floor(i / 2) + Math.floor(j / 2)) % 2 ? C2 : C1, 3 - q(i, j)); else { P(c, B(x, y, 94, 94, 8), '#6a55a0', 0); if (n === 9) { c.lineWidth = 6;
          c.strokeStyle = '#ffe07a'; B(x + 3, y + 3, 88, 88, 8)(c); c.stroke(); } } }
      K.text(c, 'หนีบไว้', 294, 414, 27, '#ffe9a0'); tile(c, 247, 432, 94, C1, 0); }); keyRow(b, 'V'); b.wib(594, 384, 'happy'); b.mouse('left'); b.goal('โคลนกระเบื้องปูลาย', bx, 0, 0);
    hands(b, 'คลิกแผ่นต้นแบบ แล้วคลิกช่อง', 'กด Ctrl + C และ Ctrl + V');
  });
  K.add('s6z16', T, (b) => { // แท่นโคลน: คิดเอง
    b.dark(0.5); b.glow(520, 400, 860); b.top((c = b.c) => { K.text(c, 'วางตรงไหนก็ได้', 530, 144, 28, '#ffe9a0'); P(c, O(520, 446, 326, 128), '#8a5a3c', 9); P(c, O(520, 436, 306, 112), '#5fae5a', 4);
      [['ต้นไม้', 330, 440, 150], ['ต้นไม้', 700, 420, 150], ['บ้าน', 520, 420, 170], ['ไก่', 420, 300, 70], ['ไก่', 610, 280, 70]].forEach(([w, x, y, s]) => pic(c, w, x, y, s));
      [[400, 482], [470, 502], [560, 504], [640, 488]].forEach(([x, y]) => at(c, (d) => D.bloom(true, 1)(d), x, y - 16, 0.44)); K.card(c, 196, 536, 180, 64, 'go', 16); K.text(c, 'เสร็จแล้ว', 286, 578, 29);
      c.save(); c.setLineDash([10, 8]); c.lineWidth = 5; c.strokeStyle = '#ffe07a'; B(716, 460, 74, 74, 12)(c); c.stroke(); c.restore(); }); keyRow(b, 'C'); b.wib(656, 480, 'happy');
    b.mouse('left'); b.goal('แต่งสวนด้วยการโคลน', (c, on) => { c.scale(0.9, 0.9); D.bloom(on, 1)(c); }, 0, 0); hands(b, 'เลือกของ และเลือกที่วาง', 'กด Ctrl + C, V และ Z');
  });
})();
