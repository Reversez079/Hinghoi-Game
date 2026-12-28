// ชุด pause: หน้าหยุดมีตั้งค่าและหน้าแรก กรอบไม่เกินเวที ตั้งค่าแล้วกลับมาเล่นต่อที่เดิม และป้ายชื่อหน้าแรก
module.exports = async ({ open, onPage, until, press, clean, need }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), bye = async (p) => { clean(p); await p.context().close(); };
  // กรอบอยู่ระหว่างม่านและเหนือขอบไฟ  lr = ขอบในของม่าน (หน้าหยุดม่านปิดครึ่งหนึ่ง)
  const inside = async (p, name, l, r) => { await p.waitForTimeout(700); const b = await g(p, () => { const q = document.querySelector('.panel').getBoundingClientRect(),
      s = document.getElementById('game').getBoundingClientRect(), k = 1280 / s.width; return [q.left - s.left, q.right - s.left, q.top - s.top, q.bottom - s.top].map((v) => Math.round(v * k)); });
    need(b[0] >= l && b[1] <= r && b[2] >= 70 && b[3] <= 622, `${name} กรอบเกินเวที ${b}`); };
  let zone = async (hash, tiles) => { const p = await open({ hash }); await onPage(p, 'play'); await until(p, () => window.Game.scene.open > 0.97);
    const same = () => g(p, () => { const s = window.Game.stage.now; return s && s.id + s.n; }), was = await same();
    await press(p, 'pause'); await onPage(p, 'pause'); await inside(p, hash + ' หยุด', 237, 1043);
    need(await p.locator('.tile4').count() === tiles, hash + ' ปุ่มไม่ครบ'); const wide = await g(p, () => [...document.querySelectorAll('.tile4 b')].filter((e) =>
      e.scrollWidth > e.parentNode.clientWidth || e.offsetHeight > 76).map((e) => e.textContent).join()); need(!wide, hash + ' ข้อความล้นปุ่ม ' + wide);
    await press(p, 'set'); await onPage(p, 'set'); need(!await p.locator('[data-go=home], [data-go=teach]').count(), 'ตั้งค่าจากหน้าหยุดต้องไม่มีทางหลุดจากโซน');
    for (const i of [0, 1, 2]) { await press(p, 'set:' + i); await inside(p, 'ตั้งค่า ' + i, 168, 1112); } await press(p, 'opt:mouse:1');
    await press(p, 'resume'); await onPage(p, 'pause'); need(await same() === was, 'ตั้งค่าแล้วโซนหาย'); await press(p, 'set'); await onPage(p, 'set');
    await p.keyboard.press('Escape'); await onPage(p, 'pause'); await press(p, 'resume'); await onPage(p, 'play'); need(await same() === was, 'กลับมาไม่ตรงที่เดิม');
    await press(p, 'pause'); await press(p, 'home'); await onPage(p, 'home'); need(!await same(), 'กลับหน้าแรกแล้วโซนต้องปิด');
    need(await p.locator('.named').allInnerTexts().then((a) => a.map((t) => t.trim()).join()) === 'วิบ,วับ', 'หน้าแรกต้องบอกชื่อ');
    await press(p, 'set'); await onPage(p, 'set'); need(await p.locator('[data-go=home]').count() === 1, 'ตั้งค่าจากหน้าแรกต้องกลับหน้าแรกได้'); await bye(p); };
  const one = zone; zone = (h, n) => one(h, n).catch((e) => { throw new Error(h + ' ' + e.message); }); // บอกว่าพังที่โซนไหน
  await Promise.all([zone('#s1z2', 4), zone('#s4z1', 4), zone('#s5z4', 4), zone('#sl-th', 4)]); await Promise.all([zone('#s6z2', 4), zone('#spz32', 4), zone('#check', 4)]);
};
