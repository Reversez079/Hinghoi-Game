// ป้าย แป้นพิมพ์ Numpad เมาส์ และแผ่นกระดาษแข็ง ใช้ร่วมทั้งเกมและภาพร่าง (drafts/boards/kit.js)
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, g = Art.paperProps.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, PLUM = '#6b2f3c',
    FONT = "Kodchasan, 'Noto Sans Thai Looped', sans-serif", U = (Art.board = { PLUM, FONT });
  // ปุ่มรูปหน้าต่างบนแป้น (วาดเอง สี่ช่อง) ในข้อความเขียน ⊞ แล้ว U.text วาดรูปนี้แทนให้
  U.winKey = (c, x, y, s, col) => { const d = s * 0.46; c.fillStyle = col || PLUM; [0, 1].forEach((i) => [0, 1].forEach((j) =>
    c.fillRect(x + i * (s - d), y + j * (s - d), d, d))); };
  const text = (U.text = (c, t, x, y, s, col, al, f) => { s = s || 28; c.fillStyle = col || PLUM; c.font = `700 ${s}px ${f || FONT}`;
    const bits = String(t).split('⊞'); if (bits.length < 2) { c.textAlign = al || 'center'; c.fillText(t, x, y); return; }
    const w = bits.map((b) => c.measureText(b).width), all = w.reduce((a, b) => a + b) + (bits.length - 1) * s * 0.9; c.textAlign = 'left';
    let at = al === 'left' ? x : al === 'right' ? x - all : x - all / 2;
    bits.forEach((b, i) => { if (i) { U.winKey(c, at + s * 0.07, y - s * 0.76, s * 0.76, col); at += s * 0.9; c.fillStyle = col || PLUM; }
      c.fillText(b, at, y); at += w[i]; }); });
  U.small = (c, fn, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); fn(c); c.restore(); };
  U.face = (c, n, x, y, s, m) => { const f = Art.friend(n, m || 'awake'); c.drawImage(f.img, x - s / 2, y - s / 2, s, s); };
  // ปุ่มถามวับ อยู่ที่เดิมทุกจอ
  U.ask = (c, x, y, s) => { U.card(c, x, y, s, s * 0.94, 'nav'); text(c, '?', x + s / 2, y + s * 0.72, s * 0.7, '#ffe07a'); };
  U.width = (c, t, s) => { const bits = String(t).split('⊞'); c.font = `700 ${s}px ${FONT}`;
    return c.measureText(bits.join('')).width + (bits.length - 1) * s * 0.9; };
  // แผ่นป้ายกระดาษแข็งแบบเดียวกับปุ่มในเกม
  U.card = (c, x, y, w, h, kind, r) => {
    const k = { cream: ['#fffaf0', '#ffe2b4'], go: ['#ffe07a', '#ffb03a'], nav: ['#3fb3ae', '#14686f'], red: ['#ff936a', '#cf4038'] }[kind || 'cream'];
      r = r === undefined ? 16 : r;
    c.save(); c.shadowColor = 'rgba(20,4,44,.5)'; c.shadowBlur = 16; c.shadowOffsetY = 12; c.fillStyle = '#a8683c'; B(x - 3, y + 3, w + 6, h + 6,
      r + 3)(c); c.fill(); c.restore(); c.fillStyle = '#ffcf7a'; B(x - 3, y - 3, w + 6, h + 6, r + 3)(c); c.fill(); c.fillStyle = g(c, 0, y, 0, y + h,
      ...k); B(x, y, w, h, r)(c); c.fill();
  };
  function mouse(c, x, y, s, how) {
    const hot = '#d9493d', roll = /^wheel/.test(how); c.save(); c.translate(x, y); c.scale(s, s); Q.curve(c, [0, -56, 2, -92, 40, -70, 34, -92], 7,
      '#8a5430'); P(c, B(-40, -58, 80,
      116, 40), g(c, 0, -58, 0, 58, '#ffffff', '#cdbbd8'), 8);
    const btn = (e) => (q) => { q.beginPath(); q.moveTo(e * 2, -56); q.arcTo(e * 38, -56, e * 38, -18, 36); q.lineTo(e * 38, -6); q.lineTo(e * 2, -6);
      q.closePath(); }; const L = how === 'left' || how === 'hold' || how === 'double';
    P(c, btn(-1), L ? hot : g(c, 0, -56, 0, -6, '#ffffff', '#e4d6ea'), 4); P(c, btn(1), how === 'right' ? hot : g(c, 0, -56, 0, -6, '#ffffff', '#e4d6ea'),
      4); P(c, B(-7, -46, 14, 30, 7), roll ? hot : g(c, 0, -44, 0, -18, '#8d7ab8', '#5f4c96'), 3);
    // wheel = หมุนทางไหนก็ได้  wheelup wheeldown = ลูกศรทางเดียว
    if (roll) for (const e of [-1, 1]) if (how === 'wheel' || how === (e < 0 ? 'wheelup' : 'wheeldown')) {
      const y = -31 + e * 26; P(c, Y([[-15, y], [15, y], [0, y + e * 20]]), hot, 4); }
    if (how === 'double') { P(c, O(-44, -52, 19), '#ffcf4a', 5); text(c, '2', -44, -42, 28); } if (how === 'hold') { P(c, B(-60, 12, 70, 34, 10),
      '#ffcf4a', 5); text(c, 'ค้าง', -25, 37, 22); }
    if (how === 'move') for (const [a, d] of [[0, 56], [1.57, 74], [3.14, 56], [4.71, 74]]) { c.save(); c.rotate(a); Y([[d - 6, -10], [d + 10, 0], [d - 6,
      10]])(c); c.fillStyle = hot; c.fill(); c.restore(); } c.restore();
  }
  U.mouse = mouse;
  function sign(c, x, y, side, word, how, on) {
    const small = how && how !== 'key', w = U.width(c, word, 31) + (small ? 78 : 40), h = 76, px = { left: x - w - 24, right: x + 24, up: x - w / 2,
      down: x - w / 2 }[side], py = { left: y - h / 2, right: y - h / 2, up: y - h - 24, down: y + 24 }[side];
    const t = { left: [[px + w - 2, y - 15], [x - 2, y], [px + w - 2, y + 15]], right: [[px + 2, y - 15], [x + 2, y], [px + 2, y + 15]], up: [[x - 15,
      py + h - 2], [x, y - 2], [x + 15, py + h - 2]], down: [[x - 15, py + 2], [x, y + 2], [x + 15, py + 2]] }[side];
    if (on) { c.fillStyle = '#e2603a'; B(px - 7, py - 7, w + 14, h + 14, 22)(c); c.fill(); c.fillStyle = '#fff6e2'; B(px - 3, py - 3, w + 6, h + 6, 18)(c);
      c.fill(); }
    P(c, Y(t), '#f0a640', 5); P(c, B(px, py, w, h, 16), g(c, 0, py, 0, py + h, '#ffd27a', '#e2882c'), 9); P(c, B(px + 7, py + 7, w - 14, h - 14, 11), g(c,
      0, py, 0, py + h, '#fffaf0', '#ffe6bd'), 3); if (small) mouse(c, px + 38, py + 41, how === 'still' ? 0.34 : 0.42, how);
    // หยุดนิ่ง: วงแหวนที่กำลังเต็ม แบบเดียวกับวงรอบไข่
    if (how === 'still') [['#e9c9a0', 6.283], ['#f09a1e', 4.5]].forEach(([k, a]) => { c.strokeStyle = k; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath();
      c.arc(px + 38, py + 38, 26, -1.571, a - 1.571); c.stroke(); }); text(c, word, px + (small ? 62 : 20), py + 49, 31,
      PLUM, 'left');
  }
  function arrow(c, p, col) { // เส้นประนำทาง หัวลูกศรปลายสุด
    c.save(); c.setLineDash([16, 13]); Q.curve(c, p, 9, 'rgba(80,30,60,.5)'); Q.curve(c, p, 6, col || '#ffe07a'); c.setLineDash([]); const n = p.length,
      a = Math.atan2(p[n - 1] - p[n - 3], p[n - 2] - p[n - 4]); c.translate(p[n - 2], p[n - 1]); c.rotate(a); P(c, Y([[-4, -15], [22, 0], [-4, 15]]),
      col || '#ffe07a', 5); c.restore();
  }
  // แป้นพิมพ์กระดาษแทนที่นั่งคนดู ใหญ่พอให้ป.1 หาปุ่มเจอ
  const EN = [['`1234567890-=', 0], ['qwertyuiop[]', 1.5], ["asdfghjkl;'", 1.75], ['zxcvbnm,./', 2.25]], TH = ["_ๅ/-ภถุึคตจขช", 'ๆไำพะัีรนยบล',
    'ฟหกดเ้่าสวง', 'ผปแอิืทมใฝ'], UP = ['%+๑๒๓๔ู฿๕๖๗๘๙', '๐"ฎฑธํ๊ณฯญฐ,', 'ฤฆฏโฌ็๋ษศซ.', '()ฉฮฺ์?ฒฬฦ']; // UP = ตอนกด Shift
  const KH = 47, KW = 56;
  U.key = (c, x, y, w, h, th, en, st, lang) => { const hot = st === 'hot', off = st === 'off', F = st === 'on' ? ['#fff6d0',
    '#ffd98a'] : hot ? ['#ffe07a', '#ffa62e'] : off ? ['#b9a7c4', '#93809f'] : ['#ffffff', '#e4d5e2']; P(c, B(x, y + 4, w - 5, h - 5, 9),
    hot ? '#b8602a' : '#7c6488', 4); P(c, B(x, y, w - 5, h - 7, 9), g(c, 0, y, 0, y + h, ...F), 0);
    if (th === 'Win') { const k = Math.min(w, h) * 0.4; U.winKey(c, x + (w - 5 - k) / 2, y + (h - 7 - k) / 2, k); return; }
    // ปุ่มตัวหนอนวาดครบสี่ตัวเหมือนปุ่มจริง ~ ตัวใหญ่สุดให้เห็นว่าเป็นตัวหนอน
    if (en === '`') { [['~', 0.34, 0.47, 34], ['%', 0.72, 0.38, 17], ['`', 0.3, 0.86, 22], ['_', 0.72, 0.55, 19]].forEach(([t, fx, fy, px]) =>
      text(c, t, x + (w - 5) * fx, y + h * fy, px, PLUM)); return; }
    if (!en) { text(c, th, x + (w - 5) / 2, y + h * 0.62, th.length > 1 ? 21 : 26, PLUM); return; } const comb = /[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(th);
      const T = lang === 'en' ? [en.toUpperCase(), 27, comb ? '◌' + th : th, 17] : [comb ? '◌' + th : th, 28, en.toUpperCase(), 17]; text(c, T[0],
      x + (w - 5) * 0.62, y + h * 0.68, T[1], PLUM); text(c, T[2], x + 11, y + h * 0.4, T[3], 'rgba(107,47,60,.55)'); };
  const SPECIAL = [[0, 13, 2, '⌫'], [1, 0, 1.5, 'Tab'], [1, 13.5, 1.5, '\\'], [2, 0, 1.75,
      'Caps'], [2, 12.75, 2.25, 'Enter'], [3, 0, 2.25, 'Shift'], [3, 12.25, 2.75, 'Shift'], [4, 0, 1.5, 'Ctrl'], [4, 1.5, 1.25, 'Win'], [4, 2.75, 1.25,
      'Alt'], [4, 4, 6, ' '], [4, 10, 1.25, 'Alt'], [4, 11.25, 1.25, 'Fn'], [4, 12.5, 2.5, 'Ctrl']];
  // ปุ่มอยู่ตรงไหน [x, y, กว้าง, สูง, ไทย, อังกฤษ] และใช้นิ้วไหน [ข้าง -1 ซ้าย 1 ขวา, นิ้ว 0 ก้อย ถึง 3 ชี้]  ชื่อ = ตัวอังกฤษบนปุ่ม หรือ Space Caps Win
  const X0 = 640 - (15 * KW) / 2, Y0 = 462, col = (n) => { for (let j = 0; j < 4; j++) { const i = [...EN[j][0]].indexOf(n); if (i >= 0) return [j, i];
    } return null; };
  U.upper = (n) => { const p = col(n); return p && [...UP[p[0]]][p[1]]; };
  U.keyBox = (n) => { if (n === 'ShiftR') return [X0 + 12.25 * KW, Y0 + 3 * KH, 2.75 * KW, KH, 'Shift', null]; const p = col(n);
    if (p) return [X0 + (EN[p[0]][1] + p[1]) * KW, Y0 + p[0] * KH, KW, KH, [...TH[p[0]]][p[1]], n];
    const s = SPECIAL.find((e) => e[3] === (n === 'Space' ? ' ' : n)); return s ? [X0 + s[1] * KW, Y0 + s[0] * KH, s[2] * KW, KH, s[3], null] : null; };
  U.finger = (n) => { const p = col(n); if (!p) return null; const i = p[0] ? p[1] : p[1] - 1;
    return [i < 5 ? -1 : 1, i < 4 ? Math.max(0, i) : i < 6 ? 3 : Math.max(0, 9 - i)]; };
  function keyboard(c, o) {
    o = o || {}; const hot = o.hot || [], x0 = 640 - (15 * KW) / 2, y0 = o.y || 462, st = (n) => (hot.includes(n)
      ? 'hot' : o.on && o.on.includes(n) ? 'on' : o.dim ? 'off' : ''), special = SPECIAL;
    P(c, B(x0 - 16, y0 - 14, 15 * KW + 27, KH * 5 + 24, 18), g(c, 0, y0, 0, 720, '#5b4390', '#33235e'), 12);
    EN.forEach(([row, dx], j) => [...row].forEach((k, i) => U.key(c, x0 + (dx + i) * KW, y0 + j * KH, KW, KH, [...(o.up ? UP : TH)[j]][i], k, st(k), o.lang)));
      special.forEach(([j, i, w, t]) => U.key(c, x0 + i * KW, y0 + j * KH, w * KW, KH, t, null, st(t === ' ' ? 'Space' : t)));
    if (o.fingers) EN.forEach(([row]) => [...row].forEach((k) => { const [x, y] = U.keyBox(k); c.fillStyle = Art.paperProps.FINGER[U.finger(k)[1]];
      B(x + 8, y + KH - 15, KW - 21, 5, 2)(c); c.fill(); })); // แถบสีบอกนิ้ว
    if (o.caps) { O(x0 + 1.45 * KW, y0 + 2 * KH + 11, 5.5)(c); c.fillStyle = '#3fdc6a'; c.fill(); }
  }
  function numpad(c, o) {
    const k = 66, x0 = o.x || 860, y0 = o.y || 330, st = (n) => ((o.hot || []).includes(n) ? 'hot' : o.off && n !== 'Num' ? 'off' : ''); P(c, B(x0 - 16,
      y0 - 46, 4 * k + 28, 5 * k + 62, 18), g(c, 0, y0, 0, 720, '#5b4390', '#33235e'), 12); O(x0 + 16, y0 - 24, 8)(c);
      c.fillStyle = o.off ? '#5a4a70' : '#3fdc6a'; c.fill(); text(c, 'Num Lock', x0 + 34, y0 - 16, 21, '#fff0d0', 'left');
    [[0, 0, 'Num'], [1, 0, '/'], [2, 0, '×'], [3, 0, '-'], [0, 1, '7'], [1, 1, '8'], [2, 1, '9'], [0, 2, '4'], [1, 2, '5'], [2, 2, '6'], [0, 3, '1'], [1,
      3, '2'], [2, 3, '3'], [2, 4, '.']].forEach(([i, j, t]) => U.key(c, x0 + i * k, y0 + j * k, k, k, t, null, st(t))); U.key(c, x0 + 3 * k, y0 + k, k,
      2 * k, '+', null, st('+')); U.key(c, x0 + 3 * k, y0 + 3 * k, k, 2 * k, 'Ent', null, st('Ent')); U.key(c, x0, y0 + 4 * k, 2 * k, k, '0', null, st('0'));
  }
  // ปุ่ม Numpad อยู่ตรงไหน [x, y, กว้าง, สูง] เมื่อมุมซ้ายบนอยู่ที่ x0, y0
  const PAD = { Num: [0, 0], '7': [0, 1], '8': [1, 1], '9': [2, 1], '4': [0, 2], '5': [1, 2], '6': [2, 2], '1': [0, 3], '2': [1, 3], '3': [2, 3],
    '0': [0, 4, 2, 1], Ent: [3, 3, 1, 2] };
  U.padBox = (n, x0, y0) => { const p = PAD[n]; return p && [x0 + p[0] * 66, y0 + p[1] * 66, (p[2] || 1) * 66, (p[3] || 1) * 66]; };
  Object.assign(U, { sign, arrow, keyboard, numpad });
  // ภาพสำเร็จสำหรับเกมจริง วาดเงาเบลอครั้งเดียวแล้วใช้ซ้ำ
  let baked = {};
  const bake = (key, w, h, fn) => { if (baked[key]) return baked[key]; const [v, c] = Q.canvas(w, h); c.translate(w / 2, h / 2); fn(c);
    return (baked[key] = v); };
  U.drop = () => { baked = {}; };
  U.put = (c, key, w, h, x, y, s, fn) => { if (V.draft) return; s = s || 1; c.drawImage(bake(key, w, h, fn), Math.round(x - (w * s) / 2),
    Math.round(y - (h * s) / 2), w * s,
    h * s); };
  U.putSign = (c, x, y, side, word, how) => { const T = window.Game && window.Game.text && window.Game.text.type;
    // ป้ายเปลี่ยนภาษาด้วยปุ่มหน้าต่าง แยกสองป้ายตามจังหวะ ไม่ให้เด็กกดพร้อมกัน
    if (T && word === T.win) { ['Win', 'Space'].forEach((k, i) => { const [bx, by, bw] = U.keyBox(k); U.putSign(c, bx + bw / 2, by - 6, 'up', T.winBeats[i], how); }); return; }
    const say = window.Game && window.Game.guide, on = !!say && say.lit(word); if (say) say.see(word); // on = วิบกำลังพูดป้ายนี้
    U.put(c, ['sign', side, word, how, on].join(), 860, 240, x, y, 1, (d) => sign(d, 0, 0, side, word, how, on)); };
  // down = ปุ่มที่เด็กกดอยู่ตอนนี้ (left right) ปุ่มที่กดยุบและเข้มลง
  U.putMouse = (c, x, y, s, how, down) => U.put(c, ['mouse', how, down].join(), 220, 250, x, y + (down ? 4 : 0), s, (d) => { mouse(d, 0, 0, 1.05, how);
    if (!down) return; const e = down === 'left' ? -1 : 1; d.scale(1.05, 1.05); d.beginPath(); d.moveTo(e * 2, -56); d.arcTo(e * 38, -56, e * 38, -18, 36);
    d.lineTo(e * 38, -6); d.lineTo(e * 2, -6); d.closePath(); d.fillStyle = 'rgba(70,10,40,.42)'; d.fill(); });
})();
