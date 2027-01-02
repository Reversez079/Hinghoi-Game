// เสียง (ชุด sound ใน tools/test.js): ฟังไม่ได้ จึงตรวจว่าเรียกเสียงไหน เพลงแบบไหน และเครื่องเสียงทำงานหรือหยุดจริง
module.exports = async ({ open, onPage, until, press, clean, need, DO, bot }) => {
  // นับเครื่องเสียงที่เกมสร้าง
  const spy = () => { const A = window.AudioContext; window.made = []; window.AudioContext = class extends A { constructor(...a) { super(...a);
    window.made.push(this); } }; };
  const get = (p) => p.evaluate(() => ({ ...window.Game.sound.heard, mode: window.Game.sound.mode, ctx: window.made.map((c) => c.state).join() }));
  const loud = async (hash, speed) => { const p = await open({ hash, speed: speed || 2, init: spy }); await p.evaluate(() => {
    window.Game.save.data.opt.sound = 1; }); await p.keyboard.press('Shift'); return p; };
  const mode = (p, m, why) => until(p, (v) => window.Game.sound.mode === v, m, 8000).catch(async () => need(false, `${why} เพลงต้องเป็น "${m}" แต่เป็น ${
    JSON.stringify(await get(p))}`));
  const bye = async (p) => { clean(p); await p.context().close(); };

  // กดปิดเสียงไว้ (รุ่นนี้ on: 1) เปิดเกมใหม่: เล่นจบโดยไม่สร้างเครื่องเสียงเลย
  const MUTE = "localStorage.setItem('hinghoi', JSON.stringify({ t: Date.now(), at: {}, stars: {}, opt: { sound: 0, on: 1 } }));";
  const off = async () => { const p = await open({ hash: '#s1z3', init: `(${spy})();${MUTE}` }); await onPage(p, 'play'); await bot(p); const h = await get(p);
    need(!h.ctx && !h.wake, 'ปิดเสียงต้องไม่สร้างเครื่องเสียง ' + JSON.stringify(h)); await bye(p); };
  // กดปุ่มลำโพงเปิดและปิด เพลงตามหน้า และเสียงครบทั้งโซน
  const zone = async () => { const p = await open({ speed: 2, init: spy }); await onPage(p, 'home'); await press(p, 'map'); await onPage(p, 'map');
    await mode(p, 'full', 'แผนที่ คลิกแรกแล้วต้องมีเพลงเอง'); await press(p, 'book:s1'); need((await get(p)).press, 'กดปุ่มต้องมีเสียง');
      await onPage(p, 'book');
    await press(p, 'zone:s1:3'); await press(p, 'play:s1:3:main'); await onPage(p, 'play'); await mode(p, 'lite', 'ด่านเมาส์');
    await until(p, () => window.Game.scene.open > 0.97 && window.Game.stage.now.bot()); await DO.click(p, { x: 200, y: 600 }); { const h = await get(p);
      need(h.near === 1, 'คลิกพลาดต้องมีเสียงขำหนึ่งครั้ง ' + JSON.stringify(h)); }
    await p.keyboard.press('Escape'); await mode(p, '', 'หน้าพัก'); await press(p, 'resume'); await mode(p, 'lite', 'เล่นต่อ');
    const hits = await p.evaluate(() => window.Game.stage.now.targets.length); await bot(p); const h = await get(p);
    need(h.wake >= hits && h.clear >= 3 && h.star === 1 && h.curtain, 'จบโซนเสียงไม่ครบ ' + JSON.stringify(h)); await mode(p, 'full', 'หน้าจบโซน');
    await press(p, 'sound'); await until(p, () => window.made[0].state === 'suspended', null, 5000).catch(() => need(false, 'ปิดแล้วเครื่องเสียงต้องหยุด'));
    const was = (await get(p)).press; await press(p, 'book:s1:3'); await onPage(p, 'book'); await press(p, 'zone:s1:1'); const end = await get(p);
      need(end.press === was && !end.ctx.includes(','), 'ปิดแล้วยังมีเสียง');
    await bye(p); };
  // โซนพิมพ์ไม่มีเพลง พิมพ์ถูก ผิด และจบคำเสียงต่างกัน
  const type = async () => { const p = await loud('#s4z1'); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot() &&
    window.Game.scene.open > 0.97);
    await mode(p, '', 'โซนพิมพ์'); await p.evaluate(() => { const c = window.Game.stage.now.w.ch[0] === 'q' ? 'KeyZ' : 'KeyQ'; document.body.dispatchEvent(
      new KeyboardEvent('keydown', { code: c, key: c === 'KeyQ' ? 'ๆ' : 'ผ', bubbles: true })); }); let h = await get(p);
    need(h.off === 1 && !h.near, 'พิมพ์ผิดต้องมีเสียงทึบอย่างเดียว ' + JSON.stringify(h)); await bot(p); h = await get(p);
    // บอตกดถี่กว่า 45 มิลลิวินาที เสียงซ้ำจึงรวมเป็นครั้งเดียว จำนวนที่ได้น้อยกว่าจำนวนตัวอักษร
    need(h.key >= 3 && h.word >= 4 && h.star === 1 && !h.wake, 'เสียงพิมพ์ไม่ครบ ' + JSON.stringify(h)); await bye(p); };
  // การ์ดสอนที่ขึ้นในโซนพิมพ์: ทำถูกต้องดังติ๊งเหมือนโซนอื่น
  const card = async () => { const p = await loud('#s4z1'); await onPage(p, 'play'); await p.evaluate(() => { const G = window.Game; G.news.open('home');
      G.app.go('news:home'); G.news.now().view = false; }); await onPage(p, 'news'); await p.keyboard.press('KeyF'); await p.waitForTimeout(150);
    await p.keyboard.press('KeyJ'); await p.waitForTimeout(150); const h = await get(p);
    need(h.wake === 2 && h.star === 1, 'การ์ดในโซนพิมพ์ต้องมีเสียงติ๊ง ' + JSON.stringify(h)); await bye(p); };
  // หยิบ วาง และจอคอมจำลอง
  const hand = async () => { const p = await loud('#s3z2', 4); await onPage(p, 'play'); await bot(p); const h = await get(p);
    need(h.grab >= 4 && h.drop >= 4 && h.wake >= 4, 'ลากต้องมีเสียงหยิบและวาง ' + JSON.stringify(h)); await bye(p); };
  const desk = async () => { const p = await loud('#s1z4', 4); await onPage(p, 'play'); await mode(p, '', 'จอจริง'); await bot(p); const h = await get(p);
    need(h.desk >= 5 && h.wake >= 5 && h.star === 1, 'จอจริงเสียงไม่ครบ ' + JSON.stringify(h)); await bye(p); };
  // เสียงพูด: มีไฟล์ก็พูดพร้อมป้าย ออกจากโซนแล้วหยุด ไฟล์เสียแล้วเกมไม่พัง
  const voice = async () => { const p = await loud('', 4); await onPage(p, 'home'); await p.evaluate(() => { const n = 4000, b = new Uint8Array(44 + n * 2),
      d = new DataView(b.buffer), w = (o, s) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true);
      w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true);
        d.setUint32(28, 16000, true);
      d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, n * 2, true); const u = 'data:audio/wav;base64,' + btoa(
        String.fromCharCode(...b)); window.Game.voices = { s1z1: u, 's1z1-move': u, s1z3: 'data:audio/wav;base64,AAAA' };
      window.location.hash = '#s1z1-move'; });
    await until(p, () => window.Game.sound.heard['พูด s1z1-move'] === 1, null, 9000).catch(() => need(false, 'เริ่มโซนต้องพูดคำสั่งของแบบนั้น'));
    need(!(await get(p))['พูด s1z1'], 'ต้องไม่พูดคำสั่งของแบบอื่น'); await p.evaluate(() => { window.location.hash = '#s1z3'; });
    await until(p, () => window.Game.stage.now && window.Game.stage.now.id === 's1z3' && window.Game.stage.now.bot()); await bye(p); };
  // การ์ดสอน การพัก หรือการเปิดเสียงทีหลัง ต้องไม่ทำให้คำสั่งพูดของโซนหาย
  // ยังปิดเสียงอยู่
  const kept = async () => { const p = await open({ hash: '#s1z1', speed: 1, init: `(${spy})();${MUTE}`, news: true }); await onPage(p, 'news');
    need(!(await get(p))['พูด s1z1'], 'ปิดเสียงต้องไม่พูด'); await p.evaluate(() => { window.Game.save.data.opt.sound = 1; });
    await p.keyboard.press('Shift'); const end = Date.now() + 25000; while (Date.now() < end && !(await get(p))['พูดจบ s1z1']) {
      const s = await p.evaluate(() => (window.Game.app.page === 'news' ? window.Game.news.bot() : null)); if (s) for (const a of s) await DO[a.do](p, a);
      await p.waitForTimeout(120); }
    need((await get(p))['พูดจบ s1z1'] === 1, 'หลังการ์ดสอนต้องพูดคำสั่งจนจบ ' + JSON.stringify(await get(p))); await bye(p);
    const q = await loud('#s3z1', 1); await until(q, () => window.Game.sound.heard['พูด s3z1']); await q.keyboard.press('Escape'); await onPage(q, 'pause');
    await press(q, 'resume'); await until(q, () => window.Game.sound.heard['พูดจบ s3z1'], null, 15000).catch(() => need(false, 'พักแล้วเล่นต่อต้องพูดใหม่')); await bye(q); };
  // เล่นเร็วเท่าบอต เปิดเกมใหม่ มีการ์ดของใหม่คั่น: คำสั่งพูดต้องจบก่อนถึงหน้าจบโซน และปุ่มบนป้ายพูดซ้ำได้
  const whole = async (id) => { const p = await open({ hash: '#' + id, speed: 1, init: spy, news: true }); await p.evaluate(() => { window.Game.save.data.opt.sound = 1; });
    await p.keyboard.press('Shift'); const stop = Date.now() + 45000; let s; do { s = await p.evaluate((id) => { const G = window.Game, st = G.stage.now, h = G.sound.heard;
        return { pg: G.app.page, end: h['พูดจบ ' + id], acts: G.app.page === 'news' ? G.news.bot() : G.app.page === 'play' && st && st.bot && !st.wait ? st.bot() : null }; }, id);
      if (s.acts) for (const a of [].concat(s.acts)) await DO[a.do](p, a).catch(() => 0); await p.waitForTimeout(60); } while (!s.end && s.pg !== 'done' && Date.now() < stop);
    need(s.end, id + ' คำสั่งพูดไม่จบ ' + JSON.stringify(await get(p))); await bye(p); };
  // ปุ่มลำโพงบนป้าย (ไม่ให้บอตเล่น ไม่งั้นโซนจบก่อนได้กด)
  const hear = async () => { const p = await loud('#s1z3', 1), end = (n) => until(p, (m) => window.Game.sound.heard['พูดจบ s1z3'] >= m, n, 15000).catch(() =>
    need(false, n > 1 ? 'ปุ่มบนป้ายต้องพูดซ้ำ' : 'เริ่มโซนต้องพูดจนจบ')); await end(1); await press(p, 'hear'); await end(2); await bye(p); };
  // iPad กับ iPhone: เปิดเสียงได้เฉพาะระหว่างแตะหรือกด (จำลองกติกาของ Safari) นิ้วเพิ่งแตะยังไม่นับ และเสียงถูกพักกลางทางแล้วแตะให้กลับมา
  const safari = () => { const A = window.AudioContext, kind = Object.getOwnPropertyDescriptor(window.BaseAudioContext.prototype, 'state').get;
    const ok = () => { const e = window.event; return !!e && (/^(touchend|click|pointerup|keydown)$/.test(e.type) || (e.type === 'pointerdown' && e.pointerType === 'mouse')); };
    window.made = []; Object.defineProperty(navigator, 'audioSession', { value: { type: 'auto' } });
    window.AudioContext = class extends A { constructor() { super(); this.block = ok() ? '' : 'suspended'; window.made.push(this); }
      get state() { return this.block || kind.call(this); }
      resume() { if (!this.block || ok()) { this.block = ''; return super.resume(); } return Promise.reject(new Error('NotAllowedError')); } }; };
  const tablet = async (name) => { const { defaultBrowserType, ...d } = require('playwright').devices[name], p = await open({ ctx: d, init: safari });
    const runs = (why) => until(p, () => window.made.length === 1 && window.made[0].state === 'running', null, 5000).catch(async () => need(false, `${name} ${why} ${
      JSON.stringify(await get(p))}`));
    need(!(await get(p)).ctx, 'ยังไม่แตะ ต้องไม่สร้างเครื่องเสียง'); await p.tap('[data-share="skip"]'); await onPage(p, 'home');
    await runs('เสียงเปิดอยู่แล้ว แตะทีแรกต้องดัง'); await mode(p, 'full', name);
    need(await p.evaluate(() => navigator.audioSession.type) === 'playback', 'ต้องดังแม้สวิตช์ปิดเสียงเรียกเข้าอยู่');
    await p.evaluate(() => { window.made[0].block = 'interrupted'; }); await p.waitForTimeout(700); await p.tap('[data-go="map"]'); await runs('เสียงถูกพักแล้วแตะต้องกลับมา');
    // เปิดเกมใหม่ทั้งที่เสียงเปิดค้างไว้จากคราวก่อน: แตะทีแรกต้องดังเลย (เคยเงียบตลอดบน iPad)
    await p.reload(); await p.tap('[data-share="skip"]'); await runs('เปิดเกมใหม่ แตะแล้วต้องมีเสียง');
    await bye(p); };
  // สวิตช์เสียงช่วยสอน: ปิดแล้ววิบวับไม่พูด แต่เพลงกับเสียงประกอบยังดัง เปิดเกมใหม่ยังจำ  ปุ่มลำโพงบนป้ายหรือเปิดสวิตช์ = พูดอีก
  const guide = async () => { const p = await open({ speed: 1, init: spy }); await onPage(p, 'home'); const opt = () => p.evaluate(() => window.Game.save.data.opt);
    const spoke = async () => Object.keys(await get(p)).filter((k) => k.startsWith('พูด ')).join(), set = async () => { await p.evaluate(() => window.Game.app.go('set:1')); await onPage(p, 'set'); };
    await set(); await press(p, 'opt:talk:0'); let o = await opt(); need(!o.talk && o.voice === 5 && o.sound, 'ปิดเสียงช่วยสอน ต้องไม่แตะระดับเสียงและเสียงอื่น');
    need(await p.evaluate(() => !!document.querySelector('.loud.off')), 'แถวเสียงพูดต้องจาง'); await p.reload(); await p.waitForSelector('html[data-ready]');
    need(!(await opt()).talk, 'เปิดเกมใหม่ต้องจำ'); await p.evaluate(() => { window.location.hash = '#s1z3'; window.Game.config.news.on = false; }); await onPage(p, 'play');
    await p.keyboard.press('Shift'); await mode(p, 'lite', 'ปิดเสียงช่วยสอน'); await p.waitForTimeout(3000); need(!await spoke(), 'ปิดแล้วยังพูด ' + await spoke());
    await press(p, 'hear'); await until(p, () => window.Game.sound.heard['พูด s1z3']).catch(() => need(false, 'ปุ่มลำโพงบนป้ายต้องพูด')); need((await opt()).talk === 1, 'สวิตช์ต้องเปิดตาม');
    await set(); await press(p, 'opt:talk:0'); need(!await p.evaluate(() => window.Game.sound.talking()), 'ปิดกลางประโยคต้องเงียบทันที');
    await press(p, 'opt:talk:1'); await until(p, () => window.Game.sound.heard['พูด s1z1']).catch(() => need(false, 'เปิดสวิตช์ต้องพูดตัวอย่าง'));
    for (let i = 4; i >= 0; i--) await press(p, 'vol:voice:' + i); o = await opt(); need(!o.talk && !o.voice, 'ลดจนสุดต้องเป็นปิด');
    await press(p, 'opt:talk:1'); o = await opt(); need(o.talk && o.voice === 3, 'เปิดสวิตช์ตอนระดับเป็นศูนย์ ต้องมีเสียง'); await bye(p); };
  await Promise.all([off(), zone(), guide(), type(), card(), hand(), desk(), voice(), kept(), hear(), tablet('iPad (gen 7) landscape'), tablet('iPhone 13 landscape')]);
  try { require('child_process').execFileSync('node', [require('path').join(__dirname, 'voice.js'), '--check'], { stdio: 'pipe' }); }
  catch (e) { need(false, String(e.stderr || e)); }
  const Q = ['s1z1', 's1z3', 's2z1', 's2z4', 's5z2', 's6z4']; await Promise.all([0, 1, 2].map(async (i) => { await whole(Q[i]); await whole(Q[i + 3]); }));
};
