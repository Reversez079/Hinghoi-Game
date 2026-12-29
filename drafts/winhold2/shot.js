// ร่าง: จังหวะ "ปล่อยมือ" หลังเคาะ Space (ยังไม่ใช่เกมจริง) ใช้: node drafts/winhold2/shot.js <โฟลเดอร์> หลัง python3 build.py
const { chromium } = require('playwright'), path = require('path'), OUT = process.argv[2] || '.';
// ปุ่มที่ค้างอยู่ยุบเข้ม ปุ่มที่ต้องปล่อยมีลูกศรชี้ขึ้น
const PAINT = `window.DRAW = (c, dx, dy, down, up) => { const U = Art.board; down.forEach((n) => { const [x, y, w, h] = U.keyBox(n);
  c.fillStyle = '#c96a1c'; c.beginPath(); c.roundRect(x - dx, y - dy + 4, w - 5, h - 7, 9); c.fill();
  if (n === 'Win') U.winKey(c, x - dx + w / 2 - 13, y - dy + 15, 22, '#fff'); else U.text(c, 'Space', x - dx + w / 2, y - dy + 34, 26, '#fff'); });
  up.forEach((n) => { const [x, y, w] = U.keyBox(n), ax = x - dx + w / 2, ay = y - dy - 4; c.beginPath();
  [[0, -62], [34, -28], [14, -28], [14, 4], [-14, 4], [-14, -28], [-34, -28]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](ax + a, ay + b)); c.closePath();
  c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#d9493d'; c.fill(); }); };`;
const card = ([beat, down, up, msg, red]) => { const G = window.Game; G.news.open('lang'); G.app.go('news:lang'); G.news.now().view = false;
  setTimeout(() => { const n = G.news.now(), q = (s) => document.querySelector('.nw ' + s), K = G.screens.keys;
    n.s = { ways: [0, 1], i: 1, from: 'th', ch: 'ด', to: null, bad: 0, saw: beat === 4, wait: 0 }; G.news.paint();
    q('h2').textContent = G.text.news.ways.title(2); q('.new').textContent = G.text.news.ways.of(2, 2);
    DRAW(q('.pz canvas').getContext('2d'), 190, 442, down, up);
    const wk = q('.wk'); wk.innerHTML = K(msg); wk.classList.toggle('bad', !!red);
    q('.beats').hidden = false; q('.beats').style.gap = '10px';
    q('.beats').innerHTML = ['กด ⊞ ค้าง', 'เคาะ Space', 'ปล่อยมือ', 'กด ด'].map((t, i) => { const done = i + 1 < beat;
      return `<span style="font-size:30px;padding:4px 16px" class="${done ? 'done' : i + 1 === beat ? 'on' : ''}"><b>${done ? '✓' : i + 1}</b>${K(t)}</span>`; }).join('<i>➜</i>');
  }, 500); };
const zone = () => { const U = Art.board, g = document.querySelector('#game').getBoundingClientRect(), [v, c] = Art.paper.canvas(2560, 1440); c.scale(2, 2);
  v.style.cssText = `position:fixed;left:${g.x}px;top:${g.y}px;width:${g.width}px;height:${g.height}px;z-index:50`;
  DRAW(c, 0, 0, ['Win', 'Space'], ['Win', 'Space']); const [x, y] = U.keyBox('b'); U.sign(c, x, y - 70, 'up', 'ปล่อยมือทั้งสองปุ่ม', 'key'); document.body.append(v); };
(async () => { const b = await chromium.launch(), file = 'file://' + path.resolve('hinghoi-game.html');
  const run = async (name, fn, arg) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' })).newPage();
    p.on('pageerror', (e) => console.log(name, e.message)); await p.goto(file + '#s4z1'); await p.waitForSelector('html[data-ready]'); await p.evaluate(PAINT);
    await p.evaluate(() => { Game.config.news.on = false; if (Game.app.page === 'news') Game.app.go('newsoff'); }); await p.waitForTimeout(2500);
    if (name === 'd') { await p.evaluate(() => { Art.board.putSign = () => {}; Game.typing.grave(false); }); await p.keyboard.press('f'); await p.waitForTimeout(900); }
    await p.evaluate(fn, arg); await p.waitForTimeout(1200); await p.mouse.move(1270, 10); await p.screenshot({ path: `${OUT}/${name}.png` }); };
  await Promise.all([run('a', card, [2, ['Win', 'Space'], ['Space'], 'ยกนิ้วจาก Space ได้แล้ว', 1]),
    run('b', card, [3, ['Win'], ['Win'], 'ปล่อย ⊞ ด้วย', 1]), run('c', card, [4, [], [], 'เยี่ยม ปล่อยครบแล้ว', 0]), run('d', zone)]);
  await b.close(); })();
