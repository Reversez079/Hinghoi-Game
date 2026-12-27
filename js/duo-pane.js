// งานของคนแป้นในด่านหน้าต่าง: wave กด Space ให้ฮูกโบกมือตอบ, lead กดลูกศรค้างพาฮูกเดิน (ลงบันได เข้าห้อง ออกจากห้อง)
// ช่องของงานดูหัวไฟล์ js/duo.js  ฮูกที่รอเดินอยู่ใน st.lead ทิศอยู่ใน st.kit.dir (js/panes.js)
(function () {
  const Game = window.Game, U = window.Art.board, T = Game.text, Duo = Game.duo, { LR, held } = Duo.kit;
  Duo.jobs.wave = (st) => { const wait = () => (st.phase === 'play' ? st.targets.find((t) => t.step === 2 && !t.done) : null), at = (t) => {
    const o = t.W.owls[0],
    p = Game.panes.owlAt(st, t.W, o); return [p.x, p.y - o.size, o]; };
  return { word: T.duo.wave, keys: ['Space'], ok: (t) => t.step !== 2, hot: () => (wait() ? ['Space'] : []), key: (code) => { const t = wait();
    if (code !== 'Space') return;
    // กดเล่นตอนห้องเปิดอยู่ ฮูกก็โบกให้
    const top = Game.panes.top(st); if (top) top.owls[0].wave = st.t; if (t) { t.step = 3; Game.hint.hit(); } },
  // วับกับปุ่มอยู่ข้างฮูกฝั่งกลางห้อง ไม่บังแถบบนของหน้าต่าง
  at: () => { const t = wait(); if (!t) return [1030, 506, 104]; const [x, y, o] = at(t); return [x + (o.x > 0 ? -116 : 116), y + 132, 84]; },
  front: (c) => { const t = wait(); if (t) { const [x, y, o] = at(t); Duo.cap(c, 'Space', x + (o.x > 0 ? -116 : 116), y + 38, st.t); } },
  bot: () => (wait() ? [{ do: 'key', key: 'Space' }] : null) }; };
  const lead = (word) => (st) => { const need = () => LR[+(st.kit.dir > 0)], on = () => !!st.lead && held(need()) && !held(LR[+(st.kit.dir < 0)]),
    who = () => (st.lead ? Game.panes.rules[st.kit.rule].walker(st, st.lead) : null);
  return { word: T.duo[word], keys: LR, ok: () => true, on, hot: () => (st.lead && !on() ? [need()] : []), at: () => { const p = who();
    return p ? [p.x + st.kit.dir * 64, p.y - 116, 84] : [st.kit.wab || 1040, 506, 104]; },
  front: (c) => { const p = who(); if (p && !on()) Duo.cap(c, need(), p.x, p.y - 132, st.t); },
  bot: () => (st.lead ? on() ? null : [{ do: 'free' }, { do: 'hold', key: need() }] : null) }; };
  ['down', 'enter', 'out'].forEach((k) => { Duo.jobs[k] = lead(k); });

  // ---- วิธีเล่นซ้ำ (กติกาใน js/pane-again.js และ js/pane-tiles.js)
  const { NUM, BLUE, space } = Duo.kit, P = Game.panes, tell = () => { const h = Game.hint.state(); return h.trail || h.demo;
    }, half = (st) => st.phase === 'play'
    && st.targets.filter((t) => t.done).length % 2 === 1, digit = (code) => { const m = /^(?:Digit|Numpad)([1-6])$/.exec(code); return m ? +m[1] - 1 : -1; };
  // ใบนัดประชุม: เปิดให้ดูทีละครั้ง ทักฮูกหนึ่งตัวแล้วปิดเอง ทักครบแล้วเปิดค้าง
  Duo.jobs.notice = (st) => { let open = false, met = 0; const n = () => st.targets.filter((t) => t.step === 2).length,
    turn = () => st.phase === 'play' && !open && !st.kit.met; return {
    word: T.duo.slip, keys: ['Space'], turn, ok: () => !turn(), begin: () => { open = false; met = 0; }, hot: () => (turn() ? ['Space'] : []),
    tick: () => { if (n() > met) open = false; met = n(); }, key: (code) => { if (code === 'Space' && turn()) { open = true; Game.hint.touch(); } },
    front: (c) => { if (turn()) Duo.cap(c, 'Space', 264, 560, st.t); }, bot: () => (turn() ? [{ do: 'key', key: 'Space' }] : null) }; };
  // จับคู่หมวก: ตาคนแป้นกดเลขห้องเปิด กด Space ปิด
  Duo.jobs.door = (st) => { const turn = () => half(st), up = () => P.top(st), f = () => P.rules.pairs.focus(st), need = () => { const q = f();
    return !q ? null : up() ? 'Space'
    : NUM[st.kit.icons.findIndex((o) => o.W === q.W)]; }; return { word: T.duo.door, get keys() { return [...NUM.slice(0, st.kit.icons.length), 'Space'];
      }, turn, ok: () => !turn(),
    hot: () => (!turn() ? [] : up() ? ['Space'] : tell() ? [need()] : NUM.slice(0, st.kit.icons.length)),
    key: (code) => { if (!turn()) return; const W = up(), q = st.kit.icons[digit(code)]; if (W && W.v < 1) return;
      if (W) { if (code !== 'Space') { if (q) W.no = st.t; return; } W.gone = true;
      const t = P.rules.pairs.on(st, { do: 'close', W }); if (t) st.hit(t); } else if (q && !q.done) P.door(st, q); },
    at: () => { const W = turn() && up(); return W ? [W.x + W.w + 40, W.y + 60, 88] : null; },
    front: (c) => { const W = turn() && up(); if (W && W.v === 1) Duo.cap(c, 'Space', W.x + W.w - 60, W.y + W.h - 40, st.t); },
    bot: () => (!turn() ? null : up() && up().v < 1 ? [] : [{ do: 'key', key: need() }]) }; };
  // ต่อเป็นภาพ: วิบลากมาใกล้ วับกด Space ให้ติดกัน
  Duo.jobs.glue = (st) => { const t = () => (st.phase === 'play' ? st.targets.find((o) => o.wait && !o.done) : null), at = (e) => [e.W.x + e.W.w / 2,
    e.W.y + e.W.h / 2 + 20]; return { word: T.duo.glue,
    keys: ['Space'], ok: () => true, hot: () => (t() ? ['Space'] : []), key: (code) => { const e = t(); if (code !== 'Space' || !e || st.grip) return;
      P.fix(st, e); st.hit(e); },
    at: () => { const e = t(); return e ? [at(e)[0] - 104, at(e)[1], 84] : null; }, front: (c) => { const e = t();
      if (e) Duo.cap(c, 'Space', ...at(e), st.t); },
    bot: () => (t() ? [{ do: 'key', key: 'Space' }] : null) }; };
  // ต่อกระเบื้อง: ตาคนแป้น กดลูกศรยืดหน้าต่าง
  Duo.jobs.grow = (st) => { const turn = () => half(st), t = () => { const e = st.targets[st.next];
    return turn() && e && !e.done && !P.flush(e.W) ? e : null; }, V = Game.config.duo.grow,
    KEYS = ['ArrowRight', 'ArrowDown'], left = () => { const e = t(); return e ? [e.W.w < e.W.goal[0] ? KEYS[0] : '',
      e.W.h < e.W.goal[1] ? KEYS[1] : ''].filter(Boolean) : []; }; return { word: T.duo.grow,
    keys: KEYS, turn, ok: (e) => !turn() || P.flush(e.W), hot: left, tick: (dt) => { left().forEach((k) => { if (!held(k)) return; const W = t() && t().W;
      if (!W) return;
      Game.hint.busy(); const i = KEYS.indexOf(k), a = 'wh'[i];
      W[a] = Math.min(W.goal[i], W[a] + V * dt); }); },
    at: () => { const e = t(); return e ? [e.W.x + 60, e.W.y + e.W.h - 60, 84] : null; }, back: () => {}, front: (c) => { const e = t(), k = left()[0];
      if (!e || !k) return; const W = e.W;
      c.strokeStyle = BLUE; c.lineWidth = 8; c.strokeRect(W.x, W.y, W.w, W.h); if (!held(k)) Duo.cap(c, k, k === KEYS[0] ? W.x + W.w + 6 : W.x + W.w / 2,
        k === KEYS[0] ? W.y + W.h * 0.6 : W.y + W.h + 4, st.t); },
    bot: () => { const e = t(), k = left()[0], i = KEYS.indexOf(k); return !turn() ? null : k ? [{ do: 'tap', key: k, ms: Math.min(500,
      ((e.W.goal[i] - e.W['wh'[i]]) / V) * 1000 / Game.config.speed + 30) }] : []; } }; };
  // เรียกฮูกที่ถามหา: ผลัดกันคนละตัว ตาคนแป้นกดเลขห้อง
  Duo.jobs.tell = (st) => { const turn = () => half(st) && !P.top(st), n = () => st.kit.dock.length,
    need = () => NUM[st.kit.dock.indexOf(st.targets[st.next].W)]; return { word: T.duo.tell,
    get keys() { return NUM.slice(0, n()); }, turn: () => half(st), ok: () => !half(st),
      hot: () => (!turn() || st.next < 0 ? [] : tell() ? [need()] : NUM.slice(0, n())),
    key: (code) => { const W = turn() && st.kit.dock[digit(code)]; if (!W) return; const t = P.call(st, W); if (t) st.hit(t);
      else st.miss(st.targets[st.next]); },
    front: (c) => { if (half(st)) U.put(c, 'mine5', 260, 70, 640, 482, 1, (d) => { U.card(d, -104, -28, 208, 56, 'nav', 14);
      U.text(d, T.duo.keysTurn, 0, 11, 30, '#bfeaff'); }); },
    bot: () => (!half(st) ? null : turn() ? [{ do: 'key', key: need() }] : []) }; };
  // ฮูกหยุดย้ายตอนกดค้าง
  Duo.jobs.freeze = (st) => space(st, (on) => ({ word: T.duo.freeze, 
    front: (c) => { if (!on() && st.phase === 'play' && !P.top(st)) Duo.cap(c, 'Space', 420, 470, st.t); } }));
})();
