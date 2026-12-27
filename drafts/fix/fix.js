// ร่างแก้ 3 โซนที่ผู้ใช้ถาม: s4z3 หอ Caps Lock, s2z2 ลิฟต์ช่าง, s3z3 รถไปตลาด  เปิดที่ drafts/fix/index.html
(async function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, V = Art.view, U = Art.board, { s2, s3, s4 } = Art.sets,
    RED = '#c9502c', LAT = "'Noto Sans Thai Looped', sans-serif";
  const lite = (c, x, y, r, a) => { const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(255,224,130,${a || 0.7})`);
    q.addColorStop(1, 'rgba(255,224,130,0)'); c.fillStyle = q; c.fillRect(x - r, y - r, r * 2, r * 2); };
  const dash = (c, pts, col, w) => { c.save(); c.setLineDash([4, 16]); c.lineCap = 'round'; Q.line(c, pts, w || 7, col || '#fff3a8'); c.restore(); };

  // ---- ลิฟต์: ช่างเดินเข้าเอง โคมแขวนอยู่ก่อนแล้ว
  const F = [582, 451, 320], X = 640, mole = (c, x, foot, w, on) => { const m = Art.friend('mole', on ? 'awake' : 'sleep').img;
    c.drawImage(m, x - w / 2, foot - w * 0.864, w, w); };
  const lamp = (c, x, foot, on) => { if (on) lite(c, x, foot - 112, 96, 0.75); Q.line(c, [[x, foot - 168], [x, foot - 134]], 4, '#e8c890'); c.save();
    c.translate(x, foot - 112); c.scale(0.42, 0.42); D.lamp(c, on); c.restore(); Q.line(c, [[x + 13, foot - 100], [x + 13, foot - 78]], 3, '#ffe9c4'); };
  const ledge = (c, side, f, plank) => { const x = X + side * 208, y = F[f]; c.save(); c.translate(x, y); D.ledge(c); c.restore();
    if (plank) P(c, B(side > 0 ? X + 84 : x + 76, y - 13, 48, 12, 3), '#ffcf7a', 5); };
  const car = (c, f, inside) => { const y = F[f]; Q.line(c, [[X, 192], [X, y - 118]], 6, '#ffe9c4'); c.save(); c.translate(X, y); c.scale(1.2, 1.2); D.lift(c);
    P(c, B(-60, -86, 120, 76, 6), g(c, 0, -86, 0, 0, '#fff8dc', '#ffdf9e'), 0); c.restore();
    for (let i = 0; i < inside; i++) mole(c, X + (i - (inside - 1) / 2) * 48, y - 8, 84, 1); for (const x of [-66, 66]) Q.line(c, [[X + x, y - 52], [X + x,
      y - 10]],
      5, '#e2882c'); Q.line(c, [[X - 72, y - 34], [X + 72, y - 34]], 6, '#e2882c'); };
  const tower = (b, dark) => { b.dark(dark || 0.45); b.prop(D.shaft, 0, 1.12, 1.12, { h: 440 }); b.glow(640, 330, 560); b.target(D.gear, 972, 520, 92);
    b.actor('wab', 'happy', -430, 1.15, 104); b.goal; };
  const up = (n) => ['พาช่างขึ้นลิฟต์', (c, on) => { c.scale(0.8, 0.8); mole(c, 0, 70, 150, on); }, n, 3];
  K.add('lift1', s2, (b) => { tower(b); b.later((c = b.c) => { [[1, 1, 1], [-1, 0, 0], [1, 2, 0]].forEach(([s, f, on]) => { ledge(c, s, f, on);
    lamp(c, X + s * 238, F[f], 0); mole(c, X + s * 200, F[f] - 12, 104, on); }); car(c, 1, 0); K.text(c, 'กริ๊ง!', 640, 306, 34, '#ffe9a0'); });
  b.wib(972, 508, 'happy'); b.mouse('wheel'); b.goal(...up(0)); });
  K.add('lift2', s2, (b) => { tower(b); b.later((c = b.c) => { [[1, 1, 1], [-1, 0, 0], [1, 2, 0]].forEach(([s, f, on]) => { ledge(c, s, f, on);
    lamp(c, X + s * 238, F[f], on); }); mole(c, X - 208, F[0] - 12, 104, 0); mole(c, X + 200, F[2] - 12, 104, 0); car(c, 1, 0);
  dash(c, [[X + 196, F[1] - 28], [X + 150, F[1] - 28]], '#fff3a8'); mole(c, X + 112, F[1] - 12, 100, 1); }); b.wib(972, 508, 'happy'); b.mouse('wheel');
  b.goal(...up(0)); });
  K.add('lift3', s2, (b) => { tower(b, 0.2); b.glow(420, 250, 400); b.glow(860, 330, 500); b.later((c = b.c) => { [[1, 1], [-1, 0], [1, 2]].forEach(([s,
    f]) => {
    ledge(c, s, f); lamp(c, X + s * 238, F[f], 1); }); car(c, 2, 3); for (const [x, y] of [[520, 232], [760, 216], [560, 190]]) Art.paperGuide.burst(c, x, y,
      34,
    0.4); }); b.wib(972, 508, 'happy'); b.mouse('wheel'); b.goal(...up(3)); });
  K.add('liftB', s2, (b) => { tower(b); b.later((c = b.c) => { ledge(c, 1, 1); ledge(c, -1, 0); ledge(c, 1, 2); mole(c, X - 208, F[0] - 12, 104, 0);
    mole(c, X + 208, F[2] - 12, 104, 0); P(c, B(X + 150, F[1] - 40, 74, 26, 12), '#cfe4ff', 5); P(c, B(X + 196, F[1] - 34, 78, 20, 8), '#7cc8ff', 5);
    P(c, O(X + 252, F[1] - 72, 23), '#6fe06a', 5); Q.line(c, [[X + 241, F[1] - 72], [X + 249, F[1] - 63], [X + 264, F[1] - 81]], 6, '#fff'); car(c, 1, 1); });
  b.wib(972, 508, 'happy'); b.mouse('wheel'); b.goal(...up(1)); });
  K.add('liftC', s2, (b) => { tower(b); b.later((c = b.c) => { ledge(c, 1, 0); ledge(c, -1, 2, 1); ledge(c, 1, 1); lamp(c, X - 208, F[2], 0);
    mole(c, X + 208, F[1] - 12, 104, 0); K.text(c, 'ชั้นนี้ไฟเสีย', X - 208, F[2] - 26, 25, '#ffe9a0'); car(c, 0, 1); }); b.arrow([752, 560, 768, 430, 752,
      330]);
  b.wib(972, 508, 'happy'); b.mouse('wheel'); b.goal('พาช่างไปซ่อมไฟ', up(0)[1], 0, 3); });

  // ---- หอ: หน้าต่างเป็นตัวที่กำลังจะพิมพ์ เปลี่ยนตามคำ
  const TY = 600, TK = 0.86, tower2 = (c, big, small, on, caps, tags) => { c.save(); c.translate(560, TY); c.scale(TK, TK); if (caps) lite(c, 0, -398, 130,
    0.9);
    D.capsTower(c); if (!caps) { O(0, -398, 20)(c); c.fillStyle = '#5a4a70'; c.fill(); }
    [[big, -320, on], [small, -186, !on]].forEach(([t, y, lit], i) => { P(c, B(-62, y, 124, 98, 8), lit ? g(c, 0, y, 0, y + 98, '#fff0b0',
      '#ffc45a') : '#4a3560', 2);
      c.globalAlpha = lit ? 1 : 0.45; K.text(c, t, 0, y + (i ? 74 : 80), 82, lit ? K.PLUM : '#d8c4ec', 'center', LAT); c.globalAlpha = 1; }); c.restore();
    if (tags) [[tags[0], 336, on], [tags[1], 452, !on]].forEach(([t, y, lit]) => { K.card(c, 296, y - 6, 160, 58, lit ? 'go' : 'cream', 14); K.text(c, t, 376,
      y + 34,
      28); }); };
  const wood = (b) => { b.dark(0.35); b.prop(D.tree, -540, 1.7, 1.2); b.prop(D.tree, 560, 1.8, 1.1); b.glow(620, 300, 620); };
  const word = (b, list) => list.forEach(([t, st], i) => b.target(D.tile(t, st), 770 + i * 98, 322, 88)), low = [...'qwertyuiopasdfghjklzxcvbnm'];
  // แป้นบนจอ: ตัวอังกฤษใหญ่เล็กตามที่จะได้จริง
  const board = (c, o) => { U.keyboard(c, { lang: 'en', ...o }); if (o.small) low.forEach((k) => { const [x, y, w, h, th] = U.keyBox(k);
    U.key(c, x, y, w, h, th, k, (o.hot || []).includes(k) ? 'hot' : '', 'en'); }); };
  const keys = (b, o) => b.top((c = b.c) => { c.save(); c.translate(0, 74); board(c, o); c.restore(); });
  K.add('caps1', s4, (b) => { wood(b); b.later((c = b.c) => { c.save(); c.translate(0, -60); tower2(c, 'C', 'c', 0, 0, ['ตัวใหญ่', 'ตัวเล็ก']); c.restore(); });
    word(b, [['C', 'now'], ['a', 'wait'], ['t', 'wait']]); b.top((c = b.c) => { dash(c, [[628, 294], [716, 316]], '#ffe07a', 8); });
    keys(b, { hot: ['c', 'Shift'] }); b.sign(272, 664, 'up', 'กด Shift ค้าง', 'key'); b.goal('พิมพ์ Cat ตัวแรกใหญ่', () => {}, 0, 0); });
  K.add('caps2', s4, (b) => { wood(b); b.later((c = b.c) => { c.save(); c.translate(0, -60); tower2(c, 'C', 'c', 1, 0, ['ตัวใหญ่', 'ตัวเล็ก']); c.restore(); });
    word(b, [['C', 'now'], ['a', 'wait'], ['t', 'wait']]); b.top((c = b.c) => { Q.line(c, [[628, 294], [716, 316]], 12, '#ffe07a'); Art.paperGuide.burst(c,
      560, 250,
      110, 0.6); }); b.arrow([506, 412, 488, 350, 506, 306]);
    keys(b, { hot: ['c'], on: ['Shift'] }); b.sign(536, 664, 'up', 'แล้วกด C', 'key'); b.goal('พิมพ์ Cat ตัวแรกใหญ่', () => {}, 0, 0); });
  K.add('caps3', s4, (b) => { wood(b); b.later((c = b.c) => { c.save(); c.translate(0, -60); tower2(c, 'T', 't', 1, 1, ['ตัวใหญ่', 'ตัวเล็ก']); c.restore(); });
    word(b, [['S', 'done'], ['T', 'now'], ['O', 'wait'], ['P', 'wait']]); b.top((c = b.c) => { Q.line(c, [[628, 262], [852, 262]], 12, '#ffe07a'); Y([[846,
      246], [874, 268], [846, 280]])(c); c.fillStyle = '#ffe07a'; c.fill(); });
    keys(b, { hot: ['t'], caps: 1 }); b.top((c = b.c) => { K.card(c, 776, 122, 296, 104, 'cream'); K.text(c, 'ไฟติดค้าง', 924, 164, 28, RED); K.text(c,
      'ใหญ่ทุกตัวเลย', 924, 206, 27); }); b.goal('พิมพ์ STOP ใหญ่ทั้งคำ', () => {}, 0, 0); });
  K.add('capsB', s4, (b) => { wood(b); b.later((c = b.c) => { c.save(); c.translate(0, -60); tower2(c, 'A', 'a', 0, 0); c.restore(); });
    word(b, [['c', 'now'], ['a', 'wait'], ['t', 'wait']]); keys(b, { hot: ['c'], small: 1 }); b.goal('พิมพ์ cat ตัวเล็ก', () => {}, 0, 0); });
  K.add('capsC', s4, (b) => { wood(b); b.later((c = b.c) => { c.save(); c.translate(-90, -60); tower2(c, 'C', 'c', 1, 0); c.restore(); });
    b.friend('worm', 'awake', 190, 1.3, 1.1); b.top((c = b.c) => { K.card(c, 700, 160, 236, 168, 'cream', 22); K.text(c, 'c', 760, 272, 60, '#b9a0b0',
      'center', LAT);
      Q.line(c, [[790, 250], [812, 250]], 6, '#e2882c'); Y([[808, 238], [828, 250], [808, 262]])(c); c.fillStyle = '#e2882c'; c.fill(); K.text(c, 'C', 880,
        292, 124, RED, 'center', LAT); });
    keys(b, { on: ['Shift'] }); b.sign(272, 664, 'up', 'กดค้าง ดูตัวโต', 'key'); b.goal('ลองกด Shift เล่นดู', () => {}, 0, 0); });

  // ---- รถ: ออกนอกทางแล้วรอ มือกลับเข้าทางตรงไหน รถวิ่งไปหาเอง
  const path = [[150, 484], [230, 484], [330, 500], [440, 560], [560, 572], [660, 500], [780, 474], [880, 500], [980, 552], [1130, 570]];
  const line = (() => { const out = []; for (let i = 0; i < path.length - 1; i++) { const a = path[i - 1] || path[i], b = path[i], e = path[i + 1],
    f = path[i + 2] || e;
    for (let k = 0; k < 20; k++) { const u = k / 20; out.push([0,
      1].map((j) => 0.5 * (2 * b[j] + (e[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * e[j] - f[j]) * u * u
      + (3 * b[j] - a[j] - 3 * e[j] + f[j]) * u * u * u))); } } return out; })(), at = (x) => line.find((p) => p[0] >= x), seg = (a,
        e) => line.filter((p) => p[0] >= a
    && p[0] <= e);
  const field = (b, cart, lit) => { b.dark(0.35); b.prop(D.stall, 470, 1.35, 1.25); b.prop(D.orchard, -520, 1.7, 1.25, { h: 380 }); b.prop(D.orchard, 60,
    2.05, 1,
    { h: 380 }); b.glow(600, 460, 560); b.glow(940, 460, 360); b.later((c = b.c) => { D.road(line, 74)(c); if (lit) { c.save(); c.globalAlpha = 0.55;
      Q.line(c, seg(...lit), 60, '#ffe07a'); c.restore(); } const [x, y] = at(cart), n = at(cart + 24); c.save(); c.translate(x, y + 4);
    c.rotate(Math.atan2(n[1] - y, n[0] - x) * 0.35); c.scale(0.74, 0.74); D.cart(5)(c); c.restore(); }); b.friend('snail', 'awake', 420, 1.12, 0.95);
    b.mouse('hold'); b.goal('พารถไปตลาด', (c, on) => { c.translate(-8, 40); c.scale(0.58, 0.58); D.cart(5)(c); }, 0, 3); };
  K.add('road1', s3, (b) => { field(b, 300); b.top((c = b.c) => { const [x, y] = at(300); for (const [dx, dy] of [[-52, -44], [0, -92], [34, -14]]) { c.save();
    c.globalAlpha = 0.95; c.lineWidth = 8; c.strokeStyle = '#8dff7a'; O(x + dx, y + dy, 19)(c); c.stroke(); c.restore(); } }); b.wib(402, 470, 'happy', 84);
  b.sign(300, 350, 'up', 'จับตรงไหนก็ได้', 'hold'); });
  K.add('road2', s3, (b) => { field(b, 400, [420, 700]); b.top((c = b.c) => { const [x, y] = at(400); dash(c, [[x + 34, y - 60], [560, 396]], '#ffe07a', 8); });
    b.wib(570, 392, 'oops'); b.sign(650, 340, 'left', 'กลับมาบนทาง', 'hold'); });
  K.add('road3', s3, (b) => { field(b, 560, [600, 760]); b.top((c = b.c) => { dash(c, seg(410, 520).map(([x, y]) => [x, y - 20]), '#fff3a8', 7); });
    b.arrow([628, 500, 676, 462, 726, 452]); b.wib(764, 474, 'happy'); });
  K.add('roadB', s3, (b) => { field(b, 640); b.top((c = b.c) => { dash(c, [[at(640)[0], at(640)[1] - 70], [650, 262]], '#7cc8ff', 8); }); b.wib(650, 250,
    'happy');
    b.arrow([730, 250, 790, 246, 850, 250]); });

  // ---- หน้า
  const pages = [
    ['s4z3', '1. หอ Caps Lock (ด่าน 4)', [['ก', 'หน้าต่างเป็นตัวที่กำลังจะพิมพ์ (แนะนำ)', [['caps1', 'ต้องได้ C แต่หน้าต่างตัวเล็กสว่างอยู่'],
      ['caps2', 'กด Shift ค้าง c โตเป็น C ไฟส่องไปที่ช่องคำ'], ['caps3', 'Caps Lock ไฟยอดหอติดค้าง ใหญ่ทุกตัว']]], ['ข ค', 'ตอนนี้ และทางเลือกอื่น',
        [['now-caps.jpg',
      'ตอนนี้: คำคือ Star แต่หอโชว์ A a เสมอ'], ['capsB', 'ข. ตัวบนแป้นในจอใหญ่เล็กตามจริง'], ['capsC', 'ค. ให้ลองกด Shift เล่นก่อน 1 ครั้ง']]]]],
    ['s2z2', '2. ลิฟต์ช่าง (ด่าน 2)', [['ก', 'ช่างเดินเข้าลิฟต์เอง โคมแขวนไว้ก่อน (แนะนำ)', [['lift1', 'ลิฟต์จอด สะพานพาด กริ๊ง! ช่างตื่น โคมข้างช่างยังดับ'],
      ['lift2', 'ช่างเปิดโคมของชั้น แล้วเดินข้ามสะพาน'], ['lift3', 'ครบ 3 คน ลิฟต์ขึ้นยอดตึก ไฟสว่างทั้งตึก']]], ['ข ค', 'ตอนนี้ และทางเลือกอื่น',
        [['now-lift.jpg',
      'ตอนนี้: ช่างหดตัวลอยเข้าลิฟต์ โคมโผล่มาแทน'], ['liftB', 'ข. ไม่มีโคม เหลือที่นอนว่างกับเครื่องหมายถูก'], ['liftC',
        'ค. รับช่าง แล้วพาไปส่งชั้นที่ไฟเสีย']]]]],
    ['s3z3', '3. พารถไปตลาด (ด่าน 3)', [['ก', 'แก้บั๊ก รถตามมือต่อเอง (แนะนำ)', [['road1', 'จับรถตรงไหนก็ลากได้เหมือนกัน'], ['road2',
      'มือออกนอกทาง รถรอ ทางข้างหน้าสว่าง'], ['road3', 'มือกลับมาบนทาง รถวิ่งไปหาเอง ไม่ต้องกดใหม่']]], ['ข', 'ตอนนี้ และทางเลือกอื่น', [['now-road.jpg',
      'ตอนนี้: เมาส์อยู่บนถนนแล้ว แต่รถค้างอยู่ข้างหลัง'], ['roadB', 'ข. รถติดราง ดูแค่มือไปทางขวา']]]]]];
  const el = (tag, text, into) => { const e = document.createElement(tag); if (text) e.textContent = text; into.append(e); return e; };
  await Promise.all(['Kodchasan', 'Noto Sans Thai Looped'].flatMap((f) => ['กขคิ่1', 'ABCabc'].map((t) => document.fonts.load(`700 24px '${f}'`, t))));
  for (const [id, title, rows] of pages) { const s = el('section', '', document.body); s.id = id; el('h1', title, s);
    for (const [mark, name, list] of rows) { const h = el('h2', '', s); el('b', mark, h); h.append(' ' + name); const r = el('div', '', s);
      r.className = list.length === 2 ? 'row two' : 'row'; for (const [n, say] of list) { const f = el('figure', '', r); if (n.endsWith('.jpg')) { el('img', '',
        f).src = n; } else { const v = K.render(K.list.find((b) => b.id === n), 1); v.id = n; f.append(v); } el('figcaption', say, f); } } }
  document.documentElement.dataset.ready = 1;
})();
