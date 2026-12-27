// วิธีเล่นซ้ำของด่าน 3 เมื่อเด็กทำพลาดหรือหยุดกลางทาง (ชุด more ใน tools/test.js) ทางที่ถูกบอตปกติตรวจแล้ว
module.exports = async ({ open, onPage, until, clean, need, DO }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), end = async (p) => { clean(p); await p.context().close(); };
  const start = async (hash, n) => { const p = await open({ speed: 1 }); await g(p, ([h, k]) => { const G = window.Game; if (k) G.save.at(h.replace('-2p',
    ''), k);
    window.location.hash = '#' + h; }, [hash, n]); await onPage(p, 'play'); await until(p, () => { const s = window.Game.stage.now;
      return window.Game.scene.open > 0.97 && s.phase === 'play' && s.targets.every((t) => t.show === 1); }); return p; };
  const now = (p) => g(p, () => { const s = window.Game.stage.now; return { hits: s.hits, miss: window.Game.hint.state().miss, held: !!s.held, next: s.next,
    n: s.n,
    phase: s.phase, at: s.targets.map((t) => ({ x: t.x, y: t.y, need: t.need, done: !!t.done, k: t.k })), order: s.order }; });
  const steps = async (p, stop, n = 200) => { for (let i = 0; i < n && !await g(p, stop); i++) { for (const a of await g(p,
    () => window.Game.stage.now.bot()) || [])
    await DO[a.do](p, a); await p.waitForTimeout(40); } };
  // ผลที่ไม่ได้สั่งกลับขึ้นต้น ผลชนิดเดียวกับที่สั่งใช้ผลไหนก็ได้
  const order = async () => { const p = await start('s3z1-order', 1), bin = await g(p, () => window.Game.stage.now.kit.bins[0]),
    put = async (t) => { await DO.click(p, t);
    await DO.click(p, bin); }; let s = await now(p); const want = s.order.map((i) => s.at[i].need), free = s.at.map((t, i) => ({ ...t, i }))
      .filter((t) => !s.order.includes(t.i)), count = (k) => want.filter((x) => x === k).length, twin = free.find((t) => count(t.need));
    if (twin) { await put(twin); s = await now(p); need(s.hits === 1 && !s.miss, 'ผลชนิดเดียวกันต้องใช้แทนกันได้'); }
    const kind = twin ? twin.need : want[0], same = () => s.at.map((t, i) => ({ ...t, i })).filter((t) => t.need === kind && !t.done);
    for (let i = twin ? 1 : 0; i < count(kind) && same().length; i++) { await put(same()[0]); s = await now(p); }
    const extra = same()[0] || free.find((t) => !count(t.need)), was = s.hits; if (extra) { await put(extra); s = await now(p);
      need(s.hits === was && s.miss === 1 && !s.held && s.order.includes(s.next), 'เกินใบสั่งต้องกลับขึ้นต้น ' + JSON.stringify(s)); }
    await steps(p, () => window.Game.stage.now.n > 1); need((await now(p)).n > 1, 'หลังจากนั้นต้องเล่นต่อได้'); await end(p); };
  // สองคน: ใส่ครบแล้วรอคนแป้นกดส่ง เพื่อนลุกไปก่อนก็จบเอง
  const ship = async () => { const p = await start('s3z2-order-2p', 1); await steps(p, () => window.Game.stage.now.next < 0); await p.waitForTimeout(300);
    let s = await now(p);
    need(s.phase === 'play' && s.next < 0, 'ครบแล้วต้องรอกดส่ง'); await DO.click(p, { x: 640, y: 300 }); await p.keyboard.press('Space');
    need((await now(p)).phase === 'clear', 'กด Space ต้องส่ง'); await until(p, () => window.Game.stage.now.n === 2); await steps(p,
      () => window.Game.stage.now.next < 0);
    await g(p, () => window.Game.players.set(1)); await until(p, () => window.Game.stage.now.phase !== 'play'); await end(p); };
  // วางผิดใบยังถืออยู่ ดูอีกทีแล้วของเดิมอยู่ครบ ตาคนแป้นคนเมาส์หยิบไม่ได้
  const memo = async () => { const p = await start('s3z1-memo-2p', 1); let s = await now(p); const t = s.at[0], bins = await g(p, () =>
    window.Game.stage.now.kit.bins.map((b) => ({ x: b.x, y: b.y, need: b.need }))); await DO.click(p, t); await DO.click(p,
      bins.find((b) => b.need !== t.need));
  s = await now(p); need(s.held && s.miss === 1 && !s.hits, 'วางผิดใบต้องยังถืออยู่'); await p.click('.low .btn');
  need((await now(p)).phase === 'show', 'กดดูอีกทีต้องได้ดู'); await until(p, () => window.Game.stage.now.phase === 'play'); s = await now(p);
  need(s.held, 'ดูแล้วของที่ถือต้องอยู่'); await DO.click(p, bins.find((b) => b.need === t.need)); need((await now(p)).hits === 1, 'วางถูกใบต้องนับ');
  await until(p, () => window.Game.stage.now.turn()); s = await now(p); await DO.click(p, s.at.find((e, i) => !e.done && i !== s.next));
  need(!(await now(p)).held, 'ตาคนแป้น คนเมาส์ต้องรอ'); await steps(p, () => window.Game.stage.now.hits === 2); await end(p); };
  // วางบนพื้นได้ไม่นับพลาด ผิดช่องกลับที่เดิม คลิกเฉย ๆ ได้คำใบ้  สองคนหมุนผิดทางก็วนกลับมาตรงได้
  const jig = async () => { const p = await start('s3z2-pic', 1), hole = (k) => g(p, (i) => { const s = window.Game.stage.now; return s.act.hole(s.kit, i);
    }, k);
    let s = await now(p); const t = s.at[0]; await DO.drag(p, { ...t, to: [[640, 560]] }); s = await now(p); need(!s.miss && !s.held
      && Math.abs(s.at[0].x - 640) < 14,
      'วางพักบนพื้นต้องได้'); const h = await hole((t.k + 1) % 6); await DO.drag(p, { ...s.at[0], to: [[h.x, h.y]] }); s = await now(p);
    need(s.miss === 1 && Math.abs(s.at[0].x - t.x) < 2 && !s.hits, 'ผิดช่องต้องกลับที่เดิม'); const q = await hole(t.k); await DO.drag(p, { ...s.at[0],
      to: [[q.x, q.y]] });
    need((await now(p)).hits === 1, 'ตรงช่องต้องติด'); await end(p); const w = await start('s3z2-pic-2p', 1); s = await now(w); const a = s.at[0];
    const b = await g(w, (i) => { const e = window.Game.stage.now; return e.act.hole(e.kit, i); }, a.k); await DO.drag(w, { ...a, to: [[b.x, b.y]] });
      s = await now(w);
    need(!s.hits && !s.miss, 'ชิ้นเอียงต้องรอเพื่อนหมุน'); for (let i = 0; i < 4 && !(await now(w)).hits; i++) { await w.keyboard.press('ArrowLeft');
      await w.waitForTimeout(80); } need((await now(w)).hits === 1, 'หมุนตรงแล้วต้องติดเอง'); await end(w); };
  // ปล่อยเมาส์ตอนเป็ดข้าม เป็ดหยุด กดค้างใหม่เป็ดเดินต่อ แล้วรถผ่านได้โดยไม่ต้องขยับเมาส์
  const ducks = async () => { const p = await start('s3z3-move', 1), walk = () => g(p, () => window.Game.stage.now.targets[0].walk); const a = (await g(p, () =>
    window.Game.stage.now.bot()))[0]; await DO.drag(p, { ...a, ms: 700 }); const u = await walk(); need(u > 0.1 && u < 0.9, 'กดค้างรออยู่เป็ดต้องเดิน ' + u);
  await p.waitForTimeout(500); need(await walk() === u && !(await now(p)).hits, 'ปล่อยแล้วเป็ดต้องหยุดและรถยังไม่ผ่าน'); const b = await g(p, () =>
    window.Game.stage.now.act.body(window.Game.stage.now)); await DO.move(p, b); await p.mouse.down(); await until(p,
      () => window.Game.stage.now.hits === 1, 0, 9000)
    .catch(() => need(false, 'กดค้างรอจนเป็ดพ้นต้องผ่าน')); await p.mouse.up(); await end(p); };
  // วาดทาง: เริ่มกลางสนามไม่ได้ ปล่อยแล้วต่อจากปลายได้ วาดใหม่ล้างหมด รถไปถึงตลาดด้วยทางคดเคี้ยว
  const sketch = async () => { const p = await start('s3z3-make', 1), k = () => g(p, () => { const q = window.Game.stage.now.kit, e = q.road[q.road.length - 1];
    return { n: q.road.length, x: e[0], y: e[1], full: q.full, goal: q.goal }; }); await DO.drag(p, { x: 640, y: 560, to: [[700, 500]] });
      need((await k()).n === 1,
    'เริ่มกลางสนามต้องไม่ได้'); let s = await k(); await DO.drag(p, { x: s.x, y: s.y, to: [[420, 470], [520, 580]] }); const u = await k(); need(u.n > 25
      && !u.full,
    'ต้องได้ทางครึ่งเดียว ' + u.n); await p.click('.low .btn'); need((await k()).n === 1, 'วาดใหม่ต้องว่าง'); s = await k();
  await DO.drag(p, { x: s.x, y: s.y, to: [[400, 480], [500, 580]] }); s = await k(); await DO.drag(p, { x: s.x, y: s.y, to: [[600, 470], [700, 580], s.goal] });
  need((await k()).full, 'ต่อจากปลายจนถึงตลาดต้องเสร็จ'); await steps(p, () => window.Game.stage.now.phase !== 'play'); need((await now(p)).phase !== 'play',
    'รถต้องไปถึงตลาด'); await end(p); };
  const run = (name, f) => f().catch((e) => { throw new Error(`${name}: ${e.message}`); }), all = Object.entries({ order, ship, memo, jig, ducks, sketch });
  await Promise.all(all.slice(0, 3).map(([k, f]) => run(k, f))); await Promise.all(all.slice(3).map(([k, f]) => run(k, f)));
};
