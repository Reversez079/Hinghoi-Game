// ชุดของการ์ดของใหม่: ทุกใบทำตามด้วยท่าจริงแล้วจบ ขึ้นเองก่อนใช้ครั้งแรกครั้งเดียว และดูซ้ำได้จากปุ่ม ?
module.exports = ({ need, open, onPage, press, until, DO, clean }) => {
  const now = (p, fn, a) => p.evaluate(fn, a), step = async (p, ms = 15000) => { const end = Date.now() + ms;
    while (await now(p, () => window.Game.app.page === 'news' && !!window.Game.news.now())) { need(Date.now() < end, 'การ์ดไม่จบ ' + await now(p,
      () => JSON.stringify(window.Game.news.now())));
    const s = await now(p, () => window.Game.news.bot()); if (!s) { await p.waitForTimeout(60); continue; } for (const one of s) await DO[one.do](p, one);
    await p.waitForTimeout(/wheel|dbl/.test(s[0].do) ? 300 : 30); } };
  const show = async (p, k) => { await now(p, (n) => { const G = window.Game; G.news.open(n); G.app.go('news:' + n); G.news.now().view = false; }, k); };
  // ทุกใบ แบ่งเป็นสามส่วนให้รันพร้อมกัน
  const all = (part) => async () => { const p = await open({ hash: '#s1z3', speed: 3 }); await onPage(p, 'play');
    const keys = await now(p, () => Object.keys(window.Game.newsPics)
    .filter((k) => k !== 'load'));
  need(keys.length >= 30, 'การ์ดหาย'); for (const k of keys.filter((_, i) => i % 3 === part)) { await show(p, k); await onPage(p, 'news');
    await step(p).catch((e) => {
    throw new Error(k + ' ' + e.message); }); await onPage(p, 'play');
  const over = await now(p, () => window.Game.save.any()); need(!over, 'การ์ดต้องไม่ให้ดาว'); } clean(p); await p.context().close(); };
  // ขึ้นเองก่อนใช้ ทำครบแล้วเล่นต่อ เข้าอีกครั้งไม่ขึ้น คนใหม่มาเล่นขึ้นอีก
  const flow = async () => { const p = await open({ hash: '#s2z2', speed: 3, news: true }); await onPage(p, 'news');
    const k = () => now(p, () => window.Game.news.now().k);
    need(await k() === 'wheel', 'ลิฟต์ต้องแนะนำล้อก่อน ' + await k()); await DO.click(p, { x: 500, y: 300 });
      need(await now(p, () => window.Game.news.now().i) === 0, 'คลิกไม่ใช่หมุนล้อ');
    await p.keyboard.press('Escape'); await onPage(p, 'pause'); await press(p, 'resume'); await onPage(p, 'news'); await step(p); await onPage(p, 'play');
    await press(p, 'ask'); await onPage(p, 'ask'); await press(p, 'news:wheel'); await onPage(p, 'news'); await press(p, 'newsoff'); await onPage(p, 'play');
    await now(p, () => window.Game.app.go('play:s2:2:main')); await until(p, () => window.Game.app.page === 'play'); await p.waitForTimeout(900);
    need(await now(p, () => window.Game.app.page) === 'play', 'การ์ดเดิมต้องไม่ขึ้นซ้ำ'); await now(p, () => window.Game.app.go('play:s5:1:main'));
      const got = [];
    for (let i = 0; i < 4; i++) { const ok = await until(p, () => window.Game.app.page === 'news', null, i < 3 ? 12000 : 3500).then(() => 1, () => 0); if (!ok) break;
      got.push(await k()); await step(p); }
    need(got.join() === 'point,left,shut', 'หอหน้าต่างแนะนำผิด ' + got); clean(p); await p.context().close(); };
  // ปุ่มข้ามขึ้นเมื่อทำไม่ได้นาน และโซนพิมพ์แนะนำทีละปุ่มตอนถึงตา
  const skip = async () => { const p = await open({ hash: '#s4z1', speed: 6, news: true }); await onPage(p, 'news');
    need(await now(p, () => window.Game.news.now().k) === 'home', 'ต้องแนะนำแป้นเหย้าก่อน');
    await p.waitForSelector('.nskip:not([hidden])', { timeout: 8000 }); await press(p, 'newsoff'); await onPage(p, 'play'); clean(p);
      await p.context().close(); };
  return { news1: all(0), news2: all(1), news3: all(2), newsflow: async () => { await Promise.all([flow(), skip()]); } };
};
