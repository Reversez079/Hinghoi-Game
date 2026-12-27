// กติกาด่าน 8 โซนบัตรขึ้นเรือ (s8z1): pass รหัสไม่บอกใคร  guard เป็นคนตรวจ ปิดข้อที่ขอเกิน  pins จำรหัสรูปภาพ
// ช่องของกติกาดูหัวไฟล์ js/store.js  ของที่ใช้ร่วมทั้งด่านอยู่ใน S.bay  รหัสทุกตัวเกมให้ ห้ามให้เด็กพิมพ์รหัสจริง
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Port = S.port, T = Game.text.bay, C = Game.config, D = Art.paperProps, V = Art.view,
    U = Art.board, Q = Art.paper, Hint = Game.hint, Scene = Game.scene, R = Game.rounds, Ty = Game.typing, P = V.piece, B = V.box2, O = V.disc,
    two = () => Game.players.two(), play = Game.text.play, { RED, LAT } = Port, Bay = (S.bay = {}), GREEN = '#2f8a5c';
  Bay.RED = RED; Bay.GREEN = GREEN; Bay.DIM = 'rgba(107,47,60,.45)';

  // ---- ของที่ใช้ร่วมทั้งด่าน
  Bay.cross = (c, x, y, s, k, w) => { Q.line(c, [[x - s, y - s], [x + s, y + s]], w || 5, k || U.PLUM);
    Q.line(c, [[x + s, y - s], [x - s, y + s]], w || 5, k || U.PLUM); };
  Bay.fit = (d, t, x, y, px, most, col, al) => { const w = U.width(d, t, px), k = Math.min(1, most / w); d.save(); d.translate(x, y); d.scale(k, 1);
    U.text(d, t, 0, 0, px, col, al); d.restore(); };
  const parrot = (c, x, y, s) => S.paste(c, 'parrot', 170, 210, (d) => { d.translate(0, 60); D.parrot(d); }, x, y, s);
  const ship = (c, x, y, s) => S.paste(c, 'ship', 470, 440, (d) => { d.translate(0, 190); D.ship(d); }, x, y, s);
  Bay.ship = ship;
  // นกบินเข้ามาถาม  ปุ่มตอบสองปุ่มสีเดียวกันและสลับข้างได้ เด็กต้องอ่านก่อนกด
  Bay.bird = (c, st, x, y, word, at, k) => { const u = Scene.lite ? 1 : Port.ease((st.t - at) / 0.6), bob = Scene.lite ? 0 : Math.sin(st.t * 4) * 5;
    parrot(c, x + (1 - u) * 260, y - (1 - u) * 120 + bob, k || 1.05); if (u < 0.9) return; const w = U.width(c, word, 28) + 50, r = x - 64;
    S.card(c, 'bird' + word, r - w, y - 116, w, 66, 'cream', (d) => { U.text(d, word, w / 2, 43, 28); });
    c.fillStyle = '#ffe2b4'; V.poly([[r - 40, y - 54], [r - 12, y - 54], [r + 4, y - 26]])(c); c.fill(); };
  Bay.reply = (c, st, spots, flip) => { const f = S.lit(st); [T.no, T.tell].forEach((t, i) => { const [x, y] = spots[flip ? 1 - i : i];
    S.btn(c, st, t, x, y, 170, 'cream', !i && !!f && f.word === T.no); }); };
  // คลิกตอบนก: no = ไม่บอก tell = บอก
  Bay.said = (e, spots, flip, w) => { const i = spots.findIndex(([x, y]) => S.near(e, x, y, w || 170, 64)); return i < 0 ? '' : (flip ? 1 - i : i) ?
    'tell' : 'no'; };
  const no = (spots, flip) => ({ x: spots[flip ? 1 : 0][0], y: spots[flip ? 1 : 0][1] });
  Bay.no = no;
  const dots = (c, n, all, x, y, gap) => { for (let i = 0; i < all; i++) { O(x + i * gap, y, i < n ? 9 : 5)(c); c.fillStyle = i < n ? U.PLUM
    : 'rgba(107,47,60,.25)'; c.fill(); } };
  Bay.dots = dots;

  // ของนิ่งวาดรวมกับฉากหลังครั้งเดียว วาดใหม่เมื่อ sig เปลี่ยน (เครื่องช้า)  paint(c, st) ของนิ่ง  over(c, st) ของที่ขยับหรือกะพริบ วาดทุกเฟรม
  // moves(st) = จริง ช่วงที่ของนิ่งกำลังเลื่อน ให้วาดทุกเฟรมแทน
  Bay.fixed = (sig, paint, over, moves) => { const go = (st) => !!moves && !!moves(st) && !Scene.lite; return {
    sig: (st) => [go(st), ...sig(st)], still: (c, st) => { if (!go(st)) paint(c, st); },
    draw: (c, st) => { if (go(st)) paint(c, st); if (over) over(c, st); } }; };

  // ---- บัตรขึ้นเรือ: พิมพ์รหัสที่หนวดให้ นกมาถาม กดไม่บอก ถึงเกาะแล้วออกจากระบบก่อนลงเรือ  สองคน: คนแป้นพิมพ์รหัส คนเมาส์ตอบนก
  // st.mode = type ask lost (เผลอบอก นกขึ้นเรือแทน) sail off  st.ci = หนวดเปลี่ยนรหัสให้กี่ครั้งแล้ว
  const WORDS = ['cat', 'sun', 'fish', 'star', 'moon', 'frog', 'bird', 'cake', 'tree', 'boat', 'rain', 'leaf'], ANS = [[560, 536], [768, 536]],
    BIRD = [1000, 470], OUT = [[538, 392], [790, 392]], TK = [462, 122, 404, 204];
  S.pass = (n, rnd, st) => { const word = WORDS[(st.set * 5 + n * 4) % 12], no0 = (st.set + n * 3) % 8, pool = T.asks[n], i = st.set % 3,
    asks = pool.map((list, j) => list[(i + j) % list.length]);
  return S.one(n, [word, no0, ...asks].join(), { rule: 'pass', word, num: no0, asks, flip: (st.set + n) % 2, n }, 640, 300); };
  const code = (st) => st.kit.word + (2 + ((st.kit.num + st.ci) % 8)), full = (st) => st.w.i >= st.w.ch.length;
  const mode = (st, m, goal) => { st.mode = m; st.turnAt = st.t; if (goal) S.goal(st, goal); };
  const fresh = (st, goal) => { st.qi = 0; st.w = Ty.word(code(st)); mode(st, 'type', goal); };
  S.rules.pass = { duo: 'code', keys: () => [],
    warm: (c, kit) => { Port.warm(c); parrot(c, 0, 0, 1); ship(c, 0, 0, 1); Port.isle(c, 'coco', 0, 0, 1); void kit; },
    begin: (st) => { st.ci = 0; fresh(st, play.s8z1.goal); }, wab: (st) => (st.mode === 'type' ? [226, 392, 74] : null),
    focus: (st) => { const k = st.kit; if (st.mode === 'lost' || st.mode === 'sail') return null;
      if (st.mode === 'type') return { how: 'key', x: 640, y: 420, r: 60, bot: full(st) ? Port.enter : Port.tap(st.w.ch[st.w.i]) };
      return { ...no(st.mode === 'ask' ? ANS : OUT, k.flip), r: 44, word: st.mode === 'ask' ? T.no : T.logout, secret: k.n > 0, side: 'down' }; },
    down: (st, e) => { const k = st.kit, m = st.mode; if (m === 'ask') { const r = Bay.said(e, ANS, k.flip); if (!r) return 'miss';
      if (r === 'tell') { mode(st, 'lost', T.lost); return 'miss'; } Hint.hit(); st.qi++; if (st.qi < k.asks.length) { st.turnAt = st.t; return null; }
      mode(st, 'sail', T.sailing); return null; }
    if (m !== 'off') return null; const r = Bay.said(e, OUT, k.flip, 236); if (r === 'no') return st.targets[0]; if (r) S.note(st, ...OUT[k.flip ? 0 : 1],
      T.outFirst); return 'miss'; },
    key: (st, e) => { if (e.repeat || st.mode !== 'type') return null; if (full(st)) { if (/Enter$/.test(e.code)) { Hint.hit(); mode(st, 'ask', T.birdGoal); }
      return null; } return S.typing(st, e, [TK[0] + 130, 230, 250, 60]); },
    tick: (st) => { if (st.mode === 'lost' && st.t - st.turnAt > 3) { st.ci++; Hint.busy(); fresh(st, T.newCode); }
      if (st.mode === 'sail' && st.t - st.turnAt > 1.7) mode(st, 'off', T.outGoal); return []; },
    ...Bay.fixed((st) => [st.mode, st.ci], (c, st) => { S.paste(c, 'booth', 310, 330, (d) => { d.translate(0, 140); D.booth(d); }, 300, 412, 0.96);
      S.paste(c, 'barrel', 110, 120, (d) => { d.translate(0, 40); D.barrel(d); }, BIRD[0] + 6, 576, 1.35);
      const m = st.mode, end = st.phase !== 'play', gone = m === 'lost', at = st.t - st.turnAt,
        go = Scene.lite ? 1 : Port.ease(at / 1.6), there = m === 'off' || end, type = m === 'type';
      // เรือ: รออยู่ข้างหลัง นกขึ้นไปแทนถ้าเผลอบอก ผ่านแล้วแล่นไปเกาะ
      if (there || m === 'sail') Port.isle(c, 'coco', 1000 + (m === 'sail' ? (1 - go) * 320 : 0), 356, 0.62);
      ship(c, there ? 800 : m === 'sail' ? 960 - go * 160 : gone ? 960 + go * 60 : 960, 260, 0.62); if (gone) parrot(c, 960 + go * 60, 236, 0.6);
      S.card(c, 'secret' + (type ? code(st) : ''), 200, 122, 236, 150, 'cream', (d) => { U.text(d, T.yours, 118, 42, 27, RED);
        if (type) U.text(d, code(st), 118, 96, 44, U.PLUM, 'center', LAT); else P(d, B(26, 58, 184, 48, 10), '#c98a52', 3);
        U.text(d, T.hush, 118, 134, 26, RED); });
      const [x, y, w, h] = TK, inside = !type && !end && !gone; S.card(c, 'pass' + inside + end, x, y, w, h, 'cream', (d) => { U.text(d, end ?
        T.outDone : T.ticket, 24, 42, 30,
        end ? GREEN : RED, 'left'); [66, 130].forEach((q) => P(d, B(130, q, 250, 54, 10), '#fff', 2)); U.text(d, T.user, 24, 104, 28, U.PLUM, 'left');
        U.text(d, T.code, 24, 168, 28, U.PLUM, 'left'); if (!end) U.text(d, 'firefly', 148, 103, 30, U.PLUM, 'left', LAT);
        if (inside) { U.text(d, T.inside, 380, 42, 27, GREEN, 'right'); } });
    }, (c, st) => { const k = st.kit, m = st.mode, end = st.phase !== 'play', gone = m === 'lost', type = m === 'type', [x, y] = TK;
      if (!end) dots(c, st.w.i, st.w.ch.length, x + 156, y + 157, 26); if (type && !full(st)) Port.caret(c, st, x + 140 + st.w.i * 26, y + 138, 38);
      if (m === 'ask') { Bay.bird(c, st, ...BIRD, k.asks[st.qi], st.turnAt); Bay.reply(c, st, ANS, k.flip); }
      if (gone) S.say(c, T.birdTook, 640, 480, 30); if (m === 'off' && !end) { const f = S.lit(st); [T.logout, T.landing].forEach((t, i) =>
        S.btn(c, st, t, ...OUT[k.flip ? 1 - i : i], 236, 'cream', !i && !!f)); } if (end) S.say(c, T.safe, 640, 480, 30); },
    (st) => /lost|sail/.test(st.mode)),
    front: (c, st) => Port.board(c, st, st.mode === 'type', st.w, full(st), false) };

  // ---- ตามใบสั่ง เป็นคนตรวจ: พิมพ์รหัสเปิดเครื่อง ดูว่าเรือลำนี้ขออะไร ปิดข้อที่เป็นความลับ แล้วให้ผ่าน  สองคน: คนแป้นเปิดเครื่อง
  // st.shut = ข้อที่ปิดแล้ว  บางลำขอพอดี ไม่ต้องปิดอะไร
  const SHORT = ['cat', 'sun', 'dog', 'cow', 'hen', 'egg', 'car', 'bus', 'ant', 'pig', 'fox', 'bee'];
  const RY = (i) => 186 + i * 74, PASS = [722, 450], WHO = ['ลิง', 'แมว', 'หมา', 'ยาย', 'ตา', 'วัว'],
    WARE = ['ขนม', 'ว่าว', 'กล้วย', 'ปลา', 'ดอกไม้', 'ไข่', 'รถ', 'ดาว'];
  S.guard = (n, rnd, st) => { const bad = [1, 2, 0, 2][n ? (n + st.set) % 4 : 0], odd = R.shuffle(T.secret, rnd).slice(0, bad).map((v) => v[n > 1 ? 1 : 0]),
    fine = R.shuffle(T.okay, rnd).slice(0, 3 - bad), rows = R.shuffle([...odd, ...fine], rnd), who = WHO[(st.set + n) % 6],
    ware = WARE[(st.set * 3 + n * 2) % 8];
  return S.one(n, [who, ware, ...rows].join(), { rule: 'guard', rows, odd, who, ware, word: SHORT[(st.set * 5 + n) % 12], n }, 722, 300); };
  const slip = (c) => S.slip(c, 'rules', 200, 136, 282, 304, T.sheet, (d) => { Port.tick(d, 34, 58, 1); U.text(d, T.okTell, 58, 68, 28, GREEN, 'left');
    U.text(d, T.okList, 24, 106, 27, U.PLUM, 'left'); Bay.cross(d, 34, 150, 9, RED); U.text(d, T.keep, 58, 160, 28, RED, 'left');
    T.secret.forEach((v, i) => U.text(d, v[0], 24, 200 + i * 40, 27, U.PLUM, 'left')); });
  S.rules.guard = { duo: 'machine', keys: () => [], warm: (c, kit) => { Port.warm(c); ship(c, 0, 0, 1); S.pic(c, kit.who, 0, 0, 90); },
    begin: (st) => { st.mode = 'type'; st.shut = []; st.w = Ty.word(st.kit.word); S.goal(st, T.openGoal(st.kit.word)); },
    wab: (st) => (st.mode === 'type' ? [990, 330, 74] : null),
    focus: (st) => { const k = st.kit; if (st.mode === 'type') return { how: 'key', x: 722, y: 420, r: 60, bot: full(st) ? Port.enter
      : Port.tap(st.w.ch[st.w.i]) }; const i = k.rows.findIndex((r, j) => k.odd.includes(r) !== st.shut.includes(j)), open = i >= 0 && !st.shut.includes(i);
      return i < 0 ? { x: PASS[0], y: PASS[1], r: 90, word: T.letGo, secret: k.n > 0 } : { x: 620, y: RY(i) + 31, r: 70, word: open ? T.cover : T.okTell,
        secret: k.n > 0 }; },
    down: (st, e) => { const k = st.kit; if (st.mode === 'type') return null; const i = k.rows.findIndex((_, j) => S.near(e, 722, RY(j) + 31, 356, 60));
      if (i >= 0) { if (st.shut.includes(i)) st.shut = st.shut.filter((q) => q !== i); else { st.shut = [...st.shut, i]; st.shutAt = st.t;
        if (k.odd.includes(k.rows[i])) Hint.hit(); } return null; }
      if (!S.near(e, ...PASS, 180, 64)) return 'miss'; const j = k.rows.findIndex((r, q) => k.odd.includes(r) !== st.shut.includes(q));
      if (j < 0) return st.targets[0]; S.note(st, 722, RY(j) + 4, st.shut.includes(j) ? T.canTell : T.isSecret); return 'miss'; },
    key: (st, e) => { if (e.repeat || st.mode !== 'type') return null; if (full(st)) { if (/Enter$/.test(e.code)) { st.mode = 'look'; st.turnAt = st.t;
      Hint.hit(); S.goal(st, play.s8z1.order); } return null; } return S.typing(st, e, [612, 270, 220, 60]); },
    ...Bay.fixed((st) => [st.mode, st.shut], (c, st) => { slip(c); const k = st.kit, end = st.phase !== 'play', go = end && !Scene.lite ?
      Port.ease((st.t - st.targets[0].at) / 2) : 0;
      ship(c, 1010 + go * 300, 300, 0.6); if (k.ware !== 'รถ') S.pic(c, k.ware, 1050 + go * 300, 268, 56); else S.pic(c, 'รถ', 1046 + go * 300, 272, 52);
      S.pic(c, k.who, 986 + go * 300, 262, 84); if (st.mode === 'type') { S.card(c, 'shut' + k.word, 522, 118, 400, 296, 'nav', (d) => { U.text(d, T.machine,
        200, 48, 31, '#ffe9a0'); U.text(d, T.typeThis, 200, 96, 27, '#fff6dc'); U.text(d, k.word, 200, 152, 52, '#ffe07a', 'center', LAT); P(d, B(90, 184,
        220, 66, 12), '#fff', 3); }); return; }
      S.card(c, 'ask' + k.ware, 522, 118, 400, 380, 'cream', (d) => U.text(d, T.wants(k.ware), 200, 46, 31, RED));
      k.rows.forEach((t, i) => { const on = st.shut.includes(i); S.paste(c, 'row' + t + on, 390, 90, (d) => { P(d, B(-178, -31, 356, 62, 12),
        on ? '#7a4a5c' : '#fff', 3); U.text(d, t, -154, 11, 30, on ? 'rgba(255,240,220,.45)' : U.PLUM, 'left'); if (on) { d.save(); d.translate(112, 0);
          d.rotate(-0.1); P(d, B(-54, -23, 108, 46, 10), '#e8604a', 4); U.text(d, T.stamp, 0, 10, 28, '#fff8e6'); d.restore(); } }, 722, RY(i) + 31, 1, 0,
            0); });
      if (end) S.say(c, k.odd.length ? T.safe : T.polite, 722, 540, 29);
    }, (c, st) => { if (st.phase !== 'play') return; if (st.mode === 'type') { dots(c, st.w.i, st.kit.word.length, 676, 335, 46); return; }
      const f = S.lit(st); S.btn(c, st, T.letGo, ...PASS, 172, 'go', !!f && f.word === T.letGo); }, (st) => st.phase !== 'play'),
    front: (c, st) => Port.board(c, st, st.mode === 'type', st.w, full(st), false) };

  // ---- จำรหัสรูปภาพ: ดูรหัสแล้วพลิก ใส่เองทีละรูป รูปที่ใส่แล้วกลายเป็นจุด ลืมก็กดดูอีกที ระหว่างทางนกแวะมาถาม
  // st.got = ใส่ไปกี่รูป st.look = ยังเปิดให้ดูอีกกี่วินาที  สองคน: ผลัดกันคนละรูป คนเมาส์รูปที่ 1 3 5 คนแป้นกดเลขรูปที่ 2 4
  const PICS = ['แมว', 'ดาว', 'ปลา', 'รถ', 'บ้าน', 'ไข่', 'ว่าว', 'เรือ', 'กล้วย', 'ขนม', 'ดอกไม้', 'ไก่'], PAD = (i) => [398 + (i % 3) * 164,
    376 + (i > 2) * 124], EYE = [718, 152], NAY = [[930, 456], [930, 534]], digits = [1, 2, 3, 4, 5, 6].map((i) => 'Digit' + i);
  const deal = (rnd, pad, len) => { const out = []; while (out.length < len) { const w = pad[Math.floor(rnd() * 6)];
  if (!out.slice(-2).includes(w)) out.push(w);
    } return out; };
  S.pins = (n, rnd, st) => { const cfg = C.zones[st.id], len = Math.min(5, cfg.memo[n] + (n ? R.level(st.id) : 0)), pad = R.shuffle(PICS, rnd).slice(0, 6),
    seq = deal(rnd, pad, len); return S.one(n, seq.join(), { rule: 'pins', pad, seq, more: [deal(rnd, pad, len), deal(rnd, pad, len)],
      ask: T.asks[n % 3][0][(st.set + n) % 3],
      flip: (st.set + n) % 2, visit: 1 + ((st.set + n) % 2), n }, 562, 236); };
  const want = (st) => st.seq[st.got], mine = (st) => two() && st.got % 2 === 1, show = (st) => { st.look = C.zones[st.id].look[R.level(st.id)];
  st.seen = -9; };
  const put = (st, i) => { const w = st.kit.pad[i]; if (!w) return null; st.look = 0; if (w !== want(st)) { S.note(st, PAD(i)[0], PAD(i)[1] - 40, T.notPic);
    return 'miss'; } st.got++; st.seen = st.t; Hint.hit(); if (st.got === st.seq.length) return st.targets[0];
    if (st.got === st.kit.visit && !st.asked) { st.ask0 = st.t; st.asked = true; S.goal(st, T.birdGoal); } return null; };
  S.rules.pins = { duo: 'pins', keys: () => digits,
    warm: (c, kit) => { parrot(c, 0, 0, 1); kit.pad.forEach((w) => S.pic(c, w, 0, 0, 74)); },
    begin: (st) => { st.seq = st.kit.seq; st.got = st.stole = 0; st.ask0 = null; st.asked = false; show(st); S.goal(st, play.s8z1.memo); },
    wab: (st) => (mine(st) ? [250, 380, 74] : null),
    focus: (st) => { const k = st.kit, i = k.pad.indexOf(want(st)), [x, y] = PAD(i); if (st.look > 0) return null;
      if (st.ask0 !== null) return { ...no(NAY, k.flip), r: 86, word: T.no, secret: k.n > 0, side: 'left' };
      return mine(st) ? { how: 'key', code: [digits[i]], x, y: y - 20, r: 60, secret: true, both: true } : { x, y, r: 60, word: T.thisPic, secret: true }; },
    down: (st, e) => { const k = st.kit; if (st.ask0 !== null) { const r = Bay.said(e, NAY, k.flip); if (!r) return 'miss'; st.ask0 = null;
      S.goal(st, play.s8z1.memo); if (r === 'no') { Hint.hit(); return null; } st.seq = k.more[st.stole++ % 2]; st.got = 0; show(st);
      S.goal(st, T.newPins); return 'miss'; }
    if (S.near(e, ...EYE, 140, 56)) { if (!(st.look > 0)) show(st); return null; } const i = k.pad.findIndex((_, j) => S.near(e, ...PAD(j), 146, 106));
    if (i < 0) return 'miss'; if (mine(st)) { S.note(st, PAD(i)[0], PAD(i)[1] - 40, T.mateKey); return null; } return put(st, i); },
    key: (st, e) => { const i = !e.repeat && S.digit(e); if (!i || i > 6 || st.ask0 !== null) return null; if (two() && !mine(st)) {
      S.note(st, ...PAD(i - 1), T.mateClick); return null; } return put(st, i - 1); },
    tick: (st, dt) => { if (st.look > 0) { Hint.busy(); st.look = Math.max(0, st.look - dt); } return []; },
    ...Bay.fixed((st) => [st.seq.length], (c, st) => { const len = st.seq.length, w0 = 96, X = (i) => 562 + (i - (len - 1) / 2) * 106;
      S.card(c, 'pins' + len, 282, 118, 560, 180, 'cream', (d) => { U.text(d, T.pinHead, 26, 44, 28, RED, 'left'); for (let i = 0; i < len; i++) P(d,
        B(X(i) - 282 - w0 / 2, 70, w0, 92, 12), '#fff', 3); });
      st.kit.pad.forEach((w, i) => { const [x, y] = PAD(i); S.card(c, 'pad' + w, x - 73, y - 53, 146, 106, 'cream', (d) => S.pic(d, w, 82, 54, 78));
        S.badge(c, i + 1, x - 66, y - 44); });
    }, (c, st) => { const k = st.kit, end = st.phase !== 'play', on = st.look > 0, len = st.seq.length, w0 = 96, X = (i) => 562 + (i - (len - 1) / 2) * 106;
      if (!end) S.btn(c, st, T.again, ...EYE, 132, 'nav', !on && Hint.state().trail && st.ask0 === null);
      for (let i = 0; i < len; i++) { const x = X(i); if (on || end || (i === st.got - 1 && st.t - st.seen < 0.9)) S.pic(c, st.seq[i], x, 234, 72);
        else if (i < st.got) { O(x, 234, 13)(c); c.fillStyle = U.PLUM; c.fill(); }
        if (!on && !end && i === st.got) S.ring(c, x, 234, w0 + 4, 96, mine(st) ? undefined : '#ffcf4a'); }
      if (on) { c.fillStyle = '#8fd07a'; B(300, 304, 524 * st.look / C.zones[st.id].look[R.level(st.id)], 8, 4)(c); c.fill(); }
      if (st.ask0 !== null && !end) { Bay.bird(c, st, 1030, 330, k.ask, st.ask0, 0.9); Bay.reply(c, st, NAY, k.flip); }
      if (end) S.say(c, T.safe, 562, 590, 29); }) };
})();
