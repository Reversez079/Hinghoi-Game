// ร่าง: การ์ดเปลี่ยนภาษาเป็นการซ้อมเอง กดครบจังหวะแล้วฉากโรงละครพลิกไทย/ENG (ยังไม่ใช่เกมจริง) ใช้: node drafts/winworld/theatre.js <โฟลเดอร์> หลัง python3 build.py
const { chromium } = require('playwright'), path = require('path'), OUT = process.argv[2] || '.';
const draw = (o) => { const U = Art.board, V = Art.view, { drape, frame, pit } = Art.stageParts, g = Art.paperProps.grad, { piece: P, box2: B, disc: D, poly: Y } = V;
  const box = document.querySelector('#game').getBoundingClientRect(), [v, c] = Art.paper.canvas(2560, 1440); c.scale(2, 2);
  v.style.cssText = `position:fixed;left:${box.x}px;top:${box.y}px;width:${box.width}px;height:${box.height}px;z-index:50`;
  const path = (pts) => (d) => { d.beginPath(); pts.forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)); d.closePath(); };
  const rope = (x, y) => { c.strokeStyle = '#d9a878'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 60); c.lineTo(x, y); c.stroke(); };
  const hill = (y, d, col, col2) => { const pts = [[0, 660]]; for (let x = 0; x <= 1280; x += 40) pts.push([x, y + Math.sin((x + d) / 120) * 26]); pts.push([1280, 660]); P(c, path(pts), g(c, 0, y - 30, 0, 640, col, col2), 10); };
  const cloud = (x, y) => { rope(x + 40, y); P(c, (d) => { d.beginPath(); [[0, 8, 26], [36, -8, 36], [76, 8, 26]].forEach(([a, b, r]) => { d.moveTo(x + a + r, y + b); d.arc(x + a, y + b, r, 0, 7); }); d.rect(x, y + 4, 76, 30); }, g(c, 0, y - 40, 0, y + 34, '#ffffff', '#ffe6d6'), 8); };
  const sky = (th, drop) => { c.save(); c.translate(0, drop || 0); c.fillStyle = g(c, 0, 0, 0, 660, ...(th ? ['#1b1650', '#3d3a94'] : ['#ffa659', '#ffe2a8'])); c.fillRect(0, 0, 1280, 660);
    for (let i = 0; i < 16; i++) { c.fillStyle = th ? 'rgba(255,255,255,.04)' : 'rgba(255,255,255,.12)'; if (i % 2) c.fillRect(i * 80, 0, 80, 660); }
    if (th) { rope(1010, 130); P(c, D(1010, 180, 54), g(c, 0, 126, 0, 234, '#fffbe6', '#ffe08a'), 10); c.fillStyle = '#322e80'; D(1036, 164, 44)(c); c.fill();
      [[215, 300], [430, 150], [520, 330], [790, 310], [880, 130], [1085, 300]].forEach(([x, y]) => { rope(x, y); const st = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 6 : 15; st.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } P(c, Y(st), '#ffe58a', 5); }); }
    else { rope(1010, 130); P(c, (d) => { d.beginPath(); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, r = i % 2 ? 62 : 88; d[i ? 'lineTo' : 'moveTo'](1010 + Math.cos(a) * r, 186 + Math.sin(a) * r); } d.closePath(); }, '#ffcf3f', 9); P(c, D(1010, 186, 50), g(c, 0, 136, 0, 236, '#fff09a', '#ffc62e'), 6); cloud(200, 300); cloud(800, 140); }
    hill(430, 0, th ? '#2f4a86' : '#9ccf6a', th ? '#1d2a58' : '#5f9a45'); hill(490, 210, th ? '#23386c' : '#7fbb52', th ? '#141c42' : '#487a37');
    [[195, 470, 1], [1085, 460, 1.15], [1125, 505, 0.8]].forEach(([x, y, k]) => { c.fillStyle = '#8a5430'; c.fillRect(x - 5 * k, y, 10 * k, 34 * k); [0, 1].forEach((n) => P(c, Y([[x, y - 78 * k + n * 28 * k], [x + 34 * k, y - 24 * k + n * 22 * k], [x - 34 * k, y - 24 * k + n * 22 * k]]), th ? '#2e6c74' : '#3f9a5e', 6)); });
    if (drop) { P(c, B(0, 652, 1280, 18, 9), g(c, 0, 652, 0, 670, '#d99a5c', '#8a5430'), 8); } c.restore(); };
  const theatre = () => { for (const s of [0, 1]) { const [dv, d] = Art.paper.canvas(118, 580); drape(d, 118, 562); c.save(); if (s) { c.translate(1280, 0); c.scale(-1, 1); } c.shadowColor = 'rgba(6,0,30,.7)'; c.shadowBlur = 22; c.shadowOffsetX = s ? -8 : 8; c.drawImage(dv, 50, 66); c.restore(); } pit(c); frame(c);
    for (let i = 0; i < 13; i++) { c.fillStyle = 'rgba(255,220,120,.35)'; D(106 + i * 89, 643, 15)(c); c.fill(); c.fillStyle = '#fff6c8'; D(106 + i * 89, 643, 7)(c); c.fill(); } };
  const card = (x, y, w, h, fill, edge) => { P(c, B(x - 5, y - 5, w + 10, h + 10, 20), edge || '#e8a95c', 9); c.fillStyle = fill || '#fff3da'; B(x, y, w, h, 16)(c); c.fill(); };
  const big = (t, x, y, w, col) => { rope(x - w / 2 + 34, y - 62); rope(x + w / 2 - 34, y - 62); card(x - w / 2, y - 62, w, 124, col, '#e8a95c'); c.strokeStyle = '#fff0c4'; c.lineWidth = 4; B(x - w / 2 + 10, y - 52, w - 20, 104, 10)(c); c.stroke(); U.text(c, t, x, y + 30, 86, '#fff'); };
  const banner = (t, red) => { const w = U.width(c, t, 38) + 90; card(640 - w / 2, 78, w, 68, red ? '#d9493d' : '#fff3da', red ? '#fff3da' : '#e8a95c'); U.text(c, t, 640, 124, 38, red ? '#fff' : '#5a1f3c'); };
  const tile = (t, x, y, th) => { rope(x, y); P(c, B(x - 34, y - 34, 68, 68, 16), th ? g(c, 0, y - 34, 0, y + 34, '#a9a6ff', '#6f6bd0') : g(c, 0, y - 34, 0, y + 34, '#ffc45a', '#ee8b2e'), 8); U.text(c, t, x, y + 15, 40, '#fff'); };
  const fly = (who, x, y, s) => { const q = c.createRadialGradient(x, y, 4, x, y, 80 * s); q.addColorStop(0, 'rgba(255,240,150,.75)'); q.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = q; D(x, y, 80 * s)(c); c.fill(); c.save(); c.translate(x, y); c.scale(s, s); Art.duoDraw(c, who, 'happy', 0); c.restore(); };
  const lamps = (n) => [0, 1, 2].forEach((i) => { const x = 212 + i * 52, y = 190, on = i < n; rope(x, y - 22); if (on) { c.fillStyle = 'rgba(255,214,60,.4)'; D(x, y, 34)(c); c.fill(); }
    P(c, B(x - 18, y - 20, 36, 44, 14), on ? g(c, 0, y - 20, 0, y + 24, '#fff3a0', '#ffae2e') : g(c, 0, y - 20, 0, y + 24, '#c9b3bd', '#937d8c'), 7); c.fillStyle = '#5a1f3c'; c.fillRect(x - 11, y - 25, 22, 7); c.fillRect(x - 11, y + 22, 22, 7); });
  const beats = (now) => { const list = ['กด ⊞ ค้าง', 'เคาะ Space', 'ปล่อยมือ'], w = list.map((t) => U.width(c, t, 30) + 82); let x = 640 - (w[0] + w[1] + w[2] + 80) / 2;
    list.forEach((t, i) => { const done = i + 1 < now, on = i + 1 === now; card(x, 384, w[i], 50, done ? '#cdeec4' : on ? '#ffd86a' : '#efe0d6', on ? '#d9822b' : '#b98a6a');
      c.fillStyle = '#5a1f3c'; D(x + 30, 409, 18)(c); c.fill(); U.text(c, done ? '✓' : String(i + 1), x + 30, 418, 24, '#fff3da'); U.text(c, t, x + 58 + (w[i] - 82) / 2, 420, 30, '#5a1f3c'); x += w[i]; if (i < 2) U.text(c, '➜', x + 20, 420, 30, '#fff'); x += 40; }); };
  const arrow = (n) => { const [x, y, w] = U.keyBox(n), ax = x + w / 2, ay = y - 2; c.beginPath(); [[0, -62], [34, -28], [14, -28], [14, 4], [-14, 4], [-14, -28], [-34, -28]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](ax + a, ay + b));
    c.closePath(); c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#d9493d'; c.fill(); };
  if (o.start) { sky(false); c.save(); c.beginPath(); c.rect(640, 0, 640, 720); c.clip(); sky(true); c.restore();
    for (const s of [0, 1]) { const [dv, d] = Art.paper.canvas(330, 580); drape(d, 330, 560); c.save(); if (s) { c.translate(1280, 0); c.scale(-1, 1); } c.drawImage(dv, 50, 66, 300, 580); c.restore(); }
    theatre(); banner('เปลี่ยนภาษา: กดให้ถูกจังหวะ ฉากจะพลิก!'); big('ENG', 470, 260, 210, '#e2761f'); big('ไทย', 810, 260, 210, '#3a2f86'); fly('wib', 470, 400, 1.25); fly('wab', 810, 400, 1.25);
    P(c, B(490, 506, 300, 116, 36), g(c, 0, 506, 0, 622, '#3fb3a4', '#1f7468'), 16); U.text(c, 'เริ่ม ▶', 640, 588, 64, '#fff'); }
  else { sky(o.th); if (o.half) { c.save(); c.beginPath(); c.rect(0, 0, 1280, 340); c.clip(); sky(true); c.restore(); P(c, B(0, 334, 1280, 18, 9), g(c, 0, 334, 0, 352, '#d99a5c', '#8a5430'), 14); }
    if (o.burst) for (let i = 0; i < 34; i++) { const a = i * 0.9, r = 150 + (i % 5) * 45; c.fillStyle = 'rgba(255,243,160,.95)'; D(640 + Math.cos(a) * r * 1.5, 260 + Math.sin(a) * r * 0.6, 4 + (i % 4))(c); c.fill(); }
    theatre(); lamps(o.lamps); const L = o.th ? 'กขคง' : 'ABCD'; if (!o.half) { tile(L[0], 355, 292, o.th); tile(L[1], 420, 196, o.th); tile(L[2], 860, 196, o.th); tile(L[3], 925, 292, o.th); }
    big(o.th ? 'ไทย' : 'ENG', 640, 240, 280, o.th ? '#3a2f86' : '#e2761f'); fly('wib', 245, 320, 1); fly('wab', 1035, 320, 1);
    banner(o.say, o.red); P(c, B(1122, 84, 98, 56, 16), g(c, 0, 84, 0, 140, '#3fb3a4', '#1f7468'), 9); U.text(c, 'ออก', 1171, 122, 28, '#fff'); beats(o.beat);
    U.keyboard(c, { hot: o.hot || [], on: o.on || [], lang: o.th ? 'th' : 'en', dim: 1 }); (o.up || []).forEach(arrow); }
  document.body.append(v); };
