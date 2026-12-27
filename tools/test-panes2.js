// วิธีเล่นซ้ำของด่าน 5 เมื่อเด็กทำพลาด (ชุด panes2 ใน tools/test.js) ทางที่ถูกบอตปกติตรวจแล้ว
module.exports = async ({ open, onPage, until, clean, need, DO }) => {
  const start = async (hash, n) => { const p = await open({ speed: 1 }); await p.evaluate(([h, k]) => { const G = window.Game;
    if (k) G.save.at(h.replace('-2p', ''), k); window.location.hash = '#' + h; }, [hash, n]); await onPage(p, 'play');
  await until(p, () => window.Game.scene.open > 0.97 && window.Game.stage.now.phase === 'play'); await p.mouse.move(640, 700); await p.waitForTimeout(500);
    return p; };
  const g = (p, fn, a) => p.evaluate(fn, a), end = async (p) => { clean(p); await p.context().close();
    }, rest = (p, ms) => p.waitForTimeout(ms || 420), say = JSON.stringify;
  const now = (p) => g(p, () => { const st = window.Game.stage.now, P = window.Game.panes, W = P.top(st);
    return { hits: st.hits, miss: window.Game.hint.state().miss, n: st.n, turn: st.turn(),
    phase: st.phase, at: st.at && { x: st.at.x, y: st.at.y, part: st.at.part }, top: W && W.app, name: W && W.name, box: W && [W.x, W.y, W.w, W.h],
      left: W && W.left,
    close: W && P.btn(st, W, 2), icons: (st.kit.icons || []).map((q) => ({ x: q.x, y: q.y, app: q.W.app, hat: q.hat, done: !!q.done })) }; });
  const drag = async (p, a, b) => { await DO.move(p, a); await p.mouse.down(); await DO.move(p, b); await p.mouse.up(); await rest(p, 80); };

  // ใบนัด: เปิดห้องนอกใบ = พลาดและห้องว่าง ปิดก่อนทักครบ ต้องเปิดใหม่
  const meet = async () => { const p = await start('s5z1-order'); const [out, first] = await g(p, () => { const t = window.Game.stage.now.targets,
    o = window.Game.stage.now.order; return [t.find((q) => q.extra).ic,
    t[o[0]].ic].map((q) => ({ x: q.x, y: q.y })); }); await DO.click(p, out); await rest(p); let s = await now(p);
      need(s.miss === 1 && s.top !== null && !s.hits, 'ห้องนอกใบต้องเปิดได้แต่ไม่นับ ' + say(s));
  await DO.click(p, s.close); await rest(p); await DO.click(p, first); await rest(p); s = await now(p); await DO.click(p, s.at); await rest(p);
    s = await now(p); await DO.click(p, s.close); await rest(p); s = await now(p);
  need(!s.hits && s.miss === 1 && !s.box, 'ปิดก่อนประชุมครบต้องยังไม่ได้ ' + say(s)); await end(p); };
  // จับคู่: หมวกไม่เหมือนไม่ได้คู่ เปิดซ้อนไม่ได้ ห้องเดิมสองครั้งไม่ใช่คู่ ดูอีกทีเห็นหมวก
  const pairs = async () => { const p = await start('s5z1-memo', 1), { icons } = await now(p), a = icons[0], b = icons.find((q) => q.hat !== a.hat),
    c = icons.find((q) => q !== a && q.hat === a.hat); await DO.click(p, a); await rest(p);
    await DO.click(p, b); await rest(p); let s = await now(p); need(s.miss === 1 && s.name.endsWith('1'), 'เปิดห้องที่สองซ้อนต้องไม่ได้ ' + say(s));
      await DO.click(p, s.close); await rest(p); await DO.click(p, a); await rest(p);
    await DO.click(p, (await now(p)).close); await rest(p); need(!(await now(p)).hits, 'เปิดห้องเดิมสองครั้งต้องไม่ใช่คู่'); await DO.click(p, b);
      await rest(p); await DO.click(p, (await now(p)).close); await rest(p);
    need(!(await now(p)).hits, 'หมวกไม่เหมือนต้องไม่ได้คู่'); await p.click('.low .btn', { timeout: 4000 }); need(await g(p,
      () => window.Game.stage.now.kit.peek > window.Game.stage.now.t), 'ดูอีกทีต้องเห็นหมวก');
    await DO.click(p, a); await rest(p); await DO.click(p, (await now(p)).close); await rest(p); await DO.click(p, c); await rest(p);
      await DO.click(p, (await now(p)).close); await rest(p); s = await now(p); need(s.hits === 1, 'หมวกเหมือนต้องได้คู่ ' + say(s)); await end(p); };
  // ที่มืด: ของที่ยังโดนบังคลิกไม่ได้ ขยับยังไม่พ้นไม่ผิด
  const seek = async () => { const p = await start('s5z2-dark'), t = await g(p, () => { const q = window.Game.stage.now.targets[0];
    return { x: q.x, y: q.y }; }); await DO.click(p, t); let s = await now(p); need(!s.hits && s.miss === 1, 'ของที่โดนบังต้องเก็บไม่ได้ ' + say(s));
    const f = await now(p); await drag(p, f.at, { x: f.at.x + 14, y: f.at.y }); s = await now(p);
      need(!s.hits && s.miss === 1, 'ขยับนิดเดียวต้องไม่ผิด ' + say(s)); await end(p); };
  // ต่อภาพ: วางผิดที่ค้างไว้ตรงนั้น ไม่ผิด วางใกล้ดูดเข้าที่ ชิ้นที่ติดแล้วลากไม่ได้
  const join = async () => { const p = await start('s5z2-pic'), get = () => g(p, () => { const st = window.Game.stage.now,
    a = window.Game.stage.now.bot()[0], W = window.Game.panes.hit(st, a.x, a.y).W; window.qW = window.qW || W;
    return { a, home: window.qW.home, xy: [window.qW.x, window.qW.y],
      still: !!window.qW.still }; }); let q = await get(); const { a, home, xy } = q, to = [a.x + home[0] - xy[0], a.y + home[1] - xy[1]];
        await drag(p, a, { x: a.x + (a.x > 640 ? -90 : 90), y: a.y + (a.y > 360 ? -60 : 60) }); let s = await now(p);
  need(!s.miss, 'วางผิดที่ต้องไม่นับว่าผิด ' + say(s)); if (!s.hits) { q = await get(); await drag(p, { x: a.x + q.xy[0] - xy[0], y: a.y + q.xy[1] - xy[1] },
    { x: to[0] + 20, y: to[1] + 16 }); s = await now(p); } q = await get(); need(s.hits === 1 && q.still && q.xy.join() === home.join(),
    'วางใกล้ต้องดูดเข้าที่ '
    + say([s, q])); await drag(p, { x: home[0] + 60, y: home[1] + 20 }, { x: home[0] + 260, y: home[1] + 120 }); q = await get();
      need(q.xy.join() === home.join(), 'ชิ้นที่ติดแล้วต้องไม่ขยับ'); await end(p); };
  // ยืดห้อง: ไม่พอดีบอกว่าอยู่ได้กี่ตัว ไม่นับว่าผิด แถบบนลากไม่ได้
  const count = async () => { const p = await start('s5z3-order'); let s = await now(p); const [x, y, w, h] = s.box;
    await drag(p, { x: x + 50, y: y + 20 }, { x: x + 200, y: y + 120 }); s = await now(p); need(s.box[0] === x && s.miss === 1, 'แถบบนต้องลากไม่ได้ ' + say(s));
    await drag(p, { x: x + w + 3, y: y + h + 3 }, { x: x + 5 * 92 + 60, y: y + 3 * 84 + 80 }); s = await now(p);
      need(!s.hits && s.miss === 1 && await g(p, () => !!window.Game.stage.now.cur.W.told), 'เกินจำนวนต้องบอกจำนวน ไม่ใช่ผิด ' + say(s));
    await until(p, () => window.Game.stage.now.at); s = await now(p); // ฮูกเดินอยู่ยังไม่มีจุดให้จับ
    const f = s.at, need1 = await g(p, () => window.Game.stage.now.cur.need); await drag(p, f, { x: x + (need1 / 2) * 92 + 56, y: y + 2 * 84 + 78 });
      await until(p, () => window.Game.stage.now.hits === 1 || window.Game.stage.now.n > 0); await end(p); };
  // ต่อกระเบื้อง: ดึงเกินช่องยังไม่ได้ ดึงกลับแล้วได้
  const tile = async () => { const p = await start('s5z3-pic'), f = await g(p, () => { const st = window.Game.stage.now,
    i = st.targets.findIndex((t) => t.W.goal[0] < 500 && t.W.x < 400 && t.need === 'e'); return i < 0 ? null : { i, ...window.Game.panes.edge(st,
    st.targets[i].W, 'e'),
    x1: st.targets[i].W.x + st.targets[i].W.goal[0] }; }); if (!f) return end(p); await drag(p, f, { x: f.x1 + 62, y: f.y }); let s = await now(p);
      need(!s.hits && !s.miss, 'ดึงเกินต้องยังไม่ได้และไม่ผิด ' + say(s)); await drag(p, { x: f.x1 + 65, y: f.y }, { x: f.x1 + 8, y: f.y });
  await rest(p); s = await now(p); need(s.hits === 1, 'ดึงกลับพอดีต้องได้ ' + say(s)); return end(p); };
  // จำห้อง: กดผิดเห็นว่าใครอยู่แล้วย่อกลับเอง ลืมแล้วดูใหม่ได้
  const recall = async () => { const p = await start('s5z4-memo', 1), slot = (ok) => g(p, (k) => { const st = window.Game.stage.now, P = window.Game.panes,
    t = st.targets[st.next], i = st.kit.dock.findIndex((W) => (W === t.W) === k); return P.slot(st, i); }, ok);
    await DO.click(p, await slot(false)); await rest(p); let s = await now(p); need(!s.hits && s.miss === 1 && s.box, 'ผิดห้องต้องเห็นข้างใน ' + say(s));
      await rest(p, 1700); need(!(await now(p)).box, 'ห้องต้องย่อกลับเอง'); await p.click('.low .btn', { timeout: 4000 });
    await until(p, () => window.Game.stage.now.phase === 'show'); await until(p, () => window.Game.stage.now.phase === 'play', null, 9000); await rest(p);
      await DO.click(p, await slot(true)); s = await now(p); need(s.hits === 1, 'ถูกห้องต้องได้ ' + say(s)); await end(p); };
  // ฮูกย้าย: กดห้องที่ฮูกไม่อยู่ ห้องว่างมีรอยเท้า และฮูกอยู่นานขึ้น
  const roam = async () => { const p = await start('s5z4-move', 1), at = (ok) => g(p, (k) => { const st = window.Game.stage.now, t = st.targets[st.next],
    r = t.path[t.at % 12]; return window.Game.panes.slot(st, k ? r : (r + 1) % st.kit.dock.length); }, ok);
    await DO.click(p, await at(false)); await rest(p); let s = await now(p); need(!s.hits && s.miss === 1 && s.left && await g(p,
      () => window.Game.stage.now.targets[window.Game.stage.now.next].slow > 1), 'ผิดห้องต้องว่างและฮูกช้าลง ' + say(s)); await rest(p, 1700);
    const room = await at(true); await rest(p, 5200); need(say(await at(true)) !== say(room), 'ฮูกต้องย้ายห้องเอง'); await DO.click(p, await at(true));
      s = await now(p); need(s.hits === 1, 'ถูกห้องต้องได้ ' + say(s)); await end(p); };
  // สองคน: ตาคนแป้นคนเมาส์คลิกไม่ได้ เพื่อนลุกแล้วเล่นต่อคนเดียวจนจบฉากได้
  const both = async () => Promise.all(['s5z1-order', 's5z1-memo', 's5z2-pic', 's5z3-pic', 's5z4-memo', 's5z4-move'].map(async (k) => {
    const p = await start(k + '-2p', 1), step = async (ok) => { for (let i = 0; i < 90 && !(await ok()); i++) {
    for (const a of await g(p, () => window.Game.stage.now.bot()) || []) await DO[a.do](p, a); await rest(p, 150); } };
      if (k !== 's5z1-order') await step(async () => (await now(p)).hits > 0); await p.keyboard.up('Space'); let s = await now(p);
  if (/memo|z3|order/.test(k)) { if (/z4/.test(k)) await rest(p, 1700); need((await now(p)).turn, k + ' ต้องเป็นตาคนแป้น');
    const at = await g(p, () => { const st = window.Game.stage.now;
    return st.kit.icons ? st.kit.icons.find((q) => !q.done) : st.kit.dock ? window.Game.panes.slot(st, 0) : st.at; });
    await DO.click(p, { x: at.x, y: at.y }); const v = await now(p); need(v.hits === s.hits && (!v.box || /z3/.test(k)),
      k + ' ตาคนแป้นคนเมาส์ต้องคลิกไม่ได้ ' + say(v)); } await g(p, () => window.Game.players.set(1)); s = await now(p);
  await step(async () => (await now(p)).n > s.n || (await now(p)).phase !== 'play'); s = await now(p);
    need(s.n > 1 || s.phase !== 'play', k + ' เพื่อนลุกแล้วต้องเล่นต่อได้ ' + say(s)); await end(p); }));
  const run = (name, f) => f().catch((e) => { throw new Error(`${name}: ${e.message}`); });
  await Promise.all(Object.entries({ meet, pairs, seek, join }).map(([k, f]) => run(k, f)));
  await Promise.all(Object.entries({ count, tile, recall, roam }).map(([k, f]) => run(k, f))); await run('both', both);
};
