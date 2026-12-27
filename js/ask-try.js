// รอบลองของถามวับ: โซน sq ที่ z = เลขข้อ  ส่วนใหญ่ยืมโซนเดิมมาแค่ฉากเดียวตาม config.ask.try ที่เขียนเองมีการพิมพ์ (21-25) และย้อนกลับ (45)
(function () {
  const Game = window.Game, Art = window.Art, T = Game.text, C = Game.config, Stage = Game.stage, Ty = Game.typing, In = Game.input, U = Art.board,
    V = Art.view, P = V.piece, B = V.box2, O = V.disc, D = Art.paperProps, S = Game.store, Scene = Game.scene, W = T.askUi, PLUM = U.PLUM;
  // ซ่อนจากรายชื่อด่าน ไม่ให้แผนที่ ใบสรุป และชุดทดสอบนับเป็นด่าน
  Object.defineProperty(Stage.all, 'sq', { value: { set: 'sq', zones: {} }, enumerable: false });
  const zones = Stage.all.sq.zones, add = (no, def, cfg, play) => { const id = 'sqz' + no; zones['z' + no] = { props: [], ways: { main: {} }, ...def };
    C.zones[id] = cfg || {}; T.play[id] = { ...play, ...T.askPlay[no] }; };
  Game.ask.add = add;

  Object.entries(C.ask.try).forEach(([no, [from, over]]) => { const sid = from.slice(0, 2), base = Stage.zone(sid, from.slice(3)), { skip, ...cfg } = over;
    const lay = base.layout, def = { ...base, ways: { main: base.ways.main }, set: base.set || Stage.all[sid].set, keep: true };
    if (skip) def.layout = (a, b, c, n, set) => lay(a, b, c, n + skip, set); add(no, def, { ...C.zones[from], ...cfg }, T.play[from]); });

  // ---- 45 ย้อนกลับ: วางผิดไว้แล้ว 2 ดอก Ctrl+Z ถอยทีละขั้น  ใช้ภาพของแท่นโคลน
  const clone = S.rules.clone;
  zones.z45.layout = (n, rnd, st) => ({ list: [0, 1].map((i) => ({ s: 100, need: (st.set + i) % 4, x: 530 + i * 220, y: 506 })),
    kit: { rule: 'undo', seeds: [], clip: null, sel: null, log: [], cx: -900 } });
  S.rules.undo = { ...clone, begin: (st) => { st.targets.forEach((t) => { t.grown = (t.need + 2) % 4; t.born = st.t; st.kit.log.push(t); }); },
    focus: (st) => { const t = st.kit.log[st.kit.log.length - 1]; return t && { how: 'key', code: ['ControlLeft', 'KeyZ'], r: 60, x: t.x, y: t.y - 200 }; },
    down: () => null, key: (st, e) => { if (e.repeat || e.code !== 'KeyZ') return null;
      if (!e.mod) { S.note(st, 640, 330, T.store.withCtrl); st.lack = st.t; return 'miss'; }
      const t = st.kit.log.pop(); if (!t) return null; delete t.grown; return t; } };

  // ---- พิมพ์ 21-25: การ์ดซ้ายคือปุ่มหรือคำ การ์ดขวาคือขั้นตอน ขั้นที่ต้องทำตอนนี้สว่าง
  const shift = () => In.keys.has('ShiftLeft') || In.keys.has('ShiftRight');
  const STEP = { 21: () => (In.caps ? 1 : In.caps === null ? 0 : 2), 22: (st) => (!In.lang ? 0 : st.wrongLang() || In.lang !== st.w.lang ? 1 : 2),
    23: (st) => (/[A-Z]/.test(st.w.ch[st.w.i] || '') ? +shift() : 2), 24: (st) => (Ty.dim(st) ? 1 : 2), 25: (st) => (st.w.stuck ? 1 : 2) };
  const guide = (c, no, at, x, y) => U.put(c, ['askstep', no, at].join(), 500, 380, x + 212, y + 150, 1, (d) => { d.translate(-212, -150);
    U.card(d, 0, 0, 424, 300, 'cream', 18); T.askSteps[no].forEach((t, i) => { const y = no === 21 ? 48 + i * 72 : 62 + i * 88, on = i === at;
      if (on) { d.fillStyle = '#ffe07a'; B(12, y - 33, 400, 66, 14)(d); d.fill(); }
      P(d, O(42, y, 23), on ? '#ff9a5c' : '#ffcf4a', 5); U.text(d, String(i + 1), 42, y + 11, 30); U.text(d, t, 80, y + 11, 28, PLUM, 'left'); });
    if (no !== 21) return; P(d, B(26, 232, 372, 54, 10), '#fff', 3); U.text(d, 'โ', 46, 272, 36, '#d9493d', 'left');
    U.text(d, T.askCard.up, 86, 269, 25, '#a8583c', 'left'); });
  const cap = (c, bad) => U.put(c, 'askcap' + bad, 330, 380, 455, 258, 1, (d) => { d.translate(-125, -150); U.card(d, 0, 0, 250, 300, 'cream', 18);
    P(d, B(32, 24, 186, 206, 24), '#7c6488', 6); P(d, B(32, 18, 186, 196, 24), D.grad(d, 0, 18, 0, 214, '#ffffff', '#e4d5e2'), 0);
    if (bad) { d.fillStyle = '#ffd0c4'; O(90, 76, 40)(d); d.fill(); }
    U.text(d, 'โ', 90, 98, 72, '#d9493d'); U.text(d, 'ด', 90, 194, 78, '#3a8a4a'); U.text(d, 'F', 176, 80, 42, 'rgba(107,47,60,.4)');
    U.text(d, T.askCard[21], 125, 276, 27); });
  const paper = (c, t) => U.put(c, 'askword' + t, 330, 380, 455, 258, 1, (d) => { d.translate(-125, -150); U.card(d, 0, 0, 250, 300, 'cream', 18);
    U.text(d, t, 125, 50, 29, '#a8583c'); });
  const FIX = { กา: [1, 'ส'], ดาว: [2, 'ก'] }; // 25: [พิมพ์ถูกมาแล้วกี่ตัว, ตัวที่ผิด]
  const slot = (c, st) => { const w = st.w, x = 356, y = 356, ok = w.ch.slice(0, w.i).join(''), n = U.width(c, ok, 58);
    U.text(c, ok, x, y, 58, PLUM, 'left'); let e = x + n; if (w.stuck) { U.text(c, w.bad.ch, e, y, 58, '#d9302c', 'left'); e += U.width(c, w.bad.ch, 58); }
    if (st.phase === 'play' && (Scene.lite || st.t % 1 < 0.6)) { c.fillStyle = PLUM; c.fillRect(e + 4, y - 50, 5, 62); } };
  const skin = (no) => ({ card: [668, 300], tiles: no === 24 ? [548, 186, 96, 330] : [455, 262, 88, 206], hide: () => no === 21 || no === 25,
    icon: (c, on) => D.lamp(c, on), stamp: (st) => [STEP[no](st), no === 21 && !!(st.w.bad && st.w.bad.t < 1.2)].join(),
    dark: () => 0.4, burst: () => [no === 24 ? 548 : 455, no === 24 ? 186 : 262],
    over: (c, st) => { guide(c, no, st.phase === 'play' ? STEP[no](st) : 9, ...(no === 24 ? [336, 314] : [604, 108])); if (no === 24) return;
      if (no === 21) cap(c, !!(st.w.bad && st.w.bad.t < 1.2)); else paper(c, T.askCard[no]);
      if (no === 25) { U.text(c, st.w.w, 455, 238, 60, '#2f8a3e'); P(c, B(346, 288, 218, 98, 12), '#fff', 4); } },
    front: no === 25 ? slot : null, prep: (st) => { if (no !== 25) return; const [i, ch] = FIX[st.w.w];
      Object.assign(st.w, { i, stuck: true, bad: { ch, t: 0 } }); },
    cast: (c, st, hop) => Scene.actor(c, 'wab', st.mood, 118, 248, no === 24 ? 1.3 : 1.72, hop(1)) });
  const type = (no, words, more) => add(no, { finale: (o) => { const play = T.play['sqz' + no], goal = play.goal;
    return Ty.run({ ...o, first: true, words: [...words], per: words.length, skin: skin(no), can: play.can,
      goal: typeof goal === 'function' ? (st) => goal(st.w.w) : () => goal, ...more }); } });
  type(21, ['ด', 'ด', 'ด'], { shifty: true }); type(22, ['go', 'กา'], { coach: 2, mix: true });
  type(23, ['Cat'], { shifty: true, teach: 1 }); type(24, ['123'], { pad: true }); type(25, Object.keys(FIX), { eat: true, eatSay: W.eat });
})();
