// ท่าที่มากกว่าชี้และคลิก: knock เคาะสองทีหรือกดทีเดียว, lift หมุนล้อ, tool คลิกขวาเลือกเมนู  ใช้ใน act ของโซน
// ช่องของท่า (นอกจาก down wheel tick ใน js/stage.js): how(เป้า, st) ภาพเมาส์ของเป้านั้น, quiz เด็กต้องเลือกท่าเอง, begin(st) เริ่มฉาก, above(c, st)
//   ของที่ขยับทุกเฟรม,
//   front(c, st) วาดเหนือตัวละคร, point(st, t, คำใบ้) จุดที่คำใบ้ชี้, bot(st, t)
(function () {
  const Game = window.Game, Art = window.Art, A = Game.stage.acts, D = Art.paperProps, V = Art.view, U = Art.board, C = Game.config, T = Game.text,
    Hint = Game.hint, Scene = Game.scene, In = Game.input, B = V.box2;
  // ตัวเลขของฉากที่เล่นอยู่ (รอบเล่นซ้ำข้ามฉากลองเอง)
  const now = (st, list) => list[Math.min(list.length - 1, st.n + (st.first || st.way !== 'main' ? 0 : 1))];
  // คำเสียงลอยเหนือเป้า ปิดเสียงแล้วยังรู้ว่าเคาะติด
  const cry = (st, x, y, word) => { st.cries = (st.cries || []).slice(-4); st.cries.push({ x, y, word, at: st.t }); };
  const cries = (c, st) => (st.cries || []).forEach((k) => { const a = (st.t - k.at) / 0.9; if (a < 0 || a >= 1) return; c.globalAlpha = Math.min(1,
    2.4 - a * 2.4);
    U.put(c, 'cry' + k.word, 260, 80, k.x, k.y - (Scene.lite ? 0 : a * 26), 1, (d) => { d.lineWidth = 9; d.lineJoin = 'round'; d.strokeStyle = '#4a2350';
      d.font = `700 38px ${U.FONT}`; d.textAlign = 'center'; d.strokeText(k.word, 0, 12); U.text(d, k.word, 0, 12, 38, '#ffe9a0'); }); c.globalAlpha = 1; });

  // ---- ประตู: ห่วงเคาะ 2 ที กระดิ่ง (t.bell) กดทีเดียว  ช้าไปเลข 1 ค้างแล้วจาง ให้เห็นว่าต้องเร็วขึ้น
  const gap = (st) => now(st, C.zones[st.id].gap) + C.zones[st.id].ease[Game.rounds.level(st.id)], roof = (t) => t.y - t.s * 1.2;
  A.knock = {
    quiz: true, how: (t) => (t.bell ? 'left' : 'double'), begin: (st) => { st.tap = st.lost = null; st.cries = []; },
    down: (e, st) => {
      if (e.button === 'right') { Hint.wrongButton(); return null; } if (e.button !== 'left') return null;
      const t = st.near(e.x, e.y), was = st.tap; st.tap = null; if (!t) return 'miss'; if (t.done) { t.jump = 1; return null; }
      cry(st, t.x + (t.bell ? 0 : was ? 46 : -46), roof(t) - 44, t.bell ? T.ring : T.knock);
        if (t.bell || (was && was.t === t && st.t - was.at <= gap(st))) return t;
      t.jump = 0.5; st.tap = { t, at: st.t }; st.lost = null; return null;
    },
    tick: (st) => { if (st.tap && st.t - st.tap.at > gap(st)) { st.lost = st.tap; st.lost.end = st.t; st.tap = null; st.miss(st.lost.t); } return []; },
    front: (c, st) => {
      cries(c, st); const k = st.tap || (st.lost && st.t - st.lost.end < 1.2 && !st.lost.t.done ? st.lost : null); if (!k) return;
      const x = k.t.x, y = roof(k.t), left = st.tap ? 1 - (st.t - k.at) / gap(st) : 0; if (k === st.lost) c.globalAlpha = 1 - (st.t - k.end) / 1.2;
      [1, 2].forEach((n) => U.put(c, 'beat' + n, 70, 70, x - 81 + n * 54, y, 1, (d) => { V.piece(d, V.disc(0, 0, 22), n === 1 ? '#ffcf4a' : '#8a6a9a', 6);
        U.text(d, String(n), 0, 11, 30, n === 1 ? U.PLUM : '#e8d8ee'); }));
      // เวลาที่เหลือ
      if (left > 0) { c.strokeStyle = '#ffe07a'; c.lineWidth = 6; c.beginPath(); c.arc(x + 27, y, 28, -1.571, -1.571 + left * 6.283); c.stroke(); }
      c.globalAlpha = 1;
    },
    point: (st, t) => (st.tap ? null : { x: t.x, y: t.y - t.s * 0.24, r: t.s * 0.98, side: 'up' }),
    bot: (st, t) => [{ do: t.bell ? 'click' : 'dblclick', x: t.x, y: t.y }]
  };

  // ---- ลิฟต์: หมุนล้อขึ้นลง หยุดแล้วลิฟต์เข้าชั้นเอง  เป้าต้องมี f = ชั้น (0 ล่างสุด) และ side = -1 ซ้าย 1 ขวา
  const L = (A.liftAt = { x: 640, base: [582, 451, 320], gear: [972, 512], up: [1066, 474], down: [1066, 552] }), TOP = L.base.length - 1,
    floorY = (f) => L.base[0] + (L.base[TOP] - L.base[0]) * (f / TOP), over = (e, p) => Math.hypot(e.x - p[0], e.y - p[1]) < 38;
  const steer = (st, d) => { const v = st.lift; v.to = Math.max(0, Math.min(TOP, v.to + d)); v.way = Math.sign(d); v.idle = 0; v.used = true;
    v.told = -1; };
  // ช่างที่ขึ้นลิฟต์แล้ว เรียงตามเวลา  aboard = เดินเข้าไปถึงไหน 0-1  boarding = ยังมีคนเดินอยู่ ลิฟต์จอดรอ
  const riders = (st) => (st.own.cargo ? [] : st.targets.filter((t) => t.done).sort((a, b) => a.at - b.at)), ramp = (u) => Math.max(0, Math.min(1, u)),
    aboard = (st, o) => ramp((st.t - o.at - C.lift.wake) / C.lift.walk), // โหมดเบาก็ต้องเดิน ไม่งั้นช่างวาร์ป
    boarding = (st) => riders(st).find((o) => aboard(st, o) < 1);
  // ครบทุกคนแล้วลิฟต์พาขึ้นยอดตึก  back = ชั้นที่จอดอยู่ ฉากต่อไปเริ่มจากชั้นนั้นเหมือนเดิม
  const rise = (st) => { const v = st.lift, dt = Math.min(0.1, st.t - (v.seen || st.t)); v.seen = st.t; if (!/clear|end/.test(st.phase) || st.own.cargo
    || boarding(st)) return; if (v.back === undefined) v.back = Math.round(v.to); v.to = TOP;
  v.y = Math.min(TOP, v.y + dt * C.lift.rise); };
  A.lift = {
    how: (t, st) => 'wheel' + (st.plan.secret && !Hint.state().trail ? '' : t.f > st.lift.to ? 'up' : t.f < st.lift.to ? 'down' : ''), seek: true,
    begin: (st) => { const v = st.lift || { y: 0, spin: 0 }, t = st.targets[st.next]; Object.assign(v, { way: 0, idle: 9, used: false, rest: 0 });
      if (!st.own.cargo) { st.plan.clear = C.lift.clear; st.plan.end = C.lift.end; } v.to = Math.round(v.back === undefined ? v.y : v.back);
        v.back = undefined; if (t && t.f === v.to) v.to = t.f > TOP / 2 ? 0 : TOP;
      if (!st.lift) v.y = v.to; st.lift = v; }, // ห้ามเริ่มตรงชั้นที่ต้องไป
    wheel: (e, st) => { steer(st, (-Math.max(-300, Math.min(300, e.dy)) / 100) * C.lift.notch); return null; },
    // เมาส์ที่ล้อเสีย กดลูกศรข้างเฟืองแทนได้
    down: (e, st) => { const d = over(e, L.up) ? 1 : over(e, L.down) ? -1 : 0; if (e.button !== 'left' || !d) return null; const v = st.lift;
      steer(st, 0); v.to = Math.max(0, Math.min(TOP, Math.round(v.to) + d)); v.way = 0; v.idle = 9; return null; },
    tick: (st, dt) => {
      const v = st.lift, was = v.y; v.idle += dt;
      if (v.idle > C.lift.rest && v.to % 1) { const f = Math.floor(v.to), u = v.to - f; v.to = f + +(u > (v.way > 0 ? 0.3 : 0.7)); } // ดูดไปทางที่หมุน
      if (!boarding(st)) v.y += (v.to - v.y) * Math.min(1, dt * (Scene.lite ? 30 : 8)); if (Math.abs(v.to - v.y) < 0.02) v.y = v.to;
        v.spin += (v.y - was) * 2.6;
      // ยังไม่ได้หมุน ช่างที่ชั้นนี้ยังไม่ขึ้น
      v.rest = v.y === v.to && !(v.to % 1) && v.idle > C.lift.rest ? v.rest + dt : 0; if (v.rest < C.lift.stop || !v.used) return [];
      const here = st.targets.filter((t) => !t.done && t.f === v.to && t.show > 0.6);
      // ตามใบสั่ง: จอดผิดชั้นแล้วหยุดอยู่สักพัก นับว่าพลาด แค่ผ่านไม่นับ
      if (here.length && !here.some(st.ok) && !st.turn() && v.rest > C.lift.wrong && v.told !== v.to) { v.told = v.to; st.miss(here[0]); }
      return here;
    },
    above: (c, st) => { // ลิฟต์ เฟือง และช่างที่เดินเข้าลิฟต์
      if (st.phase === 'over') return; rise(st); // หน้าจบเป็นการ์ดเต็มจอ
      const v = st.lift, y = floorY(v.y), on = st.targets.filter((t) => t.done), t = st.targets[st.next], cargo = st.own.cargo, h = Hint.state(),
        d = t && st.phase === 'play' && (!st.plan.secret || h.trail || h.demo) ? t.f - v.to : 0;
      if (st.own.nums) L.base.forEach((b, i) => U.put(c, 'floor' + i, 60, 60, L.x - 108, b - 58, 1, (g) => { V.piece(g, V.disc(0, 0, 23), '#ffcf4a', 5);
        U.text(g, String(i + 1), 0, 10, 29); })); // เลขชั้น
      c.fillStyle = '#ffe9c4'; c.fillRect(L.x - 3, 192, 6, Math.max(0, y - 336));
      U.put(c, 'lift', 216, 190, L.x, y - 74, 1, (g) => { g.translate(0, 74); g.scale(1.2, 1.12); D.lift(g); });
      if (cargo) { const box = (x, b) => U.put(c, 'cargo', 160, 150, x, b, 0.36, (g) => D.parcel(0)(g)), n = st.targets.length - on.length; // พัสดุ
        if (st.phase === 'play') for (let i = 0; i < n; i++) box(L.x + (i - (n - 1) / 2) * 38, y - 30);
        on.forEach((o) => { const u = Math.min(1, (st.t - o.at) / 0.6), e = Scene.lite ? 1 : u * u * (3 - 2 * u), q = floorY(o.f);
          box(L.x + (o.x - o.side * 46 - L.x) * e, q - 30 + (o.y + 52 - q + 30) * e - Math.sin(e * 3.14) * 40 + o.up); }); }
      // ช่างตื่น เปิดโคมของชั้น แล้วเดินข้ามสะพานเข้าลิฟต์
      const m = st.targets.length; riders(st).forEach((o) => U.put(c, 'lampOn', 130, 150, o.x + o.side * 69, o.y - 23 + o.up, 0.4, (g) => D.lamp(g, true)));
      riders(st).forEach((o, i) => { const u = aboard(st, o), e = u * u * (3 - 2 * u), full = (o.s / 100) * 132, w = full - (full - 98) * e,
        x = o.x + (L.x + (i - (m - 1) / 2) * 44 - o.x) * e, hop = Scene.lite || u >= 1 ? 0 : u ? Math.abs(Math.sin(u * 12.6)) * 9
        : Math.sin(ramp((st.t - o.at) / C.lift.wake) * 3.14) * 24, foot = (u < 1 ? floorY(o.f) - 13 : y - 13) - hop; o.jump = 0;
      if (!o.rang) { o.rang = true; cry(st, L.x, floorY(o.f) - 150, T.ring); }
      if (u < 1) U.put(c, 'plank', 120, 50, L.x + o.side * 104, floorY(o.f) - 2, 1, (g) => V.piece(g, V.box2(-44, -7, 88, 14, 5), '#ffcf7a', 5));
      c.drawImage(Art.friend('mole', 'awake').img, x - w / 2, foot - w * 0.864, w, w); });
      if (on.length || cargo) U.put(c, 'liftbar', 216, 90, L.x, y - 32, 1, (g) => { g.translate(0, 32); g.scale(1.2, 1.12); for (const x of [-60, -20, 20,
        60]) Art.paper.line(g,
        [[x, -46],
        [x, -10]], 5, '#e2882c'); Art.paper.line(g, [[-60, -46], [60, -46]], 6, '#e2882c'); });
      c.save(); c.translate(...L.gear); c.rotate(v.spin); U.put(c, 'gear', 170, 170, 0, 0, 0.9, D.gear); c.restore();
      [[L.up, -1, d > 0], [L.down, 1, d < 0]].forEach(([p, e, hot]) => U.put(c, 'updown' + e + hot, 90, 90, p[0], p[1], 1, (g) => {
        U.card(g, -31, -31, 62, 62, hot ? 'go' : 'nav', 14); V.poly([[-15, -e * 9], [15, -e * 9], [0, e * 13]])(g); g.fillStyle = hot ? U.PLUM : '#fff';
        g.fill(); })); cries(c, st);
    },
    front: (c, st) => { const t = st.targets[st.next], v = st.lift, d = t ? Math.sign(t.f - v.to) : 0, h = Hint.state(); // ลูกศรบอกว่าต้องขึ้นหรือลง
      if (!d || boarding(st) || (st.plan.secret && !h.trail) || !(st.n === 0 || h.trail || st.hits < 3)) return; const y = floorY(v.y) - 60,
        b = Math.abs(Math.sin(st.t * 4)) * 12;
      U.put(c, 'way' + d, 90, 130, L.x + 118, y - d * (18 + b), 1, (g) => { V.piece(g, V.poly([[-13, d * 44], [13, d * 44], [13, -d * 6], [32, -d * 6], [0,
        -d * 46],
        [-32, -d * 6], [-13, -d * 6]]), '#ffe07a', 7); }); },
    point: (st) => (boarding(st) ? null : { x: L.gear[0], y: L.gear[1], r: 64, near: true, side: 'up' }), // ป้ายอยู่เหนือเฟือง ไม่บังช่างชั้นล่าง
    bot: (st, t) => { const v = st.lift; if (v.y !== v.to || v.to % 1 || v.idle < C.lift.rest || t.f === v.to) return null;
      return [{ do: 'wheel', x: L.gear[0], y: L.gear[1], dy: t.f > v.to ? -100 : 100 }]; }
  };

  // ---- เมนูคลิกขวา: เป้าต้องมี list = ตัวเลือก และ need = ตัวที่ถูก (ชื่อใน T.tools)  เลือกผิดเมนูยังเปิดอยู่ ตัวที่ลองแล้วจางลง
  const MW = 208, MH = 62, row = (m, x, y) => (x < m.x || x > m.x + MW || y < m.y + 8 || y > m.y + 8 + m.list.length * MH ? -1
    : Math.min(m.list.length - 1, Math.floor((y - m.y - 8) / MH)));
  A.tool = {
    how: (t, st) => (st.menu ? 'left' : 'right'), begin: (st) => { st.menu = null; },
    down: (e, st) => {
      const m = st.menu; if (m && e.button === 'left') { const i = row(m, e.x, e.y); if (i < 0) { st.menu = null; return null; } const k = m.list[i];
        if (m.bad.includes(k) || !st.free(m.t)) return null; if (st.plan.free || k === m.t.need) { st.menu = null; m.t.pick = k; return m.t; } m.bad.push(k);
          m.shake = st.t; st.miss(m.t);
          return null; }
      if (e.button !== 'left' && e.button !== 'right') return null; const t = st.near(e.x, e.y); st.menu = null; if (!t) return 'miss';
      if (t.done) { t.jump = 1; return null; } if (e.button === 'left') { Hint.wrongButton('right'); st.miss(t); return null; }
      if (!st.free(t)) return null; const h = 16 + t.list.length * MH;
      st.menu = { t, list: t.list, bad: [], x: Math.min(e.x + 44, 1092 - MW), y: Math.min(e.y + 16, 604 - h) }; return null;
    },
    front: (c, st) => {
      // ส่วนที่เลือก
      const m = st.menu; if (!m) return; if (m.t.box) { const [w, q, a, b] = m.t.box; c.strokeStyle = '#fff3a8'; c.lineWidth = 6; c.setLineDash([14, 10]);
        B(m.t.x + (a || 0) - w / 2 - 5, m.t.y + (b || 0) - q / 2 - 5, w + 10, q + 10, 14)(c); c.stroke(); c.setLineDash([]); }
      const h = 16 + m.list.length * MH, at = row(m, In.tip.x, In.tip.y);
      const sway = m.shake && !Scene.lite ? Math.max(0, 0.4 - (st.t - m.shake)) * Math.sin(st.t * 50) * 16 : 0, x = m.x + sway;
      U.put(c, 'menu' + h, MW + 60, h + 60, x + MW / 2, m.y + h / 2, 1, (g) => U.card(g, -MW / 2, -h / 2, MW, h, 'cream', 14));
      m.list.forEach((k, i) => { const y = m.y + 8 + i * MH, bad = m.bad.includes(k); if (i === at && !bad) { c.fillStyle = '#ffd27a'; B(x + 8, y, MW - 16, MH,
        10)(c); c.fill(); } c.globalAlpha = bad ? 0.35 : 1; U.put(c, 'tool' + k, MW, 90, x + MW / 2, y + MH / 2, 1, (g) => { g.save(); g.translate(-60, 0);
        D.tool(k)(g); g.restore(); U.text(g, T.tools[k], -24, 11, 31, U.PLUM, 'left'); }); c.globalAlpha = 1; });
    },
    // เปิดเมนูแล้ว ชี้ตัวที่ถูกให้เฉพาะช่วงลองเอง หรือเมื่อเด็กติด
    point: (st, t, h) => { const m = st.menu; if (!m) return { x: t.x, y: t.y, r: t.s * 0.62, side: 'down' };
      if (!(st.n === 0 && st.first) && !h.trail) return null; const i = m.list.indexOf(m.t.need); return { x: m.x + 30, y: m.y + 8 + (i + 0.5) * MH, r: 26 }; },
    bot: (st, t) => { const m = st.menu; if (!m || m.t !== t) return [{ do: 'right', x: t.x, y: t.y }];
      return [{ do: 'click', x: m.x + 60, y: m.y + 8 + (m.list.indexOf(t.need) + 0.5) * MH }]; }
  };
})();
