// เมืองของฉัน (spz5): เอาของที่ได้จากงานมาแต่งด้วยท่าเมาส์จริง ลากวาง คลิกขวามีเมนู ล้อซูม และ Ctrl+C V Z  ไม่มีผิดถูก
// ของในเมือง = Save.data.post.town [{ k ของ, x, y ฐาน, h สี 0-3 }]  วาดบนฉากหลัง วาดใหม่เฉพาะตอนวาง ของที่ถืออยู่กับเมนูวาดบน canvas บน
(function () {
  const Game = window.Game, Art = window.Art, W = Game.text.post, C = Game.config, F = C.post, Save = Game.save, Scene = Game.scene, U = Art.board,
    V = Art.view, Q = Art.paper,
    D = Art.paperProps, P = Game.post, B = V.box2, PL = U.PLUM, two = () => Game.players.two(), S = Game.screens;
  const TOP = 440, LOW = 520, TRAY = [530, 96], MENU = ['hue', 'copy', 'away'], MW = 250, LINE = 60, KEYS = Object.keys(P.ITEM);
  const deep = (y) => 0.6 + ((y - TOP) / (LOW - TOP)) * 0.3, hold = (v, a, b) => Math.max(a, Math.min(b, v));
  const put = (c, o, lift) => { const i = P.item(o.k, o.h), k = deep(o.y) * (lift ? 1.08 : 1); c.drawImage(i.img, o.x - (i.w * k) / 2,
    o.y - (i.h - i.foot) * k, i.w * k, i.h * k); };
  const sorted = (l) => l.slice().sort((a, b) => a.y - b.y);
  // รูปเมืองใบเล็ก ใช้ในใบสรุปท้ายคาบ
  P.photo = (c, x, y, w, h) => { c.save(); B(x, y, w, h, 14)(c); c.clip(); const g = c.createLinearGradient(0, y, 0, y + h); [[0, '#6ab8f0'], [0.5,
    '#d8f0ff'], [0.5, '#8fd08a'],
    [1, '#5fae58']].forEach(([s, k]) => g.addColorStop(s, k)); c.fillStyle = g; c.fillRect(x, y, w, h); const s = w / 944; c.translate(x, y + h); c.scale(s,
      s); c.translate(-168, -540);
  sorted(P.now().town).forEach((o) => put(c, o)); c.restore(); };

  const start = (o) => {
    const p = P.now(), st = { ...o, type: true, screen: 'town', sig: () => [], look: null, how: '', t: 0, n: 0, hits: 0, phase: 'play', mood: 'normal',
      targets: [], bursts: [], fresh: true,
      rest: false, goal: W.free, can: '', held: null, sel: null, menu: null, clip: null, zoom: 1, cx: 640, cy: 420, log: [], ver: 0, note: null },
        town = () => P.now().town;
    const say = (t) => { st.note = { t, at: st.t }; }, step = () => { st.log.push(JSON.stringify([p.town, p.bag]));
      if (st.log.length > F.undo) st.log.shift(); },
      done = () => { st.ver++; st.fresh = true; Save.write(); };
    const kinds = () => KEYS.filter((k) => p.bag[k] > 0), slotX = (i, n) => 640 + (i - (n - 1) / 2) * 94;
    // จุดบนจอ <-> จุดในเมือง (ล้อซูมรอบจุดที่ชี้)
    const toTown = (e) => ({ x: (e.x - st.cx) / st.zoom + st.cx, y: (e.y - st.cy) / st.zoom + st.cy }),
      view = (c) => { c.translate(st.cx, st.cy); c.scale(st.zoom, st.zoom); c.translate(-st.cx, -st.cy); };
    const pick = (e) => { const q = toTown(e); return sorted(town()).reverse().find((o) => { const i = P.item(o.k, 0), k = deep(o.y);
      return Math.abs(q.x - o.x) < Math.max(26, (i.w - 30) * k / 2)
      && q.y < o.y + 10 && q.y > o.y - Math.max(52, (i.h - 40) * k); }); };
    const fit = (q) => ({ x: Math.round(hold(q.x, 208, 1072)), y: Math.round(hold(q.y, TOP, LOW)) });
    const full = () => town().length >= F.most && (say(W.full), true);
    const act = { hue: (o) => { step(); o.h = ((o.h || 0) + 1) % F.hues.length; done(); },
      copy: (o) => { if (full()) return; step(); const n = { ...o, ...fit({ x: o.x + (o.x > 900 ? -70 : 70), y: o.y + 14 }) };
      p.town.push(n); st.sel = n; done(); }, away: (o) => { step(); p.town = p.town.filter((k) => k !== o); p.bag[o.k] = (p.bag[o.k] || 0) + 1; st.sel = null;
        done(); } };
    const rowAt = (e) => { const m = st.menu; if (!m || e.x < m.x || e.x > m.x + MW) return -1; const i = Math.floor((e.y - m.y - 10) / LINE);
      return i >= 0 && i < MENU.length ? i : -1; };
    const down = (e) => {
      if (e.el) return; if (e.button === 'left' && st.menu) { const i = rowAt(e), o = st.menu.o; st.menu = null; if (i >= 0) { act[MENU[i]](o); return; } }
      const list = kinds(), slot = list.findIndex((_, i) => Math.abs(e.x - slotX(i, list.length)) < 46 && e.y > TRAY[0] && e.y < TRAY[0] + TRAY[1]);
      if (e.button === 'right') { const o = pick(e); st.menu = o ? { o, x: Math.min(860, e.x + 10), y: Math.min(330, e.y - 20) } : null; st.sel = o || null;
        st.ver++; return; }
      if (e.button !== 'left') return;
      if (slot >= 0) { if (full()) return; st.held = { o: { k: list[slot], h: 0, ...fit(toTown(e)) }, from: 'bag', dx: 0, dy: 40, moved: false, at: [e.x,
        e.y] }; return; }
      const o = pick(e), q = toTown(e); st.sel = o || null; st.ver++; if (o) st.held = { o, from: 'town', dx: o.x - q.x, dy: o.y - q.y, moved: false,
        at: [e.x, e.y], was: { x: o.x, y: o.y } }; };
    const move = (e) => { const h = st.held; if (!h) return; if (!h.moved && Math.hypot(e.x - h.at[0], e.y - h.at[1]) < 6) return;
      if (!h.moved) { h.moved = true; if (h.from === 'town') { Object.assign(h.o, h.was); step(); }
      st.ver++; } const q = toTown(e); h.free = { x: q.x + h.dx, y: q.y + h.dy }; h.out = h.from === 'bag' && e.y > TRAY[0] - 6; Object.assign(h.o,
        fit(h.free)); };
    const drop = () => { const h = st.held; if (!h) return; st.held = null; st.ver++; if (!h.moved) { if (h.from === 'bag') say(W.dragIn); return;
      } if (h.from === 'bag') { if (h.out) return; step(); p.town.push(h.o);
      p.bag[h.o.k]--; } st.sel = h.o; st.mood = 'happy'; st.until = st.t + 0.8; st.bursts.push({ x: h.o.x, y: h.o.y - 30, at: st.t }); done(); };
    // ปุ่มลัดเหมือนเครื่องจริง
    const key = (e) => { if (!e.mod || e.repeat) return; if (e.code === 'KeyC') { if (st.sel) { st.clip = { ...st.sel };
      say(`${W.menu.copy} ${W.items[st.sel.k]}`); } else say(W.noSel); }
      if (e.code === 'KeyV') { if (!st.clip) say(W.noClip); else { act.copy(st.clip); st.clip = { ...(st.sel || st.clip) }; } }
      if (e.code === 'KeyZ' && st.log.length) { const [t, b] = JSON.parse(st.log.pop()); p.town = t; p.bag = b; st.sel = st.menu = st.held = null; done(); } };
    const wheel = (e) => { const z = hold(st.zoom + (e.dy < 0 ? 0.15 : -0.15), ...F.zoom); if (z === st.zoom) return;
      if (st.zoom === 1) { st.cx = hold(e.x, 300, 980); st.cy = hold(e.y, 300, 500); } st.zoom = z; st.menu = null; st.ver++; };
    st.event = (kind, e) => ({ down, move, up: drop, key, wheel }[kind] || (() => {}))(e);
    st.update = (dt) => { st.t += dt; if (st.t > (st.until || 0)) st.mood = st.t % 4 < 0.14 ? 'blink' : 'normal'; if (st.held &&
      Game.input.button !== 'left') drop();
      Scene.dark = Scene.lite ? 0 : Math.max(0, Scene.dark - dt * 2); Scene.grow = 1; Scene.stamp = ['town', st.ver, st.zoom.toFixed(2), !!st.held &&
        st.held.moved].join(); };
    st.over = (c) => { c.save(); B(168, 66, 944, 562, 0)(c); c.clip(); view(c); const h = st.held;
      sorted(p.town).forEach((o) => { if (h && h.moved && h.o === o) return; put(c, o);
      if (o === st.sel) { const i = P.item(o.k, 0), k = deep(o.y); c.strokeStyle = '#fff'; c.lineWidth = 4; c.setLineDash([10, 8]); B(o.x - (i.w * k) / 2 + 8,
        o.y - (i.h - i.foot) * k + 8, i.w * k - 16, i.h * k - 14, 10)(c);
        c.stroke(); c.setLineDash([]); } }); c.restore(); };
    const tray = (c) => { const list = kinds(), n = Math.max(3, list.length), w = n * 94 + 40; U.put(c, ['tray', w].join(), w + 60, 160, 640, TRAY[0] + 48, 1,
      (d) => U.card(d, -w / 2, -48, w, 96, 'cream', 20));
      if (!list.length) U.text(c, W.empty, 640, TRAY[0] + 58, 27); list.forEach((k, i) => { const x = slotX(i, list.length); P.icon(c, k, x - 4, TRAY[0] + 50,
        76);
        U.put(c, 'cnt' + p.bag[k], 60, 60, x + 32, TRAY[0] + 20, 1, (d) => { V.piece(d, V.disc(0, 0, 18), '#e2604a', 3); U.text(d, String(p.bag[k]), 0, 9, 25,
          '#fff'); }); }); };
    const menu = (c) => { const m = st.menu, on = rowAt(Game.input.tip); U.card(c, m.x, m.y, MW, MENU.length * LINE + 20, 'cream', 14); MENU.forEach((k,
      i) => { const y = m.y + 10 + i * LINE;
      if (i === on) { c.fillStyle = '#ffd27a'; B(m.x + 8, y, MW - 16, LINE, 10)(c); c.fill(); } V.piece(c, V.disc(m.x + 36, y + 30, 13), ['#ffb03a',
        '#7cc8ff', '#ff7a5a'][i], 2);
      U.text(c, W.menu[k], m.x + 66, y + 41, 30, PL, 'left'); }); };
    st.draw = (c, still) => { if (still) return; const h = st.held; if (h && h.moved) { c.save(); B(168, 66, 944, 562, 0)(c); c.clip();
      if (!h.out) { c.save(); view(c); put(c, h.o, true); c.restore(); }
      else P.icon(c, h.o.k, h.free.x, h.free.y - 40, 90); c.restore(); }
    tray(c); if (st.menu) menu(c); if (st.note && st.t - st.note.at < 2) U.putSign(c, 640, TRAY[0] - 12, 'up', st.note.t, '');
    st.bursts = st.bursts.filter((b) => { const a = (st.t - b.at) / 0.8; if (a < 1) Art.paperGuide.burst(c, b.x, b.y, 40, a); return a < 1; });
    if (two()) { const who = Game.players.who(); [[330, `${Game.text.duo.who(who.mouse, Game.text.mouse)}: ${W.duo.mouse}`, '#ffd86a'], [560, W.duo.keys,
      '#9adcf4']].forEach(([x, t, k], i) => U.put(c, 'towntag' + t, 520, 70,
      i ? 850 : x, 96, 1, (d) => { const s = i ? `${Game.text.duo.who(who.keys, Game.text.keys)}: ${t}` : t, w = Math.min(500, U.width(d, s, 24) + 28);
        V.piece(d, B(-w / 2, -22, w, 44, 12), k, 5); U.text(d, s, 0, 9, 24); })); } };
    st.count = (ui) => { ui.querySelector('.say').textContent = st.goal; }; st.bot = () => null; return st;
  };
  P.add(5, { set: 'sptown', look: () => {}, icon: () => {}, finale: start }, {}, { can: '' });
  S.html.town = () => `${S.bar('post', 'map', W.post)}
    <div class="hang card goal"><span class="say"></span></div><div class="postrow">${S.btn('post', W.next, '', 'go')}${S.btn('stamps', W.book)}${
    S.btn('enough', W.enough, '', 'nav')}</div>`;
})();
