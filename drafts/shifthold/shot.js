// ร่าง: กด Shift ค้างให้สอนเหมือนปุ่มหน้าต่าง (ยังไม่ใช่เกมจริง) ใช้: node drafts/shifthold/shot.js <โฟลเดอร์> หลัง python3 build.py
const { chromium } = require('playwright'), path = require('path'), OUT = process.argv[2] || '.';
// วาดทับเกมจริง ด้วยพิกัดเดียวกับ U.keyBox
const over = ({ f, shift, key, ch }) => { const U = Art.board, H = Art.hold, [v, c] = Art.paper.canvas(2560, 1440), r = document.querySelector('#game').getBoundingClientRect();
  c.scale(2, 2); v.style.cssText = `position:fixed;left:${r.x}px;top:${r.y}px;width:${r.width}px;height:${r.height}px;z-index:50`;
  const box = (x, y, w, h, rr) => { c.beginPath(); c.roundRect(x, y, w, h, rr); }, [sx, sy, sw, sh] = U.keyBox(shift), [kx, ky, kw] = U.keyBox(key), right = shift === 'ShiftR';
  const badge = (x, y, n, on) => { c.beginPath(); c.arc(x, y, 19, 0, 7); c.fillStyle = on ? '#ffd23c' : '#fff6e0'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#5a1f3c'; c.stroke(); U.text(c, String(n), x, y + 10, 28, '#5a1f3c'); };
  if (f === 'before') { badge(sx + (right ? sw - 18 : 18), sy + 2, 1, true); badge(kx + kw / 2, ky - 4, 2); H.tag(c, sx + sw / 2 + (right ? -40 : 40), sy - 40, 'กด Shift ค้างไว้'); }
  else if (f === 'done') { U.key(c, sx, sy, sw, sh, 'Shift', null, '', 'th'); // ยกนิ้วออกแล้ว ปุ่มเด้งขึ้น
    Art.hand(c, sx + sw / 2 + (right ? 58 : -58), sy + sh / 2 + 34, 0.66, { pose: 'point', act: ['index'], tip: 'index', flip: true, turn: right ? 62 : -62 }); H.tag(c, 640, 470, '✓ เก่งมาก! ปล่อยมือได้แล้ว'); }
  else { c.fillStyle = '#4c3880'; c.fillRect(sx - 4, sy - 4, sw + 3, sh + 6);
    [[13, 0.28], [7, 0.6]].forEach(([g, a]) => { box(sx - g, sy - g + 3, sw - 5 + 2 * g, sh - 5 + 2 * g, 12 + g); c.lineWidth = 4; c.strokeStyle = `rgba(255,214,90,${a})`; c.stroke(); });
    U.key(c, sx, sy + 6, sw, sh, 'Shift', null, 'hot', 'th');
    Art.hand(c, sx + sw / 2 + (right ? 38 : -38), sy + sh / 2 + 8, 0.66, { pose: 'point', act: ['index'], tip: 'index', flip: true, turn: right ? 62 : -62 });
    H.tag(c, sx + sw / 2 + (right ? -20 : 20), sy - 34, 'อย่าปล่อย');
    badge(kx + kw / 2, ky - 4, 2, true); H.tag(c, kx + kw / 2 + (right ? -110 : 110), ky - 8, `กด ${ch} 1 ที`); }
  document.body.append(v); };
(async () => { const b = await chromium.launch(), file = 'file://' + path.resolve('hinghoi-game.html');
  const open = async (l) => { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' })).newPage(); p.on('pageerror', (e) => console.log(e.message));
    await p.goto(file + '#sl-shift-' + l); await p.waitForSelector('html[data-ready]'); await p.waitForTimeout(1500);
    await p.evaluate(() => { const G = window.Game; G.config.news.on = false; if (G.app.page === 'news') G.app.go('newsoff'); }); await p.waitForTimeout(2000); await p.mouse.move(1270, 10); return p; };
  // ส่งตัวอักษรของภาษานั้นตรงๆ (คีย์บอร์ดจำลองส่งได้แต่อังกฤษ)
  const type = (p, k) => p.evaluate(({ code, ch }) => ['keydown', 'keyup'].forEach((n) => document.body.dispatchEvent(new KeyboardEvent(n, { code, key: ch, bubbles: true }))), k);
  // พิมพ์ตัวที่ไม่ต้องกด Shift ให้ถึงตัวที่ต้องกด
  const reach = async (p) => { for (let i = 0; i < 12; i++) { const k = await p.evaluate(() => { const s = window.Game.stage.now, ch = s.w.ch[s.w.i]; return { ...window.Game.input.find(ch), ch, hot: s.hot() }; });
      if (k.shift && k.hot.length > 1) return k; await type(p, k); await p.waitForTimeout(1300); } throw new Error('ไม่เจอตัวบน'); };
  for (const [n, l, f] of [['1', 'th', 'before'], ['2', 'th', 'hold'], ['3', 'th', 'done'], ['4', 'en', 'hold']]) { const p = await open(l), k = await reach(p), [key, shift] = k.hot;
    if (f !== 'before') await p.keyboard.down(shift === 'ShiftR' ? 'ShiftRight' : 'ShiftLeft'); await p.waitForTimeout(500);
    const ch = await p.evaluate((c) => window.Art.lone(c), k.ch);
    if (f === 'done') { await type(p, k); await p.waitForTimeout(150); }
    await p.evaluate(() => { window.Art.board.putSign = () => {}; }); await p.waitForTimeout(300); await p.evaluate(over, { f, shift, key, ch }); await p.waitForTimeout(200);
    await p.screenshot({ path: `${OUT}/${n}.png` }); console.log(n, ch, key, shift); await p.context().close(); }
  await b.close(); })();
