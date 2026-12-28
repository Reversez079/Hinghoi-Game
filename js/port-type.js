// กติกาด่าน 7 ครึ่งหลัง: url พิมพ์ที่อยู่เกาะ (s7z3) และ beacon ประภาคารค้นหา (s7z4)  ช่องของกติกาดูหัวไฟล์ js/store.js
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Port = S.port, Web = Game.web, T = Game.text.port, TT = Game.text.type, C = Game.config,
    D = Art.paperProps, V = Art.view, U = Art.board, Q = Art.paper, Hint = Game.hint, Scene = Game.scene, In = Game.input, R = Game.rounds, Ty = Game.typing,
    P = V.piece, B = V.box2, two = () => Game.players.two(), { RED, LINK, LAT, isle, boat, ease } = Port;
  const warm = (c) => ['th', 'en'].forEach((lang) => Ty.keys(c, { hot: [], lang, slide: 1, t: 0 }));
  // ปุ่มที่ต้องกดต่อ และป้ายของปุ่ม  w = คำจาก Typing.word end = พิมพ์ครบแล้ว bad = มีตัวผิดค้างอยู่
  const board = (c, st, on, w, end, bad) => { const flip = !end && !bad && S.wrong(w), hot = end ? ['Enter'] : bad ? ['⌫'] : S.hot(st, w);
    Port.keys(c, st, on, hot, flip ? In.lang : w.lang, end ? T.enter : bad ? T.erase : flip ? (hot[0] === '`' ? TT.grave : TT.win)
      : Hint.state().trail || (!st.n && w.i < 2) ? TT.press + Art.lone(w.ch[w.i] || '') : ''); };
  const caret = (c, st, x, y, h) => { if (Scene.lite || st.t % 1 < 0.6) { c.fillStyle = '#d9493d'; c.fillRect(x + 2, y, 4, h); } };
  const tap = (ch) => { const k = In.find(ch); return [{ do: 'char', code: k.code, key: ch }]; }, enter = [{ do: 'char', code: 'Enter', key: 'Enter' }],
    erase = [{ do: 'char', code: 'Backspace', key: 'Backspace' }];

  // ---- ที่อยู่เกาะ: คลิกช่องที่อยู่ พิมพ์เองทุกตัว แล้วกด Enter  พิมพ์ผิด เรือไปเจอทะเลว่างจริง แล้วกลับมาลบตัวที่ผิด
  // st.name = ที่พิมพ์แล้ว st.focus = ช่องเปิดรับอยู่ st.lost = เวลาที่ไปเจอทะเลว่าง st.bad = รู้แล้วว่าผิดตรงไหน
  const BAR = [330, 184, 620, 76], TX = 364, PX = 52;
  // ที่อยู่แรกเป็นชื่อเกาะล้วน ต่อไปมีชื่อหน้า ทั้ง 12 ชุดไม่มีที่อยู่ซ้ำกันเลย
  S.address7 = (n, rnd, st) => { const site = Web.keys[(st.set * 5 + n * 4 + 1) % 12], page = n ? Web.sites[site].pages[(n - 1) % 3] : '',
    url = Web.url(site, page); return S.one(n, url, { rule: 'url', site, url, page }, 640, 222); };
  const same = (st) => { const u = st.kit.url; let i = 0; while (i < st.name.length && st.name[i] === u[i]) i++; return i; }, clean = (st) => same(st) ===
    st.name.length, full = (st) => st.name === st.kit.url, wide = (c, t) => { c.font = `700 ${PX}px ${LAT}`; return c.measureText(t).width; },
    away = (st) => st.lost !== null && st.t - st.lost < C.zones[st.id].lost;
  const go = (st) => { if (full(st)) return st.targets[0]; if (!st.name) { S.note(st, 640, 182, T.less); return 'miss'; } st.lost = st.t; st.bad = true;
    return 'miss'; };
  S.rules.url = { duo: 'url', keys: () => [], warm: (c, kit) => { warm(c); isle(c, kit.site, 0, 0, 1); },
    begin: (st) => { st.name = ''; st.focus = st.bad = false; st.lost = null; st.w = Ty.word(st.kit.url); S.goal(st,
      st.kit.page ? T.toPage(Web.name(st.kit.site),
      Web.kinds[st.kit.page][0]) : T.toUrl(Web.name(st.kit.site))); },
    wab: (st) => (st.focus ? [216, 398, 74] : null),
    focus: (st) => { if (away(st)) return null; if (!st.focus) return { x: 640, y: 222, r: 90, word: T.bar, side: 'down' };
      return { how: 'key', x: 640, y: 420, r: 60, bot: full(st) ? enter : clean(st) ? tap(st.kit.url[st.name.length]) : erase }; },
    down: (st, e) => { if (away(st)) return null; if (!S.near(e, BAR[0] + BAR[2] / 2, BAR[1] + BAR[3] / 2, BAR[2], BAR[3])) return st.focus ? null : 'miss';
      if (!st.focus) { st.focus = true; Hint.hit(); } return null; },
    key: (st, e) => { if (away(st)) return null; const back = e.code === 'Backspace', ch = e.key.toLowerCase(), end = /Enter$/.test(e.code);
      if ((e.repeat && !back) || (!end && !back && (e.mod || [...e.key].length !== 1))) return null;
      if (!st.focus) { S.note(st, 640, 182, T.barFirst); return null; } if (end) return go(st);
      if (back) { st.name = st.name.slice(0, -1); if (clean(st)) st.bad = false; return null; } if (/[\u0E01-\u0E5B]/.test(ch)) return 'miss';
      if (!/[a-z0-9./:-]/.test(ch) || st.name.length > st.kit.url.length + 2) return null; st.name += ch;
      Game.sound.typed(clean(st) ? 'hit' : 'off', st.name.length); if (clean(st)) Hint.hit(); return null; },
    tick: (st) => { st.w.i = clean(st) ? st.name.length : same(st); if (st.lost !== null && !away(st)) { st.lost = null; const i = same(st); Hint.busy();
      S.note(st, TX + 14 + i * 27, 182, i >= st.name.length ? T.less : i >= st.kit.url.length ? T.extra : T.badChar); } return []; },
    draw: (c, st) => { const k = st.kit, done = st.phase !== 'play'; if (done || away(st)) { sail(c, st, done); return; }
      S.card(c, 'url' + !!k.page, 296, 108, 688, 296, 'cream', (d) => { U.text(d, T.url, 344, 48, 34, '#a8583c'); U.text(d, T.exact, 344, 276, 27);
        P(d, B(34, 76, 620, 76, 38), '#fff', 5); d.lineWidth = 4; d.strokeStyle = '#ffcf7a'; B(34, 76, 620, 76, 38)(d); d.stroke(); });
      if (!st.focus) Port.ring(st, 640, 222, 632, 88)(c); const n = same(st), u = k.url, cut = u.indexOf('/'), host = cut < 0 ? u : u.slice(0, cut);
      let x = TX; c.textAlign = 'left'; const put = (t, col) => { x += (c.font = `700 ${PX}px ${LAT}`, c.fillStyle = col, c.fillText(t, x, 238),
        c.measureText(t).width); };
      [...st.name].forEach((ch, i) => { if (st.bad && i === n) { c.fillStyle = '#ffd0b0'; B(x - 3, 192, wide(c, ch) + 6, 60, 8)(c); c.fill(); }
        put(ch, st.bad && i === n ? '#d9302c' : i < host.length ? '#c9502c' : ch === '/' ? U.PLUM : LINK); });
      if (st.focus) caret(c, st, x, 198, 48); if (clean(st)) put(u.slice(st.name.length), 'rgba(107,47,60,.28)');
      const mark = (a, b, t, col) => { Q.line(c, [[a, 274], [a, 288], [b, 288], [b, 274]], 5, col); U.text(c, t, (a + b) / 2, 332, 34, col); }, h = wide(c,
        host);
      mark(TX, TX + h, T.isle, '#c9502c'); if (k.page) { const s = TX + h + wide(c, '/'); mark(s, Math.max(s + 60, s + wide(c, k.page)), T.page, LINK); } },
    front: (c, st) => board(c, st, st.focus && !away(st), st.w, full(st), !clean(st) && (st.bad || Hint.state().trail)) };
  // เรือออกไปตามที่อยู่: ถึงเกาะ หรือเจอทะเลว่าง
  const sail = (c, st, ok) => { const k = st.kit, t0 = ok ? st.targets[0].at : st.lost, u = Scene.lite ? 1 : ease((st.t - t0) / 1.2);
    S.paste(c, 'sea' + ok, 740, 340, (d) => { d.translate(-344, -148); U.card(d, 0, 0, 688, 296, 'cream', 18); P(d, B(14, 14, 660, 268, 12), D.grad(d, 0, 14,
      0, 282,
      '#ffe0b0', '#ffc6a8'), 0); d.save(); B(14, 14, 660, 268, 12)(d); d.clip(); d.fillStyle = '#4a9ad0'; d.fillRect(14, 196, 660, 90);
      for (let i = 0; i < 9; i++) Q.curve(d, [20 + i * 78, 224 + (i % 2) * 24, 40 + i * 78, 214 + (i % 2) * 24, 60 + i * 78, 224 + (i % 2) * 24], 5, '#8ad0f0');
      d.restore(); }, 640, 256, 1, 0, 0);
    if (ok) isle(c, k.site, 830, 336, 0.72); boat(c, 'chrome', 420 + u * (ok ? 190 : 230), 268, 0.42);
    U.text(c, ok ? T.arrive(Web.name(k.site)) : T.none, 640, 158, 36, ok ? U.PLUM : RED); c.font = `700 30px ${LAT}`; c.textAlign = 'center';
    c.fillStyle = ok ? LINK : U.PLUM; c.fillText(ok ? k.url : st.name, 640, 198); };

  // ---- ประภาคารค้นหา: พิมพ์คำค้น กด Enter อ่านผล 3 ข้อ แล้วเลือกข้อที่ตรงกับเรื่องที่อยากรู้  เลือกผิดเข้าไปดูได้ แล้วย้อนกลับ
  // st.mode = type pick look  st.open = ผลที่กำลังดู st.tried = ผลที่ดูแล้ว
  const ROW = (i) => 206 + i * 112, BACK = [244, 246];
  S.beacon = (n, rnd, st) => { const [w, e] = Web.pets[(st.set + n * 3) % 8], a = Web.asks[n](w, e), want = (st.set + n) % 3,
    res = R.shuffle(a.r.map(([, t, u, d, pic], i) => ({ t, u, d, pic, ok: i === want })), rnd);
  return S.one(n, a.k + want, { rule: 'beacon', k: a.k, q: a.r[want][0], pet: w, res, n }, 530, 255 + res.findIndex((r) => r.ok) * 112); };
  const typed = (st) => st.w.i >= st.w.ch.length, right = (st) => st.kit.res.findIndex((r) => r.ok);
  S.rules.beacon = { duo: 'search', keys: () => [], warm: (c, kit) => { warm(c); [kit.pet, ...kit.res.map((r) => r.pic)].forEach((w) => S.pic(c, w, 0, 0,
    90)); },
    begin: (st) => { st.mode = 'type'; st.open = -1; st.tried = []; st.w = Ty.word(st.kit.k); S.goal(st, T.typeGoal(st.kit.k)); },
    wab: (st) => [880, st.mode === 'type' ? 330 : 420, 74],
    focus: (st) => { if (st.mode === 'type') return { how: 'key', x: 530, y: 420, r: 60, bot: typed(st) ? enter : tap(st.w.ch[st.w.i]) };
      if (st.mode === 'look') return { x: BACK[0], y: BACK[1], r: 50, word: T.back, side: 'down' }; const i = right(st);
      return { x: 470, y: ROW(i) + 49, r: 70, word: T.pick, side: 'right', secret: true }; },
    down: (st, e) => { if (st.mode === 'type') return null; if (st.mode === 'look') { if (!S.near(e, BACK[0], BACK[1], 100, 76)) return 'miss';
      st.mode = 'pick';
      Hint.touch(); return null; } const i = st.kit.res.findIndex((_, j) => S.near(e, 530, ROW(j) + 49, 560, 98)); if (i < 0) return 'miss'; st.open = i;
      if (st.kit.res[i].ok) return st.targets[0]; st.mode = 'look'; if (!st.tried.includes(i)) st.tried.push(i); return 'miss'; },
    key: (st, e) => { if (e.repeat || st.mode !== 'type') return null; if (typed(st)) { if (!/Enter$/.test(e.code)) return null; st.mode = 'pick'; Hint.hit();
      S.goal(st, T.pickGoal); return null; } return S.typing(st, e, [250, 300, 560, 60]); },
    sig: () => [], still: (c) => S.paste(c, 'light', 240, 420, (d) => { d.translate(0, 190); D.lighthouse(d); }, 1010, 424, 0.8),
    draw: (c, st) => { const k = st.kit, end = st.phase !== 'play', x = 326; S.card(c, 'q' + k.q.join(), 832, 112, 252, 126, 'cream', (d) => { U.text(d,
      k.q[0], 126, 44, 27,
      RED); const w = U.width(d, k.q[1], 34); d.save(); d.translate(126, 94); d.scale(Math.min(1, 226 / w), 1); U.text(d, k.q[1], 0, 0, 34); d.restore(); });
      S.paste(c, 'pill', 620, 120, (d) => { P(d, B(-280, -34, 560, 68, 34), '#fff', 6); d.lineWidth = 6; d.strokeStyle = U.PLUM; V.disc(-242, -3, 12)(d);
        d.stroke();
        Q.line(d, [[-233, 7], [-222, 18]], 6, U.PLUM); }, 530, 150, 1); const done = st.w.ch.slice(0, st.w.i).join('');
      if (st.mode === 'type') { U.text(c, k.k, x, 162, 33, 'rgba(107,47,60,.3)', 'left'); } U.text(c, done, x, 162, 33, U.PLUM, 'left');
      if (st.mode === 'type') { if (!end) caret(c, st, x + U.width(c, done, 33), 132, 38); S.card(c, 'tip' + k.n, 250, 206, 560, 206, 'cream', (d) => {
        if (k.n === 1) {
        T.google.forEach(([a, b], i) => { const w = a ? U.width(d, a, 29) + 14 : 0, all = w + U.width(d, b, 27); if (a) U.text(d, a, 280 - all / 2,
          56 + i * 58, 29,
          LINK, 'left', LAT); U.text(d, b, 280 - all / 2 + w, 56 + i * 58, 27, U.PLUM, 'left'); }); return; }
        S.pic(d, k.pet, 280, 84, 116); U.text(d, T.ask, 280, 184, 27); }); return; }
      if (st.mode === 'look' || end) { const r = k.res[st.open]; Port.frame(c, 306, 206, 504, 340, r.u); U.text(c, r.t, 558, 312, 36, end ? '#3a7a4a' : RED);
        S.pic(c, k.pet, 480, 398, 120); S.pic(c, r.pic, 640, 404, 104); U.text(c, end ? T.found : T.notThis, 558, 514, 28); if (!end) S.back(c, st, BACK[0],
          BACK[1],
          true, 0.74); return; }
      k.res.forEach((r, i) => { const y = ROW(i), old = st.tried.includes(i); S.card(c, 'res' + r.t + old, 250, y, 560, 98, 'cream', (d) => { U.text(d, r.t,
        26, 42, 32,
        old ? '#7a5a9a' : LINK, 'left'); const w = U.width(d, r.t, 32); Q.line(d, [[26, 51], [26 + w, 51]], 3, old ? '#7a5a9a' : LINK); U.text(d, r.u, 536,
          40, 24,
          '#3a7a5a', 'right', LAT); U.text(d, r.d, 26, 84, 25, U.PLUM, 'left'); if (old) U.text(d, T.seen, 536, 84, 24, '#7a5a9a', 'right'); }); }); },
    front: (c, st) => board(c, st, st.mode === 'type', st.w, typed(st), false) };
  // ของที่วิธีเล่นซ้ำใช้ต่อ (js/port-more.js js/port-more2.js)
  Object.assign(Port, { warm, board, caret, tap, enter, erase, same, clean, full, wide, sail, PX });
})();
