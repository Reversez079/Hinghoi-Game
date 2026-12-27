// กติกาของหน้าต่างกระดาษในด่าน 5: visit เปิด ทัก ปิด, clear ย้ายให้พ้นบันได, fit ยืดให้พอดีฮูก, wake เรียกจากแถบล่าง
// ช่องของกติกาดูหัวไฟล์ js/panes.js
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, V = Art.view, U = Art.board, C = Game.config, T = Game.text, Hint = Game.hint,
    Scene = Game.scene, Pane = Game.panes, R = Pane.rules, { two, cut, paste } = Game.drag;
  const of = (st, W) => st.targets.find((t) => t.W === W), go = (st, t) => { st.next = st.targets.indexOf(t); }, soft = (u) => u * u * (3 - 2 * u);
  const FLOOR = 566, hopping = (st, i) => (Scene.lite ? 0 : Math.abs(Math.sin(st.t * 5 + (i || 0))) * 12);
  // ปุ่มบนหน้าต่าง: ป้ายอยู่ขวา ถ้าชิดม่านขวาอยู่เหนือหรือใต้ปุ่ม
  const btn = (st, W, i, word) => { const p = Pane.btn(st, W, i); return { part: i, W, ...p, r: 23 * W.k, word,
    side: p.x < 850 ? 'right' : p.y > 235 ? 'up' : 'down' }; };
  const cry = (c, st, x, y, at) => { const a = (st.t - at) / 1.2; if (a < 0 || a >= 1) return; const was = c.globalAlpha;
    c.globalAlpha = was * Math.min(1, 2.6 - a * 2.6);
    U.put(c, 'hoot', 260, 80, x, y - (Scene.lite ? 0 : a * 22), 1, (d) => { d.lineWidth = 9; d.lineJoin = 'round'; d.strokeStyle = '#4a2350';
      d.font = `700 34px ${U.FONT}`; d.textAlign = 'center'; d.strokeText(T.pane.hello, 0, 12); U.text(d, T.pane.hello, 0, 12, 34, '#ffe9a0'); });
        c.globalAlpha = was; };

  // ---- เปิดห้อง ทักฮูก แล้วปิด  t.step: 0 ยังไม่เปิด 1 รอทัก 2 รอเพื่อนกดให้ฮูกโบกมือ (สองคน) 3 ปิดได้
  R.visit = {
    may: (st, e) => { const t = e.W && of(st, e.W); return e.do !== 'close' || !t || st.free(t); },
    on: (st, e) => {
      const W = e.W, t = W && of(st, W); if (e.do === 'icon') { if (t.done) return null; if (!Pane.up(W)) { W.gone = W.min = false; t.step = t.step || 1;
        Hint.hit(); }
        Pane.front(st, W); go(st, t); return null; }
      if (e.do === 'owl') { e.o.wave = st.t; if (t.step === 1) { t.step = two() ? 2 : 3; Hint.hit(); } return null; }
      // ปิดก่อนทัก ต้องเปิดใหม่
      if (e.do === 'close') { if (t.step === 3) { t.ic.done = true; t.x = t.ic.x; t.y = t.ic.y; return t; } t.step = 0; return 'miss'; }
      return /body|bar|move/.test(e.do) ? null : 'miss'; },
    focus: (st, t) => { const top = Pane.top(st), u = top && of(st, top); if (u && u !== t && !u.done) { go(st, u); t = u; } const W = t.W;
      if (t.step === 2 && !two()) t.step = 3; // เพื่อนลุกไป เล่นต่อคนเดียวได้
      if (!Pane.up(W)) return { part: 'icon', W, x: t.ic.x, y: t.ic.y, r: 46, word: T.pane.open };
      if (t.step === 3) return btn(st, W, 2, T.pane.close); if (t.step !== 1) return null; const o = W.owls[0], p = Pane.owlAt(st, W, o);
      return { part: 'owl', W, x: p.x, y: p.y - o.size * 0.42, r: o.size * 0.44, word: T.pane.hi }; },
    front: (c, st) => st.targets.forEach((t) => { const o = t.W.owls[0]; if (!o.wave || !Pane.up(t.W)) return; const p = Pane.owlAt(st, t.W, o);
      cry(c, st, p.x, p.y - o.size * 0.95, o.wave); })
  };

  // ---- บันไดโดนบัง  kit.stairs = { x, dir ลงไปทางไหน }  t.wins = หน้าต่างของรอบนั้น บานล่างก่อน
  const STEP = [[-125, -264], [-75, -220], [-25, -176], [25, -132], [75, -88], [125, -44], [185, 0]];
  const zone = (st) => { const { x, dir } = st.kit.stairs; return dir > 0 ? [x - 150, x + 200] : [x - 200, x + 150]; };
  const covers = (st, W) => { if (!Pane.up(W)) return false; const [x, y, w, h] = Pane.rect(st, W), [a, b] = zone(st);
    return Math.min(b, x + w) - Math.max(a, x) > 14 && y < FLOOR - 10 && y + h > 250; };
  const crew = (st, i) => ({ x: st.kit.stairs.x + st.kit.stairs.dir * (250 + i * 60), y: FLOOR });
  const down = (st, t) => { const { x, dir } = st.kit.stairs, i = st.targets.indexOf(t), end = crew(st, i), u = (t.go || 0) * STEP.length,
    k = Math.min(STEP.length - 1,
    Math.floor(u)), a = STEP[k], b = STEP[k + 1] || [dir * (end.x - x), 0], f = Math.min(1, u - k), hop = f > 0 && f < 1 ? Math.sin(f * 3.14) * 24 : 0;
  return { x: x + dir * (a[0] + (b[0] - a[0]) * f), y: FLOOR + a[1] + (b[1] - a[1]) * f - hop }; };
  // เปลี่ยนรอบ: หน้าต่างรอบก่อนหุบหายไป หน้าต่างรอบใหม่โผล่มาบัง
  const swap = (st, wins) => { st.old = [...(st.old || []), ...st.kit.wins.filter((W) => !wins.includes(W))]; st.old.forEach((W) => { W.gone = true; });
    st.kit.wins = wins; };
  R.clear = {
    sync: (st, t) => { swap(st, t.wins); st.kit.dir = st.kit.stairs.dir; },
    on: (st, e) => { const W = e.W; if (e.do === 'body') W.glow = st.t; if (/none|body|dead/.test(e.do)) return 'miss';
      if (e.do === 'move' && !e.moved) { W.glow = st.t;
      return 'miss'; } if (e.do === 'max' && W.max) return 'miss'; if (!covers(st, W) || e.do === 'max') Hint.hit(); return null; },
    // บานสุดท้ายที่ยังบังอยู่ ลากไปข้างที่ใกล้กว่าและยังเห็นได้มากกว่า
    away: (st, W) => { const [a, b] = zone(st), [x0, , aw] = Pane.AREA, out = (x) => Math.max(0, x0 - x) + Math.max(0, x + W.w - x0 - aw), L = a - W.w - 4,
      G = b + 4;
      return out(L) * 3 + Math.abs(L - W.x) < out(G) * 3 + Math.abs(G - W.x) ? L : G; },
    focus: (st, t) => { const W = st.kit.wins.slice().reverse().find((o) => covers(st, o)); if (!W) return null; if (W.max) return btn(st, W, 1, T.pane.small);
      if (W.big) return btn(st, W, 0, T.pane.min); const p = Pane.bar(st, W), dx = R.clear.away(st, W) - W.x, [x0, , aw] = Pane.AREA, 
        x = Math.max(x0 + 24, Math.min(x0 + aw - 24, p.x)), y = p.y;
      return { part: 'bar', W, x, y, r: 26, word: T.pane.bar, how: 'hold', side: y > 220 ? 'up' : 'down', path: [[x, y], [x + dx / 2, y - 16], [x + dx,
        y]] }; },
    tick: (st, dt) => { const t = st.targets[st.next]; if (!t || t !== st.cur || st.grip || st.kit.wins.some((W) => covers(st, W))) return [];
      if (!Pane.walk(st, t, dt)) return []; const p = down(st, t); t.x = p.x; t.y = p.y - 50; return [t]; },
    walker: down,
    back: (c, st) => { const { x, dir } = st.kit.stairs; c.save(); c.translate(x, FLOOR - 165); c.scale(dir, 1);
      paste(c, cut('stairs', 380, 440, (d) => { d.translate(0, 165);
      D.stairs(d); }), 0, 0, 380, 440, 0.12); c.restore();
      const free = !st.kit.wins.some((W) => covers(st, W)); st.targets.forEach((t, i) => { if (!t.done && t !== st.cur) return;
        const p = t.done ? crew(st, i) : down(st, t);
        Pane.owl(c, st, p.x, p.y, 104, 'awake', 0, (t.done ? st.phase !== 'play' : free && !t.go) ? hopping(st, i) : 0); }); }
  };

  // ---- ยืดห้องให้พอดี  t: { mode se e s max, n กี่ตัวต่อแถว, m กี่แถว, gw gh ขนาดที่พอดี, W }
  const fits = (t) => (t.mode === 'max' ? t.W.max : !t.W.max && t.W.w === t.gw && t.W.h === t.gh);
  const spots = (st, t) => { const out = [], u = soft(t.go || 0), big = t.mode === 'max', gap = big ? 128 : 100, q = big ? 44 : 60, [x, y, w,
    h] = Pane.rect(st, t.W);
    for (let j = 0; j < t.m; j++) for (let i = 0; i < t.n; i++) { const k = i - (t.n - 1) / 2, a = [972 + k * q, FLOOR - j * 86], b = [x + w / 2 + k * gap,
      y + h - 24 - j * 90];
      out.push({ x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u - Math.sin(u * 3.14) * 40 }); } return out; };
  R.fit = {
    sync: (st, t) => { swap(st, [t.W]); st.kit.dir = -1; },
    on: (st, e) => { const t = st.cur, W = e.W; if (e.do === 'size' && e.moved) { [['w', 'gw'], ['h', 'gh']].forEach(([a, g]) => { const d = t[g] - W[a];
      if (Math.abs(d) <= C.pane.fit) { if (a === 'w' && /w/.test(e.dir)) W.x -= d; W[a] = t[g]; } }); if (fits(t)) Hint.hit(); return null; }
    if (e.do === 'max') { if ((t.mode === 'max') === W.max) { Hint.hit(); return null; } return 'miss'; } if (e.do === 'move' && e.moved) return null;
    t.W.rim = st.t; return 'miss'; },
    focus: (st, t) => { const W = t.W; if (fits(t)) return null; if (t.mode === 'max') return btn(st, W, 1, T.pane.max);
      if (W.max) return btn(st, W, 1, T.pane.small);
      const dir = (W.h !== t.gh ? 's' : '') + (W.w !== t.gw ? 'e' : ''), p = Pane.edge(st, W, dir), to = [p.x + (/e/.test(dir) ? t.gw - W.w : 0), p.y
        + (/s/.test(dir) ? t.gh - W.h : 0)];
      return { part: 'edge', dir, W, ...p, r: Math.max(20, W.grip / 2 + 6), word: T.pane[dir], how: 'hold', side: dir === 's' ? 'up' : 'right', path: [[p.x,
        p.y], to] }; },
    tick: (st, dt) => { const t = st.cur; if (!t || t.done || st.grip || !fits(t) || !Pane.walk(st, t, dt)) return []; const [x, y, w, h] = Pane.rect(st, t.W);
      t.W.owls = spots(st, t).map((p) => ({ x: p.x - x - w / 2, y: p.y - y - h + 24, size: 104 })); t.x = x + w / 2; t.y = y + h * 0.6; return [t]; },
    walker: (st, t) => { const s = spots(st, t); return s[s.length - 1]; },
    // กรอบประ = ขนาดที่พอดี
    front: (c, st) => { const t = st.cur, W = t && t.W; if (!t || t.done) return; if (t.mode !== 'max' && !W.max && !fits(t) && W.v > 0.9) {
      c.save(); c.setLineDash([16, 12]); c.lineDashOffset = Scene.lite ? 0 : -st.t * 24; c.lineWidth = 6; c.strokeStyle = '#ffe07a';
        V.box2(W.x - 5, W.y - 5, t.gw + 10, t.gh + 10,
        18)(c); c.stroke(); c.restore(); } spots(st, t).forEach((p, i) => Pane.owl(c, st, p.x, p.y, 104, 'awake', 0, fits(t) && !t.go ? hopping(st, i) : 0)); }
  };

  // ---- ห้องที่หลับ  kit.wins = ทุกห้อง kit.dock = ห้องที่อยู่ในแถบ kit.icons = ห้องที่ปิดไปแล้ว  t.W = ห้องที่มีฮูก
  const nest = (st, i) => ({ x: st.kit.dir > 0 ? 1066 - i * 52 : 214 + i * 52, y: FLOOR + 14 }), order = (st,
    t) => (t.rank === undefined ? st.targets.filter((o) =>
    o.rank !== undefined).length : t.rank);
  const flight = (st, t) => { const o = t.W.owls[0], a = Pane.owlAt(st, t.W, o), b = nest(st, order(st, t)), u = soft(t.go || 0);
    return { x: a.x + (b.x - a.x) * u,
    y: a.y + (b.y - a.y) * u - Math.sin(u * 3.14) * 70, size: o.size + (92 - o.size) * u }; };
  const left = (st) => { const used = st.kit.icons.map((q) => q.y); return [186, 298, 410].find((y) => !used.includes(y)) || 186; };
  R.wake = {
    on: (st, e) => { const W = e.W, kit = st.kit, t = W && of(st, W); if (e.do === 'icon') { kit.icons = kit.icons.filter((q) => q !== e.it);
      W.from = [e.it.x, e.it.y];
      // กดซ้ำ ห้องหลับกลับไป
      W.gone = W.min = false; kit.dock.push(W); } else if (e.do === 'dock') { if (Pane.top(st) === W) { W.min = true; return null; } W.min = false; }
    else if (e.do === 'close') { kit.dock = kit.dock.filter((o) => o !== W); if (!t || t.done) return null; const y = left(st); W.from = [232, y];
      W.seen = false;
      kit.icons.push({ x: 232, y, W }); return 'miss'; } // ปิดห้องที่ยังมีฮูก ต้องเปิดใหม่จากไอคอน
    else { if (e.do === 'owl') e.o.wave = st.t; return e.do === 'none' ? 'miss' : null; }
    Pane.front(st, W); W.seen = true; Hint.hit(); return null; },
    focus: (st) => { const top = Pane.top(st), t = top && of(st, top); if (t && !t.done) return null;
      const { dock, icons, wins } = st.kit, need = (W) => { const q = of(st, W);
      return q && !q.done; };
    const W = dock.find((o) => !o.seen) || wins.find((o) => o.gone && !o.seen) || dock.find(need) || wins.find((o) => o.gone && need(o)); if (!W) return null;
    const i = dock.indexOf(W); if (i >= 0) { const p = Pane.slot(st, i); return { part: 'dock', W, x: p.x, y: p.y, r: 42, word: T.pane.wake, side: 'up' }; }
    const q = icons.find((o) => o.W === W); return { part: 'icon', W, x: q.x, y: q.y, r: 46, word: T.pane.open }; },
    tick: (st, dt) => { const W = Pane.top(st), t = W && of(st, W); if (!t || t.done || st.grip || W.v < 1) return []; go(st, t);
      if (!Pane.walk(st, t, dt)) return []; const p = flight(st, t); t.rank = order(st, t); W.owls[0].off = true; t.x = p.x; t.y = p.y - 40; return [t]; },
    walker: flight,
    front: (c, st) => { if (st.phase === 'end' || st.phase === 'over') { st.kit.wins.forEach((W) => { W.min = true; }); c.save(); c.translate(640, 150);
      c.rotate(Scene.lite ? 0 : Math.sin(st.t * 6) * 0.3);
      paste(c, cut('bell', 200, 260, (d) => { d.translate(0, -40); D.bell(d); }), 0, 90, 260, 338); c.restore(); } // จบด่าน ฮูกตีระฆัง
    st.targets.forEach((t) => { const o = t.W.owls[0]; if (t.done) { const p = nest(st, t.rank); Pane.owl(c, st, p.x, p.y, 92, 'awake', 0,
      st.phase !== 'play' ? hopping(st, t.rank) : 0); return; } o.off = !!t.go; if (t.go) { const p = flight(st, t);
        Pane.owl(c, st, p.x, p.y, p.size, 'awake'); } }); }
  };
  Pane.kit = { of, go, btn, soft, cry, swap, nest, hopping, FLOOR }; // ให้ js/pane-again.js และ js/pane-tiles.js ใช้
})();
