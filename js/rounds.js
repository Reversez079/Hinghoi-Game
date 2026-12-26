// เล่นซ้ำ: แจกโจทย์ไม่ให้ซ้ำ ปรับระดับ และวิธีเล่นกลาง แต่ละวิธีคืน "แผน" ให้ Stage.start เดินตาม
// แผน: { count กี่ฉาก, make(n, rnd) => { list เป้า, order ลำดับที่ต้องทำ (ไม่ใส่ = อันไหนก่อนก็ได้) }, hold(n) วินาทีที่ต้องนิ่ง,
//   trial ฉากแรกคือช่วงลองเอง, strict ต้องทำตามลำดับ, secret ห้ามเฉลยเป้าถัดไปจนกว่าเด็กจะติด, tally ไม่ใส่ตัวนับ = false,
//   clear พักหลังจบฉากกี่วินาที, begin() เริ่มฉาก, tick(dt), under(c, top) วาดใต้เป้า, over(c, top) วาดทับเป้า, low() แผ่นล่างของจอ, look() กดดูอีกครั้ง }
(function () {
  const Game = window.Game, Art = window.Art, Q = Art.paper, V = Art.view, B = Art.board, C = Game.config, T = Game.text, Scene = Game.scene, Save = Game.save,
    R = (Game.rounds = { ways: {}, SETS: Array.from({ length: 12 }, (_, i) => i) });

  R.shuffle = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a; };
  // เลขสุ่มประจำชุดโจทย์ ชุดเดิมได้โจทย์เดิมเสมอ จึงเล่นต่อจากเดิมได้
  R.rng = (key, set, n) => { let s = 7; for (const k of key) s = (s * 31 + k.charCodeAt(0)) % 99991; const r = Q.rng(s * 97 + set * 7919 + (n || 0) * 613 + 1);
    r(); r(); r(); return r; };
  // แจก n ชิ้นจาก pool ไม่เอาที่ออกไปใน 3 รอบล่าสุด  เลขชุดที่หาร 4 เหลือเศษเท่ากันวางของคล้ายกัน จึงไม่ออกติดกัน
  R.deal = (key, pool, n) => {
    const past = (Save.data.past[key] || []).slice(-C.rounds.keep), used = past.flat(), last = past.length ? past[past.length - 1][0] : null;
    let free = pool.filter((p) => !used.includes(p)); if (pool === R.SETS && last !== null) free = free.filter((p) => p % 4 !== last % 4);
    const got = R.shuffle(free, Math.random).slice(0, n || 1); Save.data.past[key] = [...past, got].slice(-C.rounds.keep); Save.write(); return got;
  };
  R.last = (key) => { const p = Save.data.past[key]; return p && p[p.length - 1]; };

  // ระดับ 0-2 ของแต่ละโซน ถูกติดกันขึ้น พลาดติดกันลง ไม่บอกเด็ก  cap = รอบแรกขึ้นได้ไม่เกินระดับกลาง
  let run = 0, who = ''; R.level = (id) => Save.data.lv[id] || 0;
  R.mark = (id, ok, cap) => {
    if (who !== id) { who = id; run = 0; } run = ok ? Math.max(0, run) + 1 : Math.min(0, run) - 1; const now = R.level(id), up = run >= C.rounds.up,
      down = run <= -C.rounds.down; if (!up && !down) return; run = 0;
    const lv = Math.max(0, Math.min(cap ? 1 : 2, now + (up ? 1 : -1))); if (lv === now) return; Save.data.lv[id] = lv; Save.write();
  };
  R.keys = (def) => Object.keys(def.ways);

  // เลขในวงกลมทอง
  R.num = (c, n, x, y) => B.put(c, 'num' + n, 60, 60, x, y, 1, (d) => { V.piece(d, V.disc(0, 0, 21), '#ffcf4a', 4); B.text(d, String(n), 0, 10, 27); });
  R.warm = (n) => { const [, c] = Q.canvas(60, 60); for (let i = 1; i <= n; i++) R.num(c, i, 30, 30); }; // วาดเก็บไว้ก่อนม่านเปิด

  // เรื่องหลัก: เล่นซ้ำข้ามช่วงลองเอง ขนาดเป้าตามระดับ
  R.ways.main = (st, def) => {
    const cfg = C.zones[st.id], from = st.first ? 0 : 1, lay = def.layout || Game.stage.spread;
    return { count: cfg.scenes.length - from, trial: st.first, hold: (n) => cfg.hold[n + from], make: (n, rnd) => ({ list: lay(cfg.scenes[n + from]
      .map((s) => (st.first ? s : Math.round(s * C.rounds.size[R.level(st.id)]))), def.avoid || [], rnd, n + from, st.set) }) };
  };

  // จำลำดับ: เป้าสว่างทีละอัน แล้วทำตาม ลืมแล้วกดดูใหม่ได้ไม่จำกัด
  R.ways.memo = (st, def, own) => {
    const cfg = { ...C.ways.memo, ...C.zones[st.id].memo }, lay = own.layout || Game.stage.spread; let i = -1, wait = 0; R.warm(cfg.max);
    const at = (k) => st.targets[st.order[k]], look = () => { st.phase = 'show'; i = -1; wait = cfg.lead; st.fresh = true; };
    return {
      count: cfg.lens.length, strict: true, secret: true, hold: () => cfg.hold, begin: look, look: () => { if (st.phase === 'play') look(); },
      make: (n, rnd) => { const lv = R.level(st.id), len = Math.min(cfg.max, cfg.lens[n] + (n ? lv : 0)), all = len + cfg.extra;
        return { list: lay(Array(all).fill(cfg.size[lv]), own.avoid || def.avoid || [], rnd, n, st.set),
          order: R.shuffle([...Array(all).keys()], rnd).slice(0, len) }; },
      tick: (dt) => {
        if (st.phase !== 'show' || Scene.open < 0.95 || st.targets.some((t) => t.show < 1)) return; wait -= dt; if (wait > 0) return; const t = at(i);
        st.live = st.fresh = true; if (t && t.flash) { t.flash = false; wait = cfg.gap; return; }
        if (++i < st.order.length) { at(i).flash = true; at(i).jump = 1; wait = cfg.flash; } else { st.phase = 'play'; st.intro(); }
      },
      over: (c, top) => st.order.forEach((k, j) => { const t = st.targets[k], s = t.s * 0.5; if (t.done || t.flash) R.num(c, j + 1, t.x - s, top(t) - s); }),
      low: () => ({ say: st.phase === 'show' ? T.watch : T.turn, look: T.look, off: st.phase !== 'play', at: own.low,
        // at 'up' = แผ่นอยู่บน  วงกลม: 0 ยังไม่ถึง 1 ถึงแล้ว
        dots: st.order.map((k, j) => +(st.phase === 'show' ? j <= i : st.targets[k].done)) })
    };
  };

  // ต่อเป็นภาพ: ทำถูกหนึ่งครั้ง เส้นแสงยาวขึ้นหนึ่งช่วง ครบแล้วเฉลยว่าเป็นรูปอะไร จุดของภาพอยู่ใน js/pics.js
  R.ways.pic = (st) => {
    const cfg = { ...C.ways.pic, ...C.zones[st.id].pic }, X = 640, Y = 340; let pic = null; R.warm(14);
    const line = (c, p) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); };
    return {
      count: st.deal.length, strict: true, tally: false, clear: cfg.clear, end: cfg.clear,
      make: (n, rnd) => {
        pic = Game.pics[st.deal[n]]; let p = pic.at.slice(); if (rnd() > 0.5) p.reverse(); const k = Math.floor(rnd() * p.length), tip = Game.input.tip;
        p = [...p.slice(k), ...p.slice(0, k)]; // จุดแรกต้องไม่โผล่ใต้ตัวชี้
        for (let i = 0; i < p.length && Math.hypot(p[0][0] + X - tip.x, p[0][1] + Y - tip.y) < 130; i++) p.push(p.shift());
        const s = cfg.size[R.level(st.id)]; return { list: p.map(([x, y]) => ({ x: X + x, y: Y + y, s })), order: p.map((_, i) => i) };
      },
      under: (c, top) => { // เส้นแสงที่ต่อแล้ว เส้นประไปหาดวงต่อไป ครบแล้วระบายสีและเติมรายละเอียด
        const all = st.targets, got = all.filter((t) => t.done).map((t) => [t.x, top(t)]), next = all[st.next], full = got.length === all.length;
        c.save(); c.lineCap = c.lineJoin = 'round'; if (got.length > 1) { line(c, got); if (full) { c.closePath(); c.fillStyle = 'rgba(255,205,96,.34)';
          c.fill(); }
          c.strokeStyle = 'rgba(255,190,70,.35)'; c.lineWidth = 17; c.stroke(); c.strokeStyle = '#ffd86a'; c.lineWidth = 7; c.stroke(); }
        if (got.length && next) { c.setLineDash([12, 14]); line(c, [got[got.length - 1], [next.x, top(next)]]); c.strokeStyle = 'rgba(255,240,200,.6)';
          c.lineWidth = 5; c.stroke(); c.setLineDash([]); }
        if (full) { c.translate(X, Y + top(all[0]) - all[0].y); c.strokeStyle = '#ffe9a8'; c.fillStyle = '#ffe9a8'; c.lineWidth = 6;
          (pic.ink || []).forEach((q) => { line(c, q); c.stroke(); }); (pic.dots || []).forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 7);
            c.fill(); }); }
        c.restore();
      },
      over: (c, top) => { const t = st.targets[st.next]; if (st.phase === 'play' && t && t.show >= 1) R.num(c, st.next + 1, t.x - t.s * 0.62,
        top(t) - t.s * 0.62); },
      low: () => (st.phase === 'clear' || st.phase === 'end' ? { say: T.pics[st.deal[st.n]] + '!', big: true } : null)
    };
  };
})();
