// ด่าน 4 ป่าตัวอักษร: โซนพิมพ์ใช้ type: true เครื่องพิมพ์อยู่ js/typing.js หน้าตาอยู่ js/type-skins.js (z2) js/type-forest.js (z1 z5) js/type-tower.js (z3 z4)
// วิธีเล่นซ้ำอยู่ js/type-shop.js (z3 z4) และ js/type-story.js (z1 z5)
// run(o) ในแต่ละวิธีคืนช่องของ Typing.run  o: { id way first key lv ระดับ, n = config.words ของวิธีนี้, deal(ชื่อกอง, กอง, กี่ชิ้น, ช่องของ Rounds.deal) }
(function () {
  const Game = window.Game, D = window.Art.paperProps, T = Game.text, K = Game.typing.skins, F = T.forest, two = (k) => [{ art: 'tree', x: -560, z: 1.7, k },
    { art: 'tree', x: 560, z: 1.7, k }], trees = two(1.2), sorted = (a) => a.slice().sort((x, y) => x.length - y.length),
    small = (fn, y, s) => (c) => { c.save(); c.translate(0, y); c.scale(s, s); fn(c); c.restore(); };
  // ใบไม้ในฉากเดียวกันต้องขึ้นต้นไม่ซ้ำกัน เกมจึงรู้ว่าเด็กเลือกใบไหนตั้งแต่ตัวแรก
  const apart = (list, per) => { const left = list.slice(), out = []; while (left.length) { const row = []; for (let i = 0; i < per; i++) { const count = (w) =>
    left.filter((v) => v[0] === w[0]).length, j = left.filter((w) => !row.some((v) => v[0] === w[0])).sort((a, b) => count(b) - count(a))[0];
      if (!j) return null;
  row.push(j); left.splice(left.indexOf(j), 1); } out.push(...row); } return out; };
  const sums = (from, to) => { const out = []; for (let a = 1; a < 10; a++) for (let b = 1; b < 10;
    b++) if (a + b >= from && a + b <= to) out.push(`${a}+${b}=|${a + b}\n`);
    return out; };
  // รหัสตัวเลขไม่มีตัวซ้ำติดกัน และไม่มี 0 นำหน้า
  const codes = (n) => { const out = []; for (let i = 10 ** (n - 1); i < 10 ** n && out.length < 90; i += n > 2 ? 17 * 10 ** (n - 3) : 1) { const s = String(i);
    if (!/(.)\1/.test(s)) out.push(`${s}|${s}\n`); } return out; };

  // คำไทยทุกคำที่ไม่ใช้ Shift รวมกัน และชุดคำแต่งประโยค ชุดที่ i ได้คำเดิมเสมอ
  const every = [...new Set([...T.words.th, ...F.home, ...Object.values(T.bridge).flat()])], SETS = Array.from({ length: 20 }, (_, i) => i),
    trio = (i) => T.tell.map((l, j) => Game.rounds.shuffle(l, Game.rounds.rng('tell' + j, i)).slice(0, 3)),
    price = codes(2), PETS = ['snail', 'chick', 'mole', 'worm', 'owl', 'hamster', 'crab', 'octo'], FLIP = ['CssCCs', 'sCssCC', 'CCsCss', 'CsCCss'];
  Game.stage.add('s4', { set: 's4', zones: {
    z1: { type: true, props: two(1), look: small(D.tree, 66, 0.52), ways: {
      main: { run: (o) => ({ skin: K.grow, per: 1, eat: true, bare: o.lv === 2, words: [...o.deal('4', F.four, 1), ...sorted(o.deal('home', F.home, o.n - 1))]
        .map((w) => w + '\n '), goal: (st) => (st.locked() ? T.play.s4z1.pick : T.type.word(st.w.w)) }) },
      move: { card: (c) => { c.save(); c.scale(1.5, 1.5); K.drift.icon(c, true); c.restore(); }, run: (o) => ({ skin: K.drift, per: 3, any: true,
        bare: o.lv === 2,
        words: apart(o.deal('leaf', T.words.th, o.n, { ok: (l) => apart(l, 3) }), 3), goal: (st) => (st.locked() ? T.play.s4z1.hold : T.play.s4z1.move) }) },
      pic: { run: (o) => { const words = apart(o.deal('peel', every, o.n, { ok: (l) => apart(l, 6) }), 6), pics = o.deal('pet', PETS, o.n / 6);
        return { skin: K.peel, per: 6, any: true, bare: o.lv === 2, words, pics, pause: 2.6, sig: () => [...words, ...pics], goal: (st) => (st.locked()
          ? T.play.s4z1.open : st.leaves.every((l) => l.gone) ? T.jig[pics[st.n]] + '!' : T.play.s4z1.pic) }; } }
    } },
    z2: { type: true, ways: { main: {}, order: {}, memo: {} }, props: trees, look: small(D.gate, 62, 0.4) },
    z3: { type: true, props: trees, look: small(D.capsTower, 68, 0.3), ways: { main: { run: (o) => { const S = T.shift, a = sorted(o.deal('title', S.title, 2)),
      b = sorted(o.deal('caps', S.caps, 2)); return { skin: K.tower, per: 1, shifty: true, teach: o.first ? o.n : 0, words: [...a, ...b, ...o.deal('small',
        T.words.en.slice(0, 32), 1)],
        goal: (st) => (st.mating() ? T.play.s4z3.pick(st.w.w) : T.play.s4z3.goal(st.w.w)) }; } },
      order: { run: (o) => { const S = T.shift, n = o.n / 3, [a, b, c] = [o.deal('caps', S.caps, n), o.deal('title', S.title, n), o.deal('small',
        T.words.en.slice(16), n)]; return { skin: K.shop, per: 3, free: true, bare: o.lv === 2, pause: 2, words: a.flatMap((w, i) => Game.rounds.shuffle([w,
          b[i], c[i]],
          Game.rounds.rng(w, i))), goal: (st) => (st.phase === 'hang' ? T.play.s4z3.hang : T.play.s4z3.order) }; } },
      // ลำดับใหญ่เล็กเดาไม่ได้ ต้องดูไฟทุกคำ
      dark: { run: (o) => { const big = o.deal('caps', T.shift.caps, o.n / 2), low = o.deal('small', T.words.en.slice(0, 32), o.n / 2),
        f = FLIP[big[0].charCodeAt(0) % FLIP.length]; return { skin: K.night, per: 1, free: true, hide: () => true, words: [...f].map((k,
          i) => (k === 'C' ? big : low)[
          [...f].slice(0, i).filter((x) => x === k).length]), goal: (st) => (st.locked() ? T.play.s4z3.find : T.play.s4z3.dark(st.w.w)) }; } } } },
    z4: { type: true, set: 's4cave', props: [{ art: 'gemBlue', x: -520, z: 1.6, k: 1.3 }, { art: 'gemPink', x: 100, z: 1.95, k: 1.2 }, { art: 'gemGreen',
      x: -300, z: 1.9, k: 1 }],
      look: small(D.safe, 62, 0.42), ways: { main: { run: (o) => ({ skin: K.cave, pad: true, per: 3, coach: 0, words: [...o.deal('3', codes(3), 2),
        ...o.deal('4', codes(4), 1),
        ...o.deal('easy', sums(2, 6), 3), ...o.deal('hard', sums(7, 10), 3)], hide: (st) => st.w.ask.endsWith('=') || !o.first,
      steps: (st) => [0, 1, 2].map((i) => ({ done: (i + 1) * 3 <= st.k + (st.phase === 'clear') })),
      goal: (st) => (st.locked() ? T.play.s4z4.find : st.w.ask.endsWith('=') ? T.play.s4z4.sum : T.play.s4z4.goal) }) },
      order: { run: (o) => ({ skin: K.sell, pad: true, per: 3, pause: 2, words: [...o.deal('one', ['2', '3', '4', '5', '6', '7', '8',
        '9'].map((d) => `${d}|${d}\n`), 1),
        ...o.deal('two', price, o.n - 1)], hide: (st) => st.k > 0, goal: (st) => (st.locked() ? T.play.s4z4.take : T.play.s4z4.order) }) },
      memo: { run: (o) => { const L = Game.config.zones.s4z4.lens[o.lv], words = [2, 3, 4].flatMap((n) => o.deal('' + n, codes(n),
        L.filter((x) => x === n).length));
        return { skin: K.recall, pad: true, per: 1, words, goal: (st) => (st.phase === 'show' ? T.watch : !Game.players.two() ? T.play.s4z4.memo : st.locked()
          ? T.duo.mouseTurn : T.duo.keysTurn) }; } } } },
    z5: { type: true, props: [...two(1.1), { art: 'post', x: -440, z: 1.75, k: 1.1 }, { art: 'post', x: 440, z: 1.75, k: 1.1 }],
      look: (c) => ['ก', 'า', 'ร'].forEach((ch, i) => {
      window.Art.view.piece(c, window.Art.view.box2(-94 + i * 66, -30 + (i % 2) * 12, 56, 64, 10), '#7fd070', 7);
      window.Art.board.text(c, ch, -66 + i * 66, 15 + (i % 2) * 12, 42); }),
      ways: { main: { run: (o) => { const B = T.bridge, say = Game.lines.th[0].filter((s) => s.length < 15), main = o.n, words = [...o.deal('plain', B.plain,
        1),
        ...sorted(o.deal('tone', B.tone, 2)), ...sorted(o.deal('vowel', B.vowel, main - 3)), ...o.deal('say', say, 1)[0].split('|')];
          return { sig: () => [...words.slice(0, main), words.slice(main).join('|')], skin: K.bridge, per: 1, seq: true, main, words,
        flow: (k) => k >= main && k < words.length - 1, steps: (st) => Array.from({ length: main + 1 }, (_, i) => ({ done: i < Math.min(main,
          st.k + (st.phase === 'clear')) })),
        goal: (st) => (st.mating() ? T.play.s4z5.place : st.k >= main ? T.yard.line : T.type.word(st.w.w)) }; } },
      pic: { run: (o) => { const story = o.deal('story', Object.keys(T.story), 1)[0], S = T.story[story];
        return { skin: K.paint, per: 1, seq: true, bare: o.lv === 2,
        story, words: sorted(S.w), sig: () => [story], pause: 1.2,
          goal: (st) => (st.phase === 'hang' ? T.play.s4z5.drop : st.phase === 'clear' && st.k === S.w.length - 1
          ? S.say : T.play.s4z5.pic) }; } },
      make: { run: (o) => { const got = o.deal('tell', SETS, o.n), sets = got.map(trio); return { skin: K.tell, per: 1, seq: true, sets, sig: () => got,
        pause: 3.4,
        words: sets.map((s) => s.map((l) => l[0]).join('')), goal: (st) => (st.locked() ? T.play.s4z5.make : T.play.s4z5.write) }; } } } }
  } });
})();
