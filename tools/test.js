// ชุดทดสอบกลาง เปิดไฟล์ที่ build แล้วด้วย file:// แล้วเล่นด้วยเมาส์และปุ่มจริง
//   node tools/test.js            ครบทุกชุดแบบขนาน  --no-slow ข้ามชุดวัดความลื่น (ราว 25 นาที)
//   node tools/test.js s1         ทุกโซนของด่าน 1      node tools/test.js s1z3   โซนเดียว
//   node tools/test.js text loop  เฉพาะชุดที่ระบุ      node tools/test.js s1 --sheet   รวมภาพเป็นแผ่นเดียว (test-results/)
const LOOK = require('./look.js'), { chromium } = require('playwright'), path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), URL = 'file://' + path.join(ROOT, 'hinghoi-game.html'), OUT = path.join(ROOT, 'test-results');
const args = process.argv.slice(2), sheet = args.includes('--sheet'), picks = args.filter((a) => !a.startsWith('--')), SIZE = [1280, 720];
const need = (ok, why) => { if (!ok) throw new Error(why); };
let browser;
// หน้าที่แต่ละชุดเปิดไว้ ปิดเมื่อชุดนั้นจบ ไม่อย่างนั้นค้างเล่นอยู่จนชุดหลัง ๆ ช้า
const mine = new (require('async_hooks').AsyncLocalStorage)();

// ข้อความที่เด็กเห็นต้องไม่ใช่โค้ดหรือค่าว่าง ตรวจทุกครั้งที่เปลี่ยน ทั้งปุ่ม ป้าย และตัวหนังสือที่วาดบน canvas
const BADTEXT = () => { const bad = /=>|undefined|\bnull\b|NaN|\[object|function/, seen = new Set(), look = (s) => { s = String(s); if (!bad.test(s)
  || seen.has(s)) return;
  seen.add(s); console.error('ข้อความบนจอผิด: ' + s.slice(0, 80)); }, P = window.CanvasRenderingContext2D.prototype, draw = P.fillText;
P.fillText = function (s, ...a) { look(s); return draw.call(this, s, ...a); };
new MutationObserver((list) => list.forEach((m) => { const e = m.target; if (e.closest && e.closest('#ui, #desk')) look(e.textContent.slice(0, 600)); }))
  .observe(document, { childList: true, characterData: true, subtree: true }); };
// เปิดเกมหนึ่งหน้า o: { hash, size, speed, init, motion }
async function open(o = {}) {
  const [width, height] = o.size || SIZE, ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: o.motion || 'no-preference',
    ...o.ctx }); // ctx = จำลองเครื่องอื่น เช่น โทรศัพท์
  if (mine.getStore()) mine.getStore().push(ctx);
  const p = await ctx.newPage(); p.errors = []; p.on('pageerror', (e) => p.errors.push(e.message)); p.on('console', (m) => m.type() === 'error'
    && p.errors.push(m.text())); p.on('request', (r) => { if (!/^(file|data|blob):/.test(r.url())) p.errors.push('โหลดจากเว็บ ' + r.url()); });
  await p.addInitScript(BADTEXT); if (o.init) await p.addInitScript(o.init); await p.goto(URL + (o.hash || '')); await p.waitForSelector('html[data-ready]',
    { timeout: p.errors.length ? 1 : 30000 })
    .catch((e) => { throw new Error('เปิดเกมไม่ขึ้น ' + (p.errors[0] || e.message)); });
  await p.evaluate(([s, news]) => { window.Game.config.speed = s; window.Game.config.news.on = news; }, [o.speed || 4, !!o.news]); return p;
}
const until = (p, fn, a, ms) => p.waitForFunction(fn, a, { timeout: ms || 20000, polling: 40 });
const onPage = (p, name, ms) => until(p, (n) => window.Game.app.page === n && window.Game.scene.open > 0.5, name, ms);
// พิกัดเกม 1280x720 เป็นพิกัดบนจอ
const spot = async (p, x, y) => { const b = await p.evaluate(() => { const r = document.getElementById('game').getBoundingClientRect(); return [r.left, r.top,
  r.width / 1280]; }); return [b[0] + x * b[2], b[1] + y * b[2]]; };
const press = (p, go) => p.click(`[data-go="${go}"]`);

// ท่าที่บอตทำได้ ด่านใหม่ส่ง bot คืนรายการนี้ { do, x, y, ... }
const DO = {
  move: async (p, s) => p.mouse.move(...await spot(p, s.x, s.y), { steps: p.steps || 4 }),
  still: async (p, s) => { await DO.move(p, s); await p.waitForTimeout(s.ms || 400); },
  click: async (p, s) => { await DO.move(p, s); await p.mouse.down(); await p.mouse.up(); },
  dblclick: async (p, s) => p.mouse.dblclick(...await spot(p, s.x, s.y)),
  right: async (p, s) => p.mouse.click(...await spot(p, s.x, s.y), { button: 'right' }),
  drag: async (p, s) => { await DO.move(p, s); await p.mouse.down();
    for (const [x, y] of s.to) await p.mouse.move(...await spot(p, x, y), { steps: s.steps || 6 });
    if (s.ms) await p.waitForTimeout(s.ms); // กดค้างรออยู่กับที่
    await p.mouse.up(); },
  wheel: async (p, s) => { await DO.move(p, s); await p.mouse.wheel(0, s.dy); },
  // ปุ่มที่กดค้างอยู่จำไว้ใน p.held ปล่อยก่อนกดปุ่มใหม่
  free: async (p) => { for (const k of p.held || []) await p.keyboard.up(k); p.held = []; },
  hold: async (p, s) => { p.held = [...p.held || [], s.key]; await p.keyboard.down(s.key); },
  tap: async (p, s) => { await p.keyboard.down(s.key); await p.waitForTimeout(s.ms); await p.keyboard.up(s.key); },
  // ตัวอักษรไทยหรืออังกฤษ ส่ง event เอง เพราะ Playwright เปลี่ยนภาษาไม่ได้
  char: async (p, s) => p.evaluate(({ code, key, num }) => ['keydown', 'keyup'].forEach((n) => document.body.dispatchEvent(new KeyboardEvent(n, { code, key,
    modifierNumLock: !!num, bubbles: true }))), s),
  key: async (p, s) => p.keyboard.press(s.key), type: async (p, s) => p.keyboard.type(s.text, { delay: 20 })
};
// บอตเล่นโซนที่เปิดอยู่จนจบ stop(ก้าวที่) คืน true = หยุดก่อน
async function bot(p, ms = 90000, stop) {
  const end = Date.now() + ms; let n = 0; while (Date.now() < end) {
    const s = await p.evaluate(() => (['sum', 'answer', 'post', 'stamps', 'sky'].includes(window.Game.app.page) ? 'done'
      : ['done', 'swap'].includes(window.Game.app.page) ? window.Game.app.page
      : window.Game.app.page === 'play' && window.Game.stage.now.bot()));
    if (s === 'done' || s === 'swap') await DO.free(p); if (s === 'done') return n;
    if (s === 'swap') { if (p.hold) return n; await p.keyboard.press('Space'); await press(p, 'ready:mouse'); continue; } // สองคนยืนยันสลับที่
    if (!s) { await p.waitForTimeout(25); continue; } if (stop && await stop(n)) return n; for (const a of s) await DO[a.do](p, a);
      n++;
  } throw new Error(`บอตเล่นไม่จบใน ${ms / 1000} วินาที ทำไป ${n} ก้าว: ` + await p.evaluate(() => { const s = window.Game.stage.now;
    return JSON.stringify({ page: window.Game.app.page, n: s && s.n, phase: s && s.phase }); }));
}
// รอให้ป้ายและปุ่มหยุดแกว่งก่อนวัด (เครื่องที่งานเยอะแกว่งนานกว่าเวลาตายตัว) ของที่ขยับไม่หยุดรอไม่เกิน 4 วินาที
const still = async (p) => { let was = '', same = 0; await p.waitForTimeout(300); for (let i = 0; i < 40 && same < 3; i++) { const now = await p.evaluate(() =>
  [...document.querySelectorAll('#ui button, #ui .card')].map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width].map(Math.round);
    }).join());
  // ป้ายที่ยังไม่เริ่มเลื่อนก็ดูเหมือนนิ่ง จึงต้องรอให้ภาพเคลื่อนไหวของหน้าเล่นจบด้วย
  const busy = await p.evaluate(() => document.getAnimations().some((a) => a.playState !== 'finished' && a.effect.getTiming().iterations !== Infinity));
  same = now === was && !busy ? same + 1 : 0; was = now; await p.waitForTimeout(100); } };
const clean = (p) => need(!p.errors.length, p.errors.join('\n'));

