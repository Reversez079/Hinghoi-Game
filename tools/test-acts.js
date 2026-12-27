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
  // เมาส์ล้อเสีย: กดลูกศรบนจอจนส่งช่างได้
  const lift = async () => { const p = await start('#s2z2'); for (let i = 0; i < 4 && !(await now(p)).hits; i++) {
    const at = await p.evaluate(() => { const s = window.Game.stage.now, L = window.Game.stage.acts.liftAt, d = s.targets[s.next].f - s.lift.to;
      const q = d > 0 ? L.up : L.down; return d ? { x: q[0], y: q[1] } : null; }); if (at) await DO.click(p, at); await p.waitForTimeout(1500); }
    need((await now(p)).hits >= 1, 'กดลูกศรแทนล้อต้องส่งช่างได้'); clean(p); await p.context().close(); };
  // คลิกซ้ายนับว่าใช้ปุ่มผิด เลือกเครื่องมือผิดเมนูยังเปิดอยู่ เลือกถูกจึงผ่าน และเมนูของเบราว์เซอร์ต้องไม่ขึ้น
  const tool = async () => { const p = await start('#s2z3'), t = await now(p); await p.evaluate(() => window.addEventListener('contextmenu',
    (e) => { window.leak = !e.defaultPrevented; })); await DO.click(p, t); let s = await now(p); need(!s.menu && s.miss === 1, 'คลิกซ้ายต้องไม่เปิดเมนู ');
    await DO.right(p, t); s = await now(p); need(s.menu, 'คลิกขวาต้องเปิดเมนู'); need(!await p.evaluate(() => window.leak), 'เมนูเบราว์เซอร์ต้องไม่ขึ้น');
    const at = (m, i) => ({ x: m.x + 60, y: m.y + 39 + i * 62 }), m = s.menu; await DO.click(p, at(m, m.list.findIndex((k) => k !== m.need)));
    s = await now(p); need(s.menu && s.menu.bad.length === 1 && s.hits === 0, 'เลือกผิดเมนูต้องยังเปิด'); await DO.click(p, at(m, m.list.indexOf(m.need)));
    await until(p, () => window.Game.stage.now.hits === 1).catch(() => need(false, 'เลือกถูกต้องซ่อมเสร็จ')); clean(p); await p.context().close(); };
  await Promise.all([knock(), lift(), tool()]);
};
