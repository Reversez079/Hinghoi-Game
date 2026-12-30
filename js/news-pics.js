// การ์ดของใหม่: ภาพและท่าที่ต้องลองของแต่ละเรื่อง  ข้อความอยู่ js/text-news.js  ตัวเดินเรื่องอยู่ js/news.js
// เรื่องหนึ่ง = { w, h ขนาดภาพ, pic(c, ขั้นที่, ตัวที่พิมพ์แล้ว), tag: [x, y, ทิศที่ป้ายชี้ L R U D], steps: [ท่า], live: ภาพเปลี่ยนตามขั้น }
//   ท่า: move touch (แตะด้วยปลายลูกศร) left double right wheelup wheeldown drag key:<code> shift:<code> ctrl:<code> pad swap char  [ท่า, x, y, w, h] = ต้องทำในกรอบนี้ของภาพ
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, I = Art.deskIcons, T = Game.text.news, N = (Game.newsPics = {}), hand = Art.hand, RED = '#d9493d';
  const rep = (s, n) => Array(n).fill(s), fill = (c, k, ...p) => { c.fillStyle = k; c.beginPath(); p.forEach(([x, y]) => c.lineTo(x, y)); c.fill(); };
  // ---- เมาส์: ซ้าย = ปุ่มอยู่ตรงไหน  ขวา = วางมือและใช้นิ้วไหน
  const tap = (c, x, y, n) => { c.strokeStyle = RED; c.lineWidth = 5; for (let i = 0; i < n; i++) { c.beginPath(); c.arc(x, y, 17 + i * 11, 3.5, 5.9);
    c.stroke(); } };
  const mouse = (how, act, tag, steps, more, pose) => ({ w: 840, h: 330, tag, steps, pic: (c) => { const plain = /double|hold/.test(how) ? 'left' : how;
    c.save(); c.translate(236, 184); c.scale(1.9, 1.9); U.mouse(c, 0, 0, 1, how === 'move' ? '' : plain); c.restore();
    fill(c, '#d9a05a', [404, 150], [436, 176], [404, 202]); c.save(); c.beginPath(); c.rect(440, 0, 400, 312); c.clip(); c.translate(610, 130);
      c.scale(1.3, 1.3);
    U.mouse(c, 0, 0, 1, plain); if (more) more(c); hand(c, 19, 28, 0.86, { pose: pose || 'rest', act: act ? [act] : [] }); c.restore(); } });
  N.move = mouse('move', '', [0, 92, 'R'], rep('move', 3), (c) => fill(c, RED, [76, -10], [92, 0], [76, 10]));
  // ปลายลูกศรคือจุดที่ชี้: ภาพโดนกับไม่โดน แล้วแตะไฟทีละดวง
  const LAMP = [[700, 70], [850, 165], [700, 262]];
  N.point = { w: 920, h: 330, live: true, steps: LAMP.map(([x, y]) => ['touch', x - 40, y - 40, 80, 80]), pic: (c, step) => { const P = Art.paperProps, z = 118,
      a = Art.PAPER_TIP, b = Art.PAPER_BODY; [true, false].forEach((ok, i) => { const x = 8 + i * 304, ex = x + (ok ? 124 : 174), ey = ok ? 118 : 158;
      const f = c.createLinearGradient(0, 0, 0, 312); f.addColorStop(0, '#5a3f86'); f.addColorStop(1, '#a8649a'); c.fillStyle = f; c.beginPath();
      c.roundRect(x, 6, 288, 312, 18); c.fill(); c.save(); c.translate(ex, ey); c.save(); c.translate(0, 72); c.scale(1.15, 1.15); P.nest(c); c.restore();
      P.egg(0)(c); c.restore(); const tx = ok ? ex : ex + (a.x - b.x) * z, ty = ok ? ey : ey + (a.y - b.y) * z, w = z * Art.PAPER_PAD;
      c.drawImage(Art.pointer(ok ? 'happy' : 'oops', z).img, tx - a.x * z - w / 2, ty - a.y * z - w / 2, w, w); const k = ok ? '#2f8a5a' : '#cf4038';
      c.strokeStyle = k; c.lineWidth = 5; c.beginPath(); c.arc(tx, ty, 20, 0, 7); c.stroke(); c.fillStyle = k; c.beginPath(); c.roundRect(x + 64, 262, 160, 46, 13);
      c.fill(); U.text(c, ok ? T.hit : T.off, x + 144, 295, 29, '#ffffff'); });
    LAMP.forEach(([x, y], i) => { c.save(); if (i < step) { c.shadowColor = '#ffc13a'; c.shadowBlur = 22; } c.fillStyle = i < step ? '#ffd23c' : '#dcc6c0';
      c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); c.restore(); c.strokeStyle = i < step ? '#e08a2a' : '#b98f80'; c.lineWidth = 5; c.stroke(); }); } };
  N.left = mouse('left', 'index', [6, 92, 'R'], rep('left', 3), (c) => tap(c, -19, -34, 1));
  N.double = mouse('double', 'index', [6, 92, 'R'], rep('double', 3), (c) => tap(c, -19, -34, 2));
  N.right = mouse('right', 'mid', [324, 74, 'L'], rep('right', 3), (c) => tap(c, 19, -36, 1));
  N.wheel = mouse('wheel', 'index', [330, 74, 'L'], ['wheelup', 'wheelup', 'wheeldown', 'wheeldown'], 0, 'roll');
  N.hold = mouse('hold', 'index', [6, 92, 'R'], rep('drag', 3), (c) => fill(c, RED, [82, -24], [106, -24], [106, -38], [132, -14], [106, 10], [106, -4], [82,
    -4]));

  // ---- แป้น: มือวาดแยกชั้นแล้วให้ขอบล่างจางหาย
  const DX = 190, DY = 442, mid = (n) => { const [x, y, w, h] = U.keyBox(n); return [x - DX + w / 2, y - DY + h / 2]; };
  const layer = (c, w, h, fn) => { const [v, d] = Art.paper.canvas(w * 2, h * 2); d.scale(2, 2); fn(d); const f = d.createLinearGradient(0, h - 46, 0, h);
    f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, '#000'); d.globalCompositeOperation = 'destination-out'; d.fillStyle = f;
      d.fillRect(0, h - 46, w, 46);
    c.drawImage(v, 0, 0, w, h); };
  // hands: [ปุ่ม, มือซ้ายไหม, เอียง, เยื้อง x, เยื้อง y]
  // hold = ปุ่มที่ต้องกดค้าง: กดอยู่แล้วปุ่มจมใต้นิ้ว เหมือนปุ่มหน้าต่าง (สูงขึ้นเพราะข้อมือยื่นลงมา)
  const kb = (hot, tag, steps, hands, more, hold) => ({ w: 936, h: hold ? 400 : 318, tag, steps, wide: true, hold, key: hot[1], live: !!(more || hold),
    pic: (c, i, t) => { const H = Art.hold, on = H.grip(hold); c.save(); c.translate(-DX, -DY);
    U.keyboard(c, { hot: on ? hot.slice(1) : hot, lang: 'en', dim: 1 }); if (on) H.key(c, on, { turn: 48 });
    if (hold) { if (!on) H.badge(c, hands[0][0], 1, true); H.badge(c, hot[1], 2, !!on); }
    if (on) { const [x, y, w] = U.keyBox(on); near = on === 'Shift'; // ปุ่ม A อยู่ติด Shift ซ้าย ป้ายจึงลงข้างล่างและไม่วาดมือที่สอง
      H.tag(c, near ? x + w + 74 : x + w / 2 + (on === 'ShiftR' ? -30 : 30), near ? y + 70 : y - 34, Game.text.type.keep); } c.restore();
    (hands || []).slice(on === 'Shift' ? 2 : on ? 1 : 0).forEach(([n, flip, turn = -16, dx = 0, dy = 6]) => { const [x, y] = mid(n);
      layer(c, 936, 318, (d) => hand(d, x + dx, y + dy, 0.92, { pose: 'point', act: ['index'], tip: 'index', flip, turn })); }); if (more) more(c, i, t); } });
  const over = (n, dx, dy) => { const [x, y] = mid(n); return [x + dx, y + dy]; };
  N.home = kb(['f', 'j'], [318, 48, 'D'], ['key:KeyF', 'key:KeyJ'], [], (c) => layer(c, 936, 318, (d) => ['f', 'j'].forEach((n, i) => hand(d, mid(n)[0], 160,
    1.72,
    { pose: 'keys', act: ['index'], tip: 'index', flip: !i }))));
  N.enter = kb(['Enter'], [...over('Enter', -96, -92), 'D'], rep('key:Enter', 3), [['Enter']]);
  N.del = kb(['⌫'], [...over('⌫', -236, -24), 'R'], rep('key:Backspace', 3), [['⌫']]);
  N.space = kb(['Space'], [...over('Space', -106, -94), 'D'], rep('key:Space', 3), [['Space', 0, -10, 70]]);
  N.shift = kb(['Shift', 'a'], [...over('ShiftR', -120, -92), 'D'], rep('shift:KeyA', 3), [['ShiftR', 0, -16, 14], ['a', 1]], 0, 'Shift');
  const capsOn = (i) => { const now = Game.input.caps; return typeof now === 'boolean' ? now : i === 1 || i === 2; };
  // Caps Lock คืออะไร: จอซ้ายไฟดับได้ตัวเล็ก จอขวาไฟติดได้ตัวใหญ่ จอที่เป็นอยู่ตอนนี้สว่าง
  N.caps = kb(['Caps'], [...over('Caps', 70, -24), 'L'], ['key:CapsLock', 'char', 'key:CapsLock', 'char'], [['Caps', 1]], (c, i, t) => { const on = capsOn(i);
    if (on) { const [x, y] = mid('Caps'); c.fillStyle = '#3fdc6a'; c.beginPath(); c.arc(x + 33, y - 12, 6, 0, 7); c.fill(); }
    T.capsBox.forEach(([say, abc], k) => { const x = 396 + k * 252, now = !!on === !!k, got = (t || '')[1 - k];
      U.card(c, x, 8, 226, 206, now ? 'go' : 'cream', 16);
      c.fillStyle = k ? '#2fc45a' : '#8d7d92'; c.beginPath(); c.arc(x + 44, 44, 11, 0, 7); c.fill(); c.strokeStyle = '#5a1f3c'; c.lineWidth = 3; c.stroke();
      U.text(c, say, x + 66, 55, 32, U.PLUM, 'left'); if (/^[a-z]$/i.test(got || '')) U.text(c, got, x + 113, 176, 108, U.PLUM);
      else U.text(c, [...abc].join(' '), x + 113, 158, 64, U.PLUM); }); });
  N.lang = { w: 936, h: 318, steps: ['lang'] }; // ทั้งใบอยู่ js/news-lang.js
  [['copy', 'c'], ['paste', 'v'], ['undo', 'z']].forEach(([k, n]) => { const dx = { c: 34, v: 34, z: 26 }[n]; N[k] = kb(['Ctrl', n], [60, 131, 'D'],
    rep('ctrl:Key' + n.toUpperCase(), 2), [['Ctrl', 1, 4, -8], [n, 0, -16, dx - 34]], 0, 'Ctrl'); });
  const num = (hot, act, tag, steps, off) => ({ w: 840, h: 316, tag, steps, pic: (c) => { c.save(); c.translate(-112, 66); c.scale(0.6, 0.6);
    U.keyboard(c, { hot: [], lang: 'en', dim: 1, y: 30 }); c.restore(); c.save(); c.translate(566, 6); c.scale(0.7, 0.7);
      U.numpad(c, { x: 16, y: 46, hot, off });
    c.restore(); layer(c, 840, 318, act); } });
  N.pad = num(['4', '5', '6'], (d) => hand(d, 647, 190, 1.4, { pose: 'pad', act: ['mid'], tip: 'mid' }), [296, 2, 'R'], rep('pad', 3), 0);
  N.num = num(['Num'], (d) => hand(d, 602, 66, 0.92, { pose: 'point', act: ['index'], tip: 'index', turn: -16 }), [286, 40, 'R'], ['key:NumLock'], 1);

  // ---- หน้าต่าง ไฟล์ เว็บ: จอเล็กที่กดได้จริง ขั้นสุดท้ายเห็นผล
  const W = 560, H = 306, icons = {};
  const box = (c, x, y, w, h, r, f) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = f; c.fill();
    }, line = (c, k, w, ...p) => { c.strokeStyle = k; c.lineWidth = w;
    c.lineCap = 'round'; c.beginPath(); p.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); },
    say = (c, t, x, y, px = 24, k = '#2a2440', al = 'left') => { c.font = `600 ${px}px 'Noto Sans Thai Looped'`; c.textAlign = al; c.fillStyle = k;
      c.fillText(t, x, y); };
  const draw = (c, n, x, y, s) => { const m = icons[n]; if (m && m.complete) c.drawImage(m, x, y, s, s); };
  // รูปไอคอนเป็น svg ต้องแปลงเป็นภาพก่อน ทำครั้งเดียวตอนเปิดเกม
  N.load = () => ['folder', 'web', 'note'].forEach((n) => { const m = (icons[n] = new Image());
    m.src = 'data:image/svg+xml,' + encodeURIComponent(I[n].replace('<svg ',
    '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" ')); });
  const desk = (c, up) => { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#8fc4f2'); g.addColorStop(1, '#5a86d8'); box(c, 0, 0, W, H, 16, g);
    box(c, 0, H - 48, W, 48, [0, 0, 16, 16], '#eef2fb'); draw(c, 'note', 262, H - 43, 38); if (up) box(c, 268, H - 7, 26, 4, 2, '#3a78c8'); };
  const lines = (c, x, y, w) => [w * 0.7, w, w * 0.55].forEach((n, i) => box(c, x, y + i * 32, n, 13, 7, '#e3e6f0'));
  // กรอบหน้าต่าง ปุ่ม ย่อ ขยาย ปิด กว้างปุ่มละ 52  hot = ปุ่มที่เน้น
  const win = (c, x, y, w, h, hot) => { c.save(); c.shadowColor = 'rgba(30,10,60,.35)'; c.shadowBlur = 12; c.shadowOffsetY = 6;
    box(c, x, y, w, h, 12, '#fff'); c.restore();
    box(c, x, y, w, 46, [12, 12, 0, 0], '#dfe7f5'); const X = x + w - 156, k = (i) => (hot === i ? '#fff' : '#6d7896');
    if (hot !== undefined) box(c, X + hot * 52, y, 52, 46, hot === 2 ? [0, 12, 0, 0] : 0, RED); line(c, k(0), 4, [X + 16, y + 24], [X + 36, y + 24]);
      c.strokeStyle = k(1);
    c.strokeRect(X + 69, y + 14, 18, 18); line(c, k(2), 4, [X + 121, y + 15], [X + 139, y + 33]); line(c, k(2), 4, [X + 139, y + 15], [X + 121, y + 33]); };
  const text = (c, x, y, w) => { win(c, x, y, w, 210); lines(c, x + 24, y + 74, w - 60); };
  const screen = (tag, steps, pic) => ({ w: W, h: H, tag, steps, pic, live: true, on: true });
  const B = (i) => [500 - 156 + i * 52, 20, 52, 46];
  const three = (i, tag, done) => screen(tag, [['left', ...B(i)]], (c, n) => { desk(c, 1); if (n) done(c); else { win(c, 60, 20, 440, 214, i);
    lines(c, 84, 94, 380); } });
  N.shut = three(2, [352, 88, 'U'], () => 0); N.min = three(0, [266, 88, 'U'], (c) => { c.setLineDash([4, 10]); line(c, '#fff', 5, [281, 40], [281, 236]);
    c.setLineDash([]);
    c.strokeStyle = '#ffcf4a'; c.lineWidth = 5; c.strokeRect(256, H - 45, 50, 42); });
  N.max = three(1, [289, 88, 'U'], (c) => { win(c, 0, 0, W, H - 48); lines(c, 26, 80, 480); });
  // หน้าต่างยืดหดตามเมาส์ ปล่อยแล้วค้างขนาดที่ลากได้  pull = [จุดที่กดในภาพ x, y, ลากไป x, y]
  const span = (p) => (p ? [Math.max(-120, Math.min(150, p[2])), Math.max(-50, Math.min(40, p[3]))] : [0, 0]);
  N.edge = screen([150, 214, 'R'], [['drag', 356, 176, 68, 68, 24]], (c, n, t, p) => { const [dx, dy] = span(p);
    desk(c, 1); win(c, 60, 20, 330 + dx, 190 + dy);
    lines(c, 84, 94, 270 + dx);
    if (!n) { c.translate(dx, dy); line(c, RED, 6, [374, 194], [408, 228]); fill(c, RED, [414, 234], [410, 212], [392, 230]); fill(c, RED, [366, 186], [370, 208], [388, 190]); c.translate(-dx, -dy); } }); N.edge.pull = span;
  N.task = screen([176, 198, 'D'], [['left', 254, H - 48, 54, 48]], (c, n) => { desk(c, 1); if (n) { win(c, 60, 20, 440, 214); lines(c, 84, 94, 380); } });
  N.keep = screen(null, [['left', 66, 70, 72, 40], ['left', 72, 112, 200, 48]], (c, n) => { desk(c, 1); win(c, 60, 20, 440, 214);
    say(c, n > 1 ? '✓ ' + T.save : '●', 82, 51, 24,
    n > 1 ? '#2f8a5a' : '#c9502c'); T.top.forEach((t, i) => say(c, t, 78 + i * 96, 98)); lines(c, 84, 134, 380); if (n !== 1) return;
  c.save(); c.shadowColor = 'rgba(30,10,60,.35)'; c.shadowBlur = 10; box(c, 68, 110, 208, 56, 10, '#fff'); c.restore(); disk(c, 84, 124, 28);
    say(c, T.save, 124, 147); });
  const disk = (c, x, y, s) => { box(c, x, y, s, s, 4, '#4a78d0'); box(c, x + s * 0.24, y, s * 0.5, s * 0.34, 1, '#dfe8fb');
    box(c, x + s * 0.18, y + s * 0.52, s * 0.64, s * 0.48, 1, '#fff'); };
  // ช่องพิมพ์: ว่าง → มีเคอร์เซอร์ → ตัวที่เด็กพิมพ์เอง
  const field = (c, x, y, w, on, t, lead) => { box(c, x, y, w, 44, 10, '#fff'); c.strokeStyle = on ? '#0f6cbd' : '#9aa6bf'; c.lineWidth = on ? 4 : 2;
    c.beginPath();
    c.roundRect(x, y, w, 44, 10); c.stroke(); const at = x + (lead ? 48 : 14); say(c, t, at, y + 31); c.font = "600 24px 'Noto Sans Thai Looped'";
    if (on) line(c, '#1b1b1f', 3, [at + c.measureText(t).width + 4, y + 9], [at + c.measureText(t).width + 4, y + 35]); };
  const TYPE = ['char', 'char', 'key:Enter'];
  N.name1 = screen(null, [['left', 200, 116, 280, 44], ...TYPE], (c, n, t) => { desk(c, 1); win(c, 60, 20, 440, 214); say(c, T.saveAs, 82, 52);
    say(c, T.name, 86, 146);
    field(c, 200, 116, 280, n > 0 && n < 4, t); box(c, 360, 176, 120, 42, 10, n > 3 ? '#2f8a5a' : '#c9d2e6');
      say(c, n > 3 ? '✓' : T.save, 420, 206, 24, n > 3 ? '#fff' : '#5a6480',
      'center'); });
  N.rename1 = screen(null, [['right', 60, 40, 110, 130], ['left', 186, 186, 196, 42], ...TYPE], (c, n, t) => { desk(c);
    if (n && n < 5) box(c, 60, 40, 110, 130, 10, 'rgba(255,255,255,.4)');
    draw(c, 'note', 78, 44, 74); if (n < 2) say(c, T.file, 115, 154, 24, '#fff', 'center'); else if (n < 5) field(c, 50, 124, 150, true, t);
      else say(c, t || T.fresh, 115, 154, 24, '#fff',
      'center'); if (n !== 1) return; c.save(); c.shadowColor = 'rgba(30,10,60,.35)'; c.shadowBlur = 10; box(c, 180, 48, 208, 188, 10, '#fff'); c.restore();
  T.menu.forEach((m, i) => say(c, m, 200, 86 + i * 44)); });
  // ลบไฟล์ด้วยเมนูคลิกขวา
  N.del1 = screen(null, [['right', 60, 40, 110, 130], ['left', 186, 142, 196, 42]], (c, n) => { desk(c); if (n > 1) return;
    if (n) box(c, 60, 40, 110, 130, 10, 'rgba(255,255,255,.4)'); draw(c, 'note', 78, 44, 74); say(c, T.file, 115, 154, 24, '#fff', 'center'); if (!n) return;
    c.save(); c.shadowColor = 'rgba(30,10,60,.35)'; c.shadowBlur = 10; box(c, 180, 48, 208, 188, 10, '#fff'); c.restore();
    T.menu.forEach((m, i) => say(c, m, 200, 86 + i * 44)); });
  // ลากคลุมข้อความ: เริ่มหน้าตัวแรก ลากจนสุดคำ
  N.mark1 = screen([70, 48, 'D'], rep(['drag', 80, 108, 170, 60, 60], 2), (c, n, t, p) => { desk(c, 1); win(c, 60, 20, 440, 214);
    [0, 1].forEach((i) => box(c, 270 - i * 180, 132 + i * 76, 190 + i * 140, 13, 7, '#e3e6f0'));
    c.font = "600 34px 'Noto Sans Thai Looped'"; const w = c.measureText(T.mark).width; const put = (x) => Math.max(90, Math.min(98 + w, x));
    if (p) { const a = put(p[0]), b = put(p[0] + p[2]); box(c, Math.min(a, b), 112, Math.abs(b - a), 52, 2, '#8ab8f5'); }
    say(c, T.mark, 94, 150, 34); if (n > 1) return; line(c, RED, 6, [94, 188], [94 + w, 188]); fill(c, RED, [96 + w, 176], [118 + w, 188], [96 + w, 200]); }); N.mark1.pull = () => [0, 0];
  // ป้ายหลอกที่ปิดไม่ได้
  N.adult1 = screen([148, 246, 'R'], [['left', 366, 208, 184, 50]], (c, n) => { desk(c, 1); if (!n) { box(c, 70, 24, 330, 150, 12, '#3a1016');
    box(c, 70, 24, 330, 40, [12, 12, 0, 0], '#e2493b'); line(c, '#fff', 4, [372, 36], [386, 52]); line(c, '#fff', 4, [386, 36], [372, 52]);
    say(c, T.scam, 235, 120, 28, '#ffb0a0', 'center'); } box(c, 366, 208, 184, 50, 12, n ? '#2f8a5a' : '#2f6a8a');
  say(c, n ? '✓' : T.call, 458, 242, 25, '#fff6dc', 'center'); });
  const icon = (n, tag, word, open) => screen(tag, [['double', 210, 60, 140, 130]], (c, k) => { desk(c); if (k) { open(c); return; } draw(c, n, 232, 58, 96);
    say(c, word, 280, 182, 26, '#fff', 'center'); });
  N.folder1 = icon('folder', [-20, 92, 'R'], T.folder, (c) => { win(c, 60, 20, 440, 214); say(c, T.folder, 82, 52);
    [0, 1, 2].forEach((i) => draw(c, 'note', 100 + i * 124, 96, 80)); });
  // เว็บ: แถบแท็บ ลูกศร ช่องที่อยู่ แล้วหน้าเว็บ  hot = ส่วนที่เน้น
  const web = (c, o) => { box(c, 0, 0, W, H, 16, '#fff'); box(c, 0, 0, W, 46, [16, 16, 0, 0], '#c9d8ee'); T.tabs.forEach((t, i) => { if (i && !o.two) return;
    const on = (o.on || 0) === i;
    box(c, 12 + i * 158, 8, 150, 40, [10, 10, 0, 0], on ? '#fff' : '#dfe8f6'); say(c, t, 30 + i * 158, 37); });
  line(c, o.back ? RED : '#6d7896', 5, [44, 72], [22, 72]); line(c, o.back ? RED : '#6d7896', 5, [32, 61], [21, 72], [32, 83]);
  if (o.bar) field(c, 70, 50, 460, o.bar > 1, o.t || ''); else box(c, 70, 52, 460, 40, 20, '#eef2fb'); };
  const cat = (c, x, y, s, k) => { fill(c, k, [x - s, y - s * 0.3], [x - s * 0.9, y - s * 1.3], [x - s * 0.3, y - s * 0.85]);
    fill(c, k, [x + s, y - s * 0.3], [x + s * 0.9,
    y - s * 1.3], [x + s * 0.3, y - s * 0.85]); c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); c.fillStyle = '#2a2440'; [-1, 1].forEach((e) => { c.beginPath();
      c.arc(x + e * s * 0.36, y - s * 0.08, s * 0.11, 0, 7); c.fill(); }); line(c, '#2a2440', 3, [x - s * 0.18, y + s * 0.3], [x, y + s * 0.4], [x + s * 0.18,
        y + s * 0.3]); };
  const page = (c) => { cat(c, 130, 200, 56, '#f0a050'); lines(c, 230, 160, 280); }, home = (c) => { say(c, T.site, 40, 140, 30); lines(c, 40, 216, 420); };
  N.browser = icon('web', [2, 92, 'R'], T.web, (c) => { web(c, {}); home(c); });
  N.link1 = screen([232, 168, 'L'], [['left', 30, 154, 176, 48]], (c, n) => { web(c, {}); if (n) { page(c); return; } say(c, T.site, 40, 140, 30);
    say(c, T.link, 40, 186, 28, '#1a5fd0');
    c.font = "600 28px 'Noto Sans Thai Looped'"; line(c, '#1a5fd0', 3, [40, 196], [40 + c.measureText(T.link).width, 196]); lines(c, 40, 224, 400); });
  N.back = screen([80, 50, 'L'], [['left', 8, 50, 50, 44]], (c, n) => { web(c, { back: !n }); (n ? home : page)(c); });
  N.url = screen([330, 108, 'U'], [['left', 70, 50, 460, 44], ...TYPE], (c, n, t) => { web(c, { bar: n && n < 4 ? 2 : 1, t }); if (n > 3) page(c); });
  N.find = screen([330, 214, 'U'], [['left', 90, 158, 380, 44], ...TYPE], (c, n, t) => { web(c, {}); if (n > 3) { page(c); return;
    } field(c, 90, 158, 380, n > 0, t, true);
    c.strokeStyle = '#5a6480'; c.lineWidth = 4; c.beginPath(); c.arc(112, 177, 9, 0, 7); c.stroke(); line(c, '#5a6480', 4, [119, 184], [127, 192]); });
  N.tab = screen([117, 60, 'U'], [['left', 170, 8, 150, 40]], (c, n) => { web(c, { two: true, on: n ? 1 : 0 });
    cat(c, 130, 200, 56, n ? '#6fb0f0' : '#f0a050'); lines(c, 230, 160, 280); });
})();
