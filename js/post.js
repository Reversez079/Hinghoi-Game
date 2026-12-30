// ไปรษณีย์หิ่งห้อย (ด่านพิเศษ sp) เล่นรอเพื่อน: เลือกงาน 1 ใน 3 ทำ 20-40 วินาที ได้แสตมป์กับของแต่งเมือง ครบ 5 งานมีงานใหญ่
// เลขงาน (z ของโซน) = เพื่อนลำดับที่ x 10 + ระดับ 1-3 งานใหญ่ 91-93 เมือง 5  งานอยู่ js/post-jobs.js งานใหญ่ js/post-desk.js เมือง js/post-town.js
// งานทุกชิ้นใช้เครื่องเล่นเดียวกับโซนจริง (Stage.start) ไฟล์นี้ดูแลแค่ว่าจะเสนองานไหน และได้อะไรเมื่อเสร็จ
(function () {
  const Game = window.Game, T = Game.text, W = T.post, C = Game.config, F = C.post, Save = Game.save, Stage = Game.stage, R = Game.rounds, Hint = Game.hint,
    S = Game.screens, H = S.html, P = (Game.post = { SKILLS: ['chick', 'mole', 'snail', 'worm', 'owl', 'hamster', 'crab', 'octo'] }), SK = P.SKILLS;
  // ซ่อนจากรายชื่อด่าน แผนที่ ใบสรุป และชุดทดสอบโซนจึงไม่นับเป็นด่าน (เหมือนรอบลองของถามวับ)
  Object.defineProperty(Stage.all, 'sp', { value: { set: 'sp', zones: {} }, enumerable: false });
  P.add = (no, def, cfg, play) => { const id = 'spz' + no; Stage.all.sp.zones['z' + no] = { props: [], ways: { main: {} }, ...def }; C.zones[id] = cfg || {};
    T.play[id] = { ...play, ...T.postPlay[no] }; };
  P.skill = (no) => (no > 90 ? 'all' : SK[Math.floor(no / 10) - 1]);
  P.has = (no) => !!Stage.zone('sp', no);
  const num = (s, l) => (s === 'all' ? 9 : SK.indexOf(s) + 1) * 10 + l, tops = (s) => [3, 2, 1].find((l) => P.has(num(s, l))) || 0;

  // เก็บในคาบเดียวกับดาว  n งานทั้งหมด run งานตั้งแต่งานใหญ่ครั้งก่อน last งานล่าสุด  ต่อทักษะ: done กี่งาน lv ระดับ 0-2 ok ทำได้เองติดกัน clue ต้องใช้คำใบ้
  // bad ผิดบ่อยแค่ไหน
  // deck จดหมายที่วางให้เลือกอยู่ [{ no, gift: [ของ, กี่ชิ้น] }]  bag ของที่ยังไม่ได้วาง town ของในเมือง (js/post-town.js)  who ตาใครเลือก  later
  // ขอทำงานใหญ่ทีหลัง
  const blank = () => ({ n: 0, run: 0, last: [], done: {}, lv: {}, ok: {}, clue: {}, bad: {}, deck: null, bag: { ...F.start }, town: [], who: 1,
    later: false });
  const now = (P.now = () => Save.data.post || (Save.data.post = blank())), get = (o, k) => o[k] || 0;

  // ---- เลือกงานตามฝีมือ ไม่บอกเด็กว่าใบไหนคือจุดอ่อน แต่ใบนั้นได้ของชิ้นใหญ่กว่า
  const draw = (list, weigh) => { const w = list.map(weigh), all = w.reduce((a, b) => a + b, 0); let r = Math.random() * all; if (!all) return null;
    return list.find((_, i) => (r -= w[i]) < 0) || list[list.length - 1]; };
  // ผิดบ่อยหรือยังไม่ได้ทำในคาบนี้ ยิ่งผิดบ่อยยิ่งออกบ่อย
  P.weak = (s) => (get(now().done, s) ? 0 : F.fresh) + Math.min(F.badMost, get(now().bad, s)) * F.weak;
  P.deal = () => {
    const p = now(), last = p.last.map(P.skill), can = SK.filter((s) => tops(s) && s !== last[last.length - 1]),
      rest = (got) => can.filter((s) => !got.includes(s)),
      even = (s) => (last.slice(-3).includes(s) ? 0.3 : 1), lv = (s, up) => num(s, Math.min(tops(s), get(p.lv, s) + 1 + (up || 0)));
    const a = draw(can, P.weak) || draw(can, even), good = rest([a]).filter((s) => get(p.done, s) && get(p.bad, s) < 1), b = draw(good, (s) => 1 + get(p.ok, s))
      || draw(rest([a]), even), c = draw(rest([a, b]), even);
    const big = R.shuffle(F.gifts.big, Math.random), small = R.shuffle(F.gifts.small, Math.random);
    p.deck = R.shuffle([{ no: lv(a), gift: big[0] }, { no: lv(b, good.includes(b) ? 1 : 0), gift: small[0] }, { no: lv(c), gift: small[1] }], Math.random);
    Save.write(); return p.deck;
  };
  P.big = () => ({ no: num('all', Math.min(tops('all'), get(now().lv, 'all') + 1)), gift: F.gifts.all[get(now().done, 'all') % F.gifts.all.length] });
  P.ready = () => now().run >= F.big && !!tops('all');
  P.deck = () => now().deck || P.deal();
  P.later = () => { now().later = !now().later; Save.write(); };

  // ความผิดจากด่าน 1-8 ใช้เลือกงานด้วย
  const mark = R.mark; R.mark = (id, ok, cap) => { const m = /^s([1-8])z/.exec(id); if (m) P.note(SK[m[1] - 1], ok); mark(id, ok, cap); };
  P.note = (s, ok) => { const b = now().bad; b[s] = Math.max(0, Math.min(F.badMost, get(b, s) + (ok ? -F.heal : 1))); };

  // ---- เริ่มงาน: ทุกครั้งเป็นรอบแรกของโซน ไม่เล่นต่อของเก่า งานที่ค้างไม่นับว่าพลาด
  P.begin = (no) => { const id = 'spz' + no, d = Save.data; [d.stars, d.at, d.lv].forEach((o) => { delete o[id]; }); };
  // ดูว่างานนี้ต้องใช้คำใบ้ไหม
  P.watch = (st) => { if (st.z < 10) return; const up = st.update, s = P.skill(st.z); let miss = 0; st.update = (dt) => { up(dt); const h = Hint.state();
    if (st.phase === 'play' && (h.miss >= C.hint.trail || h.late >= 2 || st.tip)) st.clued = true; if (h.miss > miss) P.note(s, false); miss = h.miss; }; };
  P.done = (st) => {
    const p = now(), s = P.skill(st.z), big = s === 'all', card = big ? P.big() : (p.deck || []).find((k) => k.no === st.z) ||
      { gift: F.gifts.small[st.z % 5] }, l = st.z % 10 - 1;
    p.n++; p.run = big ? 0 : p.run + 1; p.done[s] = get(p.done, s) + 1; p.last = [...p.last, st.z].slice(-6); p.deck = null; p.later = false; p.who = 3 - p.who;
    p.bag[card.gift[0]] = get(p.bag, card.gift[0]) + card.gift[1]; const v = get(p.lv, s);
    if (st.clued) { p.ok[s] = 0; p.clue[s] = get(p.clue, s) + 1; if (p.clue[s] >= F.down) { p.clue[s] = 0; p.lv[s] = Math.max(0, v - 1); } }
    else { p.clue[s] = 0; p.ok[s] = get(p.ok, s) + 1; p.bad[s] = Math.max(0, get(p.bad, s) - F.good);
      if (l > v) { p.lv[s] = l; p.ok[s] = 1; } else if (p.ok[s] >= F.up) { p.ok[s] = 0; p.lv[s] = Math.min(2, v + 1); } }
    Save.write(); return { s, gift: card.gift, big };
  };

  // ---- หน้าเลือกงาน และสมุดแสตมป์
  const gift = ([k, n]) => `<span class="gift"><span data-draw="gift:${k}"></span>${n > 1 ? `<em>${n}</em>` : ''}</span>`;
  const letter = ({ no, gift: g }, i, cls) => { const s = P.skill(no); return `<button class="btn letter ${cls || ''}" style="animation-delay:${i * 0.07}s"
    data-go="job:${no}" aria-label="${W.jobs[no]}"><span class="from"><span data-draw="who:${s}"></span>${gift(g)}</span>
    <small>${s === 'all' ? W.bigFrom : W.from(T.sign.friends[s])}</small><b>${W.jobs[no]}</b><span data-draw="how:${no}"></span></button>`; };
  const row = (...list) => `<div class="postrow">${list.join('')}</div>`, bag = () => Object.values(now().bag).reduce((a, b) => a + b, 0);
  P.enough = () => S.btn('enough', W.enough, '', 'nav enough');
  H.post = (arg) => { const p = now(), two = Game.players.two(), big = P.ready() && !p.later, got = arg && arg.got;
    const lamps = Array.from({ length: F.big }, (_, i) => `<span data-draw="mail:${+(i < p.run)}"></span>`).join('');
    return `${S.bar('map', 'map', T.back)}<div class="hang card goal"><span class="say">${big ? W.big : two ? W.turn(p.who) : W.pick}</span><span class="lamps"
      >${lamps}</span></div>${P.enough()}<div class="letters${big ? ' one' : ''}">${big ? letter(P.big(), 0, 'go') : P.deck().map((k, i) => letter(k,
        i)).join('')}</div>
      ${got ? `<div class="card gotit" role="status">
        <b>${W.got}</b><span data-draw="stamp:${got.s}"></span><span>${W.one}</span><span data-draw="gift:${got.gift[0]}"
      ></span><span>${W.items[got.gift[0]]}${got.gift[1] > 1 ? ` ${got.gift[1]}` : ''}</span></div>` : ''}
      ${row(S.btn('town', `<span data-draw="gift:house"></span>${W.town}${bag() ? `<em>${bag()}</em>` : ''}`), S.btn('stamps',
        `<span data-draw="stamp:chick"></span>${W.book}`),
      P.ready() ? S.btn('later', p.later ? W.bigReady : W.later, '', p.later ? 'go' : '') : '')}`; };
  H.stamps = () => `${S.bar('post', 'map', W.post)}
    <div class="hang card goal">${W.today}</div><div class="stampbook" role="img" aria-label="${[...SK, 'all'].map((s) =>
    `${W.skills[s]} ${Math.min(3, get(now().done, s))}`).join(' ')} ${W.skills.sky} ${
    Game.sky.count()}" data-draw="book"></div>${row(S.btn('post', W.next, '', 'go'), S.btn('town', W.town),
    S.btn('enough', W.enough, '', 'nav'))}`;
  P.shown = (s) => Math.min(3, get(now().done, s)); // แถวท้าทายนับจากดาวที่ได้ในหอดูดาว
})();
