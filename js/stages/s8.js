// ด่าน 8 อ่าวปลาหมึก: บัตรขึ้นเรือ (รหัสผ่าน) ธงหลายแท็บ การ์ดเชิญ (คัดลอกจากเว็บ) จอจริง ป้ายหลอก
// ท่าอยู่ js/store.js กติกาอยู่ js/bay.js js/bay-tabs.js js/bay-card.js  ป้ายหลอกอยู่ js/desk-trap.js
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, V = Art.view, U = Art.board, S = Game.store, Bay = S.bay, Port = S.port, T = Game.text.bay,
    cfg = Game.config.zones, main = { plan: S.plan, bare: true, kinds: 1, look: () => 0 }, happy = (s) => (s.fin || s.clear ? 'happy' : 'awake');
  // หนวดกับวับยืนตรงไหน [x, ลึก, ขนาด] duo = ที่ของหนวดตอนสองคน (สองคน duo.js วาดวับให้)
  const cast = (octo, wab, duo) => (c, A, s) => { const [x, z, k] = s.duo && duo ? duo : octo; A.friend(c, 'octo', happy(s), k, x, z, s.hop(0));
    if (!s.duo && wab) A.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', wab[2], wab[0], wab[1], s.hop(1)); };
  const icon = (c, on) => { if (!on) c.globalAlpha *= 0.45; const f = Art.friend('octo', 'awake'); c.drawImage(f.img, -62, -64, 124, 124); };
  const zone = (z, layout, o) => ({ act: 'store', duo: 'store', keep: true, props: [], icon, each: true, layout, ...o,
    ways: { main: { ...main, clear: 2.4, ...o.first }, ...o.ways } });
  const way = (z, k, layout, card, more) => ({ ...main, duo: 'store', layout, card, each: true, count: cfg['s8z' + z][k], clear: 2, ...more });
  const say = (c, t, x, y, s, col, font) => U.text(c, t, x, y, s, col, 'center', font), pic = (c, w, x, y, s) => S.pic(c, w, x, y, s),
    parrot = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); D.parrot(c); c.restore(); },
    flags = (c, on, list) => list.forEach((t, i) => { const x = -112 + i * 76; V.piece(c, V.box2(x, i === on ? -90 : -82, 72, i === on ? 56 : 46, [12, 12, 0,
      0]),
      Bay.FLAG[i], 4); say(c, t, x + 36, -48, 32); });
  // ภาพบนการ์ดเลือกแบบฝึก
  const ART = {
    guard: (c) => { U.card(c, -100, -96, 200, 192, 'cream', 14); ['รหัสผ่าน', 'ชื่อเล่น'].forEach((t, i) => { V.piece(c, V.box2(-84, -76 + i * 62, 168, 52, 9),
      i ? '#fff' : '#7a4a5c', 3); say(c, t, 0, -39 + i * 62, 29, i ? U.PLUM : '#e8c8b8'); }); say(c, T.letGo, 0, 82, 30, Bay.GREEN); },
    pins: (c) => { U.card(c, -118, -84, 236, 84, 'cream', 14); Bay.dots(c, 2, 2, -74, -42, 66); pic(c, 'ปลา', 66, -42, 62); parrot(c, 56, 92, 0.8);
      say(c, '?', -44, 74, 74, '#ffe9a0'); },
    stock: (c) => { flags(c, 1, ['', '', '']); U.card(c, -112, -34, 224, 124, 'cream', 12); ['กล้วย', 'ปลา', 'บ้าน'].forEach((w, i) => { pic(c, w,
      -72 + i * 72, 14,
      56); Port.tick(c, -72 + i * 72, 66, 0.8); }); },
    where: (c) => { flags(c, 2, ['?', '?', '?']); U.card(c, -112, -34, 224, 124, 'cream', 12); pic(c, 'ปลา', 0, 28, 96); },
    fill: (c) => { U.card(c, -108, -94, 216, 188, 'cream', 14); ['where', 'at', 'from'].forEach((k, i) => { const y = -52 + i * 56; say(c, T.slots[k], -62,
      y, 26,
      Bay.RED); V.piece(c, V.box2(-18, y - 32, 114, 44, 8), '#fff', 2); if (!i) say(c, 'เกาะดาว', 39, y - 1, 26); }); },
    craft: (c) => { V.piece(c, V.box2(-104, -92, 208, 184, 16), '#ff9ab8', 7); V.piece(c, V.box2(-88, -76, 176, 152, 10), '#fffaf0', 2); pic(c, 'แมว', 0,
      -18, 92);
      say(c, T.join, 0, 62, 25, '#2f7a9a'); } };

  Game.stage.add('s8', {
    set: 's8bay',
    zones: {
      z1: zone(1, S.pass, { set: 's8', cast: cast([300, 1.12, 150], [420, 1.08, 84], [300, 1.02, 150]), ways: {
        order: way(1, 'order', S.guard, ART.guard, { cast: cast([240, 1.04, 110], [450, 1.03, 84], [470, 1.04, 110]) }),
        memo: way(1, 'order', S.pins, ART.pins, { cast: cast([236, 1.1, 130], [1050, 1.03, 84], [1050, 1.03, 110]) }) },
      look: (c) => { U.card(c, -112, -70, 224, 116, 'cream', 14); say(c, T.code, -62, 10, 32); Bay.dots(c, 4, 4, -6, 0, 30); parrot(c, 72, 92, 0.72); } }),
      z2: zone(2, S.flags, { cast: cast([1060, 1.06, 140], [230, 1.06, 100]), ways: {
        order: way(2, 'order', S.stock, ART.stock, { cast: cast([240, 1.03, 110], [450, 1.03, 84], [450, 1.03, 110]) }),
        memo: way(2, 'memo', S.where, ART.where, { clear: 1.5, cast: cast([236, 1.06, 140], [1060, 1.04, 104], [1060, 1.04, 120]) }) },
      look: (c) => { flags(c, 1, ['', '', '']); U.card(c, -112, -34, 224, 124, 'cream', 12); Port.isle(c, 'coco', 0, 78, 0.56); } }),
      z3: zone(3, S.invite, { cast: cast([1070, 1.1, 110], [230, 1.06, 100], [1150, 1.1, 90]), ways: {
        order: way(3, 'order', S.fill, ART.fill), make: way(3, 'make', S.craft, ART.craft, { clear: 3.2, cast: () => 0 }) },
      look: (c) => { U.card(c, -112, -88, 126, 96, 'cream', 10); U.card(c, 2, -10, 112, 96, 'go', 10); c.fillStyle = '#a8d0ff'; c.fillRect(-98, -58, 96, 34);
        [[-50, -30], [58, 48]].forEach(([x, y]) => say(c, 'ดาว', x, y, 30)); say(c, 'Ctrl+C', -56, 60, 30, '#ffe9a0'); } }),
      z4: { ways: { main: {} }, keep: true, props: [], desk: (rnd) => ({ icons: Game.rounds.shuffle(['chrome', 'pc', 'folder', 'bin'], rnd),
        pins: ['explorer', 'chrome'],
        place: cfg.s8z4.place }), tasks: Game.desktop.trap.tasks, cast: cast([360, 1.16, 176], [900, 1.16, 150]) }
    }
  });
})();