// คำใบ้ของท่าที่ไม่มีคำว่าพลาด และของจอจริง
async function hintMove() { // หาเป้าไม่เจอนานขึ้น คำใบ้ชัดขึ้น แม้เมาส์ขยับอยู่ บินผ่านเร็ว ๆ ก็บาน
  const p = await open({ hash: '#s1z1' }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot());
  const wave = async (fn) => { for (let i = 0; i < 300 && !await p.evaluate(fn); i++) await p.mouse.move(700 + (i % 2) * 200, 640, { steps: 2 });
    need(await p.evaluate(fn), 'ขยับเมาส์อยู่แต่หาไม่เจอ ต้องได้คำใบ้ ' + fn); };
  await wave(() => window.Game.hint.state().trail); await wave(() => window.Game.stage.now.targets[0].big > 1); const t = await target(p);
  await p.mouse.move(t.x - 170, t.y); await p.waitForTimeout(80); await p.mouse.move(t.x + 170, t.y); await until(p, () => window.Game.stage.now.hits === 1);
  need(await p.evaluate(() => !window.Game.hint.state().miss), 'แตะโดนแล้วคำใบ้ต้องหาย'); clean(p);
}
async function hintStill() { // บินผ่านไข่ไม่ฟัก ขยับออกกลางทางวงแหวนค้างไว้
  const p = await open({ hash: '#s1z2', speed: 1 }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot());
  const t = await target(p), fill = () => p.evaluate(() => window.Game.stage.now.targets[0].fill); await p.mouse.move(t.x - 250, t.y);
  await p.mouse.move(t.x + 250, t.y, { steps: 8 }); need(await fill() < 0.1, 'แค่บินผ่าน ไข่ไม่ควรฟัก'); await p.mouse.move(t.x, t.y);
  await until(p, () => window.Game.stage.now.targets[0].fill > 0.2); await p.mouse.move(t.x - 250, t.y); await p.waitForTimeout(150); const a = await fill();
  await p.waitForTimeout(300); need(a > 0.2 && a < 1 && await fill() === a, 'ขยับออกแล้ววงแหวนต้องค้างไว้ ' + a); clean(p);
}
async function hintDesk() { // ข้อแรกชี้ให้เลย รอบลองเองพลาดสองครั้งจึงขอคำใบ้ได้ คลิกขวาไม่นับ หน้าต่างและเมนูเริ่มใช้ได้
  const p = await open({ hash: '#s1z4' }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot());
  const lit = () => { const e = document.querySelector('#desk .lit'); return e && e.dataset.id === window.Game.stage.now.targets[0].at; };
  await until(p, lit, 0, 5000).catch(() => need(false, 'ข้อที่สอนต้องชี้ไอคอนที่ถูกตั้งแต่ต้น'));
  await p.evaluate(() => { const G = window.Game; G.save.data.stars.s1z4 = ['main']; G.app.go('home'); G.app.go('play:s1:4'); }); await onPage(p, 'play');
  await until(p, () => window.Game.stage.now.bot()); const miss = () => p.evaluate(() => window.Game.hint.state().miss);
  await DO.right(p, { x: 700, y: 300 }); await p.waitForTimeout(80); need(await miss() === 0, 'คลิกขวาไม่ควรนับว่าพลาด');
  for (let i = 0; i < 2; i++) await DO.click(p, { x: 700, y: 300 }); need(!await p.evaluate(lit), 'ลองเอง พลาดแล้วยังไม่ชี้จนกว่าจะขอ');
  await p.waitForSelector('.help:not([hidden])', { timeout: 5000 }); await press(p, 'clue');
  await until(p, lit, 0, 5000).catch(() => need(false, 'ขอคำใบ้แล้วไอคอนที่ถูกต้องมีกรอบสว่าง'));
  await p.evaluate(() => window.Game.desktop.run('note'));
  await until(p, () => document.activeElement.matches('#desk textarea')); await p.keyboard.type('a b แมว');
  need(await p.inputValue('#desk textarea') === 'a b แมว', 'พิมพ์ในบันทึกต้องได้'); await p.keyboard.press('Escape'); await onPage(p, 'pause',
    5000).catch(() => 0);
  await p.keyboard.press('Escape'); await until(p, () => window.Game.desktop.full()); need(await p.inputValue('#desk textarea') === 'a b แมว',
    'พักแล้วของบนจอต้องอยู่ครบ');
  await p.locator('#desk .wctl .x').click(); need(!await p.locator('#desk .win').count(), 'ปิดหน้าต่างต้องได้'); clean(p);
}
async function hintMemo() { // ดูลำดับก่อน คลิกผิดดวงไม่เสียของที่ทำไปแล้ว ไม่เฉลยจนกว่าจะพลาดสองครั้ง และกดดูใหม่ได้
  const p = await open({ hash: '#s1z3-memo' }), now = (fn) => p.evaluate(fn); await onPage(p, 'play');
  need(await now(() => window.Game.stage.now.phase) === 'show', 'ต้องได้ดูลำดับก่อน'); await until(p, () => window.Game.stage.now.bot()); await DO.click(p,
    (await now(() => window.Game.stage.now.bot()))[0]); const wrong = () => now(() => { const s = window.Game.stage.now, i = s.targets.findIndex((t,
    k) => !t.done && k !== s.next); return { x: s.targets[i].x, y: s.targets[i].y }; }); need(await now(() => window.Game.stage.now.hits) === 1,
      'ถูกดวงแรกต้องนับ');
  for (let i = 1; i <= 2; i++) { await DO.click(p, await wrong()); const h = await now(() => ({ ...window.Game.hint.state(),
    hits: window.Game.stage.now.hits }));
    need(h.miss === i && h.hits === 1 && h.trail === i > 1, 'คลิกผิดลำดับ ' + JSON.stringify(h)); }
  await press(p, 'look'); need(await now(() => window.Game.stage.now.phase) === 'show', 'กดดูอีกครั้งต้องได้ดู'); await until(p,
    () => window.Game.stage.now.phase === 'play'); need(await now(() => window.Game.stage.now.hits) === 1, 'ดูใหม่แล้วของเดิมต้องอยู่'); clean(p);
}
async function hintRoam() { // ผีเสื้อบินพ้นม่านแล้ววนกลับ ป้ายชี้ตัวที่เห็นอยู่ ตามไม่ทันนาน ๆ ก็บินช้าลง
  const p = await open({ hash: '#s1z1-move', speed: 12 }); await onPage(p, 'play'); await p.mouse.move(640, 650); await until(p,
    () => window.Game.scene.open > 0.97 && window.Game.stage.now.bot());
  const xs = () => p.evaluate(() => { const s = window.Game.stage.now; return { x: s.targets.map((t) => t.x), t: s.t,
    off: s.targets.map((t) => !!t.done) }; }); // ตัวที่ตื่นแล้วหยุดอยู่กับที่ ไม่เอามาวัด
  const a = await xs(); await p.waitForTimeout(250); const b = await xs(); let wrap = false, last = b; for (let i = 0; i < 160 && !wrap; i++) {
    await p.waitForTimeout(40); const c = await xs(); wrap = c.x.some((x, k) => Math.abs(x - last.x[k]) > 700); last = c;
    need(c.x.every((x) => x > 90 && x < 1190), 'ผีเสื้อหลุดจอ ' + c.x); }
  need(wrap, 'พ้นม่านแล้วต้องวนกลับ'); const c = await xs(); await p.waitForTimeout(200); const d = await xs(), v = (m, n) => Math.min(...m.x.map((x, i) =>
    (n.off[i] ? 1e9 : Math.abs(n.x[i] - x)))) / (n.t - m.t); need(v(c, d) < v(a, b) * 0.8, `ตามไม่ทันแล้วต้องช้าลง ${v(a, b)} ${v(c, d)}`); clean(p);
}
async function hintDark() { // ขยับอยู่ไม่เห็นไข่ หยุดนิ่งใกล้ไข่แสงแผ่จนเห็น แล้วไข่ที่เห็นแล้วไม่หายไปอีก
  const p = await open({ hash: '#s1z2-dark', speed: 2 }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot()); const t = await target(p);
  const see = () => p.evaluate(() => !!window.Game.stage.now.targets[0].seen), x = t.x + (t.x > 640 ? -150 : 150);
  for (let i = 0; i < 12; i++) await p.mouse.move(x, t.y + (i % 2 ? 40 : -40), { steps: 2 }); need(!await see(), 'ขยับอยู่ไม่ควรเห็นไข่'); await until(p,
    () => window.Game.stage.now.targets[0].seen, 0, 6000).catch(() => need(false, 'หยุดนิ่งแล้วแสงต้องแผ่ถึงไข่'));
  need(await p.evaluate(() => !window.Game.stage.now.hits), 'แค่เห็น ไข่ยังไม่ฟัก'); clean(p);
}
async function dealCheck() {
  const p = await open(); const bad = await p.evaluate(() => { const G = window.Game, out = []; Object.entries(G.stage.all).forEach(([s,
    d]) => Object.entries(d.zones).forEach(([z, def]) => [0, 1].forEach((again) => Object.keys(def.ways).forEach((w) => {
    // เล่นซ้ำที่ระดับยากสุด เป้าเยอะสุด
    const id = s + z, seen = []; G.save.clear(); if (again) { G.save.star(id, 'main'); G.save.data.lv[id] = 2; }
    const place = (list) => list.forEach((t, i) => { const at = `${id} ${w} ${t.x},${Math.round(t.y)}`; if (t.x < 190 || t.x > 1090 || t.y < 120 || t.y > 600)
      out.push('เป้าออกนอกเวที ' + at); if (w === 'memo' && !def.ways.memo.low && t.y + t.s / 2 > 516) out.push('เป้าอยู่ใต้แผ่นล่าง ' + at);
    list.slice(0, i).forEach((o) => { if (Math.hypot(o.x - t.x, o.y - t.y) < (o.s + t.s) * 0.5) out.push('เป้าทับกัน ' + at); }); });
    const start = (fresh) => { const st = G.stage.start(s, +z.slice(1), fresh, w), sig = st.type ? st.sig() : st.desk ?
      JSON.stringify([st.targets.map((t) => t.sig || t.at)])
      : Array.from({ length: st.plan.count }, (_, n) => { const m = st.plan.make(n, G.rounds.rng(id, st.deal.length > 1 ? 0 : st.set, n)); place(m.list);
        if (m.kit && m.kit.rule === 'guess') return null; // ถามจากกล่องที่เด็กทำเอง โจทย์ไม่ได้มาจากเลขชุด
        return st.deal.length > 1 ? st.deal[n] : JSON.stringify([m.list.map((t) => [t.x, t.y, t.need, t.ask]), m.order]); });
      if (st.close) st.close(); return [].concat(sig).filter((x) => x !== null); };
    for (let i = 0; i < 8; i++) { const a = start(true); if (seen.slice(-3).flat().some((x) => a.includes(x))) out.push(`${id} ${w} โจทย์ซ้ำรอบที่ ${i + 1}`);
      seen.push(a); }
    const key = w === 'main' ? id : id + '-' + w; G.save.at(key, 1); if (start().join() !== seen.pop().join()) out.push(`${id} ${w} เล่นต่อแล้วโจทย์เปลี่ยน`);
    })))); G.stage.now = null; G.save.clear(); const R = G.rounds, lv = (n, ok, cap) => { for (let i = 0; i < n; i++) R.mark('x', ok, cap);
      return R.level('x'); };
    if ([lv(3, true), lv(1, true), lv(4, true), lv(9, true), lv(2, false), lv(1, false), lv(1, true), lv(1,
      false)].join() !== '0,1,2,2,1,1,1,1') out.push('ปรับระดับผิด');
    return [...new Set(out)]; }); need(!bad.length, bad.join('\n')); clean(p);
}
async function pickWay() { // เลือกแบบไหนก่อนก็ได้ จบแล้วกลับมาหน้าเดิมพร้อมดาวใหม่ พักกลางทาง กลับเข้ามาเล่นต่อ
  const p = await open({ hash: '#s1', speed: 8 }), page = () => p.evaluate(() => [window.Game.app.page, (document.querySelector('.rail .go .no') || {}).textContent,
    [...document.querySelectorAll('.book [data-star]')].map((e) => e.dataset.star).join('')].join(' '));
  await onPage(p, 'book'); await press(p, 'zone:s1:2'); need(/^book 2 000$/.test(await page()) && !(await p.evaluate(() => window.Game.save.any())),
    'กดโซนแล้วต้องเห็นการ์ดของโซนนั้นครบทุกแบบ ' + await page());
  await press(p, 'play:s1:2:dark'); await onPage(p, 'play'); need(await p.evaluate(() => window.Game.stage.now.way) === 'dark', 'เริ่มที่แบบ 3 เลยต้องได้');
  await bot(p); await onPage(p, 'done'); need(await p.locator('.onto [data-go="play:s1:3:main"]').count() === 1,
    'จบแล้วต้องมีทางไปโซนถัดไป'); await press(p, 'book:s1:2'); await onPage(p, 'book'); need(/^book 2 001$/.test(await page()),
    'กลับมาหน้าเลือกโซนแล้วดาวต้องติด ' + await page()); await press(p, 'zone:s1:3');
  need(/^book 3 000$/.test(await page()), 'ต้องเปลี่ยนโซนได้ ' + await page()); await press(p, 'zone:s1:2');
  const shots = sheet ? [await p.screenshot()] : []; await press(p, 'play:s1:2:memo'); await onPage(p, 'play'); need(await p.evaluate(() =>
    window.Game.stage.now.way) === 'memo', 'การ์ดต้องพาไปวิธีที่เลือก'); await bot(p, 20000, (n) => n > 6); await press(p, 'pause'); await press(p,
      'book:s1');
  await onPage(p, 'book'); need(/^book 2 /.test(await page()), 'กลับจากโซน 2 ต้องเปิดที่โซน 2'); await press(p, 'play:s1:2:memo'); await onPage(p, 'play');
  need(await p.evaluate(() => window.Game.stage.now.n > 0), 'วิธีที่เล่นค้างไว้ต้องเล่นต่อ'); await bot(p); await onPage(p, 'done');
  need(await p.evaluate(() => window.Game.save.data.stars.s1z2.join()) === 'dark,memo', 'ต้องได้ดาววิธีละดวง'); clean(p); return shots;
}
async function needBoth(way) { // คนเมาส์คนเดียวทำเป้าที่ต้องช่วยกันไม่ได้ และไม่นับว่าพลาด พอเพื่อนไปแล้วเล่นต่อคนเดียวได้
  const p = await open({ hash: `#s1${way}-2p`, speed: 3 }), g = (fn) => p.evaluate(fn), hits = () => g(() => window.Game.stage.now.hits); await onPage(p,
    'play');
  await until(p, () => window.Game.stage.now.bot()); const turns = /memo|pic/.test(way);
  if (turns) { for (let i = 0; i < 40 && !await g(() => window.Game.stage.now.turn()); i++) for (const a of await g(() => window.Game.stage.now.bot()) || [])
    await DO[a.do](p, a); }
  const n = await hits();
  for (let i = 0; i < 6; i++) { const t = await g(() => { const s = window.Game.stage.now, t = s.targets[s.next];
    return { x: t.x, y: t.y }; }); await DO.click(p, t); await p.waitForTimeout(90); }
  need(await hits() === n, way + ' คนเมาส์คนเดียวทำได้ ทั้งที่ต้องช่วยกัน');
  need(await g(() => window.Game.hint.state().miss < 2), way + ' เพื่อนยังไม่ช่วย ไม่ควรนับว่าพลาด');
  await press(p, 'pause'); await press(p, 'mode:1'); await onPage(p, 'play');
  await g(() => { window.Game.config.speed = 8; }); await bot(p); await onPage(p, 'done'); clean(p); await p.context().close();
}
async function slowZone(id) {
  const p = await open({ speed: 1 }), c = await p.context().newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  if (!args.includes('--mute')) { await p.evaluate(() => { window.Game.save.data.opt.sound = 1; }); await p.keyboard.press('Shift');
    } // วัดตอนเปิดเสียง (หนักกว่า)
  await p.evaluate((h) => { location.hash = '#' + h; }, id); await onPage(p, 'play', 40000);
  const now = () => p.evaluate(() => [window.Game.app.frames, performance.now() / 1000]), a = await now(), stop = Date.now() + 7000;
    // s1z3 เล่นจนจบ โซนอื่นวัดแค่ 7 วินาที (จบโซนมีบอตปกติตรวจแล้ว)
    // s9z4 คลิกเพื่อนครบแล้วอยู่ดูต่อให้ครบ 7 วินาทีเท่ากัน ไม่ไปใบสรุปก่อน
    await bot(p, 110000, async (n) => { if (id === 's9z4' && n > 2) await p.waitForTimeout(Math.max(1, stop + 1 - Date.now()));
      return id !== 's1z3' && Date.now() > stop; }); const b = await now(),
    fps = Math.round((b[0] - a[0]) / (b[1] - a[1])); if (args.includes('--log')) console.log(`  ${id} ความลื่น ${fps} ภาพต่อวินาที`);
  clean(p); await p.context().close(); need(fps >= 30, `${id} ช้ากว่างบ ได้ ${fps} ภาพต่อวินาที`); // ปิดหน้าก่อน ไม่งั้นแย่งเครื่องโซนถัดไป
}
const target = (p) => p.evaluate(() => { const t = window.Game.stage.now.targets[0]; return { x: t.x, y: t.y }; });

