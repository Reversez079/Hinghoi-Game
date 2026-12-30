// กติกาด่าน 7 ครึ่งแรก: dock เลือกเรือ (s7z1) และ tour เกาะคือเว็บไซต์ (s7z2)  ช่องของกติกาดูหัวไฟล์ js/store.js
// ของที่ใช้ร่วมทั้งด่านอยู่ใน S.port: เรือ ไอคอน กรอบหน้าเว็บ และแป้นพิมพ์ใหญ่  ข้อมูลเกาะอยู่ js/sites.js
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Web = Game.web, T = Game.text.port, C = Game.config, D = Art.paperProps, V = Art.view,
    U = Art.board, Q = Art.paper, Hint = Game.hint, Scene = Game.scene, Duo = Game.duo, P = V.piece, B = V.box2, two = () => Game.players.two(),
    Port = (S.port = {}), RED = '#b8442e', LINK = '#1f6fc0', LAT = "'Noto Sans Thai Looped', sans-serif";
  Object.assign(Port, { RED, LINK, LAT });
  // เรือ: ชื่อเบราว์เซอร์เป็นตัวหนังสือ สีใบเรือตรงกับสีไอคอนในจอคอมจำลอง
  const BOAT = { chrome: ['Google', 'Chrome', ['#6cc08a', '#2f8a5c']], edge: ['Microsoft', 'Edge', ['#7cc8ff', '#2f78b8']],
    paint: ['Paint', 'วาดรูป', ['#ffcf4a', '#d98f1f']], note: ['Notepad', 'จดข้อความ', ['#cdbcf4', '#7a5ac0']] }; // สองลำนี้ไม่ใช่เบราว์เซอร์ มีในตั๋วเรือ
  Port.boat = (c, k, x, y, s, dim) => S.paste(c, 'boat' + k, 360, 360, (d) => { d.translate(0, 160); D.browserBoat(...BOAT[k])(d); }, x, y, s, dim);
  Port.isle = (c, k, x, y, s) => S.paste(c, 'isle' + k, 320, 340, (d) => Web.isle(d, k, 0, 110, 1.24), x, y - 110 * s, s);
  Port.ring = (st, x, y, w, h) => (c) => S.ring(c, x, y, w + Math.sin(st.t * 6) * 4, h + Math.sin(st.t * 6) * 4);
  // ไอคอนของจอคอมจำลองเป็น SVG แปลงเป็นภาพครั้งเดียวแล้วใช้ซ้ำ
  const icons = {};
  Port.icon = (c, n, x, y, s) => { if (!icons[n]) { icons[n] = {}; const m = new Image(); m.onload = () => { const [v, d] = Q.canvas(96, 96); d.drawImage(m,
    0, 0,
    96, 96); icons[n].v = v; }; m.src = 'data:image/svg+xml,' + encodeURIComponent(Art.deskIcons[n].replace('<svg ',
      '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')); } if (icons[n].v) c.drawImage(icons[n].v, x - s / 2, y - s / 2, s, s); };
  // แป้นพิมพ์ใหญ่ hot = [ชื่อปุ่ม] say = ป้ายที่ปุ่มแรก
  Port.keys = (c, st, on, hot, lang, say) => { const d = Math.max(0, Math.min(0.1, st.t - (st.kbAt || 0))), go = Scene.lite ? 1 : d * 3.4; st.kbAt = st.t;
    st.kb = Math.max(0, Math.min(1, (st.kb || 0) + (on ? go : -go))); if (!st.kb) return;
    Game.typing.keys(c, { hot: on ? hot : [], lang, t: st.t, slide: st.kb }); if (!on || !hot.length || !say || st.kb < 1) return;
    if (hot[1] === 'Ctrl') { Art.hold.pair(c, hot, hot[0].toUpperCase(), (n, t) => { const [x, y, w] = U.keyBox(n);
      U.putSign(c, Math.max(n === 'Ctrl' ? 190 : 250, Math.min(1030, x + w / 2)), y - 6, 'up', t, 'key'); }); return; }
    const [x, y, w] = U.keyBox(hot[0] === 'Win' ? 'Space' : hot[0]); U.putSign(c, Math.max(250, Math.min(1030, x + w / 2)), y - 6, 'up', say, 'key'); };
  // กรอบหน้าเว็บ: ที่อยู่อยู่แถบบน เนื้อหาอยู่ข้างใน
  Port.frame = (c, x, y, w, h, url) => { S.paste(c, ['frame', w, h].join(), w + 60, h + 60, (d) => { d.translate(-w / 2, -h / 2);
    P(d, B(-10, -10, w + 20, h + 20, 16), '#a8683c', 9); P(d, B(0, 0, w, h, 10), '#fffdf6', 2); P(d, B(0, 0, w, 56, [10, 10, 0, 0]), '#dfeaf4', 0);
    P(d, B(14, 8, w - 28, 40, 20), '#fff', 0); }, x + w / 2, y + h / 2, 1); U.text(c, url, x + 34, y + 37, 26, '#3a6a8a', 'left', LAT); };
  Port.tick = (c, x, y, s) => Q.line(c, [[x - 11 * s, y], [x - 3 * s, y + 9 * s], [x + 13 * s, y - 11 * s]], 6 * s, '#3f9a5c');
  const ease = (u) => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 3);
  Port.ease = ease;

  // ---- เลือกเรือ: สองลำไปเกาะเดียวกัน ฉากคู่เปิดจากแถบล่าง  สองคน: คนละลำ คนแป้นเลือกด้วยลูกศรแล้วกด Enter
  const BX = [392, 888], BY = 400, BAR = 512, APP = [['start', 366], ['folder', 456], [0, 568], [1, 706], ['note', 818], ['paint', 910]];
  S.dock = (n, rnd, st) => { const site = Web.keys[(st.set * 5 + n * 3) % 12], bar = n % 2 === 1, flip = (st.set + (n >> 1)) % 2, ks = ['chrome', 'edge'];
    if (flip) ks.reverse(); return { list: ks.map((k, i) => ({ s: bar ? 90 : 150, x: bar ? APP[2 + i][1] : BX[i], y: bar ? BAR : BY, need: site + k, k })),
      kit: { rule: 'dock', site, bar } }; };
  const launch = (st, t, by) => { if (t.done) { S.note(st, 640, 250, T.gone); return null; } st.by = by; st.memo = null; st.sail[t.k] = st.t;
    st.sel = +!st.targets.indexOf(t);
    return t; };
  S.rules.dock = { duo: 'boat', keys: () => [...Duo.kit.LR, 'Enter'],
    warm: (c, kit) => { ['chrome', 'edge'].forEach((k) => Port.boat(c, k, 0, 0, 1)); Port.isle(c, kit.site, 0, 0, 1);
      ['folder', 'start', 'note', 'paint'].forEach((n) => Port.icon(c, n, 0, 0, 1)); },
    begin: (st) => { st.sail = {}; st.sel = 0; st.by = ''; S.goal(st, T.toIsle(Web.name(st.kit.site))); },
    wab: (st) => { const t = st.targets[st.sel]; return t.done ? null : st.kit.bar ? [t.x, BAR - 112, 74] : [t.x + (t.x < 640 ? -124 : 124), 250, 74]; },
    focus: (st, t) => { const bar = st.kit.bar, i = st.targets.indexOf(t); if (two() && st.by === 'mouse') return st.sel === i
      ? { how: 'key', code: ['Enter'], x: t.x, y: t.y + (bar ? 78 : 130), r: 60 } : S.arrow(st.sel, i, t.x, t.y + (bar ? 78 : 130));
    return bar ? { x: t.x, y: t.y, r: 50, word: T.one, side: 'up' } : { x: t.x, y: t.y + 20, r: 130, word: T.two, how: 'double', side: 'up' }; },
    down: (st, e) => { if (st.kit.bar) { const a = APP.find(([, x]) => S.near(e, x, BAR, 84, 78)); if (!a) return 'miss';
      if (typeof a[0] === 'number') return launch(st, st.targets[a[0]], 'mouse'); S.note(st, a[1], BAR - 40, T.notBoat); return 'miss'; }
    const t = st.targets.find((q) => S.near(e, q.x, q.y + 10, 306, 296)); if (!t) return 'miss'; if (t.done) return null; t.shake = 0.5;
    if (S.tap(st, t.k)) return launch(st, t, 'mouse'); S.note(st, t.x, 262, T.oneOfTwo); return null; },
    key: (st, e) => { const d = S.dir(e.code); if (e.repeat || !two()) return null; if (d) st.sel = Math.max(0, Math.min(1, st.sel + d));
      return /Enter$/.test(e.code) ? launch(st, st.targets[st.sel], 'keys') : null; },
    tick: (st) => { const a = st.tapped; if (a && st.t - a.at > C.zones[st.id].gap + 0.4) { st.tapped = null; st.miss(false); } return []; },
    draw: (c, st) => { const k = st.kit, play = st.phase === 'play', all = st.targets.every((t) => t.done); Port.isle(c, k.site, 640, 408, 0.74);
      const [a, b, big] = k.bar ? T.barCard : T.boatCard; S.card(c, 'why' + big, 506, 108, 268, 142, 'cream', (d) => { U.text(d, a, 134, 38, 26);
        U.text(d, b, 134, 74, 26); U.text(d, big, 134, 122, 38, '#c9502c'); });
      if (k.bar) { S.paste(c, 'bar', 740, 150, (d) => P(d, B(-340, -45, 680, 90, 22), '#eef2fa', 9), 640, BAR, 1); APP.forEach(([n, x], i) => {
        if (typeof n !== 'number') { Port.icon(c, n, x, BAR, 58); return; } const t = st.targets[n], w = [92, 74][+(t.k === 'edge')];
        Port.boat(c, t.k, x, BAR - 6, 0.21, t.done ? 0.4 : 0); S.card(c, 'tip' + t.k, x - w / 2 - 10, BAR - 92, w + 20, 40, 'cream', (d) => U.text(d,
          BOAT[t.k][1],
          w / 2 + 10, 29, 24)); if (two() && play && st.sel === n && !t.done) Port.ring(st, x, BAR, 100, 80)(c); void i; }); }
      st.targets.forEach((t, i) => { const at = st.sail[t.k], u = at === undefined ? 0 : Scene.lite ? 1 : ease((st.t - at) / 1.3), w = S.wag(st, t.shake ? st.t
        - 0.5 + t.shake : 0); if (k.bar && !u) return; const x = t.x + (640 + (i ? 132 : -132) - t.x) * u, s0 = k.bar ? 0.21 : 0.92; Port.boat(c, t.k, x + w,
          t.y + (356 - t.y) * u, s0 + (0.34 - s0) * u); if (two() && play && !k.bar && st.sel === i && !t.done) Port.ring(st, t.x, t.y + 10, 322, 312)(c); });
      if (all && !play) S.card(c, 'same', 420, 440, 440, 66, 'nav', (d) => U.text(d, T.same, 220, 43, 29, '#fff6dc')); } };

  // ---- เกาะคือเว็บไซต์: ฉากแรกเป็นป้ายบนเกาะ ฉากต่อไปเป็นหน้าเว็บยาวที่ต้องเลื่อน ป้ายกลายเป็นลิงก์ขีดเส้นใต้
  // st.page = หน้าที่อยู่ st.seen = หน้าที่เคยไป st.roll = เลื่อนลงไปแล้วไหม (0 หรือ 1)  สองคน: คนแป้นเลื่อนหน้า
  const F = [300, 116, 680, 446], STEP = 290, ROW = 482;
  S.tour = (n, rnd, st) => { const site = Web.keys[(st.set * 5 + n * 4) % 12], more = C.zones[st.id].pages[n];
    return S.one(n, site + n, { rule: 'tour', site, n, pages: ['', ...Web.sites[site].pages.slice(0, more)] }, 640, 420); };
  const label = (p) => Web.kinds[p][0], links = (st) => st.kit.pages.map((p, i) => (st.isle ? { p, x: [420, 640, 856][i], y: [420, 440, 420][i], w: 190, h: 84,
    row: 0 } : { p, x: i % 2 ? 790 : 490, y: ROW, w: 250, h: 72, row: i >> 1 }));
  const want = (st) => { const un = links(st).filter((l) => !st.seen.includes(l.p)); return un.find((l) => l.row === st.roll) || un[0] || links(st)[0]; };
  const lost = (st) => st.lost > 1, over = (st) => st.kit.pages.every((p) => st.seen.includes(p));
  const roll = (st, d) => { const v = d > 0 ? 1 : 0; if (st.isle || v === st.roll) return null; st.roll = v; Hint.busy(); if (want(st).row === v) Hint.hit();
    return null; };
  const visit = (st, l) => { if (l.p === st.page) { S.note(st, l.x, l.y - 34, T.here); return null; } const again = st.seen.includes(l.p); st.page = l.p;
    st.roll = 0; st.turnAt = st.t; if (!again) { st.seen.push(l.p); Hint.hit(); if (over(st)) S.goal(st, T.goHome); return null; }
    if (over(st)) return l.p ? null : st.targets[0]; if (l.p) S.note(st, l.x, l.y - 34, T.been); st.lost++; return null; };
  S.rules.tour = { duo: 'roll', keys: () => ['ArrowUp', 'ArrowDown'],
    warm: (c, kit) => { Port.isle(c, kit.site, 0, 0, 1); kit.pages.forEach((p) => Web.kinds[p][2].forEach((w) => S.pic(c, w, 0, 0, 90))); },
    begin: (st) => { st.page = ''; st.seen = ['']; st.roll = st.slid = st.lost = 0; st.isle = !st.kit.n && !two(); S.goal(st, T.tour(st.kit.pages.length)); },
    wab: (st) => (st.at && st.at.how === 'key' ? [1010, 250, 74] : null),
    focus: (st) => { const l = want(st); if (l.row === st.roll) return { x: l.x, y: l.y, r: st.isle ? 86 : 104, word: l.p ? T.go(label(l.p)) : T.home,
      side: st.isle ? 'down' : 'up' };
      const down = l.row > st.roll; if (two()) return { how: 'key', code: [down ? 'ArrowDown' : 'ArrowUp'], x: 1010, y: 400, r: 60, both: true };
      return { x: 640, y: 380, r: 70, near: true, how: down ? 'wheeldown' : 'wheelup', word: T.wheel, bot: [{ do: 'wheel', x: 640, y: 380, dy: down ? 120
        : -120 }] }; },
    down: (st, e) => { const l = links(st).find((q) => q.row === st.roll && S.near(e, q.x, q.y, q.w, q.h)); return l ? visit(st, l) : 'miss'; },
    wheel: (st, e) => { if (two() && !st.isle) { S.note(st, 640, 330, T.waitRoll); return null; } return roll(st, e.dy); },
    key: (st, e) => (/^Arrow(Up|Down)$/.test(e.code) ? roll(st, e.code === 'ArrowDown' ? 1 : -1) : null),
    sig: (st) => [st.isle, st.page], still: (c, st) => { const k = st.kit; if (!st.isle) { Port.frame(c, ...F, Web.url(k.site, st.page)); return; }
      S.paste(c, 'big', 920, 230, (d) => { d.translate(0, 80); D.bigIsle(d); }, 640, 490, 1); },
    draw: (c, st) => (st.isle ? isle : page)(c, st) };
  const isle = (c, st) => { const k = st.kit, [, , pics] = Web.kinds[st.page]; Port.isle(c, k.site, 640, 408, 1.2); pics.forEach((w, i) => S.pic(c, w,
    i ? 822 : 462, 318, 92)); S.card(c, 'about' + k.site + st.page, 204, 108, 316, 138, 'cream', (d) => { U.text(d, Web.name(k.site), 158, 42, 32, '#c9502c');
      U.text(d, T.many(k.pages.length), 158, 82, 26); U.text(d, st.page ? T.now(label(st.page)) : Web.url(k.site), 158, 120, 25, LINK, 'center', LAT); });
    links(st).forEach((l) => { const on = l.p === st.page, hot = !l.p && (over(st) || lost(st)); S.paste(c, 'sign' + l.p + (on || hot), 230, 160, (d) =>
      D.linkSign(label(l.p), on || hot)(d), l.x, l.y, hot && !on ? S.beat(st) : 1); if (st.seen.includes(l.p)) Port.tick(c, l.x - 78, l.y - 46, 1); }); };
  const sheet = (c, st, k, bare, glow) => { const [t, body, pics] = Web.kinds[st.page];
    U.text(c, st.page ? `${t} ${Web.name(k.site)}` : Web.name(k.site), 640, 218, 36, RED); U.text(c, body, 640, 262, 27);
    if (st.page) pics.forEach((p, i) => S.pic(c, p, i ? 740 : 540, 358, 124)); else Port.isle(c, k.site, 640, 440, 0.66);
    ['ต้นไม้', 'ดอกไม้', 'ต้นไม้'].forEach((p, i) => S.pic(c, p, 460 + i * 180, 612 + (i % 2) * 14, i % 2 ? 76 : 112)); links(st).forEach((l) => {
      const at = l.y + l.row * STEP, on = l.p === st.page, hot = !l.p && glow && !on, s = 33, m = U.width(c, label(l.p), s);
      if (!bare) S.card(c, 'link', l.x - 116, at - 33, 232, 66, on || hot ? 'go' : 'cream'); else if (hot || on) { c.fillStyle = hot ? '#ffe07a' : '#f0e8da';
        B(l.x - m / 2 - 18, at - 30, m + 36, 62, 12)(c); c.fill(); } U.text(c, label(l.p), l.x, at + 11, s, on ? U.PLUM : LINK);
      if (!on) Q.line(c, [[l.x - m / 2, at + 20], [l.x + m / 2, at + 20]], 3, LINK); if (st.seen.includes(l.p)) Port.tick(c, l.x - m / 2 - 34, at + 2, 0.9);
        }); };
  // เนื้อหาทั้งหน้าวาดลงผืนเดียวที่ใช้ซ้ำ วาดใหม่เฉพาะตอนเปลี่ยนหน้า (เครื่องช้า)
  let canvas = null, drawn = '';
  const page = (c, st) => { const k = st.kit, [x, y, w, h] = F, bare = k.n > 1, glow = over(st) || lost(st); st.slid = S.ease(st, st.slid || 0,
    st.roll * STEP, 9);
    const key = ['page', k.site, k.n, st.page, st.seen.join('.'), glow, Scene.lite].join(), z = Scene.lite ? 1 : 1.5;
    if (!canvas) canvas = Q.canvas(990, 1035); const [v, d] = canvas;
    if (drawn !== key) { drawn = key; d.setTransform(1, 0, 0, 1, 0, 0); d.clearRect(0, 0, 990, 1035); d.setTransform(z, 0, 0, z, -310 * z, -170 * z);
      sheet(d, st, k, bare, glow); }
    c.save(); c.beginPath(); c.rect(x, y + 56, w, h - 56); c.clip(); c.drawImage(v, 0, 0, 660 * z, 690 * z, 310, 170 - st.slid, 660, 690);
    c.restore(); const long = k.pages.length > 2, u = st.slid / STEP; if (long) { c.fillStyle = '#e4dccf'; B(x + w - 20, y + 64, 12, h - 74, 6)(c); c.fill();
      c.fillStyle = '#a8906f'; B(x + w - 20, y + 64 + u * 160, 12, h - 234, 6)(c); c.fill(); }
    S.say(c, T.many(k.pages.length), 640, 594, 27); };
})();
