// วิธีเล่นซ้ำด่าน 7 เมื่อเด็กทำพลาดหรือเพื่อนออก (ชุด port2 ใน tools/test.js) ทางที่ถูกบอตปกติตรวจแล้ว
module.exports = async ({ open, onPage, until, press, clean, need, DO }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), say = (s) => JSON.stringify(s), key = (p, k) => p.keyboard.press(k), type = async (p, s) => { for (const ch of s)
    await key(p, ch); };
  const ready = (p) => until(p, () => { const st = window.Game.stage.now;
    return window.Game.scene.open > 0.97 && st.phase === 'play' && st.targets[0].show >= 1; });
  const start = async (hash, n) => { const p = await open({ speed: 2 }); await p.evaluate(([h, k]) => { if (k) window.Game.save.at(h.replace('-2p', ''), k);
    window.location.hash = '#' + h; }, [hash, n]); await onPage(p, 'play'); await p.mouse.move(640, 700); await ready(p); return p; };
  const now = (p) => g(p, () => { const st = window.Game.stage.now, k = st.kit; return { hits: st.hits, miss: window.Game.hint.state().miss, n: st.n,
    sel: st.sel,
    phase: st.phase, name: st.name, page: st.page, roll: st.roll, open: st.open, q: st.q, pick: st.pick, look: st.look, saw: st.saw, seen: st.seen,
    memo: st.memo && st.memo.word, goal: st.goal, kit: k }; });
  const play = async (p, fn, why) => { for (let i = 0; i < 90; i++) { if (await g(p, fn)) return; for (const a of await g(p, () => window.Game.stage.now.bot())
    || []) await DO[a.do](p, a); await p.waitForTimeout(90); } need(false, why + ' ' + say(await now(p))); };
  const end = async (p) => { clean(p); await p.context().close(); }, at = (p, x, y) => DO.click(p, { x, y }), leave = async (p) => { await press(p, 'pause');
    await press(p, 'mode:1'); await onPage(p, 'play'); await ready(p); };

  // ตั๋วยังไม่เปิด คนเมาส์ขึ้นเรือไม่ได้  ลำที่ไม่ใช่เบราว์เซอร์และผิดลำต้องไม่ผ่าน
  const ticket = async () => { const p = await start('s7z1-order-2p'), X = [310, 640, 970]; let s = await now(p); const i = s.kit.boats.indexOf(s.kit.want);
    await DO.dblclick(p, { x: X[i], y: 440 }); s = await now(p); need(!s.hits && !s.miss, 'ตั๋วยังปิด ต้องขึ้นเรือไม่ได้ ' + say(s)); await key(p, 'Space');
      await until(p, () => !window.Game.stage.now.turn());
    for (const b of s.kit.boats.filter((k) => k !== s.kit.want)) await DO.dblclick(p, { x: X[s.kit.boats.indexOf(b)], y: 440 }); s = await now(p);
    need(s.miss === 2 && !s.hits && s.memo, 'ผิดลำต้องบอกเหตุผล ' + say(s)); await DO.dblclick(p, { x: X[i], y: 440 }); s = await now(p); need(s.hits === 1,
      'ลำที่ตรงตั๋วต้องออก ' + say(s)); await end(p); };
  // ช่องค้นหา: ยังไม่คลิกพิมพ์ไม่ได้ พิมพ์ผิดไม่เจอ โปรแกรมอื่นเปิดได้แต่ไม่ใช่เรือ คลิกผลแทน Enter ก็ได้
  const mist = async () => { const p = await start('s7z1-dark-2p'); await key(p, 'e'); let s = await now(p); need(!s.q && s.memo,
    'ยังไม่คลิกช่องค้นหาต้องพิมพ์ไม่ได้ '
    + say(s)); await at(p, 916, 551); s = await now(p); need(s.miss === 1, 'ไอคอนอื่นไม่ใช่เบราว์เซอร์ ' + say(s)); await at(p, 520, 551); await type(p, 'zz');
    await key(p, 'Enter'); s = await now(p); need(!s.hits && s.miss === 1, 'หาไม่เจอต้องไม่ผ่าน ' + say(s)); await key(p, 'Backspace'); await key(p,
      'Backspace');
    await type(p, 'paint'); await key(p, 'Enter'); s = await now(p); need(!s.hits && s.miss === 2, 'Paint ไม่ใช่เบราว์เซอร์ ' + say(s));
    for (let i = 0; i < 5; i++) await key(p, 'Backspace'); await at(p, 756, 551); s = await now(p); need(s.hits === 1 && s.open,
      'คนเมาส์คลิกไอคอนได้ระหว่างเพื่อนพิมพ์ ' + say(s)); await type(p, s.kit.icon === 'edge' ? 'chr' : 'edg'); await at(p, 640, 361); s = await now(p);
    need(s.hits === 2, 'คลิกผลที่เจอก็ต้องเปิดได้ ' + say(s)); await end(p); };
  // พิมพ์ชื่อลำที่มีไอคอนก็ได้ แล้วเพื่อนออกกลางฉาก
  const swap = async () => { const p = await start('s7z1-dark-2p'); let s = await now(p); await at(p, 520, 551); await type(p, s.kit.icon); await key(p,
    'Enter');
    s = await now(p); need(s.hits === 1, 'พิมพ์เรียกลำที่มีไอคอนก็ต้องได้ ' + say(s)); await leave(p); await play(p, () => window.Game.stage.now.n > 0,
      'เพื่อนออกแล้วต้องเล่นต่อได้'); await end(p); };
  const quest = async () => { const p = await start('s7z2-order'), k = (await now(p)).kit, X = [608, 790, 972], tab = (q) => at(p,
    590 + k.pages.indexOf(q) * 210,
    150), other = k.pages.find((q) => q && q !== k.ans), i = k.names.indexOf(k.who); await tab(other); await p.mouse.move(800, 400); await p.mouse.wheel(0,
      200);
    let s = await now(p); need(s.page === other && s.roll === 1 && !s.miss, 'ไปดูหน้าอื่นไม่นับว่าพลาด ' + say(s)); await p.waitForTimeout(500);
    await at(p, X[i], 421); s = await now(p); need(!s.hits && s.miss === 1 && s.memo, 'ชื่อถูกแต่ผิดหน้าต้องไม่ผ่าน ' + say(s)); await tab(k.ans);
      s = await now(p);
    need(s.roll === 0, 'เปิดหน้าใหม่ต้องเริ่มบนสุด ' + say(s)); await key(p, 'ArrowDown'); await p.waitForTimeout(500); await at(p, X[(i + 1) % 3], 421);
    s = await now(p); need(!s.hits && s.miss === 1, 'ผิดตัวต้องไม่ผ่าน ' + say(s)); await at(p, X[i], 421); s = await now(p); need(s.hits === 1,
      'คำตอบที่ถูกต้องผ่าน ' + say(s)); await end(p); };
  const chart = async () => { const p = await start('s7z2-pic-2p'), t = await g(p, () => ({ x: 510 + window.Game.stage.now.targets[0].px }));
    await DO.drag(p, { x: t.x, y: 444, to: [[700, 600]] }); let s = await now(p); need(!s.hits && !s.miss && s.memo, 'วางนอกแผนที่ต้องกลับที่เดิม ' + say(s));
    await DO.drag(p, { x: t.x, y: 444, to: [[330, 300]] }); s = await now(p); need(s.hits === 1, 'วางในแผนที่ต้องติด ' + say(s)); await p.mouse.move(800, 400);
    await p.mouse.wheel(0, 200); s = await now(p); need(!s.roll && s.memo, 'สองคน ล้อเมาส์ต้องเลื่อนไม่ได้ ' + say(s)); await leave(p);
    await play(p, () => window.Game.stage.now.hits > 1, 'เพื่อนออกแล้วต้องหาชิ้นต่อได้'); await end(p); };
  const mend = async () => { const p = await start('s7z3-order', 1); let s = await now(p); await key(p, 'a'); s = await now(p);
    need(!s.hits && s.memo && !s.miss,
    'ยังไม่ชี้ตัวที่ผิดต้องพิมพ์ไม่ได้ ' + say(s)); await at(p, s.kit.at ? 336 : 372, 284); s = await now(p); need(!s.pick && s.miss === 1,
      'คลิกตัวที่ถูกอยู่แล้วต้องบอก ' + say(s)); await play(p, () => window.Game.stage.now.pick, 'คลิกตัวที่ผิดต้องเลือกได้'); await key(p, 'j');
        s = await now(p);
    need(!s.hits && s.miss, 'พิมพ์ตัวอื่นต้องยังไม่ผ่าน ' + say(s)); await key(p, s.kit.url[s.kit.at]); s = await now(p); need(s.hits === 1,
      'พิมพ์ตัวที่ถูกต้องผ่าน ' + say(s)); await end(p); };
  // จำที่อยู่: สองคนต้องเปิดป้ายก่อน ผิดแล้วลบเฉพาะที่ผิด ดูอีกทีได้โดยที่พิมพ์ไว้ไม่หาย
  const recite = async () => { const p = await start('s7z3-memo-2p'); await key(p, 'a'); let s = await now(p); const u = s.kit.url; need(!s.name && s.memo,
    'ยังไม่เปิดป้ายต้องพิมพ์ไม่ได้ ' + say(s)); await at(p, 924, 222); s = await now(p); need(s.look > 0, 'ป้ายต้องเปิด ' + say(s)); await until(p, () =>
      window.Game.stage.now.look === 0); await type(p, u.slice(0, -1) + 'x'); await key(p, 'Enter'); s = await now(p); need(!s.hits && s.miss === 1 && s.memo,
        'ผิดหนึ่งตัวต้องบอกว่าตัวไหน ' + say(s)); await at(p, 924, 222); s = await now(p); need(s.look > 0 && s.name.length === u.length,
          'ดูอีกทีแล้วที่พิมพ์ไว้ต้องอยู่ ' + say(s)); await key(p, 'Backspace'); await type(p, u.slice(-1)); await key(p, 'Enter'); s = await now(p);
    need(s.hits === 1, 'แก้แล้วต้องผ่าน ' + say(s)); await end(p); };
  const wonder = async () => { const p = await start('s7z4-order'); let s = await now(p); const k = s.kit, X = (w) => 316 + k.words.indexOf(w) * 148,
    vague = k.words.filter((w) => !k.need.includes(w)); await at(p, X(k.w), 151); await at(p, X(vague[0]), 151); s = await now(p); const wide = s.goal;
    need(s.miss === 1 && s.sel.length === 2, 'คำที่ไม่ช่วยต้องได้ผลกว้าง ๆ ' + say(s)); await at(p, 530, 342); s = await now(p); need(!s.hits && s.miss === 2,
      'ผลกว้าง ๆ ต้องยังไม่ใช่คำตอบ ' + say(s)); await at(p, X(vague[0]), 151); await at(p, X(k.key), 151); s = await now(p); need(s.goal !== wide
        && s.sel.length === 2, 'เปลี่ยนคำแล้วต้องได้ผลใหม่ ' + say(s)); await at(p, 530, 342 + k.good.findIndex((r) => r[0] !== k.yes[0]) * 96);
          s = await now(p);
    need(!s.hits && s.miss, 'ผลที่ไม่ตรงต้องไม่ผ่าน ' + say(s)); await play(p, () => window.Game.stage.now.n === 1, 'เลือกผลที่ตรงแล้วต้องไปต่อ');
      await end(p); };
  // ผสมคำ: เอาออกได้ เกินสามคำไม่ได้ สองคนต้องเลือกทั้งคู่
  const blend = async () => { const p = await start('s7z4-make-2p'), X = (i) => 293 + i * 138, next = () => at(p, 1004, 531); await at(p, X(0), 151);
    await next();
    let s = await now(p); need(!s.hits && s.memo, 'คำเดียวต้องยังไปต่อไม่ได้ ' + say(s)); await at(p, X(1), 151); await next(); s = await now(p); need(!s.hits,
      'เพื่อนยังไม่ได้เลือกต้องยังไปต่อไม่ได้ ' + say(s)); await key(p, '3'); await key(p, '4'); s = await now(p); need(s.sel.length === 3 && s.memo && !s.miss,
        'เลือกได้ไม่เกินสามคำ ' + say(s)); await at(p, X(0), 151); s = await now(p); need(s.sel.length === 2, 'คลิกซ้ำต้องเอาคำออก ' + say(s)); await next();
    s = await now(p); need(s.hits === 1, 'ครบทั้งคู่แล้วต้องไปเกาะต่อไป ' + say(s)); await end(p); };
  // ผสมได้ทุกคู่ ชื่อและที่อยู่ต้องครบ วาดได้ทุกแบบ
  const mixes = async () => { const p = await start('s7z4-make'), bad = await g(p, () => { const st = window.Game.stage.now, r = window.Game.store.rules.blend,
    W = window.Game.web, [, c] = window.Art.paper.canvas(1280, 720), out = [], t = st.t; W.mixIn.forEach(([w]) => { if (!window.Art.stories.includes(w))
      out.push('ไม่มีรูป ' + w); }); W.mixOn.forEach((m, j) => { const words = [...W.mixIn.slice(j, j + 4), ...m], old = [st.kit, st.sel]; st.kit = { ...st.kit,
        words, mods: m.map((q) => q[1]) }; for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) { st.sel = [words[a][0], words[b][0]];
          const u = r.sig(st)[0];
          if (!/^[a-z]+\.test\/[a-z]+$/.test(u)) out.push('ที่อยู่ไม่ครบ ' + u); r.draw(c, st); } [st.kit, st.sel] = old; }); st.t = t; return out; });
  need(!bad.length, bad.join('\n')); await end(p); };
  await Promise.all([ticket(), mist(), swap(), quest(), chart()]); await Promise.all([mend(), recite(), wonder(), blend(), mixes()]);
};
