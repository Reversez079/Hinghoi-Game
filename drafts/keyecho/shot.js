// ร่าง: ปุ่มเปลี่ยนภาษาบนแป้นตอบเมื่อกด (ยังไม่ใช่เกมจริง) ใช้: node drafts/keyecho/shot.js <โฟลเดอร์> หลัง python3 build.py
const { chromium } = require('playwright'), path = require('path'), OUT = process.argv[2] || '.';
const draw = (o) => { const U = Art.board, box = document.querySelector('#game').getBoundingClientRect(), [v, c] = Art.paper.canvas(2560, 1440); c.scale(2, 2);
  v.style.cssText = `position:fixed;left:${box.x}px;top:${box.y}px;width:${box.width}px;height:${box.height}px;z-index:50`;
  const at = (n) => U.keyBox(n === '`' ? '`' : n);
  o.hot.forEach((n) => { const [x, y, w, h, th, en] = at(n); U.key(c, x, y - 5, w, h, n === '`' ? '_' : th, n === '`' ? '`' : en, 'hot', 'th'); });
  // กดแล้ว: ปุ่มยุบ เป็นสีเขียว มีเครื่องหมายถูก
  o.done.forEach((n) => { const [x, y, w, h] = at(n), Y = y + 4; c.fillStyle = 'rgba(120,255,140,.45)'; c.beginPath(); c.roundRect(x - 9, Y - 9, w + 13, h + 11, 16); c.fill();
    const g = c.createLinearGradient(0, Y, 0, Y + h); g.addColorStop(0, '#b6f59a'); g.addColorStop(1, '#46b845'); c.fillStyle = g; c.beginPath(); c.roundRect(x, Y, w - 5, h - 7, 9); c.fill();
    c.lineWidth = 3; c.strokeStyle = '#1f7a35'; c.stroke(); if (n === 'Win') U.winKey(c, x + w / 2 - 13, Y + 12, 22, '#14532d'); else U.text(c, n === 'Space' ? 'Space' : '`', x + (w - 5) / 2, Y + 30, 26, '#14532d');
    c.fillStyle = '#1f7a35'; c.beginPath(); c.arc(x + w - 8, Y, 15, 0, 7); c.fill(); U.text(c, '✓', x + w - 8, Y + 9, 24, '#fff'); });
  (o.signs || []).forEach(([n, t]) => { const [x, y, w] = at(n); U.sign(c, x + w / 2 + (n === '`' ? 70 : 0), y - 8, 'up', t, 'key'); });
  document.body.append(v); };
const F = { a: { hot: ['Win'], done: [], signs: [['Win', 'กด ⊞ ค้าง']] }, b: { hot: ['Space'], done: ['Win'], signs: [['Space', 'ดีมาก! เคาะ Space']] },
  c: { hot: [], done: ['Win', 'Space'], signs: [['Space', 'เก่งมาก! ปล่อยมือ']] }, d: { hot: [], done: ['`'], signs: [['`', 'เปลี่ยนได้แล้ว!']] } };
(async () => { const b = await chromium.launch(), file = 'file://' + path.resolve('hinghoi-game.html');
  await Promise.all(Object.entries(F).map(async ([name, o]) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' })).newPage();
    p.on('pageerror', (e) => console.log(name, e.message)); await p.goto(file + '#s4z1'); await p.waitForSelector('html[data-ready]');
    await p.evaluate(() => { Game.config.news.on = false; if (Game.app.page === 'news') Game.app.go('newsoff'); }); await p.waitForTimeout(2500);
    await p.evaluate(() => { Art.board.putSign = () => {}; Game.typing.grave(false); }); if (name !== 'd') await p.keyboard.press('f'); await p.waitForTimeout(900);
    await p.evaluate(draw, o); await p.waitForTimeout(500); await p.mouse.move(1270, 10); await p.screenshot({ path: `${OUT}/${name}.png`, clip: { x: 150, y: 380, width: 980, height: 320 } }); }));
  await b.close(); })();
