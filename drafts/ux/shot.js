// สร้างภาพร่าง: node drafts/ux/shot.js <โฟลเดอร์ปลายทาง> [ชื่อภาพ ...]
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), [out, ...only] = process.argv.slice(2), ROOT = 'file://' + path.join(__dirname, '../..');
const J = [...['home1', 'home2', 'set2', 'homeA', 'homeB', 'homeB2', 'homeC'].map((k) => [k, '', k, 1700]), ...['mapA', 'mapB', 'mapC', 'box1', 'box2', 'air1', 'air2', 'book2', 'mapC1', 'mapC2', 'mapC3', 'book', 'next', 'stage'].map((k) => [k, '#map', k, 1700]), ['set', '', 'set', 1700], ['old', '#s2z2', 'old', 6500], ['mole', '#s2z2', 'mole', 6500],
  ...['w1', 'w2', 'w3', 'w4'].map((k) => [k, '#s2z2', k, 6500]), ...[1, 2, 3, 4, 5, 6].map((k) => ['f' + k, '#s6z6', k, 3200])];
(async () => { const b = await chromium.launch(), mock = fs.readFileSync(path.join(__dirname, 'mock.js'), 'utf8'), jobs = J.filter((j) => !only.length || only.includes(j[0]));
  const one = async ([n, hash, fn, wait]) => { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 }); p.on('pageerror', (e) => console.log(n, e.message));
    await p.goto(ROOT + '/index.html' + hash); await p.waitForSelector('html[data-ready]', { state: 'attached' }); await p.evaluate(mock); await p.waitForTimeout(wait);
    if (typeof fn === 'number') { const click = async (id, two) => { const q = await p.evaluate((i) => { const a = window.Game.desktop.at(i), r = document.getElementById('game').getBoundingClientRect(); return a && [r.left + a.x * r.width / 1280, r.top + a.y * r.width / 1280]; }, id); if (q) await p.mouse[two ? 'dblclick' : 'click'](...q); await p.waitForTimeout(250); };
      await p.evaluate(() => { window.Game.desktop.on = () => 0; }); await click('note'); if (fn === 3) { await click('m:file'); await click('m:save'); await p.keyboard.type('ลิ'); await p.evaluate(() => { document.querySelector('.dlg .why').textContent = 'ชื่อยังไม่ครบ พิมพ์ว่า ลิง'; document.querySelector('.dlg input').style.borderColor = '#c42b1c'; }); }
      if (fn > 3) { await click('x:note'); await p.evaluate(() => { window.Game.desktop.docs['ลิง'] = 'ลิงกินกล้วย'; window.Game.desktop.icon('note', 'ลิง', 3, 'ลิง'); }); }
      await p.waitForTimeout(300); await p.evaluate((k) => window.Draft.f(k), fn); await p.mouse.move(1000, 250); } else await p.evaluate((k) => window.Draft[k](), fn);
    await p.waitForTimeout(1300); fs.writeFileSync(`${out}/${n}.png`, await p.screenshot()); await p.close(); };
  while (jobs.length) await Promise.all(jobs.splice(0, 5).map(one)); await b.close(); })();
