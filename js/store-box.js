// กติกาด่าน 6 เรื่องบันทึก: box ใส่กล่อง (s6z1) และ storm พายุมา (s6z2)  ช่องของกติกาดูหัวไฟล์ js/store.js
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, T = Game.text.store, C = Game.config, D = Art.paperProps, V = Art.view, U = Art.board,
    Hint = Game.hint, Scene = Game.scene, R = Game.rounds, In = Game.input, P = V.piece, two = () => Game.players.two(), LR = Game.duo.kit.LR;

  // ---- ใส่กล่อง: แปะรูปหรือวาดเอง ตั้งชื่อ แล้วกดบันทึก
  // st.pic = คำของรูปที่แปะ st.pen = เส้นที่วาด [[สี, [x, y], ...]] เทียบกลางกระดาน st.w = คำที่ต้องพิมพ์ st.name = ชื่อที่คิดเอง st.saved = กล่องที่เก็บแล้ว
  const X = 440, Y = 318, BW = 126, BH = 84, SAVE = [836, 372], NAME = [636, 196, 366, 92], REDO = [282, 186], INK = ['#4a2f52', '#e8483f', '#3a8fd0',
    '#3fa563'],
    ink = (i) => [282, 240 + i * 52];
  S.boxing = (n, rnd, st) => { const cfg = C.zones[st.id], words = R.shuffle(T.stickers, R.rng(st.id, st.set, 90)),
    own = st.way === 'make' || n === cfg.count - 1;
    return { list: [{ s: 100, x: X, y: Y, need: words.slice(n * 3, n * 3 + 3).join() }], kit: { rule: 'box', own, stick: words.slice(n * 3, n * 3 + 3),
      old: Array.from({ length: n }, (_, i) => ({ name: words[i * 3], word: words[i * 3] })) } }; };
  const saved = (st) => (st.saved && st.saved.length >= st.n ? st.saved.slice(0, st.n) : st.kit.old), has = (st) => !!st.pic || st.pen.length > 0,
    free = (st) => has(st) && !st.w, spell = (st) => (st.w ? st.w.ch.slice(0, st.w.i).join('') : st.name), ready = (st) => (st.w ? st.w.i >= st.w.ch.length
      : [...st.name.trim()].length >= C.store.least), stick = (i) => [700 + i * 122, 372];
  S.saved = saved; const mine = (st) => T.owns[st.n] || T.own; // ชื่อที่บอตตั้ง ไม่ซ้ำกันในโซน
  const lines = (pen) => (c) => { c.lineCap = c.lineJoin = 'round'; pen.forEach(([col, ...p]) => { c.strokeStyle = col; c.lineWidth = 10; c.beginPath();
    p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (p.length === 1) c.lineTo(p[0][0] + 0.1, p[0][1]); c.stroke(); }); };
  const field = (st, why, at) => { const b = at || NAME; st.bad = st.t; S.note(st, b[0] + b[2] / 2, b[1] - 2, why); return 'miss'; };
  S.field = field;
  const save = (st) => { if (!has(st)) { S.note(st, X, Y - 90, T.noPic); return 'miss'; } if (!spell(st).trim()) return field(st, T.noName);
    if (!ready(st)) return field(st, st.w ? T.more : T.short); const name = spell(st).trim(); if (saved(st).some((b) => b.name === name)) return field(st,
      T.twin);
    const pen = st.pen.slice(), pic = st.pic; st.saved = [...saved(st), { name, word: pen.length ? { id: 'pen' + st.set + st.n + name, fn: (c) => {
      if (pic) S.pic(c, pic, 0, 0, 92); c.save(); c.scale(0.5, 0.5); lines(pen)(c); c.restore(); } } : pic }]; return st.targets[0]; };
  // พิมพ์ชื่อที่คิดเอง เครื่องหมายที่ Windows ไม่ให้ใช้ เกมกันให้และบอกเหตุผล
  const typed = (st, e) => { if (e.code === 'Backspace') { st.name = [...st.name].slice(0, -1).join(''); return null; }
    if (e.mod || [...e.key].length !== 1) return null; if (/[\\/:*?"<>|]/.test(e.key)) return field(st, T.badSign(e.key));
    if ([...st.name].length >= 12) return field(st, T.long); st.name += e.key; Game.sound.typed('hit', [...st.name].length);
    Hint.touch(); return null; };
  // พิมพ์คำที่กำหนด บอกเหตุผลเมื่อลืม Shift หรือติด Caps
  S.typing = (st, e, at) => { if (st.w.i >= st.w.ch.length) return null; const why = Game.typing.press(st.w, e); if (why === null) return null;
    if (why === 'hit' || why === 'word') { Hint.hit(); return null; } if (why === 'caps') field(st, Game.text.type.caps, at);
      else if (why === 'shift') field(st, Game.text.type.noShift, at); return 'miss'; };
  // ช่องชื่อ at = [x, y, กว้าง, สูง] ghost = คำจาง ๆ ให้พิมพ์ตาม
  S.nameBox = (c, st, at, name, ghost, caret) => { const [x, y, w, h] = at, q = S.wag(st, st.bad), px = 34; S.card(c, 'name', x + q, y, w, h, 'cream', (d) => {
    U.text(d, T.name, 22, 58, 30, U.PLUM, 'left'); P(d, V.box2(80, 16, w - 100, 60, 10), '#fff', 3); });
  if (ghost) U.text(c, ghost, x + q + 98, y + 60, px, 'rgba(107,47,60,.3)', 'left'); U.text(c, name, x + q + 98, y + 60, px, U.PLUM, 'left');
  if (caret && (Scene.lite || st.t % 1 < 0.6)) { c.fillStyle = '#d9493d'; c.fillRect(x + q + 100 + (name ? U.width(c, name, px) : 0), y + 26, 4, 40); } };
  S.rules.box = { duo: 'name', keys: () => [],
    // แป้นพิมพ์ใหญ่สองภาษา และกล่องของรูปที่เลือกได้
    warm: (c, kit) => { kit.stick.forEach((w) => S.box(c, w, w, 'glow', 0, 0, 1)); ['th', 'en'].forEach((lang) => Game.typing.keys(c, { hot: [], lang,
      slide: 1, t: 0 })); },
    begin: (st) => { st.pic = st.w = null; st.pen = []; st.name = ''; st.ink = 0; S.goal(st, st.kit.own ? T.boxOwn : T.box); },
    wab: (st) => (has(st) ? [990, 338, 74] : null),
    focus: (st) => { if (!has(st)) { const p = stick(1); return { x: p[0], y: p[1], r: 58, word: T.stick }; }
      if (ready(st)) return { x: SAVE[0], y: SAVE[1], r: 80, word: T.save }; const ch = st.w ? st.w.ch[st.w.i] : [...mine(st)][[...st.name].length],
        k = In.find(ch);
      return { how: 'key', x: SAVE[0], y: 300, r: 60, bot: [{ do: 'char', code: k.code, key: ch }] }; },
    down: (st, e) => { const i = has(st) ? -1 : [0, 1, 2].findIndex((q) => S.near(e, ...stick(q), 112, 116)), q = INK.findIndex((_, j) => S.near(e, ...ink(j),
      44));
      if (i >= 0) { st.pic = st.kit.stick[i]; if (!st.kit.own) st.w = Game.typing.word(st.pic); Hint.hit(); return null; } if (q >= 0) { st.ink = q;
        return null; }
      if (S.near(e, SAVE[0], SAVE[1], 176, 84)) return save(st);
      if (has(st) && S.near(e, REDO[0], REDO[1], 74, 54)) { st.pic = st.w = null; st.pen = []; st.name = ''; return null; }
      if (S.near(e, X, Y, BW * 2, BH * 2)) { st.held = [INK[st.ink], [e.x - X, e.y - Y]]; st.pen.push(st.held); return null; } return 'miss'; },
    move: (st, e) => { const h = st.held; if (!h) return null; const x = Math.max(-BW, Math.min(BW, e.x - X)), y = Math.max(-BH, Math.min(BH, e.y - Y)),
      p = h[h.length - 1]; if (Math.hypot(p[0] - x, p[1] - y) > 4 && h.length < 500) h.push([Math.round(x), Math.round(y)]); return null; },
    up: (st) => { st.held = null; return null; },
    key: (st, e) => { if (e.repeat && e.code !== 'Backspace') return null; if (/Enter$/.test(e.code)) return save(st); if (!has(st)) return null;
      return free(st) ? typed(st, e) : S.typing(st, e); },
    still: (c) => S.paste(c, 'easel', 340, 320, (d) => { d.translate(0, 150); D.easel(d); }, X, Y + 11, 1.12),
    draw: (c, st) => { const done = st.phase !== 'play', kept = saved(st), name = spell(st); if (st.pic) S.pic(c, st.pic, X, Y, 140);
      if (st.pen.length) { c.save(); c.translate(X, Y); lines(st.pen)(c); c.restore(); }
      INK.forEach((col, i) => { const [x, y] = ink(i); S.paste(c, 'ink' + i + (st.ink === i), 64, 64, (d) => { P(d, V.disc(0, 0, st.ink === i ? 20 : 15), col,
        6); },
        x, y, 1); });
      if (!has(st)) st.kit.stick.forEach((w, i) => { const [x, y] = stick(i); S.card(c, 'stick', x - 54, y - 56, 108, 112, 'cream'); S.pic(c, w, x, y, 86); });
      else { S.nameBox(c, st, NAME, name, st.w && st.w.w, !done && !ready(st));
      S.button(c, st, SAVE[0], SAVE[1], ready(st) && !done); if (!done) S.back(c, st, REDO[0], REDO[1], false, 0.5); }
      kept.forEach((b, i) => S.box(c, b.name, b.word, 'glow', 1050, 184 + i * 104, 0.52)); if (done && st.saved) { const b = st.saved[st.n];
        if (b) S.box(c, b.name, b.word, 'glow', 836, 484, 0.9); } },
    front: (c, st) => S.keyboard(c, st, st.w, has(st) && !ready(st)) };

  // ---- พายุมา: กล่องที่ไม่ได้บันทึกหายไปกับไฟดับ
  // kit.mode: save เลือกแล้วบันทึก, strike ฟ้าผ่า, dark มืด รอจุดตะเกียง, look ดูว่าใครหาย
  const LAMP = [350, 222], SAFE = [640, 330], GO = [900, 214], ROWY = 470;
  S.storm = (n, rnd, st) => { const [all, left] = C.zones[st.id].boxes[n], words = R.shuffle(Object.values(T.kinds).flat(), rnd).slice(0, all),
    lose = R.shuffle([...words.keys()], rnd).slice(0, left); if (!n) words[lose[0]] = T.star; // กล่องแรกที่หายเป็นดาวของตุ้ย ไม่ใช่รูปของเด็ก
  return { list: [{ s: 100, x: 640 + (lose[0] - (all - 1) / 2) * 132, y: ROWY, need: words.join() }], kit: { rule: 'storm', mode: 'save', at: 0, lit: 0,
    boxes: words.map((w, i) => ({ name: w, safe: !lose.includes(i), x: 640 + (i - (all - 1) / 2) * 132 })) } }; };
  const lamp = (c, on) => S.paste(c, 'lamp' + on, 140, 190, (d) => { d.translate(0, 34); D.lampOff(on)(d); }, LAMP[0], LAMP[1] - 30, 1);
  const mode = (st, m) => { st.kit.mode = m; st.kit.at = st.t; st.kit.sel = null; S.goal(st,
    m === 'save' ? T.stormSave : m === 'look' ? T.stormLook : T.stormDark); };
  const light = (st) => { const k = st.kit; k.lit++; Hint.hit(); if (!two() || k.lit >= 4) mode(st, 'look'); };
  S.rules.storm = { duo: 'lamp', keys: () => LR,
    warm: (c, kit) => { kit.boxes.forEach((b) => (b.safe ? ['glow'] : ['open', 'glow', 'ghost']).forEach((m) => S.box(c, b.name, b.name, m, 0, 0, 1)));
      [true, false].forEach((v) => { S.cloud(c, { t: 0 }, 0, 0, v); lamp(c, v); }); S.button(c, { t: 0 }, 0, 0, true); },
    begin: (st) => { if (st.n) mode(st, 'save'); else { mode(st, 'strike'); st.kit.at = st.t + 1.2; S.goal(st, T.stormCome); } },
    wab: (st) => (st.kit.mode === 'dark' ? [LAMP[0] + 84, LAMP[1] + 6, 74] : null),
    focus: (st) => { const k = st.kit, b = k.boxes.find((q) => (k.mode === 'look' ? q.gone : !q.safe)); if (k.mode === 'strike') return null;
      if (k.mode === 'dark') return two() ? { how: 'key', code: [LR[k.lit % 2]], x: LAMP[0], y: LAMP[1] + 96, r: 60 } : { x: LAMP[0], y: LAMP[1], r: 62,
        word: T.lamp };
      if (k.mode === 'look') return b ? { x: b.x, y: ROWY, r: 62, word: T.redraw } : null; if (!b) return { x: GO[0], y: GO[1], r: 84, word: T.press };
      return k.sel === b ? { x: SAFE[0], y: SAFE[1], r: 80, word: T.save } : { x: b.x, y: ROWY, r: 62, word: T.unsaved }; },
    down: (st, e) => { const k = st.kit, b = k.boxes.find((q) => S.near(e, q.x, ROWY, 122, 126)); if (k.mode === 'strike') return null;
      if (k.mode === 'dark') { if (S.near(e, LAMP[0], LAMP[1], 130, 130) && !two()) { light(st); return null; } return two() ? null : 'miss'; }
      if (k.mode === 'look') { if (!b || !b.gone) return 'miss'; b.gone = false; b.back = st.t; Hint.hit(); if (!k.boxes.some((q) => q.gone)) mode(st, 'save');
        return null; }
      if (b) { if (b.safe) { S.note(st, b.x, ROWY - 66, T.already); return null; } k.sel = b; Hint.hit(); return null; }
      if (S.near(e, SAFE[0], SAFE[1], 176, 84)) { if (!k.sel) { S.note(st, SAFE[0], SAFE[1] - 40, T.boxFirst); return 'miss'; } k.sel.safe = true;
        k.sel.at = st.t;
        k.sel = null; Hint.hit(); return null; }
      if (S.near(e, GO[0], GO[1], 200, 90)) { mode(st, 'strike'); return k.boxes.some((q) => !q.safe) ? 'miss' : null; } return 'miss'; },
    key: (st, e) => { const k = st.kit; if (k.mode === 'dark' && !e.repeat && LR.includes(e.code) && (!two() || e.code === LR[k.lit % 2])) light(st);
      return null; },
    tick: (st) => { const k = st.kit, u = st.t - k.at; if (st.phase !== 'play') return [];
      if (k.mode === 'strike' && u > 1) { k.boxes.forEach((b) => { b.gone = !b.safe; });
      k.lit = 0; mode(st, 'dark'); } if (k.mode === 'strike') Hint.busy();
    return k.mode === 'look' && u > 1.3 && !k.boxes.some((b) => b.gone) ? [st.targets[0]] : []; },
    draw: (c, st) => { const k = st.kit, u = st.t - k.at, play = st.phase === 'play', dark = k.mode === 'dark' || (k.mode === 'strike' && u > 0.25);
      S.cloud(c, st, 640, 178, k.mode === 'strike' && u > 0 && u < 0.5); if (k.mode === 'save' && play) { S.button(c, st, SAFE[0], SAFE[1], !!k.sel);
        S.paste(c, 'ready', 240, 120, (d) => { U.card(d, -94, -38, 188, 78, 'nav', 18); U.text(d, T.ready, 0, 13, 32, '#ffe9a0'); }, GO[0], GO[1],
          k.boxes.every((b) => b.safe) ? S.beat(st) : 1); }
      k.boxes.forEach((b) => { const pop = b.at && st.t - b.at < 0.35 && !Scene.lite ? 1 + Math.sin((st.t - b.at) * 9) * 0.14 : 1;
        S.box(c, b.name, b.name, b.gone ? 'ghost' : b.safe ? 'glow' : 'open', b.x, ROWY, 0.78 * pop); if (k.sel === b) S.ring(c, b.x, ROWY + 2, 130, 136,
          '#ffe07a'); });
      if (dark) { c.fillStyle = `rgba(14,12,44,${0.95 - Math.min(3, k.lit) * 0.14})`; c.fillRect(168, 96, 944, 532); }
      const on = !dark; lamp(c, on);
      if (k.mode === 'look' && play && !k.boxes.some((b) => b.gone)) S.note(st, 640, 390, T.allHere); } };
  S.cloud = (c, st, x, y, bolt) => { if (!Scene.lite) { c.strokeStyle = 'rgba(220,232,255,.5)'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 9; i++) {
    const q = x - 84 + i * 21, r = y + 26 + ((st.t * 130 + i * 37) % 62); c.moveTo(q, r); c.lineTo(q - 4, r + 15); } c.stroke(); }
  S.paste(c, 'cloud' + bolt, 260, 220, (d) => { if (bolt) P(d, V.poly([[6, 0], [-26, 52], [-4, 52], [-18, 98], [32, 38], [8, 38], [26, 0]]), '#ffe97a', 7);
    for (const [a, b, r] of [[-58, 4, 34], [58, 6, 32], [-20, -18, 44], [28, -14, 40], [0, 12, 40]]) P(d, V.disc(a, b, r), '#8a94b8', 5);
    for (const [a, b, r] of [[-56, 4, 28], [56, 6, 26], [-20, -18, 38], [28, -14, 34], [0, 10, 36]]) P(d, V.disc(a, b, r), '#a8b2d4', 0); }, x, y, 1); };
})();
