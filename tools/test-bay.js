// ด่าน 8 เมื่อเด็กทำพลาดหรือทำนอกลำดับ (ชุด bay ใน tools/test.js) ทางที่ถูกบอตปกติตรวจแล้ว
module.exports = async ({ open, onPage, until, press, clean, need, DO }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), say = (s) => JSON.stringify(s), key = (p, k) => p.keyboard.press(k), type = async (p, s) => { for (const ch of s)
    await key(p, ch); };
  const ready = (p) => until(p, () => { const st = window.Game.stage.now;
    return window.Game.scene.open > 0.97 && st.phase === 'play' && st.targets[0].show >= 1; });
  const start = async (hash, n) => { const p = await open({ speed: 2 }); await p.evaluate(([h, k]) => { if (k) window.Game.save.at(h.replace('-2p', ''), k);
    window.location.hash = '#' + h; }, [hash, n]); await onPage(p, 'play'); await p.mouse.move(640, 700); await ready(p); return p; };
  const now = (p) => g(p, () => { const st = window.Game.stage.now, k = st.kit; return { hits: st.hits, miss: window.Game.hint.state().miss, n: st.n,
    phase: st.phase, mode: st.mode, qi: st.qi, ci: st.ci, shut: st.shut, seq: st.seq, got: st.got, look: st.look, asking: st.ask0 !== null, tabs: st.tabs,
      on: st.on,
    seen: st.seen, live3: st.live3, ticks: st.ticks, peek: st.peek, saw: st.saw, clip: st.clip, slot: st.slot, put: st.put, pick: st.pick, goal: st.goal,
    memo: st.memo && st.memo.word, kit: { ...k, need: k.need } }; });
  const play = async (p, fn, why) => { for (let i = 0; i < 140; i++) { if (await g(p, fn)) return; for (const a of await g(p, () => window.Game.stage.now.bot())
    || []) await DO[a.do](p, a); await p.waitForTimeout(70); } need(false, why + ' ' + say(await now(p))); };
  const end = async (p) => { clean(p); await p.context().close(); }, at = (p, x, y) => DO.click(p, { x, y }), drag = (p, a, b) => DO.drag(p, { x: a[0],
    y: a[1], to: [b] });

  // บอกรหัสนก: นกขึ้นเรือแทน หนวดให้รหัสใหม่ ไม่เสียฉาก  ลงเรือก่อนออกจากระบบต้องยังไม่ผ่าน
  const pass = async () => { const p = await start('s8z1'); await play(p, () => window.Game.stage.now.mode === 'ask', 'พิมพ์รหัสแล้วนกต้องมา');
  let s = await now(p);
    await at(p, s.kit.flip ? 560 : 768, 536); s = await now(p); need(s.mode === 'lost' && s.miss && !s.hits, 'บอกรหัสแล้วนกต้องได้เรือไป ' + say(s));
    await until(p, () => window.Game.stage.now.mode === 'type'); s = await now(p); need(s.ci === 1 && s.qi === 0, 'หนวดต้องให้รหัสใหม่ ' + say(s));
    await play(p, () => window.Game.stage.now.mode === 'off', 'รหัสใหม่ต้องใช้ขึ้นเรือได้'); await at(p, s.kit.flip ? 560 : 768, 392); s = await now(p);
    need(!s.hits && s.memo, 'ลงเรือโดยไม่ออกจากระบบต้องไม่ผ่าน ' + say(s)); await play(p, () => window.Game.stage.now.n === 1, 'ออกจากระบบแล้วต้องไปต่อ');
    await end(p); };
  // คนตรวจ: ให้ผ่านทั้งที่ยังขอเกิน และปิดข้อที่บอกได้ ต้องไม่ผ่าน กดซ้ำเปิดคืนได้
  const guard = async () => { const p = await start('s8z1-order'); await at(p, 722, 450); let s = await now(p); need(!s.hits && s.mode === 'type',
    'ยังไม่เปิดเครื่องต้องให้ผ่านไม่ได้ ' + say(s)); await type(p, s.kit.word); await key(p, 'Enter'); await at(p, 722, 450); s = await now(p);
    need(s.mode === 'look' && !s.hits && s.miss, 'ลำที่ขอเกินต้องไม่ผ่าน ' + say(s)); const Y = (i) => 217 + i * 74, bad = s.kit.rows.indexOf(s.kit.odd[0]),
      ok = s.kit.rows.findIndex((r) => !s.kit.odd.includes(r)); await at(p, 722, Y(bad)); await at(p, 722, Y(ok)); await at(p, 722, 450); s = await now(p);
    need(!s.hits && s.shut.length === 2, 'ปิดข้อที่บอกได้ต้องยังไม่ผ่าน ' + say(s)); await at(p, 722, Y(ok)); await at(p, 722, 450); s = await now(p);
    need(s.hits === 1, 'ปิดถูกข้อแล้วต้องผ่าน ' + say(s)); await end(p); };
  // รหัสรูป: กดผิดไม่เสียที่ใส่ไปแล้ว ดูอีกทีได้ บอกนกแล้วได้รหัสใหม่
  const pins = async () => { const p = await start('s8z1-memo'), XY = (i) => [398 + (i % 3) * 164, 376 + (i > 2) * 124]; await play(p, () =>
    window.Game.stage.now.got === 1, 'ใส่รูปแรกได้'); let s = await now(p); if (!s.asking) { const w = s.kit.pad.findIndex((q) => q !== s.seq[1]);
    await at(p, ...XY(w)); s = await now(p); need(s.got === 1 && s.miss, 'กดผิดต้องไม่เสียที่ใส่ไปแล้ว ' + say(s)); await at(p, 718, 152); s = await now(p);
    need(s.look > 0, 'ดูอีกทีต้องเปิดรหัส ' + say(s)); await play(p, () => window.Game.stage.now.ask0 !== null, 'นกต้องแวะมา'); s = await now(p); }
  const old = s.seq.join(); await at(p, 930, s.kit.flip ? 456 : 534); s = await now(p); need(!s.got && s.miss && s.look > 0 && s.seq.join() !== old,
    'บอกนกแล้วต้องได้รหัสใหม่ ' + say(s)); await play(p, () => window.Game.stage.now.n === 1, 'รหัสใหม่ต้องใส่ผ่าน'); await end(p); };
  // แท็บ: ปิดเกาะที่ใช่ต้องเปิดใหม่ได้ อยู่หน้านับต้องย้อนกลับก่อนจึงจบ
  const flags = async () => { const p = await start('s8z2'); await play(p, () => window.Game.stage.now.seen.length === 2, 'นับครบสองเกาะ');
    let s = await now(p); const X = (i) => 292 + (i + 1) * 176, i = s.tabs.findIndex((q) => q.k === s.kit.ans); await at(p, X(i) + 142, 164); s = await now(p);
    need(s.tabs.length === 1 && s.miss && !s.hits, 'ปิดเกาะที่ใช่ต้องนับว่าพลาด ' + say(s)); await play(p, () => window.Game.stage.now.n === 1,
      'เปิดเกาะที่ใช่ใหม่แล้วต้องจบได้'); await end(p);
    const q = await start('s8z2-2p'); await at(q, 640, 292); s = await now(q); need(!s.tabs.length && s.memo && !s.miss,
      'สองคน คนเมาส์คลิกเปิดแทนไม่ได้ ' + say(s));
    await end(q); };
  // ใบของสามอย่าง: ของนอกใบและปิดแท็บที่ครบต้องไม่ผ่าน
  const stock = async () => { const p = await start('s8z2-order'); let s = await now(p); const off = s.kit.pages[0].findIndex((w) => !s.kit.need.includes(w));
    if (off >= 0) { await at(p, 602 + off * 137, 396); s = await now(p); need(!s.ticks.length && s.miss, 'ของนอกใบต้องไม่ถูกติ๊ก ' + say(s)); }
    await at(p, 530 + s.kit.ans * 188 + 154, 164); s = await now(p); need(s.live3.length === 3 && s.memo, 'แท็บที่ของครบต้องปิดไม่ได้ ' + say(s));
    await play(p, () => window.Game.stage.now.n === 1, 'ปิดแท็บที่ไม่ครบแล้วต้องไปต่อ'); await end(p); };
  // จำแท็บ: ยังดูไม่ครบต้องยังไม่ถาม ตอบผิดบอกว่าแท็บนั้นมีอะไร ดูอีกทีได้
  const where = async () => { const p = await start('s8z2-memo'), X = (i) => 296 + i * 173 + 70; await at(p, X(1), 164); await at(p, 640, 566);
  let s = await now(p);
    need(s.peek && s.saw.length === 2, 'ดูไม่ครบต้องยังไม่ถาม ' + say(s)); await at(p, X(2), 164); await at(p, X(3), 164); await at(p, 640, 566);
    s = await now(p); need(!s.peek, 'ดูครบแล้วต้องเริ่มถาม ' + say(s)); await at(p, X((s.kit.tab + 1) % 4), 164); s = await now(p); need(!s.hits && s.miss
      && s.memo, 'แท็บผิดต้องไม่ผ่าน ' + say(s)); await at(p, 760, 462); s = await now(p); need(s.peek, 'ดูอีกทีต้องเปิดแท็บ ' + say(s));
    await play(p, () => window.Game.stage.now.n === 1, 'ตอบถูกแล้วต้องไปต่อ'); await end(p); };
  // การ์ดเชิญ: วางก่อนคัดลอกได้ของเก่า ไม่กด Ctrl ไม่ได้ผล คลุมเกินต้องไม่รับ ลากย้อนจากขวาไปซ้ายได้
  const invite = async () => { const p = await start('s8z3'); await key(p, 'Control+V'); let s = await now(p); need(!s.hits && s.miss,
    'วางก่อนคัดลอกต้องไม่ผ่าน '
    + say(s)); const i = s.kit.lines.findIndex((l) => l.t.startsWith('มี') ||
      l.t.startsWith('เห็น')),
      l = s.kit.lines[i]; await drag(p, [l.x, l.y - 10], [610, l.y - 10]); s = await now(p); need(s.memo,
        'คลุมทั้งบรรทัดต้องบอกว่าเกิน ' + say(s));
    const b = await g(p, () => window.Game.stage.now.bot()), d = b.find((a) => a.do === 'drag'); need(d, 'บอตต้องลาก ' + say(b));
    const to = d.to[d.to.length - 1];
    await drag(p, to, [d.x, d.y]); await key(p, 'c'); s = await now(p); need(s.clip !== s.kit.need[0].text, 'กด C เฉย ๆ ต้องยังไม่คัดลอก ' + say(s));
    await key(p, 'Control+C'); s = await now(p); need(s.clip === s.kit.need[0].text, 'ลากย้อนแล้วคัดลอกต้องได้คำนี้ ' + say(s)); await key(p, 'Control+V');
    s = await now(p); need(s.hits === 1, 'วางแล้วต้องผ่าน ' + say(s)); await end(p); };
  // เติมการ์ด: ไม่เลือกช่องวางไม่ได้ วางผิดช่องไม่ผ่านและเลือกช่องใหม่ได้
  const fill = async () => { const p = await start('s8z3-order'); await key(p, 'Control+V'); let s = await now(p); need(s.miss && s.memo && s.slot < 0,
    'ยังไม่เลือกช่องต้องวางไม่ได้ ' + say(s)); await play(p, () => { const st = window.Game.stage.now; return st.kit.need.some((f) => f.text === st.clip); },
    'คัดลอกบรรทัดแรก'); s = await now(p); const bad = s.kit.hole.find((j) => s.kit.need[j].text !== s.clip), n = s.got.length; await at(p, 900, 208 + bad * 64);
    await key(p, 'Control+V'); s = await now(p); need(s.got.length === n && s.slot === bad, 'วางผิดช่องต้องไม่ผ่าน ' + say(s));
    await play(p, () => window.Game.stage.now.n === 1, 'วางถูกช่องแล้วต้องไปต่อ'); await end(p); };
  // ทำการ์ดเอง: ส่งไม่ได้จนมีทั้งรูปและข้อความ Ctrl+Z เอาออก เปลี่ยนลายได้ สองคนต้องให้คนแป้นเลือกลาย
  const craft = async () => { const p = await start('s8z3-make'), look = () => g(p, () => window.Game.stage.now.look); await at(p, 1005, 516);
  let s = await now(p);
    need(!s.hits && s.memo, 'การ์ดเปล่าต้องส่งไม่ได้ ' + say(s)); await at(p, 280, 392); await key(p, 'Control+C'); await key(p, 'Control+V'); s = await now(p);
    need(s.put.length === 1 && s.put[0].p === s.kit.pics[0], 'รูปต้องมาอยู่ในการ์ด ' + say(s)); await key(p, 'Control+Z'); s = await now(p);
    need(!s.put.length, 'Ctrl+Z ต้องเอาออก ' + say(s)); const a = await look(); await at(p, 880, 516); need(await look() !== a, 'คลิกแล้วลายต้องเปลี่ยน');
    await play(p, () => window.Game.stage.now.n === 1, 'ครบแล้วต้องส่งได้'); await end(p);
    const q = await start('s8z3-make-2p'), was = await g(q, () => window.Game.stage.now.look); await at(q, 880, 516); need(await g(q,
      () => window.Game.stage.now.look)
      === was, 'สองคน คนเมาส์ต้องเปลี่ยนลายแทนไม่ได้'); await key(q, 'ArrowRight'); need(await g(q, () => window.Game.stage.now.look) !== was,
        'ลูกศรต้องเปลี่ยนลาย');
    await end(q); };
  // ป้ายหลอก: กดตามป้ายงอกเพิ่ม เรียกผู้ใหญ่ปิดได้หมด ป้ายที่ปิดไม่ได้ต้องเรียกผู้ใหญ่ ไม่มีช่องให้พิมพ์รหัส
  const trap = async () => { const p = await open({ speed: 2 }); await p.evaluate(() => { window.location.hash = '#s8z4'; }); await onPage(p, 'play');
    const has = (n) => until(p, (k) => window.Game.desktop.pc && window.Game.desktop.pc.querySelectorAll('.trap').length === k, n), hits = (n) => until(p,
      (k) =>
      window.Game.stage.now.hits === k, n); await has(1); need(!await p.locator('.trap input').count(), 'ป้ายหลอกต้องไม่มีช่องพิมพ์');
    await p.waitForTimeout(400); await p.click('.trap .bait'); await has(3); need(!await g(p, () => window.Game.stage.now.hits), 'กดตามป้ายต้องไม่ผ่าน');
    await p.locator('.trap .bait').last().click(); await has(5); await p.locator('.trap .bait').last().click(); await p.waitForTimeout(200); await has(5);
    await p.click('.adult'); await hits(1); for (const n of [2, 3]) { await has(1); await p.waitForTimeout(400); await p.click('.trap .tx'); await hits(n); }
    await has(1); await p.waitForTimeout(400); await p.click('.trap .tx'); await p.waitForTimeout(300); await has(1); need(await g(p, () =>
      window.Game.stage.now.hits) === 3, 'ป้ายที่ปิดไม่ได้ต้องยังอยู่'); await p.click('.adult'); await hits(4); await end(p); };
  // แจกโจทย์ทุกชุด: ฉากไม่ซ้ำกันในสิบสองชุด และหน้าเว็บของการ์ดเชิญมีข้อความที่ต้องหาครบ
  const deals = async () => { const p = await open({}), bad = await g(p, () => { const S = window.Game.store, R = window.Game.rounds, W = window.Game.web,
    out = [];
    [['s8z1', 'pass', 3], ['s8z1', 'guard', 4], ['s8z1', 'pins', 4], ['s8z2', 'flags', 3], ['s8z2', 'stock', 3], ['s8z2', 'where', 5], ['s8z3', 'invite', 3],
      ['s8z3', 'fill', 3], ['s8z3', 'craft', 3]].forEach(([id, rule, all]) => { const sigs = []; for (let set = 0; set < 12; set++) for (let n = 0; n < all;
      n++) {
      const st = { id, set }, { list, kit } = S[rule](n, R.rng(id + rule, set, n), st); sigs.push(JSON.stringify([n, list.map((t) => [t.need, t.ask]),
        rule === 'where' ? kit.bag : 0])); if (rule === 'invite' || rule === 'fill') kit.need.forEach((f) => { if (!kit.lines.some((l) => l.t.includes(f.text)))
        out.push(rule + ' ไม่มีข้อความ ' + f.text); }); if (rule === 'stock') { const full = kit.pages.filter((q) => kit.need.every((w) => q.includes(w)));
        if (full.length !== 1 || kit.pages.some((q) => new Set(q).size !== 4)) out.push('ใบของต้องมีเกาะเดียวที่ครบ ' + JSON.stringify(kit.pages)); }
      if (rule === 'craft' && kit.pics.length !== 4) out.push('รูปไม่ครบ ' + kit.site); }
    if (new Set(sigs).size !== sigs.length) out.push(rule + ' มีฉากซ้ำ'); }); W.keys.forEach((k) => { if (!W.fair[k]) out.push('ไม่มีเรื่องของ ' + k); });
    const T = window.Game.desktop.trap.tasks, ids = []; for (let set = 0; set < 12; set++) ids.push(T(5, Math.random, null, 0, set).map((t) => t.at).join());
    if (new Set(ids).size !== 12) out.push('ป้ายหลอกซ้ำกันบางชุด'); return out; }); need(!bad.length, bad.join('\n')); await end(p); };
  const only = process.env.BAY, run = { pass, guard, pins, flags, stock, where, invite, fill, craft, trap, deals }, fails = [];
  const all = Object.entries(run).filter(([k]) => !only || only.split(',').includes(k));
  for (let i = 0; i < all.length; i += 4) await Promise.all(all.slice(i, i + 4).map(([k, f]) => f().catch((e) => fails.push(k + ': ' + e.message))));
  need(!fails.length, fails.join('\n'));
};
