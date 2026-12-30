// เครื่องพิมพ์กลาง ใช้ทั้งด่าน 4 และลานซ้อม: พิมพ์ทีละตัว บอกสาเหตุที่ผิด วาดแผ่นตัวอักษร แป้นพิมพ์ มือ และป้ายเปลี่ยนภาษา
// Typing.run(o) คืนโซนหน้าตาเดียวกับ Stage.start  o: { id sid z def way first key, words: ['กา'], per: กี่คำต่อฉาก, skin, goal(st), can }
// skin (js/type-skins.js): { tiles: [x กลาง, y, ขนาดใหญ่สุด, กว้างสุด], card: [x, y] ป้ายภาษา, over(c, st) ของบนเวที, cast(c, st, hop) ตัวละคร, front(c, st),
//   show วินาทีที่ให้ดูคำก่อนซ่อน, stamp(st), prep(st) เริ่มคำใหม่, tick(st, dt), dark(st) ความมืด, glow(st) แสงฉาก, burst(st) จุดประกาย, mouth ปากแบ็ก
//   blank(st, แผ่น) แผ่นที่ยังว่าง, hide(st) ไม่วาดแผ่นตอนนี้, tiles ไม่ใส่ = ด่านวาดคำเอง
//   mate งานคนเมาส์ตอนสองคน { event(st, kind, e) => 'ok' ครบแล้ว 'step' ถูกหนึ่งขั้น 'miss' null, tick(st, dt) => 'ok', draw(c, st), bot(st),
//     open(st) => พิมพ์ได้ถึงตัวที่เท่าไร (ไม่ใส่ = ต้องครบก่อนจึงพิมพ์ได้), after งานของเขามาหลังพิมพ์จบ (st.phase = 'hang') } }
//   solo คนเดียวก็ต้องทำงานของ mate เอง (เลือกคำแต่งประโยค), low ปุ่มดูอีกครั้งอยู่ตรงไหน
// st.tap(เลข) = กดปุ่มนั้นแทนคีย์บอร์ด ใช้กับ Numpad บนจอที่คนเมาส์คลิก
// คำเขียนได้สามแบบ: 'ดาว'  'ดาว\n ' จบด้วย Enter แล้วเคาะ Space  '3+4=|7\n' โจทย์|คำตอบ
// o เพิ่มได้: eat ตัวผิดค้างจนกด Backspace, any พิมพ์คำไหนในฉากก่อนก็ได้, pad ใช้ Numpad (เป็น (st) => จริงเท็จ ได้ เมื่อบางคำเป็นเลข), hide(st)
// ไม่ชี้ปุ่มจนกว่าจะติด, steps(st) ตัวนับเอง, seq บอกตัวที่ต้องมาก่อน, free ไม่บอกว่าต้องใช้ Shift หรือ Caps จนกว่าจะผิด
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, D = Art.paperProps, G = Art.paperGuide, C = Game.config, T = Game.text, In = Game.input,
    Hint = Game.hint, Scene = Game.scene, Save = Game.save, R = Game.rounds, Ty = (Game.typing = { skins: {} }), P = Game.players;
  const NAME = { Space: 'Space', CapsLock: 'Caps', ShiftLeft: 'Shift', ShiftRight: 'ShiftR', Enter: 'Enter', Backspace: '⌫', Tab: 'Tab', MetaLeft: 'Win' };
  const keyName = (code) => (In.layout[code] ? In.layout[code][0] : NAME[code]);
  Ty.lang = (w) => (/[\u0E01-\u0E5B]/.test(w) ? 'th' : 'en');
  let noPad = false; // เครื่องนี้ไม่มีแป้นตัวเลข รู้เมื่อกดเลขแถวบนซ้ำ 4 ครั้ง แล้วเลิกเมื่อเห็นปุ่ม Numpad
  Ty.noPad = () => noPad;
  let grave = true; // ปุ่มตัวหนอนเปลี่ยนภาษาในเครื่องนี้ได้ไหม รู้เมื่อกดแล้วได้ตัวอักษรและภาษายังไม่เปลี่ยน
  Ty.grave = (v) => { if (v !== undefined) grave = v; return grave && !Save.data.opt.lang; }; In.canGrave = () => Ty.grave();

  // ---- กดหนึ่งปุ่ม คืน 'hit' ถูก 'word' ครบคำ สาเหตุที่ผิด หรือ null ไม่เกี่ยว
  Ty.word = (raw, pad) => { const [ask, w] = raw.includes('|') ? raw.split('|') : ['', raw]; return { w: w.split('\n')[0], ask, pad, ch: [...w], i: 0,
    lang: Ty.lang(w), why: '', tried: false, typed: false, bad: null, stuck: false, rows: 0, dirty: false,
    caps: /^[A-Z]{2,}$/.test(w) }; }; // caps = ใหญ่ทั้งคำ ควรใช้ Caps Lock
  Ty.tail = (k) => k.ch[k.i] === '\n' || (k.i > 0 && k.ch[k.i - 1] === '\n'); // พิมพ์คำครบแล้ว เหลือ Enter หรือ Space
  const next = (k) => { k.why = ''; k.tried = k.typed = false; k.bad = null; k.i++; return k.i === k.ch.length ? 'word' : 'hit'; };
  Ty.press = (k, e) => { const r = judge(k, e); if (r) Game.sound.typed(r, k.i); return r; };
  const judge = (k, e) => {
    if (e.repeat) return null; const one = [...e.key].length === 1, want = k.ch[k.i];
    if (k.stuck) { if (e.code !== 'Backspace') return one ? 'stuck' : null; k.stuck = false; k.why = ''; k.bad.t = 0.7; return 'eat'; }
    if (Ty.tail(k)) { if (want === '\n' ? /Enter$/.test(e.code) : e.code === 'Space') return next(k); if (!one || e.mod) return null; k.why = 'tail';
      return 'tail'; }
    if (k.pad) { if (/^Numpad/.test(e.code)) noPad = false; const why = Ty.padWhy(e, want);
      if (!why) return why === '' ? next(k) : null; k.why = why; k.bad = { ch: one ? e.key : '', t: 0 };
      if (why !== 'row') k.rows = 0; else if (noPad || ++k.rows > 3) { noPad = true; return next(k); } // โน้ตบุ๊กไม่มี Numpad: รู้แล้วใช้เลขแถวบนได้เลย
      return why; }
    if (e.code === 'Backquote') { k.typed = k.typed || /^[`_]$/.test(e.key); return null; }
    if (e.mod || [...e.key].length !== 1 || (e.code === 'Space' && k.ch[k.i] !== ' ')) return null; let why = In.why(e, k.ch[k.i]);
    if (k.caps && why === 'caps') why = 'shift'; // ไฟ Caps ติดถูกแล้ว แต่กด Shift ซ้ำ
    if (!why) return next(k);
    if (why === 'lang' && k.typed && k.tried) grave = false; k.tried = k.typed = false; k.why = why; k.bad = { ch: e.key, t: 0 }; return why;
  };
  // ปุ่มที่ช้าหรือผิดบ่อยในคาบนี้ ใช้เลือกคำในลานซ้อม
  Ty.weak = (ch, bad) => { if (/[ .?\n]/.test(ch)) return; const w = Save.data.yard.weak || (Save.data.yard.weak = {}), n = (w[ch] || 0) + (bad ? 1 : -0.5);
    if (n > 0) w[ch] = Math.min(6, n);
    else delete w[ch]; };

  // ความแม่นและเวลาพิมพ์รวมทั้งคาบ ใช้ในใบสรุป
  Ty.count = (bad, gap) => { const d = Save.data.typed || (Save.data.typed = { all: 0, right: 0, time: 0 }); d.all++; d.right += bad ? 0 : 1;
    d.time += Math.min(gap, 10); };

  // ---- ภาพ
  const box = (n) => U.keyBox(n), sharp = 1.25;
  // แบ่งคำเป็นแผ่นตามที่ตาเห็น: ว่าว = ว่ า ว เด็กยังพิมพ์ทีละปุ่ม ว ่ า ว
  Ty.group = (ch) => ch.reduce((a, k, i) => { if (i && Art.joins(k)) a[a.length - 1].n++; else a.push({ at: i, n: 1 }); return a; }, []);
  // ชั้นสีของแผ่นที่มีหลายปุ่ม i = พิมพ์ในแผ่นนี้ไปแล้วกี่ปุ่ม วาดชิ้นเต็มก่อนแล้วทับด้วยชิ้นที่สั้นลง น้ำ: วรรณยุกต์อยู่บนสุดแม้พิมพ์ก่อน ำ
  const INK = ['#2f8a3e', '#c2361f', '#c9a07c'];
  Ty.layers = (ch, i) => { const ink = (k) => (k === i && !k ? U.PLUM : INK[k < i ? 0 : k === i ? 1 : 2]), last = ch.length - 1;
    if (last === 2 && ch[2] === 'ำ') return [[ch.join(''), ink(1)], [ch[0] + ch[2], ink(2)], [ch[0], ink(0)]];
    return ch.map((_, k) => [ch.slice(0, last - k + 1).join(''), ink(last - k)]); };
  Ty.tile = (c, ch, st, x, y, s, fit) => U.put(c, ['tile', ch, st, fit].join(), 150, 160, x, y, s / 100 / sharp,
    (d) => { d.scale(sharp, sharp); D.tile(ch, st, fit)(d); });
  // up = ตัวที่ได้เมื่อกด Shift (หรือ Caps Lock ค้าง) โชว์บนปุ่มแทนตัวล่าง
  Ty.cap = (c, n, st, lang, dy, up) => { const [x, y, w, h, low, en] = box(n), th = up && en ? U.upper(n) : low; U.put(c, ['cap', n, st, en && lang, en &&
    up].join(), w + 16, h + 16, x + w / 2, y + h / 2 + dy,
    1, (d) => U.key(d, -w / 2, -h / 2, w, h, th, en, st, lang)); };
  // o: { hot: [ชื่อปุ่ม], lang, dim, fingers, t, slide: 0-1 }
  Ty.keys = (c, o) => {
    c.save(); c.translate(0, Math.round((1 - o.slide) * 300)); const f = o.fingers && !o.dim;
    const held = In.keys.has('ShiftLeft') || In.keys.has('ShiftRight'), up = o.lang === 'th' && held !== !!In.caps;
    U.put(c, ['kb', o.lang, !!o.dim, !!f, up].join(), 900, 300, 640, 570, 1, (d) => { d.translate(-640, -570); U.keyboard(d, { lang: o.lang, dim: o.dim, up,
      fingers: f }); });
    // ปุ่มกดค้างที่ต้องใช้ตอนนี้: จมใต้นิ้ว ไม่เด้งชวนกดอีก  กดค้างโดยไม่ต้องใช้ = จมเฉยๆ
    const grip = Art.hold.now(), base = (n) => n.replace(/R$/, ''), need = grip === 'Win' || (!!grip && o.hot.some((n) => base(n) === base(grip))),
      hots = need ? o.hot.filter((n) => base(n) !== base(grip)) : o.hot;
    if (f) { const at = {}; o.hot.forEach((n) => { const g = n === 'Shift' ? [-1, 0] : n === 'ShiftR' ? [1, 0] : U.finger(n);
      if (g) at[g[0]] = g[1]; });
      [-1, 1].filter((s) => !need || s !== (grip === 'ShiftR' ? 1 : -1)).forEach((s) => { const use = s in at ? at[s] : -1; U.put(c, 'hand' + s + use, 170,
      240,
      640 + s * 528, 580, 1, (d) => { d.scale(1.15, 1.15); D.hand(s, use)(d); }); }); }
    hots.forEach((n) => Ty.cap(c, n, 'hot', o.lang, Scene.lite ? 0 : -Math.abs(Math.sin(o.t * 4)) * 5, up || (o.lang === 'th' && o.shift)));
    In.keys.forEach((code) => { const n = keyName(code); if (n && !/^(Win|Shift|ShiftR)$/.test(n) && box(n)) Ty.cap( // ปุ่มหน้าต่างมีหน้าตาของมันเอง (ข้างล่าง)
      c, n, o.hot.includes(n) ? 'hot' : 'on', o.lang, 4, up); });
    // ค้างปุ่มหน้าต่างอยู่: ปุ่มจมใต้นิ้ว (มือเอียงมากกว่าบนการ์ด ไม่ให้ตกขอบจอ)
    if (grip) Art.hold.key(c, grip, { turn: 80, bare: !need, pulse: Scene.lite || !need ? 0 : Math.floor(o.t / C.news.tap.beat) % 2 });
    // ชี้ตัวหนอน: มือสาธิตกดครั้งเดียวต่อรอบ แล้วยกค้างไว้ (กดตามสองทีภาษาจะกลับที่เดิม)
    if (o.worm) { Art.hold.poke(c, '`', o.worm === 'press'); Art.hold.say(c, '`', T.type.once); }
    if (In.caps) { const [x, y, w] = box('Caps'); c.fillStyle = '#3fdc6a'; c.beginPath(); c.arc(x + w - 16, y + 11, 5.5, 0, 7); c.fill(); } c.restore();
  };
  // คำที่พิมพ์ไปแล้ว n ตัว: เขียวทับบนสีจาง สระและวรรณยุกต์อยู่ที่จริง
  Ty.ink = (c, w, n, x, y, px) => { const at = x - U.width(c, w, px) / 2; U.text(c, w, at, y, px, n ? 'rgba(107,47,60,.45)' : U.PLUM, 'left');
    if (n) U.text(c, [...w].slice(0, n).join(''), at, y, px, '#2f8a3e', 'left'); };
  const short = { th: 'ไทย', en: 'ENG' };
  Ty.card = (c, x, y, from) => U.put(c, 'lang' + from, 340, 150, x + 148, y + 52, 1, (d) => { d.translate(-148, -52); const to = from === 'th' ? 'en' : 'th';
    U.card(d, 0, 0, 296, 104, 'cream'); U.text(d, T.type.now, 22, 40, 26, U.PLUM, 'left'); U.text(d, short[from], 26, 86, 34, '#c9502c', 'left');
    Art.paper.line(d, [[122, 74], [160, 74]], 6, '#a8683c'); Art.view.poly([[156, 62], [178, 74], [156, 86]])(d); d.fillStyle = '#a8683c'; d.fill();
    U.text(d, short[to], 194, 86, 34, U.PLUM, 'left'); });

  // กดเปลี่ยนภาษาแล้ว: ตอบทันทีว่าเกมรับรู้ go = ยังไม่ได้พิมพ์ต่อ จึงชวนพิมพ์
  Ty.okCard = (c, x, y, lang, go) => U.put(c, ['ok', lang, go].join(), 340, 150, x + 148, y + 52, 1, (d) => { d.translate(-148, -52);
    U.card(d, 0, 0, 296, 104, 'nav'); U.text(d, !lang ? T.type.swapped : go ? T.type.to : T.type.now, 22, 40, 26, '#fff6dc', 'left');
    if (lang) U.text(d, short[lang], 274, 42, 34, '#ffe07a', 'right');
    if (go) U.text(d, T.type.go, 148, 84, 28, '#ffffff'); else Art.paper.line(d, [[128, 74], [142, 88], [170, 58]], 9, '#ffe07a'); });

  // ป้ายสั้นสองบรรทัด เช่น ตัวใหญ่ทั้งคำ / ใช้ Caps Lock
  Ty.note = (c, x, y, [a, b]) => U.put(c, 'note' + a, 340, 150, x + 148, y + 52, 1, (d) => { d.translate(-148, -52); U.card(d, 0, 0, 296, 104, 'cream');
    U.text(d, a, 148, 42, 28, '#c9502c'); U.text(d, b, 148, 84, 27); });

  // ---- โซนพิมพ์หนึ่งรอบ
  Ty.run = (o) => {
    const { words, skin, per } = o, count = Math.ceil(words.length / per), st = { ...o, type: true, look: null, how: '', t: 0, wait: 0, hits: 0, phase: 'play',
      mood: 'normal', bursts: [], targets: [], fresh: true, rest: true, n: 0, k: 0, slide: 0, nag: -9, right: 0, total: 0, time: 0, gap: 0, solved: 0 };
    st.n = Math.min((o.key && Save.data.at[o.key]) || 0, count - 1);
    const mate = () => (skin.mate && (P.two() || skin.solo) ? skin.mate : null), pad = () => (typeof o.pad === 'function' ? o.pad(st) : !!o.pad),
      find = (ch) => (pad() ? Ty.padFind : In.find)(ch), name = (code) => (pad() ? Ty.padName : keyName)(code),
      busy = () => !!mate() && !st.picked && st.phase === (skin.mate.after ? 'hang' : 'play'), // คนเมาส์ยังมีงาน
      locked = (st.locked = () => busy() && !(skin.mate.open && st.w.i < skin.mate.open(st)));
    const enter = (k) => { st.k = k; st.n = Math.floor(k / per); st.w = Ty.word(words[k], pad()); st.picked = false; st.solved = 0; st.gap = 0; st.drag = null;
      st.rest = k % per === 0; st.phase = skin.show ? 'show' : 'play'; st.wait = skin.show || 0; st.fresh = true; Hint.reset(); if (skin.prep) skin.prep(st); };
    // เปลี่ยนคำที่กำลังจะพิมพ์เป็นอีกคำในฉากเดียวกัน
    st.choose = (w) => { const j = words.indexOf(w); [words[st.k], words[j]] = [words[j], words[st.k]]; st.w = Ty.word(w); };
    if (skin.show) st.look = () => { if (st.phase === 'play') { st.phase = 'show'; st.wait = skin.show; st.fresh = true; } };
    // คำใบ้: ปุ่มต่อไปสว่างเสมอ ยกเว้นวิธีที่ต้องจำ และเด็กที่คล่องแล้ว
    const help = () => { const h = Hint.state(); if (o.hide && o.hide(st)) return h.trail;
      return !(skin.show || o.bare) || h.trail || h.miss > 0; };
    const wrongLang = () => !pad() && !st.w.stuck && !Ty.tail(st.w) && !!In.lang && In.lang !== st.w.lang && (st.w.why || o.coach > st.n || In.guess);
    // กำลังชี้ปุ่มเปลี่ยนภาษา (true) หรือถึงตาชี้ตัวที่ต้องพิมพ์ต่อ
    const turn = () => (st.ask || 0) % (C.typing.ask[0] + C.typing.ask[1]) < C.typing.ask[0];
    const asking = () => wrongLang() && !st.w.tried && ((In.holding() && Ty.way(st) === 'win') || turn());
    st.wrongLang = wrongLang;
    // Caps Lock: 'on' ต้องเปิดก่อนพิมพ์คำใหญ่ทั้งคำ 'off' ไฟค้างอยู่ โซนฝึก Shift บอกก่อน โซนอื่นบอกเมื่อพิมพ์ผิด
    const caps = () => { const w = st.w; if (w.caps) return In.caps !== true && ((!w.i && !o.free) || w.why === 'shift') ? 'on' : '';
      return In.caps && (w.why === 'caps' || o.shifty) ? 'off' : ''; };
    const teach = () => o.teach > st.k, held = () => In.keys.has('ShiftLeft') || In.keys.has('ShiftRight');
    const finish = (st.finish = () => { st.phase = 'end'; st.wait = Math.max(C.wait.end, o.pause || 0); st.fresh = true; if (o.key) { Save.star(o.id, o.way);
      Save.at(o.key, 0); }
      st.goalText = T.can + o.can; });
    // ประโยค: จบคำแล้วไปคำถัดไปทันที ไม่พัก เด็กที่พิมพ์เร็วจึงไม่เสียตัวอักษร
    const solve = () => { st.hits++; const at = skin.burst ? skin.burst(st) : skin.tiles; if (o.flow && o.flow(st.k)) { enter(st.k + 1); return;
      } st.solved = st.t; st.bursts.push({ x: at[0], y: at[1], at: st.t }); st.mood = 'happy';
      if (o.key) R.mark(o.id, true, o.first); if (st.k === words.length - 1) { finish(); return; } const edge = (st.k + 1) % per === 0;
      st.phase = 'clear'; st.wait = edge ? o.pause || C.typing.clear : C.typing.between; st.fresh = true; if (o.key && edge) Save.at(o.key, st.n + 1); };
    const press = (e) => { if (o.any && !st.w.i && !st.picked) { const j = words.slice(st.k, (st.n + 1) * per).find((v) => !In.why(e, v[0]));
        if (j) st.choose(j); }
      const w = st.w, ch = w.ch[w.i], r = Ty.press(w, e); if (r === null) return; st.going = true;
      if (r === 'stuck') { st.nag = st.t; w.bad.t = 0; return; } if (r === 'eat') { st.ate = st.t; Hint.hit(); st.mood = 'happy'; st.until = st.t + 0.5;
        return; }
      if (o.eat && (r === 'key' || r === 'shift')) w.stuck = true;
      st.ask = 0; if (r === 'hit' || r === 'word') { if (st.need) { st.sure = st.t + C.typing.sure; st.need = false; }
        st.total++; if (!w.dirty) st.right++; Ty.count(w.dirty, st.gap); Ty.weak(ch, w.dirty || st.gap > C.typing.slow); w.dirty = false; st.gap = 0;
        Hint.hit(); st.mood = 'happy'; st.until = st.t + 0.5; if (r === 'word') { if (mate() && skin.mate.after) { st.phase = 'hang'; st.fresh = true;
          Hint.reset(); } else solve(); } return; }
      if (!/^(tail|num|row)$/.test(r) && (r !== 'lang' || o.mix)) w.dirty = true; Hint.miss(); st.mood = 'oops'; st.until = st.t + 0.8;
        if (o.key && r === 'key') R.mark(o.id, false,
        o.first); };
    st.tap = (ch) => press({ code: ch === '\n' ? 'NumpadEnter' : 'Numpad' + ch, key: ch === '\n' ? 'Enter' : ch });
    st.event = (kind, e) => {
      if (st.phase !== 'play' && !(st.phase === 'hang' && kind !== 'swap')) return; if (kind === 'swap') { st.w.tried = !In.lang || In.lang === st.w.lang;
        st.ask = 0; st.pop = st.t; return; }
      if (kind === 'key' && e.code === 'NumLock') st.numSeen = true; if (kind === 'key') { if (!locked()) press(e);
        else if (!e.repeat && [...e.key].length === 1) st.nag = st.t; return; }
      if (!busy() || (e.el && kind === 'down')) return; const r = skin.mate.event(st, kind, e); if (!r) return;
      if (r !== 'miss') { if (r === 'ok') st.picked = true; Hint.reset(); st.mood = 'happy'; st.until = st.t + 0.5;
        if (st.phase === 'hang' && st.picked) solve(); }
      else { st.shake = 0.5; Hint.miss(); st.mood = 'oops'; st.until = st.t + 0.8; } };
    st.update = (dt) => {
      st.t += dt; st.holdAt = In.holding() ? st.holdAt || st.t : 0;
      const fin = st.phase === 'end' || st.phase === 'over'; if (st.t > (st.until || 0)) st.mood = fin ? 'happy' : st.t % 4 < 0.14 ?
        'blink' : 'normal';
      if (st.phase === 'hang' && !mate()) solve(); // เพื่อนออกไปกลางคัน
      if (Scene.open > 0.95) { if (st.phase === 'hang') Hint.update(dt); if (st.phase === 'play') { Hint.update(dt); st.gap += dt;
        st.need = In.guess || (!!In.lang && In.lang !== st.w.lang);
        st.ask = wrongLang() && !st.w.tried && !locked() ? (st.ask || 0) + dt : 0; if (st.going && st.gap < 10) st.time += dt; }
        if (skin.tick) skin.tick(st, dt); if (busy() && skin.mate.tick && skin.mate.tick(st, dt) === 'ok') { st.picked = true; Hint.reset(); }
        if (o.limit && st.going && !fin) { st.limit -= dt; if (st.limit <= 0) finish(); } }
      st.shake = Math.max(0, (st.shake || 0) - dt); if (st.w.bad) st.w.bad.t = Math.min(st.w.stuck ? 0.6 : 9, st.w.bad.t + dt);
      const up = fin ? 0 : 1; st.slide = Scene.lite ? up : Math.max(0, Math.min(1, st.slide + (up ? dt * 3 : -dt * 3)));
      if (st.wait && Scene.open > 0.95) { st.wait = Math.max(0, st.wait - dt); if (!st.wait) {
        if (st.phase === 'show') { st.phase = 'play'; st.fresh = true; } else if (st.phase === 'clear') enter(st.k + 1);
        else if (st.phase === 'end') { st.phase = 'over'; if (o.after) o.after(st); else Game.app.done(st); } } }
      const say = st.goalText || o.goal(st); if (say !== st.goal) { st.goal = say; st.fresh = true;
        } const want = fin ? 0 : skin.dark ? skin.dark(st) : 0.5, d = want - Scene.dark;
      Scene.dark = Scene.lite || Math.abs(d) < 0.01 ? want : Scene.dark + d * Math.min(1, dt * 2.5);
      Scene.grow = fin ? 1 : st.k / words.length; Scene.glows = [(skin.glow && skin.glow(st)) || { x: 640, y: 300, r: 480, a: 1 }];
      Scene.stamp = [st.k, st.phase, st.picked, P.two(), skin.stamp ? skin.stamp(st) : ''].join(); };
    st.over = (c) => { if (skin.over) skin.over(c, st); };
    const spots = () => { const [x, y, big, wide] = skin.tiles, g = Ty.group(st.w.ch).filter((p) => st.w.ch[p.at - 1] !== '\n'), n = g.length,
      s = Math.min(big, wide / (n * 1.12));
      return g.map((p, i) => ({ ...p, ch: st.w.ch.slice(p.at, p.at + p.n), s, y, x: x + (i - (n - 1) / 2) * s * 1.12 })); };
    const hot = () => { const w = st.w; if (st.phase !== 'play' || locked()) return []; if (w.stuck) return ['⌫']; if (pad() && Ty.dim(st)) return ['Num'];
      const at = find(w.ch[w.i]), keys = [name(at.code)]; if (Ty.tail(w)) return keys;
      if (asking()) return Ty.way(st) === 'grave' ? ['`'] : ['Win', 'Space']; if (caps()) return ['Caps'];
      // Shift ข้างตรงข้ามกับมือที่กดตัวอักษร
      if (at.shift && !(w.caps && In.caps) && (!o.free || w.why || Hint.state().trail)) keys.push(U.finger(keys[0])[0] < 0 ? 'ShiftR' : 'Shift');
        return help() || w.tried || wrongLang() || In.guess ?
        keys : []; };
    st.hot = hot;
    const signs = (c) => { const w = st.w, say = (n, t) => { if (pad()) { Ty.padSign(c, n, t); return; } const [x, y, wide] = box(n);
      U.putSign(c, Math.max(250, Math.min(1030, x + wide / 2)), y - 6,
      'up', t, 'key'); };
      const h = hot()[0], ch = w.ch[w.i], up = /^Shift/.test(Art.hold.now()), pair = /^Shift/.test(hot()[1]), hint = teach() || Hint.state().trail;
      // พิมพ์ตัวบนได้แล้ว ยังค้าง Shift อยู่ บอกให้ปล่อย
      if (up && !pair && w.why !== 'shift' && o.teach > st.k - 1 && /play|clear/.test(st.phase)) { say(Art.hold.now(), T.type.free); return; }
      if (st.phase !== 'play' || locked()) return;
      if (w.stuck) say(h, o.eatSay || T.type.eat); else if (h === 'Num') say(h, st.numSeen || w.why === 'num' ? T.type.capsOn : T.type.num);
      else if (Ty.tail(w)) { if (st.k < 2 || w.why || Hint.state().trail) say(h, ch === ' ' ? T.type.hop : pad() ? T.type.enter : T.type.send); }
      else if (w.why === 'row' && h) say(h, T.type.row);
      else if (o.seq && w.why === 'key' && w.ch.slice(w.i + 1).includes(w.bad.ch)) say(h, T.type.first(Art.lone(ch)));
      else if (asking()) { if (h === '`') { /* มือสาธิตกับป้าย 'กด 1 ที' อยู่ใน Ty.keys */ } else if (!In.holding()) say('Space', T.type.win);
        else { const k = C.news.tap, t = st.t - st.holdAt; say('Win', T.type.keep);
          say('Space', t >= k.nag && !(Math.floor((t - k.nag) / k.warn) % 2) ? T.type.lift : T.type.tap); } }
      else if (caps()) say('Caps', caps() === 'on' ? T.type.capsOn : T.type.caps);
      else if (pair && (w.why === 'shift' || hint || up)) Art.hold.pair(c, hot(), Art.lone(ch), say);
      else if (w.why === 'shift' && !In.find(ch).shift) say(up ? Art.hold.now() : 'Shift', T.type.noShift);
      else if (h === 'Space' && (teach() || Hint.state().trail)) say(h, T.type.space);
      else if (h && (w.tried || wrongLang() || Hint.state().trail || (o.first && st.k === 0)))
        say(h, (w.tried || wrongLang() ? T.type.then : T.type.press) + Art.lone(ch)); };
    const wormAt = () => { if (st.phase !== 'play' || locked() || st.w.stuck || !asking() || Ty.way(st) !== 'grave') return null; const K = C.news.worm,
      t = st.ask % (C.typing.ask[0] + C.typing.ask[1]); return t >= K.lift && t < K.lift + K.press ? 'press' : 'lift'; };
    st.draw = (c, still) => {
      const fin = st.phase === 'end' || st.phase === 'over', hop = (p) => (fin && !Scene.lite ? Math.abs(Math.sin(st.t * 5 + p)) * 26 : 0);
      skin.cast(c, st, hop); if (still) return; const w = st.w, hide = skin.show && st.phase === 'play', bare = Hint.state().demo;
      const row = !fin && skin.tiles && !(skin.hide && skin.hide(st)); if (row) spots().forEach((p) => { const i = w.i - p.at, on = i >= p.n,
        now = i >= 0 && !on && st.phase === 'play' && !locked();
        const ch = hide && !on ? p.ch.slice(0, Math.max(0, i + (now && bare ? 1 : 0))) : skin.blank && skin.blank(st, p) ? [] : p.ch;
          // วิธีที่ต้องจำ เห็นแค่ที่พิมพ์แล้ว
        Ty.tile(c, now && p.n > 1 ? Ty.layers(ch, i) : ch.join(''), on ? 'done' : now ? 'now' : 'wait', p.x,
          p.y - (now && !Scene.lite ? Math.abs(Math.sin(st.t * 4)) * 5 : 0), p.s, Art.fit(w.w)); });
      if (row && w.bad && w.bad.t < 1.3) { const p = spots()[0], m = !w.stuck && o.eat && skin.mouth, u = Math.max(0, (w.bad.t - 0.7) / 0.6), s = Math.min(70,
        p.s) * (1 - u);
        // ตัวผิดหดหายไป แบ็กกิน
        const x = p.x - p.s * 0.5 - 54, y = p.y + 10; if (s > 2) Ty.tile(c, w.bad.ch, 'bad', x + (m ? (m[0] - x) * u : 0) + Math.sin(w.bad.t * 40) * 5
          * (1 - Math.min(1, w.bad.t * 2)), y + (m ? (m[1] - y) * u - Math.sin(u * 3.14) * 90 : 0), s); }
      if (skin.front) skin.front(c, st); const m = mate(); if (m && !fin) m.draw(c, st);
      const off = st.phase === 'play' && !locked() && wrongLang(), keys = hot();
      if (pad()) Ty.pad(c, { hot: keys, off: In.num === false && !noPad, fingers: o.fingers && Save.data.opt.fingers, t: st.t,
        slide: st.slide }); else Ty.keys(c, { hot: keys, lang: asking() ? In.lang : w.lang, worm: wormAt(),
        dim: (off && asking()) || (skin.solo && locked()), shift: st.phase === 'play' && In.find(w.ch[w.i]).shift, fingers:
        o.fingers && Save.data.opt.fingers, t: st.t,
        slide: st.slide });
      const [x, y] = skin.card, up = Scene.lite ? 0 : Math.max(0, 1 - (st.t - (st.pop || -9)) * 4) * 14; // ป้ายเด้งเมื่อกดเปลี่ยนภาษา
      if (off) Ty.card(c, x, y - up, In.lang); else if (st.phase === 'play' && !locked() && In.guess) Ty.okCard(c, x, y - up, In.lang, true);
      else if (!fin && st.t < (st.sure || 0)) Ty.okCard(c, x, y, In.lang, false);
      else if (!fin && o.shifty && w.caps) Ty.note(c, x, y,
        In.caps ? T.type.capsHeld : T.type.allCaps); else if (!fin && o.shifty && w.lang === 'th' && held()) Ty.note(c, x, y,
        T.type.held);
      if (st.slide === 1) signs(c);
      if (m && !fin && P.two()) { const who = P.who(); Game.duo.tag(c, 104, who.keys, T.keys, '#9adcf4');
        Game.duo.tag(c, 1176, who.mouse, T.mouse, '#ffd86a'); }
      st.bursts = st.bursts.filter((b) => { const a = (st.t - b.at) / 0.8; if (a < 1) G.burst(c, b.x, b.y, 60, a); return a < 1; });
      if (st.phase === 'end') for (let i = 0; i < 5; i++) { const a = (st.t * 0.6 + i * 0.37) % 1; G.burst(c, 230 + ((i * 397) % 820),
        190 + ((i * 131) % 150), 20, a); }
    };
    // ไม่ได้ใช้เมาส์อยู่ ซ่อนวิบไม่ให้บังคำ
    st.mating = busy;
    st.quiet = () => !busy() && performance.now() - In.moved > 1500;
    st.tally = () => (o.tally === false || st.phase === 'end' ? [] : o.steps ? o.steps(st) : words.slice(st.n * per,
      (st.n + 1) * per).length > 1 ? words.slice(st.n * per,
      (st.n + 1) * per)
      .map((_, i) => ({ done: st.n * per + i < st.k + (st.phase === 'clear') })) : words.map((_, i) => ({ done: i < st.k + (st.phase === 'clear') })));
    st.plan = { count, low: () => (skin.show && st.phase !== 'end' ? { say: '', look: T.look, off: st.phase !== 'play', at: skin.low || 'side' } : null) };
    st.icons = [false, true].map((on) => { const [v, c] = Art.paper.canvas(108, 108); c.translate(54, 51); c.scale(0.8, 0.8); skin.icon(c, on); return v; });
    st.sig = o.sig || (() => words);
    st.bot = () => { if (!/play|hang/.test(st.phase) || Scene.open < 0.96) return null; if (locked()) return skin.mate.bot(st); const ch = st.w.ch[st.w.i];
      if (st.w.stuck) return [{ do: 'key', key: 'Backspace' }]; if (pad() && Ty.dim(st)) return [{ do: 'char', code: 'NumLock', key: 'NumLock', num: true }];
      return [{ do: 'char', code: find(ch).code, key: ch === '\n' ? 'Enter' : ch, num: true }]; };
    enter(st.n * per); st.goal = o.goal(st); return st;
  };
  // วิธีเปลี่ยนภาษาที่จะชี้ให้ดู สลับกันทุกโซน: 2 คำตัวหนอน 2 คำ Windows + Spacebar เด็กจะใช้แบบไหนก็ผ่าน เพราะเกมรู้แค่ภาษาที่ได้
  Ty.way = (st) => (!Ty.grave() || Math.floor(st.k / C.typing.keyTurn) % 2 ? 'win' : 'grave');
})();
