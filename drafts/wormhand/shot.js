// ร่าง: มือสาธิตกดปุ่มตัวหนอน 1 ที แล้วกด ด (ยังไม่ใช่เกมจริง) ใช้: node drafts/wormhand/shot.js <โฟลเดอร์> หลัง python3 build.py
const { chromium } = require('playwright'), path = require('path'), OUT = process.argv[2] || '.';
// วาดด้วยพิกัดเดียวกับ U.keyBox
const hand = (c, f) => { const U = Art.board, H = Art.hold, box = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const press = (n, th, en, down) => { const [x, y, w, h] = U.keyBox(n), cx = x + (w - 5) / 2;
    if (down) { c.fillStyle = '#4c3880'; c.fillRect(x - 4, y - 4, w + 3, h + 6); [[13, 0.28], [7, 0.6]].forEach(([r, a]) => { box(x - r, y - r + 3, w - 5 + 2 * r, h - 5 + 2 * r, 12 + r);
        c.lineWidth = 4; c.strokeStyle = `rgba(255,214,90,${a})`; c.stroke(); }); U.key(c, x, y + 6, w, h, th, en, 'hot', 'th'); }
    const low = n === 'f'; // ปุ่ม ด แตะมุมซ้ายล่าง ตัวอักษรจะได้ไม่ถูกบัง
    Art.hand(c, cx + (low ? -12 : down ? 4 : 14), y + h / 2 + (low ? 16 : down ? 6 : 26), 0.66, { pose: 'point', act: ['index'], tip: 'index', flip: true, turn: 38 }); };
  const [gx, gy, gw] = U.keyBox('`'), [fx, fy, fw] = U.keyBox('f');
  if (f === 'up' || f === 'down') { press('`', '_', '`', f === 'down'); H.tag(c, gx + gw / 2 + 118, gy + 14, 'กด 1 ที'); }
  if (f === 'd') { press('f', 'ด', 'f', true); H.tag(c, fx + fw / 2 + 120, fy - 8, 'แล้วกด ด'); } };
const card = ({ f, src }) => { const hand = eval(src), c = document.querySelector('.pz canvas').getContext('2d'), q = (s) => document.querySelector('#ui ' + s);
  if (f !== 'ok') { c.save(); c.translate(-190, -442); hand(c, f); c.restore(); }
  const ok = f === 'ok', on = f === 'd' ? 1 : 0, row = q('.beats'); row.hidden = false; q('.sy').hidden = true;
  row.innerHTML = ['กดปุ่มตัวหนอน 1 ที', 'กด ด'].map((t, i) => `<span class="${ok ? 'done' : i === on ? 'on' : ''}"><b>${ok ? '✓' : i + 1}</b>${t}</span>`).join('<i>➜</i>');
  const wk = q('.wk'); wk.hidden = false; wk.classList.remove('bad'); wk.textContent = ok ? 'เก่งมาก! เปลี่ยนภาษาได้แล้ว' : on ? 'พิมพ์ ด ดูว่าเปลี่ยนหรือยัง' : 'ดูมือ แล้วกดตาม 1 ที'; };
(async () => { const b = await chromium.launch(), file = 'file://' + path.resolve('hinghoi-game.html'), src = '(' + hand.toString() + ')';
  const open = async () => { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' })).newPage();
    p.on('pageerror', (e) => console.log(e.message)); await p.goto(file + '#sl-mix'); await p.waitForSelector('html[data-ready]'); await p.waitForTimeout(2000); return p; };
  for (const f of ['up', 'down', 'd', 'ok']) { const p = await open();
    await p.evaluate((f) => { const G = window.Game; G.news.open('lang'); G.app.go('news:lang'); const n = G.news.now(); n.view = false;
      n.s = { ways: [0, 1], i: 0, from: 'th', ch: 'ด', to: f === 'ok' ? 'en' : null, got: 'f', bad: 0, saw: false, wait: 999 }; G.news.paint(); }, f);
    await p.waitForTimeout(400); await p.evaluate(card, { f, src }); await p.mouse.move(1270, 10); await p.waitForTimeout(200);
    await p.screenshot({ path: `${OUT}/${f}.png`, clip: { x: 150, y: 80, width: 980, height: 560 } }); await p.context().close(); }
  // โซนพิมพ์: ตอนเกมชี้ปุ่มตัวหนอน
  const p = await open(); await p.evaluate(() => { const G = window.Game; G.config.news.on = false; if (G.app.page === 'news') G.app.go('newsoff'); });
  await p.waitForTimeout(1500); await p.keyboard.press('f'); await p.waitForTimeout(600);
  await p.evaluate((src) => { const hand = eval(src), [v, c] = Art.paper.canvas(2560, 1440), r = document.querySelector('#game').getBoundingClientRect(); c.scale(2, 2);
    v.style.cssText = `position:fixed;left:${r.x}px;top:${r.y}px;width:${r.width}px;height:${r.height}px;z-index:50`; Art.board.putSign = () => {}; hand(c, 'down'); document.body.append(v); }, src);
  await p.mouse.move(1270, 10); await p.waitForTimeout(400); await p.screenshot({ path: `${OUT}/zone.png`, clip: { x: 150, y: 160, width: 980, height: 560 } }); await b.close(); })();
