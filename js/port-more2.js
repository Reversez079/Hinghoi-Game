// วิธีเล่นซ้ำด่าน 7 ครึ่งหลัง: mend แก้ที่อยู่ recite จำที่อยู่ (s7z3) wonder เลือกคำค้น blend ผสมคำ (s7z4)
// ช่องของกติกาดูหัวไฟล์ js/store.js  ของที่ใช้ร่วมอยู่ใน S.port  คำและผลค้นหาอยู่ js/sites.js
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Port = S.port, Web = Game.web, T = Game.text.port, C = Game.config, D = Art.paperProps,
    V = Art.view, U = Art.board, Q = Art.paper, Hint = Game.hint, Scene = Game.scene, R = Game.rounds, Ty = Game.typing, P = V.piece, B = V.box2,
    two = () => Game.players.two(), { RED, LINK, LAT, PX } = Port, play = Game.text.play, press = (x, y, ...code) => ({ how: 'key', code, x, y, r: 60 });
  const field = (c, x, y, w, h) => S.paste(c, 'addr' + w, w + 60, h + 50, (d) => { d.translate(-w / 2, -h / 2); P(d, B(0, 0, w, h, h / 2), '#fff', 5);
    d.lineWidth = 4;
    d.strokeStyle = '#ffcf7a'; B(0, 0, w, h, h / 2)(d); d.stroke(); }, x + w / 2, y + h / 2, 1, 0, 0);
  // ที่ของแต่ละตัวอักษรในช่องที่อยู่ [กลาง, กว้าง]
  let pen = null; const spots = (t, x) => { if (!pen) pen = Q.canvas(4, 4)[1]; let u = x; return [...t].map((ch) => { const w = Port.wide(pen, ch),
    a = [u + w / 2,
    w]; u += w; return a; }); };
  const letters = (c, t, x, y, bad, k) => spots(t, x).forEach(([m, w], i) => { if (i === bad) { c.fillStyle = k || '#ffd0b0'; B(m - w / 2 - 5, y - 45, w + 10,
    60, 8)(c); c.fill(); } c.font = `700 ${PX}px ${LAT}`; c.textAlign = 'center'; c.fillStyle = i === bad ? '#d9302c' : U.PLUM; c.fillText(t[i], m, y); });

  // ---- ที่อยู่เกาะ ตามใบสั่ง: ก้ามพิมพ์มาผิดหนึ่งตัว เทียบกับตั๋ว คลิกตัวที่ผิด แล้วพิมพ์ตัวที่ถูก  สองคน: คนเมาส์ชี้ คนแป้นพิมพ์
  const NEAR = { a: 's', b: 'v', c: 'x', d: 'b', e: 'a', f: 't', g: 'q', h: 'n', i: 'l', j: 'i', k: 'h', l: 'i', m: 'n', n: 'm', o: 'a', p: 'q', q: 'p', r: 'n',
    s: 'z', t: 'f', u: 'v', v: 'u', w: 'v', x: 'k', y: 'v', z: 's', '.': ',' }, MX = 324, MY = 300;
  S.mend = (n, rnd, st) => { const site = Web.keys[(st.set * 5 + n * 4 + 2) % 12], page = n ? Web.sites[site].pages[(st.set + n) % 3] : '',
    url = Web.url(site, page), can = [...url].map((_, i) => i).filter((i) => (n === 3 && st.set % 3 === 0 ? url[i] === '.' : /[a-z]/.test(url[i]))),
    at = can[Math.floor(rnd() * can.length)], wrong = url.slice(0, at) + NEAR[url[at]] + url.slice(at + 1);
  return S.one(n, url + wrong, { rule: 'mend', site, page, url, at, wrong }, 570, 284); };
  S.rules.mend = { duo: 'fix', keys: () => [], warm: (c, kit) => { Port.warm(c); Port.isle(c, kit.site, 0, 0, 1); },
    begin: (st) => { st.pick = false; st.w = Ty.word(st.kit.url[st.kit.at]); S.goal(st, play.s7z3.order); }, wab: (st) => (st.pick ? [216, 398, 74] : null),
    focus: (st) => { const k = st.kit, [x] = spots(k.wrong, MX)[k.at]; return st.pick ? { how: 'key', x: 640, y: 420, r: 60, bot: Port.tap(k.url[k.at]) }
      : { x, y: MY - 14, r: 40, word: T.tapBad, side: 'down', secret: st.n > 0 }; },
    down: (st, e) => { const k = st.kit; if (st.pick) return null; const i = spots(k.wrong, MX).findIndex(([x, w]) => S.near(e, x, MY - 16, Math.max(w - 8, 22),
      76)); if (i < 0) return S.near(e, 640, 261, 780, 306) ? null : 'miss'; if (i === k.at) { st.pick = true; st.memo = null; Hint.hit(); return null; }
      S.note(st, spots(k.wrong, MX)[i][0], MY - 50, T.okChar); return 'miss'; },
    key: (st, e) => { if (e.repeat) return null; if (!st.pick) { if ([...e.key].length === 1) S.note(st, 570, MY - 50, T.pickFirst); return null; }
      const r = S.typing(st, e, [spots(st.kit.wrong, MX)[st.kit.at][0] - 1, MY - 48, 2, 0]); if (st.w.i) return st.targets[0];
      if (r === 'miss' && !S.wrong(st.w) && !(st.memo && st.memo.at === st.t)) S.note(st, 640, 150, T.seeTicket); return r; },
    draw: (c, st) => { const k = st.kit; if (st.phase !== 'play') { st.name = k.url; Port.sail(c, st, true); return; }
      S.card(c, 'mend' + k.site + k.page, 250, 108, 780, 306, 'cream', (d) => { U.text(d, T.onTicket, 40, 56, 28, RED, 'left'); U.text(d, k.url, 206, 60, 46,
        U.PLUM, 'left', LAT); U.text(d, T.oneBad, 40, 118, 28, RED, 'left'); Port.isle(d, k.site, 700, 134, 0.42); U.text(d, T.fixIt, 390, 280, 28); });
      field(c, 290, 246, 640, 76); if (st.pick && Math.floor(st.t * 2.4) % 2 === 0 && !Scene.lite) letters(c, k.wrong, MX, MY, k.at, '#ffe07a');
      else letters(c, k.wrong, MX, MY, st.pick ? k.at : -1); },
    front: (c, st) => Port.board(c, st, st.pick, st.w, false, false) };

  // ---- ที่อยู่เกาะ จำ: เปิดป้ายให้ดูไม่กี่วินาทีแล้วพลิก พิมพ์เอง ลืมก็กดดูอีกที  สองคน: คนเมาส์เปิดป้าย คนแป้นพิมพ์
  // st.look = ป้ายยังเปิดอยู่อีกกี่วินาที st.saw = เคยเปิดดูแล้ว  st.name st.bad ใช้เหมือนกติกา url
  const SIGN = [570, 222], EYE = [924, 222], RX = 364;
  S.recite = (n, rnd, st) => { const site = Web.keys[(st.set * 5 + n * 4 + 3) % 12], all = [...Web.sites[site].pages].sort((a, b) => a.length - b.length),
    page = n ? all[n - 1] : '', url = Web.url(site, page); return S.one(n, url, { rule: 'recite', site, page, url }, 640, 330); };
  const open = (st) => { st.look = C.zones[st.id].look; st.saw = true; Hint.hit(); st.fresh = true; };
  S.rules.recite = { duo: 'url', keys: () => [], warm: (c, kit) => { Port.warm(c); Port.isle(c, kit.site, 0, 0, 1); },
    begin: (st) => { st.name = ''; st.bad = st.saw = false; st.look = 0; st.w = Ty.word(st.kit.url); S.goal(st, play.s7z3.memo); if (!two()) open(st); },
    wab: (st) => (st.saw && !st.look ? [216, 398, 74] : null),
    focus: (st) => { if (st.look > 0) return null; if (!st.saw) return { x: EYE[0], y: EYE[1], r: 74, word: T.show, side: 'down' };
      return { how: 'key', both: true, secret: true, x: 640, y: 420, r: 60, bot: Port.full(st) ? Port.enter : Port.clean(st)
        ? Port.tap(st.kit.url[st.name.length]) : Port.erase }; },
    down: (st, e) => { if (!S.near(e, EYE[0], EYE[1], 176, 72)) return S.near(e, 640, 261, 780, 306) ? null : 'miss'; if (!(st.look > 0)) open(st);
      return null; },
    key: (st, e) => { const back = e.code === 'Backspace', ch = e.key.toLowerCase(), end = /Enter$/.test(e.code); if ((e.repeat && !back) || (!end && !back
      && (e.mod || [...e.key].length !== 1))) return null; if (!st.saw) { S.note(st, EYE[0], 190, T.openFirst); return null; }
      st.look = 0; if (end) { if (Port.full(st)) return st.targets[0]; const i = Port.same(st), all = spots(st.name + ' ', RX); st.bad = i < st.name.length;
        S.note(st, all[Math.min(i, all.length - 1)][0], 298, !st.bad ? T.less : i >= st.kit.url.length ? T.extra : T.badChar); return 'miss'; }
      if (back) { st.name = st.name.slice(0, -1); if (Port.clean(st)) st.bad = false; return null; } if (/[\u0E01-\u0E5B]/.test(ch)) return 'miss';
      if (!/[a-z0-9./:-]/.test(ch) || st.name.length > st.kit.url.length + 2) return null; st.name += ch; if (Port.clean(st)) Hint.hit(); return null; },
    tick: (st, dt) => { st.w.i = Port.clean(st) ? st.name.length : Port.same(st); if (st.look > 0) { Hint.busy(); st.look = Math.max(0, st.look - dt); }
      return []; },
    draw: (c, st) => { const k = st.kit, on = st.look > 0, sec = C.zones[st.id].look; if (st.phase !== 'play') { Port.sail(c, st, true); return; }
      S.card(c, 'recite' + !!k.page, 250, 108, 780, 306, 'cream', (d) => { U.text(d, T.sign(sec), 390, 46, 28, RED); U.text(d, T.some, 390, 291, 26); });
      S.paste(c, 'plate' + (on ? k.url : ''), 540, 150, (d) => { P(d, B(-240, -46, 480, 92, 14), '#8a5430', 5); P(d, B(-230, -36, 460, 72, 10), on ? '#fff6e2'
        : '#c98a52', 0); U.text(d, on ? k.url : '?   ?   ?', 0, 16, 46, on ? '#c9502c' : '#ffe9a0', 'center', LAT); }, ...SIGN, 1, 0, 0);
      if (on) { c.fillStyle = '#8fd07a'; B(340, 262, 460 * st.look / sec, 8, 4)(c); c.fill(); }
      S.btn(c, st, st.saw ? T.again : T.show, EYE[0], EYE[1], 164, 'nav', !st.saw || (!on && Hint.state().trail)); field(c, 330, 292, 620, 76);
      letters(c, st.name, RX, 346, st.bad ? Port.same(st) : -1); const all = spots(st.name + ' ', RX); if (!on && st.saw) Port.caret(c, st, all[all.length
        - 1][0] - all[all.length - 1][1] / 2, 306, 48); },
    // ปุ่มถัดไปไม่สว่างจนกว่าจะติด เพราะเป็นคำตอบ
    front: (c, st) => { const end = Port.full(st), help = Hint.state().trail, bad = !Port.clean(st) && (st.bad || help), flip = S.wrong(st.w) && !end && !bad,
      hot = end ? ['Enter'] : bad ? ['⌫'] : flip || (help && Port.clean(st)) ? S.hot(st, st.w) : []; Port.keys(c, st, st.saw || !two(), hot, flip
        ? Game.input.lang : 'en', end ? T.enter : bad ? T.erase : flip ? (hot[0] === '`' ? Game.text.type.grave : Game.text.type.win) : Game.text.type.press
          + (st.kit.url[st.w.i] || '')); } };

  // ---- คำบนกระดาษ คลิกหรือกดเลขก็ได้ และช่องค้นหา
  const card = (c, t, n, x, y, w, on) => { S.card(c, 'kw' + t + on, x, y, w, 66, on ? 'go' : 'cream', (d) => { const m = U.width(d, t, 31); d.save();
    d.translate(w / 2 + 3, 44); d.scale(Math.min(1, (w - 18) / m), 1); U.text(d, t, 0, 0, 31); d.restore(); }); S.badge(c, n, x + 2, y + 2); };
  const pill = (c, text, tip) => { S.paste(c, 'pill2', 620, 120, (d) => { P(d, B(-280, -32, 560, 64, 32), '#fff', 6); d.lineWidth = 5; d.strokeStyle = U.PLUM;
    V.disc(-242, -4, 11)(d); d.stroke(); Q.line(d, [[-234, 5], [-224, 15]], 5, U.PLUM); }, ...PILL, 1); U.text(c, text || tip, PILL[0] - 204, PILL[1] + 11, 32,
    text ? U.PLUM : 'rgba(107,47,60,.45)', 'left'); };
  let PILL = [530, 250]; const at = (list, e, X, w) => list.findIndex((_, i) => S.near(e, X(i) + w / 2, 151, w, 66)), digits = (n) => Array.from({ length: n },
    (_, i) => 'Digit' + (i + 1));

  // ---- ประภาคาร ตามใบสั่ง: เลือกคำค้นสองคำที่ช่วย แล้วเลือกผลที่ตอบได้  สองคน: คนแป้นกดเลขเลือกคำ คนเมาส์เลือกผล
  // st.sel = คำที่เลือก ครบสองคำแล้วผลขึ้นเอง คำที่ไม่ช่วยได้ผลกว้าง ๆ เปลี่ยนคำได้เรื่อย ๆ
  const WX = (i) => 250 + i * 148, RY = (i) => 300 + i * 96;
  S.wonder = (n, rnd, st) => { const [w, e] = Web.pets[(st.set + n * 3) % 8], [q, key, yes, no] = Web.wonder[(st.set + n) % 4](w, e),
    vague = R.shuffle(Web.vague.filter((v) => !q.includes(v)), rnd).slice(0, 2), words = R.shuffle([w, key, ...vague], rnd),
    good = R.shuffle([yes, no, ['ตุ๊กตา' + w, `toy.test/${e}`, 'ร้านขายของเล่น']], rnd);
  return S.one(n, [q, ...words].join(), { rule: 'wonder', w, e, q, key, need: [w, key], yes, no, words, good }, 530, RY(good.indexOf(yes)) + 42); };
  const ready = (st) => st.sel.length === 2, right = (st) => ready(st) && st.kit.need.every((w) => st.sel.includes(w));
  // ผลของคำที่เลือก คำเดียวที่ช่วยก็ยังกว้าง
  const results = (st) => { const k = st.kit; if (!ready(st)) return []; if (right(st)) return k.good;
    return [...st.sel.flatMap((w) => (w === k.w ? [['เกาะ' + w,
    `${k.e}.test`, `บ้านของ${w}ทุกตัว`], ['ขนมรูป' + w, `cake.test/${k.e}`, 'วิธีทำขนม']] : w === k.key ? [k.no] : [[`คำว่า ${w}`, 'word.test',
      'มีหลายพันหน้า']])), ['ข่าววันนี้', 'news.test', 'รวมทุกเรื่อง'], ['ดูดวงวันนี้', 'luck.test', 'รวมทุกราศี']].slice(0, 3); };
  const toggle = (st, i) => { const k = st.kit, w = k.words[i]; if (!w) return null; st.no = -1; if (st.sel.includes(w)) {
    st.sel = st.sel.filter((q) => q !== w);
    S.goal(st, play.s7z4.order); return null; } if (ready(st)) st.sel.shift(); st.sel.push(w); if (!ready(st)) { if (k.need.includes(w)) Hint.hit();
      return null; }
    if (right(st)) { Hint.hit(); S.goal(st, T.pickGoal); return null; } S.goal(st, T.wide); return 'miss'; };
  S.rules.wonder = { duo: 'words', keys: () => digits(4), warm: (c, kit) => { S.pic(c, kit.w, 0, 0, 90); kit.words.forEach((w, i) => [false,
    true].forEach((on) =>
    card(c, w, i + 1, 0, 0, 132, on))); },
    begin: (st) => { st.sel = []; st.no = -1; S.goal(st, play.s7z4.order); }, wab: () => [214, 262, 74],
    focus: (st, t) => { const k = st.kit; if (right(st)) return { x: 470, y: t.y, r: 70, word: T.pick, side: 'right', secret: true };
      const off = ready(st) && st.sel.find((w) => !k.need.includes(w)), w = off || k.need.find((q) => !st.sel.includes(q)), i = k.words.indexOf(w),
        x = WX(i) + 66;
      return two() ? { ...press(x, 214, 'Digit' + (i + 1)), secret: !off, both: true } : { x, y: 151, r: 62, word: off ? T.offWord : T.useWord, side: 'down',
        secret: !off }; },
    key: (st, e) => { const n = !e.repeat && S.digit(e); return n ? toggle(st, n - 1) : null; },
    down: (st, e) => { const k = st.kit, i = at(k.words, e, WX, 132); if (i >= 0) { if (!two()) return toggle(st, i); S.note(st, WX(i) + 66, 196, T.mate);
      return null; } const list = results(st), j = list.findIndex((_, q) => S.near(e, 530, RY(q) + 42, 560, 84)); if (j < 0) return 'miss';
      if (list[j] === k.yes) { st.no = j; return st.targets[0]; } st.no = j; S.note(st, 530, RY(j) + 4, right(st) ? T.notAns : T.wide); return 'miss'; },
    sig: () => [], still: (c) => S.rules.beacon.still(c),
    draw: (c, st) => { const k = st.kit, fin = st.phase !== 'play', list = results(st); PILL = [530, 246]; S.card(c, 'want' + k.q + fin, 850, 118, 236, 140, fin
      ? 'go' : 'cream', (d) => { U.text(d, fin ? T.thanks : T.wants, 118, 42, 27, RED); const w = U.width(d, k.q, 34); d.save(); d.translate(118, 98);
        d.scale(Math.min(1, 212 / w), 1); U.text(d, k.q, 0, 0, 34); d.restore(); });
      k.words.forEach((w, i) => card(c, w, i + 1, WX(i), 118, 132, st.sel.includes(w))); pill(c, st.sel.join(' '), T.pick2);
      list.forEach((r, i) => { const on = fin && i === st.no, old = !fin && i === st.no; S.card(c, 'ans' + r + on + old, 250, RY(i), 560, 84,
        on ? 'go' : 'cream',
        (d) => { const ink = old ? '#7a5a9a' : LINK, w = U.width(d, r[0], 31); U.text(d, r[0], 26, 37, 31, ink, 'left'); Q.line(d, [[26, 45], [26 + w, 45]], 3,
          ink); U.text(d, r[1], 536, 36, 24, '#3a7a5a', 'right', LAT); U.text(d, r[2], 26, 73, 25, U.PLUM, 'left'); if (on) Port.tick(d, 512, 62, 1.2); });
            }); } };

  // ---- ประภาคาร คิดเอง: ผสมสองถึงสามคำ เห็นเกาะที่ได้ทันที ไม่มีผิด  สองคน: คลิกคนละคำกับกดเลข
  // st.sel = คำที่เลือก st.who = { คำ: คนเมาส์หรือคนแป้น }
  const BXX = (i) => 232 + i * 138, NEXT = [1004, 531], MID = 610, FLOOR = 540;
  S.blend = (n, rnd, st) => { const mods = Web.mixOn[(st.set + n) % 6], things = [0, 1, 2, 3].map((i) => Web.mixIn[(st.set * 5 + n * 4 + i) % 12]);
    return S.one(n, [...things, ...mods].join(), { rule: 'blend', words: R.shuffle([...things, ...mods], rnd), mods: mods.map((m) => m[1]) }, NEXT[0],
      NEXT[1]); };
  const parts = (st) => { const sel = st.sel.map((w) => st.kit.words.find((q) => q[0] === w)), mods = sel.filter(([, e]) => st.kit.mods.includes(e)).map(([,
    e]) => e); return { mods, nouns: sel.filter(([, e]) => !mods.includes(e)) }; }, enough = (st) => st.sel.length > 1,
    both = (st) => !two() || (enough(st) && ['mouse', 'keys'].every((k) => st.sel.some((w) => st.who[w] === k)));
  const pick = (st, i, by) => { const w = st.kit.words[i]; if (!w) return null; if (st.sel.includes(w[0])) { st.sel = st.sel.filter((q) => q !== w[0]);
    return null; } if (st.sel.length > 2) { S.note(st, BXX(i) + 61, 196, T.only3); return null; } st.sel.push(w[0]); st.who[w[0]] = by; st.mixAt = st.t;
      Hint.hit();
    return null; };
  const title = (st) => { const { mods, nouns } = parts(st), M = T.mix, has = (k) => (mods.includes(k) ? M[k] : ''); return 'เกาะ' + nouns.map((n) =>
    n[0]).join(nouns.length > 2 ? ' ' : M.and) + has('giant') + has('tiny') + has('rainbow') + has('fly') + has('dance') + has('night'); };
  const link = (st) => { const { mods, nouns } = parts(st), [a, b] = [...nouns.map((n) => n[1]), ...mods];
    return `${nouns.length ? a : 'isle'}.test/${nouns.length
    ? mods[0] || b : a}`; };
  S.rules.blend = { duo: 'words', keys: () => digits(6), warm: (c, kit) => { kit.words.forEach(([w, e], i) => { [false, true].forEach((on) => card(c, w,
    i + 1, 0,
    0, 122, on)); if (!kit.mods.includes(e)) S.pic(c, w, 0, 0, 90); }); sky(c, 'night'); sky(c, 'rainbow'); wing(c, 0, 0, 1); },
    begin: (st) => { st.sel = []; st.who = {}; S.goal(st, play.s7z4.make); }, wab: () => [214, 262, 74],
    focus: (st) => { const by = (k) => st.sel.some((w) => st.who[w] === k), free = (o) => { const n = st.kit.words.length; for (let i = 0; i < n; i++) {
      const j = (i + o + st.set) % n; if (!st.sel.includes(st.kit.words[j][0])) return j; } return 0; };
      if (enough(st) && both(st)) return { x: NEXT[0], y: NEXT[1], r: 80, word: T.nextIsle, side: 'up' }; if (st.sel.length > 2) {
        const j = st.kit.words.findIndex(
        (w) => w[0] === st.sel[0]); return by('mouse') ? { x: BXX(j) + 61, y: 151, r: 60, word: T.offWord, side: 'down' } : { ...press(BXX(j) + 61, 214,
          'Digit' + (j + 1)),
          both: true }; }
      if (two() && by('mouse') && !by('keys')) { const j = free(3); return { ...press(BXX(j) + 61, 214, 'Digit' + (j + 1)), both: true }; }
      const j = free(st.sel.length * 2); return { x: BXX(j) + 61, y: 151, r: 60, word: T.anyWord, side: 'down' }; },
    key: (st, e) => { const n = !e.repeat && S.digit(e); return n ? pick(st, n - 1, 'keys') : null; },
    down: (st, e) => { const i = at(st.kit.words, e, BXX, 122); if (i >= 0) return pick(st, i, 'mouse'); if (!S.near(e, NEXT[0], NEXT[1], 184, 76)) return null;
      if (!enough(st)) { S.note(st, NEXT[0], NEXT[1] - 44, T.pick2); return null; } if (!both(st)) { S.note(st, NEXT[0], NEXT[1] - 44, T.mate); return null; }
      return st.targets[0]; },
    sig: (st) => [enough(st) ? link(st) : ''], still: (c, st) => { S.rules.beacon.still(c); Port.frame(c, 330, 306, 560, 252, enough(st) ? link(st) : ''); },
    draw: (c, st) => { PILL = [610, 246]; st.kit.words.forEach(([w], i) => card(c, w, i + 1, BXX(i), 118, 122, st.sel.includes(w)));
      pill(c, st.sel.join(' '), T.pick3); if (enough(st)) isle(c, st); else U.text(c, T.pick3, MID, 470, 34, 'rgba(107,47,60,.5)');
      if (st.phase === 'play') S.btn(c, st, T.nextIsle, NEXT[0], NEXT[1], 172, enough(st) ? 'go' : 'cream', enough(st)); } };
  // ท้องฟ้าและปีก วาดเก็บไว้ครั้งเดียว
  const sky = (c, k) => S.paste(c, 'sky' + k, 560, 196, (d) => { d.translate(-280, -98); if (k === 'night') { d.fillStyle = '#2f3a7a'; B(0, 0, 560, 196, [0, 0,
    10, 10])(d); d.fill(); d.fillStyle = '#ffe9a0'; for (let i = 0; i < 26; i++) { V.disc((i * 97) % 548 + 6, (i * 53) % 150 + 14, 2 + (i % 3))(d); d.fill(); }
    V.disc(500, 60, 26)(d); d.fill(); d.fillStyle = '#2f3a7a'; V.disc(488, 52, 23)(d); d.fill(); return; }
    ['#f0705a', '#ffb04a', '#ffe07a', '#8fd07a', '#7ab8f0', '#b090e8'].forEach((col, i) => { d.beginPath(); d.arc(280, 214, 196 - i * 15, Math.PI, 0);
      d.lineWidth = 15.5; d.strokeStyle = col; d.save(); d.beginPath(); d.rect(0, 0, 560, 196); d.clip(); d.beginPath(); d.arc(280, 214, 196 - i * 15, Math.PI,
        0); d.stroke(); d.restore(); }); }, MID, 460, 1, 0, 0);
  const wing = (c, x, y, s) => S.paste(c, 'wing', 130, 130, (d) => P(d, V.poly([[-42, 10], [44, -40], [38, 14], [16, 34]]), '#cfe8ff', 4), x, y, s, 0, 0);
  const isle = (c, st) => { const { mods, nouns } = parts(st), on = (k) => mods.includes(k), still = Scene.lite, night = on('night'), t = still ? 0 : st.t,
    pop = still ? 1 : 0.7 + 0.3 * Port.ease((st.t - st.mixAt) / 0.35), list = nouns.length ? nouns : [null], gap = list.length > 2 ? 172 : 230;
    if (night) sky(c, 'night'); if (on('rainbow')) sky(c, 'rainbow');
    const size = (on('giant') ? 142 : on('tiny') ? 50 : 96) * pop, copies = on('tiny') ? [-58, 0, 58] : [0];
    list.forEach((n, i) => copies.forEach((dx, j) => { const x = MID + (i - (list.length - 1) / 2) * gap + dx, beat = t * 5 + i * 1.7 + j,
      up = on('fly') ? 14 + (still
      ? 0 : Math.sin(beat * 0.6) * 8) : 0, y = FLOOR - size / 2 - up - (on('tiny') ? (j % 2) * 34 : 0); c.save(); c.translate(x, y); if (on('dance')) {
        c.translate(0, size / 2 - Math.abs(Math.sin(beat)) * 9); c.rotate(Math.sin(beat) * 0.16); c.translate(0, -size / 2); }
      if (on('fly')) [1, -1].forEach((f) => { c.save(); c.scale(f, 1); c.rotate(still ? 0 : Math.sin(beat * 1.6) * 0.2); wing(c, size * 0.42 + 26 * size / 96,
        -size
        * 0.06, size / 100); c.restore(); });
      if (n) S.pic(c, n[0], 0, 0, size); else Port.isle(c, 'coco', 0, size / 2, size / 190); c.restore(); }));
    U.text(c, title(st), MID, 398, 32, night ? '#ffe9a0' : RED); };
})();
