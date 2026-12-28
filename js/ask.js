// ถามวับ: หน้าเลือกคำถาม คำตอบ โปสเตอร์ ปุ่ม ? ที่สั่นบอกเลข และการพักโซนเดิมไว้ระหว่างลอง  คำถามอยู่ js/text-ask.js
// รอบลองคือโซน sq (#sqz21) ใช้เครื่องเล่นเดียวกับโซนจริง สร้างใน js/ask-try.js js/ask-desk.js  ภาพคำตอบอยู่ js/ask-art.js
// โซนเดิมถูกเก็บทั้งก้อนใน A.held แล้วคืนที่เดิมทุกอย่าง จึงไม่ต้องให้แต่ละโซนรู้เรื่องถามวับ
(function () {
  const Game = window.Game, Art = window.Art, T = Game.text, W = T.askUi, S = Game.screens, H = S.html, C = Game.config.ask, Stage = Game.stage,
    Scene = Game.scene, Ty = Game.typing, U = Art.board,
    A = (Game.ask = { on: false, held: null, cat: '', num: '' }); // on = กำลังอยู่ในรอบลอง held = { st โซนที่พักไว้, back หน้าที่ซ้อนอยู่, dark }
  A.get = (no) => T.asks.find((a) => a[0] === +no) || null;
  A.can = (no) => { const a = A.get(no); return !!(a && a[3] && Stage.zone('sq', no)); };

  // ---- พักโซนเดิมไว้ แล้วคืน
  const real = () => (A.on ? A.held && A.held.st : Stage.now); // โซนที่เด็กเล่นอยู่จริง ไม่ใช่รอบลอง
  A.hold = (back) => { A.held = { st: Stage.now, back, dark: Scene.dark }; if (Stage.now && Stage.now.desk) Game.desktop.hold(); Stage.now = null; };
  A.start = (no) => { const id = 'sqz' + no, d = Game.save.data; delete d.stars[id]; delete d.at[id]; delete d.lv[id]; A.on = true;
    return Stage.start('sq', no, true, 'main'); };
  // รอบลองไม่นับดาวและไม่นับว่าเล่นค้าง
  const forget = () => { const d = Game.save.data; [d.stars, d.at, d.lv, d.past].forEach((o) => Object.keys(o).forEach((k) => { if (/^sqz/.test(k)) delete o[k];
  })); Game.save.write(); };
  A.release = () => { const h = A.held; A.held = null; A.on = false; forget(); if (h && h.st && h.st.desk) Game.desktop.release(); return h; };
  A.drop = () => { if (!A.held && !A.on) return; const h = A.release(); if (h && h.st && h.st.close) h.st.close(); }; // ไปที่อื่นแล้ว ไม่กลับโซนเดิม

  // ---- ข้อที่เกี่ยวกับโซนที่เล่นอยู่ ขึ้นก่อน
  A.near = () => { const st = real(); if (!st) return []; const id = st.yard ? 'sl' + st.yard.split('-')[0] : st.id;
    return [...new Set([...T.asks.filter((a) => a[4] === id).map((a) => a[0]), ...(C.near[id] || [])])]; };
  const list = () => { const near = A.near(), all = T.askCats.find((c) => c[0] === A.cat)[3]; return [...all].sort((a, b) => near.includes(b[0])
    - near.includes(a[0]) || a[0] - b[0]); };

  // ---- หน้าเลือกคำถาม
  const back = () => (real() ? W.back : W.back0), out = () => S.sq('unask', real() ? 'play' : 'home', back(), 'tl');
  const boxes = () => [0, 1].map((i) => `<i>${A.num[i] || ''}</i>`).join('');
  // ดูการ์ดของใหม่ของสิ่งที่กำลังใช้อยู่ซ้ำ
  const news = () => { const k = !A.on && Game.news.about(Game.stage.now); return k ? S.btn('news:' + k, `${T.news.again}: ${T.news[k][0]}`, '',
    'anews nav') : ''; };
  H.ask = () => { const near = A.near(); if (!A.cat) A.cat = String(near[0] || 1)[0];
    return `${out()}${S.sound()}<div class="hang card goal">${W.goal}</div>
      <div class="acats">${T.askCats.map(([n, t, k]) => `<button class="btn${n === A.cat ? ' on' : ''}" data-go="askcat:${n}" aria-pressed="${n === A.cat}"
      ><i style="background:${k}">${n}</i>${t}</button>`).join('')}</div>
      <div class="card alist">${list().map(([n, t]) =>
        `<button class="${near.includes(n) ? 'near' : ''}" data-go="ask:${n}"><i>${n}</i>${t}</button>`).join('')}
      </div><div class="card anum"><b>${W.number}</b><div class="abox" role="status" aria-label="${W.box}">${boxes()}</div>
      <div class="akeys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => `<button data-go="asknum:${n}">${n}</button>`).join('')}<button class="del"
      data-go="askdel" aria-label="${W.del}">⌫</button></div>${S.btn('askgo', W.go, '', 'nav')}</div>
      ${S.btn('poster', W.poster, '', 'aposter')}${news()}`; };
  const ink = () => { const e = document.querySelector('#ui .abox'); if (e) e.innerHTML = boxes(); };
  A.type = (n) => { A.num = A.num.length > 1 ? String(n) : A.num + n; ink(); };
  A.del = () => { A.num = A.num.slice(0, -1); ink(); };
  A.enter = (say) => { const n = A.num; if (n.length < 2) { say(W.need); return 0; } A.num = ''; ink(); if (A.get(n)) return +n; say(W.none(n)); return 0; };
  A.key = (e) => { const d = /^(?:Digit|Numpad)(\d)$/.exec(e.code); if (e.repeat || e.mod) return; if (d) A.type(d[1]);
    else if (e.code === 'Backspace') A.del(); else if (/Enter$/.test(e.code) && !(document.activeElement && document.activeElement.dataset.go))
      Game.app.go('askgo'); };

  // ---- คำตอบหนึ่งข้อ  ปุ่มใหญ่คือสิ่งที่ควรทำต่อ
  H.answer = (no) => { const [, q, say, tryIt, far] = A.get(no), st = Stage.now, run = A.on && st, mine = run && st.z === +no,
    over = mine && (st.phase === 'over' || st.phase === 'end'), can = A.can(no), leave = ['unask', back()],
    long = far && (!real() || real().id !== far) ? [far.includes('z') ? `play:${far.slice(0, 2)}:${far.slice(3)}:main` : `book:${far}:1`,
      W.long(far[1])] : null,
    main = over ? leave : mine ? ['resume', W.keep] : can ? ['asktry:' + no, W.try + tryIt] : leave,
    more = (over ? [['asktry:' + no, W.more], long] : [can || mine ? leave : ['asklist', W.all], long]).filter(Boolean);
  return `${S.sq('asklist', 'map', W.all, 'tl')}${S.sound()}<div class="hang card goal"><b class="ano">${over ? '★' : no}</b>${over ? W.done : q}</div>
    <div class="card apic" data-ask="${no}"></div><div class="card asay">${say.map((t) => `<p>${t}</p>`).join('')}</div>
    ${S.btn(main[0], main[1], '', 'go amain')}<div class="amore n${more.length}">${more.map(([go, t], i) => S.btn(go, t, '', i || over ? '' : 'nav')).join('')}
    </div>`; };

  // ---- โปสเตอร์ A4 แนวนอนหน้าเดียว ขนาดทั้งหมดเป็น em จอกับกระดาษจึงหน้าตาเดียวกัน (css/ask.css)
  H.poster = () => `${S.sq('asklist', 'map', W.all, 'tl')}${S.sound()}<div class="hang card goal">${W.sheet}</div><div class="askpaper"><h2>${W.sheet}</h2>
    ${T.askCats.map(([n, t, k, all]) => `<section><h3 style="background:${k}">${n}&ensp;${t}</h3>${all.map(([m, q]) => `<div><b>${m}</b>${q}</div>`).join('')}
    </section>`).join('')}</div>${S.btn('print', W.print, '', 'go aprint')}`;

  // วับยืนหลังโต๊ะ ข้างคำตอบ
  A.draw = (c, t) => { const y = 612; Scene.actor(c, 'wab', t % 4 < 0.14 ? 'blink' : 'happy', 150, 330, 1.42, Scene.lite ? 0 : Math.abs(Math.sin(t * 2)) * 5);
    U.put(c, 'askDesk', 560, 200, 330, y - 48, 0.62, (d) => { d.translate(0, 64); Art.paperProps.askDesk(d); }); };

  // ---- ปุ่ม ? สั่นและขึ้นเลข เมื่อผิดเพราะเรื่องเดิมติดกัน  หายเมื่อพิมพ์คำนั้นจบ
  let why = '', times = 0; A.tip = 0;
  const badge = () => { const q = document.querySelector('#ui .q'), b = q && q.closest('button'); if (!b) return; b.classList.toggle('tip', !!A.tip);
    b.dataset.go = A.tip ? 'ask:' + A.tip : 'ask'; b.setAttribute('aria-label', A.tip ? W.tip(A.tip) : T.ask);
    q.textContent = A.tip || '?'; };
  A.paint = (ui, name) => { if (name === 'answer') ui.querySelectorAll('[data-ask]').forEach((e) => A.pic(e, +e.dataset.ask)); badge(); };
  A.calm = () => { why = ''; times = 0; if (A.tip) { A.tip = 0; badge(); } };
  const press = Ty.press; Ty.press = (k, e) => { const r = press(k, e); if (A.on || !r) return r; if (r === 'word') A.calm(); else if (r === 'hit') times = 0;
  else { times = r === why ? times + 1 : 1; why = r; if (C.tip[r] && times >= C.twice && A.tip !== C.tip[r]) { A.tip = C.tip[r]; badge(); } } return r; };
})();
