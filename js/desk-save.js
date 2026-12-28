// งานของจอจริงด่าน 6 (s6z6): พิมพ์ บันทึก ปิด เปิดกลับมา เปลี่ยนชื่อ  โปรแกรมบันทึกอยู่ js/desk-file.js
(function () {
  const Game = window.Game, Desk = Game.desktop, V = Game.text.desk.save;
  Desk.saving = (n, rnd, desk, again, set) => {
    // kept = ชื่อไฟล์ของแต่ละรอบตอนนี้
    const one = set % 6, jobs = [V.jobs[one], V.jobs[(one + 1 + Math.floor(set / 6)) % 6]], kept = jobs.map((j) => j[1]); Desk.docs = {}; Desk.must = '';
    const win = () => Desk.pc && Desk.pc.querySelector('.win[data-app=note]'), q = (s) => { const w = win(); return w && w.querySelector(s); },
      text = () => { const t = q('textarea'); return t ? t.value.trim() : ''; }, menu = () => { const d = q('.drop'); return d && !d.hidden; },
      put = (w, k) => { w.querySelector('textarea').value = jobs[k][0]; }, keep = (k) => { const name = kept[k]; if (name in Desk.docs) return;
        Desk.docs[name] = jobs[k][0]; Desk.icon('note', name, Desk.opt.icons.length + Object.keys(Desk.docs).length - 1, name); };
    // แก้ข้อความแล้วกดปิด โปรแกรมถามอยู่
    const quiz = () => (q('.quiz') ? 'q:yes' : null), write = () => (!win() ? 'note' : win().classList.contains('min') ? 'note' : quiz() || 'paper');
    const named = () => { const e = q('.dlg.save input'); return e ? e.value.trim() : ''; }, box = () => Desk.pc && Desk.pc.querySelector('.rename'),
      ctx = () => Desk.pc && Desk.pc.querySelector('.ctx:not([hidden]) [data-act=name]');
    const wrong = (have, want) => (have && !want.startsWith(have) ? V.wrong : '');
    return Array.from({ length: n }, (_, i) => { const k = i < 5 ? 0 : 1, step = k ? i - 5 : i, [word, name, next] = jobs[k];
      const saving = () => { const d = q('.dlg.save'); return quiz() || (d ? (named() === name ? 'd:ok' : 'd:name') : menu() ? 'm:save' : 'm:file'); };
      const old = (must) => { Desk.must = must || ''; if (k) { kept[0] = jobs[0][2]; keep(0); } }, typing = { part: () => [text(), word],
        note: () => wrong(text(), word) };
      const t = [
        // ต้องพิมพ์ตรงทุกตัว
        { ...typing, ask: () => V.type(word), now: write, ok: (e) => (e.do === 'type' ? (e.text.trim() === word ? true : null) : e.do === 'open' &&
          e.art !== 'note' ? false
          : null), begin: () => old(name) },
        // ชื่อต้องตรง และกดบันทึกแล้ว
        { ask: () => (text() === word ? V.keep(name) : V.type(word)), now: () => (text() === word ? saving() : write()),
          part: () => (text() === word ? [named(), name] : typing.part()), note: () => (text() === word ? wrong(named(), name) : typing.note()),
          ok: (e) => (e.do === 'saved' ? (e.id === name && e.text.trim() === word ? true : null) : e.do === 'close' || e.do === 'badname' ? false : null),
          begin: () => { old(name); if (!win()) put(Desk.run('note'), k); } },
        { ask: () => V.shut, now: () => quiz() || (win() ? 'x:note' : null), ok: (e) => (e.do === 'close' ? true : null),
          begin: () => { old(name); keep(k); if (!win()) Desk.run('note', name); } },
        Desk.neat({ ask: () => V.again(name), now: () => name, how: () => 'double', ok: (e) => (e.do === 'open' ? e.id === name : null),
          begin: () => { old(name); keep(k); const d = document.createElement('div'); d.className = 'dark-out'; Desk.pc.append(d); } }),
        // แบบ Windows: คลิกขวา เลือกเปลี่ยนชื่อ พิมพ์ แล้ว Enter
        { ask: () => V.rename(name, next), now: () => (box() ? null : ctx() ? 'menu:name' : name), how: () => (ctx() ? 'left' : 'right'),
          part: () => [box() && box().value !== name ? box().value.trim() : '', next],
          note: () => (box() ? Desk.why || wrong(box().value === name ? '' : box().value.trim(), next) || V.renames[2] : V.renames[ctx() ? 1 : 0]),
          ok: (e) => (e.do === 'renamed' ? e.id === next : e.do === 'file' ? (e.act === 'name' ? 'step' : false) : /^(open|badname)$/.test(
            e.do) ? false : null),
          begin: () => { old(next); keep(0); const st = Game.stage.now; if (st) st.wants = 'rename1'; }, show: () => true }][step];
      const now = t.now, how = t.how || (() => 'left'), show = t.show; t.pic = 'note'; t.at = word + step;
      if (!k) t.show = () => (show && show()) || (step < 3 ? now() !== 'paper' || document.activeElement !== q('textarea') : step === 3 && now() === name);
      t.how = how; t.bot = () => { if (box()) return [{ do: 'type', text: next }, { do: 'key', key: 'Enter' }]; const id = now(), p = id && Desk.at(id);
        return p && [{ do: { double: 'dblclick', right: 'right' }[how()] || 'click', x: p.x, y: p.y }, ...(id === 'paper' ? [{ do: 'type', text: word }]
          : id === 'd:name' ? [{ do: 'type', text: name }] : [])]; };
      return t; }); };
})();
