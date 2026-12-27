// ด่าน 2 บ้านช่างเคาะ: เคาะประตู ลิฟต์ช่าง กระเป๋าเครื่องมือ จอจริง  ท่าทั้งหมดอยู่ใน js/acts.js
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, shuffle = Game.rounds.shuffle, Z = Game.config.zones, F = Game.stage.acts.liftAt.base;
  const mole = (c, mood, x, y, w) => c.drawImage(Art.friend('mole', mood).img, x - w / 2, y - w / 2, w, w), icon = (c, on) => mole(c, on ? 'awake' : 'sleep',
    0, -8, 150);
  const wab = (S, c, s) => s.duo || S.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', 108, 262, 1.16, s.hop(1));
  // ประตู 5 แบบ สองแบบหลังเป็นกระดิ่ง
  const DOORS = [['knock', 0], ['knock', 1], ['knock', 2], ['bell', 2], ['bell', 0]];
  const door = (c, k, kind) => { const [n, col] = DOORS[kind]; c.save(); c.translate(0, 118); D.door(k === 'on' ? 'open' : n, col)(c); c.restore();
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
    return sizes.map((s, i) => { const f = go[i], side = (code >> i) % 2 ? 1 : -1; return { s, f, side, x: 640 + side * Math.round(194 + rnd() * 14),
      y: F[f] - 74 }; }); };
  // ของเสียแขวนบนผนัง ชิ้นไม่ซ้ำกันในฉาก
  const wall = (sizes, avoid, rnd, n, set) => { const m = sizes.length, wide = m > 1 ? (m > 3 ? 660 : 580) / (m - 1) : 0, up = set % 2, kinds = shuffle([0, 1,
    2, 3, 4, 5], rnd),
    at = shuffle(sizes.map((_, i) => i), rnd), list = ['paint', 'fix', 'wash']; return sizes.map((s, i) => { const need = D.NEED[kinds[i]],
      drop = Z.s2z3.list[n] < 3 ? shuffle(list.filter((k) => k !== need), rnd)[0] : ''; // เมนู 2 ตัวเลือกตัดตัวหลอกออกหนึ่ง
      return { s, kind: kinds[i], need, side: rnd() > 0.5 ? 1 : -1, list: list.filter((k) => k !== drop),
        x: Math.round(640 + (at[i] - (m - 1) / 2) * wide + (rnd() - 0.5) * 30),
        y: Math.round(((at[i] + up) % 2 ? 236 : 340) + (rnd() - 0.5) * 24) }; }); };

  // ---- จอจริง: แฟ้มกับรูปสุ่มจากชุดโจทย์ รูปที่ต้องหาอยู่ล่างสุดจึงต้องเลื่อน
  const J = Game.text.desk.job, Desk = Game.desktop, inside = (f) => { const w = Desk.pc && Desk.pc.querySelector('.win.act');
    return !!w && w.dataset.dir === f; };
  const files = (rnd) => { const all = {}; J.folders.forEach((f) => { const p = shuffle(J.pics, rnd), two = p[Math.floor(rnd() * 3)], twin = J.twin(two),
    top = shuffle([...p.slice(0, 6), twin, ...shuffle(J.notes, rnd).slice(0, 2)], rnd); // แถวบน ๆ มีรูปซ้ำ แถวล่างมีรูปที่ต้องหา
    all[f] = { twin, deep: p.slice(8, 11), list: [...top, ...p.slice(6)].map((n) => [J.notes.includes(n) ? 'note' : 'photo', n]) }; }); return all; };
  const task = (kind, f, box, n) => { const want = kind === 'open' ? f : kind === 'find' ? n : box.twin, step = () => (inside(f) || kind === 'open' ? want : f);
    const how = () => (step() === want && kind === 'del' ? 'right' : 'double'); // ท่าที่ต้องใช้ตอนนี้
    return { ask: kind === 'del' ? J.del(f) : kind === 'open' ? J.open(f) : J.find(f, n), at: want, now: step, how,
      ok: (e) => { if (e.do === 'open') return e.id === want && kind !== 'del' ? true : e.id === undefined || e.id === f ? null : false;
        if (e.do === 'right') return how() === 'right' && e.id === want ? null : false; if (e.do !== 'file') return null;
        if (e.act !== 'del' || e.id !== want || kind !== 'del') return false; Desk.drop(f, want); return true; },
      bot: () => { const to = step(), p = Desk.at(to), menu = Desk.pc.querySelector('.ctx:not([hidden]) [data-act=del]'); if (!p) return null;
        if (menu) { const r = Desk.where(menu); return [{ do: 'click', x: r.x, y: r.y }];
          } const w = p.low && Desk.where(Desk.pc.querySelector('.win.act .files'));
        if (w) return [{ do: 'wheel', x: w.x, y: w.y, dy: 200 }];
        return [{ do: how() === 'right' ? 'right' : 'dblclick', x: p.x, y: p.y }]; } }; };

  Game.stage.add('s2', {
    set: 's2',
    zones: {
      z1: { act: 'knock', duo: 'porch', ways: { main: {} }, kinds: 5, box: [168, 236], firstY: 372, layout: street, leave: 'down', look: door, icon,
        props: [{ art: 'toolrack', x: -330, z: 1.95, k: 1.1, at: 0.3 }, { art: 'bench', x: 520, z: 1.5, k: 1, at: 0.6 }],
        cast: (c, S, s) => { wab(S, c, s); if (s.fin) S.friend(c, 'mole', 'awake', 180, 1010, 1.12, s.hop(0)); } },
      z2: { act: 'lift', duo: 'gate', ways: { main: {} }, keep: true, layout: tower, leave: 'down', icon, // keep = เป้าลองเองไม่ต้องย้ายมากลางจอ
        look: (c, k) => { c.save(); c.translate(0, 76); D.ledge(c); c.restore(); if (k === 'on') { c.save(); c.translate(0, 22); c.scale(0.8, 0.8);
          D.lamp(c, true); c.restore(); } else mole(c, 'sleep', 0, 8, 156); },
        props: [{ art: 'shaft', x: 0, z: 1.12, k: 1.12, h: 440 }, { art: 'toolrack', x: -470, z: 1.95, at: 0.3 }],
        cast: (c, S, s) => wab(S, c, s) },
      z3: { act: 'tool', duo: 'steady', ways: { main: {} }, kinds: 6, layout: wall, firstY: 290, look: (c, k, kind) => D.broken(kind, k === 'on')(c),
        icon: (c, on) => { c.scale(0.62, 0.62); D.broken(0, on)(c); },
        props: [{ art: 'bench', x: -60, z: 1.35, k: 1.05 }, { art: 'toolrack', x: 430, z: 1.95, k: 1.1, at: 0.5 }],
        cast: (c, S, s) => { wab(S, c, s); S.friend(c, 'mole', 'awake', 180, 1010, 1.12, s.hop(0)); } },
      z4: { ways: { main: {} }, right: true, desk: () => ({ icons: ['pc', 'bin', ...J.folders.map((n) => ({ art: 'folder', name: n, id: n }))],
        pins: ['explorer', 'web', 'paint'], fileMenu: ['open', 'copy', 'del', 'name'] }),
        tasks: (n, rnd, desk, again, set) => { const all = files(rnd), dirs = shuffle(J.folders, rnd), kinds = ['open', 'find', 'del', 'find', 'del'], out = [];
          dirs.forEach((f) => { Desk.files[f] = all[f].list; }); const from = set % 3;
          for (let i = 0; i < n; i++) { const f = dirs[(i + from) % 3]; out.push(task(kinds[i], f, all[f], all[f].deep[i % 3])); } return out; },
        props: [{ art: 'toolrack', x: -480, z: 1.95, k: 1.1 }, { art: 'bench', x: 470, z: 1.5 }],
        cast: (c, S, s) => { wab(S, c, s); if (s.fin) S.friend(c, 'mole', 'awake', 180, 1010, 1.12, s.hop(0)); } }
    }
  });
})();
