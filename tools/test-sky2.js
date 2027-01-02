// หอดูดาวบนจอจำลอง (ชุด sky2 ใน tools/test.js): ดาว 4 แบ่งครึ่งจอ ดาว 7 ถ่ายภาพหน้าจอ และแถวท้าทายในสมุดแสตมป์
module.exports = async ({ open, onPage, until, clean, need, DO, bot }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), end = async (p) => { clean(p); await p.context().close(); };
  // เริ่มที่ข้อ n (นับจาก 0)
  const start = async (hash, n = 0, speed = 3) => { const p = await open({ hash: '#home', speed }); await onPage(p, 'home'); await g(p, ([h, k]) => {
    window.Game.save.data.at['sxz' + h[3]] = k; location.hash = '#' + h; }, [hash, n]); await onPage(p, 'play'); await ready(p, n); return p; };
  const ready = (p, n) => until(p, (k) => { const s = window.Game.stage.now; return s && s.n === k && s.phase === 'play' && !!s.bot(); }, n);
  const S = (p) => g(p, () => { const G = window.Game, s = G.stage.now, D = G.desktop, t = s && s.targets[s.n]; return { n: s && s.n, phase: s && s.phase,
    miss: G.hint.state().miss, now: t && t.now(), box: D.snip.box, on: D.snip.on, mode: D.snip.mode, got: D.snip.got, held: { ...D.snip.held },
    toast: (document.querySelector('.toast') || {}).textContent || '', memo: (document.querySelector('[data-id=memo]') || {}).value }; });
  const want = async (p, fn, why) => { let s; for (let i = 0; i < 60; i++) { s = await S(p); if (fn(s)) return s; await p.waitForTimeout(50); }
    need(false, why + ' ' + JSON.stringify(s)); return s; };
  const at = (p, id) => g(p, (k) => window.Game.desktop.at(k), id), click = async (p, id) => DO.click(p, await at(p, id)),
    text = (p, k) => g(p, (n) => window.Game.text.sky[n], k), acts = async (p) => { for (const a of await g(p,
      () => window.Game.stage.now.bot())) await DO[a.do](p, a); };
  const pull = async (p, id, x, y) => DO.drag(p, { ...await at(p, id), to: [[640, 300], [x, y]] });

  const play = async (n, two) => { const p = await open({ hash: `#sxd${n}${two ? '-2p' : ''}`, speed: 6 }); await onPage(p, 'play');
    await bot(p, 50000).catch((e) => {
    throw new Error(`ดาว ${n}${two ? ' สองคน' : ''}: ${e.message}`); }); await onPage(p, 'sky'); need(await g(p, (k) => window.Game.sky.state(k), n) === 2,
    `ดาว ${n} จบแล้วต้องได้ดาว`); await end(p); };

  // 12 ชุดไม่ซ้ำกัน  ดาว 7: กรอบที่แนะนำต้องผ่าน กรอบที่ใหญ่ไปหรือขาดไปต้องไม่ผ่าน และรูปต้องอยู่ในหน้าเว็บ
  const sets = async () => { const p = await start('sxd7'), bad = await g(p, () => { const G = window.Game, D = G.desktop, Sn = D.snip, out = [];
    ['z4', 'z7'].forEach((z) => { const id = 'sx' + z, def = G.stage.all.sx.zones[z], seen = new Set(); for (let set = 0; set < G.rounds.SETS; set++) {
      const list = def.tasks(4, G.rounds.rng(id, set), null, false, set), sig = list.map((t) => t.sig).join();
        if (seen.has(sig)) out.push(`${id} ชุด ${set} ซ้ำ`);
      seen.add(sig); if (z === 'z4') continue; D.on = null; list.forEach((t, i) => { if (i === 2) return; t.begin();
        ['win', 'shift', 's'].forEach((k) => Sn.press(k));
        const a = D.at('snip:a'), b = D.at('snip:b'), page = Sn.rect(D.pc.querySelector('.shotpage')), box = [a.x, a.y - 84, b.x - a.x, b.y - a.y],
          bar = D.where(D.pc.querySelector('.sbar')), say = (w) => out.push(`${id} ชุด ${set} ข้อ ${i + 1} ${w}`), shot = (q) => { Sn.box = q;
            const e = document.createElement('i');
            D.pc.append(e); const keep = Sn.keep; Sn.keep = () => 0; const r = t.ok({ do: 'snip', act: 'shot' }); Sn.keep = keep; e.remove(); return r; };
        if (box[0] < page[0] || box[1] < page[1] || box[0] + box[2] > page[0] + page[2] || box[1] + box[3] > page[1] + page[3]) say('รูปล้นหน้าเว็บ');
        if (box[1] < bar.y + bar.h / 2 - 84) say('แถบเลือกแบบบังรูป'); if (shot(box) !== true) say('กรอบที่พอดีต้องผ่าน');
        if (shot([box[0] + 50, box[1], box[2] - 50, box[3]]) !== false) say('ขาดด้านซ้ายต้องไม่ผ่าน');
          if (shot([0, 0, 1280, 636]) !== false) say('ติดของอื่นต้องไม่ผ่าน'); }); } });
    return out; }); need(!bad.length, bad.slice(0, 6).join(' | ')); await p.context().close(); };

  // ดาว 4: ลากไม่ถึงขอบบอกให้ลากต่อ ชนอีกขอบก็ได้ ปิดหน้าต่างแล้วเปิดกลับพร้อมคำที่จด พิมพ์ผิดภาษาบอก ข้อท้ายต้องแบ่งจอก่อน
  const slip4 = async () => { const p = await start('sxd4'), T = await text(p, 'split'), out = await g(p, () => window.Game.stage.now.targets[0].to());
    await pull(p, 'top:web', 700, 380); await want(p, (s) => s.miss === 1 && s.toast === T.edge, 'ลากไม่ถึงขอบต้องบอก');
    await pull(p, 'top:web', out === 'edge:l' ? 1277 : 3, 300); await ready(p, 1); const to = await g(p, () => window.Game.stage.now.targets[1].to());
    need(to === (out === 'edge:l' ? 'edge:l' : 'edge:r'), 'บันทึกต้องไปอีกฝั่งของเว็บ ' + to); await acts(p); await ready(p, 2); await click(p, 'memo');
      await p.keyboard.type('xq');
    await until(p, (t) => { const e = document.querySelector('.dtip'); return e && !e.hidden && e.textContent === t; }, T.lang); await click(p, 'x:note');
    await want(p, (s) => s.toast === T.still && /xq$/.test(s.memo), 'ปิดบันทึกแล้วต้องเปิดกลับพร้อมคำที่จด');
      await bot(p, 20000, () => g(p, () => window.Game.stage.now.n === 3));
    await ready(p, 3); const word = await g(p, () => window.Game.stage.now.targets[3].plan[2].word); await click(p, 'memo'); await p.keyboard.type(word);
      await p.waitForTimeout(300);
    await want(p, (s) => s.n === 3 && s.phase === 'play' && /^top:/.test(s.now), 'จดถูกแต่ยังไม่แบ่งจอ ต้องยังไม่ผ่าน'); await acts(p); await acts(p);
      await onPage(p, 'sky'); await end(p); };
  // คลิกหน้าข้อความในบันทึก ตัวที่พิมพ์ต้องไปต่อท้ายเสมอ  สองคน: ตาพิมพ์เป็นของคนแป้น
  const memo4 = async () => { const p = await start('sxd4', 2), a = await at(p, 'memo'); await DO.click(p, { x: a.x - a.r + 30, y: a.y - 150 });
    await p.keyboard.type('ก');
    await want(p, (s) => /ก$/.test(s.memo), 'คลิกหน้าข้อความแล้วต้องพิมพ์ต่อท้าย'); await end(p); };
  const duo4 = async () => { const p = await open({ hash: '#sxd4-2p', speed: 6 }); await onPage(p, 'play');
    await bot(p, 30000, () => g(p, () => { const s = window.Game.stage.now;
    return s.n === 2 && s.opened && window.Game.app.page === 'play' && !!document.querySelector('.role.keys'); })); await end(p); }; // หน้าสลับที่อาจคั่นพอดี

  const keys = async (p) => { for (const k of ['win', 'shift', 's']) await click(p, 'snip:' + k); await want(p, (s) => s.on, 'กดครบสามปุ่มจอต้องมืด'); };
  // ดาว 7: กด S ก่อน คลิกเฉย ๆ ลากขาด ลากเกิน เลือกทั้งจอ และเลิกถ่าย
  const slip7 = async () => { const p = await start('sxd7'), T = await text(p, 'snip'); await click(p, 'snip:s');
    await want(p, (s) => s.miss === 1 && !s.on && s.toast === T.early,
    'กด S ก่อนต้องบอก'); await keys(p); await DO.click(p, { x: 640, y: 420 }); await want(p, (s) => s.toast === T.tiny && !s.box, 'คลิกเฉย ๆ ต้องบอกให้ลาก');
    const a = await at(p, 'snip:a'), b = await at(p, 'snip:b'), drag = (x, y, q, r) => DO.drag(p, { x, y, to: [[q, r]] }); await drag(a.x + 90, a.y, b.x, b.y);
    await want(p, (s) => s.on && s.toast === T.lack.l, 'ขาดซ้ายต้องบอก'); await drag(130, 190, b.x, b.y);
      await want(p, (s) => s.on && /^ติด/.test(s.toast), 'ติดตัวหนังสือต้องบอก');
    await click(p, 'snip:full'); await want(p, (s) => s.toast === T.all && s.mode === 'rect', 'ทั้งจอใหญ่ไป แล้วกลับมาแบบลากกรอบ'); await click(p, 'snip:x');
    await want(p, (s) => !s.on && !s.held.win, 'เลิกถ่ายแล้วเริ่มกดใหม่'); await keys(p); await drag(b.x, b.y, a.x, a.y);
      await want(p, (s) => s.got, 'ลากจากล่างขึ้นบนก็ต้องได้');
    const ink = await g(p, () => { const v = document.querySelector('.snshot canvas'), d = v.getContext('2d').getImageData(0, 0, v.width, v.height).data,
      c = new Set();
      for (let i = 0; i < d.length; i += 400) c.add(d[i] >> 4); return c.size; }); need(ink > 5, 'ภาพที่ได้ต้องเห็นเกาะ ' + ink); await end(p); };
  // แบบทั้งหน้าต่าง: ผิดบานบอกชื่อ  ย้ายหรือปิดหน้าต่างก่อนถ่าย ยังเล่นต่อได้
  const win7 = async () => { const p = await start('sxd7', 2), other = await g(p, () => window.Game.text.sky.snip.other('')); await click(p, 'x:web');
    await p.waitForTimeout(200);
    need(await p.locator('#desk .win').count() === 2, 'ปิดหน้าต่างที่ต้องใช้แล้วต้องเปิดกลับมา'); await keys(p); await click(p, 'snip:window');
      const s = await at(p, 'snip:pick');
    await DO.click(p, { x: 1280 - s.x, y: 420 }); await want(p, (q) => q.on && q.miss && q.toast.startsWith(other), 'ผิดหน้าต่างต้องบอกชื่อ');
    await DO.click(p, { x: s.x, y: 420 }); await want(p, (q) => q.got, 'ถูกหน้าต่างต้องได้ภาพ'); await end(p); };
  // สองคน: Shift กับ S จากแป้น ลากแล้วรอ Enter ลูกศรขยายกรอบที่ขาดให้ครบ
  const duo7 = async () => { const p = await start('sxd7-2p'), T = await text(p, 'snip'); await click(p, 'snip:win'); await p.keyboard.press('Shift');
    await p.keyboard.press('s');
    await want(p, (s) => s.on, 'คนแป้นกด Shift กับ S ได้'); const a = await at(p, 'snip:a'), b = await at(p, 'snip:b');
      await DO.drag(p, { x: a.x + 50, y: a.y, to: [[b.x, b.y]] });
    await want(p, (s) => s.on && s.box && s.toast === T.lack.l && !s.got, 'ลากแล้วต้องรอเพื่อน'); await p.keyboard.press('Enter');
      await want(p, (s) => s.miss === 1 && s.box, 'กรอบขาดถ่ายไม่ผ่าน');
    for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Shift+ArrowRight'); await p.keyboard.press('ArrowRight');
      await p.keyboard.press('Enter');
    await want(p, (s) => s.got, 'ขยายกรอบแล้วต้องผ่าน'); await end(p); };
  // สมุดแสตมป์: แถวท้าทายขึ้นตามดาวที่ได้
  const book = async () => { const p = await open(), look = async () => { await g(p, () => { location.hash = ''; location.hash = '#spz6'; });
    await onPage(p, 'stamps');
    return g(p, () => { const e = document.querySelector('.stampbook'); return [e.getAttribute('aria-label'), e.querySelector('canvas').toDataURL().length];
      }); };
  const a = await look(); await g(p, () => { [1, 4, 7].forEach((n) => { window.Game.save.data.stars['sxz' + n] = ['main']; }); location.hash = '#map'; });
    await onPage(p, 'map');
  const b = await look(); need(/ท้าทาย 0$/.test(a[0]) && /ท้าทาย 3$/.test(b[0]) && b[1] > a[1], 'แถวท้าทายต้องขึ้นตามดาวที่ได้ ' + JSON.stringify([a, b]));
    await end(p); };

  const jobs = [slip4, slip7, win7, duo7, memo4, duo4, sets, book, ...[4, 7].flatMap((n) => [() => play(n, false), () => play(n, true)])], bad = [];
  await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) { const j = jobs.shift(), t = Date.now();
    await j().catch((e) => bad.push(`${j.name} ${e.message.slice(0, 400)}`));
    if (process.argv.includes('--log')) console.log(`  ${j.name || 'play'} ${Math.round((Date.now() - t) / 1000)} วินาที ${bad[bad.length - 1] || ''}`); } }));
  need(!bad.length, bad.join('\n'));
};