// พิมพ์ผิดเพราะอะไร ส่ง event ที่มี code กับ key เหมือนเครื่องจริง เพราะ Playwright เปลี่ยนภาษาของ Windows ไม่ได้
async function whyCheck() {
  const p = await open(), bad = await p.evaluate(() => { const I = window.Game.input, out = [];
    // [ต้องการ, code, ได้, shift, caps, คำตอบ]
    [['ด', 'KeyF', 'ด', 0, 0, ''], ['ด', 'KeyF', 'f', 0, 0, 'lang'], ['ด', 'KeyF', 'F', 0, 1, 'lang'], ['ด', 'KeyF', 'โ', 0, 1, 'caps'],
      ['ด', 'KeyF', 'โ', 1, 0, 'shift'], ['ด', 'KeyD', 'ก', 0, 0, 'key'], ['ด', 'KeyD', 'd', 0, 0, 'key'], ['ว', 'Semicolon', ';', 0, 0, 'lang'],
      ['ผ', 'KeyZ', '(', 0, 1, 'caps'], ['c', 'KeyC', 'แ', 0, 0, 'lang'], ['c', 'KeyC', 'C', 0, 1, 'caps'], ['c', 'KeyC', 'C', 1, 0, 'shift'],
      ['A', 'KeyA', 'a', 0, 0, 'shift'], ['A', 'KeyA', 'a', 1, 1, 'caps'], ['ู', 'Digit6', 'ุ', 0, 0, 'shift'], ['8', 'Numpad8', 'ArrowUp', 0, 0, 'num'],
      ['8', 'Numpad7', '7', 0, 0, 'key'], [' ', 'Space', ' ', 0, 0, '']].forEach(([want, code, key, shift, caps, ans]) => {
      const got = I.why({ code, key, shift: !!shift, caps: !!caps }, want);
        if (got !== ans) out.push(`ต้องการ ${want} กด ${code} ได้ ${key}: ตอบ ${got} ควรเป็น ${ans}`); });
    if (Object.values(I.layout).some((k) => k.length !== 4 || k.some((c) => !c))) out.push('ตารางแป้นไม่ครบ');
    [['KeyF', 'ด', 'th'], ['Semicolon', ';', 'en'], ['KeyZ', '(', 'th'], ['F2', 'F2', 'th'], ['KeyA', 'a', 'en']].forEach(([code, key, lang]) => {
      window.dispatchEvent(new KeyboardEvent('keydown', { code, key }));
        if (I.lang !== lang) out.push(`กด ${code} ได้ ${key} ภาษาต้องเป็น ${lang} ได้ ${I.lang}`); });
    return out; }); need(!bad.length, bad.join('\n')); clean(p);
}
// โซนพิมพ์และลานซ้อม: ผิดภาษาแล้วบอกถูก คำไม่หาย คำใหม่ทุกรอบ ผลัดกันสองคน และเช็กฝีมือหมดเวลาเอง
const typed = (p) => p.evaluate(() => { const s = window.Game.stage.now; return { i: s.w.i, w: s.w.w, k: s.k, why: s.w.why, hot: s.hot(), off: s.wrongLang(),
  right: s.right, total: s.total, miss: window.Game.hint.state().miss }; });
