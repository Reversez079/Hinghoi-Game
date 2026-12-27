// เล่นกี่คน ใครถือเมาส์ ใครใช้แป้น และหน้าสลับที่  คนถือเมาส์ = วิบ คนใช้แป้น = วับ ถามที่นี่ที่เดียวทั้งเกม
(function () {
  const Game = window.Game, Art = window.Art, Q = Art.paper, V = Art.view, U = Art.board, T = Game.text, S = Game.screens, H = S.html, Save = Game.save,
    P = (Game.players = { ready: {} });
  // เก็บในคาบเดียวกับดาว: mode 0 = ยังไม่ได้เลือก  mouse = คนที่ 1 หรือ 2 ถือเมาส์  time = วินาทีตั้งแต่สลับครั้งก่อน  had = ใครถืออะไรมาแล้ว เช่น '1m' '2k'
  const now = () => Save.data.duo || (Save.data.duo = { mode: 0, mouse: 1, time: 0, turn: false, had: [] });
  P.count = () => now().mode;
  P.two = () => now().mode === 2;
  P.who = () => ({ mouse: now().mouse, keys: 3 - now().mouse });
  P.set = (n) => { const d = now(); if (d.mode === n) return; Object.assign(d, { mode: n, mouse: 1, time: 0, turn: false, had: [] }); P.ready = {};
    Save.write(); };
  P.tick = (dt) => { if (P.two()) now().time += dt; };
  const mark = () => { const w = P.who(); [w.mouse + 'm', w.keys + 'k'].forEach((k) => { if (!now().had.includes(k)) now().had.push(k); }); };
  P.had = (n, what) => now().had.includes(n + what);
  P.full = () => now().had.length === 4;
  // จบรอบ รอบแรกของโซนสลับตามเวลา รอบเล่นซ้ำสลับทุกรอบ
  P.done = (st) => { if (!P.two()) return; mark(); if (!st.first) now().turn = true; Save.write(); };
  // ถึงจุดพักแล้วต้องสลับไหม app.js ถามตอนเริ่มฉากเท่านั้น จึงไม่ตัดกลางท่า  จอจริงสลับครึ่งทางเสมอ
  P.due = (st) => P.two() && (now().turn || now().time >= Game.config.players.swap || (!!st.desk && st.n === Math.floor(st.targets.length / 2)));
  // ยืนยันทีละฝั่ง คืน true เมื่อครบทั้งคู่และสลับให้แล้ว
  P.confirm = (side) => {
    P.ready[side] = true; if (!P.ready.mouse || !P.ready.keys) return false; const d = now(); mark(); P.ready = {};
    Object.assign(d, { mouse: 3 - d.mouse, time: 0, turn: false }); Save.write(); return true;
  };

  H.who = (go) => `${S.bar(go.sid ? 'book:' + go.sid : 'map', 'map', T.back)}<div class="hang card goal">${T.who}</div><div class="seats">
    ${[[T.one, T.whoOne], [T.two, T.whoTwo]].map(([t, d], i) => `<button class="btn seat${i ? ' go' : ''}" data-go="mode:${[i + 1, go.sid, go.z, go.way]
    .filter(Boolean).join(':')}"><b>${t}</b><span data-pic="seat${i + 1}"></span><small>${d}</small></button>`).join('')}</div>
    <div class="card note">${T.whoNote}</div>`;
  H.swap = () => `${S.bar('pause', 'pause', T.pause)}<div class="hang card goal">${T.swapGoal}</div><div class="card swap"><span data-pic="swap"></span>
    <b>${T.swap}</b></div><div class="both"><button class="btn go" data-go="ready:mouse" aria-pressed="${!!P.ready.mouse}"><span data-pic="left"></span>
    ${T.readyMouse}</button><div class="card" data-side="keys" aria-live="polite"><span data-pic="space"></span>${T.readyKeys}</div></div>`;
  // แถบในหน้าจบ: ใครได้ถืออะไรแล้ว และชวนสลับรอบหน้า
  P.strip = () => { if (!P.two()) return ''; const turn = now().turn; return `<div class="card had">${[1, 2].map((n) => `<span>${T.duo.man(n)}</span>${['m',
    'k'].map((k) => `<i class="${P.had(n, k) ? 'on' : ''}" role="img" aria-label="${k === 'm' ? T.mouse : T.keys}${P.had(n, k) ? ' ' + T.got : ''}"
    data-pic="had${k}"></i>`).join('')}`).join('')}<button class="btn${P.full() ? '' : ' go'}" data-go="turn" aria-pressed="${turn}">${T.duo.again}${turn
    ? ' ✓' : ''}</button></div>`; };
  P.turn = () => { now().turn = !now().turn; Save.write(); };
  // ฝั่งที่พร้อมแล้วขึ้นเครื่องหมายถูก
  P.show = (ui) => [['mouse', '[data-go="ready:mouse"]'], ['keys', '[data-side=keys]']].forEach(([k, q]) => { const e = ui.querySelector(q);
    if (!e) return; e.classList.toggle('ok', !!P.ready[k]); if (k === 'mouse') { e.disabled = !!P.ready[k]; e.setAttribute('aria-pressed', !!P.ready[k]); } });

  // ภาพในการ์ด วาดครั้งเดียวแล้วเก็บ
  const pic = (w, h, fn) => () => { const [v, c] = Q.canvas(w * 2, h * 2); c.scale(2, 2); fn(c);
    v.style.width = w + 'px'; v.style.height = h + 'px'; return v; };
  const duo = (c, who, x, y, s) => { const w = s * Art.PAPER_PAD; c.drawImage(Art.paperDuo(who, 'happy', s * 2, 0, false).img, x - w / 2, y - w / 2, w, w); };
  const keys = (c, x, y, s) => { V.piece(c, V.box2(x - 62 * s, y - 24 * s, 124 * s, 52 * s, 9), '#5b4390', 5); for (let j = 0; j < 3; j++)
    for (let i = 0; i < 7; i++) V.piece(c, V.box2(x + (-54 + i * 15.6) * s, y + (-17 + j * 14) * s, 12.5 * s, 11 * s, 2), '#fff', 0); };
  const tag = (c, x, y, t, k) => { const w = U.width(c, t, 27) + 36; V.piece(c, V.box2(x - w / 2, y, w, 50, 14), k, 6); U.text(c, t, x, y + 35, 27); };
  const bend = (c, p, head, k) => { Q.curve(c, p, 12, k); V.piece(c, V.poly(head), k, 4); };
  const seat = (gap) => (c) => { duo(c, 'wib', 180 - gap, 90, 122); duo(c, 'wab', 180 + gap, 90, 122); U.mouse(c, 180 - gap, 206, 0.46);
    keys(c, 180 + gap, 206, 0.86); if (gap > 60) Q.line(c, [[180, 44], [180, 238]], 5, '#c9762c'); };
  Object.assign(S.pics, { hadm: pic(46, 62, (c) => U.mouse(c, 22, 37, 0.38)), hadk: pic(84, 44, (c) => keys(c, 42, 21, 0.62)),
    seat1: pic(360, 246, seat(56)), seat2: pic(360, 246, seat(94)), left: pic(52, 72, (c) => U.mouse(c, 25, 43, 0.44, 'left')),
    space: pic(122, 60, (c) => U.key(c, 4, 2, 118, 54, 'Space', null, 'hot')),
    swap: pic(760, 270, (c) => { [['wib', T.mouse, 130, '#ffd86a'], ['wab', T.keys, 630, '#9adcf4']].forEach(([w, t, x, k]) => { duo(c, w, x, 106, 162);
      tag(c, x, 204, t, k); }); U.mouse(c, 252, 226, 0.5); keys(c, 510, 226, 0.85);
    bend(c, [248, 72, 380, 6, 502, 68], [[492, 46], [526, 82], [478, 86]], '#e8604a');
    bend(c, [510, 128, 380, 190, 260, 132], [[270, 154], [236, 118], [284, 114]], '#2f9a9a'); })
  });
})();
