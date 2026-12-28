// วิธีเล่นซ้ำด่าน 7 ครึ่งแรก: ticket ตามใบสั่ง mist หาในหมอก (s7z1) quest คำตอบอยู่หน้าไหน chart แผนที่สมบัติ (s7z2)
// ช่องของกติกาดูหัวไฟล์ js/store.js  ของที่ใช้ร่วมอยู่ใน S.port  คำถามและเกาะอยู่ js/sites.js
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, Port = S.port, Web = Game.web, T = Game.text.port, D = Art.paperProps, V = Art.view,
    U = Art.board, Q = Art.paper, Hint = Game.hint, Scene = Game.scene, R = Game.rounds, Ty = Game.typing, P = V.piece, B = V.box2,
    two = () => Game.players.two(), { RED, LINK, LAT, ease } = Port, press = (x, y, ...code) => ({ how: 'key', code, x, y, r: 60 });
  const slow = (st) => { const a = st.tapped; if (a && st.t - a.at > Game.config.zones[st.id].gap + 0.4) { st.tapped = null; st.miss(false); } return []; };

  // ---- เลือกเรือ ตามใบสั่ง: ตั๋วบอกเกาะและชื่อเรือ มีเรือที่ไม่ใช่เบราว์เซอร์ปนมาหนึ่งลำ  สองคน: คนแป้นเปิดตั๋วแล้วอ่าน
  const TX = [310, 640, 970], TY = 446, seen = (st) => st.seen || !two();
  S.ticket = (n, rnd, st) => { const site = Web.keys[(st.set * 5 + n * 4 + 2) % 12], want = ['chrome', 'edge'][(st.set + n) % 2],
    boats = R.shuffle(['chrome', 'edge', ['paint', 'note'][(st.set + (n >> 1)) % 2]], rnd);
  return S.one(n, [site, want, ...boats].join(), { rule: 'ticket', site, want, boats }, TX[boats.indexOf(want)], TY); };
  S.rules.ticket = { duo: 'ticket', keys: () => ['Space'],
    warm: (c, kit) => { kit.boats.forEach((k) => Port.boat(c, k, 0, 0, 1)); Port.isle(c, kit.site, 0, 0, 1); },
    begin: (st) => { st.seen = !two(); S.goal(st, Game.text.play.s7z1.order); }, wab: () => [886, 204, 74],
    focus: (st) => { const t = st.targets[0]; return seen(st) ? { x: t.x, y: t.y + 24, r: 46, word: T.two, how: 'double', side: 'down', secret: st.n > 0 }
      : press(640, 206, 'Space'); },
    key: (st, e) => { if (!seen(st) && e.code === 'Space' && !e.repeat) { st.seen = true; Hint.hit(); } return null; },
    down: (st, e) => { const i = TX.findIndex((x) => S.near(e, x, TY + 10, 290, 276)), k = st.kit.boats[i]; if (i < 0) return 'miss'; st.rock = [i, st.t];
      if (!S.tap(st, k)) { S.note(st, TX[i], 306, T.oneOfTwo); return null; } if (k === st.kit.want) return st.targets[0];
      S.note(st, TX[i], 306, k === 'chrome' || k === 'edge' ? T.reread : T.notBoat); return 'miss'; },
    tick: slow,
    draw: (c, st) => { const k = st.kit, fin = st.phase !== 'play', u = !fin ? 0 : Scene.lite ? 1 : ease((st.t - st.targets[0].at) / 1.2);
      if (fin) Port.isle(c, k.site, 760, 470, 0.9);
      k.boats.forEach((b, i) => { const w = st.rock && st.rock[0] === i ? S.wag(st, st.rock[1]) : 0; if (fin && b !== k.want) return;
        Port.boat(c, b, TX[i] + (500 - TX[i]) * u + w, TY + 20 * u, 0.86 - 0.3 * u); });
      S.slip(c, 'ride' + (seen(st) ? k.site + k.want : ''), 440, 124, 400, 160, T.ticket, (d) => { if (!seen(st)) { U.text(d, '?', 200, 108, 74, RED); return; }
        U.text(d, T.ride(Web.name(k.site)), 152, 62, 27); U.text(d, T.names[k.want], 152, 118, 35, RED, 'center', LAT); Port.isle(d, k.site, 344, 142, 0.36);
          });
      } };

  // ---- เลือกเรือ หาในหมอก: สองลำในหมอก ลำหนึ่งมีไอคอนบนแถบล่าง อีกลำต้องพิมพ์หา  สองคน: คนเมาส์คลิกไอคอนและช่องค้นหา คนแป้นพิมพ์
  // st.q = ที่พิมพ์ในช่องค้นหา st.open = ช่องเปิดอยู่ st.out = { เรือ: เวลาที่ออกจากหมอก }
  const BX = [392, 888], BY = 352, BAR = 551, SEEK = [520, BAR], APPS = [['start', 370], ['folder', 676], ['', 756], ['note', 838], ['paint', 916]],
    BOATS = ['chrome', 'edge'], TOP = [420, 178], ROW = [640, 361];
  S.mist = (n, rnd, st) => { const site = Web.keys[(st.set * 5 + n * 4 + 3) % 12], ks = (st.set + (n >> 1)) % 2 ? ['edge', 'chrome'] : BOATS,
    icon = BOATS[(st.set + n) % 2];
  return { list: ks.map((k, i) => ({ s: 150, x: BX[i], y: BY, need: site + k + (k === icon), k })), kit: { rule: 'mist', site, icon, ks } }; };
  const left = (st, k) => st.targets.find((t) => t.k === k && !t.done), sought = (st) => (left(st, st.kit.icon) && !left(st, other(st)) ? st.kit.icon
      : other(st)), other = (st) => BOATS.find((k) => k !== st.kit.icon);
  // ค้นหาแบบเครื่องจริง: พิมพ์ต้นคำของชื่อไหนก็เจอ
  const found = (q) => (q.length < 2 ? '' : Object.keys(T.names).find((k) => T.names[k].toLowerCase().split(' ').some((w) => w.startsWith(q)
    || T.names[k].toLowerCase().startsWith(q))) || '');
  const call = (st, k) => { const t = left(st, k); if (!t) { S.note(st, 640, 190, k === 'note' || k === 'paint' ? T.notBoat : T.gone); return k === 'note'
    || k === 'paint' ? 'miss' : null; } st.out[k] = st.t; st.memo = null; if (st.open && k !== sought(st)) return t; st.open = false; st.q = ''; return t; };
  const iconFirst = (st) => !!left(st, st.kit.icon) && (!left(st, other(st)) || (!st.open && st.n % 2 === 0));
  S.rules.mist = { duo: 'call', keys: () => [],
    warm: (c, kit) => { kit.ks.forEach((k) => { Port.boat(c, k, 0, 0, 1); Port.icon(c, k, 0, 0, 1); }); fog(c, 0, 0);
      ['folder', 'start', 'note', 'paint'].forEach((n) => Port.icon(c, n, 0, 0, 1)); },
    begin: (st) => { st.q = ''; st.open = false; st.out = {}; S.goal(st, Game.text.play.s7z1.dark); }, wab: (st) => (st.open ? [352, 330, 74] : [214, BAR, 74]),
    focus: (st) => { if (iconFirst(st) && !st.open) return { x: 756, y: BAR, r: 48, word: T.one, side: 'up' };
      if (!st.open) return { x: SEEK[0], y: SEEK[1], r: 74, word: T.seekBox, side: 'up' }; const w = sought(st);
      return { how: 'key', x: 640, y: 236, r: 60, both: true,
        bot: found(st.q) === w ? Port.enter : w.startsWith(st.q) ? Port.tap(w[st.q.length]) : Port.erase }; },
    down: (st, e) => { if (st.open && S.near(e, ROW[0], ROW[1], 360, 88) && found(st.q)) return call(st, found(st.q));
      if (S.near(e, SEEK[0], SEEK[1], 206, 66)) { if (!st.open) { st.open = true; Hint.hit(); } return null; }
      const a = APPS.find(([, x]) => S.near(e, x, BAR, 74, 78)); if (!a) return S.near(e, 640, 320, 440, 300) && st.open ? null : 'miss';
      if (!a[0]) return call(st, st.kit.icon); S.note(st, a[1], BAR - 44, T.notBoat); return 'miss'; },
    key: (st, e) => { const back = e.code === 'Backspace', end = /Enter$/.test(e.code), ch = e.key.toLowerCase(); if ((e.repeat && !back) || (!end && !back
      && (e.mod || [...e.key].length !== 1))) return null; if (!st.open) { S.note(st, SEEK[0], BAR - 44, T.boxFirst); return null; }
      if (end) { const k = found(st.q); if (k) return call(st, k); S.note(st, 640, 190, st.q ? T.noHit : T.twoMore); return 'miss'; }
      if (back) { st.q = st.q.slice(0, -1); return null; }
      if (/[\u0E01-\u0E5B]/.test(ch)) { S.note(st, 640, 190, Ty.grave() ? Game.text.type.grave : Game.text.type.win); return 'miss'; }
      if (!/[a-z ]/.test(ch) || st.q.length > 14) return null; st.q += ch; if (sought(st).startsWith(st.q)) Hint.hit(); return null; },
    draw: (c, st) => { const k = st.kit, fin = st.phase !== 'play', a0 = c.globalAlpha; if (fin) Port.isle(c, k.site, 640, 420, 0.8);
      k.ks.forEach((b, i) => { const at = st.out[b], u = at === undefined ? 0 : Scene.lite ? 1 : ease((st.t - at) / 1.1);
        Port.boat(c, b, BX[i], BY + 14 - Math.sin(u * 3.1) * 16, 0.88); if (u < 1) { c.globalAlpha = a0 * (1 - u); fog(c, BX[i] + (i ? 260 : -260) * u, BY);
          c.globalAlpha = a0; } });
      if (!st.open && !fin) S.card(c, 'fog', 400, 108, 480, 58, 'nav', (d) => U.text(d, T.fog, 240, 39, 28, '#fff6dc'));
      if (st.open && !fin) search(c, st); bar(c, st); } };
  // หมอกต้องฟุ้ง จึงวาดผืนเล็กเองครั้งเดียว ไม่ใช้กระดาษตัดที่มีขอบ  ยังเห็นเรือจาง ๆ อยู่ข้างหลัง
  let mist = null; const fog = (c, x, y) => { if (!mist) { const [v, d] = Q.canvas(310, 230); mist = v; for (const [a, b, r, k] of [[92, 78, 88, 0.8], [174, 70,
    92, 0.8], [226, 104, 80, 0.75], [84, 146, 82, 0.8], [156, 150, 88, 0.8], [226, 158, 72, 0.75]]) { const G = d.createRadialGradient(a, b, 6, a, b, r);
    G.addColorStop(0, `rgba(238,240,250,${k})`); G.addColorStop(0.55, `rgba(232,234,248,${k * 0.8})`); G.addColorStop(1, 'rgba(232,234,248,0)');
    d.fillStyle = G; d.fillRect(a - r, b - r, r * 2, r * 2); } } c.drawImage(mist, x - 340, y - 250, 680, 500); };
  const lens = (c, x, y, s) => { V.disc(x, y, 11 * s)(c); c.lineWidth = 5 * s; c.strokeStyle = U.PLUM; c.stroke(); Q.line(c, [[x + 8 * s, y + 9 * s],
    [x + 18 * s, y + 19 * s]], 5 * s, U.PLUM); };
  const search = (c, st) => { const [x, y] = TOP, w = sought(st), hit = found(st.q), px = 32; S.card(c, 'seek', x, y, 440, 300, 'cream', (d) => {
    P(d, B(22, 22, 396, 62, 31), '#fff', 4); lens(d, 56, 49, 0.9); });
  if (w.startsWith(st.q)) U.text(c, w, x + 86, y + 64, px, 'rgba(107,47,60,.3)', 'left', LAT); U.text(c, st.q, x + 86, y + 64, px, U.PLUM, 'left', LAT);
  c.font = `700 ${px}px ${LAT}`; Port.caret(c, st, x + 86 + c.measureText(st.q).width, y + 34, 38);
  if (!hit) { const off = !w.startsWith(st.q); U.text(c, off ? T.noHit : T.call(w), 640, y + 150, 28, off ? RED : U.PLUM); if (off) U.text(c, T.erase, 640,
    y + 200, 28); return; }
  U.text(c, T.hit, x + 24, y + 122, 26, RED, 'left'); S.card(c, 'hit' + hit, x + 22, y + 138, 396, 90, 'go', (d) => { Port.boat(d, hit, 48, 44, 0.22);
    U.text(d, T.names[hit], 92, 56, 30, U.PLUM, 'left', LAT); }); U.text(c, T.enter, 640, y + 272, 28, RED); };
  const bar = (c, st) => { S.paste(c, 'mbar', 740, 150, (d) => { P(d, B(-330, -43, 660, 86, 20), '#eef2fa', 9); P(d, B(-220, -28, 200, 56, 28), '#fff', 3);
    lens(d, -192, -4, 0.8); U.text(d, T.seek, -106, 11, 29); }, 640, BAR, 1); APPS.forEach(([n, x]) => Port.icon(c, n || st.kit.icon, x, BAR, 56));
  const k = st.kit.icon, w = 92; S.card(c, 'mtip' + k, 756 - w / 2, BAR - 88, w, 38, 'cream', (d) => U.text(d, T.names[k].split(' ')[1], w / 2, 28, 24));
  if (st.phase === 'play' && two() && st.open && left(st, k)) Port.ring(st, 756, BAR, 76, 72)(c); };

  // ---- หน้าเว็บบนเวที: ป้ายไปแต่ละหน้าอยู่บน เนื้อหายาวสองจอ เลื่อนด้วยล้อหรือลูกศร  paint วาดเนื้อหาทั้งหน้า (0,0 = มุมซ้ายบน)
  // เนื้อหาวาดลงผืนเดียวที่ใช้ซ้ำ วาดใหม่เฉพาะตอน key เปลี่ยน (เครื่องช้า)
  const F = [510, 212, 580, 330], H = F[3] - 56, FY = F[1] + 56; let sheet = null, drawn = '';
  const tabs = (st) => { const n = st.kit.pages.length; return st.kit.pages.map((p, i) => ({ p, x: n === 4 ? 560 + i * 158 : 590 + i * 210, y: n === 4 ? 162
    : 156 })); };
  const page = (c, st, url, key, paint, ticks) => { const z = Scene.lite ? 1 : 1.4, [x, , w] = F; tabs(st).forEach((t) => { const on = t.p === st.page,
    s = tabs(st).length === 4 ? 0.76 : 0.94; S.paste(c, 'sign' + t.name + t.p + on + st.kit.rule, 230, 160, (d) => D.linkSign(name(st, t.p), on)(d), t.x, t.y,
    s); if (ticks && ticks(t.p)) Port.tick(c, t.x + 54, t.y - 8, 0.8); });
  Port.frame(c, ...F, url); st.slid = S.ease(st, st.slid || 0, st.roll * H, 9); if (!sheet) sheet = Q.canvas(Math.ceil(w * 1.4), Math.ceil(H * 2.8));
  const [v, d] = sheet, id = key + z; if (drawn !== id) { drawn = id; d.setTransform(1, 0, 0, 1, 0, 0); d.clearRect(0, 0, v.width, v.height);
    d.setTransform(z, 0, 0, z, 0, 0); paint(d); }
  c.save(); c.beginPath(); c.rect(x, FY, w, H); c.clip(); c.drawImage(v, 0, 0, w * z, H * 2 * z, x, FY - st.slid, w, H * 2); c.restore();
  c.fillStyle = '#e4dccf'; B(x + w - 16, FY + 8, 10, H - 18, 5)(c); c.fill(); c.fillStyle = '#a8906f'; B(x + w - 16, FY + 8 + (st.slid / H) * (H / 2 - 9),
    10, H / 2 - 9, 5)(c); c.fill(); };
  const roll = (st, d) => { const v = d > 0 ? 1 : 0; if (v !== st.roll && !st.held) { st.roll = v; Hint.busy(); } return null; };
  const go = (st, e) => { const t = tabs(st).find((q) => S.near(e, q.x, q.y - 8, tabs(st).length === 4 ? 144 : 184, 72)); if (!t) return false;
    if (t.p === st.page) S.note(st, t.x, t.y - 34, T.here); else { st.page = t.p; st.roll = st.slid = 0; Hint.busy(); if (st.want && st.want(t.p)) Hint.hit(); }
    return true; };
  const web = { duo: 'roll', keys: () => ['ArrowUp', 'ArrowDown'], wab: (st) => (st.at && st.at.how === 'key' ? [1046, 330, 74] : null),
    key: (st, e) => (/^Arrow(Up|Down)$/.test(e.code) ? roll(st, e.code === 'ArrowDown' ? 1 : -1) : null),
    wheel: (st, e) => { if (two()) { S.note(st, 800, 300, T.waitRoll); return null; } return roll(st, e.dy); } };
  // จุดที่ต้องไปต่อ: เปลี่ยนหน้า หรือเลื่อนให้เห็น  null = เห็นของแล้ว
  const toward = (st, p, r, secret) => { if (st.page !== p) { const t = tabs(st).find((q) => q.p === p); return { x: t.x, y: t.y - 8, r: 84, word: T.go(name(st,
    p)), side: 'down', secret }; } if (st.roll === r) return null; const k = r > st.roll; if (two()) return { ...press(1046, 440, k ? 'ArrowDown' : 'ArrowUp'),
      both: true }; return { x: 800, y: 400, r: 70, near: true, how: k ? 'wheeldown' : 'wheelup', word: T.wheel, bot: [{ do: 'wheel', x: 800, y: 400,
        dy: k ? 120 : -120 }] }; };
  const name = (st, p) => (st.kit.w && p === 'home' ? T.homeOf(st.kit.w) : Web.kinds[p][0]);

  // ---- เกาะคือเว็บไซต์ ตามใบสั่ง: คำถามหนึ่งข้อ หาว่าคำตอบอยู่หน้าไหน แล้วคลิกคำตอบ  สองคน: คนแป้นเลื่อนหน้า
  const CX = [98, 280, 462], CY = H + 154;
  S.quest = (n, rnd, st) => { const id = st.set * 3 + n, pet = id % 6, q = Math.floor(id / 6), kinds = ['food', 'home', 'toy'], // 36 ข้อของ 12 ชุดไม่ซ้ำกันเลย
    [w, e, all, data] = Web.quest[pet], who = all[(q + pet) % 3], ans = kinds[(q + Math.floor(q / 3) + pet * 2) % 3],
    pages = ['', ...R.shuffle([ans, kinds[(kinds.indexOf(ans) + 1 + (st.set % 2)) % 3]], rnd)], names = R.shuffle(all, rnd), cards = {};
  pages.slice(1).forEach((p) => { cards[p] = R.shuffle(data[p], rnd); });
  return S.one(n, [who, ans, ...pages, ...names].join(), { rule: 'quest', w, e, who, ans, pages, names, cards }, F[0] + CX[names.indexOf(who)], FY + CY - H); };
  S.rules.quest = { ...web, warm: (c, kit) => { S.pic(c, kit.w, 0, 0, 90); Object.values(kit.cards).flat().forEach((w) => S.pic(c, w, 0, 0, 90)); },
    begin: (st) => { st.page = ''; st.roll = st.slid = 0; st.want = (p) => p === st.kit.ans; S.goal(st, Game.text.play.s7z2.order); },
    focus: (st, t) => toward(st, st.kit.ans, 1, st.n > 0) || { x: t.x, y: t.y, r: 82, word: T.isThis, secret: st.n > 0 },
    down: (st, e) => { if (go(st, e)) return null; const k = st.kit, i = st.roll && st.page ? CX.findIndex((x) => S.near(e, F[0] + x, FY + CY - H, 174, 188))
      : -1; if (i < 0) return S.near(e, 800, 377, 580, 330) ? null : 'miss'; if (st.page === k.ans && k.names[i] === k.who) return st.targets[0];
      S.note(st, F[0] + CX[i], 316, T.readAsk); return 'miss'; },
    draw: (c, st) => { const k = st.kit, fin = st.phase !== 'play', got = fin && k.cards[k.ans][k.names.indexOf(k.who)], q = T.quest[k.ans];
      S.slip(c, 'q' + k.who + k.ans, 204, 132, 264, 150, T.ask1, (d) => { U.text(d, k.who, 132, 72, 38, RED); U.text(d, q[0], 132, 118, 30); });
      if (got) S.card(c, 'got' + got, 204, 312, 264, 170, 'go', (d) => { U.text(d, T.answer, 132, 40, 27, RED); S.pic(d, got, 132, 100, 96); });
      page(c, st, `${k.e}.test${st.page ? '/' + st.page : ''}`, ['quest', st.n, st.set, k.who, st.page, fin].join(), (d) => { const p = st.page;
        U.text(d, p ? T.quest[p][1](k.w) : 'เกาะ' + k.w, 285, 50, 34, RED); S.pic(d, k.w, 285, 146, 130); U.text(d, p ? T.more : T.useSign, 285, 254, 27);
        if (p) [225, 345].forEach((x, i) => { const s = i ? 128 : -128; V.poly([[285 + s, 238], [285 + s + 22, 238], [285 + s + 11, 254]])(d);
          d.fillStyle = RED; d.fill(); void x; });
        if (!p) { [90, 285, 480].forEach((x, i) => S.pic(d, i === 1 ? 'ดอกไม้' : 'ต้นไม้', x, H + 150, i === 1 ? 90 : 150)); return; }
        U.text(d, T.quest[p][1](k.w), 285, H + 40, 32, RED); k.names.forEach((n, i) => { const on = got && p === k.ans && n === k.who; P(d, B(CX[i] - 84,
          CY - 92, 168, 186, 14), on ? '#ffe07a' : '#f2ece2', 4); S.pic(d, k.cards[p][i], CX[i], CY - 18, 104); U.text(d, n, CX[i], CY + 78, 30); }); }); } };

  // ---- เกาะคือเว็บไซต์ ต่อเป็นภาพ: ทุกหน้าซ่อนแผนที่ไว้หนึ่งชิ้น เปิดให้ครบแล้วลากมาต่อ  สองคน: คนแป้นเลื่อนหน้าหาชิ้น
  const CARD = [200, 126, 270, 304], SZ = 112, slot = (i) => [276 + (i % 2) * 118, 238 + (i > 1) * 118], PX = [100, 285, 470];
  S.chart = (n, rnd, st) => { const site = Web.keys[(st.set * 5 + 1) % 12], pages = ['', ...Web.sites[site].pages], rows = R.shuffle([0, 1, 1], rnd),
    bits = R.shuffle([0, 1, 2, 3], rnd), at = pages.map((_, i) => ({ row: i ? rows[i - 1] : 0, x: PX[Math.floor(rnd() * 2) * 2] }));
  return { list: pages.map((p, i) => ({ s: 100, x: slot(bits[i])[0], y: slot(bits[i])[1], need: site + p + bits[i], p, bit: bits[i], row: at[i].row,
    px: at[i].x })), kit: { rule: 'chart', site, pages, look: Math.floor(rnd() * 6) } }; };
  // แผนที่ทั้งใบ วาดครั้งเดียว แล้วตัดเป็นสี่ชิ้น
  let map = null, mapOf = ''; const whole = (st) => { const id = st.kit.site + st.kit.look; if (mapOf === id) return map; mapOf = id; const [v,
    d] = Q.canvas(448,
    448), s = 224, k = st.kit.look, flip = k % 2, spot = [[0.6, 0.72], [0.36, 0.7], [0.66, 0.36]][k % 3]; d.scale(2, 2); P(d, B(0, 0, s, s, 4), '#8ad0f0', 0);
    P(d, V.disc(s * 0.5, s * 0.53, s * 0.43, s * 0.36), '#ffe0a0', 3); P(d, V.disc(s * (flip ? 0.6 : 0.4), s * 0.46, s * 0.24, s * 0.17), '#7ac870', 2);
    d.setLineDash([12, 10]); Q.curve(d, [s * (flip ? 0.9 : 0.1), s * 0.14, s * (flip ? 0.3 : 0.7), s * 0.3, s * spot[0], s * spot[1]], 7, '#c9502c');
    d.setLineDash([]); S.pic(d, 'ต้นไม้', s * (flip ? 0.72 : 0.26), s * 0.42, s * 0.28); S.pic(d, ['บ้าน', 'เรือ', 'ดอกไม้'][(k >> 1) % 3], s * (flip ? 0.24
      : 0.78), s * 0.5, s * 0.22); const [x, y] = [s * spot[0], s * spot[1]]; [[1, 1], [1, -1]].forEach(([a, b]) => Q.line(d, [[x - 14 * a, y - 14 * b], [x
        + 14 * a, y + 14 * b]], 11, '#d9302c')); map = v; return v; };
  const bit = (c, st, i, x, y, s) => { c.save(); c.translate(x - s / 2, y - s / 2); c.drawImage(whole(st), (i % 2) * 224, (i > 1) * 224, 224, 224, 0, 0, s, s);
    c.lineWidth = 4; c.strokeStyle = '#fff6e2'; B(0, 0, s, s, 6)(c); c.stroke(); c.restore(); };
  const here = (st) => st.targets.find((t) => t.p === st.page && !t.done), pos = (t) => [F[0] + t.px, FY + 176];
  S.rules.chart = { ...web, warm: (c, kit, list, st) => { if (!V.draft) whole({ ...st, kit }); Port.isle(c, kit.site, 0, 0, 1); kit.pages.forEach((p) =>
    Web.kinds[p][2].forEach((w) => S.pic(c, w, 0, 0, 90))); },
    begin: (st) => { st.page = ''; st.roll = st.slid = 0; st.want = (p) => st.targets.some((t) => t.p === p && !t.done); S.goal(st, Game.text.play.s7z2.pic); },
    focus: (st, t) => { const q = here(st) || t; return toward(st, q.p, q.row) || { x: pos(q)[0], y: pos(q)[1], r: 62, word: T.toMap, how: 'hold',
      path: [pos(q), [q.x, q.y]] }; },
    down: (st, e) => { if (go(st, e)) return null; const t = here(st); if (!t || t.row !== st.roll || !S.near(e, ...pos(t), SZ, SZ)) return S.near(e, 800, 377,
      580, 330) || S.near(e, 335, 278, 270, 304) ? null : 'miss'; st.held = t; st.hand = { x: e.x, y: e.y }; Hint.busy(); return null; },
    move: (st, e) => { if (st.held) st.hand = { x: e.x, y: e.y }; return null; },
    up: (st, e) => { const t = st.held; st.held = null; if (!t) return null; if (e && S.near(st.hand, 335, 278, 300, 330)) return t;
      S.note(st, pos(t)[0], pos(t)[1] - 62, T.toMap); return null; },
    draw: (c, st) => { const k = st.kit, fin = st.phase !== 'play', got = st.targets.filter((t) => t.done).map((t) => t.bit), h = st.held, t = here(st);
      S.card(c, 'chart' + fin, CARD[0], CARD[1], CARD[2], CARD[3], fin ? 'go' : 'cream', (d) => { U.text(d, fin ? T.treasure : T.chart, 135, 40, 29, RED);
        for (let i = 0; i < 4; i++) P(d, B(slot(i)[0] - 256, slot(i)[1] - 182, SZ, SZ, 6), '#ead8c4', 0); });
      if (h && S.near(st.hand, 335, 278, 300, 330)) S.ring(c, h.x, h.y, SZ, SZ, '#ffe07a'); got.forEach((i) => bit(c, st, i, ...slot(i), fin ? 118 : SZ));
      page(c, st, Web.url(k.site, st.page), ['chart', st.set, k.site, st.page, !!t && t !== h].join(), (d) => { const [, body, pics] = Web.kinds[st.page],
        list = st.page ? pics : ['ดอกไม้', 'ต้นไม้'], q = st.targets.find((o) => o.p === st.page),
          free = (row) => PX.filter((x) => row !== q.row || x !== q.px);
        U.text(d, st.page ? name(st, st.page) : Web.name(k.site), 285, 44, 34, RED); U.text(d, body, 285, 84, 26); if (!st.page && free(0).length < 3)
          Port.isle(d, k.site, 285, 268, 0.62); else free(0).forEach((x, i) => S.pic(d, list[i % 2], x, 176, 120)); U.text(d, st.page ? name(st,
            st.page) : Web.name(k.site), 285, H + 44, 30, RED);
        free(1).forEach((x, i) => S.pic(d, i % 2 ? 'ต้นไม้' : list[1], x, H + 176, i % 2 ? 140 : 116));
        if (t && t !== h) bit(d, st, t.bit, t.px, t.row * H + 176, SZ); }, (p) => st.targets.some((o) => o.p === p && o.done)); },
    front: (c, st) => { if (st.held) bit(c, st, st.held.bit, st.hand.x, st.hand.y, SZ + 8); } };
})();
