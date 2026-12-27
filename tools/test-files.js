// ด่าน 6 เมื่อเด็กทำพลาด (ชุด files ใน tools/test.js) ทางที่ถูกบอตปกติตรวจแล้ว
module.exports = async ({ open, onPage, until, clean, need, DO }) => {
  const start = async (hash, n) => { const p = await open({ speed: 2 }); await p.evaluate(([h, k]) => { const G = window.Game;
    if (k) G.save.at(h.replace('-2p', ''), k); window.location.hash = '#' + h; }, [hash, n]); await onPage(p, 'play'); await p.mouse.move(640, 700);
  await until(p, () => { const st = window.Game.stage.now; return window.Game.scene.open > 0.97 && st.phase === 'play'
    && (st.desk ? window.Game.desktop.full() : st.targets[0].show >= 1); }); return p; };
  const g = (p, fn, a) => p.evaluate(fn, a), end = async (p) => { clean(p); await p.context().close(); }, rest = (p) => p.waitForTimeout(150);
  const now = (p) => g(p, () => { const st = window.Game.stage.now, h = window.Game.hint.state(); return { hits: st.hits, miss: h.miss, n: st.n,
    phase: st.phase,
    memo: st.memo && st.memo.word, name: st.name, mode: st.kit && st.kit.mode, open: st.open, at0: st.at0, pen: st.pen && st.pen.length,
    gone: st.kit && st.kit.boxes && st.kit.boxes.filter((b) => b.gone).length }; });
  // บอตเล่นต่อจนเงื่อนไขเป็นจริง
  const play = async (p, fn, why) => { for (let i = 0; i < 90; i++) { if (await g(p, fn)) return; for (const a of await g(p, () => window.Game.stage.now.bot())
    || []) await DO[a.do](p, a); await p.waitForTimeout(90); } need(false, why); };
  const drag = async (p, a, b) => DO.drag(p, { ...a, to: [[b.x, b.y]] }), say = (s) => JSON.stringify(s), type = (p, ch) => DO.char(p, { code: 'KeyA',
    key: ch });

  const box = async () => { const p = await start('s6z1', 2), save = { x: 836, y: 372 }; let s;
    await drag(p, { x: 380, y: 290 }, { x: 500, y: 340 }); s = await now(p);
    need(s.pen === 1, 'วาดเองต้องได้ ' + say(s)); await DO.click(p, save); s = await now(p); need(s.miss === 1 && !s.hits,
      'ไม่ตั้งชื่อต้องบันทึกไม่ได้ ' + say(s));
    await type(p, '?'); s = await now(p); need(s.name === '' && /\?/.test(s.memo), 'ชื่อที่ใช้ไม่ได้ต้องบอกเหตุผล ' + say(s));
    const old = await g(p, () => window.Game.stage.now.kit.old[0].name); for (const ch of old) await type(p, ch); await DO.click(p, save); s = await now(p);
    need(s.name === old && !s.hits && s.phase === 'play', 'ชื่อซ้ำต้องบันทึกไม่ได้ ' + say(s)); await DO.char(p, { code: 'Backspace', key: 'Backspace' });
    await type(p, 'ก'); await DO.char(p, { code: 'Enter', key: 'Enter' }); s = await now(p); need(s.phase === 'end',
      'แก้ชื่อแล้วกด Enter ต้องบันทึกได้ ' + say(s));
    await end(p); };
  // กดพร้อมทั้งที่ยังบันทึกไม่ครบ กล่องหายจริง แล้ววาดคืนได้
  const storm = async () => { const p = await start('s6z2', 1); await DO.click(p, { x: 900, y: 214 }); await until(p,
    () => window.Game.stage.now.kit.mode === 'dark');
    let s = await now(p); need(s.miss === 1 && s.gone === 2, 'กล่องที่ไม่บันทึกต้องหาย ' + say(s)); await play(p, () => window.Game.stage.now.n === 2,
      'วาดคืนแล้วต้องเล่นต่อได้'); s = await now(p); need(s.hits === 1, 'พายุหนึ่งลูกนับครั้งเดียว ' + say(s)); await end(p); };
  const spots = (p) => g(p, () => { const st = window.Game.stage.now, t = st.targets[0], k = st.kit.fold.findIndex((f) => f.name === t.in), a = st.kit.fold;
    return { t: { x: t.x, y: t.y }, yes: { x: a[k].x, y: a[k].y }, no: { x: a[(k + 1) % a.length].x, y: a[0].y }, k }; });
  const sort = async () => { const p = await start('s6z3'), o = await spots(p); await drag(p, o.t, { x: 640, y: 380 }); let s = await now(p);
    need(!s.miss && !s.hits, 'ปล่อยกลางทางไม่นับว่าพลาด ' + say(s)); await drag(p, o.t, o.no); s = await now(p); need(s.miss === 1 && !s.hits && s.memo,
      'ผิดแฟ้มต้องเด้งออก ' + say(s)); await drag(p, o.t, o.yes); s = await now(p); need(s.hits === 1 && !s.miss, 'กลับมาที่เดิมแล้วลากใหม่ต้องได้ ' + say(s));
    await end(p); };
  // สองคน: แฟ้มที่เพื่อนยังไม่เปิด วางไม่ได้และไม่นับว่าพลาด
  const mate = async () => { const p = await start('s6z3-2p'), o = await spots(p);
    if ((await now(p)).open === o.k) await p.keyboard.press(o.k ? 'ArrowLeft' : 'ArrowRight');
    await drag(p, o.t, o.yes); let s = await now(p); need(!s.hits && !s.miss, 'แฟ้มปิดอยู่ต้องวางไม่ได้ ' + say(s)); await play(p,
      () => window.Game.stage.now.hits === 1, 'เพื่อนเปิดแฟ้มแล้วต้องวางได้'); await end(p); };
  const walk = async () => { const p = await start('s6z4', 1), wrong = await g(p, () => { const { rows, path } = window.Game.stage.now.kit;
    return { x: 640 + (rows[0].findIndex((r) => r !== path[0]) - 1) * 230, y: 292 }; }); await DO.click(p, wrong); await p.waitForTimeout(900);
      let s = await now(p);
  need(!s.at0.length, 'คลิกทีเดียวแฟ้มต้องยังไม่เปิด ' + say(s)); await DO.dblclick(p, wrong); s = await now(p); need(s.at0.length === 1 && s.miss === 1,
    'เข้าผิดแฟ้มต้องเข้าไปจริง ' + say(s)); await DO.click(p, { x: 1000, y: 428 }); s = await now(p); need(!s.at0.length, 'ย้อนกลับต้องออกมา');
  await play(p, () => window.Game.stage.now.n === 2, 'ย้อนกลับแล้วต้องเดินต่อได้'); await end(p); };
  // กดปุ่มเดียว วางผิดสี แล้วย้อนกลับ
  const clone = async () => { const p = await start('s6z5', 2), k = (key) => p.keyboard.press(key), at = await g(p,
    () => { const { seeds } = window.Game.stage.now.kit,
    t = window.Game.stage.now.targets; return { seeds: seeds.map((s) => ({ x: s.x, y: s.y, k: s.k })), pots: t.map((q) => ({ x: q.x, y: q.y, k: q.need })) };
      }),
    grown = () => g(p, () => window.Game.stage.now.targets.map((t) => (t.grown === undefined ? '-' : t.done ? 'ok' : 'bad')).join());
  need(await grown() === 'bad,-', 'ต้องเริ่มด้วยดอกที่วางผิด'); await k('z'); let s = await now(p); need(s.miss === 1 && await grown() === 'bad,-',
    'กด Z อย่างเดียวต้องยังไม่ย้อน ' + say(s)); await k('Control+z'); need(await grown() === '-,-', 'Ctrl+Z ต้องย้อนกลับ'); await DO.click(p, at.seeds[0]);
  await k('Control+c'); await DO.click(p, at.pots.find((q) => q.k !== at.seeds[0].k)); await k('Control+v'); s = await now(p);
  need(/bad/.test(await grown()) && s.miss === 1, 'วางผิดสีต้องเห็นดอกผิด ' + say(s)); await k('Control+v'); need((await now(p)).miss === 2,
    'ต้องย้อนก่อนวางใหม่');
  await play(p, () => window.Game.stage.now.phase === 'end', 'ย้อนแล้วต้องเล่นจบได้'); await end(p); };
  // ปิดก่อนบันทึก โปรแกรมถาม  ชื่อที่ใช้ไม่ได้  ไม่บันทึกแล้วพิมพ์ใหม่ได้
  const desk = async () => { const p = await start('s6z6'), click = (id) => p.locator(`#desk [data-id="${id}"]`).click(),
    has = (q) => p.locator('#desk ' + q).count();
    await play(p, () => window.Game.stage.now.n === 1, 'พิมพ์แล้วต้องผ่าน'); await until(p, () => window.Game.stage.now.phase === 'play');
      await click('x:note');
    need(await has('.quiz') && await has('.win'), 'ปิดก่อนบันทึกต้องถาม'); await click('q:no'); need(!await has('.dlg') && await has('.win'),
      'ยกเลิกแล้วต้องกลับมา');
    await p.locator('#desk textarea').click(); await p.keyboard.press('Control+s'); await p.keyboard.type('a:b'); await p.keyboard.press('Enter');
    need(await has('.dlg.save') && await p.locator('#desk .why').textContent(), 'ชื่อที่ใช้ไม่ได้ต้องบอกเหตุผล'); await click('d:no'); await click('x:note');
    await click('q:drop'); need(!await has('.win') && !await has('[data-art=note].dicon'), 'ไม่บันทึกแล้วไฟล์ต้องไม่มี'); await play(p,
      () => window.Game.stage.now.phase === 'over' || window.Game.app.page === 'done' || window.Game.stage.now.n === 4, 'พิมพ์ใหม่แล้วต้องเล่นต่อได้');
        await end(p); };
  // โจทย์แจกสุ่มจาก 12 ชุด ทุกชุดของทุกโซนต้องไม่มีฉากที่เหมือนกัน
  const sets = async () => { const p = await open(), bad = await g(p, () => { const G = window.Game, R = G.rounds, out = []; [1, 2, 3, 4, 5].forEach((z) => {
    const id = 's6z' + z, st = G.stage.start('s6', z, true, 'main'), seen = {}; R.SETS.forEach((s) => { st.set = s; for (let n = 0; n < st.plan.count; n++) {
      const k = JSON.stringify(st.plan.make(n, R.rng(id, s, n)).list.map((t) => [t.x, t.y, t.need])); if (k in seen && seen[k] !== s)
        out.push(`${id} ชุด ${seen[k]} กับ ${s} มีฉากเหมือนกัน`); seen[k] = s; } }); }); G.stage.now = null; return out; });
    need(!bad.length, bad.join(' ')); await end(p); };
  await Promise.all([sets(), box(), storm(), sort(), mate(), walk(), clone(), desk()]);
};
