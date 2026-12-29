// ร่าง: สอนกดปุ่มหน้าต่างค้างก่อนเคาะ Space (ยังไม่ใช่เกมจริง) ใช้: node drafts/winhold/shot.js <โฟลเดอร์> หลัง python3 build.py
const { chromium } = require('playwright'), path = require('path'), OUT = process.argv[2] || '.';
const card = (state) => { const U = Art.board, DX = 190, DY = 442, G = window.Game;
  G.news.open('lang'); G.app.go('news:lang'); G.news.now().view = false;
  setTimeout(() => {
    const nw = document.querySelector('.nw'); nw.querySelector('h2').textContent = 'เปลี่ยนภาษา แบบที่ 2'; nw.querySelector('.new').textContent = '2 จาก 2';
    const [v, c] = Art.paper.canvas(1872, 636); c.scale(2, 2); v.style.cssText = 'width:936px;height:318px';
    c.save(); c.translate(-DX, -DY); U.keyboard(c, { hot: state === 0 ? ['Win'] : state === 1 ? ['Space'] : ['Win'], lang: 'th', dim: 1 }); c.restore();
    const box = (n) => { const [x, y, w, h] = U.keyBox(n); return [x - DX, y - DY, w, h]; };
    const [wx, wy, ww, wh] = box('Win'), [sx, sy, sw] = box('Space'), [fx, fy, fw] = box('f');
    if (state === 1) { c.fillStyle = '#c96a1c'; c.beginPath(); c.roundRect(wx, wy + 4, ww - 5, wh - 7, 9); c.fill(); U.winKey(c, wx + ww / 2 - 13, wy + 15, 22, '#fff'); }
    const badge = (x, y, n, on) => { c.beginPath(); c.arc(x, y, 23, 0, 7); c.fillStyle = '#5a1f3c'; c.fill(); c.beginPath(); c.arc(x, y, 19, 0, 7);
      c.fillStyle = on ? '#ffcf4a' : '#fff3da'; c.fill(); U.text(c, n, x, y + 11, 30, '#5a1f3c'); };
    badge(wx + 4, wy + 2, state === 1 ? '✓' : '1', state !== 1); badge(sx + sw / 2, sy + 2, '2', state === 1); badge(fx + 4, fy + 2, '3', false);
    nw.querySelector('.pz').replaceChildren(v); nw.querySelector('.sy').remove(); const wk = nw.querySelector('.wk'); wk.hidden = false;
    wk.innerHTML = ['⊞ คือปุ่มรูปหน้าต่าง บางแป้นเขียนว่า Win', 'ดีมาก อย่าเพิ่งปล่อย', 'ปล่อยก่อน แล้วลองใหม่'][state].replace('⊞', '<i class="winkey"></i>');
    const chip = (n, t, on, done) => `<span style="display:inline-flex;align-items:center;gap:10px;padding:6px 22px;border-radius:16px;font-size:34px;line-height:1.5;
      background:${done ? '#cdeec4' : on ? '#ffd86a' : '#efe0d6'};box-shadow:0 0 0 ${on ? 4 : 2}px ${on ? '#d9822b' : '#c9ab9c'};opacity:${on || done ? 1 : 0.65}">
      <b style="background:#5a1f3c;color:#fff3da;border-radius:50%;width:36px;height:36px;font-size:24px;line-height:36px;text-align:center">${done ? '✓' : n}</b>${t}</span>`;
    const row = document.createElement('div'); row.style.cssText = 'position:absolute;left:0;right:0;bottom:20px;display:flex;justify-content:center;gap:18px';
    row.innerHTML = [chip(1, 'กด <i class="winkey"></i> ค้าง', state !== 1, state === 1), chip(2, 'เคาะ Space', state === 1), chip(3, 'กด ด', false)].join('<b style="align-self:center;font-size:34px">➜</b>');
    nw.append(row);
    if (state === 2) { wk.innerHTML = 'กด <i class="winkey"></i> ค้างไว้ก่อน แล้วค่อยเคาะ Space';
      wk.style.cssText = 'left:50%;right:auto;translate:-50% 0;bottom:96px;white-space:nowrap;padding:2px 26px;border-radius:14px;background:#d9493d;color:#fff;font-size:32px;line-height:1.6'; }
  }, 500); };
const zone = () => { const U = Art.board, g = document.querySelector('#game'), r = g.getBoundingClientRect(), [v, c] = Art.paper.canvas(2560, 1440); c.scale(2, 2);
  v.style.cssText = `position:fixed;left:${r.x}px;top:${r.y}px;width:${r.width}px;height:${r.height}px;z-index:50`;
  const [wx, wy, ww] = U.keyBox('Win'), [sx, sy, sw] = U.keyBox('Space'); U.sign(c, wx + ww / 2, wy - 2, 'up', '1  กด ⊞ ค้าง', 'key'); U.sign(c, sx + sw / 2, sy - 2, 'up', '2  เคาะ Space', 'key');
  [['Win'], ['Space']].forEach(([n]) => { const [x, y, w, h] = U.keyBox(n); c.lineWidth = 6; c.strokeStyle = '#ffa62e'; c.beginPath(); c.roundRect(x - 2, y - 2, w - 1, h - 1, 10); c.stroke(); });
  document.body.append(v); };
(async () => { const b = await chromium.launch(), file = 'file://' + path.resolve('hinghoi-game.html');
  const run = async (name, hash, fn, arg) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' })).newPage();
    p.on('pageerror', (e) => console.log(name, e.message)); await p.goto(file + hash); await p.waitForSelector('html[data-ready]');
    if (name === 'z') { await p.evaluate(() => { Game.config.news.on = false; if (Game.app.page === 'news') Game.app.go('newsoff'); }); await p.waitForTimeout(2500); await p.evaluate(() => { Art.board.putSign = () => {}; Game.typing.grave(false); }); await p.keyboard.press('f'); await p.waitForTimeout(900); }
    else await p.waitForTimeout(900);
    await p.evaluate(fn, arg); await p.waitForTimeout(900); await p.mouse.move(1270, 10); await p.screenshot({ path: `${OUT}/${name}.png` }); };
  await Promise.all([run('a', '#s4z1', card, 0), run('b', '#s4z1', card, 1), run('c', '#s4z1', card, 2), run('z', '#s4z1', zone)]); await b.close(); })();
