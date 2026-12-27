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

  Game.stage.add('s6', {
    set: 's6',
    zones: {
      z1: zone({ layout: S.boxing, each: true, look: (c) => { at(c, -26, 88, 0.62, D.easel); at(c, -26, -8, 0.95, D.catDraw); at(c, 58, 58, 0.7, D.saveBtn);
        } }),
      z2: zone({ layout: S.storm, each: true, look: (c) => { box(c, T.store.star, T.store.star, 'glow', -46, 34, 0.72); box(c, '', T.store.star, 'ghost', 56,
        34, 0.72);
        S.cloud(c, { t: 0 }, 0, -64, true); } }),
      z3: zone({ layout: S.sort, look: (c) => { S.folder(c, Object.keys(T.store.kinds)[0], -14, -14, 0.92); box(c, 'แมว', 'แมว', 'open', 52, 62, 0.62); } }),
      z4: zone({ layout: S.walk, each: true, look: (c) => { S.folder(c, 'สวน', -38, -52, 0.6, { on: true }); S.folder(c, 'บ่อน้ำ', 14, 8, 0.6, { on: true });
        box(c, 'ปลา', 'ปลา', 'open', 62, 70, 0.5); } }),
      z5: zone({ layout: S.clone, icon: (c, on) => { c.scale(0.9, 0.9); D.bloom(on, 1)(c); }, look: (c) => { S.flower(c, 1, -48, 0, 0.9); S.flower(c, 1, 48,
        0, 0.9);
        Game.duo.cap(c, 'KeyC', -48, 92, 0); Game.duo.cap(c, 'KeyV', 48, 92, 0); } }),
      z6: { ways: { main: {} }, keep: true, props: [], desk: { files: true, icons: ['pc', 'bin', 'folder'], pins: ['explorer', 'web', 'note', 'paint'],
        place: Game.config.zones.s6z6.place }, tasks: files, look: (c) => { at(c, 0, -20, 1.5, D.saveBtn); box(c, 'แมว', 'แมว', 'glow', 0, 66, 0.7); },
      cast: (c, A, s) => { cast(c, A, s); if (s.fin) window.Art.board.putSign(c, 960, 440, 'up', V.tip, 'key'); } }
    }
  });
})();
