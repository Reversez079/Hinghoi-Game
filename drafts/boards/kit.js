// เครื่องมือประกอบภาพร่างหนึ่งโซน: Boards.add('s1z1', ฉาก, (b) => {...})
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, W = 1280, H = 720,
    PLUM = '#6b2f3c', FONT = Art.paperUI.FONT;
  const K = (window.Boards = { list: [], P, B, O, Y, g, PLUM, FONT });
  K.add = (id, theme, fn) => K.list.push({ id, theme, fn });
  Object.assign(K, Art.board); const { text, sign, arrow, keyboard, numpad, mouse } = K;
  const sets = new Map(), cards = new Map();
  K.render = (item, q) => {
    const [cv, c] = Q.canvas(W * q, H * q); c.scale(q, q); const later = [], top = [], spots = []; let desk = false, dark = 0.8, hud = null;
    const set = item.theme && (sets.get(item.theme) || sets.set(item.theme, Art.set(item.theme)).get(item.theme)); if (set) c.drawImage(set.img, 0, 0);
      const props = [];
    const at = (X, Yy, z) => V.at(X, Yy, z || 1.3);
    const cut = (fn, w, h, ox, oy, k) => { const key = fn; if (typeof fn === 'function' && cards.has(key)) return cards.get(key); const s = V.cutout(w, h,
      ox, oy, fn, k || 2); cards.set(key, s); return s; };
    const b = {
      c, at, text: (...a) => top.push(() => text(c, ...a)), later: (fn) => later.push(fn), top: (fn) => top.push(fn), dark: (v) => (dark = v),
      // ของตั้งบนเวที X = ซ้ายขวา z = ลึก (1 หน้า 2 หลัง) k = ขนาด
      prop: (fn, X, z, k, o) => { k = k || 1; const w = ((o && o.w) || 340) * k, h = ((o && o.h) || 340) * k, y = (o && o.y) || 0; props.push({ z,
        s: V.card({ X, z, w, h, y, d: o && o.thin ? 0.015 : 0.05, edge: (o && o.edge) || '#a8764a' }, (d) => { d.scale(k, k); fn(d, o && o.arg); }), y }); },
      spot: (x, y, w, f, a) => spots.push({ x, y, w: w || 1, f: f || 560, a: a === undefined ? 1 : a }), glow: (x, y, r) => spots.push({ x, y, r }),
      // เป้า: วาดทับความมืด fn(c) วาดรอบ 0,0
      target: (fn, x, y, s, o) => later.push(() => { const sc = (s || 100) / 100, sz = (o && o.box) || 260; if (o && o.halo) {
        c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.8; const r = o.halo; c.drawImage(set.parts.halo, x - r, y - r, r * 2, r * 2);
        c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; } V.paste(c, cut(fn, sz, sz, sz / 2, sz / 2), x, y, sz * sc, sz * sc, 8, o && o.dim); }),
      friend: (n, m, X, z, s, hop) => later.push(() => { const p = at(X, hop || 0, z), k = (s || 1) / z * 1.3, w = 220 * k; V.paste(c, Art.friend(n, m),
        p.x, p.y - 80 * k, w, w, 6); }),
      actor: (who, mood, X, z, s, hop) => later.push(() => { const f = at(X, 0, z).y, size = s || 110, w = size * Art.PAPER_PAD;
        c.fillStyle = 'rgba(16,6,44,.4)'; O(at(X, 0, z).x, f, size * 0.42, size * 0.09)(c); c.fill(); V.paste(c, Art.paperDuo(who, mood, size * 2, 0,
        false), at(X, 0, z).x, f - size * 0.545 - (hop || 0), w, w, 5); }),
      wib: (x, y, mood, s) => top.push(() => { const z = s || 108, w = z * Art.PAPER_PAD; V.paste(c, Art.paperDuo('wib', mood || 'normal', z * 2, 1,
        true), x - Art.PAPER_TIP.x * z, y - Art.PAPER_TIP.y * z, w, w, 9); Art.paperGuide.dot(c, x, y); }),
      goal: (t, icon, n, of) => (hud = { t, icon, n, of }),
      // ป้ายสั่งที่เป้า: คำ + เมาส์ (left right wheel hold double) หรือปุ่ม (key)
      sign: (x, y, side, word, how) => top.push(() => sign(c, x, y, side, word, how)), mouse: (how) => top.push(() => mouse(c, 1196, 632, 1.05, how)),
        trail: (a, e) => top.push(() => Art.paperGuide.trail(c, { x: a[0], y: a[1] }, { x: e[0], y: e[1] }, 40, 0.3)), burst: (x, y, a,
        r) => top.push(() => Art.paperGuide.burst(c, x, y, r || 50, a || 0.35)),
      keys: (o) => top.push(() => keyboard(c, o)), pad: (o) => top.push(() => numpad(c, o)), arrow: (pts, col) => top.push(() => arrow(c, pts, col)),
        card: (...a) => top.push(() => K.card(c, ...a)),
      desk: (ask, fn) => { desk = { ask, fn }; }
    };
    item.fn(b); if (desk) { K.desk(c, desk.ask, desk.fn); top.forEach((f) => f()); return cv; }
    props.sort((p, r) => r.z - p.z); c.save(); c.beginPath(); c.rect(168, 400, 944, 230); c.clip(); c.globalAlpha = set.shine;
      props.forEach((p) => p.y || V.stand(c, p.s, 0, -0.9, p.s.refl)); c.restore(); c.save(); c.globalAlpha = 0.5; props.forEach((p) => p.y || V.cast(c,
      p.s, 0, 1, (p.s.bx - 640) / 900, 0.26)); c.restore(); props.forEach((p) => V.stand(c, p.s, 0, 1));
    if (dark) { // ความมืดคูณทับฉาก เปิดแสงตามจุด
      const [v, m] = set.parts.mul, S = (x, y, rx, ry, a) => { m.globalAlpha = a; m.drawImage(set.parts.lite, (x - rx) / 2, (y - ry) / 2, rx, ry); };
        m.globalAlpha = 1; m.fillStyle = set.night; m.fillRect(0, 0, W, H); m.globalAlpha = 1 - dark; m.fillStyle = '#fff'; m.fillRect(0, 0, W, H);
      if (item.theme.moon) spots.unshift({ x: item.theme.moon[0], y: item.theme.moon[1], r: 170 }); spots.forEach((s) => { if (s.r) S(s.x, s.y, s.r, s.r,
        1); else { S(s.x, s.y, 150 * s.w, 150 * s.w, s.a); S(s.x, s.f, 200 * s.w, 62 * s.w, 0.9 * s.a); } }); m.globalAlpha = 1;
        c.globalCompositeOperation = 'multiply'; c.drawImage(v, 0, 0, W, H);
      c.globalCompositeOperation = 'screen'; spots.forEach((s) => { if (s.r) return; const w = s.w * 320; c.globalAlpha = s.a; c.drawImage(set.parts.beam,
        s.x - w / 2, 60, w, s.f - 40); }); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    }
    later.forEach((f) => f()); c.drawImage(set.parts.front, 0, 0); for (let i = 0; i < 14; i++) c.drawImage(Art.paperGuide.spark, 82 + i * 86 - 17,
      644 - 17, 34, 34); if (hud) goal(c, hud); K.card(c, 24, 14, 72, 68, 'nav'); c.drawImage(Art.paperUI.icon('pause', 42, '#f4fffb'), 39, 27, 42, 42);
        K.ask(c, 108, 14, 72);
      K.card(c, 1184, 14, 72, 68, 'nav'); c.drawImage(Art.paperUI.icon('sound', 42, '#f4fffb'), 1199, 27, 42, 42); top.forEach((f) => f()); return cv;
  };
  function goal(c, h) { const w = K.width(c, h.t, 31), n = h.of || 0, W2 = w + 58 + (n ? n * 50 + 10 : 0), x = 640 - W2 / 2; K.card(c, x, 14, W2, 62);
    text(c, h.t, x + 28, 56, 31, PLUM, 'left'); for (let i = 0; i < n; i++) { c.save(); c.translate(x + w + 66 + i * 50, 45); c.scale(0.42, 0.42);
    if (i >= h.n) c.globalAlpha = 0.38; h.icon(c, i < h.n); c.restore(); } }
})();
