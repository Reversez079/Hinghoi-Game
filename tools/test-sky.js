// หอดูดาว (ชุด sky ใน tools/test.js): บอตเล่นดาว 1-3 ทั้งคนเดียวและสองคน โจทย์ 12 ชุดไม่ซ้ำ หน้าเลือกดาว และทางพลาดของแต่ละดาว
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

  // 12 ชุดต้องไม่ซ้ำกันทั้งดาว ของอยู่ในเวที ไม่ทับกัน และทุกชิ้นมีช่องที่ถูก
  const sets = async () => { const p = await open(), bad = await g(p, () => { const G = window.Game, out = [];
    [1, 2, 3].forEach((z) => { const id = 'sxz' + z, seen = new Set(); for (let set = 0; set < G.rounds.SETS; set++) { const sig = [];
      for (let n = 0; n < G.config.zones[id].count; n++) { const { list, kit } = G.store['sky' + z](n, G.rounds.rng(id, set, n), { id, set }),
        all = [...list, ...(kit.extra || [])],
        box = [...all.filter((t) => t.skin !== 'type'), ...(kit.bins || [])]; sig.push(list.map((t) => t.need).join('+') + (kit.toy || ''));
      box.forEach((b, i) => { if (b.w && (b.x - b.w / 2 < 186 || b.x + b.w / 2 > 1094 || b.y - b.h / 2 < 120
        || b.y + b.h / 2 > 604)) out.push(`${id} ชุด ${set} ข้อ ${n} ออกนอกเวที`);
        box.slice(i + 1).forEach((q) => { if (b.w && Math.abs(b.x - q.x) < (b.w + q.w) / 2
          && Math.abs(b.y - q.y) < (b.h + q.h) / 2) out.push(`${id} ชุด ${set} ข้อ ${n} ทับกัน`); }); });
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
    await g(p, () => { location.hash = '#sxd6'; }); await onPage(p, 'sky'); await end(p); };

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

  const jobs = [slip2, slip1, slip3, gate, page, sets, ...[1, 2, 3].flatMap((n) => [() => play(n, false), () => play(n, true)])], bad = [];
  await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) { const j = jobs.shift();
    await j().catch((e) => bad.push(`${j.name} ${e.message.slice(0, 400)}`)); } }));
  need(!bad.length, bad.join('\n'));
};
