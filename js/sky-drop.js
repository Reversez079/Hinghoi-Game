// กติกาหอดูดาวที่ลากไปวาง: skydrop ใช้ในดาว 1 (ผ่าที่อยู่เว็บ) และดาว 3 (นามสกุลไฟล์)  ช่องของกติกาดูหัวไฟล์ js/store.js
// เป้า: { x, y, w, h, bin ช่องที่ถูก, skin, ... }  kit: { bins [{ x, y, w, h, k }], extra ของหลอกที่ลากได้แต่วางไม่ได้, gate คนแป้นเปิดช่องก่อน (สองคน),
//   type คำที่ต้องพิมพ์ต่อเมื่อลากครบ (ช่องที่ type.bin),
//   build ต่อที่อยู่ไฟล์ (ดาว 6 ช่องว่างแบบเดียวกับ type แต่ไม่พิมพ์), goal, word }  why(st, ของ, ช่อง) = ป้ายบอกเหตุผลเมื่อวางผิด
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Port = S.port, T = Game.text.sky, C = Game.config, D = Art.paperProps, V = Art.view,
    U = Art.board, Hint = Game.hint, Scene = Game.scene, R = Game.rounds, Ty = Game.typing, P = V.piece, B = V.box2, LR = Game.duo.kit.LR,
    LAT = Port.LAT, two = () => Game.players.two();
  const row = (n, gap, x) => Array.from({ length: n }, (_, i) => (x || 640) + (i - (n - 1) / 2) * gap),
    HTTPS = 'https:' + '//'; // แยกไว้ เพราะ build.py ห้ามมีที่อยู่เว็บจริงในไฟล์
  const split = (t) => t.split('|'), flat = (t) => t.replace('|', '');

  // ---- ชิ้นของที่อยู่เว็บ และป้ายสองบรรทัด
  const COL = { lock: '#e4dcff', name: '#ffe0a0', end: '#c8f0c0', page: '#c8e4ff', drive: '#e4dcff', users: '#c8f0c0', me: '#ffe0a0', fold: '#ffd0b0',
    file: '#c8e4ff' };
  const lat = (c, t, x, y, px, w, col) => { c.font = `700 ${px}px ${LAT}`; const k = Math.min(1, w / c.measureText(t).width); c.save(); c.translate(x, y);
    c.scale(k, 1);
    c.textAlign = 'center'; c.fillStyle = col || U.PLUM; c.fillText(t, 0, 0); c.restore(); };
  const chip = (c, t, k, x, y, w, h, dim) => S.paste(c, ['chip', t, k, w, h].join(), w + 40, h + 40, (d) => { P(d, B(-w / 2, -h / 2, w, h, 12), COL[k], 6);
    lat(d, t, 0, 13, 38, w - 20); }, x, y, 1, dim, 6);
  const words = (d, t, x, y, px, col) => { const l = split(t); l.forEach((v, i) => U.text(d, v, x, y + (i - (l.length - 1) / 2) * px * 1.3, px, col)); };
  const wide = (() => { const c = Art.paper.canvas(4, 4)[1]; return (t, px) => { c.font = `700 ${px}px ${LAT}`; return Math.ceil(c.measureText(t).width); };
    })();
  // ตัวไฟล์ plain = ไม่มีรูปบอกใบ้ ต้องอ่านท้ายชื่อ
  const EXT = { '.jpg': ['pic', '#e8604a'], '.png': ['pic', '#e8604a'], '.mp3': ['song', '#8459d6'], '.wav': ['song', '#8459d6'], '.docx': ['doc', '#2f78c8'],
    '.txt': ['doc', '#2f78c8'], '.pdf': ['doc', '#2f78c8'] }, INK = '#5a4a78';
  const inside = (c, app, w) => { if (app === 'song') D.noteDraw(c); else if (app === 'doc') D.pageDraw(c); else S.pic(c, w, 0, 0, 84); };
  const file = (c, f, x, y, s, dim) => { S.paste(c, ['file', f.ext, f.w, f.plain].join(), 190, 230, (d) => { d.translate(0, -22); d.save(); d.scale(1.12, 1.12);
    D.fileCard('', f.ext, f.plain ? () => 0 : (e) => inside(e, f.app, f.w), f.plain ? INK : EXT[f.ext][1])(d); d.restore();
    const t = f.name + f.ext, w = Math.min(176, wide(t, 27) + 22); P(d, B(-w / 2, 86, w, 42, 9), '#fffaf0', 3); lat(d, t, 0, 116, 27, w - 12);
      }, x, y, s, dim); };

  // ---- โจทย์ดาว 1: ชิ้นไหนบอกอะไร x2, เว็บของใคร, ประกอบเอง
  const site = (st, n) => 'wibwab-' + T.names1[(st.set + n * 5) % 12], end = (st, n) => (st.set + n) % 3;
  const line = (list, y, gap) => { const w = list.map((p) => p.w), all = w.reduce((a, b) => a + b, 0) + gap * (list.length - 1); let x = 640 - all / 2;
    list.forEach((p, i) => { p.x = x + w[i] / 2; p.y = y; x += w[i] + gap; }); return list; };
  const piece = (k, t) => ({ s: 90, need: t, k, t, bin: k, w: wide(t, 38) + 34, h: 72, skin: 'chip' });
  S.sky = { chip, lat, words, wide, file, line, piece }; // ดาว 5 6 8 ใช้ต่อ
  // ของนิ่งวาดรวมกับฉากหลังตอนเล่น (เครื่องช้า) moving = กำลังขยับ วาดทุกเฟรม  จบข้อแล้วย้ายออกจากฉากหลัง (loose) ฉากหลังจึงไม่ต้องวาดใหม่ตอนเลื่อนขึ้น
  // ตอนทำข้อสำเร็จต้องตั้ง st.live = true เพราะ sig ไม่ถูกถามหลังจบข้อ
  S.sky.calm = (sig, paint, over, moving) => { const go = (st) => st.phase !== 'play' || (!Scene.lite && moving(st)); return { loose: true,
    sig: (st) => [go(st), ...sig(st)], still: (c, st) => { if (!go(st)) paint(c, st); }, draw: (c, st) => { if (go(st)) paint(c, st); over(c, st); } }; };
  S.sky1 = (n, rnd, st) => { const name = site(st, n), e = T.ends[end(st, n)], page = T.pages[(st.set + n) % 4];
    if (n < 2) { const list = line([...(n ? [piece('lock', HTTPS)] : []), piece('name', name), piece('end', e[0]), piece('page', page[0])], 184, 10),
      keys = R.shuffle(list.map((p) => p.k), rnd), xs = row(keys.length, n ? 220 : 260);
    return { list, kit: { rule: 'skydrop', gate: true, goal: T.cutGoal, word: T.cut, own: e, bins: keys.map((k, i) => ({ k, x: xs[i], y: 470, w: 204,
      h: 176 })) } }; }
    if (n === 2) { const xs = row(3, 292), own = (i) => T.ends[i][2][(st.set + i) % T.ends[i][2].length], order = R.shuffle([0, 1, 2], rnd),
      bins = R.shuffle([0, 1, 2], rnd);
      return { list: order.map((i, j) => ({ s: 90, need: name + T.ends[i][0], t: T.ends[i][0], name, bin: i, x: xs[j], y: 286, w: 262, h: 104, skin: 'web',
        is: T.ends[i][1] })),
        kit: { rule: 'skydrop', gate: true, goal: T.ownGoal, word: T.cut, legend: true, bins: bins.map((i, j) => ({ k: i, own: own(i), x: xs[j], y: 482,
          w: 258, h: 156 })) } }; }
    // ช่องเรียงตามที่อยู่จริง ชิ้นหลอกคือท้ายชื่ออื่นและหน้าอื่น
    const other = T.pages[(st.set + n + 1) % 4], own = e[2][st.set % e[2].length], good = [piece('lock', HTTPS), piece('end', e[0]), piece('page', page[0])],
      bad = [...T.ends.filter((q) => q !== e).map((q) => piece('end', q[0])), piece('page', other[0])], xs = row(3, 236), pool = R.shuffle([...good,
        ...bad], rnd),
      nw = wide(name, 38) + 34;
    pool.forEach((p, i) => { p.x = xs[i % 3]; p.y = i < 3 ? 462 : 552; });
    const bins = line([{ k: 'lock', w: 186 }, { k: 'name', w: nw }, { k: 'end', w: 150 }, { k: 'page', w: 160 }], 326, 8).map((b) => ({ ...b, h: 84 }));
    return { list: [...good, { s: 90, need: name, bin: 'name', x: bins[1].x, y: 326, w: nw, h: 84, skin: 'type' }], kit: { rule: 'skydrop', gate: true,
      goal: T.buildGoal,
      word: T.put, bins, extra: bad, type: name, ask: T.ask(flat(own), page[1]), url: HTTPS + name + e[0] + page[0] } }; };

  // ---- โจทย์ดาว 3: ไฟล์เดียว, สามไฟล์, ชื่อเหมือนกัน, ไม่มีรูปบอกใบ้, เลือกไฟล์เองจากสี่ไฟล์
  const A = ['.jpg', '.mp3', '.docx'], A2 = [['.png', '.wav', '.pdf'], ['.jpg', '.mp3', '.txt'], ['.png', '.mp3', '.docx']], APP = ['pic', 'song', 'doc'];
  S.sky3 = (n, rnd, st) => { const w = (i) => T.things[(st.set + n * 5 + i * 4) % 12], xs = row(3, 280), last = n === C.zones[st.id].count - 1,
    bins = R.shuffle(APP, rnd).map((k, i) => ({ k, x: xs[i], y: 510, w: 250, h: 164 })),
    make = (ext, name, x, plain) => { const app = EXT[ext][0]; return { s: 110, need: name + ext, ext, app, bin: app, w: 150, h: 190, x, y: 246, name,
      word: name, skin: 'file',
      f: { ext, app, name, w: name, plain } }; };
    const kit = { rule: 'skydrop', bins, open: true, goal: T.fileGoal, word: T.drag };
    if (!n) return { list: [make(A[st.set % 3], w(0), 640)], kit };
    if (n === 1) return { list: R.shuffle(A, rnd).map((e, i) => make(e, e === '.docx' ? T.report : w(i), xs[i])), kit };
    if (!last) return { list: R.shuffle(A2[(st.set + n) % 3], rnd).map((e, i) => make(e, w(0), xs[i], n === 3)), kit: { ...kit, goal: T.sameGoal } };
    const want = APP[(st.set + (st.set >> 2)) % 3], x4 = row(4, 212), all = R.shuffle(['.jpg', '.mp3', '.docx', st.set % 2 ? '.txt' : '.png'], rnd),
      hit = all.find((e) => EXT[e][0] === want), files = all.map((e, i) => make(e, w(0), x4[i], true));
    // มีสองไฟล์ที่เปิดด้วยโปรแกรมเดียวกันได้ ใช้ไฟล์ไหนก็ถูก
    files.forEach((f) => { f.fit = f.app === want; });
    return { list: [files[all.indexOf(hit)]], kit: { ...kit, last: true, extra: files.filter((f) => f.ext !== hit), goal: T.wantGoal[want](w(0)) } }; };

  // ---- กติกา  st.open = ช่องที่คนแป้นเปิดอยู่  st.load = ไฟล์ที่วางแล้วรอเปิด { t, b, at }
  const gated = (st) => two() && st.kit.gate, things = (st) => [...st.targets.filter((t) => !t.done && t.skin !== 'type'), ...(st.kit.extra || [])],
    left = (st) => st.targets.filter((t) => !t.done && t.skin !== 'type'), typing = (st) => !!st.kit.type && !left(st).length, binOf = (st,
      t) => st.kit.bins.findIndex((b) => b.k === t.bin),
    typed = (st) => st.w.i >= st.w.ch.length, last = (st) => st.n === st.plan.count - 1, over = (b, q, e) => Math.abs(b.x - q.x) < b.w / 2 + 14
      && Math.abs(b.y - q.y) < b.h / 2 + 24
      || (e && S.near(e, b.x, b.y, b.w, b.h));
  const why = (st, t, b) => (t.skin === 'file' ? T.cant(T.apps[b.k], t.ext) : t.skin === 'web' ? T.is(t.t, t.is) : T.not[t.k]);
  const tap = (ch) => Port.tap(ch);
  S.rules.skydrop = { get duo() { return Game.stage.now && Game.stage.now.id === 'sxz3' ? 'skyOpen' : 'skySlot';
    }, keys: (st) => (st.kit.gate ? LR : ['Enter']),
    warm: (c, kit, list) => { [...list, ...(kit.extra || [])].forEach((t) => { if (t.skin === 'file') file(c, t.f, 0, 0, 1);
      else if (t.skin === 'chip') chip(c, t.t, t.k, 0, 0, t.w, 64);
      else if (t.skin === 'web') web(c, t, 0, 0); }); if (kit.type) Port.warm(c); },
    begin: (st) => { const k = st.kit; st.open = gated(st) ? k.bins.length - 1 : -1; st.load = null; st.w = k.type ? Ty.word(k.type) : null; st.shown = {};
      S.goal(st, k.goal); },
    wab: (st) => { const b = st.kit.bins[st.load ? st.load.b : gated(st) && !typing(st) ? st.open : -1];
      return b ? [Math.min(1050, b.x + b.w / 2 - 10), b.y - b.h / 2 - 6, 74] : [1152, 440, 88]; },
    focus: (st, next) => { const k = st.kit; if (typing(st)) return { how: 'key', x: 640, y: 420, r: 60, bot: typed(st) ? Port.enter : tap(st.w.ch[st.w.i]) };
      if (st.load) { const b = k.bins[st.load.b]; return two() ? { how: 'key', code: ['Enter'], x: b.x, y: b.y - 124, r: 60 } : null; }
      const t = left(st).includes(st.held) ? st.held : next.skin === 'type' ? left(st)[0] : next, i = binOf(st, t), b = k.bins[i], secret = st.n > 0;
      // คนแป้นเลื่อนช่อง ระหว่างนั้นคนเมาส์หยิบของรอได้
      if (gated(st) && st.open !== i) return { ...S.arrow(st.open, i, b.x, b.y - b.h / 2 - 8), both: true, secret };
      return { x: t.x, y: t.y, r: t.skin === 'file' ? 92 : 58, side: t.skin === 'file' ? '' : 'down', word: k.word, how: 'hold', path: [[t.x, t.y], [b.x,
        b.y]], secret: secret && last(st) }; },
    down: (st, e) => { if (st.load || typing(st)) return null; const t = things(st).find((q) => S.near(e, q.x, q.y, q.w, q.h));
      if (!t) return st.kit.bins.some((b) => S.near(e, b.x, b.y, b.w, b.h)) ? null : 'miss'; st.held = t; const i = st.targets.indexOf(t);
        if (i >= 0) st.next = i;
      st.off = [e.x - t.x, e.y - t.y]; st.hand = { x: t.x, y: t.y }; Hint.busy(); return null; },
    move: (st, e) => { if (st.held) st.hand = { x: Math.max(200, Math.min(1080, e.x - st.off[0])), y: Math.max(130, Math.min(590, e.y - st.off[1])) };
      return null; },
    up: (st, e) => { const t = st.held, k = st.kit; if (!t) return null; st.held = null; const i = k.bins.findIndex((b) => over(b, st.hand, e)),
      b = k.bins[i]; if (!b || !e) return null;
      const top = b.y - b.h / 2 - 4; if (gated(st) && st.open !== i) { S.note(st, b.x, top, T.shut); b.no = st.t; Hint.busy(); return null; }
      const dud = !st.targets.includes(t) && !(t.fit && t.bin === b.k); if (t.bin !== b.k || dud) { b.no = t.no = st.t;
        S.note(st, b.x, top, t.bin !== b.k ? why(st, t, b) : t.skin === 'file' ? T.is(t.ext, T.kinds[t.ext]) : t.why || T.is(t.t,
          t.k === 'end' ? T.ends.find((q) => q[0] === t.t)[1]
          : 'หน้า' + T.pages.find((q) => q[0] === t.t)[1])); return 'miss'; }
      if (k.open) { st.load = { t, b: i, at: st.t }; Hint.hit(); return null; }
      if (t.skin === 'web') S.note(st, b.x, top, T.is(t.t, t.is)); st.shown[b.k] = t; if (k.type && left(st).length === 1) S.goal(st, T.typeGoal); return t; },
    key: (st, e) => { if (e.repeat) return null; if (typing(st)) { if (typed(st)) return /Enter$/.test(e.code) ? st.targets.find((t) => t.skin === 'type')
      : null;
      return S.typing(st, e, [440, 262, 400, 60]); }
    if (two() && st.load && /Enter$/.test(e.code)) return show(st); const d = S.dir(e.code); if (gated(st) && d) st.open = Math.max(0,
      Math.min(st.kit.bins.length - 1, st.open + d));
    return null; },
    tick: (st) => (st.load && !two() && st.t - st.load.at > C.zones[st.id].open ? [show(st)] : []),
    draw: (c, st) => (st.id === 'sxz3' ? files : urls)(c, st),
    front: (c, st) => { if (st.kit.type) Port.board(c, st, typing(st), st.w, typed(st), false); } };
  // เปิดไฟล์: ของข้างในโผล่ในหน้าต่างของโปรแกรมนั้น  คืนเป้าของฉาก (ฉากสุดท้ายใช้ไฟล์ไหนที่ตรงก็ได้)
  const show = (st) => { const { t, b } = st.load, bin = st.kit.bins[b]; st.load = null; st.shown[bin.k] = t; bin.at = st.t;
    S.note(st, bin.x, bin.y - 86, T.is(t.ext, T.kinds[t.ext]));
    return st.targets.includes(t) ? t : st.targets[0]; };

  const web = (c, t, x, y, dim) => S.paste(c, 'web' + t.need, t.w + 50, t.h + 50, (d) => { U.card(d, -t.w / 2, -t.h / 2, t.w, t.h, 'cream', 14);
    lat(d, t.name, 0, -12, 28, t.w - 24);
    lat(d, t.t, 0, 34, 42, t.w - 24, '#c9502c'); }, x, y, 1, dim, 0);
  const slot = (c, st, b, i, draw) => { const on = gated(st) && st.open === i && st.phase === 'play'; draw(b.x + S.wag(st, b.no), b.y);
    if (on) S.ring(c, b.x, b.y, b.w + 14, b.h + 14); };
  const lit = (st, t) => !st.held && st.phase === 'play' && st.targets[st.next] === t && !last(st);
  const urls = (c, st) => { const k = st.kit, all = st.phase !== 'play', gap = k.type || k.build;
    if (gap) S.card(c, 'ask' + k.ask.join(), 330, 104, 620, 108, 'cream', (d) => k.ask.forEach((t, i) => U.text(d, t, 310, 44 + i * 42, 32)));
    if (k.legend) T.ends.forEach(([t, g], i) => S.card(c, 'leg' + t, 214 + i * 290, 108, 272, 92, 'nav', (d) => { lat(d, t, 136, 42, 36, 200, '#ffe9a0');
      U.text(d, g, 136, 78, 27, '#fff'); }));
    if (!gap && !k.legend) S.card(c, 'url' + st.n, 640 - 424, 130, 848, 108, 'cream');
    k.bins.forEach((b, i) => slot(c, st, b, i, (x, y) => { const got = st.shown[b.k];
      if (gap) { if (k.build && i) lat(c, '\\', x - b.w / 2 - 13, y + 14, 38, 30, '#ffe9a0');
        S.card(c, 'gap' + b.k, x - b.w / 2, y - b.h / 2, b.w, b.h, 'cream'); if (got) { chip(c, got.t, b.k, x, y, b.w - 14, 68); return; }
        if (b.k !== 'name' || k.build) { U.text(c, T.part[b.k].split('|').pop(), x, y + 10, 25, 'rgba(107,47,60,.55)'); return; }
        const on = typing(st); if (!on) { U.text(c, T.slot, x, y + 10, 27, 'rgba(107,47,60,.55)'); return; } c.font = `700 38px ${LAT}`; c.textAlign = 'left';
        const w = c.measureText(k.type).width, a = k.type.slice(0, st.w.i), q = x - w / 2; c.fillStyle = 'rgba(107,47,60,.28)';
          c.fillText(k.type, q, y + 13); c.fillStyle = U.PLUM;
        c.fillText(a, q, y + 13); if (!typed(st)) Port.caret(c, st, q + c.measureText(a).width - 2, y - 22, 46); return; }
      const face = k.legend ? b.own : T.part[b.k]; S.card(c, 'bin' + face + !!got, x - b.w / 2, y - b.h / 2, b.w, b.h, got ? 'go' : 'cream', (d) => words(d,
        face, b.w / 2, k.legend ? 58 : 62, 30));
      if (got && k.legend) { lat(c, got.t, x, y + 56, 40, b.w - 20, '#c9502c'); return; }
      if (got) { chip(c, got.t, b.k, x, y + 44, Math.min(got.w, b.w - 14), 64); } }));
    if (!typing(st)) things(st).forEach((t) => { if (t === st.held) return; const x = t.x + S.wag(st, t.no); if (t.skin === 'web') web(c, t, x, t.y);
      else { chip(c, t.t, t.k, x, t.y, t.w, 64); }
      if (lit(st, t)) S.ring(c, t.x, t.y, t.w + 12, t.h + 8, '#ffb03a'); });
    if (k.bins.length === 4 && !k.type && st.shown.lock) S.say(c, T.lock, 640, 592, 27);
    if (gap && all) S.say(c, k.build ? T.path.go : T.go, 640, 440, 40); const h = st.held; if (h) { if (h.skin === 'web') web(c, h, st.hand.x, st.hand.y);
      else chip(c, h.t, h.k, st.hand.x, st.hand.y, h.w, 64); } };
  const TINT = { pic: ['#ff936a', '#cf4038'], song: ['#a898f4', '#6a48c0'], doc: ['#7cc8ff', '#2f78b8'] };
  const files = (c, st) => { const k = st.kit, h = st.held; k.bins.forEach((b) => { S.paste(c, 'app' + b.k, 300, 210, (d) => { d.translate(0, 82);
    D.bin(T.apps[b.k], '', TINT[b.k])(d); },
    b.x + S.wag(st, b.no), b.y, 1.04); const got = st.shown[b.k], wait = st.load && k.bins[st.load.b] === b && st.load.t;
  if (wait) file(c, wait.f, b.x, b.y - 74, 0.52); if (got) { const u = Scene.lite ? 1 : Math.min(1, (st.t - b.at) * 4);
    S.paste(c, 'see' + b.k + got.word, 210, 160, (d) => { P(d, B(-90, -62, 180, 124, 10), '#fffdf6', 7);
      P(d, B(-90, -62, 180, 24, [10, 10, 0, 0]), TINT[b.k][1], 0); d.translate(0, 14);
      if (b.k === 'pic') S.pic(d, got.word, 0, 0, 88); else { d.scale(0.9, 0.9); inside(d, b.k); } }, b.x, b.y - 52, u); } });
  things(st).forEach((t) => { if (t === h || (st.load && st.load.t === t)) return; file(c, t.f, t.x + S.wag(st, t.no), t.y, lit(st, t) ? S.beat(st) : 0.94); });
  if (h) file(c, h.f, st.hand.x, st.hand.y, 1); };
})();
