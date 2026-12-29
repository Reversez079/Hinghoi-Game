// เล่นซ้ำ: แจกโจทย์ไม่ให้ซ้ำ ปรับระดับ และวิธีเล่นกลาง แต่ละวิธีคืน "แผน" ให้ Stage.start เดินตาม
// แผน: { count กี่ฉาก, make(n, rnd) => { list เป้า, order ลำดับที่ต้องทำ (ไม่ใส่ = อันไหนก่อนก็ได้) }, hold(n) วินาทีที่ต้องนิ่ง,
//   trial ฉากแรกคือช่วงลองเอง, strict ต้องทำตามลำดับ, secret ห้ามเฉลยเป้าถัดไปจนกว่าเด็กจะติด, tally ไม่ใส่ตัวนับ = false,
//   clear พักหลังจบฉากกี่วินาที, begin() เริ่มฉาก, tick(dt), roam ไม่ส่องสปอตไลต์ (เป้าบินได้ หรือมีแสงของวิธีเอง), flap(t) บีบความกว้าง 0-1, under(c,
//   top) วาดใต้เป้า, above(c, top, paint) วาดทุกเฟรมบน canvas บน, air เป้าที่ยังไม่ทำวาดใน above, over(c, top) วาดทับเป้า, low() แผ่นล่างของจอ, look()
//   กดดูอีกครั้ง, take(เป้า) รับเป้าเองแทนการนับว่าทำเสร็จ (จบด้วย st.finish()), free เลือกอะไรก็ถูก, bot() }
// order กับ make อยู่ใน js/rounds-order.js
(function () {
  const Game = window.Game, Art = window.Art, Q = Art.paper, V = Art.view, B = Art.board, C = Game.config, T = Game.text, Scene = Game.scene, Save = Game.save,
    R = (Game.rounds = { ways: {}, SETS: Array.from({ length: 12 }, (_, i) => i) });

  R.shuffle = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a; };
  // เลขสุ่มประจำชุดโจทย์ ชุดเดิมได้โจทย์เดิมเสมอ จึงเล่นต่อจากเดิมได้
  R.rng = (key, set, n) => { let s = 7; for (const k of key) s = (s * 31 + k.charCodeAt(0)) % 99991; const r = Q.rng(s * 97 + set * 7919 + (n || 0) * 613 + 1);
    r(); r(); r(); return r; };
  // แจก n ชิ้นจาก pool ไม่เอาที่ออกไปใน 3 รอบล่าสุด  เลขชุดที่หาร 4 เหลือเศษเท่ากันวางของคล้ายกัน จึงไม่ออกติดกัน
  // o: ok(ชิ้นที่ได้) ชุดนี้ใช้ได้ไหม ไม่ได้ก็สุ่มใหม่  keep ไม่ซ้ำกี่รอบ  first(ชิ้น) คะแนนที่ควรออกก่อน ได้ไม่เกิน upTo ชิ้น
  R.deal = (key, pool, n, o) => {
    const past = (Save.data.past[key] || []).slice(-((o && o.keep) || C.rounds.keep)), used = past.flat(), last = past.length ? past[past.length - 1][0] : null;
    let free = pool.filter((p) => !used.includes(p)); if (pool === R.SETS && last !== null) free = free.filter((p) => p % 4 !== last % 4);
    free = R.shuffle(free, Math.random); if (o && o.first) { const top = free.filter((p) => o.first(p) > 0).sort((a, b) => o.first(b) - o.first(a))
      .slice(0, o.upTo); free = [...top, ...free.filter((p) => !top.includes(p))]; }
    for (let i = 0; i < 200 && o && o.ok && !o.ok(free.slice(0, n || 1)); i++) free = R.shuffle(free, Math.random);
    const got = free.slice(0, n || 1); Save.data.past[key] = [...past, got].slice(-Math.max(C.rounds.keep, (o && o.keep) || 0)); Save.write();
    return got;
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
  // เลขสีฟ้า = ของคนแป้น (สองคนผลัดกันคนละลำดับ) i = ลำดับที่ เริ่มจาก 0
  R.blue = (i) => Game.players.two() && i % 2 === 1;
  R.num = (c, n, x, y) => B.put(c, 'num' + n + R.blue(n - 1), 60, 60, x, y, 1, (d) => {
    V.piece(d, V.disc(0, 0, 21), R.blue(n - 1) ? '#7fd0f4' : '#ffcf4a', 4); B.text(d, String(n), 0, 10, 27); });
  R.warm = (n) => { const [, c] = Q.canvas(60, 60); for (let i = 1; i <= n; i++) R.num(c, i, 30, 30); }; // วาดเก็บไว้ก่อนม่านเปิด

  // เรื่องหลัก: เล่นซ้ำข้ามช่วงลองเอง ขนาดเป้าตามระดับ
  R.ways.main = (st, def) => {
    const cfg = C.zones[st.id], from = st.first ? 0 : 1, lay = def.layout || Game.stage.spread;
    return { count: cfg.scenes.length - from, trial: st.first, hold: (n) => cfg.hold[n + from], make: (n, rnd) => { const got = lay(cfg.scenes[n + from]
      .map((s) => (st.first ? s : Math.round(s * C.rounds.size[R.level(st.id)]))), def.avoid || [], rnd, n + from, st.set);
      return Array.isArray(got) ? { list: got } : got; } }; // layout คืน { list, kit } ก็ได้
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
      low: () => ({ blue: R.blue, say: st.phase === 'show' ? T.watch : !Game.players.two() ? T.turn : st.turn() ? T.duo.keysTurn : T.duo.mouseTurn,
        look: T.look, off: st.phase !== 'play', at: own.low,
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
          c.strokeStyle = 'rgba(255,190,70,.35)'; c.lineWidth = 17; c.stroke(); c.strokeStyle = '#ffd86a'; c.lineWidth = 7; c.stroke();
          if (Game.players.two()) { c.strokeStyle = '#7fd0f4'; got.forEach((p, i) => { if (R.blue(i)) { line(c, [got[i - 1], p]); c.stroke(); } }); } }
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

  // ของขยับ: ทุกตัวบินทางเดียวกันเร็วเท่ากันจึงไม่ชนกัน พ้นม่านแล้ววนกลับ ตามไม่ทันก็ช้าลงเอง ตื่นแล้วหยุดลอยอยู่กับที่
  R.ways.move = (st) => {
    const cfg = { ...C.ways.move, ...C.zones[st.id].move }, L = 100, W = 1080, seen = (t) => t.x > 210 && t.x < 1070; let way = 1, ease = 1;
    const sway = (t, x) => t.mid + Math.sin(x / 74 + t.beat) * cfg.sway;
    return {
      count: cfg.lens.length, roam: true, air: true,
      make: (n, rnd) => {
        const k = cfg.lens[n], s = cfg.size[R.level(st.id)], y = R.shuffle([...Array(k).keys()], rnd), tip = Game.input.tip; way = rnd() > 0.5 ? 1 : -1;
        const list = y.map((v, i) => { const t = { s, x: Math.round(240 + ((i + 0.5) * 800) / k + (rnd() - 0.5) * 40), mid: 190 + ((v + 0.5) * 270) / k,
          beat: rnd() * 6 }; t.y = sway(t, t.x); return t; });
        // ตัวชี้อยู่ตรงไหน เลื่อนเลนนั้นขึ้นหรือลง ไม่ให้ตื่นเองตั้งแต่เริ่ม
        list.forEach((t) => { if (Math.hypot(t.x - tip.x, t.y - tip.y) < 140) { t.mid += t.mid > 320 ? -150 : 150; t.y = sway(t, t.x); } }); return { list };
      },
      tick: (dt) => {
        if (st.phase !== 'play') return; ease += (1 / (1 + Game.hint.state().late * 0.6) - ease) * Math.min(1, dt * 2);
        const step = st.hush ? 0 : cfg.speed[R.level(st.id)] * (1 + st.n * 0.08) * ease * way * dt;
        st.targets.forEach((t) => { if (t.done) return; t.x += step; if (t.x > L + W) t.x -= W; if (t.x < L) t.x += W; t.y = sway(t, t.x); });
        // ชี้เป้าที่เห็นอยู่บนเวทีเสมอ
        const now = st.targets[st.next]; if (now && !seen(now)) { const i = st.targets.findIndex((t) => !t.done && seen(t)); if (i >= 0) st.next = i; }
      },
      flap: (t) => (Scene.lite ? 1 : 0.86 + 0.14 * Math.cos(st.t * (t.done ? 5 : 8) + t.beat)),
      above: (c, top, paint) => { c.fillStyle = 'rgba(255,240,200,.75)'; st.targets.forEach((t) => { if (t.done || t.show < 1 || st.phase !== 'play') return;
        for (let i = 1; i < 7; i++) { const x = t.x - way * (t.s * 0.42 + i * 17); c.beginPath(); c.arc(x, sway(t, x), 5 - i * 0.5, 0, 7); c.fill(); } });
        st.targets.forEach((t) => { if (!t.done) paint(t); }); }
    };
  };

  // หาในที่มืด: ขยับอยู่เห็นแค่รอบตัว หยุดนิ่งแล้วแสงแผ่กว้าง ของที่เคยเห็นแล้วมีแสงจาง ๆ ค้างไว้ให้กลับมาหาได้
  R.ways.dark = (st, def, own) => {
    const cfg = { ...C.ways.dark, ...C.zones[st.id].dark }, K = 0.5, X = 168, Y = 66, [veil, m] = Q.canvas(944 * K, 566 * K), [hole, h] = Q.canvas(128, 128),
      g = h.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, 1], [0.6, 0.96], [0.82, 0.5], [1, 0]].forEach(([s, a]) => g.addColorStop(s, `rgba(0,0,0,${a})`));
    h.fillStyle = g; h.fillRect(0, 0, 128, 128); let r = cfg.near, night = 1, lamp = null;
    // วาดผ้ามืดลงเวที: รอบรูแสงใช้ภาพผ้า ที่เหลือทึบเท่ากันหมดจึงระบายสีเรียบ เร็วกว่ายืดภาพทั้งผืนมาก  box = [ซ้าย, บน, ขวา, ล่าง] ของรูแต่ละรู
    const DARK = 'rgba(12,7,40,.95)', drape = (c, box) => { const put = (x, y, w, q) => c.drawImage(veil, (x - X) * K, (y - Y) * K, w * K, q * K, x, y, w, q),
      top = Y + 60, end = Y + 566, right = X + 944, ys = [...new Set([top, end, ...box.flatMap((b) => [b[1], b[3]])])].filter((y) => y >= top && y <= end)
        .sort((a, b) => a - b); put(X, Y, 944, 60); c.fillStyle = DARK;
      for (let i = 0; i + 1 < ys.length; i++) { const y = ys[i], q = ys[i + 1] - y; let x = X;
        box.filter((b) => b[1] <= y && b[3] > y).sort((a, b) => a[0] - b[0])
        .forEach((b) => { const from = Math.max(x, b[0]), to = Math.min(right, b[2]); if (to <= from) return; if (from > x) c.fillRect(x, y, from - x, q);
          put(from, y, to - from, q); x = to; }); if (x < right) c.fillRect(x, y, right - x, q); } };
    // own.beam(st) => { x, y, r } แสงไม่ได้ตามตัวชี้ (ลิฟต์) own.holes = [[x, y, รัศมี]] ที่ต้องเห็นตลอด own.above(c, st) วาดเหนือความมืด
    return {
      count: cfg.lens.length, secret: true, roam: true, hold: () => cfg.hold,
      make: (n, rnd) => { const tip = Game.input.tip; return { list: own.layout(Array(10).fill(cfg.size[R.level(st.id)]), [], rnd, n, st.set)
        .filter((t) => own.beam || Math.hypot(t.x - tip.x, t.y - tip.y) > 170).slice(0, cfg.lens[n]) }; },
      tick: (dt) => {
        const play = st.phase === 'play', far = cfg.light[R.level(st.id)], calm = play && st.calm > C.still.settle, 
          p = (lamp = st.torch || (own.beam && own.beam(st))) || Game.input.tip; // สองคนใช้ไฟฉาย
        r = lamp ? lamp.r * 1.12
          : calm ? Math.min(far, r + dt * cfg.grow) : Math.max(cfg.near, r - dt * cfg.grow * 3); night = Math.max(0, Math.min(1,
          night + (play ? dt * 3 : -dt * 1.6)));
        st.targets.forEach((t) => { if (Math.hypot(t.x - p.x, t.y - p.y) < r * (own.beam ? 0.86 : 0.75)) t.seen = 1; });
      },
      above: (c, top) => {
        if (!night || st.phase === 'over') return; const p = lamp || Game.input.tip, box = [], even = (v,
          up) => (up ? Math.ceil(v / 2) + 1 : Math.floor(v / 2) - 1) * 2,
          cut = (x, y, q) => { box.push([even(x - q), even(y - q), even(x + q, 1), even(y + q, 1)]); m.drawImage(hole, (x - X - q) * K, (y - Y - q) * K,
          q * 2 * K, q * 2 * K); };
        m.globalCompositeOperation = 'copy'; m.fillStyle = DARK; m.fillRect(0, 0, veil.width, veil.height);
          m.globalCompositeOperation = 'destination-out';
        cut(p.x, p.y, r); (own.holes || []).forEach((q) => cut(...q)); st.targets.forEach((t) => { if (!t.done && !t.seen) return;
          m.globalAlpha = t.done ? 1 : 0.45; cut(t.x, top(t), t.s * 1.25); });
        m.globalAlpha = 1; m.drawImage(Scene.front(), X, Y, 944, 60, 0, 0, veil.width, 60 * K); // กันสาดอยู่หน้าความมืด
        c.globalAlpha = night; drape(c, box); c.globalAlpha = 1; if (own.above) own.above(c, st);
        if (Scene.lite || lamp || st.phase !== 'play' || r <= cfg.near + 4) return;
        c.save(); c.beginPath(); c.rect(X, Y, 944, 562); c.clip(); c.lineWidth = 4; [1, 0.84, 0.68].forEach((k, i) => { c.strokeStyle = `rgba(255,226,140,${0.12
          + i * 0.12})`; c.beginPath(); c.arc(p.x, p.y, r * k, 0, 7); c.stroke(); }); c.restore();
      }
    };
  };
})();
