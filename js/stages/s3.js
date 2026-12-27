// ด่าน 3 สวนผลไม้: เก็บลงตะกร้า ลากใส่รถ ไปตลาด จอจริง  ท่าทั้งหมดอยู่ใน js/drag.js
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, shuffle = Game.rounds.shuffle, Z = Game.config.zones, A = Game.stage.acts;
  const KIND = ['apple', 'pear', 'plum'], own = { bare: true, kinds: 1, look: () => 0 }; // own = ท่าวาดของเองทั้งหมด
  const wab = (S, c, s) => s.duo || S.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', 108, 262, 1.16, s.hop(1));
  // ผลไม้ n ผล มีครบทุกชนิดใน list อย่างน้อยอย่างละผล
  const mix = (n, list, rnd) => shuffle([...list, ...Array.from({ length: n }, () => list[Math.floor(rnd() * list.length)])].slice(0, n), rnd);

  // z1: ผลไม้อยู่บนต้น 11 ที่ ตะกร้าเรียงบนพื้น
  const TREE = [[318, 268], [372, 212], [446, 186], [520, 222], [392, 290], [462, 268], [540, 294], [840, 262], [910, 232], [978, 268], [908, 306]],
    ROW = [[640], [610, 810], [560, 745, 930]];
  const orchard = (sizes, avoid, rnd, n, set) => { const m = Z.s3z1.bins[n],
    kinds = shuffle(KIND, rnd).slice(0, m), at = n ? shuffle(TREE, rnd) : [TREE[(set * 4 + 5) % 11]],
    need = mix(sizes.length, kinds, rnd); return { kit: { bins: kinds.map((k, i) => ({ need: k, x: ROW[m - 1][i], y: 520 })) },
    list: sizes.map((s, i) => ({ s, need: need[i], x: at[i][0] + Math.round((rnd() - 0.5) * 2), y: at[i][1] + Math.round((rnd() - 0.5) * 2) })) }; };

  // z2: ผลไม้อยู่ห่างรถตามช่วง far ของฉาก บนต้นหรือตกอยู่บนหญ้า ไม่ทับรถ อืด และวับ
  const CARTS = [[640], [480, 760], [560, 780], [470, 800], [800, 460]], Y = 505,
    CROWN = [[350, 248, 136, 62], [698, 268, 84, 38], [927, 276, 76, 38]], // พุ่มไม้สามต้น
    free = (x, y, cx) => CROWN.some(([a, b, w, h]) => ((x - a) / w) ** 2 + ((y - b) / h) ** 2 < 1) || (y > 440 && x > 370 && Math.abs(x - cx) > 170
    && !(x > cx && x < cx + 350));
  const haul = (sizes, avoid, rnd, n, set) => { const cx = CARTS[n][set % CARTS[n].length] + Math.round((rnd() - 0.5) * 20), [lo, hi] = Z.s3z2.far[n],
    need = mix(sizes.length, KIND, rnd); let list = [];
    const fill = () => { list = []; sizes.forEach((s, i) => { let best = null; for (let k = 0; k < 400; k++) {
      const x = 215 + rnd() * 850, y = 180 + rnd() * 370, d = Math.hypot(x - cx, y - Y + 40); if (!free(x, y, cx) || d < lo || d > hi) continue;
      const room = Math.min(160, ...list.map((o) => Math.hypot(o.x - x, o.y - y))); if (!best || room > best.room) best = { x: Math.round(x), y: Math.round(y),
        d, room }; if (room === 160) break; } list.push({ s, need: need[i], ...best }); }); };
    for (let k = 0; k < 30 && !(list.length && list.every((t) => t.room > t.s + 4)); k++) fill(); // วางใหม่ถ้าชิดกันเกินไป
    return { kit: { cart: { x: cx, y: Y } }, list: list.sort((a, b) => a.d - b.d) }; };

  // z3: ความสูงของทางที่ 7 จุด 0 = ริมรั้ว 1 = หน้าเวที กลับบนล่างได้อีกเท่าตัว
  const WAVE = [[0.9, 0.95, 0.1, 0.1, 0.8, 0.9, 0.5], [0.1, 0.1, 0.9, 0.2, 0.95, 0.3, 0.5], [0.9, 0.2, 0.2, 0.95, 0.9, 0.1, 0.6],
    [0.5, 0, 0.6, 1, 0.3, 0.1, 0.7], [0.2, 0.9, 0.1, 0.9, 0.1, 0.9, 0.6], [0.6, 0.6, 0, 0.7, 1, 0.4, 0.2]];
  const lane = (sizes, avoid, rnd, n, set) => {
    const k = (set * 5 + n * 3) % 12, up = k > 5, h = n ? WAVE[k % 6].map((v) => (up ? 1 - v : v)) : Array(7).fill(0.12 + set * 0.07),
      lv = Game.rounds.level('s3z3'),
      wide = Z.s3z3.wide[n] * (n > 1 ? [1.15, 1, 0.92][lv] : 1), q = h.map((v, i) => [260 + i * 110 + (rnd() - 0.5) * 24, 474 + v * 100 + (rnd() - 0.5) * 8]);
    const all = A.road.trace([[150, q[0][1]], ...q, [1030, 560], [1130, 570]]),
      from = all.findIndex((p) => p[0] >= 264), to = all.findIndex((p) => p[0] >= 850),
      road = all.slice(from, to + 1), L = (road.length - 1) * A.road.step;
    return { kit: { road, tail: all, wide }, list: sizes.map((s, i) => { const d = i === sizes.length - 1 ? L : Math.round(L * ((i + 1) / sizes.length
      + (rnd() - 0.5) * 0.08)), p = A.road.on(road, d), e = A.road.on(road, d - 12), a = Math.atan2(p[1] - e[1], p[0] - e[0]) + 1.571, r = wide / 2 + 12;
    return { s, d, x: Math.round(p[0]), y: Math.round(p[1]), a: [p[0] - Math.cos(a) * r, p[1] - Math.sin(a) * r],
      b: [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r] }; }) }; };
  // คนเดียว: วับบินไปรอที่ไม้กั้นอันถัดไปแล้วยกให้
  const keeper = (c) => { const st = Game.stage.now, i = Math.max(0, st.next), t = st.targets[i], p = i ? st.targets[i - 1] : t,
    u = Math.min(1, i ? (st.t - p.at) / 0.6 : 1), e = Game.scene.lite ? 1 : u * u * (3 - 2 * u), open = A.road.open(st, t);
  Game.duo.fly(c, p.a[0] + (t.a[0] - p.a[0]) * e - 6, p.a[1] + (t.a[1] - p.a[1]) * e - (open ? 74 : 58), 88, open ? 'happy' : 'normal', st.t); };

  // ---- จอจริง: ลากรูปผลไม้ใส่แฟ้ม แฟ้มไกลขึ้นทุกข้อ แล้วลากคลุมบรรทัดในรายการซื้อ
  const J = Game.text.desk.fruit, Desk = Game.desktop, NAME = Object.keys(J.pics), REACH = [[8, 9, 10, 11], [16, 17, 18, 19], [24, 25, 26, 27, 28, 30]];
  const plan = (rnd, set) => { const pics = shuffle(NAME, rnd), from = NAME[set % 6]; // รูปแรกไม่ซ้ำกันในชุดที่ติดกัน
    const three = [from, ...pics.filter((p) => p !== from).slice(0, 2)], dirs = shuffle(J.folders, rnd).slice(0, 2), note = shuffle(J.list, rnd).slice(0, 3);
    return { three, dirs, note, slot: REACH.map((r) => shuffle(r, rnd)[0]), goal: three.map((_, i) => dirs[(i + set) % 2]), line: shuffle([0, 1, 2], rnd) }; };
  const deal = (rnd, again, set) => plan(Game.rounds.rng('s3z4', set, 1), set); // จอกับรายการงานต้องได้ชุดเดียวกัน
  const pull = (p, i) => { const n = J.pics[p.three[i]], f = p.goal[i]; return { pic: 'photo-' + p.three[i], ask: J.drag(n, f), at: n,
    // มีหน้าต่างบังอยู่ ต้องปิดก่อน
    now: () => Desk.last() || n, how: () => (Desk.last() ? 'left' : 'hold'), to: () => (Desk.last() ? null : f),
    begin: () => { for (let k = 0; k < i; k++) Desk.into(J.pics[p.three[k]], p.goal[k]); }, // เล่นต่อจากเดิม รูปที่ทำแล้วอยู่ในแฟ้ม
    ok: (e) => { if (e.do === 'click') return e.id === n ? false : null; if (e.do !== 'drop') return null; // แค่คลิก = ยังไม่รู้ว่าต้องกดค้าง
      if (e.id !== n || e.to !== f) return false; Desk.into(n, f); return true; },
    bot: () => { const a = Desk.at(n), b = Desk.at(f);
      return a && b && [{ do: 'drag', x: a.x, y: a.y, to: [[(a.x + b.x) / 2, (a.y + b.y) / 2], [b.x, b.y]] }]; } }; };
  // คลุมขาดหรือเกินได้หนึ่งตัวอักษร
  const near = (got, want) => { const s = got.trim();
    return s.length >= want.length - 1 && s.length <= want.length + 1 && (want.includes(s) || s.includes(want)); };
  // ยังไม่ได้เปิดรายการซื้อ ก็ต้องดับเบิลคลิกเปิดเองก่อน ข้อสุดท้ายจึงปิดหน้าต่าง
  const sweep = (p, i) => { const s = p.note[p.line[i]][1], open = () => !!Desk.at(s), t = { pic: 'note', at: s, now: () => (open() ? s : J.note),
    ask: () => (open() ? J.mark(s) : J.open(J.note)), how: () => (open() ? 'hold' : 'double'), to: () => (open() ? 'end' : null),
    begin: () => { pull(p, 3).begin(); Desk.notes[J.note] = p.note.map((v) => v[1]); },
    ok: (e) => { if (e.do === 'select') return near(e.text, s);
      return e.do !== 'open' || !e.id ? null : e.id === J.note ? 'step' : false; },
    bot: () => { const a = Desk.at(s), f = Desk.at(J.note);
      if (!a) return f && [{ do: 'dblclick', x: f.x, y: f.y }];
      return [{ do: 'drag', x: a.x - a.r + 1, y: a.y, to: [[a.x, a.y], [a.x + a.r + 3, a.y]] }]; } };
    return i ? Desk.neat(t) : t; };

  Game.stage.add('s3', {
    set: 's3',
    zones: {
      z1: { act: 'carry', duo: 'belt', ways: { main: own }, keep: true, layout: orchard, leave: 'down',
        look: (c) => { c.save(); c.translate(0, 50); D.crate('apple')(c); c.restore(); c.save(); c.translate(0, -48); D.fruit('apple')(c); c.restore(); },
        icon: (c, on) => { c.globalAlpha = on ? 1 : 0.38; c.translate(0, 6); D.fruit('apple')(c); },
        props: [{ art: 'orchard', x: -330, z: 1.5, k: 1.5, h: 380 }, { art: 'orchard', x: 520, z: 1.95, k: 1.3, h: 380 }],
        cast: (c, S, s) => { wab(S, c, s); if (s.fin) S.friend(c, 'snail', 'awake', 230, 1010, 1.05, s.hop(0)); } },
      z2: { act: 'drag', duo: 'haul', ways: { main: own }, keep: true, layout: haul, leave: 'up',
        look: (c) => { c.translate(-10, 58); c.scale(0.86, 0.86); D.cart(5)(c); },
        icon: (c, on) => { c.globalAlpha = on ? 1 : 0.38; c.translate(0, 6); D.fruit('pear')(c); },
        props: [{ art: 'orchard', x: -420, z: 1.45, k: 1.5, h: 380 }, { art: 'orchard', x: 560, z: 1.95, k: 1.2, h: 380 },
          { art: 'orchard', x: 120, z: 2.05, k: 1.4, h: 380 }], cast: (c, S, s) => wab(S, c, s) },
      z3: { act: 'road', duo: 'bar', ways: { main: own }, keep: true, layout: lane, leave: 'down',
        look: (c) => { D.stall(c); }, icon: (c, on) => { c.globalAlpha = on ? 1 : 0.38; c.translate(-8, 40); c.scale(0.58, 0.58); D.cart(5)(c); },
        props: [{ art: 'stall', x: 470, z: 1.35, k: 1.25 }, { art: 'orchard', x: -520, z: 1.7, k: 1.25, h: 380 },
          { art: 'orchard', x: 60, z: 2.05, h: 380 }],
        cast: (c, S, s) => { S.friend(c, 'snail', 'awake', 242, 992, 1.12, s.hop(0)); if (s.duo) return;
          if (s.fin || s.clear) S.actor(c, 'wab', 'happy', 108, 262, 1.16, s.hop(1)); else keeper(c); } },
      z4: { ways: { main: {} }, keep: true, desk: (rnd, again, set) => { const p = deal(rnd, again, set); J.folders.forEach((f) => { Desk.files[f] = []; });
        return { drag: true, pins: ['explorer', 'web', 'note'], icons: ['pc', 'bin', ...p.dirs.map((n) => ({ art: 'folder', name: n, id: n })),
          ...p.three.map((k, i) => ({ art: 'photo-' + k, name: J.pics[k], id: J.pics[k], slot: p.slot[i] })),
          { art: 'note', name: J.note, id: J.note, slot: 4 }] }; },
      tasks: (n, rnd, desk, again, set) => { const p = deal(rnd, again, set);
        return [pull(p, 0), pull(p, 1), pull(p, 2), sweep(p, 0), sweep(p, 1)].slice(0, n); },
      props: [{ art: 'orchard', x: -480, z: 1.6, k: 1.4, h: 380 }, { art: 'stall', x: 480, z: 1.5, k: 1.1 }],
      cast: (c, S, s) => { wab(S, c, s); if (s.fin) S.friend(c, 'snail', 'awake', 230, 1000, 1.12, s.hop(0)); } }
    }
  });
})();
