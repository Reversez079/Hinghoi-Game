// ด่าน 7 เมื่อเด็กทำพลาด (ชุด port ใน tools/test.js) ทางที่ถูกบอตปกติตรวจแล้ว
module.exports = async ({ open, onPage, until, press, clean, need, DO }) => {
  const start = async (hash, n) => { const p = await open({ speed: 2 }); await p.evaluate(([h, k]) => { const G = window.Game;
    if (k) G.save.at(h.replace('-2p', ''), k); window.location.hash = '#' + h; }, [hash, n]); await onPage(p, 'play'); await p.mouse.move(640, 700);
  await until(p, () => { const st = window.Game.stage.now; return window.Game.scene.open > 0.97 && st.phase === 'play'
    && (st.desk ? window.Game.desktop.full() : st.targets[0].show >= 1); }); return p; };
  const g = (p, fn, a) => p.evaluate(fn, a), end = async (p) => { clean(p); await p.context().close(); }, say = (s) => JSON.stringify(s);
  const now = (p) => g(p, () => { const st = window.Game.stage.now, h = window.Game.hint.state(); return { hits: st.hits, miss: h.miss, n: st.n,
    phase: st.phase,
    name: st.name, mode: st.mode, page: st.page, roll: st.roll, seen: st.seen, bad: st.bad, memo: st.memo && st.memo.word,
    toast: (document.querySelector('#ui .toast') || {}).textContent }; });
  const play = async (p, fn, why) => { for (let i = 0; i < 90; i++) { if (await g(p, fn)) return; for (const a of await g(p, () => window.Game.stage.now.bot())
    || []) await DO[a.do](p, a); await p.waitForTimeout(90); } need(false, why + ' ' + say(await now(p))); };
  const key = (p, k) => p.keyboard.press(k), type = async (p, s) => { for (const ch of s) await key(p, ch); };

  // คลิกทีเดียวเรือแค่โคลง ฉากแถบล่างกดโปรแกรมอื่นไม่ได้
  const dock = async () => { let p = await start('s7z1'); await DO.click(p, { x: 392, y: 420 }); let s = await now(p); need(!s.hits && s.memo,
    'คลิกทีเดียวต้องบอกว่า 1 จาก 2 ' + say(s)); await until(p, () => window.Game.hint.state().miss === 1); await DO.dblclick(p, { x: 392, y: 420 });
      s = await now(p);
  need(s.hits === 1, 'เคาะสองทีต้องออกเรือ ' + say(s)); await DO.dblclick(p, { x: 392, y: 420 }); s = await now(p); need(s.hits === 1 && !s.miss,
    'ที่ว่างของเรือที่ไปแล้วไม่นับว่าพลาด ' + say(s)); await end(p); p = await start('s7z1', 1); await DO.click(p, { x: 818, y: 512 }); s = await now(p);
  need(s.miss === 1 && !s.hits, 'โปรแกรมอื่นไม่ใช่เบราว์เซอร์ ' + say(s)); await end(p); };
  // เพื่อนออกกลางฉาก เหลือเรือของเพื่อน คนเมาส์ต้องไปต่อเองได้
  const first = async () => { const p = await start('s7z1-2p'); await key(p, 'ArrowRight'); await key(p, 'Enter'); let s = await now(p); need(s.hits === 1,
    'คนแป้นออกเรือก่อนก็ต้องได้ ' + say(s)); await DO.dblclick(p, { x: 392, y: 420 }); s = await now(p); need(s.hits === 2,
      'แล้วคนเมาส์ออกลำที่เหลือ ' + say(s));
    await end(p); };
  const alone = async () => { const p = await start('s7z1-2p'); await DO.dblclick(p, { x: 392, y: 420 }); await until(p,
    () => window.Game.stage.now.hits === 1);
    await press(p, 'pause'); await press(p, 'mode:1'); await onPage(p, 'play'); await play(p, () => window.Game.stage.now.n === 1,
      'เพื่อนออกแล้วต้องเล่นต่อได้');
    await end(p); };
  const tour = async () => { const p = await start('s7z2-2p'), row = { x: 790, y: 482 }; await p.mouse.move(640, 300); await p.mouse.wheel(0, 200);
    let s = await now(p);
    need(!s.roll && s.memo && !s.miss, 'สองคน ล้อเมาส์ต้องเลื่อนไม่ได้ ' + say(s)); await DO.click(p, row); s = await now(p); need(s.seen.length === 2,
      'คลิกลิงก์แล้วต้องไปหน้านั้น ' + say(s)); await DO.click(p, row); s = await now(p); need(!s.miss && s.memo && !s.hits,
        'อยู่หน้านี้แล้วต้องบอก ' + say(s));
    await DO.click(p, { x: 490, y: 482 }); s = await now(p); need(!s.hits && s.page === '', 'กลับหน้าแรกก่อนครบต้องยังไม่จบ ' + say(s)); await play(p, () =>
      window.Game.stage.now.hits === 1, 'กลับหน้าแรกแล้วต้องเที่ยวต่อได้'); await end(p); };
  // ผิดหนึ่งตัว เรือไปเจอทะเลว่างจริง กลับมาแก้เฉพาะตัวที่ผิด
  const url = async () => { const p = await start('s7z3'); await key(p, 'a'); let s = await now(p); need(!s.name && !s.miss && s.memo,
    'ยังไม่คลิกช่องต้องพิมพ์ไม่ได้ ' + say(s)); await DO.click(p, { x: 640, y: 222 }); const u = await g(p, () => window.Game.stage.now.kit.url);
    await DO.char(p, { code: 'KeyA', key: 'ฟ' }); s = await now(p); need(!s.name && s.miss === 1, 'แป้นไทยต้องไม่ขึ้นในที่อยู่ ' + say(s));
    await type(p, u.slice(0, -1) + 'x'); await key(p, 'Enter'); s = await now(p); need(!s.hits && s.bad, 'ผิดหนึ่งตัวต้องไม่ถึงเกาะ ' + say(s)); await until(p,
      () => window.Game.stage.now.lost === null); await key(p, 'Backspace'); await type(p, u.slice(-1)); await key(p, 'Enter'); s = await now(p);
    need(s.hits === 1, 'แก้ตัวเดียวแล้วต้องไปถึง ' + say(s)); await end(p); };
  const beacon = async () => { const p = await start('s7z4', 1); await play(p, () => window.Game.stage.now.mode === 'pick', 'พิมพ์คำค้นแล้วต้องได้ผล');
    const i = await g(p, () => window.Game.stage.now.kit.res.findIndex((r) => !r.ok)); await DO.click(p, { x: 500, y: 255 + i * 112 }); let s = await now(p);
    need(s.mode === 'look' && s.miss === 1, 'ผลที่ไม่ตรงต้องเข้าไปดูได้ ' + say(s)); await DO.click(p, { x: 244, y: 246 }); s = await now(p);
    need(s.mode === 'pick', 'ต้องย้อนกลับมาเลือกใหม่ได้ ' + say(s)); await play(p, () => window.Game.stage.now.n === 2, 'เลือกใหม่แล้วต้องไปต่อ');
      await end(p); };

  // เบราว์เซอร์จำลอง
  const at = (p) => g(p, () => window.Game.desktop.web.now()), hit = async (p, id) => { const o = await g(p, (n) => window.Game.desktop.at(n), id);
    need(o, 'หาไม่เจอ ' + id); await DO.click(p, o); }, put = async (p, id, text) => { await hit(p, id); await key(p, 'Control+a'); await p.keyboard.type(text);
    await key(p, 'Enter'); };
  const wrongBox = async () => { const p = await start('s7z5', 1), u = await g(p, () => window.Game.stage.now.targets[1].at.slice(2));
    await DO.dblclick(p, await g(p, () => window.Game.desktop.at('edge'))); await put(p, 'edge:box', u); let s = await now(p), w = await at(p);
    need(w.kind === 'find' && s.miss === 1 && await p.locator('.wpage .wtip').count() === 1, 'พิมพ์ที่อยู่ผิดช่องต้องได้ผลค้นหาและคำอธิบาย ' + say([s, w]));
    await hit(p, 'edge:r:' + u); s = await now(p); w = await at(p); need(w.url === u && s.toast && s.hits === 0, 'เข้าทางผลค้นหาต้องชวนลองช่องบน ' + say([s,
      w]));
    await put(p, 'edge:addr', u.replace('.', 'x.')); s = await now(p); w = await at(p); need(w.kind === 'none' && s.phase === 'play',
      'ที่อยู่ผิดต้องไม่มีเว็บนี้ ' + say([s, w])); await hit(p, 'edge:back'); need((await at(p)).url === u, 'ย้อนกลับต้องได้หน้าเดิม');
    await put(p, 'edge:addr', ' https:/' + '/' + u.toUpperCase() + '/ '); await play(p, () => window.Game.stage.now.n === 2,
      'พิมพ์ที่อยู่ช่องบนแล้วต้องผ่าน'); await end(p); };
  const seek = async () => { const p = await start('s7z5'), u = await g(p, () => window.Game.stage.now.targets[0].at.slice(2)), w = await g(p, (k) =>
    window.Game.web.sites[k.split('.')[0]].w, u); await DO.dblclick(p, await g(p, () => window.Game.desktop.at('chrome'))); await put(p, 'chrome:box', 'gdkt');
    let s = await now(p); need(s.miss === 1 && await p.locator('.wpage .wtip').count() === 1, 'ไม่พบผลต้องบอกว่าให้ดูภาษา ' + say(s));
    await put(p, 'chrome:addr', w); s = await now(p); need((await at(p)).kind === 'find' && !s.miss, 'ค้นจากช่องบนก็ต้องได้ ' + say(s));
    const other = await g(p, (n) => window.Game.web.find(window.Game.desktop.web.now().q).find((r) => r[1] !== n)[1], u); await hit(p, 'chrome:r:' + other);
    s = await now(p); need(s.miss === 1 && !s.hits, 'เปิดผลที่ไม่ใช่ต้องยังไม่ผ่าน ' + say(s)); await hit(p, 'chrome:back'); await hit(p, 'chrome'); // ไอคอน
    await p.locator('.win.web .wctl button').first().click(); need(await at(p) === null, 'ย่อแล้วต้องไม่นับว่าเปิดอยู่'); await play(p, () =>
      window.Game.stage.now.n === 1, 'ย่ออยู่ต้องเปิดกลับมาเล่นต่อได้'); await end(p); };
  // ทุกที่อยู่ในเกมต้องเปิดได้ ค้นชื่อเกาะแล้วต้องเจอเกาะนั้น และทุกรูปวาดได้
  const all = async () => { const p = await open(), bad = await g(p, () => { const W = window.Game.web, S = window.Art.stories, out = [];
    W.keys.forEach((k) => {
    const hits = W.find(W.name(k)).map((r) => r[1]); if (!hits.includes(W.url(k))) out.push('ค้นไม่เจอ ' + k); hits.forEach((u) => { if (!W.page(u))
      out.push('ผลค้นหาเปิดไม่ได้ ' + u); }); const m = W.page(W.url(k)); m.links.forEach(([, u]) => { const q = W.page(u); if (!q) out.push('ลิงก์เสีย ' + u);
      else q.pics.forEach((w) => { if (!S.includes(w)) out.push('ไม่มีรูป ' + w); }); }); }); return out; }); need(!bad.length, bad.join('\n')); await end(p);
        };
  await Promise.all([dock(), first(), alone(), tour(), url()]); await Promise.all([beacon(), wrongBox(), seek(), all()]);
};