const good = async (p) => { await until(p, () => window.Game.stage.now.bot());
  for (const a of await p.evaluate(() => window.Game.stage.now.bot())) await DO[a.do](p, a); };
const other = async (p) => { await until(p, () => window.Game.stage.now.bot()); await DO.char(p,
  await p.evaluate(() => { const b = window.Game.stage.now.bot()[0],
  k = window.Game.input.layout[b.code]; return { code: b.code, key: k[0] === b.key ? k[2] : k[0] }; })); };
async function typeLang() { // ปุ่มถูกแต่คนละภาษา
  const p = await open({ hash: '#sl-th', speed: 2 }); await onPage(p, 'play'); await good(p); const a = await typed(p); need(a.i === 1, 'พิมพ์ถูกต้องนับ');
  await other(p); let b = await typed(p); need(b.i === 1 && b.why === 'lang' && b.off && b.hot.join() === '`',
    'ผิดภาษาต้องชี้ปุ่มตัวหนอน ' + JSON.stringify(b));
  await DO.char(p, { code: 'Backquote', key: 'Process' }); b = await typed(p); need(b.miss === 1 && b.hot[0] !== '`', 'กดตัวหนอนแล้วต้องชี้ปุ่มตัวอักษร');
  await good(p); b = await typed(p); need(b.right === 2 && !b.off, 'ผิดภาษาไม่ควรหักความแม่น ' + JSON.stringify(b));
  await other(p); await DO.char(p, { code: 'Backquote', key: '`' }); await other(p); b = await typed(p); // เครื่องที่ปุ่มตัวหนอนเปลี่ยนภาษาไม่ได้
  need(b.hot.join() === 'Win,Space', 'ตัวหนอนใช้ไม่ได้ต้องชี้ Win + Space ' + b.hot); await good(p); clean(p); await p.context().close();
}
async function typeBoth() { // สลับภาษาต้องได้ฝึกปุ่มเปลี่ยนภาษาทั้งสองแบบ แบบละทั้งไปไทยและไปอังกฤษ ครูตั้งให้เหลือแบบเดียวได้
  const run = async (hash, init) => { const p = await open({ hash, speed: 3, init }), seen = []; await onPage(p, 'play');
    for (let k = 0; k < 5; k++) { await until(p, (n) => window.Game.stage.now.k === n && window.Game.stage.now.bot(), k); const a = await typed(p);
      if (k && k < 4) { need(a.off, `${hash} คำที่ ${k + 1} ต้องชี้ปุ่มเปลี่ยนภาษาให้ก่อน`); seen.push(a.hot.join('+')); }
      if (k === 4) { need(!a.off, hash + ' พ้นช่วงสอนแล้วต้องให้เด็กรู้เอง'); await other(p); seen.push((await typed(p)).hot.join('+')); }
      for (let n = a.i; n < [...a.w].length; n++) await good(p); } clean(p); await p.context().close(); return seen.join(' '); };
  const one = () => localStorage.setItem('hinghoi', JSON.stringify({ t: Date.now(), at: {}, stars: {}, opt: { lang: 1 } }));
  const [a, b, c] = await Promise.all([run('#sl-mix'), run('#s4z2'), run('#sl-mix', one)]), want = '` Win+Space Win+Space `';
  need(a === want && b === want, `ต้องชี้ครบสองแบบ ลานซ้อม ${a} ประตู ${b}`); need(!c.includes('`'), 'ครูตั้ง Win + Space แล้วต้องไม่ชี้ตัวหนอน ' + c);
}
async function typeSwap() { // กดเปลี่ยนภาษาแล้วเกมต้องตอบทันที ไม่ว่า Windows ส่งปุ่มมาให้หน้าเว็บเห็นครบหรือไม่ครบ
  const p = await open({ hash: '#sl-mix', speed: 1 }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot());
  const see = () => p.evaluate(() => { const I = window.Game.input, s = window.Game.stage.now; return { lang: I.lang, guess: I.guess, off: !!s.wrongLang(),
    hot: s.hot().join('+'), want: s.w.lang, next: s.w.ch[s.w.i] }; });
  const send = (list) => p.evaluate((l) => l.forEach(([n, code, key, metaKey]) =>
    window.dispatchEvent(new KeyboardEvent('key' + n, { code, key, metaKey }))), list);
  let a = await see(); await send([['down', 'Backquote', 'Process'], ['up', 'Backquote', 'Process']]); let b = await see();
  need(a.lang === null && b.guess && b.lang === null && !b.off && b.hot, 'กดก่อนพิมพ์ตัวแรกต้องตอบ ' + JSON.stringify(b)); await good(p); a = await see();
  need(a.lang === a.want && !a.guess, 'พิมพ์แล้วต้องรู้ภาษาจริง ' + JSON.stringify(a));
  const W = ['MetaLeft', 'Meta', true], S = ['Space', ' ', true], ways = { 'ตัวหนอนครบ': [['down', 'Backquote', '`'], ['up', 'Backquote', '`']],
    'ตัวหนอนเห็นแค่ตอนปล่อย': [['up', 'Backquote', '`']], 'Win+Space ครบ': [['down', ...W], ['down', ...S], ['up', ...S], ['up', 'MetaLeft', 'Meta']],
    'Win+Space เห็นแค่ Win': [['down', ...W], ['up', 'MetaLeft', 'Meta']] };
  for (const [n, list] of Object.entries(ways)) { const was = (await see()).lang; await send(list); await p.waitForTimeout(350); b = await see();
    need(b.lang !== was && b.guess && b.off === (b.lang !== b.want), n + ' ต้องพลิกภาษาครั้งเดียว ' + JSON.stringify(b)); }
  await send([['down', ...W], ['down', 'KeyE', 'e', true], ['up', 'KeyE', 'e'], ['up', 'MetaLeft', 'Meta']]); await p.waitForTimeout(350);
  need((await see()).lang === b.lang, 'Win กับปุ่มอื่นไม่ใช่การเปลี่ยนภาษา'); await good(p); await other(p); a = await see(); // เกมไม่เห็นการกดเลย
  need(a.off && a.hot === '`', 'ผิดภาษาต้องชี้ปุ่มเปลี่ยน ' + JSON.stringify(a));
  await until(p, () => !/`|Win/.test(window.Game.stage.now.hot().join()), 0, 9000);
  await until(p, () => window.Game.stage.now.hot().join() === '`', 0, 9000); clean(p); await p.context().close();
}
async function typeYard() { // จบรอบได้ผล รอบใหม่ได้คำใหม่ ปุ่มที่ผิดขึ้นในผล
  const p = await open({ hash: '#sl-en', speed: 6 }), seen = [], words = () => p.evaluate(() => window.Game.stage.now.words); for (let r = 0; r < 3; r++) {
    await onPage(p, 'play'); const w = await words(); need(w.length === 10 && !w.some((x) => seen.includes(x)), 'คำต้องไม่ซ้ำ ' + w); seen.push(...w);
    let slip = !r; // กดผิดที่ตัวสุดท้ายของรอบ ถ้าผิดก่อนหน้านั้น ตัวที่ออกซ้ำแล้วพิมพ์ถูกจะลบออกจากปุ่มที่ควรซ้อม
    for (let i = 0; i < 400 && await p.evaluate(() => window.Game.app.page) === 'play';
      i++) { if (await p.evaluate(() => !!window.Game.stage.now.bot())) {
        if (slip && await p.evaluate(() => { const s = window.Game.stage.now; return s.k === 9 && s.w.i === s.w.ch.length - 1; })) { slip = false;
          for (let j = 0; j < 2; j++) await DO.char(p, { code: 'KeyQ', key: 'q' }); } await good(p); }
      else await p.waitForTimeout(30); } await onPage(p, 'yardDone'); const s = await p.evaluate(() => window.Game.stage.now.score);
    need(r ? s.acc === 100 && s.was : s.acc < 100 && !s.was && s.weak.length === 1, 'ผลผิด ' + JSON.stringify(s)); if (r < 2) await press(p, 'yard:en'); }
  await press(p, 'yard'); await onPage(p, 'yard'); await press(p, 'mode:2'); need(await p.evaluate(() => window.Game.players.two()), 'เปลี่ยนเป็นสองคนต้องได้');
  await press(p, 'yard:check'); await onPage(p, 'play'); await good(p); await onPage(p, 'yardDone', 20000); clean(p); await p.context().close();
}
async function typeDuo() { // คนเมาส์ยังไม่เลือกภาษา พิมพ์ไม่ได้ เลือกผิดไม่เปิด
  const p = await open({ hash: '#s4z2-2p', speed: 2 }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot());
  const ch = await p.evaluate(() => { const s = window.Game.stage.now; return { code: window.Game.input.find(s.w.ch[0]).code, key: s.w.ch[0],
    th: s.w.lang === 'th' }; });
  await DO.char(p, ch); need((await typed(p)).i === 0, 'ต้องรอคนเมาส์เลือกภาษา'); await DO.click(p, { x: ch.th ? 938 : 262, y: 268 });
  need(await p.evaluate(() => window.Game.stage.now.locked()), 'เลือกผิดภาษาต้องยังไม่เปิด'); await DO.click(p, { x: ch.th ? 262 : 938, y: 268 });
    await DO.char(p, ch);
  need((await typed(p)).i === 1, 'เลือกถูกแล้วต้องพิมพ์ได้'); clean(p); await p.context().close();
}
async function typeThai() { // สระบนล่างและวรรณยุกต์อยู่แผ่นเดียวกับพยัญชนะ ทุกคำในรายการ แต่ยังพิมพ์ทีละปุ่ม
  const p = await open(), bad = await p.evaluate(() => { const Ty = window.Game.typing, W = window.Game.text.words, out = [], cut = (w) => { const ch = [...w];
    return Ty.group(ch).map((g) => ch.slice(g.at, g.at + g.n).join('')).join(' '); };
    Object.entries({ 'ว่าว': 'ว่ า ว', 'น้ำ': 'น้ำ', 'ผีเสื้อ': 'ผี เ สื้ อ', 'ต้นไม้': 'ต้ น ไ ม้', 'กล้วย': 'ก ล้ ว ย', 'เก้า': 'เ ก้ า', cat: 'c a t' })
      .forEach(([w, a]) => { if (cut(w) !== a) out.push(`${w} แบ่งเป็น ${cut(w)} ควรเป็น ${a}`); });
    [...W.th, ...W.check].forEach((w) => { if (/(^| )[\u0E31\u0E33-\u0E3A\u0E47-\u0E4E]/.test(cut(w))) out.push(w + ' มีสระหรือวรรณยุกต์ลอย'); });
    return out; }); need(!bad.length, bad.join('\n')); clean(p); await p.context().close();
}
async function typeWords() { // ทุกคำในรายการกดได้โดยไม่ใช้ Shift ไม่ซ้ำกัน และ 16 คำแรกอยู่แถวเหย้า
  const p = await open(), bad = await p.evaluate(() => { const W = window.Game.text.words, I = window.Game.input, out = []; Object.entries(W).forEach(([l,
    a]) => {
    if (new Set(a).size !== a.length) out.push(l + ' มีคำซ้ำ'); a.forEach((w, i) => [...w].forEach((ch) => { const f = I.find(ch); if (!f ||
      f.shift) out.push(w + ' กดไม่ได้ ' + ch);
      else if (l !== 'check' && i < 16 && !/^(Key[ASDFGHJKL]|Semicolon|Quote)$/.test(f.code)) out.push(w + ' ไม่อยู่แถวเหย้า ' + ch); })); }); return out; });
  need(!bad.length, bad.join('\n')); clean(p); await p.context().close();
}
const SUITES = {
  why: whyCheck,
  type: async () => { await Promise.all([typeLang(), typeBoth(), typeSwap(), typeYard(), typeDuo(), typeThai(), typeWords()]); },
  yard: () => require('./test-yard.js')({ open, onPage, until, press, good, clean, need, DO }),
  sound: () => require('./test-sound.js')({ open, onPage, until, press, clean, need, DO, bot }), // เปิดเสียงแล้วดังถูกจังหวะ ปิดแล้วเงียบจริง
  talk: () => require('./test-talk.js')({ open, onPage, until, press, clean, need, DO }), // เสียงพูดบนการ์ดสอน
  guide: () => require('./test-guide.js')({ open, onPage, until, press, clean, need, DO, bot }), // วิบอ่านปุ่มและพูดทีละขั้นในด่าน 1-3
  done: () => require('./test-done.js')({ open, onPage, press, clean, need }), // หน้าจบโซน ป้ายต่อไป ตั้งค่าไม่กะพริบ เต็มจอ
  pause: () => require('./test-pause.js')({ open, onPage, until, press, clean, need }), // หน้าหยุด ตั้งค่ากลางโซน
  pointer: () => require('./test-pointer.js')({ open, onPage, until, press, clean, need, DO }), // ปลายลูกศร หน้าแรก ระดับเสียง
  acts: () => require('./test-acts.js')({ open, onPage, until, clean, need, DO }),
  drag: () => require('./test-drag.js')({ open, onPage, until, clean, need, DO }),
  forest: () => require('./test-forest.js')({ open, onPage, until, good, clean, need, DO }), // ทำพลาดในด่าน 4
  replay4: () => require('./test-replay4.js')({ open, onPage, until, good, clean, need, DO }), // วิธีเล่นซ้ำด่าน 4
  panes: () => require('./test-panes.js')({ open, onPage, until, clean, need, DO }), // ทำพลาดในด่าน 5
  panes2: () => require('./test-panes2.js')({ open, onPage, until, clean, need, DO }), // ทำพลาดในวิธีเล่นซ้ำของด่าน 5
  files: () => require('./test-files.js')({ open, onPage, until, clean, need, DO }), // ทำพลาดในด่าน 6
  port: () => require('./test-port.js')({ open, onPage, until, press, clean, need, DO }), // ทำพลาดในด่าน 7
  port2: () => require('./test-port2.js')({ open, onPage, until, press, clean, need, DO }), // ทำพลาดในวิธีเล่นซ้ำด่าน 7
  bay: () => require('./test-bay.js')({ open, onPage, until, press, clean, need, DO }), // ทำพลาดในด่าน 8
  more: () => require('./test-more.js')({ open, onPage, until, clean, need, DO }),
  // หน้าแรก > แผนที่ > ด่าน > โซน ด้วยการคลิกจริง พัก ถามวับ ออกแล้วกลับมาที่เดิม
  async flow() {
    const p = await open(), shots = [], shot = async () => { if (sheet) { await p.waitForTimeout(600); shots.push(await p.screenshot()); } };
    await onPage(p, 'home'); await shot(); await press(p, 'map'); await onPage(p, 'map'); await shot();
    need(await p.locator('.place').count() === 9 && await p.locator('.spot').count() === 3, 'แผนที่ต้องมี 9 ด่านกับ 3 ที่พิเศษ');
    await press(p, 'book:s1'); await onPage(p, 'book'); await shot(); await press(p, 'zone:s1:3'); await press(p, 'play:s1:3:main'); await onPage(p, 'play');
    await bot(p, 20000, (n) => n === 3);
    const at = () => p.evaluate(() => { const s = window.Game.stage.now; return [s.id, s.n, s.hits].join(); }), was = await at();
    await p.keyboard.press('Escape'); await onPage(p, 'pause', 5000).catch(() => 0); need(await p.locator('[data-go=resume]').count(), 'Esc ต้องพักเกม');
      await shot();
    await p.keyboard.press('Escape'); await onPage(p, 'play'); await press(p, 'ask'); await shot(); await press(p, 'unask');
      need(await at() === was, 'พักแล้วกลับมาไม่เหมือนเดิม');
    const n = await p.evaluate(() => window.Game.stage.now.n); await press(p, 'pause'); await press(p, 'book:s1'); await onPage(p, 'book');
    await p.reload(); await p.waitForSelector('html[data-ready]'); await p.evaluate(() => { window.Game.config.speed = 4; window.Game.config.news.on = false; location.hash = '#s1z3'; });
    await onPage(p, 'play'); need(await p.evaluate(() => window.Game.stage.now.n) === n, 'เปิดใหม่แล้วไม่ต่อจากเดิม'); await bot(p);
    await press(p, 'map'); await onPage(p, 'map'); await press(p, 'home'); await onPage(p, 'home'); await press(p, 'fresh');
    need(await p.evaluate(() => !window.Game.save.any()), 'คนใหม่มาเล่นต้องล้างดาว'); await press(p, 'set'); await shot(); clean(p); return shots;
  },
  // สองคน: เลือกกี่คนก่อนเริ่ม เพื่อนมากลางทาง ถึงเวลาแล้วสลับที่ และออกกลางทางเล่นต่อคนเดียวได้
  async duo() {
    const p = await open(), shots = [], shot = async () => { await p.waitForTimeout(700); if (sheet) shots.push(await p.screenshot()); };
    const st = (k) => p.evaluate((q) => window.Game.stage.now[q], k), who = () => p.evaluate(() => window.Game.players.who().mouse);
    const two = () => p.evaluate(() => window.Game.players.two()), late = () => p.evaluate(() => { window.Game.save.data.duo.time = 999; });
    await onPage(p, 'home'); await press(p, 'map'); await onPage(p, 'map'); await press(p, 'book:s1'); await onPage(p, 'book'); await press(p, 'zone:s1:3');
    await press(p, 'mode:2'); need(await two(), 'เลือกสองคนที่หน้าเลือกโซนได้'); await press(p, 'mode:1'); await press(p, 'play:s1:3:main');
    await onPage(p, 'play'); need(!await two(), 'เลือกคนเดียวต้องได้คนเดียว');
    await bot(p, 20000, (n) => n === 3); const was = [await st('n'), await st('hits')].join(); await press(p, 'pause'); await shot(); await press(p, 'mode:2');
    await onPage(p, 'play'); need(await two() && [await st('n'), await st('hits')].join() === was, 'เพื่อนมาแล้วด่านต้องไม่เริ่มใหม่');
    await p.waitForTimeout(200); need(await p.evaluate(() => window.Game.app.page) === 'play', 'ต้องไม่สลับกลางฉาก'); await late();
    p.hold = true; await bot(p); await onPage(p, 'swap'); await shot(); const n = await st('n'); await p.keyboard.press('Space'); 
    need(await p.locator('.both .ok').count() === 1 && await who() === 1,
      'คนเดียวกดแล้วต้องรออีกคน'); await shot(); await p.keyboard.press('Escape'); await onPage(p, 'pause', 5000).catch(() => 0); await press(p, 'resume');
    await press(p, 'ask'); await press(p, 'unask'); need(await p.locator('.both .ok').count() === 1, 'พักแล้วต้องกลับมาหน้าสลับ');
    await press(p, 'ready:mouse'); await onPage(p, 'play'); need(await who() === 2 && await st('n') === n, 'ยืนยันครบแล้วต้องสลับและเล่นต่อที่เดิม');
    await late(); await bot(p); await onPage(p, 'swap'); await press(p, 'pause'); await press(p, 'mode:1');
    await onPage(p, 'play'); need(await st('n') > n, 'เพื่อนไปแล้วต้องเล่นต่อที่เดิม'); await bot(p);
    await onPage(p, 'done'); need(!await two(), 'ต้องเหลือคนเดียว');
    need(await p.locator('.fin .onto [data-go^="play:s1:"]').count() === 1, 'หน้าจบต้องมีปุ่มไปต่อ'); await shot(); await press(p, 'book:s1:3');
      await onPage(p, 'book');
    await press(p, 'mode:2'); need(await two() && await p.locator('.way').count() === 3, 'เปลี่ยนจำนวนคนที่หน้าเลือกโซนได้'); await press(p, 'play:s1:3:pic');
      await onPage(p, 'play'); await bot(p); await onPage(p, 'done'); await press(p, 'book:s1:3');
    await onPage(p, 'book'); await press(p, 'play:s1:3:main'); await onPage(p, 'swap'); clean(p); await p.context().close();
    for (const set of [['z1', 'z2', 'z3-memo'], ['z1-move', 'z2-dark', 'z3-pic'], ['z3', 'z2-memo', 'z1-pic']]) await Promise.all(set.map(needBoth));
    return shots;
  },
  // พลาดซ้ำแล้วได้คำใบ้ครบ 3 ระดับ คลิกขวาไม่นับว่าพลาด
  async hint() {
    const p = await open({ hash: '#s1z3' }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot());
    const h = () => p.evaluate(() => ({ ...window.Game.hint.state(), size: window.Game.stage.now.targets[0].big })); await DO.right(p, { x: 640, y: 330 });
    need((await h()).miss === 0, 'คลิกขวาไม่ควรนับว่าพลาด'); for (let i = 1; i <= 6; i++) { await DO.click(p, { x: 240, y: 200 }); const s = await h();
      need(s.miss === i && s.trail === i >= 2 && s.big === i >= 6, `คำใบ้ผิดเมื่อพลาด ${i} ครั้ง ` + JSON.stringify(s));
        if (i >= 3) need(s.demo, 'ต้องสาธิต'); }
    need((await h()).size > 1, 'พลาด 6 ครั้งเป้าต้องใหญ่ขึ้น'); await until(p, () => window.Game.hint.state().blink); await DO.click(p, { x: 640, y: 330 });
    need((await h()).miss === 0, 'ทำถูกแล้วคำใบ้ต้องหาย');
    // เครื่องทดสอบที่งานเต็มอาจเขย่าไม่ทัน 0.9 วินาที จึงลองได้ถึง 5 รอบ
    for (let k = 0; k < 5 && !await p.evaluate(() => window.Game.input.shake > 0); k++) for (let i = 0; i < 7; i++)
      await p.mouse.move(i % 2 ? 400 : 700, 300, { steps: 2 });
    need(await p.evaluate(() => window.Game.input.shake > 0), 'เขย่าเมาส์แล้ววิบต้องสว่าง'); clean(p);
    for (const set of [[hintMove, hintStill, hintDesk], [hintMemo, hintRoam, hintDark]]) await Promise.all(set.map((f) => f()));
  },
  // เล่นซ้ำ: ทุกวิธีของทุกโซนเริ่มใหม่ 8 รอบ โจทย์ไม่ซ้ำกับ 3 รอบก่อน เล่นต่อจากเดิมได้โจทย์เดิม ระดับขึ้นลง และหน้าเลือกวิธี
  async rounds() {
    return (await Promise.all([pickWay(), dealCheck()]))[0];
  },
  // ลิงก์ตรงจุดทุกโซน โซนที่ยังไม่สร้างพาไปหน้าด่าน
  async link() {
    const p = await open(), all = await p.evaluate(() => window.Game.text.stages.flatMap((s) => [['#' + s.id, 'book', s.id], ...s.z.map((_, i) => [`#${s.id}z${i
      + 1}`, window.Game.stage.zone(s.id, i + 1) ? 'play' : 'book', s.id])])); all.push(['#s1z3-2p', 'play', 's1'], ['#s1z3-memo-2p-40', 'play', 's1'], ['#q21',
      'answer'], ['#map', 'map'], ['#sum', 'sum'], ['#q21', 'answer'], ['#sl-shift', 'yard'], ['#sl-say-en', 'play', 'sl'], ['#sl-num', 'play', 'sl'],
        ['#sl-shift-th-2p', 'play', 'sl']); await p.evaluate(() => { window.Game.config.speed = 12; });
    for (const [hash, page, sid] of all) { await p.evaluate((h) => { location.hash = h; }, hash);
      await onPage(p, page).catch(() => need(false, 'ลิงก์ ' + hash + ' ไม่เปิด')); // บอกว่าลิงก์ไหน
      if (hash === '#q21') { need(await p.locator('.ano').textContent() === '21', 'ลิงก์ #q21 ต้องเปิดข้อ 21'); continue; }
      if (page === 'play') need(await p.evaluate(() => window.Game.stage.now.sid) === sid, hash);
      if (page === 'book') need(await p.locator('.rail .go .no').textContent() === String((/z(\d)/.exec(hash) || [0, 1])[1])
        && await p.locator('.rail [data-go^="zone:' + sid + ':"]').count(), hash + ' เปิดผิดด่าน'); }
    clean(p); const q = await open({ hash: '#zzz' }); await onPage(q, 'home'); clean(q);
  },
  // เบราว์เซอร์ไม่ให้เก็บข้อมูล และปิดภาพเคลื่อนไหวของ Windows
  async store() {
    const p = await open({ hash: '#s1z3', motion: 'reduce', init: () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('ปิดไว้');
      } }) });
    await onPage(p, 'play'); await bot(p); clean(p);
  },
  // ข้อความไม่ล้นและปุ่มไม่ทับกัน ทุกหน้า 3 ขนาดจอ
  // แยกสามชุดให้รันพร้อมกันได้: text เมนู  text-ask ถามวับ  text-play ในโซน ชุดละสามขนาดจอ
  text: () => SUITES.words('menu'), 'text-ask': () => SUITES.words('ask'), 'text-play': () => SUITES.words('play'),
  async words(part) {
    const menu = part !== 'play', sizes = [[1280, 720], [1366, 768], [1920, 1080]]; await Promise.all(sizes.map(async (size) => {
      const p = await open({ size, speed: 12 }), ids = await p.evaluate(() => window.Game.text.stages.map((s) => s.id)), check = async (name) => {
        await still(p); const bad = await p.evaluate(() => { const out = [], g = document.getElementById('game').getBoundingClientRect(),
          k = g.width / 1280,
          all = [...document.querySelectorAll('#ui button, #ui .card, #ui h2, #ui p, #ui b, #ui small, #ui em, #desk button, #desk b')];
        const name = (e) => (e.textContent.trim() || e.getAttribute('aria-label') || e.className).slice(0, 30);
        for (const e of all) { const r = e.getBoundingClientRect(); if (!r.width) continue;
          if (r.left < g.left - 1 || r.right > g.right + 1 || r.top < g.top - 1
          || r.bottom > g.bottom + 1) out.push('ออกนอกจอ ' + name(e)); if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline')
          out.push('ล้น ' + name(e)); if (parseFloat(getComputedStyle(e).fontSize) < 24) out.push('ตัวเล็กกว่า 24 ' + name(e));
        const box = e.parentElement.closest('.card, .btn'); if (box) { const q = box.getBoundingClientRect(), a = document.createRange();
          a.selectNodeContents(e); const w = a.getBoundingClientRect();
          if (w.right > q.right - 4 * k || r.left < q.left - 16 * k || w.left < q.left - 16 * k || r.bottom > q.bottom + 1)
            out.push('ล้นออกจากแผ่น ' + name(e)); } }
        const b = [...document.querySelectorAll('#ui button')].map((e) => [name(e), e.getBoundingClientRect()]);
          b.forEach(([n, r], i) => b.slice(i + 1).forEach(([m, q]) => {
          if (r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1)
            out.push(`ทับกัน ${n} กับ ${m}`); }));
        const top = document.querySelector('.top'); top.style.pointerEvents = 'auto'; // ตัวชี้ต้องอยู่หน้าปุ่มทุกปุ่ม
        b.forEach(([n, r]) => { const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          if (e && e !== top) out.push('บังตัวชี้ ' + n); });
        top.style.pointerEvents = ''; return out; });
        bad.push(...await p.evaluate(LOOK)); need(!bad.length, `${size} ${name}: ${bad.slice(0, 5).join(' | ')}`); };
      await onPage(p, 'home'); if (menu) { await check('home'); await press(p, 'set'); await press(p, 'opt:time:1'); await check('set'); await press(p, 'opt:time:0'); await press(p, 'home'); await press(p, 'map');
        await onPage(p, 'map');
      await check('map'); if (part === 'ask') { await press(p, 'ask'); for (let i = 1; i < 7; i++) { await press(p, 'askcat:' + i);
        await check('ถามวับหมวด ' + i); }
      for (const no of await p.evaluate(() => window.Game.text.asks.map((a) => a[0]))) { await p.evaluate((n) => window.Game.app.go('ask:' + n), no);
        await check('ถามวับข้อ ' + no); } await press(p, 'asklist'); await press(p, 'poster'); await check('โปสเตอร์'); await press(p, 'asklist');
      await press(p, 'unask'); await onPage(p, 'map'); clean(p); await p.context().close(); return; }
      for (const id of ids) { await press(p, 'book:' + id); await onPage(p, 'book'); const n = await p.locator('.rail .btn').count();
        for (let z = 1; z <= n; z++) { await press(p, `zone:${id}:${z}`); await check(id + 'z' + z); } await press(p, 'map');
        await onPage(p, 'map'); }
        await press(p, 'home'); await onPage(p, 'home'); await press(p, 'map'); await onPage(p, 'map'); await press(p, 'sky'); await onPage(p, 'sky');
        await check('หอดูดาว'); await press(p, 'mode:2'); await check('หอดูดาวสองคน'); await press(p, 'map');
         await onPage(p, 'map'); await p.evaluate(() => {
          window.Game.players.set(0); window.Game.app.go('book:s1:3'); }); await onPage(p, 'book'); await press(p, 'mode:2'); await check('book สองคน');
        await press(p, 'play:s1:3:main');
        await onPage(p, 'play'); await p.evaluate(() => { window.Game.save.data.duo.turn = true; window.Game.stage.now.rest = true; });
        await onPage(p, 'swap'); await p.keyboard.press('Space'); await check('swap'); await press(p, 'pause'); await check('pause สองคน');
        for (const h of ['#sl', '#sl-shift', '#sl-say', '#sl-shift-en', '#sl-say-th', '#sl-num', '#sl-mix']) { await p.evaluate((x) => { location.hash = x;
          }, h);
          await onPage(p, /sl(-shift|-say)?$/.test(h) ? 'yard' : 'play');
          if (h === '#sl-shift') need(await p.locator('.langs .kind').count() === 2, 'ต้องเลือกได้สองภาษา');
          await check(h); }
        await p.evaluate(() => { window.Game.save.data.yard.mix = { acc: 100, cpm: 120 }; window.Game.save.data.yard.weak = { 'ั': 3, 'ผ': 3, w: 2 }; });
        await good(p); await p.evaluate(() => window.Game.stage.now.finish()); await onPage(p, 'yardDone'); await check('ลานซ้อมจบ');
        await p.evaluate(() => { const g = window.Game, d = g.save.data; g.players.set(2); d.typed = { all: 200, right: 190, time: 90 };
          d.duo.had = ['1m', '2k'];
          location.hash = '#sum'; }); await onPage(p, 'sum'); await check('ใบสรุป');
        // หน้าของคาบเรียน พร้อมโคมบอกเวลา
        await p.evaluate(() => { const g = window.Game, d = g.save.data; g.lesson.set(2); d.stars.s1z1 = ['main'];
          d.check = { 1: 'ok', 2: 'weak', 3: 'skip', 4: 'weak' };
          for (let i = 1; i < 10; i++) g.lesson.seen(i); });
        for (const page of ['sum', 'map', 'teach', 'checked', ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => 'card:' + n), 'post']) {
          await p.evaluate((n) => window.Game.app.go(n), page); await onPage(p, page.split(':')[0]); await check('คาบเรียน ' + page); }
        await p.evaluate(() => { window.Game.save.data.lesson.from -= 34 * 6e4; }); await p.locator('.veil').waitFor();
        need(await p.locator('.veil .btn').count() === 2, 'แผ่นชวนต้องมีสองปุ่ม'); await press(p, 'stay');
        clean(p); await p.context().close(); return; }
      for (const z of ['#check-40', '#spz11-40', '#s1z1', '#s4z2', '#s4z2-memo', '#s4z4-memo', '#s9z1-menu', '#s9z2', '#s9z3-2p', '#s9z4',
        '#s1z4']) { await p.evaluate((h) => { location.hash = h; }, z); await onPage(p, 'play');
        await check(z); }
      await p.locator('#desk .app').first().click(); await check('เมนูเริ่ม');
      await p.evaluate(() => { location.hash = '#s1z3'; }); await onPage(p, 'play'); await check('play'); await press(p, 'pause'); await check('pause');
      await press(p, 'resume'); await p.evaluate(() => { window.Game.config.speed = 6; }); await bot(p); await check('done');
      await press(p, 'book:s1:3'); await onPage(p, 'book');
      await press(p, 'play:s1:3:memo'); await onPage(p, 'play'); await check('memo'); await p.evaluate(() => { location.hash = '#s1'; }); await onPage(p,
        'book');
      for (const z of ['#s1z4-2p', '#s1z3-memo-2p']) { await p.evaluate((h) => { location.hash = h; }, z); await onPage(p, 'play'); await check(z);
        await p.evaluate(() => window.Game.app.done(window.Game.stage.now)); await check(z + ' จบ'); } clean(p); }));
  },
  // ถามวับ: หน้าต่าง ๆ, กลับที่เดิม และลองทุกข้อแบ่งสามชุด หนึ่งและสองคน
  ...Object.fromEntries([['ask', ''], ['ask-back', 'back'], ['ask-0', 0], ['ask-1', 1], ['ask-2', 2],
    ['ask-2p0', '2p0'], ['ask-2p1', '2p1'], ['ask-2p2', '2p2']].map(([k, part]) => [k,
    () => require('./test-ask.js')(part, { open, onPage, until, press, clean, need, DO, bot })])),
  post: () => require('./test-post.js')({ open, onPage, until, press, clean, need, DO, bot }), // งาน วงรอบ และเมืองของไปรษณีย์
  sky: () => require('./test-sky.js')({ open, onPage, until, press, clean, need, DO, bot }), // หอดูดาว
  sky2: () => require('./test-sky2.js')({ open, onPage, until, clean, need, DO, bot }), // ดาว 4 กับ 7 บนจอจำลอง และแถวท้าทาย
  sign: () => require('./test-sign.js')({ open, onPage, until, press, clean, need, DO, bot }), // ทำพลาดในด่าน 9 และใบสรุป
  ...require('./test-news.js')({ open, onPage, until, press, clean, need, DO }), // การ์ดของใหม่
  ...require('./test-teach.js')({ open, onPage, until, press, clean, need, DO }), // สอนจอจริงทีละขั้น และข้อลองเอง
  share: () => require('./test-share.js')({ open, onPage, until, press, clean, need }), // มือถือ ลิงก์ และใครเล่นเมื่อกลับมา
  lesson: () => require('./test-lesson.js')({ open, onPage, until, press, clean, need, DO, bot }), // โคมบอกเวลา บัตรภารกิจ เช็กฝีมือ ใบพิมพ์
  // เครื่องช้าลง 4 เท่ายังเล่นจบ ที่ความเร็วจริงของเกม วัดท่าละโซน
  async slow() {
    const only = args.filter((a) => a.startsWith('--slow=')).map((a) => a.slice(7)); // --slow=s1z2-dark วัดโซนเดียว
    const late = []; // วัดให้ครบทุกโซนก่อน แล้วรายงานโซนที่ช้าพร้อมกัน
    for (const id of only.length ? only : ['s1z3', 's1z1', 's1z2', 's1z4', 's1z3-pic', 's1z2-memo', 's1z1-move', 's1z2-dark', 's1z3-2p', 's1z1-move-2p',
      's1z2-dark-2p', 's4z2', 's4z2-order-2p', 's4z1', 's4z1-move', 's4z3-2p', 's4z4-2p', 's4z5', 's4z1-pic', 's4z3-dark-2p', 's4z4-order', 's4z5-pic',
        's4z5-make', 'sl-th', 's2z1', 's2z2', 's2z3', 's2z2-2p', 's2z3-2p',
        's2z2-dark',
      's2z2-dark-2p', 's2z1-make', 's2z1-order', 's2z3-make-2p',
      's3z1', 's3z2', 's3z3', 's3z4', 's3z1-2p', 's3z2-2p', 's3z3-2p',
      's2z1-make-2p', 's3z1-order', 's3z1-memo-2p', 's3z2-order-2p', 's3z2-pic', 's3z2-pic-2p', 's3z3-move', 's3z3-move-2p', 's3z3-make',
        's3z3-make-2p', 's5z1', 's5z2', 's5z3', 's5z4', 's5z5', 's5z1-2p', 's5z2-2p', 's5z3-2p',
        's5z4-2p', 's5z1-order', 's5z1-memo', 's5z2-dark', 's5z2-pic', 's5z3-order', 's5z3-pic', 's5z4-memo', 's5z4-move', 's5z1-memo-2p', 's5z2-dark-2p',
          's5z2-pic-2p', 's5z3-pic-2p', 's5z4-move-2p',
          's6z1', 's6z2', 's6z3', 's6z4', 's6z5', 's6z6', 's6z1-2p', 's6z2-2p', 's6z3-2p', 's6z4-2p', 's6z5-2p',
          's6z1-order', 's6z1-make', 's6z2-move', 's6z2-memo', 's6z3-order', 's6z3-memo', 's6z4-dark', 's6z4-dark-2p', 's6z4-make', 's6z5-pic',
          's6z5-make', 's7z1', 's7z2', 's7z3', 's7z4', 's7z5', 's7z1-order', 's7z1-dark', 's7z1-dark-2p', 's7z2-order', 's7z2-pic', 's7z2-pic-2p',
            's7z3-order', 's7z3-memo',
          's7z4-order', 's7z4-make', 's7z4-make-2p', 's7z1-2p', 's7z2-2p', 's7z3-2p',
            's7z4-2p', 's8z1', 's8z2', 's8z3', 's8z4', 's8z1-order', 's8z1-memo', 's8z2-order', 's8z2-memo', 's8z3-order', 's8z3-make', 's8z3-make-2p',
              's8z1-2p', 's8z2-2p', 's8z3-2p', 's9z1', 's9z1-menu', 's9z2', 's9z3', 's9z4',
              'spz13', 'spz23', 'spz23-2p', 'spz31', 'spz32', 'spz32-2p', 'spz41', 'spz43', 'spz43-2p', 'spz83',
                'spz92', 'sxd1', 'sxd1-2p', 'sxd2', 'sxd3', 'sxd3-2p', 'sxd4', 'sxd7', 'sxd7-2p', 'sxd5', 'sxd5-2p', 'sxd6', 'sxd6-2p', 'sxd8', 'sxd8-2p']) await slowZone(id).catch((e) => late.push(e.message));
    need(!late.length, late.join('\n'));
  },
  // เล่นวน 10 รอบ หน่วยความจำและภาพในแคชต้องไม่เพิ่มเรื่อย ๆ
  async loop() {
    const p = await open({ hash: '#s1z3', speed: 14, init: () => { const make = Document.prototype.createElement; window.made = [];
      Document.prototype.createElement = function (t) { const e = make.apply(this, arguments);
        if (String(t).toLowerCase() === 'canvas') window.made.push(new WeakRef(e));
        return e; }; } }), c = await p.context().newCDPSession(p), log = []; p.steps = 1;
    for (let i = 1; i <= 10; i++) { await onPage(p, 'play'); await bot(p); await c.send('HeapProfiler.collectGarbage');
      const m = (await c.send('Runtime.getHeapUsage')).usedSize / 1e6;
      const px = await p.evaluate(() => window.made.reduce((n, w) => { const v = w.deref(); return n + (v ? v.width * v.height * 4 : 0); }, 0) / 1e6);
      log.push([m.toFixed(1), Math.round(px)]); if (i < 10) { await press(p, 'book:s1:3'); await onPage(p, 'book');
        await press(p, 'play:s1:3:' + ['main', 'memo', 'pic'][i % 3]); }
        if (i % 3 === 0 && i < 10) await p.evaluate(() => {
        location.hash = ''; location.hash = '#s1z3'; }); }
    const [a, b] = [log[3], log[9]]; if (args.includes('--log')) console.log('  หน่วยความจำ [JS MB, ภาพ MB]', JSON.stringify(log));
    need(b[0] < 80 && b[0] - a[0] < 2 && b[1] - a[1] < 12, 'หน่วยความจำเพิ่ม ' + JSON.stringify(log)); clean(p);
  }
};

