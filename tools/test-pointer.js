// ชุด pointer: ปลายลูกศรคือจุดที่ชี้ วางตัววิบบนไข่แล้วเกมต้องบอก หน้าแรกดีใจตามจำนวนคน และระดับเสียง
module.exports = async ({ open, onPage, until, press, clean, need, DO }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), bye = async (p) => { clean(p); await p.context().close(); };
  // เอาตัววิบ (ไม่ใช่ปลาย) ไปวางกลางไข่ทุกขนาด: ไม่ฟัก แต่มีป้ายบอก แล้วใช้ปลายแตะจึงฟัก
  const body = async (kind) => { const p = await open({ hash: '#s1z2', speed: 1 }); await onPage(p, 'play');
    await g(p, (k) => { window.Game.save.data.opt.mouse = k; window.Art.usePointer(k); }, kind);
    for (const n of [0, 1]) { await until(p, (k) => { const s = window.Game.stage.now; return s.n === k && s.bot() && window.Game.scene.open > 0.97; }, n, 20000);
      const [t, d] = await g(p, () => { const s = window.Game.stage.now, a = window.Art, w = window.Game.config.wib.play, t = s.targets[s.next];
        return [{ x: t.x, y: t.y }, [(a.PAPER_BODY.x - a.PAPER_TIP.x) * w, (a.PAPER_BODY.y - a.PAPER_TIP.y) * w]]; });
      await DO.move(p, { x: t.x - d[0], y: t.y - d[1] }); await until(p, () => window.Game.stage.now.offTip, null, 4000).catch(() => need(false,
        `ฉาก ${n} วางตัวบนไข่แล้วเกมต้องบอก`)); await p.waitForTimeout(900);
      need(await g(p, (k) => window.Game.stage.now.n === k && !window.Game.stage.now.targets.some((o) => o.done), n), `ฉาก ${n} ตัวทับไข่ต้องยังไม่ฟัก`);
      await DO.move(p, t); await until(p, () => window.Game.stage.now.targets.some((o) => o.done), null, 6000).catch(() => need(false, 'ปลายแตะไข่ต้องฟัก'));
      need(!await g(p, () => window.Game.stage.now.offTip), 'ปลายถึงแล้วป้ายต้องหาย'); } await bye(p); };
  // ไข่ในที่มืด: ป้ายต้องไม่เฉลยที่ซ่อน
  const dark = async () => { const p = await open({ hash: '#s1z2-dark', speed: 1 }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot());
    const at = await g(p, () => { const s = window.Game.stage.now, t = s.targets[s.next], a = window.Art, w = window.Game.config.wib.play;
      return { x: t.x - (a.PAPER_BODY.x - a.PAPER_TIP.x) * w, y: t.y - (a.PAPER_BODY.y - a.PAPER_TIP.y) * w }; });
    await g(p, () => window.Game.hint.reset()); // จบภาพสาธิตก่อน ตอนสาธิตเกมเฉลยเองอยู่แล้ว
    await DO.move(p, at); await p.waitForTimeout(900); need(!await g(p, () => window.Game.stage.now.offTip), 'ในที่มืดต้องไม่เฉลย'); await bye(p); };
  // ชี้ 1 คน วิบดีใจ  ชี้ 2 คน ดีใจทั้งคู่
  const home = async () => { const p = await open({ speed: 1 }); await onPage(p, 'home'); await until(p, () => window.Game.scene.open > 0.97);
    for (const [who, want] of [[1, 'wib'], [2, 'wab,wib']]) { await p.hover(`.pick.p${who} .btn`, { force: true }); await p.waitForTimeout(250);
      const got = await g(p, async () => { const S = window.Game.scene, o = S.actor, m = {}; S.actor = (c, w, mood, a, x, z, hop, d) => {
        if (mood === 'happy') m[w] = Math.max(m[w] || 0, hop); return o(c, w, mood, a, x, z, hop, d); }; await new Promise((r) => setTimeout(r, 900)); S.actor = o;
      return Object.keys(m).filter((k) => S.lite || m[k] > 8).sort().join(); }); need(got === want, `ชี้ ${who} คน ต้องกระโดด ${want} แต่ได้ ${got}`); } await bye(p); };
  // เลือกตัวชี้ในตั้งค่า: เปลี่ยนทันที คำสอนเปลี่ยนตาม คนใหม่มาเล่นแล้วยังอยู่
  const pick = async () => { const p = await open(); await onPage(p, 'home'); await press(p, 'set'); await onPage(p, 'set'); await press(p, 'set:2');
    need(await p.locator('.mp').count() === 3, 'ต้องมีตัวชี้ 3 แบบ'); const see = () => g(p, () => [window.Art.PAPER_TIP.x, window.Game.text.useTip,
      window.Game.save.data.opt.mouse, document.querySelector('.mp[aria-pressed=true]').dataset.go].join());
    need(await see() === '-0.5,ใช้ปลายลูกศรแตะ,0,opt:mouse:0', 'ต้องเริ่มที่ลูกศร ' + await see());
    await press(p, 'opt:mouse:1'); need(await see() === '-0.66,ใช้ดาวแตะ,1,opt:mouse:1', 'เลือกไม้แสงไม่ติด ' + await see());
    await g(p, () => window.Game.save.clear()); need((await see()).includes(',1,'), 'คนใหม่มาเล่นต้องไม่ล้างตัวชี้'); await bye(p); };
  // ระดับเสียง: ปรับแล้วเปิดเสียงเอง จำค่า ไม่เกิน 0-5 และความดังจริงเปลี่ยน
  const sound = async () => { const spy = () => { const f = window.AudioParam.prototype.setTargetAtTime; window.set = []; window.AudioParam.prototype.setTargetAtTime =
      function (v, ...a) { window.set.push(+v.toFixed(3)); return f.call(this, v, ...a); }; };
    const p = await open({ speed: 2, init: spy }); await onPage(p, 'home'); await press(p, 'set'); await onPage(p, 'set'); await press(p, 'set:1');
    const opt = () => g(p, () => window.Game.save.data.opt); await press(p, 'vol:music:3'); need((await opt()).music === 3 && (await opt()).sound === 1, 'ลดเพลงไม่ติด');
    await until(p, () => window.Game.sound.mode === 'full'); for (const n of [2, 1, 0]) await press(p, 'vol:music:' + n);
    need(await p.locator('[data-go="vol:music:-1"]').isDisabled(), 'ปิดแล้วต้องลดต่อไม่ได้'); need((await g(p, () => window.set)).includes(0.196), 'ความดังจริงไม่เปลี่ยน');
    await press(p, 'vol:voice:4'); await until(p, () => window.Game.sound.heard['พูด s1z1'], null, 5000).catch(() => need(false, 'ปรับเสียงพูดต้องได้ยินตัวอย่าง'));
    await press(p, 'tryout'); await press(p, 'set:0'); await press(p, 'opt:fingers:0'); await press(p, 'set:1');
    need(await p.locator('.loud u.on').count() === 0 + 4 + 4, 'ขีดระดับเสียงผิด'); await bye(p); };
  await Promise.all([dark(), home(), sound(), pick()]); await Promise.all([0, 1, 2].map(body));
};
