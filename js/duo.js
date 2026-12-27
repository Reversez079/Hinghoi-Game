// งานของคนแป้น (วับ) ในโหมดสองคน ด่านบอกแค่ชื่องาน: duo: 'wind' ในโซน หรือใช้งานประจำวิธีเล่น (memo pic move dark)
// งานหนึ่งอย่าง: { word คำในแถบปุ่ม, keys ปุ่มในแถบ, hot() ปุ่มที่ต้องกดตอนนี้, ok(t) วิบลงมือกับเป้านี้ได้ไหม, turn() ตาของคนแป้นหรือยัง (งานผลัดกัน),
//   begin() เริ่มฉาก, tick(dt), key(code), hit() มีเป้าสำเร็จ, at() => [x, y, ขนาด] วับบินไปไหน (null = ยืนที่เดิม), back(c) วาดก่อนวับ, front(c), bot(t) }
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, D = Art.paperProps, V = Art.view, C = Game.config, T = Game.text, In = Game.input,
    Scene = Game.scene,
    Duo = (Game.duo = { jobs: {} }), KEY = { ArrowLeft: ['◀', 58], ArrowUp: ['▲', 58], ArrowDown: ['▼', 58], ArrowRight: ['▶', 58], Space: ['Space', 132] },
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
    back: (c) => { left(st).forEach((e) => { if (e.show < 1 || (on() && e === t())) return; c.globalAlpha = 0.8; c.fillStyle = '#1c1244'; const q = k(e);
      V.box2(e.x - 86 * q, e.y - 120 * q, 172 * q, 240 * q, [86 * q, 86 * q, 4, 4])(c); c.fill(); c.globalAlpha = 1; });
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

  // ---- งานผลัดกัน ลำดับที่ 2 4 6 เป็นของคนแป้น เลขสีฟ้า
  const mine = (st) => st.phase === 'play' && st.order.indexOf(st.next) % 2 === 1;
  Duo.jobs.pick = (st) => { // จำลำดับ: เลื่อนกรอบด้วยซ้ายขวา แล้วกด Space
    let at = 0; const row = () => st.targets.map((_, i) => i).sort((a, b) => st.targets[a].x - st.targets[b].x), turn = () => mine(st);
    return { word: T.duo.pick, keys: [...LR, 'Space'], turn, ok: () => !turn(), begin: () => { at = 0; },
      hot: () => { if (!turn()) return []; const h = Game.hint.state(), k = row().indexOf(st.next) - at; return !(h.trail || h.demo) ? [...LR, 'Space']
        : k ? [LR[+(k > 0)]] : ['Space']; },
      key: (code) => { if (!turn()) return; const n = st.targets.length; Game.hint.touch(); if (code === 'ArrowLeft') at = (at + n - 1) % n;
        if (code === 'ArrowRight') at = (at + 1) % n; if (code !== 'Space') return; const t = st.targets[row()[at]]; if (t.done) t.jump = 1;
        else if (t === st.targets[st.next]) st.hit(t); else st.miss(t); },
      at: () => { const t = turn() && st.targets[row()[at]]; return t ? [t.x - t.s * 0.6, t.y + t.s * 0.62, 58] : null; },
      back: (c) => { if (!turn()) return; const t = st.targets[row()[at]], r = t.s * 0.68 + Math.sin(st.t * 6) * 2; c.strokeStyle = BLUE; c.lineWidth = 9;
        V.box2(t.x - r, top(st, t) - r, r * 2, r * 2, 22)(c); c.stroke(); },
      bot: () => { if (!turn()) return null; const k = row().indexOf(st.next) - at; return [{ do: 'key', key: k ? LR[+(k > 0)] : 'Space' }]; } };
  };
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
  Duo.BY = { memo: 'pick', pic: 'steer', move: 'hush', dark: 'torch' }; // งานประจำวิธีเล่น

  // ---- ของที่ใช้ร่วม
  // ปุ่มใหญ่บนเวที เด้งบอกว่าต้องกดอะไร
  Duo.cap = (c, code, x, y, t) => { const [s, w] = KEY[code]; U.put(c, 'cap' + code, w + 40, 100, x, y - Math.abs(Math.sin(t * 5)) * 9, 1.12,
    (d) => U.key(d, -w / 2, -29, w, 58, s, null, 'hot')); };
  Duo.tag = (c, x, who, what, col) => { const s = T.duo.who(who, what); U.put(c, 'tag' + s, 260, 80, x, 675, 1, (d) => { const w = U.width(d, s, 27) + 32;
    V.piece(d, V.box2(-w / 2, -25, w, 50, 14), col, 6); U.text(d, s, 0, 10, 27); }); };
  // ห่องานให้ stage.js ใช้: จำว่าเตือนเมื่อไร วับอยู่ไหน และวาดแถบล่างนอกเวที
  Duo.make = (st, name) => {
    if (!Duo.jobs[name]) return null; const j = Duo.jobs[name](st), home = [262, Scene.floor(1.16) - 59, 108], pos = home.slice(); let nag = -9, wide = 0;
    j.nag = () => { nag = st.t; }; j.nagged = () => st.t - nag < 0.8;
    j.fly = (dt) => { const g = (st.phase === 'play' && j.at && j.at()) || home, k = Scene.lite ? 1 : Math.min(1, dt * 11); pos.forEach((v, i) => {
      pos[i] = Math.abs(g[i] - v) < 1 ? g[i] : v + (g[i] - v) * k; }); j.away = g !== home || pos[0] !== home[0] || pos[1] !== home[1]; };
    j.actor = (c, s) => { const happy = s.fin || s.clear || j.away, mood = happy ? 'happy' : j.nagged() ? 'oops' : 'normal';
      if (!j.away) { Scene.actor(c, 'wab', mood, 108, 262, 1.16, s.hop(1)); return; } const size = pos[2] > 80 ? 108 : 60, w = size * Art.PAPER_PAD;
      V.paste(c, Art.paperDuo('wab', mood, size, Scene.lite ? 0 : [0, 1, 2, 1][Math.floor(st.t * 11) % 4], false), pos[0],
        pos[1] + Math.sin(st.t * 4) * 3, w, w, 6); };
    j.bar = (c) => { // ปุ่มที่กดอยู่ยุบลง ปุ่มที่ต้องกดสว่าง
      const who = Game.players.who(), hot = st.phase === 'play' ? j.hot() : []; wide = wide || j.keys.reduce((n, k) => n + KEY[k][1], 0) + U.width(c, j.word,
        27) + 44; U.put(c, 'bar' + j.word, wide + 60, 130, 218 + wide / 2, 674, 1, (d) => { U.card(d, -wide / 2, -34, wide, 68, 'nav', 14); U.text(d, j.word,
        wide / 2 - 20, 10, 27, '#fff', 'right'); });
      let x = 230; j.keys.forEach((k) => { const [s, w] = KEY[k], on = hot.includes(k), 
        y = 677 + (held(k) ? 4 : on && j.nagged() ? -Math.abs(Math.sin(st.t * 14)) * 9 : 0);
        U.put(c, 'key' + k + on + held(k), w + 20, 80, x + w / 2, y, 1, (d) => U.key(d, -w / 2, -29, w, 58, s, null, on || held(k) ? 'hot' : 'on')); x += w; });
      Duo.tag(c, 116, who.keys, T.keys, '#9adcf4'); Duo.tag(c, 1042, who.mouse, T.mouse, '#ffd86a'); };
    return j;
  };
})();
