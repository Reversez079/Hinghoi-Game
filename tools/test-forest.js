// ด่าน 4: ทำพลาดในโซนพิมพ์แต่ละแบบ เกมบอกสาเหตุถูก ไม่เฉลยก่อนเวลา และสองคนต้องช่วยกัน (ชุด forest ใน tools/test.js)
module.exports = async ({ open, onPage, until, good, clean, need, DO }) => {
  const start = async (hash, two) => { const p = await open({ hash, speed: 3 }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot());
    p.see = () => p.evaluate(() => { const s = window.Game.stage.now, I = window.Game.input; return { i: s.w.i, w: s.w.w, k: s.k, why: s.w.why,
      stuck: s.w.stuck,
      hot: s.hot().join(), locked: s.locked(), goal: s.goal, dark: window.Game.scene.dark, miss: window.Game.hint.state().miss, num: I.num,
      len: s.w.ch.length, two: window.Game.players.two() }; });
    p.hit = (code, key, num) => DO.char(p, { code, key, num }); need((await p.see()).two === !!two, hash + ' จำนวนคนผิด'); return p; };
  const end = async (p) => { clean(p); await p.context().close(); };

  // คำทุกคำกดได้โดยไม่ใช้ Shift อยู่ในแถวที่บอก และตรงกับเรื่องที่ฝึก
  const data = async () => { const p = await open(), bad = await p.evaluate(() => { const G = window.Game, I = G.input, F = G.text.forest, B = G.text.bridge,
    out = [];
    const each = (name, list, ok) => { if (new Set(list).size !== list.length) out.push(name + ' มีคำซ้ำ');
      list.forEach((w) => { const f = [...w].map((ch) => I.find(ch));
      if (f.some((k) => !k || k.shift)) out.push(`${name} ${w} ต้องกด Shift`); else if (!ok(w, f)) out.push(`${name} ${w} ไม่ตรงกลุ่ม`); }); };
    const home = (w, f) => f.every((k) => /^(Key[ASDFGHJKL]|Semicolon|Quote)$/.test(k.code)), tone = /[่้๊๋]/, vowel = /[ัิีึืุู]/;
    each('four', F.four, (w) => /^[กดาว]+$/.test(w)); each('home', F.home, home); each('plain', B.plain, (w) => !tone.test(w) && !vowel.test(w));
    each('tone', B.tone, (w) => tone.test(w) && !vowel.test(w)); each('vowel', B.vowel, (w) => vowel.test(w)); return out; });
      need(!bad.length, bad.join('\n')); await end(p); };

  // ปลูกต้นไม้: ตัวผิดค้างจนกด Backspace พิมพ์ครบแล้วต้องกด Enter และ Space (ปุ่มจริงของเบราว์เซอร์)
  const tree = async () => { const p = await start('#s4z1'); await good(p); await p.hit('KeyS', 'ห'); let s = await p.see();
    need(s.stuck && s.hot === '⌫' && s.i === 1, 'พิมพ์ผิดแล้วต้องชี้ Backspace ' + JSON.stringify(s));
      const w = await p.evaluate(() => { const t = window.Game.stage.now, ch = t.w.ch[1];
      return [window.Game.input.find(ch).code, ch]; }); await p.hit(...w); need((await p.see()).i === 1, 'ยังไม่ลบตัวผิด ต้องพิมพ์ต่อไม่ได้');
        await p.keyboard.press('Backspace');
    s = await p.see(); need(!s.stuck && s.i === 1, 'กด Backspace แล้วตัวผิดต้องหาย'); while ((s = await p.see()).i < s.len - 2) await good(p);
    need(s.hot === 'Enter', 'ครบคำแล้วต้องชี้ Enter ' + s.hot); await p.keyboard.press('Space'); need((await p.see()).i === s.i, 'ยังไม่กด Enter กระโดดไม่ได้');
    await p.hit('KeyD', 'ก'); need(!(await p.see()).stuck, 'ครบคำแล้วพิมพ์เกิน ไม่ต้องลบ'); await p.keyboard.press('Enter');
      need((await p.see()).hot === 'Space', 'กด Enter แล้วต้องชี้ Space');
    await p.keyboard.press('Space'); await until(p, () => window.Game.stage.now.k === 1); await end(p); };
  // คำลอยมา: พิมพ์ขึ้นต้นคำไหน ได้คำนั้น
  const leaf = async () => { const p = await start('#s4z1-move'); for (let r = 0; r < 2; r++) { await until(p,
    (n) => window.Game.stage.now.k === n && window.Game.stage.now.bot(), r);
    const [code, ch, w] = await p.evaluate(() => { const s = window.Game.stage.now, o = s.words[(s.n + 1) * s.per - 1];
      return [window.Game.input.find(o[0]).code, o[0], o]; });
    await p.hit(code, ch); const s = await p.see(); need(s.w === w && s.i === 1, `พิมพ์ ${ch} ต้องได้คำ ${w} ` + JSON.stringify(s));
      while ((await p.see()).k === r
      && await p.evaluate(() => window.Game.stage.now.phase === 'play')) await good(p); } await end(p); };
  // หอสองคน: คนเมาส์ยังไม่เก็บ พิมพ์ไม่ได้ เก็บผิดขนาดไม่ติด เก็บถึงไหนพิมพ์ได้ถึงนั่น
  const tower = async () => { const p = await start('#s4z3-2p', true), bit = (same) => p.evaluate((y) => { const s = window.Game.stage.now, ch = s.w.ch[s.got],
    b = s.bits.find((o) => !o.done && (y ? o.t === ch : o.t !== ch)); return { x: b.x, y: b.y };
      }, same), first = await p.evaluate(() => { const ch = window.Game.stage.now.w.ch[0];
      return [window.Game.input.find(ch).code, ch]; }); await p.hit(...first); need((await p.see()).i === 0, 'หอ: ต้องรอเพื่อนเก็บตัวอักษร');
        await DO.click(p, await bit(false));
    let s = await p.see(); need(s.locked && s.miss === 1, 'หอ: เก็บผิดตัวต้องไม่ติด ' + JSON.stringify(s)); await DO.click(p, await bit(true));
      await p.hit(...first); s = await p.see();
    need(s.i === 1 && s.locked && /เก็บ/.test(s.goal), 'หอ: เก็บหนึ่งตัวพิมพ์ได้หนึ่งตัว ' + JSON.stringify(s));
      // หน้าต่างต้องเป็นตัวที่กำลังจะพิมพ์ ไม่ใช่ A a ตลอด
    need(await p.evaluate(() => { const w = window.Game.stage.now; return window.Game.typing.skins.tower.stamp(w).split(',').includes(w.w.ch[w.w.i]); }),
      'หอ: หน้าต่างต้องเปลี่ยนตามตัวที่จะพิมพ์'); await end(p); };
  // ถ้ำ: รอบแรกให้กด Num ก่อน ไฟดับแล้วมืด เลขแถวบนไม่นับ โจทย์บวกไม่เฉลยจนกว่าจะติด
  const cave = async () => { const p = await start('#s4z4'); let s = await p.see(); need(s.hot === 'Num', 'ถ้ำ: เริ่มด้วยปุ่ม Num');
    await p.hit('NumLock', 'NumLock', false); s = await p.see();
    need(s.hot === 'Num' && s.num === false, 'ถ้ำ: กดแล้วไฟดับ ต้องกดอีกที'); await p.hit('NumLock', 'NumLock', true); s = await p.see();
      need(s.hot === s.w[0], 'ถ้ำ: ไฟติดแล้วชี้เลข ' + s.hot);
    await p.hit('Digit' + s.w[0], s.w[0], true); s = await p.see(); need(s.i === 0 && s.why === 'row', 'ถ้ำ: เลขแถวบนต้องบอกให้ใช้ Numpad ' + s.why);
      await p.hit('Numpad' + s.w[0], 'Home');
    s = await p.see(); need(s.why === 'num' && s.hot === 'Num', 'ถ้ำ: Num ดับต้องชี้ Num ' + JSON.stringify(s));
      await until(p, () => window.Game.scene.dark > 0.9); await p.hit('NumLock', 'NumLock', true);
    for (;;) { // อ่านข้อกับบอตพร้อมกัน ไม่อย่างนั้นข้อเปลี่ยนระหว่างนั้นแล้วเผลอพิมพ์ข้อถัดไป
      const [k, ready] = await p.evaluate(() => { const st = window.Game.stage.now; return [st.k, !!st.bot()]; }); if (k >= 3) break;
      if (ready) await good(p); else await p.waitForTimeout(20); } await until(p, () => window.Game.stage.now.bot());
    s = await p.see(); need(!s.hot, 'ถ้ำ: โจทย์บวกห้ามเฉลยปุ่ม ' + s.hot); const no = s.w === '9' ? '8' : '9'; for (let i = 0; i < 2;
      i++) await p.hit('Numpad' + no, no, true);
    s = await p.see(); need(s.hot === s.w[0], 'ถ้ำ: ผิดสองครั้งแล้วต้องชี้ปุ่ม ' + s.hot); await end(p); };
  const seek = async () => { const p = await start('#s4z4-2p', true); await p.hit('NumLock', 'NumLock', true); const w = (await p.see()).w;
    await p.hit('Numpad' + w[0], w[0], true);
    need((await p.see()).i === 0, 'ถ้ำสองคน: ต้องรอเพื่อนส่องหาโจทย์'); const at = await p.evaluate(() => window.Game.stage.now.plate);
      await DO.move(p, { x: at[0], y: at[1] });
    await until(p, () => !window.Game.stage.now.locked()); await p.hit('Numpad' + w[0], w[0], true);
      need((await p.see()).i === 1, 'ถ้ำสองคน: เจอแล้วต้องกดได้'); await end(p); };
  // สะพาน: กดข้ามลำดับ เกมชี้ตัวที่ต้องมาก่อน  สองคนวางแผ่นผิดลำดับไม่ติด
  const bridge = async () => { const p = await start('#s4z5'); for (;;) { const s = await p.see(); if (s.k === 1 && s.i === 1) break;
    if (await p.evaluate(() => window.Game.stage.now.bot())) await good(p);
    else await p.waitForTimeout(20); }
      const [code, ch, want] = await p.evaluate(() => { const s = window.Game.stage.now,
      c = s.w.ch.slice(2).find((x) => x !== s.w.ch[1]) || 'ฟ'; return [window.Game.input.find(c).code, c, window.Game.input.find(s.w.ch[1]).code]; });
        await p.hit(code, ch);
    const s = await p.see(), hot = await p.evaluate((c) => window.Game.input.layout[c][0], want);
      need(s.why === 'key' && s.hot === hot, 'สะพาน: ต้องชี้ตัวที่มาก่อน ' + JSON.stringify(s)); await end(p); };
  const plank = async () => { const p = await start('#s4z5-2p', true), at = (i) => p.evaluate((n) => { const b = window.Game.stage.now.bits[n];
    return { x: b.x, y: b.y, to: [[640, 372]] }; }, i);
    await DO.drag(p, await at(1)); let s = await p.see(); need(s.locked && s.miss === 1, 'สะพานสองคน: วางผิดลำดับต้องไม่ติด ' + JSON.stringify(s));
      await DO.drag(p, await at(0)); s = await p.see();
    need(!s.locked && !s.miss, 'สะพานสองคน: วางถูกแล้วต้องพิมพ์ได้ ' + JSON.stringify(s)); await good(p);
      need((await p.see()).i === 1, 'สะพานสองคน: พิมพ์แผ่นที่วางแล้ว'); await end(p); };
  // โน้ตบุ๊กไม่มีแป้นตัวเลข และไฟ Num ดับตลอด: กดเลขแถวบนซ้ำ 4 ครั้งแรกแล้วผ่าน จากนั้นกดครั้งเดียวผ่านจนจบคำต่อ ๆ ไป
  const lap = async () => { const p = await start('#s4z4'); await until(p, () => window.Game.stage.now.phase === 'play'); let s = await p.see(), n = 0;
    const row = async () => { const c = await p.evaluate(() => { const w = window.Game.stage.now.w; return w.ch[w.i]; });
      if (c === '\n') await p.hit('Enter', 'Enter', false); else await p.hit('Digit' + c, c, false); n++; };
    while ((await p.see()).i === 0 && n < 9) await row(); need(n === 4, 'โน้ตบุ๊ก: กดซ้ำ 4 ครั้งต้องผ่าน ' + n); s = await p.see();
    need(s.hot !== 'Num' && await p.evaluate(() => !window.Game.typing.dim(window.Game.stage.now)), 'โน้ตบุ๊ก: ต้องไม่ชี้ปุ่ม Num ที่ไม่มี');
    const end2 = Date.now() + 25000; let hits = 0, len = 0; while ((await p.see()).k < 2 && Date.now() < end2) { const a = await p.evaluate(() => {
      const st = window.Game.stage.now; return st.phase === 'play' && st.bot() ? st.k + ':' + st.w.i : ''; }); if (!a) { await p.waitForTimeout(30); continue; }
      await row(); const b = await p.evaluate(() => { const st = window.Game.stage.now; return st.k + ':' + st.w.i; }); len++; if (a !== b) hits++; }
    s = await p.see(); need(s.k >= 2 && hits >= len - 1, `โน้ตบุ๊ก: คำต่อไปต้องกดครั้งเดียวผ่าน ${s.k} ${hits}/${len}`); await end(p); };
  await Promise.all([data(), tree(), leaf(), tower(), lap()]); await Promise.all([cave(), seek(), bridge(), plank()]);
};
