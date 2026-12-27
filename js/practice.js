// ลานซ้อม: แป้นไทย แป้นอังกฤษ สลับภาษา Shift/Caps ประโยค และเช็กฝีมือ 1 นาที ผลเทียบกับรอบก่อนของตัวเองเท่านั้น
(function () {
  const Game = window.Game, D = window.Art.paperProps, T = Game.text, Y = T.yard, S = Game.screens, H = S.html, C = Game.config, R = Game.rounds,
    Save = Game.save,
    P = Game.players, Pr = (Game.practice = { KINDS: ['th', 'en', 'mix', 'num', 'shift', 'say', 'check'] });
  const sorted = (a) => a.slice().sort((x, y) => x.length - y.length), heavy = (w) => [...w].reduce((n, ch) => n + ((Save.data.yard.weak || {})[ch] || 0), 0);
  // คำใหม่ทุกรอบ คำที่มีปุ่มที่ติดบ่อยได้ออกก่อน ไม่เกินครึ่งรอบ ที่เหลือสุ่ม
  const deal = (l, n) => { const key = 'sl@' + l, all = T.words[l], pool = Save.data.yard.easy === false ? all : all.slice(0, C.typing.easy);
    return R.deal(key, pool, n, { keep: 2, first: (w) => heavy(w), upTo: Math.ceil(n / 2) }); };
  Pr.words = (kind) => { if (kind === 'check') return T.words.check; if (kind !== 'mix') return sorted(deal(kind, C.typing.round));
    const n = C.typing.round / 2,
    [a, b] = [sorted(deal('th', n)), sorted(deal('en', n))]; return a.flatMap((w, i) => [w, b[i]]); };
  // Shift: ไทย 10 คำที่มีตัวบน  อังกฤษ ตัวแรกใหญ่ ใหญ่ทั้งคำ แล้วกลับมาตัวเล็กให้ได้ปิดไฟ Caps เอง
  Pr.shift = (l) => { const W = T.shift, pull = (n, k) => sorted(R.deal('sl@' + n, W[n], k, { keep: 2, first: (w) => heavy(w), upTo: 2 }));
    if (l === 'th') return pull('th', 10); const t = pull('title', 5), c = pull('caps', 3), s = R.deal('sl@small', T.words.en.slice(0, 32), 2);
    return [t[0], t[1], c[0], c[1], s[0], t[2], t[3], c[2], s[1], t[4]]; };
  // แป้นตัวเลข: 2 หลัก 4 ชุด 3 หลัก 4 ชุด 4 หลัก 2 ชุด
  const span = (a, b) => Array.from({ length: b - a }, (_, i) => String(a + i)), NUMS = [span(10, 100), span(100, 1000), span(1000, 10000)];
  Pr.nums = () => NUMS.flatMap((pool, i) => R.deal('sl@num' + i, pool, [4, 4, 2][i], { keep: 2, first: heavy, upTo: 2 }));
  const langOf = (ch) => (/\d/.test(ch) ? 'num' : Game.typing.lang(ch));
  // ประโยค: คืน { words แบ่งเป็นคำ, lines } ไม่ซ้ำจนกว่าจะเกือบหมดกอง
  Pr.level = (l) => (Save.data.yard.lv || {})[l] || 0;
  Pr.say = (l) => { const words = [], lines = [], D3 = C.typing.say.deal; D3[Pr.level(l)].forEach((n, i) => { const pool = Game.lines[l][i]; if (!n) return;
    const keep = Math.floor(pool.length / Math.max(...D3.map((d) => d[i]))) - 1; // เหลือพอแจกเสมอแม้เพิ่งเปลี่ยนระดับ
    R.deal(`sl@${l}${i}`, pool, n, { keep }).forEach((raw) => {
      const list = l === 'th' ? raw.split('|') : raw.split(' ').map((w, k, a) => (k < a.length - 1 ? w + ' ' : w)), from = words.length;
      words.push(...list); lines.push({ text: list.join(''), from, to: words.length }); }); }); return { words, lines }; };
  Pr.start = (kind) => {
    const [name, l] = kind.split('-'), check = kind === 'check', say = name === 'say', shift = name === 'shift', num = kind === 'num',
      made = say ? Pr.say(l) : null,
      words = say ? made.words : shift ? Pr.shift(l) : num ? Pr.nums() : Pr.words(kind), lines = say ? made.lines : null;
    return (Game.stage.now = Game.typing.run({ id: 'sl' + kind, sid: 'sl', z: 0, yard: kind, def: { ways: { main: {} } }, way: 'main', first: false, words,
      skin: Game.typing.skins[say ? 'say' : num ? 'yardNum' : 'yard'], per: 1, pad: num, pause: C.typing.between, fingers: !check, bare: check,
        mix: kind === 'mix',
      coach: kind === 'mix' ? C.typing.coach : 0, tally: false, can: shift ? Y.canShift : say ? Y.canSay : num ? T.play.s4z4.can : Y.can, shifty: shift,
      teach: say ? lines[0].to : shift ? C.typing.teach : 0, lines, flow: say ? (k) => !lines.some((e) => e.to === k + 1) : null,
      limit: check ? 60 : 0, limit0: check ? 60 : 0, goal: say ? () => Y.line : num ? (st) => Y.num1(st.w.w) : (st) => T.type.word(st.w.w), after: done }));
  };
  function done(st) {
    const y = Save.data.yard, [name, l] = st.yard.split('-'), both = st.yard === 'mix' || st.yard === 'check', lang = l || name, acc = st.total ?
      Math.round((st.right / st.total) * 100) : 0, cpm = Math.round((st.total / Math.max(1, st.limit0 ||
      st.time)) * 60);
    st.score = { acc, cpm, was: y[st.yard] || null, count: st.hits, weak: Object.entries(y.weak || {}).filter(([ch, n]) => n >= 1 && (both
      ? langOf(ch) !== 'num' : langOf(ch) === lang)).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([ch]) => ch) };
    y[st.yard] = { acc, cpm }; if (name === 'say') { const v = Pr.level(l), S2 = C.typing.say;
      y.lv = { ...y.lv, [l]: Math.max(0, Math.min(2, v + (acc >= S2.up) - (acc < S2.down))) }; }
    else if (!l && name !== 'num') { if (acc >= 95) y.easy = false; else if (acc < 75) delete y.easy; } Save.write(); Game.app.yard(st);
  }
  Pr.decor = (c) => D.lampRow(c, 3, 10);

  const one = (k, cls) => `<button class="btn way kind${cls}" data-go="yard:${k}"><span data-pic="yard${k}"></span><b>${Y[k]}</b></button>`;
  // เลือกฝึก  Shift กับประโยคต้องเลือกภาษาต่อ (grp)
  const pick = (grp) => `<div class="ways yard langs">${['th', 'en'].map((l) => `<button class="btn way kind${l === 'th' ? ' go' :
    ''}" data-go="yard:${grp}-${l}">
    <span data-pic="yard${l}"></span><b>${Y.lang[l]}</b><em>${Y.eg[grp][l]}</em></button>`).join('')}</div>
    <div class="ways yard low1"><button class="btn" data-go="yard">${Y.other}</button></div>`;
  H.yard = (grp) => `${S.bar('home', 'home', T.home)}<div class="hang card goal">${grp ? Y.pick[grp] : Y.which}</div>${grp ? pick(grp) : `
    <div class="ways yard eight">${Pr.KINDS.map((k, i) => one(k, i ? '' :
      ' go')).join('')}<button class="btn way kind nav" data-go="mode:${P.two() ? 1 : 2}"><span data-duo></span><b>${P.two() ? T.alone : Y.two}</b></button>
    </div>`}`;
  H.yardDone = (st) => { const s = st.score, w = s.was, fast = s.acc >= C.typing.fastAt || st.yard === 'check';
    return `${S.sq('home', 'home', T.home, 'tl')}${S.sound()}<div class="hang card goal">${st.yard === 'check' ? Y.checked : Y.done}</div>
      <div class="ways yard score">
      <div class="card"><span>${P.two() && !st.limit0 ? Y.team : Y.acc}</span><strong>${s.acc}%</strong><span>${w ? Y.was(w.acc) : Y.firstTime}</span>${fast
    ? `<em>${Y.speed(s.cpm)}</em>` : ''}</div><div class="card"><span>${s.weak.length ? Y.weak : Y.none}</span><div class="caps">${s.weak.length ?
      s.weak.map((ch) =>
    `<kbd>${window.Art.lone(ch)}</kbd>`).join('') : '<i data-star="1"></i>'}</div><span>${s.weak.length ? Y.more : Y.keep}</span></div></div>
      <div class="ways last three"><button class="btn go" data-go="yard:${st.yard}">${Y.again}</button>
      <button class="btn" data-go="yard">${Y.other}</button><button
      class="btn nav" data-go="home">${T.home}</button></div>`; };
  // ภาพบนการ์ดเลือกฝึก
  const pic = (fn) => () => { const [v, c] = window.Art.paper.canvas(480, 300); c.scale(2, 2); c.translate(120, 78); fn(c);
    v.style.cssText = 'width:240px;height:150px';
    return v; }, tile = (c, ch, st, x, y, s) => window.Art.board.small(c, D.tile(ch, st), x, y, s);
  Object.assign(S.pics, { yardth: pic((c) => tile(c, 'ก', 'now', 0, 0, 1.2)), yarden: pic((c) => tile(c, 'A', 'now', 0, 0, 1.2)),
    yardmix: pic((c) => { tile(c, 'ก', 'now', -54, -8, 0.95); tile(c, 'A', 'wait', 54, 16, 0.95); }),
    yardshift: pic((c) => { tile(c, 'a', 'wait', -62, 12, 0.85); window.Art.board.text(c, '+', 0, 22, 48); tile(c, 'A', 'now', 62, -4, 1.1); }),
    yardnum: pic((c) => ['7', '8', '9'].forEach((n, i) => window.Art.board.key(c, i * 72 - 106, -38, 72, 76, n, null, i === 1 ? 'hot' : ''))),
    yardsay: pic((c) => { const U = window.Art.board; U.card(c, -112, -38, 224, 76, 'cream', 14); const w = U.width(c, Y.eg.say.th, 36);
      U.text(c, Y.eg.say.th, -w / 2, 12, 36, U.PLUM, 'left'); U.text(c, 'แมว', -w / 2, 12, 36, '#2f8a3e', 'left'); }),
    yardcheck: pic((c) => { c.scale(1.2, 1.2); D.starDraw(c); }) });
})();
