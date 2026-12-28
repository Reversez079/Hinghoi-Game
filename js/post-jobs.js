// งานสั้นของไปรษณีย์ งานละ 20-40 วินาที  ส่วนใหญ่ยืมโซนของด่าน 1-8 มาฉากเดียว ที่เขียนเองคือซอง ช่องหย่อนพัสดุ และจ่าหน้าซอง
(function () {
  const Game = window.Game, Art = window.Art, T = Game.text, W = T.post, C = Game.config, Stage = Game.stage, R = Game.rounds, S = Game.store, Hint = Game.hint,
    Scene = Game.scene, U = Art.board, V = Art.view, D = Art.paperProps, Q = Art.paper, P = Game.post, B = V.box2, PL = U.PLUM, two = () => Game.players.two(),
    LR = Game.duo.kit.LR, SK = P.SKILLS, at = P.at;
  const wab = (c, s) => { if (!s.duo) Scene.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', 108, 262, 1.16, s.hop(1)); };
  const OFFICE = [{ art: 'pigeon', x: 0, z: 2, k: 1.55, w: 640, h: 360 }];

  // ---- ยืมโซนเดิม  skip = ข้ามไปใช้ฉากที่ยากขึ้น  way = ยืมวิธีเล่นซ้ำของโซนนั้นมาเป็นวิธีหลัก
  Object.entries(C.post.jobs).forEach(([no, [from, over, more]]) => { const sid = from.slice(0, 2), base = Stage.zone(sid, from.slice(3)); if (!base) return;
    const { skip, way } = more || {}, own = way && base.ways[way], play = T.play[from], lay = base.layout;
    const def = { ...base, set: base.set || Stage.all[sid].set, keep: true, ways: { main: own ? { ...own, plan: own.plan || R.ways[way],
      duo: own.duo || Game.duo.BY[way] || base.duo } : base.ways.main } };
    if (skip) def.layout = (a, b, c, n, set) => lay(a, b, c, n + skip, set);
    P.add(+no, def, { ...C.zones[from], ...over }, { ...play, goal: (way && play[way]) || play.goal }); });
  // 63 ตั้งชื่อ บันทึก แล้วเดินตามที่อยู่ไปหากล่อง
  { const base = Stage.zone('s6', 1); P.add(63, { ...base, set: Stage.all.s6.set, keep: true, ways: { main: base.ways.main }, layout: (n, rnd,
    st) => (n ? S.walk(0, rnd, st)
    : S.boxing(0, rnd, st)) }, { ...C.zones.s6z1, count: 2, deep: [3, 3] }, { ...T.play.s6z1, can: W.can63 }); }

  // ---- 11-13 ประทับตราซอง: เป้าเป็นซอง ชนิด = สี x 4 + รูป บวก 16 = ตัวหลอก ไม่มีตราแม้จบฉากแล้ว
  const kinds = (set, n) => R.shuffle(Array.from({ length: 16 }, (_, i) => i), Q.rng(set * 131 + 17)).slice(0, n);
  const mail = { act: 'click', duo: 'wind', bare: true, keep: true, props: OFFICE, box: [124, 88], kinds: (set) => kinds(set, 5), look: (c, k,
    kind) => P.mail(c,
    kind % 16, k === 'on' && kind < 16), icon: (c, on) => D.stamp('chick', on, P.COL.chick)(c), avoid: [[262, 540, 100]], cast: (c, _, s) => wab(c, s) };
  const post = (no, scenes) => P.add(no, { ...mail, layout: (sizes, avoid, rnd, n, set) => { const k = kinds(set, 5);
    return Stage.spread(sizes, avoid, rnd).map((t, i) => ({ ...t, kind: k[i] })); } }, { scenes }, { can: T.play.s1z3.can });
  post(11, [[124, 118, 112, 108, 104]]); post(12, [[66, 62, 58, 54, 50]]);
  // 13 คลิกเฉพาะใบที่เหมือนตัวอย่างทั้งสีและรูป  สองคน: คนแป้นเปิดตัวอย่าง
  const like = (set) => { const [a] = kinds(set, 1), c = Math.floor(a / 4), p = a % 4, o = (n, k) => (n + k) % 4;
    return [a, a, a, c * 4 + o(p, 1), c * 4 + o(p, 2), o(c, 1) * 4 + p, o(c, 2) * 4 + p, o(c, 3) * 4 + p].map((k, i) => (i < 3 ? k : k + 16)); };
  Stage.acts.match = { ...Stage.acts.click, bot: (st, t) => [{ do: 'click', x: t.x, y: t.y }], down: (e,
    st) => { const t = Stage.acts.click.down(e, st); if (!t || t === 'miss' || t.kind < 16) return t;
    t.shake = 0.5; return 'miss'; } };
  P.add(13, { ...mail, act: 'match', duo: 'slip', kinds: (set) => [...new Set(like(set))], avoid: [[262, 540, 100], [262, 190, 130]],
    layout: (sizes, avoid, rnd, n, set) => { const k = R.shuffle(like(set), rnd), list = Stage.spread(sizes, avoid, rnd).map((t, i) => ({ ...t, kind: k[i] }));
      return { list, order: list.map((_, i) => i).filter((i) => k[i] < 16) }; },
    ways: { main: { plan: (st, def) => ({ ...R.ways.main(st, def), secret: true, trial: false, above: (c) => { const k = like(st.set)[0], shut = st.turn();
      U.put(c, ['like', k, shut].join(), 230, 230, 274, 190, 1, (d) => { U.card(d, -86, -76, 172, 156, 'cream', 14); U.text(d, W.like, 0, -40, 27, '#a8583c');
        if (shut) U.text(d, '?', 0, 50, 84, '#c9a890'); else at(d, 0, 24, 1.05, (g) => P.mail(g, k, false)); }); } }) } } },
  { scenes: [[96, 96, 96, 96, 96, 96, 96, 96]] }, { can: T.play.s1z3.can });

  // ---- 31 32 หย่อนกล่องลงช่อง และ 83 จดหมายหลอก: กติกาเดียวกันบนท่า store
  // kit: { bins: [{ key, name, who, x }], face มีรูปเพื่อนบนกล่อง, mail จดหมายใบใหญ่ทีละใบ }  เป้า: { need = key ของช่อง, name, card: [จาก, บรรทัด 1, บรรทัด
  // 2] }
  const CHUTE = [['#8fdc9a', '#3a8a5c'], ['#a898f4', '#5a46b8'], ['#7cc8ff', '#2f78b8']], FOOT = 414, BIG = 1.12,
    bins = (list) => { const gap = list.length > 2 ? 268 : 350;
    return list.map(([key, name, who], i) => ({ key, name, who, x: 640 + (i - (list.length - 1) / 2) * gap })); };
  const chute = (c, b, i, x, y, k) => S.paste(c, 'chute' + b.key + i, 220, 290, (d) => { d.translate(0, 128); D.chute(b.name,
    (e) => { if (b.who) U.face(e, b.who, 0, 4, 74);
    else at(e, 0, 2, 0.5, b.key === 'safe' ? P.heart : (g) => { Q.line(g, [[-34, -34], [34, 34]], 16, '#fff'); Q.line(g, [[34, -34], [-34, 34]], 16, '#fff');
      }); },
  b.key === 'trap' ? ['#ff9a86', '#c8403a'] : CHUTE[i])(d); }, x, y - 128 * k, k, 0, 0);
  const parcel = (c, t, col, x, y, k) => S.paste(c, 'parcel' + t.need + !!col, 170, 160, (d) => { D.parcel(col ? '' : t.name, col)(d);
    if (col) { V.piece(d, V.disc(0, 6, 42), '#fffaf0', 4); U.face(d, t.who, 0, 6, 88); } }, x, y, k);
  const letter = (c, t, x, y, k) => S.paste(c, 'letter' + t.card.join(), 430, 210, (d) => { U.card(d, -196, -84, 392, 168, 'cream', 12);
    U.text(d, `${W.sender} ${t.card[0]}`, -174, -42, 27, '#a8583c', 'left'); Q.line(d, [[-176, -24], [176, -24]], 3, 'rgba(168,104,60,.4)');
    U.text(d, t.card[1], -174, 16, 31, PL, 'left'); U.text(d, t.card[2], -174, 62, 31, PL, 'left'); }, x, y, k);
  const hitBin = (st, e) => st.kit.bins.findIndex((b) => S.near(e, b.x, FOOT - 130, 210, 290)), binOf = (st,
    t) => st.kit.bins.findIndex((b) => b.key === t.need);
  const thing = (c, st, t, x, y, k) => (st.kit.mail ? letter(c, t, x, y, k) : parcel(c, t, st.kit.face && CHUTE[binOf(st, t)], x, y, k));
  const grab = (st, e) => (st.kit.mail ? [st.targets[st.next]] : st.targets).find((t) => !t.done && S.near(e, t.x, t.y, ...(st.kit.mail ? [392, 160] : [128,
    120])));
  S.rules.chute = { duo: 'chute', keys: () => LR,
    warm: (c, kit, list) => { kit.bins.forEach((b, i) => chute(c, b, i, 0, 0, 1)); list.forEach((t) => thing(c, { kit }, t, 0, 0, 1)); },
    begin: (st) => { st.open = two() ? st.kit.bins.length - 1 : -1; },
    wab: (st) => { const b = st.kit.bins[st.open]; return b ? [b.x - 100, FOOT - 6, 74] : null; },
    focus: (st) => { const t = st.held || st.targets[st.next], k = binOf(st, t), b = st.kit.bins[k], secret = !st.kit.face;
      if (two() && st.open !== k && !st.held) return { ...S.arrow(st.open < 0 ? 0 : st.open, k, b.x, FOOT - 70), secret };
      return { x: t.x, y: t.y, r: 66, word: W.drop(b.name), how: 'hold', path: [[t.x, t.y], [b.x, FOOT - 110]], secret }; },
    key: (st, e) => { const d = S.dir(e.code); if (two() && d) st.open = Math.max(0, Math.min(st.kit.bins.length - 1, st.open + d)); return null; },
    down: (st, e) => { const t = grab(st, e); if (!t) return hitBin(st, e) >= 0 ? null : 'miss'; st.held = t; st.next = st.targets.indexOf(t);
      st.off = [e.x - t.x, e.y - t.y]; st.hand = { x: t.x, y: t.y }; Hint.busy(); return null; },
    move: (st, e) => { if (st.held) st.hand = { x: Math.max(210, Math.min(1070, e.x - st.off[0])), y: Math.max(140, Math.min(570, e.y - st.off[1])) };
      return null; },
    up: (st, e) => { const t = st.held; if (!t) return null; st.held = null; const k = e ? hitBin(st, st.hand) : -1, b = st.kit.bins[k]; if (!b) return null;
      if (two() && st.open !== k) { b.no = st.t; S.note(st, b.x, 300, W.shut); Hint.busy(); return null; }
      if (b.key !== t.need) { b.no = st.t; S.note(st, b.x, 300, st.kit.mail ? (t.need === 'safe' ? W.isSafe : W.isTrap) : W.wrong(t.name)); return 'miss'; }
      b.at = st.t; t.x = b.x; t.y = FOOT - 110; return t; },
    draw: (c, st) => { const h = st.held, over = two() ? st.open : h ? hitBin(st, st.hand) : -1; st.kit.bins.forEach((b, i) => {
      const k = BIG * (b.at && st.t - b.at < 0.4 && !Scene.lite ? 1 + Math.sin((st.t - b.at) * 7.8) * 0.07 : 1); chute(c, b, i, b.x + S.wag(st, b.no), FOOT, k);
      if (over === i && st.phase === 'play') S.ring(c, b.x, FOOT - 138, 212, 296, two() ? null : '#ffe07a'); });
    S.paste(c, 'belt', 910, 110, (d) => { d.translate(0, 34); D.belt(d); }, 640, 586, 1, 0, 0);
    st.targets.forEach((t, i) => { if (t.done || t === h || (st.kit.mail && i !== st.next)) return; thing(c, st, t, t.x, t.y, st.kit.mail ? 1 : 0.95); });
    if (h) thing(c, st, h, st.hand.x, st.hand.y, st.kit.mail ? 0.8 : 1.04); } };
  S.rules.trap = { ...S.rules.chute, duo: 'guard' };
  const drop = (no, layout, can) => P.add(no, { act: 'store', duo: 'store', props: OFFICE, bare: true, keep: true, layout: (n, rnd, st) => layout(rnd, st),
    look: () => {}, icon: (c, on) => { c.save(); if (!on) c.globalAlpha = 0.35; at(c, 0, 0, 0.72, no === 83 ? D.envelope : D.parcel('')); c.restore(); },
    cast: (c, _, s) => { if (!s.duo) Scene.actor(c, 'wab', s.fin ? 'happy' : 'normal', 96, 222, 1.16, s.hop(1)); }, ways: { main: { plan: S.plan } } },
  { count: 1, gap: 0.8 }, { can, word: (t, st) => st.ask });
  const sort = (n, face) => (rnd, st) => { const pool = [...W.bins, ...W.bins], list = pool.slice(st.set % W.bins.length,
    (st.set % W.bins.length) + n).map(([who, name]) => [who, name, who]),
    fold = bins(list), order = R.shuffle([...fold.keys(), ...fold.keys()].slice(0, 4 + (n > 2 ? 1 : 0)), rnd), gap = order.length > 4 ? 150 : 170;
  return { list: order.map((k, i) => ({ s: 100, x: 650 + (i - (order.length - 1) / 2) * gap, y: 506, need: fold[k].key, name: fold[k].name,
    who: fold[k].who })),
    kit: { rule: 'chute', bins: fold, face } }; };
  drop(31, sort(2, true), T.play.s3z2.can); drop(32, sort(3, false), T.play.s3z2.can);
  drop(83, (rnd, st) => { const turn = (l, n) => [...l, ...l].slice(st.set % l.length, (st.set % l.length) + n), a = turn(W.good,
    2).map((card) => ({ card, need: 'safe' })),
    b = turn(W.bad, 2).map((card) => ({ card, need: 'trap' })); return { list: R.shuffle([...a, ...b], rnd).map((t) => ({ ...t, s: 120, x: 640, y: 500 })),
    kit: { rule: 'trap', mail: true, bins: bins([['safe', W.safe], ['trap', W.trap]]) } }; }, W.can83);

  // ---- 23 ดูแลหน้าบ้าน: ดูหน้าตาของแล้วเลือกท่าเอง ไม่บอกท่าจนกว่าจะติด  ท่า care = ห่วงกับกระดิ่งใช้ท่า knock ตู้เสีย (มี list) ใช้ท่า tool
  // ชนิด 0-2 ประตูมีห่วง 3-4 กระดิ่ง 5-7 ตู้เสีย ตามลำดับใน BAD
  const A = Stage.acts, BAD = ['fix', 'paint', 'wash'], DOORS = [['knock', 0], ['knock', 1], ['knock', 2], ['bell', 2], ['bell', 0]],
    by = (t) => (t.list ? A.tool : A.knock), told = () => { const h = Hint.state(); return h.trail || h.demo; };
  A.care = { quiz: true, how: (t, st) => (told() ? by(t).how(t, st) : ''), begin: (st) => { A.knock.begin(st); A.tool.begin(st); },
    down: (e, st) => { const t = st.near(e.x, e.y); if (st.menu && e.button === 'left') return A.tool.down(e, st); if (t && t.list) return A.tool.down(e, st);
      st.menu = null; if (t && !t.done && e.button === 'right') { Hint.wrongButton(); st.miss(t); return null; } return A.knock.down(e, st); },
    tick: (st) => A.knock.tick(st), front: (c, st) => { A.knock.front(c, st); A.tool.front(c, st); },
    point: (st, t, h) => by(t).point(st, t, h), bot: (st, t) => by(t).bot(st, t) };
  const yard = (c, k, kind) => { const on = k === 'on'; c.save(); c.translate(0, 118); if (kind > 4) D.postbox(on ? '' : BAD[kind - 5])(c);
    else D.door(on ? 'open' : DOORS[kind][0], DOORS[kind][1])(c); c.restore(); if (!on || kind > 4) return;
    c.save(); c.beginPath(); c.rect(-69, -100, 138, 218); c.clip(); U.face(c, 'chick', 0, 60, 150); c.restore(); };
  P.add(23, { act: 'care', duo: 'porch', set: 'sptown', keep: true, leave: 'down', box: [168, 236], kinds: 8, look: yard, icon: (c,
    on) => { c.scale(0.52, 0.52); yard(c, on ? 'on' : 'off', 5); },
    props: [{ art: 'tree', x: -520, z: 1.9, k: 1.2 }, { art: 'tree', x: 540, z: 1.9, k: 1.2 }],
    // ห่วง กระดิ่ง และตู้เสียสองอาการมีทุกครั้ง อย่างที่ห้าเปลี่ยนตามชุดโจทย์
    layout: (sizes, avoid, rnd, n, set) => { const bad = R.shuffle([5, 6, 7], rnd), ring = 3 + Math.floor(rnd() * 2), knock = Math.floor(rnd() * 3),
      kinds = R.shuffle([knock, ring, bad[0], bad[1], [bad[2], (knock + 1) % 3, 7 - ring][set % 3]], rnd);
    return sizes.map((s, i) => { const kind = kinds[i], box = kind > 4; return { s, kind, wide: box ? 104 : 86, bell: kind === 3 || kind === 4,
      x: 690 + (i - 2) * 158,
      y: i % 2 ? 412 : 392, ...(box ? { need: BAD[kind - 5], list: ['paint', 'fix', 'wash'] } : {}) }; }); },
    ways: { main: { plan: (st, def) => ({ ...R.ways.main(st, def), secret: true, trial: false, begin: () => Hint.reset(3) }) } },
    cast: (c, _, s) => { if (!s.duo) Scene.friend(c, 'mole', 'awake', 180, 226, 1.12, s.hop(0)); } },
      { scenes: [[92, 92, 92, 92, 92]], gap: [0.9], ease: [0.2, 0, 0] },
  { word: (t, st) => (t.list ? T.play.s2z3 : T.play.s2z1).word(t, st) });

  // ---- 41-43 จ่าหน้าซอง: พิมพ์ลงบนซอง  สองคน: คนแป้นพิมพ์ คนเมาส์ติดแสตมป์ ประทับตรา แล้วปิดผนึกทีละอย่าง
  const ROW = [54, 142, 218], TRAY = [238, 226];
  const envelope = (X, words, who) => { const Y = 122, last = words.length - 1, lead = [W.to, W.at, W.no], y = (i) => Y + (last > 1 ? ROW[i] : [66, 166][i]),
    boxW = (i) => (i ? 330 : 222),
    SPOT = [X + 412, Y + 68], SEAL = [X + 440, Y + (last > 1 ? 246 : 254)], mark = (n) => ['drag', 'mark', 'seal'][n];
  const spot = (st) => (mark(st.k) === 'seal' ? SEAL : SPOT), stuck = (st, n) => (two() ? st.k > n || (st.k === n && (st.picked ||
    /clear|end|over/.test(st.phase)))
    : /end|over/.test(st.phase)), big = 0.84;
  const stamp = (c, x, y) => U.put(c, 'poststamp' + who, 110, 120, x, y, 1, (d) => { d.scale(big, big); D.stamp(who, true, P.COL[who])(d); });
  return { tiles: null, card: [X + 92, Y + (last > 1 ? 292 : 292)], burst: (st) => [X + 200, y(st.k)], icon: (c,
    on) => { c.save(); if (!on) c.globalAlpha = 0.35; D.envelope(c); c.restore(); },
    dark: () => 0.45, stamp: (st) => [0, 1, 2].map((n) => +stuck(st, n)).join(), glow: () => ({ x: X + 240, y: 280, r: 720, a: 1 }),
    over: (c, st) => { U.card(c, X, Y, 484, 284, 'cream', 14); words.forEach((_, i) => { U.text(c, lead[i], X + 26, y(i) + 12, 30, '#a8583c', 'left');
      V.piece(c, B(X + 118, y(i) - 32, boxW(i), 62, 10), i === st.k && st.phase === 'play' ? '#fff' : '#f4ead8', 3); });
    if (stuck(st, 0)) stamp(c, ...SPOT); else { c.save(); c.translate(...SPOT); c.scale(big, big); D.stamp(who, false)(c); c.restore(); }
    if (last > 0 && stuck(st, 1)) { c.save(); c.strokeStyle = '#d9364a'; c.lineWidth = 6; V.disc(SPOT[0] - 14, SPOT[1] + 18, 32)(c); c.stroke();
      c.lineWidth = 3;
      V.disc(SPOT[0] - 14, SPOT[1] + 18, 22)(c); c.stroke(); c.restore(); }
    if (last > 1 && stuck(st, 2)) V.piece(c, V.disc(...SEAL, 24), '#e2493b', 5); },
    front: (c, st) => { words.forEach((w, i) => { const x = X + 134, yy = y(i) + 14, px = 42, ch = [...w], n = i < st.k ||
      /clear|hang|end|over/.test(st.phase) && i === st.k ? ch.length
      : i === st.k ? st.w.i : -1; if (n < 0) return; const ok = ch.slice(0, n).join(''); U.text(c, w, x, yy, px, 'rgba(107,47,60,.34)', 'left');
    U.text(c, ok, x, yy, px, '#2f8a3e', 'left'); if (i !== st.k || st.phase !== 'play') return; const e = x + U.width(c, ok, px);
    if (Scene.lite || st.t % 1 < 0.6) { c.fillStyle = '#d9493d'; c.fillRect(e + 1, yy - 38, 4, 48); }
    const b = st.w.bad; if (b && b.t < 1.1 && b.ch) U.put(c, 'bad' + b.ch, 90, 90, e + 26 + Math.sin(b.t * 40) * 6 * Math.max(0, 1 - b.t * 2), yy - 66, 1,
      (d) => {
      V.piece(d, B(-27, -30, 54, 58, 10), '#ffb0a0', 5); U.text(d, Art.lone(b.ch), 0, 14, 38, '#a8241c'); }); }); },
    cast: (c, st, hop) => { Scene.actor(c, 'wab', st.mood, 104, two() ? 1010 : X - 92, 1.9, hop(1)); if (last < 2 && !two()) Scene.friend(c, 'worm', 'awake',
      160, 980, 1.9, hop(0)); },
    mate: { after: true, event: (st, kind, e) => { const [x, y0] = spot(st), hit = (a, b, r) => Math.hypot(e.x - a, e.y - b) < r; if (mark(st.k) !== 'drag')
      return kind !== 'down' || e.button !== 'left' ? null : hit(x, y0, 56) ? 'ok' : 'miss';
    if (kind === 'down') { if (e.button === 'left' && hit(...TRAY, 62)) { st.drag = [e.x, e.y]; return null; } return 'miss'; } if (!st.drag) return null;
    if (kind === 'move') { st.drag = [e.x, e.y]; return null; } if (kind !== 'up') return null; st.drag = null; return hit(x, y0, 84) ? 'ok' : null; },
    draw: (c, st) => { if (st.phase !== 'hang' || st.picked) return; const m = mark(st.k), [x, y0] = spot(st), k = Scene.lite ? 0 : Math.sin(st.t * 6) * 4;
      if (m === 'drag') { U.put(c, 'posttray', 170, 170, ...TRAY, 1, (d) => U.card(d, -62, -66, 124, 132, 'nav', 14)); stamp(c, ...(st.drag || TRAY)); }
      S.ring(c, x, y0, (m === 'seal' ? 66 : 96) + k, (m === 'seal' ? 66 : 106) + k, '#ffb03a'); U.putSign(c, x + (m === 'seal' ? 40 : 56), y0, 'right', W[m],
        m === 'drag' ? 'hold' : 'left'); },
    bot: (st) => { const [x, y0] = spot(st); return mark(st.k) === 'drag' ? [{ do: 'drag', x: TRAY[0], y: TRAY[1], to: [[x, y0]] }] : [{ do: 'click', x,
      y: y0 }]; } } }; };
  const write = (no, make, X, o) => P.add(no, { props: OFFICE, look: () => {}, finale: (q) => { const [set] = R.deal(q.id, R.SETS), rnd = R.rng(q.id, set, 0),
    words = make(set, rnd),
    play = T.play[q.id], who = SK[(set + no) % SK.length]; return Game.typing.run({ ...q, set, first: true, words, per: words.length, skin: envelope(X, words,
      who),
    can: play.can, goal: () => play.goal, coach: no > 41 ? 2 : 0, mix: no > 41, teach: 1, fingers: true, ...o }); } }, {}, { can: T.play.s4z1 ? W.can41 : '' });
  const name = (k) => T.sign.friends[k], some = (l, set) => l[set % l.length];
  write(41, (set) => [name(some(W.easy, set))], 400); write(42, (set) => [name(some(W.easy, set)), some(W.where, set)], 400);
  write(43, (set, rnd) => [name(some(SK, set)), some(W.where, set + 5), String(12 + Math.floor(rnd() * 86))], 330, { pad: (st) => st.k === 2 });
})();
