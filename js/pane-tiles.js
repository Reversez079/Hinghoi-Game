// วิธีเล่นซ้ำของด่าน 5 ครึ่งหลัง (z3 z4): count ยืดห้องให้พอดีจำนวนฮูก, tile ดึงขอบต่อกระเบื้องเป็นภาพ, recall จำว่าฮูกอยู่ห้องไหน,
// roam ฮูกย้ายห้อง  ช่องของกติกาดูหัวไฟล์ js/panes.js ครึ่งแรกอยู่ js/pane-again.js
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, V = Art.view, U = Art.board, C = Game.config, T = Game.text, Hint = Game.hint, Z = C.zones,
    Scene = Game.scene, Pane = Game.panes, R = Pane.rules, G = Game.rounds, { two } = Game.drag, { go, soft, cry, swap, hopping } = Pane.kit, { own, pick,
      ways } = Pane;
  const edge = (st, W, dir, to, more) => { const p = Pane.edge(st, W, dir); return { part: 'edge', dir, W, ...p, r: Math.max(20, W.grip / 2 + 6),
    word: T.pane[dir], how: 'hold',
    side: dir === 's' ? 'up' : 'right', path: [[p.x, p.y], [p.x + (/e/.test(dir) ? to[0] - W.w : 0), p.y + (/s/.test(dir) ? to[1] - W.h : 0)]], ...more }; };

  // ---- z3 ตามใบสั่ง: รอยเท้าบนพื้นหนึ่งคู่ = ที่ของฮูกหนึ่งตัว  t.need = กี่ตัว
  const CW = 92, CH = 84, cols = (W) => Math.floor((W.w - 40) / CW), rows = (W) => Math.floor((W.h - 62) / CH), full = (t) => cols(t.W) * rows(t.W) === t.need;
  const wide = (n) => n * CW + 40, tall = (m) => m * CH + 62, MOST = [6, 4];
  const foot = (W, i) => { const n = cols(W); return { x: W.x + 20 + ((i % n) + 0.5) * CW, y: W.y + 46 + (Math.floor(i / n) + 1) * CH }; };
  const queue = (i) => ({ x: 206 + (i % 4) * 52, y: 440 + Math.floor(i / 4) * 68 });
  R.count = {
    sync: (st, t) => swap(st, [t.W]),
    on: (st, e) => { const t = st.cur, W = e.W; if (e.do === 'size' && e.moved) { if (full(t)) { W.w = wide(cols(W)); W.h = tall(rows(W)); W.still = true;
      Hint.hit(); } else W.told = st.t;
      return null; } if (e.do === 'dead') return null; W.rim = st.t; return 'miss'; },
    may: (st, e) => !(e.W && e.W.still) && !(st.cur && st.cur.go),
    // ทางที่ยืดน้อยที่สุดที่ได้จำนวนพอดี
    focus: (st, t) => { const W = t.W; if (full(t)) return null; let best = null, far = 1e9; for (let n = 1; n <= MOST[0]; n++) { const m = t.need / n;
      if (m > MOST[1] || m % 1) continue;
      const d = Math.abs(wide(n) - W.w) + Math.abs(tall(m) - W.h); if (d < far) { far = d; best = [wide(n) + 12, tall(m) + 12];
        } } return edge(st, W, 'se', best); },
    tick: (st, dt) => { const t = st.cur, W = t && t.W; if (!t || t.done || st.grip || !full(t) || !Pane.walk(st, t, dt, true)) return [];
      W.owls = Array.from({ length: t.need }, (_, i) => {
      const p = foot(W, i); return { x: p.x - W.x - W.w / 2, y: p.y - W.y - W.h + 24, size: 82 }; }); return [t]; },
    front: (c, st) => { const t = st.cur, W = t && t.W; if (!t || t.done || W.v < 0.9) return; const n = cols(W) * rows(W), ok = full(t), u = soft(t.go || 0);
      if (!t.go) for (let i = 0; i < n; i++) { const p = foot(W, i); U.put(c, 'feet', 70, 40, p.x, p.y, 1, D.feet); }
      if (!st.turn()) for (let i = 0; i < t.need; i++) { const a = queue(i), b = foot(W, i);
        if (t.go && ok) Pane.owl(c, st, a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u
        - Math.sin(u * 3.14) * 40, 72 + 10 * u, 'awake'); else Pane.owl(c, st, a.x, a.y, 72, 'awake', 0, ok ? hopping(st, i) : 0); }
      if (W.told && st.t - W.told < 2.6 && !ok && !st.grip) U.put(c, 'told' + n, 300, 90, W.x + W.w / 2, W.y + W.h - 34, 1, (d) => { U.card(d, -96, -30, 192,
        60, 'cream', 14);
        U.text(d, T.pane.room4(n), 0, 11, 30); }); }
  };
  ways.count = { ...own, page: { title: T.slip.s5z3, w: 194, row: (c, t) => U.text(c, T.pane.heads(t.need), 28, 12, 34) },
    layout: ({ len, size }, rnd, n) => { const apps = G.shuffle([0, 1, 2, 3], rnd), many = G.shuffle(Z.s5z3.order.heads[n], rnd).slice(0, len), k = size / 100;
      const at = Pane.apart(len, (i) => { const left = pick(rnd, 414, 456), y = pick(rnd, 128, 146), w = 226 + pick(rnd, 0, 110), h = pick(rnd, 178, 226);
        return { left, top: y, w, h, x: left + w, y: y + h }; }), list = at.map((p, i) => { const W = Pane.win({ app: apps[i], k, x: p.left, y: p.top,
          w: p.w, h: p.h, grip: 40, only: 'se', fix: true, plain: true, floor: true, off: [0, 1, 2], most: [wide(MOST[0]) + 40,
          tall(MOST[1]) + 40] });
      return { s: 44, need: many[i], ask: W.app, W, x: p.x, y: p.y }; });
      return { list, order: list.map((_, i) => i), kit: { rule: 'count', wins: [] } }; } };

  // ---- z3 ต่อเป็นภาพ: แต่ละบานอยู่มุมซ้ายบนถูกที่แล้ว ดึงขอบให้เต็มช่อง สองคนผลัดกัน (งาน grow)
  const flush = (W) => W.w === W.goal[0] && W.h === W.goal[1], want = (W) => (W.h !== W.goal[1] ? 's' : '') + (W.w !== W.goal[0] ? 'e' : '');
  Pane.snap = (W) => { ['w', 'h'].forEach((a, i) => { if (Math.abs(W[a] - W.goal[i]) <= C.pane.fit) W[a] = W.goal[i]; }); return flush(W); };
  Pane.flush = flush;
  R.tile = {
    may: (st, e) => !(e.W && e.W.still),
    on: (st, e) => { if (e.do === 'none') return 'miss'; const W = e.W; if (e.do === 'dead') return null; if (e.do !== 'size' || !e.moved) { W.rim = st.t;
      return 'miss'; }
      const was = want(W); Pane.snap(W); if (want(W) !== was) Hint.hit(); return null; },
    focus: (st) => { const todo = st.targets.filter((t) => !t.done && !flush(t.W)),
      t = todo.find((o) => o.W.w > o.W.goal[0] || o.W.h > o.W.goal[1]) || todo[0]; if (!t) return null;
      go(st, t); return edge(st, t.W, want(t.W), t.W.goal); },
    tick: (st) => { const t = !st.grip && st.targets.find((o) => !o.done && flush(o.W)); if (!t) return []; const a = st.kit.wins; t.W.still = true;
      a.unshift(a.splice(a.indexOf(t.W), 1)[0]);
      return [t]; },
    back: (c, st) => { const p = st.kit.pic; U.put(c, 'tray', 740, 540, p.x + p.w / 2, p.y + p.h / 2, 1, (d) => {
      V.piece(d, V.box2(-p.w / 2 - 14, -p.h / 2 - 12, p.w + 28, p.h + 24, 20), '#4a3678', 8); d.fillStyle = '#2a1c50';
        d.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); });
      c.save(); c.setLineDash([12, 10]); c.lineWidth = 4; c.strokeStyle = 'rgba(255,224,122,.75)';
        st.targets.forEach(({ W }) => { if (!flush(W)) c.strokeRect(W.x + 3, W.y + 3, W.goal[0] - 6,
        W.goal[1] - 6); }); c.restore(); },
    front: (c, st) => { Pane.whole(c, st, st.kit.pic); }
  };
  // ช่องของแต่ละแบบ เป็นสัดส่วน [x, y, กว้าง, สูง]
  const GRID = { 3: [[[0, 0, 0.5, 1], [0.5, 0, 0.5, 0.5], [0.5, 0.5, 0.5, 0.5]], [[0, 0, 0.5, 0.5], [0, 0.5, 0.5, 0.5], [0.5, 0, 0.5, 1]], [[0, 0, 1, 0.5],
    [0, 0.5, 0.5, 0.5],
    [0.5, 0.5, 0.5, 0.5]], [[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0, 0.5, 1, 0.5]]],
  4: [[[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0, 0.5, 0.5, 0.5], [0.5, 0.5, 0.5, 0.5]], [[0, 0, 0.4, 0.5], [0.4, 0, 0.6, 0.5], [0, 0.5, 0.6, 0.5], [0.6, 0.5,
    0.4, 0.5]],
    [[0, 0, 0.6, 0.5], [0.6, 0, 0.4, 0.5], [0, 0.5, 0.4, 0.5], [0.4, 0.5, 0.6, 0.5]]] };
  ways.tile = { ...own, duo: 'grow', plan: (st) => { const cfg = Z.s5z3.pic; return { count: cfg.tiles.length, clear: cfg.clear, end: cfg.clear,
    low: () => (/clear|end/.test(st.phase)
    ? { say: T.pane.views[st.kit.pic.spec[0]] + '!', big: true } : null),
  make: (n, rnd) => { const all = GRID[cfg.tiles[n]], cells = all[(st.set + n) % all.length], pic = { spec: Pane.spec(rnd, st.set + 2, n), x: 310, y: 118,
    w: 660, h: 460 }, apps = G.shuffle([0, 1, 2, 3], rnd),
    k = cfg.size[G.level(st.id)] / 100, turn = pick(rnd, 0, 2);
  // 0 ขอบข้าง 1 ขอบล่าง 2 มุม
  const list = cells.map(([a, b, u, v], i) => { const w = pic.w * u, h = pic.h * v, big = v === 1 || u === 1, how = n ? (i + turn) % 3 : big ? +(v === 1) : 0,
    sw = how === 1 ? w : pick(rnd, 200, Math.max(204, Math.min(w - 60, 300))), sh = how === 0 ? h : pick(rnd, 168, 172 + (v === 1 ? 90 : 0)), dir = ['e',
      's', 'se'][how],
    W = Pane.win({ app: apps[i], k, x: pic.x + pic.w * a, y: pic.y + pic.h * b, w: sw, h: sh, goal: [w, h], most: [Math.min(w + 80,
      1096 - pic.x - pic.w * a), h + 40], pic, off: [0, 1, 2], only: dir,
      grip: cfg.grip[n], fix: true }), p = Pane.edge({ kit: {} }, W, dir); return { s: 40, need: dir, ask: [...pic.spec, n].join(), W, x: Math.round(p.x),
        y: Math.round(p.y) }; });
  return { list, kit: { rule: 'tile', wins: list.map((t) => t.W), pic } }; } }; } };

  // ---- z4: ห้องเปิดกลางเวทีให้ดูครู่หนึ่ง แล้วย่อกลับเอง
  const openUp = (st, W, secs) => { st.kit.wins.forEach((o) => { o.min = true; }); W.min = false; W.until = st.t + secs; Pane.front(st, W); };
  const settle = (st) => { let busy = false; st.kit.wins.forEach((W) => { if (W.min) return; if (st.t > W.until && st.phase === 'play') W.min = true;
    else busy = true; }); if (busy) Hint.busy(); return busy; };
  const dock = (st, W, word) => { const p = Pane.slot(st, st.kit.dock.indexOf(W)); return { part: 'dock', W, x: p.x, y: p.y, r: 42, word, side: 'up',
    secret: true }; };
  const NEST = (i) => ({ x: two() ? 1060 - i * 62 : 226 + i * 62, y: 500 }), GRIDS = { 2: [[338, 200], [662, 200]], 3: [[190, 200], [500, 200], [810, 200]],
    4: [[330, 118], [670,
    118], [330, 322], [670, 322]],
    5: [[190, 118], [500, 118], [810, 118], [330, 322], [670, 322]] };

  // ---- z4 จำลำดับ: ดูครบทุกห้องแล้วย่อลง เรียกฮูกหมวกที่ถามหา  ผิดห้องก็ได้เห็นว่าใครอยู่ห้องนั้น
  Pane.call = (st, W) => { const t = st.targets[st.next], hat = W.owls[0].hat; openUp(st, W, 1.3); W.owls[0].wave = st.t + 0.2;
    if (!t || hat !== t.need) return null; t.rank = st.targets.filter((o) =>
    o.done).length; t.out = W.until; return t; };
  R.recall = {
    may: (st, e) => e.do === 'dock',
    on: (st, e) => (e.do === 'dock' ? Pane.call(st, e.W) || 'miss' : 'miss'),
    focus: (st, t) => dock(st, t.W, T.pane.wake), tick: (st) => { settle(st); return []; },
    front: (c, st) => { st.targets.forEach((t) => { if (!t.done || st.t < t.out) return; const p = NEST(t.rank);
      Pane.owl(c, st, p.x, p.y, 80, 'awake', 0, st.phase !== 'play'
      ? hopping(st, t.rank) : 0, t.need); }); const W = Pane.top(st), o = W && W.owls[0], t = st.targets[st.next]; if (st.phase !== 'play') return;
        if (W && W.v === 1 && st.targets.some((q) => q.need === o.hat && q.done)) {
      const p = Pane.owlAt(st, W, o); cry(c, st, p.x, p.y - o.size * 1.1, o.wave); }
    if (t && !W) { U.put(c, 'who', 300, 330, 640, 252, 1, (d) => { U.card(d, -124, -134, 248, 268, 'cream', 18);
      U.text(d, T.pane.where, 0, -92, 26, '#a8583c'); });
      Pane.owl(c, st, 640, 366, 176, 'awake', 0, 0, t.need); }
    if (two()) st.kit.dock.forEach((w, i) => { const p = Pane.slot(st, i); U.put(c, 'dnum' + i, 60, 60, p.x - 34, p.y - 32, 1, (d) => { V.piece(d, V.disc(0,
      0, 18), '#7fd0f4', 4);
      U.text(d, String(i + 1), 0, 9, 25); }); }); }
  };
  ways.recall = { ...own, duo: 'tell', low: true, plan: (st) => { const cfg = Z.s5z4.memo, lv = () => G.level(st.id); const goal = st.goal;
    let wait = 0, was = false;
    const look = () => { st.phase = 'show'; st.fresh = true; st.goal = T.watch; wait = cfg.look[lv()] * (0.6 + st.kit.wins.length * 0.2);
      st.kit.wins.forEach((W) => { [W.x, W.y] = W.spot; W.min = false; }); };
    return { count: cfg.rooms.length, secret: true, strict: true, begin: look, look: () => { if (st.phase === 'play') look(); },
      low: () => (st.phase !== 'play' ? null : { at: 'side', say: '', look: T.pane.forgot, off: !!Pane.top(st) }),
      tick: (dt) => { const off = !!Pane.top(st); if (off !== was) { was = off; st.fresh = true; } if (st.phase !== 'show') return;
        if (Scene.open < 0.95 || st.targets.some((t) => t.show < 1)) return; wait -= dt; if (wait > 0) return;
        st.phase = 'play'; st.fresh = true; st.goal = goal;
        st.kit.wins.forEach((W) => { W.min = true; W.x = 484; W.y = 190; }); st.intro(); },
      make: (n, rnd) => { const m = cfg.rooms[n], apps = G.shuffle([0, 1, 2, 3, 4], rnd).slice(0, m), hats = G.shuffle(Object.keys(D.HATS), rnd).slice(0, m),
        k = cfg.size[lv()] / 100;
        const wins = apps.map((app, i) => Pane.win({ app, k, x: 484, y: 190, spot: GRIDS[m][i], w: 290, h: 196, plain: true, min: true, off: [0, 1, 2],
          owls: [{ x: 0, size: 124, hat: hats[i] }] })),
          kit = { rule: 'recall', wins: wins.slice(), dock: wins };
        return { list: wins.map((W, i) => ({ s: 60, need: hats[i], ask: apps.join(), W, ...Pane.slot({ kit }, i) })), order: G.shuffle([...wins.keys()],
          rnd), kit }; } }; } };

  // ---- z4 ของขยับ: ฮูกเข้าห้องไหนปุ่มห้องนั้นเด้ง กดก่อนฮูกย้าย  t.path = ลำดับห้องที่จะไป
  const room = (st, t) => st.kit.dock[t.path[t.at % t.path.length]];
  R.roam = {
    may: (st, e) => e.do === 'dock' && !Pane.top(st) && st.free(st.targets[st.next]),
    on: (st, e) => { const t = st.targets[st.next], W = e.W, ok = room(st, t) === W; W.owls = ok ? [{ x: 0, size: 150, wave: st.t + 0.2 }] : [];
      W.left = !ok; openUp(st, W, 1.3);
      if (!ok) { t.slow = Math.min(2, (t.slow || 1) * 1.3); return 'miss'; } t.rank = st.targets.filter((o) => o.done).length; t.out = W.until; return t; },
    focus: (st, t) => (Pane.top(st) ? null : dock(st, room(st, t), T.pane.wake)),
    tick: (st, dt) => { const t = st.targets[st.next], cfg = Z.s5z4.move, lv = G.level(st.id); if (settle(st) || !t || st.phase !== 'play') return [];
      if (!t.came) t.came = st.t;
      if (two() && st.hush) { t.came += dt; return []; } t.age = st.t - t.came; if (t.age > cfg.stay[lv] * (t.slow || 1)) { t.at++; t.age = 0; t.came = st.t;
        } return []; },
    jump: (st, W) => { const t = st.targets[st.next]; if (Scene.lite || !t || st.phase !== 'play' || Pane.top(st) || room(st, t) !== W) return 0;
      const a = (t.age || 0) / 0.5;
      return a < 1 ? Math.sin(a * 3.14) * 22 : 0; },
    // ฮูกโผล่ให้เห็นตอนเพิ่งเข้าห้อง แล้วหลบลงไป
    peek: (st) => { const t = st.targets[st.next], cfg = Z.s5z4.move, lv = G.level(st.id), h = Hint.state();
      if (!t || st.phase !== 'play' || Pane.top(st)) return 0; if (h.trail || (two() && st.hush)) return 1;
      const a = t.age || 0, end = cfg.peek[lv] * cfg.stay[lv] * (t.slow || 1); return a < end ? Math.min(1, a * 5 + 0.2) : Math.max(0, 1 - (a - end) * 5); },
    back: (c, st) => { const u = R.roam.peek(st), t = st.targets[st.next]; if (!u) return; const p = Pane.slot(st, st.kit.dock.indexOf(room(st, t)));
      Pane.owl(c, st, p.x, p.y - 50 + (1 - u) * 80, 92, 'awake'); },
    front: (c, st) => { const W = Pane.top(st); if (W && W.left && W.v === 1) { [0, 1, 2, 3].forEach((i) => U.put(c, 'feet', 70, 40, W.x + 60 + i * 66,
      W.y + W.h - 34 - (i % 2) * 24, 0.8, D.feet));
      U.put(c, 'leftit', 300, 70, W.x + W.w / 2 + 40, W.y + 112, 1, (d) => U.text(d, T.pane.left, 0, 11, 34)); }
    st.targets.forEach((t) => { if (!t.done || st.t < t.out) return; const p = NEST(t.rank);
      Pane.owl(c, st, p.x, p.y, 92, 'awake', 0, st.phase !== 'play' ? hopping(st, t.rank) : 0); }); }
  };
  ways.roam = { ...own, duo: 'freeze', low: true, plan: (st) => { const cfg = Z.s5z4.move; return { count: cfg.lens.length, secret: true,
    make: (n, rnd) => { const apps = G.shuffle([0, 1, 2, 3, 4], rnd).slice(0, cfg.rooms[n]), k = cfg.size[G.level(st.id)] / 100, m = apps.length,
      first = G.shuffle([...apps.keys()], rnd);
      const wins = apps.map((app) => Pane.win({ app, k, x: 470, y: 176, w: 330, h: 240, plain: true, min: true, off: [0, 1, 2] })), kit = { rule: 'roam',
        wins: wins.slice(), dock: wins };
      return { kit, list: Array.from({ length: cfg.lens[n] }, (_, i) => { const path = [first[i]]; while (path.length < 12) { const q = pick(rnd, 0, m - 1);
        if (q !== path[path.length - 1] && (path.length < 11
        || q !== path[0])) path.push(q); } return { s: 60, need: apps[path[0]], ask: path.map((q) => apps[q]).join(), path, at: 0, ...Pane.slot({ kit },
          path[0]) }; }) }; } }; } };
})();
