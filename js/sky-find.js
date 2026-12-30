// กติกาหอดูดาว ดาว 5 ค้นให้ตรงใจ: skyfind เลือกคำค้นที่ดีขึ้น เว็บที่ไม่ใช่จางหายไปจนเหลือเว็บเดียว  ช่องของกติกาดูหัวไฟล์ js/store.js
// kit: { base คำแรก, cards [{ t ชื่อเว็บ, pic }], hit เว็บที่หา, steps [[ตัวเลือก]] ตัวเลือก = { q, tag, ok }, tiles [คำ] = ข้อท้าย ต่อคำค้นเอง }
// คำค้น q = { w: [คำ], quote }  ผลค้นหาคิดจากชื่อเว็บจริง: เว้นวรรค = มีทุกคำ  " " = คำต้องติดกัน
// st.q คำค้นที่ใช้อยู่ st.pick ตัวเลือกที่กดแล้วรอค้น { q, i, at } st.off = ค้นผิด รอกลับไปคำเดิม { q, at }
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Port = S.port, T = Game.text.sky, F = T.find5, C = Game.config, D = Art.paperProps, V = Art.view,
    U = Art.board, Q = Art.paper, Hint = Game.hint, Scene = Game.scene, R = Game.rounds, P = V.piece, B = V.box2, two = () => Game.players.two(),
    COLS = ['ดำ', 'ขาว', 'ส้ม', 'ฟ้า'], flat = (t) => t.replace('|', '');
  const show = (q) => (q.quote ? `"${q.w.join('')}"` : q.w.join(' ')), found = (t, q) => (q.quote ? flat(t).includes(q.w.join(''))
    : q.w.every((w) => flat(t).includes(w)));
  const hits = (k, q) => k.cards.filter((c) => found(c.t, q)), right = (k, q) => { const h = hits(k, q); return h.length === 1 && h[0] === k.hit; };

  // ---- โจทย์: เพิ่มคำเดียว, เพิ่มสองคำ, คำติดกัน, สามตัวเลือก, ต่อคำค้นเอง
  S.sky5 = (n, rnd, st) => { const a = F.pets[(st.set + n) % 4], b = F.pets[(st.set + n + 1) % 4], i = Math.floor(st.set / 4) + n, col = COLS[i % 4],
    rest = R.shuffle(COLS.filter((c) => c !== col), rnd), nil = F.nil[(st.set + n) % 3], last = n === C.zones[st.id].count - 1, head = (c) => [['head', a, c]],
    solo = (c) => ({ t: a + c, pic: head(c) }), food = F.food[a], doing = R.shuffle(F.doing, rnd), extra = [
      { t: F.of(F.eat, a), pic: [['head', a, rest[0]], ['pic', food]] }, { t: F.of(F.home, a), pic: [['head', a, rest[1]], ['pic', 'บ้าน']] },
      { t: `ขนม|รูป${a}`, pic: [['head', a, rest[2]], ['pic', 'ขนม']] }, { t: `วาด|รูป${a}`, pic: [['draw', a, rest[0]]] }],
    mixed = { t: `${a}กับ|${b}${n ? col : ''}`, pic: [['head', a, rest[1]], ['head', b, col]] };
  const cards = !n ? [...COLS.map(solo), mixed, ...extra] : n === 1 ? [...doing.map(([w, t]) => ({ t: `${a}${col}|${t}`, w, pic: [['head', a, col], ['pic',
    w]] })), solo(rest[0]), solo(rest[1]), ...extra] : [solo(col), mixed, { t: `${a}ใน|รถ${col}`, pic: [['ride', a, rest[0], col]] }, solo(rest[1]),
    solo(rest[2]), ...extra], hit = !n ? extra[i % 2] : cards[0], opt = (w, ok, quote) => ({ q: { w, quote: !!quote }, tag: quote ? F.stick : F.more,
      ok: !!ok }),
    near = [opt([a, col], true), opt([a, nil])], steps = !n ? [[opt([a, i % 2 ? F.home : F.eat], true), opt([a, nil])]]
      : n === 1 ? [near, [opt([a, col, hit.w], true), opt([a, col, rest[2]])]] : [near, [opt([a, col], true, true), opt([a, col, nil])]];
  if (n === 3) { steps[0].push(opt([a, rest[1]])); steps[1].push(opt([a, col, rest[1]])); }
  return { list: [{ s: 100, need: flat(hit.t), x: 640, y: 350 }], kit: { rule: 'skyfind', base: a, cards: R.shuffle(cards, rnd), hit, col,
    steps: steps.map((l) => R.shuffle(l, rnd)), tiles: last ? [...R.shuffle([col, rest[1], nil], rnd), '" "'] : null } }; };

  // ---- ที่ของการ์ดและปุ่ม
  const FADE = 0.4, W = 240, H = 94, at = (i) => [382 + (i % 3) * 258, 247 + Math.floor(i / 3) * 103], OY = 560;
  const btns = (st) => { const k = st.kit, l = k.tiles || k.steps[st.step] || [], w = k.tiles ? 176 : l.length > 2 ? 262 : 292, gap = w + 18;
    return l.map((o, i) => ({ o, i, w, x: 640 + (i - (l.length - 1) / 2) * gap })); };
  const ready = (st) => !st.off && (two() || !st.pick), say = (st, t) => S.note(st, 640, 516, t);
  // ข้อท้าย: กดคำเพื่อใส่ กดซ้ำเพื่อเอาออก
  const flip = (st, o) => { const q = st.pick ? st.pick.q : st.q; return o === '" "' ? { ...q, quote: !q.quote }
    : { ...q, w: q.w.includes(o) ? q.w.filter((w) => w !== o) : [...q.w, o] }; };
  const turn = (st, q) => { st.old = st.q; st.q = q; st.ran = st.t; }, run = (st) => { const k = st.kit, was = st.q, { q, i } = st.pick, h = hits(k, q),
    had = hits(k, was).length; st.pick = null; turn(st, q);
    if (right(k, q)) { st.live = true; return [st.targets[0]]; } const lost = !h.includes(k.hit);
    if (k.tiles) { if (lost) { st.miss(false); say(st, h.length ? F.gone : F.none); } else Hint.busy(); return []; }
    if (k.steps[st.step][i].ok) { st.step++; Hint.hit(); return []; }
    st.miss(false); say(st, h.length === had ? F.same : h.length ? F.gone : F.none); st.off = { q: was, at: st.t }; return []; };
  S.rules.skyfind = { duo: 'skyFind', keys: () => ['Enter'],
    warm: (c, kit) => kit.cards.forEach((e) => card(c, e, 0, 0, 1)),
    begin: (st) => { st.q = { w: [st.kit.base], quote: false }; st.pick = st.off = null; st.step = 0; st.ran = -9; st.old = st.q; S.goal(st,
      F.goal(flat(st.kit.hit.t))); },
    wab: () => [1118, 230, 78],
    focus: (st) => { const k = st.kit, secret = st.n > 0; if (st.off || (st.pick && !two())) return null; const now = st.pick ? st.pick.q : st.q, l = btns(st);
      const go = { how: 'key', code: ['Enter'], x: 740, y: 142, r: 60, both: true }, press = (b) => ({ x: b.x, y: OY, r: 72, word: T.one, side: 'up',
        secret });
      if (!k.tiles) return st.pick && l[st.pick.i].o.ok ? go : press(l.find((b) => b.o.ok)); if (st.pick && right(k, now)) return go;
      const bad = now.w.find((w) => w !== k.base && w !== k.col); return press(l.find((b) => b.o === (bad || (now.w.includes(k.col) ? '" "' : k.col)))); },
    down: (st, e) => { const b = btns(st).find((q) => S.near(e, q.x, OY, q.w, 78)); if (!b) return S.near(e, 640, 330, 800, 460) ? null : 'miss';
      if (!ready(st)) return null; Hint.busy(); st.pick = { q: st.kit.tiles ? flip(st, b.o) : b.o.q, i: b.i, at: st.t }; return null; },
    key: (st, e) => { if (e.repeat || !two() || !/Enter$/.test(e.code) || st.off) return null; if (!st.pick) { say(st, F.wait); return null; }
      return run(st)[0] || null; },
    tick: (st) => { const z = C.zones[st.id]; if (st.off && st.t - st.off.at > z.back) { turn(st, st.off.q); st.off = null; Hint.busy(); }
      return st.pick && !two() && st.t - st.pick.at > z.find ? run(st) : []; },
    ...S.sky.calm((st) => [show(st.q), st.pick && show(st.pick.q), !!st.off, st.step], (c, st) => { const k = st.kit, end = st.phase !== 'play',
      q = st.pick ? st.pick.q : st.q, n = hits(k, st.q).length, text = show(q);
      S.card(c, 'findbar', 236, 104, 808, 76, 'cream', (d) => { d.strokeStyle = '#a8583c'; d.lineWidth = 6; V.disc(44, 34, 13)(d); d.stroke();
        Q.line(d, [[54, 44], [64, 55]], 6, '#a8583c'); });
      c.font = `700 38px ${Port.LAT}`; c.textAlign = 'left'; c.fillStyle = st.pick ? '#c9502c' : U.PLUM; c.fillText(text, 322, 155);
      if (!st.pick || st.off) S.paste(c, 'count' + n, 210, 80, (d) => { P(d, B(-94, -28, 188, 56, 10), n ? '#c8f0c0' : '#ffd0b0', 4);
        U.text(d, F.count(n), 0, 10, 28); }, 936, 142, 1, 0, 0);
      k.cards.forEach((e, i) => { const see = (z) => (found(e.t, z) ? 1 : 0.16), u = Scene.lite ? 1 : Math.min(1, (st.t - st.ran) / FADE),
        a = see(st.old) + (see(st.q) - see(st.old)) * u, [x, y] = at(i), win = end && e === k.hit;
      if (Scene.lite && end && !win) return; // เครื่องช้า: ตอนฉากเลื่อนขึ้นเหลือแต่เว็บที่เจอ
      const g = c.globalAlpha; c.globalAlpha = g * a; if (a < 0.9 && !Scene.lite) { c.save(); c.translate(x, y + (1 - a) * 6);
        c.rotate((i % 2 ? 1 : -1) * 0.05 * (1 - a));
        card(c, e, 0, 0, 1); c.restore(); } else card(c, e, x, y, win && !Scene.lite ? 1.08 : 1); c.globalAlpha = g;
      if (win) S.ring(c, x, y, W + 32, H + 20, '#ffcf4a'); });
      if (end) { S.say(c, F.tip[st.n], 640, OY, 32); return; }
      btns(st).forEach(({ o, i, w, x }) => { const tile = !!k.tiles, on = tile ? (o === '" "' ? q.quote : q.w.includes(o)) : !!st.pick && st.pick.i === i,
        main = tile ? o : show(o.q), tag = tile ? (o === '" "' ? F.stick : F.more) : o.tag;
      S.card(c, 'opt' + main + w, x - w / 2, OY - 38, w, 78, on ? 'go' : 'cream', (d) => { S.sky.lat(d, main, w / 2, 36, 32, w - 24);
        U.text(d, tag, w / 2, 67, 24, '#a8583c'); }); }); },
    (c, st) => { const s = S.lit(st), b = st.phase === 'play' && s && s.how !== 'key' && btns(st).find((o) => o.x === s.x);
      if (b) S.ring(c, b.x, OY, b.w + 14, 92, '#ffb03a'); }, (st) => st.t - st.ran < FADE + 0.1) };
  // การ์ดเว็บ: รูปซ้าย ชื่อขวา
  const one = (d, [kind, a, b, k], x, s) => { d.save(); d.translate(x, 0); const tall = a === 'กระต่าย' && kind !== 'pic'; d.scale(s, s);
    if (tall) { d.translate(0, 10); d.scale(0.84, 0.84); }
    if (kind === 'head') D.skyHead(a, b)(d); else if (kind === 'pic') {
    d.translate(0, 4); S.pic(d, a, 0, 0, 84); } else if (kind === 'draw') { P(d, B(-46, -38, 92, 76, 5), '#fffdf6', 4); d.scale(0.66, 0.66); d.translate(0, 10);
      D.skyHead(a, b)(d); } else { d.save(); d.translate(0, -16); d.scale(0.7, 0.7); D.skyHead(a, b)(d); d.restore(); D.skyCar(k)(d); } d.restore(); };
  const card = (c, e, x, y, s) => S.paste(c, 'site' + e.t + e.pic.join(), W + 20, H + 20, (d) => { P(d, B(-W / 2, -H / 2, W, H, 12), '#fffdf6', 6);
    const m = e.pic;
    m.forEach((p, i) => one(d, p, m.length > 1 ? -92 + i * 52 : -66, m.length > 1 ? 0.56 : 0.78)); const l = e.t.split('|'),
      w = Math.max(...l.map((t) => U.width(d, t,
      26))); d.translate(58, 0); d.scale(Math.min(1, 112 / w), 1); S.sky.words(d, e.t, 0, 9, 26); }, x, y, s);
})();
