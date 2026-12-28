// กติกาด่าน 6 เรื่องปุ่มลัด: clone แท่นโคลน (s6z5) คลิกดอก Ctrl+C คลิกกระถาง Ctrl+V วางผิด Ctrl+Z  ช่องของกติกาดูหัวไฟล์ js/store.js
// kit: { seeds: [{ k สี, x, y }], pots เป้า { need สี }, clip สีที่คัดลอกไว้, sel ของที่เลือกอยู่, log ที่วางล่าสุด ใช้ย้อนกลับ }
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, T = Game.text.store, C = Game.config, D = Art.paperProps, V = Art.view, U = Art.board,
    Hint = Game.hint, Scene = Game.scene, KEYS = ['ControlLeft', 'KeyC', 'KeyV', 'KeyZ'], SEED = 430, POT = 446;
  const flower = (S.flower = (c, k, x, y, s, dim) => S.paste(c, 'seed' + k, 130, 200, (d) => { d.translate(0, -18); D.bloom(true, k)(d); }, x, y, s, dim, 5));
  const pot = (c, x, y, hot) => S.paste(c, 'pot' + hot, 150, 100, (d) => { V.piece(d, V.poly([[-46, -26], [46, -26], [34, 36], [-34, 36]]), '#d97a4a', 7);
    V.piece(d, V.box2(-54, -38, 108, 22, 7), hot ? '#ffcf4a' : '#f0a070', 5); }, x, y, 1);
  // pots = กี่กระถางในแต่ละฉาก  colors = ดอกตัวอย่างกี่สี  oops = เริ่มฉากมีดอกที่ตุ้ยวางผิดอยู่แล้ว
  // 12 ชุด = สีตั้งต้น 4 สี x จัดเวที 3 แบบ (ปกติ สลับซ้ายขวา ยกกระถางขึ้น) ชุดติดกันจึงไม่ซ้ำ
  S.clone = (n, rnd, st) => { const cfg = C.zones[st.id], num = cfg.pots[n], many = cfg.colors[n], use = [0, 1, 2, 3].map((j) => (st.set + n + j) % 4),
    way = Math.floor(st.set / 4), flip = (x) => (way === 1 ? 1280 - x : x), up = way === 2 ? 34 : 0, x0 = 690 + (many - 1) * 20;
  const seeds = use.slice(0, many).map((k, i) => ({ k, x: flip(440 - (many - 1) * 60 + i * 120), y: SEED + up }));
  const list = Array.from({ length: num }, (_, i) => ({ s: 100, need: use[i % many], x: flip(x0 + (num === 1 ? 60 : i * 160)), y: POT - up }));
  return { list, kit: { rule: 'clone', seeds, clip: null, sel: null, log: [], oops: !!cfg.oops[n], extra: use[many], cx: flip(328) } }; };
  const live = (st) => st.targets.find((t) => t.grown !== undefined && !t.done); // กระถางที่มีดอกผิดอยู่
  const press = (st, key) => ({ how: 'key', code: ['ControlLeft', key], r: 60, hush: st.n === st.plan.count - 1 && !Hint.state().trail && st.hits > 0 });
  const paste = (st, t) => { t.grown = st.kit.clip; t.born = st.t; st.kit.log.push(t); };
  // k.tile = แท่นปูกระเบื้อง (js/store-more2.js) ใช้กติกานี้เหมือนกัน ต่างที่คำ ขนาดของที่คลิก และที่ปุ่มเด้ง
  const say = (st) => (st.kit.tile ? T.tile : T), over = (k, o, d) => ({ x: o.x - (k.tile && o.y < 200 ? 70 : 0),
    y: k.tile ? o.y + (o.y < 200 ? 82 : -84) : o.y - d });
  S.rules.clone = { duo: 'clone', keys: () => KEYS,
    warm: (c) => { [0, 1, 2, 3].forEach((k) => flower(c, k, 0, 0, 1)); [true, false].forEach((h) => pot(c, 0, 0, h)); KEYS.forEach((k) => Game.duo.cap(c, k,
      0, 0, 0)); },
    begin: (st) => { const k = st.kit; if (k.oops) { const t = st.targets[0]; k.clip = k.extra; paste(st, t); k.clip = null; } S.goal(st, k.oops ? T.wrongOne
      : say(st).plant); },
    focus: (st, next) => { const k = st.kit, bad = live(st), W = say(st), t = st.targets.includes(k.sel) && !k.sel.done && k.sel.need === k.clip ? k.sel : next,
      seed = k.seeds.includes(k.sel) && k.sel.k === t.need ? k.sel : k.seeds.find((s) => s.k === t.need); S.goal(st, bad ? W.wrongOne : W.plant);
      st.wants = bad ? 'undo' : ''; if (bad) return { ...press(st, 'KeyZ'), ...over(k, bad, 200) };
      if (k.clip === t.need) return k.sel === t ? { ...press(st, 'KeyV'), ...over(k, t, 190) } : { x: t.x, y: t.y, r: 60, word: W.pot };
      return k.sel === seed ? { ...press(st, 'KeyC'), ...over(k, seed, 130) } : { x: seed.x, y: seed.y, r: 62, word: W.seed }; },
    down: (st, e) => { const k = st.kit, [w, h, q] = k.tile ? [86, 86, 86] : [104, 170, 130], a = k.seeds.find((s) => S.near(e, s.x, s.y, w, h)),
        b = st.targets.find((t) => S.near(e, t.x, t.y, q, q));
      if (!a && !b) return 'miss'; k.sel = a || b; k.sel.at = st.t; Hint.hit(); return null; },
    key: (st, e) => { const k = st.kit, bad = live(st); if (e.repeat || !/^Key[CVZ]$/.test(e.code)) return null; const x = 640, y = 330;
      if (!e.mod) { S.note(st, x, y, T.withCtrl); st.lack = st.t; return 'miss'; }
      if (e.code === 'KeyZ') { const t = k.log.pop(); if (!t || t.done) { S.note(st, x, y, T.noUndo); return null; } delete t.grown; Hint.hit(); return null; }
      if (bad) { S.note(st, x, y, T.undoFirst); return 'miss'; }
      if (e.code === 'KeyC') { if (!k.seeds.includes(k.sel)) { S.note(st, x, y, say(st).seedFirst); return 'miss'; } k.clip = k.sel.k; k.clipAt = st.t;
        Hint.hit();
        return null; }
      if (k.clip === null) { S.note(st, x, y, T.copyFirst); return 'miss'; } if (!st.targets.includes(k.sel) || k.sel.done) { S.note(st, x, y,
        say(st).potFirst);
        return 'miss'; }
      const t = k.sel; paste(st, t); return t.grown === t.need ? t : 'miss'; },
    draw: (c, st) => { const k = st.kit, ring = (o, h) => S.ring(c, o.x, o.y - 6, 116, h, '#ffe07a');
      // แผ่นคลิปบอร์ด: ตอนนี้คัดลอกอะไรไว้
      S.card(c, 'clip', k.cx - 92, 134, 184, 132, 'nav', (d) => { V.piece(d, V.box2(60, -14, 64, 28, 9), '#ffcf4a', 4); U.text(d, T.clip, 92, 120, 26,
        '#ffe9a0'); });
      if (k.clip !== null) flower(c, k.clip, k.cx, 194, 0.44 * (st.t - (k.clipAt || 0) < 0.4 && !Scene.lite ? 1.25 : 1));
      k.seeds.forEach((s) => { flower(c, s.k, s.x, s.y, 0.92); if (k.sel === s) ring(s, 190); });
      st.targets.forEach((t) => { const g = t.grown, s = t.born === undefined || Scene.lite ? 1 : Math.min(1, (st.t - t.born) * 4);
        if (g === undefined) { c.save(); c.globalAlpha *= 0.38; flower(c, t.need, t.x, t.y - 88, 0.8); c.restore(); } else flower(c, g, t.x + S.wag(st,
          t.born + 0.2), t.y - 88 + (1 - s) * 50, 0.8 * s);
        pot(c, t.x, t.y, !t.done && k.sel === t); if (k.sel === t && !t.done) ring({ x: t.x, y: t.y + 4 }, 104); }); },
    front: (c, st) => { if (st.lack && st.t - st.lack < 1.6) Game.duo.cap(c, 'ControlLeft', 640, 390, st.t); } };
})();
