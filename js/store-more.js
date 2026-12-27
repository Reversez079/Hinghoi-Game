// วิธีเล่นซ้ำด่าน 6 ครึ่งแรก: bill ตามใบสั่ง guess คิดเองแล้วทาย (s6z1) drift เมฆขยับ recall จำว่าใบไหนไม่บันทึก (s6z2)
// serve หยิบให้เพื่อน stash จำที่เก็บ (s6z3)  ช่องของกติกาดูหัวไฟล์ js/store.js
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, T = Game.text.store, C = Game.config, V = Art.view, U = Art.board, Hint = Game.hint,
    R = Game.rounds, P = V.piece, two = () => Game.players.two(), cfg = (st) => C.zones[st.id], RED = '#a8583c', DARK = { t: 0 },
    row = (n, gap, mid) => Array.from({ length: n }, (_, i) => (mid || 640) + (i - (n - 1) / 2) * gap);
  const pop = (st, at) => (at && st.t - at < 0.35 && !Game.scene.lite ? 1 + Math.sin((st.t - at) * 9) * 0.14 : 1);
  const press = (x, y, code) => ({ how: 'key', code: [code], x, y, r: 60 });
  S.one = (n, need, kit, x, y) => ({ list: [{ s: 100, x: x || 640, y: y || 330, need }], kit }); // ฉากที่มีเป้าเดียว

  // ---- ใส่กล่อง ตามใบสั่ง: ลากสองรูปไปแปะ พิมพ์ชื่อให้ตรง แล้วบันทึก  สองคน: คนแป้นเปิดใบสั่งก่อน
  const PAPER = [576, 262], SLOT = [500, 652], NAME = [768, 172, 330, 92], SAVE = [932, 334], TRAY = [[842, 186], [968, 186], [842, 292], [968, 292], [842,
    398],
    [968, 398]];
  S.billing = (n, rnd, st) => { const list = T.bills, pair = list[(st.set * 3 + n) % list.length], rest = R.shuffle(T.stickers.filter((w) => !pair.includes(w)),
    rnd).slice(0, 4), tray = R.shuffle([...pair, ...rest], rnd); return S.one(n, tray.join(), { rule: 'bill', pair, tray, got: [] }, PAPER[0], PAPER[1]); };
  const full = (k) => k.got.length === 2, typed = (st) => st.w.i >= st.w.ch.length;
  // เพื่อนออกกลางเกม ใบสั่งต้องเปิดให้เลย
  const shown = (st) => st.open === true || st.seen || !two();
  S.rules.bill = { duo: 'bill', keys: () => ['Space'],
    warm: (c, kit) => { S.box(c, kit.pair.join(''), null, 'glow', 0, 0, 1); ['th', 'en'].forEach((lang) => Game.typing.keys(c, { hot: [], lang, slide: 1,
      t: 0 })); },
    begin: (st) => { st.w = Game.typing.word(st.kit.pair.join('')); st.open = !two();
      S.goal(st, Game.text.play.s6z1.order); },
    wab: (st) => (shown(st) ? [398, 300, 74] : null),
    focus: (st) => { const k = st.kit, w = k.pair.find((q) => !k.got.includes(q)); if (two() && !shown(st)) return press(300, 262, 'Space');
      if (w) { const at = TRAY[k.tray.indexOf(w)], to = [SLOT[k.pair.indexOf(w)], PAPER[1]]; return { x: at[0], y: at[1], r: 58, word: T.paste, how: 'hold',
        path: [at, to] }; } if (typed(st)) return { x: SAVE[0], y: SAVE[1], r: 80, word: T.save };
      const ch = st.w.ch[st.w.i]; return { how: 'key', x: SAVE[0], y: 300, r: 60, bot: [{ do: 'char', code: Game.input.find(ch).code, key: ch }] }; },
    down: (st, e) => { const k = st.kit, i = full(k) ? -1 : TRAY.findIndex(([x, y]) => S.near(e, x, y, 112, 100));
      if (S.near(e, SAVE[0], SAVE[1], 176, 84) && full(k)) return typed(st) ? st.targets[0] : S.field(st, T.more, NAME);
      if (i < 0 || k.got.includes(k.tray[i])) return full(k) ? null : 'miss'; if (!shown(st)) { S.note(st, 300, 200, T.waitSlip); Hint.busy(); return null; }
      st.held = k.tray[i]; st.hand = { x: e.x, y: e.y }; return null; },
    move: (st, e) => { if (st.held) st.hand = { x: e.x, y: e.y }; return null; },
    up: (st, e) => { const w = st.held, k = st.kit; st.held = null; if (!w || !e || !S.near(e, PAPER[0], PAPER[1], 340, 250)) return null;
      if (!k.pair.includes(w)) { S.note(st, PAPER[0], 150, T.notBill); return 'miss'; } k.got.push(w); k.at = st.t; Hint.hit(); return null; },
    key: (st, e) => { if (e.repeat) return null; if (!shown(st)) { if (e.code === 'Space') { st.open = true; Hint.hit(); } return null;
      } if (!full(st.kit)) return null;
      if (/Enter$/.test(e.code)) return typed(st) ? st.targets[0] : S.field(st, T.more, NAME); return S.typing(st, e, NAME); },
    sig: (st) => [shown(st), full(st.kit)],
    still: (c, st) => { const k = st.kit, name = k.pair.join(''); S.slip(c, 'bill' + (shown(st) ? name : ''), 194, 142, 212, 226, T.bill,
      (d) => { if (!shown(st)) { U.text(d, '?', 106, 140, 80, RED); return; }
        k.pair.forEach((w, i) => S.pic(d, w, 60 + i * 92, 82, 78)); U.text(d, T.name, 106, 158, 25, RED); const s = Math.min(1, 184 / U.width(d, name, 40));
        d.translate(106, 200); d.scale(s, 1); U.text(d, name, 0, 0, 40); });
      S.paste(c, 'sheet', 380, 290, (d) => { P(d, V.box2(-176, -130, 352, 260, 14), '#a8683c', 7); P(d, V.box2(-163, -117, 326, 234, 5), '#fff', 2); },
        ...PAPER, 1); if (!full(k)) S.card(c, 'tray', 782, 126, 246, 330, 'cream'); },
    draw: (c, st) => { const k = st.kit, name = k.pair.join(''), play = st.phase === 'play', all = full(k); k.pair.forEach((w,
      i) => { if (k.got.includes(w)) { S.pic(c, w, SLOT[i], PAPER[1], 140 * pop(st, w === k.got[k.got.length - 1] && k.at)); return; }
        if (!play) return; c.save(); c.setLineDash([10, 9]); c.lineWidth = 4; c.strokeStyle = '#d8b8a0'; V.box2(SLOT[i] - 66, PAPER[1] - 70, 132, 140, 14)(c);
        c.stroke(); c.restore(); });
      if (!all) { k.tray.forEach((w, i) => { if (w !== st.held && !k.got.includes(w)) S.pic(c, w, ...TRAY[i],
        84);
        }); } else { S.nameBox(c, st, NAME, st.w.ch.slice(0, st.w.i).join(''), st.w.w, play && !typed(st));
        S.button(c, st, SAVE[0], SAVE[1], typed(st) && play); if (!play) S.box(c, name, null, 'glow', 700, 480, 0.94); }
      if (st.held) S.pic(c, st.held, st.hand.x, st.hand.y, 110); },
    front: (c, st) => S.keyboard(c, st, st.w, full(st.kit) && !typed(st)) };

  // ---- ใส่กล่อง คิดเอง: ทำสามกล่องด้วยกติกา box แล้วปิดฝา ทายจากชื่อที่ตั้งเอง  สองคน: คนแป้นเปิดรูปที่ถาม
  S.making = (n, rnd, st) => { const base = S.boxing(n, rnd, st); if (n < cfg(st).make - 1) return base; const xs = row(n, 216, 640);
    return { list: R.shuffle([...xs.keys()], rnd).map((i) => ({ s: 100, x: xs[i], y: 420, need: i })), kit: { rule: 'guess', own: true, stick: base.kit.stick,
      old: base.kit.old } }; };
  S.rules.guess = { duo: 'flip', keys: () => ['Space'], warm: (c, kit) => kit.old.forEach((b) => S.box(c, b.name, null, 'open', 0, 0, 1)),
    begin: (st) => { st.card = -1; st.peek = null; S.goal(st, T.which); }, wab: (st) => (st.card === st.next ? [786, 262, 74] : null),
    focus: (st, t) => (two() && st.card !== st.next ? press(640, 226, 'Space') : { x: t.x, y: t.y, r: 76, word: T.inBox, secret: true }),
    key: (st, e) => { if (two() && e.code === 'Space' && !e.repeat && st.card !== st.next) { st.card = st.next; Hint.hit(); } return null; },
    down: (st, e) => { const t = st.targets.find((q) => S.near(e, q.x, q.y, 170, 170)); if (!t) return 'miss'; if (t.done) return null;
      if (t === st.targets[st.next]) return t; st.peek = { t, at: st.t }; S.note(st, t.x, t.y - 92, T.isNot(S.saved(st)[t.need].name)); return 'miss'; },
    draw: (c, st) => { const kept = S.saved(st), t = st.targets[st.next], up = !two() || st.card === st.next;
      st.targets.forEach((q) => { const b = kept[q.need], open = q.done || (st.peek && st.peek.t === q && st.t - st.peek.at < 1.6);
        S.box(c, b.name, open ? b.word : null, q.done ? 'glow' : 'open', q.x, q.y, 1.1 * pop(st, q.done && q.at)); });
      if (st.phase !== 'play' || !t) { S.say(c, T.good, 640, 230, 32); return; } S.card(c, 'ask', 520, 122, 240, 186, 'cream');
      const b = kept[t.need].word; if (!up) { U.put(c, 'q?', 120, 120, 640, 200, 1, (d) => U.text(d, '?', 0, 30, 80, RED)); return; }
      if (b && b.fn) { c.save(); c.translate(640, 215); c.scale(1.35, 1.35); b.fn(c); c.restore(); } else S.pic(c, b, 640, 215, 140); } };

  // ---- พายุมา ของขยับ: ทำหนึ่งอย่าง เมฆขยับหนึ่งช่อง ต้องเลือกบันทึกใบที่เมฆใกล้ก่อน
  // สองคน เมฆมาทีละสองช่อง คนแป้นเป่าถอยหนึ่งช่องทุกครั้ง  at = ช่องที่เมฆอยู่ due = เวลาที่ฟ้าจะผ่า gust = รอเป่า
  const Y = 436, PRESS = [590, 566];
  const words = (rnd, n) => R.shuffle(Object.values(T.kinds).flat(), rnd).slice(0, n);
  S.drift = (n, rnd, st) => { const [all, left] = cfg(st).move[n], xs = row(all, 160, 590), one = 1 + Math.floor(rnd() * (all - left)),
    rest = R.shuffle(Array.from({ length: all - one - 1 }, (_, i) => one + 1 + i), rnd).slice(0, left - 1), boxes = words(rnd, all).map((name, i) => ({ name,
      x: xs[i], safe: i !== one && !rest.includes(i) })); return S.one(n, boxes.map((b) => b.name + +b.safe).join(), { rule: 'drift', boxes, at: one - 1 },
        590, Y); };
  const cloudX = (k) => k.boxes[0].x + (k.gust ? k.at + 1 : k.at) * 160;
  const strike = (st) => { const k = st.kit, b = k.boxes[k.at]; k.due = 0; k.bolt = st.t; if (!b || b.safe) return; b.gone = true; k.sel = null;
    S.note(st, b.x, Y - 84, T.lost); st.miss(false); };
  const step = (st) => { const k = st.kit; k.at++; if (two()) { k.gust = true; return; } k.due = st.t + 0.55; };
  S.rules.drift = { duo: 'blow', keys: () => ['ArrowLeft'],
    warm: (c, kit) => { kit.boxes.forEach((b) => (b.safe ? ['glow'] : ['open', 'glow', 'ghost']).forEach((m) => S.box(c, b.name, b.name, m, 0, 0, 1)));
      [true, false].forEach((v) => S.cloud(c, DARK, 0, 0, v)); S.button(c, DARK, 0, 0, true); },
    begin: (st) => { st.cx = 0; S.goal(st, Game.text.play.s6z2.move); }, wab: (st) => [Math.min(1040, cloudX(st.kit) + 150), 250, 74],
    focus: (st) => { const k = st.kit, b = k.boxes.find((q) => !q.safe); if (k.gust) return press(cloudX(k), 300, 'ArrowLeft'); if (!b) return null;
      if (b.gone) return { x: b.x, y: Y, r: 62, word: T.redraw }; return k.sel === b ? { x: PRESS[0], y: PRESS[1], r: 80, word: T.save } : { x: b.x, y: Y,
        r: 62,
        word: T.unsaved }; },
    key: (st, e) => { const k = st.kit; if (k.gust && !e.repeat && S.dir(e.code) < 0) { k.gust = false; k.due = st.t + 0.45; Hint.hit(); S.note(st,
      cloudX(k) + 150,
      180, T.blown); } return null; },
    down: (st, e) => { const k = st.kit, b = k.boxes.find((q) => S.near(e, q.x, Y, 130, 132)); if (k.gust) { S.note(st, cloudX(k), 170, T.waitBlow);
      return null; }
      if (k.due) strike(st); if (b) { if (b.safe) { S.note(st, b.x, Y - 66, T.already); return null; } if (b.gone) b.gone = false; k.sel = b; Hint.hit();
        return null; }
      if (!S.near(e, PRESS[0], PRESS[1], 176, 84)) return 'miss'; if (!k.sel) { S.note(st, PRESS[0], PRESS[1] - 40, T.boxFirst); return 'miss'; }
      k.sel.safe = true; k.sel.at = st.t; k.sel = null; Hint.hit(); step(st); return null; },
    tick: (st) => { const k = st.kit; if (st.phase !== 'play') return []; if (k.due && st.t > k.due) strike(st);
      return !k.due && !k.gust && k.boxes.every((b) => b.safe) ? [st.targets[0]] : []; },
    draw: (c, st) => { const k = st.kit, play = st.phase === 'play'; S.say(c, T.steps, 590, 128); st.cx = st.cx ? S.ease(st, st.cx, cloudX(k), 6) : cloudX(k);
      k.boxes.forEach((b, i) => { const wet = i <= k.at; S.paste(c, 'pad' + wet, 180, 50, (d) => P(d, V.box2(-72, -10, 144, 20, 9),
        wet ? '#4a5a8a' : '#8f7cf0', 4),
        b.x, Y + 86, 1); S.box(c, b.name, b.name, b.gone ? 'ghost' : b.safe ? 'glow' : 'open', b.x, Y, 0.86 * pop(st, b.at));
      if (k.sel === b) S.ring(c, b.x, Y + 2, 142, 150, '#ffe07a'); });
      S.cloud(c, st, st.cx, 222, !!k.bolt && st.t - k.bolt < 0.5); if (play) S.button(c, st, PRESS[0], PRESS[1], !!k.sel); } };

  // ---- พายุมา จำ: ดูว่าใบไหนบันทึกแล้ว เครื่องหมายหายไป ต้องคลิกใบที่ยังไม่บันทึก  สองคน: คนแป้นจำแถวล่าง กดเลข
  const AGAIN = [590, 552], ROWS = [212, 398];
  S.recall = (n, rnd, st) => { const [all, left] = cfg(st).memo[n], cols = all / 2, xs = row(cols, 210, 590), at = [0, 1].map((r) => r * cols
    + Math.floor(rnd() * cols)), rest = R.shuffle(Array.from({ length: all }, (_, i) => i).filter((i) => !at.includes(i)), rnd), lose = [...at,
      ...rest].slice(0, left);
  const boxes = words(rnd, all).map((name, i) => ({ name, safe: !lose.includes(i), low: i >= cols, no: (i % cols) + 1, x: xs[i % cols],
    y: ROWS[+(i >= cols)] }));
  return S.one(n, boxes.map((b) => b.name + +b.safe).join(), { rule: 'recall', boxes }, 590, 300); };
  const show = (st) => { st.kit.look = cfg(st).look[R.level(st.id)]; S.goal(st, T.keep); }, theirs = (b) => two() && b.low;
  const guess = (st, b) => { if (b.safe) { b.peek = st.t; S.note(st, b.x, b.y - 66, T.already); return 'miss'; } b.safe = b.found = true; b.at = st.t;
    Hint.hit();
    return st.kit.boxes.every((q) => q.safe) ? st.targets[0] : null; };
  S.rules.recall = { duo: 'number', keys: (st) => ['Digit1', 'Digit2', 'Digit3'].slice(0, st.kit ? st.kit.boxes.length / 2 : 3),
    warm: (c, kit) => { kit.boxes.forEach((b) => ['open', 'glow'].forEach((m) => S.box(c, b.name, b.name, m, 0, 0, 1))); [1, 2, 3].forEach((i) => S.badge(c,
      i, 0,
      0)); }, begin: show, wab: () => [230, 398, 74],
    focus: (st) => { const k = st.kit, b = k.boxes.find((q) => !q.safe); if (k.look > 0 || !b) return null; return theirs(b) ? { ...press(b.x, b.y - 96,
      'Digit' + b.no), secret: true, both: true } : { x: b.x, y: b.y, r: 66, word: T.unsaved, secret: true }; },
    key: (st, e) => { const k = st.kit, b = two() && k.look <= 0 && !e.repeat && k.boxes.find((q) => q.low && q.no === S.digit(e));
      return b && !b.found ? guess(st, b)
      : null; },
    down: (st, e) => { const k = st.kit, b = k.boxes.find((q) => S.near(e, q.x, q.y, 140, 146)); if (k.look > 0) return null;
      if (S.near(e, AGAIN[0], AGAIN[1], 220, 64)) { show(st); return null; } if (!b) return 'miss'; if (theirs(b)) { S.note(st, b.x, b.y - 66, T.his);
        Hint.busy();
        return null; } return b.found ? null : guess(st, b); },
    tick: (st, dt) => { const k = st.kit; if (k.look > 0) { Hint.busy(); k.look -= dt; if (k.look <= 0) { st.fresh = true; S.goal(st,
      Game.text.play.s6z2.memo); } }
      return []; },
    draw: (c, st) => { const k = st.kit, see = k.look > 0 || st.phase !== 'play'; k.boxes.forEach((b) => { const ok = b.safe && (see || b.found || (b.peek
      && st.t - b.peek < 1.6)); S.box(c, b.name, b.name, ok ? 'glow' : 'open', b.x, b.y, 0.9 * pop(st, b.at)); if (theirs(b)) S.badge(c, b.no, b.x - 66,
        b.y - 62);
    }); if (!see) S.btn(c, st, T.again, AGAIN[0], AGAIN[1], 210, 'cream'); } };

  // ---- จัดเข้าแฟ้ม ตามใบสั่ง: เพื่อนขอกล่อง เปิดแฟ้ม อ่านชื่อ แล้วลากไปให้  สองคน: คนแป้นเปิดใบขอ
  const FY = [204, 336, 468], BX = [[486, 246], [686, 246], [486, 436], [686, 436]], MATE = [990, 520], ASK = [856, 146, 232, 148];
  S.serve = (n, rnd, st) => { const r = R.rng(st.id, st.set, 71), names = Object.keys(T.files), folds = [0, 1, 2].map((i) => names[(st.set + i) % 4]),
    ins = folds[(n + (st.set >> 2)) % 3], who = ['chick', 'worm', 'mole', 'owl', 'snail'][(n + st.set) % 5], stock = {};
  folds.forEach((f) => { stock[f] = R.shuffle(T.files[f], r).slice(0, 4); }); const want = stock[ins][(n + Math.floor(rnd() * 3)) % 4];
  return S.one(n, [want, ...folds, ...stock[ins]].join(), { rule: 'serve', folds, stock, want, ins, who }, MATE[0], MATE[1]); };
  const inside = (st) => st.kit.stock[st.kit.folds[st.open]];
  S.rules.serve = { duo: 'read', keys: () => ['Space'],
    warm: (c, kit) => kit.folds.forEach((f) => { [0, 1].forEach((on) => S.folder(c, f, 0, 0, 1, { on })); kit.stock[f].forEach((b) => S.box(c, b, null,
      'open', 0,
      0, 1)); }),
    begin: (st) => { st.open = (st.kit.folds.indexOf(st.kit.ins) + 1) % 3; st.seen = !two(); S.goal(st, Game.text.play.s6z3.order); }, wab: () => [820, 336,
      74],
    focus: (st) => { const k = st.kit, i = k.folds.indexOf(k.ins); if (!shown(st)) return press(972, 216, 'Space');
      if (st.open !== i && !st.held) return { x: 262, y: FY[i],
      r: 68, word: T.openIt, secret: st.n > 1 }; const at = BX[k.stock[k.ins].indexOf(k.want)]; return { x: at[0], y: at[1], r: 72, word: T.handIt, how: 'hold',
        path: [at, MATE], secret: st.n > 1 }; },
    key: (st, e) => { if (!shown(st) && e.code === 'Space' && !e.repeat) { st.seen = true; Hint.hit(); } return null; },
    down: (st, e) => { const f = FY.findIndex((y) => S.near(e, 262, y, 160, 122)), i = BX.findIndex(([x, y]) => S.near(e, x, y, 146, 150));
      if (f >= 0) { st.open = f;
      Hint.hit(); return null; } if (i < 0) return 'miss'; st.held = inside(st)[i]; st.off = [e.x - BX[i][0], e.y - BX[i][1]]; st.hand = { x: BX[i][0],
        y: BX[i][1] };
    return null; },
    move: (st, e) => { if (st.held) st.hand = { x: Math.max(210, Math.min(1070, e.x - st.off[0])), y: Math.max(140, Math.min(580, e.y - st.off[1])) };
      return null; },
    up: (st, e) => { const w = st.held; st.held = null; if (!w || !e || !S.near(st.hand, MATE[0], MATE[1], 270, 260)) return null; if (w === st.kit.want)
      return st.targets[0]; S.note(st, MATE[0] - 40, MATE[1] - 100, T.notMine(w)); return 'miss'; },
    sig: (st) => [st.open, shown(st), st.held, st.phase], draw: () => {},
    still: (c, st) => { const k = st.kit, given = st.phase !== 'play'; k.folds.forEach((f, i) => S.folder(c, f, 262, FY[i], 0.8, { on: st.open === i }));
      S.card(c, 'shelf', 384, 142, 404, 398, 'cream'); inside(st).forEach((b, i) => { if (b !== st.held && !(given && b === k.want)) S.box(c, b, null, 'open',
        ...BX[i],
        0.94); });
      S.slip(c, 'ask' + (shown(st) ? k.want : '') + (st.n < 2), ...ASK, T.please, (d) => { if (!shown(st)) { U.text(d, '?', 116, 100, 70, RED); return; }
        U.text(d, k.want, 116, st.n < 2 ? 78 : 92, 40); if (st.n < 2) U.text(d, T.inFold(k.ins), 116, 118, 26, RED); });
      if (given) S.box(c, k.want, null, 'glow', MATE[0] - 118, MATE[1] + 26, 0.66); }, // กล่องที่ถืออยู่เห็นทับตัวเพื่อน
    front: (c, st) => { if (st.held) S.box(c, st.held, null, 'open', st.hand.x, st.hand.y, 1); } };

  // ---- จัดเข้าแฟ้ม จำ: เก็บแฟ้มไหนก็ได้ แล้วจำให้ได้ตอนถูกถาม  สองคน: ผลัดกันคนละกล่อง คนแป้นกดเลขแฟ้ม
  const HX = [412, 640, 868], HY = 446, TOP = [640, 226];
  S.stash = (n, rnd, st) => { const r = R.rng(st.id, st.set, 60), num = cfg(st).memo[n], skip = n ? cfg(st).memo[0] : 0, items = R.shuffle(T.stickers,
    r).slice(skip,
    skip + num); return { list: R.shuffle(items, rnd).map((need, i) => ({ s: 100, x: TOP[0] + (i - (num - 1) / 2) * 112, y: TOP[1],
    need })), // ใบถามเลื่อนที่ทุกข้อ เด็กจะเห็นว่าเป็นข้อใหม่
    kit: { rule: 'stash', items, at: 0, where: {},
      folds: T.homes[(st.set + n) % T.homes.length] } }; };
  const saving = (k) => k.at < k.items.length, blue = (st) => two() && (saving(st.kit) ? st.kit.at : st.next) % 2 === 1;
  const put = (st, i) => { const k = st.kit; k.where[k.items[k.at]] = i; k.gulp = [i, st.t]; k.at++; Hint.hit(); if (!saving(k)) S.goal(st,
    Game.text.play.s6z3.memo); st.fresh = true; return null; };
  const seek = (st, i) => { const k = st.kit, t = st.targets[st.next]; k.peek = [i, st.t]; if (k.where[t.need] === i) { t.x = HX[i]; t.y = HY; return t;
    } S.note(st, HX[i], HY - 78,
    T.has(k.items.filter((w) => k.where[w] === i && !st.targets.some((q) => q.done && q.need === w)))); return 'miss'; };
  S.rules.stash = { duo: 'myTurn', keys: () => ['Digit1', 'Digit2', 'Digit3'],
    warm: (c, kit) => { kit.items.forEach((w) => S.box(c, w, w, 'open', 0, 0, 1)); kit.folds.forEach((f) => [0, 1].forEach((on) => S.folder(c, f, 0, 0, 1,
      { on }))); },
    begin: (st) => S.goal(st, T.stash), wab: (st) => (blue(st) ? [(saving(st.kit) || !st.targets[st.next] ? TOP[0] : st.targets[st.next].x) - 170, 236,
      74] : null),
    focus: (st, t) => { const k = st.kit, i = saving(k) ? (k.at + (st.set || 0)) % 3 : k.where[t.need]; if (blue(st)) return { ...press(HX[i], HY - 112,
      'Digit' + (i + 1)),
      secret: !saving(k) }; return saving(k) ? { x: TOP[0], y: TOP[1], r: 70, word: T.anyFold, how: 'hold', path: [TOP, [HX[i], HY]] } : { x: HX[i], y: HY,
        r: 84,
      word: T.knock, how: 'double', secret: true }; },
    key: (st, e) => { const i = S.digit(e) - 1; if (e.repeat || i < 0 || i > 2 || !blue(st)) return null; return saving(st.kit) ? put(st, i) : seek(st, i); },
    down: (st, e) => { const i = HX.findIndex((x) => S.near(e, x, HY, 200, 160)); if (saving(st.kit)) { if (S.near(e, ...TOP, 140, 146)) { st.held = true;
      st.hand = { x: e.x, y: e.y }; return null; } return i < 0 ? 'miss' : null; } if (i < 0) return 'miss'; return S.tap(st, 'f' + i) ? seek(st, i) : null; },
    move: (st, e) => { if (st.held) st.hand = { x: e.x, y: e.y }; return null; },
    up: (st, e) => { if (!st.held) return null; st.held = null; const i = e ? HX.findIndex((x) => S.near(e, x, HY, 220, 190)) : -1;
      return i < 0 ? null : put(st, i); },
    draw: (c, st) => { const k = st.kit, t = st.targets[st.next], peek = k.peek && st.t - k.peek[1] < 1.2 ? k.peek[0] : -1, drag = st.held
      ? HX.findIndex((x) => S.near(st.hand, x, HY, 220, 190)) : -1, last = st.targets.filter((q) => q.done).pop();
    k.folds.forEach((f, i) => { S.folder(c, f, HX[i], HY, 1.02 * pop(st, k.gulp && k.gulp[0] === i && k.gulp[1]), { on: i === peek || i === drag });
      if (two()) S.badge(c, i + 1, HX[i] + 78, HY - 60); });
    if (saving(k)) { const w = k.items[k.at], at = st.held ? [st.hand.x, st.hand.y] : TOP; S.box(c, w, w, 'open', ...at, 1); return; }
    if (last && st.t - last.at < 1.1 && peek >= 0) S.box(c, last.need, last.need, 'glow', HX[peek], HY + 12, 0.8);
    if (st.phase === 'play' && t) { S.card(c, 'where' + t.need, t.x - 140, 128, 280, 190, 'cream', (d) => { U.text(d, T.whereIs, 140, 42, 29, RED); S.pic(d,
      t.need,
      84, 116, 100);
      U.text(d, t.need, 200, 128, 38); }); } } };
})();
