// ฉากเปลี่ยนภาษา: เวทีโรงละครเดียวกับเกม ฉาก ENG กลางวัน ฉากไทยกลางคืน เลื่อนลงมาเหมือนเปลี่ยนฉากละคร (ร่าง drafts/winworld/)
// ฉากหลัง กล่อง และม่านอบครั้งเดียว ของที่เหลือวาดใหม่เฉพาะตอนมีอะไรเปลี่ยน
(function () {
  const Art = window.Art, U = Art.board, V = Art.view, Q = Art.paper, g = Art.paperProps.grad, P = V.piece, B = V.box2, D = V.disc, Y = V.poly;
  const K = 1.5, H = 660, A = (Art.flip = { K });
  let baked = null;
  const sheet = (w, h, fn) => { const [v, c] = Q.canvas(w * K, h * K); c.scale(K, K); fn(c); return v; };
  const put = (c, img, x, y) => c.drawImage(img, x, y, img.width / K, img.height / K);
  const line = (c, x, y) => { c.strokeStyle = '#d9a878'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 60); c.lineTo(x, y); c.stroke(); };
  const spot = (c, x, y, r, col) => { c.fillStyle = col; D(x, y, r)(c); c.fill(); };
  const star = (x, y, n, a, b) => (d) => { d.beginPath(); for (let i = 0; i < n * 2; i++) { const t = (i * Math.PI) / n - Math.PI / 2, r = i % 2 ? b : a;
    d[i ? 'lineTo' : 'moveTo'](x + Math.cos(t) * r, y + Math.sin(t) * r); } d.closePath(); };
  const hill = (c, y, d, a, b) => { const pts = [[0, H]]; for (let x = 0; x <= 1280; x += 40) pts.push([x, y + Math.sin((x + d) / 120) * 26]);
    pts.push([1280, H]); P(c, Y(pts), g(c, 0, y - 30, 0, 640, a, b), 10); };
  const cloud = (c, x, y) => { line(c, x + 40, y); P(c, (d) => { d.beginPath(); [[0, 8, 26], [36, -8, 36], [76, 8, 26]].forEach(([a, b, r]) => {
    d.moveTo(x + a + r, y + b); d.arc(x + a, y + b, r, 0, 7); }); d.rect(x, y + 4, 76, 30); }, g(c, 0, y - 40, 0, y + 34, '#ffffff', '#ffe6d6'), 8); };
  const sky = (c, th) => { c.fillStyle = g(c, 0, 0, 0, H, ...(th ? ['#1b1650', '#3d3a94'] : ['#ffa659', '#ffe2a8'])); c.fillRect(0, 0, 1280, H);
    c.fillStyle = th ? 'rgba(255,255,255,.04)' : 'rgba(255,255,255,.12)'; for (let i = 1; i < 16; i += 2) c.fillRect(i * 80, 0, 80, H);
    line(c, 1010, 130);
    if (th) { P(c, D(1010, 180, 54), g(c, 0, 126, 0, 234, '#fffbe6', '#ffe08a'), 10); spot(c, 1036, 164, 44, '#322e80');
      [[215, 300], [430, 150], [520, 330], [790, 310], [880, 130], [1085, 300]].forEach(([x, y]) => { line(c, x, y); P(c, star(x, y, 5, 15, 6), '#ffe58a',
        5); }); }
    else { P(c, star(1010, 186, 12, 88, 62), '#ffcf3f', 9); P(c, D(1010, 186, 50), g(c, 0, 136, 0, 236, '#fff09a', '#ffc62e'), 6);
      cloud(c, 200, 300); cloud(c, 800, 140); }
    hill(c, 430, 0, th ? '#2f4a86' : '#9ccf6a', th ? '#1d2a58' : '#5f9a45'); hill(c, 490, 210, th ? '#23386c' : '#7fbb52', th ? '#141c42' : '#487a37');
    [[195, 470, 1], [1085, 460, 1.15], [1125, 505, 0.8]].forEach(([x, y, k]) => { c.fillStyle = '#8a5430'; c.fillRect(x - 5 * k, y, 10 * k, 34 * k);
      [0, 1].forEach((n) => P(c, Y([[x, y - 78 * k + n * 28 * k], [x + 34 * k, y - 24 * k + n * 22 * k], [x - 34 * k, y - 24 * k + n * 22 * k]]),
        th ? '#2e6c74' : '#3f9a5e', 6)); }); };
  const theatre = (c) => { const { drape, frame, pit } = Art.stageParts, side = sheet(118, 580, (q) => drape(q, 118, 562));
    for (const s of [0, 1]) { c.save(); if (s) { c.translate(1280, 0); c.scale(-1, 1); } c.shadowColor = 'rgba(6,0,30,.7)'; c.shadowBlur = 22;
      c.shadowOffsetX = s ? -8 : 8; put(c, side, 50, 66); c.restore(); }
    pit(c); frame(c);
    for (let i = 0; i < 13; i++) { spot(c, 106 + i * 89, 643, 15, 'rgba(255,220,120,.35)'); spot(c, 106 + i * 89, 643, 7, '#fff6c8'); } };
  const bake = () => baked || (baked = { en: sheet(1280, H, (c) => sky(c, false)), th: sheet(1280, H, (c) => sky(c, true)),
    front: sheet(1280, 720, theatre), curtain: sheet(330, 580, (c) => Art.stageParts.drape(c, 330, 560)) });
  A.free = () => { baked = null; };

  const card = (c, x, y, w, h, fill, edge) => { P(c, B(x - 5, y - 5, w + 10, h + 10, 20), edge || '#e8a95c', 9); c.fillStyle = fill || '#fff3da';
    B(x, y, w, h, 16)(c); c.fill(); };
  const sign = (c, t, x, y, w, col) => { line(c, x - w / 2 + 34, y - 62); line(c, x + w / 2 - 34, y - 62); card(c, x - w / 2, y - 62, w, 124, col);
    c.strokeStyle = '#fff0c4'; c.lineWidth = 4; B(x - w / 2 + 10, y - 52, w - 20, 104, 10)(c); c.stroke(); U.text(c, t, x, y + 30, 86, '#fff'); };
  const banner = (c, t, red) => { const w = U.width(c, t, 38) + 90; card(c, 640 - w / 2, 78, w, 68, red ? '#d9493d' : '#fff3da', red ? '#fff3da' : '');
    U.text(c, t, 640, 124, 38, red ? '#fff' : '#5a1f3c'); };
  const tile = (c, t, x, y, th) => { line(c, x, y); P(c, B(x - 34, y - 34, 68, 68, 16),
    g(c, 0, y - 34, 0, y + 34, th ? '#a9a6ff' : '#ffc45a', th ? '#6f6bd0' : '#ee8b2e'), 8); U.text(c, t, x, y + 15, 40, '#fff'); };
  const fly = (c, who, x, y, s) => { const q = c.createRadialGradient(x, y, 4, x, y, 80 * s); q.addColorStop(0, 'rgba(255,240,150,.75)');
    q.addColorStop(1, 'rgba(255,240,150,0)'); spot(c, x, y, 80 * s, q); c.save(); c.translate(x, y); c.scale(s, s); Art.duoDraw(c, who, 'happy', 0);
      c.restore(); };
  const lamps = (c, n, all) => { for (let i = 0; i < all; i++) { const x = 212 + i * 52, y = 190, on = i < n; line(c, x, y - 22);
    if (on) spot(c, x, y, 34, 'rgba(255,214,60,.4)');
    P(c, B(x - 18, y - 20, 36, 44, 14), g(c, 0, y - 20, 0, y + 24, on ? '#fff3a0' : '#c9b3bd', on ? '#ffae2e' : '#937d8c'), 7);
    c.fillStyle = '#5a1f3c'; c.fillRect(x - 11, y - 25, 22, 7); c.fillRect(x - 11, y + 22, 22, 7); } };
  const beats = (c, list, now) => { const w = list.map((t) => U.width(c, t, 30) + 82); let x = 640 - (w.reduce((a, b) => a + b, 0) + 80) / 2;
    list.forEach((t, i) => { const done = i + 1 < now, on = i + 1 === now;
      card(c, x, 384, w[i], 50, done ? '#cdeec4' : on ? '#ffd86a' : '#efe0d6', on ? '#d9822b' : '#b98a6a'); spot(c, x + 30, 409, 18, '#5a1f3c');
      U.text(c, done ? '✓' : String(i + 1), x + 30, 418, 24, '#fff3da'); U.text(c, t, x + 58 + (w[i] - 82) / 2, 420, 30, '#5a1f3c'); x += w[i];
      if (i < list.length - 1) U.text(c, '➜', x + 20, 420, 30, '#fff'); x += 40; }); };
  const arrow = (c, n) => { const [x, y, w] = U.keyBox(n), ax = x + w / 2, ay = y - 2; c.beginPath();
    [[0, -62], [34, -28], [14, -28], [14, 4], [-14, 4], [-14, -28], [-34, -28]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](ax + a, ay + b));
    c.closePath(); c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#d9493d'; c.fill(); };
  const COL = { en: '#e2761f', th: '#3a2f86' };

  // v = { name, start } หน้าเริ่ม หรือ { base ฉากเดิม, goal ฉากที่จะไป, slide 0-1, lamps, all, beat, beats, say, red, hot, on, up }
  A.draw = (c, v) => { const L = bake(), n = v.name; c.clearRect(0, 0, 1280, 720);
    if (v.start) { put(c, L.en, 0, 0); c.save(); c.beginPath(); c.rect(640, 0, 640, H); c.clip(); put(c, L.th, 0, 0); c.restore();
      for (const s of [0, 1]) { c.save(); if (s) { c.translate(1280, 0); c.scale(-1, 1); } c.drawImage(L.curtain, 50, 66, 300, 580); c.restore(); }
      put(c, L.front, 0, 0); banner(c, v.say); sign(c, n.en, 470, 260, 210, COL.en); sign(c, n.th, 810, 260, 210, COL.th);
      fly(c, 'wib', 470, 400, 1.25); fly(c, 'wab', 810, 400, 1.25); return; }
    put(c, L[v.base], 0, 0);
    const down = v.slide * H; if (down > 0) { c.save(); c.beginPath(); c.rect(0, 0, 1280, down); c.clip(); put(c, L[v.goal], 0, 0); c.restore();
      if (v.slide < 1) P(c, B(0, down - 6, 1280, 18, 9), g(c, 0, down - 6, 0, down + 12, '#d99a5c', '#8a5430'), 14); }
    const lang = v.slide >= 1 ? v.goal : v.base, th = lang === 'th', abc = th ? 'กขคง' : 'ABCD';
    if (v.burst) for (let i = 0; i < 34; i++) { const a = i * 0.9, r = 150 + (i % 5) * 45;
      spot(c, 640 + Math.cos(a) * r * 1.5, 260 + Math.sin(a) * r * 0.6, 4 + (i % 4), 'rgba(255,243,160,.95)'); }
    put(c, L.front, 0, 0); lamps(c, v.lamps, v.all);
    [[355, 292], [420, 196], [860, 196], [925, 292]].forEach(([x, y], i) => tile(c, abc[i], x, y, th));
    sign(c, n[lang], 640, 240, 280, COL[lang]); fly(c, 'wib', 245, 320, 1); fly(c, 'wab', 1035, 320, 1); banner(c, v.say, v.red);
    beats(c, v.beats, v.beat); U.keyboard(c, { hot: v.hot, on: v.on, lang, dim: 1 }); v.up.forEach((k) => arrow(c, k)); };
})();
