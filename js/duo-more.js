// งานของคนแป้นในวิธีเล่นซ้ำ: gear ให้ช่างถือของ place เลือกตะกร้า ship เลื่อนรถแล้วส่ง spin หมุนชิ้นกระดาษ quack ให้เป็ดรอ drive ขับรถ
// ช่องของงานดูหัวไฟล์ js/duo.js
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, D = Art.paperProps, V = Art.view, C = Game.config, T = Game.text, Duo = Game.duo,
    { LR, ALL, BLUE, held, space } = Duo.kit, acts = () => Game.stage.acts, tell = () => { const h = Game.hint.state(); return h.trail || h.demo; };

  // ขบวนช่าง: เลือกของให้คนแรกที่ยังไม่ได้ถือ ทำพร้อมคนเมาส์ได้ ไม่ให้ก็เดินขบวนได้
  Duo.jobs.gear = (st) => { let at = 0; const who = () => (st.phase === 'play' ? st.made.findIndex((m) => !m.tool) : -1), n = D.hold.length - 1,
    X = (i) => Math.max(400, Math.min(900, st.own.slot(i) + 60)), Y = 456; return { word: T.duo.gear, keys: [...LR, 'Space'], ok: () => true,
    hot: () => (who() < 0 ? [] : [...LR, 'Space']), begin: () => { at = 0; },
    key: (code) => { const i = who(); if (i < 0) return; Game.hint.touch(); if (code === LR[0]) at = (at + n - 1) % n; if (code === LR[1]) at = (at + 1) % n;
      if (code === 'Space') { st.made[i].tool = at + 1; at = (at + 1) % n; } },
    at: () => (who() < 0 ? [232, 400, 96] : [X(who()) - 166, Y, 86]),
    front: (c) => { const i = who(); if (i < 0) return; U.put(c, 'tray' + at, 320, 130, X(i), Y, 1, (d) => { U.card(d, -131, -38, 262, 76, 'nav', 14);
      for (let k = 0; k < n; k++) { if (k === at) { d.fillStyle = '#bfeaff'; V.box2(-125 + k * 63, -32, 62, 64, 10)(d); d.fill(); } d.save();
        d.translate(-95 + k * 63, 6); d.scale(0.6, 0.6); D.hold[k + 1](d); d.restore(); } }); const x = st.own.slot(i); c.strokeStyle = BLUE; c.lineWidth = 7;
      V.disc(x, 602, 46, 12)(c); c.stroke(); },
    bot: () => (who() < 0 ? null : [{ do: 'key', key: 'Space' }]) }; };

  // จำว่าอยู่ใบไหน: ผลัดกันคนละผล ตาคนแป้นผลไม้อยู่กับวับ เลือกตะกร้าแล้ววาง
  Duo.jobs.place = (st) => { let at = 0; const bins = () => st.kit.bins, t = () => st.targets[st.next], Y = 372,
    turn = () => st.phase === 'play' && !st.held && !!t() && st.targets.filter((o) => o.done).length % 2 === 1,
      want = () => bins().findIndex((b) => b.need === t().need);
  return { word: T.duo.place, keys: [...LR, 'Space'], turn, ok: () => !turn(), begin: () => { at = 0; },
    hot: () => (!turn() ? [] : !tell() ? [...LR, 'Space'] : want() === at ? ['Space'] : [LR[+(want() > at)]]),
    tick: () => { st.wing = turn() ? t() : null; },
    key: (code) => { if (!turn()) return; const n = bins().length; Game.hint.touch(); if (code === LR[0]) at = (at + n - 1) % n; if (code === LR[1])
      at = (at + 1) % n; if (code !== 'Space') return; const e = t(), b = bins()[at]; if (b.need !== e.need) { b.no = st.t; st.miss(e); return; }
      Object.assign(e, { drop: [b.px, Y], bin: b, x: b.px, y: b.y - 40 }); b.open = st.t; st.hit(e); },
    at: () => (turn() ? [bins()[at].px + 62, Y - 34, 92] : null),
    back: (c) => { if (!turn()) return; const b = bins()[at], r = 99 + Math.sin(st.t * 6) * 2; c.strokeStyle = BLUE; c.lineWidth = 9;
      V.box2(b.px - r, b.y - 112, r * 2, 194, 24)(c); c.stroke(); Game.drag.fruit(c, t().need, b.px, Y, t().s * 1.1);
      U.put(c, 'mine', 260, 70, b.px + 62, Y - 128, 1, (d) => { d.lineWidth = 8; d.lineJoin = 'round'; d.strokeStyle = '#2a1f58'; d.font = `700 30px ${U.FONT}`;
        d.textAlign = 'center'; d.strokeText(T.duo.keysTurn, 0, 10); U.text(d, T.duo.keysTurn, 0, 10, 30, '#bfeaff'); }); },
    bot: () => (turn() ? [{ do: 'key', key: want() === at ? 'Space' : LR[+(want() > at)] }] : null) }; };

  // ใบสั่งอยู่กับวับ: เลื่อนรถมารับทีละผล ครบแล้วกดส่ง
  Duo.jobs.ship = (st) => { const j = Duo.jobs.haul(st), full = () => st.phase === 'play' && st.next < 0; return { ...j, word: T.duo.ship, keys: [...LR,
    'Space'],
    hot: () => (full() ? ['Space'] : j.hot()), key: (code) => { if (code !== 'Space' || st.phase !== 'play') return; if (full()) st.finish(); else j.nag(); },
    front: (c) => { if (full()) Duo.cap(c, 'Space', st.cart.x, st.cart.y - 132, st.t); else j.front(c); },
    bot: () => (full() ? [{ do: 'key', key: 'Space' }] : j.bot()) }; };

  // หมุนชิ้นที่เพื่อนอุ้มให้ตั้งตรง หรือชิ้นที่วางรออยู่ในช่องแล้ว
  Duo.jobs.spin = (st) => { const t = () => st.held || st.targets.find((o) => o.wait && !o.done), off = (e) => (((e.turns || 0) % 4) + 4) % 4,
    dir = () => LR[+(off(t()) > 2)]; return { word: T.duo.spin, keys: LR, ok: (e) => !off(e), hot: () => (t() && off(t()) ? tell() ? [dir()] : LR : []),
    key: (code) => { const e = t(); if (!e || !LR.includes(code)) return; Game.hint.touch(); e.turns = (e.turns || 0) + (code === LR[1] ? 1 : -1); },
    at: () => { const e = t(), p = e && (e === st.held ? { x: Game.input.tip.x + acts().drag.grab.x, y: Game.input.tip.y + acts().drag.grab.y } : e);
      return p ? [Math.max(214, p.x - st.kit.w * 0.5 - 62), p.y, 88] : [924, 540, 104]; },
    front: (c) => { const e = t(); if (!e || !off(e)) return; const p = e === st.held ? { x: Game.input.tip.x + acts().drag.grab.x, y: Game.input.tip.y
      + acts().drag.grab.y } : e; Duo.cap(c, dir(), p.x, p.y - Math.max(st.kit.w, st.kit.h) * 0.5 - 40, st.t); },
    bot: () => { const e = t(); return e && off(e) ? [{ do: 'key', key: dir() }] : null; } }; };

  // กด Space ค้าง เป็ดที่อยู่ข้างทางรอก่อน ตัวที่ข้ามอยู่เดินให้พ้นก่อนแล้วจึงรอ
  Duo.jobs.quack = (st) => space(st, (on) => { const t = () => st.targets[st.next], q = () => t() && t().ducks, y = () => q().back + (q().front - q().back)
    * t().walk; return { word: T.duo.quack, ok: (e) => !e.ducks || on(), hot: () => (q() && !on() ? ['Space'] : []),
    at: () => (q() ? [q().x - 62, y() - 74, 88] : null), front: (c) => { if (q() && !on()) Duo.cap(c, 'Space', q().x + 26, q().back - 96, st.t); },
    bot: () => (q() && !on() ? [{ do: 'free' }, { do: 'hold', key: 'Space' }] : null) }; });

  // เพื่อนวาด เราขับ: กดลูกศรไปทางที่ทางพาไป ทางเฉียงรับทั้งสองปุ่ม
  Duo.jobs.drive = (st) => { const WAY = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }, step = Game.drag.STEP,
    R = () => st.kit.road, rest = () => (R().length - 1) * step - st.cart.d, on = (d) => acts().road.on(R(), d),
    dot = (k) => { const a = on(st.cart.d), b = on(st.cart.d + 24), m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return ((b[0] - a[0]) * WAY[k][0]
      + (b[1] - a[1]) * WAY[k][1]) / m; }, best = () => ALL.slice().sort((a, b) => dot(b) - dot(a))[0], can = () => rest() > step; return {
    word: T.duo.drive, keys: ALL, ok: () => !st.kit.full || rest() <= step, hot: () => (can() ? [best()] : []),
    tick: (dt) => { if (st.phase !== 'play' || !can() || !ALL.some((k) => held(k) && dot(k) > 0.38)) return; Game.hint.busy();
      st.cart.d = Math.min(st.cart.d + C.duo.drive * dt, (R().length - 1) * step); },
    at: () => { const b = acts().road.body(st); return [b.x - 4, b.y - 78, 82]; },
    front: (c) => { const b = acts().road.body(st); if (can() && !ALL.some((k) => held(k) && dot(k) > 0.38)) Duo.cap(c, best(), b.x + 74, b.y - 70, st.t); },
    bot: () => (can() && st.kit.full ? [{ do: 'tap', key: best(), ms: 110 }] : null) }; };
})();
