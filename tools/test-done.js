// ชุด done: หน้าจบโซนให้เลือกเองระหว่างเก็บดาวกับไปต่อ ป้ายต่อไปไม่ทับชื่อ ตั้งค่าไม่กะพริบ และปุ่มเต็มจอ
const LOOK = require('./look.js');
module.exports = async ({ open, onPage, press, clean, need }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), bye = async (p) => { clean(p); await p.context().close(); };
  // จบโซน id ด้วยแบบ way โดยมีดาว list อยู่แล้ว แล้วอ่านหน้าจบ
  const end = async (p, a) => { const r = await ended(p, a), bad = await p.evaluate(LOOK); need(!bad.length, `${a[0]} โซน ${a[1]} หน้าจบ: ${bad}`); return r; };
  const ended = (p, [sid, z, list, two]) => g(p, ([sid, z, list, two]) => { const G = window.Game, T = G.text, id = sid + 'z' + z; G.players.set(two ? 2 : 1); G.save.data.stars = {};
    list.forEach(([k, w]) => G.save.star(k, w)); G.save.star(id, 'main'); G.save.data.last = +sid[1];
    G.app.go('map'); return new Promise((ok) => { const wait = () => { if (G.app.page !== 'map') { setTimeout(wait, 20); return; }
      G.app.finish({ sid, z, id, way: 'main', can: T.play[id].can }); setTimeout(() => { const all = (q) => [...document.querySelectorAll('#ui ' + q)];
        const F = document.querySelector('.fin').getBoundingClientRect(), S = document.getElementById('game').getBoundingClientRect(), k = 1280 / S.width;
        ok({ more: all('.more .wy').map((e) => e.dataset.go), onto: all('.onto .wy').map((e) => e.dataset.go), big: all('.fin .big').map((e) => e.dataset.go),
          same: new Set(all('.wy').map((e) => { const c = getComputedStyle(e); return c.backgroundImage + c.height; })).size, foot: (F.bottom - S.top) * k,
          wide: all('.fin b, .fin h2, .lab, .goal, .dz, .had, .big').filter((e) => { const p = (e.closest('.btn') || e.closest('.box') || e.closest('.fin') || e.closest('.scr'))
            .getBoundingClientRect(), r = e.getBoundingClientRect(), t = document.createRange(); t.selectNodeContents(e); const q = t.getBoundingClientRect();
            return q.width > p.width + 1 || r.left < p.left - 2 || r.right > p.right + 2 || q.right > p.right + 1; }).map((e) => e.textContent.trim()).join('|') }); }, 60); }; wait(); }); }, [sid, z, list, two]);
  const pages = async (part) => { const p = await open({ speed: 6 }); await onPage(p, 'home'); const Z = await g(p, () => window.Game.text.stages.map((s) => s.z.map((_, i) =>
      Object.keys(window.Game.stage.zone(s.id, i + 1).ways))));
    for (let i = part; i < 9; i += 3) { const sid = 's' + (i + 1), n = Z[i].length, main = Z[i].map((_, k) => [`${sid}z${k + 1}`, 'main']), every = Z[i].flatMap((w, k) => w.map((x) =>
        [`${sid}z${k + 1}`, x])), at = (a, w) => `${sid} โซน ${a} ${w}: `;
      for (let z = 1; z <= n; z++) { const w = Z[i][z - 1], full = w.map((x) => [`${sid}z${z}`, x]), a = await end(p, [sid, z, [], z % 2]);
        if (w.length > 1) { need(a.more.length === w.length - 1 && a.onto.length === 1 && !a.big.length, at(z, 'ต้องเลือกได้ทั้งเก็บดาวและไปต่อ') + JSON.stringify(a));
          need(a.same === 1, at(z, 'สองทางต้องเด่นเท่ากัน')); need(a.onto[0] === `play:${sid}:${(z % n) + 1}:main`, at(z, 'ไปต่อผิดโซน ') + a.onto); }
        else need(a.big.length === 1, at(z, 'ดาวครบแล้วต้องมีปุ่มไปต่อ')); need(!a.wide && a.foot < 622, at(z, 'ข้อความล้น ') + a.wide);
        const b = await end(p, [sid, z, full, 0]); need(b.big.length === 1 && !b.more.length, at(z, 'ดาวครบต้องเหลือปุ่มเดียว') + JSON.stringify(b)); need(!b.wide, 'ล้น ' + b.wide);
        const c = await end(p, [sid, z, [...main, ...full], 0]), left = Z[i].filter((x, k) => k !== z - 1 && x.length > 1).length;
        need(c.more.length === Math.min(3, left) && c.onto.length === +!!left, at(z, 'จบด่านแต่ดาวไม่ครบต้องชวนเก็บได้') + JSON.stringify(c)); need(!c.wide, 'ล้น ' + c.wide); }
      const d = await end(p, [sid, n, every, 0]); need(d.big[0] === `play:s${((i + 1) % 9) + 1}:1:main`, sid + ' ครบทุกดาวต้องไปด่านถัดไป ' + d.big); need(!d.wide, 'ล้น ' + d.wide); }
    // ทุกด่านได้ดาวแล้ว: ยังเก็บเพิ่มได้ และอีกทางคือใบสรุป
    if (!part) { const all = Z.flatMap((s, i) => s.map((_, k) => [`s${i + 1}z${k + 1}`, 'main'])), e = await end(p, ['s2', 1, all, 0]); need(e.more.length === 2 && e.onto[0] === 'sum' && !e.wide,
      'ครบทุกด่าน ' + JSON.stringify(e)); await press(p, 'sum'); await onPage(p, 'sum'); }
    await bye(p); };
  // ป้ายต่อไปอยู่ด่านไหนก็ต้องไม่ทับชื่อหมวด ชื่อด่าน หรือปุ่มข้างล่าง
  const tag = async () => { const p = await open({ speed: 6 }); await onPage(p, 'home'); for (let n = 1; n < 10; n++) { const bad = await g(p, (n) => { const G = window.Game; G.save.data.stars = {};
      G.save.data.last = n; G.app.go('map'); return new Promise((ok) => { const look = () => { const now = document.querySelector('.tag');
        if (!now || now.closest('.slot').querySelector('.place').dataset.go !== 'book:s' + n) { setTimeout(look, 20); return; } const r = (e) => e.getBoundingClientRect(), t = document.querySelector('.tag'), a = r(t);
        ok([t.closest('.slot').querySelector('.place').dataset.go, [...document.querySelectorAll('.hd b, .tx b, .tx small, .foot .btn')].filter((e) => { const b = r(e);
          return a.left < b.right && b.left < a.right && a.top < b.bottom - 3 && b.top + 3 < a.bottom; }).map((e) => e.textContent).join()]); }; look(); }); }, n);
      need(bad[0] === 'book:s' + n && !bad[1], `ป้ายต่อไปด่าน ${n} ทับ ${bad}`); } await bye(p); };
  // กดในหน้าตั้งค่าแล้วกรอบต้องไม่ขยับเลย
  const calm = async () => { const p = await open({ motion: 'no-preference' }); await onPage(p, 'home'); await press(p, 'set'); await onPage(p, 'set');
    await p.waitForFunction(() => document.getAnimations().every((a) => a.playState === 'finished')); // กรอบหล่นลงมาครั้งแรกเสร็จก่อน
    for (const go of ['set:1', 'vol:music:2', 'vol:voice:3', 'set:2', 'opt:mouse:1', 'set:0', 'opt:read:1']) { const d = await g(p, (go) => { const top = () => document.querySelector('.panel')
        .getBoundingClientRect().top; const a = top(); let m = 0; window.Game.app.go(go); return new Promise((ok) => { const t = performance.now(), f = () => { m = Math.max(m, Math.abs(top() - a));
        if (performance.now() - t < 400) requestAnimationFrame(f); else ok(m); }; f(); }); }, go); need(d < 2, `${go} กรอบขยับ ${d}`); }
    // เต็มจอ แล้วออกกลางโซนต้องพักเกม
    await press(p, 'home'); await onPage(p, 'home'); if (await p.locator('[data-go=full]').count()) { await press(p, 'full'); await p.waitForFunction(() => document.fullscreenElement);
      await p.waitForFunction(() => document.querySelector('[data-go=full] [data-icon=small]')); await g(p, () => window.Game.app.go('play:s1:2:main')); await onPage(p, 'play');
      await g(p, () => document.exitFullscreen()); await onPage(p, 'pause'); } else need(false, 'ไม่มีปุ่มเต็มจอ'); await bye(p); };
  // หน้าแรก: ลานซ้อมพิมพ์เข้าได้เลย ปุ่มล่างอยู่แถวเดียวไม่ทับกัน แม้มีปุ่มเริ่มใหม่
  const home = async () => { const p = await open({ speed: 6 }); await onPage(p, 'home'); await g(p, () => { window.Game.save.star('s1z1', 'main'); window.Game.app.go('home'); });
    await p.waitForFunction(() => document.querySelector('.foot [data-go=fresh]')); const r = await g(p, () => { const s = document.getElementById('game').getBoundingClientRect();
      return [...document.querySelectorAll('.foot .btn')].map((e) => { const b = e.getBoundingClientRect(), k = 1280 / s.width; return [(b.left - s.left) * k, (b.right - s.left) * k, b.height * k]; }); });
    need(r.length === 5 && r.every((b, i) => b[0] > (i ? r[i - 1][1] + 8 : 60) && b[1] < 1220 && b[2] < 70), 'ปุ่มล่างหน้าแรกไม่เรียงแถวเดียว ' + JSON.stringify(r));
    await press(p, 'yard'); await onPage(p, 'yard'); await press(p, 'home'); await onPage(p, 'home'); await bye(p); };
  await Promise.all([pages(0), pages(1), pages(2)]); await Promise.all([tag(), calm(), home()]);
};
