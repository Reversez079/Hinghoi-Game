// กติกาหอดูดาว ดาว 6 ที่อยู่เต็มของไฟล์: skypath อ่านที่อยู่ทีละชิ้น เคาะเปิดตามจนถึงไฟล์  ข้อท้ายต่อที่อยู่เองใช้ skydrop (js/sky-drop.js)
// kit: { segs [{ t, mean }] ที่อยู่ทีละชิ้น, rows [[ของให้เลือกในแต่ละชั้น]] ของ = { t, kind: drive fold file, f }, guide = ชั้นที่ยังชี้ให้ดู }
// st.deep = เปิดไปแล้วกี่ชั้น  st.cur = ชิ้นที่คนแป้นเลื่อนไปถึง (คนเดียวเลื่อนเอง)
(function () {
  const Game = window.Game, Art = window.Art, S = Game.store, T = Game.text.sky, W = T.path, C = Game.config, D = Art.paperProps, V = Art.view, U = Art.board,
    Hint = Game.hint, Scene = Game.scene, R = Game.rounds, P = V.piece, B = V.box2, two = () => Game.players.two(), { lat, wide, file, line,
      piece } = S.sky;
  // แฟ้มกับชนิดไฟล์ที่อยู่ข้างใน
  const FOLD = ['Pictures', 'Music', 'Documents'], EXT = { Pictures: '.jpg', Music: '.mp3', Documents: '.docx' }, APP = { '.jpg': 'pic', '.mp3': 'song',
    '.docx': 'doc', '.txt': 'doc' };
  const doc = (name, ext) => ({ t: name + ext, kind: 'file', f: { ext, app: APP[ext], name, w: name } }), fold = (t) => ({ t, kind: 'fold' }),
    drives = ['C:', 'D:'].map((t) => ({ t, kind: 'drive' }));

  // ---- โจทย์: ไดรฟ์ แฟ้ม ไฟล์, ที่อยู่ยาว 5 ชิ้น, ไม่มีคำแปลและไม่ชี้, ต่อที่อยู่เอง
  S.sky6 = (n, rnd, st) => { const s = st.set + n * 5, name = T.things[s % 12], other = T.things[(s + 4) % 12], f = FOLD[(st.set + n) % 3], ext = EXT[f],
    seg = (t, mean) => ({ t, mean }), mix = (l) => R.shuffle(l, rnd), walk = (segs, rows, guide) => ({ list: [{ s: 110, need: segs.map((q) => q.t).join('\\'),
      x: 640, y: 440 }], kit: { rule: 'skypath', segs, rows, guide } });
    if (!n) return walk([seg('D:', W.drive), seg(f, W.mean[f]), seg(name + ext, W.file)], [drives, mix(FOLD.map(fold)), mix([doc(name, ext),
      doc(other, ext)])], 9);
    if (n === 1) return walk([seg('C:', W.drive), seg('Users', W.mean.Users), seg('wibwab', W.mean.wibwab), seg(f, W.mean[f]), seg(name + ext, W.file)],
      [drives, mix(['Users', 'Windows'].map(fold)), mix(['wibwab', 'Public'].map(fold)), mix(FOLD.map(fold)), mix([doc(name, ext), doc(other, ext),
        doc(name, ext === '.jpg' ? '.mp3' : '.jpg')])], 3);
    if (n === 2) { const pick = W.trail.map((l, i) => l[(st.set + i * (1 + Math.floor(st.set / 3))) % 3]), e = Object.values(EXT)[st.set % 3];
      return walk([seg('D:'), ...pick.map((t) => seg(t)), seg(name + e)], [drives, ...W.trail.map((l) => mix(l.map(fold))), mix(['.jpg', '.mp3',
        '.docx'].map((x) => doc(name, x)))], 0); }
    // ต่อเอง: ชิ้นหลอกคือแฟ้มอื่นและไฟล์อื่น
    const f2 = FOLD[(st.set + n + 1) % 3], put = (k, t) => ({ ...piece(k, t), w: Math.round(wide(t, 38) * 0.82) + 32 }), good = [put('drive', 'C:'),
      put('users', 'Users'), put('me', 'wibwab'), put('fold', f),
      put('file', name + ext)], bad = [{ ...put('fold', f2), why: W.notFold(f2) }, { ...put('file', other + ext), why: W.notFile(other) }],
      pool = mix([...good, ...bad]), top = R.shuffle([0, 1, 2, 3], rnd);
    pool.forEach((p, i) => { p.x = i < 4 ? 307 + top[i] * 222 : 418 + (i - 4) * 222; p.y = i < 4 ? 462 : 552; });
    const bins = line(good.map((p) => ({ k: p.k, w: Math.max(p.k === 'drive' ? 92 : 118, p.w + 12) })), 326, 26).map((b) => ({ ...b, h: 84 }));
    return { list: good, kit: { rule: 'skydrop', gate: true, build: true, goal: W.build, word: T.put, bins, extra: bad, ask: W.ask(name + ext, f) } }; };

  // ---- ที่ของชิ้นที่อยู่และของบนเวที
  const strip = (k) => { if (k.at) return k.at; const px = k.segs.length > 4 ? 32 : 34, w = k.segs.map((q) => Math.max(wide(q.t, 38) * px / 38, 62) + 30),
    gap = 30, all = w.reduce((a, b) => a + b, 0) + gap * (w.length - 1); let x = 640 - all / 2; k.at = w.map((v) => { const o = { x: x + v / 2, w: v }; x += v
      + gap; return o; }); k.wide = all; k.px = px; return k.at; };
  const Y = 452, spot = (st) => { const l = st.kit.rows[st.deep] || []; return l.map((o, i) => ({ o, x: 640 + (i - (l.length - 1) / 2) * 260 })); },
    want = (st) => spot(st).find((q) => q.o.t === st.kit.segs[st.deep].t);
  S.rules.skypath = { duo: 'skyPath', keys: () => ['ArrowRight'], warm: (c, kit) => kit.rows.forEach((l) => l.forEach((o) => thing(c, o, 0, 0, 1))),
    begin: (st) => { st.deep = 0; st.cur = two() ? -1 : 0; st.turnAt = st.oops = -9; S.goal(st, st.kit.guide ? W.goal : W.alone); },
    wab: (st) => [888, st.kit.segs[0].mean ? 322 : 274, 70],
    focus: (st) => { const s = strip(st.kit)[Math.min(st.deep, st.kit.segs.length - 1)], q = want(st), secret = st.deep >= st.kit.guide;
      if (two() && st.cur < st.deep) return { how: 'key', code: ['ArrowRight'], x: s.x, y: 216, r: 60 };
      return q ? { x: q.x, y: Y, r: 112, how: 'double', word: T.two, side: 'down', secret } : null; },
    down: (st, e) => { const q = spot(st).find((p) => S.near(e, p.x, Y + 12, 210, 200)); if (!q) return 'miss';
      if (!S.tap(st, st.deep + q.o.t)) { S.note(st, q.x, Y - 92, T.oneOfTwo); return null; } st.memo = null; if (q !== want(st) && q.o.t !== want(st).o.t) {
        q.o.no = st.oops = st.t; S.note(st, q.x, Y - 92, W.not(st.kit.segs[st.deep].t)); return 'miss'; }
      if (st.deep === st.kit.segs.length - 1) { st.live = true; return st.targets[0]; }
      st.deep++; st.turnAt = st.t; if (!two()) st.cur = st.deep; Hint.hit(); return null; },
    key: (st, e) => { if (e.repeat || !two()) return null; if (e.code === 'ArrowRight' && st.cur < st.deep) { st.cur++; Hint.hit(); } return null; },
    tick: (st) => { const a = st.tapped; if (!two()) st.cur = Math.max(st.cur, st.deep); if (a && st.t - a.at > C.zones[st.id].gap + 0.4) { st.tapped = null;
      st.miss(false); } return []; },
    ...S.sky.calm((st) => [st.deep], (c, st) => { const k = st.kit, end = st.phase !== 'play', at = strip(k), tall = !!k.segs[0].mean;
      S.card(c, 'path' + k.wide + tall, 640 - k.wide / 2 - 26, 108, k.wide + 52, tall ? 140 : 92, 'cream');
      k.segs.forEach((q, i) => { const { x, w } = at[i], past = i < st.deep || end;
        seg(c, k, q, x, w, past, false);
        if (i) lat(c, '\\', x - w / 2 - 15, 168, 40, 30, '#a8583c'); });
      if (end) { const f = k.rows[k.rows.length - 1].find((o) => o.t === k.segs[k.segs.length - 1].t); file(c, f.f, 640, Y - 26, 1.08); S.say(c, W.found, 640,
        596, 38); return; }
      const here = st.deep ? W.inside(k.segs[st.deep - 1].t) : W.pc; S.card(c, 'here' + here, 640 - 190, tall ? 268 : 220, 380, 50, 'go', (d) => U.text(d,
        here, 190, 35, 27)); const u = Scene.lite ? 1 : Math.min(1, (st.t - st.turnAt) * 5), g = c.globalAlpha;
      spot(st).forEach(({ o, x }) => { c.globalAlpha = g * u; thing(c, o, x + S.wag(st, o.no), Y, 0.76 + 0.18 * u); c.globalAlpha = g; }); },
    // ของที่ต้องเคาะเด้งอยู่บนของนิ่ง
    (c, st) => { const k = st.kit, m = strip(k)[st.cur]; if (st.phase === 'play' && m && k.segs[0].mean) { c.fillStyle = 'rgba(255,190,60,.55)';
      B(m.x - m.w / 2 - 8, 114, m.w + 16, 128, 16)(c); c.fill(); seg(c, k, k.segs[st.cur], m.x, m.w, st.cur < st.deep, true); }
    const s = S.lit(st), hot = st.phase === 'play' && s && s.how === 'double' && !busy(st) && spot(st).find((q) => q.x === s.x); if (!hot) return;
      thing(c, hot.o, hot.x, Y, S.beat(st) * 1.06); S.ring(c, hot.x, Y + 14, 226, 216, '#ffb03a'); }, (st) => busy(st)) };
  const busy = (st) => st.t - st.turnAt < 0.3 || st.t - st.oops < 0.6;
  const seg = (c, k, q, x, w, past, now) => { S.paste(c, ['seg', q.t, past, now].join(), w + 20, 80, (d) => { P(d, B(-w / 2, -30, w, 60, 10),
    past ? '#c8f0c0' : now ? '#ffe07a' : '#ece4f4', 4); lat(d, q.t, 0, 12, k.px, w - 16); }, x, 153, 1, 0, 3);
  if (q.mean) U.text(c, q.mean, x, 224, 26, now ? U.PLUM : '#a8583c'); };
  const thing = (c, o, x, y, s) => { if (o.kind === 'file') { file(c, o.f, x, y + 14, s * 0.94); return; } S.paste(c, 'it' + o.t, 230, 230,
    (d) => { d.translate(0, -22); if (o.kind === 'drive') { d.translate(0, 26); d.scale(1.1, 1.1); D.skyDrive(o.t)(d); return; } D.skyFold(o.t)(d);
      const w = Math.min(208,
      wide(o.t, 30) + 28); P(d, B(-w / 2, 78, w, 46, 10), '#fffaf0', 4);
    lat(d, o.t, 0, 111, 30, w - 14); }, x, y + 6, s); };
})();
