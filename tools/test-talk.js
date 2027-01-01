// ชุด talk: เสียงพูดบนการ์ดสอน (js/news-talk.js)  ใช้เสียงปลอมสั้น ๆ แทนไฟล์จริง ตรวจว่าพูดช่องไหน เมื่อไร และหยุดเมื่อไร
module.exports = async ({ need, open, onPage, press, until, DO, clean }) => {
  const ev = (p, fn, a) => p.evaluate(fn, a), bye = async (p) => { clean(p); await p.context().close(); };
  // ทุกประโยคของการ์ดยาว sec วินาที  L = ลำดับที่พูด
  const fake = (sec) => { const n = Math.round(8000 * sec), b = new Uint8Array(44 + n * 2), d = new DataView(b.buffer), G = window.Game,
      w = (o, s) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt ');
    [[16, 16], [24, 8000], [28, 16000], [40, n * 2]].forEach(([o, x]) => d.setUint32(o, x, true)); [[20, 1], [22, 1], [32, 2], [34, 16]].forEach(([o, x]) =>
      d.setUint16(o, x, true)); w(36, 'data'); let s = ''; b.forEach((x) => { s += String.fromCharCode(x); }); const u = 'data:audio/wav;base64,' + btoa(s);
    G.voices = Object.fromEntries(G.text.cards.list.map((e) => [e[0], u])); window.L = []; const say = G.sound.say;
    G.sound.say = (i, ...a) => { window.L.push(i.replace('c-', '')); say(i, ...a); }; };
  const start = async (sec, speed, on = 1) => { const p = await open({ hash: '#s4z1', speed: speed || 1 }); await onPage(p, 'play'); await ev(p, fake, sec);
    await ev(p, (v) => { window.Game.save.data.opt.sound = v; }, on); await p.keyboard.press('Shift'); return p; };
  const show = async (p, k) => { await ev(p, (n) => { const G = window.Game; window.L = []; G.news.open(n); G.app.go('news:' + n); G.news.now().view = false; }, k); await onPage(p, 'news'); };
  const said = (p) => ev(p, () => window.L.join(' ')), wait = (p, s, why) => until(p, (x) => window.L.join(' ') === x, s, 9000).catch(async () =>
    need(false, `${why} ต้องพูด "${s}" แต่พูด "${await said(p)}"`));
  const act = async (p) => { const s = await ev(p, () => window.Game.app.page === 'news' && window.Game.news.bot()); for (const a of s || []) await DO[a.do](p, a); };
  // ทุกใบ: พูดชื่อ แล้วครบทุกขั้น จบด้วยคำชม และปุ่มลำโพงไม่ดันข้อความล้น
  const all = (part) => async () => { const p = await start(0.05, 3); const keys = await ev(p, () => Object.keys(window.Game.newsPics).filter((k) => k !== 'load' && k !== 'lang'));
    for (const k of keys.filter((_, i) => i % 3 === part)) { await show(p, k); await until(p, () => window.L.length > 1 && !window.Game.sound.talking());
      const over = await ev(p, () => { const d = document.querySelector('.nw .do'), a = [...d.children]; return !d.querySelector('.spk') || a[0].getBoundingClientRect().left <
        d.getBoundingClientRect().left - 1 || a[a.length - 1].getBoundingClientRect().right > d.getBoundingClientRect().right + 1; }); need(!over, k + ' ปุ่มลำโพงหายหรือข้อความล้น');
      const end = Date.now() + 15000; while (await ev(p, () => window.Game.app.page === 'news')) { need(Date.now() < end, k + ' ไม่จบ'); await act(p); await p.waitForTimeout(280);
        // เครื่องช้า เวลาในเกมเดินช้ากว่าเวลาจริง รอให้ขั้นนี้ได้พูดก่อนทำต่อ
        await until(p, () => !window.Game.newsTalk.busy(0), null, 5000).catch(() => 0); }
      const [got, want] = await ev(p, (n) => { const c = window.Game.text.cards.plan[n]; return [window.L.map((i) => 'c-' + i), ['0', '1', '2', '3', '4', '5', 'well'].map((s) => c[s]).filter(Boolean)]; }, k);
      need(JSON.stringify(got.filter((i) => !i.endsWith('-held'))) === JSON.stringify(want), `${k} พูด ${got} ต้องเป็น ${want}`); }
    await bye(p); };
  // ทำก่อนพูดจบ: หยุดแล้วไปขั้นใหม่  นิ่งนาน: พูดซ้ำไม่เกินที่ตั้ง  พัก: กลับมาพูดใหม่
  const cut = async () => { const p = await start(1.2); await show(p, 'home'); await wait(p, 'home-0', 'เปิดการ์ด'); need(await ev(p, () =>
      document.querySelector('.nw h2').classList.contains('talk')), 'กำลังพูดชื่อ หัวเรื่องต้องสว่าง'); await p.keyboard.press('KeyF'); await wait(p, 'home-0 home-2', 'กดก่อนพูดจบ');
    need(await ev(p, () => document.querySelector('.nw .do p').classList.contains('talk')), 'กำลังพูดวิธีทำ คำสั่งต้องสว่าง');
    await p.keyboard.press('Escape'); await onPage(p, 'pause'); need(!await ev(p, () => window.Game.sound.talking()), 'พักแล้วต้องเงียบ'); await press(p, 'resume');
    await wait(p, 'home-0 home-2 home-2', 'พักแล้วกลับมา'); await p.keyboard.press('KeyJ'); await wait(p, 'home-0 home-2 home-2 well-wab', 'ทำครบ');
    await until(p, () => window.Game.sound.heard['พูดจบ c-well-wab'] && window.Game.app.page === 'play', null, 5000).catch(() => need(false, 'คำชมต้องพูดจบแล้วจึงปิดการ์ด')); await bye(p); };
  const idle = async () => { const p = await start(0.1); await ev(p, () => { window.Game.config.news.talk.idle = 0.4; }); await show(p, 'enter'); await p.waitForTimeout(5000);
    await wait(p, 'enter-0 enter-1 enter-1 enter-1 enter-1', 'นิ่งนาน'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); await press(p, 'newsay');
    await until(p, () => window.L.length === 6).catch(() => need(false, 'ปุ่มลำโพงต้องพูดซ้ำ')); await bye(p); };
  // ค้างปุ่ม: พูดต่อเมื่อค้างแล้ว ครั้งเดียว
  const hold = async () => { const p = await start(0.1); await show(p, 'shift'); await wait(p, 'shift-0 shift-1', 'เปิดการ์ด'); for (let i = 0; i < 2; i++) {
      await p.keyboard.down('ShiftLeft'); await p.waitForTimeout(900); await p.keyboard.up('ShiftLeft'); await p.waitForTimeout(300); }
    await wait(p, 'shift-0 shift-1 shift-held', 'ค้าง Shift สองรอบ'); await bye(p); };
  // ปิดเสียงอยู่: เงียบ การ์ดเล่นได้ กดปุ่มลำโพงแล้วเปิดเสียงและพูด
  const mute = async () => { const p = await start(0.1, 1, 0); await show(p, 'home'); await p.waitForTimeout(900); need(!await said(p), 'ปิดเสียงต้องไม่พูด'); await press(p, 'newsay');
    await wait(p, 'home-0 home-1', 'กดปุ่มลำโพง'); need(await ev(p, () => window.Game.save.data.opt.sound === 1), 'ปุ่มลำโพงต้องเปิดเสียง'); await bye(p); };
  // การ์ดเปลี่ยนภาษา: พูดตามจังหวะของทั้งสองแบบ
  const lang = async () => { const p = await start(0.1); await show(p, 'lang'); await wait(p, 'lang-0 lang-1', 'เปิดการ์ด'); await DO.char(p, { code: 'KeyF', key: 'ด' });
    await wait(p, 'lang-0 lang-1 lang-2', 'รู้ภาษาแล้ว'); await DO.char(p, { code: 'KeyF', key: 'ด' }); await wait(p, 'lang-0 lang-1 lang-2 lang-2', 'ยังไม่เปลี่ยน');
    await DO.char(p, { code: 'KeyF', key: 'f' }); await until(p, () => /lang-7 lang-4$/.test(window.L.join(' ')), null, 9000).catch(async () => need(false, 'แบบที่ 2 พูด ' + await said(p)));
    await p.keyboard.down('MetaLeft'); await until(p, () => /lang-5$/.test(window.L.join(' '))).catch(async () => need(false, 'ค้างปุ่มหน้าต่าง พูด ' + await said(p)));
    await p.keyboard.up('MetaLeft'); await bye(p); };
  // ตัวชี้แบบดาว: การ์ดเขียนว่าดาว เสียงพูดว่าลูกศรต้องเงียบและไม่มีปุ่มลำโพง  ใบอื่นพูดตามเดิม
  const star = async () => { const p = await start(0.1); await ev(p, () => { window.Game.app.go('opt:mouse:1'); }); await show(p, 'point');
    await p.waitForTimeout(900); need(await ev(p, () => window.Game.text.news.point[2] !== window.Game.text.points[0].touch), 'ข้อความการ์ดต้องเปลี่ยนตามตัวชี้');
    need(!await said(p) && !await ev(p, () => document.querySelector('.nw .spk')), 'ตัวชี้ดาวต้องไม่พูดว่าลูกศร'); await show(p, 'left'); await wait(p, 'left-0 left-1', 'ใบอื่น'); await bye(p); };
  await Promise.all([all(0)(), all(1)(), all(2)()]); await Promise.all([cut(), idle(), hold(), mute(), lang(), star()]);
};
