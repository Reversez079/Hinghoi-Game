// เครื่องมือประกอบภาพร่างหนึ่งโซน: Boards.add('s1z1', ฉาก, (b) => {...})
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, W = 1280, H = 720,
    PLUM = '#6b2f3c', FONT = Art.paperUI.FONT;
  const K = (window.Boards = { list: [], P, B, O, Y, g, PLUM, FONT });
  K.add = (id, theme, fn) => K.list.push({ id, theme, fn });
  const text = (K.text = (c, t, x, y, s, col, al, f) => { c.fillStyle = col || PLUM; c.font = `700 ${s || 28}px ${f || FONT}`;
    c.textAlign = al || 'center'; c.fillText(t, x, y); });
  K.small = (c, fn, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); fn(c); c.restore(); };
  K.face = (c, n, x, y, s, m) => { const f = Art.friend(n, m || 'awake'); c.drawImage(f.img, x - s / 2, y - s / 2, s, s); };
  // ปุ่มถามวับ อยู่ที่เดิมทุกจอ
  K.ask = (c, x, y, s) => { K.card(c, x, y, s, s * 0.94, 'nav'); text(c, '?', x + s / 2, y + s * 0.72, s * 0.7, '#ffe07a'); };
  K.width = (c, t, s) => { c.font = `700 ${s}px ${FONT}`; return c.measureText(t).width; };
  // แผ่นป้ายกระดาษแข็งแบบเดียวกับปุ่มในเกม
  K.card = (c, x, y, w, h, kind, r) => {
    const k = { cream: ['#fffaf0', '#ffe2b4'], go: ['#ffe07a', '#ffb03a'], nav: ['#3fb3ae', '#14686f'], red: ['#ff936a', '#cf4038'] }[kind || 'cream'];
      r = r === undefined ? 16 : r;
    c.save(); c.shadowColor = 'rgba(20,4,44,.5)'; c.shadowBlur = 16; c.shadowOffsetY = 12; c.fillStyle = '#a8683c'; B(x - 3, y + 3, w + 6, h + 6,
      r + 3)(c); c.fill(); c.restore(); c.fillStyle = '#ffcf7a'; B(x - 3, y - 3, w + 6, h + 6, r + 3)(c); c.fill(); c.fillStyle = g(c, 0, y, 0, y + h,
      ...k); B(x, y, w, h, r)(c); c.fill();
  };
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
  function mouse(c, x, y, s, how) {
    const hot = '#d9493d'; c.save(); c.translate(x, y); c.scale(s, s); Q.curve(c, [0, -56, 2, -92, 40, -70, 34, -92], 7, '#8a5430'); P(c, B(-40, -58, 80,
      116, 40), g(c, 0, -58, 0, 58, '#ffffff', '#cdbbd8'), 8);
    const btn = (e) => (q) => { q.beginPath(); q.moveTo(e * 2, -56); q.arcTo(e * 38, -56, e * 38, -18, 36); q.lineTo(e * 38, -6); q.lineTo(e * 2, -6);
      q.closePath(); }; const L = how === 'left' || how === 'hold' || how === 'double';
    P(c, btn(-1), L ? hot : g(c, 0, -56, 0, -6, '#ffffff', '#e4d6ea'), 4); P(c, btn(1), how === 'right' ? hot : g(c, 0, -56, 0, -6, '#ffffff', '#e4d6ea'),
      4); P(c, B(-7, -46, 14, 30, 7), how === 'wheel' ? hot : g(c, 0, -44, 0, -18, '#8d7ab8', '#5f4c96'), 3);
    if (how === 'wheel') for (const e of [-1, 1]) { Y([[-9, -31 + e * 27], [9, -31 + e * 27], [0, -31 + e * 41]])(c); c.fillStyle = hot; c.fill(); }
    if (how === 'double') { P(c, O(-44, -52, 19), '#ffcf4a', 5); text(c, '2', -44, -42, 28); } if (how === 'hold') { P(c, B(-60, 12, 70, 34, 10),
      '#ffcf4a', 5); text(c, 'ค้าง', -25, 37, 22); }
    if (how === 'move') for (const [a, d] of [[0, 56], [1.57, 74], [3.14, 56], [4.71, 74]]) { c.save(); c.rotate(a); Y([[d - 6, -10], [d + 10, 0], [d - 6,
      10]])(c); c.fillStyle = hot; c.fill(); c.restore(); } c.restore();
  }
  K.mouse = mouse;
  function sign(c, x, y, side, word, how) {
    const small = how && how !== 'key', w = K.width(c, word, 31) + (small ? 78 : 40), h = 76, px = { left: x - w - 24, right: x + 24, up: x - w / 2,
      down: x - w / 2 }[side], py = { left: y - h / 2, right: y - h / 2, up: y - h - 24, down: y + 24 }[side];
    const t = { left: [[px + w - 2, y - 15], [x - 2, y], [px + w - 2, y + 15]], right: [[px + 2, y - 15], [x + 2, y], [px + 2, y + 15]], up: [[x - 15,
      py + h - 2], [x, y - 2], [x + 15, py + h - 2]], down: [[x - 15, py + 2], [x, y + 2], [x + 15, py + 2]] }[side];
    P(c, Y(t), '#f0a640', 5); P(c, B(px, py, w, h, 16), g(c, 0, py, 0, py + h, '#ffd27a', '#e2882c'), 9); P(c, B(px + 7, py + 7, w - 14, h - 14, 11), g(c,
      0, py, 0, py + h, '#fffaf0', '#ffe6bd'), 3); if (small) mouse(c, px + 38, py + 41, 0.42, how); text(c, word, px + (small ? 62 : 20), py + 49, 31,
      PLUM, 'left');
  }
  function arrow(c, p, col) { // เส้นประนำทาง หัวลูกศรปลายสุด
    c.save(); c.setLineDash([16, 13]); Q.curve(c, p, 9, 'rgba(80,30,60,.5)'); Q.curve(c, p, 6, col || '#ffe07a'); c.setLineDash([]); const n = p.length,
      a = Math.atan2(p[n - 1] - p[n - 3], p[n - 2] - p[n - 4]); c.translate(p[n - 2], p[n - 1]); c.rotate(a); P(c, Y([[-4, -15], [22, 0], [-4, 15]]),
      col || '#ffe07a', 5); c.restore();
  }
  // แป้นพิมพ์กระดาษแทนที่นั่งคนดู ใหญ่พอให้ป.1 หาปุ่มเจอ
  const EN = [['`1234567890-=', 0], ['qwertyuiop[]', 1.5], ["asdfghjkl;'", 1.75], ['zxcvbnm,./', 2.25]], TH = ["_ๅ/-ภถุึคตจขช", 'ๆไำพะัีรนยบล',
    'ฟหกดเ้่าสวง', 'ผปแอิืทมใฝ'];
  const KH = 47, KW = 56;
  K.key = (c, x, y, w, h, th, en, st, lang) => { const hot = st === 'hot', off = st === 'off', F = st === 'on' ? ['#fff6d0',
    '#ffd98a'] : hot ? ['#ffe07a', '#ffa62e'] : off ? ['#b9a7c4', '#93809f'] : ['#ffffff', '#e4d5e2']; P(c, B(x, y + 4, w - 5, h - 5, 9),
    hot ? '#b8602a' : '#7c6488', 4); P(c, B(x, y, w - 5, h - 7, 9), g(c, 0, y, 0, y + h, ...F), 0);
    if (!en) { text(c, th, x + (w - 5) / 2, y + h * 0.62, th.length > 1 ? 21 : 26, PLUM); return; } const comb = /[ัิีึืุู้่]/.test(th);
      const T = lang === 'en' ? [en.toUpperCase(), 27, comb ? '◌' + th : th, 17] : [comb ? '◌' + th : th, 28, en.toUpperCase(), 17]; text(c, T[0],
      x + (w - 5) * 0.62, y + h * 0.68, T[1], PLUM); text(c, T[2], x + 11, y + h * 0.4, T[3], 'rgba(107,47,60,.55)'); };
  function keyboard(c, o) {
    o = o || {}; const hot = o.hot || [], x0 = 640 - (15 * KW) / 2, y0 = o.y || 462, st = (n) => (hot.includes(n)
      ? 'hot' : o.on && o.on.includes(n) ? 'on' : o.dim ? 'off' : ''), special = [[0, 13, 2, '⌫'], [1, 0, 1.5, 'Tab'], [1, 13.5, 1.5, '\\'], [2, 0, 1.75,
      'Caps'], [2, 12.75, 2.25, 'Enter'], [3, 0, 2.25, 'Shift'], [3, 12.25, 2.75, 'Shift'], [4, 0, 1.5, 'Ctrl'], [4, 1.5, 1.25, 'Win'], [4, 2.75, 1.25,
      'Alt'], [4, 4, 6, ' '], [4, 10, 1.25, 'Alt'], [4, 11.25, 1.25, 'Fn'], [4, 12.5, 2.5, 'Ctrl']];
    P(c, B(x0 - 16, y0 - 14, 15 * KW + 27, KH * 5 + 24, 18), g(c, 0, y0, 0, 720, '#5b4390', '#33235e'), 12);
    EN.forEach(([row, dx], j) => [...row].forEach((k, i) => K.key(c, x0 + (dx + i) * KW, y0 + j * KH, KW, KH, [...TH[j]][i], k, st(k), o.lang)));
      special.forEach(([j, i, w, t]) => K.key(c, x0 + i * KW, y0 + j * KH, w * KW, KH, t, null, st(t === ' ' ? 'Space' : t)));
    if (o.caps) { O(x0 + 1.45 * KW, y0 + 2 * KH + 11, 5.5)(c); c.fillStyle = '#3fdc6a'; c.fill(); }
  }
  function numpad(c, o) {
    const k = 66, x0 = o.x || 860, y0 = o.y || 330, st = (n) => ((o.hot || []).includes(n) ? 'hot' : o.off && n !== 'Num' ? 'off' : ''); P(c, B(x0 - 16,
      y0 - 46, 4 * k + 28, 5 * k + 62, 18), g(c, 0, y0, 0, 720, '#5b4390', '#33235e'), 12); O(x0 + 16, y0 - 24, 8)(c);
      c.fillStyle = o.off ? '#5a4a70' : '#3fdc6a'; c.fill(); text(c, 'Num Lock', x0 + 34, y0 - 16, 21, '#fff0d0', 'left');
    [[0, 0, 'Num'], [1, 0, '/'], [2, 0, '×'], [3, 0, '-'], [0, 1, '7'], [1, 1, '8'], [2, 1, '9'], [0, 2, '4'], [1, 2, '5'], [2, 2, '6'], [0, 3, '1'], [1,
      3, '2'], [2, 3, '3'], [2, 4, '.']].forEach(([i, j, t]) => K.key(c, x0 + i * k, y0 + j * k, k, k, t, null, st(t))); K.key(c, x0 + 3 * k, y0 + k, k,
      2 * k, '+', null, st('+')); K.key(c, x0 + 3 * k, y0 + 3 * k, k, 2 * k, 'Ent', null, st('Ent')); K.key(c, x0, y0 + 4 * k, 2 * k, k, '0', null, st('0'));
  }
})();