async function zone(job) { // บอตเล่นหนึ่งวิธีของโซนจากลิงก์ตรง เช่น s1z3-memo เสียงปิดอยู่ (ค่าเริ่มต้น)
  const [id, way] = job.replace('-2p', '').split('-');
  const p = await open({ hash: '#' + job }); await onPage(p, 'play'); const shots = [], shot = async () => { if (sheet) shots.push(await p.screenshot()); };
  if (sheet) { await p.evaluate(() => { window.Game.config.speed = 1; }); await p.waitForTimeout(1500); await shot();
    await p.evaluate(() => { window.Game.config.speed = 4; }); }
  // ถ่ายฉากละภาพตอนทำเป้าไปแล้วสองเป้า
  let seen = -1, k = 0; await bot(p, 60000, async () => { if (!sheet) return false; const n = await p.evaluate(() => window.Game.stage.now.n);
    if (n !== seen) { seen = n; k = 0; } if (++k === 3) { await p.waitForTimeout(120); await shot(); } return false; });
  need(await p.evaluate(([i, w]) => (window.Game.save.data.stars[i] || []).includes(w), [id, way || 'main']), 'จบแล้วไม่ได้ดาว');
    await p.waitForTimeout(500); await shot(); clean(p);
    return shots;
}
async function paste(shots, file) { // รวมภาพทุกจอเป็นแผ่นเดียว
  const p = await browser.newPage({ viewport: { width: 1300, height: 800 } }); await p.setContent(`<body style="margin:0;display:grid;gap:4px;
    grid-template-columns:repeat(3,1fr)">${shots.map((s) => `<img style="width:100%" src="data:image/png;base64,${s.toString('base64')}">`).join('')}`);
  fs.mkdirSync(OUT, { recursive: true }); await p.screenshot({ path: file, fullPage: true }); console.log('ภาพ ' + path.relative(ROOT, file));
}

