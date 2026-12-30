// วิธีเล่นซ้ำของด่าน 5 ครึ่งแรก (z1 z2): meet ประชุมตามใบนัด, pairs จับคู่หมวก, seek หาของในที่มืด, join ต่อหน้าต่างเป็นภาพ
// ช่องของกติกาดูหัวไฟล์ js/panes.js  ช่องของแผนดูหัวไฟล์ js/rounds.js  ค่าอยู่ใน config.zones  Pane.ways ให้ js/stages/s5.js หยิบไปใส่ใน ways
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, V = Art.view, U = Art.board, C = Game.config, T = Game.text, Hint = Game.hint, Z = C.zones,
    Scene = Game.scene, Pane = Game.panes, R = Pane.rules, G = Game.rounds, { two } = Game.drag, { of, go, btn, cry } = Pane.kit;
  const APPS = [0, 1, 2, 3], own = { bare: true, kinds: 1, look: () => 0 }, pick = (rnd, a, b) => Math.round(a + rnd() * (b - a)), HATS = Object.keys(D.HATS);
  Pane.ways = {}; Pane.own = own; Pane.pick = pick;
  // สุ่มจนห่างจากที่วางไปแล้วทุกอันอย่างน้อย gap
  Pane.apart = (n, make, gap) => { const out = []; for (let i = 0; i < n; i++) { let best = null, far = -1; for (let k = 0; k < 200 && far < (gap || 50);
    k++) { const t = make(i, k),
    d = Math.min(999, ...out.map((o) => Math.hypot(o.x - t.x, o.y - t.y))); if (d > far) { far = d; best = t; } } out.push(best); } return out; };
  // จุดบนหน้าต่าง W ที่ไม่มีบานอื่นทับ คลิกแล้วขึ้นมาอยู่หน้าสุด
  const peep = (st, W) => { const [x, y, w, h] = Pane.rect(st, W); for (let j = 1; j < 10; j++) for (let i = 1; i < 12;
    i++) { const p = [x + (w * i) / 12, y + (h * j) / 10],
    q = Pane.hit(st, ...p); if (q && q.W === W && /body|bar/.test(q.part)) return { part: 'body', W, x: p[0], y: p[1], r: 30, word: T.pane.raise };
      } return null; };
  // ปุ่มที่ i ของหน้าต่าง ถ้ามีบานอื่นบังอยู่ให้เรียกขึ้นมาก่อน
  const press = (st, W, i, word) => { const b = btn(st, W, i, word), q = Pane.hit(st, b.x, b.y); return q && q.W === W ? b : peep(st, W) || b; };
  // จับแถบบนของ W ตรงที่ไม่โดนบัง โดนบังหมดให้ลากบานที่บังออกก่อน  คืน [หน้าต่างที่จับ, x, y]
  const grab = (st, W, deep) => { const [x, y, w] = Pane.rect(st, W), b = 25 * W.k; let over = null; for (const u of [0.45, 0.25, 0.6, 0.1, 0.75, 0.9]) {
    const p = [x + (w - 132 * W.k) * u, y + b], q = Pane.hit(st, ...p); if (p[0] < 196 || p[0] > 1084) continue; if (q && q.W === W) return [W, ...p];
      over = over || (q && q.W); }
  return over && (deep || 0) < 6 ? grab(st, over, (deep || 0) + 1) : [W, x + 60, y + b]; };
  const haul = (st, W, x, y, to, more) => ({ part: 'bar', W, x, y, r: 26, word: T.pane.bar, how: 'hold', side: y > 220 ? 'up' : 'down', secret: true,
    path: [[x, y], [(x + to[0]) / 2, (y + to[1]) / 2 - 14], to], ...more });
  Object.assign(Pane.kit, { peep, press, grab, haul });

  // ---- z1 ตามใบสั่ง: ทุกห้องในใบนัดต้องเปิดและทักครบก่อน จึงเลิกประชุมแล้วปิดได้  ห้องนอกใบว่างเปล่า ต้องปิดด้วย
  const named = (st) => st.order.map((k) => st.targets[k]), shown = (st) => st.kit.wins.some((W) => !W.gone);
  R.meet = {
    on: (st, e) => { const W = e.W, kit = st.kit, t = W && of(st, W); if (e.do === 'icon') { if (t.done || t.shut) return null;
      if (!Pane.up(W)) { const back = W.min;
      W.gone = W.min = false; Pane.front(st, W); if (t.extra) return back ? null : 'miss'; t.step = t.step || 1; Hint.hit(); } Pane.front(st, W);
        if (!t.extra) go(st, t); return null; }
    if (e.do === 'owl') { e.o.wave = st.t; if (t.step === 1) { t.step = 2; Hint.hit(); if (!kit.met && named(st).every((o) => o.step === 2)) { kit.met = true;
      named(st).forEach((o) => { o.W.owls[0].wave = st.t + 0.01; }); } } return null; }
    if (e.do === 'close') { if (t.extra) { Hint.hit(); return kit.last && !shown(st) ? kit.last : null; } if (!kit.met) { t.step = 0; return 'miss';
      } t.shut = t.ic.done = true;
      if (named(st).some((o) => !o.shut) || !shown(st)) return t; kit.last = t; return null; } // ยังเหลือห้องนอกใบเปิดอยู่
    return /body|bar|move/.test(e.do) ? null : 'miss'; },
    focus: (st) => { const all = named(st), up = (o) => Pane.up(o.W), ex = st.targets.find((o) => o.extra && up(o));
      if (ex) return press(st, ex.W, 2, T.pane.close);
      const icon = (o) => ({ part: 'icon', W: o.W, x: o.ic.x, y: o.ic.y, r: 46, word: T.pane.open, side: 'left', secret: true }), top = Pane.top(st); let t;
      if (st.kit.met) { if (top) { const u = of(st, top); if (!u.extra) go(st, u); return press(st, top, 2, T.pane.close);
        } t = st.targets.find((o) => !o.W.gone); return t && icon(t); }
      t = all.find((o) => o.step === 1 && up(o)); if (t) { const o = t.W.owls[0], p = Pane.owlAt(st, t.W, o), y = p.y - o.size * 0.42, q = Pane.hit(st, p.x, y);
        return q && q.W === t.W ? { part: 'owl', W: t.W, x: p.x, y, r: o.size * 0.44, word: T.pane.hi } : peep(st, t.W); }
      t = all.find((o) => !o.step) || all.find((o) => o.step === 1); return t && icon(t); },
    front: (c, st) => named(st).forEach((t) => { const o = t.W.owls[0]; if (!o.wave || !Pane.up(t.W)) return; const p = Pane.owlAt(st, t.W, o);
      cry(c, st, p.x, p.y - o.size * 0.95, o.wave); })
  };
  Pane.ways.meet = { ...own, duo: 'notice', any: true, page: { title: T.slip.s5z1, on: (t) => t.step === 2 || t.done, row: (c, t) => { c.scale(0.4, 0.4);
    D.appIcon(D.ROOM[t.need].bar, D.ROOM[t.need].art)(c); } },
    layout: ({ len, size }, rnd) => { const apps = G.shuffle(APPS, rnd), rows = G.shuffle(APPS, rnd), at = Pane.apart(4, () => ({ x: pick(rnd, 362, 640),
      y: pick(rnd, 136, 336) }), 74);
      const list = apps.map((app, i) => { const { x, y } = at[i], extra = i >= len, ic = { x: 1036, y: 176 + rows[i] * 112 }, W = (ic.W = Pane.win({ app,
        k: size / 100, x, y,
        w: pick(rnd, 310, 330), h: pick(rnd, 236, 254), gone: true, from: [ic.x, ic.y], owls: extra ? [] : [{ x: pick(rnd, -70, 70), size: 140 }] }));
      return { s: 84, need: app, ask: [x, y].join(), x: ic.x, y: ic.y, W, ic, extra, step: 0 }; });
      return { list, order: list.map((_, i) => i).filter((i) => i < len), kit: { rule: 'meet', wins: list.map((t) => t.W), icons: list.map((t) => t.ic) } };
        } };

  // ---- z1 จำลำดับ: เปิดได้ทีละห้อง เปิดสองห้องติดกันแล้วหมวกเหมือนกัน = ได้คู่  kit.icons = ประตู { n, hat, W, seen, done }
  Pane.door = (st, q) => { const kit = st.kit, W = q.W; if (q.done || Pane.top(st)) return; W.gone = false; q.seen = true; kit.opens++; const a = kit.last;
    kit.pair = a && a !== q && a.hat === q.hat ? [a, q] : null; kit.last = q; if (kit.pair) W.owls[0].wave = st.t + 0.25; Hint.hit(); };
  R.pairs = {
    on: (st, e) => { const W = e.W, kit = st.kit; if (e.do === 'icon') { const up = Pane.top(st); if (e.it.done || up === W) return null;
      if (up) { up.no = st.t; return 'miss'; }
      Pane.door(st, e.it); return null; } if (e.do === 'owl') e.o.wave = st.t;
    if (e.do !== 'close') return null; Hint.hit(); if (!kit.pair) return null; const q = kit.pair[1]; kit.pair.forEach((o) => { o.done = true; });
      kit.pair = kit.last = null;
    const t = st.targets.find((o) => o.need === q.hat); t.x = q.x; t.y = q.y; return t; },
    focus: (st) => { const { icons, last } = st.kit, up = Pane.top(st); if (up) return btn(st, up, 2, T.pane.close);
      const q = (last && icons.find((o) => o !== last && !o.done
      && o.hat === last.hat)) || icons.find((o) => !o.done); return q && { part: 'icon', W: q.W, x: q.x, y: q.y, r: 50, word: T.pane.open,
        side: q.x < 640 ? 'right' : 'left', secret: true }; },
    icon: (c, st, q, s) => { const on = Pane.up(q.W), show = q.done || (q.seen && st.t < (st.kit.peek || 0));
      U.put(c, ['rdoor', q.n, on, !!q.done].join(), 130, 130, q.x, q.y, s + 0.08,
      D.roomDoor(q.n, on, q.done)); if (show) U.put(c, 'rhat' + q.hat, 130, 110, q.x + 30, q.y - 40, 0.62, (d) => { d.translate(0, 30); D.HATS[q.hat](d); }); },
    front: (c, st) => { const W = Pane.top(st), o = W && W.owls[0]; if (!o || W.v < 1) return; const p = Pane.owlAt(st, W, o);
      if (st.kit.pair) cry(c, st, p.x, p.y - o.size * 1.12, o.wave); }
  };
  const DOORS = { 2: [[270, 200], [270, 370], [1010, 200], [1010, 370]], 3: [[270, 164], [270, 276], [270, 388], [1010, 164], [1010, 276], [1010, 388]] };
  Pane.ways.pairs = { ...own, duo: 'door', plan: (st) => { const cfg = Z.s5z1.memo; let was = true;
    const off = () => st.t < (st.kit.peek || 0) || !st.kit.icons.some((q) => q.seen); return { count: cfg.pairs.length, secret: true,
    make: (n, rnd) => { const m = cfg.pairs[n], hats = G.shuffle(HATS, rnd).slice(0, m), deck = G.shuffle([...hats, ...hats], rnd), x = pick(rnd, 370, 500),
      y = pick(rnd, 128, 168);
      const icons = deck.map((hat, i) => { const [a, b] = DOORS[m][i], W = Pane.win({ app: APPS[(i + st.set) % 4], name: T.pane.room(i + 1),
        k: cfg.size[G.level(st.id)] / 100, x: x + (i % 3) * 14, y,
        w: 400, h: 340, off: [0, 1], gone: true, from: [a, b], owls: [{ x: pick(rnd, -60, 60), size: 200, hat }] }); return { n: i + 1, x: a, y: b, hat, W };
          });
      return { list: hats.map((h) => { const q = icons.find((o) => o.hat === h); return { s: 84, need: h, ask: icons.map((o) => o.hat).join(), x: q.x,
        y: q.y }; }),
        kit: { rule: 'pairs', wins: icons.map((q) => q.W), icons, opens: 0 } }; },
    look: () => { if (st.phase === 'play') st.kit.peek = st.t + cfg.show; }, // เห็นหมวกของห้องที่เคยเปิดแล้ว
    tick: () => { if (off() !== was) { was = off(); st.fresh = true; } }, // ปุ่มดูอีกครั้งกดได้หรือไม่ได้
    low: () => (st.phase !== 'play' ? null : { say: T.pane.seen, look: T.look, off: off() }) }; } };

  // ---- z2 หาในที่มืด: ของซ่อนหลังหน้าต่าง แสงตามวิบ (สองคนวับถือไฟฉาย)
  const under = (st, t) => { const q = Pane.hit(st, t.x, t.y); return (q && q.W) || null; };
  R.seek = {
    on: (st, e) => { const W = e.W; if (e.do === 'none') return st.targets.find((t) => !t.done && Math.hypot(t.x - e.x,
      t.y - e.y) < 46 && st.free(t)) || 'miss'; if (e.do === 'dead') return null;
      if (e.do !== 'move' || !e.moved) { W.glow = st.t; return 'miss'; } if (st.targets.some((t) => !t.done && !under(st, t))) Hint.hit(); return null; },
    focus: (st, t) => { const W = under(st, t); if (!W) return { x: t.x, y: t.y, r: 40, word: T.pane.take, secret: true, keep: true };
      const [o, x, y] = grab(st, W), L = t.x - o.w - 60, K = t.x + 60,
      [a, , w] = Pane.AREA, ok = (v) => v > a - o.w + 160 && v < a + w - 160, far = (v) => Math.abs(v - o.x),
      to = [L, K].sort((m, n) => (ok(n) && far(n) > 40) - (ok(m) && far(m) > 40) || far(m) - far(n))[0]; // ห้ามชี้ให้ลากไปที่เดิม
    return haul(st, o, x, y, [x + to - o.x, y], { keep: true }); },
    back: (c, st) => st.targets.forEach((t) => { if (!t.done) U.put(c, 'lost' + t.need, 110, 110, t.x, t.y, 1, D.lost[t.need]); })
  };
  const CELL = [[330, 236], [640, 236], [950, 236], [440, 440], [840, 440]];
  Pane.ways.seek = { ...own, plan: (st, def) => { const cfg = { ...C.ways.dark, ...Z.s5z2.dark }, lv = () => G.level(st.id), tip = () => Game.input.tip;
    const beam = () => ({ x: tip().x, y: tip().y, r: cfg.light[lv()] }), list = (c) => U.put(c, ['find', st.id, st.n, st.targets.map((t) => +t.done)].join(),
      380, 130, 336, 556, 1, (d) => {
      const n = st.targets.length, w = 74 + n * 78; d.translate(-150, 0); U.card(d, 0, -44, w, 88, 'cream', 16);
        U.text(d, T.pane.find, 38, 10, 28, '#a8583c'); st.targets.forEach((t, i) => {
        d.save(); d.translate(104 + i * 78, 0); d.save(); if (t.done) d.globalAlpha = 0.35; D.lost[t.need](d); d.restore();
          if (t.done) { V.piece(d, V.disc(20, 18, 15), '#3fa563', 3);
          Art.paper.line(d, [[13, 18], [18, 24], [27, 12]], 5, '#fff'); } d.restore(); }); });
    const base = G.ways.dark(st, def, { beam, above: list });
    return { ...base, count: cfg.lens.length, make: (n, rnd) => { const at = G.shuffle(CELL, rnd).slice(0, cfg.wins[n]),
      kinds = G.shuffle(Object.keys(D.lost), rnd), apps = G.shuffle(APPS, rnd);
      const wins = at.map(([x, y], i) => { const w = pick(rnd, 290, 330), h = pick(rnd, 206, 226);
        return Pane.win({ app: apps[i % 4], k: cfg.size[lv()] / 100, w, h, off: [0, 1, 2],
        x: Math.max(190, Math.min(1090 - w, x - w / 2 + pick(rnd, -26, 26))), y: Math.round(y - h / 2 + pick(rnd, -8, 8)) }); });
      return { list: kinds.slice(0, cfg.lens[n]).map((need, i) => { const W = wins[i]; return { s: 64, need, ask: W.app,
        x: Math.round(W.x + W.w * (0.32 + rnd() * 0.36)), y: Math.round(W.y + 116
        + rnd() * 34) }; }), kit: { rule: 'seek', wins: G.shuffle(wins, rnd) } }; },
    tick: (dt) => { base.tick(dt); Pane.calm(st); st.targets.forEach((t) => { if (!t.done && under(st, t)) t.seen = 0; }); },
    over: (c) => Pane.base(c, st) }; } }; // ยังโดนบังอยู่ ไม่มีแสงค้าง

  // ---- z2 ต่อเป็นภาพ: ลากหน้าต่างไปตรงที่ของมัน ใกล้พอแล้วดูดเข้าที่ สองคนรอวับกด Space (งาน glue)
  const VIEW = (rnd, set, n) => { const h = G.shuffle(HATS, rnd); return [(set + n) % 4, pick(rnd, 0, 2), h[0], h[1]]; };
  Pane.spec = VIEW;
  Pane.fix = (st, t) => { const W = t.W, a = st.kit.wins; [W.x, W.y] = W.home; a.unshift(a.splice(a.indexOf(W), 1)[0]); t.wait = false; W.still = true;
    W.d = null; };
  R.join = {
    may: (st, e) => !(e.W && e.W.still),
    on: (st, e) => { const W = e.W, t = W && of(st, W); if (!W) return 'miss'; if (e.do === 'dead') return null;
      if (e.do !== 'move' || !e.moved) { W.glow = st.t; return 'miss'; }
      t.wait = Math.hypot(W.x - W.home[0], W.y - W.home[1]) < C.pane.snap; if (!t.wait) return null; Hint.hit(); if (two()) return null; Pane.fix(st, t);
        return t; },
    focus: (st) => { const W = st.kit.wins.slice().reverse().find((o) => !o.still && !of(st, o).wait); if (!W) return null; go(st, of(st, W));
      const [o, x, y] = grab(st, W);
      return haul(st, o, x, y, [x + o.home[0] - o.x, y + o.home[1] - o.y]); },
    tick: (st) => { const t = !two() && st.targets.find((o) => o.wait && !o.done); if (!t) return []; Pane.fix(st, t); return [t]; }, // เพื่อนลุกไปก่อนกด
    back: (c, st) => { const p = st.kit.pic, k = st.kit.wins[0].k; c.save(); c.setLineDash([16, 12]); c.lineWidth = 6; c.strokeStyle = '#ffe07a';
      c.fillStyle = 'rgba(28,16,70,.45)';
      V.box2(p.x - 7, p.y - 7, p.w + 14, p.h + 14, 18)(c); c.fill(); c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(255,224,122,.5)';
        st.targets.forEach((t) => { c.strokeRect(t.W.home[0],
        t.W.home[1], t.W.w, t.W.h); }); c.restore(); return k; },
    front: (c, st) => { Pane.whole(c, st, st.kit.pic); }
  };
  Pane.ways.join = { ...own, duo: 'glue', plan: (st) => { const cfg = Z.s5z2.pic; return { count: cfg.cols.length, secret: true, clear: cfg.clear,
    end: cfg.clear, low: Pane.title = () => (st.phase === 'clear'
    || st.phase === 'end' ? { say: T.pane.views[st.kit.pic.spec[0]] + '!', big: true } : null),
  make: (n, rnd) => { const m = cfg.cols[n], w = m > 2 ? 212 : 262, h = 204, spec = VIEW(rnd, st.set, n), pic = { spec, w: w * m, h: h * 2,
    x: 640 - (w * m) / 2, y: 116 }, k = cfg.size[G.level(st.id)] / 100,
    apps = G.shuffle(APPS, rnd), homes = G.shuffle([...Array(m * 2).keys()], rnd).map((i) => [pic.x + (i % m) * w, pic.y + Math.floor(i / m) * h]);
  const at = Pane.apart(m * 2, (i) => { let p; do { p = { x: pick(rnd, 188, 1092 - w), y: pick(rnd, 122, 596 - h) };
    } while (Math.hypot(p.x - homes[i][0], p.y - homes[i][1]) < 130); return p; }, 90);
  const list = at.map((p, i) => ({ s: 44, need: homes[i].join(), ask: spec.join(), x: p.x + 60, y: p.y + 24, W: Pane.win({ app: apps[i % 4], k, ...p, w, h,
    off: [0, 1, 2], home: homes[i], pic }) }));
  return { list, kit: { rule: 'join', wins: list.map((t) => t.W), pic } }; } }; } };
})();
