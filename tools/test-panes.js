// หน้าต่างของด่าน 5 เมื่อเด็กทำพลาด (ชุด panes ใน tools/test.js) ทางที่ถูกบอตปกติตรวจแล้ว
module.exports = async ({ open, onPage, until, clean, need, DO }) => {
  const start = async (hash, n) => { const p = await open({ speed: 1 }); await p.evaluate(([h, k]) => { const G = window.Game;
    if (k) G.save.at(h.replace('-2p', ''), k); window.location.hash = '#' + h; }, [hash, n]); await onPage(p, 'play');
  await until(p, () => window.Game.scene.open > 0.97 && window.Game.stage.now.phase === 'play' && (!window.Game.stage.now.desk || window.Game.desktop.full()));
  await p.mouse.move(640, 700); await p.waitForTimeout(500); return p; };
  const g = (p, fn, a) => p.evaluate(fn, a), end = async (p) => { clean(p); await p.context().close(); }, rest = (p) => p.waitForTimeout(420);
  // หน้าต่างบนสุดกับจุดต่าง ๆ บนหน้าต่าง
  const now = (p) => g(p, () => { const st = window.Game.stage.now, P = window.Game.panes, W = P.top(st), h = window.Game.hint.state(), out = {
    hits: st.hits, miss: h.miss,
    n: st.n, cur: st.next, grip: !!st.grip, at: st.at && { x: st.at.x, y: st.at.y, part: st.at.part } }; if (!W) return out; const [x, y, w, H] = P.rect(st, W),
    o = W.owls[0]; const foot = o && P.owlAt(st, W, o);
  return { ...out, app: W.app, x, y, w, h: H, max: W.max, btn: [0, 1, 2].map((i) => P.btn(st, W, i)), bar: P.bar(st, W), se: P.edge(st, W, 'se'),
    owl: foot && { x: foot.x, y: foot.y - o.size * 0.4 }, mid: { x: x + w / 2, y: y + H * 0.62 } }; });
  const play = async (p, hits) => { for (let i = 0; i < 60 && (await now(p)).hits < hits; i++) { for (const a of await g(p,
    () => window.Game.stage.now.bot()) || [])
    await DO[a.do](p, a); await p.waitForTimeout(150); } return now(p); };
  const icon = (p, i) => g(p, (k) => { const q = window.Game.stage.now.kit.icons[k]; return { x: q.x, y: q.y }; }, i);
  const pull = async (p, a, b, hold) => { await DO.move(p, a); await p.mouse.down(); await DO.move(p, b); if (!hold) await p.mouse.up();
    await p.waitForTimeout(60); };

  // ปิดก่อนทัก ห้องปิดจริงต้องเปิดใหม่  ย่อแล้วเปิดกลับได้  ขยายเต็มจอจริง  เปิดห้องไหนก่อนก็ได้
  const visit = async () => { const p = await start('s5z1', 1); await DO.click(p, await icon(p, 2)); await rest(p); let s = await now(p);
    need(s.app !== undefined && s.cur === 2 && !s.miss, 'เปิดห้องไหนก่อนก็ได้ ' + JSON.stringify(s)); await DO.click(p, s.btn[2]); await rest(p);
      s = await now(p);
    need(s.app === undefined && !s.hits && s.miss === 1, 'ปิดก่อนทัก ห้องต้องปิดและยังไม่ได้ ' + JSON.stringify(s)); await DO.click(p, await icon(p, 2));
      await rest(p);
    await DO.click(p, (await now(p)).btn[0]); await rest(p); need((await now(p)).app === undefined, 'ย่อแล้วต้องหายไปจากเวที');
      await DO.click(p, await icon(p, 2));
    await rest(p); await DO.click(p, (await now(p)).btn[1]); await rest(p); s = await now(p); need(s.max && s.w > 900, 'ขยายต้องเต็มจอ');
      await DO.click(p, s.owl);
    await DO.click(p, (await now(p)).btn[2]); s = await now(p); need(s.hits === 1, 'ทักแล้วปิดต้องได้ ' + JSON.stringify(s)); await end(p); };
  // ลากกลางห้องไม่ขยับ คลิกแถบเฉย ๆ ไม่ขยับ ลากยังไม่พ้นไม่นับว่าผิด พักตอนลากไม่ค้าง
  const clear = async () => { const p = await start('s5z2', 1); let a = await now(p), s; await pull(p, a.mid, { x: a.mid.x + 200, y: a.mid.y });
    s = await now(p);
    need(s.x === a.x && s.miss === 1 && !s.hits, 'ลากกลางห้องต้องไม่ขยับ ' + JSON.stringify(s)); await DO.click(p, a.bar); s = await now(p);
    need(s.x === a.x && s.miss === 2, 'คลิกแถบเฉย ๆ ต้องไม่ขยับ'); await pull(p, a.bar, { x: a.bar.x + 30, y: a.bar.y + 10 }); s = await now(p);
    need(Math.abs(s.x - a.x - 30) < 2 && s.miss === 2 && !s.hits, 'ลากยังไม่พ้นต้องไม่ได้และไม่ผิด ' + JSON.stringify(s));
      await pull(p, s.bar, { x: s.bar.x + 40, y: s.bar.y }, true);
    await p.keyboard.press('Escape'); await onPage(p, 'pause', 4000); await p.mouse.up(); await p.keyboard.press('Escape'); await until(p, () =>
      window.Game.app.page === 'play' && !window.Game.stage.now.grip).catch(() => need(false, 'พักตอนลากอยู่ กลับมาแล้วต้องไม่ค้าง'));
    need((await play(p, 1)).hits === 1, 'ย้ายพ้นแล้วฮูกต้องลงมา'); await end(p); };
  // จับไม่โดนขอบ ขอบสว่าง ดึงกว้างเกินยังไม่ได้และไม่ผิด
  const fit = async () => { const p = await start('s5z3', 1); let a = await now(p), s; await pull(p, { x: a.x + a.w + 80, y: a.y + a.h + 40 }, {
    x: a.x + a.w + 200, y: a.y + a.h });
    s = await now(p); need(s.w === a.w && s.miss === 1, 'จับไม่โดนขอบ ห้องต้องเท่าเดิม ' + JSON.stringify(s));
      await pull(p, a.se, { x: a.se.x + 420, y: a.se.y + 10 });
    s = await now(p); need(s.w > a.w + 300 && !s.hits && s.miss === 1, 'กว้างเกินต้องยังไม่ได้และไม่ผิด ' + JSON.stringify(s));
    need((await play(p, 1)).hits === 1, 'ดึงกลับให้พอดีต้องได้'); await end(p); };
  // กดซ้ำห้องหลับกลับ ไม่นับว่าผิด  ปิดห้องที่ยังมีฮูก ต้องเปิดใหม่จากไอคอน
  const wake = async () => { const p = await start('s5z4', 2), empty = await g(p, () => { const st = window.Game.stage.now,
    i = st.kit.dock.findIndex((W) => !W.owls.length);
    return window.Game.panes.slot(st, i); }), full = await g(p, () => { const st = window.Game.stage.now, i = st.kit.dock.findIndex((W) => W.owls.length);
      return window.Game.panes.slot(st, i); });
    await DO.click(p, empty); await rest(p); need((await now(p)).app !== undefined, 'กดปุ่มแล้วห้องต้องตื่น'); await DO.click(p, empty); await rest(p);
    let s = await now(p); need(s.app === undefined && !s.miss, 'กดซ้ำห้องต้องหลับกลับ ไม่นับว่าผิด ' + JSON.stringify(s)); await DO.click(p, full);
      await p.waitForTimeout(260);
    s = await now(p); await DO.click(p, s.btn[2]); await rest(p); s = await now(p); need(!s.hits && s.miss === 1 && await g(p, () =>
      window.Game.stage.now.kit.icons.length === 2), 'ปิดห้องที่มีฮูก ต้องไปอยู่ที่ไอคอน ' + JSON.stringify(s));
    s = await play(p, 2); need(s.hits === 2, 'เปิดใหม่แล้วต้องหาครบได้'); await end(p); };
  // จอจริง: สีผิดเห็นผลและระบายทับได้ ปิดโปรแกรมแล้วภาพยังอยู่ ดึงมุมขยายหน้าต่างได้
  const paint = async () => { const p = await start('s5z5'), at = (id) => g(p, (k) => window.Game.desktop.at(k), id), info = () => g(p, () => ({
    miss: window.Game.hint.state().miss,
    hits: window.Game.stage.now.hits, col: window.Game.desktop.pics.map((q) => q.col || ''), ink: window.Game.desktop.ink })), hit = async (id) => {
      await DO.click(p, await at(id));
      await p.waitForTimeout(80); };
    await DO.dblclick(p, await at(await g(p, () => window.Game.text.desk.paint.note))); await p.waitForTimeout(80); await hit('paint');
      const [id, want, bad] = await g(p, () => {
      const D = window.Game.desktop, T = window.Game.text.desk, L = D.notes[T.paint.note], n = D.pics[0].id,
        w = L.find((l) => l.startsWith(n + ' ')).split('สี').pop();
      const k = Object.keys(T.inks).find((i) => T.inks[i] === w); return [n, k, Object.keys(T.inks).find((i) => i !== k)]; });
    await hit(id); let s = await info(); need(s.miss === 1 && !s.col[0], 'ยังไม่เลือกสี ต้องไม่เติม ' + JSON.stringify(s)); await hit('ink:' + bad);
      await hit(id); s = await info();
    need(s.miss === 2 && s.col[0] === bad && !s.hits, 'สีผิดต้องเห็นผลจริง ' + JSON.stringify(s)); await hit('x:paint'); await hit('paint');
    need((await info()).col[0] === bad, 'ปิดแล้วเปิดใหม่ ภาพต้องยังอยู่'); await hit('ink:' + want); await hit(id); s = await info();
    need(s.hits === 1 && s.col[0] === want, 'ระบายทับด้วยสีที่ถูกต้องได้ ' + JSON.stringify(s)); await hit('note'); const box = () => g(p, () => { const w =
      window.Game.desktop.pc.querySelector('.win[data-app=note]'), r = window.Game.desktop.where(w);
        return { x: r.x + r.w / 2 - 5, y: r.y + r.h / 2 - 5, w: r.w, h: r.h }; }), a = await box();
    await pull(p, a, { x: a.x + 150, y: a.y - 60 }); const b = await box(); need(Math.abs(b.w - a.w - 150) < 4 && Math.abs(b.h - a.h + 60) < 4,
      'ดึงมุมต้องเปลี่ยนขนาด '
      + JSON.stringify([a, b])); await end(p); };
  // สองคน: คนเมาส์คนเดียวทำไม่ได้ เพื่อนลุกไปแล้วเล่นต่อคนเดียวได้
  const both = async (z) => { const p = await start(z + '-2p', 1); for (let i = 0; i < 4; i++) { const a = await g(p, () => { const s = window.Game.stage.now;
    return s.act.bot(s, s.targets[s.next]); }); for (const e of a || []) await DO[e.do](p, e); await rest(p); }
  let s = await now(p); need(!s.hits && s.miss < 2, `${z} คนเมาส์คนเดียวต้องทำไม่ได้ ` + JSON.stringify(s)); await g(p, () => window.Game.players.set(1));
  s = await play(p, 1); need(s.hits >= 1, z + ' เพื่อนไปแล้วต้องเล่นต่อได้ ' + JSON.stringify(s)); await end(p); };
  const run = (name, f) => f().catch((e) => { throw new Error(`${name}: ${e.message}`); });
  await Promise.all(Object.entries({ visit, clear, fit, wake, paint }).map(([k, f]) => run(k, f)));
  await Promise.all(['s5z1', 's5z2', 's5z3', 's5z4'].map((z) => run(z + '-2p', () => both(z))));
};
