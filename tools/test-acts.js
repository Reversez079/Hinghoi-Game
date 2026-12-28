// ท่าของด่าน 2 เมื่อเด็กทำพลาด (ชุด acts ใน tools/test.js) ทางที่ถูกบอตปกติตรวจแล้ว
module.exports = async ({ open, onPage, until, clean, need, DO }) => {
  const start = async (hash) => { const p = await open({ hash, speed: 1 }); await onPage(p, 'play');
    await until(p, () => window.Game.scene.open > 0.97 && window.Game.stage.now.bot()); return p; };
  const now = (p) => p.evaluate(() => { const s = window.Game.stage.now, t = s.targets[s.next] || s.targets[0], m = s.menu; return { x: t.x, y: t.y,
    hits: s.hits,
    miss: window.Game.hint.state().miss, tap: !!s.tap, to: s.lift && s.lift.to, menu: m && { x: m.x, y: m.y, list: m.list, need: m.t.need, bad: m.bad } }; });
  // เคาะทีเดียวแล้วรอ: ขึ้นเลข 1 แล้วนับว่าช้าไป เคาะสองทีเร็ว ๆ จึงเปิด
  const knock = async () => { const p = await start('#s2z1'), t = await now(p); await DO.click(p, t); need((await now(p)).tap, 'เคาะทีแรกต้องติด');
    await until(p, () => window.Game.hint.state().miss === 1).catch(() => need(false, 'เคาะช้าไปต้องนับว่าพลาด'));
    need((await now(p)).hits === 0, 'เคาะทีเดียวประตูต้องไม่เปิด'); await DO.dblclick(p, t);
    await until(p, () => window.Game.stage.now.hits === 1).catch(() => need(false, 'เคาะสองทีประตูต้องเปิด')); clean(p); await p.context().close(); };
  // คลิกแทนหมุน: เกมบอกวิธีและโชว์ปุ่ม แล้วกดลูกศรบนจอจนส่งช่างได้
  const lift = async () => { const p = await start('#s2z2'), v = () => p.evaluate(() => { const q = window.Game.stage.now.lift;
    return [q.nag, !!q.show, q.to].join(); });
    const was = (await v()).split(',')[2]; await DO.click(p, { x: 640, y: 440 }); need(await v() === 'click,true,' + was,
      'คลิกแทนหมุนต้องบอกวิธีและโชว์ปุ่ม ' + await v());
    for (let i = 0; i < 4 && !(await now(p)).hits; i++) {
    const at = await p.evaluate(() => { const s = window.Game.stage.now, L = window.Game.stage.acts.liftAt, d = s.targets[s.next].f - s.lift.to;
      const q = d > 0 ? L.up : L.down; return d ? { x: q[0], y: q[1] } : null; }); if (at) await DO.click(p, at); await p.waitForTimeout(1500); }
    need((await now(p)).hits >= 1, 'กดลูกศรแทนล้อต้องส่งช่างได้'); clean(p); await p.context().close(); };
  // ช่างกำลังเดินเข้าลิฟต์ หมุนล้อทันทีลิฟต์ต้องรอ แล้วไปตามที่หมุนเอง  ครบทุกคนลิฟต์ขึ้นยอดตึก ฉากต่อไปเริ่มจากชั้นเดิม
  const board = async () => { const p = await open({ speed: 1 }); await p.evaluate(() => { window.Game.save.at('s2z2', 1); window.location.hash = '#s2z2'; });
    await onPage(p, 'play'); await until(p, () => window.Game.scene.open > 0.97 && window.Game.stage.now.targets.every((t) => t.show === 1));
    const st = () => p.evaluate(() => { const s = window.Game.stage.now, v = s.lift; return { y: v.y, to: v.to, hits: s.hits, n: s.n, phase: s.phase }; });
    const go = async (n) => { for (let i = 0; i < 9 && (await st()).hits < n; i++) { for (const a of await p.evaluate(() => window.Game.stage.now.bot()) || [])
      await DO[a.do](p, a); await until(p, (k) => window.Game.stage.now.hits >= k, n, 1100).catch(() => 0); } };
    await go(1); let a = await st(); await p.mouse.wheel(0, a.y > 1 ? 100 : -100); await p.waitForTimeout(250); let b = await st();
    need(b.y === a.y && b.to !== a.to, 'ช่างยังเดินอยู่ ลิฟต์ต้องจอดรอ ' + JSON.stringify([a, b])); await until(p, (y) => window.Game.stage.now.lift.y !== y,
      a.y)
      .catch(() => need(false, 'ช่างเข้าลิฟต์แล้วลิฟต์ต้องไปต่อ')); await go(3); a = await st(); need(a.hits === 3, 'ต้องรับครบ 3 คน ' + JSON.stringify(a));
    await until(p, () => window.Game.stage.now.lift.y === 2 && window.Game.stage.now.phase === 'clear').catch(() => need(false, 'ครบแล้วลิฟต์ต้องขึ้นยอดตึก'));
    const back = await p.evaluate(() => window.Game.stage.now.lift.back); await until(p, () => window.Game.stage.now.n === 2, 0, 9000); b = await st();
    const f = await p.evaluate(() => window.Game.stage.now.targets[0].f); need(b.to === (f === back ? (back > 1 ? 0 : 2) : back),
      'ฉากต่อไปต้องเริ่มจากชั้นเดิม '
      + JSON.stringify([back, f, b])); clean(p); await p.context().close(); };
  // คลิกซ้ายนับว่าใช้ปุ่มผิด เลือกเครื่องมือผิดเมนูยังเปิดอยู่ เลือกถูกจึงผ่าน และเมนูของเบราว์เซอร์ต้องไม่ขึ้น
  const tool = async () => { const p = await start('#s2z3'), t = await now(p); await p.evaluate(() => window.addEventListener('contextmenu',
    (e) => { window.leak = !e.defaultPrevented; })); await DO.click(p, t); let s = await now(p); need(!s.menu && s.miss === 1, 'คลิกซ้ายต้องไม่เปิดเมนู ');
    await DO.right(p, t); s = await now(p); need(s.menu, 'คลิกขวาต้องเปิดเมนู'); need(!await p.evaluate(() => window.leak), 'เมนูเบราว์เซอร์ต้องไม่ขึ้น');
    const at = (m, i) => ({ x: m.x + 60, y: m.y + 39 + i * 62 }), m = s.menu; await DO.click(p, at(m, m.list.findIndex((k) => k !== m.need)));
    s = await now(p); need(s.menu && s.menu.bad.length === 1 && s.hits === 0, 'เลือกผิดเมนูต้องยังเปิด'); await DO.click(p, at(m, m.list.indexOf(m.need)));
    await until(p, () => window.Game.stage.now.hits === 1).catch(() => need(false, 'เลือกถูกต้องซ่อมเสร็จ')); clean(p); await p.context().close(); };
  const g = (p, fn, a) => p.evaluate(fn, a);
  // ตามใบสั่ง: บานที่ไม่อยู่ในใบนับว่าพลาด บานที่ถูกจึงเปิด / จอดผิดชั้นนาน ๆ นับว่าพลาด แค่ผ่านไม่นับ
  const order = async () => { const p = await start('#s2z1-order'), wrong = await g(p, () => { const s = window.Game.stage.now;
    const t = s.targets[s.targets.findIndex((_, i) => i !== s.next)]; return { x: t.x, y: t.y }; }); await DO.dblclick(p, wrong); let s = await now(p);
  need(s.hits === 0 && s.miss >= 1, 'เคาะบ้านที่ไม่ได้นัดต้องนับว่าพลาด ' + JSON.stringify(s)); await p.context().close();
  const q = await start('#s2z2-order'); await g(q, () => { window.Game.stage.now.lift.used = true; }); // จอดชั้นที่ไม่ใช่ข้อแรก
  await until(q, () => { const w = window.Game.stage.now; return window.Game.hint.state().miss >= 1 || !w.targets.some((t) => t.f === w.lift.to); });
  need((await now(q)).hits === 0, 'จอดผิดชั้นต้องไม่ส่งของ'); clean(q); await q.context().close(); };
  // ขบวนช่าง: เริ่มใหม่แล้วแถวว่าง คนแป้นให้ของคนที่ออกมาแล้วเท่านั้น เคาะเกินไม่เพิ่ม ครบแล้วเดินขบวนเอง
  const row = async () => { const p = await start('#s2z1-make-2p'), made = () => g(p, () => window.Game.stage.now.made.map((m) => m.tool).join());
    const knockOne = async () => { const t = await g(p, () => { const s = window.Game.stage.now; return s.act.bot(s, s.targets[s.next])[0]; });
      await DO[t.do](p, t); await p.waitForTimeout(80); }; need(await p.locator('.low .btn').isDisabled(), 'ยังไม่มีใคร กดเริ่มใหม่ไม่ได้');
    await p.keyboard.press('Space'); await knockOne(); need(await made() === '0', 'ให้ของก่อนช่างออกมาต้องไม่ติด ' + await made());
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('Space'); need(await made() === '2', 'กดขวาแล้ว Space ต้องได้โคม ' + await made());
    await p.click('.low .btn'); need(await made() === '', 'เริ่มใหม่ต้องว่าง'); for (let i = 0; i < 6; i++) await knockOne();
    need((await made()).split(',').length <= 4, 'เคาะเกินต้องไม่เพิ่ม'); await until(p, () => window.Game.stage.now.phase === 'clear');
    need(/ขบวนของฉัน/.test(await p.locator('#ui .say').textContent()), 'ต้องขึ้นป้ายขบวน'); await until(p, () => window.Game.stage.now.n === 1);
    clean(p); await p.context().close(); };
  // แต่งบ้าน: ยังทาไม่พอกดเสร็จไม่ได้ ทาทับเปลี่ยนสีได้
  const paint = async () => { const p = await start('#s2z3-make'), pick = async (i) => { const t = await now(p); await DO.right(p, t);
    const m = (await now(p)).menu;
    need(m && m.list.length === 5, 'ต้องมี 5 สี'); await DO.click(p, { x: m.x + 60, y: m.y + 39 + i * 62 }); };
  const at = await now(p); await pick(0); const c = () => g(p, () => window.Game.stage.now.targets[0].pick), a = await c();
  await DO.right(p, at); const m = (await now(p)).menu; await DO.click(p, { x: m.x + 60, y: m.y + 39 + 62 });
  need(a === 'red' && await c() === 'blue', 'ทาทับต้องเปลี่ยนสี'); need(await p.locator('.low .btn').isDisabled(), 'ทาส่วนเดียวยังกดเสร็จไม่ได้');
  for (let i = 0; i < 3; i++) await pick(i); await until(p, () => !document.querySelector('.low .btn').disabled).catch(() => need(false,
    'ทาครบสี่ส่วนต้องกดเสร็จได้')); await p.click('.low .btn');
  await until(p, () => window.Game.stage.now.phase === 'clear'); clean(p); await p.context().close(); };
  // จอจริง: เปิดแฟ้มแล้วข้อยังไม่จบ หน้าต่างไม่ปิดเอง ย่อไว้ก็ยังไม่จบ ต้องกด ✕ เอง
  const neat = async () => { const p = await start('#s2z4'), n = () => g(p, () => [window.Game.stage.now.n, window.Game.stage.now.hits,
    document.querySelectorAll('#desk .win').length, document.querySelector('#ui .say').textContent].join('|'));
  await DO.dblclick(p, await g(p, () => window.Game.desktop.at(window.Game.stage.now.targets[0].now()))); await p.waitForTimeout(900);
  const a = await n(); need(/^0\|0\|1\|.*ปิดหน้าต่าง/.test(a), 'เปิดแล้วหน้าต่างต้องค้างอยู่และบอกให้ปิด ' + a);
  await p.locator('#desk .wctl button').first().click(); await p.waitForTimeout(300); need((await n()).startsWith('0|0|1'), 'ย่อไว้ต้องยังไม่จบ');
  for (let i = 0; i < 2; i++) await DO.click(p, await g(p, () => window.Game.desktop.at(window.Game.desktop.last())));
  await until(p, () => window.Game.stage.now.n === 1).catch(() => need(false, 'ปิดแล้วต้องไปข้อถัดไป')); clean(p); await p.context().close(); };
  // จอจริง: เลื่อนรายการไฟล์เลยเป้าไปแล้ว คำใบ้ต้องบอกให้เลื่อนขึ้น ไม่ชี้ค้างนอกหน้าต่าง
  const over = async () => { const p = await start('#s2z4'), at = (y) => p.evaluate((v) => { const D = window.Game.desktop, w = D.pc.querySelector('.win.act .files');
      w.scrollTop = v; const all = w.querySelectorAll('[data-id]'); return [all[0], all[all.length - 1]].map((e) => D.at(e.dataset.id).low).join(); }, y);
    for (const a of await p.evaluate(() => window.Game.stage.now.bot())) await DO[a.do](p, a); await until(p, () => window.Game.desktop.pc.querySelector('.win.act .files'));
    need(await at(0) === '0,1' && await at(9999) === '-1,0', 'ต้องรู้ว่าไฟล์อยู่เหนือหรือใต้ที่เห็น ' + await at(9999)); clean(p); await p.context().close(); };
  await Promise.all([knock(), over(), lift(), board(), tool(), order(), row(), paint(), neat()]);
};
