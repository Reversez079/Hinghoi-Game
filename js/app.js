// เริ่มเกม วนลูป เปลี่ยนหน้า และวาดตัวชี้
(function () {
  const Game = window.Game, Art = window.Art, S = Game.screens, Scene = Game.scene, In = Game.input, Stage = Game.stage, T = Game.text, C = Game.config,
    Desk = Game.desktop,
    G = Art.paperGuide, calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, App = (Game.app = { page: '', ready: false }),
    Duo = Game.players;
  const game = document.getElementById('game'), ui = document.getElementById('ui'), [cb, ct] = ['.base',
    '.top'].map((q) => game.querySelector(q).getContext('2d'));
  let want = 0, curtain = 0, after = null, last = 0, clock = 0, slow = 0, px = 0, face = 1, turn = 1, hover = 0, arg = null, back = [], asleep = false,
    shown = 0;
  new ResizeObserver((e) => game.style.setProperty('--k', e[0].contentRect.width / 1280)).observe(game.parentNode);

  const SET = { home: 'home', set: 'home', map: 'sqmap', book: 'sqmap', ways: 'sqmap', who: 'sqmap', yard: 'sl' }, playing = () => !!Stage.now && ['play',
    'pause', 'done',
    'ask', 'swap', 'yardDone'].includes(App.page);
  function show(name, a) { App.page = name; arg = a; hover = 0; shown = performance.now(); if (name !== 'ask' && name !== 'pause') back = [];
    S.show(ui, name, a); want = name === 'pause' ? 0.55 : 1;
    if (name === 'play') S.count(ui, Stage.now);
    if (name === 'swap') Duo.show(ui); }
  // เปลี่ยนฉากหลังม่านปิดเสมอ หน้าที่ใช้ฉากเดียวกันสลับได้ทันที
  function open(name, a) {
    const key = SET[name]; if (Scene.name === key && !Stage.now && curtain > 0.9) { show(name, a); return; }
    behind(() => { leave(); Scene.load(key); if (name === 'yard') Scene.over = Game.practice.decor; Scene.dark = key === 'home' ? 0.8 : 0.35; show(name, a); });
  }
  const leave = () => { if (Stage.now && Stage.now.close) Stage.now.close(); Stage.now = null; };
  function behind(fn) { ui.innerHTML = ''; App.page = 'moving'; want = 0; after = fn; }
  // ทำต่อทันทีที่หน้าใหม่เปิด
  const then = (fn) => { if (!after) { fn(); return; } const f = after; after = () => { f(); fn(); }; };
  function play(sid, z, fresh, way) {
    const def = Stage.zone(sid, z); if (!def) { open('book', sid); then(() => S.say(ui, T.soon)); return; }
    behind(() => { leave(); const p = def.ways[way] && def.ways[way].props;
      Scene.load(def.set || Stage.all[sid].set, p || def.props, sid + z + (p ? way : '')); Scene.dark = 0.8; const st = Stage.start(sid, z, fresh, way);
      Scene.over = st.over; show('play'); });
  }
  App.yard = (st) => show('yardDone', st); // จบรอบในลานซ้อม
  App.done = (st) => { Duo.done(st); show('done', st); };

  const GO = {
    home: () => open('home'), map: (m) => { if (m) Duo.set(+m); open('map'); }, book: (sid) => open('book', sid), set: () => open('set'),
    // เข้าโซนที่เคยเล่นจบแล้วโดยไม่ได้บอกวิธี ให้เลือกวิธีก่อน ที่เล่นค้างไว้เล่นต่อเลย
    play: (sid, z, way) => { if (!Duo.count() && Stage.zone(sid, z)) { open('who', { sid, z, way }); return; }
      const id = `${sid}z${z}`, def = Stage.zone(sid, z), d = Game.save.data;
      if (!way && def && S.many(def) && (d.stars[id] || []).length && !d.at[id]) open('ways', { id, sid, z: +z, def }); else play(sid, +z, false, way); },
    // ลานซ้อม ไม่ใส่ชนิด = หน้าเลือก
    yard: (kind) => { if (!/^(th|en|mix|num|check|.+-.+)$/.test(kind || '')) { open('yard', kind); return; } behind(() => { leave(); Scene.load('sl', [],
      'play'); Scene.dark = 0.5;
      const st = Game.practice.start(kind); Scene.over = st.over; show('play'); }); },
    again: () => (Stage.now.yard ? GO.yard(Stage.now.yard) : play(Stage.now.sid, Stage.now.z, true, Stage.now.way)), look: () => Stage.now.look(),
    next: (sid, z) => { const n = Game.map.next(sid, +z); if (n) GO.play(...n); else open('book', sid); },
    // back = หน้าที่ซ้อนอยู่ข้างล่างหน้าพักและหน้าถามวับ
    pause: () => { if (App.page !== 'play') back.push([App.page, arg]); show('pause', Stage.now.sid); },
    resume: () => { const b = back.pop(); if (b) show(...b); else show('play'); }, ask: () => { back.push([App.page, arg]); show('ask'); },
    // เปลี่ยนจำนวนคนได้ทุกเมื่อ ด่านไม่เริ่มใหม่  มาจากหน้าเลือกกี่คน = เข้าโซนที่เลือกไว้
    mode: (n, sid, z, way) => { Duo.set(+n); if (sid) { GO.play(sid, z, way); return; } if (App.page === 'pause') { back = []; show('play'); }
      else show(App.page, arg); if (!Stage.now || !Stage.now.desk) S.say(ui, +n === 2 ? T.nowTwo : T.nowOne); },
    turn: () => { Duo.turn(); show(App.page, arg); }, 
    ready: (side) => { if (App.page !== 'swap') return; if (Duo.confirm(side)) show('play'); else Duo.show(ui); }, soon: () => S.say(ui, T.soon),
    fresh: () => { Game.save.clear(); show('home'); S.say(ui, T.cleared); },
    sound: () => { Game.save.data.opt.sound = 1 - Game.save.data.opt.sound; Game.save.write(); const b = ui.querySelector('.tr');
      if (b) { b.outerHTML = S.sound(); const e = ui.querySelector('.tr [data-icon]'), v = Art.paperUI.icon(e.dataset.icon, 42, e.dataset.c);
        v.style.width = v.style.height = '42px'; e.append(v); } },
    opt: (k, v) => { Game.save.data.opt[k] = +v; Game.save.write(); show('set'); }
  };
  App.go = (to) => { const [n, ...a] = to.split(':'); GO[n](...a); };
  function follow() { // ลิงก์ตรงจุด
    const l = Game.map.link(location.hash); if (!l) { if (!App.page) open('home'); return; } if (l.to === 'play' || l.mode === 2) Duo.set(l.mode);
    if (l.to === 'yard') { if (l.mode === 2) Duo.set(2); GO.yard(l.kind); return; } if (l.to === 'play') play(l.sid, l.z, false, l.way);
      else if (l.to === 'book') open('book', l.sid); else open('map');
    if (l.to === 'ask') then(GO.ask);
  }

  function pointer(size, mood, t) { // วิบคือตัวชี้ จุดขาวที่ปลายไม้คือจุดที่คลิกจริง
    const { x, y } = In.tip, w = size * Art.PAPER_PAD, flap = Scene.lite ? 0 : [0, 1, 2, 1][Math.floor(t * 13) % 4], k = Math.abs(turn) < 0.98 ? Math.max(0.12,
      Math.abs(turn)) : 1, lost = Math.max(0, 1.2 - (performance.now() / 1000 - In.shake));
    if (lost) { const r = 150 + Math.sin(lost * 14) * 24; Scene.halo(ct, x, y, r, Math.min(1, lost * 2)); Scene.halo(ct, x, y, r * 0.6, Math.min(1, lost * 2));
      }
    ct.save(); ct.translate(x, 0); ct.scale(k, 1); ct.translate(-x, 0); Art.view.paste(ct, Art.paperDuo('wib', mood, size, flap, true),
      x - Art.PAPER_TIP.x * size, y - Art.PAPER_TIP.y * size, w, w, 9); ct.restore(); G.dot(ct, x, y);
  }
  function home(t) { // ตัวละครในสปอตไลต์คือปุ่ม
    Scene.spots = [[364, 1], [916, 2]].map(([x, w]) => ({ x, y: 430, f: Scene.floor(1.36), w: 1.5,
      a: Scene.open > 0.9 ? (hover && hover !== w ? 0.55 : 1) : 0 }));
    const m = (w) => (hover === w ? 'happy' : 'normal'), h = (w, p) => (hover === w && !Scene.lite ? Math.abs(Math.sin(t * 5 + p)) * 14 : 0);
    if (Scene.open < 0.9) return; Scene.actor(ct, 'wib', m(1), 184, 364, 1.36, h(1, 0)); Scene.actor(ct, 'wib', m(2), 170, 846, 1.36, h(2, 0));
    Scene.actor(ct, 'wab', m(2), 170, 990, 1.36, h(2, 1.5));
  }
  function frame(now) {
    const gap = Math.max(0, (now - last) / 1000), dt = Math.min(0.1, gap) * C.speed, st = Stage.now; last = now; clock += dt;
    slow = gap > C.lite.slowFrame ? slow + gap : Math.max(0, slow - 0.03); if (slow > C.lite.after && gap < 1) Scene.lite = true;
    curtain += Math.max(-dt * 2.2, Math.min(dt * 1.3, want - curtain)); if (Math.abs(want - curtain) < 0.001) curtain = want;
    Scene.open = curtain === 1 ? 1 : 1 - Math.pow(1 - curtain, 2.4);
    if (after && curtain <= 0) { const f = after; after = null; f(); last = performance.now(); slow = 0; }
    const real = !!(st && st.desk), to = playing() && !real ? ((In.tip.x - 640) / 640) * C.camera : 0; Scene.C += (to - Scene.C) * Math.min(1, dt * 4);
      if (Math.abs(to - Scene.C) < 0.2) Scene.C = to;
    if (real) { Desk.want = App.page === 'play' && st.full !== false ? 1 : 0; Desk.tick(dt, Scene.open, App.page === 'moving');
      const b = ui.querySelector('.task');
      if (b) b.style.transform = `translateY(${Math.round((1 - Desk.zoom) * -96)}px)`; }
    const own = real && App.page === 'play' && Desk.zoom > 0.5; if (own !== App.own) { App.own = own; game.classList.toggle('real', own);
      } // own = ใช้ตัวชี้ของเครื่อง
    turn += (face - turn) * Math.min(1, dt * 13); ct.clearRect(0, 0, 1280, 720); const live = playing() && st === Stage.now;
    if (live && App.page === 'play' && Scene.open > 0.95) { Duo.tick(dt);
      if (st.rest) { st.rest = false; if (!st.yard && Duo.due(st)) show('swap'); } } // ถึงจุดพัก
    if (live && (App.page === 'play' || App.page === 'done' || App.page === 'yardDone')) { st.update(dt); if (st.fresh &&
      App.page === 'play') { st.fresh = false; S.count(ui, st); } }
    if (App.page === 'home') home(clock); else if (!live && App.page !== 'ask') Scene.spots = [];
    const card = live && st.above && /^(pause|ask|swap|done)$/.test(App.page); Scene.still = card ? st.above : null;
    Scene.draw(cb, dt); if (live && st.above && !card) st.above(ct);
    const cards = App.page === 'swap' || (App.page === 'done' && (st.type || S.many(st.def))) || App.page === 'yardDone'; // มีการ์ดเต็มจอ ไม่วาดตัวละครทับ
    if (live && Scene.open > 0.9 && App.page !== 'pause' && !cards) st.draw(ct, App.page === 'ask');
    if (!own && (In.touched || playing()) && !(live && App.page === 'play' && st.quiet && st.quiet()) && !(App.page === 'yardDone' &&
      In.moved < shown)) pointer(App.page !== 'play' ? C.wib.menu : live && st.menu ? C.wib.tiny : C.wib.play, live ? st.mood : clock % 4 < 0.14 ? 'blink' : 'normal',
      clock);
    App.frames = (App.frames || 0) + 1; if (document.hidden) asleep = true; else requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && asleep) { asleep = false; last = performance.now();
    requestAnimationFrame(frame); } });

  const send = (kind) => (e) => { if (App.page === 'play' && Stage.now && Scene.open > 0.95) Stage.now.event(kind, e); };
  In.on = { down: send('down'), up: send('up'), wheel: send('wheel'), swap: send('swap'), move: (() => { let x = 640; return (e) => {
    if (Math.abs(e.x - x) > 2) face = e.x > x ? 1 : -1; x = e.x; hover = e.el && e.el.dataset.who ? +e.el.dataset.who : 0; send('move')(e); }; })(),
  key: (e) => { if (e.code === 'Escape' && !e.repeat) { if (App.page === 'play' || App.page === 'swap') GO.pause();
    else if (App.page === 'pause' || App.page === 'ask') GO.resume(); }
  else if (App.page === 'swap') { if (e.code === 'Space' && !e.repeat) GO.ready('keys'); } else send('key')(e); } };
  // ปุ่มทั้งหมดกดผ่านที่นี่ ปุ่มที่คลิกแล้วไม่ค้างโฟกัส เพื่อให้ Space ใช้ในเกมได้
  ui.onclick = (e) => { const b = e.target.closest('[data-go]'); if (!b || App.page === 'moving') return; b.blur(); App.go(b.dataset.go); };

  const FONTS = [['Kodchasan', T.name], ['Noto Sans Thai Looped', 'ACPU'], ['Noto Sans Thai Looped', 'คลิก']];
  Promise.all(FONTS.map(([f, t]) => document.fonts.load(`700 24px '${f}'`, t))).catch(() => 0).then(() => {
    game.style.setProperty('--grain', `url(${Art.paperUI.grain()})`); In.init(game); Scene.lite = calm; Scene.load('home'); follow();
    window.addEventListener('hashchange', follow); App.ready = true; document.documentElement.dataset.ready = 1; last = performance.now();
      requestAnimationFrame(frame);
  });
})();
