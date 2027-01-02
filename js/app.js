// เริ่มเกม วนลูป เปลี่ยนหน้า และวาดตัวชี้
(function () {
  const Game = window.Game, Art = window.Art, V = Art.view, S = Game.screens, Scene = Game.scene, In = Game.input, Stage = Game.stage, T = Game.text,
    C = Game.config,
    Desk = Game.desktop,
    G = Art.paperGuide, calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, App = (Game.app = { page: '', ready: false }),
    Duo = Game.players, Sound = Game.sound, Post = Game.post, Ask = Game.ask, Sky = Game.sky, Lesson = Game.lesson, Check = Game.check, News = Game.news,
    ASK = /^(ask|answer|poster)$/; // ASK = หน้าของถามวับ ซ้อนอยู่บนหน้าเดิม
  const game = document.getElementById('game'), ui = document.getElementById('ui'), [cb, ct] = ['.base',
    '.top'].map((q) => game.querySelector(q).getContext('2d'));
  const small = Art.paper.canvas(4, 4)[1]; let want = 0, curtain = 0, after = null, last = 0, clock = 0, slow = 0, px = 0, face = 1, turn = 1, hover = 0,
    arg = null, back = [], asleep = false,
    shown = 0;
  new ResizeObserver((e) => game.style.setProperty('--k', e[0].contentRect.width / 1280)).observe(game.parentNode);

  const SET = { home: 'home', who: 'home', set: 'home', map: 'sqmap', book: 'sqmap', yard: 'sl', sum: 's9', post: 'sp', stamps: 'sp', card: 'sqmap', sky: 'sx',
    checked: 'sqmap', teach: 'home' }, playing = () => !!Stage.now &&
    ['play',
    'pause', 'done',
    'ask', 'answer', 'poster', 'swap', 'yardDone', 'news', 'set'].includes(App.page);
  function show(name, a) { if (!/^(done|post|stamps|sky)$/.test(name)) Sound.hush(); App.page = name; arg = a; hover = 0; shown = performance.now();
    if (!ASK.test(name) && name !== 'pause' && !(name === 'set' && Stage.now)) back = []; // ตั้งค่าที่เปิดจากหน้าหยุด โซนยังค้างอยู่
    const over = ASK.test(name); game.classList.toggle('asking', over); // ถามวับเต็มจอ ซ่อนเป้าของโซนที่พักไว้
    if (Stage.now) { Scene.over = over ? null : Stage.now.over; Scene.stamp = 'หน้า' + name; }
    S.show(ui, name, a); want = name === 'pause' ? 0.55 : 1;
    if (name === 'play') S.count(ui, Stage.now);
    if (name === 'news') News.paint(); if (name === 'swap') Duo.show(ui); Ask.paint(ui, name); Lesson.paint(ui); }
  // เปลี่ยนฉากหลังม่านปิดเสมอ หน้าที่ใช้ฉากเดียวกันสลับได้ทันที
  function open(name, a) {
    const key = SET[name]; if (Scene.name === key && !Stage.now && curtain > 0.9) { show(name, a); return; }
    behind(() => { leave(); dress(name); show(name, a); });
  }
  const dress = (name) => { const post = SET[name] === 'sp'; if (post) { Scene.load('sp', Post.PROPS, 'post'); Scene.grow = 1; }
    else if (name === 'sky') { Scene.load('sx', Sky.PROPS, 'sky'); Scene.grow = 1; } else Scene.load(SET[name]);
    if (name === 'yard') Scene.over = Game.practice.decor; Scene.dark = SET[name] === 'home' ? 0.8 : 0.35; };
  const quit = () => { if (Stage.now && Stage.now.close) Stage.now.close(); Stage.now = null; }, leave = () => { quit(); Ask.drop(); Ask.calm(); V.todo = [];
    V.warm = []; Scene.C = 0; };
  // จัดฉากของโซน จำไว้ใน st.scene เพื่อจัดใหม่ได้เมื่อกลับจากถามวับ
  const stand = (scene, make) => { Scene.load(...scene); const st = make(); st.scene = scene; Scene.over = st.over; return st; };
  function behind(fn) { Sound.fx('curtain'); Sound.hush(); ui.innerHTML = ''; App.page = 'moving'; want = 0; after = fn; }
  // ทำต่อทันทีที่หน้าใหม่เปิด
  const then = (fn) => { if (!after) { fn(); return; } const f = after; after = () => { f(); fn(); }; };
  // ซ้อมวาดหนึ่งรอบหลังม่าน ภาพที่ใช้ครั้งแรกจะพร้อมก่อนม่านเปิด
  const rehearse = (st) => ['over', 'above', 'draw'].forEach((k) => { if (st[k]) V.todo.push(() => { if (st === Stage.now) st[k](small, false); }); });
  function play(sid, z, fresh, way) {
    const def = Stage.zone(sid, z); if (!def) { GO.book(sid, z); then(() => S.say(ui, T.soon)); return; }
    Lesson.played(sid); behind(() => { leave(); const p = def.ways[way] && def.ways[way].props;
      Scene.dark = 0.8; stand([def.set || Stage.all[sid].set, p || def.props, sid + z + (p ? way : '')], () => Stage.start(sid, z, fresh, way));
      if (sid === 'sc') Check.begin(z);
      show('play'); Sound.zone(Stage.now); rehearse(Stage.now); });
  }
  const newer = (k, view) => { News.open(k, view); show('news'); };
  App.finish = (st) => show('done', { sid: st.sid, z: st.z, st });
  App.yard = (st) => show('yardDone', st); // จบรอบในลานซ้อม
  App.done = (st) => { if (Ask.on) { show('answer', st.z); return; }
    if (st.sid === 'sc') { GO.checked(Check.done(st)); return; }
    if (st.sid === 'sp') { const got = Post.done(st); Duo.done(st);
      open(got.big ? 'stamps' : 'post', { got }); then(() => Sound.fx('stamp', 0, 0.5)); return; } Duo.done(st); if (st.sid === 'sx') open('sky', { got: st.z }); else App.finish(st); };

  const GO = {
    home: () => open('home'), map: (m) => { if (m) Duo.set(+m); open('map'); }, 
    set: (tab) => { if (App.page === 'pause') back.push(['pause', arg]); (/^(set|pause)$/.test(App.page) ? show : open)('set', +tab || 0); },
    // กลับจากโซนไหน หน้าเลือกเปิดที่โซนนั้น
    book: (sid, z) => { const st = Stage.now; open('book', { sid, z: +z || (st && st.sid === sid ? st.z : 1) }); },
    zone: (sid, z) => { arg.z = +z; show(App.page, arg); ui.querySelector(`[data-go="zone:${sid}:${z}"]`).focus(); },
    // ยังไม่เคยเลือกจำนวนคน = เล่นคนเดียว
    play: (sid, z, way) => { if (!Duo.count()) Duo.set(1); play(sid, +z, false, way); },
    // ลานซ้อม ไม่ใส่ชนิด = หน้าเลือก
    yard: (kind) => { if (!/^(th|en|mix|num|check|.+-.+)$/.test(kind || '')) { open('yard', kind); return; } behind(() => { leave(); Scene.dark = 0.5;
      stand(['sl', [], 'play'], () => Game.practice.start(kind)); show('play'); }); },
    again: () => (Ask.on ? GO.asktry(Stage.now.z) : Stage.now.yard ? GO.yard(Stage.now.yard)
      : Stage.now.sid === 'sp' ? GO.job(Stage.now.z) : play(Stage.now.sid, Stage.now.z, true, Stage.now.way)),
      look: () => Stage.now.look(),
    // back = หน้าที่ซ้อนอยู่ข้างล่างหน้าพักและหน้าถามวับ
    clue: () => Stage.now.clue(), sum: () => open('sum'), finish: () => { Stage.now.end(); open('sum'); },
    // การ์ดของใหม่: news:left ดูซ้ำ  newsoff ปิดหรือข้าม
    news: (k) => newer(k, true), newsoff: () => { News.shut(); if (Stage.now) show('play'); else open('map'); },
    pause: () => { if (App.page !== 'play') back.push([App.page, arg]); show('pause', Stage.now.sid); },
    resume: () => { const b = back.pop(); if (b) show(...b); else if (Ask.on && ASK.test(App.page)) GO.unask(); else show('play'); },
    // ถามวับ: ask เปิดรายการ ask:21 เปิดข้อ 21  asktry เริ่มรอบลอง (โซนเดิมพักไว้ใน Ask.held)  unask กลับที่เดิม
    ask: (no) => { if (!ASK.test(App.page)) { back.push([App.page, arg]); Ask.cat = Ask.num = ''; } if (Ask.get(no)) show('answer', +no); else show('ask'); },
    asklist: () => show('ask'), askcat: (n) => { Ask.cat = n; show('ask'); }, asknum: (n) => Ask.type(n), askdel: () => Ask.del(),
    askgo: () => { const no = Ask.enter((t) => S.say(ui, t)); if (no) show('answer', no); },
    poster: () => { if (!ASK.test(App.page)) back.push([App.page, arg]); show('poster'); },
    print: () => { if (window.top !== window) S.say(ui, T.askUi.noPrint); else window.print(); }, // ฝังอยู่ในหน้าอื่น (artifact) สั่งพิมพ์ไม่ได้
    asktry: (no) => { const from = back; behind(() => { if (Ask.on) quit(); else Ask.hold(from); const d = Stage.zone('sq', no); Scene.dark = 0.6;
      stand([d.set || 'sq', d.props, 'sq' + no], () => Ask.start(+no)); show('play'); }); },
    unask: () => { if (!Ask.on) { GO.resume(); return; } behind(() => { quit(); const h = Ask.release(), page = h.back.pop() || ['map'];
      if (h.st) { stand(h.st.scene, () => (Stage.now = h.st)); Scene.dark = h.dark; Game.hint.reset(); } else dress(page[0]);
      show(...page); back = h.back; }); },
    // เวลาในคาบ: card:3 บัตรภารกิจ  seen ครูดูแล้ว  stay เล่นต่อ  sheet สั่งพิมพ์  check เช็กฝีมือ  skip ข้ามข้อนี้
    card: (n) => { Lesson.told(); const no = +n || Lesson.best(); if (App.page === 'card') show('card', no); else open('card', no); },
    seen: (n) => { if (Lesson.seen(n)) Sound.fx('star'); show('card', +n); }, stay: () => Lesson.stay(), teach: () => open('teach'),
    sheet: (kind) => { if (window.top !== window) { S.say(ui, T.askUi.noPrint); return; } Lesson.sheet(kind); window.print(); },
    check: () => { if (!Duo.count()) Duo.set(1); play('sc', 1, true, 'main'); }, skip: () => GO.checked(Check.done(Stage.now, true)),
    checked: (z) => { if (z) play('sc', z, true, 'main'); else open('checked'); },
    // ไปรษณีย์: job:32 เริ่มงานเลข 32  town เมืองของฉัน  later สลับงานใหญ่กับงานเล็ก  enough พอแค่นี้
    post: () => open('post'), stamps: () => open('stamps'), town: () => GO.job(5), later: () => { Post.later(); show('post'); }, enough: () => open('map'),
    job: (no) => { if (!Post.has(+no)) { open('post'); return; } if (!Duo.count()) Duo.set(1); Post.begin(+no); play('sp', +no, true, 'main');
      then(() => Post.watch(Stage.now)); },
    // หอดูดาว: star:3 เข้าดาว 3 เล่นค้างไว้ก็เล่นต่อ
    sky: () => open('sky'), star: (n) => { if (Sky.has(+n)) { GO.play('sx', +n, 'main'); return; } if (App.page !== 'sky') open('sky');
      then(() => S.say(ui, T.soon)); },
    // เปลี่ยนจำนวนคนได้ทุกเมื่อ ด่านไม่เริ่มใหม่
    mode: (n) => { Duo.set(+n); if (App.page === 'pause') { back = []; show('play'); }
      else show(App.page, arg); if (App.page !== 'home' && (!Stage.now || !Stage.now.desk)) S.say(ui, +n === 2 ? T.nowTwo : T.nowOne); },
    turn: () => { Duo.turn(); show(App.page, arg); }, 
    ready: (side) => { if (App.page !== 'swap') return; if (Duo.confirm(side)) show('play'); else Duo.show(ui); }, soon: () => S.say(ui, T.soon),
    same: () => { Game.save.same(); enter(); },
    fresh: () => { const asked = App.page === 'who'; Game.save.clear(); Game.sign.clear(); News.drop(); if (asked) { enter(); return; }
      show('home'); S.say(ui, T.cleared); },
    newsay: () => { Sound.wake(); Game.newsTalk.again(); },
    hear: () => { const was = Game.save.data.opt.sound; Game.guide.again(Stage.now); if (!was) knob(); },
    full: () => { const d = document; Promise.resolve(d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen()).catch(() => 0); },
    sound: () => { Game.save.data.opt.sound = 1 - Game.save.data.opt.sound; Game.save.write(); if (App.page === 'set') { show('set', arg); return;
      } knob(); },
    opt: (k, v) => { if (k === 'time') Lesson.set(+v); else if (k === 'talk') Sound.guide(+v);
      else { Game.save.data.opt[k] = +v; Game.save.write(); if (k === 'mouse') aim(); } show('set', arg);
      if (k === 'talk' && +v) Sound.sample('voice'); // หลังวาดหน้า ไม่งั้นถูกตัด
      if (k === 'time') S.say(ui, +v ? T.lesson.set(C.lesson.times[v]) : T.lesson.off); },
    vol: (k, v) => { Sound.level(k, +v); show('set', arg); Sound.sample(k); }, tryout: () => { Sound.level(); show('set', arg); Sound.sample(); }
  };
  // วาดปุ่มลำโพงมุมขวาบนใหม่ปุ่มเดียว
  const knob = () => { const b = ui.querySelector('.tr'); if (!b) return; b.outerHTML = S.sound(); const e = ui.querySelector('.tr [data-icon]'),
    v = Art.paperUI.icon(e.dataset.icon, 42, e.dataset.c); v.style.width = v.style.height = '42px'; e.append(v); };
  // กด Esc ตอนเต็มจอ เบราว์เซอร์ออกจากเต็มจอโดยไม่ส่งปุ่มมาให้ จึงพักเกมให้เหมือนกด Esc ปกติ
  document.addEventListener('fullscreenchange', () => { if (App.page === 'home') show('home');
    else if (App.page === 'play' && !document.fullscreenElement) GO.pause(); });
  App.go = (to) => { const [n, ...a] = to.split(':'); GO[n](...a); };
  // ตอบแล้วว่าใครเล่น ไปหน้าที่ลิงก์บอก ไม่มีลิงก์ก็หน้าแรก
  const enter = () => { if (Game.map.link(location.hash)) follow(); else show('home'); };
  function follow() { // ลิงก์ตรงจุด
    if (Game.save.old) { if (App.page !== 'who') open('who'); return; }
    const l = Game.map.link(location.hash); if (!l) { if (!App.page) open('home'); return; }
    if (l.time) Lesson.link(l.time); if (l.to === 'card') { GO.card(l.no); return; } if (l.to === 'check') { GO.check(); return; }
    // #q21 เปิดทับหน้าเดิม โซนที่เล่นอยู่ไม่หาย แล้วลบเลขออกจากที่อยู่ เปิดลิงก์เดิมซ้ำได้
    if (l.to === 'ask') { try { window.history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ข้าม */ }
      if (!App.page) open('map'); then(() => { GO.ask(l.no); if (!Ask.get(l.no)) S.say(ui, T.askUi.none(l.no)); }); return;
        } if (/play|post|sky/.test(l.to) || l.mode === 2) Duo.set(l.mode);
    if (l.to === 'yard') { if (l.mode === 2) Duo.set(2); GO.yard(l.kind); return; } if (l.to === 'post') { if (l.no === 6) GO.stamps();
      else if (l.no) GO.job(l.no); else GO.post(); } else if (l.to === 'sky') { if (l.no) GO.star(l.no); else GO.sky(); }
      else if (l.to === 'play') play(l.sid, l.z, false, l.way);
      else if (l.to === 'book') GO.book(l.sid, l.z); else open(l.to === 'sum' ? 'sum' : 'map');
  }

  function pointer(size, mood, t) { // ลูกศรที่มีวิบเกาะท้าย ปลายลูกศรคือจุดที่คลิกจริง สว่างขึ้นเมื่ออยู่บนเป้า
    const { x, y } = In.tip, w = size * Art.PAPER_PAD, flap = Scene.lite ? 0 : [0, 1, 2, 1][Math.floor(t * 13) % 4], k = Math.abs(turn) < 0.98 ? Math.max(0.12,
      Math.abs(turn)) : 1, lost = Math.max(0, 1.2 - (performance.now() / 1000 - In.shake));
    if (lost) { const r = 150 + Math.sin(lost * 14) * 24; Scene.halo(ct, x, y, r, Math.min(1, lost * 2)); Scene.halo(ct, x, y, r * 0.6, Math.min(1, lost * 2));
      }
    ct.save(); ct.translate(x, 0); ct.scale(k, 1); ct.translate(-x, 0); Art.view.paste(ct, Art.pointer(mood, size, flap),
      x - Art.PAPER_TIP.x * size, y - Art.PAPER_TIP.y * size, w, w, 9); ct.restore(); const st = App.page === 'play' && Stage.now,
        on = st && st.phase === 'play' && st.near && st.near(x, y); G.dot(ct, x, y, !!on && !on.done);
  }
  const lit = [0, 0];
  function home(t) { // แสงส่องคนที่เล่น เล่นคนเดียววับอยู่ในเงา ตัวละครคือปุ่มเลือกจำนวนคน
    const on = [1, +(Duo.two() || hover === 2)], up = Scene.open > 0.9; lit.forEach((v, i) => { const g = up ? on[i] : 0; lit[i] = Scene.lite || Math.abs(g - v) < 0.02 ? g : v
      + (g - v) * 0.16; });
    Scene.spots = [292, 492].map((x, i) => ({ x, y: 430, f: Scene.floor(1.36), w: 1.45, a: lit[i] })); if (!up) return;
    ['wib', 'wab'].forEach((w, i) => { const glad = hover > i, hop = glad && !Scene.lite ? Math.abs(Math.sin(t * 5 + i * 1.5)) * 22 : 0; // ชี้ 2 คน ดีใจทั้งคู่
      Scene.actor(ct, w, glad ? 'happy' : 'normal', 184, 292 + i * 200, 1.36, hop, 0.78 * (1 - lit[i])); });
  }
  // เมาส์นิ่งอยู่ในหน้าเมนู: วาดฉากที่น่าจะไปต่อเผื่อไว้ทีละชิ้น
  let warmed = '';
  function ahead(now) {
    if (playing() && App.page !== 'done' || now - Math.max(In.moved, shown) < C.work.calm) return;
    const key = App.page + (arg && arg.sid || ''); if (warmed !== key) { warmed = key;
      const next = { home: ['sqmap'], map: [], book: [], done: ['sqmap'] }[App.page] || []; const sid = arg && arg.sid; if (sid && Stage.all[sid]) next.push(
        Stage.all[sid].set || sid); next.forEach(Scene.warm); if (App.page === 'home') T.stages.forEach((s) => {
          if (s.who) V.warm.push(() => Art.friend(s.who, 'awake').img); }); }
    if (V.warm.length) V.work(V.warm, C.work.open);
  }
  function frame(now) {
    const gap = Math.max(0, (now - last) / 1000), dt = Math.min(0.1, gap) * C.speed, st = Stage.now; last = now; clock += dt;
    slow = gap > C.lite.slowFrame ? slow + gap : Math.max(0, slow - 0.03); if (slow > C.lite.after && gap < 1) Scene.lite = true;
    const busy = !after && curtain <= 0 && V.todo.length && V.work(V.todo, C.work.shut) >= 0; // วาดฉากต่อทีละนิด ม่านยังไม่เปิด
    if (!busy) curtain += Math.max(-dt * 2.2, Math.min(dt * 1.3, want - curtain)); if (Math.abs(want - curtain) < 0.001) curtain = want;
    Scene.open = curtain === 1 ? 1 : 1 - Math.pow(1 - curtain, 2.4);
    if (after && curtain <= 0) { const f = after; after = null; f(); last = performance.now(); slow = 0; }
    const real = !!(st && st.desk), to = Scene.open < 1 ? Scene.C : playing() && !real ? ((In.tip.x - 640) / 640) * C.camera : 0;
      Scene.C += (to - Scene.C) * Math.min(1, dt * 4);
      if (Math.abs(to - Scene.C) < 0.2) Scene.C = to;
    if (real) { Desk.want = /^(play|news)$/.test(App.page) && st.full !== false ? 1 : 0; Desk.tick(dt, Scene.open, App.page === 'moving');
      const b = ui.querySelector('.task');
      if (b) b.style.transform = `translateY(${Math.round((1 - Desk.zoom) * -96)}px)`; }
    const own = real && App.page === 'play' && Desk.zoom > 0.5; if (own !== App.own) { App.own = own; game.classList.toggle('real', own);
      } // own = ใช้ตัวชี้ของเครื่อง
    turn += (face - turn) * Math.min(1, dt * 13); ct.clearRect(0, 0, 1280, 720); const live = playing() && st === Stage.now;
    if (live && App.page === 'play' && Scene.open > 0.95) { Duo.tick(dt);
      if (st.rest) { st.rest = false; if (!st.yard && !Ask.on && st.sid !== 'sc' && Duo.due(st)) show('swap'); }
      if (App.page === 'play') { const k = News.due(st, dt); if (k) newer(k); } } // ถึงจุดพัก  กำลังจะใช้ของที่ยังไม่รู้จัก
    if (App.page === 'news' && News.tick(dt)) GO.newsoff();
    const cards = App.page === 'swap' || App.page === 'news' || App.page === 'done' || App.page === 'yardDone' || App.page === 'set' ||
      ASK.test(App.page),
      // มีการ์ดเต็มจอ ไม่วาดตัวละครทับ
      acting = live && Scene.open > 0.9 && App.page !== 'pause' && !cards; if (live) st.onTop = acting;
    if (live && !busy && (App.page === 'play' || App.page === 'done' || App.page === 'yardDone')) {
      if (st.wait && App.page === 'play' && Sound.hold(st, dt)) st.wait += dt; // พูดคำสั่งให้จบก่อน
      st.update(dt); if (st.fresh &&
      App.page === 'play') { st.fresh = false; S.count(ui, st); } }
    if (App.page === 'post' && Scene.open > 0.9) Post.decor(ct);
    if (App.page === 'sky' && Scene.open > 0.9) Sky.decor(ct, clock);
    if (App.page === 'home') home(clock); else if (!live) Scene.spots = [];
    const card = live && st.above && /^(pause|swap|done|news|set)$/.test(App.page); Scene.still = card ? st.above : null;
    Scene.draw(cb, dt); if (live && st.above && !card && !ASK.test(App.page)) st.above(ct);
    if (acting) st.draw(ct, false);
    if (App.page === 'answer' && Scene.open > 0.9) Ask.draw(ct, clock);
    if (!own && (In.touched || playing()) && !(live && App.page === 'play' && st.quiet && st.quiet()) && !(App.page === 'yardDone' &&
      In.moved < shown)) pointer(App.page !== 'play' ? C.wib.menu : live && st.menu ? C.wib.tiny : C.wib.play,
        live ? st.mood : clock % 4 < 0.14 ? 'blink' : 'normal',
      clock);
    if (Scene.open === 1 && want === 1) ahead(now); Lesson.tick(ui, App.page); Sound.tick(st, App.page); Game.guide.tick(st, App.page, dt);
    App.frames = (App.frames || 0) + 1; if (document.hidden) asleep = true; else requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && asleep) { asleep = false; last = performance.now();
    requestAnimationFrame(frame); } });

  // ตัวชี้ที่เลือกในตั้งค่า คำในการ์ดและป้ายเตือนเปลี่ยนตาม
  const aim = () => { const p = T.points[Art.usePointer(Game.save.data.opt.mouse)]; T.useTip = p.use; T.news.point = [p.card, '', p.touch]; };
  const send = (kind) => (e) => { if (App.page === 'news') News.event(kind, e); else if (App.page === 'play' && Stage.now &&
    Scene.open > 0.95) Stage.now.event(kind, e); };
  In.on = { down: (e) => { if (App.own && !(e.el && ui.contains(e.el))) Sound.fx('desk'); send('down')(e);
    }, up: send('up'), wheel: send('wheel'), swap: send('swap'),
    move: (() => { let x = 640; return (e) => {
    if (Math.abs(e.x - x) > 2) face = e.x > x ? 1 : -1; x = e.x; hover = e.el && e.el.dataset.who ? +e.el.dataset.who : 0; send('move')(e); }; })(),
  key: (e) => { if (e.code === 'Escape' && !e.repeat) { if (/^(play|swap|news)$/.test(App.page)) GO.pause();
    else if (App.page === 'pause' || (App.page === 'set' && Stage.now) || ASK.test(App.page)) GO.resume(); }
  else if (App.page === 'swap') { if (e.code === 'Space' && !e.repeat) GO.ready('keys'); }
  else if (App.page === 'ask') Ask.key(e); else send('key')(e); } };
  // ปุ่มทั้งหมดกดผ่านที่นี่ ปุ่มที่คลิกแล้วไม่ค้างโฟกัส เพื่อให้ Space ใช้ในเกมได้
  ui.onclick = (e) => { const b = e.target.closest('[data-go]'); if (!b || App.page === 'moving') return; b.blur(); App.go(b.dataset.go); Sound.fx('press'); };

  const FONTS = [['Kodchasan', T.name], ['Noto Sans Thai Looped', 'ACPU'], ['Noto Sans Thai Looped', 'คลิก']];
  Promise.all(FONTS.map(([f, t]) => document.fonts.load(`700 24px '${f}'`, t))).catch(() => 0).then(() => {
    game.style.setProperty('--grain', `url(${Art.paperUI.grain()})`); In.init(game); Game.newsPics.load(); aim(); Scene.lite = calm; Scene.load('home'); follow();
    window.addEventListener('hashchange', follow); App.ready = true; if (Game.share.need()) Game.share.open(); document.documentElement.dataset.ready = 1; last = performance.now();
      requestAnimationFrame(frame);
  });
})();
