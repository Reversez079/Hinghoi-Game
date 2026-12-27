// ท่าลากของด่าน 3 เมื่อเด็กทำพลาด (ชุด drag ใน tools/test.js) ทางที่ถูกบอตปกติตรวจแล้ว
module.exports = async ({ open, onPage, until, clean, need, DO }) => {
  const start = async (hash, n) => { const p = await open({ speed: 1 }); await p.evaluate(([h, k]) => { const G = window.Game;
    if (k) G.save.at(h.replace('-2p', ''), k); window.location.hash = '#' + h; }, [hash, n]); await onPage(p, 'play');
  await until(p, () => window.Game.scene.open > 0.97 && window.Game.stage.now.phase === 'play' && (!window.Game.stage.now.desk
    || window.Game.desktop.full())); await p.mouse.move(640, 660); await p.waitForTimeout(400); return p; };
  const g = (p, fn, a) => p.evaluate(fn, a), end = async (p) => { clean(p); await p.context().close(); };
  const now = (p) => g(p, () => { const s = window.Game.stage.now, i = s.next, t = s.targets[i] || {}; return { i, x: t.x, y: t.y, need: t.need, hits: s.hits,
    miss: window.Game.hint.state().miss, held: !!s.held, d: s.cart && s.cart.d, body: s.act.body && s.act.body(s) }; });
  const calm = (p) => until(p, () => { const s = window.Game.stage.now; return s.targets.every((t) => t.show === 1) && (!s.cart || !s.cart.to
    || Math.abs(s.cart.x - s.cart.to) < 1); });
  // วางผิดตะกร้า ผลไม้ยังติดปลายไม้ คลิกผลอื่นเปลี่ยนผลที่ถือ กดค้างลากมาวางเลยก็ได้
  const carry = async () => { const p = await start('s3z1', 2); await calm(p); let s = await now(p); await DO.click(p, s);
      need((await now(p)).held, 'คลิกแล้วต้องหยิบ');
    const bin = (ok) => g(p, (k) => { const w = window.Game.stage.now, b = w.kit.bins.find((o) => (o.need === w.held.need) === k);
      return { x: b.px, y: b.y }; }, ok);
    await DO.click(p, await bin(false)); s = await now(p); need(s.held && s.miss === 1 && !s.hits, 'วางผิดต้องยังถืออยู่ ' + JSON.stringify(s));
    const o = await g(p, () => { const w = window.Game.stage.now, t = w.targets.find((e) => e !== w.held);
      return { x: t.x, y: t.y, i: w.targets.indexOf(t) }; });
    await DO.click(p, o); s = await now(p); need(s.held && s.i === o.i && s.miss === 1, 'คลิกผลอื่นต้องเปลี่ยนไปถือผลนั้น'); await DO.click(p, await bin(true));
    s = await now(p); need(s.hits === 1 && !s.held, 'วางถูกต้องนับ'); await DO.move(p, s); await p.mouse.down(); await DO.move(p, await bin(true));
    await p.mouse.up(); need((await now(p)).hits === 2, 'กดค้างลากมาวางก็ต้องได้'); await end(p); };
  // ปล่อยกลางทางของค้างตรงนั้น คลิกเฉย ๆ ไม่ติดมือ พักหรือปล่อยนอกหน้าต่างไม่ค้าง
  const drag = async () => { const p = await start('s3z2', 1); await calm(p); let s = await now(p); await DO.click(p, s); let t = await now(p);
    need(!t.held && t.miss === 1 && Math.hypot(t.x - s.x, t.y - s.y) < 2, 'คลิกเฉย ๆ ของต้องอยู่ที่เดิม'); const to = { x: 640, y: 170 };
    const at = (i) => g(p, (k) => { const e = window.Game.stage.now.targets[k]; return { x: e.x, y: e.y }; }, i); await DO.move(p, s); await p.mouse.down();
    await DO.move(p, to); await p.mouse.up(); t = await at(s.i);
      need(Math.hypot(t.x - to.x, t.y - to.y) < 14 && !(await now(p)).hits, 'ปล่อยกลางทางต้องค้างตรงนั้น');
    await DO.move(p, t); await p.mouse.down(); await DO.move(p, { x: 500, y: 200 }); await p.keyboard.press('Escape');
      await onPage(p, 'pause', 4000).catch(() => 0);
    await p.mouse.up(); await p.keyboard.press('Escape'); await until(p, () => window.Game.app.page === 'play' && !window.Game.stage.now.held).catch(() =>
      need(false, 'พักตอนถืออยู่ กลับมาแล้วต้องไม่ค้าง'));
    t = await at(s.i); await DO.move(p, t); await p.mouse.down(); await p.mouse.move(-60, 300, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(80);
    t = await at(s.i); need(!(await now(p)).held && t.x >= 190, 'ปล่อยนอกหน้าต่าง ของต้องยังอยู่บนเวที ' + JSON.stringify(t));
    for (let i = 0; i < 12 && (await now(p)).hits < 3; i++) for (const a of await g(p, () => window.Game.stage.now.bot()) || []) await DO[a.do](p, a);
    need((await now(p)).hits === 3, 'หลังจากนั้นต้องเล่นต่อได้'); await end(p); };
  // ออกนอกทางรถหยุด กลับมาแล้วไปต่อ ลากลัดไปปลายทางเลยไม่ได้
  const road = async () => { const p = await start('s3z3', 1); await calm(p); let s = await now(p); await DO.move(p, s.body); await p.mouse.down();
    await DO.move(p, { x: s.body.x + 30, y: s.body.y - 190 }); await until(p, () => window.Game.hint.state().miss === 1).catch(() => need(false,
      'ออกนอกทางต้องนับว่าพลาดหนึ่งครั้ง')); let t = await now(p); need(t.d < 90 && t.held, 'ออกนอกทางรถต้องหยุดรอ ' + t.d);
    await p.mouse.move(980, 380, { steps: 20 }); await p.mouse.move(850, 520, { steps: 4 }); t = await now(p); need(t.d < 90 && !t.hits, 'ลากลัดต้องไม่ได้');
    await p.mouse.up(); const b = (await g(p, () => window.Game.stage.now.bot()))[0]; await DO.drag(p, b);
      await until(p, () => window.Game.stage.now.hits === 1)
      .catch(() => need(false, 'กลับมาที่รถแล้วต้องไปต่อได้')); await end(p); };
  // กดครั้งเดียวไม่ปล่อย: จับหลังคาหรือล้อแล้วชี้กลางถนนก็ไปได้ มือหลุดทางแล้วกลับเข้าทางข้างหน้า รถวิ่งไปหาเอง
  const hold = async (grab, end, off) => { const p = await start('s3z3', 4); await calm(p); const k = await g(p, () => window.Game.stage.now.kit.road),
    n = k.length;
    await p.mouse.move(k[0][0], k[0][1] + grab); await p.mouse.down(); for (let i = 2; i < n + 2; i += 2) { const q = k[Math.min(n - 1, i)], u = Math.min(1,
      i / 14),
      skip = off && i > n * 0.3 && i < n * 0.55; await p.mouse.move(q[0], skip ? (q[1] > 520 ? 330 : 640) : q[1] + grab + (end - grab) * u);
      await p.waitForTimeout(12); } await until(p, () => window.Game.stage.now.phase !== 'play', 0, 4000).catch(() => 0); const s = await now(p);
    need(s.hits === 3, `กดครั้งเดียว จับ ${grab} ชี้ ${end} หลุดทาง ${!!off} ต้องถึงตลาด ` + JSON.stringify(s)); await p.mouse.up(); clean(p);
      await p.context().close(); };
  // สองคน: ไม้กั้นยังปิด มือล่วงหน้าไปไกลแล้ว เพื่อนยกเมื่อไรรถต้องวิ่งตามไป
  const gate = async () => { const p = await start('s3z3-2p', 2); await calm(p); const k = await g(p, () => ({ r: window.Game.stage.now.kit.road,
    d: window.Game.stage.now.targets[1].d })); await p.mouse.move(k.r[0][0], k.r[0][1] - 40); await p.mouse.down(); for (let i = 2; i < k.d / 6 - 6; i += 2) {
      await p.mouse.move(k.r[i][0], k.r[i][1] - 20); await p.waitForTimeout(12); } let s = await now(p); need(!s.hits && s.held, 'ไม้กั้นปิดรถต้องรอ '
      + JSON.stringify(s)); await p.keyboard.down('Space'); await until(p, (d) => window.Game.stage.now.cart.d > d, k.d - 80).catch(() => need(false,
      'เพื่อนยกไม้กั้นแล้วรถต้องวิ่งตามมือเอง')); await p.keyboard.up('Space'); await p.mouse.up(); await end(p); };
  // สองคน: คนเมาส์คนเดียวทำไม่ได้ และไม่นับว่าพลาด เพื่อนลุกไปแล้วเล่นต่อคนเดียวได้
  const both = async (z, n) => { const p = await start(z + '-2p', n); await calm(p); for (let i = 0; i < 3; i++) { const a = await g(p, () => {
    const s = window.Game.stage.now; return s.act.bot(s, s.targets[s.next]); }); for (const e of a || []) await DO[e.do](p, e); await p.waitForTimeout(150); }
  let s = await now(p); need(!s.hits && s.miss < 2, `${z} คนเมาส์คนเดียวต้องทำไม่ได้ ` + JSON.stringify(s)); await g(p, () => window.Game.players.set(1));
  for (let i = 0; i < 30 && !(await now(p)).hits; i++) { for (const e of await g(p, () => window.Game.stage.now.bot()) || []) await DO[e.do](p, e);
    await p.waitForTimeout(80); } s = await now(p); need(s.hits >= 1, z + ' เพื่อนไปแล้วต้องเล่นต่อได้'); await end(p); };
  // จอจริง: คลิกเฉย ๆ ผิดแฟ้ม ปล่อยที่ว่าง แล้วจึงถูก / คลุมผิดบรรทัดหน้าต่างไม่ปิด
  const desk = async () => { const p = await start('s3z4'), at = (id) => g(p, (k) => window.Game.desktop.at(k), id); const t = await g(p, () => {
    const s = window.Game.stage.now, e = s.targets[0]; return { id: e.at, to: e.to(), bad: [...document.querySelectorAll('#desk .dicon[data-art=folder]')]
      .map((b) => b.dataset.id).find((n) => n !== e.to()) }; }), miss = () => g(p, () => window.Game.hint.state().miss), a = await at(t.id);
  const pull = async (from, to) => DO.drag(p, { ...from, to: [[to.x, to.y]] }); await DO.click(p, a); need(await miss() === 1, 'คลิกเฉย ๆ ต้องได้คำใบ้');
  await pull(a, await at(t.bad)); let b = await at(t.id); need(b && Math.abs(b.x - a.x) < 2 && await miss() === 2, 'ผิดแฟ้มต้องกลับที่เดิม');
  await pull(a, { x: 760, y: 420 }); b = await at(t.id); need(Math.hypot(b.x - 760, b.y - 420) < 20, 'ปล่อยที่ว่างต้องค้างตรงนั้น ' + JSON.stringify(b));
  await pull(b, await at(t.to)); need(!await at(t.id) && await g(p, () => window.Game.stage.now.hits === 1), 'ลากใส่แฟ้มต้องสำเร็จ'); await end(p);
  const q = await start('s3z4', 3); await DO.dblclick(q, await g(q, () => window.Game.desktop.at(window.Game.stage.now.targets[3].now())));
  const w = await g(q, () => { const D = window.Game.desktop, k = window.Game.stage.now.targets[3].at;
    return Object.values(D.notes)[0].filter((x) => x !== k).map(D.at)[0]; });
  for (let i = 0; i < 2; i++) await DO.drag(q, { x: w.x - w.r + 1, y: w.y, to: [[w.x + w.r + 3, w.y]] }); await until(q, () =>
    window.Game.hint.state().miss === 2); need(await q.locator('#desk .win').count() === 1, 'คลุมผิดหน้าต่างต้องยังเปิด'); await DO.drag(q, (await g(q, () =>
    window.Game.stage.now.bot()))[0]); await until(q, () => window.Game.stage.now.hits === 1).catch(() => need(false, 'คลุมถูกต้องผ่าน')); await end(q); };
  const run = (name, f) => f().catch((e) => { throw new Error(`${name}: ${e.message}`); }); // บอกว่าพังที่ท่อนไหน
  await Promise.all(Object.entries({ carry, drag, road, desk }).map(([k, f]) => run(k, f)));
  await Promise.all([run('จับหลังคา', () => hold(-70, 0)), run('จับล้อ', () => hold(0, -50)), run('หลุดทาง', () => hold(-40, -40, true)), run('gate', gate)]);
  await Promise.all(['s3z1', 's3z2', 's3z3'].map((z) => run(z + '-2p', () => both(z, 2))));
};
