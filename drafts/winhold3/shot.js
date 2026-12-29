// ร่าง: ลานซ้อมเปลี่ยนภาษาแบบเต็มจอ+ล็อกแป้น (ยังไม่ใช่เกมจริง) ใช้: node drafts/winhold3/shot.js <โฟลเดอร์> หลัง python3 build.py
const { chromium } = require('playwright'), path = require('path'), OUT = process.argv[2] || '.';
// ปุ่มที่ค้างอยู่ยุบเข้ม ปุ่มที่ต้องปล่อยมีลูกศรชี้ขึ้น
const PAINT = `window.DRAW = (c, dx, dy, down, up) => { const U = Art.board; down.forEach((n) => { const [x, y, w, h] = U.keyBox(n);
  c.fillStyle = '#c96a1c'; c.beginPath(); c.roundRect(x - dx, y - dy + 4, w - 5, h - 7, 9); c.fill();
  if (n === 'Win') U.winKey(c, x - dx + w / 2 - 13, y - dy + 15, 22, '#fff'); else U.text(c, 'Space', x - dx + w / 2, y - dy + 34, 26, '#fff'); });
  up.forEach((n) => { const [x, y, w] = U.keyBox(n), ax = x - dx + w / 2, ay = y - dy - 4; c.beginPath();
  [[0, -62], [34, -28], [14, -28], [14, 4], [-14, 4], [-14, -28], [-34, -28]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](ax + a, ay + b)); c.closePath();
  c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#d9493d'; c.fill(); }); };`;
// stage: 0 ปุ่มเข้าลานบนการ์ดเดิม 1 รอกดปุ่มหน้าต่าง 2 ค้างทั้งคู่ 3 ครบหนึ่งรอบ
const yard = ([stage, down, up, msg, red]) => { const G = window.Game; G.news.open('lang'); G.app.go('news:lang'); G.news.now().view = false;
  setTimeout(() => { const n = G.news.now(), q = (s) => document.querySelector('.nw ' + s), K = G.screens.keys;
    n.s = { ways: [0, 1], i: 1, from: stage ? 'en' : 'th', ch: 'ด', to: null, bad: 0, saw: stage === 3, wait: 0 }; G.news.paint();
    q('h2').textContent = stage ? 'ลานซ้อมเปลี่ยนภาษา' : G.text.news.ways.title(2); q('.new').textContent = stage ? 'ซ้อม' : G.text.news.ways.of(2, 2);
    const c = q('.pz canvas').getContext('2d');
    if (stage) { c.clearRect(0, 0, 936, 318); c.save(); c.translate(-190, -442);
      Art.board.keyboard(c, { hot: [['Win'], ['Win'], [], []][stage], lang: stage === 3 ? 'th' : 'en', dim: 1 }); c.restore(); }
    DRAW(c, 190, 442, down, up);
    const chip = (t, i, beat) => { const done = i + 1 < beat; return `<span style="font-size:30px;padding:4px 16px" class="${done ? 'done' : i + 1 === beat ? 'on' : ''}"><b>${done ? '✓' : i + 1}</b>${K(t)}</span>`; };
    const beat = [1, 1, 3, 4][stage], wk = q('.wk'); q('.beats').hidden = false; q('.beats').style.gap = '10px';
    q('.beats').innerHTML = ['กด ⊞ ค้าง', 'เคาะ Space', 'ปล่อยมือ'].map((t, i) => chip(t, i, beat)).join('<i>➜</i>'); wk.innerHTML = K(msg); wk.classList.toggle('bad', !!red);
    if (!stage) { const b = document.createElement('button'); b.textContent = 'ซ้อมเต็มจอ ▶';
      b.style.cssText = 'position:absolute;right:18px;bottom:96px;padding:0 20px;border:0;border-radius:14px;font-family:inherit;font-weight:600;font-size:26px;line-height:44px;background:#2f8f83;color:#fff;box-shadow:0 4px 0 #1d5f57';
      q('h2').parentElement.append(b); return; }
    const th = stage === 3, side = q('.ab'); side.innerHTML = `<span style="display:flex;align-items:center;gap:14px;font-size:30px;white-space:nowrap">ตอนนี้
      <b style="min-width:130px;text-align:center;padding:4px 20px;border-radius:16px;font-size:46px;color:#fff;background:${th ? '#2b2160' : '#c96a1c'}">${th ? 'ไทย' : 'ENG'}</b></span>`;
    const stars = document.createElement('div'); stars.textContent = th ? '★★☆☆☆' : '★☆☆☆☆';
    stars.style.cssText = 'position:absolute;left:30px;bottom:110px;font-size:34px;color:#e8a21c;letter-spacing:8px'; q('h2').parentElement.append(stars);
    const x = document.createElement('button'); x.textContent = 'ออก'; x.style.cssText = 'position:absolute;right:20px;bottom:104px;padding:0 24px;border:0;border-radius:14px;font-family:inherit;font-size:26px;line-height:46px;background:#c9ab9c;color:#3b1d2e';
    q('h2').parentElement.append(x);
  }, 500); };
(async () => { const b = await chromium.launch(), file = 'file://' + path.resolve('hinghoi-game.html');
  const run = async (name, fn, arg) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' })).newPage();
    p.on('pageerror', (e) => console.log(name, e.message)); await p.goto(file + '#s4z1'); await p.waitForSelector('html[data-ready]'); await p.evaluate(PAINT);
    await p.evaluate(() => { Game.config.news.on = false; if (Game.app.page === 'news') Game.app.go('newsoff'); }); await p.waitForTimeout(2500);
    await p.evaluate(fn, arg); await p.waitForTimeout(1200); await p.mouse.move(1270, 10); await p.screenshot({ path: `${OUT}/${name}.png` }); };
  await Promise.all([run('a', yard, [0, ['Win'], [], '⊞ คือปุ่มรูปหน้าต่าง บางแป้นเขียนว่า Win', 0]), run('b', yard, [1, [], [], 'เปลี่ยนเป็น ไทย: กด ⊞ ค้างไว้ก่อน', 0]),
    run('c', yard, [2, ['Win', 'Space'], ['Win', 'Space'], 'ปล่อยมือทั้งสองปุ่ม', 1]), run('d', yard, [3, [], [], 'เก่งมาก! เป็นภาษาไทยแล้ว', 0])]);
  await b.close(); })();
