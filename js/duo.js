// งานของคนแป้น (วับ) ในโหมดสองคน ด่านบอกแค่ชื่องาน: duo: 'wind' ในโซน หรือใช้งานประจำวิธีเล่น (ดู Duo.BY) หรือ duo ของวิธีนั้นเอง
// งานหนึ่งอย่าง: { word คำในแถบปุ่ม, keys ปุ่มในแถบ, hot() ปุ่มที่ต้องกดตอนนี้, ok(t) วิบลงมือกับเป้านี้ได้ไหม, turn() ตาของคนแป้นหรือยัง (งานผลัดกัน),
//   begin() เริ่มฉาก, tick(dt), key(code), hit() มีเป้าสำเร็จ, at() => [x, y, ขนาด] วับบินไปไหน (null = ยืนที่เดิม), back(c) วาดก่อนวับ, front(c), bot(t) }
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, D = Art.paperProps, V = Art.view, C = Game.config, T = Game.text, In = Game.input,
    Scene = Game.scene,
    Duo = (Game.duo = { jobs: {} }), KEY = { ArrowLeft: ['◀', 58], ArrowUp: ['▲', 58], ArrowDown: ['▼', 58], ArrowRight: ['▶', 58], Space: ['Space', 132],
      ControlLeft: ['Ctrl', 78], KeyC: ['C', 58], KeyV: ['V', 58], KeyZ: ['Z', 58],
      KeyA: ['A', 58], KeyX: ['X', 58], KeyS: ['S', 58], KeyF: ['F', 58],
      Enter: ['Enter', 96] },
    NUM = [1, 2, 3, 4, 5, 6].map((n) => { KEY['Digit' + n] = [String(n), 46]; return 'Digit' + n; }),
    LR = ['ArrowLeft', 'ArrowRight'], ALL = ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'], held = (k) => In.keys.has(k), BLUE = '#7fd0f4';
  const top = (st, t) => t.y - t.up * (st.def.leave === 'down' ? -1 : 1), left = (st) => st.targets.filter((t) => !t.done);

  // ---- งานที่ต้องทำพร้อมกัน
  Duo.jobs.wind = (st) => { // ลมมาทางไหน กดลูกศรทางนั้นค้าง ลมเปลี่ยนข้างทุกสองเป้า
    const side = () => ((st.n + (+st.set || 0) + Math.floor((st.targets.length - left(st).length) / C.duo.wind)) % 2 ? 1 : -1), need = () => LR[+(side() > 0)],
      shut = () => held(need()) && !held(LR[+(side() < 0)]), X = () => 640 + side() * 526; let lean = 0;
    return { word: T.duo.wind, keys: LR, hot: () => [need()], ok: shut, at: () => (shut() ? [640 + side() * 506, 446, 100] : null),
      tick: (dt) => { const g = shut() || st.phase !== 'play' ? 0 : -side() * 0.4; lean = Scene.lite || Math.abs(g - lean) < 0.02 ? g
        : lean + (g - lean) * Math.min(1, dt * 9); if (lean !== st.lean) { st.lean = lean; st.live = true; } },
      back: (c) => { const e = -side(), x = X(); D.gust(c, x + e * 60, 190, e, shut() ? 70 : 860, st.t); U.put(c, 'cloud' + e, 200, 150, x, 214, 0.9,
        (d) => D.windCloud(d, e)); if (!shut()) Duo.cap(c, need(), x, 330, st.t); },
      front: (c) => { if (shut()) U.put(c, 'brolly' + side(), 230, 230, 640 + side() * 500, 384, 0.8, (d) => D.brolly(d, side())); },
      bot: () => (shut() ? null : [{ do: 'free' }, { do: 'hold', key: need() }]) };
  };
  // กด Space ค้าง เป้าสำเร็จหนึ่งครั้งต้องปล่อยแล้วกดใหม่ คนแป้นจึงได้ทำตลอด
  const space = (st, more) => { let spent = false; const on = () => held('Space') && !spent;
    return { keys: ['Space'], hot: () => (on() ? [] : ['Space']), on, ok: on, begin: () => { spent = held('Space'); }, hit: () => { spent = true; },
      tick: () => { if (!held('Space')) spent = false; }, bot: () => (on() ? null : [{ do: 'free' }, { do: 'hold', key: 'Space' }]), ...more(on) }; };
  Duo.jobs.warm = (st) => space(st, (on) => { const t = () => st.targets[st.next]; return { word: T.duo.warm, // กางปีกให้รังอุ่น
    at: () => (on() && t() ? [t().x, t().y - t().s * 0.5 - 104, 104] : null),
    back: (c) => { const e = t(); if (!e || e.show < 1) return; if (!on()) { Duo.cap(c, 'Space', e.x, e.y - e.s * 0.5 - 104, st.t); return; }
      Scene.halo(c, e.x, e.y, e.s * 1.9, 0.55); for (let i = 0; i < 4; i++) { const u = (st.t * 0.6 + i * 0.29) % 1, x = e.x + (i - 1.5) * e.s * 0.62,
        y = e.y - e.s * 0.1 - u * 74; c.globalAlpha = Math.sin(u * 3.14) * 0.85; Art.paper.curve(c, [x, y, x - 12, y - 14, x + 12, y - 28, x, y - 42], 7,
        '#ffaa5a'); } c.globalAlpha = 1; } }; });
  Duo.jobs.hush = (st) => space(st, (on) => ({ word: T.duo.hush, // ผีเสื้อหยุดบิน
    back: (c) => { if (!on()) { Duo.cap(c, 'Space', 112, 420, st.t); return; } c.save(); Scene.gap(c); c.strokeStyle = 'rgba(170,230,255,.9)'; c.lineWidth = 6;
      c.setLineDash([14, 12]); left(st).forEach((t) => { c.beginPath(); c.arc(t.x, t.y, t.s * 0.7, st.t, st.t + 6.283); c.stroke(); }); c.restore(); } }));
  Duo.jobs.porch = (st) => space(st, (on) => { const t = () => st.targets[st.next], k = (e) => e.s / 100; return { word: T.duo.porch, // เปิดไฟหน้าบ้าน
    // ไฟดับ: ประตูมืดจนมองไม่ออกว่าเป็นห่วงหรือกระดิ่ง
    at: () => (on() && t() ? [t().x + 76 * k(t()), t().y - 122 * k(t()), 92] : null),
    back: (c) => { left(st).forEach((e) => { if (e.show < 1 || (on() && e === t())) return; c.globalAlpha = e.wide ? 0.94 : 0.8; c.fillStyle = '#1c1244';
      const q = k(e);
      const w = e.wide || 86; // wide = กว้างเท่าไร และมืดจนไม่เห็นลาย
      V.box2(e.x - w * q, e.y - 120 * q, 2 * w * q, 240 * q, [86 * q, 86 * q, 4, 4])(c); c.fill(); c.globalAlpha = 1; });
      const e = t(); if (e && e.show >= 1 && !on()) Duo.cap(c, 'Space', e.x, e.y + 30, st.t); },
    front: (c) => { const e = t(); if (!on() || !e || e.show < 1) return; Scene.halo(c, e.x, e.y - 126 * k(e), 70, 0.9); Art.paper.line(c, [[e.x,
      e.y - 176 * k(e)],
      [e.x, e.y - 140 * k(e)]], 5, '#a8683c'); U.put(c, 'bulb', 60, 60, e.x, e.y - 128 * k(e), 1, (d) => V.piece(d, V.disc(0, 0, 17), '#fff3a8', 5)); } }; });
  // กดลูกศรข้างเดียวกับเป้าค้างไว้
  const arrow = (st, word, more) => { const need = () => { const t = st.targets[st.next]; return LR[+((t ? t.side : 1) > 0)]; },
      side = (t) => held(LR[+(t.side > 0)]) && !held(LR[+(t.side < 0)]), on = () => { const t = st.targets[st.next]; return !!t && side(t); };
    return { word, keys: LR, hot: () => [need()], ok: side, bot: () => (on() ? null : [{ do: 'free' }, { do: 'hold', key: need() }]), ...more(on, need) }; };
  Duo.jobs.gate = (st) => arrow(st, T.duo.gate, (on, need) => { const P = Game.stage.acts.liftAt, t = () => st.targets[st.next], // ประตูลิฟต์ฝั่งที่มีช่าง
    y = () => P.base[0] + (P.base[2] - P.base[0]) * (st.lift.y / 2); return {
    at: () => (on() && st.lift ? [P.x + t().side * 122, y() + 6, 80] : null),
    front: (c) => { const e = t(); if (!e || !st.lift || st.phase !== 'play') return; if (!on()) { Duo.cap(c, need(), P.x + e.side * 122, y() - 40, st.t);
      return; }
      U.put(c, 'plank', 120, 50, P.x + e.side * 104, y() - 2, 1, (d) => V.piece(d, V.box2(-44, -7, 88, 14, 5), '#ffcf7a', 5)); } }; });
  Duo.jobs.steady = (st) => { let lean = 0; return arrow(st, T.duo.steady, (on, need) => { const t = () => st.targets[st.next]; return { // พยุงของที่เอียง
    at: () => (on() && t() ? [t().x + t().side * (t().s * 0.86 + 34), t().y + 26, 96] : null),
    tick: (dt) => { const e = t(), g = !e || on() || st.phase !== 'play' ? 0 : e.side * 0.3; lean = Scene.lite || Math.abs(g - lean) < 0.02 ? g
      : lean + (g - lean) * Math.min(1, dt * 9); if (lean !== st.lean) { st.lean = lean; st.live = true; } },
    front: (c) => { const e = t(); if (e && e.show >= 1 && !on() && st.phase === 'play') Duo.cap(c, need(), e.x + e.side * (e.s * 0.86 + 44), e.y, st.t); } };
      }); };
  // ลิฟต์ในที่มืด: กดลูกศรส่องไฟซ้ายหรือขวา
  Duo.jobs.beam = (st) => { const P = Game.stage.acts.liftAt, side = () => held(LR[1]) - held(LR[0]), t = () => st.targets[st.next],
    tell = () => { const h = Game.hint.state(); return h.trail || h.demo; };
    return { word: T.duo.beam, keys: LR, ok: (e) => side() === e.side,
      hot: () => (t() && tell() && side() !== t().side ? [LR[+(t().side > 0)]] : LR.filter(held)),
      tick: () => { const y = P.base[0] + (P.base[2] - P.base[0]) * (st.lift.y / 2) - 64, e = side(); st.torch = { x: P.x + e * 130, y, r: e ? 172 : 104 }; },
      at: () => (side() ? [P.x - side() * 6, P.base[0] + (P.base[2] - P.base[0]) * (st.lift.y / 2) - 50, 80] : null),
      bot: (e) => (side() === e.side ? null : [{ do: 'free' }, { do: 'hold', key: LR[+(e.side > 0)] }]) }; };
  // ---- ด่าน 3 (ท่าใน js/drag.js)
  // เลื่อนแถวตะกร้าทีละใบ ใบที่ต้องใช้ต้องมาอยู่ตรงจุดรับ
  Duo.jobs.belt = (st) => { const A = Game.stage.acts.carry, bins = () => st.kit.bins, t = () => st.targets[st.next],
    want = () => bins().findIndex((b) => b.need === t().need), off = () => (t() ? want() - st.belt : 0), side = () => LR[+(off() < 0)],
    tell = () => { const h = Game.hint.state(); return h.trail || h.demo || st.n === 0 || st.hits < 3; };
    return { word: T.duo.belt, keys: LR, ok: () => off() === 0, hot: () => (st.held && off() ? tell() ? [side()] : LR : []),
      begin: () => { st.belt = bins().length > 1 ? (want() + 1) % bins().length : -1; bins().forEach((b, i) => { if (Game.players.two())
        b.px = A.gate + (i - st.belt) * 170; }); },
      key: (code) => { const d = code === LR[0] ? 1 : code === LR[1] ? -1 : 0, n = bins().length; if (!d) return; Game.hint.touch();
        st.belt = Math.max(n > 1 ? 0 : -1, Math.min(n - 1, st.belt + d)); },
      at: () => [Math.max(214, A.gate - st.belt * 170 - 128), 540, 96],
      back: (c) => { const y = bins()[0].y, r = 100 + Math.sin(st.t * 5) * 2; c.strokeStyle = BLUE; c.lineWidth = 8; c.setLineDash(off() ? [16, 13] : []);
        V.box2(A.gate - r, y - 84, r * 2, 158, 22)(c); c.stroke(); c.setLineDash([]);
        if (st.held && off() && tell()) Duo.cap(c, side(), A.gate, y - 128, st.t); },
      bot: () => (off() ? [{ do: 'key', key: side() }] : null) }; };
  // ขับรถไปจอดใกล้ผลไม้ที่เพื่อนจะหยิบ จุดจอดเป็นวงบนพื้น
  // จุดจอดใกล้ผลไม้ แต่ไม่ทับ จะได้ยังต้องลาก
  const gap = (x, e) => { const d = Math.abs(x - e.x); return d < 150 ? 400 - d : d; };
  Duo.jobs.haul = (st) => { const P = [430, 640, 850], t = () => st.targets[st.next]; let who = null;
    const off = () => (t() && t().park ? t().park - st.cart.x : 0), ok = () => Math.abs(off()) < C.duo.haul.near, side = () => LR[+(off() > 0)];
    return { word: T.duo.haul, keys: LR, ok, hot: () => (ok() ? [] : [side()]), begin: () => { who = null; },
      tick: (dt) => { const v = st.cart, e = t(); if (st.phase !== 'play' || !e) return; if (who !== e) { who = e; // จุดจอดใหม่ต้องไม่ใช่ที่ที่รถอยู่
        if (!e.park) e.park = P.filter((x) => Math.abs(x - v.to) > 130).sort((a, b) => gap(a, e) - gap(b, e))[0]; }
      const d = held('ArrowRight') - held('ArrowLeft'); if (d) { v.to = Math.max(380, Math.min(880, v.to + d * C.duo.haul.speed * dt)); v.x = v.to; } },
      at: () => [st.cart.x - 122, st.cart.y + 6, 90],
      back: (c) => { const e = t(); if (!e || !e.park) return; c.strokeStyle = BLUE; c.lineWidth = 8; c.setLineDash(ok() ? [] : [16, 13]); c.beginPath();
        c.ellipse(e.park, st.cart.y + 66, 118, 20, 0, 0, 7); c.stroke(); c.setLineDash([]); },
      front: (c) => { if (t() && t().park && !ok()) Duo.cap(c, side(), t().park, st.cart.y + 52, st.t); },
      bot: () => (ok() ? null : [{ do: 'tap', key: side(), ms: Math.min(500, (Math.abs(off()) / C.duo.haul.speed) * 900 / C.speed) }]) }; };
  Duo.jobs.bar = (st) => space(st, (on) => { const t = () => st.targets[st.next]; return { word: T.duo.bar, // ยกไม้กั้นทาง
    at: () => (t() ? [t().a[0] - 6, t().a[1] - (on() ? 62 : 40), 80] : null),
    front: (c) => { if (t() && !on()) Duo.cap(c, 'Space', t().a[0], t().a[1] - 116, st.t); } }; });
  Duo.jobs.torch = (st) => { // เลื่อนไฟฉายไปหาของที่ซ่อน
    const R = C.duo.torch, p = { x: 420, y: 420, r: R.r }, inside = (t) => Math.hypot(t.x - p.x, t.y - p.y) < R.r - 30;
    const toward = (t) => { const x = t.x - p.x, y = t.y - p.y; return Math.abs(x) > Math.abs(y) ? LR[+(x > 0)] : y > 0 ? 'ArrowDown' : 'ArrowUp'; };
    // เริ่มฉากแล้วไฟต้องไม่ส่องโดนของพอดี ที่ซ่อนอยู่ต่ำกว่า y 340 เสมอ
    return { word: T.duo.torch, keys: ALL, ok: inside, begin: () => { if (st.targets.some(inside)) p.y = 200; }, at: () => [112, 548, 104],
      hot: () => { const t = st.targets[st.next], h = Game.hint.state(); return t && (h.trail || h.demo) && !inside(t) ? [toward(t)] : ALL.filter(held); },
      tick: (dt) => { const x = held('ArrowRight') - held('ArrowLeft'), y = held('ArrowDown') - held('ArrowUp'), k = (R.speed * dt) / (Math.hypot(x, y) || 1);
        if (st.phase === 'play') { p.x = Math.max(200, Math.min(1080, p.x + x * k)); p.y = Math.max(180, Math.min(570, p.y + y * k)); } st.torch = p; },
      back: (c) => { const a = Math.atan2(p.y - 548, p.x - 140), q = (e) => c.lineTo(p.x + Math.cos(a + e * 1.57) * p.r, p.y + Math.sin(a + e * 1.57) * p.r);
        c.save(); c.fillStyle = 'rgba(191,234,255,.13)'; c.beginPath(); c.moveTo(140, 548); q(-1); q(1); c.fill(); c.strokeStyle = '#9adcf4'; c.lineWidth = 6;
        c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.stroke(); c.restore(); },
      bot: (t) => (inside(t) ? null : [{ do: 'tap', key: toward(t), ms: Math.min(400, (Math.max(Math.abs(t.x - p.x), Math.abs(t.y - p.y)) / R.speed) * 800
        / C.speed) }]) };
  };

  // แต่งบ้าน: เลือกที่ว่างแล้วกด Space เปลี่ยนของไปเรื่อย ๆ ทำพร้อมคนเมาส์ได้  ที่ว่างอยู่ใน st.kit.spots ของที่วางแล้วอยู่ใน st.deck
  Duo.jobs.deck = (st) => { let at = 0; const n = () => st.kit.spots.length, bare = () => st.deck.findIndex((v) => !v); return {
    word: T.duo.deck, keys: [...LR, 'Space'], ok: () => true, begin: () => { at = 0; st.deck = st.kit.spots.map(() => 0); },
    hot: () => (st.deck[at] ? bare() < 0 ? [] : [LR[1]] : ['Space']),
    key: (code) => { if (code === LR[0]) at = (at + n() - 1) % n(); if (code === LR[1]) at = (at + 1) % n();
      if (code === 'Space') st.deck[at] = (st.deck[at] + 1)
      % (st.own.decks + 1); },
    at: () => { const [x, y] = st.kit.spots[at]; return [x + (x > 640 ? 70 : -70), y + 18, 80]; },
    front: (c) => { if (st.phase !== 'play') return; st.kit.spots.forEach(([x, y], i) => { if (st.deck[i]) return; c.strokeStyle = '#bfeaff'; c.lineWidth = 6;
      c.setLineDash([10, 9]); c.beginPath(); c.arc(x, y, 32, 0, 7); c.stroke(); c.setLineDash([]); });
    const [x, y] = st.kit.spots[at], r = 48 + Math.sin(st.t * 6) * 2; c.strokeStyle = BLUE; c.lineWidth = 9; V.box2(x - r, y - r, r * 2, r * 2, 20)(c);
      c.stroke(); },
    bot: () => { const i = bare(); return i < 0 ? null : [{ do: 'key', key: i === at ? 'Space' : LR[1] }]; } }; };

  // ---- งานผลัดกัน ลำดับที่ 2 4 6 เป็นของคนแป้น เลขสีฟ้า
  // ใบสั่งปิดอยู่ กด Space เปิดทีละข้อแล้วบอกเพื่อน ทำเสร็จข้อหนึ่งปิดเอง (ตัวใบสั่งวาดใน js/rounds-order.js)
  Duo.jobs.slip = (st) => { let open = false; const turn = () => st.phase === 'play' && !open, shut = () => { open = false; }; return {
    word: T.duo.slip, keys: ['Space'], turn, ok: () => open, begin: shut, hit: shut, hot: () => (turn() ? ['Space'] : []),
    key: (code) => { if (code === 'Space' && turn()) { open = true; Game.hint.touch(); } },
    front: (c) => { if (turn()) Duo.cap(c, 'Space', 424, 560, st.t); }, bot: () => (turn() ? [{ do: 'key', key: 'Space' }] : null) }; };
  const mine = (st) => st.phase === 'play' && st.order.indexOf(st.next) % 2 === 1;
  // เลื่อนกรอบด้วยซ้ายขวา แล้วกด Space  turn ตาของคนแป้นไหม want เป้าลำดับที่เท่าไร good(t) เลือกถูก
  const frame = (st, word, turn, want, good) => {
    let at = 0; const row = () => st.targets.map((_, i) => i).sort((a, b) => st.targets[a].x - st.targets[b].x);
    return { word, keys: [...LR, 'Space'], turn, ok: () => !turn(), begin: () => { at = 0; },
      hot: () => { if (!turn()) return []; const h = Game.hint.state(), k = row().indexOf(want()) - at; return !(h.trail || h.demo) ? [...LR, 'Space']
        : k ? [LR[+(k > 0)]] : ['Space']; },
      key: (code) => { if (!turn()) return; const n = st.targets.length; Game.hint.touch(); if (code === 'ArrowLeft') at = (at + n - 1) % n;
        if (code === 'ArrowRight') at = (at + 1) % n; if (code !== 'Space') return; const t = st.targets[row()[at]]; if (t.done) t.jump = 1;
        else if (t === st.targets[want()]) good(t); else st.miss(t); },
      at: () => { const t = turn() && st.targets[row()[at]]; return t ? [t.x - t.s * 0.6, t.y + t.s * 0.62, 58] : null; },
      back: (c) => { if (!turn()) return; const t = st.targets[row()[at]], q = Math.sin(st.t * 6) * 2, b = st.def.box,
        [w, r] = b ? [(b[0] * t.s) / 200 + 9 + q, (b[1] * t.s) / 200 + 9 + q] : [t.s * 0.68 + q, t.s * 0.68 + q]; c.strokeStyle = BLUE; c.lineWidth = 9;
        V.box2(t.x - w, top(st, t) - r, w * 2, r * 2, 22)(c); c.stroke(); },
      bot: () => { if (!turn()) return null; const k = row().indexOf(want()) - at; return [{ do: 'key', key: k ? LR[+(k > 0)] : 'Space' }]; } };
  };
  Duo.jobs.pick = (st) => frame(st, T.duo.pick, () => mine(st), () => st.next, (t) => st.hit(t)); // จำลำดับ
  Duo.jobs.steer = (st) => { // ต่อเป็นภาพ: กดลูกศรไปทางดวงถัดไป เส้นเฉียงรับทั้งสองทิศที่ใกล้
    const turn = () => mine(st), way = () => { const a = st.targets[st.next - 1], b = st.targets[st.next], x = b.x - a.x, y = b.y - a.y,
      s = [[Math.abs(x), LR[+(x > 0)]], [Math.abs(y), y > 0 ? 'ArrowDown' : 'ArrowUp']].sort((m, n) => n[0] - m[0]); return s[1][0] > s[0][0] * 0.4
      ? [s[0][1], s[1][1]] : [s[0][1]]; };
    return { word: T.duo.steer, keys: ALL, turn, ok: () => !turn(), hot: () => (turn() ? [way()[0]] : []),
      key: (code) => { if (!turn() || !ALL.includes(code)) return; const t = st.targets[st.next]; if (t.show < 1) return; if (way().includes(code)) st.hit(t);
        else st.miss(t); },
      front: (c) => { const t = st.targets[st.next]; if (turn() && t.show >= 1)
        Duo.cap(c, way()[0], t.x + (t.x > 640 ? 1 : -1) * (t.s * 0.5 + 46), t.y, st.t); },
      bot: () => (turn() ? [{ do: 'key', key: way()[0] }] : null) };
  };
  Duo.BY = { memo: 'pick', pic: 'steer', move: 'hush', dark: 'torch', order: 'slip' }; // งานประจำวิธีเล่น คิดเองใส่ duo ของวิธีเอง
  Duo.kit = { KEY, NUM, LR, ALL, BLUE, held, space, left }; // ให้ js/duo-more.js ใช้

  // ---- ของที่ใช้ร่วม
  // ปุ่มใหญ่บนเวที เด้งบอกว่าต้องกดอะไร
  // Ctrl ที่กดค้างอยู่จมใต้นิ้ว (js/art/hold.js)
  Duo.cap = (c, code, x, y, t) => { const [s, w] = KEY[code], ctrl = code === 'ControlLeft';
    if (ctrl && held(code)) { Art.hold.ctrl(c, x, y, w, 58, 1.12); return; } U.put(c, 'cap' + code, w + 40, 100, x, y - Math.abs(Math.sin(t * 5)) * 9, 1.12,
    (d) => U.key(d, -w / 2, -29, w, 58, s, null, 'hot')); };
  Duo.tag = (c, x, who, what, col) => { const s = T.duo.who(who, what); U.put(c, 'tag' + s, 260, 80, x, 675, 1, (d) => { const w = U.width(d, s, 27) + 32;
    V.piece(d, V.box2(-w / 2, -25, w, 50, 14), col, 6); U.text(d, s, 0, 10, 27); }); };
  // วับบินอยู่ที่ x, y
  Duo.fly = (c, x, y, size, mood, t) => { const w = size * Art.PAPER_PAD; V.paste(c, Art.paperDuo('wab', mood, size > 80 ? 108 : 60, Scene.lite ? 0
    : [0, 1, 2, 1][Math.floor(t * 11) % 4], false), x, y + Math.sin(t * 4) * 3, w, w, 6); };
  // ห่องานให้ stage.js ใช้: จำว่าเตือนเมื่อไร วับอยู่ไหน และวาดแถบล่างนอกเวที
  Duo.make = (st, name) => {
    if (!Duo.jobs[name]) return null; const j = Duo.jobs[name](st), home = [262, Scene.floor(1.16) - 59, 108], pos = home.slice(); let nag = -9, wide = {};
    j.nag = () => { nag = st.t; }; j.nagged = () => st.t - nag < 0.8;
    j.fly = (dt) => { const g = (st.phase === 'play' && j.at && j.at()) || home, k = Scene.lite ? 1 : Math.min(1, dt * 11); pos.forEach((v, i) => {
      pos[i] = Math.abs(g[i] - v) < 1 ? g[i] : v + (g[i] - v) * k; }); j.away = g !== home || pos[0] !== home[0] || pos[1] !== home[1]; };
    j.actor = (c, s) => { const happy = s.fin || s.clear || j.away, mood = happy ? 'happy' : j.nagged() ? 'oops' : 'normal';
      if (!j.away) { Scene.actor(c, 'wab', mood, 108, 262, 1.16, s.hop(1)); return; } Duo.fly(c, pos[0], pos[1], pos[2] > 80 ? 108 : 60, mood, st.t); };
    j.bar = (c) => { // ปุ่มที่กดอยู่ยุบลง ปุ่มที่ต้องกดสว่าง
      const who = Game.players.who(), hot = st.phase === 'play' ? j.hot() : [], H = Art.hold, long = T.duo.isHold(j.word), on1 = (k) => hot.includes(k);
      if (j.quiet && j.quiet()) { Duo.tag(c, 104, who.keys, T.keys, '#9adcf4'); return; }
      const keys = j.keys; // quiet = แป้นพิมพ์ใหญ่ขึ้นมาแทนแถบปุ่ม
        if (wide.n !== keys.length) wide = { n: keys.length, w: keys.reduce((n, k) => n + KEY[k][1], 0) + U.width(c, j.word,
        27) + 44 }; const w0 = wide.w; U.put(c, 'bar' + j.word + keys.length, w0 + 60, 130, 218 + w0 / 2, 674, 1, (d) => { U.card(d, -w0 / 2, -34, w0, 68,
          'nav', 14); U.text(d, j.word,
        w0 / 2 - 20, 10, 27, '#fff', 'right'); });
      let x = 230; keys.forEach((k) => { const [s, w] = KEY[k], on = hot.includes(k), 
        y = 677 + (held(k) ? 4 : on && j.nagged() ? -Math.abs(Math.sin(st.t * 14)) * 9 : 0);
        U.put(c, 'key' + k + on + held(k), w + 40, 100, x + w / 2, y, 1, (d) => (held(k) ? H.sunk(d, -w / 2, -29, w, 58, s)
          : U.key(d, -w / 2, -29, w, 58, s, null, on ? 'hot' : 'on'))); x += w; });
      // งานกดค้าง: นิ้วกดปุ่มอยู่ในแถบ บอกว่าอย่าเพิ่งปล่อย
      const grip = long && keys.find((k) => held(k) && (on1(k) || j.at && j.at())); if (grip) { const i = keys.indexOf(grip), gx = 230 + keys.slice(0, i)
        .reduce((n, k) => n + KEY[k][1], 0) + KEY[grip][1] / 2; H.finger(c, gx + 8, 676, 38, false, 0, 0.8); H.tag(c, gx, 616, T.type.keep); }
      Duo.tag(c, 116, who.keys, T.keys, '#9adcf4'); Duo.tag(c, 1042, who.mouse, T.mouse, '#ffd86a'); };
    return j;
  };
})();
