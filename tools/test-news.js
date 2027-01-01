// ชุดของการ์ดของใหม่: ทุกใบทำตามด้วยท่าจริงแล้วจบ ขึ้นเองก่อนใช้ครั้งแรกครั้งเดียว และดูซ้ำได้จากปุ่ม ?
module.exports = ({ need, open, onPage, press, until, DO, clean }) => {
  const now = (p, fn, a) => p.evaluate(fn, a), step = async (p, ms = 15000) => { const end = Date.now() + ms;
    while (await now(p, () => window.Game.app.page === 'news' && !!window.Game.news.now())) { need(Date.now() < end, 'การ์ดไม่จบ ' + await now(p,
      () => JSON.stringify(window.Game.news.now())));
    const s = await now(p, () => window.Game.news.bot()); if (!s) { await p.waitForTimeout(60); continue; } for (const one of s) await DO[one.do](p, one);
    await p.waitForTimeout(/wheel|dbl/.test(s[0].do) ? 300 : 30); } };
  const show = async (p, k) => { await now(p, (n) => { const G = window.Game; G.news.open(n); G.app.go('news:' + n); G.news.now().view = false; }, k); };
  // ทุกใบ แบ่งเป็นสามส่วนให้รันพร้อมกัน
  const all = (part) => async () => { const p = await open({ hash: '#s1z3', speed: 3 }); await onPage(p, 'play');
    const keys = await now(p, () => Object.keys(window.Game.newsPics)
    .filter((k) => k !== 'load'));
  need(keys.length >= 30, 'การ์ดหาย'); for (const k of keys.filter((_, i) => i % 3 === part)) { await show(p, k); await onPage(p, 'news');
    await step(p).catch((e) => {
    throw new Error(k + ' ' + e.message); }); await onPage(p, 'play');
  const over = await now(p, () => window.Game.save.any()); need(!over, 'การ์ดต้องไม่ให้ดาว'); } clean(p); await p.context().close(); };
  // ขึ้นเองก่อนใช้ ทำครบแล้วเล่นต่อ เข้าอีกครั้งไม่ขึ้น คนใหม่มาเล่นขึ้นอีก
  const flow = async () => { const p = await open({ hash: '#s2z2', speed: 3, news: true }); await onPage(p, 'news');
    const k = () => now(p, () => window.Game.news.now().k);
    need(await k() === 'wheel', 'ลิฟต์ต้องแนะนำล้อก่อน ' + await k()); await DO.click(p, { x: 500, y: 300 });
      need(await now(p, () => window.Game.news.now().i) === 0, 'คลิกไม่ใช่หมุนล้อ');
    await p.keyboard.press('Escape'); await onPage(p, 'pause'); await press(p, 'resume'); await onPage(p, 'news'); await step(p); await onPage(p, 'play');
    await press(p, 'ask'); await onPage(p, 'ask'); await press(p, 'news:wheel'); await onPage(p, 'news'); await press(p, 'newsoff'); await onPage(p, 'play');
    await now(p, () => window.Game.app.go('play:s2:2:main')); await until(p, () => window.Game.app.page === 'play'); await p.waitForTimeout(900);
    need(await now(p, () => window.Game.app.page) === 'play', 'การ์ดเดิมต้องไม่ขึ้นซ้ำ'); await now(p, () => window.Game.app.go('play:s5:1:main'));
      const got = [];
    for (let i = 0; i < 4; i++) { const ok = await until(p, () => window.Game.app.page === 'news', null, i < 3 ? 12000 : 3500).then(() => 1, () => 0); if (!ok) break;
      got.push(await k()); await step(p); }
    need(got.join() === 'point,left,shut', 'หอหน้าต่างแนะนำผิด ' + got); clean(p); await p.context().close(); };
  // ปุ่มข้ามขึ้นเมื่อทำไม่ได้นาน และโซนพิมพ์แนะนำทีละปุ่มตอนถึงตา
  const skip = async () => { const p = await open({ hash: '#s4z1', speed: 6, news: true }); await onPage(p, 'news');
    need(await now(p, () => window.Game.news.now().k) === 'home', 'ต้องแนะนำแป้นเหย้าก่อน');
    await p.waitForSelector('.nskip:not([hidden])', { timeout: 8000 }); await press(p, 'newsoff');
    // กลับไปเล่นแล้วการ์ดเปลี่ยนภาษาขึ้นต่อแทบทันที เห็นหน้าไหนก่อนก็ได้
    await until(p, () => window.Game.app.page === 'play' || (window.Game.news.now() || {}).k === 'lang'); clean(p);
      await p.context().close(); };
  // การ์ดเปลี่ยนภาษา: ขึ้นก่อนพิมพ์คำแรก ข้ามไม่ได้ ผ่านจากตัวที่ได้จริงแม้เครื่องไม่ส่งปุ่มเปลี่ยนภาษามา และไม่ขังเด็กเมื่อเปลี่ยนไม่ได้
  const F = (key) => ({ code: 'KeyF', key }), lang = async () => { const at = (p) => now(p, () => { const n = window.Game.news.now(), s = n && n.s; return s && { i: s.i,
      from: s.from, to: s.to, bad: s.bad, say: document.querySelector('.sy').textContent, skip: !document.querySelector('.nskip').hidden }; });
    const enter = async (hash) => { const p = await open({ hash, speed: 3, news: true }); await onPage(p, 'news'); if (await now(p, () => window.Game.news.now().k) === 'home') {
      await step(p); await onPage(p, 'play'); await onPage(p, 'news'); } need(await now(p, () => window.Game.news.now().k) === 'lang', hash + ' ต้องสอนเปลี่ยนภาษาก่อนพิมพ์');
    need((await at(p)).from === 'en', 'พิมพ์มาแล้วต้องรู้ภาษาเลย'); await now(p, () => { const G = window.Game, n = G.news.now(); G.input.lang = null; // เหมือนยังไม่เคยพิมพ์
      G.newsLang.open(n); G.news.paint(); });
    return p; };
    const blind = async () => { const p = await enter('#s4z1'); let a = await at(p); need(!a.from && !a.skip, 'ยังไม่รู้ภาษาและห้ามมีปุ่มข้าม');
      await p.waitForTimeout(6000); need(!(await at(p)).skip, 'รอเฉย ๆ ต้องไม่มีปุ่มข้าม'); await DO.char(p, F('ด')); need((await at(p)).from === 'th', 'ต้องรู้ว่าเป็นไทย');
      const row = () => now(p, () => [document.querySelector('.wk').textContent, document.querySelector('.beats .on').textContent,
        document.querySelectorAll('.beats .done').length].join('|'));
      need(/ดูมือ.*ตัวหนอน/.test(await row()), 'ต้องสาธิตกดตัวหนอน ' + await row());
      await until(p, () => /กด ด$/.test(document.querySelector('.beats .on').textContent), null, 4000); need((await row()).endsWith('|0'), 'ยังไม่ติ๊ก');
      await DO.char(p, F('ด')); a = await at(p); need(a.bad === 1 && /ยังเป็นไทย/.test(a.say), 'ไม่เปลี่ยนต้องบอก'); await DO.char(p, F('f')); // ไม่เห็นปุ่มตัวหนอนเลย
      need((await at(p)).to === 'en', 'ได้ f ต้องผ่าน'); await until(p, () => window.Game.news.now().s.i === 1); need((await at(p)).from === 'en', 'แบบที่ 2 เริ่มจากอังกฤษ');
      await DO.char(p, F('ด')); await onPage(p, 'play'); await p.waitForTimeout(1200); need(await now(p, () => window.Game.app.page) === 'play', 'สอนครั้งเดียว');
      clean(p); await p.context().close(); };
    const broken = async () => { const p = await enter('#s4z2'); await DO.char(p, F('ด')); for (let i = 0; i < 3; i++) { await DO.char(p, { code: 'Backquote', key: '_' });
      await DO.char(p, F('ด')); } await until(p, () => window.Game.news.now().s.i === 1); need(await now(p, () => !window.Game.typing.grave()), 'ต้องจำว่าตัวหนอนใช้ไม่ได้');
      need(!(await at(p)).skip, 'แบบที่ 2 ยังข้ามไม่ได้'); for (let i = 0; i < 3; i++) await DO.char(p, F('ด')); need((await at(p)).skip, 'ไม่ได้ทั้งสองแบบต้องข้ามได้');
      await press(p, 'newsoff'); await onPage(p, 'play'); clean(p); await p.context().close(); };
    await Promise.all([blind(), broken()]); };
  // จับแล้วลาก: ภาพต้องขยับตามทันที ลากสั้นแบบเด็กก็ผ่าน คลิกเฉย ๆ ไม่ผ่านแต่บอกวิธี
  const grab = async () => { const p = await open({ hash: '#s5z3', speed: 1 }); await onPage(p, 'play');
    const pic = () => now(p, () => { const v = document.querySelector('.pz canvas'), d = v.getContext('2d').getImageData(0, 0, v.width, v.height).data; let h = 0;
      for (let i = 0; i < d.length; i += 44) h = (h * 31 + d[i]) | 0; return h; }), at = () => now(p, () => window.Game.news.now() && window.Game.news.now().i);
    for (const [k, x, y, dx, dy] of [['edge', 390, 210, 34, 20], ['edge', 390, 210, -40, -24], ['edge', 340, 170, 60, 30], ['mark1', 96, 138, 80, 0], ['hold', 400, 160, 50, 0]]) {
      await show(p, k); await onPage(p, 'news'); const [ox, oy] = await now(p, (n) => [150 + (980 - window.Game.newsPics[n].w) / 2, 184], k), t = `${k} ${dx} `;
      const was = await pic(); await DO.click(p, { x: ox + x, y: oy + y }); need(await at() === 0, t + 'คลิกเฉย ๆ ต้องไม่ผ่าน');
      need(await p.locator('.do .hop').count(), t + 'ลากสั้นไปต้องชี้ที่วิธีทำ'); await DO.move(p, { x: ox + x, y: oy + y }); await p.mouse.down();
      await DO.move(p, { x: ox + x + dx, y: oy + y + dy }); await p.waitForTimeout(120); if (k !== 'hold') need(await pic() !== was, t + 'ภาพต้องขยับตามเมาส์');
      await p.mouse.up(); need(await at() === 1, t + 'ลากเท่านี้ต้องผ่าน'); await now(p, () => window.Game.app.go('newsoff')); await onPage(p, 'play'); }
    clean(p); await p.context().close(); };
  // ปุ่มหน้าต่าง + Space: เคาะ Space ก่อนต้องเตือน ค้างแล้วเคาะจึงไปจังหวะต่อไป และป้ายในโซนพิมพ์แยกสองอัน
  const hold = async () => { const p = await open({ hash: '#s4z1', speed: 2 }); await onPage(p, 'play'); await show(p, 'lang'); await onPage(p, 'news');
    await now(p, () => { const G = window.Game, n = G.news.now(); n.s = { ways: [1], i: 0, from: 'th', ch: 'ด', to: null, bad: 0, saw: false, wait: 0 }; G.news.paint(); });
    const see = () => now(p, () => { const q = (s) => document.querySelector('#ui ' + s); return [q('.wk').textContent, q('.beats .on').textContent, q('.sy').hidden]; });
    let a = await see(); need(/Win/.test(a[0]) && /^1/.test(a[1]) && a[2], 'เริ่มที่จังหวะ 1 ' + a);
    await p.keyboard.down('Space'); a = await see(); need(/ค้างไว้ก่อน/.test(a[0]) && /^1/.test(a[1]), 'Space ก่อนต้องเตือน ' + a);
    await p.keyboard.down('Meta'); a = await see(); need(/ค้างไว้ก่อน/.test(a[0]), 'ยังค้าง Space อยู่ต้องยังเตือน ' + a); await p.keyboard.up('Space'); await p.keyboard.up('Meta');
    // กด ⊞ อย่างเดียวแล้วปล่อย หรือเมนูเริ่มเด้ง ต้องไม่ติ๊กผ่าน Space
    await p.keyboard.press('Meta'); await p.waitForTimeout(500); a = await see(); need(/^1/.test(a[1]), '⊞ อย่างเดียวต้องกลับจังหวะ 1 ' + a);
    await p.keyboard.down('Meta'); await now(p, () => window.dispatchEvent(new Event('blur'))); await p.waitForTimeout(150); a = await see();
    need(/^1/.test(a[1]), 'เมนูเริ่มเด้งต้องไม่ติ๊ก Space ' + a); await p.keyboard.up('Meta');
    await p.waitForTimeout(400); await p.keyboard.down('Meta'); await p.waitForTimeout(150);
    a = await see(); need(/ค้างไว้ แล้วกด Spacebar/.test(a[0]) && /^1/.test(a[1]) && /ค้างอยู่/.test(a[1]), 'ค้างอยู่ต้องยังไม่ติ๊กถูก ' + a);
    need(await now(p, () => !document.querySelector('.beats .done') && window.Game.input.holding()), 'ระหว่างค้างห้ามมีขั้นที่เสร็จ');
    await until(p, () => /กด 1 ทีพอ/.test(document.querySelector('.wk').textContent), null, 4000); // ไม่ปล่อย Spacebar นานเกิน ต้องเตือน
    await p.keyboard.press('Space'); a = await see(); need(/^3/.test(a[1]), 'เคาะแล้วไปจังหวะ 3 ' + a); await p.keyboard.up('Meta');
    await DO.char(p, { code: 'KeyF', key: 'f' }); await onPage(p, 'play');
    const two = await now(p, () => { const U = window.Art.board, got = [], put = U.put; U.put = (c, k) => got.push(k);
      U.putSign(null, 640, 400, 'up', window.Game.text.type.win, 'key'); U.put = put; return got.join(); });
    need(/1 {2}กด/.test(two) && /2 {2}กด Spacebar/.test(two), 'ป้ายต้องแยกสองอัน ' + two); clean(p); await p.context().close(); };
  // ปุ่มกดค้างอื่น (Shift Ctrl): กดค้างแล้วต้องมีมือกดปุ่มจมกับป้ายอย่าปล่อย ปล่อยแล้วกลับเหมือนเดิม  และการ์ด Caps Lock
  const grip = async () => { const p = await open({ hash: '#s4z1', speed: 2 }); await onPage(p, 'play');
    const say = () => now(p, () => [document.querySelector('.do p').textContent, document.querySelector('.pz b').hidden].join('|'));
    for (const [k, code, key] of [['shift', 'ShiftRight', 'A'], ['shift', 'ShiftLeft', 'A'], ['copy', 'ControlLeft', 'C']]) { await show(p, k); await onPage(p, 'news');
      const was = await say(); need(/ค้าง แล้วกด/.test(was) && was.endsWith('false'), k + ' ก่อนกด ' + was); await p.keyboard.down(code);
      await until(p, () => /^ค้างไว้/.test(document.querySelector('.do p').textContent)); need((await say()) === `ค้างไว้ แล้วกด ${key} 1 ที|true`, await say());
      await p.keyboard.up(code); await until(p, () => !document.querySelector('.pz b').hidden); need(await say() === was, 'ปล่อยแล้วต้องกลับ ' + await say());
      await now(p, () => window.Game.app.go('newsoff')); await onPage(p, 'play'); }
    // ไฟติดมาก่อนเปิดการ์ด: กดครั้งแรกเป็นการดับไฟ ยังไม่นับ
    await now(p, () => { window.Game.input.caps = true; }); await show(p, 'caps'); await onPage(p, 'news'); const i = () => now(p, () => window.Game.news.now().i);
    await p.keyboard.press('CapsLock'); need(await i() === 0, 'ดับไฟยังไม่นับ'); await p.keyboard.press('CapsLock'); need(await i() === 1, 'ไฟติดต้องนับ');
    await now(p, () => window.Game.app.go('newsoff')); clean(p); await p.context().close();
    // โซนพิมพ์: บอกทีละจังหวะ และบอกให้ปล่อยเมื่อพิมพ์ตัวใหญ่ได้แล้ว
    const z = await open({ hash: '#sl-shift-en', speed: 2 }); await onPage(z, 'play'); await now(z, () => { const U = window.Art.board, H = window.Art.hold, f = U.putSign,
      k = H.key; window.said = {}; U.putSign = (...a) => { window.said[a[4]] = performance.now(); f(...a); };
      H.key = (c, n, o) => { window.said[n + (o.bare ? ' จม' : ' มือ')] = performance.now(); k(c, n, o); }; });
    const said = async (...w) => { for (const one of w) await z.waitForFunction((s) => performance.now() - (window.said[s] || -999) < 200, one, { timeout: 6000 })
      .catch(() => { throw new Error('ไม่เห็น ' + one); }); }, st = () => now(z, () => { const s = window.Game.stage.now; return { ch: s.w.ch[s.w.i], hold: s.hot()[1] }; });
    const { ch, hold: h } = await st(), code = h === 'ShiftR' ? 'ShiftRight' : 'ShiftLeft'; await said('กด Shift ค้างไว้'); await z.keyboard.down(code);
    await said('อย่าปล่อย', `กด ${ch} 1 ที`, h + ' มือ'); await z.keyboard.press('Key' + ch); await said('เก่งมาก! ปล่อยมือได้แล้ว', h + ' จม'); await z.keyboard.up(code);
    clean(z); await z.context().close(); };
  // ลำดับปุ่มแบบเครื่องห้องคอม: เห็นปุ่มหน้าต่างแค่ตอนกด เห็น Space แค่ตอนปล่อย แล้ว Space ที่พิมพ์ต่อไปต้องไม่นับเป็นเปลี่ยนภาษา
  const lab = async () => { const p = await open({ hash: '#s4z1', speed: 2 }); await onPage(p, 'play');
    const send = (type, code, meta) => now(p, (a) => { window.dispatchEvent(new KeyboardEvent(a[0], { code: a[1], key: a[1], metaKey: a[2] }));
      const In = window.Game.input; return [In.lang, In.guess, [...In.keys].join()].join('|'); }, [type, code, meta]);
    await now(p, () => { const In = window.Game.input; In.lang = 'th'; In.guess = ''; });
    await send('keydown', 'MetaLeft', true); let a = await send('keyup', 'Space', true); need(/^en\|true\|MetaLeft/.test(a), 'ปล่อย Space ต้องรู้ว่าเปลี่ยน ' + a);
    a = await send('keydown', 'KeyA', false); need(!/Meta/.test(a), 'ปุ่มถัดไปต้องลืมปุ่มหน้าต่าง ' + a); await send('keyup', 'KeyA', false);
    await now(p, () => { window.Game.input.guess = false; }); a = await send('keydown', 'Space', false); a = await send('keyup', 'Space', false);
    need(/^en\|false\|/.test(a), 'Space ธรรมดาต้องไม่นับเป็นเปลี่ยนภาษา ' + a); clean(p); await p.context().close(); };
  return { newslab: lab, newshold: hold, newsgrip: grip, newsgrab: grab, newslang: lang, news1: all(0), news2: all(1), news3: all(2), newsflow: async () => { await Promise.all([flow(), skip()]); } };
};
