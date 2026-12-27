// วิธีเล่นซ้ำของหอ Caps Lock: ป้ายร้านตามใบสั่ง (shop) หาในที่มืด (night)  และถ้ำตัวเลข: ขายผลไม้ (sell) จำรหัส (recall)
// ช่องทั้งหมดอยู่หัวไฟล์ js/typing.js
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, D = Art.paperProps, V = Art.view, Q = Art.paper, T = Game.text, C = Game.config,
    Scene = Game.scene,
    In = Game.input, Ty = Game.typing, K = Ty.skins, P = Game.players, R = Game.rounds, Hint = Game.hint, P2 = V.piece, B = V.box2, Y = V.poly;
  const over = (st) => st.phase === 'end' || st.phase === 'over', ok = (c, x, y) => Q.line(c, [[x - 12, y], [x - 2, y + 11], [x + 16, y - 14]], 7, '#3a8a4a');
  const seed = (st) => R.rng(st.words.join(), st.n), hop3 = (st, p) => (Scene.lite ? 0 : Math.abs(Math.sin(st.t * 5 + (p || 0))) * 5);
  const wag = (st, on) => (on && st.shake ? Math.sin(st.shake * 50) * 9 : 0), row = (st) => st.k % st.per, past = (st, i) => i < row(st) || (i === row(st)
    && /clear|end|over/.test(st.phase));

  // ---- ป้ายร้าน: สีหลังคาในใบสั่งบอกว่าป้ายไหนของร้านไหน
  const ROOF = ['#e8604a', '#5a8fe0', '#8f7cf0'], SX = [330, 520, 710], SY = 317, HOLD = [520, 158];
  const plate = (c, w, x, y, k, col) => { c.save(); c.translate(x, y); c.scale(k, k); U.put(c, 'plate3', 180, 110, 0, 0, 1, (d) => P2(d, B(-66, -29, 132, 58,
    9),
    '#ffffff', 6)); U.text(c, w, 0, 12, Math.min(34, (34 * 116) / U.width(c, w, 34)), col || U.PLUM); c.restore(); };
  const store = (c, x, i, st) => { const s = st.shops[i], done = past(st, s), now = s === row(st) && !P.two() && !done;
    if (done) Scene.halo(c, x, 330, 150, 0.6);
    U.put(c, ['store', i, done ? 2 : +now].join(), 240, 290, x, 330, 1, (d) => { d.translate(0, -330); P2(d, B(-76, 262, 152, 176, 8), D.grad(d, 0, 262, 0, 438,
      '#fff0d0', '#ffc98a'), 8); P2(d, Y([[-94, 268], [0, 206], [94, 268]]), ROOF[i], 8); P2(d, B(-26, 368, 52, 70, [26, 26, 0, 0]),
        done ? '#ffe07a' : '#8a4a3c', 4);
    P2(d, B(-66, 288, 132, 58, 9), done ? '#ffe9a0' : now ? '#ffffff' : '#c9b8d4', 5); });
    const w = st.words[st.n * st.per + s], t = done ? w : now ? st.w.ch.slice(0, st.w.i).join('') : ''; if (t && !(done && s === row(st) && st.fly < 1))
      U.text(c, t, x, 329, Math.min(34, (34 * 116) / U.width(c, w, 34)), done ? '#2f8a3e' : U.PLUM); };
  const slip = (c, st) => { U.put(c, 'slip3', 300, 370, 967, 262, 1, (d) => { d.translate(-967, -262); U.card(d, 850, 112, 234, 300, 'cream');
    U.text(d, T.play.s4z3.slip, 967, 152, 29, '#c9502c'); });
  for (let i = 0; i < st.per; i++) { const w = st.words[st.n * st.per + i], y = 170 + i * 78, done = past(st, i);
    c.fillStyle = i === row(st) && !done ? '#ffe07a'
    : '#fff'; B(864, y, 206, 66, 8)(c); c.fill(); const x = 890, k = ROOF[st.shops.indexOf(i)]; c.fillStyle = k; Y([[x - 19, y + 34], [x, y + 18], [x + 19,
      y + 34]])(c); c.fill(); c.fillStyle = '#ffd9a4'; B(x - 13, y + 34, 26, 16, 2)(c); c.fill();
    U.text(c, w, 970, y + 45, Math.min(36, (36 * 112) / U.width(c, w, 36)), done ? '#3a8a4a' : U.PLUM); if (done) ok(c, 1046, y + 32); } };
  K.shop = { tiles: [520, 158, 74, 560], card: [196, 236], burst: (st) => [SX[st.shops.indexOf(row(st))], SY], glow: () => ({ x: 560, y: 300, r: 760, a: 1 }),
    dark: () => 0.4, stamp: (st) => [st.w.i, st.fly < 1].join(),
    icon: (c, on) => { c.save(); if (!on) c.globalAlpha = 0.45; P2(c, B(-52, -28, 104, 56, 9), on ? '#ffe9a0' : '#c9b8d4', 6); U.text(c, 'Aa', 0, 13, 38);
      c.restore(); },
    prep: (st) => { st.fly = 0; if (st.shopN === st.n && st.shops) return; st.shopN = st.n; st.shops = R.shuffle([0, 1, 2], seed(st)); },
    tick: (st, dt) => { if (/clear|end/.test(st.phase)) st.fly = Math.min(1, st.fly + dt * (P.two() ? 9 : 2)); },
    hide: (st) => st.phase !== 'play',
    over: (c, st) => { SX.forEach((x, i) => store(c, x, i, st)); if (!over(st)) slip(c, st); },
    cast: (c, st, hop) => Scene.actor(c, 'wab', st.mood, 96, 222, 1.75, hop(1)),
    front: (c, st) => { if (!/clear|end/.test(st.phase) || st.fly >= 1) return; const x = SX[st.shops.indexOf(row(st))], u = 1 - (1 - st.fly) ** 2, at = P.two()
      ? [x, SY] : HOLD; plate(c, st.w.w, at[0] + (x - at[0]) * u, at[1] + (SY - at[1]) * u - Math.sin(u * 3.14) * 40, 1.3 - u * 0.3, '#2f8a3e'); },
    // สองคน: พิมพ์จบแล้วคนเมาส์ลากป้ายไปแขวนให้ตรงหลังคา
    mate: { after: true, event: (st, kind, e) => { if (kind === 'down') {
      if (e.button === 'left' && Math.abs(e.x - HOLD[0]) < 96 && Math.abs(e.y - HOLD[1]) < 50)
      st.drag = { x: e.x, y: e.y }; return null; } if (!st.drag) return null; if (kind === 'move') { st.drag = { x: e.x, y: e.y }; return null; }
    if (kind !== 'up') return null; st.drag = null; const i = SX.findIndex((x) => Math.abs(e.x - x) < 90 && e.y > 200 && e.y < 446);
    return i < 0 ? null : st.shops[i] === row(st) ? 'ok' : 'miss'; },
    draw: (c, st) => { if (st.phase !== 'hang') return; const x = SX[st.shops.indexOf(row(st))], p = st.drag || { x: HOLD[0], y: HOLD[1] };
      if (Hint.state().trail && !st.drag) Art.paperGuide.trail(c, p, { x, y: SY }, 40, st.t);
      plate(c, st.w.w, p.x + wag(st, true), p.y - (st.drag ? 0 : hop3(st) * 2), 1.3); },
    bot: (st) => (st.phase === 'hang' ? [{ do: 'drag', x: HOLD[0], y: HOLD[1], to: [[SX[st.shops.indexOf(row(st))], SY]] }] : null) } };

  // ---- หอในที่มืด: เห็นแค่ไฟยอดหอ ต้องดูไฟก่อนว่ากดแล้วจะได้ตัวใหญ่หรือเล็ก
  const TX = 572, TK = 0.674, FY = Scene.floor(1.75), LY = FY - 398 * TK;
  const bulb = (c, st) => { const on = !!In.caps; if (on) Scene.halo(c, TX, LY, 130, 1); V.disc(TX, LY, 15)(c); c.fillStyle = on ? '#5cf08a' : '#5a4a70';
    c.fill();
    c.lineWidth = 3; c.strokeStyle = on ? '#d8ffe4' : '#8a78a8'; c.stroke(); if (over(st)) return; const w = on ? T.play.s4z3.lit : T.play.s4z3.unlit;
    U.put(c, 'bulb' + on, 350, 160, 342, 176, 1, (d) => { U.card(d, -146, -52, 292, 104, 'cream'); U.text(d, w, 0, -10, 29, on ? '#2f8a3e' : '#c9502c');
      U.text(d, T.play.s4z3.guess, 0, 30, 25); }); };
  K.night = { ...K.tower, dark: () => 0.94, glow: (st) => ({ x: TX, y: LY, r: 260, a: In.caps || over(st) ? 0.7 : 0.1 }), stamp: () => !!In.caps,
    hide: (st) => st.locked(), prep: (st) => { K.cave.prep(st); st.plate = HIDE[Math.floor(R.rng(st.words.join(), st.k)() * HIDE.length)]; },
    over: (c, st) => { const lit = /clear|end|over/.test(st.phase); if (lit) Scene.halo(c, TX, 330, 220, 0.6);
      U.put(c, 'tower' + (lit ? 'Lit' : 'Dim'), 300, 500, TX, FY - 224 * TK, TK, (d) => { d.translate(0, 224); D.capsTower(d); if (lit) return;
        d.globalCompositeOperation = 'source-atop'; d.fillStyle = 'rgba(16,9,48,.84)'; d.fillRect(-150, -474, 300, 500); }); bulb(c, st); },
    cast: (c, st, hop) => { Scene.actor(c, 'wab', st.mood, 104, 420, 1.75, hop(1)); K.worm(c, st, 1040, 1.95, hop(0)); }, blank: null, front: null,
    mate: { ...K.cave.mate, draw: (c, st) => { K.cave.mate.draw(c, st); if (st.locked()) bulb(c, st); } } };
  const HIDE = [[280, 330], [440, 350], [830, 200], [960, 260], [860, 370], [1000, 380]];

  // ---- ขายผลไม้: ดูใบสั่ง หาป้ายราคาที่แผง แล้วกดเลข
  const FX = [370, 500, 630], FY2 = 378, fruit = (c, n, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); U.put(c, 'fruit' + n, 120, 140, 0, 0, 1,
    (d) => { d.translate(0, 8); D.fruit(n)(d); }); c.restore(); };
  const at = (st, i) => FX[st.stall.indexOf(i)], shown = (st, i) => i === row(st) && st.phase === 'play' && (P.two() ? st.picked : false);
  K.sell = { ...K.cave, glow: (st) => ({ x: 480, y: 400, r: 760, a: Ty.dim(st) ? 0.12 : 1 }), burst: (st) => [at(st, row(st)), FY2],
    stamp: (st) => [Ty.dim(st), st.k, st.phase].join(), low: null,
    icon: (c, on) => { c.save(); if (!on) c.globalAlpha = 0.42; c.translate(0, 6); c.scale(0.95, 0.95); D.fruit('apple')(c); c.restore(); },
    prep: (st) => { if (st.sellN === st.n && st.stall) return; st.sellN = st.n; const rnd = seed(st); st.fruits = R.shuffle(['apple', 'pear', 'plum'], rnd);
      st.stall = R.shuffle([0, 1, 2], rnd); },
    over: (c, st) => { U.put(c, 'stall3', 480, 180, 500, 490, 1, (d) => { d.translate(-500, -490); P2(d, B(300, 440, 400, 120, 10), D.grad(d, 0, 440, 0, 560,
      '#c98a50', '#8a5430'), 9); P2(d, B(284, 424, 432, 32, 8), '#e8b070', 6); FX.forEach((x) => P2(d, B(x - 36, 466, 72, 52, 8), '#fff', 4)); });
    st.fruits.forEach((n, i) => { const x = at(st, i),
      mark = (i === row(st) && st.phase === 'play' && !st.locked() && (Hint.state().trail || (st.first && !st.k)))
      || shown(st, i); if (mark) { c.fillStyle = '#ffe07a'; B(x - 36, 466, 72, 49, 8)(c); c.fill();
        } U.text(c, st.words[st.n * st.per + i].split('|')[0], x, 504, 34);
      });
    if (over(st)) return; U.put(c, 'slipF', 290, 270, 312, 206, 1, (d) => { d.translate(-312, -206); U.card(d, 196, 104, 232, 204, 'cream');
      U.text(d, T.type.slip, 312, 138, 28, '#c9502c'); });
    st.fruits.forEach((n, i) => { const y = 148 + i * 50, done = past(st, i); if (i === row(st) && !done) { c.fillStyle = '#ffe07a'; B(210, y, 204, 48, 8)(c);
      c.fill(); }
      fruit(c, n, 246, y + 26, 0.4); U.text(c, done ? st.words[st.n * st.per + i].split('|')[0] : '?', 322, y + 36, 31, done ? '#3a8a4a' : '#b89a90');
      if (done) ok(c, 386, y + 25); });
    U.put(c, 'till', 290, 170, 650, 172, 1, (d) => { U.card(d, -110, -48, 220, 96, 'nav'); U.text(d, T.play.s4z4.price, -66, 12, 26, '#ffe9a0'); }); },
    front: (c, st) => { if (over(st)) return; const w = st.w, typed = st.phase === 'play' ? w.ch.slice(0, w.i).filter((x) => x !== '\n').join('') : w.w,
      bad = w.bad && w.bad.ch && w.bad.t < 1.1; U.text(c, typed || '_', 688, 190, 48, typed ? '#8af06a' : '#fff');
    if (bad) U.text(c, w.bad.ch, 736 + Math.sin(w.bad.t * 40) * 4, 186, 34, '#ff9a80'); },
    cast: (c, st, hop) => { Scene.friend(c, 'mole', 'awake', 150, 226, 1.2, hop(0)); Scene.actor(c, 'wab', st.mood, 100, 762, 1.15, hop(1));
      st.fruits.forEach((n, i) => { const x = at(st, i), u = i < row(st) ? 1 : past(st, i) ? Math.min(1, (st.t - st.solved) / 0.7) : 0; if (u >= 1) return;
        const lift = shown(st, i) ? 14 + hop3(st) : 0; fruit(c, n, x + (240 - x) * u + wag(st, st.hitF === i), FY2 - lift + 60 * u - Math.sin(u * 3.14) * 90,
          (shown(st, i) ? 1.12 : 0.95) - u * 0.4); }); },
    // สองคน: คนเมาส์คลิกหยิบผลไม้ตามใบสั่ง
    mate: { event: (st, kind, e) => { if (kind !== 'down' || e.button !== 'left') return null; const j = FX.findIndex((x) => Math.abs(e.x - x) < 58 && e.y > 316
      && e.y < 526), i = st.stall[j]; if (j < 0 || i < row(st)) return null; st.hitF = i; return i === row(st) ? 'ok' : 'miss'; },
    draw: (c, st) => { if (st.locked() && Hint.state().trail) Art.paperGuide.trail(c, { x: 312, y: 172 + row(st) * 50 }, { x: at(st, row(st)), y: FY2 }, 40,
      st.t); },
    bot: (st) => [{ do: 'click', x: at(st, row(st)), y: FY2 }] } };

  // ---- จำรหัส: เห็น 3 วินาทีแล้วจอดับ  สองคนจำคนละตัว เลขเหลืองคลิกปุ่มบนจอ เลขฟ้ากดที่ Numpad
  const HUE = ['#ffe07a', '#7cc8f4'], mine = (i) => i % 2 === 0, key = (ch) => (ch === '\n' ? 'Ent' : ch);
  K.recall = { ...K.cave, show: C.typing.show, low: 'corner',
    front: (c, st) => { if (over(st)) return; const w = st.w, n = w.w.length, see = st.phase === 'show', X = 509, two = P.two(), gap = Math.min(46, 170 / n);
      [...w.w].forEach((ch, i) => { const on = i < w.i || st.phase === 'clear', x = X + (i - (n - 1) / 2) * gap; U.text(c, see || on ? ch : '?', x, 366, 42, on
        ? '#8af06a' : two ? HUE[i % 2] : see ? '#ffe9a0' : '#7cf0e0'); });
    const bad = w.bad && w.bad.ch && w.bad.t < 1.1; if (bad) U.text(c, w.bad.ch, X + 74 + Math.sin(w.bad.t * 40) * 4, 366, 32, '#ff9a80'); },
    mate: { open: (st) => (mine(st.w.i) ? st.w.i : st.w.i + 1), event: (st, kind, e) => {
      if (kind !== 'down' || e.button !== 'left' || !mine(st.w.i)) return null;
      const n = Ty.padHit(e.x, e.y); if (n) { st.tapped = { n, at: st.t }; st.tap(n === 'Ent' ? '\n' : n); } return null; },
    draw: (c, st) => { const h = Hint.state(), t = st.tapped; if (st.locked() && (h.trail || h.miss)) Ty.padCap(c, key(st.w.ch[st.w.i]), 'hot', -hop3(st));
      if (t && st.t - t.at < 0.16) Ty.padCap(c, t.n, 'on', 4); },
    bot: (st) => { const [x, y] = Ty.padAt(key(st.w.ch[st.w.i])); return [{ do: 'click', x, y }]; } } };
})();
