// หน้าตาของโซนพิมพ์แต่ละแบบ: ประตูสองภาษา (main memo) บ้านรับจดหมาย (order) ลานโคม (yard) ช่องทั้งหมดอยู่หัวไฟล์ js/typing.js
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, D = Art.paperProps, V = Art.view, T = Game.text, C = Game.config, Scene = Game.scene,
    K = Game.typing.skins, P = Game.players, In = Game.input, Q = Art.paper, HOT = { th: '#ffcf4a', en: '#79c4f2' }, SIGN = { th: 'ก', en: 'A' };
  const wab = (c, st, hop, x) => Scene.actor(c, 'wab', st.mood, 104, x, 1.75, hop(1)), worm = (c, st, x, hop) => { const b = st.w.bad;
    Scene.friend(c, 'worm', 'awake', 142, x, 2.0, hop(0) || (b && b.t < 1.3 && !Scene.lite ? Math.abs(Math.sin(b.t * 9)) * 12 : 0)); };

  // ---- ประตู: ครึ่งที่ไม่ใช่ภาษานี้หรี่ลง พิมพ์ครบแล้วแสงลอดออกมา
  const GX = 640, GK = 0.76, half = (c, e) => { c.beginPath(); c.save(); c.rect(e < 0 ? -190 : 0, -330, 190, 330); c.restore(); c.clip(); };
  const veil = (c, e, col) => { c.save(); half(c, e); V.box2(-176, -316, 352, 316, [176, 176, 0, 0])(c); c.fillStyle = col; c.fill(); c.restore(); };
  const gate = (c, st) => {
    const e = st.w.lang === 'th' ? -1 : 1, open = st.phase === 'clear' || st.phase === 'end' || st.phase === 'over', wait = !open && P.two() && !st.picked;
      // สองคน: ยังไม่เลือก ห้ามเฉลยภาษา
    if (open) Scene.halo(c, GX + e * 66, 330, 230, 0.8); U.put(c, 'gate', 460, 400, GX, 452 - 190 * GK, GK, (d) => { d.translate(0, 190); D.gate(d); });
    if (wait) return; c.save(); c.translate(GX, 452); c.scale(GK, GK); veil(c, -e, 'rgba(24,12,60,.62)'); if (open) { veil(c, e, 'rgba(255,248,205,.88)');
      c.fillStyle = '#c9702c'; c.font = `700 96px ${U.FONT}`; c.textAlign = 'center'; c.fillText(SIGN[st.w.lang], e * 92, -84); } c.restore(); };
  // สองคน: คนเมาส์ดูคำแล้วคลิกกระดิ่งภาษา คำจึงเริ่มพิมพ์ได้
  const BELL = [['th', 262], ['en', 938]], BY = 268, bell = {
    event: (st, kind, e) => { if (kind !== 'down' || e.button !== 'left') return null; const b = BELL.find(([, x]) => Math.hypot(e.x - x, e.y - BY) < 62);
      if (!b) return null; st.hitBell = b[0]; return b[0] === st.w.lang ? 'ok' : 'miss'; },
    draw: (c, st) => BELL.forEach(([l, x]) => { const wait = st.locked(), tell = Game.hint.state().trail && l === st.w.lang, nag = st.t - st.nag < 0.8;
      if (!wait && l !== st.w.lang) c.globalAlpha = 0.35; const dx = st.shake && st.hitBell === l ? Math.sin(st.shake * 50) * 9 : 0;
      U.put(c, 'bell' + l, 140, 140, x + dx, BY - (wait && !Scene.lite ? Math.abs(Math.sin(st.t * (nag || tell ? 12 : 4))) * (nag || tell ? 12 : 5) : 0),
        1, (d) => { V.piece(d, V.disc(0, 0, 46), HOT[l], 8); U.text(d, SIGN[l], 0, 18, 52); }); c.globalAlpha = 1; }),
    bot: (st) => [{ do: 'click', x: BELL.find(([l]) => l === st.w.lang)[1], y: BY }] };
  const icon = (c, on) => { c.save(); if (!on) c.globalAlpha = 0.42; c.translate(0, 50); c.scale(0.3, 0.3); D.gate(c); c.restore(); };
  K.main = { tiles: [GX, 172, 68, 440], card: [800, 211], over: gate, mate: bell, icon, cast: (c, st, hop) => { wab(c, st, hop, 452); worm(c, st, 842, hop);
    } };
  K.memo = { ...K.main, show: C.typing.show, cast: (c, st, hop) => { wab(c, st, hop, 452); worm(c, st, 330, hop); } };

  // ---- ใบสั่ง: จดหมายสามฉบับ ส่งให้บ้านที่ธงตรงภาษา
  const HK = 0.72, HOUSE = { th: 540, en: 700 }, HY = 452, SX = 850, SY = 122, rowY = (i) => SY + 58 + i * 76, slip = (c, st) => {
    U.put(c, 'slip', 290, 350, SX + 117, SY + 146, 1, (d) => { d.translate(-117, -146); U.card(d, 0, 0, 234, 292, 'cream'); U.text(d, T.type.slip, 117, 40,
      30, '#c9502c'); });
    for (let i = 0; i < st.per; i++) { const k = st.n * st.per + i, w = st.words[k], y = rowY(i), done = k < st.k || (k === st.k && st.phase !== 'play'),
      now = k === st.k;
      if (!w) continue; c.fillStyle = now ? '#ffe07a' : '#fff'; V.box2(SX + 18, y, 198, 64, 8)(c); c.fill();
      U.text(c, w, SX + 88, y + 43, w.length > 5 ? 27 : 33, done ? '#3a8a4a' : U.PLUM);
      if (done) Q.line(c, [[SX + 168, y + 34], [SX + 180, y + 46], [SX + 202, y + 18]], 7, '#3a8a4a'); else { c.fillStyle = P.two() && !st.picked ? '#d8c8dc'
        : HOT[Game.typing.lang(w)]; V.box2(SX + 168, y + 15, 34, 34, 6)(c); c.fill(); } } };
  const letter = (c, w, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); V.piece(c, V.box2(-62, -34, 124, 68, 8), '#fffaf0', 6);
    Q.line(c, [[-60, -32], [0, 6], [60, -32]], 4, '#e0a860'); U.text(c, w, 0, 26, 25); c.restore(); };
  const start = (st) => ({ x: SX + 100, y: rowY(st.k % st.per) + 32 }), porch = (l) => ({ x: HOUSE[l], y: HY - 70 });
  K.order = { tiles: [500, 172, 68, 590], card: [180, 226], icon: (c, on) => { c.save(); if (!on) c.globalAlpha = 0.42; letter(c, '', 0, 0, 0.72);
    c.restore(); },
    over: (c, st) => { ['th', 'en'].forEach((l) => { if (st.phase !== 'play' && st.w.lang === l) Scene.halo(c, HOUSE[l], 380, 190, 0.8);
      U.put(c, 'house' + l, 420, 300, HOUSE[l], HY - 130 * HK, HK, (d) => { d.translate(0, 130); D.house(SIGN[l])(d); }); }); slip(c, st); },
    cast: (c, st, hop) => wab(c, st, hop, 430),
    front: (c, st) => { const u = st.solved ? Math.min(1, (st.t - st.solved) / 0.6) : 0; if (!u || u >= 1 || st.phase === 'play') return;
      const p = porch(st.w.lang),
      e = 1 - (1 - u) * (1 - u); letter(c, st.w.w, 500 + (p.x - 500) * e, 172 + (p.y - 172) * e - Math.sin(u * 3.14) * 60, 1 - u * 0.5); },
    // สองคน: คนเมาส์ลากซองจากใบสั่งไปหน้าบ้าน
    mate: { event: (st, kind, e) => { const s = start(st); if (kind === 'down') { if (e.button === 'left' && Math.abs(e.x - s.x) < 112 &&
      Math.abs(e.y - s.y) < 42)
      st.drag = { x: e.x, y: e.y }; return null; } if (!st.drag) return null; if (kind === 'move') { st.drag = { x: e.x, y: e.y }; return null; }
    if (kind !== 'up') return null; st.drag = null; const l = ['th', 'en'].find((h) => Math.abs(e.x - HOUSE[h]) < 86 && e.y > 240 && e.y < 470);
    return !l ? null : l === st.w.lang ? 'ok' : 'miss'; },
    draw: (c, st) => { if (!st.locked()) { if (st.phase === 'play') letter(c, st.w.w, porch(st.w.lang).x, porch(st.w.lang).y + 10, 0.8); return; }
      const s = start(st), p = st.drag || s, h = Game.hint.state(), nag = st.t - st.nag < 0.8 ? 14 : 5; if (h.trail) Art.paperGuide.trail(c, s,
        porch(st.w.lang), 30, st.t);
      letter(c, st.w.w, p.x + (st.shake ? Math.sin(st.shake * 50) * 9 : 0), p.y - (st.drag || Scene.lite ? 0 : Math.abs(Math.sin(st.t * 5)) * nag), 1.05); },
    bot: (st) => { const s = start(st), p = porch(st.w.lang); return [{ do: 'drag', x: s.x, y: s.y, to: [[p.x, p.y]] }]; } } };

  // ---- ลานซ้อม: พิมพ์หนึ่งคำ โคมสว่างหนึ่งดวง สองคนผลัดกันคนละคำ
  const pair = (st) => P.two() && !st.limit0;
  // สองคนบนเวที คนที่ถึงตา (0 1) ตัวใหญ่กว่า y = ความสูงของป้ายชื่อ
  const both = (c, st, hop, two, y, at = [280, 1000]) => { ['wib', 'wab'].forEach((w, i) => Scene.actor(c, w, i === two ? st.mood : 'normal',
    i === two ? 116 : 90,
    at[i], 1.75, hop(i))); if (st.phase === 'end' || st.phase === 'over') return;
    ['#ffd86a', '#9adcf4'].forEach((k, i) => { const s = (i === two ? T.type.turn : '') + T.duo.man(i + 1); if (i !== two) c.globalAlpha = 0.6;
      U.put(c, 'yt' + s, 240, 80, at[i], y, 1, (d) => { const w = U.width(d, s, 27) + 34; V.piece(d, V.box2(-w / 2, -25, w, 50, 14), k, 6);
        U.text(d, s, 0, 10, 27); }); c.globalAlpha = 1; }); };
  K.yard = { tiles: [GX, 338, 116, 620], card: [492, 160], icon: (c, on) => D.lamp(c, on),
    stamp: (st) => (st.limit0 ? Math.floor((st.limit0 - st.limit) / 6) : ''),
    over: (c, st) => { const on = st.limit0 ? Math.min(10, Math.floor((st.limit0 - st.limit) / 6)) : st.k + (st.phase !== 'play'); // เช็กฝีมือ: ดวงละ 6 วินาที
      D.lampRow(c, on, 10, pair(st) ? (i) => i % 2 : null); },
    cast: (c, st, hop) => { if (!pair(st)) { wab(c, st, hop, 380); worm(c, st, 930, hop); return; } both(c, st, hop, st.k % 2, 234); } };

  // แป้นตัวเลขอยู่ทางขวา โคมและตัวละครจึงชิดซ้าย
  K.yardNum = { ...K.yard, tiles: [492, 288, 108, 480], dark: (st) => (Game.typing.dim(st) ? 0.8 : 0.5), low: null,
    cast: (c, st, hop) => { if (pair(st)) both(c, st, hop, st.k % 2, 508, [270, 700]); else { wab(c, st, hop, 300); worm(c, st, 660, hop); } } };

  // ประโยค: แถบบนโชว์ทั้งประโยค แผ่นใหญ่โชว์คำที่กำลังพิมพ์ จบหนึ่งประโยคโคมสว่าง 2 ดวง สองคนผลัดกันคนละประโยค
  const line = (st) => st.lines.findIndex((l) => st.k < l.to);
  K.say = { tiles: [GX, 366, 96, 640], card: [492, 118], icon: (c, on) => D.lamp(c, on), stamp: line,
    over: (c, st) => { const n = line(st), l = st.lines[n], end = st.phase !== 'play', got = (st.k - l.from + end) / (l.to - l.from);
      D.lampRow(c, n * 2 + Math.floor(got * 2), 10, P.two() ? (i) => Math.floor(i / 2) % 2 : null); },
    cast: (c, st, hop) => { if (P.two()) both(c, st, hop, line(st) % 2, 200); else { wab(c, st, hop, 232); worm(c, st, 1010, hop); } },
    front: (c, st) => { if (st.phase === 'end' || st.phase === 'over') return; const l = st.lines[line(st)], now = st.k - l.from + (st.phase !== 'play'),
      px = U.width(c, l.text, 40) > 740 ? 32 : 40, w = U.width(c, l.text, px), parts = st.words.slice(l.from, l.to); let x = GX - w / 2;
      U.put(c, 'strip' + Math.round(w), Math.round(w) + 130, 130, GX, 262, 1, (d) => U.card(d, -w / 2 - 34, -34, w + 68, 68, 'cream'));
      parts.forEach((t, i) => { const e = U.width(c, t, px); U.text(c, t, x, 276, px, i < now ? '#2f8a3e' : i === now ? U.PLUM : '#c0a090', 'left');
        if (i === now) { c.fillStyle = '#c2361f'; V.box2(x, 286, U.width(c, t.trim() || t, px), 5, 2)(c); c.fill(); } x += e; }); } };

  // ---- เปิดโซนในด่าน: แจกคำไทยกับอังกฤษสลับกัน ไม่ซ้ำ 3 รอบ ยากตามระดับ
  const window3 = (list, lv) => { const n = C.typing.pool, k = Math.round(((list.length - n) * lv) / 2); return list.slice(k, k + n); };
  Game.stage.type = (id, sid, z, base, def, way, first, key) => {
    const own = base.ways[way].run, old0 = Game.save.data.at[key], word0 = T.play[id]; if (own) { // โซนที่แจกคำเอง (js/stages/s4.js)
      const deal = (tag, pool, n, o) => (old0 && Game.rounds.last(key + '@' + tag)) || Game.rounds.deal(key + '@' + tag, pool, n, o);
      return Game.typing.run({ id, sid, z, def: base, way, first, key, can: word0.can, coach: 0, bare: false,
        ...own({ id, way, first, key, lv: Game.rounds.level(id), n: C.zones[id].words[way], deal }) }); }
    const R = Game.rounds, all = C.zones[id].words[way], n = Math.ceil(all / 2), lv = R.level(id), old = Game.save.data.at[key],
      [th, en] = ['th', 'en'].map((l) => (old && R.last(key + '@' + l)) || R.deal(key + '@' + l, window3(T.words[l], lv), n)), flip = th[0].length % 2;
    const words = Array.from({ length: all }, (_, i) => ((i + flip) % 2 ? th : en)[Math.floor(i / 2)]), word = T.play[id];
    return Game.typing.run({ id, sid, z, def: base, way, first, key, words, skin: K[way], per: way === 'order' ? 3 : 1, can: word.can, mix: true,
      coach: way === 'main' && first ? C.typing.coach : 0, bare: way === 'main' && lv === 2, goal: (st) => (way === 'order' ? word.order : way === 'memo' ?
        (st.phase === 'play'
        ? word.memo : T.watch) : st.locked() ? word.which : word.goal(SIGN[st.w.lang], st.w.w)) });
  };
})();
