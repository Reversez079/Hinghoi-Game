// ด่าน 5 หอหน้าต่าง: เปิดปิดห้อง บันไดโดนบัง ห้องแคบไป ห้องที่หลับ จอจริง  หน้าต่างอยู่ js/panes.js กติกาแต่ละโซนอยู่ js/pane-rooms.js
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, C = Game.config, Z = C.zones, T = Game.text, Pane = Game.panes, shuffle = Game.rounds.shuffle;
  const own = { bare: true, kinds: 1, look: () => 0 }, APPS = [0, 1, 2, 3], pick = (rnd, a, b) => Math.round(a + rnd() * (b - a)); // own = ท่าวาดของเองทั้งหมด
  const now = () => Game.stage.now, mood = (s) => (s.fin || s.clear ? 'happy' : 'normal');
  const wab = (S, c, s, x, z) => { if (!s.duo) S.actor(c, 'wab', mood(s), 104, x, z || 1.18, s.hop(1)); };
  const icon = (c, on) => { c.translate(0, 52); c.drawImage(Art.friend('owl', on ? 'awake' : 'sleep').img, -70, -121, 140, 140); };
  // สุ่มใหม่จนจุดเริ่มของทุกเป้าห่างกันพอ (เป้าของแต่ละรอบไม่ได้อยู่บนเวทีพร้อมกัน แต่ต้องไม่ซ้ำที่เดิม)
  const apart = (n, make) => { const out = []; for (let i = 0; i < n; i++) { let best = null, far = -1;
    for (let k = 0; k < 200 && far < 50; k++) { const t = make(i), d = Math.min(99, ...out.map((o) => Math.hypot(o.x - t.x, o.y - t.y))); if (d > far) {
      far = d; best = t; } } out.push(best); } return out; };

  // z1: ไอคอนเรียงซ้าย ห้องเปิดคนละที่ ปุ่มกากบาทจึงย้าย
  const visit = (sizes, avoid, rnd, n, set) => { const apps = shuffle(APPS, rnd).slice(0, sizes.length), y0 = 344 - (sizes.length - 1) * 56, icons = [];
    const list = sizes.map((s, i) => { const k = s / 100, w = pick(rnd, 390, 440), h = pick(rnd, 270, 310), x = pick(rnd, 330, 1086 - w), y = pick(rnd, 138,
      585 - h),
      W = Pane.win({ app: apps[i], x, y, w, h, k, gone: true, from: [232, y0 + i * 112], owls: [{ x: pick(rnd, -110, 110), size: 170 }] });
    icons.push({ x: 232, y: y0 + i * 112, W }); return { s: 84, need: apps[i], ask: [x, y].join(), x: 232, y: y0 + i * 112, W, ic: icons[i], step: 0 }; });
    return { list, kit: { rule: 'visit', wins: list.map((t) => t.W), icons } }; };

  // z2: บันไดซ้าย กลาง หรือขวา หน้าต่างของแต่ละรอบโผล่มาบัง
  const PLACE = [[350, 1], [640, 1], [930, -1], [640, -1]];
  const block = (sizes, avoid, rnd, n, set) => { const [x, dir] = PLACE[(set + n * 3) % 4], plan = Z.s5z2.plan[n];
    const list = apart(sizes.length, (i) => { const k = sizes[i] / 100, how = plan[i], apps = shuffle(APPS, rnd), one = (j, o) => { const w = pick(rnd, 320,
      380), h = pick(rnd, 236,
      262); return Pane.win({ app: apps[j], k, w, h, x: Math.max(200, Math.min(1080 - w, x - w / 2 + dir * 44 + pick(rnd, -62, 62))), y: pick(rnd, 270,
        334) + (j ? -56 : 0),
        off: [0, 1, 2], ...o }); };
    const wins = how === 'min' ? [one(0, { x: pick(rnd, 230, 300), y: pick(rnd, 200, 236), w: 740, h: 340, off: [1, 2], big: true })] : how === 'max' ? [one(0,
      { max: true, off: [0, 2] })] : how === 'two' ? [one(0), one(1)] : [one(0)], W = wins[wins.length - 1];
    if (how === 'two') W.x = Math.max(200, Math.min(1080 - W.w, wins[0].x + (rnd() > 0.5 ? 62 : -62)));
    return { s: 40, need: how, ask: W.app, wins, x: Math.round(W.x + W.w * 0.4), y: W.y + 25 }; });
    return { list, kit: { rule: 'clear', wins: [], stairs: { x, dir }, wab: x > 640 ? 262 : 1040 } }; };

  // z3: ห้องเล็กอยู่ซ้าย ฮูกรอทางขวา กรอบประคือขนาดที่พอดี
  const narrow = (sizes, avoid, rnd, n, set) => { const plan = Z.s5z3.plan[n], apps = shuffle(APPS, rnd), many = shuffle([2, 3, 4], rnd);
    const list = apart(sizes.length, (i) => { const k = sizes[i] / 100, mode = plan[i], big = mode === 'max',
      cols = big ? 6 : mode === 's' ? 1 + (i + set) % 2 : mode === 'e' ? 3 + (i + set) % 2 : many[i % 3],
      rows = mode === 's' ? 3 : mode === 'se' ? 2 : 1, gw = Math.max(256, 90 + cols * 100), gh = Math.round(50 * k) + 50 + rows * 92,
      w = mode === 's' ? gw : pick(rnd, 240, 256) + (big ? 60 : 0), h = mode === 'e' ? gh : pick(rnd, 200, 214), x = pick(rnd, 206, 262), y = pick(rnd, 138,
        big ? 220 : 600 - gh),
      W = Pane.win({ app: apps[i % 4], k, x, y, w, h, grip: big ? 0 : Z.s5z3.grip[n], off: [0, 2], keep: [184, 1090 - gw, 600 - gh] }),
      p = big ? Pane.btn({ kit: {} }, W, 1) : Pane.edge({ kit: {} }, W, mode);
    return { s: 44, need: mode, ask: cols * 10 + rows, mode, n: cols, m: rows, gw, gh, W, x: Math.round(p.x), y: Math.round(p.y) }; });
    return { list, kit: { rule: 'fit', wins: [], wab: 800 } }; };

  // z4: ห้องย่ออยู่ในแถบล่าง บางห้องว่าง บางห้องปิดไปแล้วเหลือแต่ไอคอน
  const sleepy = (sizes, avoid, rnd, n, set) => { const m = Z.s5z4.rooms[n], shut = Z.s5z4.shut[n], apps = shuffle(APPS, rnd).slice(0, m),
    full = shuffle([...apps.keys()],
    rnd), has = [...full.slice(0, sizes.length)], gone = shut ? [has[0]] : [], dir = (set + n) % 2 ? 1 : -1; // ห้องที่ปิดอยู่มีฮูกเสมอ
  const rooms = apps.map((app, i) => { const w = pick(rnd, 330, 390), h = pick(rnd, 236, 270);
    return Pane.win({ app, k: sizes[0] / 100, w, h, x: pick(rnd, 320, 960 - w), y: pick(rnd,
    134, 506 - h), min: !gone.includes(i), gone: gone.includes(i), from: gone.includes(i) ? [232, 186] : null, owls: has.includes(i) ? [{ x: pick(rnd, -90, 90),
      size: 140 }] : [] }); });
  const dock = rooms.filter((W) => W.min), kit = { rule: 'wake', wins: rooms.slice(), dock, dir, icons: gone.map((i) => ({ x: 232, y: 186, W: rooms[i] })),
    wab: dir > 0 ? 262 : 1040 };
  const list = has.map((i) => { const W = rooms[i], j = dock.indexOf(W), p = j < 0 ? { x: 232, y: 186 } : Pane.slot({ kit }, j);
    return { s: 60, need: W.app, ask: [W.x, W.y].join(), W,
    ...p }; }); return { list, kit }; };

  // ภาพหน้าโซน: หน้าต่างเล็กหนึ่งบาน fn วาดเพิ่ม
  const mini = (app, w, h, hot, fn) => (c) => { c.scale(0.62, 0.62); c.save(); c.translate(-w / 2, -h / 2); D.pane(app, w, h, hot === 3)(c); c.restore();
    c.save();
    c.translate(w / 2 - 68, -h / 2 + 25); D.paneBtns(hot, [], false)(c); c.restore(); fn(c); };
  const owl = (c, x, y, s, m) => c.drawImage(Art.friend('owl', m || 'awake').img, x - s / 2, y - s * 0.864, s, s);

  // z5 จอจริง: อ่านสีในบันทึก แล้วระบายในอีกโปรแกรม ระบายรูปไหนก่อนก็ได้ สีผิดเห็นผลจริงและระบายทับได้
  const Desk = Game.desktop, J = T.desk.paint, SKY = ['star', 'moon', 'kite'], LAND = ['house', 'tree', 'boat', 'bell', 'leaf'];
  const paint = (cfg, rnd) => { const sky = shuffle(SKY, rnd).slice(0, 2), land = shuffle(LAND, rnd).slice(0, 3), inks = shuffle(Object.keys(Desk.INKS), rnd),
    all = shuffle([...sky, ...land], rnd), want = {}, name = (k) => J.shapes[k]; all.forEach((k, i) => { want[name(k)] = inks[i]; });
  Desk.ink = null; Desk.pics = [...land.map((k, i) => ({ id: name(k), art: k, x: 140 + i * 322, y: 160, s: 170 })), ...sky.map((k, i) => ({ id: name(k), art: k,
    x: 300 + i * 322, y: 66, s: 116 }))];
  Desk.notes[J.note] = all.map((k) => J.line(name(k), T.desk.inks[want[name(k)]]));
  const pic = (id) => Desk.pics.find((q) => q.id === id), done = {}, rest = () => all.map(name).find((n) => !done[n]); let read = false;
    // read = เปิดดูสีของรูปนี้แล้ว
  const win = (k) => Desk.pc && Desk.pc.querySelector(`.win[data-app=${k}]`),
    up = (k) => { const w = win(k); return !!w && w.classList.contains('act') && (k !== 'note' || w.dataset.dir === J.note); },
    open = () => { const w = win('note'); return !!w && w.dataset.dir === J.note; };
  return Array.from({ length: cfg.tasks }, (_, i) => { const shape = () => { const q = pic(rest() || name(all[i]));
    return Desk.shape(q.art, q.col && Desk.INKS[q.col]); },
    t = { pic: shape, at: name(all[i]), goal: () => J.fill(rest() || name(all[i])),
    plan: [{ k: 'open', pic: 'note', say: J.open(J.note) }, { k: 'task', pic: 'paint', say: J.app, card: 'task' }, { k: 'ink', pic: 'inks',
      say: () => J.ink(rest()), tx: () => J.line(rest(), T.desk.inks[want[rest()]]) }, { k: 'dab', pic: shape, say: () => J.dab(rest()) }],
    on: () => { const k = t.now(); return k === 'paint' ? 1 : /^ink:/.test(k) ? 2 : k && Desk.pics.some((q) => q.id === k) ? 3 : 0; },
    // เล่นต่อจากเดิม
    begin: () => { read = false; for (let k = 0; Object.keys(done).length < i; k++) { const n = name(all[k]); done[n] = true; pic(n).col = want[n]; } },
    now: () => { const n = rest(); if (!n) return null; if (up('note')) read = true; if (Desk.ink === want[n] && up('paint')) return n;
      if (!read) return open() ? 'note' : win('paint') && win('paint').classList.contains('max') ? 'x:paint' : J.note; if (!up('paint')) return 'paint';
      return Desk.ink === want[n] ? n : 'ink:' + want[n]; },
    how: () => (t.now() === J.note ? 'double' : 'left'),
    ask: () => { const n = rest(); return !read && !open() ? J.open(J.note) : win('paint') ? J.fill(n) : J.app; },
    ok: (e) => { if (e.do !== 'fill') return e.do === 'open' && !/note|paint/.test(e.art) ? false : null;
      if (done[e.id]) return want[e.id] === e.ink ? null : false;
      if (want[e.id] !== e.ink) return false; done[e.id] = true; return true; },
    bot: () => { const k = t.now(), p = k && Desk.at(k); return p && [{ do: t.how() === 'double' ? 'dblclick' : 'click', x: p.x, y: p.y }]; } };
  return i === cfg.tasks - 1 ? Desk.neat(t) : t; }); };

  // ---- วิธีเล่นซ้ำ: กติกาอยู่ js/pane-again.js และ js/pane-tiles.js  way = วิธี + ที่ยืนของวับ + ภาพบนการ์ด
  const way = (k, [x, card]) => ({ ...Pane.ways[k], props: [], cast: (c, S, s) => { if (x || s.fin) wab(S, c, s, x || 1040); }, card });
  const at = (c, x, y, s, fn) => { c.save(); c.translate(x, y); c.scale(s, s); fn(c); c.restore();
    }, box = (c, app, x, y, w, h, fn) => at(c, x, y, 0.5, (d) => { D.pane(app, w, h)(d);
    if (fn) { d.beginPath(); d.rect(0, 51, w, h - 51); d.clip(); fn(d); } }), hot = (c, x, y, s, hat, m) => D.hatOwl(c, x, y, s, hat, m);
  const cardMeet = [0, (c) => { box(c, 0, -116, -78, 200, 170); box(c, 2, -60, -30, 200, 190, (d) => owl(d, 100, 186, 130));
    at(c, 72, 0, 1, (d) => { Art.board.card(d, -38, -72, 76, 144, 'cream', 12);
    [0, 2, 3].forEach((k, i) => at(d, 0, -44 + i * 44, 0.36, D.appIcon(D.ROOM[k].bar, D.ROOM[k].art))); }); }];
  const cardPairs = [0, (c) => { at(c, -92, -34, 0.6, D.roomDoor(1)); at(c, -92, 40, 0.6, D.roomDoor(2)); hot(c, -8, 62, 104, 'red');
    hot(c, 78, 62, 104, 'red'); }];
  const cardSeek = [0, (c) => { c.fillStyle = '#1c1244'; Art.view.box2(-120, -84, 240, 168, 16)(c); c.fill(); at(c, 0, 0, 1, (d) => { d.beginPath();
    d.arc(0, 4, 76, 0, 7); d.clip(); d.fillStyle = '#4a3a90';
    d.fillRect(-90, -90, 180, 180); at(d, -26, 22, 0.8, D.lost.key); box(d, 3, 2, -44, 200, 190); }); }];
  const VIEW = [0, 1, 'red', 'blue'], cut = (dx, dy) => (d) => { d.translate(-dx, -dy); D.view(VIEW)(d, 400, 300); };
  const cardJoin = [0, (c) => { box(c, 0, -112, -76, 200, 150, cut(0, 0)); box(c, 3, -10, -76, 200, 150, cut(200, 0));
    box(c, 2, -112, 0, 200, 150, cut(0, 150)); at(c, 14, 12, 1, (d) => { d.rotate(0.1);
    box(d, 1, 0, 0, 200, 150, cut(200, 150)); }); }];
  const cardCount = [0, (c) => { box(c, 2, -116, -76, 300, 250, (d) => { for (let i = 0; i < 6;
    i++) at(d, 56 + (i % 3) * 94, 130 + (i > 2 ? 80 : 0), 1.2, D.feet); }); at(c, 36, 50, 0.9, D.grip('se'));
    owl(c, 84, 84, 74); owl(c, 90, 20, 62); }];
  const cardTile = [0, (c) => { box(c, 0, -110, -76, 200, 300, cut(0, 0)); box(c, 3, -10, -76, 220, 150, cut(200, 0));
    box(c, 2, -10, 0, 150, 150, cut(200, 150)); at(c, 66, 42, 0.9, D.grip('e')); }];
  const icons = (c, y, up) => [0, 1, 2].forEach((k) => at(c, -76 + k * 76, y - (k === up ? 14 : 0), 0.58, D.appIcon(D.ROOM[k].bar, D.ROOM[k].art)));
  const cardRecall = [1040, (c) => { Art.board.card(c, -58, -84, 116, 108, 'cream', 14); hot(c, 0, 18, 90, 'gold'); icons(c, 60, -1); }];
  const cardRoam = [1040, (c) => { owl(c, 0, 26, 96); icons(c, 56, 1); at(c, -52, -30, 0.8, D.feet); at(c, -88, -4, 0.8, D.feet); at(c, 56, -30, 0.8, D.feet);
    }];

  Game.stage.add('s5', {
    set: 's5',
    zones: {
      z1: { act: 'pane', duo: 'wave', ways: { main: own, order: way('meet', cardMeet), memo: way('pairs', cardPairs) }, keep: true, layout: visit, icon,
        props: [],
        look: mini(0, 240, 190, 2, (c) => owl(c, 10, 84, 130)), cast: (c, S, s) => wab(S, c, s, 1030) },
      z2: { act: 'pane', duo: 'down', ways: { main: own, dark: way('seek', cardSeek), pic: way('join', cardJoin) }, keep: true, layout: block, icon, props: [],
        look: mini(3, 240, 190, 3, (c) => { c.save(); c.translate(-10, 84); c.scale(0.32, 0.32); D.stairs(c); c.restore(); owl(c, 66, 84, 90); }),
        cast: (c, S, s) => wab(S, c, s, now().kit.wab) },
      z3: { act: 'pane', duo: 'enter', ways: { main: own, order: way('count', cardCount), pic: way('tile', cardTile) }, keep: true, layout: narrow, icon,
        props: [],
        look: mini(0, 240, 190, 1, (c) => { owl(c, -44, 84, 110); owl(c, 44, 84, 110); c.translate(122, 97); D.grip('se')(c); }), cast: (c, S, s) => {
          if (s.fin || s.clear) wab(S, c, s, 1040); } },
      z4: { act: 'pane', duo: 'out', ways: { main: own, memo: way('recall', cardRecall), move: way('roam', cardRoam) }, keep: true, layout: sleepy, icon,
        props: [],
        look: mini(2, 240, 190, 0, (c) => { owl(c, 0, 84, 120, 'sleep'); }), cast: (c, S, s) => wab(S, c, s, now().kit.wab) },
      z5: { ways: { main: {} }, keep: true, desk: { icons: ['pc', 'bin', 'folder', { art: 'note', name: J.note, id: J.note }], pins: ['explorer', 'web',
        'note', 'paint'],
        place: Z.s5z5.place }, tasks: (n, rnd) => paint(Z.s5z5, rnd), props: [],
      cast: (c, S, s) => { wab(S, c, s, 1000); } }
    }
  });
})();
