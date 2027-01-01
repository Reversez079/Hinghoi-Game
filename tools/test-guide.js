// ชุด guide: วิบอ่านให้ฟัง (js/guide-talk.js) ใช้เสียงปลอมสั้น ๆ แทนไฟล์จริง  เปิดเกมมามีเสียงเลย ชี้ปุ่มแล้วอ่าน ในด่าน 1-3 พูดทีละขั้นตามป้ายที่เห็น
module.exports = async ({ need, open, onPage, press, until, spot, DO, clean, bot }) => {
  const ev = (p, fn, a) => p.evaluate(fn, a), bye = async (p) => { clean(p); await p.context().close(); };
  // ทุกประโยคยาว sec วินาที  L = ลำดับที่พูดทั้งเกม
  const fake = (sec) => { const n = Math.round(8000 * sec), b = new Uint8Array(44 + n * 2), d = new DataView(b.buffer), G = window.Game, w = (o,
    s) => [...s].forEach((c, i) =>
      d.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); [[16, 16], [24, 8000], [28, 16000], [40,
        n * 2]].forEach(([o, x]) =>
      d.setUint32(o, x, true)); [[20, 1], [22, 1], [32, 2], [34, 16]].forEach(([o, x]) => d.setUint16(o, x, true)); w(36, 'data'); let s = '';
        b.forEach((x) => { s += String.fromCharCode(x); });
    const u = 'data:audio/wav;base64,' + btoa(s), ids = [...G.text.says.list.map((e) => e[0]), ...['s1z1', 's1z3', 's3z1', 's3z4', 's2z4', 's1z3-can']];
      G.voices = Object.fromEntries(ids.map((i) => [i, u]));
    window.L = []; const say = G.sound.say; G.sound.say = (i, ...a) => { if (G.voices[i] && G.sound.able()) window.L.push(i); say(i, ...a); }; };
  const said = (p) => ev(p, () => window.L.join(' ')), wait = (p, s, why, ms) => until(p, (x) => window.L.join(' ').endsWith(x), s, ms ||
    9000).catch(async () =>
    need(false, `${why} ต้องพูด "${s}" แต่พูด "${await said(p)}"`));
  const over = async (p, go) => { const b = await p.locator(`[data-go="${go}"]`).first().boundingBox(); await p.mouse.move(b.x + b.width / 2,
    b.y + b.height / 2, { steps: 3 }); };
  const go = async (hash, speed, sec) => { const p = await open({ hash, speed: speed || 1 }); await ev(p, fake, sec || 0.3); return p; };

  // เปิดเกมมามีเสียงโดยไม่ต้องกดอะไร ชี้แล้วอ่าน ชี้ค้างไม่อ่านซ้ำ กดปิดแล้วเงียบ
  const menu = async () => { const p = await go(''); await onPage(p, 'home'); need(await ev(p, () => window.Game.save.data.opt.sound === 1),
    'เปิดเกมต้องมีเสียงเลย');
    await p.keyboard.press('Shift'); await over(p, 'post'); await wait(p, 'm-post', 'ชี้ไปรษณีย์');
    need(await ev(p, () => document.querySelector('[data-go="post"]').classList.contains('reading')), 'ปุ่มที่กำลังอ่านต้องมีวงส้ม');
      await p.waitForTimeout(1200);
    need(await said(p) === 'm-post', 'ชี้ค้างต้องไม่อ่านซ้ำ ' + await said(p)); need(!await p.locator('.reading').count(), 'อ่านจบแล้ววงส้มต้องหาย');
    await over(p, 'map'); await wait(p, 'm-map', 'ชี้ดูทุกด่าน'); await press(p, 'map'); await onPage(p, 'map'); await over(p, 'book:s2'); await wait(p,
      'm-book-s2', 'ชี้ด่าน 2');
    await press(p, 'book:s2'); await onPage(p, 'book'); await over(p, 'zone:s2:2'); await wait(p, 'm-zone-s2-2', 'ชี้โซน 2'); await over(p, 'play:s2:1:order');
      await wait(p, 'm-way-order', 'ชี้แบบ 2');
    await press(p, 'sound'); const n = (await said(p)).length; await over(p, 'zone:s2:3'); await p.waitForTimeout(900); need((await said(p)).length === n,
      'ปิดเสียงแล้วต้องเงียบ'); await bye(p); };
  // ทุกปุ่มในเมนูที่บอกไว้มีเสียง และปุ่มหน้าจบโซนพูดว่าไปไหนต่อ
  const done = async () => { const p = await go('#s1z3', 4); await onPage(p, 'play'); await p.keyboard.press('Shift'); await bot(p); await onPage(p, 'done');
    await ev(p, () => { window.Game.config.speed = 1; });
    await until(p, () => !window.Game.sound.talking()); await over(p, 'play:s1:3:memo'); await wait(p, 'm-way-memo', 'หน้าจบ ชี้แบบที่ยังไม่ได้ดาว');
      const to = p.locator('.onto [data-go]').first(), b = await to.boundingBox();
    await p.mouse.move(b.x + 60, b.y + 60, { steps: 3 }); await wait(p, 'm-zone', 'หน้าจบ ชี้โซนต่อไป'); await bye(p); };
  // ในด่าน: คำสั่งของโซนจบก่อน แล้วท่าที่ต้องทำ ทำแล้วพูดขั้นถัดไป พูดเองไม่เกินสองครั้ง นิ่งแล้วพูดซ้ำ
  const steps = async () => { const p = await go('#s3z1'); await p.keyboard.press('Shift'); await onPage(p, 'play'); await wait(p, 's3z1 t-take', 'เริ่มโซน',
    15000);
    await until(p, () => window.Game.stage.now.bot() && !window.Game.guide.on()); const a = (await ev(p, () => window.Game.stage.now.bot()))[0];
      await DO.click(p, a); await wait(p, 't-take t-drop', 'หยิบแล้ว');
    await ev(p, () => { window.Game.config.guide.idle = 1; }); await wait(p, 't-drop t-drop', 'นิ่งนาน'); await bye(p); };
  const lit = async () => { const p = await go('#s1z3', 1, 2); await p.keyboard.press('Shift'); await onPage(p, 'play'); await until(p,
    () => window.Game.guide.lit(window.Game.text.play.s1z3.word), null, 15000).catch(() =>
      need(false, 'ป้ายที่กำลังพูดต้องมีขอบส้ม')); const t = (await ev(p, () => window.Game.stage.now.bot()))[0]; await DO.click(p, t); await until(p,
        () => !window.Game.guide.on(), null, 800).catch(() =>
      need(false, 'ทำเสร็จก่อนพูดจบ เสียงต้องหยุด')); await until(p, () => !window.Game.sound.talking()); const n = await ev(p, () => window.L.length);
        await press(p, 'hear');
    await until(p, (k) => window.L.slice(k)[0] === 's1z3', n).catch(() => need(false, 'ปุ่มลำโพงต้องพูดคำสั่งของโซน')); await bye(p); };
  // จอจริง: ป้ายบอกรูปไหนแฟ้มไหน ต่อจากชิ้นสั้น แล้วบอกท่า
  const desk = async () => { const p = await go('#s3z4'); await p.keyboard.press('Shift'); await onPage(p, 'play'); await until(p,
    () => /s3z4 d-drag-\w+ d-into\d t-dhold$/.test(window.L.join(' ')), null, 20000).catch(async () =>
      need(false, 'จอจริงพูดว่า ' + await said(p))); const same = await ev(p, () => { const id = (k) => window.L.find((i) => i.startsWith(k)),
        show = (i) => window.Game.text.says.list.find((e) => e[0] === i)[1];
      return [document.querySelector('.task .say').textContent, `${show(id('d-drag'))} ${show(id('d-into'))}`]; }); need(same[0] === same[1],
        'พูดไม่ตรงกับป้าย ' + same.join(' / '));
    const n = await ev(p, () => window.L.length); await press(p, 'hear'); await until(p, (k) => /^d-drag-\w+ d-into\d/.test(window.L.slice(k).join(' ')),
      n).catch(() => need(false, 'ปุ่มลำโพงบนจอจริงต้องพูดป้ายซ้ำ')); await bye(p); };
  // ทุกข้อความบนป้ายจอจริงของด่าน 2 และ 3 หาเสียงเจอ และรูปย่อครบทุกชื่อ
  const names = async () => { const p = await open({ speed: 4 }); await onPage(p, 'home'); const bad = await ev(p,
    () => { const G = window.Game, T = G.text, J = T.desk.job, F = T.desk.fruit, I = window.Art.deskIcons, out = [];
      J.folders.concat(F.folders).forEach((f) => { if (!I['folder-' + f]) out.push('แฟ้ม ' + f); });
        J.pics.forEach((n) => { if (!I['photo-' + n]) out.push('รูป ' + n); });
      const ids = new Set(T.says.list.map((e) => e[0])); Object.entries(T.says.map).forEach(([k,
        v]) => v.forEach((i) => { if (!ids.has(i)) out.push(k + ' > ' + i); })); Object.entries(T.says.go).forEach(([k,
          i]) => { if (!ids.has(i)) out.push(k); });
      return out; }); need(!bad.length, 'ขาด ' + bad.join(', ')); await bye(p); };
  // เครื่องที่เคยจำว่าปิดเสียงจากรุ่นก่อน (ค่าเริ่มต้นเดิม) ได้เสียง แต่คนที่กดปิดเองในรุ่นนี้ยังปิดอยู่
  const old = async () => {
    const keep = (on) => `localStorage.setItem('hinghoi', JSON.stringify({ t: Date.now(), at: {}, stars: {}, opt: { sound: 0${on ? ', on: 1' : ''} } }))`;
    for (const on of [0, 1]) { const p = await open({ init: keep(on) }); need(await ev(p, () => window.Game.save.data.opt.sound) === (on ? 0 : 1),
      'ค่าเสียงที่จำไว้ผิด ' + on); await bye(p); } };
  await Promise.all([menu(), done(), steps(), lit(), desk(), names(), old()]);
};
