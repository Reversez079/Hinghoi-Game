// การสอนบนจอจริง: รูปทีละขั้นในป้าย ลูกศรสาธิต และป้ายบอกท่าข้างของที่ต้องกด  ใช้โดย js/desk-zone.js
// งานหนึ่งข้อมี plan = [ขั้น] และ on() = กำลังอยู่ขั้นที่เท่าไร
//   ขั้น = { k ชนิด (ใช้จำว่าเคยสาธิตแล้ว), pic รูปใน Art.stepPic, say ข้อความในป้ายตอนทำตาม,
//     tx ข้อความข้างของแทนคำกลาง, word คำที่ต้องพิมพ์, card การ์ดของใหม่ }
// สามแบบ: teach ทำตาม (เห็นรูปทุกขั้น ท่าที่ยังไม่เคยเจอสาธิตให้)  own ลองเอง (ช่องว่าง ทำถูกแล้วรูปจึงขึ้น)  plain ของเดิม ไม่มี plan
(function () {
  const Game = window.Game, Art = window.Art, Desk = Game.desktop, T = Game.text.desk, U = Art.board, H = (Desk.guide = {}), GAP = 26, TOP = 84;
  const el = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; };
  const mice = {}, mouse = (how) => { const [v, c] = Art.paper.canvas(124, 144); c.scale(2, 2); c.translate(31, 46); c.scale(0.56, 0.56);
    const m = mice[how] || (mice[how] = (d) => U.mouse(d, 0, 0, 1, how === 'double' || how === 'hold' ? 'left' : how)); m(c); return v; };
  const ARROW = '<svg viewBox="0 0 30 42"><path d="M3 2v31l7.5-7 5.5 13 6-2.6-5.5-12.6H27z" fill="#fff" stroke="#1b1b1f" stroke-width="2.6"'
    + ' stroke-linejoin="round"/></svg>';
  let box = null, was = '', spotR = null;

  // ---- รูปทีละขั้นในป้าย  mode teach own  offer = ติดนาน เผยรูปขั้นนี้
  H.chips = (plan, on, mode, offer) => plan.map((s, i) => { const done = i < on, now = i === on, see = mode === 'teach' || done || (now && offer);
    const art = see ? Art.stepPic(typeof s.pic === 'function' ? s.pic() : s.pic) : '';
    return `${i ? '<i>›</i>' : ''}<span class="chip${done ? ' ok' : ''}${now ? ' on' : ''}${see ? '' : ' no'}">${art}</span>`; }).join('');

  // ---- ป้ายบอกท่า: เลือกข้างที่ไม่บังของที่ต้องกด  r = กรอบของเป้า  ban = [[กรอบ, น้ำหนัก]]
  const over = (a, b) => Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[1] + a[3], b[1] + b[3])
    - Math.max(a[1], b[1]));
  const place = (r, w, h, ban) => { const [x, y, a, b] = r, cx = x + a / 2, cy = y + b / 2, fit = (v, n, m) => Math.max(6, Math.min(m - n - 6, v)),
    list = [['r', x + a + GAP, fit(cy - h / 2, h, 636)], ['u', fit(cx - w / 2, w, 1280), y - h - GAP], ['d', fit(cx - w / 2, w, 1280), y + b + GAP],
      ['l', x - w - GAP, fit(cy - h / 2, h, 636)]];
    if (b > 200) list.unshift(['in', fit(cx - w / 2, w, 1280), y + b - h - 14]); // ของใหญ่ เช่นกระดาษพิมพ์ วางข้างในชิดล่าง
    const cost = ([, X, Y], i) => { const me = [X, Y, w, h], out = w * h - over(me, [0, 0, 1280, 636]);
      return i * 260 + out * 60 + ban.reduce((n, [q, k]) => n + over(me, q) * k, 0); };
    return list.map((p, i) => [cost(p, i), p]).sort((p, q) => p[0] - q[0])[0][1]; };
  const rect = (e) => { const p = Desk.where(e); return [p.x - p.w / 2, p.y - p.h / 2 - TOP, p.w, p.h]; };
  const find = (id) => [...Desk.pc.querySelectorAll('[data-id]')].find((e) => e.dataset.id === id && e.offsetParent && !e.closest('.guide'));

  H.hide = () => { if (box) box.remove(); box = null; was = ''; spotR = null; };
  // o: { id ของที่ต้องทำ, how ท่า, to ลากไปหา id หรือ 'end' สุดบรรทัด, low ต้องเลื่อนก่อน, tx ข้อความ, key ปุ่มที่ต้องกด }
  H.show = (o) => {
    const pc = Desk.pc, e = pc && (o.low ? pc.querySelector('.win.act .files') : find(o.id)); if (!e) { H.hide(); return; }
    const how = o.low ? (o.low > 0 ? 'wheeldown' : 'wheelup') : o.how, r = rect(e), goal = o.to && o.to !== 'end' ? find(o.to) : null,
      key = [o.id, how, o.to, o.tx, o.key, ...r.map((v) => Math.round(v / 4)), !!goal].join('|'); if (key === was && box && box.isConnected) { near(); return; }
    H.hide(); was = key; spotR = r; box = el('div', 'guide'); const keys = how === 'type' || how === 'enter', bub = el('div', 'gbub'),
      word = o.tx || T.how[how];
    if (keys) bub.append(el('kbd', '', o.key || 'Enter')); else bub.append(mouse(how)); const say = el('span', ''); say.textContent = word; bub.append(say);
    box.append(bub); pc.append(box); const w = bub.offsetWidth, h = bub.offsetHeight, ban = [];
    pc.querySelectorAll('[data-id], .wctl button, .wfoot, .stop p').forEach((n) => { if (n === e || n.contains(e) || e.contains(n) || !n.offsetParent) return;
      ban.push([rect(n), n === goal ? 6 : n.closest('.win, .trap, .ctx, .tbar') ? 1 : 0.5]); });
    if (o.to === 'end') ban.push([[r[0], r[1], r[2] + 60, r[3]], 6]); // ที่ลูกศรต้องลากผ่าน
    if (goal) { const g = rect(goal), a = [r[0] + r[2] / 2, r[1] + r[3] / 2], b = [g[0] + g[2] / 2, g[1] + g[3] / 2];
      for (let i = 1; i < 6; i++) ban.push([[a[0] + (b[0] - a[0]) * i / 6 - 40, a[1] + (b[1] - a[1]) * i / 6 - 40, 80, 80], 2]); }
    const [side, x, y] = place(r, w, h, ban); bub.classList.add('g' + side); bub.style.left = x + 'px'; bub.style.top = y + 'px';
    bub.style.setProperty('--tail', (/[ud]/.test(side) && side !== 'in' ? Math.max(28, Math.min(w - 28, r[0] + r[2] / 2 - x)) : Math.max(24, Math.min(h - 24,
      r[1] + r[3] / 2 - y))) + 'px');
    if (keys) return; const cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2, wheel = /^wheel/.test(how), line = o.to === 'end', a = line ? [r[0] + 1, cy] : wheel
      ? [cx + r[2] * 0.3, cy] : [cx, cy], g = goal && rect(goal), b = line ? [r[0] + r[2] + 3, cy] : g ? [g[0] + g[2] / 2, g[1] + g[3] / 2] : a;
    const tip = Game.input.touched ? [Game.input.tip.x, Game.input.tip.y - TOP] : [640, 400], c = el('div', 'gcur ' + (wheel ? 'gwheel' : how), ARROW);
    [['--x0', tip[0]], ['--y0', Math.max(0, tip[1])], ['--x1', a[0]], ['--y1', a[1]], ['--x2', b[0]], ['--y2', b[1]]].forEach(([k, v]) =>
      box.style.setProperty(k, Math.round(v) + 'px'));
    if (line) { const s = el('div', 'gband'); Object.assign(s.style, { left: r[0] + 'px', top: r[1] + 'px', width: r[2] + 'px', height: r[3] + 'px' });
      box.append(s); }
    if (!wheel) for (let i = 0; i < (how === 'double' ? 2 : 1); i++) box.append(el('div', 'grip' + (i ? ' two' : '')));
    box.append(c); if (Game.scene.lite) box.classList.add('calm'); near();
  };
  // ลูกศรจริงมาถึงแล้ว ลูกศรสาธิตหลบให้เด็กทำเอง
  function near() { const p = Game.input.tip, r = spotR; if (!r || !box) return; const y = p.y - TOP;
    box.classList.toggle('near', p.x > r[0] - 12 && p.x < r[0] + r[2] + 12 && y > r[1] - 12 && y < r[1] + r[3] + 12); }
  H.on = () => !!box && box.isConnected;

  // ---- ท่าของขั้นนี้: ช่องพิมพ์ยังไม่ได้คลิก ต้องคลิกก่อน
  H.move = (t, step, id) => { const f = document.activeElement, typing = step && step.word, e = typing && find(id), inside = e && (f === e);
    if (typing && inside) return step.enter ? { id, how: 'enter', tx: T.how.enter } : { id, how: 'type', key: step.key || step.word[0],
      tx: step.tx ? step.tx() : T.how.type(step.word) };
    return { id, how: t.how ? t.how() : 'left', to: t.to && t.to(), tx: typing ? '' : step && (typeof step.tx === 'function' ? step.tx() : step.tx) }; };
})();
