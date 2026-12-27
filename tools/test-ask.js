// ถามวับ: ลองทุกข้อจนจบ กลับมาที่เดิมได้ทุกชนิดของโซน เลขที่ครูบอก ลิงก์ ปุ่ม ? ที่สั่น และโปสเตอร์หน้าเดียว
module.exports = async (part, { open, onPage, until, press, bot, clean, need, DO }) => {
  const say = (t, job) => job.catch((e) => need(false, `${t}: ${e.message.split('\n').slice(0, 3).join(' ')}`)), now = (p, fn, a) => p.evaluate(fn, a);
  // กลางโซน → ? → ใส่เลขด้วยแป้นจริง → ลอง → กลับมาที่เดิม แล้วเล่นต่อจนจบ
  const trip = async (hash, no, steps, look) => {
    const p = await open({ hash: '#' + hash }), id = hash.split('-')[0]; await onPage(p, 'play'); await bot(p, 60000, async (n) => n >= steps);
    await DO.free(p); await now(p, () => { window.Game.stage.now.mine = 1; }); // ต้องได้โซนก้อนเดิมกลับมา
    const snap = () => now(p, look), a = await snap(); await press(p, 'ask'); await onPage(p, 'ask');
    need(await p.locator('.alist .near').count(), hash + ' ข้อที่เกี่ยวต้องขึ้นก่อน'); await p.keyboard.press('Digit' + String(no)[0]);
    await p.keyboard.press('Digit' + String(no)[1]); await press(p, 'askgo'); await onPage(p, 'answer'); await press(p, 'asktry:' + no);
      await onPage(p, 'play');
    need(await now(p, () => window.Game.stage.now.sid) === 'sq', 'ต้องอยู่ในรอบลอง');
    await bot(p); need((await p.locator('.goal').textContent()).includes('ทำได้แล้ว'), 'จบรอบลองต้องบอกว่าทำได้แล้ว');
    await press(p, 'unask'); await onPage(p, 'play'); const b = await snap();
    need(JSON.stringify(a) === JSON.stringify(b) && await now(p, () => window.Game.stage.now.mine) === 1,
      `${hash} กลับมาไม่ตรงที่เดิม ${JSON.stringify(a)} ${JSON.stringify(b)}`);
    await bot(p); const d = await now(p, () => window.Game.save.data); need((d.stars[id] || []).length, hash + ' กลับมาแล้วเล่นไม่จบ');
    need(!JSON.stringify([d.stars, d.at]).includes('sqz'), 'รอบลองต้องไม่นับดาว'); clean(p); await p.context().close(); };
  const stage = () => { const s = window.Game.stage.now; return [s.id, s.n, s.hits, s.set, s.targets.map((t) => [!!t.done, t.x, t.y])]; },
    type = () => { const s = window.Game.stage.now; return [s.id, s.k, s.w.i, s.w.w, s.hits]; },
    desk = () => { const s = window.Game.stage.now, D = window.Game.desktop, t = document.querySelector('#desk textarea'); return [s.id, s.n, s.hits, D.live,
      t && t.value, Object.keys(D.docs), [...document.querySelectorAll('#desk .win')].map((w) => [w.dataset.app, w.className, w.style.cssText])]; };
  // ทุกข้อ: เปิดได้ มีคำตอบ ลองจบ ปุ่มเล่นยาวไปโซนที่มีจริง
  const each = async (list, two) => { const p = await open(); if (two) await now(p, () => window.Game.players.set(2)); for (const no of list) { await say('ข้อ ' + no, one(p, no)); }
  clean(p); await p.context().close(); };
  const one = async (p, no) => { await now(p, (n) => { location.hash = '#q' + n; }, no); await onPage(p, 'answer');
    const a = await now(p, (n) => { const g = window.Game, q = g.ask.get(n), z = q[4]; return { can: g.ask.can(n), try: q[3],
      far: !z || !z.includes('z') || !!g.stage.zone(z.slice(0, 2), z.slice(3)), wide: q[2].map((t) => t.length) }; }, no);
    need(a.can === !!a.try, `ข้อ ${no} ไม่มีรอบลอง`); need(a.far, `ข้อ ${no} ไม่มีโซนให้เล่นยาว`); need(await p.locator('.apic canvas').count(), 'ไม่มีภาพ');
    need(await now(p, () => [...document.querySelectorAll('.asay p')].every((e) => e.scrollWidth <= e.clientWidth + 1)), `คำตอบข้อ ${no} ล้น`);
    if (!a.can) { await press(p, 'asklist'); await press(p, 'unask'); return; }
    await press(p, 'asktry:' + no); await onPage(p, 'play'); await bot(p, 30000).catch((e) => need(false, `ข้อ ${no} ลองไม่จบ ${e.message}`));
    need(await now(p, () => window.Game.app.page) === 'answer', `ข้อ ${no} ลองไม่จบ`); await press(p, 'unask'); await onPage(p, 'home'); };
  const small = async () => { // เลขผิด Esc ลิงก์กลางโซน ปุ่ม ? สั่น และรอบลองในโหมดสองคน
    const p = await open({ hash: '#s4z1-2p' }); await onPage(p, 'play'); await now(p, () => { window.Game.stage.now.mine = 1; location.hash = '#q53'; });
    await onPage(p, 'answer'); need(!await now(p, () => location.hash), 'ต้องลบเลขออกจากที่อยู่'); await p.keyboard.press('Escape'); await onPage(p, 'play');
    need(await now(p, () => window.Game.stage.now.mine && window.Game.players.two()), 'ลิงก์กลางโซนต้องไม่ทิ้งโซนเดิม'); await press(p, 'ask');
    for (const k of ['9', '9']) await press(p, 'asknum:' + k); await press(p, 'askgo'); need((await p.locator('.toast').textContent()).includes('99'),
      'เลขที่ไม่มีต้องบอก');
    await p.keyboard.press('Numpad1'); await p.keyboard.press('Numpad2'); await p.keyboard.press('Backspace'); await p.keyboard.press('Digit4');
    await p.keyboard.press('Enter'); await onPage(p, 'answer'); need((await p.locator('.ano').textContent()) === '14', 'ใส่เลขด้วยแป้นต้องได้');
    // ในรอบลอง: พัก เริ่มใหม่ ถามข้ออื่น แล้วกลับที่เดิม
    await press(p, 'asktry:14'); await onPage(p, 'play'); await p.keyboard.press('Escape'); await onPage(p, 'pause'); await press(p, 'again');
    await onPage(p, 'play'); await press(p, 'ask'); await press(p, 'ask:23'); await press(p, 'asktry:23'); await onPage(p, 'play');
    need(await now(p, () => window.Game.stage.now.id) === 'sqz23', 'ต้องเปลี่ยนไปลองข้ออื่นได้'); await p.keyboard.press('Escape'); await onPage(p, 'pause');
    await press(p, 'unask'); await onPage(p, 'play'); need(await now(p, () => window.Game.stage.now.mine && window.Game.players.two()),
      'กลับมาต้องเป็นสองคนเหมือนเดิม');
    // ไปเล่นยาวแล้วโซนเดิมต้องถูกเก็บให้เรียบร้อย
    await press(p, 'ask'); await press(p, 'ask:21').catch(() => 0); await now(p, () => window.Game.app.go('asktry:31')); await onPage(p, 'play');
    await now(p, () => window.Game.app.go('play:s1:3:main')); await onPage(p, 'play'); need(await now(p, () => !window.Game.ask.on && !window.Game.ask.held
      && !document.querySelector('#desk').childNodes.length && document.querySelectorAll('.mon').length === 0), 'ไปที่อื่นแล้วต้องไม่เหลือของค้าง');
    // ปุ่ม ? สั่น: ผิดภาษาสองครั้งติด แล้วพิมพ์จบคำจึงหาย
    await now(p, () => { location.hash = '#s4z1'; }); await until(p, () => window.Game.stage.now && window.Game.stage.now.id === 's4z1'
      && window.Game.app.page === 'play' && window.Game.stage.now.bot());
    const th = await now(p, () => window.Game.stage.now.w.ch[0]), code = await now(p, (c) => window.Game.input.find(c).code, th),
      en = await now(p, (c) => window.Game.input.layout[c][0], code), tip = () => p.locator('.btn.tip').count();
    await DO.char(p, { code, key: en }); need(!await tip(), 'ผิดครั้งเดียวยังไม่ต้องสั่น');
    for (let i = 0; i < 6 && !await tip(); i++) { await DO.char(p, { code: 'Backspace', key: 'Backspace' }); await DO.char(p, { code, key: en }); }
    need(await tip() && (await p.locator('.btn.tip').textContent()).includes('22'), 'ผิดภาษาสองครั้งปุ่ม ? ต้องขึ้น 22'); await p.locator('.btn.tip').click();
    await onPage(p, 'answer'); need((await p.locator('.ano').textContent()) === '22', 'กดปุ่มที่ขึ้นเลขต้องเปิดข้อนั้น'); await p.keyboard.press('Escape');
    await onPage(p, 'play'); await until(p, () => { const s = window.Game.stage.now; return s.k > 0 || s.w.i > 0 || s.bot(); });
    for (let i = 0; i < 40 && await tip(); i++) { const s = await now(p, () => window.Game.stage.now.bot()); if (s) for (const a of s) await DO[a.do](p, a);
      else await p.waitForTimeout(30); } need(!await tip(), 'พิมพ์จบคำแล้วเลขต้องหาย');
    // โปสเตอร์หน้าเดียว มีครบทุกข้อ
    await press(p, 'ask'); await press(p, 'poster'); await p.emulateMedia({ media: 'print' }); const s = await now(p,
      () => { const e = document.querySelector('.askpaper'),
      r = e.getBoundingClientRect(); return { n: e.querySelectorAll('section > div').length, all: window.Game.text.asks.length,
        over: [...e.querySelectorAll('section')]
      .filter((x) => x.scrollHeight > x.clientHeight + 1 || x.scrollWidth > x.clientWidth + 1).length, w: r.width, h: r.height,
        shown: [...document.querySelectorAll(
      '.btn, .top, .base')].filter((x) => x.offsetParent).length }; });
    need(s.n === s.all && !s.over && !s.shown && s.w > 1100 && s.h > 780, 'โปสเตอร์ ' + JSON.stringify(s)); const pdf = (await p.pdf({ preferCSSPageSize: true,
      printBackground: true })).toString('latin1'); need((pdf.match(/\/Type\s*\/Page\b/g) || []).length === 1, 'โปสเตอร์ต้องพอดีหน้าเดียว'); clean(p);
    await p.context().close(); };
  // แยกเป็นสี่ชุดให้รันพร้อมกันได้: 0-2 ลองทุกข้อ 2p0-2p2 สองคน  back กลับที่เดิม  '' หน้าถามวับ
  if (part === 'back') { await Promise.all([['s1z3', 21, 3, stage], ['s4z1', 21, 4, type], ['s6z6', 31, 3, desk], ['s5z1-2p', 25, 2, stage],
    ['s7z5', 53, 2, desk]].map((a) => say(a[0], trip(...a)))); return; }
  if (part === '') { await small(); return; }
  const two = /^2p/.test(part), n = +String(part).slice(-1), p = await open(), all = await now(p, () => window.Game.text.asks.map((a) => a[0])); await p.context().close(); await each(all.filter((_, j) => j % 3
    === n), two);
};
