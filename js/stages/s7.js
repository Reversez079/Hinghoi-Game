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

  // จอจริง: ข้อคี่ค้นหาแล้วเปิดเว็บที่ใช่ ข้อคู่รู้ที่อยู่แล้ว พิมพ์ที่ช่องบนสุด จบคู่แล้วปิดเอง  สองคนสลับที่กันตรงกลาง
  const surf = (n, rnd, desk, again, set) => Array.from({ length: n }, (_, i) => {
    const site = Web.keys[(set * 5 + i * 5 + 2) % 12], name = Web.name(site), app = i < 2 ? 'chrome' : 'edge', pages = Web.sites[site].pages,
      byUrl = i % 2 === 1,
      url = Web.url(site, i === 3 ? pages[set % 3] : ''), at = () => Desk.web.now(), say = (t) => Game.screens.say(document.getElementById('ui'), t),
      field = (w) => (byUrl || w.kind !== 'new' ? 'addr' : 'box'), listed = (w) => !byUrl && w.kind === 'find' && Web.find(w.q).some((r) => r[1] === url);
    const now = () => { const w = at(); return !w ? app : w.app + ':' + (listed(w) ? 'r:' + url : field(w)); };
    const t = { at: (byUrl ? 'u:' : 'r:') + url, now, how: () => (at() ? 'left' : 'double'),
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
      z1: zone({ layout: S.dock, each: false, ways: { main: { ...main, clear: 3 } }, cast: cast((st, duo) => (bar(st) ? [duo ? 1040 : 236, 1.1, 170] : [640,
        1.08, 170]), (st) => (bar(st)
        ? [1050, 1.08, 100] : [1072, 1.02, 88])), look: (c) => { Port.boat(c, 'chrome', -46, -10, 0.42); Port.boat(c, 'edge', 52, 34, 0.42); } }),
      z2: zone({ layout: S.tour, cast: cast((st) => (st && st.isle ? [252, 1.04, 170] : [1050, 1.06, 170]), (st) => (st && st.isle ? [1050, 1.06, 100] : [232,
        1.06,
        100])), look: (c) => { Port.isle(c, 'coco', 0, 40, 0.9); at(c, 0, 62, 0.8, D.linkSign(T.port.isleWord)); } }),
      z3: zone({ set: 's7', layout: S.address7, ways: { main: { ...main, clear: Game.config.zones.s7z3.keep } }, cast: cast([1047, 1.72, 128], [233, 1.72,
        90]), look: (c) => { Port.isle(c,
        'cat', 0, 30, 0.8); U.card(c, -118, 38, 236, 58, 'cream', 29); U.text(c, 'cat.test', 0, 77, 32, '#c9502c', 'center', Port.LAT); } }),
      z4: zone({ layout: S.beacon, ways: { main: { ...main, clear: 3 } }, cast: cast([890, 1.05, 140], [1084, 1.02, 84]), look: (c) => { at(c, 0, 92, 0.52,
        D.lighthouse); U.card(c, -110, 30, 220, 56, 'cream', 28); U.text(c, T.desk.find, 0, 68, 30); } }),
      z5: { ways: { main: {} }, keep: true, props: [], desk: { icons: ['chrome', 'edge', 'bin'], pins: ['explorer', 'chrome', 'edge'],
        place: Game.config.zones.s7z5.place }, tasks: surf, cast: cast([360, 1.16, 176], [900, 1.16, 150]) }
    }
  });
})();
