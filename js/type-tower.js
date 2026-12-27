// หน้าตาโซนพิมพ์ของด่าน 4: หอ Caps Lock (tower) และถ้ำตัวเลข (cave)  ช่องทั้งหมดอยู่หัวไฟล์ js/typing.js
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, D = Art.paperProps, V = Art.view, Q = Art.paper, C = Game.config, Scene = Game.scene,
    In = Game.input, T = Game.text,
    Ty = Game.typing, K = Ty.skins, R = Game.rounds, Hint = Game.hint, over = (st) => st.phase === 'end' || st.phase === 'over', wab = (c, st, x, z, h) =>
      Scene.actor(c, 'wab', st.mood, 104, x, z, h);
  const held = () => In.keys.has('ShiftLeft') || In.keys.has('ShiftRight');

  // ---- หอ: ไฟยอดหอติดเมื่อ Caps Lock ติดจริง หน้าต่างที่สว่างคือตัวที่จะได้ถ้ากดตอนนี้
  const TX = 640, TK = 0.674, FY = Scene.floor(1.75), upper = () => !!In.caps !== held(), spots = [[238, 268], [330, 212], [424, 268], [238, 366], [516, 206],
    [330, 324], [424, 366], [516, 308]];
  const swapCase = (ch) => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase());
  // หน้าต่างโชว์ตัวที่กำลังจะพิมพ์ บานบนตัวใหญ่ บานล่างตัวเล็ก  WY = กลางบานบนกับบานล่าง
  const letter = (st) => (/[A-Za-z]/.test(st.w.ch[Math.min(st.w.i, st.w.ch.length - 1)]) ? st.w.ch[Math.min(st.w.i, st.w.ch.length - 1)] : 'a'),
    WY = [FY - 271 * TK, FY - 137 * TK], pane = (c, y, t, lit) => U.put(c, ['pane', t, lit].join(), 130, 110, TX, y, TK, (d) => { V.box2(-62, -49, 124, 98,
      8)(d);
      d.fillStyle = lit ? D.grad(d, 0, -49, 0, 49, '#fff0b0', '#ffc45a') : '#4a3560'; d.fill(); d.globalAlpha = lit ? 1 : 0.5;
      U.text(d, t, 0, /[a-z]/.test(t) ? 22 : 30, 84, lit ? U.PLUM : '#d8c4ec'); }),
    tag = (c, y, t, lit) => U.put(c, 'wtag' + t + lit, 150, 70, 512, y, 1, (d) => { U.card(d, -56, -23, 112, 46, lit ? 'go' : 'cream', 12);
      U.text(d, t, 0, 9, 25); }), picking = (st) => Game.players.two() && !st.picked;
  // ลำแสงจากหน้าต่างไปที่ช่องที่ต้องพิมพ์  ยังไม่ได้ตัวที่ต้องการ = เส้นประจากบานที่ยังมืด
  const ray = (c, st) => { const [cx, ty, big, wide] = K.tower.tiles, n = st.w.ch.length, s = Math.min(big, wide / (n * 1.12)), want = st.w.ch[st.w.i],
    x = cx + (st.w.i - (n - 1) / 2) * s * 1.12, top = want !== want.toLowerCase(), ok = top === upper(), e = top ? -1 : 1, y = ty + e * (s / 2 + 15);
  c.save(); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#ffe07a'; c.lineWidth = ok ? 9 : 6; if (!ok) c.setLineDash([3, 15]); c.beginPath();
  c.moveTo(TX + 72 * TK, WY[+!top]); c.lineTo(TX + 98 * TK, y); c.lineTo(x, y); c.stroke(); c.translate(x, y); V.poly([[-13, 0], [13, 0], [0, -e * 15]])(c);
  c.fillStyle = '#ffe07a'; c.fill(); c.restore(); };
  K.tower = { tiles: [906, 298, 82, 372], card: [776, 116], glow: () => ({ x: 640, y: 250, r: 480, a: 1 }),
    stamp: (st) => [!!In.caps, held(), letter(st), picking(st)].join(),
    icon: (c, on) => { c.save(); if (!on) c.globalAlpha = 0.42; c.translate(0, 50); c.scale(0.22, 0.22); D.capsTower(c); c.restore(); },
    over: (c, st) => { const on = !!In.caps, up = upper(), fin = over(st), ch = letter(st); if (on || fin) Scene.halo(c, TX, FY - 398 * TK, 120, 0.95);
      U.put(c, 'tower' + (on || fin), 300, 500, TX, FY - 224 * TK, TK, (d) => { d.translate(0, 224); D.capsTower(d, '', ''); if (on || fin) return;
        V.disc(0, -398, 20)(d); d.fillStyle = '#5a4a70'; d.fill(); });
      pane(c, WY[0], ch.toUpperCase(), fin || up); pane(c, WY[1], ch.toLowerCase(), fin || !up); if (fin || picking(st)) return;
      tag(c, WY[0], T.type.big, up); tag(c, WY[1], T.type.small, !up); },
    // กด Shift แล้วตัวเล็กลอยขึ้นไปโตเป็นตัวใหญ่ ปล่อยแล้วตกกลับลงมา
    front: (c, st) => { if (st.phase !== 'play') return; const up = upper(); if (st.wasUp !== up) { st.flip = st.wasUp === undefined ? -9 : st.t;
      st.wasUp = up; }
      if (!st.locked() && !st.wrongLang()) ray(c, st); const u = (st.t - st.flip) / 0.3; if (u >= 1 || Scene.lite) return; const v = up ? u : 1 - u,
        ch = letter(st); c.globalAlpha = 1 - u * 0.5;
      U.text(c, up ? ch.toUpperCase() : ch.toLowerCase(), TX, WY[1] + (WY[0] - WY[1]) * v + 20, 40 + v * 34, '#ffffff'); c.globalAlpha = 1; },
    cast: (c, st, hop) => { Scene.actor(c, 'wab', st.mood, 88, 764, 1.75, hop(1)); K.worm(c, st, 1040, 1.95, hop(0)); },
    // ตัวหนังสือปลิวอยู่ มีตัวหลอกเป็นตัวใหญ่กับเล็กของตัวเดียวกัน
    prep: (st) => { const ch = st.w.ch, rnd = R.rng(st.key + 'bit', st.k), at = R.shuffle(spots, rnd),
      fake = R.shuffle([...new Set(ch.map(swapCase))].filter((f) =>
      !ch.includes(f)), rnd).slice(0, Math.min(2, 8 - ch.length)); st.got = 0; st.bits = [...ch, ...fake].map((t, i) => ({ t, x: at[i][0], y: at[i][1],
        beat: i })); },
    blank: (st, p) => Game.players.two() && !st.picked && p.at >= Math.max(st.got, st.w.i),
    // สองคน: คนเมาส์คลิกเก็บตัวอักษรตามลำดับ เก็บถึงไหนคนแป้นพิมพ์ได้ถึงนั่น
    mate: { open: (st) => { for (let i = st.got; i < st.w.i; i++) st.bits[i].done = true; return (st.got = Math.max(st.got, st.w.i)); },
      event: (st, kind, e) => { if (kind !== 'down' || e.button !== 'left') return null; const n = K.tower.mate.open(st), b = st.bits.find((o) => !o.done
        && Math.hypot(e.x - o.x, e.y - o.y) < 46); if (n >= st.w.ch.length) return 'ok'; if (!b) return null; st.hitBit = b;
          if (b.t !== st.w.ch[n]) return 'miss';
      b.done = true; st.got++; return st.got === st.w.ch.length ? 'ok' : 'step'; },
      draw: (c, st) => { if (st.phase !== 'play' || st.picked) return; const want = st.w.ch[st.got], trail = Hint.state().trail;
        st.bits.forEach((b) => { if (b.done) return;
        const tell = trail && b.t === want; Ty.tile(c, b.t, tell ? 'now' : 'wait', b.x + (st.hitBit === b && st.shake ? Math.sin(st.shake * 50) * 9 : 0),
          b.y + (Scene.lite ? 0 : Math.sin(st.t * (tell ? 7 : 2) + b.beat) * 6), 66); }); },
      bot: (st) => { const b = st.bits.find((o) => !o.done && o.t === st.w.ch[st.got]); return b ? [{ do: 'click', x: b.x, y: b.y }] : null; } } };

  // ---- ถ้ำ: รหัสและโจทย์บวกขึ้นบนจอตู้ พิมพ์ครบสามครั้งตู้เปิด ไฟ Num ดับ ถ้ำก็มืด
  const SX = 509, SK = 0.96, SY = Scene.floor(1.3), part = (st) => st.k % st.per, solved = (st) => part(st) + /clear|end|over/.test(st.phase),
    GEM = [['#ffc8f0',
    '#c05ab0'],
    ['#fff0a0', '#f0a030'], ['#d2ffb8', '#5ab07a']];
  const show = (c, st) => { // จอตู้: รหัสเขียวตามที่กด หรือโจทย์บวกกับคำตอบ
    if (st.locked()) { U.text(c, '? ? ?', SX, 366, 40, '#7cf0e0'); return; } const w = st.w, sum = w.ask.endsWith('='),
      full = sum ? w.ask : [...w.ask].join(' '),
      typed = st.phase === 'play' ? w.ch.slice(0, w.i).filter((x) => x !== '\n') : [...w.w], tail = sum ? typed.join('') || '?' : '', W = U.width(c,
        full + tail, 42),
      bad = w.bad && w.bad.ch && w.bad.t < 1.1; let x = SX - W / 2; U.text(c, full, x, 366, 42, '#ffe9a0', 'left');
    if (!sum) U.text(c, typed.join(' '), x, 366, 42, '#8af06a', 'left'); else { x += U.width(c, full, 42);
      U.text(c, tail, x, 366, 42, typed.length ? '#8af06a' : '#7cf0e0', 'left'); }
    if (bad) U.text(c, w.bad.ch, SX + 62 + Math.sin(w.bad.t * 40) * 4, 366, 34, '#ff9a80'); };
  const WALL = [[250, 190], [420, 176], [610, 190], [742, 300], [250, 340], [730, 180]]; let hole = null; // แผ่นความมืดเจาะรูตรงกลาง ใหญ่กว่าจอสองเท่า
  const dark = (c, x, y, r) => { if (!hole) { const [v, m] = Q.canvas(1300, 800), g = m.createRadialGradient(650, 400, 0, 650, 400, 60);
    [[0, 0], [0.6, 0.05], [0.85, 0.6], [1, 0.88]].forEach(([s, a]) => g.addColorStop(s, `rgba(12,7,40,${a})`)); m.fillStyle = g; m.fillRect(0, 0, 1300, 800);
      hole = v; }
  const k = r / 60; c.save(); Scene.gap(c); c.beginPath(); c.rect(168, 84, 944, 544); c.clip(); c.drawImage(hole, x - 650 * k, y - 400 * k, 1300 * k,
    800 * k); c.drawImage(Scene.front(), 168, 84, 944, 42, 168, 84, 944, 42); c.restore(); };
  K.cave = { card: [0, 0], glow: (st) => ({ x: SX, y: 380, r: 620, a: Ty.dim(st) ? 0.12 : 1 }), burst: () => [SX, 380],
    dark: (st) => (In.num === false || Ty.dim(st) ? 0.96 : 0.35),
    stamp: (st) => [Ty.dim(st), part(st)].join(),
    icon: (c, on) => { c.save(); if (!on) c.globalAlpha = 0.42; c.translate(0, 50); c.scale(0.34, 0.34); D.safe(c); c.restore(); },
    over: (c, st) => { const open = solved(st) === st.per; if (open) Scene.halo(c, SX, 400, 260, 0.9);
      U.put(c, 'safe', 360, 360, SX, SY - 135 * SK, SK, (d) => { d.translate(0, 135);
      D.safe(d); });
    for (let i = 0; i < st.per; i++) { V.disc(SX - 26 + i * 26, 400, 8)(c); c.fillStyle = i < solved(st) ? '#6fe06a' : '#4a5684'; c.fill(); } },
    cast: (c, st, hop) => { const u = solved(st) < st.per ? 0 : Math.min(1, (st.t - st.solved) / 0.7);
      if (u) { c.save(); c.translate(SX, SY - 40 - u * 190); c.scale(0.5 + u * 0.5, 0.5 + u * 0.5);
        U.put(c, 'gem' + (st.n % 3), 160, 190, 0, 0, 1, (d) => { d.translate(0, 70);
        D.crystal(GEM[st.n % 3])(d); }); c.restore(); }
      wab(c, st, 262, 1.15, hop(1)); Scene.friend(c, 'worm', 'awake', 170, 700, 1.12, hop(0)); },
    front: (c, st) => { if (!over(st)) show(c, st); },
    prep: (st) => { st.plate = WALL[Math.floor(R.rng(st.key + 'wall', st.k)() * WALL.length)]; st.lit = 0; },
    // สองคน: โจทย์ซ่อนบนผนัง คนเมาส์เลื่อนไฟไปหา ส่องค้างครู่เดียวโจทย์ลอยเข้าตู้
    mate: { event: () => null, tick: (st, dt) => { const [x, y] = st.plate, on = Math.hypot(In.tip.x - x, In.tip.y - y) < 78; st.lit = on ? st.lit + dt : 0;
      return st.lit > C.zones.s4z4.find ? 'ok' : null; },
    draw: (c, st) => { if (!st.locked()) return; const [x, y] = st.plate, h = Hint.state(); U.put(c, 'plate' + st.w.ask, 260, 140, x, y, 1, (d) => { U.card(d,
      -72, -38, 144, 76,
      'cream', 14); U.text(d, st.w.ask, 0, 14, 38); }); dark(c, In.tip.x, In.tip.y, 96); if (h.trail) Art.paperGuide.trail(c, In.tip, { x, y }, 40, st.t); },
    bot: (st) => [{ do: 'still', x: st.plate[0], y: st.plate[1], ms: 200 }] } };
})();
