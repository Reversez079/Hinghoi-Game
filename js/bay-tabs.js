// กติกาด่าน 8 โซนธงหลายแท็บ (s8z2): flags เปิดหลายเกาะ เทียบกัน แล้วปิดแท็บที่ไม่ไป  stock หาเกาะที่มีของครบ  where จำว่าแท็บไหนมีอะไร
// ช่องของกติกาดูหัวไฟล์ js/store.js  ของที่ใช้ร่วมอยู่ใน S.bay  ข้อมูลเกาะอยู่ js/sites.js
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Port = S.port, Bay = S.bay, Web = Game.web, T = Game.text.bay, C = Game.config, V = Art.view,
    U = Art.board, Q = Art.paper, Hint = Game.hint, Scene = Game.scene, R = Game.rounds, Ty = Game.typing, P = V.piece, B = V.box2,
    two = () => Game.players.two(), play = Game.text.play, { RED, LINK, LAT } = Port, name = Web.name;
  const FLAG = (Bay.FLAG = ['#ff9a86', '#ffd86a', '#8fd8c8', '#b9a4f0']), LR = ['ArrowLeft', 'ArrowRight'];
  // แถบแท็บ: list = [{ t ข้อความ, x ปิดได้ไหม, k สี }] on = แท็บที่เปิดอยู่ X = ซ้าย w = กว้าง  y ล่างชนกรอบหน้าเว็บ
  const TOP = 126, tabX = (o, i) => o.x + i * (o.w + 8), CLOSE = 26;
  Bay.tabs = (c, o, list, on, hot) => list.forEach((q, i) => { const up = i === on, X = tabX(o, i); S.paste(c, ['tab', q.t, q.x, q.k, o.w, up].join(), o.w + 40,
    120, (d) => { d.translate(-o.w / 2, -38); P(d, B(0, up ? 0 : 8, o.w, up ? 78 : 66, [14, 14, 0, 0]), q.k || '#eadfce', up ? 7 : 3);
      Bay.fit(d, q.t, q.x ? 16 : o.w / 2, 47, 28, o.w - (q.x ? 58 : 24), up ? U.PLUM : 'rgba(107,47,60,.8)', q.x ? 'left' : 'center');
      if (q.x) Bay.cross(d, o.w - CLOSE, 38, 8); }, X + o.w / 2, TOP + 38, 1, 0, 0);
    if (hot === i) S.ring(c, X + o.w / 2, TOP + 38, o.w + 6, 78); });
  // คลิกโดนอะไร: { i แท็บที่, x โดนปุ่มปิดไหม }
  Bay.tabAt = (e, o, list) => { const i = list.findIndex((_, j) => S.near(e, tabX(o, j) + o.w / 2, TOP + 38, o.w - 6, 72)); return i < 0 ? null
    : { i, x: list[i].x && e.x > tabX(o, i) + o.w - 50 }; };
  const tabSpot = (o, i, x) => ({ x: x ? tabX(o, i) + o.w - CLOSE : tabX(o, i) + o.w / 2 - 14, y: TOP + 38, r: x ? 26 : 46, side: 'down' });

  // ---- ธงหลายแท็บ: เปิดเกาะจากหน้าค้นหา คลิกนับของ เทียบกัน ปิดแท็บที่ไม่ไป แล้วย้อนกลับไปหน้าแรกของเกาะ  สองคน: คนแป้นพิมพ์ชื่อเกาะ
  // st.tabs = [{ k เกาะ, sub อยู่หน้านับของไหม }] st.on = แท็บที่เปิดอยู่ (-1 = หน้าค้นหา) st.seen = เกาะที่นับแล้ว
  const F = [292, 204, 696, 238], O4 = { x: 292, w: 168 }, ROW = (i) => [640, 292 + i * 54], GO = [806, 392], BACK = [344, 294],
    ITEM = ['กล้วย', 'ปลา', 'ไข่', 'ขนม', 'ว่าว', 'ดอกไม้', 'ดาว', 'รถ', 'เรือ', 'ไก่', 'หนอน', 'ต้นไม้'];
  S.flags = (n, rnd, st) => { const many = C.zones[st.id].tabs[n], item = ITEM[(st.set * 5 + n * 4) % 12], few = n > 0 && (st.set + n) % 2 === 1,
    isles = R.shuffle(Web.keys.filter((k) => Web.sites[k].w !== item), rnd).slice(0, many), base = 4 + Math.floor(rnd() * 3),
    nums = R.shuffle([base, base + 3 + (n < 2 ? 2 : 0), base + 7 + (n < 2 ? 3 : 0)].slice(0, many), rnd),
    ans = isles[nums.indexOf((few ? Math.min : Math.max)(...nums))];
  return S.one(n, [item, ...isles, ...nums].join(), { rule: 'flags', item, isles, nums, ans, few, n }, 640, 320); };
  const list = (st) => [{ t: T.find, k: '#eadfce' }, ...st.tabs.map((q) => ({ t: name(q.k), x: true, k: FLAG[st.kit.isles.indexOf(q.k)] }))],
    all = (st) => st.kit.isles.every((k) => st.seen.includes(k)), at = (st, k) => st.tabs.findIndex((q) => q.k === k), now = (st) => st.tabs[st.on],
    next = (st) => st.kit.isles.find((k) => !st.seen.includes(k) && at(st, k) < 0) || (all(st) && at(st, st.kit.ans) < 0 ? st.kit.ans : null);
  const word = (st) => { const k = st.on < 0 && two() ? next(st) : null; if (st.typing !== k) { st.typing = k; st.w = k ? Ty.word(Web.sites[k].w) : null; }
    return k; };
  const typed = (st) => st.w.i >= st.w.ch.length;
  const open = (st, k) => { const i = at(st, k); if (i < 0) { st.tabs.push({ k, sub: false }); st.on = st.tabs.length - 1; Hint.hit(); } else st.on = i;
    st.memo = null; return over(st); };
  // ครบทุกเกาะ เหลือแท็บเดียวที่ใช่ และอยู่หน้าแรก = จบ
  const over = (st) => { const good = all(st) && st.tabs.length === 1 && st.tabs[0].k === st.kit.ans; if (good && st.on === 0 && !st.tabs[0].sub) return st
    .targets[0]; S.goal(st, good ? T.backHome : all(st) ? T.closeRest(st.kit.item, st.kit.few) : T.goMost(st.kit.item, st.kit.few)); return null; };
  const shut = (st, i) => { const q = st.tabs[i], miss = all(st) && q.k === st.kit.ans; st.tabs.splice(i, 1); if (st.on > i ||
    st.on === st.tabs.length) st.on--;
    if (miss) { S.note(st, 640, 210, T.wrongShut); S.goal(st, T.reopen(name(q.k))); return 'miss'; } if (all(st)) Hint.hit(); return over(st); };
  S.rules.flags = { duo: 'isleName', keys: () => [],
    warm: (c, kit) => { Port.warm(c); kit.isles.forEach((k) => Port.isle(c, k, 0, 0, 1)); S.pic(c, kit.item, 0, 0, 60); },
    begin: (st) => { st.tabs = []; st.on = -1; st.seen = []; st.typing = ''; word(st); over(st); }, wab: (st) => (st.typing ? [226, 392, 74] : null),
    focus: (st) => { const k = st.kit, q = now(st), un = st.tabs.findIndex((t) => !st.seen.includes(t.k)), go = word(st), quiet = k.n > 0;
      if (un >= 0) return st.on === un ? { x: GO[0], y: GO[1], r: 90, word: T.count, side: 'up' } : { ...tabSpot(O4, un + 1), word: T.thisTab };
      if (next(st)) { if (st.on >= 0) return { ...tabSpot(O4, 0), word: T.toFind }; if (go) return { how: 'key', both: true, x: 640, y: 420, r: 60,
        bot: typed(st) ? Port.enter : Port.tap(st.w.ch[st.w.i]) }; const [x, y] = ROW(k.isles.indexOf(next(st))); return { x: x - 60, y, r: 90,
        word: T.openTab, side: 'left' }; }
      const off = st.tabs.findIndex((t) => t.k !== k.ans); if (off >= 0) return { ...tabSpot(O4, off + 1, true), word: T.shut, secret: quiet };
      if (st.on < 0 || !q) return { ...tabSpot(O4, 1), word: T.thisTab }; return { x: BACK[0], y: BACK[1], r: 44, word: T.back, side: 'down' }; },
    down: (st, e) => { const k = st.kit, h = Bay.tabAt(e, O4, list(st)), q = now(st); if (h) { if (h.x) return shut(st, h.i - 1); if (st.on !== h.i - 1) {
      st.on = h.i - 1; Hint.busy(); } return over(st); }
    if (st.on < 0) { const i = k.isles.findIndex((_, j) => S.near(e, ...ROW(j), 640, 50)); if (i < 0) return S.near(e, 640, 320, 696, 238) ? null : 'miss';
      if (two()) { S.note(st, ...ROW(i), T.mateType); return null; } return open(st, k.isles[i]); }
    if (q.sub && S.near(e, ...BACK, 72, 60)) { q.sub = false; return over(st); }
    if (!q.sub && S.near(e, ...GO, 250, 64)) { q.sub = true; if (!st.seen.includes(q.k)) { st.seen.push(q.k); Hint.hit(); } return over(st); }
    return S.near(e, 640, 320, 696, 238) ? null : 'miss'; },
    key: (st, e) => { if (e.repeat || !word(st)) return null; if (typed(st)) return /Enter$/.test(e.code) ? open(st, st.typing) : null;
      return S.typing(st, e, [400, 268, 480, 60]); },
    ...Bay.fixed((st) => [st.on, word(st), st.seen, ...st.tabs.map((q) => q.k + q.sub)], (c, st) => { const k = st.kit, q = now(st),
      end = st.phase !== 'play', go = word(st); Bay.tabs(c, O4, list(st), st.on + 1);
      Port.frame(c, ...F, q ? Web.url(q.k, q.sub ? 'count' : '') : 'find.test');
      if (!q) { if (go) { S.paste(c, 'seekbar', 560, 100, (d) => P(d, B(-240, -30, 480, 60, 30), '#fff', 5), 640, 310, 1, 0, 0);
        return; }
      k.isles.forEach((s, i) => { const [x, y] = ROW(i), here = at(st, s) >= 0; S.paste(c, 'find' + s + here, 660, 70, (d) => { P(d, B(-312, -24, 624, 48, 10),
        here ? '#efe6da' : '#fff', 2); const w = U.width(d, name(s), 30); U.text(d, name(s), -290, 10, 30, here ? '#7a5a9a' : LINK, 'left'); Q.line(d, [[-290,
          17], [-290 + w, 17]], 3, here ? '#7a5a9a' : LINK); U.text(d, here ? T.opened : Web.url(s), 290, 9, 25, '#3a7a5a', 'right', LAT); }, x, y, 1, 0, 0);
          });
      return; }
      const i = k.isles.indexOf(q.k), num = k.nums[i], paper = (d) => {
        if (!q.sub) { Port.isle(d, q.k, 170, 168, 0.62); U.text(d, name(q.k), 508, 58, 38, RED); return; }
        U.text(d, T.have(k.item), 100, 46, 30, RED, 'left'); U.text(d, String(num), 660, 54, 50, U.PLUM, 'right');
        for (let j = 0; j < num; j++) S.pic(d, k.item, 104 + (j % 10) * 52, 88 + Math.floor(j / 10) * 52, 44); };
      c.save(); c.translate(F[0] + 4, F[1] + 58); paper(c); c.restore();
      if (q.sub) S.paste(c, 'goback', 90, 80, (d) => { P(d, B(-34, -28, 68, 56, 12), '#4a6a9a', 4); Q.line(d, [[18, 0], [-16, 0]], 7, '#fff');
        Q.line(d, [[-2, -14], [-16, 0], [-2, 14]], 7, '#fff'); }, ...BACK, 1, 0, 0);
      else if (!end) S.btn(c, st, T.countIt(k.item), GO[0], GO[1], 244, 'go', false); else S.say(c, T.toShip(name(q.k)), 640, 500, 30);
    }, (c, st) => { const go = st.phase === 'play' && word(st); if (!go) return; const w = Web.sites[go].w, done = st.w.ch.slice(0, st.w.i).join('');
      U.text(c, w, 430, 321, 34, Bay.DIM, 'left'); U.text(c, done, 430, 321, 34, U.PLUM, 'left'); Port.caret(c, st, 430 + U.width(c, done, 34), 290, 40);
      U.text(c, typed(st) ? T.enterOpen : T.typeIsle, 640, 394, 28, RED); }),
    front: (c, st) => { const on = st.phase === 'play' && !!word(st); Port.board(c, st, on, st.w || Ty.word('ก'), on && typed(st), false); } };

  // ---- ตามใบสั่ง: ใบมีของสามอย่าง ดูทีละแท็บ คลิกของที่ตรงใบ เกมติ๊กให้ตามสีแท็บ แล้วปิดแท็บที่ไม่ครบ  สองคน: คนแป้นกดลูกศรสลับแท็บ
  const G = [530, 204, 554, 330], O3 = { x: 530, w: 180 }, CX = (i) => 602 + i * 137, CY = 396;
  S.stock = (n, rnd, st) => { const isles = R.shuffle(Web.keys, rnd).slice(0, 3), pool = R.shuffle(ITEM, rnd), need = pool.slice(0, 3), rest = pool.slice(3),
    ans = (st.set + n) % 3, lens = R.shuffle(n > 1 ? [2, 2] : [1, 2], rnd), got = [0, 1, 2].map((i) => (i === ans ? need
      : R.shuffle(need, rnd).slice(0, lens.pop())));
  const pages = got.map((g, i) => R.shuffle([...g, ...rest.slice(i * 3, i * 3 + 4 - g.length)], rnd));
  return S.one(n, [...isles, ...pages.flat()].join(), { rule: 'stock', isles, need, pages, ans, n }, 806, 396); };
  const tick = (st, i, w) => st.ticks.includes(i + w), hits = (k, i) => k.need.filter((w) => k.pages[i].includes(w)), left3 = (st, i) => hits(st.kit, i)
    .filter((w) => !tick(st, i, w)), ready = (st) => st.live3.every((i) => !left3(st, i).length);
  const turn = (st, i) => { if (i < 0 || i >= st.live3.length || i === st.on) return null; st.on = i; Hint.busy(); return null; };
  const drop = (st, j) => { const i = st.live3[j], k = st.kit; if (i === k.ans) { S.note(st, tabSpot(O3, j).x, 210, T.keepThis); return 'miss'; }
    st.live3.splice(j, 1); if (st.on > j || st.on === st.live3.length) st.on--; if (st.live3.length === 1) return st.targets[0]; Hint.hit(); return null; };
  S.rules.stock = { duo: 'tabs', keys: () => LR, warm: (c, kit) => { [...kit.need, ...kit.pages.flat()].forEach((w) => S.pic(c, w, 0, 0, 80)); },
    begin: (st) => { st.live3 = [0, 1, 2]; st.on = 0; st.ticks = []; S.goal(st, play.s8z2.order); },
    wab: (st) => (st.at && st.at.how === 'key' ? [486, 250, 74] : null),
    focus: (st) => { const k = st.kit, i = st.live3[st.on], w = left3(st, i)[0]; if (w) return { x: CX(k.pages[i].indexOf(w)), y: CY, r: 64, word: T.inSlip,
      secret: k.n > 0, side: 'up' }; const j = st.live3.findIndex((q) => left3(st, q).length); if (j >= 0) return two() ? { ...S.arrow(st.on, j,
      tabSpot(O3, j).x, 240), both: true } : { ...tabSpot(O3, j), word: T.nextTab };
      return { ...tabSpot(O3, st.live3.findIndex((q) => q !== k.ans), true), word: T.shut, secret: k.n > 0 }; },
    down: (st, e) => { const k = st.kit, h = Bay.tabAt(e, O3, st.live3.map(() => ({ x: true }))); if (h) { if (h.x) return drop(st, h.i);
    if (!two()) return turn(
      st, h.i); if (h.i !== st.on) S.note(st, tabSpot(O3, h.i).x, 210, T.mateTab); return null; }
    const i = st.live3[st.on], p = k.pages[i], j = p.findIndex((_, q) => S.near(e, CX(q), CY, 120, 150)); if (j < 0) return S.near(e, 806, 368, 554, 330) ? null
      : 'miss'; if (!k.need.includes(p[j])) { S.note(st, CX(j), 328, T.notIn); return 'miss'; } if (!tick(st, i, p[j])) { st.ticks.push(i + p[j]); Hint.hit();
      if (ready(st)) S.goal(st, T.closeShort); } return null; },
    key: (st, e) => { const d = !e.repeat && S.dir(e.code); return d ? turn(st, st.on + d) : null; },
    ...Bay.fixed((st) => [st.on, st.live3, st.ticks, two()], (c, st) => { const k = st.kit, i = st.live3[st.on], end = st.phase !== 'play', n = hits(k,
      i).length, done = !left3(st, i).length;
      S.slip(c, 'stock' + k.need.join(), 200, 142, 290, 318, T.mustHave, (d) => k.need.forEach((w, q) => { const y = 62 + q * 84; S.pic(d, w, 44, y, 60);
        Bay.fit(d, w, 82, y + 11, 29, 78, U.PLUM, 'left'); [0, 1, 2].forEach((t) => P(d, V.disc(182 + t * 40, y, 17), FLAG[t], 2)); }));
      k.need.forEach((w, q) => [0, 1, 2].forEach((t) => { if (tick(st, t, w)) Port.tick(c, 382 + t * 40, 204 + q * 84, 0.9); }));
      Bay.tabs(c, O3, st.live3.map((q) => ({ t: name(k.isles[q]), x: !end, k: FLAG[q] })), st.on, two() && !end ? st.on : -1);
      Port.frame(c, ...G, Web.url(k.isles[i])); U.text(c, T.whatIn(name(k.isles[i])), 807, 302, 30, RED); k.pages[i].forEach((w, q) => { const on = tick(st,
        i, w);
        S.card(c, 'item' + w, CX(q) - 60, CY - 74, 120, 148, on ? 'go' : 'cream', (d) => { S.pic(d, w, 60, 62, 84); Bay.fit(d, w, 60, 130, 27, 104); });
        if (on) Port.tick(c, CX(q) + 44, CY - 60, 1.1); }); if (done) U.text(c, n === 3 ? T.haveAll : T.lack(3 - n), 807, 512, 28, n === 3 ?
          Bay.GREEN : RED); }) };

  // ---- จำว่าแท็บไหนมีอะไร: เปิดดูทีละแท็บ แล้วแท็บพลิกเป็น ? ถามว่าของอยู่แท็บไหน ดูอีกทีได้เสมอ  สองคน: ข้อคี่คลิก ข้อคู่ลูกศรแล้ว Enter
  // st.peek = กำลังเปิดดู st.saw = แท็บที่ดูแล้ว  ทั้งรอบใช้แท็บชุดเดียวกัน จะได้จำต่อเนื่อง
  const H = [296, 204, 686, 316], OQ = { x: 296, w: 165 }, OK = [640, 566], EYE = [760, 462];
  S.where = (n, rnd, st) => { const r = R.rng('s8z2where', st.set, 0), hard = (st.hard = st.hard || (R.level(st.id) > 0 ? 2 : 1)), pics = R.shuffle(ITEM, r),
    bag = [0, 1, 2, 3].map((i) => pics.slice(i * hard, i * hard + hard)), seq = R.shuffle([0, 1, 2, 3], r); seq.push(seq[1]); const tab = seq[n];
  return S.one(n, [n, tab, ...bag.flat()].join(), { rule: 'where', bag, tab, ask: bag[tab][n % hard], n }, 640, 360); };
  const mine = (st) => two() && st.n % 2 === 1, spy = (st, i) => { st.on = i; if (!st.saw.includes(i)) { st.saw.push(i); Hint.hit(); } return null; },
    pick = (st, i) => { if (i === st.kit.tab) { st.on = i; return st.targets[0]; } st.wrong = i; st.wrongAt = st.t; S.note(st, tabSpot(OQ, i).x, 210,
      T.thisHas(st.kit.bag[i].join(' '))); return 'miss'; }, peek = (st) => { st.peek = true; st.on = 0; st.saw = [0]; S.goal(st, T.lookAll); };
  const oops = (st) => (st.wrong >= 0 && st.t - st.wrongAt < 1.6 ? st.wrong : -1); // แท็บที่ตอบผิด เปิดให้เห็นครู่หนึ่ง
  const flip = (st) => { st.peek = false; st.on = 0; S.goal(st, play.s8z2.memo); return null; };
  S.rules.where = { duo: 'tabEnter', keys: () => [...LR, 'Enter'], warm: (c, kit) => kit.bag.flat().forEach((w) => S.pic(c, w, 0, 0, 120)),
    begin: (st) => { st.wrong = -1; if (st.n) flip(st); else peek(st); }, wab: (st) => (!st.peek && mine(st) ? [246, 300, 74] : null),
    focus: (st) => { const k = st.kit; if (st.peek) { const i = [0, 1, 2, 3].find((q) => !st.saw.includes(q)); return i === undefined ? { x: OK[0], y: OK[1],
      r: 90, word: T.gotIt, side: 'left' } : { ...tabSpot(OQ, i), word: T.openTab }; } if (!mine(st)) return { ...tabSpot(OQ, k.tab), word: T.here,
        secret: true };
      const y = 250, x = tabSpot(OQ, k.tab).x; return { ...(st.on === k.tab ? { how: 'key', code: ['Enter'], x, y, r: 60 } : S.arrow(st.on, k.tab, x, y)),
        secret: true, both: true }; },
    down: (st, e) => { const h = Bay.tabAt(e, OQ, [0, 1, 2, 3].map(() => ({}))); if (st.peek) { if (h) return spy(st, h.i); if (st.saw.length > 3 && S.near(e,
      ...OK, 210, 64)) return flip(st); return S.near(e, 640, 360, 686, 316) ? null : 'miss'; } if (S.near(e, ...EYE, 164, 60)) { peek(st); return null; }
    if (!h) return S.near(e, 640, 360, 686, 316) ? null : 'miss'; if (mine(st)) { S.note(st, tabSpot(OQ, h.i).x, 210, T.mateTurn); return null; }
    return pick(st, h.i); },
    key: (st, e) => { const d = S.dir(e.code), end = /Enter$/.test(e.code); if (e.repeat || !two() || (!d && !end)) return null; const i = Math.max(0,
      Math.min(3, st.on + d)); if (st.peek) return d ? spy(st, i) : null; if (!mine(st)) { S.note(st, 640, 300, T.mateClick); return null; }
      if (d) { st.on = i; Hint.busy(); return null; } return pick(st, st.on); },
    ...Bay.fixed((st) => [st.on, st.peek, st.saw, oops(st), mine(st)], (c, st) => { const k = st.kit, end = st.phase !== 'play',
      show = st.peek || end, bad = oops(st);
      Bay.tabs(c, OQ, k.bag.map((b, i) => ({ t: show || i === bad ? T.tab(i + 1) : '?', k: FLAG[i] })), show ? st.on : bad >= 0 ? bad : mine(st) ? st.on : -1,
        mine(st) && !show ? st.on : -1); Port.frame(c, ...H, show || bad >= 0 ? T.inTab : T.flipped);
      const at = show ? st.on : bad; if (at >= 0) { k.bag[at].forEach((w, i, a) => { const x = 640 + (i - (a.length - 1) / 2) * 280; S.pic(c, w, x, 362, 170);
        U.text(c, w, x, 494, 36, RED); }); } else { S.pic(c, k.ask, 460, 390, 170); U.text(c, k.ask, 760, 344, 46, RED); U.text(c, T.which, 760, 398, 34); }
      if (st.peek && !end) [0, 1, 2, 3].forEach((i) => { if (st.saw.includes(i)) Port.tick(c, tabSpot(OQ, i).x + 72, TOP + 38, 0.9); });
    }, (c, st) => { if (st.phase !== 'play') return; if (st.peek) { if (st.saw.length > 3) S.btn(c, st, T.gotIt, ...OK, 200, 'go', true); }
      else if (oops(st) < 0) S.btn(c, st, T.again, ...EYE, 156, 'nav', Hint.state().trail); }) };
})();
