// ร่าง: การ์ดเปลี่ยนภาษาเป็นการซ้อมเอง กดครบจังหวะแล้วโลกพลิกไทย/ENG (ยังไม่ใช่เกมจริง) ใช้: node drafts/winworld/shot.js <โฟลเดอร์> หลัง python3 build.py
const { chromium } = require('playwright'), path = require('path'), OUT = process.argv[2] || '.';
const draw = (o) => { const U = Art.board, box = document.querySelector('#game').getBoundingClientRect(), [v, c] = Art.paper.canvas(2560, 1440); c.scale(2, 2);
  v.style.cssText = `position:fixed;left:${box.x}px;top:${box.y}px;width:${box.width}px;height:${box.height}px;z-index:50`;
  const R = (x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const O = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const sky = (th) => { const g = c.createLinearGradient(0, 0, 0, 720); (th ? ['#141040', '#2d2a78', '#4c4aa8'] : ['#ff9d4a', '#ffc870', '#ffecb8']).forEach((s, i) => g.addColorStop(i / 2, s));
    c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
    if (th) { O(1100, 190, 62, '#fff6d0'); O(1128, 172, 54, '#2a2670'); for (let i = 0; i < 46; i++) O((i * 283) % 1280, 20 + ((i * 137) % 300), 2 + (i % 3), '#fff'); }
    else { for (let i = 0; i < 12; i++) { c.save(); c.translate(1100, 190); c.rotate(i * Math.PI / 6); R(78, -7, 40, 14, 7, '#ffdf5e'); c.restore(); } O(1100, 190, 66, '#ffdf5e');
      [[230, 180], [820, 120]].forEach(([x, y]) => { O(x, y, 34, '#fff'); O(x + 38, y - 14, 44, '#fff'); O(x + 82, y, 32, '#fff'); R(x - 4, y, 90, 34, 17, '#fff'); }); }
    [[th ? '#242062' : '#e8914a', 395, 0], [th ? '#1a1750' : '#c96f3c', 440, 210]].forEach(([col, y, d]) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, 720);
      for (let x = 0; x <= 1280; x += 20) c.lineTo(x, y + Math.sin((x + d) / 130) * 30); c.lineTo(1280, 720); c.fill(); }); };
  const fly = (who, x, y, s) => { const g = c.createRadialGradient(x, y, 4, x, y, 90 * s); g.addColorStop(0, 'rgba(255,240,150,.8)'); g.addColorStop(1, 'rgba(255,240,150,0)'); O(x, y, 90 * s, g);
    c.save(); c.translate(x, y); c.scale(s, s); Art.duoDraw(c, who, 'happy', 0); c.restore(); };
  const letters = (th) => [...(th ? 'กขคง' : 'ABCD')].forEach((t, i) => { const x = [95, 270, 1000, 1185][i], y = [330, 185, 325, 385][i];
    O(x, y, 44, '#fff'); O(x, y, 38, th ? '#8f8cf0' : '#ffb03a'); U.text(c, t, x, y + 17, 46, '#fff'); });
  const big = (t, y, s, col) => { c.lineJoin = 'round'; c.lineWidth = 16; c.strokeStyle = '#fff'; c.font = `800 ${s}px ${getComputedStyle(document.body).fontFamily}`; c.textAlign = 'center';
    c.strokeText(t, 640, y); c.fillStyle = col; c.fillText(t, 640, y); };
  const say = (t, y, red) => { const w = U.width(c, t, 40) + 70; R(640 - w / 2 - 4, y - 4, w + 8, 74, 22, '#fff'); R(640 - w / 2, y, w, 66, 18, red ? '#d9493d' : '#fff3da'); U.text(c, t, 640, y + 46, 40, red ? '#fff' : '#5a1f3c'); };
  const lamps = (n) => { R(24, 22, 236, 80, 24, 'rgba(255,255,255,.85)'); [0, 1, 2].forEach((i) => { const x = 74 + i * 68, on = i < n;
    if (on) O(x, 62, 34, 'rgba(255,214,60,.45)'); R(x - 18, 40, 36, 44, 12, on ? '#ffd23f' : '#c9ab9c'); R(x - 13, 33, 26, 9, 4, '#5a1f3c'); R(x - 13, 82, 26, 8, 4, '#5a1f3c'); }); };
  const beats = (now) => { const list = ['กด ⊞ ค้าง', 'เคาะ Space', 'ปล่อยมือ'], w = list.map((t) => U.width(c, t, 30) + 82); let x = 640 - (w[0] + w[1] + w[2] + 80) / 2;
    list.forEach((t, i) => { const done = i + 1 < now, on = i + 1 === now; if (on) R(x - 4, 388, w[i] + 8, 62, 20, '#d9822b'); R(x, 392, w[i], 54, 16, done ? '#cdeec4' : on ? '#ffd86a' : '#efe0d6');
      O(x + 32, 419, 19, '#5a1f3c'); U.text(c, done ? '✓' : String(i + 1), x + 32, 428, 24, '#fff3da'); U.text(c, t, x + 60 + (w[i] - 82) / 2, 430, 30, '#5a1f3c'); x += w[i]; if (i < 2) U.text(c, '➜', x + 20, 430, 30, '#fff'); x += 40; }); };
  const arrow = (n) => { const [x, y, w] = U.keyBox(n), ax = x + w / 2, ay = y - 2; c.beginPath(); [[0, -62], [34, -28], [14, -28], [14, 4], [-14, 4], [-14, -28], [-34, -28]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](ax + a, ay + b));
    c.closePath(); c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#d9493d'; c.fill(); };
  const exit = () => { R(1160, 26, 96, 56, 18, 'rgba(255,255,255,.85)'); U.text(c, 'ออก', 1208, 65, 28, '#5a1f3c'); };
  if (o.start) { sky(false); c.save(); c.beginPath(); c.moveTo(760, 0); c.lineTo(1280, 0); c.lineTo(1280, 720); c.lineTo(520, 720); c.clip(); sky(true); c.restore();
    big('เปลี่ยนภาษา', 170, 90, '#5a1f3c'); say('กดปุ่มให้ถูกจังหวะ โลกจะพลิก!', 225); fly('wib', 250, 420, 1.5); fly('wab', 1030, 420, 1.5); U.text(c, 'ENG', 250, 590, 70, '#fff'); U.text(c, 'ไทย', 1030, 590, 70, '#fff');
    R(470, 520, 340, 128, 40, '#1d5f57'); R(470, 510, 340, 128, 40, '#2f8f83'); U.text(c, 'เริ่ม ▶', 640, 600, 70, '#fff'); }
  else { sky(o.th);
    if (o.seam) { const g = c.createLinearGradient(820, 0, 1280, 0); g.addColorStop(0, 'rgba(76,74,168,0)'); g.addColorStop(1, 'rgba(30,26,100,.95)'); c.fillStyle = g; c.fillRect(820, 0, 460, 720); }
    letters(o.th); if (o.burst) { [260, 340, 430].forEach((r, i) => { c.strokeStyle = `rgba(255,236,140,${0.8 - i * 0.22})`; c.lineWidth = 14 - i * 3; c.beginPath(); c.arc(640, 230, r, 0, 7); c.stroke(); });
      for (let i = 0; i < 28; i++) { const a = i * 0.9, r = 200 + (i % 5) * 45; O(640 + Math.cos(a) * r * 1.3, 230 + Math.sin(a) * r * 0.7, 5 + (i % 4), '#fff3a0'); } }
    big(o.th ? 'ไทย' : 'ENG', 150, 120, o.th ? '#2b2160' : '#c96a1c'); const up = o.burst || o.end; fly('wib', up ? 410 : 105, up ? 120 : 545, up ? 1 : 1.15); fly('wab', up ? 870 : 1175, up ? 120 : 545, up ? 1 : 1.15);
    say(o.say, 240, o.red); lamps(o.lamps); exit(); beats(o.beat);
    U.keyboard(c, { hot: o.hot || [], on: o.on || [], lang: o.th ? 'th' : 'en', dim: 1 }); (o.up || []).forEach(arrow); }
  document.body.append(v); };
