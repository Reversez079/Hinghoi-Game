// ไปรษณีย์ (ชุด post ใน tools/test.js): บอตทำทุกงานทั้งคนเดียวและสองคน วงรอบ 15 งาน การเลือกงานตามฝีมือ พอแค่นี้ ทำพลาด และเมืองของฉัน
module.exports = async ({ open, onPage, until, press, clean, need, DO, bot }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), end = async (p) => { clean(p); await p.context().close(); };
  const start = async (hash, speed = 6) => { const p = await open({ hash: '#' + hash, speed }); await onPage(p, 'play'); await until(p,
    () => window.Game.scene.open > 0.96); return p; };
  const NOS = [11, 12, 13, 21, 22, 23, 31, 32, 33, 41, 42, 43, 51, 52, 53, 61, 62, 63, 71, 72, 73, 81, 82, 83, 91, 92, 93];

  // ทุกงานเล่นจบ ได้แสตมป์กับของแต่งเมือง และกลับหน้าเลือกงาน
  const play = async (no, two) => { const p = await start(`spz${no}${two ? '-2p' : ''}`); await bot(p,
    80000).catch((e) => { throw new Error(`งาน ${no}${two ? ' สองคน' : ''}: ${e.message}`); });
    const d = await g(p, () => { const q = window.Game.post.now(); return { page: window.Game.app.page, n: q.n, last: q.last,
      bag: Object.values(q.bag).reduce((a, b) => a + b, 0) }; });
    need(d.page === (no > 90 ? 'stamps' : 'post') && d.n === 1 && d.last[0] === no && d.bag > 5, `งาน ${no} จบแล้วต้องได้ของและแสตมป์ ${JSON.stringify(d)}`);
      await end(p); };

  // รับงานจากการ์ดต่อกัน 15 งาน ไม่ซ้ำหน้าตา ครบ 5 มีงานใหญ่ พอแค่นี้กดได้ทุกหน้า
  const loop = async () => { const p = await open({ hash: '#sp', speed: 8 }), seen = new Set(); let big = 0;
    const out = async (where) => need(await p.locator('[data-go=enough]').isVisible(), 'ต้องมีปุ่มพอแค่นี้ที่' + where);
    for (let i = 0; i < 15; i++) { await onPage(p, 'post'); await out('หน้าเลือกงาน'); const cards = p.locator('.letter'), n = await cards.count(),
      isBig = i > 0 && await g(p, () => window.Game.post.ready());
      need(n === (isBig ? 1 : 3), `งานที่ ${i + 1} ต้องมีการ์ด ${isBig ? 1 : 3} ใบ ได้ ${n}`);
        const go = await cards.evaluateAll((l) => l.map((e) => e.dataset.go));
      if (n === 3) need(new Set(go.map((k) => k.slice(4, 5))).size === 3, 'การ์ด 3 ใบต้องไม่ซ้ำทักษะ ' + go); big += isBig; await cards.nth(i % n).click();
        await onPage(p, 'play');
      await out('ในงาน ' + go); const key = await g(p, () => { const s = window.Game.stage.now; return [s.id, s.set,
        (s.sig ? [].concat(s.sig instanceof Function ? s.sig() : s.sig) : []).join()].join(); });
      need(!seen.has(key), 'งานซ้ำหน้าตา ' + key); seen.add(key); await bot(p, 80000); if (isBig) { await onPage(p, 'stamps'); await out('สมุดแสตมป์');
        await press(p, 'post'); } }
    need(big === 2, 'รับ 15 งานต้องได้งานใหญ่ 2 ครั้ง ได้ ' + big); await onPage(p, 'post'); await press(p, 'town'); await onPage(p, 'play');
      await out('เมือง'); await press(p, 'enough'); await onPage(p, 'map');
    await press(p, 'post'); await onPage(p, 'post'); await end(p); };

  // ทักษะที่ผิดบ่อยออกบ่อยขึ้น ขึ้นระดับและลงระดับ  ต๊อกระดับ 3 ยังไม่มี ต้องไม่ถูกแจก
  const pick = async () => { const p = await open({ hash: '#sp' }); await onPage(p, 'post'); const r = await g(p,
    () => { const G = window.Game, P = G.post, q = P.now(), out = {};
    P.SKILLS.forEach((s) => { q.done[s] = 1; q.lv[s] = 2; }); const many = (skill) => { let n = 0; for (let i = 0; i < 300;
      i++) n += P.deal().some((k) => P.skill(k.no) === skill); return n; };
    out.none = P.deal().some((k) => !P.has(k.no)); out.before = many('owl'); for (let i = 0; i < 4; i++) G.rounds.mark('s5z1', false);
      out.after = many('owl'); out.gift = P.deal() && P.weak('owl');
    q.lv = {}; q.bad = {}; const job = (no, clued) => { P.done({ z: no, clued }); return q.lv.crab || 0; }; out.up = [job(71), job(71), job(72), job(72)];
      out.down = [job(73, true), job(73, true)];
    q.last = []; out.bad = 0; for (let i = 0; i < 300; i++) out.bad += P.deal().some((k) => !P.has(k.no)); return out; });
  need(!r.none && !r.bad, 'แจกงานที่ยังไม่มี'); need(r.after > r.before * 1.5, `ทักษะที่ผิดบ่อยต้องออกบ่อยขึ้น ${r.before} -> ${r.after}`);
  need(r.up.join() === '0,1,1,2' && r.down.join() === '2,1', `ระดับขึ้นลงผิด ${r.up} / ${r.down}`); await end(p); };

  // หยุดกลางงาน: ไม่นับพลาด การ์ดเดิมยังอยู่ และลิงก์ตรงเปิดได้
  const stop = async () => { const p = await open({ hash: '#sp' }); await onPage(p, 'post');
    const cards = () => p.locator('.letter').evaluateAll((l) => l.map((e) => e.dataset.go).join()), was = await cards();
    await p.locator('.letter').first().click(); await onPage(p, 'play'); await p.keyboard.press('Escape'); await onPage(p, 'pause'); await press(p, 'post');
      await onPage(p, 'post'); need(await cards() === was, 'กลับมาการ์ดต้องเหมือนเดิม');
    const q = await g(p, () => window.Game.post.now()); need(q.n === 0 && !Object.values(q.bad).some(Boolean), 'งานที่ค้างต้องไม่นับ'); await g(p,
      () => { location.hash = '#spz6'; }); await onPage(p, 'stamps');
    await g(p, () => { location.hash = '#spz99'; }); await onPage(p, 'post'); await g(p, () => { location.hash = '#s1z4'; }); await onPage(p, 'play');
      await bot(p, 40000); await onPage(p, 'done');
    await press(p, 'post'); await onPage(p, 'post'); await end(p); };

  // ทำพลาด: ซองที่ไม่เหมือน กล่องผิดช่อง จดหมายหลอก แล้วทำต่อได้
  const slip = async () => { const p = await start('spz13'); await until(p, () => window.Game.stage.now.phase === 'play' &&
    window.Game.stage.now.targets.every((t) => t.show >= 1));
    const bad = await g(p, () => { const t = window.Game.stage.now.targets.find((k) => k.kind > 15); return { x: t.x, y: t.y }; }); await DO.click(p, bad);
      await p.waitForTimeout(80);
    need(await g(p, () => window.Game.hint.state().miss === 1 && !window.Game.stage.now.hits), 'คลิกซองที่ไม่เหมือนต้องนับพลาดและยังไม่ได้'); await end(p);
    for (const no of [32, 83]) { const q = await start('spz' + no); await until(q, () => window.Game.stage.now.phase === 'play' &&
      window.Game.stage.now.targets.every((t) => t.show >= 1));
      const b = await g(q, () => { const s = window.Game.stage.now, t = s.targets[s.next], k = s.kit.bins.find((e) => e.key !== t.need);
        return { x: t.x, y: t.y, to: [[k.x, 300]] }; }); await DO.drag(q, b); await q.waitForTimeout(80);
      need(await g(q, () => window.Game.hint.state().miss === 1 && !window.Game.stage.now.hits && !!window.Game.stage.now.memo),
        `งาน ${no} หย่อนผิดช่องต้องบอกเหตุผล`); await bot(q, 40000); await onPage(q, 'post'); await end(q); } };

  // งานใหญ่: พิมพ์ผิดภาษา บันทึกก่อนครบ แก้แล้วต้องบันทึกใหม่
  const label = async () => { const p = await start('spz92'); await until(p, () => window.Game.desktop.full());
    const at = (id) => p.locator(`#desk [data-id="${id}"]`).last(), ok = () => p.locator('#desk .order .ok').count(),
    spec = await g(p, () => window.Game.post.label.spec); await at('f:th').click(); await p.keyboard.type('abc');
      need(await p.locator('#desk .stop p').textContent() === await g(p, () => window.Game.text.post.label.toThai), 'พิมพ์ผิดภาษาต้องบอก');
  await at('f:th').fill(spec.th); need(await ok() === 1, 'พิมพ์ถูกต้องติ๊กข้อแรก'); await at('save').click(); await at('d:name').fill('อื่น');
    await at('d:ok').click(); need(await p.locator('#desk .dlg').count() === 1, 'ชื่อไม่ตรงต้องบันทึกไม่ได้');
  await at('d:name').fill(spec.name); await at('d:ok').click(); need(await ok() === 1, 'บันทึกก่อนครบ ข้อบันทึกต้องยังไม่ติ๊ก');
    await at('f:en').fill(spec.en); need(await ok() === 2, 'พิมพ์อังกฤษถูกต้องติ๊ก'); await bot(p, 40000); await onPage(p, 'stamps'); await end(p); };

  // เมือง: ลากวาง คลิกขวา ปุ่มลัด ล้อซูม และไม่เกิน 40 ชิ้น
  const town = async () => { const p = await start('spz5', 2), S = () => g(p, () => { const q = window.Game.post.now(), s = window.Game.stage.now;
    return { n: q.town.length, bag: Object.values(q.bag).reduce((a, b) => a + b, 0), h: q.town[0] && q.town[0].h, z: s.zoom }; });
    await DO.drag(p, { x: 546, y: 580, to: [[420, 470]] }); let s = await S(); need(s.n === 1 && s.bag === 4,
      'ลากวางต้องได้บ้านหนึ่งหลัง ' + JSON.stringify(s)); await DO.right(p, { x: 420, y: 430 }); const m = await g(p, () => window.Game.stage.now.menu);
    need(m, 'คลิกขวาต้องเปิดเมนู'); await DO.click(p, { x: m.x + 60, y: m.y + 40 }); need((await S()).h === 1, 'ต้องเปลี่ยนสี'); await DO.click(p,
      { x: 420, y: 430 }); await p.keyboard.press('Control+c'); await p.keyboard.press('Control+v');
    need((await S()).n === 2, 'Ctrl+V ต้องวางเพิ่ม'); await p.keyboard.press('Control+z'); need((await S()).n === 1, 'Ctrl+Z ต้องถอย'); await DO.wheel(p,
      { x: 420, y: 430, dy: -100 }); need((await S()).z > 1, 'ล้อต้องซูม');
    await DO.wheel(p, { x: 420, y: 430, dy: 100 }); await DO.click(p, { x: 420, y: 430 }); await p.keyboard.press('Control+c'); for (let i = 0; i < 45;
      i++) await p.keyboard.press('Control+v'); need((await S()).n === 40, 'ต้องไม่เกิน 40 ชิ้น');
    const calm = await g(p, () => new Promise((ok) => { setTimeout(() => { const a = window.Game.scene.paints;
      setTimeout(() => ok(window.Game.scene.paints - a), 600); }, 900); })); need(calm <= 1, 'อยู่เฉย ๆ ต้องไม่วาดฉากใหม่ วาดไป ' + calm);
    await g(p, () => { location.hash = '#sum'; }); await onPage(p, 'sum'); need(await p.locator('[data-own] canvas').count() === 1, 'ใบสรุปต้องมีรูปเมือง');
      await end(p); };

  // งาน 23: ไม่บอกท่าก่อนติด ท่าผิดนับพลาดแต่ทำต่อได้ เลือกเมนูผิดเมนูยังเปิดอยู่  สองคนไม่มีไฟแล้วลงมือไม่ได้
  const care = async () => { const p = await start('spz23'), S = () => g(p, () => { const s = window.Game.stage.now;
    return { miss: window.Game.hint.state().miss,
    hits: s.hits, menu: s.menu && { x: s.menu.x, y: s.menu.y, bad: s.menu.bad.length, i: s.menu.list.findIndex((k) => k !== s.menu.t.need) }, how: s.how }; });
    const find = (q, fn) => g(q, (f) => { const t = window.Game.stage.now.targets.find((e) => (f === 'box' ? e.list : f === 'bell' ? e.bell : !e.bell &&
      !e.list));
      return { x: t.x, y: t.y }; }, fn), shown = (q) => until(q, () => window.Game.stage.now.targets.every((t) => t.show >= 1));
    await shown(p); need((await S()).how === '', 'ยังไม่ติด ต้องไม่บอกท่า'); const box = await find(p, 'box'); await DO.click(p, box); let s = await S();
    need(s.miss === 1 && !s.hits && !s.menu, 'คลิกซ้ายตู้เสียต้องนับพลาด ' + JSON.stringify(s)); await DO.right(p, await find(p, 'bell')); s = await S();
    need(s.miss === 2 && !s.hits, 'คลิกขวากระดิ่งต้องนับพลาด ' + JSON.stringify(s)); await DO.right(p, box); s = await S(); need(s.menu,
      'คลิกขวาตู้เสียต้องมีเมนู');
    await DO.click(p, { x: s.menu.x + 60, y: s.menu.y + 8 + (s.menu.i + 0.5) * 62 }); s = await S(); need(s.menu && s.menu.bad === 1 && !s.hits,
      'เลือกผิดเมนูต้องยังเปิด'); await bot(p, 40000); await onPage(p, 'post'); await end(p);
    const q = await start('spz23-2p'); await shown(q); await DO.click(q, await find(q, 'bell')); need(await g(q, () => !window.Game.stage.now.hits
      && !window.Game.hint.state().miss), 'ไม่มีไฟต้องทำไม่ได้และไม่นับพลาด'); await bot(q, 40000); await end(q); };

  const jobs = [loop, pick, care, stop, slip, label, town, ...NOS.flatMap((no) => [() => play(no, false), () => play(no, true)])], bad = [];
  await Promise.all([0, 1, 2, 3, 4].map(async () => { while (jobs.length) { const j = jobs.shift(); await j().catch((e) => bad.push(e.message.slice(0, 300)));
    } })); need(!bad.length, bad.join('\n'));
};
