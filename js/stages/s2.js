// ด่าน 2 บ้านช่างเคาะ: เคาะประตู ลิฟต์ช่าง กระเป๋าเครื่องมือ จอจริง  ท่าทั้งหมดอยู่ใน js/acts.js
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, shuffle = Game.rounds.shuffle, Z = Game.config.zones, F = Game.stage.acts.liftAt.base;
  const mole = (c, mood, x, y, w) => c.drawImage(Art.friend('mole', mood).img, x - w / 2, y - w / 2, w, w), icon = (c, on) => mole(c, on ? 'awake' : 'sleep',
    0, -8, 150);
  const wab = (S, c, s) => s.duo || S.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', 108, 262, 1.16, s.hop(1));
  // ประตู 5 แบบ สองแบบหลังเป็นกระดิ่ง
  const DOORS = [['knock', 0], ['knock', 1], ['knock', 2], ['bell', 2], ['bell', 0]];
  const door = (c, k, kind, sym) => { const [n, col] = DOORS[kind]; c.save(); c.translate(0, 118); D.door(k === 'on' ? 'open' : n, col, sym)(c); c.restore();
    if (k === 'on') { c.save(); c.beginPath(); c.rect(-69, -100, 138, 218); c.clip(); mole(c, 'awake', 0, 48, 168); c.restore(); } };
  // ประตูตั้งเรียงบนพื้น หน้าหลังเหลื่อมกันนิดหน่อย ลำดับที่ต้องเปิดสลับไปมา  ฉาก 1 มีแต่ห่วง ฉาก 2 กระดิ่ง 1-2 บาน ฉาก 3 กระดิ่ง 2-3 บาน
  const street = (sizes, avoid, rnd, n, set) => { const m = sizes.length, wide = Math.min(210, 660 / Math.max(1, m - 1)), up = set % 2,
    bells = n < 2 ? 0 : n - 1 + (set % 3 > 0), kind = shuffle(sizes.map((_, i) => i < bells), rnd), at = shuffle(sizes.map((_, i) => i), rnd);
    return sizes.map((s, i) => { const bell = kind[i], x = (m > 1 ? 690 : 640) + (at[i] - (m - 1) / 2) * wide + (rnd() - 0.5) * 20;
      return { s, bell, kind: bell ? 3 + Math.floor(rnd() * 2) : Math.floor(rnd() * 3), x: Math.round(x),
        y: Math.round(((at[i] + up) % 2 ? 494 : 516) - s * 1.18) }; }); };
  // ช่างอยู่ชั้นละคน ฉาก 1-2 ไปชั้นติดกัน ฉาก 3-4 เริ่มข้ามชั้น  code = ลำดับชั้นกับฝั่งซ้ายขวา 16 แบบ คนละเลขชุดได้คนละแบบเสมอ
  const ORDER = [[[0, 1, 2], [2, 1, 0]], [[0, 1, 2], [2, 1, 0]], [[1, 2, 0], [1, 0, 2]], [[0, 2, 1], [2, 0, 1]]];
  const tower = (sizes, avoid, rnd, n, set) => { const code = (set * 5 + n * 3) % 16, go = n ? ORDER[n - 1][code >> 3] : [1];
    return sizes.map((s, i) => { const f = go[i], side = (code >> i) % 2 ? 1 : -1; return { s, f, side, kind: +(side > 0),
      x: 640 + side * Math.round(194 + rnd() * 14),
      y: F[f] - 74 }; }); };
  // ของเสียแขวนบนผนัง ชิ้นไม่ซ้ำกันในฉาก
  const wall = (sizes, avoid, rnd, n, set) => { const m = sizes.length, wide = m > 1 ? (m > 3 ? 660 : 580) / (m - 1) : 0, up = set % 2, kinds = shuffle([0, 1,
    2, 3, 4, 5], rnd),
    at = shuffle(sizes.map((_, i) => i), rnd), list = ['paint', 'fix', 'wash']; return sizes.map((s, i) => { const need = D.NEED[kinds[i]],
      drop = Z.s2z3.list[n] < 3 ? shuffle(list.filter((k) => k !== need), rnd)[0] : ''; // เมนู 2 ตัวเลือกตัดตัวหลอกออกหนึ่ง
      return { s, kind: kinds[i], need, side: rnd() > 0.5 ? 1 : -1, list: list.filter((k) => k !== drop),
        x: Math.round(640 + (at[i] - (m - 1) / 2) * wide + (rnd() - 0.5) * 30),
        y: Math.round(((at[i] + up) % 2 ? 236 : 340) + (rnd() - 0.5) * 24) }; }); };

  // ---- วิธีเล่นซ้ำ (js/rounds-order.js)
  const U = Art.board, Q = Art.paper, V = Art.view, T = Game.text, L = Game.stage.acts.liftAt, title = (id) => T.slip[id], line = (c, s, x) => U.text(c, s,
    x, 11, 30, U.PLUM, 'left');
  // ใบนัด: รูปหน้าบ้าน 6 รูป รูปไหนเป็นห่วงหรือกระดิ่งเปลี่ยนตามชุดโจทย์  ชนิดเป้า = รูป * 5 + แบบประตู
  const homeKind = (j, set) => j * 5 + ((j + set) % 5), homes = ({ len, all, size }, rnd, n, set) => {
    const wide = Math.min(172, 680 / all), s = Math.min(size, Math.floor(wide / 1.76)), at = shuffle([...Array(all).keys()], rnd); let pick;
    // สองบานแรกในใบนัดต้องมีทั้งห่วงและกระดิ่ง เด็กจึงต้องดูเองทุกครั้ง
    do pick = shuffle([0, 1, 2, 3, 4, 5], rnd); while (homeKind(pick[0], set) % 5 > 2 === homeKind(pick[1], set) % 5 > 2);
    return { list: at.map((p, i) => { const kind = homeKind(pick[i], set); return { s, kind, bell: kind % 5 > 2, ask: D.marks[pick[i]],
      x: Math.round(744 + (p - (all - 1) / 2) * wide + (rnd() - 0.5) * 6), y: Math.round((p % 2 ? 498 : 512) - s * 1.18) }; }),
    order: [...Array(len).keys()] }; };
  // ขบวนช่าง: ห่วง 3 บาน กระดิ่ง 1 บาน สลับที่ทุกขบวน หมวกเหนือประตูบอกว่าใครจะออกมา
  const band = ({ size }, rnd, n, set) => { const at = shuffle([0, 1, 2, 3], rnd), bell = 3 + (set % 2);
    return { list: at.map((p, i) => ({ s: size, kind: i < 3 ? i : bell, bell: i === 3, x: Math.round(472 + p * 170 + (rnd() - 0.5) * 16),
      y: Math.round((p % 2 ? 330 : 322) + (rnd() - 0.5) * 6) })) }; };
  const slot = (i) => 300 + i * 118, soft = (u) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
  // ช่างเดินจากประตูมาเข้าแถว ครบแล้วเดินพาเหรดไปทางขวา มีกระดาษโปรย
  const parade = (c, st, up) => { const fin = st.phase !== 'play', go = fin ? st.t - st.show : 0, still = Game.scene.lite; if (st.phase === 'over') return;
    st.targets.forEach((t, i) => { if (t.show >= 1) U.put(c, 'hat' + i, 120, 70, t.x, t.y - 1.2 * t.s - 24 + up - (t.jump && !still ? Math.sin(t.jump * 3.14)
      * 14 : 0), 0.74, D.cap(i)); });
    for (let i = fin ? 9 : st.made.length; i < st.plan.len(); i++) { c.setLineDash([10, 9]); c.strokeStyle = 'rgba(255,246,214,.65)'; c.lineWidth = 5;
      V.disc(slot(i), 600 + up, 40, 11)(c); c.stroke(); c.setLineDash([]); }
    st.made.forEach((m, i) => { const u = still ? 1 : (st.t - m.at) / 0.9, e = soft(u), x = m.t.x + (slot(i) - m.t.x) * e + Math.min(130, go * 52),
      hop = still ? 0 : fin ? Math.abs(Math.sin(go * 5 + i * 1.57)) * 18 : u < 1 ? Math.abs(Math.sin(u * 12.6)) * 12 : 0, k = 0.5 + 0.28 * e;
      U.put(c, ['worker', m.k, m.tool].join(), 260, 260, x, 420 + 186 * e - 64 * k + up - hop, k, (d) => { d.translate(0, 64);
        D.worker(m.k, m.tool)(d); }); });
    if (fin) for (let i = 0; i < 40; i++) { const y = still ? 110 + ((i * 131) % 330) : 100 + ((i * 131 + go * (80 + (i % 5) * 18)) % 420); c.save();
      c.translate(210 + ((i * 397) % 860), y); c.rotate(i + (still ? 0 : go * 2)); c.fillStyle = D.CAP[i % 4]; c.fillRect(-8, -4, 16, 8); c.restore(); } };
  // ประตูเปิดแล้วเห็นบ้านว่าง เพราะช่างออกมาเข้าแถวแล้ว
  const row = { layout: band, above: parade, slot, duo: 'gear', shown: T.parade,
    look: (c, k, kind) => { if (k !== 'on') { door(c, k, kind); return; } c.save(); c.translate(0, 118); D.door('open', DOORS[kind][1])(c); c.restore(); },
    card: (c) => [0, 1, 3].forEach((k, i) => { c.save(); c.translate(-62 + i * 62, 54); c.scale(0.5, 0.5); D.worker(k, [1, 3, 4][i])(c); c.restore(); }),
    cast: (c, S, s) => { if (!s.duo) Game.duo.fly(c, 232, 400, 96, s.fin || s.clear ? 'happy' : 'normal', s.t); } };
  // ชั้นละหนึ่งคน go = ลำดับชั้น  code เลือกลำดับกับฝั่ง คนละชุดได้คนละแบบ
  const PERM = [[0, 2, 1], [1, 0, 2], [2, 1, 0], [0, 1, 2], [2, 0, 1], [1, 2, 0]], stops = ({ len, size }, rnd, n,
    set) => { const code = (set * 7 + n * 5) % 48,
    go = PERM[code % 6], bits = code >> 3; return { list: go.slice(0, len).map((f, i) => { const side = (bits >> i) % 2 ? 1 : -1;
    return { s: size, f, side, kind: +(side > 0), ask: f + 1, x: 640 + side * Math.round(194 + rnd() * 14), y: F[f] - 74 }; }) }; };
  const ledge = (c) => { c.save(); c.translate(0, 76); D.ledge(c); c.restore(); };
  // ตัว z ลอยขึ้นจากช่างที่หลับ ผลัดกันกรน เห็นได้แม้อยู่ในที่มืด
  const snore = (c, st) => { const up = st.targets.filter((t) => !t.done); if (st.phase !== 'play') return; up.forEach((t, i) => { for (let k = 0; k < 3; k++) {
    const u = Scene.lite ? 0.35 + k * 0.2 : (st.t * 0.32 + k * 0.33 + i * 0.5) % 1; c.globalAlpha = Math.sin(u * 3.14) * 0.95 * t.show;
    U.put(c, 'zz' + k, 60, 60, t.x - t.side * (20 + u * 60), t.y - 20 - u * 74, 0.7 + u * 0.6, (d) => U.text(d, 'z', 0, 12, 42, '#cfe4ff')); } });
  c.globalAlpha = 1; };

  // บ้านทาสี 6 ส่วน  st.kit = { x ตรงกลางบ้าน, want สีในรูป, paint สีที่ทาไว้แล้ว }  t.box = พื้นที่คลิก ผนังอยู่หลังส่วนอื่น
  const Scene = Game.scene, PART = Object.keys(D.hutAt), HUES = Object.keys(D.PAINT), YARD = 556, hue = (st) => { const o = { ...st.kit.paint };
    st.targets.forEach((t) => { if (t.pick) o[t.part] = t.pick; }); return o; };
  const parts = (x, names) => names.map((part) => { const [a, b, w, h] = D.hutAt[part]; return { s: 60, part, x: x + a, y: YARD + b, back: +(part === 'wall'),
    box: part === 'wall' ? [260, 214, 0, 79] : [w, h] }; });
  const spotX = (n, set) => 612 + ((set * 5 + n * 17) % 48) * 2;
  const copyHut = ({ len }, rnd, n, set) => { const x = spotX(n, set), want = {}; let last = '';
    PART.forEach((p) => { want[p] = last = shuffle(HUES.filter((h) => h !== last), rnd)[0]; }); // ส่วนที่ติดกันไม่ใช่สีเดียวกัน
    const todo = shuffle(PART, rnd).slice(0, len), paint = {}; PART.forEach((p) => { if (!todo.includes(p)) paint[p] = want[p]; });
    return { kit: { x, want, paint }, list: parts(x, todo).map((t) => ({ ...t, need: want[t.part],
      list: [want[t.part]].concat(shuffle(HUES.filter((h) => h !== want[t.part]), rnd).slice(0, 2)).sort((a, b) => HUES.indexOf(a) - HUES.indexOf(b)) })) }; };
  const ownHut = (o, rnd, n, set) => { const x = spotX(n, set); return { kit: { x, want: {}, paint: {}, spots: [[x - 206, YARD - 118], [x - 118, YARD - 318],
    [x + 212, YARD - 226], [x + 226, YARD - 40]] }, list: parts(x, PART).map((t) => ({ ...t, need: HUES[Math.floor(rnd() * 5)], list: HUES })) }; };
  let sheet = null, face = ''; const hut = (c, st, up) => { const o = hue(st), key = JSON.stringify(o); // วาดใหม่เมื่อสีเปลี่ยนเท่านั้น
    if (!sheet || face !== key) { const [v, d] = Q.canvas(480, 420); d.translate(280, 390); D.hut(o)(d); sheet = v; face = key; }
    c.fillStyle = 'rgba(16,6,44,.4)'; V.disc(st.kit.x - 30, YARD + up, 220, 15)(c); c.fill(); c.drawImage(sheet, st.kit.x - 280, YARD - 390 + up, 480, 420); };
  // ของแต่งบ้านของคนแป้น และต๊อกเดินเข้าบ้านเมื่อเสร็จ
  const DECK = [null, (d) => { d.scale(0.66, 0.66); D.bloom(true, 0)(d); }, (d) => { d.scale(0.8, 0.8); D.starDraw(d); }, (d) => { d.scale(0.5, 0.5);
    D.lamp(d, true); }];
  const moveIn = (c, st, up) => { if (st.phase === 'over') return; (st.deck || []).forEach((v, i) => { const k = v && ((v - 1 + i) % 3) + 1;
    // แต่ละที่เริ่มจากของคนละอย่าง
    if (k) U.put(c, 'deck' + k, 130, 130, st.kit.spots[i][0],
    st.kit.spots[i][1] + up, 1, DECK[k]); });
  const fin = st.phase !== 'play', u = fin ? Math.min(1, (st.t - Math.max(...st.targets.map((t) => t.at || 0))) / 1.1) : 0, e = u * u * (3 - 2 * u),
    x = 1010 + (st.kit.x - 54 - 1010) * e, w = 176 - 66 * e; if (u >= 1) { c.fillStyle = '#ffe28a'; V.box2(st.kit.x - 88, YARD - 124 + up, 68, 124, [34, 34, 0,
    0])(c); c.fill(); } mole(c, 'awake', x, YARD - 0.42 * w - (Scene.lite ? 0 : Math.abs(Math.sin(u * 15.7)) * 14) + (u >= 1 ? up : 0), w); };
  const hutIcon = (c, on) => { c.translate(18, 46); c.scale(0.32, 0.32); D.hut(on ? { roof: 'red', wall: 'yellow', door: 'blue', win: 'green', chim: 'blue',
    fence: 'green' } : {})(c); };

  // ---- จอจริง: แฟ้มกับรูปสุ่มจากชุดโจทย์ รูปที่ต้องหาอยู่ล่างสุดจึงต้องเลื่อน
  const J = Game.text.desk.job, Desk = Game.desktop, inside = (f) => { const w = Desk.pc && Desk.pc.querySelector('.win.act');
    return !!w && w.dataset.dir === f; };
  const files = (rnd) => { const all = {}; J.folders.forEach((f) => { const p = shuffle(J.pics, rnd), two = p[Math.floor(rnd() * 3)], twin = J.twin(two),
    top = shuffle([...p.slice(0, 6), twin, ...shuffle(J.notes, rnd).slice(0, 2)], rnd); // แถวบน ๆ มีรูปซ้ำ แถวล่างมีรูปที่ต้องหา
    all[f] = { twin, deep: p.slice(8, 11), list: [...top, ...p.slice(6)].map((n) => [J.notes.includes(n) ? 'note' : 'photo', n]) }; }); return all; };
  const task = (kind, f, box, n) => { const want = kind === 'open' ? f : kind === 'find' ? n : box.twin, picked = () => { const m = Desk.pc &&
    Desk.pc.querySelector('.ctx:not([hidden]) [data-act=del]'),
      s = m && Desk.pc.querySelector('.win.act .files .sel'); return !!s && s.dataset.id === want; }, // คลิกขวาที่รูปที่ถูกแล้ว เมนูเปิดอยู่
      step = () => (!inside(f) && kind !== 'open' ? f : kind === 'del' && picked() ? 'menu:del' : want), low = () => { const p = Desk.at(want);
        return !!p && !!p.low; };
    // ขั้นในป้าย  ครั้งแรกบอกชื่อรูปที่ซ้ำ ข้อลองเองให้หาเอง
    const plan = [{ k: 'open', pic: 'folder-' + f, say: J.open(f) }, ...(kind === 'find' ? [{ k: 'roll', pic: 'wheel', say: J.roll(n) },
      { k: 'open', pic: 'photo-' + n,
      say: J.pick(n) }] : kind === 'del' ? [{ k: 'right', pic: () => Art.deskPic('photo', want), say: J.right(want), card: 'del1' },
        { k: 'menu', pic: 'menu', say: J.gone }] : [])];
    const on = () => (kind === 'open' || !inside(f) ? 0 : kind === 'find' ? (low() ? 1 : 2) : picked() ? 2 : 1);
    const how = () => (kind !== 'del' || step() === f ? 'double' : step() === want ? 'right' : 'left'); // ท่าที่ต้องใช้ตอนนี้
    return { ask: kind === 'del' ? J.del(f) : kind === 'open' ? J.open(f) : J.find(f, n), at: want, now: step,
      pic: Art.deskPic('folder', f) + (kind === 'find' ? `<i>➜</i>${Art.deskPic('photo', n)}` : ''), // ป้ายตอนลองเอง: แฟ้มไหน รูปไหน
      how, plan, on,
      ok: (e) => { if (e.do === 'open') return e.id === want && kind !== 'del' ? true : e.id === undefined || e.id === f ? null : false;
        if (e.do === 'right') return kind === 'del' && inside(f) && e.id === want ? null : false; if (e.do !== 'file') return null;
        if (e.act !== 'del' || e.id !== want || kind !== 'del') return false; Desk.drop(f, want); return true; },
      bot: () => { const to = step() === 'menu:del' ? want : step(), p = Desk.at(to), menu = Desk.pc.querySelector('.ctx:not([hidden]) [data-act=del]');
        if (!p) return null;
        if (menu) { const r = Desk.where(menu); return [{ do: 'click', x: r.x, y: r.y }];
          } const w = p.low && Desk.where(Desk.pc.querySelector('.win.act .files'));
        if (w) return [{ do: 'wheel', x: w.x, y: w.y, dy: p.low * 200 }];
        return [{ do: how() === 'right' ? 'right' : 'dblclick', x: p.x, y: p.y }]; } }; };

  Game.stage.add('s2', {
    set: 's2',
    zones: {
      z1: { act: 'knock', duo: 'porch', ways: { main: {},
        order: { kinds: (set) => [0, 1, 2, 3, 4, 5].map((j) => homeKind(j, set)), look: (c, k, kind) => door(c, k, kind % 5, D.marks[Math.floor(kind / 5)]),
          layout: homes, page: { title: title('s2z1'), row: (c, t) => D.mark(t.ask, 0, 0, 0.72)(c) } },
        make: row }, kinds: 5, box: [168, 236], firstY: 372, layout: street,
          leave: 'down', look: (c, k, kind) => door(c, k, kind), icon,
        props: [{ art: 'toolrack', x: -330, z: 1.95, k: 1.1, at: 0.3 }, { art: 'bench', x: 520, z: 1.5, k: 1, at: 0.6 }],
        cast: (c, S, s) => { wab(S, c, s); if (s.fin) S.friend(c, 'mole', 'awake', 180, 1010, 1.12, s.hop(0)); } },
      z2: { act: 'lift', duo: 'gate', ways: { main: {},
        order: { layout: stops, cargo: true, nums: true, page: { title: title('s2z2'), row: (c, t) => line(c, T.floor(t.ask), -32) },
          look: (c) => { ledge(c); mole(c, 'awake', 0, 8, 156); }, icon: (c, on) => { c.globalAlpha = on ? 1 : 0.4; c.scale(0.8, 0.8); D.parcel(0)(c); } },
        dark: { layout: (sizes, avoid, rnd, n, set) => stops({ len: 3, size: sizes[0] }, rnd, n, set).list, duo: 'beam', above: snore,
          beam: (st) => ({ x: L.x, y: F[0] + ((F[2] - F[0]) * st.lift.y) / 2 - 64, r: Game.config.zones.s2z2.dark.light[Game.rounds.level('s2z2')] }),
          holes: [[L.gear[0], L.gear[1], 150]] } }, keep: true, layout: tower, leave: 'down', icon, // keep = เป้าลองเองไม่ต้องย้ายมากลางจอ
        kinds: 2, look: (c, k, kind) => { const x = kind ? 72 : -72; ledge(c); Q.line(c, [[x, -56], [x, -40]], 4, '#e8c890'); c.save(); c.translate(x, -24);
          c.scale(0.42, 0.42); D.lamp(c, k === 'on'); c.restore(); if (k !== 'on') mole(c, 'sleep', 0, 16, 132); }, // โคมของชั้นแขวนอยู่ก่อนแล้ว
        props: [{ art: 'shaft', x: 0, z: 1.12, k: 1.12, h: 440 }, { art: 'toolrack', x: -470, z: 1.95, at: 0.3 }],
        cast: (c, S, s) => wab(S, c, s) },
      z3: { act: 'tool', duo: 'steady', ways: { main: {},
        order: { any: true, bare: true, kinds: 1, look: () => 0, layout: copyHut, under: hut, icon: hutIcon,
          page: { title: title('s2z3'), w: 226, h: 250, pic: (c, st, w, h) => { c.translate(w / 2 + 20, h - 22); c.scale(0.44, 0.44); D.hut(st.kit.want)(c);
            } } },
        make: { bare: true, kinds: 1, look: () => 0, layout: ownHut, under: hut, above: moveIn, duo: 'deck', decks: 3, cast: (c, S, s) => wab(S, c, s),
          take: (t, st) => { const i = st.targets.findIndex((o) => !o.pick); if (i >= 0) st.next = i; },
            made: (st) => st.targets.filter((t) => t.pick).length } }, kinds: 6, layout: wall, firstY: 290, look: (c, k, kind) => D.broken(kind, k === 'on')(c),
        icon: (c, on) => { c.scale(0.62, 0.62); D.broken(0, on)(c); },
        props: [{ art: 'bench', x: -60, z: 1.35, k: 1.05 }, { art: 'toolrack', x: 430, z: 1.95, k: 1.1, at: 0.5 }],
        cast: (c, S, s) => { wab(S, c, s); S.friend(c, 'mole', 'awake', 180, 1010, 1.12, s.hop(0)); } },
      z4: { ways: { main: {} }, right: true, desk: () => ({ icons: ['pc', 'bin', ...J.folders.map((n) => ({ art: 'folder', name: n, id: n }))],
        pins: ['explorer', 'web', 'paint'], fileMenu: ['open', 'copy', 'del', 'name'] }),
        tasks: (n, rnd, desk, again, set) => { const all = files(rnd), dirs = shuffle(J.folders, rnd), kinds = ['open', 'find', 'del', 'find', 'del'], out = [];
          dirs.forEach((f) => { Desk.files[f] = all[f].list; }); const from = set % 3;
          for (let i = 0; i < n; i++) { const f = dirs[(i + from) % 3]; out.push(Desk.neat(task(kinds[i], f, all[f], all[f].deep[i % 3]))); } return out; },
        props: [{ art: 'toolrack', x: -480, z: 1.95, k: 1.1 }, { art: 'bench', x: 470, z: 1.5 }],
        cast: (c, S, s) => { wab(S, c, s); if (s.fin) S.friend(c, 'mole', 'awake', 180, 1010, 1.12, s.hop(0)); } }
    }
  });
})();
