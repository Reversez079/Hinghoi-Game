// กติกาด่าน 8 โซนการ์ดเชิญ (s8z3): invite ลากคลุมข้อความ คัดลอก แล้ววางในการ์ด  fill เติมการ์ดให้ตรงช่อง  craft ทำการ์ดของตัวเอง
// ช่องของกติกาดูหัวไฟล์ js/store.js  ของที่ใช้ร่วมอยู่ใน S.bay  ข้อความของแต่ละเกาะอยู่ Web.fair ใน js/sites.js
// st.sel = { i บรรทัดที่, a, b ตัวที่เริ่มและจบ } st.clip = ที่คัดลอกไว้ (เริ่มเป็นของเก่า) st.flop = ที่วางผิด โผล่ในช่องครู่หนึ่ง
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Port = S.port, Bay = S.bay, Web = Game.web, T = Game.text.bay, TS = Game.text.store,
    C = Game.config, V = Art.view, U = Art.board, Q = Art.paper, Hint = Game.hint, Scene = Game.scene, R = Game.rounds, P = V.piece, B = V.box2,
    two = () => Game.players.two(), play = Game.text.play, { RED, LAT } = Port, KEYS = ['ControlLeft', 'KeyC', 'KeyV'];

  // ---- คลุมข้อความทีละตัวตามที่ตาเห็น  บรรทัด = { t ข้อความ, x, y เส้นล่าง, px, f ฟอนต์ }
  let pen = null; const wide = (l, t) => { if (!pen) pen = Q.canvas(4, 4)[1]; pen.font = `700 ${l.px}px ${l.f || U.FONT}`; return pen.measureText(t).width; };
  const stops = (l) => { if (l.cut) return l.cut; const ch = [...l.t]; l.cut = [[0, l.x]]; let n = 0; ch.forEach((q, i) => { n += q.length;
    if (!ch[i + 1] || !Art.joins(ch[i + 1])) l.cut.push([n, l.x + wide(l, l.t.slice(0, n))]); }); return l.cut; };
  const near = (l, x, keen) => { const all = stops(l), snap = (keen || []).find((n) => Math.abs(l.x + wide(l, l.t.slice(0, n)) - x) < 26);
    return snap !== undefined ? snap : all.reduce((a, b) => (Math.abs(b[1] - x) < Math.abs(a[1] - x) ? b : a))[0]; };
  const picked = (st) => { const s = st.sel; return s && s.a !== s.b ? st.kit.lines[s.i].t.slice(Math.min(s.a, s.b), Math.max(s.a, s.b)) : ''; };
  const mark = (c, st) => { const s = st.sel, l = s && st.kit.lines[s.i]; if (!l || s.a === s.b) return; const [a, b] = [Math.min(s.a, s.b),
    Math.max(s.a, s.b)], x = l.x + wide(l, l.t.slice(0, a)), w = wide(l, l.t.slice(a, b)); c.fillStyle = 'rgba(60,150,255,.34)'; B(x - 3, l.y - l.px * 1.15,
      w + 6,
    l.px * 1.6, 5)(c); c.fill(); };
  // จุดเริ่มและจบของข้อความที่ต้องคลุม
  const span = (st, text) => { const all = st.kit.lines, j = all.findIndex((l) => !l.head && l.t.includes(text)),
    i = j < 0 ? all.findIndex((l) => l.t.includes(text)) : j, l = st.kit.lines[i], n = l.t.indexOf(text), x = l.x
    + wide(l, l.t.slice(0, n)); return { i, l, n, x0: x, x1: x + wide(l, text), y: l.y - l.px * 0.35 }; };
  const keen = (st, i) => st.kit.need.filter((f) => st.kit.lines[i].t.includes(f.text)).flatMap((f) => { const n = st.kit.lines[i].t.indexOf(f.text);
    return [n, n + f.text.length]; });
  const line = (st, e) => st.kit.lines.findIndex((l) => Math.abs(e.y - (l.y - l.px * 0.35)) < l.px * 0.82 && e.x > l.x - 30 && e.x < 640);
  const drag = { down: (st, e) => { const i = line(st, e); if (i < 0) return e.x > 200 && e.x < 652 && e.y < 440 ? null : 'miss';
    const a = near(st.kit.lines[i], e.x, keen(st, i)); st.sel = { i, a, b: a }; st.held = st.sel; return null; },
  move: (st, e) => { const h = st.held; if (h) h.b = near(st.kit.lines[h.i], e.x, keen(st, h.i)); return null; },
  up: (st) => { const h = st.held, t = picked(st); st.held = null; if (!h) return null; if (!t) { st.sel = null; S.note(st, 426, 150, T.dragIt); return null; }
    const open = st.kit.need.filter((f, j) => !st.got.includes(j)); if (open.some((f) => f.text === t)) { Hint.hit(); return null; }
    const f = st.kit.lines[h.i], more = open.some((q) => t.includes(q.text)), less = open.some((q) => q.text.includes(t));
    S.note(st, 426, f.y - f.px * 1.4, more ? T.tooMuch : less ? T.tooLittle : T.notText); return 'miss'; } };
  const lack = (c, st) => { if (st.lack && st.t - st.lack < 1.6) Game.duo.cap(c, 'ControlLeft', 640, 420, st.t); };
  // กด Ctrl+C หรือ Ctrl+V  paste(ข้อความ) บอกว่าวางลงช่องไหนได้ไหม
  const press = (st, e, copy, paste) => { if (e.repeat || !/^Key[CV]$/.test(e.code)) return null; if (!e.mod) { S.note(st, 640, 330, TS.withCtrl);
  st.lack = st.t;
    return 'miss'; } if (e.code === 'KeyV') return paste(st.clip); const t = copy(); if (!t) { S.note(st, 411, 456, T.pickFirst); return 'miss'; }
    st.clip = t; st.clipAt = st.t; st.old = false; Hint.hit(); return null; };
  const code = (key) => ({ how: 'key', code: ['ControlLeft', key], x: key === 'KeyC' ? 411 : 871, y: 440, r: 60, hush: true });
  // แผ่นปุ่มลัดสองแผ่น ปุ่มที่ต้องกดตอนนี้เด้งเป็นสีทอง และแผ่นที่คัดลอกไว้ตรงกลาง
  const hotKey = (st) => { const f = st.phase === 'play' && S.lit(st); return f && f.how === 'key' ? f.code[1] : ''; };
  // glow = วาดเฉพาะปุ่มที่กำลังเด้ง ปุ่มที่นิ่งวาดรวมกับฉากหลัง
  const combo = (c, st, glow) => { const hot = hotKey(st), grip = glow && Game.input.keys.has('ControlLeft');
    [['KeyC', T.copy, 411], ['KeyV', T.paste, 871]].filter(([k]) => glow === (hot === k)).forEach(([k,
    t, x]) => S.paste(c, 'combo' + k + (hot === k), 270, 170, (d) => { U.card(d, -109, -58, 218, 116, 'nav', 16); U.text(d, t, 0, -22, 27,
      '#ffe9a0'); const on = hot === k ? 'hot' : 'on'; U.key(d, -93, -12, 92, 60, 'Ctrl', null, on); U.text(d, '+', 10, 28, 32, '#ffe9a0');
    U.key(d, 27, -12, 66, 60, k.slice(-1), null, on); }, x, 520, hot === k && !grip ? S.beat(st) : 1, 0, 0));
    if (grip && hot) Art.hold.ctrl(c, (hot === 'KeyC' ? 411 : 871) - 47, 538, 92, 60); };
  const board = (c, st, fn) => { S.card(c, 'clip3', 542, 462, 206, 116, 'cream', (d) => { P(d, B(70, -12, 66, 26, 9), '#ffcf4a', 4); U.text(d, TS.clip, 103, 38,
    25, RED); }); fn(c); };
  const clipText = (c, st) => board(c, st, () => Bay.fit(c, st.clip, 645, 552, 28, 180, st.old ? Bay.DIM : U.PLUM));
  const PAGE = [214, 128, 424, 300], web = (k) => ({ t: Web.url(k), x: 248, y: 165, px: 26, f: LAT }), title = (k) => ({ t: Web.name(k), x: 240, y: 226, px: 34,
    head: true }), row = (t, i) => ({ t, x: 240, y: 282 + i * 52, px: 29 });
  // หน้าเว็บของเกาะ: กรอบ แถบที่อยู่ และข้อความที่คลุมได้
  const site = (c, st, size) => { S.paste(c, ['bare', ...size].join(), size[2] + 60, size[3] + 60, (d) => { const [, , w, h] = size; d.translate(-w / 2,
    -h / 2);
    P(d, B(-10, -10, w + 20, h + 20, 16), '#a8683c', 9); P(d, B(0, 0, w, h, 10), '#fffdf6', 2); P(d, B(0, 0, w, 56, [10, 10, 0, 0]), '#dfeaf4', 0);
    P(d, B(14, 8, w - 28, 40, 20), '#fff', 0); }, size[0] + size[2] / 2, size[1] + size[3] / 2, 1); st.kit.lines.forEach((l) => U.text(c, l.t, l.x,
    l.y, l.px, l.f ? '#3a6a8a' : l.head ? RED : U.PLUM, 'left', l.f)); };
  const dash = (c, x, y, w, h) => { c.save(); c.setLineDash([10, 8]); c.lineWidth = 4; c.strokeStyle = '#2f7fe0'; B(x, y, w, h, 8)(c); c.stroke();
  c.restore(); };
  const flop = (st) => st.flop && st.t - st.flop.at < 1.6 && st.flop, SIG = (st) => [st.got, st.slot, st.clip, hotKey(st), !!flop(st)];

  // ---- การ์ดเชิญ: คลุมคำเดียว แล้วทั้งบรรทัด แล้วสองบรรทัดกับที่มา  วางแล้วได้ของเก่า แปลว่ายังไม่ได้คัดลอก  สองคน: คนเมาส์คลุม คนแป้นกดปุ่มลัด
  const CARD = [686, 118, 396, 314], FY = (n, j) => (n === 0 ? 240 : n === 1 ? 210 + j * 100 : 184 + j * 76);
  S.invite = (n, rnd, st) => { const k = Web.keys[(st.set * 5 + n * 4) % 12], f = Web.fair[k], see = f.see.join(''), url = { text: Web.url(k), src: true },
    need = n === 0 ? [{ text: f.see[1], pre: T.come, post: T.us }] : n === 1 ? [{ text: st.set % 2 ? see : f.do }, url] : [{ text: st.set % 2 ? f.do : see },
      { text: f.at }, url], lines = [title(k), ...R.shuffle(n < 2 ? [see, f.do, f.hi] : [see, f.do, f.at], rnd).map(row), web(k)];
  return S.one(n, [k, ...need.map((q) => q.text)].join(), { rule: 'invite', site: k, need, lines, n }, 426, 282); };
  const cur = (st) => st.kit.need.findIndex((_, j) => !st.got.includes(j));
  const begin = (st, goal) => { st.sel = st.held = st.flop = null; st.got = []; st.slot = -1; st.clip = T.oldClip; st.old = true; S.goal(st, goal); };
  // คลุม แล้วคัดลอก: จุดที่ต้องทำเพื่อให้ได้ข้อความนี้
  const grab = (st, text, quiet) => { if (picked(st) === text) return code('KeyC'); const s = span(st, text), a = [s.x0 + 2, s.y], b = [s.x1 - 2, s.y];
    return { x: a[0], y: a[1], r: 30, how: 'hold', path: [a, b], word: T.dragOver, side: a[1] < 200 ? 'down' : 'up', secret: quiet }; };
  S.rules.invite = { duo: 'clone', keys: () => KEYS, ...drag, warm: () => KEYS.forEach((k) => Game.duo.cap(Q.canvas(4, 4)[1], k, 0, 0, 0)),
    begin: (st) => begin(st, play.s8z3.goal), wab: () => [1046, 560, 74],
    focus: (st) => { const f = st.kit.need[cur(st)]; return st.clip === f.text ? code('KeyV') : grab(st, f.text, false); },
    key: (st, e) => press(st, e, () => picked(st), (t) => { const j = cur(st), f = st.kit.need[j]; if (t === f.text) { st.got.push(j); st.gotAt = st.t;
    st.sel = null;
      if (cur(st) < 0) return st.targets[0]; Hint.hit(); return null; } st.flop = { j, t, at: st.t }; S.note(st, 884, FY(st.kit.n, j) - 4,
      st.old ? T.oldOne : T.notYet); return 'miss'; }),
    ...Bay.fixed(SIG, (c, st) => { const k = st.kit, end = st.phase !== 'play', bad = flop(st), now = cur(st); site(c, st, PAGE);
      S.card(c, 'invite' + end, ...CARD, end ? 'go' : 'cream', (d) => U.text(d, T.card, 198, 46, 32, '#2f7a9a'));
      k.need.forEach((f, j) => { const y = FY(k.n, j), done = st.got.includes(j), x = f.pre ? 770 : f.src ? 838 : 706, w = f.pre ? 200 : f.src ? 226 : 356,
        cx = x + w / 2, on = bad && bad.j === j; if (f.pre) { U.text(c, f.pre, 758, y + 38, 30, U.PLUM, 'right'); U.text(c, f.post, 984, y + 38, 30, U.PLUM,
          'left'); }
      if (f.src) U.text(c, T.from, 706, y + 37, 27, RED, 'left'); if (!done) { c.fillStyle = j === now ? '#fff' : 'rgba(255,255,255,.5)'; B(x, y, w, 54, 8)(c);
        c.fill(); if (j === now) dash(c, x, y, w, 54); } Bay.fit(c, on ? bad.t : f.text, cx, y + 38, 30, w - 16, on ? '#d9493d'
          : done ? U.PLUM : 'rgba(107,47,60,.32)', 'center'); });
      if (!k.need.some((f) => f.src)) U.text(c, `${T.from} ${Web.url(k.site)}`, 884, 404, 27, RED); combo(c, st, false); clipText(c, st); }, (c,
        st) => { mark(c, st); combo(c, st, true); }), front: lack };

  // ---- ตามใบสั่ง: การ์ดมีช่องว่าง หาบรรทัดที่ตอบช่องนั้นในหน้าเว็บ คลุม คัดลอก คลิกช่อง แล้ววาง  สองคน: คนเมาส์คลุมและคลิกช่อง คนแป้นกดปุ่มลัด
  const SY = (j) => 182 + j * 64, SX = [826, 240];
  S.fill = (n, rnd, st) => { const k = Web.keys[(st.set * 5 + n * 4 + 2) % 12], f = Web.fair[k], all = [['where', Web.name(k)], ['do', f.do], ['at', f.at],
    ['from', Web.url(k)]].map(([id, text]) => ({ id, text })), hole = R.shuffle([0, 1, 2, 3], rnd).slice(0, C.zones[st.id].blanks[n]),
    lines = [title(k), ...R.shuffle([f.do, f.at, f.hi], rnd).map(row), web(k)];
  return S.one(n, [k, ...hole].join(), { rule: 'fill', site: k, need: all, lines, hole, n }, 426, 282); };
  const slotAt = (e) => [0, 1, 2, 3].findIndex((j) => S.near(e, SX[0] + SX[1] / 2, SY(j) + 26, SX[1], 52));
  S.rules.fill = { ...S.rules.invite, begin: (st) => { begin(st, play.s8z3.order); st.got = [0, 1, 2, 3].filter((j) => !st.kit.hole.includes(j)); },
    focus: (st) => { const all = st.kit.need, open = (j) => !st.got.includes(j), byClip = all.findIndex((f, j) => open(j) && f.text === st.clip),
      t = picked(st),
      byPick = all.findIndex((f, j) => open(j) && f.text === t), j = byPick >= 0 && t !== st.clip ? byPick : byClip >= 0 ? byClip : cur(st), quiet = st.n > 0;
    if (st.clip !== all[j].text) return grab(st, all[j].text, quiet); return st.slot === j ? code('KeyV') : { x: SX[0] + 60, y: SY(j) + 26, r: 60, word: T.slot,
      secret: quiet, side: 'left' }; },
    down: (st, e) => { const j = slotAt(e); if (j < 0) return drag.down(st, e); if (st.got.includes(j)) return null; st.slot = j; Hint.busy(); return null; },
    key: (st, e) => press(st, e, () => picked(st), (t) => { const j = st.slot; if (j < 0) { S.note(st, 884, 176, T.slotFirst); return 'miss'; }
      if (t === st.kit.need[j].text) { st.got.push(j); st.slot = -1; st.sel = null; if (cur(st) < 0) return st.targets[0]; Hint.hit(); return null; }
      st.flop = { j, t, at: st.t }; S.note(st, 884, SY(j) - 2, st.old ? T.oldOne : T.slotAsk[st.kit.need[j].id]); return 'miss'; }),
    ...Bay.fixed(SIG, (c, st) => { const k = st.kit, end = st.phase !== 'play', bad = flop(st); site(c, st, PAGE); S.card(c, 'fill' + end, ...CARD, end ? 'go'
      : 'cream', (d) => { U.text(d, T.card, 198, 42, 31, '#2f7a9a'); k.need.forEach((q, j) => U.text(d, T.slots[q.id], 16, SY(j) - 118 + 36, 26, RED,
        'left')); });
    k.need.forEach((q, j) => { const y = SY(j), done = st.got.includes(j), on = bad && bad.j === j; c.fillStyle = done ? 'rgba(255,255,255,.55)' : '#fff';
      B(SX[0], y, SX[1], 52, 8)(c); c.fill(); if (!done) { if (st.slot === j) { S.ring(c, SX[0] + SX[1] / 2, y + 26, SX[1] + 4, 56, '#2f7fe0');
        } else dash(c, SX[0], y, SX[1], 52); }
      if (done || on) Bay.fit(c, on ? bad.t : q.text, SX[0] + 12, y + 36, 28, SX[1] - 20, on ? '#d9493d' : U.PLUM, 'left'); });
    combo(c, st, false); clipText(c, st); }, (c, st) => { mark(c, st); combo(c, st, true);
      if (st.phase === 'play' && st.slot >= 0 && !flop(st)) Port.caret(c, st, SX[0] + 12, SY(st.slot) + 8, 36); }), front: lack };

  // ---- คิดเอง: คลิกเลือกข้อความหรือรูป คัดลอก วางลงการ์ด เลือกลาย แล้วส่ง เพื่อนนั่งเรือมาตามการ์ด  สองคน: คนเมาส์เลือก คนแป้นคัดลอก วาง เลือกลาย
  // st.pick = { p รูป หรือ t ข้อความ } st.put = ของในการ์ด st.look = ลายที่ st.guests = เพื่อนที่มาแล้วทั้งรอบ
  const BIG = [214, 128, 424, 320], PX = (i) => 280 + i * 98, PY = 392, TO = [690, 118, 390, 340], LOOK = [790, 516], SEND = [1005, 516],
    PAINT = [['#ff9ab8', '#fff3f7'], ['#7cc8e8', '#eafaff'], ['#ffc04a', '#fff6d8'], ['#8fd08a', '#effae8'], ['#b9a4f0', '#f6f0ff'], ['#ff8a5a', '#fff0e6']],
    COME = ['แมว', 'หมา', 'ลิง', 'ช้าง', 'วัว', 'ไก่', 'ปลา', 'หนอน', 'ยาย', 'ตา'];
  S.craft = (n, rnd, st) => { const k = Web.keys[(st.set * 5 + n * 4 + 1) % 12], f = Web.fair[k], own = Web.sites[k].w,
    pool = [...new Set([...(Art.stories.includes(own) ? [own] : []), ...Web.sites[k].pages.flatMap((p) => Web.kinds[p][2])])], pics = pool.slice(0, 4),
    lines = [...[f.hi, f.do, f.see.join('')].map((t, i) => ({ t, x: 240, y: 224 + i * 48, px: 29 })), web(k)];
  return S.one(n, k + st.set, { rule: 'craft', site: k, need: [], lines, pics, n }, 426, 300); };
  const frame = (c, i) => S.paste(c, 'look' + i, 450, 400, (d) => { const [a, b] = PAINT[i]; P(d, B(-195, -170, 390, 340, 18), a, 9); d.fillStyle = b;
    d.strokeStyle = b; d.lineWidth = 5; for (let j = 0; j < 12; j++) for (const y of [-157, 157]) { const x = -173 + j * 31.5; d.beginPath();
      if (i % 3 === 0) d.arc(x, y, 5, 0, 7); else if (i % 3 === 1) { d.moveTo(x - 9, y); d.quadraticCurveTo(x, y - 12, x + 9, y); } else { d.moveTo(x - 6,
        y + 6);
        d.lineTo(x + 6, y - 6); } if (i % 3) d.stroke(); else d.fill(); } P(d, B(-175, -144, 350, 288, 12), '#fffaf0', 2); }, TO[0] + 195, TO[1] + 170, 1);
  const has = (st, q) => st.put.some((o) => o[q]), ready = (st) => has(st, 'p') && has(st, 't'), look = (st, d) => { st.look = (st.look + d + 6) % 6;
  Hint.busy();
    return null; }, same = (a, b) => !!a && !!b && a.p === b.p && a.t === b.t;
  const guest = (st) => (st.put.find((o) => COME.includes(o.p)) || { p: COME[(st.set * 3 + st.n * 4) % 10] }).p;
  // แผ่นปุ่มลัดเล็ก glow = วาดเฉพาะปุ่มที่กำลังเด้ง
  const mini = (c, st, glow) => { const now = hotKey(st); [['KeyC', T.copy, 262], ['KeyV', T.paste, 497]].forEach(([q, t, x]) => { const hot = now === q;
    if (hot !== glow) return; S.paste(c, 'mini' + q + hot, 280, 110, (d) => { U.card(d, -112, -30, 224, 60, 'nav', 14); U.text(d, t, -98, 9, 25, '#ffe9a0',
      'left'); U.key(d, -8, -22, 62, 44, 'Ctrl', null, hot ? 'hot' : 'on'); U.key(d, 60, -22, 42, 44, q.slice(-1), null, hot ? 'hot' : 'on'); }, x + 60, 506,
        hot ? S.beat(st) : 1, 0, 0); }); };
  // เรือของเพื่อน: ลำที่จอดแล้ว (st.docked ลำแรก) วาดรวมกับฉากหลัง
  const landed = (st) => (st.docked = st.guests.filter((g) => st.t - g.at > 1.7).length), boats = (c, st, still) => st.guests.forEach((g, i) => {
    if (still !== i < st.docked) return; const u = Scene.lite ? 1 : Port.ease((st.t - g.at) / 1.6), x = -60 + u * (330 + i * 190);
    S.pic(c, g.w, x - 12, 566, 54); S.pic(c, 'เรือ', x, 606, 104); });
  S.rules.craft = { duo: 'craft', keys: () => [...KEYS, 'ArrowLeft', 'ArrowRight'],
    warm: (c, kit) => { PAINT.forEach((_, i) => frame(c, i)); kit.pics.forEach((w) => S.pic(c, w, 0, 0, 80)); Bay.ship(c, 0, 0, 1); },
    begin: (st) => { begin(st, play.s8z3.make); st.pick = st.clip = null; st.old = false; st.put = []; st.look = (st.set + st.n) % 6;
    st.guests = st.guests || []; },
    wab: () => [1050, 604, 66],
    focus: (st) => { const k = st.kit, q = !has(st, 'p') ? { p: k.pics[0] } : !has(st, 't') ? { t: k.lines[1].t } : null; if (!q) return { x: SEND[0],
      y: SEND[1],
      r: 76, word: T.send, side: 'up' }; if (same(st.clip, q)) return { ...code('KeyV'), both: true }; if (same(st.pick, q)) return { ...code('KeyC'),
        both: true };
      return q.p ? { x: PX(0), y: PY, r: 46, word: T.pickPic, side: 'right' } : { x: 300, y: k.lines[1].y - 10, r: 40, word: T.pickText, side: 'right' }; },
    down: (st, e) => { const k = st.kit, i = k.pics.findIndex((_, j) => S.near(e, PX(j), PY, 86, 96)), j = k.lines.slice(0, 3).findIndex((l) => S.near(e, 426,
      l.y - 10, 400, 42)); if (i >= 0 || j >= 0) { st.pick = i >= 0 ? { p: k.pics[i] } : { t: k.lines[j].t }; Hint.hit(); return null; }
    if (S.near(e, ...LOOK, 240, 62)) { if (two()) { S.note(st, ...LOOK, T.mateLook); return null; } return look(st, e.x < LOOK[0] ? -1 : 1); }
    if (S.near(e, ...SEND, 156, 62)) { if (!ready(st)) { S.note(st, 960, 490, T.needBoth); return 'miss'; } st.guests = [...st.guests, { w: guest(st),
      at: st.t }];
      return st.targets[0]; } return null; },
    key: (st, e) => { const d = !e.repeat && S.dir(e.code); if (d) return look(st, d); if (e.code === 'KeyZ' && e.mod &&
      !e.repeat) { st.put = st.put.slice(0, -1);
      return null; } return press(st, e, () => st.pick, (o) => { if (!o) { S.note(st, 411, 456, T.copyFirst); return 'miss'; } const q = o.p ? 'p' : 't',
        list = st.put.filter((x) => x[q]); if (list.some((x) => same(x, o))) { S.note(st, 885, 200, T.hasIt); return null; }
        if (list.length > (o.p ? 2 : 1)) st.put = st.put.filter((x) => x !== list[0]); st.put = [...st.put, o]; Hint.hit(); return null; }); },
    ...Bay.fixed((st) => [st.pick && (st.pick.p || st.pick.t), st.look, st.put.map((o) => o.p || o.t), hotKey(st), landed(st)], (c, st) => {
      const k = st.kit, end = st.phase !== 'play', pk = st.pick; site(c, st, BIG); k.pics.forEach((w, i) => { const on = pk && pk.p === w; S.paste(c,
        'cp' + w + on,
        120, 130, (d) => { P(d, B(-43, -48, 86, 96, 10), on ? '#a8d0ff' : '#f2ece2', 3); S.pic(d, w, 0, 0, 72); }, PX(i), PY, 1, 0, 0); });
      frame(c, st.look); const pics = st.put.filter((o) => o.p), text = st.put.filter((o) => o.t); U.text(c, T.join, 885, 192, 31, '#2f7a9a');
      if (!pics.length) dash(c, 835, 212, 100, 92); if (!text.length) dash(c, 755, 322, 260, 44); pics.forEach((o, i) => S.pic(c, o.p,
        885 + (i - (pics.length - 1)
        / 2) * 104, 256, 88)); text.forEach((o, i) => Bay.fit(c, o.t, 885, (text.length > 1 ? 342 : 356) + i * 36, 29, 320));
      U.text(c, `${T.from} ${Web.url(k.site)}`, 885, 414, 25, RED); if (!end) { S.paste(c, 'lookbtn', 290, 110, (d) => { U.card(d, -120, -31, 240, 62, 'nav',
        14);
        [-1, 1].forEach((s) => { V.poly([[s * 106, 0], [s * 86, -13], [s * 86, 13]])(d); d.fillStyle = '#ffe9a0'; d.fill(); }); U.text(d, T.change, 0, 10, 27,
          '#fff6dc'); }, ...LOOK, 1, 0, 0); if (!ready(st)) S.btn(c, st, T.send, ...SEND, 150, 'go', false); mini(c, st, false); }
      boats(c, st, true);
    }, (c, st) => { const k = st.kit, pk = st.pick, li = pk && pk.t ? k.lines.findIndex((l) => l.t === pk.t) : -1; st.sel = li < 0 ? null : { i: li, a: 0,
      b: pk.t.length }; mark(c, st); boats(c, st, false); if (st.phase === 'play') { if (ready(st)) S.btn(c, st, T.send, ...SEND, 150, 'go', true);
        mini(c, st, true); } }), front: lack };
})();
