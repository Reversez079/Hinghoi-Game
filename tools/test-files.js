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
  // ดาวขึ้นเมื่อพิมพ์ตรงทุกตัว ชื่อครบแล้วบันทึก และเปลี่ยนชื่อครบแล้วกด Enter เท่านั้น
  const naming = async () => { const p = await start('s6z6'), at = (id) => p.locator(`#desk [data-id="${id}"]`), n = () => g(p, () => window.Game.stage.now.n),
      type = async (t) => { await p.keyboard.type(t); await p.waitForTimeout(120); },
        tip = () => p.locator('.dtip:not([hidden])').textContent().catch(() => ''),
      on = async (k) => { await until(p, (i) => window.Game.stage.now.n === i && window.Game.stage.now.phase === 'play', k); };
    const [word, name, next] = await g(p, () => window.Game.text.desk.save.jobs[window.Game.stage.now.set % 6]), star = () => g(p,
      () => window.Game.stage.now.phase);
    await at('note').click(); await at('paper').click(); await type(word.slice(0, -1) + 'ก'); need(await star() === 'play' && /Backspace/.test(await tip()),
      'พิมพ์ผิดตัวต้องยังไม่ได้ดาวและบอกให้ลบ'); await p.keyboard.press('Backspace'); await type('');
        need(await star() === 'play', 'พิมพ์ไม่ครบต้องยังไม่ได้ดาว');
    await type(word.slice(-1)); await on(1); await p.keyboard.press('Control+s'); await type(name.slice(0, -1)); await p.keyboard.press('Enter');
    need(await n() === 1 && /ยังไม่ครบ/.test(await p.locator('#desk .why').textContent()), 'ชื่อไม่ครบต้องบันทึกไม่ได้และบอกเหตุผล');
    await p.keyboard.press('Control+a'); await type(name); need(await n() === 1 && await star() === 'play', 'ชื่อครบแต่ยังไม่กดบันทึก ต้องยังไม่ได้ดาว');
    await p.keyboard.press('Enter'); await on(2); await at('x:note').click(); await on(3); await at(name).dblclick(); await at('x:note').click(); await on(4);
    await at(name).click({ button: 'right' }); await at('menu:name').click(); await type(next.slice(0, -1)); await p.keyboard.press('Enter');
      await p.waitForTimeout(200);
    need(await n() === 4 && /ยังไม่ครบ/.test(await tip()), 'เปลี่ยนชื่อไม่ครบต้องยังไม่ผ่าน ' + await tip()); await type(next.slice(-1));
    need(await star() === 'play', 'ยังไม่กด Enter ต้องยังไม่ได้ดาว'); await p.keyboard.press('Enter'); await on(5); need(await at(next).count() === 1,
      'ไฟล์ต้องมีชื่อใหม่'); await end(p); };
  // ---- วิธีเล่นซ้ำ
  const key = (p, k) => p.keyboard.press(k), kit = (p) => g(p, () => { const st = window.Game.stage.now, k = { ...st.kit }; delete k.all; return { ...k,
    next: st.next, need:
    st.targets.map((t) => t.need), xy: st.targets.map((t) => ({ x: t.x, y: t.y })), sel: undefined }; });
  // ใบสั่ง: สองคนต้องเปิดใบสั่งก่อน รูปที่ไม่อยู่ในใบสั่งแปะไม่ได้
  const bill = async () => { const p = await start('s6z1-order-2p'), k = await kit(p), at = (w) => { const i = k.tray.indexOf(w); return { x: [842, 968][i % 2],
    y: 186 + (i >> 1) * 106 }; }, to = { x: 576, y: 262 }, got = async () => (await kit(p)).got.length; await drag(p, at(k.pair[0]), to); let s = await now(p);
  need(!await got() && !s.miss, 'ใบสั่งยังปิด ต้องแปะไม่ได้และไม่นับว่าพลาด'); await key(p, 'Space'); await drag(p,
    at(k.tray.find((w) => !k.pair.includes(w))), to);
  s = await now(p); need(!await got() && s.miss === 1, 'รูปนอกใบสั่งต้องไม่ติด ' + say(s)); await drag(p, at(k.pair[1]), to); await drag(p, at(k.pair[0]), to);
  need(await got() === 2, 'แปะรูปไหนก่อนก็ได้'); await key(p, 'Enter'); s = await now(p); need(s.miss === 1 && !s.hits,
    'พิมพ์ไม่ครบต้องบันทึกไม่ได้ ' + say(s));
  await play(p, () => window.Game.stage.now.n === 1, 'พิมพ์ครบแล้วต้องบันทึกได้'); await end(p); };
  // คิดเอง: กล่องที่ทายต้องเป็นชื่อที่เด็กตั้ง เปิดผิดกล่องแล้วยังทายใหม่ได้
  const own = async () => { const p = await start('s6z1-make'); await play(p, () => window.Game.stage.now.n === 3, 'เก็บสามกล่องแล้วต้องได้ทาย');
    await until(p, () => window.Game.stage.now.targets[0].show >= 1); const k = await kit(p), names = await g(p,
      () => window.Game.stage.now.saved.map((b) => b.name));
  need(new Set(names).size === 3, 'ต้องจำชื่อที่ตั้งครบสามกล่อง ' + say(names)); await DO.click(p, k.xy[1]); let s = await now(p);
    need(s.miss > 0 && s.memo.includes(names[k.need[1]]),
    'เปิดผิดกล่องต้องบอกชื่อ ' + say(s)); await play(p, () => window.Game.stage.now.phase === 'end', 'ทายครบต้องจบ'); await end(p); };
  // เมฆ: บันทึกใบไกลก่อน ใบใกล้หาย วาดคืนแล้วเล่นต่อได้  สองคนต้องเป่าเมฆก่อนทำต่อ
  const drift = async () => { const p = await start('s6z2-move', 1), k = await kit(p), late = k.boxes.filter((b) => !b.safe); await DO.click(p,
    { x: late[1].x, y: 436 });
    await DO.click(p, { x: 590, y: 566 }); await until(p, () => window.Game.stage.now.kit.boxes.some((b) => b.gone)); const s = await now(p);
      need(s.gone === 1 && s.miss === 1,
      'ใบที่เมฆใกล้ต้องหาย ' + say(s)); await play(p, () => window.Game.stage.now.n === 2, 'วาดคืนแล้วต้องเล่นต่อได้'); await end(p); };
  const blow = async () => { const p = await start('s6z2-move-2p'), k = await kit(p), [a, b] = k.boxes.filter((q) => !q.safe), save = { x: 590, y: 566 },
    left = async () => (await kit(p)).boxes.filter((q) => !q.safe).length; await DO.click(p, { x: a.x, y: 436 }); await DO.click(p, save); await DO.click(p,
      { x: b.x, y: 436 });
  await DO.click(p, save); need(await left() === 1 && !(await now(p)).miss, 'เพื่อนยังไม่เป่าเมฆ ต้องบันทึกใบต่อไปไม่ได้'); await play(p,
    () => window.Game.stage.now.n === 1,
    'เป่าแล้วต้องเล่นต่อได้'); await end(p); };
  // จำ: ระหว่างดูคลิกไม่ได้ผล คลิกใบที่บันทึกแล้วนับว่าพลาด กดดูอีกทีได้  สองคน แถวล่างเป็นของคนแป้น
  const recall = async () => { const p = await start('s6z2-memo-2p', 1), ask = () => until(p, () => window.Game.stage.now.kit.look <= 0), k = await kit(p),
    top = k.boxes.filter((b) => !b.low),
    low = k.boxes.filter((b) => b.low); await DO.click(p, top.find((b) => b.safe)); need(!(await now(p)).miss, 'ช่วงดูคลิกแล้วต้องไม่นับว่าพลาด'); await ask();
  await DO.click(p, top.find((b) => b.safe)); let s = await now(p); need(s.miss === 1, 'คลิกใบที่บันทึกแล้วต้องพลาด ' + say(s)); await DO.click(p,
    low.find((b) => !b.safe));
  need(!(await kit(p)).boxes.some((b) => b.found), 'แถวล่างเมาส์ต้องทำแทนไม่ได้'); await DO.click(p, { x: 590, y: 552 }); need((await kit(p)).look > 0,
    'ดูอีกทีต้องได้'); await ask();
  await key(p, String(low.find((b) => !b.safe).no)); need((await kit(p)).boxes.filter((b) => b.found).length === 1, 'กดเลขต้องเลือกแถวล่างได้'); await play(p,
    () => window.Game.stage.now.n === 2, 'จำแล้วต้องเล่นต่อได้'); await end(p); };
  // เพื่อนออกกลางเกมตอนใบสั่งยังปิด หรือตอนรอเป่าเมฆ คนที่เหลือต้องเล่นต่อได้
  const left = async () => { for (const h of ['s6z1-order-2p', 's6z3-order-2p', 's6z2-move-2p']) { const p = await start(h); if (/move/.test(h)) await play(p,
    () => window.Game.stage.now.kit.gust, 'เมฆต้องรอเป่า'); await g(p, () => window.Game.players.set(1)); await play(p, () => window.Game.stage.now.n === 1,
    h + ' เพื่อนออกแล้วต้องเล่นต่อได้'); await end(p); } };
  const serve = async () => { const p = await start('s6z3-order'), k = await kit(p), y = (f) => 204 + k.folds.indexOf(f) * 132,
    box = (i) => ({ x: 486 + (i % 2) * 200, y: 246 + (i >> 1) * 190 }),
    mate = { x: 990, y: 520 }, i = k.stock[k.ins].indexOf(k.want); await DO.click(p, { x: 262, y: y(k.ins) }); await drag(p, box((i + 1) % 4), mate);
      let s = await now(p);
  need(s.miss === 1 && !s.hits && s.memo, 'หยิบผิดกล่องต้องบอกชื่อ ' + say(s)); await drag(p, box(i), { x: 620, y: 340 }); s = await now(p);
    need(s.miss === 1 && !s.hits,
    'ปล่อยกลางทางไม่นับว่าพลาด'); await drag(p, box(i), mate); s = await now(p); need(s.hits === 1, 'หยิบถูกต้องได้ ' + say(s)); await end(p); };
  // เก็บแฟ้มเดียวกันทุกใบก็ได้ เปิดผิดแฟ้มบอกของข้างใน  สองคนผลัดกันคนละใบ
  const stash = async () => { const p = await start('s6z3-memo-2p'), top = { x: 640, y: 226 }, one = { x: 412, y: 446 }, at = async () => (await kit(p)).at;
    await drag(p, top, one);
    await drag(p, top, one); need(await at() === 1, 'ตาของคนแป้น เมาส์ต้องเก็บแทนไม่ได้'); await key(p, '1'); await key(p, '1'); need(await at() === 2,
      'ตาของเมาส์ แป้นต้องเก็บแทนไม่ได้');
    await drag(p, top, one); await DO.dblclick(p, { x: 868, y: 446 }); let s = await now(p); need(s.miss === 1 && s.memo,
      'เปิดผิดแฟ้มต้องบอกของข้างใน ' + say(s)); await DO.dblclick(p, one);
    s = await now(p); need(s.hits === 1, 'แฟ้มที่เก็บเองต้องถูก ' + say(s)); await play(p, () => window.Game.stage.now.n === 1, 'ต้องเล่นต่อได้');
      await end(p); };
  const grope = async () => { const p = await start('s6z4-dark-2p'), k = await kit(p), i = k.rows[0].indexOf(k.path[0]),
    cell = (j) => ({ x: 380 + (j % 3) * 260, y: 304 + (j > 2 ? 170 : 0) }),
    lamp = () => g(p, () => window.Game.stage.now.lamp), l = await lamp(); await DO.dblclick(p, cell(i)); let s = await now(p);
      need(!(await kit(p)).at && !s.miss,
      'ไฟยังไม่ส่อง ต้องเปิดไม่ได้และไม่นับว่าพลาด'); await DO.dblclick(p, cell(l)); s = await now(p); need(s.miss === 1 && s.memo,
        'เปิดผิดแฟ้มต้องบอกชื่อ ' + say(s)); await play(p,
      () => window.Game.stage.now.n === 1, 'ส่องแล้วต้องเดินต่อได้'); await end(p); };
  // ซ่อนแฟ้มไหนก็ได้ เรียงที่อยู่ผิดลำดับต้องไม่ติด
  const hide = async () => { const p = await start('s6z4-make'), out = { x: 870, y: 206 }, home = { x: 640, y: 552 }; await drag(p, home, { x: 755, y: 372 });
    let k = await kit(p);
    need(k.mode === 'hide' && !(await now(p)).miss, 'ยังไม่เปิดแฟ้ม ต้องซ่อนไม่ได้'); await DO.dblclick(p, out); await drag(p, home, { x: 755, y: 372 });
      k = await kit(p);
    need(k.mode === 'tell' && k.path[0] === k.outs[2], 'ต้องซ่อนในแฟ้มที่เลือกเอง ' + say(k.path));
      const card = (w) => ({ x: 640 + (k.cards.indexOf(w) - 2) * 162, y: 262 });
    await DO.click(p, card(k.path[1])); const s = await now(p); need(s.miss === 1 && !(await kit(p)).got, 'เริ่มจากแฟ้มในต้องไม่ติด ' + say(s));
      for (const w of k.path) await DO.click(p, card(w));
    await until(p, () => window.Game.stage.now.hits === 1); await end(p); };
  const tiles = async () => { const p = await start('s6z5-pic', 1), k = await kit(p), t = k.xy[0], other = k.seeds.find((q) => q.k !== k.need[0]),
    same = k.seeds.filter((q) => q.k === k.need[0]);
    await DO.click(p, other); await key(p, 'Control+c'); await DO.click(p, t); await key(p, 'Control+v'); let s = await now(p); need(s.miss === 1 && !s.hits,
      'ปูผิดแผ่นต้องพลาด ' + say(s));
    await key(p, 'Control+z'); await DO.click(p, same[same.length - 1]); await key(p, 'Control+c'); await DO.click(p, t); await key(p, 'Control+v');
      s = await now(p); need(s.hits === 1,
      'แผ่นลายเดียวกันแผ่นไหนก็ต้องใช้ได้ ' + say(s)); await play(p, () => window.Game.stage.now.phase === 'end', 'ต้องปูจนจบได้'); await end(p); };
  const garden = async () => { const p = await start('s6z5-make'), num = async () => (await kit(p)).items.length, put = async (x, y) => { await DO.click(p,
    { x, y }); await key(p, 'Control+v'); };
    await put(500, 400); need(!await num() && (await now(p)).miss === 1, 'ยังไม่คัดลอกต้องวางไม่ได้'); await DO.click(p, { x: 534, y: 168 }); await key(p,
      'Control+c'); await put(420, 400); await put(520, 400);
    await key(p, 'Control+v'); need(await num() === 2, 'วางซ้อนที่เดิมต้องไม่ได้'); await key(p, 'Control+z'); need(await num() === 1,
      'ย้อนกลับต้องหายไปหนึ่งชิ้น');
    await DO.click(p, { x: 570, y: 578 }); need((await now(p)).phase === 'play', 'ยังวางไม่ครบต้องยังไม่จบ'); await play(p,
      () => window.Game.stage.now.phase === 'end', 'วางครบแล้วกดเสร็จต้องจบ'); await end(p); };
  // โจทย์แจกสุ่มจาก 12 ชุด ทุกชุดของทุกโซนต้องไม่มีฉากที่เหมือนกัน
  const sets = async () => { const p = await open(), bad = await g(p, () => { const G = window.Game, R = G.rounds, out = []; [1, 2, 3, 4,
    5].forEach((z) => Object.keys(
      G.stage.zone('s6', z).ways).forEach((w) => { const id = 's6z' + z + (w === 'main' ? '' : '-' + w), st = G.stage.start('s6', z, true, w), seen = {};
        R.SETS.forEach((s) => { st.set = s; for (let n = 0; n < st.plan.count; n++) {
      const made = st.plan.make(n, R.rng(id, s, n)); if (made.kit.rule === 'guess') continue; // ถามจากชื่อที่เด็กตั้งเอง
        const k = JSON.stringify(made.list.map((t) => [t.x, t.y, t.need]).concat(made.kit.hue)); if (k in seen && seen[k] !== s)
        out.push(`${id} ชุด ${seen[k]} กับ ${s} มีฉากเหมือนกัน`); seen[k] = s; } }); })); G.stage.now = null; return out; });
    need(!bad.length, bad.join(' ')); await end(p); };  await Promise.all([sets(), box(), storm(), sort(), mate(), walk(), clone(), desk(), naming()]);
  await Promise.all([bill(), own(), drift(), blow(), recall(), serve(), left()]);
  await Promise.all([stash(), grope(), hide(), tiles(), garden()]);
};
