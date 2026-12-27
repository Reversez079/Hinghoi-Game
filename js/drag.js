// ท่าลาก: carry คลิกหยิบแล้วคลิกวาง, drag กดค้างอุ้มไปปล่อย, road กดค้างลากรถตามทาง  ใช้ใน act ของโซน
// ท่าของวิธีเล่นซ้ำอยู่ js/drag-more.js  ช่องของท่าดูหัวไฟล์ js/acts.js  ของทุกชิ้นวาดใน above (canvas บน) ฉากจึงไม่ต้องวาดใหม่ตอนลาก โซนใส่ bare: true,
//   look: () => 0 ในวิธีเล่น
// ด่านส่ง layout ที่คืน { list, kit }
//   carry: เป้า { x, y, s, need ชนิด } kit.bins = [{ need, x, y }]        drag: เป้า { x, y, s, need } kit.cart = { x, y }
//   kit.want = ตามใบสั่ง ชนิดไหนนับเมื่อใบสั่งยังขาด  kit.lids = ตะกร้าปิดฝา (จำลำดับ) b.open = เวลาที่เปิดฝาครั้งล่าสุด
//   road: เป้าคือไม้กั้น { x, y, s, d ระยะบนทาง } kit.road = A.road.trace(จุด) และ kit.wide = ทางกว้างกี่พิกเซล
// ปล่อยนอกหน้าต่างหรือกดพักตอนถืออยู่: tick เห็นว่าไม่มีปุ่มค้างแล้ว วางของลงตรงนั้น ไม่นับว่าพลาด
(function () {
  const Game = window.Game, Art = window.Art, A = Game.stage.acts, D = Art.paperProps, V = Art.view, U = Art.board, C = Game.config, Hint = Game.hint,
    Scene = Game.scene, In = Game.input, two = () => Game.players.two(), far = (a, x, y) => Math.hypot(a.x - x, a.y - y);
  // ชิ้นกระดาษตัดขอบ ทำครั้งเดียวแล้วใช้ซ้ำทั้งด่าน  w = กว้างของภาพ h = สูง จุด 0,0 อยู่กลางภาพ
  const cuts = {}, cut = (key, w, h, fn) => cuts[key] || (cuts[key] = V.cutout(w, h, w / 2, h / 2, fn, 1.5));
  const paste = (c, art, x, y, w, h, dim) => V.paste(c, art, x, y, w, h, 7, dim), show = (t) => Math.max(0, 1 - Math.pow(1 - t.show, 3) * 1.4);
  const fruit = (c, n, x, y, s, dim) => { if (s > 1) paste(c, cut('f' + n, 130, 140, D.fruit(n)), x, y, s * 1.3, s * 1.4, dim); };
  const wag = (st, at) => (at && !Scene.lite ? Math.max(0, 0.5 - (st.t - at)) * Math.sin(st.t * 50) * 16 : 0), slide = (st) => (st.targets[0]
    ? st.targets[0].up : 0);
  const at = (st, x, y) => st.targets.filter((t) => !t.done && t.show > 0.6 && far(t, x, y) < st.reach(t)).sort((a, b) => far(a, x, y) - far(b, x, y))[0];
  const left = (e) => { if (e.button === 'right') Hint.wrongButton(); return e.button === 'left'; };
  const take = (st, t) => { st.held = t; st.next = st.targets.indexOf(t); Hint.busy(); }; // หยิบอันไหน คำใบ้ตามอันนั้น
  // สอนอยู่ไหม: ช่วงลองเอง สองครั้งแรก หรือเมื่อเด็กติด
  const teach = (st, h) => (st.plan.secret ? h.trail || h.demo : (st.n === 0 && st.first) || st.hits < C.signHits + 1 || h.trail || h.demo);
  // ตามใบสั่ง: ชนิดนี้ยังขาดอยู่ไหม ถ้าขาดให้ผลนี้แทนช่องนั้นในใบสั่ง
  const fits = (st, t, dry) => { if (!st.kit.want) return true; const i = st.targets.indexOf(t), k = st.order.findIndex((j) => !st.targets[j].done
    && st.targets[j].need === t.need); if (k < 0 || dry) return k >= 0; const was = st.order.indexOf(i); if (was >= 0) st.order[was] = st.order[k];
    st.order[k] = i; return true; };
  const gonein = (st, t, put) => t.done && (put || !st.kit.want); // ลงภาชนะแล้ว ของที่ไม่ได้สั่งยังอยู่ที่เดิมจนจบฉาก
  // ของที่ไม่ได้สั่ง กลับที่เดิม
  const reject = (st, t) => { t.shake = 0.5; st.next = st.order.find((j) => !st.targets[j].done); return 'miss'; };
  const beat = (st) => (Scene.lite ? 1 : 1.04 + Math.sin(st.t * 5) * 0.04);
  // เวลาผ่านไปเท่าไรจากการวาดครั้งก่อน ใช้เลื่อนตะกร้ากับรถให้นุ่ม
  const gone = (st) => Math.max(0, Math.min(0.1, st.t - (st.drew || 0)));
  const ease = (st, v, g, k) => { const d = gone(st); return Scene.lite || Math.abs(g - v) < 0.8 ? g
    : v + (g - v) * Math.min(1, d * k); };
  const light = (st, x, w) => { Scene.spots[1] = { x, y: 500, f: 566, w, a: 0.8 }; }; // ไฟส่องที่ปลายทาง

  // ---- คลิกหยิบ คลิกวาง  สองคน: ตะกร้าเลื่อนเป็นแถว รับได้เฉพาะใบที่อยู่ตรงจุดรับ (งาน belt)
  const binX = (st, b, i) => (two() && st.belt !== undefined ? A.carry.gate + (i - st.belt) * 170 : b.x);
  const binAt = (st, x, y) => st.kit.bins.find((b) => Math.abs(b.px - x) < 84 && y > b.y - 74 && y < b.y + 66);
  const put = (st, b) => { const h = st.held; if (!st.free(h)) return null; b.open = st.t;
    if (!fits(st, h)) { b.no = st.t; st.held = null; return reject(st, h); }
    if (!st.kit.want && b.need !== h.need) { b.no = st.t; b.open = -9; h.back = { x: b.px, y: b.y - 40, at: st.t }; return 'miss'; } // กลิ้งกลับมาติดปลายไม้
    h.drop = [In.tip.x - 12, In.tip.y - 10]; h.bin = b; h.x = b.px; h.y = b.y - 40; st.held = null; return h; };
  A.carry = {
    how: 'left', gate: 680, begin: (st) => { st.held = null; st.kit.bins.forEach((b, i) => { b.px = binX(st, b, i); });
      light(st, st.kit.bins.reduce((n, b) => n + b.x, 0) / st.kit.bins.length, 1.2 + st.kit.bins.length * 0.5); },
    down: (e, st) => { if (!left(e)) return null; st.press = { x: e.x, y: e.y }; const h = st.held, b = binAt(st, e.x, e.y), f = at(st, e.x, e.y);
      if (h && b) return put(st, b);
      if (!f || f === h) return 'miss'; take(st, f); return null; }, // ถืออยู่แล้วคลิกผลอื่น เปลี่ยนไปถือผลนั้น
    // เด็กที่กดค้างลากมาเลยก็ใช้ได้
    up: (e, st) => { const b = st.held && far(st.press, e.x, e.y) > 60 && binAt(st, e.x, e.y); return b ? put(st, b) : null; },
    above: (c, st) => {
      const y = slide(st), h = Hint.state(), held = st.held, tell = held && st.phase === 'play' && teach(st, h);
      st.kit.bins.forEach((b, i) => { b.px = ease(st, b.px, binX(st, b, i), 9); const x = b.px + wag(st, b.no), e = show(st.targets[0]);
        const dim = st.phase !== 'play' || (held && (!tell || b.need === held.need)) ? 0 : 0.3;
        paste(c, cut('b' + (b.sign || b.need), 260, 170, (d) => { d.translate(0, 45); D.crate(b.need, b.sign)(d); }), x, b.y + y, 250 * e, 163 * e, dim);
        const lift = st.kit.lids ? A.carry.lid(c, st, b, x, y, e) : 1, got = lift > 0.3 ? st.targets.filter((t) => t.bin === b) : []; c.save();
          c.beginPath(); c.rect(x - 90, b.y + y - 200, 180, 174); c.clip(); // โผล่พ้นขอบตะกร้า
        got.forEach((t, k) => { const u = Math.min(1, (st.t - t.at) / 0.28), q = Scene.lite ? 1 : u * u, gx = x + [0, -40, 40, -20, 20, 0][k % 6],
          gy = b.y + y - (k > 2 ? 62 : 40); fruit(c, t.need, t.drop[0] + (gx - t.drop[0]) * q, t.drop[1] + (gy - t.drop[1]) * q, 56); }); c.restore(); });
      st.targets.forEach((t, i) => { if (gonein(st, t, t.bin) || t === held || (two() && t === st.wing)) return;
        const next = i === st.next && st.phase === 'play' && !held && !st.plan.secret;
        fruit(c, t.need, t.x + (t.shake ? Math.sin(t.shake * 50) * 9 * t.shake : 0), t.y + t.up, t.s * t.big * show(t) * (next ? beat(st) : 1),
          held ? 0.3 : 0); });
    },
    front: (c, st) => { const t = st.held; if (!t) return; let x = In.tip.x - 12, y = In.tip.y - 10; const b = t.back, u = b ? (st.t - b.at) / 0.5 : 1;
      if (u < 1 && !Scene.lite) { x = b.x + (x - b.x) * u; y = b.y + (y - b.y) * u - Math.sin(u * 3.14) * 90; } fruit(c, t.need, x, y, t.s * 1.05); },
    point: (st, t, h) => { if (!st.held) return { x: t.x, y: t.y, r: t.s * 0.5 }; if (!teach(st, h) || !st.mate(t) || !fits(st, t, 1)) return null;
      const b = st.kit.bins.find((o) => o.need === t.need) || st.kit.bins[0]; return { x: b.px, y: b.y - 12, r: 60, side: 'up' }; },
    bot: (st, t) => { if (!st.held) return [{ do: 'click', x: t.x, y: t.y }]; const i = Math.max(0,
      st.kit.bins.findIndex((o) => o.need === t.need)), b = st.kit.bins[i];
      return Math.abs(b.px - binX(st, b, i)) < 1 ? [{ do: 'click', x: b.px, y: b.y }] : null; }
  };

  // ---- กดค้างอุ้มไปปล่อยในรถ  สองคน: คนแป้นขับรถมาที่จุดจอด (งาน haul)
  const seat = () => ({ x: Math.max(190, Math.min(1090, In.tip.x + A.drag.grab.x)), y: Math.max(140, Math.min(590, In.tip.y + A.drag.grab.y)) });
  const cartNear = (st, p) => Math.abs(p.x - st.cart.x) < C.drag.pull && Math.abs(p.y - (st.cart.y - 36)) < C.drag.pull;
  const lay = (st) => { const h = st.held; st.held = null; Object.assign(h, seat()); st.live = true; return h; }; // วางตรงที่ปล่อย
  const load = (st, t) => { t.drop = [t.x, t.y]; t.x = st.cart.x; t.y = st.cart.y - 50; return t; };
  A.drag = {
    how: 'hold', grab: { x: 0, y: 0 },
    begin: (st) => { const k = st.kit.cart; st.held = null; st.cart = { x: st.cart || st.n ? 1260 : k.x, y: k.y, to: k.x }; light(st, k.x, 1.7); },
    down: (e, st) => { if (!left(e)) return null; const t = at(st, e.x, e.y); if (!t) return 'miss'; A.drag.grab = { x: t.x - e.x, y: t.y - e.y };
      t.home = t.home || { x: t.x, y: t.y }; take(st, t); return null; },
    up: (e, st) => { if (!st.held) return null; const t = lay(st); if (!cartNear(st, t)) return 'miss';
      if (!fits(st, t)) { Object.assign(t, t.home); return reject(st, t); }
      if (!st.free(t)) { t.wait = 1; return null; } return load(st, t); },
    // ของที่วางรอไว้ตรงรถตอนเพื่อนยังไม่พร้อม พอเพื่อนพร้อมก็ลงรถเอง
    tick: (st) => { if (st.held && In.button !== 'left') lay(st);
      return st.targets.filter((t) => t.wait && !t.done && t !== st.held && cartNear(st, t) && st.mate(t)).slice(0, 1).map((t) => load(st, t)); },
    // รถอยู่ตรงไหน รอบใหม่วิ่งเข้ามาจากขวา จบฉากแล้ววิ่งไปส่งของ
    above: (c, st) => {
      const v = st.cart, h = st.held, p = h && seat(), hot = h && cartNear(st, p), y = v.y; if (!two()) v.to = st.kit.cart.x;
      v.x = ease(st, v.x, v.to, 6); const x = v.x + slide(st), roll = Math.abs(v.to - v.x) > 2 && !Scene.lite ? Math.sin(st.t * 30) * 2 : 0,
        hop = st.phase === 'end' && !Scene.lite ? Math.abs(Math.sin(st.t * 5)) * 16 : 0;
      c.drawImage(Art.friend('snail', 'awake').img, x, y - 50 - 168 - hop, 336, 336); const got = st.targets.filter((t) => t.drop).sort((a, b) => a.at - b.at);
      const pile = got.filter((t) => st.t - t.at > 0.22 || Scene.lite).map((t) => t.need), k = hot ? 1.06 : 1;
      paste(c, cut('c' + pile.join(), 320, 240, (d) => { d.translate(0, 82); D.cart(pile)(d); }), x, y - 26 + roll, 384 * k, 288 * k);
      got.slice(pile.length).forEach((t) => { const u = (st.t - t.at) / 0.22; fruit(c, t.need, t.drop[0] + (x - t.drop[0]) * u, t.drop[1]
        + (y - 60 - t.drop[1]) * u - Math.sin(u * 3.14) * 30, t.s); });
      st.targets.forEach((t, i) => { if (gonein(st, t, t.drop) || t === h) return;
        const next = i === st.next && st.phase === 'play' && !h && !st.plan.secret;
        fruit(c, t.need, t.x + (t.shake ? Math.sin(t.shake * 50) * 9 * t.shake : 0), t.y, t.s * t.big * show(t) * (next ? beat(st) : 1), h ? 0.3 : 0); });
    },
    front: (c, st) => { const h = st.held; if (h) { const p = seat(); fruit(c, h.need, p.x, p.y, h.s * h.big * 1.12); } },
    point: (st, t, h) => { const k = { x: st.cart.x, y: st.cart.y - 46 }; if (st.held) return teach(st, h) && st.mate(t) && fits(st, t, 1) ? { ...k, r: 74,
      side: 'up' }
      : null;
      return { x: t.x, y: t.y, r: t.s * 0.55, path: [[t.x, t.y], [k.x, k.y]] }; },
    bot: (st, t) => (Math.abs(st.cart.x - st.cart.to) > 1 ? null : [{ do: 'drag', x: t.x, y: t.y, to: [[(t.x + st.cart.x) / 2, (t.y + st.cart.y) / 2 - 40],
      [st.cart.x, st.cart.y - 40]] }])
  };

  // ---- ลากรถตามทาง: ออกนอกทาง รถหยุดรอ กลับมาที่รถแล้วไปต่อ  ไม้กั้นคือเป้า สองคน: คนแป้นยก (งาน bar)
  const STEP = 6, K = 0.74, on = (R, d) => R[Math.max(0, Math.min(R.length - 1, Math.round(d / STEP)))];
  // เส้นโค้งผ่านทุกจุด (Catmull-Rom) แบ่งเป็นช่วงละ STEP พิกเซล
  const trace = (p) => { const out = [p[0]]; let last = p[0], acc = 0; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i],
    e = p[i + 1], f = p[i + 2] || e; for (let k = 1; k <= 120; k++) { const u = k / 120, q = [0, 1].map((j) => 0.5 * (2 * b[j] + (e[j] - a[j]) * u
      + (2 * a[j] - 5 * b[j] + 4 * e[j] - f[j]) * u * u + (3 * b[j] - a[j] - 3 * e[j] + f[j]) * u * u * u)); acc += Math.hypot(q[0] - last[0], q[1] - last[1]);
    last = q; if (acc >= STEP) { out.push(q); acc -= STEP; } } } return out; };
  let sheet = null, drawn = null, long = 0; const roadArt = (kit) => { if (drawn !== kit || long !== kit.tail.length) { drawn = kit;
    long = kit.tail.length; if (!sheet) sheet = Art.paper.canvas(944, 210);
    sheet[1].clearRect(0, 0, 944, 210); sheet[1].save(); sheet[1].translate(-168, -420); D.road(kit.tail, kit.wide)(sheet[1]); sheet[1].restore(); }
  return sheet[0]; };
  // ถึงด่านแล้วและผ่านได้ไหม เป็ดยังข้ามอยู่รถต้องรอ
  const through = (st, t) => st.cart.d >= t.d - STEP && (!t.ducks || A.road.open(st, t));
  // มืออยู่ตรงไหนของทาง v.hand = มือไปถึงระยะไหนแล้ว แยกจากรถที่อาจรออยู่ที่ไม้กั้น  มืออยู่บนรถหรือบนทาง รถวิ่งไปหาเอง ไม่ต้องกดใหม่
  const roll = (st, x, y, max) => { const R = st.kit.road, v = st.cart, t = st.targets[st.next], far0 = v.hand = Math.max(v.hand || 0, v.d); let best = 1e9,
    to = v.d; for (let d = Math.max(0, v.d - 160), z = Math.min((R.length - 1) * STEP, far0 + C.road.ahead); d <= z; d += STEP) { const q = on(R, d),
      dy = y - q[1],
      m = Math.hypot(q[0] - x, dy > 0 ? dy : Math.min(0, dy + C.road.high)) + Math.abs(d - far0) * 0.02; if (m < best) { best = m; to = d; } }
  if (best > st.kit.wide / 2 + C.road.slack && far(A.road.body(st), x, y) > C.road.grab) { if (!v.out) v.out = st.t; return null; }
  v.out = v.told = 0; v.hand = Math.max(v.d, to = to > t.d - 20 && to < t.d ? t.d : to); v.d = Math.max(v.d, Math.min(to, t.d, v.d + max)); return through(st,
    t) ? t : null; };
  // ไล่ตามรอยมือทีละนิด ลากเร็วก็ไม่หลุดโค้ง  ผ่านไม้กั้นแล้วหยุดก่อน เฟรมหน้าไล่ต่อเอง
  const follow = (st, max) => { const a = st.last, e = st.aim, n = Math.max(1, Math.ceil(Math.hypot(e.x - a.x, e.y - a.y) / 10));
    for (let i = 1; i <= n; i++) { st.last = { x: a.x + ((e.x - a.x) * i) / n, y: a.y + ((e.y - a.y) * i) / n };
      const t = roll(st, st.last.x, st.last.y, max); if (t) return t; } return null; };
  A.road = {
    how: 'hold', trace, on, step: STEP,
    begin: (st) => { st.held = null; st.cart = { d: 0, out: 0, told: 0 }; Scene.spots[1] = { x: 940, y: 470, f: 580, w: 1.5, a: 0.7 }; },
    body: (st) => { const p = on(st.kit.road, st.cart.d); return { x: p[0], y: p[1] - 40 }; },
    down: (e, st) => { if (!left(e)) return null; if (far(A.road.body(st), e.x, e.y) > C.road.grab) return 'miss';
      st.held = st.targets[st.next]; st.last = st.aim = { x: e.x, y: e.y }; st.cart.hand = st.cart.d; Hint.busy(); return null; },
    move: (e, st) => { if (!st.held) return null; st.aim = { x: e.x, y: e.y }; return follow(st, 24); },
    up: (e, st) => { st.held = null; st.cart.out = 0; return null; },
    tick: (st, dt) => { const v = st.cart; if (st.held && In.button !== 'left') { st.held = null; v.out = 0; }
      if (st.held) follow(st, C.road.speed * dt); // มือนิ่งแล้ว รถยังวิ่งไปหา
      if (st.held && v.out && !v.told && st.t - v.out > C.road.wait) { v.told = st.t; st.miss(null); }
      const t = st.targets[st.next]; return through(st, t) ? [t] : []; }, // จอดรออยู่ที่ไม้กั้น เพื่อนยกเมื่อไรก็ผ่านเมื่อนั้น
    // ไม้กั้นเปิดอยู่ไหม คนเดียววับยกให้เมื่อรถมาใกล้
    open: (st, t) => t.done || (t.ducks ? A.road.crossed(st, t) : t === st.targets[st.next] && (two() ? !!st.hush : t.d - st.cart.d < 130)),
    above: (c, st) => {
      const y = slide(st), e = show(st.targets[0]), v = st.cart, R = st.kit.road, p = on(R, v.d), n = on(R, v.d + 30), h = Hint.state();
      c.globalAlpha = Math.max(0, Math.min(1, e)); c.drawImage(roadArt(st.kit), 168, 420 + y); c.globalAlpha = 1;
      if (st.phase === 'play' && (teach(st, h) || v.out) && st.kit.full !== false) { c.fillStyle = '#fff3a8'; for (let i = 0; i < 4; i++) { // ลูกศรบอกทางไปต่อ
        const d = v.d + 96 + i * 34 + (Scene.lite ? 0 : (st.t * 40) % 34); if (d > st.targets[st.next].d) break; const a = on(R, d), b = on(R, d + 12);
        c.save(); c.translate(a[0], a[1]); c.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); V.poly([[-8, -13], [12, 0], [-8, 13]])(c); c.fill(); c.restore(); } }
      if (st.phase === 'play' && st.held && v.out) { const q = on(R, v.d); // มือหลุดทาง: ทางข้างหน้าสว่าง เชือกโยงรถกับมือ
        c.save(); c.lineCap = c.lineJoin = 'round'; c.globalAlpha = 0.5; c.strokeStyle = '#ffe07a'; c.lineWidth = st.kit.wide - 16; c.beginPath();
        c.moveTo(...q); for (let d = v.d; d <= v.d + C.road.ahead; d += STEP * 3) c.lineTo(...on(R, d)); c.stroke(); c.globalAlpha = 1; c.lineWidth = 7;
        c.setLineDash([4, 16]); c.beginPath(); c.moveTo(q[0], q[1] - 50); c.lineTo(st.aim.x, st.aim.y); c.stroke(); c.restore();
        if (st.t - v.out > C.road.wait) U.putSign(c, Math.max(300, q[0]), q[1] - 116, 'up', Game.text.onRoad, 'hold'); }
      const dt = gone(st), bar = (t) => { const up = A.road.open(st, t);
        t.lift = Scene.lite ? +up : Math.max(0, Math.min(1, (t.lift || 0) + (up ? 7 : -7) * dt));
        c.save(); c.translate(0, y); D.barrier(c, t.a, t.b, t.lift * t.lift); c.restore(); };
      st.targets.forEach((t) => { if (t.show > 0.5 && t.a) bar(t); });
      const wob = v.out && st.held ? Math.sin(st.t * 40) * 3 : 0, bob = st.held && !v.out && !Scene.lite ? Math.sin(v.d / 9) * 1.6 : 0,
        k = K * e * (st.held || st.phase !== 'play' ? 1 : beat(st)); c.save(); c.translate(p[0] + wob, p[1] + y - 40 + bob);
      c.rotate(Math.atan2(n[1] - p[1], n[0] - p[0]) * 0.35); // เอียงตามทางขึ้นลง
      paste(c, cut('road' + (st.kit.pile || 5), 320, 240, (d) => { d.translate(0, 82); D.cart(st.kit.pile || 5)(d); }), 0, -11, 320 * k, 240 * k); c.restore();
    },
    point: (st, t, h) => { if (st.held && !(st.cart.out && h.trail)) return null; const b = A.road.body(st),
      path = [0, 40, 80, 120, 160].map((d) => { const q = on(
      st.kit.road, Math.min(t.d, st.cart.d + d)); return [q[0], q[1] - 40]; }); return { ...b, r: 62, side: 'up', path }; },
    bot: (st, t) => { const b = A.road.body(st), to = []; for (let d = st.cart.d + 30; d < t.d + 24; d += 30) { const q = on(st.kit.road, d);
      to.push([q[0], q[1] - 40]); } return [{ do: 'drag', x: b.x, y: b.y, to, steps: 1, ms: t.ducks && !two() ? A.road.left(t) : 0 }]; }
  };
  // เรียกท้ายการวาดทุกเฟรม จำเวลาไว้ให้ ease
  const timed = (k) => { const draw = A[k].above; A[k].above = (c, st) => { draw(c, st); st.drew = st.t; }; }; ['carry', 'drag', 'road'].forEach(timed);
  Game.drag = { two, far, cut, paste, fruit, show, slide, at, left, take, teach, beat, ease, light, seat, lay, timed, STEP }; // ให้ js/drag-more.js ใช้
})();
