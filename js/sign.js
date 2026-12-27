// ป้ายที่เด็กทำในด่าน 9: ข้อมูล หน้าตาบนกระดาษ ป้ายตัวอย่าง และภาพป้ายที่แขวนในเมือง  โปรแกรมทำป้ายอยู่ js/desk-sign.js
// ข้อความบนป้ายอยู่ในหน่วยความจำเท่านั้น ห้ามเขียนลง localStorage หรือส่งออก (ชื่อเล่นเด็ก)
// ป้าย: { kind: main pal menu school, duo: สองชื่อ, v: { ช่อง: ข้อความ }, ok: { ช่อง: พิมพ์เสร็จแล้ว }, hue: { ช่อง: เลขสี }, friend, goods: [ของ 3 อย่าง],
//   pics: [{ w คำใน Art.story, x, y }], tray: [รูปในแถบซ้าย], like: หัวข้อที่ชอบ, file: ชื่อไฟล์ (ว่าง = ยังไม่บันทึก), dirty แก้หลังบันทึก }
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, V = Art.view, P = V.piece, B = V.box2, T = Game.text.sign, R = Game.rounds;
  const S = (Game.sign = { now: null, all: {}, files: {}, W: 730, H: 346, HUES: ['#c9502c', '#7d5ac8', '#2f7a9a', '#2f8a5c'], PIC: 104 }), PL = U.PLUM;
  const GOODS = ['กล้วย', 'ไข่', 'ขนม', 'ปลา', 'ดอกไม้', 'ว่าว', 'เรือ', 'รถ'];
  S.TRAY = ['แมว', 'หมา', 'ดาว', 'รถ', 'ว่าว', 'ปลา', 'เรือ', 'ขนม', 'บ้าน', 'ต้นไม้', 'ดอกไม้', 'ช้าง', 'ลิง', 'กล้วย', 'ไก่', 'วัว'];

  // ช่องบนป้าย: { id, lang: th en num, word คำที่ต้องพิมพ์ให้ตรง, hold ข้อความจาง, x, y เส้นฐาน, w, size, hue สีเริ่มต้น, max }
  //   ตัวหนังสือคงที่: { t, x, y, size, col }
  // แถวเรียงจากซ้าย กว้างตามตัวหนังสือจริง
  const row = (y, x, ...list) => { const c = S.pen || (S.pen = Art.paper.canvas(4, 4)[1]); return list.map((e) => { const it = { ...e, x, y };
    x += (e.t !== undefined ? U.width(c, e.t, e.size) : e.w) + (e.gap === undefined ? 14 : e.gap); return it; }); };
  const word = (t, size, col) => ({ t, size, col: col || PL }), box = (id, lang, w, size, hue, max, hold) => ({ id, lang, w, size, hue, max, hold: T.hold[hold]
    || hold || '' }), exact = (id, w, wide, size, hue) => ({ ...box(id, 'en', wide, size, hue, w.length, w), word: w });
  const LAY = {
    main: (s) => (s.duo ? [...row(78, 26, word(T.we, 40), box('name', 'th', 170, 44, 0, 8, 'name'), word(T.like, 34), box('like', 'th', 230, 36, 3, 12,
      'like')),
      ...row(176, 26, word(T.and, 40), box('name2', 'th', 170, 44, 1, 8, 'name'), word(T.like, 34), box('like2', 'th', 230, 36, 3, 12, 'like')),
      ...row(290, 26, exact('hello', T.hello, 220, 52, 2))]
      : [...row(86, 28, word(T.me, 48), box('name', 'th', 270, 54, 0, 10, 'name')), ...row(188, 28, word(T.like, 40), box('like', 'th', 300, 44, 3, 14,
        'like')),
        ...row(294, 28, exact('hello', T.hello, 230, 54, 2))]),
    pal: (s) => [...row(86, 28, word(T.pal, 46), word(s.friend ? T.friends[s.friend] : '...', 52, S.HUES[0])), ...row(188, 28, word(T.skill, 38),
      box('skill', 'th', 260, 42, 1, 14, 'skill')), ...row(294, 28, exact('hello', T.hi, 120, 54, 2))],
    menu: (s) => [...row(54, 26, word(T.shop, 38, S.HUES[0])), ...s.goods.flatMap((_, i) => row(136 + i * 88,
      110, box('item' + i, 'th', 230, 38, 0, 10, 'item'), box('price' + i, 'num', 96, 42, 2, 3, 'price'), word(T.baht, 30))), ...row(54, 366, exact('hello',
        T.open, 160, 40, 2))],
    school: () => [...row(86, 28, word(T.event, 50), box('event', 'th', 360, 52, 0, 14, 'event')), ...row(188, 28, word(T.day, 40), box('day', 'th', 170, 42,
      1, 10,
      'day'), word(T.time, 40), box('time', 'num', 78, 44, 2, 2, 'time'), word(T.hour, 40)), ...row(294, 28, exact('hello', T.welcome, 320, 54, 2))]
  };
  S.layout = (s) => LAY[s.kind](s); S.boxes = (s) => S.layout(s).filter((e) => e.id); S.box = (s, id) => S.boxes(s).find((e) => e.id === id);
  S.col = (s, e) => S.HUES[s.hue[e.id] === undefined ? e.hue : s.hue[e.id]];
  // ข้อความในช่องใช้ได้ไหม คืน '' = ใช้ได้ หรือชื่อข้อความใน text.sign.say
  S.why = (e, t) => { t = t.trim(); if (!t) return 'empty'; if (e.lang === 'num') return /^\d+$/.test(t) ? '' : 'num';
    if (e.lang === 'th') return /[ก-ฮ]/.test(t) ? '' : 'toThai'; if (/[\u0E01-\u0E5B]/.test(t)) return 'toEn';
    return t === e.word ? '' : t.toUpperCase() === e.word.slice(0, t.length) && t !== e.word.slice(0, t.length) ? 'caps' : 'look'; };
  S.done = (s, id) => !!s.ok[id] && !S.why(S.box(s, id), s.v[id] || '');
  // ตัวหนังสือยาวเกินช่องย่อให้พอดี
  S.fit = (t, w, size) => { const c = S.pen || (S.pen = Art.paper.canvas(4, 4)[1]), n = U.width(c, t || ' ', size);
    return n > w ? Math.floor((size * w) / n) : size; };

  // ป้ายใหม่ และป้ายที่เกมเตรียมให้  a = หัวข้อที่แจกให้ชุดนี้ (S.dealt)
  S.blank = (kind, a, duo) => ({ kind, duo: !!duo && kind === 'main', v: {}, ok: {}, hue: {}, friend: null, goods: a.goods, pics: [], tray: a.tray,
    like: a.like, file: '',
    dirty: false, eg: a });
  S.dealt = (rnd) => { const some = (l) => l[Math.floor(rnd() * l.length)]; return { goods: R.shuffle(GOODS, rnd).slice(0, 3), tray: R.shuffle(S.TRAY,
    rnd).slice(0, 6),
    like: Math.floor(rnd() * T.likes.length), names: R.shuffle(T.names, rnd).slice(0, 2), event: some(T.events), day: some(T.days),
      time: String(7 + Math.floor(rnd() * 4)),
    friend: some(Art.FRIENDS), price: [0, 1, 2].map(() => String(2 + Math.floor(rnd() * 18))) }; };
  // คำตัวอย่างของแต่ละช่อง ใช้กับป้ายที่เกมเตรียมให้ และบอต
  S.eg = (s, id) => { const a = s.eg, n = +id.slice(-1); return { name: a.names[0], name2: a.names[1], like: T.likes[a.like][1],
    like2: T.likes[(a.like + 1) % T.likes.length][1],
    skill: T.skills[s.friend], event: a.event, day: a.day, time: a.time }[id] || (/^item/.test(id) ? a.goods[n] : /^price/.test(id) ? a.price[n] : S.box(s,
      id).word); };
  S.fill = (s, ids) => { if (s.kind === 'pal' && !s.friend) s.friend = s.eg.friend; (ids || S.boxes(s).map((e) => e.id)).forEach((id) => { if (S.done(s,
    id)) return;
    s.v[id] = S.eg(s, id); s.ok[id] = true; }); return s; };
  // ที่ว่างให้วางรูปในป้ายตัวอย่าง และให้บอต
  S.free = (s) => (s.kind === 'menu' ? [[640, 180], [640, 286]] : s.kind === 'main' && s.duo ? [[400, 270], [560, 270]] : s.kind === 'pal' ? [[250, 280],
    [380, 280]] : s.kind === 'school' ? [[560, 270], [660, 90]]
    : [[470, 280], [600, 280]]);
  S.decor = (s, n) => { while (s.pics.length < n) { const [x, y] = S.free(s)[s.pics.length]; s.pics.push({ w: s.tray[s.pics.length], x, y }); } return s; };
  S.name = (s) => T.file[s.kind](s.kind === 'pal' ? T.friends[s.friend || s.eg.friend] : s.eg.names[0]);
  S.keep = (s, name) => { if (s.file && s.file !== name) delete S.files[s.file]; s.file = name; s.dirty = false; S.files[name] = s; };

  S.clear = () => { S.now = null; S.all = {}; S.files = {}; Game.desktop.files[T.where] = []; }; // คนใหม่มาเล่น ป้ายของคนก่อนต้องหาย

  // ---- ภาพ
  S.pic = (c, w, x, y, s) => Game.store.pic(c, w, x, y, s);
  // พื้นป้าย ตัวหนังสือคงที่ และรูปประจำแบบ มุมซ้ายบนอยู่ที่ 0,0
  S.base = (c, s) => { S.layout(s).forEach((e) => { if (e.t !== undefined) U.text(c, e.t, e.x, e.y, e.size, e.col, 'left'); });
    if (s.kind === 'pal' && s.friend) U.face(c, s.friend, 590, 150, 250); if (s.kind === 'menu') s.goods.forEach((w, i) => S.pic(c, w, 60, 124 + i * 88, 74));
      };
  S.draw = (c, s) => { S.base(c, s); S.boxes(s).forEach((e) => { const t = s.v[e.id] || ''; U.text(c, t, e.x, e.y, S.fit(t, e.w, e.size), S.col(s, e),
    'left'); });
    s.pics.forEach((p) => S.pic(c, p.w, p.x, p.y, S.PIC)); };
  // ป้ายใส่กรอบไม้ กลางป้ายอยู่ที่ 0,0 กว้าง w  วาดเก็บไว้ เรียกทุกเฟรมได้
  S.board = (c, s, x, y, w) => { const key = JSON.stringify([s.v, s.hue, s.friend, s.pics, s.kind, s.duo]), W = S.W + 60, H = S.H + 60;
    if (!s.img || s.key !== key) {
    const [v, d] = Art.paper.canvas(W * 1.2, H * 1.2); d.scale(1.2, 1.2); P(d, B(8, 6, W - 16, H - 20, 16), '#a8683c', 10);
    P(d, B(20, 18, W - 40, H - 44, 10), '#fffdf4', 3); d.save(); d.beginPath(); d.rect(20, 18, W - 40, H - 44); d.clip(); d.translate(30, 22); S.draw(d, s);
      d.restore();
    Object.defineProperty(s, 'img', { value: v, writable: true, configurable: true }); s.key = key; } c.drawImage(s.img, x - w / 2, y - (w * H) / W / 2, w,
      (w * H) / W); };
  // ภาพย่อบนการ์ดเลือกแบบ ตัวหนังสือใหญ่พอให้อ่านออก
  const RED = S.HUES[0], TEAL = S.HUES[2], MINI = {
    main: (c) => { U.text(c, `${T.me} ${T.names[0]}`, 0, -26, 40, RED); U.text(c, T.hello, -46, 46, 34, TEAL); S.pic(c, 'แมว', 68, 28, 84); },
    pal: (c) => { U.text(c, `${T.pal} ${T.friends.owl}`, 0, -26, 37, RED); U.text(c, T.hi, -62, 46, 38, TEAL); U.face(c, 'owl', 52, 20, 124); },
    menu: (c) => { U.text(c, T.shop, 0, -36, 34, RED); [['กล้วย', '5'], ['ไข่', '8']].forEach(([w, n], i) => { S.pic(c, w, -86, 6 + i * 46, 44);
      U.text(c, w, -56, 16 + i * 46, 32,
      PL, 'left'); U.text(c, n, 86, 16 + i * 46, 34, TEAL); }); },
    school: (c) => { U.text(c, T.event + T.events[0], 0, -26, 38, RED); U.text(c, `9 ${T.hour}`, -46, 46, 34, TEAL); S.pic(c, 'ว่าว', 66, 26, 86); }
  };
  S.card = (kind) => (c) => { P(c, B(-126, -92, 252, 180, 12), '#a8683c', 8); P(c, B(-117, -83, 234, 162, 8), '#fffdf4', 2); MINI[kind](c); };
})();
