// ด่าน 6 โรงเก็บของ: ใส่กล่อง พายุมา จัดเข้าแฟ้ม ที่อยู่กล่อง แท่นโคลน จอจริง
// ท่าอยู่ js/store.js กติกาแต่ละโซนอยู่ js/store-box.js js/store-file.js js/store-clone.js  โปรแกรมบันทึกของจอจริงอยู่ js/desk-file.js
(function () {
  const Game = window.Game, D = window.Art.paperProps, S = Game.store, T = Game.text;
  const main = { plan: S.plan, bare: true, kinds: 1, look: () => 0 };
  const at = (c, x, y, s, fn) => { c.save(); c.translate(x, y); c.scale(s, s); fn(c); c.restore(); };
  const box = (c, name, word, mode, x, y, s) => at(c, x, y, s, (d) => { S.box(d, name, word, mode, 0, 0, 1); });
  // ตุ้ยยืนขวา วับยืนซ้าย (สองคน duo.js วาดวับให้)
  const cast = (c, A, s) => { S.friend(c, s, 1030); if (!s.duo) A.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', 104, 262, 1.16, s.hop(1)); };
  const icon = (c, on) => { c.scale(0.62, 0.62); D.fbox('', null, on ? 'glow' : '')(c); };
  const zone = (o) => ({ act: 'store', duo: 'store', ways: { main }, keep: true, props: [], icon, cast, ...o });

  // z6 จอจริง: สองรอบ รอบละ 4 ขั้น พิมพ์ บันทึก ปิด แล้วเปิดกลับมาหลังไฟดับ  รอบแรกชี้ให้ทุกขั้น รอบสองไม่มีคำใบ้จนกว่าจะติด
  const Desk = Game.desktop, V = T.desk.save;
  // kept = ชื่อที่เด็กตั้งจริง
  const files = (n, rnd, desk, again, set) => { const one = set % 6, jobs = [V.jobs[one], V.jobs[(one + 1 + Math.floor(set / 6)) % 6]],
    kept = jobs.map((j) => j[1]); Desk.docs = {};
    const win = () => Desk.pc && Desk.pc.querySelector('.win[data-app=note]'), q = (s) => { const w = win(); return w && w.querySelector(s); },
      text = () => { const t = q('textarea'); return t ? t.value.trim() : ''; }, menu = () => { const d = q('.drop'); return d && !d.hidden; },
      put = (w, k) => { w.querySelector('textarea').value = jobs[k][0]; }, keep = (k) => { const name = kept[k]; if (name in Desk.docs) return;
        Desk.docs[name] = jobs[k][0]; Desk.icon('note', name, Desk.opt.icons.length + Object.keys(Desk.docs).length - 1, name); };
    // แก้ข้อความแล้วกดปิด โปรแกรมถามอยู่
    const quiz = () => (q('.quiz') ? 'q:yes' : null), write = (k) => (!win() ? 'note' : win().classList.contains('min') ? 'note' : quiz() || 'paper');
    const saving = () => { const d = q('.dlg.save');
      return quiz() || (d ? (d.querySelector('input').value.trim() ? 'd:ok' : 'd:name') : menu() ? 'm:save' : 'm:file'); };
    return Array.from({ length: n }, (_, i) => { const k = Math.floor(i / 4), step = i % 4, [word] = jobs[k], full = (s) => s.includes(word)
      || [...s].length >= [...word].length + 3; const old = () => { for (let j = 0; j < k; j++) keep(j); }, t = [
      { ask: () => V.type(word), now: () => write(k),
        ok: (e) => (e.do === 'type' ? (full(e.text) ? true : null) : e.do === 'open' && e.art !== 'note' ? false : null),
        begin: old },
      { ask: () => (text() ? V.keep(jobs[k][1]) : V.type(word)), now: () => (text() ? saving() : write(k)), ok: (e) => { if (e.do === 'saved') {
        kept[k] = e.id; return true; } return e.do === 'close' || e.do === 'badname' ? false : null; }, begin: () => { old();
          if (!win()) put(Desk.run('note'), k); } },
      { ask: () => V.shut, now: () => quiz() || (win() ? 'x:note' : null), ok: (e) => (e.do === 'close' ? true : null),
        begin: () => { old(); keep(k); if (!win()) Desk.run('note', kept[k]); } },
      Desk.neat({ ask: () => V.again(kept[k]), now: () => kept[k], how: () => 'double', ok: (e) => (e.do === 'open' ? e.id === kept[k] : null),
        begin: () => { old(); keep(k); const d = document.createElement('div'); d.className = 'dark-out'; Desk.pc.append(d); } })][step];
    const now = t.now, how = t.how || (() => 'left'); t.pic = 'note'; t.at = word + step; if (!k) { const s = t.show;
      t.show = () => (s && s()) || (step < 3 ? now() !== 'paper' || document.activeElement !== q('textarea') : now() === kept[k]); }
    t.how = how; t.bot = () => { const id = now(), p = id && Desk.at(id); return p && [{ do: how() === 'double' ? 'dblclick' : 'click', x: p.x, y: p.y },
      ...(id === 'paper' ? [{ do: 'type', text: word }] : id === 'd:name' ? [{ do: 'type', text: jobs[k][1] }] : [])]; }; return t; }); };

  // วิธีเล่นซ้ำ กติกาอยู่ js/store-more.js js/store-more2.js  ภาพ card ขึ้นบนการ์ดแบบฝึก
  const cfg = Game.config.zones, way = (z, k, layout, card, more) => ({ ...main, duo: 'store', layout, card, each: true,
    count: [cfg['s6z' + z][k]].map((v) => (v.length || v))[0], ...more });
  const happy = (s) => (s.fin || s.clear ? 'happy' : 'awake'), alone = (c, A, s) => S.friend(c, s, 1030), none = (c, A, s) => { if (s.fin) S.friend(c, s,
    1030); };
  const guest = (c, A, s) => { const st = Game.stage.now; if (st && st.kit) A.friend(c, st.kit.who, happy(s), 190, 990, 1.14, s.hop(0)); };
  const pic = (c, w, x, y, s) => S.pic(c, w, x, y, s), cap = (c, k, x, y) => Game.duo.cap(c, k, x, y, 0), U = window.Art.board, Vw = window.Art.view;
  const paper = (c, x, y, w, h) => U.card(c, x - w / 2, y - h / 2, w, h, 'cream', 12), say = (c, t, x, y, s) => U.text(c, t, x, y, s || 26);
  const C1 = { // ภาพบนการ์ดของแต่ละวิธี
    bill: (c) => { paper(c, 0, -6, 200, 150); pic(c, 'ปลา', -46, -30, 84); pic(c, 'ดาว', 46, -30, 84); say(c, 'ปลาดาว', 0, 50, 34); },
    guess: (c) => { box(c, 'ยิ้มแฉ่ง', null, 'open', 0, 34, 0.86); pic(c, 'แมว', 0, -78, 82); say(c, '?', 64, -58, 54); },
    drift: (c) => { box(c, 'รถ', 'รถ', 'glow', -58, 42, 0.68); box(c, 'บ้าน', 'บ้าน', 'open', 58, 42, 0.68); S.cloud(c, { t: 0 }, -46, -66, true); },
    recall: (c) => [['ปลา', -58, -52], ['ว่าว', 58, -52], ['ไก่', -58, 56], ['เรือ', 58, 56]].forEach(([w, x, y], i) => box(c, w, w, i % 3 ? 'glow' : 'open',
      x, y, 0.6)),
    serve: (c) => { at(c, -48, 72, 0.74, (d) => d.drawImage(window.Art.friend('chick', 'happy').img, -110, -190, 220, 220)); box(c, 'แมวส้ม', null, 'open',
      52, 34, 0.7); },
    stash: (c) => { S.folder(c, T.store.homes[0][0], -50, 32, 0.6); S.folder(c, T.store.homes[0][1], 62, 32, 0.6); pic(c, 'ว่าว', 0, -62, 80); say(c, '?', 58,
      -46, 50); },
    grope: (c) => { c.fillStyle = 'rgba(24,14,60,.86)'; Vw.box2(-124, -98, 248, 200, 18)(c); c.fill(); const g = c.createRadialGradient(0, 4, 10, 0, 4, 96);
      g.addColorStop(0, 'rgba(255,240,180,.95)'); g.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = g; c.fillRect(-120, -94, 240, 192); S.folder(c,
        'สวน', 0, 6, 0.8); },
    hide: (c) => { S.folder(c, 'สวน', -52, -34, 0.6, { on: true }); S.folder(c, 'ลานดิน', 44, -4, 0.6, { on: true }); box(c, 'ไข่', 'ไข่', 'open', 44, 70,
      0.44); },
    tiles: (c) => { for (let i = 0; i < 9; i++) if (i !== 8) S.tileArt(c, -90 + (i % 3) * 61, -92 + Math.floor(i / 3) * 61, 58,
      3 - (i % 2 ? 1 : 0) - (Math.floor(i / 3) % 2) * 2); },
    garden: (c) => { Vw.piece(c, Vw.disc(0, 50, 116, 40), '#6fbf5e', 5); pic(c, 'ต้นไม้', -62, 4, 92); pic(c, 'ต้นไม้', 66, 4, 92); pic(c, 'บ้าน', 0, 16, 84);
      } };
  const TILE = (c, on) => { S.tileArt(c, -32, -32, 64, on ? 3 : 0); };

  Game.stage.add('s6', {
    set: 's6',
    zones: {
      z1: zone({ layout: S.boxing, each: true, ways: { main, order: way(1, 'order', S.billing, C1.bill), make: way(1, 'make', S.making, C1.guess) },
        look: (c) => { at(c, -26, 88, 0.62, D.easel); at(c, -26, -8, 0.95, D.catDraw); at(c, 58, 58, 0.7, D.saveBtn); } }),
      z2: zone({ layout: S.storm, each: true, ways: { main, move: way(2, 'move', S.drift, C1.drift, { cast: alone }), memo: way(2, 'memo', S.recall, C1.recall,
        { cast: alone }) }, look: (c) => { box(c, T.store.star, T.store.star, 'glow', -46, 34, 0.72); box(c, '', T.store.star, 'ghost', 56, 34, 0.72);
        S.cloud(c, { t: 0 }, 0, -64, true); } }),
      z3: zone({ layout: S.sort, ways: { main, order: way(3, 'order', S.serve, C1.serve, { cast: guest, clear: 1.3 }), memo: way(3, 'memo', S.stash, C1.stash,
        { each: false }) }, look: (c) => { S.folder(c, Object.keys(T.store.kinds)[0], -14, -14, 0.92); box(c, 'แมว', 'แมว', 'open', 52, 62, 0.62); } }),
      z4: zone({ layout: S.walk, each: true, ways: { main, dark: way(4, 'dark', S.grope, C1.grope, { cast: none }), make: way(4, 'make', S.hide, C1.hide) },
        look: (c) => { S.folder(c, 'สวน', -38, -52, 0.6, { on: true }); S.folder(c, 'บ่อน้ำ', 14, 8, 0.6, { on: true }); box(c, 'ปลา', 'ปลา', 'open', 62, 70,
          0.5); } }),
      z5: zone({ layout: S.clone, icon: (c, on) => { c.scale(0.9, 0.9); D.bloom(on, 1)(c); }, ways: { main, pic: way(5, 'pic', S.tiles, C1.tiles, { each: false,
        icon: TILE, cast: alone }), make: way(5, 'make', S.garden, C1.garden, { count: 1, tally: false }) }, look: (c) => { S.flower(c, 1, -48, 0, 0.9);
          S.flower(c, 1, 48,
        0, 0.9); cap(c, 'KeyC', -48, 92); cap(c, 'KeyV', 48, 92); } }),
      z6: { ways: { main: {} }, keep: true, props: [], desk: { files: true, icons: ['pc', 'bin', 'folder'], pins: ['explorer', 'web', 'note', 'paint'],
        place: Game.config.zones.s6z6.place }, tasks: files,  cast: (c, A, s) => { cast(c, A, s); if (s.fin) window.Art.board.putSign(c, 960, 440, 'up',
          V.tip, 'key'); } }
    }
  });
})();
