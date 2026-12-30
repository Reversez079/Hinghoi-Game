// โซนจอจริง: รายการงานทีละข้อบนจอคอมจำลอง หน้าตาเดียวกับ Stage.start (event update draw bot) app.js จึงใช้ได้เหมือนกัน
// def: { desk: ตัวเลือกของ Desk.open, tasks: (จำนวน, rnd, ตัวเลือกจอ, เล่นซ้ำไหม, ชุดที่) => [งาน], cast }
//   desk เป็น (rnd, เล่นซ้ำไหม, ชุดที่) => ตัวเลือก ได้ เพื่อให้ไอคอนเปลี่ยนที่ทุกรอบ
//   keep = พลาดหรือขึ้นข้อใหม่แล้วไม่ปิดหน้าต่างที่เปิดไว้ เด็กปิดเองเหมือนเครื่องจริง
//   right = โซนนี้ใช้คลิกขวา และไม่ปิดหน้าต่างให้เหมือน keep
//   งาน: { pic: ไอคอนในป้าย, ask: ข้อความในป้าย (ไม่ใส่ = text.play.goal), at: id ของที่ต้องทำ, ok: (e) => true ถูก, false พลาด, null ไม่เกี่ยว, bot,
//     now() id ของที่ต้องทำตอนนี้ (งานหลายขั้น), how() ท่าที่ต้องใช้ตอนนี้ double right หรือ hold ใช้ในคำใบ้,
//     ask เป็นฟังก์ชันได้ ok คืน 'step' = ทำถูกหนึ่งขั้น งานยังไม่จบ
//   งานที่เปิดหน้าต่างให้ครอบด้วย Desk.neat(งาน) ทำเสร็จแล้วเด็กต้องกด ✕ ปิดเองจนหมด เกมไม่ปิดให้
//   plan on = ขั้นของข้อนี้และขั้นที่อยู่ (แบบอยู่หัวไฟล์ js/desk-teach.js) goal = ข้อความในป้ายตอนลองเอง (ไม่ใส่ = ask)
//   config.zones[โซน].teach = [ข้อที่สอน] ข้ออื่นและรอบเล่นซ้ำเป็น "ลองเอง" ติดเกิน config.desk จึงมีปุ่มขอคำใบ้  ไม่มี teach = แบบเดิม
//   quiet = ไม่มีคำใบ้เอง ติดเกิน config.sign.clue วินาทีขึ้นปุ่มขอคำใบ้ กดแล้วชี้ขั้นต่อไปขั้นเดียว
//     งานใน quiet ใช้ step() ทำไปกี่ขั้น และ met() ครบหรือยัง แทน ok
//   keys() ของงาน = ขั้นนี้เป็นตาคนแป้น  key(st, e) ของโซน = รับปุ่มเอง คืน true เมื่อใช้ปุ่มนั้นแล้ว
//   pair(st) = งานของสองคนเอง (ไม่ใช้ป้าย Space)  tick(st, dt) เรียกทุกเฟรม  end = ชื่นชมผลงานกี่วินาที  turn = สลับที่ก่อนเริ่ม
//   tasks ได้ { way, key, at } เป็นตัวสุดท้าย (แบบไหน และเล่นค้างไว้ที่ข้อไหน)
//     begin() จัดจอก่อนเริ่มข้อนี้, to() id ของที่ต้องลากไปหา หรือ 'end' = สุดบรรทัด วาดเส้นประนำทาง }
(function () {
  const Game = window.Game, Art = window.Art, Stage = Game.stage, Scene = Game.scene, Hint = Game.hint, Desk = Game.desktop, G = Art.paperGuide,
    C = Game.config,
    T = Game.text, U = Art.board;
  // งานพื้นฐาน: คลิกรูปที่เหมือนในป้าย
  Desk.find = (art) => ({ pic: art, at: art, ok: (e) => (e.do === 'click' ? e.art === art : null) });

  let shown = 0; // ปิดหน้าต่างเป็นมากี่ครั้งแล้ว สองครั้งแรกชี้ปุ่ม ✕ ให้เห็นเลย
  const val = (v) => (typeof v === 'function' ? v() : v), SHUT = (Desk.SHUT = { k: 'close', pic: 'shut', say: T.desk.shut });
  Desk.neat = (t) => { let left = false; const plan = t.plan && [...t.plan, { ...SHUT, say: T.desk.neat }]; return { ...t, plan,
    on: () => (left ? plan.length - 1 : t.on()), goal: t.goal && (() => (left ? T.desk.neat : val(t.goal))), begin: () => { left = false;
      if (t.begin) t.begin(); },
    ask: () => (left ? T.desk.neat : val(t.ask)),
    now: () => (left ? Desk.last() : t.now ? t.now() : t.at), how: () => (left ? 'left' : t.how()),
    to: t.to && (() => (left ? null : t.to())), show: plan ? t.show : () => left && shown < 2,
    ok: (e) => { if (left) { if (Desk.last()) return null; shown++; return true; } const r = t.ok(e); if (r !== true) return r;
      left = true; return Desk.last() ? 'step' : true; },
    bot: () => { if (!left) return t.bot(); const p = Desk.at(Desk.last()); return p && [{ do: 'click', x: p.x, y: p.y }]; } }; };

  Stage.desk = (id, sid, z, def, set, first, way, key) => {
    way = way || 'main'; key = key || id;
    const cfg = C.zones[id], rnd = Game.rounds.rng(id, set), desk = typeof def.desk === 'function' ? def.desk(rnd, !first, set, { way, key }) : def.desk,
      tasks = def.tasks(cfg.tasks, rnd, desk, !first, set, { way, key, at: Game.save.data.at[key] || 0 }), tail = def.end || C.wait.end,
      word = T.play[id];
    const again = !first && sid !== 'sq', seen = new Set(), mode = () => (def.quiet ? 'quiet' : !cfg.teach ? 'plain' : !again && cfg.teach.includes(st.n)
      ? 'teach' : 'own');
    // ขั้นที่กำลังทำ  bar = มีหน้าต่างบังอยู่ ต้องปิดก่อน แล้วค่อยกลับมาขั้นเดิม
    const step = () => { const t = tasks[st.n], i = t.plan ? Math.max(0, Math.min(t.plan.length - 1, t.on())) : 0, id = spot(), how = t.how ? t.how() : 'left',
      s = t.plan ? t.plan[i] : { k: t.to && t.to() ? 'drag' : how, pic: t.pic }, bar = /^x:/.test(id || '') && s.k !== 'close'; return { t, i, id, bar,
      s: bar ? SHUT : s }; };
    const words = () => { const t = tasks[st.n], m = mode(); return (m === 'teach' ? val(step().s.say) : m === 'own' ? val(t.goal) : '') || val(t.ask)
      || st.goal; };
    // ข้อความที่เด็กพิมพ์อยู่เทียบกับที่ต้องพิมพ์: ถูกแล้วสีเขียว ที่เหลือสีแดงเมื่อพิมพ์ผิด  t.part() = [พิมพ์แล้ว, ต้องพิมพ์]
    const typed = () => { const t = tasks[st.n], p = t.part && t.part(); return p ? p[0] + '|' + ((t.note && t.note()) || '') : ''; };
    const spell = (say, have, want) => { const at = say.textContent.lastIndexOf(want); if (at < 0 || !have) return; let k = 0;
      while (k < have.length && have[k] === want[k]) k++;
      const bad = have.length > k; while (k && /[\u0E31\u0E33-\u0E3A\u0E47-\u0E4E]/.test(want[k] || '')) k--;
        const all = say.textContent, tag = (s, c) => { const e =
        document.createElement('span'); e.className = c; e.textContent = s; return e; };
      say.replaceChildren(all.slice(0, at), tag(want.slice(0, k), 'fine'), tag(want.slice(k), bad ? 'off' : ''), all.slice(at + want.length),
        have === want ? ' ✓' : ''); };
    const st = { id, sid, z, def, way, set, first, look: null, desk: true, n: Math.min(Game.save.data.at[key] || 0, tasks.length - 1), t: 0, wait: 0,
      hits: 0, phase: 'play', mood: 'normal',
      targets: tasks, goal: word.goal, can: word.can, fresh: true, rest: true, how: '', bursts: [], stuck: 0, offer: false, tip: false, step: 0,
      key: '', k: '', base: 0, show: false };
    const task = () => tasks[st.n], duo = Game.players, spot = () => (task().now ? task().now() : task().at); let once = 0; // once = คลิกทีเดียวไปแล้ว รออีกที
    // สองคน: คนแป้นกด Space เปิดป้ายก่อน คนเมาส์จึงรู้ว่าต้องคลิกอะไร
    const shut = () => duo.two() && !def.pair && !st.opened && st.phase === 'play', 
      bell = () => { const e = document.querySelector('#ui .role'); e.classList.remove('nag');
        void e.offsetWidth; e.classList.add('nag'); }; // เด้งใหม่ทุกครั้ง
    const act = (e) => {
      if (st.phase !== 'play' || !Desk.full()) return; if (shut()) { if (e.do === 'click') bell(); return; }
      if (/^(type|naming)$/.test(e.do)) st.stuck = 0; Hint.touch(); once = e.do === 'click' && task().how && task().how() === 'double' &&
        e.id === spot() ? C.wait.once : 0;
      if (e.do === 'right' && !def.right) { Game.screens.say(document.getElementById('ui'),
        T.leftBtn); return; } const r = task().ok(e); if (r === null || r === undefined) return; if (!r) { Hint.miss();
          if (Hint.state().trail && !def.right && !def.keep) Desk.tidy();
          return; }
      Hint.hit(); point(false); st.bursts.push(st.t); st.fresh = true; if (r !== 'step') win();
    };
    const win = () => { st.offer = st.tip = false; st.stuck = st.step = 0; if (st.k) seen.add(st.k);
      task().done = true; st.hits++; const end = st.n === tasks.length - 1;
      if (end) { Game.save.star(id, way); Game.save.at(key, 0); } else Game.save.at(key, st.n + 1); st.phase = end ? 'end' : 'clear';
      st.wait = end ? cfg.next + tail : cfg.next;
    };
    // โซนที่ไม่มีคำใบ้เอง: ดูว่าทำถึงขั้นไหนแล้ว ติดนานค่อยขึ้นปุ่มให้ขอ
    const quiet = (dt) => { const k = task().step(); if (k !== st.step) { if (k > st.step) { st.bursts.push(st.t); Game.sound.hit(); } st.step = k;
      st.stuck = 0;
      st.offer = st.tip = false;
      st.fresh = true; } if (task().met()) { point(false); st.bursts.push(st.t); st.fresh = true; win(); return; }
      st.stuck += dt; if (st.stuck > C.sign.clue && !st.offer && !st.tip) st.offer = st.fresh = true; point(st.tip); };
    // ชี้ของที่ต้องทำ และสาธิตท่าให้ดู
    const point = (on) => { st.show = !!on; if (!on) { Desk.mark(null); Desk.guide.hide(); return; } const { t, s, id } = step(), p = id && Desk.at(id),
      m = Desk.guide.move(t, s, id); if (def.quiet && m.how !== 'enter' && m.how !== 'type') m.tx = t.tip();
      m.low = p ? p.low : 0; Desk.mark(m.how === 'type' || m.how === 'enter' ? null : id); if (p) Desk.guide.show(m); else Desk.guide.hide(); };
    // เปลี่ยนขั้นแล้วเริ่มนับใหม่ ชนิดที่ผ่านแล้วไม่สาธิตซ้ำเอง
    const turn = () => { const { i, s, bar } = step(), key = st.n + ':' + (bar ? 'x' : i), h = Hint.state(); if (key !== st.key) { if (st.k
      && st.key.startsWith(st.n + ':')) seen.add(st.k); st.key = key; st.k = s.k; st.stuck = 0; st.offer = st.tip = false; st.base = h.miss; st.fresh = true; }
      st.base = Math.min(st.base, h.miss); };
    const lead = (dt) => { const m = mode(), force = task().show && task().show(); Hint.update(dt); if (once) { once = Math.max(0, once - dt);
      if (!once) Hint.miss(); } if (m === 'plain') { const h = Hint.state(); point(h.trail || h.miss || h.blink || force); return; } turn();
      if (m === 'teach') { const h = Hint.state(); point(!seen.has(st.k) || h.trail || h.miss || force); return; } Hint.touch(); st.stuck += dt;
      if ((st.stuck > C.desk.clue || Hint.state().miss - st.base >= C.desk.miss) && !st.offer && !st.tip) st.offer = st.fresh = true; point(st.tip || force); };
    // การ์ดของใหม่ถามว่าตอนนี้ต้องใช้อะไร
    st.need = () => { const id = st.spot(), p = id && Desk.at(id); if (!p) return null; const { t, s } = step(), m = Desk.guide.move(t, s, id);
      return { id, how: m.how, low: p.low, card: s.card, word: s.word }; };
    st.spot = () => (shut() || !Desk.full() ? null : spot()); // ของที่ต้องทำตอนนี้ ใช้ในการ์ดของใหม่
    st.clue = () => { st.tip = st.fresh = true; st.offer = false; };
    tasks.slice(0, st.n).forEach((t) => { t.done = true; }); Hint.reset(); Desk.open(desk); Desk.on = act;
    const begin = () => { if (task().begin) task().begin(); }; begin();
    // ปุ่มที่คลิกค้างไว้ต้องไม่ทำงานเมื่อกด Space
    st.event = (kind, e) => { if (def.key && kind === 'key' && st.phase === 'play' && Desk.full() && def.key(st, e)) return;
      if (kind !== 'key' || e.code !== 'Space' || e.repeat || !shut() || !Desk.full()) return; const a = document.activeElement;
      if (a && a.blur) a.blur(); st.opened = st.fresh = true; Hint.reset(); };
    st.update = (dt) => {
      st.t += dt; const fin = st.phase === 'end' || st.phase === 'over'; st.mood = fin ? 'happy' : 'normal';
      if (st.phase === 'play' && (words() !== st.said || typed() !== st.typed)) st.fresh = true; // ข้อความเปลี่ยนตามขั้นที่ทำถึง
      if (def.tick && st.phase === 'play') def.tick(st, dt); if (def.quiet) { if (st.phase === 'play' && Desk.full()) quiet(dt); }
      else if (st.phase === 'play' && Desk.full() && !shut()) lead(dt); if (st.show && (st.phase !== 'play' || shut())) point(false);
      if (st.wait) { st.wait = Math.max(0, st.wait - dt); if (!st.wait) { if (st.phase === 'end') { st.phase = 'over'; Game.app.done(st); }
      else { st.n++; st.rest = true; st.opened = false; st.phase = 'play'; st.fresh = true; Hint.reset();
        if (!def.right && !def.keep) Desk.tidy(); begin(); } } }
      st.full = st.phase === 'play' || st.phase === 'clear' || st.wait > tail; // ทำครบแล้วจอย่อกลับไปตั้งบนเวที
      const want = fin && !st.full ? 0 : 0.55, d = want - Scene.dark; Scene.grow = fin ? 1 : st.n / tasks.length;
        Scene.dark = Scene.lite || Math.abs(d) < 0.01 ? want
        : Scene.dark + d * Math.min(1, dt * 2.5); Scene.stamp = 'desk';
    };
    // เส้นประจากของที่ต้องลากไปหาปลายทาง
    const road = (c) => { const a = Desk.at(spot()), to = task().to(),
        e = a && to && (to === 'end' ? { x: a.x + a.r, y: a.y, r: 0 } : Desk.at(to)); if (!e) return;
      const line = to === 'end', x0 = line ? a.x - a.r : a.x, L = Math.hypot(e.x - x0, e.y - a.y) || 1,
        k = (L - (line ? 0 : e.r > 200 ? 0 : e.r + 24)) / L, y = line ? 34 : 0,
        x1 = x0 + (e.x - x0) * k, y1 = a.y + (e.y - a.y) * k, s = line ? 0 : 70 / L, q = Math.atan2(e.y - a.y, e.x - x0); c.save(); c.lineCap = 'round';
      [['#1b1b1f', 11], ['#ffe07a', 6]].forEach(([col, w]) => { c.strokeStyle = c.fillStyle = col; c.lineWidth = w; c.setLineDash([14, 15]);
        c.lineDashOffset = Scene.lite ? 0 : -st.t * 40; c.beginPath(); c.moveTo(x0 + (e.x - x0) * s, a.y + (e.y - a.y) * s + y);
        c.lineTo(x1, y1 + y); c.stroke();
        c.setLineDash([]); const h = w > 9 ? 25 : 20;
        c.beginPath(); c.moveTo(x1 + Math.cos(q) * h, y1 + y + Math.sin(q) * h); c.lineTo(x1 + Math.cos(q + 2.3) * h,
          y1 + y + Math.sin(q + 2.3) * h); c.lineTo(x1 + Math.cos(q - 2.3) * h, y1 + y + Math.sin(q - 2.3) * h); c.fill(); }); c.restore(); };
    st.draw = (c, still) => {
      const fin = st.phase === 'end' || st.phase === 'over', hop = (p) => (fin && !Scene.lite ? Math.abs(Math.sin(st.t * 5 + p)) * 26 : 0);
      if (Desk.zoom < 0.4) { c.save(); c.beginPath(); c.rect(168, 66, 944, 554); c.clip(); c.translate(0, Desk.zoom * 1200); // ตัวละครหลบลงใต้เวทีตอนจอขยาย
        def.cast(c, Scene, { fin, clear: false, hop, t: st.t, up: st.phase === 'over' ? tail : fin ? Math.max(0, tail - st.wait) : 0 }); c.restore(); }
      if (still) return;
      if (st.phase === 'play' && Desk.full() && task().to && task().to() && st.show) road(c);
      st.bursts = st.bursts.filter((b) => { const a = (st.t - b) / 0.8; if (a < 1) G.burst(c, st.star, 42, 14, a); return a < 1;
        });
      if (st.phase === 'end' && !st.full) for (let i = 0; i < 5; i++) { const a = (st.t * 0.6 + i * 0.37) % 1; G.burst(c, 230 + ((i * 397) % 820),
        190 + ((i * 131) % 150), 20, a); }
    };
    // แถบงานบนสุด: ข้อความ รูปในป้าย และดาว
    st.count = (ui) => {
      const t = task(), pic = ui.querySelector('.pic'), role = ui.querySelector('.role'), hide = shut();
      role.hidden = !duo.two() || !!def.pair; if (def.pair) Desk.pair(duo.two() && st.phase === 'play' ? def.pair(st).rows : null, def.pair(st).lamps);
      const m = mode(), own = m === 'own' || m === 'quiet', now = step(), list = hide || m === 'plain' || (own && t.plan && t.plan.length === 1 &&
        t.plan[0].pic === t.pic) ? [] : now.bar && m === 'teach' ? [now.s] : t.plan || [],
        chips = ui.querySelector('.chips'), help = st.offer || st.tip; ui.querySelector('.help').hidden = !st.offer; ui.querySelector('.mine').hidden = hide
        || !own || help || !!duo.two(); chips.innerHTML = st.phase === 'play' ? Desk.guide.chips(list, now.bar && m === 'teach' ? 0 : now.i, own ? 'own'
        : 'teach', help) : Desk.guide.chips(list, list.length, 'teach'); const say = ui.querySelector('.say'); say.hidden = hide;
      pic.hidden = hide || (m === 'teach' && !!list.length); say.textContent = st.said = words(); const part = !hide && st.phase === 'play' && t.part
        && t.part(); st.typed = typed();
      if (part) spell(say, ...part); const tip = (st.phase === 'play' && !hide && t.note && t.note()) || '', scr = ui.querySelector('.scr');
        let e = scr.querySelector('.dtip');
      if (tip && !e) { e = document.createElement('div'); e.className = 'card dtip'; scr.append(e); } if (e) { e.hidden = !tip; e.textContent = tip; }
      if (!role.hidden) { const kb = hide || !!(t.keys && t.keys()); role.classList.toggle('keys', kb);
        role.innerHTML = `<b>${kb ? T.duo.who(duo.who().keys, T.keys) : T.duo.who(duo.who().mouse,
        T.mouse)}</b>${hide ? `<span class="open"><kbd>Space</kbd>${T.duo.sign}</span>` : ''}`; }
      pic.innerHTML = Art.stepPic(t.pic);
      pic.setAttribute('aria-label', typeof t.pic === 'string' ? T.desk.name[t.pic] || T.desk.start : '');
        ui.querySelector('.got').classList.toggle('many', tasks.length > 6);
      ui.querySelector('.got').replaceChildren(...tasks.map((_,
        i) => Art.paperUI.star(i < st.n || !!tasks[i].done, 40)));
      // ป้ายยาวเกินแถบ: ย่อทีละระดับจนพอดี
      const bar = ui.querySelector('.task'); bar.classList.remove('t1', 't2', 't3'); for (let i = 1; i < 4 && bar.scrollWidth > bar.clientWidth; i++)
        bar.classList.add('t' + i);
      // ดาวดวงล่าสุดอยู่ตรงไหน ใช้โปรยกระดาษ
      const b = ui.querySelector('.got').children[st.n].getBoundingClientRect(), g = ui.parentNode.getBoundingClientRect();
      st.star = ((b.left + b.width / 2 - g.left) * 1280) / g.width;
    };
    st.bot = () => { const t = st.phase === 'play' && Desk.full() && task(); if (!t) return null;
      if (shut()) return [{ do: 'key', key: 'Space' }]; if (t.bot) return t.bot(); const p = Desk.at(t.at);
      return p && [{ do: 'click', x: p.x, y: p.y }]; };
    st.close = () => Desk.close(); return st;
  };
})();