const real = () => { const G = window.Game; G.news.open('lang'); G.app.go('news:lang'); G.news.now().view = false;
  setTimeout(() => { const n = G.news.now(), q = (s) => document.querySelector('.nw ' + s); n.s = { ways: [0, 1], i: 1, from: 'th', ch: 'ด', to: null, bad: 0, saw: false, wait: 0 }; G.news.paint();
    q('h2').textContent = 'ทีนี้ลองของจริง'; q('.new').textContent = G.text.news.ways.of(2, 2); }, 500); };
const F = { a: { start: 1 }, b: { th: 0, lamps: 0, beat: 1, hot: ['Win'], say: 'พาหิ่งห้อยไปโลกไทย! กด ⊞ ค้างไว้' },
  c: { th: 0, lamps: 0, beat: 2, hot: ['Space'], on: ['Win'], seam: 1, say: 'ค้างไว้นะ... แล้วเคาะ Space!' },
  d: { th: 1, lamps: 1, beat: 3, on: ['Win', 'Space'], up: ['Win', 'Space'], burst: 1, red: 1, say: 'ถึงโลกไทยแล้ว! ปล่อยมือ' },
  e: { th: 1, lamps: 3, beat: 4, burst: 1, end: 1, say: 'โคมติดครบ 3 ดวง เก่งมาก!' } };
(async () => { const b = await chromium.launch(), file = 'file://' + path.resolve('hinghoi-game.html');
  const run = async (name) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' })).newPage();
    p.on('pageerror', (e) => console.log(name, e.message)); await p.goto(file + '#s4z1'); await p.waitForSelector('html[data-ready]');
    await p.evaluate(() => { Game.config.news.on = false; if (Game.app.page === 'news') Game.app.go('newsoff'); }); await p.waitForTimeout(2000);
    await p.evaluate(F[name] ? draw : real, F[name]); await p.waitForTimeout(900); await p.mouse.move(1279, 719); await p.screenshot({ path: `${OUT}/${name}.png` }); };
  for (const n of 'abcdef') await run(n);
  await b.close(); })();
