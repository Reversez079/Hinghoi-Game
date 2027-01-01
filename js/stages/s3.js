// ด่าน 3 สวนผลไม้: เก็บลงตะกร้า ลากใส่รถ ไปตลาด จอจริง  ท่าทั้งหมดอยู่ใน js/drag.js และ js/drag-more.js
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, shuffle = Game.rounds.shuffle, C = Game.config,
    Z = C.zones, A = Game.stage.acts, Scene = Game.scene;
  const KIND = ['apple', 'pear', 'plum'], own = { bare: true, kinds: 1, look: () => 0 }; // own = ท่าวาดของเองทั้งหมด
  const wab = (S, c, s) => s.duo || S.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', 108, 262, 1.16, s.hop(1));
  // ผลไม้ n ผล มีครบทุกชนิดใน list อย่างน้อยอย่างละผล
  const mix = (n, list, rnd) => shuffle([...list, ...Array.from({ length: n }, () => list[Math.floor(rnd() * list.length)])].slice(0, n), rnd);

  // z1: ผลไม้อยู่บนต้น 11 ที่ ตะกร้าเรียงบนพื้น
  const TREE = [[318, 268], [372, 212], [446, 186], [520, 222], [392, 290], [462, 268], [540, 294], [840, 262], [910, 232], [978, 268], [908, 306]],
    ROW = [[640], [610, 810], [560, 745, 930]];
  const orchard = (sizes, avoid, rnd, n, set) => { const m = Z.s3z1.bins[n],
    kinds = shuffle(KIND, rnd).slice(0, m), at = n ? shuffle(TREE, rnd) : [TREE[(set * 4 + 5) % 11]],
    need = mix(sizes.length, kinds, rnd); return { kit: { bins: kinds.map((k, i) => ({ need: k, x: ROW[m - 1][i], y: 520 })) },
    list: sizes.map((s, i) => ({ s, need: need[i], x: at[i][0] + Math.round((rnd() - 0.5) * 2), y: at[i][1] + Math.round((rnd() - 0.5) * 2) })) }; };

  // z2: ผลไม้อยู่ห่างรถตามช่วง far ของฉาก บนต้นหรือตกอยู่บนหญ้า ไม่ทับรถ อืด และวับ
  const CARTS = [[640], [480, 760], [560, 780], [470, 800], [800, 460]], Y = 505,
    CROWN = [[350, 248, 136, 62], [698, 268, 84, 38], [927, 276, 76, 38]], // พุ่มไม้สามต้น
    onGround = (x, y, cx) => CROWN.some(([a, b, w, h]) => ((x - a) / w) ** 2 + ((y - b) / h) ** 2 < 1) || (y > 440 && x > 370 && Math.abs(x - cx) > 170
    && !(x > cx && x < cx + 350)),
    // ตามใบสั่ง: ต้นไม้หลบไปขวา ใบสั่งอยู่ซ้ายบน
    offSlip = (x, y, cx) => (((x - 520) / 132) ** 2 + ((y - 250) / 62) ** 2 < 1 && x > 442) || ((x - 927) / 76) ** 2 + ((y - 276) / 38) ** 2 < 1
      || (y > 440 && y < 540 && x > 380 && x < cx - 170);
  const haul = (sizes, avoid, rnd, n, set, bill) => { const cx = bill ? 800 + (set % 3) * 14 : CARTS[n][set % CARTS[n].length] + Math.round((rnd() - 0.5) * 20),
    [lo, hi] = bill ? Z.s3z2.order.far : Z.s3z2.far[n], free = bill ? offSlip : onGround, need = bill || mix(sizes.length, KIND, rnd); let list = [];
    const fill = () => { list = []; sizes.forEach((s, i) => { let best = null; for (let k = 0; k < 400; k++) {
      const x = 215 + rnd() * 850, y = 180 + rnd() * 370, d = Math.hypot(x - cx, y - Y + 40); if (!free(x, y, cx) || d < lo || d > hi) continue;
      const room = Math.min(160, ...list.map((o) => Math.hypot(o.x - x, o.y - y))); if (!best || room > best.room) best = { x: Math.round(x), y: Math.round(y),
        d, room }; if (room === 160) break; } list.push({ s, need: need[i], ...best }); }); };
    for (let k = 0; k < 30 && !(list.length && list.every((t) => t.room > t.s + 4)); k++) fill(); // วางใหม่ถ้าชิดกันเกินไป
    return { kit: { cart: { x: cx, y: Y } }, list: list.sort((a, b) => a.d - b.d) }; };

  // z3: ความสูงของทางที่ 7 จุด 0 = ริมรั้ว 1 = หน้าเวที กลับบนล่างได้อีกเท่าตัว
  const WAVE = [[0.9, 0.95, 0.1, 0.1, 0.8, 0.9, 0.5], [0.1, 0.1, 0.9, 0.2, 0.95, 0.3, 0.5], [0.9, 0.2, 0.2, 0.95, 0.9, 0.1, 0.6],
    [0.5, 0, 0.6, 1, 0.3, 0.1, 0.7], [0.2, 0.9, 0.1, 0.9, 0.1, 0.9, 0.6], [0.6, 0.6, 0, 0.7, 1, 0.4, 0.2]];
  // เส้นทางผ่าน 7 จุด deep = ลงจากริมรั้วได้กี่พิกเซล  lane = ช่วงที่รถวิ่ง all = วาดทั้งเส้น
  const path = (h, rnd, deep) => { const q = h.map((v, i) => [260 + i * 110 + (rnd() - 0.5) * 24, 474 + v * deep + (rnd() - 0.5) * 8]),
    all = A.road.trace([[150, q[0][1]], ...q, [1030, 560], [1130, 570]]), from = all.findIndex((p) => p[0] >= 264), to = all.findIndex((p) => p[0] >= 850);
    return { all, lane: all.slice(from, to + 1) }; };
  const lane = (sizes, avoid, rnd, n, set) => {
    const k = (set * 5 + n * 3) % 12, up = k > 5, h = n ? WAVE[k % 6].map((v) => (up ? 1 - v : v)) : Array(7).fill(0.12 + set * 0.07),
      lv = Game.rounds.level('s3z3'),
      wide = Z.s3z3.wide[n] * (n > 1 ? [1.15, 1, 0.92][lv] : 1), { all, lane: road } = path(h, rnd, 100), L = (road.length - 1) * A.road.step;
    return { kit: { road, tail: all, wide }, list: sizes.map((s, i) => { const d = i === sizes.length - 1 ? L : Math.round(L * ((i + 1) / sizes.length
      + (rnd() - 0.5) * 0.08)), p = A.road.on(road, d), e = A.road.on(road, d - 12), a = Math.atan2(p[1] - e[1], p[0] - e[0]) + 1.571, r = wide / 2 + 12;
    return { s, d, x: Math.round(p[0]), y: Math.round(p[1]), a: [p[0] - Math.cos(a) * r, p[1] - Math.sin(a) * r],
      b: [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r] }; }) }; };
  // คนเดียว: วับบินไปรอที่ไม้กั้นอันถัดไปแล้วยกให้
  const keeper = (c) => { const st = Game.stage.now, i = Math.max(0, st.next), t = st.targets[i], p = i ? st.targets[i - 1] : t,
    u = Math.min(1, i ? (st.t - p.at) / 0.6 : 1), e = Game.scene.lite ? 1 : u * u * (3 - 2 * u), open = A.road.open(st, t);
  Game.duo.fly(c, p.a[0] + (t.a[0] - p.a[0]) * e - 6, p.a[1] + (t.a[1] - p.a[1]) * e - (open ? 74 : 58), 88, open ? 'happy' : 'normal', st.t); };

  // ---- วิธีเล่นซ้ำ
  const Q = Art.paper, V = Art.view, U = Art.board, T = Game.text, R = Game.rounds;
  // ใบสั่ง len ผล ชนิดละไม่เกิน 3 และผลหลอกอีก  คืนชนิดของผลทั้งหมด len ผลแรกคือที่สั่ง
  const bill = (len, all, rnd) => { const kinds = shuffle(KIND, rnd).slice(0, Math.min(3, len)), want = [...kinds]; while (want.length < len) {
    const k = kinds[Math.floor(rnd() * kinds.length)]; if (want.filter((q) => q === k).length < 3) want.push(k); }
  return [...want, ...mix(all - len, shuffle(KIND, rnd).slice(0, 2), rnd)]; };
  const page = (id) => ({ title: T.slip[id], w: 226, h: 250, sum: (c, k) => { c.scale(0.5, 0.5); D.fruit(k)(c); } });
  const GROVE = TREE.map(([x, y], i) => (i < 7 ? [x + 118, y] : [x, y])); // ต้นซ้ายขยับหลบใบสั่ง
  const pickList = ({ len, all, size }, rnd) => { const need = bill(len, all, rnd), at = shuffle(GROVE, rnd); return { order: [...Array(len).keys()],
    kit: { want: true, bins: [{ need: 'apple', sign: T.who3, x: 780, y: 520 }] }, list: need.map((k, i) => ({ s: size, need: k,
      x: at[i][0] + Math.round((rnd() - 0.5) * 4), y: at[i][1] + Math.round((rnd() - 0.5) * 4) })) }; };
  const shipList = ({ len, all, size }, rnd, n, set) => { const need = bill(len, all, rnd), got = haul(Array(all).fill(size), [], rnd, n, set, need);
    const list = got.list, order = []; need.slice(0, len).forEach((k) => order.push(list.findIndex((t, i) => t.need === k && !order.includes(i))));
    return { list, order, kit: { ...got.kit, want: true } }; };
  // จำว่าอยู่ใบไหน: เปิดให้ดูทุกใบ ปิดฝา แล้ววาง
  const recall = (st) => { const cfg = { ...C.ways.memo, ...Z.s3z1.memo }, lv = () => R.level('s3z1'); let wait = 0; const look = () => { st.phase = 'show';
    wait = cfg.look[lv()]; st.fresh = true; }; return { count: cfg.lens.length, secret: true, begin: look, look: () => { if (st.phase === 'play') look(); },
    make: (n, rnd) => { const kinds = shuffle(KIND, rnd), at = shuffle(TREE, rnd), need = mix(cfg.lens[n], kinds, rnd); return { kit: { lids: true,
      bins: kinds.map((k, i) => ({ need: k, x: ROW[2][i], y: 520 })) }, list: need.map((k, i) => ({ s: cfg.size[lv()], need: k,
        x: at[i][0] + Math.round((rnd() - 0.5) * 4), y: at[i][1] + Math.round((rnd() - 0.5) * 4) })) }; },
    tick: (dt) => { if (st.phase !== 'show' || Scene.open < 0.95 || st.targets.some((t) => t.show < 1)) return; wait -= dt; if (wait > 0) return;
      st.phase = 'play'; st.fresh = true; st.intro(); },
    low: () => (/play|show/.test(st.phase) ? { at: 'corner', say: '', look: T.peek, off: st.phase !== 'play' } : null) }; };
  // ต่อชิ้นกระดาษ: รูปของชุดเดียวกันห่างกัน 4 รอบถัดไปจึงไม่ได้รูปเดิม
  const CELL = { 2: [[300, 224], [508, 224], [300, 414], [508, 414]], 3: [250, 395, 540].flatMap((x) => [196, 338, 480].map((y) => [x, y])) };
  const jigsaw = (st) => { const cfg = Z.s3z2.pic; return { count: cfg.cols.length, clear: cfg.clear, end: cfg.clear,
    get secret() { return st.n > 0; }, make: (n, rnd) => { const cols = cfg.cols[n],
    at = shuffle(CELL[cols], rnd); return { kit: { cols, w: 408 / cols, h: 136, pic: (st.set + n * 4) % 12 }, list: shuffle([...Array(cols * 2).keys()], rnd)
      .map((k, i) => ({ k, ask: (st.set + n * 4) % 12, s: cols === 2 ? 150 : 117, x: at[i][0] + Math.round((rnd() - 0.5) * 10), y: at[i][1]
        + Math.round((rnd() - 0.5) * 10), tilt: (rnd() - 0.5) * 0.24, turns: 1 + Math.floor(rnd() * 3) })) }; },
    low: () => (/clear|end/.test(st.phase) ? { say: T.jig[D.JIG[st.kit.pic].name] + '!', big: true } : null) }; };
  // เป็ดข้ามทาง: ทางไม่ลงต่ำเกิน เป็ดจึงมีที่ยืนทั้งสองข้าง  เป้าสุดท้ายคือตลาด
  const pond = (st) => { const cfg = Z.s3z3.move; return { count: cfg.lens.length, tick: (dt) => st.targets.forEach((t) => A.road.march(st, t, dt)),
    above: (c) => st.targets.forEach((t) => { if (t.ducks) A.road.flock(c, st, t); }), make: (n, rnd) => { const k = (st.set * 5 + n * 3) % 12, m = cfg.lens[n],
      wide = cfg.wide[n], road = path(WAVE[k % 6].map((v) => (k > 5 ? 1 - v : v)), rnd, 62), L = (road.lane.length - 1) * A.road.step, list = [];
    for (let i = 0; i < m; i++) { const d = Math.round(L * ((i + 0.62) / (m + 0.35) + (rnd() - 0.5) * 0.06)), p = A.road.on(road.lane, d),
      q = A.road.on(road.lane, d
      + 96), ys = [0, 30, 60, 90, 120].map((e) => A.road.on(road.lane, d + 60 + e)[1]); list.push({ s: 80, d, x: Math.round(p[0]), y: Math.round(p[1]),
        walk: 0, rest: i * 0.7, ducks: { x: q[0] - 34, back: Math.min(...ys) - wide / 2 - 26,
        front: Math.min(606, Math.max(...ys) + wide / 2 + 34) } }); }
    const e = road.lane[road.lane.length - 1]; list.push({ s: 80, d: L, x: Math.round(e[0]), y: Math.round(e[1]) });
    return { kit: { road: road.lane, tail: road.all, wide }, list }; } }; };
  // วาดทางเอง: ธงสองฝั่งกับผลไม้ข้างทางเปลี่ยนที่ทุกครั้ง
  const sketch = (st) => { const cfg = Z.s3z3.make, S = A.sketch; return { count: cfg.fruits.length, tally: false, clear: cfg.clear, end: cfg.end,
    look: () => { if (st.phase === 'play') { S.clear(st); st.fresh = true; } }, low: () => (st.phase !== 'play' ? null : { at: 'corner', say: '',
      look: T.sketch.redo, off: false }), make: (n, rnd) => { const y = () => Math.round(480 + rnd() * 92), start = [326 + Math.round(rnd() * 20), y()],
      goal = [806 + Math.round(rnd() * 24), y()], m = cfg.fruits[n]; road = [start.slice()]; return { kit: { road, tail: road, start, goal, wide: cfg.wide,
        aim: 0,
        full: false, pile: [], fruits: mix(m, KIND, rnd).map((need, i) => ({ need, got: 0, x: Math.round(326 + (480 * (i + 1)) / (m + 1)), y: y() })) },
      list: [{ s: 80, d: 0, x: goal[0], y: goal[1] }] }; } }; };
  const card = (x, y, k, f) => (c) => { c.save(); c.translate(x, y); c.scale(k, k); f(c); c.restore(); }, side = (S, c, s) => s.duo || S.actor(c, 'wab', s.fin
    || s.clear ? 'happy' : 'normal', 104, 924, 1.16, s.hop(1)); // กรอบรูปอยู่ขวาบน วับยืนใต้กรอบ
  const slipProps = (x, z) => [{ art: 'orchard', x, z, k: 1.5, h: 380 }, { art: 'orchard', x: 520, z: 1.95, k: 1.3, h: 380 }];
  const WAYS = {
    pick: { ...own, layout: pickList, page: page('s3z1'), props: slipProps(-152, 1.5) },
    recall: { ...own, plan: recall, duo: 'place', low: 1, card: (c) => { card(0, 54, 1, D.crate('plum'))(c); card(0, 54, 1, D.lid)(c); } },
    ship: { ...own, layout: shipList, page: page('s3z2'), duo: 'ship', send: true, props: slipProps(-174, 1.45) },
    jig: { ...own, plan: jigsaw, act: 'jig', duo: 'spin', props: [], cast: (c, S, s) => side(S, c, s), word: (t, st) => (st.held
      ? T.place : T.play.s3z2.word(t, st)),
      card: (c) => { const [v, d] = Q.canvas(408, 272); D.JIG[0].draw(d); [0, 1, 2, 3, 4, 5].forEach((k) => { const x = (k % 3) * 60 - 60 + (k === 5 ? 14 : 0),
        y = (k > 2 ? 30 : -30) + (k === 5 ? 12 : 0); c.save(); c.translate(x, y); c.rotate(k === 5 ? 0.2 : 0); V.piece(c, V.box2(-29, -29, 58, 58, 5),
          '#fff8e6', 4);
        c.drawImage(v, (k % 3) * 136, k > 2 ? 136 : 0, 136, 136, -26, -26, 52, 52); c.restore(); }); } },
    ducks: { ...own, plan: pond, duo: 'quack', cast: (c, S, s) => { S.friend(c, 'snail', 'awake', 242, 992, 1.12, s.hop(0)); wab(S, c, s); },
      card: (c) => { [[-6, -8, 0], [-52, 14, 1], [-82, 22, 1], [-112, 30, 1]].forEach(([x, y, k]) => card(x + 34, y, 1.05, D.duck(k))(c)); } },
    sketch: { ...own, plan: sketch, act: 'sketch', duo: 'drive', word: (t, st) => (st.kit.full ? T.play.s3z3.word(t, st) : T.sketch.draw),
      cast: (c, S, s) => { S.friend(c, 'snail', 'awake', 200, 1034, 1.4, s.hop(0)); if (!s.duo) S.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', 100,
        226, 1.5, s.hop(1)); }, card: (c) => { Q.curve(c, [-84, 40, -30, -80, 20, 110, 70, -4], 30, '#e2ae72'); c.setLineDash([12, 10]);
        Q.curve(c, [-84, 40, -30, -80, 20, 110, 70, -4], 4, '#fff3d2'); c.setLineDash([]); card(-84, 44, 0.8, D.wayFlag(T.sketch.from, '#a8e4b8'))(c);
        card(46, 4, 0.8, D.wayFlag(T.sketch.to, '#ffcf4a'))(c); } }
  };

  // ---- จอจริง: ลากรูปผลไม้ใส่แฟ้ม แฟ้มไกลขึ้นทุกข้อ แล้วลากคลุมบรรทัดในรายการซื้อ
  const J = Game.text.desk.fruit, Desk = Game.desktop, NAME = Object.keys(J.pics), REACH = [[8, 9, 10, 11], [16, 17, 18, 19], [24, 25, 26, 27, 28, 30]];
  const plan = (rnd, set) => { const pics = shuffle(NAME, rnd), from = NAME[set % 6]; // รูปแรกไม่ซ้ำกันในชุดที่ติดกัน
    const three = [from, ...pics.filter((p) => p !== from).slice(0, 2)], dirs = shuffle(J.folders, rnd).slice(0, 2), note = shuffle(J.list, rnd).slice(0, 3);
    return { three, dirs, note, slot: REACH.map((r) => shuffle(r, rnd)[0]), goal: three.map((_, i) => dirs[(i + set) % 2]), line: shuffle([0, 1, 2], rnd) }; };
  const deal = (rnd, again, set) => plan(Game.rounds.rng('s3z4', set, 1), set); // จอกับรายการงานต้องได้ชุดเดียวกัน
  const pull = (p,
    i) => { const n = J.pics[p.three[i]], f = p.goal[i]; return { pic: `${Art.stepPic('photo-' + p.three[i])}<i>➜</i>${Art.deskPic('folder', f)}`,
      ask: J.drag(n, f), at: n,
    // มีหน้าต่างบังอยู่ ต้องปิดก่อน
    now: () => Desk.last() || n, how: () => (Desk.last() ? 'left' : 'hold'), to: () => (Desk.last() ? null : f),
    begin: () => { for (let k = 0; k < i; k++) Desk.into(J.pics[p.three[k]], p.goal[k]); }, // เล่นต่อจากเดิม รูปที่ทำแล้วอยู่ในแฟ้ม
    ok: (e) => { if (e.do === 'click') return e.id === n ? false : null; if (e.do !== 'drop') return null; // แค่คลิก = ยังไม่รู้ว่าต้องกดค้าง
      if (e.id !== n || e.to !== f) return false; Desk.into(n, f); return true; },
    bot: () => { const a = Desk.at(n), b = Desk.at(f);
      return a && b && [{ do: 'drag', x: a.x, y: a.y, to: [[(a.x + b.x) / 2, (a.y + b.y) / 2], [b.x, b.y]] }]; } }; };
  // คลุมขาดหรือเกินได้หนึ่งตัวอักษร
  const near = (got, want) => { const s = got.trim();
    return s.length >= want.length - 1 && s.length <= want.length + 1 && (want.includes(s) || s.includes(want)); };
  // ยังไม่ได้เปิดรายการซื้อ ก็ต้องดับเบิลคลิกเปิดเองก่อน ข้อสุดท้ายจึงปิดหน้าต่าง
  const sweep = (p, i) => { const s = p.note[p.line[i]][1], open = () => !!Desk.at(s), t = { at: s, now: () => (open() ? s : J.note),
    plan: [{ k: 'open', pic: 'note', say: J.open(J.note) }, { k: 'mark', pic: 'sweep', say: J.mark(s), card: 'mark1' }], on: () => (open() ? 1 : 0),
    goal: J.mark(s), ask: () => (open() ? J.mark(s) : J.open(J.note)), how: () => (open() ? 'hold' : 'double'), to: () => (open() ? 'end' : null),
    begin: () => { pull(p, 3).begin(); Desk.notes[J.note] = p.note.map((v) => v[1]); },
    ok: (e) => { if (e.do === 'select') return near(e.text, s);
      return e.do !== 'open' || !e.id ? null : e.id === J.note ? 'step' : false; },
    bot: () => { const a = Desk.at(s), f = Desk.at(J.note);
      if (!a) return f && [{ do: 'dblclick', x: f.x, y: f.y }];
      return [{ do: 'drag', x: a.x - a.r + 1, y: a.y, to: [[a.x, a.y], [a.x + a.r + 3, a.y]] }]; } };
    return i ? Desk.neat(t) : t; };

  Game.stage.add('s3', {
    set: 's3',
    zones: {
      z1: { act: 'carry', duo: 'belt', ways: { main: own, order: WAYS.pick, memo: WAYS.recall }, keep: true, layout: orchard, leave: 'down',
        look: (c) => { c.save(); c.translate(0, 50); D.crate('apple')(c); c.restore(); c.save(); c.translate(0, -48); D.fruit('apple')(c); c.restore(); },
        icon: (c, on) => { c.globalAlpha = on ? 1 : 0.38; c.translate(0, 6); D.fruit('apple')(c); },
        props: [{ art: 'orchard', x: -330, z: 1.5, k: 1.5, h: 380 }, { art: 'orchard', x: 520, z: 1.95, k: 1.3, h: 380 }],
        cast: (c, S, s) => { wab(S, c, s); if (s.fin) S.friend(c, 'snail', 'awake', 230, 1010, 1.05, s.hop(0)); } },
      z2: { act: 'drag', duo: 'haul', ways: { main: own, order: WAYS.ship, pic: WAYS.jig }, keep: true, layout: haul, leave: 'up',
        look: (c) => { c.translate(-10, 58); c.scale(0.86, 0.86); D.cart(5)(c); },
        icon: (c, on) => { c.globalAlpha = on ? 1 : 0.38; c.translate(0, 6); D.fruit('pear')(c); },
        props: [{ art: 'orchard', x: -420, z: 1.45, k: 1.5, h: 380 }, { art: 'orchard', x: 560, z: 1.95, k: 1.2, h: 380 },
          { art: 'orchard', x: 120, z: 2.05, k: 1.4, h: 380 }], cast: (c, S, s) => wab(S, c, s) },
      z3: { act: 'road', duo: 'bar', ways: { main: own, move: WAYS.ducks, make: WAYS.sketch }, keep: true, layout: lane, leave: 'down',
        look: (c) => { c.translate(0, 66); c.scale(0.62, 0.62); D.stall(c); }, icon: (c, on) => { c.globalAlpha = on ? 1 : 0.38; c.translate(-8, 40);
          c.scale(0.58, 0.58); D.cart(5)(c); },
        props: [{ art: 'stall', x: 470, z: 1.35, k: 1.25 }, { art: 'orchard', x: -520, z: 1.7, k: 1.25, h: 380 },
          { art: 'orchard', x: 60, z: 2.05, h: 380 }],
        cast: (c, S, s) => { S.friend(c, 'snail', 'awake', 242, 992, 1.12, s.hop(0)); if (s.duo) return;
          if (s.fin || s.clear) S.actor(c, 'wab', 'happy', 108, 262, 1.16, s.hop(1)); else keeper(c); } },
      z4: { ways: { main: {} }, keep: true, desk: (rnd, again, set) => { const p = deal(rnd, again, set); J.folders.forEach((f) => { Desk.files[f] = []; });
        return { drag: true, pins: ['explorer', 'web', 'note'], icons: ['pc', 'bin', ...p.dirs.map((n) => ({ art: 'folder', name: n, id: n })),
          ...p.three.map((k, i) => ({ art: 'photo-' + k, name: J.pics[k], id: J.pics[k], slot: p.slot[i] })),
          { art: 'note', name: J.note, id: J.note, slot: 4 }] }; },
      tasks: (n, rnd, desk, again, set) => { const p = deal(rnd, again, set);
        return [pull(p, 0), pull(p, 1), pull(p, 2), sweep(p, 0), sweep(p, 1)].slice(0, n); },
      props: [{ art: 'orchard', x: -480, z: 1.6, k: 1.4, h: 380 }, { art: 'stall', x: 480, z: 1.5, k: 1.1 }],
      cast: (c, S, s) => { wab(S, c, s); if (s.fin) S.friend(c, 'snail', 'awake', 230, 1000, 1.12, s.hop(0)); } }
    }
  });
})();
