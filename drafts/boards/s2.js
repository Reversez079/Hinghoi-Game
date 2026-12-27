(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s2, mole = (c, on) => {
    const s = Art.friend('mole', on ? 'awake' : 'sleep'); c.drawImage(s.img, -78, -88, 156, 156); };
  const doorK = (c) => { c.translate(0, 118); D.door('knock', 1)(c); };
  K.add('s2z1', T, (b) => { // เคาะสองที
    b.prop(D.door('open', 0), -430, 1.7, 1.25); b.prop(D.door('bell', 2), 430, 1.7, 1.25); b.prop(D.bench, 560, 1.2, 0.8); b.spot(640, 340, 2, 500);
      b.glow(388, 380, 300); b.friend('mole', 'awake', -330, 1.45, 1); b.target(doorK, 640, 372, 104, { box: 300 });
    b.top((c = b.c) => { for (const [i, r] of [[0, 1], [1, 0]]) { P(c, O(612 + i * 56, 176, 22), r ? '#ffcf4a' : '#8a6a9a', 6); K.text(c, String(i + 1),
      612 + i * 56, 187, 30, r ? K.PLUM : '#e8d8ee'); } K.text(c, 'ก๊อก!', 540, 268, 34, '#ffe9a0'); }); b.wib(652, 300, 'happy'); b.mouse('double');
      b.sign(748, 300, 'right', 'เคาะ 2 ที', 'double'); b.goal('ปลุกช่างทุกบ้าน', mole, 1, 3);
  });
  K.add('s2z2', T, (b) => { // หมุนล้อ ลิฟต์ขึ้นลง
    b.dark(0.6); b.prop(D.shaft, 0, 1.12, 1.12, { h: 440 }); b.glow(640, 250, 420); b.glow(420, 250, 260); [[-250, 262], [-250, 0], [250,
      131]].forEach(([X, y], i) => { b.prop(D.ledge, X, 1.12, 1.12, { y: y * 1.12 + 6, thin: 1 }); });
    b.friend('mole', 'awake', -250, 1.12, 0.9, 302); b.friend('mole', 'sleep', 250, 1.12, 0.9, 154); b.friend('mole', 'sleep', -250, 1.12, 0.9, 6);
      const lift = (c) => { c.translate(0, 60); D.lift(c); }; b.target(lift, 640, 378, 104); b.target(D.gear, 960, 520, 105); b.arrow([752, 440, 768, 360,
      752, 290]); b.actor('wab', 'happy', 440, 1.15, 0, 0);
    b.wib(640, 372, 'happy'); b.mouse('wheel'); b.sign(884, 556, 'left', 'หมุนล้อ', 'wheel'); b.goal('พาช่างขึ้นลิฟต์', mole, 1, 3);
  });
  K.add('s2z3', T, (b) => { // คลิกขวาที่ของเสีย เลือกเครื่องมือ
    b.prop(D.bench, -330, 1.3, 1.15); b.prop(D.toolrack, -470, 1.9, 1.2); b.spot(540, 330, 1.8, 560); b.friend('mole', 'awake', -400, 1.12, 1.05);
      b.target(D.pane, 540, 320, 112);
    b.top((c = b.c) => { K.card(c, 640, 330, 236, 216, 'cream', 14); [['ทาสี', (d) => { P(d, B(-4, -4, 8, 26, 3), '#b8763f', 2); P(d, B(-13, -20, 26, 18,
      4), '#7cc8ff', 3); }], ['ซ่อม', (d) => { d.rotate(0.5); P(d, B(-4, -14, 8, 36, 3), '#b8763f', 2); P(d, B(-16, -22, 32, 15, 4), '#8f9ab5', 3); }],
      ['ล้าง', (d) => { P(d, Y([[-15, -14], [15, -14], [11, 18], [-11, 18]]), '#5fc0b0', 3); P(d, O(0, -14, 15, 5), '#d8f6ff', 0); }]].forEach(([t, f],
      i) => { if (i === 1) { c.fillStyle = '#ffd27a'; B(648, 338 + i * 67, 220, 66, 10)(c); c.fill(); } c.save(); c.translate(684, 372 + i * 67); f(c);
      c.restore(); K.text(c, t, 722, 383 + i * 67, 32, K.PLUM, 'left'); }); });
    b.wib(800, 452); b.mouse('right'); b.sign(434, 320, 'left', 'คลิกขวา', 'right'); b.goal('ช่วยช่างซ่อมบ้าน', (c, on) => { c.translate(0, 50);
      D.house(c); }, 0, 0);
  });
  K.add('s2z4', null, (b) => b.desk(['เปิดแฟ้มงานช่าง แล้วลบรูปที่ซ้ำ', 2], (c) => {
    K.running = ['folder']; [['pc', 'พีซีเครื่องนี้'], ['bin', 'ถังขยะ'], ['folder', 'งานช่าง']].forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t,
      i === 2, '#fff'));
    K.win(c, 250, 120, 860, 500, 'งานช่าง', 'folder', (d, w, h) => { [['pic', 'บ้าน'], ['pic', 'บ้าน (2)'], ['pic', 'ประตู'], ['note', 'รายการ'],
      ['folder', 'สี'], ['pic', 'ลิฟต์'], ['note', 'ราคา'], ['pic', 'ค้อน']].forEach(([n, t], i) => K.item(d, n, 118 + (i % 4) * 196,
      70 + Math.floor(i / 4) * 160, t, i === 1)); d.fillStyle = '#e6e9f0'; d.fillRect(w - 18, 0, 18, h); d.fillStyle = '#a9b2c4'; B(w - 14, 8, 10, 190,
      5)(d); d.fill(); });
    K.menu(c, 590, 262, ['เปิด', 'คัดลอก', 'ลบ', 'เปลี่ยนชื่อ'], 2); K.cursor(c, 690, 386);
  }));
  // ---- วิธีเล่นซ้ำ และงานของคนแป้น (S6)
  const say = (c, x, y, t, k) => { const w = K.width(c, t, 27) + 32; P(c, B(x, y, w, 50, 14), k, 6); K.text(c, t, x + 16, y + 35, 27, K.PLUM, 'left'); };
  const hands = (b, keys, how, word) => b.top((c = b.c) => { const w = keys.reduce((n, k) => n + k[1], 0) + K.width(c, word, 27) + 44;
    K.card(c, 214, 640, w, 68, 'nav', 14); let x = 228; keys.forEach(([t, kw, hot]) => { K.key(c, x, 648, kw, 58, t, null, hot ? 'hot' : 'on'); x += kw; });
    K.text(c, word, x + 10, 684, 27, '#fff', 'left'); say(c, 30, 650, 'คนที่ 2 แป้น', '#9adcf4'); say(c, 958, 650, 'คนที่ 1 เมาส์', '#ffd86a');
    K.mouse(c, 1206, 640, 0.95, how); });
  const fly = (c, x, y, s, m) => { const w = s * Art.PAPER_PAD; c.drawImage(Art.paperDuo('wab', m || 'happy', s * 2, 0, false).img, x - w / 2, y - w / 2, w, w); };
  const tick = (c, x, y, on) => { P(c, O(x, y, 19), on ? '#3fa563' : '#fff', 4); if (on) Q.line(c, [[x - 9, y], [x - 2, y + 8], [x + 10, y - 8]], 5, '#fff'); };
  const slip = (c, x, y, w, h, title) => { K.card(c, x, y, w, h, 'cream', 14); P(c, B(x + w / 2 - 40, y - 16, 80, 28, 9), '#e8604a', 5);
    K.text(c, title, x + w / 2, y + 48, 29, '#a8583c'); };
  const here = (c, x, y, w, h) => { c.fillStyle = '#ffdf8a'; B(x, y, w, h, 12)(c); c.fill(); };
  const house = (kind, k, sym) => (c) => { c.translate(0, 118); D.door(kind, k, sym)(c); if (kind === 'open') { c.save(); c.beginPath(); c.rect(-70, -222, 140,
    222); c.clip(); const f = Art.friend('mole', 'awake'); c.drawImage(f.img, -80, -150, 160, 160); c.restore(); } };
  const row = (b, list, s) => list.forEach(([x, kind, k, sym, dim]) => b.target(house(kind, k, sym), x, 372, s, { box: 280, dim: dim || 0 }));
  const appointments = (c, n, shut) => { slip(c, 190, 118, 176, 262, 'ใบนัด'); ['heart', 'fish', 'star'].forEach((m, i) => { const y = 202 + i * 62;
    if (i === n) here(c, 200, y - 29, 156, 58); if (shut && i >= n) K.text(c, '?', 240, y + 12, 36, '#c9a890'); else D.mark(m, 240, y, 0.8)(c);
    tick(c, 312, y, i < n); }); };
  const HOMES = [[500, 'open', 1, 'heart'], [668, 'bell', 2, 'star', 0.2], [836, 'knock', 0, 'fish'], [1004, 'knock', 1, 'moon', 0.2]];
  K.add('s2z5', T, (b) => { // ตามใบสั่ง: ดูรูปในใบนัด หาบ้าน แล้วดูเองว่าเคาะหรือกดกระดิ่ง
    b.dark(0.55); b.glow(500, 380, 300); b.glow(836, 380, 380); row(b, HOMES, 88); b.actor('wab', 'happy', -350, 1.1, 112);
    b.top(() => appointments(b.c, 1)); b.wib(840, 292, 'happy'); b.mouse('double'); b.goal('ไปตามใบนัด', mole, 1, 3);
  });
  const SONG = [[470, 'knock', 0], [640, 'knock', 1], [810, 'knock', 2], [980, 'bell', 0]], COL = ['#3fb3ae', '#ff7a55', '#8f7cf0', '#ffcf4a'];
  const beats = (c, list, n, t, btn) => { K.card(c, 372, 520, 640, 82, 'cream', 16); K.text(c, t, 392, 571, 28, K.PLUM, 'left');
    for (let i = 0; i < n; i++) { const x = 624 + i * 60, v = list[i]; P(c, O(x, 561, 25), v === undefined ? '#e8d8e0' : COL[v], 4);
      K.text(c, v === undefined ? '' : v === 3 ? '1' : '2', x, 571, 27, '#fff'); }
    if (btn) { K.card(c, 872, 534, 122, 54, 'go', 12); K.text(c, btn, 933, 571, 25); } };
  K.add('s2z6', T, (b) => { // คิดเอง: เคาะบานไหนก่อนก็ได้ แต่งเป็นเพลงของตัวเอง
    b.dark(0.5); [470, 640, 810, 980].forEach((x) => b.glow(x, 350, 290)); row(b, SONG, 88); b.actor('wab', 'happy', -375, 1.1, 112);
    b.top((c = b.c) => { beats(c, [0, 1], 4, 'เพลงของฉัน', 'แต่งใหม่'); K.text(c, 'ก๊อก ก๊อก!', 640, 232, 34, '#ffe9a0'); }); b.wib(644, 292, 'happy');
    b.mouse('double'); b.goal('แต่งเพลงเคาะประตู', mole, 0, 0);
  });
  const floors = (b, list, y0, o) => { b.prop(D.shaft, 0, 1.12, 1.12, { h: 440 }); const L = [6, 153, 300]; list.forEach(([side, f, m]) => {
    b.prop(D.ledge, side * 250, 1.12, 1.12, { y: L[f] - 0, thin: 1 }); if (m) b.friend('mole', m, side * 250, 1.12, 0.86, L[f] + 2); });
    b.target((c) => { c.translate(0, 60); D.lift(c); if (o) D.parcel(o)(c); }, 640, y0, 104); };
  const gear = (b) => { b.target(D.gear, 970, 520, 92); };
  K.add('s2z7', T, (b) => { // ตามใบสั่ง: ส่งพัสดุตามเลขชั้น
    b.dark(0.5); b.glow(640, 330, 560); floors(b, [[-1, 2, 'awake'], [-1, 1, 'awake'], [-1, 0, 'awake']], 446); gear(b);
    b.later((c = b.c) => [[1, 505], [2, 374], [3, 243]].forEach(([n, y]) => { P(c, O(560, y, 23), '#ffcf4a', 5); K.text(c, String(n), 560, y + 10, 29); }));
    b.later((c = b.c) => { P(c, B(618, 446, 44, 36, 5), '#d99a5c', 4); P(c, B(635, 446, 10, 36, 0), '#e8604a', 0); });
    b.top((c = b.c) => { slip(c, 884, 112, 206, 262, 'ใบสั่ง'); [['ชั้น 1', 1], ['ชั้น 3', 0], ['ชั้น 2', 0]].forEach(([t, on], i) => { const y = 196 + i * 62;
      if (i === 1) here(c, 894, y - 29, 186, 58); K.text(c, t, 912, y + 11, 31, K.PLUM, 'left'); tick(c, 1046, y, on); }); });
    b.arrow([730, 440, 748, 350, 730, 262]); b.wib(970, 512, 'happy', 96); b.mouse('wheel'); b.goal('ส่งพัสดุตามชั้น', (c, on) => D.parcel(0)(c), 1, 3);
  });
  const night = (b, holes) => b.later(() => { const [v, m] = Q.canvas(944, 552), hole = (x, y, r) => { const k = m.createRadialGradient(x, y, r * 0.55, x, y, r);
    k.addColorStop(0, '#000'); k.addColorStop(1, 'rgba(0,0,0,0)'); m.fillStyle = k; m.fillRect(x - r, y - r, r * 2, r * 2); };
  m.fillStyle = 'rgba(12,7,40,.94)'; m.fillRect(0, 0, 944, 552); m.globalCompositeOperation = 'destination-out'; holes.forEach(([x, y, r]) => hole(x - 168,
    y - 76, r)); b.c.drawImage(v, 168, 76); });
  const zzz = (c, x, y, e) => [[0, 0, 28], [22, -30, 36], [50, -64, 46]].forEach(([a, d, s]) => K.text(c, 'z', x + a * e, y + d, s, '#cfe4ff'));
  K.add('s2z8', T, (b) => { // หาในที่มืด: เห็นเฉพาะรอบลิฟต์ ตัว Z ลอยออกมาจากชั้นที่มีคนหลับ
    b.dark(0.4); floors(b, [[-1, 2, 'awake'], [1, 1, 'sleep'], [-1, 0, 0], [1, 2, 0]], 372); night(b, [[640, 330, 250], [416, 210, 100]]);
    b.top((c = b.c) => zzz(c, 780, 300, -0.6)); b.later((c = b.c) => { gearC(c); }); b.arrow([548, 300, 536, 250, 548, 200]);
    b.wib(970, 512, 'normal', 96); b.mouse('wheel'); b.goal('ใครหลับอยู่ชั้นไหน', mole, 1, 3);
  });
  const gearC = (c) => { c.save(); c.translate(970, 520); c.scale(0.9, 0.9); D.gear(c); c.restore(); };
  const hut = (c, x, y, s, o) => { c.save(); c.translate(x, y); c.scale(s, s); D.hut(o)(c); c.restore(); };
  const menu = (c, x, y, list, on) => { K.card(c, x, y, 196, 16 + list.length * 58, 'cream', 14); list.forEach(([t, k], i) => { if (i === on) {
    c.fillStyle = '#ffd27a'; B(x + 8, y + 8 + i * 58, 180, 58, 10)(c); c.fill(); } P(c, O(x + 40, y + 37 + i * 58, 17), g(c, 0, y + 20 + i * 58, 0,
      y + 54 + i * 58, ...D.PAINT[k]), 4); K.text(c, t, x + 72, y + 48 + i * 58, 30, K.PLUM, 'left'); }); };
  const RED = ['สีแดง', 'red'], BLUE = ['สีฟ้า', 'blue'], YEL = ['สีเหลือง', 'yellow'], GRN = ['สีเขียว', 'green'], PNK = ['สีชมพู', 'pink'];
  const WANT = { roof: 'red', wall: 'yellow', door: 'blue', win: 'green', chim: 'blue', fence: 'green' };
  const big = (b, o) => { b.dark(0.4); b.glow(640, 370, 620); b.later(() => { b.c.fillStyle = 'rgba(16,6,44,.4)'; O(620, 566, 200, 16)(b.c); b.c.fill(); });
    b.target((c) => { c.translate(0, 180); D.hut(o)(c); }, 660, 388, 100, { box: 540 }); };
  K.add('s2z9', T, (b) => { // ตามใบสั่ง: ทาให้เหมือนรูป
    big(b, { roof: 'red', wall: 'yellow' }); b.friend('mole', 'awake', 350, 1.12, 1);
    b.top((c = b.c) => { slip(c, 184, 108, 236, 262, 'ทาให้เหมือนรูป'); hut(c, 316, 350, 0.5, WANT); menu(c, 626, 420, [RED, BLUE, YEL], 1); });
    b.wib(790, 512, 'happy', 70); b.mouse('right'); b.goal('ทาบ้านให้เหมือนรูป', (c, on) => { c.translate(-4, 46); c.scale(0.32, 0.32);
      D.hut(on ? WANT : {})(c); }, 2, 6);
  });
  K.add('s2z10', T, (b) => { // คิดเอง: ทาสีอะไรก็ได้ 5 สี เสร็จแล้วต๊อกย้ายเข้าอยู่
    big(b, { roof: 'pink', wall: 'blue', door: 'yellow', chim: 'pink' }); b.friend('mole', 'awake', -372, 1.12, 1);
    b.top((c = b.c) => { menu(c, 752, 262, [RED, BLUE, YEL, GRN, PNK], 3); K.card(c, 208, 118, 262, 84, 'go', 16); K.text(c, 'เสร็จแล้ว', 339, 171, 34); });
    b.wib(916, 470, 'happy', 70); b.mouse('right'); b.goal('แต่งบ้านตามใจ', mole, 0, 0);
  });
  // ---- สองคน
  K.add('s2z11', T, (b) => { // เคาะประตู: Space ค้าง ไฟหน้าบ้านติด จึงเห็นว่าเป็นห่วงหรือกระดิ่ง
    b.dark(0.72); b.glow(440, 380, 280); b.spot(640, 340, 1.8, 500); row(b, [[440, 'open', 1]], 96); b.target(house('knock', 0), 640, 372, 96, { box: 280 });
    b.target(house('bell', 2), 840, 372, 96, { box: 280, dim: 0.72 }); b.top((c = b.c) => { fly(c, 740, 232, 104); P(c, O(640, 226, 20), '#fff3a8', 6);
      Q.line(c, [[640, 178], [640, 206]], 6, '#a8683c'); }); b.wib(652, 304, 'happy'); hands(b, [['Space', 150, 1]], 'double', 'กดค้าง เปิดไฟหน้าบ้าน');
    b.goal('ปลุกช่างทุกบ้าน', mole, 1, 3);
  });
  K.add('s2z12', T, (b) => { // ลิฟต์: ช่างอยู่ทางขวา คนแป้นกดลูกศรขวาค้าง ประตูลิฟต์เปิดทางนั้น
    b.dark(0.55); b.glow(640, 330, 520); floors(b, [[-1, 2, 'awake'], [1, 1, 'sleep'], [-1, 0, 'sleep']], 372); gear(b);
    b.top((c = b.c) => { P(c, B(712, 420, 74, 12, 4), '#ffcf7a', 5); fly(c, 776, 470, 88); K.key(c, 716, 250, 70, 62, '▶', null, 'hot'); });
    b.wib(970, 512, 'happy', 96); hands(b, [['◀', 66, 0], ['▶', 66, 1]], 'wheel', 'กดค้าง เปิดประตูลิฟต์'); b.goal('พาช่างขึ้นลิฟต์', mole, 1, 3);
  });
  K.add('s2z13', T, (b) => { // กระเป๋าเครื่องมือ: ของเอียงไปทางซ้าย คนแป้นพยุงไว้ คลิกขวาจึงติด
    b.prop(D.toolrack, 420, 1.9, 1.1); b.dark(0.6); b.spot(600, 330, 1.8, 560); b.friend('mole', 'awake', 330, 1.12, 1.05);
    b.target(D.pane, 600, 320, 108); b.top((c = b.c) => { fly(c, 452, 372, 108); K.key(c, 418, 246, 70, 62, '◀', null, 'hot'); });
    b.sign(702, 300, 'right', 'คลิกขวา', 'right'); b.wib(616, 344, 'happy'); hands(b, [['◀', 66, 1], ['▶', 66, 0]], 'right', 'กดค้าง พยุงของ');
    b.goal('ช่วยช่างซ่อมบ้าน', mole, 1, 4);
  });
  K.add('s2z14', T, (b) => { // ตามใบสั่งทุกโซน: คนแป้นเปิดใบสั่งทีละข้อ แล้วบอกเพื่อน
    b.dark(0.55); b.glow(500, 380, 300); b.glow(836, 380, 300); row(b, HOMES, 88); b.top(() => { appointments(b.c, 1, 1); fly(b.c, 278, 452, 108);
      K.key(b.c, 208, 526, 140, 60, 'Space', null, 'hot'); });
    b.wib(700, 470, 'normal'); hands(b, [['Space', 150, 1]], 'double', 'เปิดใบสั่ง แล้วบอกเพื่อน'); b.goal('ไปตามใบนัด', mole, 1, 3);
  });
  K.add('s2z15', T, (b) => { // คิดเอง: คนเมาส์แต่งเพลง คนแป้นเคาะตาม
    b.dark(0.6); [470, 640, 810, 980].forEach((x) => b.glow(x, 350, 260)); row(b, SONG, 88);
    b.top((c = b.c) => { beats(c, [0, 1, 3, 1], 4, 'เคาะตามเพื่อน'); c.strokeStyle = '#7fd0f4'; c.lineWidth = 9; B(558, 254, 164, 232, 24)(c); c.stroke();
      fly(c, 548, 470, 84); c.strokeStyle = '#2c8ad0'; c.lineWidth = 6; O(684, 561, 30)(c); c.stroke(); });
    b.wib(1040, 470, 'happy'); hands(b, [['◀', 66, 1], ['▶', 66, 1], ['Space', 120, 0]], 'double', 'เลือกบาน แล้วกด'); b.goal('แต่งเพลงเคาะประตู', mole, 0, 0);
  });
  K.add('s2z16', T, (b) => { // คิดเอง: คนเมาส์ทาสี คนแป้นติดของแต่งบ้าน
    big(b, { roof: 'pink', wall: 'blue', door: 'yellow', win: 'green' }); const SP = [[440, 540, 1], [530, 250, 1], [880, 330, 0], [900, 540, 0]];
    b.top((c = b.c) => { SP.forEach(([x, y, on], i) => { if (on) K.small(c, i ? D.starDraw : D.bloom(true, 0), x, y - (i ? 0 : 20), i ? 0.8 : 0.72); else {
      c.save(); c.setLineDash([10, 9]); c.strokeStyle = '#bfeaff'; c.lineWidth = 6; O(x, y, 34)(c); c.stroke(); c.restore(); } }); fly(c, 962, 352, 92);
    c.strokeStyle = '#7fd0f4'; c.lineWidth = 9; B(834, 284, 92, 92, 20)(c); c.stroke(); K.card(c, 208, 118, 232, 84, 'go', 16);
    K.text(c, 'เสร็จแล้ว', 324, 171, 34); }); b.wib(560, 420, 'happy'); hands(b, [['◀', 66, 1], ['▶', 66, 1], ['Space', 120, 1]], 'right', 'ติดของแต่งบ้าน');
    b.goal('แต่งบ้านตามใจ', mole, 0, 0);
  });
  // ---- คิดเองแบบใหม่ แทนแต่งเพลง: ห้องคอมไม่มีลำโพง ผลของการเคาะต้องเห็นด้วยตา
  const CAP = ['#3fb3ae', '#ff7a55', '#8f7cf0', '#ffcf4a'], worker = (c, x, y, s, k, tool, up) => { const f = Art.friend('mole', 'awake'), w = 176 * s;
    c.save(); c.translate(x, y - (up || 0)); c.drawImage(f.img, -w / 2, -w * 0.92, w, w); c.scale(s, s);
    P(c, (d) => { d.beginPath(); d.arc(-2, -112, 36, 3.14, 0); d.closePath(); }, CAP[k], 5); P(c, B(-48, -116, 92, 12, 5), CAP[k], 4);
    if (tool) { c.translate(58, -62); tool(c); } c.restore(); };
  const flagT = (col) => (c) => { Q.line(c, [[0, 34], [0, -50]], 6, '#8a5430'); P(c, Y([[2, -50], [52, -34], [2, -16]]), col, 4); };
  const lampT = (c) => { c.scale(0.6, 0.6); D.lamp(c, true); }, starT = (c) => { Q.line(c, [[0, 34], [0, -26]], 6, '#8a5430'); c.translate(0, -40);
    c.scale(0.62, 0.62); D.starDraw(c); }, flowT = (c) => { c.scale(0.56, 0.56); D.bloom(true, 0)(c); };
  const lots = (c, n, from, tools) => { for (let i = 0; i < n; i++) { const x = 300 + i * 118; if (from[i] !== undefined) worker(c, x, 606, 0.74, from[i],
    tools && tools[i]); else { c.save(); c.setLineDash([10, 9]); c.strokeStyle = 'rgba(255,246,214,.65)'; c.lineWidth = 5; O(x, 600, 40, 11)(c); c.stroke();
    c.restore(); } } };
  const caps = (b) => b.top((c = b.c) => [470, 640, 810, 980].forEach((x, i) => { P(c, (d) => { d.beginPath(); d.arc(x, 200, 26, 3.14, 0); d.closePath(); },
    CAP[i], 5); P(c, B(x - 34, 197, 68, 9, 4), CAP[i], 4); }));
  const alley = (b) => { b.dark(0.45); [470, 640, 810, 980].forEach((x) => b.glow(x, 330, 280)); SONG.forEach(([x, kind, k]) => b.target(house(kind, k), x,
    330, 78, { box: 280 })); caps(b); };
  K.add('s2z17', T, (b) => { // เคาะเรียกช่างคนไหนก่อนก็ได้ มาต่อแถวเป็นขบวนของตัวเอง
    alley(b); b.top((c = b.c) => { lots(c, 5, [1, 0, 3], [0, 0, 0]); K.card(c, 196, 118, 184, 70, 'go', 16); K.text(c, 'เริ่มใหม่', 288, 164, 30); });
    b.wib(824, 262, 'happy'); b.mouse('double'); b.goal('จัดขบวนช่าง', mole, 3, 5);
  });
  K.add('s2z18', T, (b) => { // ครบแล้วขบวนเดินพาเหรด ไฟหน้าบ้านติดตามทีละหลัง
    b.dark(0.2); [470, 640, 810, 980].forEach((x) => b.glow(x, 330, 330)); SONG.forEach(([x, , k]) => b.target((c) => { c.translate(0, 118);
      D.door('open', k)(c); }, x, 330, 78,
      { box: 280 }));
    b.top((c = b.c) => { [[1, flagT('#ffcf4a')], [0, lampT], [3, starT], [2, flowT], [1, flagT('#7cc8ff')]].forEach(([k, t], i) =>
      worker(c, 420 + i * 134, 606, 0.86, k, t, i % 2 ? 12 : 0)); for (let i = 0; i < 40; i++) { c.save(); c.translate(210 + ((i * 397) % 860),
      110 + ((i * 131) % 330)); c.rotate(i); c.fillStyle = CAP[i % 4]; c.fillRect(-8, -4, 16, 8); c.restore(); } fly(c, 250, 470, 108, 'happy'); });
    b.wib(1040, 440, 'happy'); b.mouse(); b.goal('ขบวนของฉัน', mole, 5, 5);
  });
  K.add('s2z19', T, (b) => { // สองคน: คนเมาส์เคาะเรียกช่าง คนแป้นเลือกของให้ถือ ทำพร้อมกันได้
    alley(b); b.top((c = b.c) => { lots(c, 5, [1, 0, 3], [flagT('#ffcf4a'), lampT, 0]); K.card(c, 432, 414, 262, 76, 'nav', 14);
      [flagT('#ffcf4a'), lampT, starT, flowT].forEach((t, i) => { if (i === 2) { c.fillStyle = '#bfeaff'; B(438 + i * 62, 420, 62, 64, 10)(c); c.fill(); }
        c.save(); c.translate(468 + i * 62, 458); c.scale(0.6, 0.6); t(c); c.restore(); }); fly(c, 400, 456, 86); });
    b.wib(824, 262, 'happy'); hands(b, [['◀', 66, 1], ['▶', 66, 1], ['Space', 120, 0]], 'double', 'เลือกของให้ช่างถือ'); b.goal('จัดขบวนช่าง', mole, 3, 5);
  });
})();
