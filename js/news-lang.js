// การ์ดเปลี่ยนภาษา ขึ้นก่อนพิมพ์คำแรกเสมอ สอนทั้งปุ่มตัวหนอนและปุ่มหน้าต่าง + Space  js/news.js เรียกใช้
// ผ่านเมื่อพิมพ์แล้วได้ตัวอักษรอีกภาษาจริง ไม่ใช่เมื่อเห็นการกดปุ่ม เพราะ Windows บางเครื่องไม่ส่งปุ่มเปลี่ยนภาษามาให้หน้าเว็บ
(function () {
  const Game = window.Game, In = Game.input, Art = window.Art, U = Art.board, T = Game.text, W = T.news.ways, C = Game.config.news, L = (Game.newsLang = {});
  const KEYS = [['`'], ['Win', 'Space']], other = (g) => (g === 'th' ? 'en' : 'th'), CH = { th: 'ด', en: 'f' }, DX = 190, DY = 442;
  const mid = (n) => { const [x, y, w, h] = U.keyBox(n); return [x - DX + w / 2, y - DY + h / 2]; };
  // แบบปุ่มหน้าต่าง: เด็กมักกดพร้อมกัน จึงสอนทีละจังหวะ 1 กด ⊞ ค้าง 2 เคาะ Space 3 กดปุ่ม ด ดูผล
  const held = () => In.keys.has('MetaLeft') || In.keys.has('MetaRight'), combo = (s) => s.ways[s.i] === 1 && !!s.from && !s.to;
  const step = (s) => (s.saw ? 3 : s.held ? 2 : 1);
  // now.s = { held ค้างปุ่มหน้าต่างอยู่ early เคาะ Space ก่อน ways แบบที่ต้องสอน, i แบบที่, from ภาษาก่อนเปลี่ยน, ch ตัวที่ได้, to, bad พิมพ์แล้วยังไม่เปลี่ยน, saw เห็นกดปุ่มเปลี่ยน, wait }
  L.open = (now) => { const g = In.guess ? null : In.lang; now.s = { ways: Game.save.data.opt.lang ? [1] : [0, 1], i: 0, from: g, ch: g && CH[g], to: null, bad: 0,
    saw: false, wait: 0 }; };
  const say = ({ ways, i, from, to, bad }) => (to ? W.done(to) : !from ? W.first : bad ? W.still(from, ways[i]) : W.go);
  const tv = (g, ch, on) => `<span class="tv${on ? ' on' : ''}${g ? '' : ' wait'}"><b>${g ? ch : '?'}</b><small>${g ? W.name[g] : W.wait}</small></span>`;
  L.html = (now, close) => { const s = now.s, n = s.ways.length; return `<div class="dim"></div><div class="card nw wide lg" data-k="lang">${n > 1 ? `<span
    class="new">${W.of(s.i + 1, n)}</span>` : ''}<h2>${n > 1 ? W.title(s.i + 1) : T.news.lang[0]}</h2><div class="pz"></div><div class="ab"></div><p
    class="sy"></p><p class="wk" hidden></p><div class="beats" hidden></div></div>${Game.screens.hearCard('lang')}${Game.screens.btn('newsoff', now.view ? T.news.close : T.news.skip, now.view ? 'play' : '', 'nskip')}`; };
  const badge = (c, x, y, n, on) => { c.beginPath(); c.arc(x, y, 25, 0, 7); c.fillStyle = '#5a1f3c'; c.fill(); c.beginPath(); c.arc(x, y, 21, 0, 7);
    c.fillStyle = on ? '#ffcf4a' : '#fff3da'; c.fill(); U.text(c, String(n), x, y + 11, 32, '#5a1f3c'); };
  const hot = (s, keys) => (s.to ? [] : [...keys, 'f']);
  // เลขแยกคนละปุ่ม ผ่านแล้วเป็นเครื่องหมายถูก
  const beats = (c, s) => { const at = (n) => { const [x, y, w, h] = U.keyBox(n); return [x - DX, y - DY, w, h]; }, now = step(s);
    const [wx, wy] = at('Win'), [sx, sy, sw] = at('Space'), [fx, fy] = at('f');
    [[wx + 4, wy + 2], [sx + sw / 2, sy + 2], [fx + 4, fy + 2]].forEach(([x, y], i) => badge(c, x, y, i + 1 < now ? '✓' : i + 1, i + 1 === now)); };
  const pic = (s) => { const [v, c] = Art.paper.canvas(1872, 800), keys = s.from && !s.to ? KEYS[s.ways[s.i]] : []; c.scale(2, 2);
    v.style.cssText = 'width:936px;height:400px'; // สูงกว่าแป้นเพราะข้อมือยื่นลงมา
    c.save(); c.translate(-DX, -DY); U.keyboard(c, { hot: hot(s, keys), lang: s.from === 'en' ? 'en' : 'th', dim: 1 }); c.restore();
    if (s.to) return v; if (holding(s)) { press(c, s); return v; } if (combo(s)) { beats(c, s); return v; }
    const [fx, fy] = mid('f'); if (!keys.length) { badge(c, fx, fy - 46, 1, true); return v; }
    const [x, y] = mid(keys[0]); badge(c, x, y + 50, 1, !s.saw); badge(c, fx, fy - 46, 2, s.saw); if (worm(s)) demo(c, s); return v; };
  // แบบตัวหนอน หน้าเว็บไม่เห็นการกด จึงสาธิตให้ดู: กดตัวหนอน 1 ที แล้วย้ายไปกด ด  มือไม่กดตัวหนอนซ้ำติดกัน (กดสองทีภาษากลับที่เดิม)
  const worm = (s) => !s.ways[s.i] && !!s.from && !s.to;
  const wormAt = (s) => { if (s.saw) return 'next'; const K = C.worm, t = (s.t || 0) % (K.lift + K.press + K.off + K.next);
    return t < K.lift ? 'lift' : t < K.lift + K.press ? 'press' : t < K.lift + K.press + K.off ? 'off' : 'next'; };
  const demo = (c, s) => { const at = wormAt(s), next = at === 'next', key = next ? 'f' : '`'; c.save(); c.translate(-DX, -DY);
    Art.hold.poke(c, key, next || at === 'press'); Art.hold.say(c, key, next ? W.next(s.ch) : T.type.once); c.restore(); };
  // สองขั้นของแบบตัวหนอน
  const wormRow = (s) => { const p = q('.sy'), wk = q('.wk'), row = q('.beats'), K = Game.screens.keys, next = !s.to && wormAt(s) === 'next',
      bad = !!s.bad && !s.to; p.hidden = true; wk.hidden = false; row.hidden = false; wk.classList.toggle('bad', bad);
    wk.innerHTML = K(s.to ? W.did : bad ? W.still(s.from, 0) : next ? W.look(s.ch) : W.watch);
    row.innerHTML = W.worm(s.ch).map((t, i) => { const done = !!s.to || (!i && s.saw), on = !done && i === (next ? 1 : 0);
      return `<span class="${done ? 'done' : on ? 'on' : ''}"><b>${done ? '✓' : i + 1}</b>${t}</span>`; }).join('<i>➜</i>'); };
  // ระหว่างค้าง: นิ้วกดปุ่มหน้าต่างไว้ Spacebar ยุบเด้งให้ทำตาม นานเกินก็เตือนให้ยกนิ้ว สลับกับภาพกด
  const holding = (s) => combo(s) && !!s.held && !s.saw && !s.early;
  const frame = (s) => { const t = s.t || 0, K = C.tap, lite = Game.scene.lite, beat = lite ? 0 : Math.floor(t / K.beat) % 2;
    const warn = t >= K.nag && !(Math.floor((t - K.nag) / K.warn) % 2);
    return { f: warn ? 'warn' : beat ? 'down' : 'up', pulse: beat, lift: !lite && t < K.beat / 3 ? 10 : 0 }; };
  const press = (c, s) => { const v = frame(s), A = Art.hold; c.save(); c.translate(-DX, -DY);
    const [fx, fy] = U.keyBox('f'); A.win(c, { turn: 48, pulse: v.pulse, lift: v.lift }); A.tap(c, v.f, T.type);
    const [wx, wy, ww] = U.keyBox('Win'); A.tag(c, wx + ww / 2 + 56, wy - 36, T.type.keep); c.restore(); badge(c, fx - DX + 4, fy - DY + 2, 3, false); };
  const q = (n) => document.querySelector('#ui ' + n);
  const box = (s) => { const b = q('.pz'); if (!b) return; b.replaceChildren(pic(s));
    if (!s.early && !s.bad) { const w = q('.wk'), warn = frame(s).f === 'warn';
    w.classList.toggle('bad', warn); w.innerHTML = Game.screens.keys(warn ? W.warn : W.held); } };
  const skip = (now) => { const b = q('.nskip'); if (b) b.hidden = !(now.view || now.s.stuck || now.idle >= C.force); };
  L.paint = (now) => { const s = now.s, box = q('.pz'); if (!box) return; box.replaceChildren(pic(s));
    q('.ab').innerHTML = `${tv(s.from, s.ch)}<i>➜</i>${s.to ? tv(s.to, s.got, true) : s.bad ? tv(s.from, s.ch) : tv()}`;
    const p = q('.sy'), on = combo(s), K = Game.screens.keys; p.innerHTML = K(say(s)); p.hidden = on; p.classList.toggle('bad', !!s.bad && !s.to);
    // บรรทัดเหนือสามขั้น: บอกว่าผิดอะไรก่อน แล้วจึงให้กำลังใจ ปกติบอกชื่อปุ่ม
    const wk = q('.wk'), hold = holding(s), late = hold && frame(s).f === 'warn', warn = on && (s.early ? W.early : s.bad ? W.still(s.from) : late ? W.warn : '');
    wk.hidden = !s.ways[s.i] || !!s.to; wk.classList.toggle('bad', !!warn);
    wk.innerHTML = K(warn || (on && s.saw ? W.up : hold ? W.held : T.news.winNote));
    const row = q('.beats'), n = step(s); row.hidden = !on;
    row.innerHTML = W.beats.map((t, i) => { const done = i + 1 < n && !(hold && !i), now2 = i + 1 === n || (hold && !i);
      return `<span class="${done ? 'done' : now2 ? 'on' : ''}"><b>${done ? '✓' : i + 1}</b>${K(hold && !i ? W.holding : t)}</span>`; }).join('<i>➜</i>');
    if (!s.ways[s.i] && s.from) wormRow(s); skip(now); };
  // คืน true = ครบทุกแบบแล้ว
  L.event = (now, kind, e) => { const s = now.s; if (s.to) return;
    // blind = เกมเดาว่าเปลี่ยนแล้วจากปุ่มหน้าต่างอย่างเดียว การ์ดไม่นับ ต้องเห็น Space จริง
    if (kind === 'swap') { if (e.blind) return; s.saw = true; s.early = false; s.by = e.by; s.bad = 0; L.paint(now); return; }
    if (kind !== 'key' || e.repeat) return;
    if (combo(s)) { // Space ลงก่อนปุ่มหน้าต่าง = กดพร้อมกันหรือสลับลำดับ เตือนจนกว่าจะกดใหม่ถูกลำดับ
      if (/^Meta/.test(e.code)) { if (!In.keys.has('Space')) { s.early = false; s.bad = 0; s.saw = false; } s.held = true; L.paint(now); return; }
      if (e.code === 'Space' && !e.mod && !held()) { s.early = true; s.saw = false; L.paint(now); return; } }
    if (e.mod) return; const g = In.side(e.code, e.key); if (!g || e.code === 'Backquote') return;
    if (!s.from) { s.from = g; s.ch = e.key; L.paint(now); return; }
    if (g !== s.from) { s.to = g; s.got = e.key; s.wait = C.pass; now.idle = 0; Game.sound.right(s.i); L.paint(now); return; }
    s.ch = e.key; s.bad++; s.miss = (s.miss || 0) + 1; if (s.by === 'grave' && s.saw && s.miss > 1) Game.typing.grave(false); // กดแล้วแต่ภาษาไม่เปลี่ยน
    s.saw = false; if (s.miss >= C.tries) { if (s.i < s.ways.length - 1) { next(now, g, e.key); return; } s.stuck = true; } L.paint(now); };
  const next = (now, g, ch) => { const { ways, i } = now.s; now.s = { ways, i: i + 1, from: g, ch, to: null, bad: 0, saw: false, wait: 0 }; now.fresh = true; };
  L.tick = (now, dt) => { const s = now.s; now.idle += dt; if (combo(s) && !!s.held !== held()) { s.held = held(); L.paint(now); }
    if (holding(s)) { s.t = (s.t || 0) + dt; const v = JSON.stringify(frame(s)); if (v !== s.shown) { s.shown = v; box(s); } }
    else if (worm(s)) { s.t = (s.t || 0) + dt; const v = wormAt(s); if (v !== s.shown) { s.shown = v; L.paint(now); } } else s.t = 0;
    if (s.to && (s.wait -= dt) <= 0 && !Game.newsTalk.busy(dt)) { if (s.i < s.ways.length - 1) next(now, s.to, s.got);
    else return true; } if (now.fresh) { now.fresh = false; q('.nw .new').textContent = W.of(now.s.i + 1, now.s.ways.length);
    q('.nw h2').textContent = W.title(now.s.i + 1); L.paint(now); } skip(now); return false; };
  L.bot = (now) => { const s = now.s; if (s.to) return null; if (!s.from) return [{ do: 'char', code: 'KeyF', key: 'ด' }];
    return [s.ways[s.i] ? { do: 'key', key: 'Meta+Space' } : { do: 'char', code: 'Backquote', key: '`' }, { do: 'char', code: 'KeyF', key: CH[other(s.from)] }]; };
})();
