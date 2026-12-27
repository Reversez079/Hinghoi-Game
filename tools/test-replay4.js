// วิธีเล่นซ้ำของด่าน 4 และแป้นตัวเลขในลานซ้อม: ทำพลาดแล้วเกมตอบถูก ไม่เฉลยก่อนเวลา และสองคนต้องช่วยกัน (ชุด replay4 ใน tools/test.js)
module.exports = async ({ open, onPage, until, good, clean, need, DO }) => {
  const start = async (hash) => { const p = await open({ hash, speed: 3 }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot());
    p.see = () => p.evaluate(() => { const s = window.Game.stage.now; return { i: s.w.i, w: s.w.w, k: s.k, why: s.w.why, hot: s.hot().join(), phase: s.phase,
      locked: s.locked(), miss: window.Game.hint.state().miss, len: s.w.ch.length, goal: s.goal }; });
    p.hit = (code, key, num) => DO.char(p, { code, key, num }); p.ready = () => until(p, () => window.Game.stage.now.bot());
    p.type = async (w) => { for (const ch of w) await p.hit(...await p.evaluate((x) => [window.Game.input.find(x).code, x], ch)); }; return p; };
  const end = async (p) => { clean(p); await p.context().close(); };

  // คำทุกคำมีภาพ กดได้โดยไม่ใช้ Shift ท่าทางครบทุกคำ และประโยคที่แต่งได้ทุกประโยคพอดีจอ
  const data = async () => { const p = await open(), bad = await p.evaluate(() => { const G = window.Game, I = G.input, A = window.Art.stories, T = G.text,
    out = [],
    can = (w) => { if ([...w].some((ch) => !I.find(ch) || I.find(ch).shift)) out.push(w + ' ต้องกด Shift'); }, [who, act, what] = T.tell;
    [...who, ...what, ...Object.values(T.story).flatMap((s) => s.w)].forEach((w) => { can(w); if (!A.includes(w)) out.push(w + ' ไม่มีภาพ'); });
    act.forEach((w) => { can(w); if (!G.typing.acts.includes(w)) out.push(w + ' ไม่มีท่าทาง'); });
    who.forEach((a) => act.forEach((b) => what.forEach((c) => { const n = G.typing.group([...(a + b + c)]).length; if (640 / (n * 1.12) < 50) out.push(a + b + c
      + ' ยาวไป'); }))); return out; }); need(!bad.length, bad.join('\n')); await end(p); };

  // ป้ายร้าน: ไม่บอกว่าต้องกด Shift จนกว่าจะผิด  สองคนแขวนผิดร้านไม่ติด
  const shop = async () => { const p = await start('#s4z3-order'); let s; for (;;) { await p.ready(); s = await p.see(); if (/^[A-Z][a-z]/.test(s.w)) break;
    await good(p); }
    need(!/Shift|Caps/.test(s.hot), 'ป้ายร้าน: ต้องให้คิดเองก่อน ' + s.hot); await p.hit('Key' + s.w[0], s.w[0].toLowerCase()); s = await p.see();
    need(s.why === 'shift' && /Shift/.test(s.hot), 'ป้ายร้าน: ผิดแล้วต้องบอก Shift ' + JSON.stringify(s)); await end(p); };
  const hang = async () => { const p = await start('#s4z3-order-2p'); let s = await p.see(); await p.type(s.w); s = await p.see();
    need(s.phase === 'hang' && s.k === 0,
    'ป้ายร้าน: พิมพ์จบต้องรอเพื่อนแขวน ' + JSON.stringify(s)); const at = await p.evaluate(() => { const b = window.Game.stage.now.bot()[0], x = b.to[0][0];
    return { ...b, bad: [[x === 330 ? 520 : 330, b.to[0][1]]] }; });
  await DO.drag(p, { x: at.x, y: at.y, to: at.bad }); s = await p.see(); need(s.phase === 'hang' && s.miss === 1,
    'ป้ายร้าน: แขวนผิดร้านต้องไม่ติด ' + JSON.stringify(s));
    await DO.drag(p, at); s = await p.see(); need(s.phase !== 'hang', 'ป้ายร้าน: แขวนถูกแล้วต้องไปต่อ'); await end(p); };
  // เพื่อนออกไปตอนรอแขวน เกมต้องไม่ค้าง
  const left = async () => { const p = await start('#s4z3-order-2p'); await p.type((await p.see()).w); await p.evaluate(() => window.Game.players.set(1));
    await until(p, () => window.Game.stage.now.k === 1); await end(p); };
  // หอมืด: ไม่ชี้ปุ่ม ไฟติดอยู่แล้วพิมพ์ตัวเล็ก ต้องบอกให้ปิดไฟ
  const night = async () => { const p = await start('#s4z3-dark'); let s = await p.see(); need(!s.hot, 'หอมืด: ห้ามเฉลยปุ่ม ' + s.hot);
    for (;;) { await p.ready(); s = await p.see(); if (/^[a-z]/.test(s.w)) break; await good(p); } const up = s.w[0].toUpperCase();
    await p.evaluate(([code, key]) => document.body.dispatchEvent(new KeyboardEvent('keydown', { code, key, modifierCapsLock: true, bubbles: true })),
      ['Key' + up, up]);
    s = await p.see(); need(s.why === 'caps' && s.hot === 'Caps', 'หอมืด: ไฟค้างต้องชี้ Caps ' + JSON.stringify(s)); await end(p); };
  // ขายผลไม้สองคน: หยิบผิดผลไม่ได้ ยังไม่หยิบกดราคาไม่ได้
  const sell = async () => { const p = await start('#s4z4-order-2p'); let s = await p.see(); await p.hit('Numpad' + s.w[0], s.w[0], true);
    need((await p.see()).i === 0,
    'ขายผลไม้: ต้องรอเพื่อนหยิบ'); const b = await p.evaluate(() => window.Game.stage.now.bot()[0]); await DO.click(p, { x: b.x === 370 ? 500 : 370, y: b.y });
  s = await p.see(); need(s.locked && s.miss === 1, 'ขายผลไม้: หยิบผิดผลต้องไม่ติด ' + JSON.stringify(s)); await DO.click(p, b);
    await until(p, () => !window.Game.stage.now.locked()); await end(p); };
  // จำรหัส: ไม่ชี้ปุ่มจนกว่าจะผิด  สองคนกดแทนกันไม่ได้
  const recall = async () => { const p = await start('#s4z4-memo'); await p.hit('NumLock', 'NumLock', true); let s = await p.see();
    need(!s.hot, 'จำรหัส: ห้ามเฉลย ' + s.hot);
    const no = s.w[0] === '9' ? '8' : '9'; await p.hit('Numpad' + no, no, true); s = await p.see();
      need(s.hot === s.w[0], 'จำรหัส: ผิดแล้วต้องช่วย ' + JSON.stringify(s));
    await p.click('[data-go="look"]'); need((await p.see()).phase === 'show', 'จำรหัส: ต้องดูใหม่ได้'); await p.ready(); await end(p);
    const q = await start('#s4z4-memo-2p'); s = await q.see(); await q.hit('Numpad' + s.w[0], s.w[0], true);
      need((await q.see()).i === 0, 'จำรหัส: ตาคนเมาส์ คนแป้นกดแทนไม่ได้');
    await good(q); s = await q.see(); need(s.i === 1 && !s.locked, 'จำรหัส: คลิกแล้วเป็นตาคนแป้น ' + JSON.stringify(s)); const b = await q.evaluate((n) =>
      window.Game.typing.padAt(n), s.w[1]); await DO.click(q, { x: b[0], y: b[1] }); need((await q.see()).i === 1, 'จำรหัส: ตาคนแป้น คลิกแทนไม่ได้');
        await good(q);
    need((await q.see()).i === 2, 'จำรหัส: คนแป้นกดแล้วไปต่อ'); await end(q); };
  // ภาพเล่าเรื่องสองคน: ปล่อยนอกภาพไม่หาย วางตรงไหนอยู่ตรงนั้น
  const paint = async () => { const p = await start('#s4z5-pic-2p'); await p.type((await p.see()).w);
    const b = await p.evaluate(() => window.Game.stage.now.bot()[0]);
    await DO.drag(p, { x: b.x, y: b.y, to: [[250, 300]] }); let s = await p.see(); need(s.phase === 'hang' && !s.miss,
      'ภาพ: ปล่อยนอกภาพต้องได้ลองใหม่ ' + JSON.stringify(s));
    await DO.drag(p, { x: b.x, y: b.y, to: [[520, 220]] }); const at = await p.evaluate(() => window.Game.stage.now.put[0]);
      need(at && Math.abs(at[0] - 520) < 3,
      'ภาพ: ต้องอยู่ตรงที่วาง ' + at); await end(p); };
  // แต่งประโยค: เปลี่ยนใจได้ก่อนเลือกครบ และได้พิมพ์ประโยคที่เลือกจริง
  const tell = async () => { const p = await start('#s4z5-make'); const at = (x, r) => ({ x, y: 177 + r * 62 }); await p.hit('KeyD', 'ก');
    need((await p.see()).i === 0,
    'แต่งประโยค: ยังไม่เลือกครบพิมพ์ไม่ได้'); for (const [x, r] of [[420, 0], [420, 2], [640, 1], [860, 0]]) await DO.click(p, at(x, r));
  const w = await p.evaluate(() => { const [a, b, c] = window.Game.stage.now.sets[0]; return a[2] + b[1] + c[0]; }), s = await p.see();
    need(s.w === w && !s.locked, `แต่งประโยค: ต้องได้ ${w} ` + JSON.stringify(s)); await p.type(w);
      need((await p.see()).phase === 'clear', 'แต่งประโยค: พิมพ์จบแล้วต้องแสดง');
    await end(p); };
  // ใบไม้: พิมพ์ขึ้นต้นใบไหนได้ใบนั้น
  const peel = async () => { const p = await start('#s4z1-pic'); const w = await p.evaluate(() => window.Game.stage.now.words[5]); await p.type(w[0]);
    const s = await p.see();
    need(s.w === w && s.i === 1, `ใบไม้: พิมพ์ ${w[0]} ต้องได้ ${w} ` + JSON.stringify(s)); await end(p); };
  // ลานซ้อมแป้นตัวเลข: จบรอบได้ 100% ปุ่มที่ผิดบ่อยขึ้นเป็นตัวเลข และไม่ปนกับแป้นอังกฤษ
  const nums = async () => { for (const [hash, slip] of [['#sl-num', true], ['#sl-num-2p', false]]) { const p = await start(hash);
    if (slip) { const s = await p.see(),
    no = s.w[0] === '9' ? '8' : '9'; await p.hit('Numpad' + no, no, true); }
  await p.evaluate(() => { window.Game.config.speed = 10; }); while (await p.evaluate(() => window.Game.app.page) === 'play') {
    if (await p.evaluate(() => !!window.Game.stage.now.bot()))
    await good(p); else await p.waitForTimeout(20); } await onPage(p, 'yardDone'); const r = await p.evaluate(() => window.Game.stage.now.score);
    need(slip ? r.acc < 100 && r.weak.every((d) => /\d/.test(d)) : r.acc === 100, hash + ' ผลผิด ' + JSON.stringify(r)); await end(p); } };
  await Promise.all([data(), shop(), hang(), left()]); await Promise.all([night(), sell(), recall(), paint()]); await Promise.all([tell(), peel(), nums()]);
};
