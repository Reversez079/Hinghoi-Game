// โครงร่วมของทุกด่าน: ลองเอง เล่นจริง จบโซน ไฟล์ด่านส่งแค่ข้อมูลเข้ามาทาง Stage.add
(function () {
  const Game = window.Game, Art = window.Art, V = Art.view, G = Art.paperGuide, T = Game.text, C = Game.config, Hint = Game.hint, Scene = Game.scene;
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
    } }
  };

  Stage.start = (sid, z, fresh) => {
    const id = `${sid}z${z}`, def = Stage.zone(sid, z), act = Stage.acts[def.act], word = T.play[id], scenes = C.zones[id].scenes, cut = {};
    if (fresh) Game.save.at(id, 0);
    const st = { id, sid, z, def, scenes, n: Math.min(Game.save.data.at[id] || 0, scenes.length - 1), t: 0, wait: 0, phase: 'play', hits: 0, mood: 'normal',
      until: 0, targets: [], bursts: [], how: act.how, goal: word.goal, can: word.can };
    const look = (t, i) => { const on = t.done, k = on ? 'on' : i === st.next && Scene.spots[0] && Scene.spots[0].a > 0.5 ? 'spot' : 'off';
      return cut[k] || (cut[k] = V.cutout(260, 260, 130, 130, (c) => def.look(c, k), 1.5)); };
    const size = (t) => t.s * t.big, reach = (t) => size(t) / 2 + C.hitSlack, left = () => st.targets.findIndex((t) => !t.done);
    st.near = (x, y) => st.targets.filter((t) => t.show > 0.6 && Math.hypot(t.x - x, t.y - y) < reach(t)).sort((a, b) => Math.hypot(a.x - x,
      a.y - y) - Math.hypot(b.x - x, b.y - y))[0] || null;
    const scene = (n) => { // เริ่มฉากที่ n ของโซน
      st.n = n; st.phase = 'play'; st.wait = 0; st.targets = Stage.spread(scenes[n], def.avoid || []).map((t, i) => ({ ...t, big: 1, show: 0,
        delay: 0.12 * i, power: 0, jump: 0, up: 0 })); if (n === 0) Object.assign(st.targets[0], { x: 640, y: 330 });
      st.next = 0; Hint.reset(); if (n === 0 || !Game.save.data.opt.read) Hint.show(); st.fresh = true;
    };
    const hit = (t) => {
      t.done = true; t.jump = 1; st.hits++; st.fresh = true; st.mood = 'happy'; st.until = st.t + 0.8; st.bursts.push({ t, at: st.t }); Hint.hit();
      st.next = left(); if (st.next >= 0) return; const end = st.n === scenes.length - 1; st.phase = end ? 'end' : 'clear';
        st.wait = end ? C.wait.end : C.wait.clear;
      if (end) { Game.save.star(id, 'main'); Game.save.at(id, 0); } else Game.save.at(id, st.n + 1);
    };
    st.event = (kind, e) => {
      Hint.touch(); if (st.phase !== 'play' || !act[kind] || e.el) return; const r = act[kind](e, st); if (!r) return; if (r !== 'miss') { hit(r); return; }
      Hint.miss(); st.mood = 'oops'; st.until = st.t + 0.8; const t = st.targets[st.next]; t.shake = 0.5; if (Hint.state().big) t.big = C.hint.grow;
    };
    st.update = (dt) => {
      st.t += dt; if (st.t > st.until) st.mood = st.phase === 'end' ? 'happy' : st.t % 4 < 0.14 ? 'blink' : 'normal';
      if (st.phase === 'play') Hint.update(dt); let live = 0;
      st.targets.forEach((t) => { t.delay -= dt; const s = t.show, g = t.delay > 0 ? 0 : 1; t.show = Scene.lite ? g : Math.min(1, s + g * dt * 3.2);
        const p = t.power; t.power = Scene.lite ? +!!t.done : Math.min(1, p + (t.done ? dt * 5 : 0)); t.jump = Scene.lite ? 0 : Math.max(0, t.jump - dt * 1.7);
        t.shake = Math.max(0, (t.shake || 0) - dt); if (st.phase === 'clear' && st.wait < 1.1) t.up += dt * (260 + t.up * 2.4);
        if (s !== t.show || p !== t.power || t.jump || t.shake || (t.up && t.y - t.up > -90)) live = 1; });
      if (st.wait) { st.wait = Math.max(0, st.wait - dt); if (!st.wait) { if (st.phase === 'end') { st.phase = 'over'; Game.app.done(st);
        } else scene(st.n + 1); } }
      // ยิ่งปลุกได้มาก สวนยิ่งสว่าง และของในสวนเด้งตั้งขึ้น
      const all = scenes.length, part = st.targets.filter((t) => t.done).length / (st.targets.length || 1), fin = st.phase === 'end' || st.phase === 'over';
      Scene.grow = (st.n + part) / all; const want = fin ? 0 : 0.8 - 0.4 * (st.n / all), d = want - Scene.dark; Scene.dark = Scene.lite ||
        Math.abs(d) < 0.01 ? want : Scene.dark + d * Math.min(1, dt * 2.5);
      Scene.glows = st.targets.filter((t) => t.power && !(Scene.lite && t.up)).map((t) => ({ x: t.x, y: t.y - t.up, r: 330 * t.s / 100 + 60, a: t.power }));
      light(dt); if (live) st.tick = st.t; Scene.stamp = [st.n, st.tick, st.next, st.phase, Scene.spots[0] && Scene.spots[0].a > 0.5].join();
    };
    function light(dt) { // สปอตไลต์ส่องเป้าที่ทำได้ตอนนี้
      const t = st.phase === 'play' && st.targets[st.next], s = Scene.spots[0] || (Scene.spots[0] = { x: 640, y: 330, f: 560, w: 1, a: 0 }), k = Scene.lite
        ? 1 : Math.min(1, dt * 7), go = (v, g) => (Math.abs(g - v) < 0.6 ? g : v + (g - v) * k);
      if (t) { s.x = go(s.x, t.x); s.y = go(s.y, t.y); s.f = go(s.f, Math.max(556, Math.min(600, t.y + 60)));
        } const a = t && Scene.open > 0.9 && t.show >= 1 ? 1 : 0;
      s.a = Math.abs(a - s.a) < 0.03 ? a : s.a + (a - s.a) * k;
    }
    const paint = (c, t, i, k, art) => { const e = t.show < 1 ? 1 - Math.pow(1 - t.show, 3) * 1.4 : 1, w = (260 * size(t) * k * Math.max(0, e)) / 100;
      const wob = t.shake ? Math.sin(t.shake * 50) * 9 * t.shake : 0; if (w > 1) V.paste(c, art, t.x + wob, t.y - t.up, w, w, t.done ? 0 : 8); };
    // เป้าทั้งหมด วาดบนฉากหลังความมืด
    st.over = (c) => st.targets.forEach((t, i) => { if (t.power) Scene.halo(c, t.x, t.y - t.up, 1.3 * size(t), 0.8 * t.power);
      paint(c, t, i, 1 + Math.sin(t.jump * 3.14) * 0.26, look(t, i)); });
    st.draw = (c, still) => { // canvas บน: ตัวละคร เป้าที่กะพริบ และคำใบ้
      const t = st.targets[st.next], fin = st.phase === 'end' || st.phase === 'over',
        hop = (p) => (fin && !Scene.lite ? Math.abs(Math.sin(st.t * 5 + p)) * 26 : 0);
      if (def.cast) def.cast(c, Scene, { fin, clear: st.phase === 'clear', hop, t: st.t });
      if (still) return; // มีแผ่นป้ายบังอยู่ วาดแค่ตัวละคร
      if (st.phase === 'play' && t && t.show >= 1) {
        const h = Hint.state(), k = 1.04 + Math.sin(st.t * (h.blink ? 9 : 5)) * (h.blink ? 0.1 : 0.04), r = size(t) * 0.5; if (!t.shake) paint(c, t, st.next, k,
          look(t, st.next)); Hint.draw(c, { p: t, r, tip: Game.input.tip, how: st.how, word: word.word, sign: st.n === 0 || st.hits < C.signHits + 1,
            t: st.t });
      }
      st.bursts = st.bursts.filter((b) => { const a = (st.t - b.at) / 0.8; if (a >= 1) return false; G.burst(c, b.t.x, b.t.y - b.t.up, b.t.s / 2, a);
        return true; });
      if (st.phase === 'end') for (let i = 0; i < 5; i++) { const a = (st.t * 0.6 + i * 0.37) % 1;
        G.burst(c, 230 + ((i * 397) % 820), 190 + ((i * 131) % 150), 20, a); }
      if (st.phase !== 'over') Hint.mouse(c, st.how);
    };
    // บอตถามว่าต้องทำอะไรต่อ ด่านกำหนดเองได้ด้วย def.bot
    st.bot = () => { const t = st.phase === 'play' && st.targets[st.next]; if (!t || t.show < 1) return null; return def.bot ? def.bot(st, t)
      : [{ do: def.act, x: t.x, y: t.y }]; };
    scene(st.n); return (Stage.now = st);
  };
})();
