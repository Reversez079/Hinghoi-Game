// ลานซ้อมส่วน Shift / Caps Lock และพิมพ์ประโยค (ชุด yard ใน tools/test.js)
module.exports = async ({ open, onPage, until, press, good, clean, need, DO }) => {
  // รายการประโยคและคำ: ครบ 40/40/20 ไม่ซ้ำ กดได้ทุกตัว ระดับง่ายไทยไม่ใช้ Shift คำไทยไม่มีสระลอย และไม่ล้นจอ
  const data = async () => { const p = await open(), bad = await p.evaluate(() => {
    const G = window.Game, I = G.input, L = G.lines, W = G.text.shift, U = window.Art.board, c = document.createElement('canvas').getContext('2d'), out = [];
    const can = (s) => [...s].forEach((ch) => { if (!I.find(ch)) out.push(`${s} กดไม่ได้ ${ch}`); }), up = (s) => [...s].some((ch) => I.find(ch).shift);
    const fit = (w) => { const n = G.typing.group([...w]).length, s = Math.min(96, 640 / (n * 1.12)); if (s < 58) out.push(`${w} แผ่นเล็กไป ${Math.round(s)}`);
      if (G.typing.lang(w) === 'th' && G.typing.group([...w]).some((g) => g.n &&
        /[\u0E31\u0E33-\u0E3A\u0E47-\u0E4E]/.test([...w][g.at]))) out.push(w + ' มีสระลอย'); };
    for (const l of ['th', 'en']) { const all = L[l].flat(); if (L[l].map((a) => a.length).join() !== '40,40,20') out.push(l + ' ต้องมี 40 40 20');
      if (new Set(all.map((s) => s.replace(/\|/g, ''))).size !== 100) out.push(l + ' ประโยคซ้ำ');
      all.forEach((s, i) => { const t = s.replace(/\|/g, ''); can(t); s.split(/[| ]/).forEach((w, k, a) => fit(w + (l === 'en' && k < a.length - 1 ? ' ' :
        '')));
        const px = U.width(c, t, 40) > 740 ? 32 : 40; if (U.width(c, t, px) > 760) out.push(t + ' ยาวเกินแถบ');
        if (l === 'th' && i < 40 && up(t)) out.push(t + ' ระดับง่ายห้ามใช้ Shift'); if (l === 'th' && / /.test(t)) out.push(t + ' ห้ามเว้นวรรค');
        if (l === 'en' && !/^[A-Z][A-Za-z ,]*[a-z][.?]$/.test(t)) out.push(t + ' ต้องขึ้นตัวใหญ่ จบด้วยจุด'); }); }
    Object.entries(W).forEach(([k, a]) => { if (new Set(a).size !== a.length) out.push(k + ' คำซ้ำ'); a.forEach((w) => { can(w); fit(w);
      if (!up(w)) out.push(w + ' ไม่ได้ใช้ Shift'); if (k === 'title' && !/^[A-Z][a-z]+$/.test(w)) out.push(w + ' ต้องใหญ่ตัวแรก');
      if (k === 'caps' && !/^[A-Z]{3,}$/.test(w)) out.push(w + ' ต้องใหญ่ทั้งคำ'); }); });
    // ประโยคไม่ซ้ำข้ามรอบ และเปลี่ยนระดับไปมาแล้วยังได้ครบ 5 ประโยคเสมอ
    for (const l of ['th', 'en']) { const seen = new Set(); for (let r = 0; r < 8; r++) G.practice.say(l).lines.forEach((x) => seen.add(x.text));
      if (seen.size !== 40) out.push(`${l} 8 รอบแรกได้ ${seen.size} ประโยค ควรได้ 40 ไม่ซ้ำ`);
      for (let r = 0; r < 60; r++) { G.save.data.yard.lv = { [l]: [1, 1, 1, 2, 2, 0][r % 6] }; const s = G.practice.say(l);
        if (new Set(s.lines.map((x) => x.text)).size !== 5) { out.push(`${l} รอบ ${r} ได้ ${s.lines.length} ประโยค`); break; } } }
    return out; }); need(!bad.length, bad.join('\n')); clean(p); await p.context().close(); };

  // เล่นจบจริงทุกแบบ คนเดียวและสองคน ไม่พลาดเลยต้องได้ 100% และประโยคขึ้นระดับ
  const full = async (hash, two) => { const p = await open({ hash, speed: 10 }); await onPage(p, 'play');
    const turns = new Set(); for (let i = 0; i < 400; i++) { const s = await p.evaluate(() => { const g = window.Game, t = g.stage.now;
      return { page: g.app.page, bot: !!t.bot(), k: t.lines ? t.lines.findIndex((l) => t.k < l.to) % 2 : t.k % 2 }; });
      if (s.page === 'yardDone') break; if (s.bot) { turns.add(s.k); await good(p); } else await p.waitForTimeout(25); }
    await onPage(p, 'yardDone'); const r = await p.evaluate(() => ({ s: window.Game.stage.now.score, lv: window.Game.save.data.yard.lv, k:
      window.Game.stage.now.yard }));
    need(r.s.acc === 100 && !r.s.weak.length, hash + ' ผลผิด ' + JSON.stringify(r)); if (/say/.test(hash)) need(r.lv[r.k.slice(4)] === 1,
      hash + ' ต้องขึ้นระดับ');
    if (two) need(turns.size === 2, hash + ' ต้องผลัดกันสองคน'); await press(p, 'yard:' + r.k); await onPage(p, 'play'); clean(p); await p.context().close(); };

  // ไฟ Caps Lock และปุ่ม Shift: เกมชี้ถูกปุ่มทุกสถานะ
  const caps = async () => { const p = await open({ hash: '#sl-shift-en', speed: 8 }); await onPage(p, 'play');
    const key = (code, k, on, shift, up) => p.evaluate(([code, key, modifierCapsLock, shiftKey, t]) => document.body.dispatchEvent(new KeyboardEvent(t, {
      code, key,
      modifierCapsLock, shiftKey, bubbles: true })), [code, k, !!on, !!shift, up ? 'keyup' : 'keydown']);
    const see = () => p.evaluate(() => { const s = window.Game.stage.now; return { hot: s.hot().join(), i: s.w.i, w: s.w.w, k: s.k, why: s.w.why }; });
    const at = async (k) => { for (;;) { await until(p, () => window.Game.stage.now.bot()); const n = await see(); if (n.k >= k) return n; await good(p); } };
    let s = await see(); await until(p, () => window.Game.stage.now.bot()); s = await see(); need(/,Shift/.test(s.hot),
      'ตัวแรกใหญ่ต้องชี้ Shift ' + JSON.stringify(s));
    s = await at(2); need(s.hot === 'Caps', 'ใหญ่ทั้งคำต้องชี้ Caps ' + JSON.stringify(s)); await key('CapsLock', 'CapsLock', true);
    s = await see(); need(s.hot && !/Caps|Shift/.test(s.hot), 'ไฟติดแล้วต้องชี้ตัวอักษรอย่างเดียว ' + JSON.stringify(s));
    const w = s.w; for (const ch of w) { await key('Key' + ch, ch, true); await key('Key' + ch, ch, true, false, true); } // ไฟติด กดปุ่มเปล่าได้ตัวใหญ่
    s = await at(4); await key('F2', 'F2', true); s = await see(); need(s.hot === 'Caps', 'คำตัวเล็กไฟยังติดต้องชี้ Caps ให้ปิด ' + JSON.stringify(s));
    await key('CapsLock', 'CapsLock', false); s = await see(); need(!/Caps/.test(s.hot), 'ปิดไฟแล้วต้องเลิกชี้ Caps ' + JSON.stringify(s)); clean(p);
      await p.context().close(); };

  // กดด้วยปุ่มจริงผ่านเบราว์เซอร์ (Playwright พิมพ์ได้แต่อังกฤษ): Shift ตัวใหญ่ เว้นวรรค และจุด
  const real = async () => { const p = await open({ hash: '#sl-say-en', speed: 8 }); await onPage(p, 'play'); await until(p, () => window.Game.stage.now.bot());
    const text = await p.evaluate(() => window.Game.stage.now.lines[0].text); await p.keyboard.type(text, { delay: 15 });
    const s = await p.evaluate(() => { const t = window.Game.stage.now; return [t.total, t.right, t.phase, t.k === t.lines[0].to - 1 ||
      t.k === t.lines[0].to]; });
    need(s[0] === text.length && s[1] === s[0] && s[3], `พิมพ์ "${text}" เร็ว ๆ ต้องไม่หล่น ` + s);
    // พลาดบ่อย: ระดับไม่ขึ้น และเว้นวรรคไม่นับเป็นปุ่มที่อ่อน
    await until(p, () => window.Game.stage.now.bot()); for (let i = 0; i < 3; i++) { await DO.char(p, { code: 'KeyQ', key: 'q' }); await good(p); }
    const l = await p.evaluate(() => { const y = window.Game.save.data.yard; window.Game.stage.now.finish(); return Object.keys(y.weak || {}); });
    need(!l.some((ch) => /[ .?]/.test(ch)), 'ปุ่มอ่อนต้องไม่มีเว้นวรรค ' + l); clean(p); await p.context().close(); };
  await Promise.all([data(), full('#sl-shift-th'), full('#sl-shift-en-2p', true), full('#sl-say-th-2p', true), full('#sl-say-en'), caps(), real()]);
};
