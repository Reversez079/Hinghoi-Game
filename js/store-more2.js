// วิธีเล่นซ้ำด่าน 6 ครึ่งหลัง: grope เดินในที่มืด hide ซ่อนกล่องแล้วบอกที่อยู่ (s6z4) tiles ปูกระเบื้อง garden แต่งสวน (s6z5)
// ช่องของกติกาดูหัวไฟล์ js/store.js  tiles ใช้กติกา clone ใน js/store-clone.js เปลี่ยนแค่ภาพ
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, T = Game.text.store, C = Game.config, V = Art.view, U = Art.board, Q = Art.paper,
    Hint = Game.hint,
    R = Game.rounds, In = Game.input, P = V.piece, two = () => Game.players.two(), cfg = (st) => C.zones[st.id], { LR, ALL } = Game.duo.kit,
    KEYS = ['ControlLeft', 'KeyC', 'KeyV', 'KeyZ'], TOPS = Object.keys(T.tree), boxesOf = (top) => Object.values(T.tree[top]).flat(),
    press = (x, y, ...code) => ({ how: 'key', code, x, y, r: 60 });
  const bar = (c, list) => S.address(c, 236, 118, 808, [[T.root, 1], ...list], T.addr);

  // ---- ที่อยู่กล่อง หาในที่มืด: แถบที่อยู่บอกชื่อ ไฟตามตัวชี้ เคาะแฟ้มที่ใช่ทีละชั้น  สองคน: คนแป้นเลื่อนไฟทีละช่อง
  const GX = [380, 640, 900], GY = [304, 474], cell = (i) => [GX[i % 3], GY[Math.floor(i / 3)]], HOLE = 158;
  S.grope = (n, rnd, st) => { const r = R.rng(st.id, st.set, 90), tops = R.shuffle(TOPS, r), top = tops[n % 4], subs = Object.keys(T.tree[top]),
    way = st.set % 4,
    mid = subs[way >> 1], name = T.tree[top][mid][way % 2], six = (yes, pool) => R.shuffle([yes, ...R.shuffle(pool.filter((w) => w !== yes), rnd).slice(0,
      5)], rnd),
    names = TOPS.flatMap(boxesOf), a = six(top, [...TOPS, ...Object.keys(T.kinds)].filter((w, i, all) => all.indexOf(w) === i)),
    path = cfg(st).dark[n] === 2 ? [top, name] : [top, mid, name], rows = path.length === 2 ? [a, six(name, names)]
      : [a, six(mid, TOPS.flatMap((k) => Object.keys(T.tree[k]))), six(name, names)];
  return S.one(n, rows.map(String).join(), { rule: 'grope', path, rows, at: 0 }, 640, 390); };
  const wanted = (k) => k.rows[k.at].indexOf(k.path[k.at]), far = (st) => { st.lamp = (wanted(st.kit) + 4) % 6; }, // ไฟเริ่มที่แฟ้มอื่นเสมอ
    toward = (at, to) => (at % 3 !== to % 3 ? LR[+(to % 3 > at % 3)] : to > at ? 'ArrowDown' : 'ArrowUp');
  let night = null; const dark = () => { if (night) return night; const [v, c] = Q.canvas(948, 536); night = v; c.fillStyle = 'rgba(16,8,48,.93)'; // ครึ่งขนาด
    c.fillRect(0, 0, 948, 536); c.globalCompositeOperation = 'destination-out'; const g = c.createRadialGradient(474, 268, 20, 474, 268, HOLE / 2);
    g.addColorStop(0, '#000'); g.addColorStop(0.72, 'rgba(0,0,0,.94)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 948, 536);
      return v; };
  S.rules.grope = { duo: 'light', keys: () => ALL,
    warm: (c, kit) => { dark(); const end = kit.path.length - 1; kit.rows.forEach((r, i) => r.forEach((w) => (i < end ? S.folder(c, w, 0, 0, 1) : S.box(c, w,
      null,
      'open', 0, 0, 1)))); },
    begin: (st) => { far(st); S.goal(st, T.grope(st.kit.path[st.kit.path.length - 1])); },
    wab: (st) => { const [x, y] = cell(st.lamp); return [x - 104, y + 62, 66]; },
    focus: (st) => { const k = st.kit, i = wanted(k), [x, y] = cell(i), [a, b] = cell(st.lamp); return two() && st.lamp !== i ? { ...press(a, b + 84,
      toward(st.lamp, i)), secret: true, both: true } : { x, y, r: 76, word: T.knock, how: 'double', secret: true }; },
    key: (st, e) => { const i = st.lamp, x = i % 3, d = S.dir(e.code); if (!two()) return null; if (d) st.lamp = i - x + Math.max(0, Math.min(2, x + d));
      if (e.code === 'ArrowDown' && i < 3) st.lamp = i + 3; if (e.code === 'ArrowUp' && i > 2) st.lamp = i - 3; return null; },
    down: (st, e) => { const k = st.kit, i = k.rows[0].findIndex((_, j) => S.near(e, ...cell(j), 200, 150)); if (i < 0) return 'miss'; const [x, y] = cell(i);
      if (two() && i !== st.lamp) { S.note(st, x, y - 60, T.waitLight); Hint.busy(); return null; } if (!S.tap(st, k.at + '.' + i)) return null;
      if (i !== wanted(k)) { S.note(st, x, y - 60, T.isIt(k.rows[k.at][i])); return 'miss'; } if (k.at === k.path.length - 1) { st.lamp = i;
        return st.targets[0]; }
      k.at++; far(st); Hint.hit(); return null; },
    draw: (c, st) => { const k = st.kit, end = k.path.length - 1, fin = st.phase !== 'play', [a, b] = two() ? cell(st.lamp) : [In.tip.x, In.tip.y];
      k.rows[k.at].forEach((w, i) => { const [x, y] = cell(i); if (k.at < end) S.folder(c, w, x, y, 0.94); else if (!fin) S.box(c, w, null, 'open', x, y, 0.9);
        else if (w === k.path[end]) S.box(c, w, w, 'glow', x, y, 1); });
      if (!fin) { const x = Math.max(166, Math.min(1114, a)), y = Math.max(94, Math.min(630, b)); st.lx = S.ease(st, st.lx === undefined ? x : st.lx, x, 14);
        st.ly = S.ease(st, st.ly === undefined ? y : st.ly, y, 14); c.drawImage(dark(), (948 - (st.lx - 166)) / 2, (536 - (st.ly - 94)) / 2, 474, 268, 166,
          94, 948, 536); }
      bar(c, k.path.map((w, i) => [w, fin || i < k.at ? 1 : i === k.at ? 2 : 0])); } };

  // ---- ที่อยู่กล่อง คิดเอง: ซ่อนกล่องในแฟ้มซ้อนแฟ้ม แล้วเรียงที่อยู่ให้ตุ้ยเดินไปหา  สองคน: คนเมาส์ซ่อน คนแป้นบอก
  // mode: hide เปิดแฟ้มแล้วลากไปซ่อน tell เรียงที่อยู่ go ตุ้ยเดิน
  const OX = [410, 640, 870], OY = 206, NX = [525, 755], NY = 372, BOX = [640, 552], CY = 262, WAY = [425, 650, 875];
  S.hide = (n, rnd, st) => { const i = st.set * 3 + n, all = T.stickers.length, q = i + Math.floor(i / all), name = T.stickers[i % all],
    outs = [0, 1, 2].map((j) => TOPS[(j + q) % 4]);
    return S.one(n, [name, ...outs].join(), { rule: 'hide', mode: 'hide', name, outs, out: '', path: [], got: 0, cards: [] }, 640, 380); };
  const subs = (k) => Object.keys(T.tree[k.out]), CX = (i) => 640 + (i - 2) * 162;
  const hidden = (st, j) => { const k = st.kit, mid = subs(k)[j]; k.path = [k.out, mid, k.name]; k.mode = 'tell'; k.cards = R.shuffle([...k.path,
    subs(k)[1 - j],
    k.outs.find((o) => o !== k.out)], R.rng(st.id, st.set, 40 + st.n)); st.sel = (k.cards.indexOf(k.path[0]) + 2) % 5; S.goal(st, T.guide); Hint.hit();
      st.fresh = true;
  return null; };
  const tell = (st, i) => { const k = st.kit, w = k.cards[i]; if (k.path.slice(0, k.got).includes(w)) return null; if (w !== k.path[k.got]) { S.note(st,
    CX(i), CY - 24,
    k.got ? T.inner : T.outer); return 'miss'; } k.got++; Hint.hit(); if (k.got === 3) { k.mode = 'go'; k.t0 = st.t; S.goal(st, T.going); } return null; };
  S.rules.hide = { duo: 'tellIt', keys: () => [...LR, 'Space'],
    warm: (c, kit) => { ['open', 'glow'].forEach((m) => S.box(c, kit.name, kit.name, m, 0, 0, 1)); kit.outs.flatMap((o) => [o,
      ...Object.keys(T.tree[o])]).forEach((f) =>
      [0, 1].forEach((on) => S.folder(c, f, 0, 0, 1, { on }))); },
    begin: (st) => S.goal(st, T.hideIt(st.kit.name)), wab: (st) => (st.kit.mode === 'tell' ? [CX(st.sel), CY + 76, 66] : null),
    focus: (st) => { const k = st.kit, j = (st.set + st.n) % 2; if (k.mode === 'go') return null; if (k.mode === 'hide') return k.out ? { x: BOX[0],
      y: BOX[1], r: 56,
      word: T.dropIn, how: 'hold', path: [BOX, [NX[j], NY]] } : { x: OX[(st.set + st.n) % 3], y: OY, r: 74, word: T.openAny, how: 'double' };
      const i = k.cards.indexOf(k.path[k.got]), x = CX(i); if (!two()) return { x, y: CY, r: 60, word: T.pickIt, secret: true };
      return { ...(i === st.sel ? press(x, CY - 62, 'Space') : press(CX(st.sel), CY - 62, LR[+(i > st.sel)])), secret: true }; },
    key: (st, e) => { if (!two() || st.kit.mode !== 'tell') return null; st.sel = (st.sel + S.dir(e.code) + 5) % 5;
      return e.code === 'Space' && !e.repeat ? tell(st, st.sel)
      : null; },
    down: (st, e) => { const k = st.kit; if (k.mode === 'go') return null; if (k.mode === 'tell') { const i = k.cards.findIndex((_, j) => S.near(e, CX(j), CY,
      150, 70));
      return i < 0 ? 'miss' : two() ? null : tell(st, i); } const i = OX.findIndex((x) => S.near(e, x, OY, 176, 130)); if (i >= 0) { if (S.tap(st,
        'o' + i)) { k.out = k.outs[i];
      Hint.hit(); } return null; } if (!S.near(e, ...BOX, 116, 120)) return k.out ? null : 'miss'; st.held = true; st.hand = { x: e.x, y: e.y }; return null; },
    move: (st, e) => { if (st.held) st.hand = { x: e.x, y: e.y }; return null; },
    up: (st, e) => { if (!st.held) return null; st.held = null; const k = st.kit, j = e && k.out ? NX.findIndex((x) => S.near(e, x, NY, 200, 160)) : -1;
      return j < 0 ? null
      : hidden(st, j); },
    tick: (st) => (st.kit.mode === 'go' && st.t - st.kit.t0 > 1.7 ? [st.targets[0]] : []),
    draw: (c, st) => { const k = st.kit, fin = st.phase !== 'play'; if (k.mode === 'hide') { k.outs.forEach((o, i) => S.folder(c, o, OX[i], OY, 0.92,
      { on: k.out === o,
      dim: k.out && k.out !== o ? 0.3 : 0 })); if (k.out) subs(k).forEach((m, j) => S.folder(c, m, NX[j], NY, 0.92, { on: !!st.held
        && S.near(st.hand, NX[j], NY, 200, 160) })); S.box(c, k.name, k.name, 'open', ...(st.held ? [st.hand.x, st.hand.y] : BOX), 0.66); return; }
    bar(c, k.path.map((w, i) => (i < k.got ? [w, 1] : ['', 3])));
    if (k.mode === 'tell') k.cards.forEach((w, i) => { const used = k.path.slice(0, k.got).includes(w); S.btn(c, st, w, CX(i), CY, 150, used ? 'go' : 'cream');
      if (two() && st.sel === i) S.ring(c, CX(i), CY, 162, 78); });
    // แฟ้มโผล่ทีละชั้นตามที่อยู่ที่เรียงแล้ว ตอนตุ้ยเดิน กรอบทองเลื่อนไปทีละชั้น
    const now = k.mode === 'go' ? Math.floor((st.t - k.t0) / 0.5) : -1; k.path.slice(0, k.got).forEach((w, i) => { if (i < 2) { S.folder(c, w, WAY[i], 460,
      0.94, { on: true });
      if (now === i && !fin) S.ring(c, WAY[i], 462, 196, 150, '#ffe07a'); } else S.box(c, w, w, fin || now > 2 ? 'glow' : 'open', WAY[2], 458, 0.94);
    if (i < k.got - 1) S.paste(c, 'next', 60, 60, (d) => P(d, V.poly([[-14, -18], [16, 0], [-14, 18]]), '#ffe07a', 5), WAY[i] + 120, 464, 1); }); } };

  // ---- แผ่นปุ่มลัดข้างเวที ปุ่มที่ต้องกดตอนนี้เป็นสีทอง
  const HOT = [['KeyC', 'copy'], ['KeyV', 'pasteKey'], ['KeyZ', 'undo']];
  const panel = (c, st) => { const f = st && st.phase === 'play' && S.lit(st), hot = f && f.how === 'key' ? f.code[1] : ''; HOT.forEach(([k, t], i) => (st
    && hot !== k) || S.card(c, // ไม่ส่ง st = ทั้งสามแผ่นแบบนิ่ง ส่ง st = เฉพาะแผ่นที่ต้องกด
    'hot' + k
    + (hot === k), 872, 122 + i * 106, 210, 98, 'nav', (d) => { U.text(d, T[t], 105, 31, 25, '#ffe9a0'); const on = hot === k ? 'hot' : 'on'; U.key(d, 14, 39,
      86, 50, 'Ctrl', null, on);
    U.text(d, '+', 114, 74, 28, '#ffe9a0'); U.key(d, 130, 39, 62, 50, k.slice(-1), null, on); }));
    if (hot && Game.input.keys.has('ControlLeft')) Art.hold.ctrl(c, 929, 186 + HOT.findIndex(([k]) => k === hot) * 106, 86, 50); };
  const lack = (c, st) => { if (st.lack && st.t - st.lack < 1.6) Game.duo.cap(c, 'ControlLeft', 640, 390, st.t); };

  // ---- แท่นโคลน ต่อเป็นภาพ: คัดลอกแผ่นที่ปูแล้วไปวางช่องว่างให้ครบลาย  k = สี * 4 + มุม
  const PAIR = [['#ffc83a', '#e8604a'], ['#6ad0e8', '#3a78c8'], ['#ffb0c8', '#8f5ac8'], ['#a8e07a', '#2f9a6a']], X0 = 482, Y0 = 174, STEP = 98,
    LOOK = [(i, j) => 3 - (i % 2) - (j % 2) * 2, (i, j) => ((i + j) % 2) * 4, (i, j) => (j % 2) * 4 + (i % 2), (i,
      j) => ((i + j) % 2) * 4 + 3 - (i % 2) - (j % 2) * 2];
  const tile = (d, x, y, s, k, set) => { const [a, b] = PAIR[(set + (k >> 2)) % 4], q = k % 4; P(d, V.box2(x, y, s, s, s * 0.08), a, 0); d.save(); V.box2(x,
    y, s, s, s * 0.08)(d);
    d.clip(); d.fillStyle = b; d.beginPath(); d.arc(x + (q % 2 ? s : 0), y + (q > 1 ? s : 0), s * 0.62, 0, 7); d.fill(); d.restore(); };
  S.tileArt = (c, x, y, s, k) => tile(c, x, y, s, k, 0);
  const lay = (c, st, k, x, y, s) => S.paste(c, 'tile' + k, 100, 100, (d) => tile(d, -46, -46, 92, k, st.kit.hue), x, y, s, 0, 3);
  S.tiles = (n, rnd, st) => { const [types, holes] = cfg(st).pic[n], f = LOOK[(st.set + n) % 4], all = Array.from({ length: 16 }, (_, i) => ({ k: f(i % 4,
    i >> 2),
    x: X0 + (i % 4) * STEP, y: Y0 + (i >> 2) * STEP, i })), kinds = R.shuffle([...new Set(all.map((o) => o.k))], rnd).slice(0, types);
  const gone = Array.from({ length: holes }, (_, i) => kinds[i % kinds.length]).map((k, i, a) => R.shuffle(all.filter((o) => o.k === k), R.rng(st.id, st.set,
    50 + n * 9
    + kinds.indexOf(k)))[a.slice(0, i).filter((q) => q === k).length]); // หยิบออกทีละแผ่น เหลือลายเดียวกันไว้ให้คัดลอกเสมอ
  return { list: gone.sort((a, b) => a.k - b.k || a.i - b.i).map((o) => ({ s: 86, need: o.k, x: o.x, y: o.y })), kit: { rule: 'tiles', tile: true,
    hue: st.set, all,
    seeds: all.filter((o) => !gone.includes(o)), clip: null, sel: null, log: [] } }; };
  const clone = S.rules.clone;
  S.rules.tiles = { ...clone, wab: () => [232, 556, 74],
    warm: (c, kit) => { KEYS.forEach((k) => Game.duo.cap(c, k, 0, 0, 0)); [...new Set(kit.all.map((o) => o.k))].forEach((k) => lay(c, { kit }, k, 0, 0, 1)); },
    // แผ่นที่เพิ่งปูก็คัดลอกได้
    key: (st, e) => { const r = clone.key(st, e); if (r && r !== 'miss') st.kit.seeds.push({ k: r.need, x: r.x, y: r.y }); return r; },
    still: (c, st) => { const k = st.kit; S.card(c, 'like' + k.hue + k.all.map((o) => o.k).join(''), 196, 122, 196, 232, 'cream', (d) => { U.text(d,
      T.tile.like, 98, 38, 27, '#a8583c');
      k.all.forEach((o, i) => tile(d, 17 + (i % 4) * 41, 54 + (i >> 2) * 41, 39, o.k, k.hue)); });
    S.card(c, 'tray', 424, 116, 410, 410, 'nav'); k.seeds.forEach((o) => { if (!o.i && o.i !== 0) return; lay(c, st, o.k, o.x, o.y, 1); });
    st.targets.forEach((t) => S.paste(c, 'hole', 100, 100, (d) => P(d, V.box2(-45, -45, 90, 90, 8), '#1d5a62', 0), t.x, t.y, 1, 0, 0));
    S.say(c, T.clip, 294, 392, 27); panel(c); },
    draw: (c, st) => { const k = st.kit; st.targets.forEach((t) => { if (t.grown === undefined) return;
      const up = Game.scene.lite ? 1 : Math.min(1, 0.6 + (st.t - t.born) * 3); lay(c, st, t.grown, t.x + S.wag(st, t.grown === t.need ? 0 : t.born + 0.2),
        t.y, up); });
    if (k.sel) S.ring(c, k.sel.x, k.sel.y, 92, 92, '#fff3a8');
    if (k.clip !== null) lay(c, st, k.clip, 294, 462, st.t - (k.clipAt || 0) < 0.4 && !Game.scene.lite ? 1.15 : 1); panel(c, st); }, front: lack };

  // ---- แท่นโคลน คิดเอง: คลิกของ Ctrl+C คลิกที่ว่างในสวน Ctrl+V กี่ชิ้นก็ได้ แล้วกดเสร็จแล้ว
  const LAWN = [570, 392, 272, 132], DONE = [580, 578], SRC = (i) => [442 + i * 92, 168], SPOTS = [[400, 380], [500, 330], [600, 420], [700, 350], [765, 400],
    [480, 450], [680, 470],
    [600, 310], [390, 440], [580, 490]];
  const THINGS = ['ต้นไม้', 'ดอกไม้', 'บ้าน', 'ไก่', 'แมว', 'หมา', 'รถ', 'ช้าง', 'วัว', 'ลิง'];
  S.garden = (n, rnd, st) => { const src = [THINGS[st.set % 3], ...R.shuffle(THINGS.filter((w, i) => i !== st.set % 3), rnd).slice(0, 3)];
    return S.one(n, src.join(), { rule: 'garden', src, items: [], clip: null, sel: null }, LAWN[0], LAWN[1]); };
  const taken = (k, x, y) => k.items.some((o) => Math.hypot(o.x - x, o.y - y) < 52), lawn = (e) => Math.hypot((e.x - LAWN[0]) / LAWN[2],
    (e.y - LAWN[1]) / LAWN[3]) < 0.95,
    enough = (st) => st.kit.items.length >= cfg(st).make;
  S.rules.garden = { duo: 'clone', keys: () => KEYS, wab: () => null,
    warm: () => KEYS.forEach((k) => Game.duo.cap(Q.canvas(4, 4)[1], k, 0, 0, 0)), begin: (st) => S.goal(st, T.garden),
    focus: (st) => { const k = st.kit, n = k.items.length, w = k.src[(n >> 1) % 4], [x, y] = SRC(k.src.indexOf(w)); if (enough(st)) return { x: DONE[0],
      y: DONE[1], r: 80,
      word: T.done, secret: true }; if (k.clip !== w) return k.sel && k.sel.w === w ? { ...press(x - 70, y + 82, 'ControlLeft', 'KeyC') } : { x, y, r: 46,
        word: T.source };
      if (k.sel && !k.sel.w && !taken(k, k.sel.x, k.sel.y)) return press(k.sel.x, k.sel.y - 90, 'ControlLeft', 'KeyV'); const p = SPOTS.find((q) => !taken(k,
        ...q));
      return p ? { x: p[0], y: p[1], r: 48, word: T.spot } : null; },
    down: (st, e) => { const k = st.kit, i = k.src.findIndex((_, j) => S.near(e, ...SRC(j), 84, 88)); if (enough(st) && S.near(e, ...DONE, 200,
      64)) return st.targets[0];
      const o = k.items.slice().sort((a, b) => b.y - a.y).find((q) => S.near(e, q.x, q.y - 14, 56, 60));
      if (i >= 0) k.sel = { w: k.src[i], x: SRC(i)[0], y: SRC(i)[1] }; else if (o) k.sel = { w: o.w, x: o.x, y: o.y - 20 };
        else if (lawn(e)) k.sel = { x: e.x, y: e.y };
      else return null; Hint.hit(); return null; },
    key: (st, e) => { const k = st.kit, note = (t) => { S.note(st, 580, 300, t); return 'miss'; }; if (e.repeat || !/^Key[CVZ]$/.test(e.code)) return null;
      if (!e.mod) { st.lack = st.t; return note(T.withCtrl); } if (e.code === 'KeyZ') { if (k.items.length) { k.items.pop(); Hint.hit();
        } else note(T.noUndo); return null; }
      if (e.code === 'KeyC') { if (!k.sel || !k.sel.w) return note(T.thingFirst); k.clip = k.sel.w; k.clipAt = st.t; Hint.hit(); return null; }
      if (!k.clip) return note(T.copyFirst); if (!k.sel || k.sel.w) return note(T.spotFirst); const { x, y } = k.sel; if (taken(k, x, y)) { S.note(st, x,
        y - 60, T.full); return null; }
      k.items.push({ w: k.clip, x, y, at: st.t }); Hint.hit(); return null; },
    still: (c, st) => { S.paste(c, 'lawn', 640, 320, (d) => { P(d, V.disc(0, 12, LAWN[2] + 22, LAWN[3] + 16), '#8a5a3c', 8); P(d, V.disc(0, 0, LAWN[2],
      LAWN[3]), '#6fbf5e', 4);
        }, LAWN[0], LAWN[1], 1);
      S.card(c, 'src', 390, 116, 380, 104, 'cream'); st.kit.src.forEach((w, i) => S.pic(c, w, ...SRC(i), 76)); S.say(c, T.clip, 262, 142, 26); panel(c); },
    draw: (c, st) => { const k = st.kit, play = st.phase === 'play', hop = (i) => (play || Game.scene.lite ? 0 : Math.abs(Math.sin(st.t * 5 + i)) * 20);
      k.items.map((o, i) => [o, i]).sort((a, b) => a[0].y - b[0].y).forEach(([o, i]) => { const g = Game.scene.lite ? 1 : Math.min(1, 0.4 + (st.t - o.at) * 3);
        S.pic(c, o.w, o.x, o.y - 24 - hop(i), 96 * g); });
      if (play && k.sel) { const s = k.sel; if (s.w) S.ring(c, s.x, s.y, 84, 90, '#ffb03a'); else { c.setLineDash([12, 9]); S.ring(c, s.x, s.y, 76, 60,
        '#fff3a8'); c.setLineDash([]); } }
      if (k.clip) S.pic(c, k.clip, 262, 204, 80); panel(c, st);
      if (enough(st) && play) S.btn(c, st, T.done, ...DONE, 190, 'go', true); }, front: lack };
})();
