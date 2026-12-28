// ด่าน 7 ท่าเรือเน็ต: เลือกเรือ เกาะคือเว็บไซต์ ที่อยู่เกาะ ประภาคารค้นหา จอจริง
// ท่าอยู่ js/store.js กติกาอยู่ js/port.js js/port-type.js  เว็บจำลองอยู่ js/sites.js เบราว์เซอร์ของจอจริงอยู่ js/desk-web.js
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, S = Game.store, Port = S.port, Web = Game.web, Desk = Game.desktop, W = Game.text.desk.web,
    U = Art.board, T = Game.text;
  const main = { plan: S.plan, bare: true, kinds: 1, look: () => 0 }, happy = (s) => (s.fin || s.clear ? 'happy' : 'awake');
  const at = (c, x, y, s, fn) => { c.save(); c.translate(x, y); c.scale(s, s); fn(c); c.restore(); };
  // ก้ามกับวับยืนคนละที่ในแต่ละโซน crab wab = [x, ลึก, ขนาด] (สองคน duo.js วาดวับให้)
  const cast = (crab, wab) => (c, A, s) => { const st = Game.stage.now, [x, z, k] = typeof crab === 'function' ? crab(st, s.duo) : crab,
    w = typeof wab === 'function'
    ? wab(st) : wab; A.friend(c, 'crab', happy(s), k, x, z, s.hop(0)); if (!s.duo && w) A.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', w[2], w[0],
      w[1], s.hop(1)); };
  const icon = (c, on) => { if (!on) c.globalAlpha *= 0.45; c.translate(0, 46); c.scale(0.5, 0.5); D.isle('coco')(c); };
  const zone = (o) => ({ act: 'store', duo: 'store', ways: { main }, keep: true, props: [], icon, each: true, ...o }),
    bar = (st) => !!(st && st.kit && st.kit.bar);
  // วิธีเล่นซ้ำ กติกาอยู่ js/port-more.js js/port-more2.js  ภาพ card ขึ้นบนการ์ดแบบฝึก
  const cfg = Game.config.zones, way = (z, k, layout, card, more) => ({ ...main, duo: 'store', layout, card, each: true, count: cfg['s7z' + z][k], clear: 2.2,
    ...more }),
    say = (c, t, x, y, s, col, font) => U.text(c, t, x, y, s, col, 'center', font), pic = (c, w, x, y, s) => S.pic(c, w, x, y, s);
  const tag = (c, t, y, on) => { U.card(c, -118, y, 236, 58, on ? 'go' : 'cream', 29); say(c, t, 0, y + 40, 31, on ? U.PLUM : '#c9502c', Port.LAT); };
  const ART = {
    ticket: (c) => { Port.boat(c, 'edge', 0, 40, 0.5); U.card(c, -92, -104, 184, 60, 'cream', 12); say(c, 'Edge', 0, -62, 36, Port.RED, Port.LAT); },
    mist: (c) => { Port.boat(c, 'chrome', 0, -26, 0.5); c.fillStyle = 'rgba(236,238,250,.62)'; [[-66, -50, 52], [0, -64, 58], [66, -44, 52], [-20, 4, 56],
      [50, 8,
      50]].forEach(([x, y, r]) => { Art.view.disc(x, y, r)(c); c.fill(); }); U.card(c, -112, 44, 224, 56, 'cream', 28); say(c, T.port.seek, 0, 82, 30); },
    quest: (c) => { at(c, 0, -34, 0.8, D.linkSign(Web.kinds.food[0], true)); [['ไข่', -70], ['ปลา', 0], ['ขนม', 70]].forEach(([w, x], i) => { U.card(c,
      x - 32, 24,
      64, 72, i === 1 ? 'go' : 'cream', 10); pic(c, w, x, 58, 46); }); },
    chart: (c) => { [0, 1, 2, 3].forEach((i) => { U.card(c, -86 + (i % 2) * 88, -88 + (i > 1) * 88, 84, 84, i === 1 ? 'nav' : 'cream', 8); }); pic(c,
      'ต้นไม้', -44, -46,
      64); pic(c, 'บ้าน', -44, 42, 60); say(c, '✕', 44, 62, 60, '#d9302c'); say(c, '?', 44, -26, 56, '#ffe9a0'); },
    mend: (c) => { tag(c, 'cat.test', -74); tag(c, 'cat.tast', 24, true); U.card(c, 40, -12, 60, 56, 'cream', 10); say(c, 'e', 70, 28, 38, '#d9302c',
      Port.LAT); },
    recite: (c) => { Art.view.piece(c, Art.view.box2(-110, -84, 220, 70, 12), '#c98a52', 5); say(c, '?  ?  ?', 0, -34, 42, '#ffe9a0'); tag(c, 'star.te|', 14);
      },
    wonder: (c) => { [['ปลา', -58, -92, 1], ['อยาก', 58, -92], ['หน่อย', -58, -14], ['อาหาร', 58, -14, 1]].forEach(([w, x, y, on]) => { U.card(c, x - 53, y,
      106, 62,
      on ? 'go' : 'cream', 12); say(c, w, x, y + 42, 30); }); say(c, 'ปลา อาหาร', 0, 96, 32, '#ffe9a0'); },
    blend: (c) => { pic(c, 'แมว', 0, 6, 128); [1, -1].forEach((f) => { Art.view.piece(c, Art.view.poly([[f * 44, 0], [f * 116, -50], [f * 108, 10], [f * 80,
      30]]),
      '#cfe8ff', 4); }); say(c, 'บินได้', 0, 104, 32, '#ffe9a0'); } };

  const only = (c, A, s) => { if (s.fin) A.friend(c, 'crab', 'happy', 150, 1080, 1.1, s.hop(0)); }, low = cast((st, duo) => (duo ? [404, 1.14, 120] : [250,
    1.12, 160]), [404, 1.12, 84]);
  const friend = (who, x, wx) => (c, A, s) => { A.friend(c, who, happy(s), 130, s.duo && x < 300 ? 360 : x, s.duo && x < 300 ? 1.2 : 1.12, s.hop(0));
    if (!s.duo) A.actor(c, 'wab',
    s.fin || s.clear ? 'happy' : 'normal',
    84, wx, wx < 640 ? 1.2 : 1.08, s.hop(1)); };

  // จอจริง: ข้อคี่ค้นหาแล้วเปิดเว็บที่ใช่ ข้อคู่รู้ที่อยู่แล้ว พิมพ์ที่ช่องบนสุด จบคู่แล้วปิดเอง  สองคนสลับที่กันตรงกลาง
  const surf = (n, rnd, desk, again, set) => Array.from({ length: n }, (_, i) => {
    const site = Web.keys[(set * 5 + i * 5 + 2) % 12], name = Web.name(site), app = i < 2 ? 'chrome' : 'edge', pages = Web.sites[site].pages,
      byUrl = i % 2 === 1,
      url = Web.url(site, i === 3 ? pages[set % 3] : ''), at = () => Desk.web.now(), say = (t) => Game.screens.say(document.getElementById('ui'), t),
      field = (w) => (byUrl || w.kind !== 'new' ? 'addr' : 'box'), listed = (w) => !byUrl && w.kind === 'find' && Web.find(w.q).some((r) => r[1] === url);
    const now = () => { const w = at(); return !w ? app : w.app + ':' + (listed(w) ? 'r:' + url : field(w)); };
    // ป้ายทีละขั้น: เปิดเบราว์เซอร์ คลิกช่อง พิมพ์ กด Enter (และเปิดผลที่ใช่)
    const text = byUrl ? url : name, typed = (w) => (field(w) === 'box' ? w.box : w.addr).trim().toLowerCase() === text, plan = [{ k: 'open', pic: app,
      say: W.open }, { k: byUrl ? 'bar' : 'box', pic: byUrl ? 'addr' : 'find', say: byUrl ? W.bar : W.box }, { k: 'type', pic: 'key:' + text[0],
        say: W.type(text), word: text }, { k: 'enter', pic: 'key:Enter', say: W.enter, word: text, enter: true, card: 'enter' }, ...(byUrl ? [] : [{ k: 'link',
          pic: 'link', say: W.pick(name) }])], on = () => { const w = at(); return !w ? 0 : listed(w) ? 4 : typed(w) && (w.kind === 'new' || w.on) ? 3
          : w.on === field(w) ? 2 : 1; };
    const t = { at: (byUrl ? 'u:' : 'r:') + url, now, plan, on, goal: W.own[+byUrl](text), how: () => (at() ? 'left' : 'double'),
      ask: () => { const w = at(); return !w ? (byUrl ? W.open : W.find(name)) : byUrl ? W.url(url) : listed(w) ? W.pick(name) : W.seek(name); },
      ok: (e) => { if (e.do === 'search') { if (byUrl) return false; return e.n && Web.find(e.text).some((r) => r[1] === url) ? 'step' : false; }
        if (e.do !== 'go' || e.by === 'back') return null; if (e.url !== url) return false; if (!byUrl || e.by === 'addr') return true; say(W.top);
          return null; },
      bot: () => { const w = at(), p = Desk.at(now()); if (!p) return null; if (!w) return [{ do: 'dblclick', x: p.x, y: p.y }];
        if (listed(w)) return [{ do: 'click', x: p.x, y: p.y }]; if (w.on === field(w)) return [{ do: 'key', key: 'Control+a' }, { do: 'type', text: byUrl ? url
          : name }, { do: 'key', key: 'Enter' }]; return [{ do: 'click', x: p.x, y: p.y }]; } };
    return byUrl ? Desk.neat(t) : t; });

  Game.stage.add('s7', {
    set: 's7sea',
    zones: {
      z1: zone({ layout: S.dock, each: false, ways: { main: { ...main, clear: 3 },
        order: way(1, 'order', S.ticket, ART.ticket, { cast: only }),
        dark: way(1, 'dark', S.mist, ART.mist, { cast: only }) }, cast: cast((st, duo) => (bar(st) ? [duo ? 1040 : 236, 1.1, 170] : [640,
        1.08, 170]), (st) => (bar(st)
        ? [1050, 1.08, 100] : [1072, 1.02, 88])), look: (c) => { Port.boat(c, 'chrome', -46, -10, 0.42); Port.boat(c, 'edge', 52, 34, 0.42); } }),
      z2: zone({ layout: S.tour, ways: { main, order: way(2, 'order', S.quest, ART.quest, { cast: low }),
        pic: way(2, 'pic', S.chart, ART.chart, { cast: low, each: false }) }, cast: cast((st) => (st && st.isle ? [252, 1.04, 170] : [1050, 1.06, 170]),
          (st) => (st && st.isle ? [1050, 1.06, 100] : [232,
        1.06,
        100])), look: (c) => { Port.isle(c, 'coco', 0, 40, 0.9); at(c, 0, 62, 0.8, D.linkSign(T.port.isleWord)); } }),
      z3: zone({ set: 's7', layout: S.address7, ways: { main: { ...main, clear: Game.config.zones.s7z3.keep },
        order: way(3, 'order', S.mend, ART.mend, { clear: 2.6 }), memo: way(3, 'memo', S.recite, ART.recite, { clear: 2.6 }) }, cast: cast([1047, 1.72, 128],
          [233, 1.72,
        90]), look: (c) => { Port.isle(c,
        'cat', 0, 30, 0.8); U.card(c, -118, 38, 236, 58, 'cream', 29); U.text(c, 'cat.test', 0, 77, 32, '#c9502c', 'center', Port.LAT); } }),
      z4: zone({ layout: S.beacon, ways: { main: { ...main, clear: 3 },
        order: way(4, 'order', S.wonder, ART.wonder, { cast: friend('chick', 900, 1078) }), make: way(4, 'make', S.blend, ART.blend, { cast: friend('crab',
          214, 304) }) },
        cast: cast([890, 1.05, 140], [1084, 1.02, 84]), look: (c) => { at(c, 0, 92, 0.52,
        D.lighthouse); U.card(c, -110, 30, 220, 56, 'cream', 28); U.text(c, T.desk.find, 0, 68, 30); } }),
      z5: { ways: { main: {} }, keep: true, props: [], desk: { icons: ['chrome', 'edge', 'bin'], pins: ['explorer', 'chrome', 'edge'],
        place: Game.config.zones.s7z5.place }, tasks: surf, cast: cast([360, 1.16, 176], [900, 1.16, 150]) }
    }
  });
})();
