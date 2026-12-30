// หน้าต่างกระดาษบนเวที (ท่า pane) ใช้ในด่าน 5 และด่านต่อไป: เปิด ปิด ย่อ ขยาย ย้าย ปรับขนาด ทุกปุ่มทำงานจริงเหมือน Windows
// ด่านส่ง layout ที่คืน { list, kit }  kit: { rule: ชื่อกติกาใน Pane.rules, wins: [หน้าต่าง], icons: [{ x, y, W }], dock: ปุ่มบนแถบล่าง [W], dir:
//     ฮูกเดินไปทางไหน }
//   หน้าต่าง = Pane.win({ app ห้องที่เท่าไร 0-3, x, y, w, h (มุมซ้ายบน), k ขนาดปุ่ม, off: [ปุ่มที่กดไม่ได้ 0 ย่อ 1 ขยาย 2 ปิด], grip จุดจับขอบกี่พิกเซล (0 =
//     ยืดไม่ได้),
//     owls: [{ x, y จากกลางล่างของห้อง, size, mood }], min ย่ออยู่ max เต็มจอ gone ปิดอยู่, from: [x, y] ลอยออกมาจากไหน })
//   ใส่เพิ่มได้: name ชื่อแทนชื่อห้อง, pic ภาพในหน้าต่าง + home, plain ไม่มีลายผนัง, floor เห็นพื้นจากด้านบน, fix ย้ายไม่ได้, only ดึงได้แค่ขอบไหน,
//     most [กว้าง, สูง] ยืดได้ไม่เกิน, และฮูกมี hat ได้
// กติกา (js/pane-rooms.js): { on(st, e) เด็กทำอะไรไป คืนเป้าที่สำเร็จ 'miss' หรือ null, focus(st, t) => จุดที่ต้องทำตอนนี้, tick(st, dt) => [เป้าที่สำเร็จ],
//     may(st, e) false = ยังทำไม่ได้, sync(st, t) เปลี่ยนเป้า, back(c, st) วาดหลังหน้าต่าง front(c, st) วาดหน้าหน้าต่าง }
//   e = { do: icon dock owl body bar min max close dead (ปุ่มที่กดไม่ได้) move size none, W, it, moved }
//   focus ใส่ secret (คำตอบ ไม่สว่างจนกว่าจะติด) และ keep (ไม่ย้ายที่ของเป้า) ได้
//   focus คืน { part: icon dock owl bar edge หรือเลขปุ่ม 0-2, W, x, y, r, side, word, how, path เส้นที่ต้องลาก } ไม่คืน = กำลังรอฮูกหรือเพื่อน
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, V = Art.view, U = Art.board, Q = Art.paper, C = Game.config, T = Game.text,
    Hint = Game.hint, Scene = Game.scene, In = Game.input, A = Game.stage.acts, { two, cut, paste, slide, left, teach, timed } = Game.drag;
  // SHOW = ลากเข้าหลังม่านแล้วต้องเหลือให้เห็น
  const Pane = (Game.panes = { rules: {}, AREA: [184, 122, 912, 478] }), rule = (st) => Pane.rules[st.kit.rule], SHOW = 150;
  Pane.win = (o) => ({ k: 1, off: [], grip: 0, owls: [], min: false, max: false, gone: false, v: 0, ...o });
  // ที่ของหน้าต่างตอนนี้ [x, y, กว้าง, สูง]  เต็มจอแล้วเว้นแถบล่างไว้ให้กดได้
  Pane.rect = (st, W) => { const [x, y, w, h] = Pane.AREA; return W.max ? [x, y, w, st.kit.dock ? h - 72 : h] : [W.x, W.y, W.w, W.h]; };
  Pane.up = (W) => !W.gone && !W.min;
  Pane.front = (st, W) => { const a = st.kit.wins, i = a.indexOf(W); if (i >= 0) a.push(a.splice(i, 1)[0]); };
  // จุดที่บอกให้เด็กเห็นได้ตอนนี้  focus ใส่ secret = คำตอบ ห้ามสว่างจนกว่าเด็กจะติด
  const lit = (st) => { const h = st.at && st.at.secret && Hint.state(); return h && !h.trail ? null : st.at; };
  Pane.top = (st) => st.kit.wins.filter(Pane.up).pop() || null;
  const slot = (Pane.slot = (st, i) => ({ x: 640 + (i - (st.kit.dock.length - 1) / 2) * 118, y: 572 }));
  // จุดกลางของปุ่ม และจุดที่ควรจับบนแถบบน
  Pane.btn = (st, W, i) => { const [x, y, w] = Pane.rect(st, W); return { x: x + w - (110.5 - i * 42) * W.k, y: y + 25 * W.k }; };
  Pane.bar = (st, W) => { const [x, y, w] = Pane.rect(st, W); return { x: x + (w - 128 * W.k) * 0.6, y: y + 25 * W.k }; };
  Pane.edge = (st, W, dir) => { const [x, y, w, h] = Pane.rect(st, W); return { x: x + (/e/.test(dir) ? w + 3 : /w/.test(dir) ? -3 : w / 2), y: y
    + (/s/.test(dir) ? h + 3 : /n/.test(dir) ? -3 : h * 0.6) }; };
  const owlAt = (Pane.owlAt = (st, W, o) => { const [x, y, w, h] = Pane.rect(st, W); return { x: x + w / 2 + o.x, y: y + h - 24 + (o.y || 0) }; }); // เท้า

  // คลิกตรงนี้โดนอะไร บานบนสุดก่อน
  Pane.hit = (st, x, y) => {
    const kit = st.kit; if (kit.dock) for (let i = 0; i < kit.dock.length; i++) { const p = slot(st, i); if (Math.abs(x - p.x) < 52 && Math.abs(y - p.y) < 46)
      return { part: 'dock', W: kit.dock[i] }; }
    for (const W of kit.wins.slice().reverse()) {
      if (!Pane.up(W) || W.v < 0.6) continue; const [a, b, w, h] = Pane.rect(st, W), k = W.k, g = W.grip / 2 + 2;
      if (W.grip && !W.max && x > a - g - 6 && x < a + w + g + 6 && y > b && y < b + h + g + 6) {
        const e = Math.abs(x - a - w) < g ? 'e' : Math.abs(x - a) < g ? 'w' : '', s = Math.abs(y - b - h) < g ? 's' : '', near = Math.hypot(x - a - w - 3,
          y - b - h - 3) < g + 8, dir = [...(near ? 'se' : s || (e && y > b + 52 * k) ? s + e : '')].filter((q) => !W.only || W.only.includes(q)).join('');
        if (dir) return { part: 'edge', dir, W }; }
      if (x < a - 7 || x > a + w + 7 || y < b - 7 || y > b + h + 7) continue;
      if (y < b + 52 * k) { const i = Math.floor((x - (a + w - 131.5 * k)) / (42 * k)); return i >= 0 ? { part: 'btn', i: Math.min(2, i), W } : {
        part: 'bar', W }; }
      const o = W.owls.find((q) => { const p = owlAt(st, W, q); return Math.abs(x - p.x) < q.size * 0.42 && y > p.y - q.size * 0.95 && y < p.y + 10; });
      return { part: o ? 'owl' : 'body', o, W };
    }
    const it = (kit.icons || []).find((q) => Math.hypot(q.x - x, q.y - y) < 54); return it ? { part: 'icon', it, W: it.W } : null;
  };

  // ---- ลากแถบบน และดึงขอบ
  const limit = (v, lo, hi) => Math.max(lo, Math.min(hi, v)), [X0, Y0, AW, AH] = Pane.AREA;
  const pull = (st, x, y) => {
    const g = st.grip, W = g.W, dx = x - g.x, dy = y - g.y; if (!g.moved && Math.hypot(dx, dy) < 8) return; g.moved = true;
    if (g.dir) { const [a, b, w, h] = g.r; const most = W.most || [9999, 9999]; // most = ยืดได้ไม่เกินเท่านี้
      if (/e/.test(g.dir)) W.w = limit(w + dx, 236 * W.k, Math.min(most[0], X0 + AW - a));
      if (/s/.test(g.dir)) W.h = limit(h + dy, 196 * W.k, Math.min(most[1], Y0 + AH - b)); if (/w/.test(g.dir)) { W.w = limit(w - dx, 236 * W.k, a + w - X0);
        W.x = a + w - W.w; } return; }
    // ลากตอนเต็มจอ กลับเป็นขนาดเดิมเหมือนเครื่องจริง
    if (W.max) { W.max = false; W.x = x - W.w * 0.45; W.y = Math.max(Y0, y - 25); g.r = [W.x, W.y]; g.x = x; g.y = y; return; }
    const room = W.keep || [X0 - W.w + SHOW, X0 + AW - SHOW, Y0 + AH - 70]; W.x = limit(g.r[0] + dx, room[0], room[1]); W.y = limit(g.r[1] + dy, Y0, room[2]);
  };
  const drop = (st) => { const g = st.grip; st.grip = null; st.busy = false; return rule(st).on(st, { do: g.dir ? 'size' : 'move', W: g.W, moved: !!g.moved,
    dir: g.dir }); };

  // จุดที่ต้องทำตอนนี้ คำนวณเฟรมละครั้ง
  const look = (st) => { const t = st.targets[st.next]; st.at = t && !st.grip && st.phase === 'play' ? rule(st).focus(st, t) || null : null; if (st.at) {
    st.ask = st.at.word; if (!st.at.keep) { t.x = st.at.x; t.y = st.at.y; } } };
  A.pane = {
    how: (t, st) => { if (st.cur !== t) { st.cur = t; if (rule(st).sync) rule(st).sync(st, t); } look(st);
      return (st.at && st.at.how) || (st.grip ? 'hold' : 'left'); },
    begin: (st) => { st.grip = st.cur = st.at = null; st.lead = null; st.old = []; st.ask = ''; Scene.spots[1] = null; Scene.spots.length = 1; },
    down: (e, st) => {
      if (!left(e)) return null; const h = Pane.hit(st, e.x, e.y), R = rule(st), W = h && h.W; if (!h) return R.on(st, { do: 'none', x: e.x, y: e.y });
      const ev = { ...h, do: h.part === 'btn' ? (W.off.includes(h.i) ? 'dead' : ['min', 'max', 'close'][h.i]) : h.part };
        if (R.may && !R.may(st, ev)) return null;
      // fix = ย้ายไม่ได้ ยืดได้อย่างเดียว
      if (h.part !== 'dock' && h.part !== 'icon') Pane.front(st, W); if (W.fix && h.part === 'bar') ev.do = h.part = 'body';
      if (h.part === 'bar' || h.part === 'edge') { st.grip = { W, dir: h.dir, x: e.x, y: e.y, r: [W.x, W.y, W.w, W.h] }; st.busy = true; Hint.busy();
        return null; }
      if (ev.do === 'dead') W.no = st.t; if (ev.do === 'min') W.min = true; if (ev.do === 'max') W.max = !W.max; if (ev.do === 'close') W.gone = true;
      return R.on(st, ev);
    },
    move: (e, st) => { if (st.grip) pull(st, e.x, e.y); return null; },
    up: (e, st) => (st.grip ? drop(st) : null),
    tick: (st, dt) => { if (st.grip && In.button !== 'left') drop(st); if (st.grip) Hint.busy(); st.lead = null;
      return rule(st).tick ? rule(st).tick(st, dt) : []; },
    point: (st) => st.at, above: (c, st) => stage(c, st),
    front: (c, st) => { // ลูกศรสองหัวที่ปลายไม้ เมื่ออยู่บนขอบที่ดึงได้
      const h = st.grip || Pane.hit(st, In.tip.x, In.tip.y); if (h && h.dir) U.put(c, 'grip' + h.dir, 70, 70, In.tip.x, In.tip.y, 1.1, D.grip(h.dir)); },
    bot: (st) => { look(st); const f = st.at; if (!f || st.kit.wins.some((W) => W.v > 0 && W.v < 1)) return null;
      return f.path ? [{ do: 'drag', x: f.path[0][0],
      y: f.path[0][1], to: f.path.slice(1) }] : [{ do: 'click', x: f.x, y: f.y }]; }
  };
  // ฮูกเดินเมื่อทางเปิดแล้ว  คนเดียวเดินเอง สองคนคนแป้นกดลูกศรค้าง (งาน lead) คืน true เมื่อถึงที่
  Pane.walk = (st, t, dt, alone) => { if (!alone) st.lead = t; Hint.busy(); if (two() && !st.hush && !alone) return false;
    t.go = Math.min(1, (t.go || 0) + dt / (two() ? C.pane.pull
    : C.pane.walk)); return t.go >= 1; };

  // ---- วาด: กรอบเก็บเป็นภาพเดียวแล้วยืดเป็น 9 ชิ้น จึงเปลี่ยนขนาดทุกเฟรมได้โดยไม่ต้องวาดเงาใหม่
  const M = { w: 300, h: 290, g: 26, l: 100, r: 40, t: 140, b: 62, q: 1.5 }, skins = {};
  const skin = (app, hot) => skins[app + hot] || (skins[app + hot] = (() => { const s = V.cutout(M.w + M.g * 2, M.h + M.g * 2, M.g, M.g, D.pane(app, M.w,
    M.h, hot === 1),
    M.q); V.paste(Q.canvas(4, 4)[1], s, 0, 0, M.w + M.g * 2, M.h + M.g * 2, 8); return s.both; })());
  const nine = (c, img, x, y, w, h, k) => { const g = M.g, sx = [0, g + M.l, g + M.w - M.r, M.w + g * 2], sy = [0, g + M.t, g + M.h - M.b, M.h + g * 2],
    dx = [x - g * k, x + M.l * k, x + w - M.r * k, x + w + g * k], dy = [y - g * k, y + M.t * k, y + h - M.b * k, y + h + g * k].map(Math.round), q = M.q;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const a = Math.round(dx[i]), b = Math.round(dx[i + 1]); if (b > a && dy[j + 1] > dy[j])
      c.drawImage(img, sx[i] * q, sy[j] * q, (sx[i + 1] - sx[i]) * q, (sy[j + 1] - sy[j]) * q, a, dy[j], b - a, dy[j + 1] - dy[j]); } };
  const BITS = [[-0.2, 0.16], [0.36, 0.1], [0.12, 0.34], [-0.36, 0.5], [0.4, 0.52]]; // รูปประจำห้องลอยบนผนัง
  // ฮูกหนึ่งตัว เท้าอยู่ที่ x, y  wave = เวลาที่เริ่มโบกมือ (โยกตัว)
  Pane.owl = (c, st, x, y, size, mood, wave, hop, hat) => { const u = wave ? st.t - wave : 9,
    a = u > 0 && u < 1.1 && !Scene.lite ? Math.sin(u * 17) * 0.16 * (1.1 - u) : 0;
    c.save(); c.translate(x, y - (hop || 0)); if (a) c.rotate(a); c.drawImage(Art.friend('owl', mood || 'awake').img, -size / 2, -size * 0.864, size, size);
    if (hat) U.put(c, 'hat' + hat, 130, 160, 0, -size * 0.56, size / 210, D.HATS[hat]); c.restore(); };
  // ปุ่มไอคอนของห้อง zz = ย่ออยู่ done = ทักแล้ว
  Pane.icon = (c, app, x, y, s, dim) => paste(c, cut('app' + app, 130, 130, D.appIcon(D.ROOM[app].bar, D.ROOM[app].art)), x, y, 130 * s, 130 * s, dim);
  const zzz = (c, x, y, st) => { c.globalAlpha = 0.75 + Math.sin(st.t * 3) * 0.25; U.put(c, 'zz', 70, 50, x, y, 1, (d) => { d.lineWidth = 6;
    d.strokeStyle = '#fff6e2';
    d.lineJoin = 'round'; d.font = `700 28px ${U.FONT}`; d.textAlign = 'center'; d.strokeText('z z', 0, 9); U.text(d, 'z z', 0, 9, 28, '#7a5a98'); });
    c.globalAlpha = 1; };
  const from = (st, W) => { const i = st.kit.dock ? st.kit.dock.indexOf(W) : -1; return i >= 0 ? slot(st, i) : W.from ? { x: W.from[0],
    y: W.from[1] } : null; };
  function pane(c, st, W, dt) {
    const goal = Pane.up(W) ? 1 : 0, r = Pane.rect(st, W); W.v = Scene.lite ? goal : limit(W.v + (goal ? 1 : -1) * dt * 4.5, 0, 1); if (!W.v) { W.d = null;
      return; }
    const free = st.grip && st.grip.W === W ? 1 : Math.min(1, dt * 16); // ที่วาดค่อย ๆ ตามที่จริง (ขยาย คืนขนาด) ตอนลากตรงมือเสมอ
    W.d = !W.d || Scene.lite ? r.slice() : W.d.map((v, i) => (Math.abs(r[i] - v) < 1 ? r[i] : v + (r[i] - v) * free));
    const [x, y, w, h] = W.d, k = W.k, e = 1 - Math.pow(1 - W.v, 3), at = lit(st), f = at && at.W === W && st.phase === 'play' ? at.part : null, p = from(st,
      W),
      cx = x + w / 2,
      cy = y + h / 2; c.save();
    if (e < 1) { const o = p || { x: cx, y: cy }; c.globalAlpha = Math.min(1, e * 1.6); c.translate(o.x + (cx - o.x) * e, o.y + (cy - o.y) * e);
      c.scale(0.12 + 0.88 * e, 0.12 + 0.88 * e); c.translate(-cx, -cy); }
    if (W.no && st.t - W.no < 0.5 && !Scene.lite) c.translate(Math.sin((st.t - W.no) * 50) * 6, 0);
    nine(c, skin(W.app, f === 'bar' || (W.glow && st.t - W.glow < 1.4) ? 1 : 0), x, y, w, h, k);
    U.put(c, ['btns', typeof f === 'number' ? f : -1, W.off.join(''), W.max].join(), 170, 60, x + w - 68.5 * k, y + 25 * k, k, D.paneBtns(f, W.off, W.max));
    c.save(); c.beginPath(); c.rect(x, y, w - 134 * k, 50 * k); c.clip(); const name = W.name || T.pane.rooms[W.app], hot = f === 'bar';
    // แถบแคบเกินชื่อห้อง ใช้รูปประจำห้องแทนชื่อที่ขาดครึ่ง
    if (w < 262 * k) U.put(c, 'pmark' + W.app, 80, 80, x + 32 * k, y + 25 * k, 0.8 * k, D.ROOM[W.app].art);
    else U.put(c, 'pname' + name + hot, 220, 60, x + 126 * k, y + 25 * k, k, (d) => U.text(d, name, -110, 9, 26, hot ? U.PLUM : '#fff8e6', 'left'));
      c.restore();
    c.beginPath(); c.rect(x, y + 50 * k, w, h - 50 * k); c.clip(); if (W.pic) piece(c, W, x, y, w, h);
    if (W.floor) { c.fillStyle = '#c98a58'; c.fillRect(x, y + 50 * k, w, h); c.fillStyle = 'rgba(120,64,40,.28)'; // เห็นพื้นทั้งห้องจากด้านบน
      for (let i = 0; i * 42 < h; i++) c.fillRect(x, y + 50 * k + i * 42, w, 3); }
    c.globalAlpha *= 0.8; if (!W.pic && !W.plain) BITS.forEach(([a, b]) => { if (Math.abs(a) * w > w / 2 - 20) return;
      U.put(c, 'bit' + W.app, 80, 80, cx + a * w, y + 66 * k + b * (h - 66 * k), 0.72, D.ROOM[W.app].art); }); c.globalAlpha /= 0.8;
    W.owls.forEach((o) => { if (!o.off) Pane.owl(c, st, x + w / 2 + o.x, y + h - 24 + (o.y || 0), o.size, o.mood, o.wave, o.hop, o.hat); }); c.restore();
    if (e >= 1 && W.grip && st.phase === 'play') rim(c, st, W);
  }
  // หน้าต่างที่มีเศษภาพ  pic = { spec, x, y, w, h กรอบของภาพทั้งภาพ }  home = ที่ของชิ้นนี้ในภาพ (ไม่ใส่ = ตรงที่วางอยู่)
  let view = null; const Z = 1.25;
  Pane.view = (p) => { const key = [...p.spec, p.w, p.h].join(); if (!view || view.key !== key) { const [v, c] = Q.canvas(p.w * Z, p.h * Z); c.scale(Z, Z);
    D.view(p.spec)(c, p.w, p.h); view = { key, v }; } return view.v; };
  const piece = (c, W, x, y, w, h) => { const p = W.pic, [hx, hy] = W.home || [x, y], b = 50 * W.k;
    c.drawImage(Pane.view(p), (hx - p.x) * Z, (hy + b - p.y) * Z, w * Z,
    (h - b) * Z, x, y + b, w, h - b); };
  // ครบทุกชิ้นแล้ว แถบบนหายไป เหลือภาพเต็ม
  Pane.whole = (c, st, p) => { if (st.phase !== 'clear' && st.phase !== 'end' && st.phase !== 'over') { st.full = 0; return; } st.full = st.full || st.t;
    c.save(); c.globalAlpha *= Scene.lite ? 1 : limit((st.t - st.full - 0.3) * 2, 0, 1); c.fillStyle = '#fff6e2';
      V.box2(p.x - 9, p.y - 9, p.w + 18, p.h + 18, 16)(c); c.fill();
    c.drawImage(Pane.view(p), p.x, p.y, p.w, p.h); c.restore(); };
  // ขอบที่จับได้: จุดกลมสีทองตรงที่ต้องจับ จับไม่โดนแล้วขอบทั้งเส้นสว่าง
  const rim = (c, st, W) => { const at = lit(st), f = at && at.W === W && at.part === 'edge' ? at : null;
    if (W.rim && st.t - W.rim < 1.8) { const [x, y, w, h] = W.d;
    c.strokeStyle = '#ffe07a'; c.lineWidth = 9; c.globalAlpha = 0.6 + Math.sin(st.t * 9) * 0.4; V.box2(x - 4, y - 4, w + 8, h + 8, 18)(c); c.stroke();
      c.globalAlpha = 1; }
  if (f) { const s = Math.max(0.62, W.grip / 46) * (Scene.lite ? 1 : 1 + Math.sin(st.t * 5) * 0.06);
    U.put(c, 'grip' + f.dir, 70, 70, f.x, f.y, s, D.grip(f.dir)); } };
  // ทั้งเวที: ของหลังหน้าต่าง ไอคอน หน้าต่าง แถบล่าง แล้วฮูกที่กำลังเดิน
  const low = (st) => (st.baseOf === st.kit ? st.base : -1); // เพิ่งขึ้นรอบใหม่ ค่าของรอบก่อนใช้ไม่ได้
  function stage(c, st) {
    const kit = st.kit, dt = limit(st.t - (st.drew || 0), 0, 0.1), R = rule(st), y = slide(st) * (st.def.leave === 'down' ? 1 : -1), show = st.targets[0].show;
    // ภาพเต็มทึบแล้ว ไม่ต้องวาดชิ้นข้างใต้
    c.save(); c.translate(0, y); c.globalAlpha = show; const at = lit(st), whole = st.full && st.t - st.full > 0.9;
      if (R.back && !whole && !(low(st) >= 0)) R.back(c, st);
    (kit.icons || []).forEach((q) => { const on = at && at.part === 'icon' && at.W === q.W,
      s = (on && !Scene.lite ? 1.04 + Math.sin(st.t * 5) * 0.05 : 1) * 0.92;
      if (R.icon) { R.icon(c, st, q, s); return; } Pane.icon(c, q.W.app, q.x, q.y, s, on || Pane.up(q.W) ? 0 : 0.25);
        if (q.W.min && !kit.dock) zzz(c, q.x + 34, q.y - 40, st);
      if (q.done) U.put(c, 'owlok', 70, 70, q.x + 38, q.y + 30, 1, (d) => { V.piece(d, V.disc(0, 0, 24), '#fff6e2', 5);
        d.drawImage(Art.friend('owl', 'awake').img, -25, -29,
        50, 50); }); });
    st.old = (st.old || []).filter((W) => W.v > 0); st.old.forEach((W) => pane(c, st, W, dt));
      if (!whole) kit.wins.forEach((W, i) => { if (!(i < low(st))) pane(c, st, W, dt); });
    if (kit.dock) { const n = kit.dock.length, w = n * 118 + 40; U.put(c, 'dock' + n, w + 60, 150, 640, 572, 1, (d) => U.card(d, -w / 2, -46, w, 92, 'cream',
      22));
      kit.dock.forEach((W, i) => { const p = slot(st, i), on = at && at.part === 'dock' && at.W === W;
        Pane.icon(c, W.app, p.x, p.y - 2 - (R.jump ? R.jump(st, W) : 0),
        on && !Scene.lite ? 0.82 + Math.sin(st.t * 5) * 0.05 : 0.78, 0); if (W.min) { zzz(c, p.x + 34, p.y - 42, st); return;
          } c.fillStyle = Pane.top(st) === W ? '#3f9a5c'
        : '#b08a9a'; V.box2(p.x - (Pane.top(st) === W ? 22 : 8), p.y + 37, Pane.top(st) === W ? 44 : 16, 6, 3)(c); c.fill(); }); }
    if (R.front) R.front(c, st); c.globalAlpha = 1; c.restore();
  }
  // หน้าต่างที่นิ่งอยู่ วาดรวมกับฉากหลังครั้งเดียว (เครื่องช้า) แผนเรียก calm ใน tick และ base ใน over
  // st.base = กี่บานล่างสุดที่อยู่บนฉากหลังแล้ว (-1 = วาดทุกอย่างบน canvas บน เช่นตอนฉากเลื่อน) บานที่ขยับและบานที่ทับอยู่ข้างบนต้องวาดทุกเฟรม
  const rest = (st, W) => { const r = Pane.rect(st, W); return Pane.up(W) && W.v === 1 && !(st.grip && st.grip.W === W) && !(W.no && st.t - W.no < 0.6) && W.d
    && W.d.every((v, i) => v === r[i]) && !W.owls.length && !W.grip; };
  Pane.calm = (st) => { const a = st.kit.wins, t = st.targets[0], at = lit(st), still = t.show === 1 && !slide(st), i = still ? a.findIndex((W) => !rest(st,
    W)) : -1;
    st.base = still ? (i < 0 ? a.length : i) : -1; st.baseOf = st.kit; const key = !still ? '' : [st.n, st.phase, st.targets.map((o) => +!!o.done), a.slice(0,
      st.base).map((W) => [W.app, W.d,
      at && at.W === W ? at.part : '', !!W.glow && st.t - W.glow < 1.4])].join('|'); if (key !== st.laid) { st.laid = key; st.live = true; } };
  Pane.base = (c, st) => { if (!(low(st) >= 0)) return; c.save(); Scene.gap(c); const R = rule(st); if (R.back) R.back(c, st);
    st.kit.wins.slice(0, st.base).forEach((W) => pane(c, st, W, 0)); c.restore(); };
  // เตรียมภาพไว้ตั้งแต่ม่านยังปิด
  Pane.warm = (apps) => apps.forEach((a) => { skin(a, 0); skin(a, 1); });
  Pane.teach = (st) => teach(st, Hint.state()); timed('pane');
})();
