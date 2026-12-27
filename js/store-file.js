// กติกาด่าน 6 เรื่องแฟ้มและที่อยู่: sort จัดเข้าแฟ้ม (s6z3) และ walk เดินตามที่อยู่ (s6z4)  ช่องของกติกาดูหัวไฟล์ js/store.js
(function () {
  const Game = window.Game, S = Game.store, T = Game.text.store, C = Game.config, U = window.Art.board, Hint = Game.hint, Scene = Game.scene,
    R = Game.rounds, two = () => Game.players.two(), LR = Game.duo.kit.LR, pick = (a, rnd) => R.shuffle(a, rnd);
  const row = (n, gap) => Array.from({ length: n }, (_, i) => 640 + (i - (n - 1) / 2) * gap);

  // ---- จัดเข้าแฟ้ม: ลากกล่องเข้าแฟ้มที่ชื่อเข้ากัน แล้วหากล่องที่ตุ้ยขอ
  // โจทย์ทั้งโซนคิดครั้งเดียวจากเลขชุด ฉากหาของจึงได้แฟ้มเดียวกับที่เพิ่งเก็บ
  // เลขท้าย R.rng เลือกมาให้ทั้ง 12 ชุดไม่ซ้ำกัน (ชุดทดสอบ files เช็กครบทุกชุด) ถ้าแก้รายการของต้องเลือกใหม่
  // แฟ้มที่ได้สองกล่องในฉากที่สองเป็นแฟ้มใหม่ บางแฟ้มมีของแค่สองชื่อ
  S.sorting = (st) => { const rnd = R.rng(st.id, st.set, 104), cfg = C.zones[st.id], kinds = Object.keys(T.kinds),
    all = kinds.map((_, i) => kinds[(st.set + i) % kinds.length]), used = {}; // เลื่อนแฟ้มเริ่มทีละแฟ้ม สี่ชุดติดกันจึงไม่ซ้ำ
    const give = (k) => { const n = (used[k] = (used[k] || pick(T.kinds[k], rnd))); return n.pop(); };
    const parts = cfg.sort.map(([folders, boxes]) => { const f = all.slice(0, folders), list = Array.from({ length: boxes }, (_,
      i) => ({ in: f[(i + folders - 1) % folders] }));
      return { folders: pick(f, rnd), boxes: pick(list, rnd).map((b) => ({ ...b, name: give(b.in) })) }; });
    const boxes = parts.flatMap((p) => p.boxes), mix = pick(boxes, rnd), one = mix.find((b) => b.in === all[0]);
    return { parts, folders: parts[parts.length - 1].folders, boxes, want: [one, ...mix.filter((b) => b !== one)].slice(0, cfg.ask) }; };
  S.sort = (n, rnd, st) => { const all = S.sorting(st), last = n >= all.parts.length, p = last ? all : all.parts[n], xs = row(p.folders.length, 250),
    fold = p.folders.map((name, i) => ({ name, x: xs[i], y: 236 }));
  if (last) return { list: all.want.map((b, i) => ({ s: 100, x: 540 + i * 200, y: 470, need: b.name, in: b.in })), kit: { rule: 'fetch', fold,
    boxes: all.boxes } };
  const at = row(p.boxes.length, 150); return { list: p.boxes.map((b, i) => ({ s: 110, x: at[i], y: 480, name: b.name, need: b.name,
    in: b.in })),
    kit: { rule: 'sort', fold } }; };
  const inFold = (st, e) => st.kit.fold.findIndex((f) => S.near(e, f.x, f.y, 200, 170));
  // สองคน: คนแป้นเลื่อนว่าแฟ้มไหนเปิด เริ่มที่แฟ้มอื่นเสมอ เขาจึงมีงานทุกกล่อง
  const turn = (st, e, wrap) => { const d = S.dir(e.code), n = st.kit.fold.length; if (!d) return false; st.open = wrap ? (st.open + d + n) % n
    : Math.max(0, Math.min(n - 1, st.open + d)); return true; };
  const folders = (c, st, on, word) => st.kit.fold.forEach((f, i) => { const gulp = f.at && st.t - f.at < 0.4 && !Scene.lite
    ? 1 + Math.sin((st.t - f.at) * 7.8) * 0.12 : 1; S.folder(c, f.name, f.x + S.wag(st, f.no), f.y, gulp * 1.08, { on: on === i, dim: 0 });
  if (two() && st.open === i && st.phase === 'play') S.ring(c, f.x, f.y + 4, 216, 170); if (word) word(f, i); });
  const boxAt = (st, e) => st.targets.find((t) => !t.done && S.near(e, t.x, t.y, 124, 128));
  const warm = (c, folds, boxes, modes) => { folds.forEach((f) => [0, 1].forEach((on) => S.folder(c, f, 0, 0, 1, { on, dim: 0.1 })));
    boxes.forEach((b) => modes.forEach((m) => S.box(c, b, b, m, 0, 0, 1))); };
  S.rules.sort = { duo: 'folder', keys: () => LR,
    warm: (c, kit, list) => warm(c, kit.fold.map((f) => f.name), list.map((t) => t.name), ['open']),
    begin: (st) => { st.open = two() ? st.kit.fold.length - 1 : -1; },
    wab: (st) => { const f = st.kit.fold[st.open]; return f ? [f.x - 96, f.y + 74, 74] : null; },
    focus: (st) => { const t = st.held || st.targets[st.next], k = st.kit.fold.findIndex((f) => f.name === t.in), f = st.kit.fold[k];
      if (two() && st.open !== k && !st.held) return S.arrow(st.open < 0 ? 0 : st.open, k, f.x, f.y + 128);
      return { x: t.x, y: t.y, r: 66, word: T.into(t.in), how: 'hold', path: [[t.x, t.y], [f.x, f.y + 10]] }; },
    key: (st, e) => { if (!two() || !turn(st, e)) return null; return null; },
    down: (st, e) => { const t = boxAt(st, e); if (!t) return inFold(st, e) >= 0 ? null : 'miss'; st.held = t; st.next = st.targets.indexOf(t);
      st.off = [e.x - t.x, e.y - t.y]; st.hand = { x: t.x, y: t.y }; Hint.busy(); return null; },
    // กล่องที่ถืออยู่ใน st.hand ที่ของเป้าไม่ขยับ ไฟส่องจึงไม่ไล่ตามและฉากไม่ต้องวาดใหม่ทุกเฟรม
    move: (st, e) => { const t = st.held; if (t) st.hand = { x: Math.max(210, Math.min(1070, e.x - st.off[0])),
      y: Math.max(140, Math.min(580, e.y - st.off[1])) }; return null; },
    up: (st, e) => { const t = st.held; if (!t) return null; st.held = null; const k = e ? inFold(st, st.hand) : -1, f = st.kit.fold[k];
      if (!f) return null;
    if (two() && st.open !== k) { f.no = st.t; S.note(st, f.x, f.y - 6, T.shut); Hint.busy(); return null; }
    if (f.name !== t.in) { f.no = st.t; S.note(st, f.x, f.y - 6, T.notHere(t.name, f.name)); return 'miss'; }
    f.at = st.t; t.x = f.x; t.y = f.y; return t; },
    draw: (c, st) => { const h = st.held; folders(c, st, two() ? st.open : h ? inFold(st, st.hand) : -1);
      st.targets.forEach((t) => { if (!t.done && t !== h) S.box(c, t.name, t.name, 'open', t.x, t.y, 0.8); });
      if (h) S.box(c, h.name, h.name, 'open', st.hand.x, st.hand.y, 0.88); } };

  // ---- ตุ้ยขอของ: เปิดแฟ้มดู แล้วคลิกกล่องที่ขอ
  const inside = (st, k) => { const f = st.kit.fold[k], list = f ? st.kit.boxes.filter((b) => b.in === f.name) : [], xs = row(list.length, 150);
    return list.map((b, i) => ({ ...b, x: xs[i], y: 470 })); };
  S.rules.fetch = { duo: 'folder', keys: () => LR,
    warm: (c, kit, list) => warm(c, [], list.map((t) => t.need), ['glow']),
    begin: (st) => { st.open = -1; },
    wab: (st) => S.rules.sort.wab(st),
    focus: (st, t) => { const k = st.kit.fold.findIndex((f) => f.name === t.in), f = st.kit.fold[k]; S.goal(st, T.find(t.need));
      if (st.open !== k) return two() ? S.arrow(st.open, k, f.x, f.y + 128) : { x: f.x, y: f.y, r: 80, word: T.openIt, secret: st.n > 0 && st.hits > 0 };
      const b = inside(st, k).find((q) => q.name === t.need); return { x: b.x, y: b.y, r: 66, word: T.give }; },
    key: (st, e) => { if (two()) turn(st, e, true); return null; },
    down: (st, e) => { const k = inFold(st, e); if (k >= 0) { if (two()) return null; st.open = k; if (st.kit.fold[k].name === st.targets[st.next].in) {
      Hint.hit(); return null; } return 'miss'; }
    const b = inside(st, st.open).find((q) => S.near(e, q.x, q.y, 124, 128)), t = st.targets[st.next]; if (!b) return 'miss';
    if (b.name !== t.need) { S.note(st, b.x, b.y - 66, T.isNot(b.name)); return 'miss'; } t.x = b.x; t.y = b.y; b.gone = true; return t; },
    draw: (c, st) => { folders(c, st, st.open); const got = st.targets.filter((t) => t.done).map((t) => t.need);
      if (st.open < 0) { U.put(c, 'ask' + T.look, 700, 80, 640, 470, 1, (d) => U.text(d, T.look, 0, 10, 32, '#ffe9a0')); return; }
      inside(st, st.open).forEach((b) => S.box(c, b.name, b.name, got.includes(b.name) ? 'glow' : 'open', b.x, b.y, 0.8)); } };

  // ---- เดินตามที่อยู่: เคาะแฟ้มทีละชั้นจนถึงกล่อง ฉากสุดท้ายเด็กเรียงที่อยู่เอง
  // tree = { ชื่อแฟ้มชั้นแรก: { ชื่อแฟ้มชั้นสอง: [กล่อง] } }  path = ชื่อแฟ้มทีละชั้น จบด้วยชื่อกล่อง
  S.walk = (n, rnd, st) => { const deep = C.zones[st.id].deep[n], own = n === C.zones[st.id].deep.length - 1, r = R.rng(st.id, st.set, 90),
    tops = pick(Object.keys(T.tree), r), top = tops[n % tops.length], sub = Object.keys(T.tree[top]), way = st.set % 4,
    mid = sub[way >> 1], name = T.tree[top][mid][way % 2], // ชุดติดกันได้กล่องคนละใบเสมอ
    a = pick([top, ...tops.filter((k) => k !== top).slice(0, 2)], rnd), rows = [a, sub.slice(0, 2)], path = deep === 2 ? [top, name] : [top, mid, name];
  rows[1] = pick(rows[1], rnd); return { list: [{ s: 110, x: 640, y: own ? 400 + (st.set % 3) * 20 : 300 + (st.set % 3) * 6, need: [...path, ...a,
    ...rows[1]].join() }],
    kit: { rule: own ? 'tell' : 'walk', path, rows, name } }; };
  const ROW = [292, 428], BACK = [1000, 428], levels = (st) => { const { rows, path } = st.kit, at = st.at0, deep = path.length - 1, out = [];
    out.push(...rows[0].map((name, i) => ({ name, lv: 0, i, x: row(rows[0].length, 230)[i], y: ROW[0] })));
    if (at.length && deep === 2) { const kids = at[0] === path[0] ? rows[1] : pick(Object.keys(T.tree[at[0]]), () => 0.4).slice(0, 2);
      out.push(...kids.map((name, i) => ({ name, lv: 1, i, x: 525 + i * 230, y: ROW[1] }))); } return out; };
  const right = (st) => st.at0.every((n, i) => n === st.kit.path[i]), here = (st) => st.at0.length === st.kit.path.length - 1 && right(st);
  // กล่องที่เห็นในแฟ้มที่เปิดอยู่ เข้าผิดแฟ้มเห็นกล่องอื่นจริง ๆ
  const boxIn = (st) => { const deep = st.kit.path.length - 1, y = deep === 2 ? 552 : 470; if (st.at0.length < deep) return null;
    if (right(st)) return { name: st.kit.name,
    x: 640, y, ok: true }; const [a, b] = st.at0, g = T.tree[a], k = b || Object.keys(g)[0], name = g[k].find((q) => q !== st.kit.name); return { name,
      x: 640, y }; };
  const frame = (st) => { const lv = levels(st).filter((f) => f.lv === st.at0.length); return lv[Math.min(st.sel, lv.length - 1)]; };
  const wanted = (st) => levels(st).find((f) => f.lv === st.at0.length && f.name === st.kit.path[st.at0.length]);
  // กรอบของคนแป้นเริ่มที่แฟ้มผิดเสมอ
  const reset = (st) => { const w = wanted(st); st.sel = w && w.i === 0 ? 1 : 0; };
  const bar = (c, list, lead) => S.address(c, 236, 122, 808, [[T.root, 1], ...list], lead);
  S.rules.walk = { duo: 'choose', keys: () => LR,
    warm: (c, kit) => { const { path, rows } = kit, deep = path.length - 1; warm(c, rows.slice(0, deep).flat(), [kit.name], ['open', 'glow']);
      for (let k = 0; k <= deep + 1; k++) bar(c, path.map((n, i) => [n, i < k ? 1 : i === k ? 2 : 0]), T.addr); [true, false].forEach((h) => S.back(c,
        { t: 0 }, 0, 0, h)); },
    begin: (st) => { st.at0 = []; reset(st); S.goal(st, T.walk(st.kit.name)); },
    wab: (st) => { const f = !here(st) && right(st) && frame(st); return f ? [f.x - 88, f.y + 58, 66] : null; },
    focus: (st) => { if (!right(st)) return { x: BACK[0], y: BACK[1], r: 62, word: T.back }; if (here(st)) { const b = boxIn(st); return { x: b.x, y: b.y,
      r: 56, word: T.found, how: 'double' }; } const w = wanted(st); if (two() && frame(st) !== undefined && frame(st).i !== w.i)
      return S.arrow(st.sel, w.i, w.x, w.y + 78); return { x: w.x, y: w.y, r: 74, word: T.knock, how: 'double' }; },
    key: (st, e) => { const d = S.dir(e.code), n = levels(st).filter((f) => f.lv === st.at0.length).length; if (two() && d && n) st.sel = Math.max(0,
      Math.min(n - 1,
      Math.min(st.sel, n - 1) + d)); return null; },
    down: (st, e) => { if (st.at0.length && S.near(e, BACK[0], BACK[1], 130, 110)) { st.at0.pop(); reset(st); Hint.hit(); return null; }
      const b = boxIn(st); if (b && S.near(e, b.x, b.y, 110, 110)) { if (!b.ok) { S.note(st, b.x, b.y - 50, T.isNot(b.name)); return 'miss'; }
        return S.tap(st, 'box') ? st.targets[0] : null; }
      const f = levels(st).filter((q) => S.near(e, q.x, q.y, 176, 118)).pop(); if (!f) return 'miss'; if (f.lv < st.at0.length) return null;
      if (two() && frame(st).i !== f.i) { S.note(st, f.x, f.y - 46, T.waitKeys); Hint.busy(); return null; }
      if (!S.tap(st, f.name)) return null; st.at0 = [...st.at0, f.name]; reset(st); if (right(st)) { Hint.hit(); return null; } return 'miss'; },
    draw: (c, st) => { const { path } = st.kit, ok = right(st), fin = st.phase !== 'play'; 
    // เข้าผิดแฟ้ม แถบที่อยู่บอกว่าตอนนี้อยู่ไหน เหมือนเครื่องจริง ย้อนกลับแล้วที่อยู่ที่ต้องไปกลับมา
    if (ok) bar(c, path.map((n, i) => [n, fin || i < st.at0.length ? 1 : i === st.at0.length ? 2 : 0]), T.addr);
    else bar(c, st.at0.map((n) => [n, 4]), T.now);
    levels(st).forEach((f) => { const on = st.at0[f.lv] === f.name, now = f.lv === st.at0.length; S.folder(c, f.name, f.x, f.y, 0.84, { on, dim: on || now ? 0
      : 0.35 }); if (two() && now && !fin && frame(st).i === f.i) S.ring(c, f.x, f.y + 2, 172, 130); });
    const b = boxIn(st); if (b) S.box(c, b.name, b.name, fin && b.ok ? 'glow' : 'open', b.x, b.y, 0.62);
    if (st.at0.length && !fin) S.back(c, st, BACK[0], BACK[1], !ok); } };
  S.back = (c, st, x, y, hot, k) => S.paste(c, 'back' + hot, 150, 130, (d) => { U.card(d, -60, -42, 120, 84, hot ? 'go' : 'nav', 18); d.lineWidth = 11;
    d.lineCap = d.lineJoin = 'round'; d.strokeStyle = hot ? U.PLUM : '#fff6dc'; d.beginPath(); d.moveTo(34, 0); d.lineTo(-32, 0); d.moveTo(-8, -24);
    d.lineTo(-32, 0); d.lineTo(-8, 24); d.stroke(); }, x, y, hot ? S.beat(st) : k || 1, 0, 0);

  // ---- บอกที่อยู่เอง: เห็นกล่องอยู่ในแฟ้มแล้ว เลือกแฟ้มจากนอกเข้าใน ให้ตุ้ยเดินตาม แล้วเคาะกล่อง
  const all = (st) => { const { rows, path } = st.kit; return rows.flatMap((r, lv) => r.map((name, i) => ({ name, lv, on: name === path[lv],
    x: lv ? 525 + i * 230 : row(r.length, 230)[i], y: ROW[lv] }))); };
  const say = (st, name) => { const { path } = st.kit, f = all(st).find((q) => q.name === name); if (name === path[st.at0.length]) {
    st.at0 = [...st.at0, name]; Hint.hit(); return null; } S.note(st, f.x, f.y - 40, st.at0.length ? T.inner : T.outer); return 'miss'; };
  const tellAt = (path, n) => [...[0, 1].map((i) => (i < n ? [path[i], 1] : ['', 3])), [path[2], n > 1 ? 2 : 0]];
  S.rules.tell = {
    warm: (c, kit) => { warm(c, kit.rows.flat(), [kit.name], ['open', 'glow']); [0, 1, 2].forEach((n) => bar(c, tellAt(kit.path, n), T.addr)); },
    duo: 'path', keys: () => [...LR, 'Space'],
    begin: (st) => { st.at0 = []; st.sel = 1 - Math.min(1, all(st).findIndex((f) => f.on)); S.goal(st, T.tell(st.kit.name)); },
    wab: (st) => { const f = st.at0.length < 2 && all(st)[st.sel]; return f ? [f.x - 88, f.y + 58, 66] : null; },
    focus: (st) => { const { path } = st.kit, k = all(st).findIndex((f) => f.name === path[st.at0.length]), f = all(st)[k]; if (st.at0.length === 2) {
      const b = boxIn(st); return { x: b.x, y: b.y, r: 56, word: T.found, how: 'double' }; } if (!two()) return { x: f.x, y: f.y, r: 74, word: T.pickIt,
      secret: true }; if (k !== st.sel) return { ...S.arrow(st.sel, k, f.x, f.y + 78), secret: true };
      return { how: 'key', code: ['Space'], x: f.x, y: f.y + 78, r: 60, secret: true }; },
    key: (st, e) => { if (!two() || st.at0.length === 2) return null; const n = all(st).length; st.sel = (st.sel + S.dir(e.code) + n) % n;
      return e.code === 'Space' && !e.repeat ? say(st, all(st)[st.sel].name) : null; },
    down: (st, e) => { if (st.at0.length === 2) return S.near(e, 640, 552, 110, 110) ? (S.tap(st, 'box') ? st.targets[0] : null) : 'miss';
      const f = all(st).filter((q) => S.near(e, q.x, q.y, 176, 118)).pop(); if (!f) return 'miss'; if (two()) { S.note(st, f.x, f.y - 46, T.waitKeys);
      Hint.busy(); return null; } return st.at0.includes(f.name) ? null : say(st, f.name); },
    draw: (c, st) => { const { path, name } = st.kit, n = st.at0.length, fin = st.phase !== 'play';
      bar(c, tellAt(path, n), T.addr);
      all(st).forEach((f, i) => { S.folder(c, f.name, f.x, f.y, 0.84, { on: f.on, dim: f.on || !n ? 0 : 0.2 });
        if (two() && n < 2 && !fin && st.sel === i) S.ring(c, f.x, f.y + 2, 172, 130); });
      S.box(c, name, name, fin ? 'glow' : 'open', 640, 552, 0.62); } };
})();
