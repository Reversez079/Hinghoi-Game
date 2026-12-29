// ร่าง: ฉากเปลี่ยนภาษาแบบเรียบ ทีละอย่าง (ยังไม่ใช่เกมจริง) ใช้: node drafts/winworld/simple.js <โฟลเดอร์> หลัง python3 build.py
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), OUT = process.argv[2] || '.';
const src = fs.readFileSync('js/art/flip.js', 'utf8').replace('A = (Art.flip = { K });', 'A = Art.flip;'), head = src.slice(0, src.indexOf('  // v = { name, start }'));
const DRAW = `  const down = (c, k) => { const [x, y, w] = U.keyBox(k), ax = x + w / 2, ay = y + 6; c.beginPath();
    [[0, 0], [38, -38], [16, -38], [16, -80], [-16, -80], [-16, -38], [-38, -38]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](ax + a, ay + b));
    c.closePath(); c.lineJoin = 'round'; c.lineWidth = 9; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#d9493d'; c.fill(); };
  A.draw = (c, v) => { const L = bake(); c.clearRect(0, 0, 1280, 720);
    if (v.start) { put(c, L.en, 0, 0); put(c, L.front, 0, 0); banner(c, 'มาซ้อมเปลี่ยนภาษากัน'); fly(c, 'wib', 520, 300, 2); fly(c, 'wab', 760, 300, 2); return; }
    put(c, L[v.base], 0, 0); const d = v.slide * H; if (d > 0) { c.save(); c.beginPath(); c.rect(0, 0, 1280, d); c.clip(); put(c, L[v.goal], 0, 0); c.restore();
      if (v.slide < 1) P(c, B(0, d - 6, 1280, 18, 9), g(c, 0, d - 6, 0, d + 12, '#d99a5c', '#8a5430'), 14); }
    const lang = v.slide >= 1 ? v.goal : v.base; put(c, L.front, 0, 0); lamps(c, v.lamps, 3); sign(c, v.name[lang], 640, 180, 300, COL[lang]);
    card(c, 640 - 220, 282, 440, 108, v.red ? '#d9493d' : '#fff3da', v.red ? '#fff3da' : ''); U.text(c, v.say, 640, 358, 64, v.red ? '#fff' : '#5a1f3c');
    U.keyboard(c, { hot: v.hot, lang, dim: 1 }); v.point.forEach((k) => down(c, k)); v.up.forEach((k) => arrow(c, k)); };
})();`;
const base = { name: { th: 'ไทย', en: 'ENG' }, base: 'en', goal: 'th', lamps: 0, hot: [], point: [], up: [] };
const F = { a: { start: 1 }, b: { ...base, slide: 0, say: 'กด ⊞ ค้าง', hot: ['Win'], point: ['Win'] },
  c: { ...base, slide: 0.5, say: 'เคาะ Space', hot: ['Win', 'Space'], point: ['Space'] }, d: { ...base, slide: 1, lamps: 1, say: 'ปล่อยมือ', red: 1, hot: ['Win', 'Space'], up: ['Win', 'Space'] } };
(async () => { const b = await chromium.launch(), file = 'file://' + path.resolve('hinghoi-game.html');
  for (const [name, v] of Object.entries(F)) { const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' })).newPage();
    p.on('pageerror', (e) => console.log(name, e.message)); await p.goto(file + '#s4z1'); await p.waitForSelector('html[data-ready]');
    await p.evaluate(() => { Game.config.news.on = false; if (Game.app.page === 'news') Game.app.go('newsoff'); }); await p.waitForTimeout(2000);
    await p.addScriptTag({ content: head + DRAW });
    await p.evaluate(() => { Game.save.data.opt.lang = 1; Game.news.open('lang'); Game.app.go('news:lang'); Game.news.now().view = false; }); await p.waitForTimeout(600);
    await p.evaluate((v) => { const c = document.querySelector('.flip canvas').getContext('2d'); document.querySelector('.fgo').hidden = !v.start; Art.flip.draw(c, v); }, v);
    await p.waitForTimeout(700); await p.mouse.move(v.start ? 700 : 1270, v.start ? 590 : 715); await p.waitForTimeout(500); await p.screenshot({ path: `${OUT}/${name}.png` }); }
  await b.close(); })();
