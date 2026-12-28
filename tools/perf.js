// วัดการสะดุดตอนเปลี่ยนหน้า บนเครื่องที่ช้าลง 4 เท่า ใช้: node tools/perf.js [ไฟล์.html] [--rate=4]
// พิมพ์ของแต่ละช่วง: รวมกี่มิลลิวินาทีถึงหน้าใหม่ ค้างนานสุดครั้งเดียว และจำนวนภาพที่ช้ากว่า 50 มิลลิวินาที
const path = require('path'), { chromium } = require('playwright');
const args = process.argv.slice(2), file = path.resolve(args.find((a) => !a.startsWith('--')) || path.join(__dirname, '..', 'hinghoi-game.html'));
const rate = +(args.find((a) => a.startsWith('--rate=')) || '--rate=4').slice(7);
const STEPS = [['map', 'map'], ['book:s1', 'book'], ['play:s1:1', 'play'], ['book:s1', 'book'], ['map', 'map'], ['book:s2', 'book'], ['play:s2:1', 'play'],
  ['book:s2', 'book'], ['play:s2:3', 'play'], ['map', 'map'], ['play:s4:1', 'play'], ['home', 'home'], ['set', 'set'], ['map', 'map'], ['play:s6:1', 'play'],
  ['map', 'map'], ['play:s7:1', 'play'], ['map', 'map'], ['post', 'post'], ['home', 'home']];
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1366, height: 768 } }), c = await p.context().newCDPSession(p);
  await c.send('Emulation.setCPUThrottlingRate', { rate }); await p.goto('file://' + file); await p.waitForFunction(() => window.Game.app.page === 'home', null,
    { timeout: 60000 }); await p.evaluate(() => { if (window.Game.config.news) window.Game.config.news.on = false; }); // การ์ดของใหม่ไม่ขวางหน้าเล่น
  await p.mouse.move(500, 300);
  await p.evaluate(() => { window.gaps = []; let last = performance.now(); const f = (t) => { const n = performance.now(); window.gaps.push(n - last); last = n;
    requestAnimationFrame(f); }; requestAnimationFrame(f); });
  let worst = 0; await p.waitForTimeout(2500);
  for (const [go, page] of STEPS) {
    const r = await p.evaluate(([to, want]) => new Promise((ok) => { window.gaps.length = 0; const at = performance.now(), A = window.Game.app; A.go(to);
      const f = () => { if (A.page === want && window.Game.scene.open === 1) { const g = window.gaps.slice(); ok([performance.now() - at, Math.max(...g),
        g.filter((x) => x > 50).length, g.length]); } else requestAnimationFrame(f); }; requestAnimationFrame(f); }), [go, page]);
    worst = Math.max(worst, r[1]); console.log(`${go.padEnd(10)} รวม ${Math.round(r[0])}  ค้างนานสุด ${Math.round(r[1])}  ภาพช้า ${r[2]} จาก ${r[3]}`);
    await p.waitForTimeout(1800);
  }
  console.log(`ค้างนานที่สุด ${Math.round(worst)} มิลลิวินาที`); await b.close();
})();
