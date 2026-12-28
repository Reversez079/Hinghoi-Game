// กติกาหอดูดาว ดาว 2 ปุ่มลัดมือไว: skykeys เขียนจดหมายด้วย Ctrl+A X S F  ช่องของกติกาดูหัวไฟล์ js/store.js
// kit: { mode: save find move all last, w คำที่หรือย้าย, line [คำ, หน้า, หลัง], who ถึงใคร, toy }
// st.b = { on คลิกจดหมายแล้ว, sel '' word all, clip ที่ตัดไว้, spot คลิกที่วางแล้ว, put วางแล้ว, saved, find ช่องค้นหาเปิดอยู่ }
// need(st) = ขั้นต่อไป: ตัวใหญ่หนึ่งตัว = กด Ctrl กับตัวนั้น  paper word spot fresh hit = คลิก  type = พิมพ์
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Port = S.port, T = Game.text.sky, V = Art.view, U = Art.board, Hint = Game.hint,
    Scene = Game.scene,
    R = Game.rounds, Ty = Game.typing, P = V.piece, B = V.box2, M = Art.paper.canvas(4, 4)[1], PX = 33, MODE = ['save', 'find', 'move', 'all', 'last'],
    BOX = [200, 112, 600, 328], OLD = [200, 112, 292, 328], NEW = [508, 112, 292, 328], X0 = 236, ROW = (i) => 218 + i * 58, SEL = '#9fd2ff';
  const wide = (t, px) => U.width(M, t, px || PX), mid = ([x, y, w, h]) => [x + w / 2, y + h / 2], on = (e, r) => S.near(e, ...mid(r), r[2], r[3]),
    round = (c, x, y, w, h, col) => { c.fillStyle = col; B(x, y, w, h, 8)(c); c.fill(); };
  S.sky2 = (n, rnd, st) => { const mode = MODE[n], line = T.lines[(st.set + n * 3) % 8], order = R.shuffle(T.lines, rnd),
    who = T.who[(st.set + n) % T.who.length];
    return { list: [{ s: 100, need: mode + line[0], x: 500, y: 276 }], kit: { rule: 'skykeys', mode, line, order, w: line[0], who,
      toy: T.toys[(st.set + n) % 6] } }; };
  const moves = (k) => k.mode === 'move' || k.mode === 'last';
  const need = (st) => { const k = st.kit, b = st.b; if (k.mode === 'save') return b.on ? 'S' : 'paper';
    if (k.mode === 'find') return !b.find ? 'F' : st.w.i < st.w.ch.length ? 'type' : 'hit';
    if (b.put) return 'S'; if (b.clip) return b.spot ? 'V' : moves(k) ? 'spot' : 'fresh';
    if (moves(k)) return b.sel === 'word' ? 'X' : 'word'; return !b.on ? 'paper' : b.sel === 'all' ? 'X' : 'A'; };
  // ที่ของคำบนกระดาษ [x, y, กว้าง, สูง]  คำที่ย้ายอยู่ผิดบรรทัด (บรรทัดที่สาม) ช่องว่างอยู่กลางประโยค
  const TXT = 26, cell = (i) => [X0 - 14 + (i % 2) * 288, ROW(Math.floor(i / 2))], spots = (st) => { const k = st.kit, [w, pre] = k.line, gap = Math.max(96,
    wide(w) + 20);
    if (k.mode === 'find') { const i = k.order.findIndex((l) => l[0] === w), [x, y] = cell(i); return { hit: [x + wide(pre, TXT) - 4, y - 32, wide(w,
      TXT) + 8, 46] }; }
    return { hole: [X0 + wide(pre) + 6, ROW(1) - 38, gap, 52], word: [X0 + 250, ROW(2) - 38, wide(w) + 16, 52] }; };
  // กดผิดปุ่มหรือผิดจังหวะ บอกว่าขาดอะไร
  const lack = (key, go) => (go === 'paper' ? 'paper' : key === 'C' && go === 'X' ? 'copied' : key === 'X' && go === 'A' ? 'allOf' : key === 'V'
    && /spot|fresh/.test(go)
    ? 'spot' : key === 'V' && go === 'X' ? 'cutFirst' : /X/.test(key) && go === 'word' ? 'selFirst' : key === 'V' ? 'cutFirst' : 'other2');
  const code = (k) => ({ how: 'key', code: ['ControlLeft', 'Key' + k], x: 640, y: 420, r: 60, hush: true });
  S.rules.skykeys = { duo: 'skyKeys', keys: () => ['ControlLeft', 'KeyS'], warm: (c) => Port.warm(c),
    begin: (st) => { const k = st.kit; st.b = { sel: '', clip: '', on: false }; st.mark = null; st.w = k.mode === 'find' ? Ty.word(k.w) : null;
      S.goal(st, k.mode === 'save' ? T.saveGoal : k.mode === 'all' ? T.allGoal : T[k.mode + 'Goal'](k.w)); },
    wab: () => [1134, 416, 84],
    focus: (st) => { const go = need(st), k = st.kit, secret = k.mode === 'last' || (k.mode === 'all' && /[XV]/.test(go)), at = (r, word, how) => {
      const [x, y] = mid(r);
      return { x, y, r: how ? 62 : 74, word, how, secret }; };
    if (go.length === 1) return { ...code(go), secret }; if (go === 'type') return { how: 'key', x: 640, y: 420, r: 60, bot: Port.tap(st.w.ch[st.w.i]) };
    const s = go === 'paper' || go === 'fresh' ? null : spots(st);
    return go === 'paper' ? at(k.mode === 'all' ? OLD : BOX, T.one) : go === 'fresh' ? at(NEW, T.one) : go === 'hit' ? at(s.hit,
      T.one) : go === 'spot' ? at(s.hole, T.one)
      : at(s.word, T.two, 'double'); },
    down: (st, e) => { const go = need(st), k = st.kit, b = st.b, all = k.mode === 'all', pad = all ? OLD : BOX;
      if (all && on(e, NEW)) { if (go === 'V') return null;
      if (go !== 'fresh') { S.note(st, ...top(NEW), T.cutFirst); return 'miss'; } b.spot = true; Hint.hit(); return null; }
    if (!on(e, pad)) return S.near(e, 953, 276, 270, 330) ? null : 'miss'; if (go === 'paper') { b.on = true; Hint.hit(); return null;
      } if (!moves(k) && go !== 'hit') return null;
    const s = spots(st); if (go === 'hit') return on(e, s.hit) ? st.targets[0] : 'miss'; if (b.put) return null;
    if (b.clip) { if (on(e, s.hole)) { b.spot = true; Hint.hit(); return null; } b.spot = false; return 'miss'; }
    if (on(e, s.word)) { if (b.sel) return null; st.mark = e.x; if (S.tap(st, 'word')) { st.mark = null; b.sel = 'word'; Hint.hit(); } return null; }
    // ลากคลุมเริ่มจากข้างคำได้
    if (Math.abs(e.y - s.word[1] - 26) < 34 && Math.abs(e.x - s.word[0] - s.word[2] / 2) < s.word[2] / 2 + 70) { st.mark = e.x; b.sel = ''; return null; }
    b.sel = ''; if (on(e, s.hole)) S.note(st, ...top(s.hole), T.cutFirst); return 'miss'; },
    up: (st, e) => { const a = st.mark; st.mark = null; if (a === null || !e || !moves(st.kit)) return null;
      const [x, , w] = spots(st).word, l = Math.min(a, e.x), r = Math.max(a, e.x);
      if (l < x + w * 0.3 && r > x + w * 0.7) { st.tapped = null; st.b.sel = 'word'; Hint.hit(); } return null; },
    key: (st, e) => { const go = need(st), b = st.b, k = st.kit; if (e.repeat) return null; if (go === 'type' && !e.mod) return S.typing(st, e, [500, 122,
      270, 44]);
      const m = /^Key([AXSFVC])$/.exec(e.code), key = m && m[1]; if (!key) return null; const no = (t) => { S.note(st, 500, 214, T[t]); return 'miss'; };
      if (!e.mod) return go === 'hit' ? null : no('withCtrl');
      if (key === 'S' && b.put !== true && k.mode === 'last') { b.saved = true; S.note(st, 500, 214, T.notYet); return null; }
      if (key !== go) return /type|hit/.test(go) && key === 'F' ? null : no(lack(key, go));
      if (key === 'S') { b.saved = true; return st.targets[0]; } if (key === 'F') b.find = true; if (key === 'A') b.sel = 'all';
      if (key === 'X') { b.clip = b.sel; b.sel = ''; b.saved = false; b.spot = false; }
      if (key === 'V') { b.put = true; if (k.mode !== 'last') return st.targets[0]; } Hint.hit(); return null; },
    draw: (c, st) => { const k = st.kit, b = st.b; (k.mode === 'all' ? sheets : letter)(c, st, k, b); cards(c, st, b); },
    front: (c, st) => { const play = st.phase === 'play', go = play ? need(st) : '', f = play && S.lit(st), one = f && go.length === 1;
      if (go === 'type') { Port.board(c, st, true, st.w, false, false); return; }
      Port.keys(c, st, play, one ? [go.toLowerCase(), 'Ctrl'] : [], 'en', one ? T.hold(go) : ''); } };
  const top = (r) => [r[0] + r[2] / 2, r[1] - 4];

  const letter = (c, st, k, b) => { const [x, y, w, h] = BOX, [word, pre, post] = k.line, lit = b.on || moves(k), s = spots(st);
    S.card(c, 'letter', x, y, w, h, 'cream', (d) => { P(d, B(0, 0, w, 54, [16, 16, 0, 0]), '#cfe4f6', 0); U.text(d, T.file, 24, 38, 29, U.PLUM, 'left'); });
    if (k.mode === 'find') { k.order.forEach((l, i) => { const [a, q] = cell(i), full = st.w.i >= st.w.ch.length && l[0] === word;
      if (full) round(c, ...s.hit, '#ffd84a'); U.text(c, l[1] + l[0] + l[2], a, q, TXT, U.PLUM, 'left'); });
    if (b.find) { P(c, B(516, 116, 276, 46, 10), '#fff', 3); U.text(c, T.find, 530, 149, 27, '#a8583c', 'left');
      const t = word.slice(0, st.w.i), q = 530 + wide(T.find, 27) + 14;
      U.text(c, word, q, 149, 30, 'rgba(107,47,60,.28)', 'left'); U.text(c, t, q, 149, 30, U.PLUM, 'left');
        if (st.w.i < st.w.ch.length) Port.caret(c, st, q + (t ? wide(t, 30) : 0), 122, 34); }
    return; }
    U.text(c, b.saved ? T.saved : T.unsaved, x + w - 24, y + 37, 26, b.saved ? '#1f6b34' : '#a8583c', 'right');
      if (b.saved) Port.tick(c, x + w - 48 - wide(T.saved, 26), y + 28, 0.8);
    U.text(c, T.to(k.who), X0, ROW(0), PX, U.PLUM, 'left'); U.text(c, T.from, X0, ROW(3), PX, U.PLUM, 'left');
    if (!moves(k)) { U.text(c, pre + word + post, X0, ROW(1), PX, U.PLUM, 'left'); U.text(c, T.play(k.toy), X0, ROW(2), PX, U.PLUM, 'left');
      if (lit) Port.caret(c, st, X0 + wide(T.play(k.toy)) + 4, ROW(2) - 32, 42); return; }
    const [hx, hy, hw, hh] = s.hole; U.text(c, pre, X0, ROW(1), PX, U.PLUM, 'left'); U.text(c, post, hx + hw + 6, ROW(1), PX, U.PLUM, 'left');
    if (b.put) U.text(c, word, hx + hw / 2, ROW(1), PX, '#c9502c'); else { round(c, hx, hy, hw, hh, b.spot ? '#fff' : '#f0dfcf');
      c.strokeStyle = b.spot ? '#ffb03a' : '#c9a07c';
      c.lineWidth = 3; c.setLineDash([8, 7]); B(hx, hy, hw, hh, 8)(c); c.stroke(); c.setLineDash([]); if (b.spot) Port.caret(c, st, hx + 10, hy + 7, 38); }
    if (!b.clip) { const [a, q, m, n] = s.word; if (b.sel) round(c, a, q, m, n, SEL); U.text(c, word, a + m / 2, ROW(2), PX, '#c9502c'); } };
  // ย้ายทั้งหน้า: กระดาษเก่าไปกระดาษใหม่
  const sheets = (c, st, k, b) => { const text = [T.to(k.who), k.line[1] + k.w, T.play(k.toy), T.from], page = (r, name, kind, full, hot, sel, live) => {
    S.card(c, name, ...r, 'cream', (d) => {
    P(d, B(0, 0, r[2], 54, [16, 16, 0, 0]), kind, 0); U.text(d, name, r[2] / 2, 38, 28); });
    if (full) text.forEach((t, i) => { const m = Math.min(1, 250 / wide(t, 29)), px = 29 * m; if (sel) round(c, r[0] + 14, ROW(i) - 34, wide(t, px) + 14,
      48, SEL);
      U.text(c, t, r[0] + 21, ROW(i), px, U.PLUM, 'left'); });
    if (live) Port.caret(c, st, r[0] + 21, ROW(0) - 30, 40); if (hot) S.ring(c, ...mid(r), r[2] + 10, r[3] + 10, '#ffb03a'); };
  page(OLD, T.old, '#e6d6c4', !b.clip, b.on && !b.clip, b.sel === 'all'); page(NEW, T.nice, '#ffe08a', b.put, b.spot && !b.put, false, b.spot && !b.put); };
  // การ์ดปุ่มลัด 5 ใบทางขวา ใบที่ต้องใช้สว่าง
  const cards = (c, st, b) => { const f = st.phase === 'play' && S.lit(st), go = f ? need(st) : '';
    [...T.keys, ['V', T.paste]].forEach(([key, t], i) => { const y = 112 + i * 67, hot = go === key;
    S.card(c, 'key' + key + hot, 822, y, 262, 58, hot ? 'go' : 'nav', (d) => { P(d, B(12, 9, 42, 40, 8), '#fff', 3); U.text(d, key, 33, 39, 30);
      U.text(d, t, 70, 39, 28, hot ? U.PLUM : '#ffe9a0', 'left'); });
    if (key === 'V' && b.clip && !b.put) { const w = st.kit.mode === 'all' ? T.every : st.kit.w, m = Math.min(1, 120 / wide(w, 27));
      P(c, B(946, y + 8, 128, 42, 8), '#fffaf0', 3);
      U.text(c, w, 1010, y + 38, 27 * m, '#c9502c'); } }); };
})();
