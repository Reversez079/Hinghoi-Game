// ท่า store ของด่าน 6: คลิก เคาะ ลาก และกดแป้นในโซนเดียวกัน  กติกาของแต่ละโซนอยู่ js/store-box.js js/store-file.js js/store-clone.js
// ด่านส่ง layout(ฉากที่, rnd, st) ที่คืน { list, kit }  kit.rule = ชื่อกติกาใน Store.rules
// กติกา: { focus(st, t) => จุดที่ต้องทำตอนนี้, down(st, e) move(st, e) up(st, e) key(st, e) wheel(st, e) คืนเป้าที่สำเร็จ 'miss' หรือ null, begin(st), tick(st, dt) =>
//   [เป้า],
//   draw(c, st) ของบนเวที, front(c, st) วาดหน้าตัวละคร, duo = ข้อความในแถบของคนแป้น (text.duo), keys(st) ปุ่มในแถบ, wab(st) => [x, y, ขนาด] วับบินไปไหน }
//   focus คืน { x, y, r, word ป้าย, how: left hold double หรือ key, path เส้นที่ต้องลาก, code: [ปุ่มที่ต้องกด], bot } คืน null = รออยู่
//   how: 'key' = งานของแป้น คนเดียวกดเอง สองคนเป็นงานของคนแป้น  focus จุดเดียวใช้ทั้งคำใบ้ ป้าย และบอต
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, V = Art.view, U = Art.board, Q = Art.paper, C = Game.config, T = Game.text,
    Hint = Game.hint, Scene = Game.scene, In = Game.input, A = Game.stage.acts, Duo = Game.duo, { two, slide, left } = Game.drag, B = V.box2, O = V.disc,
    P = V.piece, g = D.grad;
  const S = (Game.store = { rules: {} }), rule = (st) => S.rules[st.kit.rule];
  // แผนของทุกโซน: ฉากละหนึ่งขั้น ตัวนับรวมทุกฉากเมื่อฉากละเป้าเดียว
  // วาดภาพทุกฉากเก็บไว้ตั้งแต่ม่านยังปิด (R.warm ของกติกา) วาดตอนเล่นเครื่องช้าจะกระตุก  เปลี่ยนโซนแล้วทิ้งภาพของโซนเก่า
  let cuts = {}, zone = '';
  S.plan = (st, def, own) => { const cfg = C.zones[st.id], n = own.count || cfg.count, lay = own.layout || def.layout,
    key = st.way === 'main' ? st.id : `${st.id}-${st.way}`; if (zone !== key) { zone = key; cuts = {}; } const [, c] = Q.canvas(4, 4);
  // รอบแรก (draft) แค่จดว่าต้องวาดอะไรบ้าง แล้วค่อยวาดจริงทีละชิ้นหลังม่าน
  const all = Array.from({ length: n }, (_, i) => lay(i, Game.rounds.rng(key, st.set, i), st)), warm = ({ kit, list }) => { const r = S.rules[kit.rule];
    if (r.warm) r.warm(c, kit, list, st); };
  V.draft = true; try { all.forEach(warm); } finally { V.draft = false; } all.forEach((e) => V.todo.push(() => warm(e)));
  // still ของกติกา = ของนิ่งชิ้นใหญ่ วาดรวมกับฉากหลังครั้งเดียว ไม่ต้องวาดทุกเฟรม
  return { count: n, trial: st.first, under: (c) => { const r = st.kit && S.rules[st.kit.rule]; if (!r || !r.still) return; c.save(); c.translate(0,
    -slide(st));
    r.still(c, st); c.restore(); }, make: (i, rnd) => lay(i,
    rnd, st), clear: own.clear, tally: own.tally === false ? false : def.each
    ? () => Array.from({ length: n }, (_, i) => ({ done: i < st.n + (st.targets.every((t) => t.done) ? 1 : 0) })) : undefined }; };

  // ---- เครื่องมือของกติกา
  const near = (S.near = (e, x, y, w, h) => Math.abs(e.x - x) < w / 2 + 6 && Math.abs(e.y - y) < (h || w) / 2 + 6);
  S.note = (st, x, y, word) => { st.memo = { x, y, word, at: st.t }; }; // ป้ายบอกเหตุผล ค้างไว้สองวินาทีกว่า
  S.goal = (st, text) => { if (st.goal !== text) { st.goal = text; st.fresh = true; } }; // เปลี่ยนป้ายบนสุดตามช่วงที่เล่นอยู่
  // เคาะสองที คืน true เมื่อครบสองทีบนของชิ้นเดียวกัน
  S.tap = (st, id) => { const a = st.tapped, gap = C.zones[st.id].gap + [0.3, 0.1, 0][Game.rounds.level(st.id)]; if (a && a.id === id && st.t - a.at < gap) {
    st.tapped = null; return true; } st.tapped = { id, at: st.t }; Hint.busy(); return false; };
  S.dir = (code) => (code === 'ArrowRight' ? 1 : code === 'ArrowLeft' ? -1 : 0);
  // คนแป้นเลื่อนตัวเลือกไปหา want: จุดที่ต้องกดลูกศร
  S.arrow = (at, want, x, y) => ({ how: 'key', code: [want > at ? 'ArrowRight' : 'ArrowLeft'], x, y, r: 60 });
  const wag = (S.wag = (st, at) => (at && !Scene.lite && st.t - at < 0.5 ? Math.sin((st.t - at) * 50) * 9 * (0.5 - st.t + at) * 2 : 0));
  S.beat = (st) => (Scene.lite ? 1 : 1.04 + Math.sin(st.t * 5) * 0.04);
  S.ease = (st, v, to, k) => { const d = Math.max(0, Math.min(0.1, st.t - (st.drew || 0))); return Scene.lite || Math.abs(to - v) < 0.6 ? to
    : v + (to - v) * Math.min(1, d * (k || 10)); };

  // ---- ของที่ใช้หลายโซน วาดเก็บเป็นภาพแล้วใช้ซ้ำ
  const cut = (key, w, h, fn) => cuts[key] || (cuts[key] = V.cutout(w, h, w / 2, h / 2, fn, 1.4));
  S.paste = (c, key, w, h, fn, x, y, s, dim, lift) => { const art = cut(key, w, h, fn);
    if (!V.draft) V.paste(c, art, x, y, w * s, h * s, lift === undefined ? 7 : lift, dim); };
  const TALL = ['แมว', 'หมา', 'ลิง', 'ช้าง', 'วัว', 'ยาย', 'ตา'];
  // ภาพของคำ กลางภาพอยู่ที่ x, y สูงราว s
  S.pic = (c, w, x, y, s) => { const tall = TALL.includes(w), k = s / (tall ? 152 : 104); Art.story(c, w, x, y + (tall ? s / 2 : 52 * k), k); };
  // word เป็น { id, fn } = รูปที่เด็กวาดเอง
  // กล่อง: mode 'glow' บันทึกแล้ว 'ghost' หายไปแล้ว 'open' ไม่มีเครื่องหมาย  shut = ปิดฝา เห็นแต่ชื่อ
  S.box = (c, name, word, mode, x, y, s, dim) => S.paste(c, ['box', name, word && word.id ? word.id : word, mode].join(), 190, 190, (d) => { d.translate(0, 4);
    D.fbox('', word ? (e) => { if (word.fn) { word.fn(e); return; } e.scale(1 / 0.86, 1 / 0.86); S.pic(e, word, 0, 0, 84); } : null, mode)(d);
      if (mode === 'ghost') return;
    const w = U.width(d, name || ' ', 30), k = Math.min(1, 122 / w); d.save(); d.translate(0, 53); d.scale(k, 1); U.text(d, name, 0, 10, 30); d.restore(); },
    x, y, s, dim, mode === 'ghost' ? 0 : 7);
  S.folder = (c, name, x, y, s, o) => { o = o || {}; const on = o.on ? 1 : 0; S.paste(c, 'fold' + name + on, 210, 180, (d) => { d.translate(0, 0);
    P(d, B(-92, -74, 84, 34, 10), on ? '#e8952a' : '#c98a3a', 4); if (on) P(d, B(-78, -62, 156, 60, 6), '#fffaf0', 3);
    P(d, B(-92, on ? -34 : -50, 184, on ? 108 : 124, 13), on ? g(d, 0, -34, 0, 74, '#ffe07a', '#ffb03a') : g(d, 0, -50, 0, 74, '#f0c878', '#d09a48'), 7);
    const w = U.width(d, name, 36); d.save(); d.translate(0, on ? 32 : 24); d.scale(Math.min(1, 168 / w), 1); U.text(d, name, 0, 0, 36); d.restore(); },
    x, y, s, o.dim); };
  // กรอบสีฟ้าของคนแป้น หรือกรอบทองที่ชวนคลิก
  S.ring = (c, x, y, w, h, col) => { c.strokeStyle = col || Duo.kit.BLUE; c.lineWidth = 8; B(x - w / 2, y - h / 2, w, h, 20)(c); c.stroke(); };
  S.card = (c, key, x, y, w, h, kind, fn) => U.put(c, ['scard', key, w, h, kind].join(), w + 60, h + 60, x + w / 2, y + h / 2, 1, (d) => {
    U.card(d, -w / 2, -h / 2, w, h, kind || 'cream', 16); if (fn) { d.translate(-w / 2, -h / 2); fn(d); } });
  S.button = (c, st, x, y, on) => S.paste(c, 'save', 210, 120, D.saveBtn, x, y, on ? S.beat(st) : 1, on ? 0 : 0.18);
  // แถบที่อยู่: list = [[ชื่อ, 0 ยังไม่ถึง 1 ผ่านแล้ว 2 ตอนนี้ 3 ช่องว่าง]]
  S.address = (c, x, y, w, list, lead) => S.card(c, 'addr' + lead + list.join('/'), x, y, w, 82, 'cream', (d) => { let q = 22; U.text(d, lead, q, 52, 27,
    '#a8583c',
    'left'); q += U.width(d, lead, 27) + 16; list.forEach(([t, k], i) => { if (i) { V.poly([[q + 1, 28], [q + 15, 41], [q + 1, 54]])(d);
      d.fillStyle = '#a8683c';
      d.fill(); q += 25; } const m = t ? U.width(d, t, 30) : 70; P(d, B(q, 17, m + 26, 48, 12), ['#fff', '#d6f0c8', '#ffcf4a', '#e9dccf', '#ffb09a'][k], 3);
      if (t) U.text(d, t, q + 13, 52, 30, U.PLUM, 'left'); q += m + 35; }); });
  // กระดาษเส้นคาดหัว ใช้เป็นใบขอของ
  S.slip = (c, key, x, y, w, h, head, fn) => S.card(c, key, x, y, w, h, 'cream', (d) => { P(d, B(w / 2 - 66, -18, 132, 36, 10), '#e8604a', 5);
    U.text(d, head, w / 2, 9, 26, '#fff8e6'); fn(d); });
  // คำบนเวที ปุ่มทั่วไป และเลขของคนแป้น
  S.say = (c, t, x, y, s) => U.put(c, 'say' + t + (s || 28), 720, 80, x, y, 1, (d) => U.text(d, t, 0, 10, s || 28, '#ffe9a0'));
  S.btn = (c, st, text, x, y, w, kind, on) => S.paste(c, 'btn' + text + kind, w + 40, 110, (d) => { U.card(d, -w / 2, -32, w, 64, kind, 16);
    U.text(d, text, 0, 11, 29, kind === 'nav' ? '#ffe9a0' : U.PLUM); }, x, y, on ? S.beat(st) : 1, 0, 0);
  S.badge = (c, n, x, y) => S.paste(c, 'badge' + n, 60, 60, (d) => { P(d, O(0, 0, 21), Duo.kit.BLUE, 5); U.text(d, String(n), 0, 10, 28); }, x, y, 1, 0, 0);
  S.digit = (e) => (/^(Digit|Numpad)[1-9]$/.test(e.code) ? +e.code.slice(-1) : 0);
  S.friend = (c, s, x, z) => Scene.friend(c, 'hamster', s.fin || s.clear ? 'happy' : 'awake', 176, x, z || 1.16, s.hop(0));

  // ---- แป้นพิมพ์ใหญ่ตอนตั้งชื่อ  w = คำจาก Typing.word (null = พิมพ์อะไรก็ได้)
  const wrong = (S.wrong = (w) => !!w && !!In.lang && In.lang !== w.lang && !In.guess);
  S.hot = (st, w) => { if (!w || w.i >= w.ch.length) return []; const Ty = Game.typing; if (wrong(w)) return Ty.grave() && Math.floor(st.t / 7) % 2 === 0
    ? ['`'] : ['Win', 'Space']; const f = In.find(w.ch[w.i]), n = In.layout[f.code] ? In.layout[f.code][0] : f.code; return f.shift ? [n, 'Shift'] : [n]; };
  S.keyboard = (c, st, w, on) => { const Ty = Game.typing, d = Math.max(0, Math.min(0.1, st.t - (st.kbAt || 0))); st.kbAt = st.t; st.kb = Math.max(0,
    Math.min(1, (st.kb || 0)
    + (Scene.lite ? (on ? 1 : -1) : (on ? d : -d) * 3.4))); if (!st.kb) return; const hot = on ? S.hot(st, w) : [];
  Ty.keys(c, { hot, lang: w ? (wrong(w) ? In.lang : w.lang) : In.lang || 'th', t: st.t, slide: st.kb }); if (!hot.length || st.kb < 1) return;
  const [x, y, wide] = U.keyBox(hot[0] === 'Win' ? 'Space' : hot[0]), say = (s) => U.putSign(c, Math.max(250, Math.min(1030, x + wide / 2)), y - 6, 'up', s,
    'key');
  if (wrong(w)) say(hot[0] === '`' ? T.type.grave : T.type.win);
    else if (Hint.state().trail || (st.n === 0 && w.i < 2)) say(T.type.press + Art.lone(w.ch[w.i])); };

  // ---- ท่า  ที่ของเป้าไม่ขยับตามจุดที่ต้องทำ ไฟจึงส่องนิ่งและฉากไม่ต้องวาดใหม่ คำใบ้ใช้ st.at แทน
  const lit = (st) => { const h = Hint.state(); return !st.at || !st.at.secret || h.trail ? st.at : null; };
  S.lit = lit;
  const look = (st) => { const t = st.targets[st.next], f = st.phase === 'play' && t ? rule(st).focus(st, t) || null : null; st.at = f; if (!f) return;
    st.ask = f.word || ''; };
  const botOf = (f) => (f.bot ? f.bot : f.how === 'key' ? [{ do: 'key', key: f.code.map((k) => (k === 'ControlLeft' ? 'Control' : k)).join('+') }]
    : f.path ? [{ do: 'drag', x: f.path[0][0], y: f.path[0][1], to: f.path.slice(1) }] : [{ do: f.how === 'double' ? 'dblclick' : 'click', x: f.x, y: f.y }]);
  A.store = {
    how: (t, st) => { look(st); return st.held ? 'hold' : !st.at || st.at.how === 'key' ? '' : st.at.how || 'left'; },
    begin: (st) => { st.at = st.held = st.memo = st.tapped = null; st.loose = !!rule(st).loose; st.kb = 0; st.ask = ''; if (rule(st).begin) rule(st).begin(st); look(st); },
    down: (e, st) => (left(e) ? rule(st).down(st, e) : null),
    move: (e, st) => (rule(st).move ? rule(st).move(st, e) : null), up: (e, st) => (rule(st).up ? rule(st).up(st, e) : null),
    key: (e, st) => { Hint.touch(); return rule(st).key ? rule(st).key(st, e) : null; },
    wheel: (e, st) => (rule(st).wheel ? rule(st).wheel(st, e) : null),
    tick: (st, dt) => { if (st.held && In.button !== 'left' && rule(st).up) rule(st).up(st, null); if (st.held) Hint.busy();
      const r = rule(st), s = r.sig ? r.sig(st).join() : '';
      if (st.sig !== s) { st.sig = s; st.live = true; } return (r.tick && r.tick(st, dt)) || []; }, // sig เปลี่ยน = วาดของนิ่งใหม่
    point: (st) => { const f = lit(st); return f && f.how !== 'key' && !st.held ? f : null; },
    above: (c, st) => { c.save(); c.translate(0, -slide(st)); c.globalAlpha = Math.max(0, st.targets[0].show); rule(st).draw(c, st); c.globalAlpha = 1;
      c.restore();
      st.drew = st.t; },
    front: (c, st) => { if (rule(st).front) rule(st).front(c, st); const f = lit(st), m = st.memo; if (f && f.how === 'key' && f.code && !f.hush) caps(c, st,
      f);
      if (m && st.t - m.at < 2.4) U.putSign(c, Math.max(330, Math.min(950, m.x)), m.y, 'up', m.word, 'key'); },
    bot: (st) => { look(st); if (!In.touched) return [{ do: 'move', x: 640, y: 390 }]; return st.at ? botOf(st.at) : null; }
  };
  // ปุ่มที่ต้องกด เด้งอยู่ตรงของที่กำลังทำ
  const caps = (c, st, f) => { const w = f.code.map((k) => Duo.kit.KEY[k][1] * 1.12 + 26), all = w.reduce((a, b) => a + b, 0); let x = f.x - all / 2;
    f.code.forEach((k, i) => { Duo.cap(c, k, x + w[i] / 2, f.y, st.t); x += w[i]; if (i < f.code.length - 1) U.put(c, 'plus', 40, 40, x, f.y, 1, (d) => {
      d.lineWidth = 7; d.strokeStyle = '#4a2350'; d.font = `700 34px ${U.FONT}`; d.textAlign = 'center'; d.strokeText('+', 0, 11); U.text(d, '+', 0, 11, 34,
        '#ffe9a0'); });
    }); };
  // งานของคนแป้นในทุกโซนของด่านนี้: ทำตามจุด how: 'key' ของกติกาเดียวกัน
  Duo.jobs.store = (st) => { const R = () => (st.kit ? rule(st) : {}), f = () => (st.phase === 'play' && st.at && st.at.how === 'key' ? st.at : null); return {
    get word() { return T.duo[R().duo]; }, get keys() { return R().keys ? R().keys(st) : []; }, turn: () => !!f() && !f().both, ok: () => true,
    hot: () => (f() && f().code && lit(st) ? f().code : []), at: () => (R().wab ? R().wab(st) : null), quiet: () => st.kb > 0,
    bot: () => { look(st); return f() ? botOf(f()) : null; } }; };
})();