(async () => {
  execFileSync('python3', [path.join(ROOT, 'build.py')], { stdio: ['ignore', 'ignore', 'inherit'] }); browser = await chromium.launch();
    const first = await open(),
    zones = await first.evaluate(() => Object.entries(window.Game.stage.all).flatMap(([s, d]) => Object.entries(d.zones).flatMap(([z, def]) =>
      Object.keys(def.ways).flatMap((w) => ['', '-2p'].map((n) => s + z + (w === 'main' ? '' : '-' + w) + n)))));
      await first.context().close();
  const suites = Object.keys(SUITES).filter((k) => k !== 'words' && !(k === 'slow' && args.includes('--no-slow')));
  const jobs = picks.length ? [] : [...suites, ...zones];
    picks.forEach((k) => { const z = zones.filter((id) => id === k || id.startsWith(k + 'z') || id.startsWith(k + '-'));
    if (SUITES[k]) jobs.push(k); else if (z.length) jobs.push(...z); else {
      console.log(`ไม่รู้จัก ${k} มี: ${[...suites, ...zones].join(' ')}`); process.exitCode = 1; } });
  // slow วัดความลื่น ต้องรันเดี่ยวก่อน ไม่ให้ใครแย่ง CPU ที่เหลือชุดนานเริ่มก่อน พร้อมกัน 4 งาน
  const order = ['loop', 'text', 'text-ask', 'text-play', 'link'], queue = jobs.sort((a, b) => (order.indexOf(b) >= 0) - (order.indexOf(a) >= 0)), shots = [];
  const work = async (list) => { while (list.length) {
    const k = list.shift(), t = Date.now(), tabs = [];
    try {
      const r = await mine.run(tabs, () => (SUITES[k] ? SUITES[k]() : zone(k))); if (r) shots.push([k, r]);
      console.log(`ผ่าน ${k} ${((Date.now() - t) / 1000).toFixed(0)}s`);
    } catch (e) { process.exitCode = 1; console.log(`พัง ${k}\n` + String(e.message).split('\n').slice(0, 10).map((l) => '  ' + l.slice(0, 400)).join('\n'));
      console.log('  ที่ ' + (String(e.stack).match(/test[\w-]*\.js:\d+/g) || []).join(' < ')); }
    await Promise.all(tabs.map((c) => c.close().catch(() => 0)));
  } };
  const alone = queue.filter((k) => k === 'slow'), rest = queue.filter((k) => k !== 'slow');
  await work(alone); await Promise.all([0, 1, 2, 3].map(() => work(rest)));
  if (sheet && shots.length) await paste(shots.sort().flatMap((s) => s[1]), path.join(OUT, (picks[0] || 'all') + '.png')); await browser.close();
})();