const real = () => { const G = window.Game; G.news.open('lang'); G.app.go('news:lang'); G.news.now().view = false;
  setTimeout(() => { const n = G.news.now(), q = (s) => document.querySelector('.nw ' + s); n.s = { ways: [0, 1], i: 1, from: 'th', ch: 'ด', to: null, bad: 0, saw: false, wait: 0 }; G.news.paint();
    q('h2').textContent = 'ทีนี้ลองของจริง'; q('.new').textContent = G.text.news.ways.of(2, 2); }, 500); };
const F = { a: { start: 1 }, b: { th: 0, lamps: 0, beat: 1, hot: ['Win'], say: 'พาหิ่งห้อยไปฉากไทย! กด ⊞ ค้างไว้' },
  c: { th: 0, lamps: 0, beat: 2, hot: ['Space'], on: ['Win'], half: 1, say: 'ค้างไว้นะ... แล้วเคาะ Space!' },
  d: { th: 1, lamps: 1, beat: 3, on: ['Win', 'Space'], up: ['Win', 'Space'], burst: 1, red: 1, say: 'ถึงฉากไทยแล้ว! ปล่อยมือ' },
  e: { th: 1, lamps: 3, beat: 4, burst: 1, end: 1, say: 'โคมติดครบ 3 ดวง เก่งมาก!' } };
(async () => { const b = await chromium.launch(), file = 'file://' + path.resolve('hinghoi-game.html');
  const run = async (name) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' })).newPage();
    p.on('pageerror', (e) => console.log(name, e.message)); await p.goto(file + '#s4z1'); await p.waitForSelector('html[data-ready]');
    await p.evaluate(() => { Game.config.news.on = false; if (Game.app.page === 'news') Game.app.go('newsoff'); }); await p.waitForTimeout(2000);
    await p.evaluate(F[name] ? draw : real, F[name]); await p.waitForTimeout(900); await p.mouse.move(1279, 719); await p.screenshot({ path: `${OUT}/${name}.png` }); };
  for (const n of 'abcdef') await run(n);
  await b.close(); })();
