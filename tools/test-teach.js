// ชุด teach: จอจริงทุกโซน รูปในป้ายตรงกับของที่ต้องกดทุกขั้น ข้อทำตามสาธิต ข้อลองเองไม่ชี้จนกว่าจะขอ ป้ายไม่ล้นและไม่บัง
module.exports = ({ open, onPage, until, press, clean, need, DO }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), bye = async (p) => { clean(p); await p.context().close(); };
  // ขั้นนี้ รูปในป้ายต้องเป็นรูปไหน ดูจากของที่ต้องกดจริง
  const look = () => { const G = window.Game, s = G.stage.now, D = G.desktop, A = window.Art, need = s && s.phase === 'play' && s.need && s.need();
    if (!need || G.app.page !== 'play') return null; const t = s.targets[s.n], id = need.id, q = (x) => document.querySelector(x),
      all = [...document.querySelectorAll(
      '.chip')], on = all.findIndex((c) => c.classList.contains('on')), e = [...D.pc.querySelectorAll('[data-id]')].find((n) => n.dataset.id === id),
      art = e && e.dataset.art, html = (n) => { const d = document.createElement('div'); d.innerHTML = A.stepPic(n); return d.innerHTML; };
    const step = t.plan && t.plan[t.on()], pic = step && (typeof step.pic === 'function' ? step.pic() : step.pic); let want = '';
    if (/^(x:|trap:x)/.test(id)) want = 'shut'; else if (id === 'adult') want = 'adult'; else if (/^menu:/.test(id)) want = 'menu';
    else if (/^ink:/.test(id)) want = 'inks'; else if (art === 'shape') want = D.shape(D.pics.find((x) => x.id === id).art,
      D.INKS[D.pics.find((x) => x.id === id).col]);
    else if (need.low && step && step.k === 'roll') want = 'wheel'; else if (/:r:/.test(id)) want = 'link';
      else if (art && A.deskIcons[art]) want = art.replace(
      /^photo-.*/, 'photo');
    if (want !== 'wheel' && art && A.deskPic(art, id) !== A.deskIcons[art]) want = A.deskPic(art, id); // ของที่มีรูปย่อของตัวเอง ป้ายต้องเป็นรูปเดียวกัน
    const SNIP = { win: 'win', shift: 'key:Shift', s: 'key:S', window: 'wmode', pick: 'pick', a: 'frame', frame: 'key:Enter' };
    if (/^snip:/.test(id)) want = SNIP[id.slice(5)];
    const bar = q('.task'), bub = q('.guide .gbub'), r = (n) => n.getBoundingClientRect(), hit = (a, b) => a.left < b.right && b.left < a.right &&
      a.top < b.bottom
      && b.top < a.bottom, me = e && r(e), drag = t.to && t.to();
    return { n: s.n, key: s.n + '/' + (t.on ? t.on() : 0) + id, id, how: need.how, say: q('.say').textContent, mine: !q('.mine').hidden, guide: !!bub,
      chips: all.length,
      open: all.map((c) => !c.classList.contains('no')), on, pic: typeof pic === 'string' ? pic : '', same: !want || !t.plan || html(want) === html(pic) ||
        drag,
      over: bar.scrollWidth - bar.clientWidth, lit: !!q('#desk .lit'),
      hide: !!bub && !need.low && !/type|enter/.test(need.how) && id !== 'snip:pick' && hit(r(bub), { left: me.left + 4, right: me.right - 4, top: me.top + 4,
        bottom: me.bottom - 4 }),
      out: !!bub && (r(bub).left < 0 || r(bub).right > 1280 || r(bub).bottom > 720) }; };
  // เดินทั้งโซนด้วยบอต ตรวจทุกขั้นที่เจอ
  const walk = (zone, teach, o = {}) => async () => { const p = await open({ hash: '#' + zone + (o.two ? '-2p' : ''), speed: 4 });
    if (o.again) { await g(p, (z) => { const G = window.Game; G.save.data.stars[z] = ['main']; G.app.go('play:' + z.slice(0, 2) + ':' + z.slice(3)); }, zone); }
    await onPage(p, 'play'); const seen = new Set(), kinds = new Set(); let count = 0;
    for (const end = Date.now() + 70000; ;) { need(Date.now() < end, zone + ' เดินไม่จบ'); const now = await g(p, () => [window.Game.app.page,
      window.Game.stage.now && window.Game.stage.now.phase]);
      if (/^(done|sky)$/.test(now[0]) || now[1] === 'over') break;
      if (now[0] === 'swap') { await p.keyboard.press('Space'); await press(p, 'ready:mouse'); await onPage(p, 'play'); continue; }
      let s = await g(p, look); if (!s) { if (o.two && await g(p, () => { const b = window.Game.stage.now && window.Game.stage.now.bot(); // ป้ายยังปิด
        return !!b && b[0].key === 'Space'; })) await p.keyboard.press('Space'); await p.waitForTimeout(50); continue; }
      if (!seen.has(s.key)) { await p.waitForTimeout(130); const again = await g(p, look); if (!again || again.key !== s.key) continue; s = again;
        seen.add(s.key); count++;
        const at = `${zone} ข้อ ${s.n + 1} "${s.say}" `, own = !teach.includes(s.n); need(s.over <= 0, at + 'ป้ายล้น ' + s.over);
          need(s.say, at + 'ไม่มีข้อความ');
        need(s.same, at + `รูปในป้าย (${s.pic}) ไม่ตรงกับของที่ต้องกด ${s.id}`); need(!s.out && !s.hide, at + 'ป้ายบอกท่าบังของที่ต้องกดหรือล้นจอ');
        if (own) need(s.mine === !o.two && !s.guide && !s.lit && !s.open[s.on], at + 'ข้อลองเองต้องไม่ชี้และไม่เฉลยรูป'); else { need(!s.mine && s.open.every(Boolean), at
          + 'ข้อทำตามต้องเห็นรูปทุกขั้น'); if (!kinds.size) need(s.guide, at + 'ท่าแรกต้องสาธิต'); } kinds.add(s.pic); }
      const acts = await g(p, () => window.Game.stage.now && window.Game.stage.now.bot()); if (acts) for (const a of acts) await DO[a.do](p, a);
        await p.waitForTimeout(90); }
    need(count >= (o.min || 5), zone + ' ตรวจได้แค่ ' + count); await bye(p); };
  // ลองเอง: พลาดสองครั้งมีปุ่มขอคำใบ้และเห็นรูปขั้นเดียว กดแล้วจึงสาธิต ทำขั้นนั้นแล้วหายไป
  const ask = async () => { const p = await open({ hash: '#s5z5', speed: 1 }); await g(p, () => { const G = window.Game; G.save.data.stars.s5z5 = ['main'];
      G.app.go('play:s5:5'); }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot() && document.querySelector('.chip.no'));
    const at = () => g(p, () => ({ help: !document.querySelector('.help').hidden, see: document.querySelectorAll('.chip:not(.no)').length,
      guide: window.Game.desktop.guide.on() }));
    let s = await at(); need(!s.help && !s.see && !s.guide, 'ยังไม่พลาด ต้องไม่ช่วย ' + JSON.stringify(s));
      const folder = await g(p, () => window.Game.desktop.at('folder'));
    for (let i = 0; i < 2; i++) { await DO.dblclick(p, folder); await p.waitForTimeout(150); await p.locator('#desk .wctl .x').click(); }
    await p.waitForSelector('.help:not([hidden])', { timeout: 4000 }); s = await at(); need(s.see === 1 && !s.guide,
      'ติดแล้วต้องเห็นรูปขั้นเดียวและยังไม่สาธิต ' + JSON.stringify(s));
    await press(p, 'clue'); await until(p, () => window.Game.desktop.guide.on()); for (const a of await g(p,
      () => window.Game.stage.now.bot())) await DO[a.do](p, a);
    await until(p, () => !window.Game.desktop.guide.on() && document.querySelector('.help').hidden).catch(() => need(false, 'ทำขั้นนั้นแล้วคำใบ้ต้องหาย'));
      await bye(p); };
  // เมนูคลิกขวาเปิดแล้วต้องชี้ ลบ  เมนูของไฟล์อื่นไม่ชี้
  const menu = async () => { const p = await open({ hash: '#s2z4', speed: 4 }); await g(p, () => { window.Game.save.data.at.s2z4 = 2;
    window.Game.app.go('play:s2:4'); });
    await onPage(p, 'play'); await until(p, () => window.Game.stage.now.n === 2 && window.Game.stage.now.bot());
      const spot = () => g(p, () => window.Game.stage.now.spot());
    for (const a of await g(p, () => window.Game.stage.now.bot())) await DO[a.do](p, a); await until(p,
      () => window.Game.desktop.pc.querySelector('.win.act .files')); const twin = await spot();
    const other = await g(p, (t) =>
      window.Game.desktop.at([...window.Game.desktop.pc.querySelectorAll('.files [data-id]')].find((e) => e.dataset.id !== t).dataset.id), twin);
    await DO.right(p, other); need(await spot() === twin, 'เมนูของไฟล์อื่นต้องยังชี้รูปที่ซ้ำ');
      await g(p, () => { document.querySelector('.ctx').hidden = true; });
    for (let i = 0; i < 6 && await spot() === twin; i++) { for (const a of await g(p, () => window.Game.stage.now.bot())) await DO[a.do](p, a);
      await p.waitForTimeout(80); }
    need(await spot() === 'menu:del', 'เมนูเปิดแล้วต้องชี้คำว่า ลบ'); await bye(p); };
  // การ์ดขึ้นตอนที่ต้องใช้จริง
  const cards = async () => { const first = async (zone, n, k, act) => { const p = await open({ hash: '#home', speed: 3 });
    await g(p, ([z, i]) => { const G = window.Game;
        G.save.data.at[z] = i; if (z === 's9z1') G.sign.clear(); G.players.set(1); G.app.go('play:' + z.slice(0, 2) + ':' + z.slice(3)); }, [zone, n]);
          await onPage(p, 'play');
      await until(p, () => window.Game.stage.now.bot()); if (act) await act(p); const due = () => g(p, () => { const N = window.Game.news,
        C = window.Game.config.news, out = [];
        C.on = true; for (let i = 0; i < 8; i++) { const x = N.due(window.Game.stage.now, 9); if (!x) break; out.push(x); N.open(x); N.shut();
          N.due(window.Game.stage.now, 9); }
        C.on = false; return out; }); const got = await due(); need(got.includes(k), `${zone} ต้องสอน ${k} แต่ได้ ${got}`); await bye(p); return got; };
    const go = (n) => async (p) => { for (let i = 0; i < n; i++) { const a = (await g(p, () => window.Game.stage.now.bot()))[0]; if (a) await DO[a.do](p, a);
      await p.waitForTimeout(150); } };
    const s5 = await first('s5z5', 0, 'double'); need(!s5.includes('task'), 'ยังไม่เปิดไฟล์ ต้องยังไม่สอนแถบงาน');
      await Promise.all([first('s5z5', 0, 'task', go(1)),
      first('s7z5', 0, 'find', go(1)), first('s7z5', 0, 'lang', go(2)), first('s2z4', 1, 'wheel', go(1)), first('s2z4', 2, 'del1', async (p) => {
        await go(1)(p);
        await g(p, () => { const e = document.querySelector('.files [data-id$="(2)"]'); e.scrollIntoView({ block: 'center' }); });
          }), first('s3z4', 3, 'mark1', go(1)),
      first('s8z4', 3, 'adult1', async (p) => { await p.click('.trap .tx'); await p.waitForTimeout(150);
        }), first('s6z6', 0, 'lang', async (p) => { await go(1)(p);
        await p.click('#desk textarea'); })]); };
  const many = (list) => async () => { await Promise.all(list.map((f) => f())); };
  return { teach1: many([walk('s2z4', [0, 1, 2], { min: 15 }), walk('s3z4', [0, 3], { min: 6 }), walk('s1z4', [0])]),
    teach2: many([walk('s5z5', [0], { min: 15 }), walk('s6z6', [0, 1, 2, 3, 4], { min: 15 })]),
    teach3: many([walk('s7z5', [0, 1], { min: 10 }), walk('s8z4', [0, 3]), walk('s2z4', [], { again: true, min: 15 })]),
    teachduo: many([walk('s6z6', [0, 1, 2, 3, 4], { two: true, min: 15 }), walk('s7z5', [0, 1], { two: true, min: 10 })]),
    teachsky: many([walk('sxd4', [0]), walk('sxd4', [0], { two: true, min: 4 }), walk('sxd7', [0, 2], { min: 15 }), walk('sxd7', [0, 2], { two: true,
      min: 15 })]),
    teachask: many([ask, menu]), teachcard: cards };
};
