// หอดูดาว (ชุด sky ใน tools/test.js): บอตเล่นดาวที่ทำแล้วทั้งคนเดียวและสองคน โจทย์ 12 ชุดไม่ซ้ำ หน้าเลือกดาว และทางพลาดของแต่ละดาว
module.exports = async ({ open, onPage, until, press, clean, need, DO, bot }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), end = async (p) => { clean(p); await p.context().close(); };
  const start = async (hash, speed = 6) => { const p = await open({ hash: '#' + hash, speed }); await onPage(p, 'play'); await ready(p); return p; };
  const ready = (p) => until(p, () => { const s = window.Game.stage.now; return window.Game.scene.open > 0.96 && s.phase === 'play'
    && s.targets.every((t) => t.done || t.show >= 1); });
  // เล่นไปจนถึงข้อที่ n แล้วหยุดก่อนลงมือ
  const upTo = async (p, n) => { await bot(p, 40000, () => g(p, (k) => window.Game.stage.now.n === k, n)); await ready(p); };
  const S = (p) => g(p, () => { const s = window.Game.stage.now; return { miss: window.Game.hint.state().miss, hits: s.hits, n: s.n,
    memo: s.memo && s.memo.word,
    b: s.b && { ...s.b }, open: s.open, at: s.at && { x: s.at.x, y: s.at.y, how: s.at.how, secret: s.at.secret } }; });
  const see = async (p, fn, why) => { await p.waitForTimeout(80); const s = await S(p); need(fn(s), why + ' ' + JSON.stringify(s)); return s; };

  const play = async (n, two) => { const p = await start(`sxd${n}${two ? '-2p' : ''}`); await bot(p, 60000).catch((e) => { throw new Error(`ดาว ${n}${two
    ? ' สองคน' : ''}: ${e.message}`); }); await onPage(p, 'sky');
  const d = await g(p, (k) => ({ s: window.Game.sky.state(k), c: window.Game.sky.count(), miss: window.Game.hint.state().miss }), n);
  need(d.s === 2 && d.c === 1 && await p.locator('.star8.s2').count() === 1 && await p.locator('.gotit').isVisible(),
    `ดาว ${n} จบแล้วต้องได้ดาว ${JSON.stringify(d)}`);
  await end(p); };

  const STARS = [1, 2, 3, 5, 6, 8];
  // 12 ชุดต้องไม่ซ้ำกันทั้งดาว ของอยู่ในเวที ไม่ทับกัน และทุกชิ้นมีช่องที่ถูก
  const sets = async () => { const p = await open(), bad = await g(p, () => { const G = window.Game, out = [];
    [1, 2, 3, 5, 6, 8].forEach((z) => { const id = 'sxz' + z, seen = new Set(); for (let set = 0; set < G.rounds.SETS; set++) { const sig = [];
      for (let n = 0; n < G.config.zones[id].count; n++) { const { list, kit } = G.store['sky' + z](n, G.rounds.rng(id, set, n), { id, set }),
        all = [...list, ...(kit.extra || [])],
        box = [...all.filter((t) => t.skin !== 'type'), ...(kit.bins || [])]; sig.push(list.map((t) => t.need).join('+') + (kit.toy || ''));
      box.forEach((b, i) => { if (b.w && (b.x - b.w / 2 < 186 || b.x + b.w / 2 > 1094 || b.y - b.h / 2 < 120
        || b.y + b.h / 2 > 604)) out.push(`${id} ชุด ${set} ข้อ ${n} ออกนอกเวที`);
        box.slice(i + 1).forEach((q) => { if (b.w && Math.abs(b.x - q.x) < (b.w + q.w) / 2
          && Math.abs(b.y - q.y) < (b.h + q.h) / 2) out.push(`${id} ชุด ${set} ข้อ ${n} ทับกัน`); }); });
      // ดาว 5: ค้นตามตัวเลือกที่ถูกต้องเหลือเว็บเดียว ตัวเลือกอื่นต้องไม่ถึงเว็บที่หา  ดาว 6: ทุกชั้นมีของที่ถูกหนึ่งชิ้น  ดาว 8: เว็บที่ไม่น่าเชื่อต้องมีเหตุผล
      const bad = (t) => out.push(`${id} ชุด ${set} ข้อ ${n} ${t}`), see = (q) => kit.cards.filter((c) => { const t = c.t.replace('|', ''); return q.quote
        ? t.includes(q.w.join('')) : q.w.every((w) => t.includes(w)); });
      if (kit.cards) { if (kit.cards.length !== 9 || see({ w: [kit.base] }).length !== 9) bad('ต้องเริ่มที่ 9 เว็บ'); kit.steps.forEach((l, i) => { const ok = l
        .filter((o) => o.ok), end = i === kit.steps.length - 1; if (ok.length !== 1 || !see(ok[0].q).includes(kit.hit) || see(ok[0].q).length !== (end ? 1
          : 3)) bad('ตัวเลือกที่ถูกผิด'); if (l.some((o) => !o.ok && see(o.q).includes(kit.hit))) bad('ตัวหลอกเจอเว็บที่หา'); }); }
      if (kit.rows && kit.rows.some((l, i) => l.filter((o) => o.t === kit.segs[i].t).length !== 1)) bad('ชั้นนี้ไม่มีของที่ถูก');
      if (kit.sides && (kit.sides.filter((q) => q.good).length !== 1 || kit.sides.some((q) => q.clues.some((v) => !v.t || (!v.ok && !v.why))
        || (!q.good && q.clues.every((v) => v.ok))))) bad('เบาะแสไม่ครบ');
      if (kit.bins) list.forEach((t) => { if (!kit.bins.some((b) => b.k === t.bin)) out.push(`${id} ชุด ${set} ข้อ ${n} ไม่มีช่อง`); }); }
    if (seen.has(sig.join())) out.push(`${id} ชุด ${set} ซ้ำ`); seen.add(sig.join()); } }); return out; });
  need(!bad.length, bad.slice(0, 5).join(' | ')); await end(p); };

  // หน้าเลือกดาว: เข้าจากแผนที่ ดาวที่ยังไม่ทำบอกว่ากำลังสร้าง เล่นค้างแล้วกลับมาต่อได้ เลือกสองคนได้
  const page = async () => { const p = await open(); await onPage(p, 'home'); await press(p, 'map'); await onPage(p, 'map'); await press(p, 'sky');
    await onPage(p, 'sky');
    need(await p.locator('.star8').count() === 8, 'ต้องมีดาว 8 ดวง'); await press(p, 'star:7'); need(await p.locator('.toast').isVisible(),
      'ดาวที่ยังไม่ทำต้องบอก');
    need(await g(p, () => window.Game.app.page) === 'sky', 'ดาวที่ยังไม่ทำต้องอยู่หน้าเดิม'); await press(p, 'star:3'); await onPage(p, 'play');
      await upTo(p, 2);
    await p.keyboard.press('Escape'); await onPage(p, 'pause', 5000).catch(() => 0); await press(p, 'sky'); await onPage(p, 'sky');
    need(await g(p, () => window.Game.sky.state(3)) === 1 && !await g(p, () => window.Game.sky.count()), 'เล่นค้างต้องเป็นดาวที่ลองแล้ว');
      await press(p, 'mode:2');
    need(await g(p, () => window.Game.players.two()), 'เลือกสองคนได้'); await press(p, 'mode:1'); await press(p, 'star:3'); await onPage(p, 'play');
    need((await S(p)).n === 2, 'กลับมาต้องเล่นต่อที่เดิม'); await bot(p, 40000); await onPage(p, 'sky'); await press(p, 'map'); await onPage(p, 'map');
    await g(p, () => { location.hash = '#sxd4'; }); await onPage(p, 'sky'); await end(p); };

  const drag = (p, a, b) => DO.drag(p, { x: a.x, y: a.y, to: [[b.x, b.y]] });
  const where = (p, fn) => g(p, (f) => { const s = window.Game.stage.now, k = s.kit, t = f.t ? [...s.targets, ...(k.extra || [])].find((q) => q.t === f.t)
    : f.decoy ? k.extra[0]
    : f.fit ? k.extra.find((q) => q.fit) : s.targets.find((q) => !q.done), b = k.bins.find((q) => (f.wrong ? q.k !== t.bin : q.k === t.bin));
      return [t, b].map(({ x, y }) => ({ x, y })); }, fn);

  // ดาว 1: วางผิดช่องบอกเหตุผล ชิ้นหลอกวางไม่ได้แม้ถูกชนิด พิมพ์ผิดแล้วพิมพ์ต่อได้  ท้ายดาวไม่เฉลย
  const slip1 = async () => { const p = await start('sxd1'); await drag(p, ...await where(p, { wrong: true }));
    await see(p, (s) => s.miss === 1 && !s.hits && s.memo, 'วางผิดช่องต้องบอกเหตุผล');
    await upTo(p, 3); await see(p, (s) => s.at.secret, 'ท้ายดาวต้องไม่เฉลย'); const was = await S(p); await drag(p, ...await where(p, { decoy: true }));
    await see(p, (s) => s.miss === was.miss + 1 && s.hits === was.hits && s.memo, 'ชิ้นหลอกต้องวางไม่ได้');
      await bot(p, 20000, () => g(p, () => window.Game.stage.now.targets
      .filter((t) => !t.done).length === 1)); await ready(p); const typed = () => g(p, () => window.Game.stage.now.w.i);
        await DO.char(p, { code: 'KeyZ', key: 'z' });
    need(await typed() === 0, 'พิมพ์ผิดต้องไม่นับ'); await DO.char(p, { code: 'Enter', key: 'Enter' });
      await see(p, (s) => s.n === 3, 'ยังพิมพ์ไม่ครบ Enter ต้องยังไม่ผ่าน');
    await bot(p, 30000); await onPage(p, 'sky'); await end(p); };
  // สองคน: ช่องที่คนแป้นยังไม่เปิดวางไม่ได้ แต่ไม่นับพลาด
  const gate = async () => { const p = await start('sxd1-2p'), [t, b] = await where(p, {}), i = await g(p,
    (q) => window.Game.stage.now.kit.bins.findIndex((e) => e.x === q.x), b);
    for (let j = (await S(p)).open; j === i; j--) await p.keyboard.press(i ? 'ArrowLeft' : 'ArrowRight'); await p.waitForTimeout(80); await drag(p, t, b);
    await see(p, (s) => !s.miss && !s.hits && s.memo, 'ช่องยังไม่เปิดต้องบอก และไม่นับพลาด'); await bot(p, 60000); await onPage(p, 'sky'); await end(p); };
  // ดาว 3: ผิดโปรแกรมของเด้งกลับ  ท้ายดาวใช้ไฟล์ไหนก็ได้ที่โปรแกรมนั้นเปิดได้
  const slip3 = async () => { const p = await start('sxd3'); await drag(p, ...await where(p, { wrong: true }));
    await see(p, (s) => s.miss === 1 && !s.hits && s.memo, 'ผิดโปรแกรมต้องบอกเหตุผล');
    await upTo(p, 4); const was = await S(p); await drag(p, ...await where(p, { decoy: true })); need(was.at.secret, 'ท้ายดาวต้องไม่เฉลย');
      const fit = await g(p,
      () => { const s = window.Game.stage.now; return s.kit.extra.some((q) => q.fit); }); if (!fit) { await bot(p, 20000); await end(p); return; }
    await drag(p, ...await where(p, { fit: true })); await onPage(p, 'sky'); await end(p); };
  // ดาว 2: ลืม Ctrl ยังไม่เลือก กด C แทน X ลากคลุมแทนเคาะ และบันทึกก่อนย้ายเสร็จ
  const slip2 = async () => { const p = await start('sxd2'), key = (k) => p.keyboard.press(k), T = await g(p, () => { const t = window.Game.text.sky;
    return { ctrl: t.withCtrl, paper: t.paper,
      sel: t.selFirst, copied: t.copied, cut: t.cutFirst, spot: t.spot, not: t.notYet, all: t.allOf };
        }), says = (w, n) => see(p, (s) => s.memo === w && !!s.miss === n, 'ต้องบอกว่า ' + w);
    await key('Control+s'); await says(T.paper, true); await DO.click(p, { x: 400, y: 400 }); await key('s'); await says(T.ctrl, true); await key('Control+s');
    await until(p, () => window.Game.stage.now.n === 1); await upTo(p, 2); await key('Control+x'); await says(T.sel, true);
      const w = (await S(p)).at;
    await DO.drag(p, { x: w.x - 70, y: w.y, to: [[w.x + 70, w.y]] }); await see(p, (s) => s.b.sel === 'word', 'ลากคลุมคำต้องเลือกได้');
      await key('Control+c'); await says(T.copied, true);
    await key('Control+v'); await says(T.cut, true); await key('Control+x'); await see(p, (s) => s.b.clip === 'word', 'ตัดแล้วต้องเก็บไว้');
      await key('Control+v'); await says(T.spot, true);
    await upTo(p, 3); await DO.click(p, { x: 340, y: 400 }); await key('Control+x'); await says(T.all, true); await upTo(p, 4);
    await see(p, (s) => s.at.secret, 'ท้ายดาวต้องไม่เฉลย'); await key('Control+s'); await says(T.not, false);
      await see(p, (s) => s.n === 4, 'บันทึกก่อนย้ายต้องยังไม่ผ่าน');
    await bot(p, 30000); await onPage(p, 'sky'); await end(p); };

  // ดาว 5: คำที่ไม่ช่วยพากลับไปคำเดิม  ท้ายดาวไม่เฉลย ใส่คำผิดแล้วเอาออกได้  สองคนต้องรอ Enter
  const K = (p) => g(p, () => { const s = window.Game.stage.now; return { n: s.n, q: s.q && JSON.stringify(s.q), step: s.step, pick: !!s.pick, off: !!s.off,
    miss: window.Game.hint.state().miss, memo: s.memo && s.memo.word, deep: s.deep, cur: s.cur, seen: s.seen && s.seen.length, vote: s.vote,
    at: s.at && { x: s.at.x, y: s.at.y, how: s.at.how, secret: s.at.secret } }; });
  const want = async (p, fn, why) => { let s; for (let i = 0; i < 60; i++) { s = await K(p); if (fn(s)) return s; await p.waitForTimeout(50); }
    need(false, why + ' ' + JSON.stringify(s)); return s; };
  const slip5 = async () => { const p = await start('sxd5', 3), F = await g(p, () => { const t = window.Game.text.sky.find5; return { none: t.none }; });
    const x = (await K(p)).at.x, q0 = (await K(p)).q; await DO.click(p, { x: 1280 - x, y: 560 }); await want(p,
      (s) => s.off && s.miss === 1 && s.memo === F.none,
      'คำที่ไม่ช่วยต้องบอกเหตุผล'); await want(p, (s) => !s.off && s.q === q0 && s.n === 0, 'ค้นผิดต้องกลับไปคำเดิม'); await upTo(p, 4);
    need((await K(p)).at.secret, 'ท้ายดาวต้องไม่เฉลย'); const bad = await g(p, () => { const s = window.Game.stage.now,
      i = s.kit.tiles.findIndex((t) => t !== s.kit.col
      && t !== '" "'); return 640 + (i - 1.5) * 194; }); await DO.click(p, { x: bad, y: 560 });
    await want(p, (s) => s.miss === 1 && s.q !== q0 && !s.pick, 'คำผิดต้องนับพลาดและคำยังอยู่'); need((await K(p)).at.x === bad, 'คำใบ้ต้องพาไปเอาคำผิดออก');
    await bot(p, 30000); await onPage(p, 'sky'); await end(p); };
  const duo5 = async () => { const p = await start('sxd5-2p', 3); await p.keyboard.press('Enter'); await want(p, (s) => s.memo && !s.miss,
    'กดก่อนเลือกต้องบอก');
    const s = await K(p); await DO.click(p, s.at); await p.waitForTimeout(700); const t = await K(p); need(t.pick && t.n === 0, 'สองคนต้องรอ Enter');
    await p.keyboard.press('Enter'); await until(p, () => window.Game.stage.now.n === 1); await end(p); };
  // ดาว 6: คลิกทีเดียวไม่เปิด เปิดผิดแฟ้มอยู่ที่เดิม  สองคนต้องเลื่อนที่อยู่ก่อน
  const slip6 = async () => { const p = await start('sxd6', 3), s = await K(p), other = { x: 1280 - s.at.x, y: s.at.y }; await DO.dblclick(p, other);
    await want(p, (q) => q.miss === 1 && q.deep === 0 && q.memo, 'เปิดผิดต้องบอกและอยู่ที่เดิม'); await DO.click(p, s.at); await want(p, (q) => q.deep === 0
      && q.memo === '1 จาก 2', 'คลิกทีเดียวต้องยังไม่เปิด'); await upTo(p, 2); need((await K(p)).at.secret, 'ข้อที่เดินเองต้องไม่ชี้'); await upTo(p, 3);
    const was = await S(p); await drag(p, ...await where(p, { decoy: true })); await see(p, (q) => q.miss === was.miss + 1 && q.hits === was.hits && q.memo,
      'ชิ้นหลอกต้องวางไม่ได้'); await bot(p, 30000); await onPage(p, 'sky'); await end(p); };
  const duo6 = async () => { const p = await start('sxd6-2p', 3), x = await g(p, () => { const k = window.Game.stage.now.kit; return 640 + (k.rows[0].findIndex(
    (o) => o.t === k.segs[0].t) - 0.5) * 260; }); await DO.dblclick(p, { x, y: 452 }); await want(p, (s) => s.deep === 0 && !s.miss,
      'ยังไม่เลื่อนต้องเปิดไม่ได้');
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); need((await K(p)).cur === 0, 'เลื่อนเกินชั้นที่อยู่ไม่ได้');
    await p.waitForTimeout(500); await DO.dblclick(p, { x, y: 452 }); await want(p, (s) => s.deep === 1, 'เลื่อนแล้วต้องเปิดได้'); await end(p); };
  // ดาว 8: ยังสืบไม่ครบเลือกไม่ได้ เลือกผิดบอกเหตุผล  สองคนสืบคนละเว็บ แล้วกด Enter เห็นด้วย
  const foot = (p) => g(p, () => { const s = window.Game.stage.now, k = s.kit, y = 114 + 96 + (3 - k.n) * 44 + 98 + (k.n - 1) * 52 + 62, i = k.sides.findIndex(
    (q) => q.good); return [{ x: [420, 860][i], y }, { x: [420, 860][1 - i], y }]; });
  const slip8 = async () => { const p = await start('sxd8', 3), [ok, no] = await foot(p); await DO.click(p, ok); await want(p,
    (s) => s.n === 0 && !s.miss && s.memo,
    'สืบไม่ครบต้องยังเลือกไม่ได้'); await bot(p, 20000, () => g(p, () => window.Game.stage.now.seen.length === 2)); await DO.click(p, no);
    await want(p, (s) => s.miss === 1 && s.n === 0 && s.memo, 'เลือกผิดต้องบอกเหตุผล'); await upTo(p, 4); need((await K(p)).at.secret, 'ท้ายดาวต้องไม่เฉลย');
    await bot(p, 30000); await onPage(p, 'sky'); await end(p); };
  const duo8 = async () => { const p = await start('sxd8-2p', 3), [ok] = await foot(p); await DO.click(p, { x: 860, y: 396 }); await want(p,
    (s) => !s.seen && !s.miss,
    'คนเมาส์สืบเว็บของเพื่อนไม่ได้'); await p.keyboard.press('Enter'); await want(p, (s) => s.seen === 1, 'คนแป้นสืบได้โดยไม่ต้องรอ');
    await DO.click(p, { x: 420, y: 396 }); await want(p, (s) => s.seen === 2, 'คนเมาส์สืบเว็บซ้าย'); await DO.click(p, ok); await p.waitForTimeout(300);
    need((await K(p)).n === 0 && (await K(p)).vote >= 0, 'ต้องรอเพื่อนเห็นด้วย'); await p.keyboard.press('Enter');
    await until(p, () => window.Game.stage.now.n === 1); await end(p); };

  const jobs = [slip5, duo5, slip6, duo6, slip8, duo8, slip2, slip1, slip3, gate, page, sets, ...STARS.flatMap((n) => [() => play(n, false), () => play(n,
    true)])], bad = [];
  await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) { const j = jobs.shift();
    await j().catch((e) => bad.push(`${j.name} ${e.message.slice(0, 400)}`)); } }));
  need(!bad.length, bad.join('\n'));
};
