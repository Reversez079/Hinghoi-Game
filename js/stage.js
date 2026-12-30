// โครงร่วมของทุกด่าน: ลองเอง เล่นจริง จบโซน ไฟล์ด่านส่งแค่ข้อมูลเข้ามาทาง Stage.add
(function () {
  const Game = window.Game, Art = window.Art, V = Art.view, G = Art.paperGuide, T = Game.text, C = Game.config, R = Game.rounds, Hint = Game.hint,
    Scene = Game.scene,
    In = Game.input;
  const Stage = (Game.stage = { all: {}, now: null });
  // def: { set, zones: { z3: {...} } } ดูตัวอย่างและความหมายของทุกช่องใน js/stages/s1.js
  Stage.add = (sid, def) => { Stage.all[sid] = def; };
  Stage.zone = (sid, z) => (Stage.all[sid] && Stage.all[sid].zones['z' + z]) || null;

  // วางเป้ากระจายทั่วเวที ห่างกันพอ ไม่ทับของที่ avoid ([x, y, รัศมี])
  Stage.spread = (sizes, avoid, rnd) => {
    const A = C.area, out = []; rnd = rnd || Math.random;
    sizes.forEach((s, i) => {
      let best = null; for (let k = 0; k < 260; k++) {
        const x = A.x0 + s / 2 + rnd() * (A.x1 - A.x0 - s), y = A.y0 + s / 2 + rnd() * (A.y1 - A.y0 - s);
        const room = Math.min(...out.map((o) => Math.hypot(o.x - x, o.y - y) - (o.s + s) / 2), ...avoid.map((a) => Math.hypot(a[0] - x,
          a[1] - y) - a[2] - s / 2),
          900); if (room < C.gap && best) continue;
        // ดวงแรกอยู่ใกล้กลาง ดวงต่อไปไกลขึ้นทีละนิด
        const from = out[i - 1] || { x: 640, y: 340 }, far = Math.abs(Math.hypot(from.x - x, from.y - y) - (180 + i * 90)), score = Math.min(room,
          150) * 1.6 - far * 0.5; if (!best || score > best.score) best = { x: Math.round(x), y: Math.round(y), s, score, room };
      } out.push(best);
    });
    return out;
  };

  // ท่าของเด็ก แต่ละท่าบอกว่า event นี้ทำเป้าสำเร็จ (target) พลาด ('miss') หรือไม่เกี่ยว (null)
  Stage.acts = {
    click: { how: 'left', down: (e, st) => {
      if (e.button === 'right') { Hint.wrongButton(); return null; } if (e.button !== 'left') return null;
      const t = st.near(e.x, e.y); if (!t) return 'miss'; if (t.done) { t.jump = 1; return null; } return t;
    } },
    // seek = ไม่มีคำว่าพลาด นับเวลาที่ยังหาเป้าไม่เจอแทน  tick เรียกทุกเฟรม คืนรายการเป้าที่ทำสำเร็จ
    move: { how: 'move', seek: true, tick: (st) => { // บินผ่าน วัดทั้งเส้นทางตั้งแต่เฟรมก่อน บินเร็วก็ไม่หลุด
      const b = In.tip, a = st.was || b, L = (b.x - a.x) ** 2 + (b.y - a.y) ** 2; st.was = b;
      return st.targets.filter((t) => { if (t.done || t.show < 0.6) return false;
        const u = L ? Math.max(0, Math.min(1, ((t.x - a.x) * (b.x - a.x) + (t.y - a.y) * (b.y - a.y)) / L)) : 0;
        return Math.hypot(a.x + (b.x - a.x) * u - t.x, a.y + (b.y - a.y) * u - t.y) < st.reach(t); });
    } },
    still: { how: 'still', seek: true, tick: (st, dt) => { // หยุดนิ่งบนเป้า มือสั่นนิดหน่อยได้ ขยับออกแล้ววงแหวนค้างไว้
      if (st.turn()) { st.busy = false; return []; } // ตาของคนแป้น
      const p = In.tip, a = st.was; if (!a || Math.hypot(a.x - p.x, a.y - p.y) > C.still.slack) { st.was = p; st.calm = 0; st.told = null; } else st.calm += dt;
      const t = st.near(p.x, p.y); if (t && !t.done && !st.ok(t)) { st.busy = false; if (st.calm > 0.45 && st.told !== t) { st.told = t; st.miss(t); }
        return []; } st.busy = !!t && !t.done && st.calm > C.still.settle; if (!st.busy) return [];
      if (!st.free(t)) { st.busy = false; return []; }
      st.next = st.targets.indexOf(t); Hint.busy(); const was = Math.floor(t.fill * 4);
      // วงแหวนอยู่ canvas บน ฉากวาดใหม่เมื่อไข่ร้าวเพิ่ม
      t.fill = Math.min(1, t.fill + dt / st.plan.hold(st.n)); if (Math.floor(t.fill * 4) !== was) st.live = true;
      return t.fill < 1 ? [] : [t];
    } }
  };

  Stage.start = (sid, z, fresh, way) => {
    const id = `${sid}z${z}`, base = Stage.zone(sid, z); if (!base.ways[way]) way = 'main';
    const def = { ...base, ...base.ways[way] }, // ค่าของวิธีนี้ทับค่าของโซน
      key = way === 'main' ? id : `${id}-${way}`,
      first = way === 'main' && !(Game.save.data.stars[id] || []).includes('main'); if (fresh) Game.save.at(key, 0);
    if (def.finale) return (Stage.now = def.finale({ id, sid, z, def, way, first })); // โซนที่มีโครงเอง (ฉากจบ อยู่ใน js/finale.js)
    if (def.type) return (Stage.now = Stage.type(id, sid, z, base, def, way, first, key)); // โซนพิมพ์ อยู่ใน js/typing.js
    // เล่นค้างไว้ได้โจทย์เดิม เริ่มใหม่ได้โจทย์ใหม่
    const deal = (Game.save.data.at[key] && R.last(key)) || (way === 'pic' && !base.ways[way].plan ? R.deal(key, Object.keys(Game.pics),
      C.ways.pic.pics) : R.deal(key, R.SETS));
    if (def.desk) return (Stage.now = Stage.desk(id, sid, z, def, deal[0], first, way, key)); // โซนจอจริง อยู่ใน js/desk-zone.js
    const act = Stage.acts[def.act], word = T.play[id], cut = {};
    const st = { id, sid, z, def: base, own: base.ways[way], way, first, deal, set: deal[0], order: [], n: 0, t: 0, wait: 0, phase: 'play', hits: 0,
      mood: 'normal',
      until: 0, targets: [], bursts: [], act, how: act.how, goal: (way !== 'main' && word[way]) || word.goal, can: word.can },
      plan = (st.plan = (base.ways[way].plan || R.ways[way])(st, def, base.ways[way])), last = plan.count - 1; st.n = Math.min(Game.save.data.at[key] || 0,
        last); st.look = plan.look;
    // สองคน: งานของคนแป้น สลับ 1 หรือ 2 คนได้ตลอด จึงถามใหม่ทุกครั้ง
    const job = Game.duo.make(st, base.ways[way].duo || Game.duo.BY[way] || def.duo), duo = () => (Game.players.two() ? job : null);
    st.turn = () => { const d = duo(); return !!(d && d.turn && d.turn()); };
    // เพื่อนช่วยอยู่ไหม ถ้ายัง ปุ่มเด้งเตือน ไม่นับว่าคนเมาส์พลาด
    st.free = (t) => { const d = duo(); if (!d || d.ok(t)) return true; d.nag(); Hint.busy(); return false; };
    st.mate = (t) => { const d = duo(); return !d || d.ok(t); }; // ถามเฉย ๆ ไม่เตือน
    // ภาพเป้าทุกสถานะ วาดเก็บไว้ตั้งแต่ม่านยังปิด วาดระหว่างเล่นเครื่องช้าจะกระตุก
    const bake = (k, kind, part) => { const key = k + kind + part; return cut[key] || (cut[key] = V.cutout(260, 260, 130, 130, (c) => def.look(c, k, kind,
      part),
      1.5)); };
    const look = (t, i) => { const lit = def.spot && i === st.next && Scene.spots[0] && Scene.spots[0].a > 0.5;
      return t.done || t.flash ? bake('on', t.kind, 0) : bake(lit ? 'spot' : 'off', def.plain ? 0 : t.kind,
        def.parts ? Math.floor(t.fill * (def.parts - 0.01)) : 0); };
    // kinds เป็น (ชุดที่) => [ชนิด] ได้ เมื่อหน้าตาเปลี่ยนตามชุดโจทย์
    for (const i of typeof def.kinds === 'function' ? def.kinds(deal[0]) : Array(def.kinds || 1).keys()) { bake('on', i, 0); if (def.spot) bake('spot', i, 0);
      if (!i || !def.plain) for (let j = 0;
      j < (def.parts || 1); j++) bake('off',
      i, j); }
    const size = (t) => t.s * t.big, reach = (st.reach = (t) => size(t) / 2 + C.hitSlack), sink = def.leave === 'down' ? -1 : 1,
      top = (t) => t.y - t.up * sink, left = () => { const i = st.order.find((k) => !st.targets[k].done); return i === undefined ? -1 : i; };
    st.ok = (t) => !plan.strict || t === st.targets[st.next];
      st.tally = () => (plan.tally === false || st.phase === 'end' ? [] : plan.tally ? plan.tally() : st.order.map((k) => st.targets[k]));
    // box = เป้าสี่เหลี่ยม [กว้าง, สูง] ที่ขนาด 100 (ประตู) ไม่ใส่ = วงกลม
    // t.box = [กว้าง, สูง, เยื้อง x, เยื้อง y] ของเป้านั้นเอง  t.back = อยู่หลังเป้าอื่น
    const over = (t, x, y) => (t.box ? Math.abs(t.x + (t.box[2] || 0) - x) < t.box[0] / 2 + 4 && Math.abs(t.y + (t.box[3] || 0) - y) < t.box[1] / 2 + 4
      : def.box ? Math.abs(t.x - x) < (def.box[0] * size(t)) / 200 + 4 && Math.abs(t.y - y) < (def.box[1] * size(t)) / 200 + 4
      : Math.hypot(t.x - x, t.y - y) < reach(t));
    st.near = (x, y) => st.targets.filter((t) => t.show > 0.6 && over(t, x, y)).sort((a, b) => (a.back || 0) - (b.back || 0) || Math.hypot(a.x - x,
      a.y - y) - Math.hypot(b.x - x, b.y - y))[0] || null;
    const scene = (n) => { // เริ่มฉากที่ n ของโซน
      st.n = n; st.phase = 'play'; st.wait = 0; st.rest = true; // rest = จุดพัก สลับที่ได้
      const made = plan.make(n, R.rng(key, R.SETS.includes(st.set) ? st.set : 0, n));
        st.kit = made.kit; st.targets = made.list.map((t, i) => ({
        ...t, kind: t.kind !== undefined ? t.kind : def.kinds ? (i + n + (st.set % 4 || 0)) % def.kinds : 0, big: 1, show: 0, fill: 0, delay: 0.12 * i,
          power: 0, jump: 0, up: 0 }));
          st.late = 0; st.busy = false; st.order = made.order || st.targets.map((_, i) => i);
      // เป้าลองเองอยู่กลางเวที ท่าที่แค่ชี้ก็สำเร็จ ต้องไม่โผล่ใต้ตัวชี้พอดี
      if (n === 0 && plan.trial && !def.keep) { const t = st.targets[0], y = def.firstY || 330; Object.assign(t, { y, x: act.seek ? [640, 880,
        460].find((x) => Math.hypot(x - In.tip.x,
        y - In.tip.y) > t.s / 2 + 80) : 640 }); }
      st.next = left(); st.fresh = true; if (act.begin) act.begin(st); if (job && job.begin) job.begin(); if (plan.begin) plan.begin(); else st.intro();
    };
    // เด็กเริ่มลงมือได้แล้ว สาธิตก่อนถ้าไม่เป็นการเฉลย
    st.intro = () => { Hint.reset(plan.secret ? 3 : 1); if (plan.secret ? st.n === 0 && !(Game.save.data.stars[id] || []).includes(way) : st.n === 0
      || !Game.save.data.opt.read) Hint.show(); };
    // เป้าถัดไปบอกให้เห็นได้ไหม วิธีจำลำดับบอกเมื่อเด็กติด
    const open = () => { const h = Hint.state(); return !plan.secret || h.trail || h.demo || st.busy; };
    const hit = (st.hit = (t) => {
      if (job && job.hit) job.hit();
      t.done = true; t.at = st.t; t.jump = 1; st.hits++; st.fresh = true; st.mood = 'happy'; st.until = st.t + 0.8; st.bursts.push({ t, at: st.t }); Hint.hit();
        st.late = 0; st.busy = false; R.mark(id, true, first);
      st.next = left(); if (st.next < 0 && !(plan.send && duo())) finish(); // send = คนแป้นกดส่งเองเมื่อครบ
    });
    const finish = (st.finish = () => { const end = st.n === last; st.targets.forEach((o) => { if (!o.done) { o.done = true; o.jump = 1; o.at = st.t; } });
        st.fresh = true; st.phase = end ? 'end' : 'clear';
        st.wait = end ? plan.end || C.wait.end : plan.clear || C.wait.clear;
      if (end) { st.goal = T.can + st.can; Game.save.star(id, way); Game.save.at(key, 0); } else Game.save.at(key, st.n + 1);
    });
    st.event = (kind, e) => {
      // ท่าที่ใช้แป้นด้วย (act.key) รับปุ่มเองทั้งเล่นคนเดียวและสองคน
      if (kind === 'key' && act.key) { if (st.phase !== 'play' || st.next < 0) return; const r = act.key(e, st); if (r === 'miss') st.miss(false);
        else if (r) hit(r); return; }
      if (kind === 'key') { const d = duo(); if (d && d.key && !e.repeat && st.phase === 'play') {
        if (Array.isArray(d.keys) && d.keys.includes(e.code)) Game.sound.fx('key', 2); d.key(e.code); } return; }
      if (!act.seek) Hint.touch(); if (st.phase !== 'play' || !act[kind] || e.el) return; if (st.next < 0) return;
      if (kind === 'down' && st.turn()) { job.nag(); return; }
      const r = act[kind](e, st); if (!r) return; if (plan.take) { if (r !== 'miss' && st.free(r)) plan.take(r); return;
        } if (r !== 'miss' && st.ok(r) && !st.free(r)) { r.shake = 0.5; return; }
      if (r !== 'miss' && st.ok(r)) hit(r); else st.miss(r !== 'miss' && r);
    };
    st.miss = (at) => { // at = เป้าที่ทำผิดลำดับ
      Hint.miss(); R.mark(id, false, first); st.mood = 'oops'; st.until = st.t + 0.8; const t = st.targets[st.next]; if (at) at.shake = 0.5;
        if (open()) t.shake = 0.5;
      if (Hint.state().big) t.big = C.hint.grow;
    };
    st.update = (dt) => {
      st.t += dt; if (st.t > st.until) st.mood = st.phase === 'end' ? 'happy' : st.t % 4 < 0.14 ? 'blink' : 'normal';
      if (st.phase === 'play') { Hint.update(dt); if (act.tick && In.touched && Scene.open > 0.95) act.tick(st, dt).filter(st.ok).filter(st.free).forEach(hit);
        if (act.seek && st.phase === 'play') seek(); }
      if (typeof act.how === 'function' && st.targets[st.next]) st.how = act.how(st.targets[st.next], st); // ท่าต่างกันตามหน้าตาของเป้า
      const pal = duo(); st.hush = !!(pal && pal.on && pal.on()); st.torch = null; if (!pal && st.lean) { st.lean = 0; st.live = true; }
      if (pal) { if (pal.tick) pal.tick(dt); pal.fly(dt); }
      if (plan.tick) plan.tick(dt);
      let live = st.live ? 1 : 0; st.live = false;
      st.targets.forEach((t) => { t.delay -= dt; const s = t.show, g = t.delay > 0 ? 0 : 1; t.show = Scene.lite ? g : Math.min(1, s + g * dt * 3.2);
        const p = t.power; const lit = t.done || t.flash;
        t.power = Scene.lite ? +!!lit : Math.max(0, Math.min(1, p + (lit ? dt * 5 : -dt * 5))); t.jump = Scene.lite ? 0 : Math.max(0, t.jump - dt * 1.7);
        t.shake = Math.max(0, (t.shake || 0) - dt); if (st.phase === 'clear' && st.wait < 1.1) t.up += dt * (260 + t.up * 2.4);
        // loose = ของไม่อยู่ในฉากหลัง
        if (s !== t.show || p !== t.power || t.jump || t.shake || (t.up && t.up < 800 && !(Scene.lite && st.loose))) live = 1; });
      if (st.wait) { st.wait = Math.max(0, st.wait - dt); if (!st.wait) { if (st.phase === 'end') { st.phase = 'over'; Game.app.done(st);
        } else scene(st.n + 1); } }
      // ยิ่งปลุกได้มาก สวนยิ่งสว่าง และของในสวนเด้งตั้งขึ้น
      const all = plan.count, part = 1 - st.order.filter((k) => !st.targets[k].done).length / (st.order.length || 1),
        fin = st.phase === 'end' || st.phase === 'over';
      Scene.grow = (st.n + part) / all; const want = fin ? 0 : 0.8 - 0.4 * (st.n / all), d = want - Scene.dark; Scene.dark = Scene.lite ||
        Math.abs(d) < 0.01 ? want : Scene.dark + d * Math.min(1, dt * 2.5);
      Scene.glows = st.targets.filter((t) => t.power && !(Scene.lite && t.up)).map((t) => ({ x: t.x, y: top(t), r: 330 * t.s / 100 + 60, a: t.power }));
      light(dt); if (live) st.tick = st.t; Scene.stamp = [!!pal, st.n, st.tick, st.next, lifted(st.targets[st.next]), st.busy, st.phase, Scene.spots[0] &&
        Scene.spots[0].a > 0.5].join();
    };
    function seek() { // ยังไม่เจอเป้านานเท่าไร คำใบ้ยิ่งชัด
      const t = st.targets[st.next], late = Hint.state().late; if (!t || late <= st.late) return; st.late = late;
      Hint.stuck(late + 1); if (late === 2) R.mark(id, false, first); // หาไม่เจอนาน นับว่ายากไป
      if (Hint.state().big) t.big = C.hint.grow;
    }
    function light(dt) { // สปอตไลต์ส่องเป้าที่ทำได้ตอนนี้
      const t = st.phase === 'play' && open() && !plan.roam && st.targets[st.next], s = Scene.spots[0] || (Scene.spots[0] = { x: 640, y: 330, f: 560, w: 1,
        a: 0 }),
        k = Scene.lite
        ? 1 : Math.min(1, dt * 7), go = (v, g) => (Math.abs(g - v) < 0.6 ? g : v + (g - v) * k);
      if (t) { s.x = go(s.x, t.x); s.y = go(s.y, t.y); s.f = go(s.f, Math.max(556, Math.min(600, t.y + 60)));
        } const a = t && Scene.open > 0.9 && t.show >= 1 ? 1 : 0;
      s.a = Math.abs(a - s.a) < 0.03 ? a : s.a + (a - s.a) * k;
    }
    // canvas บนกำลังวาดเป้านี้อยู่ (กะพริบ) canvas ล่างต้องเว้นไว้ ไม่อย่างนั้นเห็นซ้อนกันสองตัว
    const lifted = (t) => !!(st.onTop && t && t === st.targets[st.next] && st.phase === 'play' && t.show >= 1 && !t.shake && open());
    const paint = (c, t, i, k, art) => { const e = t.show < 1 ? 1 - Math.pow(1 - t.show, 3) * 1.4 : 1, w = (260 * size(t) * k * Math.max(0, e)) / 100;
      const wob = t.shake ? Math.sin(t.shake * 50) * 9 * t.shake : 0; if (w <= 1) return;
      c.save(); c.translate(t.x + wob, top(t)); if (st.lean && !t.done) c.rotate(st.lean); // เอนตามลม
      V.paste(c, art, 0, 0, w * (plan.flap ? plan.flap(t) : 1), w, t.done ? 0 : 8); c.restore(); };
    const ring = (c, t) => { const r = size(t) * 0.86; c.lineWidth = size(t) * 0.11; c.strokeStyle = 'rgba(255,255,255,.28)'; c.beginPath();
      c.arc(t.x, t.y, r, 0, 7); c.stroke(); c.strokeStyle = '#ffcf4a'; c.beginPath(); c.arc(t.x, t.y, r, -1.571, -1.571 + t.fill * 6.283); c.stroke(); };
    // เป้าทั้งหมด วาดบนฉากหลังความมืด
    st.over = (c) => { if (plan.under) plan.under(c, top); st.targets.forEach((t, i) => { if (plan.air && !t.done) return;
      if (t.power && !def.bare) Scene.halo(c, t.x,
      top(t), 1.3 * size(t), 0.8 * t.power);
      if (!lifted(t)) paint(c, t, i, 1 + Math.sin(t.jump * 3.14) * 0.26, look(t, i));
      if (t.fill && !t.done && (i !== st.next || !open())) ring(c, t); }); if (plan.over) plan.over(c, top); };
    // ของที่ขยับทุกเฟรมวาดบน canvas บน ใต้ตัวละคร ฉากหลังจึงไม่ต้องวาดใหม่ app.js เรียกทุกหน้าที่ยังเห็นเวที
    st.above = (plan.above || act.above) && ((c) => { c.save(); Scene.gap(c); if (act.above) act.above(c, st);
      if (plan.above) plan.above(c, top, (t) => paint(c, t, st.targets.indexOf(t), 1, look(t, -1))); c.restore(); });
    const signed = () => (plan.secret ? st.n === 0 : st.n === 0 || st.hits < C.signHits + 1);
    st.draw = (c, still) => { // canvas บน: ตัวละคร เป้าที่กะพริบ และคำใบ้
      const t = st.targets[st.next], fin = st.phase === 'end' || st.phase === 'over',
        hop = (p) => (fin && !Scene.lite ? Math.abs(Math.sin(st.t * 5 + p)) * 26 : 0);
      if (def.cast) def.cast(c, Scene, { fin, clear: st.phase === 'clear', show: st.phase === 'show', way, hop, t: st.t, duo: !!duo() });
      const d = duo(), on = d && st.phase === 'play' && !still; if (on && d.back) d.back(c);
      if (d) d.actor(c, { fin, clear: st.phase === 'clear', hop }); if (still) return; // มีแผ่นป้ายบังอยู่ วาดแค่ตัวละคร
      if (st.phase === 'play' && t && t.show >= 1 && open()) {
        const h = Hint.state(), k = 1.04 + Math.sin(st.t * (h.blink ? 9 : 5)) * (h.blink ? 0.1 : 0.04), r = size(t) * 0.5; c.save();
        if (plan.roam) { Scene.gap(c); } // เป้าที่บินได้ต้องหายไปหลังม่าน
        if (!t.shake) paint(c, t, st.next, st.busy ? 1.02 : k, look(t, st.next)); c.restore(); if (act.how === 'still') ring(c, t);
          // point = จุดที่คำใบ้ชี้ ถ้าไม่ใช่ตัวเป้า { x, y, r, side, near } ไม่คืนค่า = ตอนนี้ไม่ต้องใบ้
          const at = act.point ? act.point(st, t, h) : { x: t.x, y: t.y, r: act.how === 'still' ? r * 1.85 : r }, say = def.word || word.word;
          const off = !st.busy && !st.turn() && !plan.air && Hint.off(st, def.act); st.offTip = !!off; // offTip ให้ชุดทดสอบดู
          if (off) Hint.body(c, off, Game.input.tip, st.t); else if (at && !st.busy && !st.turn()) Hint.draw(c, { p: at, r: at.r, side: at.side, near: at.near,
            tip: Game.input.tip, how: st.how, word: typeof say === 'function' ? say(t, st) : say, sign: signed(), t: st.t });
      }
      if (act.front && ((st.phase === 'play' && t && t.show >= 1) || st.phase === 'show')) act.front(c, st);
      st.bursts = st.bursts.filter((b) => { const a = (st.t - b.at) / 0.8; if (a >= 1) return false; G.burst(c, b.t.x, top(b.t), b.t.s / 2, a);
        return true; });
      if (st.phase === 'end') for (let i = 0; i < 5; i++) { const a = (st.t * 0.6 + i * 0.37) % 1;
        G.burst(c, 230 + ((i * 397) % 820), 190 + ((i * 131) % 150), 20, a); }
      if (on && d.front) d.front(c); if (d && st.phase !== 'over') d.bar(c);
      // quiz = เด็กต้องเลือกท่าเอง พ้นช่วงสอนแล้วเมาส์มุมจอไม่เฉลย
      const h = Hint.state(); if (st.phase !== 'over') Hint.mouse(c, act.quiz && !(signed() || h.trail || h.demo) ? '' : st.how);
    };
    // บอตถามว่าต้องทำอะไรต่อ ด่านกำหนดเองได้ด้วย def.bot
    st.bot = () => { const t = st.phase === 'play' && st.targets[st.next]; if (st.phase === 'play' && st.next < 0 && duo()) return duo().bot();
      if (!t || t.show < 1) return null;
      const d = duo(), b = (d && d.bot(t)) || (plan.bot && plan.bot()); if (b) return b; if (st.turn()) return null; return def.bot ? def.bot(st,
        t) : act.bot ? act.bot(st, t)
      : [{ do: def.act, x: t.x, y: t.y }]; };
    // ไอคอนตัวนับในป้ายบนสุด [หลับ, ตื่น]
    st.icons = [false, true].map((on) => { const [v, c] = Art.paper.canvas(108, 108); c.translate(54, 51); c.scale(0.8, 0.8); def.icon(c, on); return v; });
    scene(st.n); return (Stage.now = st);
  };
})();
