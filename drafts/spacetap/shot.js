// ร่าง: ให้เด็กกด Space ครั้งเดียวแล้วยกนิ้ว ไม่กดค้าง (ยังไม่ใช่เกมจริง) ใช้: node drafts/spacetap/shot.js <โฟลเดอร์> หลัง python3 build.py
const { chromium } = require('playwright'), path = require('path'), OUT = process.argv[2] || '.';
const draw = (f) => { const U = Art.board, c = document.querySelector('.pz canvas').getContext('2d'), at = (n) => { const [x, y, w, h] = U.keyBox(n); return [x - 190, y - 442, w, h]; };
  const arrow = (x, y, up, col) => { c.beginPath(); [[0, 0], [30, -30], [13, -30], [13, -58], [-13, -58], [-13, -30], [-30, -30]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](x + a, up ? y - 58 - b : y + b));
    c.closePath(); c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = col || '#d9493d'; c.fill(); };
  const tag = (x, y, t, red) => { c.font = `700 28px ${U.FONT}`; const w = c.measureText(t.replace('⊞', 'ww')).width + 36; U.card(c, x - w / 2, y - 24, w, 48, red ? 'red' : 'go', 14); U.text(c, t, x, y + 10, 28, red ? '#fff' : '#5a1f3c'); };
  const [wx, wy, ww] = at('Win'), [sx, sy, sw, sh] = at('Space');
  if (f !== 'd') { c.fillStyle = '#4c3880'; c.fillRect(sx - 4, sy - 4, sw + 4, sh + 4); U.key(c, sx, sy, sw, sh, 'Space', null, 'hot'); }
  document.querySelector('#ui .nw h2').textContent = 'เปลี่ยนภาษา แบบที่ 2'; document.querySelector('#ui .nw .new').textContent = '2 จาก 2';
  const hold = () => { const [wx, wy, ww, wh] = at('Win'), cx = wx + (ww - 5) / 2, box = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
    c.fillStyle = '#4c3880'; c.fillRect(wx - 30, wy - 30, ww + 50, wh + 34);
    ['Ctrl', 'Alt', 'Shift', 'z', 'x'].forEach((n) => { const [x, y, w, h] = U.keyBox(n); U.key(c, x - 190, y - 442, w, h, n.length > 1 ? n : n === 'z' ? 'ผ' : 'ป', n.length > 1 ? null : n, 'off', 'th'); });
    [[13, .28], [7, .6]].forEach(([d, a]) => { box(wx - d, wy - d + 3, ww - 5 + 2 * d, wh - 5 + 2 * d, 12 + d); c.lineWidth = 4; c.strokeStyle = `rgba(255,214,90,${a})`; c.stroke(); });
    box(wx - 1, wy + 1, ww - 3, wh - 2, 10); c.fillStyle = '#1f1340'; c.fill(); box(wx + 3, wy + 10, ww - 11, wh - 14, 7); c.fillStyle = '#d9771a'; c.fill();
    U.winKey(c, cx, wy + 23, 18, '#fff3da');
    // มือชุดเดียวกับที่สาธิตคลิกและลาก (Art.hand) วาดบนแผ่นซ้อนเพราะข้อมือยื่นพ้นแป้น
    const r = document.querySelector('.pz canvas').getBoundingClientRect(), k = r.width / 936, [v, q] = Art.paper.canvas(1872, 960);
    v.style.cssText = `position:fixed;left:${r.x}px;top:${r.y}px;width:${r.width}px;height:${480 * k}px;z-index:60;pointer-events:none`; q.scale(2, 2);
    Art.hand(q, cx - 8, wy + 16, 0.66, { pose: 'point', act: ['index'], tip: 'index', flip: true, turn: -48 }); document.body.append(v); };
  if (f !== 'd') hold();
  if (f === 'a' || f === 'b') { tag(wx + ww / 2 + 62, wy - 36, 'อย่าปล่อย'); tag(sx + sw / 2 + 90, sy - 34, 'กด 1 ครั้ง'); }
  if (f === 'a') arrow(sx + sw / 2 - 50, sy - 14);
  if (f === 'b') { c.fillStyle = '#4c3880'; c.fillRect(sx - 4, sy - 4, sw + 4, sh + 8); U.key(c, sx, sy + 6, sw, sh, 'Space', null, 'hot'); arrow(sx + sw / 2 - 50, sy + 4); }
  if (f === 'c') { tag(sx + sw / 2 + 40, sy - 40, 'ยกนิ้วขึ้นจาก Space!', true); arrow(sx + sw / 2 - 150, sy - 6, true); }
  const q = (s) => document.querySelector('#ui ' + s), wk = q('.wk'), beats = [...document.querySelectorAll('.beats span')];
  if (f !== 'd') { beats[0].className = 'on'; beats[0].innerHTML = beats[0].innerHTML.replace(/<b>.*?<\/b>/, '<b>1</b>').replace('กด ', '').replace('ค้าง', 'ค้างอยู่'); }
  beats[1].innerHTML = beats[1].innerHTML.replace('เคาะ Space', 'กด Space 1 ครั้ง');
  wk.textContent = { a: 'ค้างไว้อย่างนั้น แล้วกด Space 1 ครั้ง', b: 'ค้างไว้อย่างนั้น แล้วกด Space 1 ครั้ง', c: 'Space กด 1 ครั้งพอ ⊞ ค้างไว้', d: 'เก่งมาก! ปล่อยมือได้แล้ว' }[f]; wk.classList.toggle('bad', f === 'c'); };
(async () => { const b = await chromium.launch(), file = 'file://' + path.resolve('hinghoi-game.html');
  for (const f of ['a', 'b', 'c', 'd']) { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' })).newPage();
    p.on('pageerror', (e) => console.log(f, e.message)); await p.goto(file + '#s4z1'); await p.waitForSelector('html[data-ready]'); await p.waitForTimeout(1500);
    await p.evaluate((f) => { const G = window.Game; G.news.open('lang'); G.app.go('news:lang'); const n = G.news.now(); n.view = false;
      n.s = { ways: [0, 1], i: 1, from: 'th', ch: 'ด', to: null, bad: 0, saw: f === 'd', held: true, wait: 0 }; G.news.paint(); }, f);
    if (f !== 'd') await p.keyboard.down('Meta'); await p.waitForTimeout(500); await p.evaluate(draw, f); await p.mouse.move(1270, 10); await p.waitForTimeout(200);
    await p.screenshot({ path: `${OUT}/${f}.png`, clip: { x: 150, y: 80, width: 980, height: 530 } }); }
  await b.close(); })();
