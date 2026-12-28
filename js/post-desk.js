// งานใหญ่ของไปรษณีย์ (91-93) บนจอจริง: เปิดใบสั่งดู ทำป้ายให้ครบทุกข้อ แล้วบันทึก  ไม่มีคำใบ้เอง ติดนานขึ้นปุ่มให้ขอเหมือนด่าน 9
// ป้ายที่ทำอยู่คือ P.label { spec ใบสั่ง, th, en, hue, pics [{ w, x, y }], file ชื่อที่บันทึก, dirty }  ข้อไหนก่อนก็ได้
// บันทึกทีหลังสุดเพราะแก้แล้วต้องบันทึกใหม่
(function () {
  const Game = window.Game, Art = window.Art, Desk = Game.desktop, T = Game.text, L = T.post.label, I = Art.deskIcons, P = Game.post, R = Game.rounds,
    S = Game.store, In = Game.input,
    BW = 520, BH = 324, PX = 92, HUE = ['#fffdf4', '#cfeaff', '#ffd9e6', '#d8f4c8'];
  I.label = I.sign; I.slip = I.note; T.desk.name.label = L.app; T.desk.name.slip = L.slip;
  const el = (p, tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text;
    return p.appendChild(e); };
  const btn = (p, id, text, fn, cls) => { const b = el(p, 'button', cls, text); b.dataset.id = id; b.onclick = fn; return b; };
  const pic = (w, px) => { const [v, c] = Art.paper.canvas(px * 2, px * 2); c.scale(2, 2); if (w === L.extra[0]) P.at(c, px / 2, px / 2, px / 110,
    Art.paperProps.starDraw);
    else if (w === 'รถ') P.at(c, px / 2, px / 2, px / 130, Art.paperProps.carDraw); else S.pic(c, w, px / 2, px / 2, px - 12);
      v.style.width = v.style.height = px + 'px'; return v; };
  const find = (id) => Desk.pc && [...Desk.pc.querySelectorAll('[data-id]')].find((e) => e.dataset.id === id && e.offsetParent),
    win = (k) => { const w = Desk.pc && Desk.pc.querySelector(`.win[data-app=${k}]`);
    return w && !w.classList.contains('min') ? w : null; };

  // ---- ใบสั่ง: ระดับ 1 พิมพ์ไทย ใส่รูป บันทึก  2 เพิ่มอังกฤษกับตั้งชื่อ  3 เพิ่มสีป้าย และสลับลำดับข้อ
  const order = (lv, rnd, set) => { const [th, en, own] = L.goods[set % L.goods.length], n = 1 + lv + (lv === 1 ? 0 : -1),
    like = lv === 1 ? own : R.shuffle([own, L.extra[set % 4]], rnd)[0],
    s = { th, pics: [like, Math.min(3, n)], name: lv === 1 ? '' : L.names[set % 4] }; if (lv > 1) s.en = en; if (lv > 2) s.hue = 1 + (set % 3);
  s.tray = R.shuffle([like, ...R.shuffle([...L.goods.map((g) => g[2]), ...L.extra].filter((w) => w !== like), rnd).slice(0, 2)], rnd); s.lv = lv;
  const head = ['th', ...(s.en ? ['en'] : []), 'pics', ...(s.hue ? ['hue'] : [])]; s.list = [...(lv > 2 ? R.shuffle(head, rnd) : head), 'save']; return s; };
  const tidy = () => { P.label.dirty = true; ticks(); }, N = () => P.label, right = () => N().pics.filter((p) => p.w === N().spec.pics[0]).length;
  const OK = { th: () => N().th.trim() === N().spec.th, en: () => N().en.trim() === N().spec.en, pics: () => N().pics.length === N().spec.pics[1] &&
    right() === N().spec.pics[1],
    hue: () => N().hue === N().spec.hue, save: () => !!N().file && !N().dirty && (!N().spec.name || N().file === N().spec.name) && N().spec.list.slice(0,
      -1).every((k) => OK[k]()) };
  const LINE = (k) => { const s = N().spec;
    return k === 'th' ? L.th(s.th) : k === 'en' ? L.en(s.en) : k === 'pics' ? L.pics(...s.pics) : k === 'hue' ? L.hue(L.hues[s.hue - 1]) : L.save(s.name ||
    s.th); };
  function ticks() { const w = win('slip'); if (w) w.querySelectorAll('.order li').forEach((e) => e.classList.toggle('ok', OK[e.dataset.k]())); }
  Desk.apps.slip = (w) => { w.querySelectorAll('.order').forEach((e) => e.remove()); const u = el(w, 'ol', 'order' + (N().spec.lv > 2 ? ' any' : ''));
    N().spec.list.forEach((k) => { el(u, 'li', '', LINE(k)).dataset.k = k; }); ticks(); };

  // ---- โปรแกรมทำป้าย
  function save(w) { const s = N(), put = (v) => { const dir = Desk.files[L.done] || (Desk.files[L.done] = []), old = dir.find((e) => e[1] === s.file);
    if (old) old[1] = v; else dir.push(['sign', v]);
    s.file = v; s.dirty = false; w.querySelector('.wtab span').textContent = v; w.note(L.saved); ticks(); };
      if (!s.spec.name) { put(s.spec.th); return; } if (s.file) { put(s.file); return; }
  const back = el(w, 'div', 'shade'), d = el(back, 'div', 'dlg save'), V = T.desk.save; el(d, 'b', '', V.title); el(d, 'div',
    'where').innerHTML = `${I.folder}${L.done}`; const row = el(d, 'label', '', V.name),
    n = el(row, 'input'), why = el(d, 'div', 'why'), foot = el(d, 'footer'), ok = () => { const v = n.value.trim();
      if (v === s.spec.name) { back.remove(); put(v); return; }
      why.textContent = v ? L.name(s.spec.name) : V.empty; n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); n.focus(); };
  n.dataset.id = 'd:name'; n.maxLength = 20; n.spellcheck = false; n.autocomplete = 'off'; n.oninput = () => { why.textContent = ''; };
    n.onkeydown = (e) => { if (e.key === 'Enter') ok(); };
  btn(foot, 'd:ok', V.ok, ok, 'main'); btn(foot, 'd:no', V.no, () => back.remove()); n.focus({ preventScroll: true }); }
  // ลากรูปจากถาดไปวาง รูปบนป้ายลากย้ายหรือลากออกได้
  function carry(w, b, name, at) { let from = null, ghost = null; const spot = (e) => { const g = Desk.pc.getBoundingClientRect(), k = 1280 / g.width;
    return [(e.clientX - g.left) * k, (e.clientY - g.top) * k]; },
    clear = () => { if (ghost) ghost.remove(); from = ghost = null; };
  b.onpointerdown = (e) => { if (e.button) return; e.preventDefault(); b.setPointerCapture(e.pointerId); from = spot(e); w.note(''); };
  b.onpointermove = (e) => { if (!from) return; const [x, y] = spot(e); if (!ghost) { if (Math.hypot(x - from[0], y - from[1]) < 8) return;
    ghost = el(Desk.pc, 'div', 'carry'); ghost.append(pic(name, PX));
    if (at) b.style.opacity = 0; } ghost.style.left = x - PX / 2 + 'px'; ghost.style.top = y - PX / 2 + 'px'; };
  b.onpointercancel = () => { clear(); b.style.opacity = ''; };
  b.onpointerup = (e) => { if (!from) return; const hit = ghost && spot(e), s = N(); clear();
    if (!hit) { if (!at) w.note(L.drop); return; } const g = Desk.where(w.querySelector('.board')), q = Desk.where(Desk.pc),
    x = hit[0] - (g.x - g.w / 2 - (q.x - q.w / 2)), y = hit[1] - (g.y - g.h / 2 - (q.y - q.h / 2)), on = x > 0 && y > 0 && x < BW && y < BH;
      if (at) s.pics = s.pics.filter((p) => p !== at);
  if (on && s.pics.length > 5) { w.note(L.full); paint(w); return; } if (on) s.pics.push({ w: name, x: Math.max(40, Math.min(BW - 40, x)), y: Math.max(40,
    Math.min(BH - 40, y)) });
  paint(w); tidy(); const [need, many] = s.spec.pics; w.note(on && name !== need ? L.wrongPic : right() > many ? L.tooMany : ''); }; }
  function paint(w) { const b = w.querySelector('.board'); b.style.background = HUE[N().hue]; b.querySelectorAll('.stuck').forEach((e) => e.remove());
    N().pics.forEach((p) => { const e = el(b, 'button', 'stuck');
    e.dataset.id = 'on:' + p.w; e.append(pic(p.w, PX)); e.setAttribute('aria-label', p.w); e.style.left = p.x - PX / 2 + 'px';
      e.style.top = p.y - PX / 2 + 'px'; carry(w, e, p.w, p); });
  w.querySelectorAll('.dots button').forEach((e, i) => e.setAttribute('aria-pressed', N().hue === i)); }
  Desk.apps.label = (w) => { const s = N(); w.classList.add('labeler'); w.querySelector('.wtab span').textContent = s.file || L.fresh; const top = el(w,
    'div', 'stop'), dots = el(top, 'div', 'dots'), note = el(top, 'p'),
    body = el(w, 'div', 'sbody'), tray = el(body, 'div', 'tray9'), board = el(body, 'div', 'board'); note.setAttribute('role', 'status');
      w.note = (t) => { note.textContent = t || ''; };
  if (s.spec.hue) HUE.forEach((k, i) => { const b = btn(dots, 'c:' + i, '', () => { s.hue = i; paint(w); tidy(); }); b.style.setProperty('--c', k);
    b.setAttribute('aria-label', i ? L.hues[i - 1] : L.fresh); });
  btn(top, 'save', T.sign.save, () => { if (!w.querySelector('.shade')) save(w); }, 'keep'); board.dataset.id = 'board';
  s.spec.tray.forEach((k) => { const b = el(tray, 'button'); b.dataset.id = 't:' + k; b.setAttribute('aria-label', k); b.append(pic(k, 84)); carry(w, b, k); });
  ['th', ...(s.spec.en ? ['en'] : [])].forEach((k) => { const n = el(board, 'input', 'w' + k); n.dataset.id = 'f:' + k; n.value = s[k];
    n.placeholder = L[k + 'Ask']; n.setAttribute('aria-label', L[k + 'Ask']); n.maxLength = 14;
    n.spellcheck = false; n.autocomplete = 'off'; n.oninput = () => { s[k] = n.value; const t = n.value, th = /[\u0E01-\u0E5B]/.test(t),
      lat = /[a-z]/i.test(t); n.classList.toggle('done', OK[k]()); tidy();
      w.note(k === 'th' && lat ? L.toThai : k === 'en' && th ? L.toEn : k === 'en' && /[a-z]/.test(t) ? T.sign.say.caps : ''); }; });
  paint(w); w.onkeydown = (e) => { if (e.ctrlKey && e.code === 'KeyS') { e.preventDefault(); if (!w.querySelector('.shade')) save(w); } }; };

  // ---- ขั้นที่ต้องทำตอนนี้ ใช้เมื่อเด็กขอคำใบ้ และบอต
  const step = () => { const s = N(); if (!win('label')) return { at: 'label', tip: L.app, bot: 'click' };
    if (find('d:name')) return find('d:name').value.trim() === s.spec.name ? { at: 'd:ok', tip: L.tip.ok, bot: 'click' }
    : { at: 'd:name', tip: L.tip.word, bot: s.spec.name }; const k = s.spec.list.find((q) => !OK[q]()); if (k === 'th' ||
      k === 'en') return { at: 'f:' + k, tip: L.tip.type, bot: s.spec[k] };
  if (k === 'hue') return { at: 'c:' + s.spec.hue, tip: L.tip.hue, bot: 'click' }; if (k !== 'pics') return { at: 'save', tip: L.tip.save, bot: 'click' };
    const bad = s.pics.find((p) => p.w !== s.spec.pics[0]);
  if (bad || s.pics.length > s.spec.pics[1]) return { at: 'on:' + (bad || s.pics[0]).w, tip: L.tip.off, how: 'hold', to: 'away' };
  return { at: 't:' + s.spec.pics[0], tip: L.tip.drag, how: 'hold', to: 'board' }; };
  const bot = () => { const q = step(), p = Desk.at(q.at); if (!p) return null; if (q.bot === 'click') return [{ do: 'click', x: p.x, y: p.y }];
    if (q.bot) { const e = find(q.at); return [{ do: 'click', x: p.x, y: p.y },
    ...(e.value ? [{ do: 'key', key: 'Control+a' }] : []), { do: 'type', text: q.bot }]; } const b = Desk.where(find('board')), n = N().pics.length;
  return [{ do: 'drag', x: p.x, y: p.y, to: [q.to === 'away' ? [b.x - b.w / 2 - 60, b.y + 140] : [b.x - 110 + n * 104, b.y + 92]] }]; };
  const count = () => N().spec.list.filter((k) => OK[k]()).length;
  const tasks = () => [{ ask: L.read, pic: 'slip', begin: () => { Desk.run('slip'); Desk.run('label'); }, now: () => step().at, how: () => step().how ||
    'left', to: () => (step().to === 'board' ? 'board' : null), tip: () => step().tip,
    step: count, met: () => OK.save(), ok: () => null, bot }];
  [1, 2, 3].forEach((lv) => P.add(90 + lv, { set: 'sp', props: P.PROPS, desk: (rnd, again,
    set) => { P.label = { spec: order(lv, rnd, set), th: '', en: '', hue: 0, pics: [], file: '', dirty: false };
    Desk.files[L.wait] = []; Desk.files[L.done] = []; return { icons: ['pc', { art: 'folder', name: L.wait, id: L.wait },
      { art: 'folder', name: L.done, id: L.done }], pins: ['slip', 'label'],
      place: { slip: [150, 20, 346, 390], label: [506, 50, 754, 484] } }; }, tasks, quiet: true, keep: true, icon: () => {}, look: () => {}, end: 1.6,
  pair: () => ({ rows: [L.pair[0], L.pair[1]] }), cast: (c, Sc, s) => { Sc.actor(c, 'wab', s.fin ? 'happy' : 'normal', 112, 300, 1.2, s.hop(1)); Sc.friend(c,
    'hamster', s.fin ? 'happy' : 'awake', 190, 980, 1.2, s.hop(0)); } },
  { next: 0.7, tasks: 1 }, { can: L.app }));
})();
