// ลานซ้อม: เลือกฝึก แป้นไทย แป้นอังกฤษ สลับภาษา และเช็กฝีมือ 1 นาที ผลเทียบกับรอบก่อนของตัวเองเท่านั้น
(function () {
  const Game = window.Game, D = window.Art.paperProps, T = Game.text, Y = T.yard, S = Game.screens, H = S.html, C = Game.config, R = Game.rounds,
    Save = Game.save,
    P = Game.players, Pr = (Game.practice = { KINDS: ['th', 'en', 'mix', 'check'] });
  const sorted = (a) => a.slice().sort((x, y) => x.length - y.length), heavy = (w) => [...w].reduce((n, ch) => n + ((Save.data.yard.weak || {})[ch] || 0), 0);
  // คำใหม่ทุกรอบ คำที่มีปุ่มที่ติดบ่อยได้ออกก่อน ไม่เกินครึ่งรอบ ที่เหลือสุ่ม
  const deal = (l, n) => { const key = 'sl@' + l, all = T.words[l], pool = Save.data.yard.easy === false ? all : all.slice(0, C.typing.easy);
    return R.deal(key, pool, n, { keep: 2, first: (w) => heavy(w), upTo: Math.ceil(n / 2) }); };
  Pr.words = (kind) => { if (kind === 'check') return T.words.check; if (kind !== 'mix') return sorted(deal(kind, C.typing.round));
    const n = C.typing.round / 2,
    [a, b] = [sorted(deal('th', n)), sorted(deal('en', n))]; return a.flatMap((w, i) => [w, b[i]]); };
  Pr.start = (kind) => {
    const check = kind === 'check', words = Pr.words(kind);
    return (Game.stage.now = Game.typing.run({ id: 'sl' + kind, sid: 'sl', z: 0, yard: kind, def: { ways: { main: {} } }, way: 'main', first: false, words,
      skin: Game.typing.skins.yard, per: 1, pause: C.typing.between, fingers: !check, bare: check, mix: kind === 'mix',
      coach: kind === 'mix' ? C.typing.coach : 0, tally: false, can: Y.can,
      limit: check ? 60 : 0, limit0: check ? 60 : 0, goal: (st) => T.type.word(st.w.w), after: done }));
  };
  function done(st) {
    const y = Save.data.yard, acc = st.total ? Math.round((st.right / st.total) * 100) : 0, cpm = Math.round((st.total / Math.max(1, st.limit0 ||
      st.time)) * 60);
    st.score = { acc, cpm, was: y[st.yard] || null, count: st.hits, weak: Object.entries(y.weak || {}).filter(([ch, n]) => n >= 1 && (st.yard === 'mix'
      || st.yard === 'check' || Game.typing.lang(ch) === st.yard)).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([ch]) => ch) };
    y[st.yard] = { acc, cpm }; if (acc >= 95) y.easy = false; else if (acc < 75) delete y.easy; Save.write(); Game.app.yard(st);
  }
  Pr.decor = (c) => D.lampRow(c, 3, 10);

  const one = (k, cls) => `<button class="btn way kind${cls}" data-go="yard:${k}"><span data-pic="yard${k}"></span><b>${Y[k]}</b></button>`;
  H.yard = () => `${S.bar('home', 'home', T.home)}<div class="hang card goal">${Y.which}</div>
    <div class="ways yard">${one('th', ' go')}${one('en', '')}${one('mix',
    '')}</div><div class="ways yard low2">
    <button class="btn" data-go="yard:check"><i data-star="1"></i>${Y.check}</button><button class="btn" data-go="mode:${P.two()
    ? 1 : 2}">${P.two() ? '' : '<span data-duo></span>'}${P.two() ? T.alone : Y.two}</button></div>`;
  H.yardDone = (st) => { const s = st.score, w = s.was, fast = s.acc >= C.typing.fastAt || st.yard === 'check';
    return `${S.sq('home', 'home', T.home, 'tl')}${S.sound()}<div class="hang card goal">${st.yard === 'check' ? Y.checked : Y.done}</div>
      <div class="ways yard score">
      <div class="card"><span>${P.two() && !st.limit0 ? Y.team : Y.acc}</span><strong>${s.acc}%</strong><span>${w ? Y.was(w.acc) : Y.firstTime}</span>${fast
    ? `<em>${Y.speed(s.cpm)}</em>` : ''}</div><div class="card"><span>${s.weak.length ? Y.weak : Y.none}</span><div class="caps">${s.weak.length ?
      s.weak.map((ch) =>
    `<kbd>${/[ัิีึืุู้่]/.test(ch) ? '◌' : ''}${ch}</kbd>`).join('') : '<i data-star="1"></i>'}</div><span>${s.weak.length ? Y.more : Y.keep}</span></div></div>
      <div class="ways last three"><button class="btn go" data-go="yard:${st.yard}">${Y.again}</button>
      <button class="btn" data-go="yard">${Y.other}</button><button
      class="btn nav" data-go="home">${T.home}</button></div>`; };
  // ภาพบนการ์ดเลือกฝึก
  const pic = (fn) => () => { const [v, c] = window.Art.paper.canvas(480, 300); c.scale(2, 2); c.translate(120, 78); fn(c);
    v.style.cssText = 'width:240px;height:150px';
    return v; }, tile = (c, ch, st, x, y, s) => window.Art.board.small(c, D.tile(ch, st), x, y, s);
  Object.assign(S.pics, { yardth: pic((c) => tile(c, 'ก', 'now', 0, 0, 1.2)), yarden: pic((c) => tile(c, 'A', 'now', 0, 0, 1.2)),
    yardmix: pic((c) => { tile(c, 'ก', 'now', -54, -8, 0.95); tile(c, 'A', 'wait', 54, 16, 0.95); }) });
})();
