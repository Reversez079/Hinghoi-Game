// วิธีเล่นซ้ำที่ได้ภาพ: ใบไม้บังรูป (peel) ภาพเล่าเรื่อง (paint) และแต่งประโยคเอง (tell)  ช่องทั้งหมดอยู่หัวไฟล์ js/typing.js  ภาพของแต่ละคำอยู่ js/art/sets/story.js
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, D = Art.paperProps, V = Art.view, Q = Art.paper, T = Game.text, Scene = Game.scene,
    Ty = Game.typing,
    K = Ty.skins, P = Game.players, R = Game.rounds, Hint = Game.hint, B = V.box2, O = V.disc, over = (st) => st.phase === 'end' || st.phase === 'over';
  const done = (st) => /clear|end|over/.test(st.phase), ease = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  const bob = (st, p) => (Scene.lite ? 0 : Math.abs(Math.sin(st.t * 4 + (p || 0))) * 6), pop = (u) => (u >= 1 ? 1 : Math.sin(u * 2.2) * 1.24);
  const cast = (c, st, hop) => { Scene.actor(c, 'wab', st.mood, 104, 256, 1.72, hop(1)); K.worm(c, st, 1024, 2.0, hop(0)); };

  // ---- ใบไม้ 6 ใบบังรูป พิมพ์คำใบไหน ใบนั้นหล่น
  const X0 = 370, Y0 = 108, W = 180, H = 156, cell = (i) => [X0 + (i % 3) * W, Y0 + Math.floor(i / 3) * H],
    leaf = (st) => st.leaves.find((l) => l.raw === st.words[st.k]);
  const picture = (c, n, y) => U.put(c, 'peel' + n, 640, 420, 640, Y0 + H + y, 1, (d) => { d.translate(-640, -Y0 - H); U.card(d, X0 - 12, Y0 - 12, W * 3 + 24,
    H * 2 + 24, 'cream', 18); d.save(); B(X0, Y0, W * 3, H * 2, 8)(d); d.clip(); d.fillStyle = D.grad(d, 0, Y0, 0, Y0 + H * 2, '#8fdcff', '#fff0c0');
    d.fillRect(X0, Y0, W * 3, H * 2); d.fillStyle = '#6cc07a'; O(640, Y0 + H * 2 + 40, 420, 96)(d); d.fill();
      d.drawImage(Art.friend(n, 'awake').img, 470, 72, 340, 340);
    d.restore(); });
  const blade = (c, on, i) => U.put(c, ['blade', on, i % 2].join(), 220, 200, 0, 0, 1, (d) => { V.piece(d, B(-W / 2 + 3, -H / 2 + 3, W - 6, H - 6, [44, 12,
    44, 12]),
    on ? '#ffe07a' : i % 2 ? '#8fd8a0' : '#6cc492', 7); Q.curve(d, [-66, 52, 0, 34, 66, -52], 4, 'rgba(40,90,60,.28)'); });
  K.peel = { card: [776, 118], glow: () => ({ x: 640, y: 270, r: 760, a: 1 }), burst: (st) => { const [x, y] = cell(leaf(st).i);
    return [x + W / 2, y + H / 2]; },
    icon: K.drift.icon, cast, dark: () => 0.55,
    prep: (st) => { if (st.leafN === st.n && st.leaves) return; st.leafN = st.n; const list = st.words.slice(st.n * st.per, (st.n + 1) * st.per),
      at = R.shuffle([0, 1, 2, 3, 4, 5], R.rng(st.words.join(), st.n)); st.leaves = list.map((raw, i) => ({ raw, i: at[i], gone: 0 })); },
    tick: (st, dt) => { const now = leaf(st); st.leaves.forEach((l) => { if (l.gone || (l === now && done(st))) l.gone += dt; }); },
    front: (c, st) => { picture(c, st.pics[st.n], over(st) ? 0 : 0); const now = leaf(st); st.leaves.forEach((l) => { if (l.gone > 0.9) return;
      const [x, y] = cell(l.i),
      g = l.gone, on = l === now && !st.locked(); c.save(); c.globalAlpha = 1 - g / 0.9; c.translate(x + W / 2 + Math.sin(g * 7) * 22, y + H / 2 + g * 190);
    c.rotate(g * 0.7); blade(c, on, l.i); const px = l.raw.length > 6 ? 36 : 48; Ty.ink(c, l.raw, l === now ? (g ? 99 : st.w.i) : 0, 0, 14, px); c.restore();
      }); },
    // สองคน: คนเมาส์คลิกเลือกใบที่จะเปิด
    mate: { event: (st, kind, e) => { if (kind !== 'down' || e.button !== 'left') return null; const l = st.leaves.find((o) => { const [x, y] = cell(o.i);
      return !o.gone && e.x > x && e.x < x + W && e.y > y && e.y < y + H; }); if (!l) return null; st.choose(l.raw); return 'ok'; },
    draw: (c, st) => { if (!st.locked() || !Hint.state().trail) return; const [x, y] = cell(leaf(st).i); c.lineWidth = 7; c.strokeStyle = '#ffcf4a';
      const m = bob(st); B(x + 4 - m / 2, y + 4 - m / 2, W - 8 + m, H - 8 + m, 20)(c); c.stroke(); },
    bot: (st) => { const [x, y] = cell(leaf(st).i); return [{ do: 'click', x: x + W / 2, y: y + H / 2 }]; } } };

  // ---- ภาพเล่าเรื่อง: พิมพ์คำไหน สิ่งนั้นโผล่ในภาพ  ช่องเรียงตามคำใน text.story
  const PX = 370, PY = 112, PW = 540, PH = 222, START = [640, 414];
  const SLOT = { lake: [[590, 262, 0.62], [860, 326, 0.62], [588, 300, 1.05], [740, 326, 0.6], [470, 190, 0.7]],
    night: [[560, 196, 0.72], [450, 306, 1.1], [690, 326, 0.7], [820, 322, 0.76], [752, 322, 0.5]],
    farm: [[450, 312, 0.78], [590, 326, 0.56], [648, 328, 0.44], [800, 324, 1.05], [796, 296, 0.62]],
    wood: [[440, 304, 1.15], [580, 324, 0.72], [662, 326, 0.52], [780, 324, 0.62], [866, 326, 0.62]] };
  const land = (c, n) => U.put(c, 'land' + n, 640, 320, 640, PY + PH / 2, 1, (d) => { d.translate(-640, -PY - PH / 2);
    U.card(d, PX - 12, PY - 12, PW + 24, PH + 24, 'cream', 16);
    d.save(); B(PX, PY, PW, PH, 8)(d); d.clip(); const dark = n === 'night'; d.fillStyle = D.grad(d, 0, PY, 0, PY + PH, ...(dark ? ['#2f3a8e', '#c08ac8']
      : ['#8fdcff', '#fff0c8'])); d.fillRect(PX, PY, PW, PH); d.fillStyle = dark ? '#fff0b4' : '#ffcf4a'; O(856, 154, 24)(d); d.fill();
    if (n === 'lake') { d.fillStyle = '#4f9cd4'; d.fillRect(PX, 268, PW, 80); for (const [x, y] of [[400, 290], [500, 312], [690, 286], [790,
      306]]) Q.curve(d, [x, y,
      x + 26, y - 8, x + 52, y], 4, 'rgba(255,255,255,.55)'); } else { d.fillStyle = dark ? '#4a8f8a' : '#8fcf8a'; O(500, 344, 330, 96)(d); d.fill();
      d.fillStyle = dark ? '#3f7f7a' : '#74bd74'; O(800, 354, 320, 88)(d); d.fill(); } d.restore(); });
  const slotOf = (st, w) => SLOT[st.story][T.story[st.story].w.indexOf(w)], spot = (st, j) => st.put[j] || slotOf(st, st.words[j]);
  K.paint = { tiles: [640, 392, 72, 560], card: [776, 118], cast, dark: () => 0.55, glow: () => ({ x: 640, y: 240, r: 760, a: 1 }), icon: (c, on) => { c.save();
    if (!on) c.globalAlpha = 0.4; D.starDraw(c); c.restore(); }, burst: (st) => { const [x, y, s] = spot(st, st.k); return [x, y - 50 * s]; },
    prep: (st) => { st.put = st.put || {}; }, hide: (st) => st.phase !== 'play',
    front: (c, st) => { land(c, st.story); const all = st.words.map((w, j) => ({ w, j, at: spot(st, j) })).filter(({
      j }) => j < st.k || (j === st.k && done(st)))
      .sort((a, b) => a.at[1] - b.at[1]); c.save(); B(PX, PY, PW, PH, 8)(c); c.clip(); all.forEach(({ w, j, at: [x, y, s] }) => { const u = j === st.k
        ? Math.min(1, (st.t - st.solved) / 0.45) : 1, z = over(st) || u < 1 ? bob(st, j) : 0; if (w === 'ดาว') Scene.halo(c, x, y - 50 * s, 70, 0.7);
      Art.story(c, w, x, y - z, s * (Scene.lite ? 1 : pop(u))); }); c.restore();
    if (done(st)) return; const [x, y, s] = slotOf(st, st.w.w), w = Math.max(96, 150 * s), h = Math.max(74, 128 * s); c.save(); c.setLineDash([9, 9]);
      c.lineWidth = 5; c.strokeStyle = '#ffffff'; B(x - w / 2, Math.max(PY + 6, y - h), w, h, 12)(c); c.stroke(); c.lineWidth = 3; c.strokeStyle = '#e8604a';
        c.stroke();
      c.restore(); },
    // สองคน: พิมพ์จบแล้วคนเมาส์ลากของไปวางตรงไหนของภาพก็ได้
    mate: { after: true, event: (st, kind, e) => { if (kind === 'down') { if (e.button === 'left' && Math.hypot(e.x - START[0], e.y - START[1] + 40) < 70)
      st.drag = { x: e.x, y: e.y }; return null; } if (!st.drag) return null; if (kind === 'move') { st.drag = { x: e.x, y: e.y }; return null; }
    if (kind !== 'up') return null; st.drag = null; if (e.x < PX || e.x > PX + PW || e.y < PY || e.y > PY + PH) return null; const s = slotOf(st, st.w.w)[2];
    st.put[st.k] = [Math.max(PX + 50 * s, Math.min(PX + PW - 50 * s, e.x)), Math.max(PY + 130 * s, Math.min(PY + PH - 4, e.y + 50 * s)), s]; return 'ok'; },
    draw: (c, st) => { if (st.phase !== 'hang') return; const d = st.drag, [x, y, s] = slotOf(st, st.w.w);
      if (!d) { Scene.halo(c, START[0], START[1] - 36, 90, 0.8);
      if (Hint.state().trail) Art.paperGuide.trail(c, { x: START[0], y: START[1] - 40 }, { x, y: y - 40 * s }, 40, st.t); }
    Art.story(c, st.w.w, d ? d.x : START[0], (d ? d.y + 50 * s : START[1] - bob(st)), d ? s : Math.min(0.72, s * 1.1)); },
    bot: (st) => { const [x, y, s] = slotOf(st, st.w.w); return st.phase === 'hang' ? [{ do: 'drag', x: START[0], y: START[1] - 40, to: [[x,
      y - 50 * s]] }] : null; } } };

  // ---- แต่งประโยคเอง: เลือก ใคร ทำอะไร อะไร แล้วพิมพ์ ตัวละครทำตามประโยค
  const CX = [420, 640, 860], CY = 104, rowY = (i) => 150 + i * 62, trio = (st) => st.sets[st.k];
  const cards = (c, st) => { const h = Hint.state().trail ? st.sel.indexOf(null) : -1; CX.forEach((x, j) => { if (j === h) Scene.halo(c, x, 222, 190, 0.8);
    U.put(c, 'cards' + j, 260, 300, x, CY + 118, 1, (d) => { U.card(d, -104, -118, 208, 236, 'cream', 14);
      U.text(d, T.play.s4z5.ask[j], 0, -84, 26, '#c9502c'); });
    trio(st)[j].forEach((w, i) => { const on = st.sel[j] === i, y = rowY(i); c.fillStyle = on ? '#ffd45a' : '#fff'; B(x - 88, y, 176, 54, 10)(c); c.fill();
      if (j !== 1) Art.story(c, w, x - 56, y + 50, 0.33); U.text(c, w, x + (j === 1 ? 0 : 24), y + 38, w.length > 5 ? 28 : 34, on ? '#2f8a3e' : U.PLUM); }); });
  const s = st.sel.map((i, j) => (i === null ? '' : trio(st)[j][i])).join(''), w = U.width(c, s + '...', 42);
    U.put(c, 'saybar', 540, 140, 640, 399, 1, (d) => U.card(d, -240,
    -37, 480, 74, 'cream')); U.text(c, s, 640 - w / 2, 414, 42, U.PLUM, 'left'); U.text(c, '...', 640 - w / 2 + U.width(c, s, 42), 414, 42, '#c9a890',
      'left'); };
  // ท่าทาง: u = 0-1 ตั้งแต่พิมพ์จบ  คืนที่อยู่ของคน [x, ยกตัว] และวาดของ  ทุกประโยคจึงเล่นได้โดยไม่ต้องวาดทีละภาพ
  const GY = 438, AX = 500, BX = 780, thing = (c, w, x, y, s) => Art.story(c, w, x, y, s === undefined ? 1.1 : s),
    walk = (st) => (Scene.lite ? 0 : Math.abs(Math.sin(st.t * 11)) * 14);
  const bubble = (c, x, y, r) => { O(x, y, r)(c); c.fillStyle = 'rgba(255,255,255,.55)'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#8fdcff'; c.stroke(); };
  const heart = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 14); c.bezierCurveTo(-34, -8, -16, -30, 0, -12);
    c.bezierCurveTo(16, -30, 34, -8, 0, 14); c.fillStyle = '#ff6a7a'; c.fill(); c.restore(); };
  const ACT = {
    กิน: (c, st, w, u) => { const m = ease(u * 3.4), x = AX + (BX - AX - 96) * m, bite = u < 0.36 ? 0 : Math.min(3, Math.floor((u - 0.36) * 7) + 1);
      if (bite < 3) thing(c, w, BX, GY - 24 * m, 1.1 * (1 - bite * 0.27)); if (bite && bite < 3) for (let i = 0; i < 5; i++) { O(BX - 34 + i * 11,
        GY - 26 + ((st.t * 60 + i * 9) % 26), 4)(c); c.fillStyle = '#ffe07a'; c.fill(); } if (bite === 3) heart(c, x + 58, GY - 172 - bob(st), 1);
      return [x, m < 1 && u ? walk(st) : bite && bite < 3 ? bob(st) : 0]; },
    อุ้ม: (c, st, w, u) => { const m = ease(u * 3.4), b = ease((u - 0.34) * 5), x = AX + (BX - AX - 100) * m - 110 * ease((u - 0.56) * 2.6),
      up = b === 1 || (m > 0 && m < 1)
      ? walk(st) * 0.7 : 0; if (b === 1) heart(c, x + 78, GY - 170 - bob(st), 0.9); return [x, up, () => thing(c, w, BX + (x + 30 - BX) * b,
        GY - 30 * b - Math.sin(b
        * 3.14) * 40 - up, 1.1 - 0.32 * b)]; },
    วาด: (c, st, w, u) => { const m = ease((u - 0.1) * 1.5), x = BX, y = GY - 78; U.put(c, 'easel', 240, 260, x, y, 1, (d) => { for (const e of [-1,
      1]) Q.line(d, [[e * 20,
      -70], [e * 62, 78]], 9, '#8a5430'); U.card(d, -76, -78, 152, 128, 'cream', 8); }); c.save(); c.beginPath(); c.rect(x - 74, y - 76, 148 * m, 124);
        c.clip();
      thing(c, w, x, y + 50, 0.98); c.restore(); if (m > 0 && m < 1) { const px = x - 74 + 148 * m, py = y - 14 + Math.sin(st.t * 14) * 44;
        Q.line(c, [[px, py], [px - 34, py + 26]],
        10, '#5cc8d8'); } return [AX + 130, m > 0 && m < 1 ? bob(st) : 0]; },
    ล้าง: (c, st, w, u) => { const on = u > 0.12 && u < 0.86, m = ease(u * 5); thing(c, w, BX + (on ? Math.sin(st.t * 16) * 5 : 0), GY);
      if (on) for (let i = 0; i < 9; i++) { const a
      = (st.t * 0.8 + i * 0.29) % 1; bubble(c, BX - 56 + ((i * 37) % 112) + Math.sin(st.t * 3 + i) * 6, GY - 8 - a * 128, 7 + (i % 3) * 5); }
    if (u >= 0.86) for (const [x, y] of [[-52, -104], [50, -92], [0, -132]]) U.small(c, D.starDraw, BX + x, GY + y, 0.34);
      return [AX + (BX - AX - 112) * m, on ? bob(st) : 0]; },
    ลาก: (c, st, w, u) => { const m = ease(u * 1.2), x = AX + 60 - 150 * m, ox = BX - 60 - 150 * m;
      Q.curve(c, [x + 34, GY - 44, (x + ox) / 2, GY - (u ? 40 : 14), ox - 36, GY - 28], 6,
      '#a8683c'); thing(c, w, ox, GY - (m > 0 && m < 1 ? walk(st) * 0.3 : 0)); return [x, m > 0 && m < 1 ? walk(st) : 0, null, true]; },
    ดัน: (c, st, w, u) => { const a = ease(u * 5), m = ease((u - 0.2) * 1.4), ox = 700 + 190 * m, x = AX + (610 - AX) * a + 190 * m; thing(c, w, ox, GY);
      if (m > 0 && m < 1) for (let i = 0; i < 3; i++) { O(ox - 50 - i * 18, GY - 6 - i * 4, 9 - i * 2)(c); c.fillStyle = 'rgba(255,240,210,.6)'; c.fill(); }
      return [x, u && m < 1 ? walk(st) * 0.6 : 0]; }
  };
  Ty.acts = Object.keys(ACT);
  const play = (c, st) => { const [who, act, what] = st.sel.map((i, j) => trio(st)[j][i]), u = done(st) ? (over(st) && st.phase === 'over' ? 1 : Math.min(1,
    (st.t - st.solved) / 3)) : 0;
    c.save(); Scene.gap(c); const [x, up, after, back] = ACT[act](c, st, what, u); Art.story(c, who, x, GY - up, 1.08, back && u > 0); if (after) after();
      c.restore(); };
  K.tell = { solo: true, tiles: [640, 196, 76, 640], card: [776, 118], dark: () => 0.5, glow: () => ({ x: 640, y: 330, r: 860, a: 1 }), burst: () => [640, 196],
    icon: (c, on) => { c.save(); if (!on) c.globalAlpha = 0.42; c.scale(1, 1); V.piece(c, B(-50, -30, 100, 56, 14), on ? '#ffe07a' : '#d8c8dc', 6);
      V.piece(c, V.poly([[-20, 24], [6, 24], [-22, 44]]), on ? '#ffe07a' : '#d8c8dc', 2); for (const x of [-24, 0, 24]) { O(x, -2, 6)(c);
        c.fillStyle = U.PLUM; c.fill(); }
      c.restore(); }, hide: (st) => st.locked(), prep: (st) => { st.sel = [null, null, null]; },
    cast: (c, st, hop) => { Scene.actor(c, 'wab', st.mood, 98, 236, 1.75, hop(1)); K.worm(c, st, 1040, 2.0, hop(0)); },
    front: (c, st) => { if (!st.sel.includes(null)) play(c, st); else if (!over(st)) cards(c, st); },
    mate: { event: (st, kind, e) => { if (kind !== 'down' || e.button !== 'left') return null; const j = CX.findIndex((x) => Math.abs(e.x - x) < 96),
      i = [0, 1, 2].findIndex((n) => e.y > rowY(n) - 3 && e.y < rowY(n) + 58); if (j < 0 || i < 0) return null; st.sel[j] = i;
        if (st.sel.includes(null)) return 'step';
      st.words[st.k] = st.sel.map((n, q) => trio(st)[q][n]).join(''); st.w = Ty.word(st.words[st.k]); return 'ok'; }, draw: () => 0,
    bot: (st) => { const j = st.sel.indexOf(null); return [{ do: 'click', x: CX[j], y: rowY((st.k + j) % 3) + 27 }]; } } };
})();
