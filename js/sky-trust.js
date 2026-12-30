// กติกาหอดูดาว ดาว 8 เว็บนี้เชื่อได้ไหม: skytrust เปิดดูเบาะแสของสองเว็บ (ใครเขียน เมื่อไร เว็บอื่นว่าไง) แล้วเลือกเว็บที่เชื่อได้
// kit: { sides [{ h หัวข้อ, good, pretty, clues [{ k, t, ok, why }] }], art รูป, mark = บอก ✓ หรือ ? ให้เห็น }
// st.seen = เบาะแสที่เปิดแล้ว ('0who')  st.vote = เว็บที่คนเมาส์เลือก รอเพื่อนกด Enter ว่าเห็นด้วย
// สองคน: คนเมาส์สืบเว็บซ้าย คนแป้นกด Enter สืบเว็บขวา แล้วคุยกันก่อนเลือก
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Port = S.port, T = Game.text.sky, W = T.trust, D = Art.paperProps, V = Art.view, U = Art.board,
    Hint = Game.hint, Scene = Game.scene, Duo = Game.duo, R = Game.rounds, P = V.piece, B = V.box2, O = V.disc, g = D.grad, two = () => Game.players.two(),
      KEYS = ['who', 'when',
      'same'];
  // เบาะแสแต่ละข้อ [เว็บที่เชื่อได้, อีกเว็บ]  who: ชื่อคนเขียน when: วันที่ same: เว็บอื่นพูดเหมือนกันไหม
  S.sky8 = (n, rnd, st) => { const i = (st.set + n * 5) % 12, [art, yes, no] = W.topics[i], keys = KEYS.slice(0, Math.min(3, n + 1)),
    by = W.by[(st.set + n) % 4],
    nick = W.nick[(st.set + n) % 4], ok = { who: W.wrote(by), when: n === 4 ? W.year : W.month, same: W.agree(2 + ((st.set + n) % 3)) },
    bad = { who: n < 3 ? [W.noName, W.why.noName] : [W.wrote(nick), W.why.nick(nick)], when: n > 2 ? [W.month] : n === 1 ? [W.old, W.why.old]
      : [W.noDate, W.why.noDate], same: [W.alone, W.why.alone] };
  const sides = R.shuffle([{ h: yes, good: true, clues: keys.map((k) => ({ k, t: ok[k], ok: true })) }, { h: no + (n < 4 ? '!!' : ''), pretty: n === 3,
    clues: keys.map((k) => ({ k, t: bad[k][0], ok: !bad[k][1], why: bad[k][1] })) }], rnd);
  return { list: [{ s: 120, need: yes, x: 640, y: 330 }], kit: { rule: 'skytrust', art, sides, mark: n < 4, n: keys.length } }; };

  // ---- ที่ของบนจอ
  const X = [420, 860], CW = 412, TOP = 114, pic = (k) => 96 + (3 - k.n) * 44, row = (k, i) => TOP + pic(k) + 98 + i * 52, foot = (k) => row(k, k.n - 1) + 62,
    ids = (st, i) => st.kit.sides[i].clues.map((q) => i + q.k), shut = (st, i) => ids(st, i).filter((id) => !st.seen.includes(id)),
    all = (st) => !shut(st, 0).length && !shut(st, 1).length, best = (st) => st.kit.sides.findIndex((q) => q.good);
  const open = (st, id) => { st.seen.push(id); Hint.hit(); if (all(st)) S.goal(st, W.choose); return null; };
  // ไม่ใช่เว็บนี้: บอกเหตุผลข้อแรกที่ไม่น่าเชื่อ
  const judge = (st, i) => { st.vote = -1; if (st.kit.sides[i].good) { st.live = true; return st.targets[0]; } st.no = { i, at: st.t };
    S.note(st, X[i], foot(st.kit) - 34, st.kit.sides[i].clues.find((q) => !q.ok).why); return 'miss'; };
  S.rules.skytrust = { get duo() { const st = Game.stage.now; return st && st.seen && all(st) ? 'skyAgree' : 'skyTrust'; }, keys: () => ['Enter'],
    begin: (st) => { st.seen = []; st.vote = -1; st.no = null; S.goal(st, W.goal); },
    wab: (st) => (all(st) ? [640, 470, 78] : [1100, 300, 78]),
    focus: (st) => { const k = st.kit, l = shut(st, 0), r = shut(st, 1), spot = (i, id) => ({ x: X[i], y: row(k, KEYS.indexOf(id.slice(1))), r: 62,
      word: W.look,
      side: 'down', secret: st.n > 0 });
    if (l.length && (two() || l.length >= r.length)) return spot(0, l[0]); if (r.length) return two() ? { how: 'key', code: ['Enter'], x: X[1] + 128, y: row(k,
      KEYS.indexOf(r[0].slice(1))), r: 60 } : spot(1, r[0]);
    const i = best(st); return two() && st.vote === i ? { how: 'key', code: ['Enter'], x: 640, y: 380, r: 60, both: true } : { x: X[i], y: foot(k), r: 74,
      word: T.one, side: 'up', secret: true }; },
    down: (st, e) => { const k = st.kit, i = X.findIndex((x) => S.near(e, x, 330, CW, 450)); if (i < 0) return 'miss';
      const q = k.sides[i].clues.find((_, j) => S.near(e, X[i], row(k, j), CW - 30, 46)), id = q && i + q.k;
      if (id && !st.seen.includes(id)) { if (two() && i) { S.note(st, X[1], row(k, 0) - 28, W.mate); return null; } return open(st, id); }
      if (!S.near(e, X[i], foot(k), 300, 62)) return null; if (!all(st)) { S.note(st, X[i], foot(k) - 34, W.first); return null; }
      if (two()) { st.vote = i; Hint.busy(); return null; } return judge(st, i); },
    key: (st, e) => { if (e.repeat || !two() || !/Enter$/.test(e.code)) return null; const r = shut(st, 1); if (r.length) return open(st, r[0]);
      if (st.vote >= 0) return judge(st, st.vote); S.note(st, 640, 330, all(st) ? W.talk : W.wait); return null; },
    warm: (c, kit) => kit.sides.forEach((q, i) => face(c, kit, q, i, false)),
    ...S.sky.calm((st) => [st.seen, st.vote], (c, st) => { const k = st.kit, end = st.phase !== 'play'; k.sides.forEach((q, i) => {
      if (Scene.lite && end && !q.good) return; const x = X[i] + (st.no && st.no.i === i ? S.wag(st, st.no.at) : 0), a = c.globalAlpha,
        pick = st.vote === i, on = all(st); if (end && !q.good) c.globalAlpha = a * 0.45; face(c, k, q, x, end && q.good);
      q.clues.forEach((v, j) => clue(c, st, k, v, i + v.k, x, row(k, j)));
      if (!end) S.card(c, 'trust' + on, x - 140, foot(k) - 28, 280, 56, pick ? 'go' : on ? 'nav' : 'cream', (d) => U.text(d, W.trust, 140, 38, 28,
        pick ? U.PLUM : on ? '#ffe9a0' : 'rgba(107,47,60,.45)')); else if (q.good) { Port.tick(c, x - 84, foot(k) - 2, 1.4);
          U.text(c, W.yes, x + 16, foot(k) + 11, 32, '#1f6b34'); } c.globalAlpha = a; });
    if (end) S.say(c, W.tip[st.n], 640, 586, 30); },
    // กรอบเบาะแสที่ชวนคลิก และปุ่ม Enter ของคนแป้น
    (c, st) => { const k = st.kit, f = S.lit(st), key = f && f.how === 'key', r = shut(st, 1); if (st.phase !== 'play') return;
      if (f && !key && !all(st)) S.ring(c, f.x, f.y, CW - 26, 58, '#ffb03a');
      if (two() && r.length && !key) Duo.cap(c, 'Enter', X[1] + 128, row(k, KEYS.indexOf(r[0].slice(1))), st.t); },
    (st) => !!st.no && st.t - st.no.at < 0.6) };
  const draw = (d, art, s) => { if (art === 'whale') { d.translate(0, s * 0.08); d.scale(s / 140, s / 140); D.whale(d);
    } else if (Art.FRIENDS.includes(art)) U.face(d, art, 0, -s * 0.14,
    s * 1.3); else S.pic(d, art, 0, 0, s); };
  const face = (c, k, q, x, win) => S.card(c, ['web8', q.h, q.pretty, win].join(), x - CW / 2, TOP, CW, foot(k) + 42 - TOP, win ? 'go' : 'cream',
    (d) => { const h = pic(k),
    w = CW - 32; P(d, B(16, 16, w, h, 10), q.pretty ? g(d, 0, 16, 0, 16 + h, '#ffd0f0', '#ff9ac8') : g(d, 0, 16, 0, 16 + h, '#a8dcff', '#4a8ac8'), 3);
  if (q.pretty) { [[54, 44], [104, 84], [310, 82], [362, 46]].forEach(([a, b], i) => { d.save(); d.translate(a, b); d.scale(0.34 + (i % 2) * 0.1, 0.34 + (i % 2)
    * 0.1); D.topicStar(1)(d); d.restore(); }); P(d, B(24, h - 16, 104, 28, 14), '#fffdf6', 0); d.save(); d.translate(42, h - 2); d.scale(0.62, 0.62);
      D.lockDraw(d); d.restore(); U.text(d, 'https', 88, h + 5, 24, '#3a7a5a', 'center', Port.LAT); }
  d.save(); d.translate(CW / 2, 16 + h / 2); draw(d, k.art, h - 14); d.restore(); const m = U.width(d, q.h, 32); d.save(); d.translate(CW / 2, h + 56);
    d.scale(Math.min(1, (CW - 36) / m), 1); U.text(d, q.h, 0, 0, 32, '#c9502c'); d.restore(); });
  // ปุ่มเบาะแส เปิดแล้วเป็นคำตอบ  ข้อท้ายไม่บอก ✓ หรือ ? ให้คิดเอง
  const clue = (c, st, k, v, id, x, y) => { const on = st.seen.includes(id), w = CW - 40; if (!on) { S.card(c, 'ask8' + v.k, x - w / 2, y - 22, w, 44,
    'nav', (d) => {
    d.save(); d.translate(36, 21); D.lensDraw('#ffe9a0')(d); d.restore(); U.text(d, W.ask[v.k], 66, 32, 27, '#ffe9a0', 'left'); });
  return; }
  const mark = k.mark || st.phase !== 'play'; S.paste(c, ['fact', v.t, mark].join(), w + 20, 64, (d) => { P(d, B(-w / 2, -22, w, 44, 10), '#fffdf6', 3);
    P(d, O(-w / 2 + 28, 0, 15), !mark ? '#8ab8e0' : v.ok ? '#3fa563' : '#b8a4c0', 2); if (mark && v.ok) Art.paper.line(d, [[-w / 2 + 20, 0], [-w / 2 + 26, 7],
      [-w / 2 + 37, -8]], 4.5, '#fff'); else if (mark) U.text(d, '?', -w / 2 + 28, 9, 26, '#fff'); const m = U.width(d, v.t, 27); d.save();
    d.translate(-w / 2 + 54, 9); d.scale(Math.min(1, (w - 66) / m), 1); U.text(d, v.t, 0, 0, 27, U.PLUM, 'left'); d.restore(); }, x, y, 1, 0, 0); };
})();
