// ท่าลากของวิธีเล่นซ้ำด่าน 3: ฝาตะกร้า (จำลำดับ) jig ต่อชิ้นกระดาษ เป็ดข้ามทาง (ของขยับ) sketch วาดทางเองแล้วพารถวิ่ง (คิดเอง)
//   jig: เป้า { x, y, s, k ช่องที่ถูก, turns หมุนไปกี่ 90 องศา (สองคนเท่านั้น) } kit = { cols, w, h ขนาดชิ้น, pic ลำดับใน D.JIG }
//   เป็ด: เป้าของ road ที่มี ducks: { x, back, front } y ข้างรั้วและข้างเวที  sketch: kit = { road, tail, wide, full, start, goal, fruits, pile }
(function () {
  const Game = window.Game, Art = window.Art, A = Game.stage.acts, D = Art.paperProps, V = Art.view, U = Art.board, C = Game.config, T = Game.text,
    Hint = Game.hint, Scene = Game.scene, In = Game.input, { two, far, cut, paste, fruit, show, slide, at, left, take, teach, ease, light, seat, lay, timed,
      STEP } = Game.drag;
  const soft = (u) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };

  // ---- ฝาตะกร้า ตอนให้ดูเปิดทุกใบ วางถูกใบไหนใบนั้นเปิดแวบหนึ่ง จบฉากเปิดหมด  คืนค่าว่าเปิดอยู่แค่ไหน 0-1
  A.carry.lid = (c, st, b, x, y, e) => {
    const open = st.phase !== 'play' || st.t - (b.open || -9) < 1.3; b.lift = ease(st, (b.lift === undefined ? 1 : b.lift) * 100, open ? 100 : 0, 8) / 100;
    const up = b.lift, sit = b.y + y; if (st.phase === 'show' && up > 0.5) for (const [dx, k] of [[-24, 0], [26, 2]]) { c.save(); c.beginPath();
      c.rect(x - 90, sit - 150, 180, 124); c.clip(); fruit(c, b.need, x + dx, sit - 44 + k, 58 * e); c.restore(); }
    if (up < 0.98) { c.globalAlpha = 1 - up; paste(c, cut('lid', 260, 170, (d) => { d.translate(0, 45); D.lid(d); }), x, sit - up * 60, 250 * e, 163 * e);
      c.globalAlpha = 1; } return up; };

  // ---- ต่อชิ้นกระดาษ กรอบรูปอยู่ขวา ชิ้นกระจายอยู่ซ้าย
  const MID = [836, 282], hole = (kit, k) => { const { cols, w, h } = kit; return { x: MID[0] + ((k % cols) - (cols - 1) / 2) * w,
    y: MID[1] + (Math.floor(k / cols) - 0.5) * h }; };
  // ช่องที่อยู่ใต้ชิ้นที่ถือ
  const under = (st, p) => { const { cols, w, h } = st.kit; for (let k = 0; k < cols * 2; k++) { const q = hole(st.kit, k);
    if (Math.abs(q.x - p.x) < w / 2 && Math.abs(q.y - p.y) < h / 2) return k; } return -1; };
  const snap = (st, t) => Object.assign(t, hole(st.kit, t.k), { wait: 0 });
  // รูปวาดครั้งเดียวต่อฉาก แล้วตัดเป็นชิ้น  สองแถวเสมอ
  const shot = (kit) => { if (kit.img) return kit.img; const [v, c] = Art.paper.canvas(612, 408); c.scale(1.5, 1.5); D.JIG[kit.pic].draw(c);
    return (kit.img = v); };
  const tile = (c, st, t, x, y, a, z) => { const { cols, w, h } = st.kit, img = shot(st.kit); c.save(); c.translate(x, y); c.rotate(a); c.scale(z, z);
    U.put(c, 'tile' + w, w + 50, h + 50, 0, 0, 1, (d) => V.piece(d, V.box2(-w / 2 - 5, -h / 2 - 5, w + 10, h + 10, 8), '#fff8e6', 7));
    c.drawImage(img, (t.k % cols) * w * 1.5, Math.floor(t.k / cols) * h * 1.5, w * 1.5, h * 1.5, -w / 2, -h / 2, w, h); c.restore(); };
  A.jig = {
    how: 'hold', hole, begin: (st) => { st.held = null; light(st, MID[0], 2); },
    down: (e, st) => { if (!left(e)) return null; const t = at(st, e.x, e.y); if (!t) return 'miss'; A.drag.grab = { x: t.x - e.x, y: t.y - e.y };
      t.home = t.home || { x: t.x, y: t.y }; t.wait = 0; st.press = { x: e.x, y: e.y }; take(st, t); return null; },
    up: (e, st) => { if (!st.held) return null; const t = lay(st), k = under(st, t); if (far(st.press, e.x, e.y) < 16) return 'miss'; // แค่คลิก
      if (k < 0 || st.targets.some((o) => o.done && o.k === k)) return null; // วางพักไว้ตรงไหนก็ได้
      if (k !== t.k) { Object.assign(t, t.home); t.shake = 0.5; return 'miss'; }
      snap(st, t); if (!st.free(t)) { t.wait = 1; return null; } return t; },
    // ตรงช่องแล้วแต่ยังเอียง รอเพื่อนหมุน
    tick: (st) => { if (st.held && In.button !== 'left') lay(st); return st.targets.filter((t) => t.wait && !t.done && t !== st.held && st.mate(t)).slice(0, 1)
      .map((t) => snap(st, t)); },
    above: (c, st) => {
      const { cols, w, h: s } = st.kit, y = -slide(st), W = cols * w, h = st.held, p = h && seat(), e = show(st.targets[0]), full = st.phase !== 'play';
      U.put(c, 'album' + cols, W + 100, s * 2 + 100, MID[0], MID[1] + y, 1, (d) => { V.piece(d, V.box2(-W / 2 - 20, -s - 20, W + 40, s * 2 + 40, 16),
        '#a8683c', 9);
        d.fillStyle = '#6b4a63'; V.box2(-W / 2 - 6, -s - 6, W + 12, s * 2 + 12, 8)(d); d.fill(); d.setLineDash([12, 10]); d.lineWidth = 4;
        d.strokeStyle = 'rgba(255,246,214,.5)'; for (let k = 0; k < cols * 2; k++) { V.box2(-W / 2 + (k % cols) * w + 10, (k < cols ? -s : 0) + 10, w - 20,
          s - 20,
          10)(d); d.stroke(); } });
      const k = p ? under(st, p) : -1; if (k >= 0) { const q = hole(st.kit, k); c.strokeStyle = '#ffcf4a'; c.lineWidth = 8; c.setLineDash([14, 10]);
        V.box2(q.x - w / 2 + 9, q.y - s / 2 + 9, w - 18, s - 18, 10)(c); c.stroke(); c.setLineDash([]); }
      const got = st.targets.filter((t) => t.done), rest = st.targets.filter((t) => !t.done && t !== h);
      got.forEach((t) => tile(c, st, t, t.x, t.y + y, 0, 1 + Math.sin(t.jump * 3.14) * 0.08));
      if (full) { const a = soft((st.t - Math.max(...got.map((t) => t.at))) * 1.6); c.globalAlpha = a; c.drawImage(shot(st.kit), MID[0] - W / 2,
        MID[1] - s + y, W,
        s * 2); c.globalAlpha = 1; }
      rest.forEach((t) => { const x = t.x + (t.shake ? Math.sin(t.shake * 50) * 9 * t.shake : 0), next = !st.plan.secret && t === st.targets[st.next];
        tile(c, st, t, x, t.y, spin(st, t) + (t.wait ? 0 : t.tilt), (t.wait ? 1 : 0.86) * e * (next ? 1.03 : 1)); });
    },
    front: (c, st) => { const h = st.held; if (h) { const p = seat(); tile(c, st, h, p.x, p.y, spin(st, h), 1); } },
    point: (st, t, h) => { const q = hole(st.kit, t.k); if (st.held) return teach(st, h) && st.mate(t) ? { ...q, r: 60, side: 'up' } : null;
      return t.wait ? null : { x: t.x, y: t.y, r: t.s * 0.5, path: [[t.x, t.y], [q.x, q.y]] }; },
    bot: (st, t) => { const q = hole(st.kit, t.k); return t.wait ? null : [{ do: 'drag', x: t.x, y: t.y, to: [[q.x, q.y]] }]; }
  };
  // มุมของชิ้น เล่นคนเดียวตั้งตรงเสมอ
  const spin = (st, t) => { const want = two() ? (t.turns || 0) * 90 : 0; t.ang = ease(st, t.ang === undefined ? want : t.ang, want, 12);
    return (t.ang * 3.1416) / 180; };

  // ---- เป็ดแม่ลูกข้ามทาง  คนเดียว: เดินเมื่อรถมาจอดรอและเด็กยังกดค้าง  สองคน: เดินไปมาเอง คนแป้นกด Space ให้รอข้างทาง (งาน quack)
  const cross = () => C.zones.s3z3.move.cross[Game.rounds.level('s3z3')], side = (t) => t.walk === 0 || t.walk === 1;
  const near = (st, t) => t === st.targets[st.next] && t.d - st.cart.d < 90;
  Object.assign(A.road, {
    crossed: (st, t) => (two() ? !!st.hush && side(t) : t.walk >= 1), near, left: (t) => ((1 - t.walk) * cross() * 1150) / C.speed + 120,
    march: (st, t, dt) => { if (!t.ducks || t.done || st.phase !== 'play') return; if (two()) { if (t.rest > 0) { t.rest -= dt; return; }
      if (st.hush && side(t)) return; if (side(t)) t.dir = t.walk ? -1 : 1; t.walk = Math.max(0, Math.min(1, t.walk + ((t.dir || 1) * dt) / cross()));
      if (side(t)) t.rest = 0.5; } else if (near(st, t) && st.held) { t.walk = Math.min(1, t.walk + dt / cross()); Hint.busy(); } },
    flock: (c, st, t) => { // แม่นำ ลูกสามตัวตามห่าง ๆ พ้นทางแล้วค่อย ๆ เดินจากไป
      const { x, back, front } = t.ducks, y = slide(st), gone = t.done ? Math.max(0, 1 - (st.t - t.at) / 1.1) : 1; if (!gone || t.show < 0.5) return;
      const move = !Scene.lite && !side(t) && (two() || st.held), list = [3, 2, 1, 0].map((i) => { const u = soft(t.walk * 1.45 - i * 0.15); return [i,
        x + i * 30 + 10 - (t.done && !two() ? (1 - gone) * 50 : 0), back + (front - back) * u - (move ? Math.abs(Math.sin(st.t * 9 + i)) * 6 : 0)]; });
      c.globalAlpha = gone; list.sort((a, b) => a[2] - b[2]).forEach(([i, dx, dy]) => paste(c, cut('duck' + !i, 170, 140, D.duck(i > 0)), dx, dy + y - 24, 160,
        132)); c.globalAlpha = 1; if (st.phase !== 'play' || t.done || !near(st, t)) return; const say = two() ? st.hush && side(t) ? T.ducks.ok : ''
        : t.walk < 1 ? T.ducks.quack : ''; if (say) U.put(c, 'say' + say, 240, 80, Math.min(1010, x + 176), back - 56 + y, 1, (d) => { const w = U.width(d,
          say, 27) + 32;
        V.piece(d, V.box2(-w / 2, -25, w, 50, 14), two() ? '#9adcf4' : '#fff6e2', 6); U.text(d, say, 0, 10, 27); });
      if (!two() && t.walk < 1) { const b = A.road.body(st); U.putSign(c, b.x, b.y - 66, 'up', st.held ? T.ducks.wait : T.ducks.hold, ''); } }
  });

  // ---- วาดทางเอง: กดค้างลากจากธงเริ่มไปธงตลาด ทางเลี้ยวได้ไม่แคบเกินไป ปล่อยแล้วต่อจากปลายได้  สองคน: รถเดินตามทางที่วาดได้เลย (งาน drive)
  const tail = (R) => R[R.length - 1], MAX = 700;
  const extend = (st, x, y) => { const k = st.kit, R = k.road; x = Math.max(196, Math.min(1080, x)); y = Math.max(458, Math.min(592, y));
    for (let i = 0; i < 300 && R.length < MAX; i++) { const e = tail(R), dx = x - e[0], dy = y - e[1]; if (Math.hypot(dx, dy) < 26) break;
      let d = Math.atan2(dy, dx) - k.aim; d = Math.atan2(Math.sin(d), Math.cos(d)); k.aim += Math.max(-0.24, Math.min(0.24, d));
      R.push([e[0] + Math.cos(k.aim) * STEP, Math.max(456, Math.min(594, e[1] + Math.sin(k.aim) * STEP))]); }
    const e = tail(R), g = k.goal; if (far({ x: g[0], y: g[1] }, x, y) > 62 && far({ x: g[0], y: g[1] }, ...e) > 40) return;
    const n = Math.max(1, Math.round(Math.hypot(g[0] - e[0], g[1] - e[1]) / STEP)); for (let i = 1; i <= n; i++) R.push([e[0] + ((g[0] - e[0]) * i) / n,
      e[1] + ((g[1] - e[1]) * i) / n]); k.full = true; st.held = null; Hint.busy(); };
  const measure = (st) => { st.targets[0].d = (st.kit.road.length - 1) * STEP; };
  A.sketch = {
    how: 'hold', begin: (st) => { A.road.begin(st); measure(st); },
    // ลบทางทั้งหมด รถกลับมาที่ธงเริ่ม
    clear: (st) => { const k = st.kit; k.road = k.tail = [k.start.slice()]; k.full = false; k.aim = 0; k.pile = []; k.fruits.forEach((f) => { f.got = 0; });
      st.held = null; st.cart = { d: 0, out: 0, told: 0 }; measure(st); },
    down: (e, st) => { if (!left(e)) return null; const k = st.kit; if (k.full) { if (two()) { st.free(st.targets[0]); return null; } return A.road.down(e,
      st); }
      const q = tail(k.road); if (far({ x: q[0], y: q[1] - 20 }, e.x, e.y) > 96) return 'miss'; st.held = st.targets[0]; Hint.busy(); return null; },
    move: (e, st) => { if (!st.held) return null; if (st.kit.full) return A.road.move(e, st); extend(st, e.x, e.y); measure(st); return null; },
    up: (e, st) => { if (st.held && st.kit.full) return A.road.up(e, st); st.held = null; return null; },
    tick: (st, dt) => { const k = st.kit, p = A.road.on(k.road, st.cart.d); k.fruits.forEach((f) => { if (!f.got && k.road.length > 3 && far(f,
      ...p) < 56) { // รถผ่านผลไม้ก็เก็บไปด้วย
        f.got = st.t; k.pile = [...k.pile, f.need]; } }); if (!k.full) { if (In.button !== 'left') st.held = null; return []; } return A.road.tick(st, dt); },
    above: (c, st) => { const k = st.kit, y = slide(st), flag = (p, t, col) => U.put(c, 'flag' + t, 240, 240, p[0], p[1] + y, show(st.targets[0]) || 0.01,
      (d) => D.wayFlag(t, col)(d)); if (st.phase === 'play' && !k.full) { const e = tail(k.road); c.strokeStyle = 'rgba(255,246,214,.7)'; c.lineWidth = 6;
        c.setLineDash([14, 14]); c.beginPath(); c.moveTo(...e); c.quadraticCurveTo((e[0] + k.goal[0]) / 2, Math.min(e[1], k.goal[1]) - 40, ...k.goal);
          c.stroke();
        c.setLineDash([]); }
      const fruits = () => k.fruits.forEach((f) => { const u = f.got ? Math.min(1, (st.t - f.got) / 0.3) : 0, b = A.road.body(st); if (u < 1) fruit(c, f.need,
        f.x + (b.x - f.x) * u, f.y + y + (b.y - 20 - f.y) * u, 50 * show(st.targets[0])); });
      A.road.above(c, st); flag([k.start[0] - 22, k.start[1]], T.sketch.from, '#a8e4b8');
      flag([k.goal[0] + 18, k.goal[1] + 8], T.sketch.to, '#ffcf4a'); fruits(); },
    point: (st, t, h) => { const k = st.kit; if (k.full) return two() ? null : A.road.point(st, t, h); if (st.held) return null; const e = tail(k.road),
      g = k.goal;
      return { x: e[0], y: e[1], r: 58, side: 'up', path: [0, 0.25, 0.5, 0.75, 1].map((u) => [e[0] + (g[0] - e[0]) * u, e[1] + (g[1] - e[1]) * u
        - Math.sin(u * 3.14) * 40]) }; },
    bot: (st, t) => { const k = st.kit; if (k.full) return two() ? null : A.road.bot(st, t); const e = tail(k.road), g = k.goal;
      return [{ do: 'drag', x: e[0], y: e[1] - 10, to: [[(e[0] + g[0]) / 2, 500], g], steps: 8 }]; }
  };
  ['jig', 'sketch'].forEach(timed);
})();
