// งานของคนแป้นในด่านหน้าต่าง: wave กด Space ให้ฮูกโบกมือตอบ, lead กดลูกศรค้างพาฮูกเดิน (ลงบันได เข้าห้อง ออกจากห้อง)
// ช่องของงานดูหัวไฟล์ js/duo.js  ฮูกที่รอเดินอยู่ใน st.lead ทิศอยู่ใน st.kit.dir (js/panes.js)
(function () {
  const Game = window.Game, T = Game.text, Duo = Game.duo, { LR, held } = Duo.kit;
  Duo.jobs.wave = (st) => { const wait = () => (st.phase === 'play' ? st.targets.find((t) => t.step === 2 && !t.done) : null), at = (t) => {
    const o = t.W.owls[0],
    p = Game.panes.owlAt(st, t.W, o); return [p.x, p.y - o.size, o]; };
  return { word: T.duo.wave, keys: ['Space'], ok: (t) => t.step !== 2, hot: () => (wait() ? ['Space'] : []), key: (code) => { const t = wait();
    if (code !== 'Space') return;
    // กดเล่นตอนห้องเปิดอยู่ ฮูกก็โบกให้
    const top = Game.panes.top(st); if (top) top.owls[0].wave = st.t; if (t) { t.step = 3; Game.hint.hit(); } },
  // วับกับปุ่มอยู่ข้างฮูกฝั่งกลางห้อง ไม่บังแถบบนของหน้าต่าง
  at: () => { const t = wait(); if (!t) return [1030, 506, 104]; const [x, y, o] = at(t); return [x + (o.x > 0 ? -116 : 116), y + 132, 84]; },
  front: (c) => { const t = wait(); if (t) { const [x, y, o] = at(t); Duo.cap(c, 'Space', x + (o.x > 0 ? -116 : 116), y + 38, st.t); } },
  bot: () => (wait() ? [{ do: 'key', key: 'Space' }] : null) }; };
  const lead = (word) => (st) => { const need = () => LR[+(st.kit.dir > 0)], on = () => !!st.lead && held(need()) && !held(LR[+(st.kit.dir < 0)]),
    who = () => (st.lead ? Game.panes.rules[st.kit.rule].walker(st, st.lead) : null);
  return { word: T.duo[word], keys: LR, ok: () => true, on, hot: () => (st.lead && !on() ? [need()] : []), at: () => { const p = who();
    return p ? [p.x + st.kit.dir * 64, p.y - 116, 84] : [st.kit.wab || 1040, 506, 104]; },
  front: (c) => { const p = who(); if (p && !on()) Duo.cap(c, need(), p.x, p.y - 132, st.t); },
  bot: () => (st.lead ? on() ? null : [{ do: 'free' }, { do: 'hold', key: need() }] : null) }; };
  ['down', 'enter', 'out'].forEach((k) => { Duo.jobs[k] = lead(k); });
})();
