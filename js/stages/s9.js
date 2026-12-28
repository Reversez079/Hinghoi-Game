// ด่าน 9 วันเมืองตื่น: z1 พิมพ์ป้าย z2 ใส่รูปแล้วบันทึก z3 เปิดไฟล์ให้ป้ายขึ้นเมือง z4 ฉากจบ (js/finale.js)
// z1-z3 ทำป้ายได้ 4 แบบ (ways) โปรแกรมอยู่ js/desk-sign.js ข้อมูลป้ายอยู่ js/sign.js  โครงโซนอยู่ js/desk-zone.js แบบ quiet
(function () {
  const Game = window.Game, Art = window.Art, Desk = Game.desktop, S = Game.sign, T = Game.text.sign, U = Art.board, G = Art.paperGuide, R = Game.rounds,
    Scene = Game.scene,
    HOME = Game.text.desk.name.folder, two = () => Game.players.two(), box = (id) => Desk.pc.querySelector(`.signer [data-id="${id}"]`);

  // งานหนึ่งข้อ = หลายขั้น [{ at id ที่ต้องทำ, how ท่า, tip ข้อความเมื่อขอคำใบ้, ok() ทำแล้วหรือยัง, to ลากไปไหน, bot(จุด) }]  ขั้นที่ทำแล้วข้ามไปเอง
  const tap = (p) => [{ do: 'click', x: p.x, y: p.y }], twice = (p) => [{ do: 'dblclick', x: p.x, y: p.y }];
  const OPEN = { k: 'open', pic: 'sign', at: 'sign', how: 'double', tip: T.tip.open, ok: () => !!Desk.signer(), bot: twice };
  const job = (o) => {
    // หน้าต่างถูกปิดหรือย่อไป ต้องเปิดกลับมาก่อน
    const cur = () => { const s = o.steps.find((e) => !e.ok()); return s && !o.loose && s !== OPEN && !Desk.signer() ? OPEN : s
      || o.steps[o.steps.length - 1]; };
    const show = o.steps.filter((e) => e.pic !== undefined); // CLEAR ไม่ใช่ขั้นของงาน ไม่ขึ้นในป้าย
    return { pic: o.pic, plan: show, on: () => { const i = show.indexOf(cur()); return i < 0 ? 0 : i;
      }, ask: o.ask, at: o.steps[0].at, sig: o.sig, pair: o.pair, now: () => { const a = cur().at; return typeof a === 'function' ? a() : a; },
      how: () => cur().how || 'left', tip: () => cur().tip || T.tip.click, to: () => cur().to || null, begin: o.begin,
        step: () => o.steps.filter((e) => e.ok()).length,
      met: () => o.steps.every((e) => e.ok()), ok: () => null, bot: () => { const s = cur(), at = typeof s.at === 'function' ? s.at() : s.at, p = Desk.at(at)
        || Desk.at(Desk.last());
        return p && (s.bot || tap)(p); } };
  };
  // พิมพ์หนึ่งช่อง และเลือกสีให้ช่องนั้น (สองคน)
  const write = (id) => ({ k: 'type', get key() { const b = S.box(S.now, id); return b.word ? b.word[0] : { num: '1 2', en: 'a b' }[b.lang] || 'ก ข';
    }, pic() { return 'key:' + this.key; }, get word() { return S.eg(S.now, id); },
    tx: () => { const w = S.box(S.now, id).word; return w ? Game.text.desk.how.type(w) : T.tip.type;
      }, at: 'f:' + id, tip: T.tip.field, ok: () => S.done(S.now, id), bot: (p) => { const n = box('f:' + id), t = S.eg(S.now, id);
    if (n.value && n.value !== t) return [...tap(p), { do: 'key', key: 'Control+a' }, { do: 'key', key: 'Backspace' }];
      if (n.value) return [...tap(p), { do: 'key', key: 'Enter' }];
    return [...tap(p), { do: 'type', text: t }, { do: 'key', key: 'Enter' }]; } });
  const tint = (id, i) => ({ k: 'ink', pic: 'ink:' + S.HUES[i], at: 'c:' + i, tip: T.tip.hue, ok: () => S.now.hue[id] !== undefined, bot: (p) => {
    const q = Desk.at('f:' + id);
    return [...tap(q), ...tap(p)]; } });
  const typing = (ask, ids, hue, sig) => job({ ask, sig, pair: T.pair.type, steps: ids.flatMap((id) => (hue && id === hue[0] && S.now.duo ? [tint(...hue),
    write(id)] : [write(id)])) });

  // เริ่มโซน: เล่นใหม่ได้ป้ายเปล่า เล่นต่อได้ป้ายเดิม ถ้าป้ายหายไปแล้ว (เปิดหน้าใหม่) เกมเตรียมป้ายที่ทำค้างไว้ให้
  const kindOf = (o) => o.way, unlist = (n) => { Desk.files[HOME] = (Desk.files[HOME] || []).filter((e) => e[1] !== n); };
  const type1 = (n, rnd, desk, again, set, o) => {
    const kind = kindOf(o), a = S.dealt(rnd), had = S.all[kind]; if (!o.at || !had) S.all[kind] = S.blank(kind, a, two());
      const s = (S.now = S.all[kind]), sig = [s.eg, set],
      like = (i) => T.ask.like(T.likes[(a.like + i) % T.likes.length][0]), eng = typing(T.ask.word(S.box(s, 'hello').word), ['hello']),
      first = job({ ask: T.ask.open, pic: 'sign', pair: T.pair.open, sig, steps: [OPEN] });
    const list = { main: s.duo ? [['name', 'like'], ['name2', 'like2']] : [['name'], ['like']], pal: [[], ['skill']], menu: [0, 1, 2].map((i) => ['item' + i,
      'price' + i]),
      school: [['event'], ['day', 'time']] }[kind], ask = { main: s.duo ? [T.ask.mine, T.ask.yours] : [T.ask.name, like(0)], menu: T.ask.item,
        school: [T.ask.event, T.ask.when] }[kind];
    if (o.at) S.fill(s, list.slice(0, o.at - 1).flat()); // ข้อที่ทำไปแล้ว
    const pick = job({ ask: T.ask.friend, pair: T.pair.friend, steps: [{ k: 'friend', pic: 'friend', at: () => 't:' + a.friend, ok: () => !!s.friend }] }),
      mid = kind === 'pal' ? [pick, typing(() => T.ask.skill(T.friends[s.friend] || ''), ['skill'])] : list.map((ids, i) => typing(ask[i], ids,
        kind === 'main' ? [ids[0], i] : null));
    return [first, ...mid, eng];
  };
  const drag = (ask, need) => job({ ask, pair: T.pair.drag, steps: [{ k: 'drag', pic: 'drag', at: () => { const s = S.now,
    w = s.tray.find((k) => !s.pics.some((p) => p.w === k))
    || s.tray[0]; return 't:' + w; },
    how: 'hold', tip: T.tip.drag, to: 'board', ok: () => S.now.pics.length >= need, bot: (p) => { const b = Desk.where(box('board')), [x,
      y] = S.free(S.now)[Math.min(1, S.now.pics.length)];
      return [{ do: 'drag', x: p.x, y: p.y, to: [[b.x - b.w / 2 + x, b.y - b.h / 2 + y]] }]; } }] });
  const type2 = (n, rnd, desk, again, set, o) => {
    const kind = kindOf(o), had = S.all[kind], whole = had && S.boxes(had).every((e) => S.done(had, e.id)) && (kind !== 'pal' || had.friend), a = S.dealt(rnd);
    const s = (S.now = S.all[kind] = whole ? had : S.fill(S.blank(kind, a, two()))); s.tray = a.tray; if (!o.at) { unlist(s.file); delete S.files[s.file];
      s.pics = []; s.file = '';
      s.dirty = true; } else S.decor(s, Math.min(2, o.at)); if (o.at > 2 && !s.file) S.keep(s, S.name(s));
    const show = () => { if (!Desk.signer()) Desk.run('sign', Game.text.desk.name.sign); }, saved = () => !!s.file, asking = () => !!box('d:name');
    const keep = job({ ask: T.ask.save, pic: 'sign', pair: T.pair.save, steps: [{ k: 'save', pic: 'save', at: 'save', ok: () => saved() || asking() }, {
      k: 'name', pic: 'key:ก ข', key: 'ก ข', word: S.name(s), tx: () => T.tip.name, at: 'd:name',
      tip: T.tip.name, ok: () => saved()
      || !!(asking() && box('d:name').value.trim()), bot: (p) => [...tap(p), { do: 'type', text: S.name(s) }] }, { k: 'ok', pic: 'ok', at: 'd:ok',
        ok: saved }] });
    const tasks = [drag(T.ask.drag, 1), drag(T.ask.drag2, 2), keep, job({ ask: T.ask.shut, pair: T.pair.shut, loose: true, steps: [{ k: 'close', pic: 'shut',
      at: () => Desk.last()
      || 'sign',
      ok: () => !Desk.pc.querySelector('.signer') }] })]; tasks[0].sig = [a.tray, set]; tasks.slice(0, 3).forEach((t) => { t.begin = show; }); return tasks;
  };
  // เปิดไฟล์อื่นแล้วหน้าต่างนั้นบังแฟ้มอยู่ ต้องปิดก่อน
  const over = () => /^x:(?!explorer|sign)/.test(Desk.last() || ''), CLEAR = { at: () => Desk.last(), tip: T.tip.click, ok: () => !over() };
  const type3 = (n, rnd, desk, again, set, o) => {
    const kind = kindOf(o), a = S.dealt(rnd); let s = S.all[kind]; if (!s || !s.file) { s = S.decor(S.fill(S.blank(kind, a, two())), 2); S.keep(s, S.name(s));
      S.all[kind] = s; }
    S.now = s; const rest = R.shuffle(T.others.filter((e) => e[1] !== s.file), rnd).slice(0, 4), at = Math.floor(rnd() * 5);
      rest.splice(at, 0, ['sign', s.file]);
    Desk.files[HOME] = rest; const list = () => { const w = Desk.pc.querySelector('.win[data-app=explorer]:not(.min)'); return !!w && w.dataset.dir === HOME; },
      up = () => { const w = Desk.signer(); return !!w && w.dataset.dir === s.file; }, pair = T.pair.lift, hold = (p) => (two() && !Game.input.keys.has('Space')
        ? [{ do: 'hold', key: 'Space' }] : twice(p)), dir = { k: 'open', pic: 'folder', at: 'folder', how: 'double', tip: T.tip.open, ok: () => list() ||
          up(), bot: hold };
    return [job({ ask: T.ask.folder, pic: 'folder', pair, loose: true, sig: [rest, set], steps: [CLEAR, dir] }), job({ ask: T.ask.file(s.file), pic: 'sign',
      pair,
      loose: true,
      steps: [CLEAR, dir, { k: 'open', pic: 'sign', at: () => s.file, how: 'double', tip: T.tip.open, ok: up, bot: hold }] })];
  };
  const pair = (st) => ({ rows: st.targets[st.n].pair, lamps: st.id === 's9z3' ? [!!Desk.pc.querySelector('[data-id]:hover'),
    Game.input.keys.has('Space')] : null });
  // หยุดพิมพ์ไปสักพักแล้วยังไม่กด Enter โปรแกรมเตือนให้
  const nudge = () => { const n = document.activeElement, w = Desk.signer(); if (!w || !n.typed || !w.contains(n)) return; const id = n.dataset.id.slice(2);
    if (S.box(S.now, id) && !S.now.ok[id] && !S.why(S.box(S.now, id), n.value)
      && performance.now() - n.typed > (Game.config.sign.enter * 1000) / Game.config.speed) {
      n.typed = 0; w.note(T.enter); } };
  // สองคนใน s9z3: ดับเบิลคลิกติดเมื่อคนแป้นกด Space ค้าง
  const gate = (st) => { const pc = Desk.pc; if (!pc) return; if (two()) Desk.pair(pair(st).rows, pair(st).lamps); if (pc.gate) return; pc.gate = true;
    pc.addEventListener('dblclick', (e) => { if (!two() || Game.input.keys.has('Space')
    || !e.target.closest('[data-id]')) return; e.stopPropagation(); e.preventDefault(); const b = pc.querySelector('.pair');
      if (b) { b.classList.remove('nag'); void b.offsetWidth;
      b.classList.add('nag'); } }, true); };

  const place = () => (two() ? [176, 4, 966, 482] : [176, 34, 966, 482]), icons = (rnd, list) => R.shuffle(list, rnd);
  const desk = (n) => (rnd) => ({ icons: icons(rnd, n === 3 ? ['pc', 'folder', 'bin', 'sign'] : ['pc', 'folder', 'sign']), pins: ['explorer', 'web', 'note'],
    place: { sign: place(), explorer: place() }, sign: { save: n === 2 } });
  // ก่อนจอขยาย และตอนจบ: วิบวับยืนดูป้าย  z3 ป้ายลอยขึ้นไปแขวนกลางเมือง
  const cast = (big) => (c, A, s) => {
    A.friend(c, 'hamster', 'awake', 176, 262, 1.14, s.hop(0)); A.actor(c, 'wab', s.fin ? 'happy' : 'normal', 128, big ? 1010 : 1000, 1.14, s.hop(1));
      if (!s.fin || !S.now) return;
    const u = Scene.lite ? 1 : Math.min(1, s.up / 1.1), e = 1 - Math.pow(1 - u, 3), w = big ? 620 : 470, h = (w * 406) / 790,
      y = big ? 330 + (1 - e) * 420 : 360, q = Scene.lite ? 0
      : Math.sin(s.t * 1.6) * 0.012; c.save(); if (big) { c.translate(640, 60); c.rotate(q); c.translate(-640, -60);
        for (const x of [-1, 1]) Art.paper.line(c, [[640 + x * w * 0.36, 40],
      [640 + x * w * 0.36, y - h / 2 + 14]], 6, '#d9a878'); } S.board(c, S.now, 640, y, w); c.restore();
    if (!big || u < 1) return; for (let i = 0; i < 26 && !Scene.lite; i++) { const x = 190 + ((i * 379) % 900), v = 60 + ((i * 53) % 60),
      yy = 70 + ((s.t * v + i * 97) % 520); c.save();
      c.translate(x + Math.sin(s.t * 2 + i) * 18, yy); c.rotate(s.t * 2 + i); c.fillStyle = ['#ff7f6a', '#ffcf4a', '#5fd0c4', '#8f7cf0'][i % 4];
        c.fillRect(-7, -4, 14, 8); c.restore(); }
    U.put(c, 'signUp', 700, 90, 640, 588, 1, (d) => { U.card(d, -300, -32, 600, 64, 'go', 16); U.text(d, T.up, 0, 12, 33); }); };

  const ways = (z) => Object.fromEntries(Object.keys(T.ways).map((k) => [k, { card: S.card(k) }])), zone = (z, tasks, o) => ({ ways: ways(z), names: T.ways,
    quiet: true, keep: true,
    props: [], desk: desk(z), tasks, pair, cast: cast(z === 3), ...o });
  Game.stage.add('s9', {
    set: 's9',
    zones: {
      z1: zone(1, type1, { tick: nudge }),
      z2: zone(2, type2, { turn: true }),
      z3: zone(3, type3, { tick: gate, end: Game.config.sign.hang }),
      z4: { ways: { main: {} }, props: [], finale: Game.finale, look: (c) => { c.scale(0.92, 0.92); [['owl', -62, -24], ['crab', 62, -24], ['chick', 0,
        34]].forEach(([n, x, y]) =>
        U.face(c, n, x, y, 150)); } }
    }
  });
})();
