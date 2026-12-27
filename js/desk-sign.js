// โปรแกรม "ทำป้าย" ในจอคอมจำลอง (ด่าน 9): ช่องพิมพ์บนป้าย จุดสี รูปในแถบซ้ายลากมาวาง และปุ่มบันทึก  ป้ายที่เปิดอยู่คือ Game.sign.now
// แจ้งด่านทาง Desk.on: { do: 'sign', act: 'text' | 'field' พิมพ์ช่องเสร็จ | 'hue' | 'pal' | 'put' วางรูป | 'dialog' | 'saved' | 'no' เครื่องเตือน, id }
// id ที่คำใบ้และบอตใช้: f:ชื่อช่อง c:0-3 t:คำของรูป (แนะนำเพื่อน = ชื่อตัวละคร) board save d:name d:ok d:no q:yes q:drop q:no
(function () {
  const Game = window.Game, Art = window.Art, Desk = Game.desktop, S = Game.sign, D = Game.text.desk, T = Game.text.sign, U = Art.board, I = Art.deskIcons,
    In = Game.input,
    LH = 1.5, PAD = 26; // LH = ความสูงบรรทัด PAD = ที่ว่างรอบรูปที่ลาก
  const el = (p, tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text;
    return p.appendChild(e); };
  const btn = (p, id, text, fn, cls) => { const b = el(p, 'button', cls, text); b.dataset.id = id; b.onclick = fn; return b; };
  const tell = (act, id) => Desk.on && Desk.on({ do: 'sign', act, id });
  const pic = (w, px, face) => { const [v, c] = Art.paper.canvas(px * 2, px * 2); c.scale(2, 2); if (face) U.face(c, w, px / 2, px / 2 - 2, px);
    else S.pic(c, w, px / 2,
    px / 2, px - 10); v.style.width = v.style.height = px + 'px'; return v; };
  // ฟอนต์วางเส้นฐานตรงไหนของช่อง ใช้ให้ตัวที่พิมพ์ตรงกับคำที่วาดบนป้าย
  const rise = (size) => { const c = Art.paper.canvas(4, 4)[1]; c.font = `700 ${size}px ${U.FONT}`; const m = c.measureText('ก'), a = m.fontBoundingBoxAscent,
    d = m.fontBoundingBoxDescent; return (size * LH - a - d) / 2 + a; };

  function modal(w, cls) { const back = el(w, 'div', 'shade'); return [back, el(back, 'div', 'dlg ' + cls)]; }
  function named(w) { w.querySelector('.wtab span').textContent = S.now.file || T.fresh; w.dataset.dir = S.now.file || D.name.sign; }
  // บันทึกเป็น: เด็กตั้งชื่อเอง ชื่อที่ Windows ไม่ให้ใช้บอกเหตุผลในหน้าต่าง
  function save(w, then) {
    const s = S.now, where = Desk.files[T.where] || (Desk.files[T.where] = []), write = (v) => { const old = where.find((e) => e[1] === s.file);
      if (old) old[1] = v; else where.push(['sign', v]); S.keep(s, v); named(w); w.note(T.say.saved); tell('saved', v); if (then) then(); };
    if (s.file) { write(s.file); return; } const [back, d] = modal(w, 'save'), V = D.save; el(d, 'b', '', V.title);
    el(d, 'div', 'where').innerHTML = `${I.folder}${D.name.pc}  ›  ${T.where}`; const row = el(d, 'label', '', V.name), n = el(row, 'input'), why = el(d,
      'div', 'why'),
      foot = el(d, 'footer'); n.dataset.id = 'd:name'; n.maxLength = 20; n.spellcheck = false; n.autocomplete = 'off';
    const no = (t) => { why.textContent = t; n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); n.focus(); tell('no', 'name'); };
    const ok = () => { const v = n.value.trim(); if (!v) { no(V.empty); return; } if (/[\\/:*?"<>|]/.test(v)) { no(V.bad); return; }
      if (where.some((e) => e[1] === v)) { no(V.twin); return; } back.remove(); write(v); };
    btn(foot, 'd:ok', V.ok, ok, 'main'); btn(foot, 'd:no', V.no, () => back.remove()); n.oninput = () => { why.textContent = ''; tell('text', 'name'); };
    n.onkeydown = (e) => { if (e.key === 'Enter') ok(); }; n.focus({ preventScroll: true }); tell('dialog');
  }
  // ปิดก่อนบันทึก: ป้ายไม่หาย ไม่บันทึกแล้วเปิดใหม่ก็ยังเห็นป้ายเดิม
  function ask(w) { if (w.querySelector('.shade')) return true; if (!S.now.dirty || !w.asks) return false; const [back, d] = modal(w, 'quiz'), V = D.save;
    el(d, 'b', '', D.name.sign); el(d, 'p', '', V.ask(S.now.file || T.fresh)); const foot = el(d, 'footer'), off = (fn) => () => { back.remove();
      if (fn) fn(); };
    btn(foot, 'q:yes', V.save, off(() => save(w, w.done)), 'main'); btn(foot, 'q:drop', V.drop, off(w.done)); btn(foot, 'q:no', V.no, off()); return true; }

  // ลากรูป: ภาพจางตามตัวชี้ ปล่อยบนป้าย = วาง ปล่อยนอกป้าย = เอาออก  at = รูปที่วางอยู่แล้ว
  function carry(w, b, name, at) {
    const pc = Desk.pc; let from = null, ghost = null, r = null; const spot = (e) => { const g = pc.getBoundingClientRect(), k = 1280 / g.width;
      return [(e.clientX - g.left) * k, (e.clientY - g.top) * k]; };
    const clear = () => { if (ghost) ghost.remove(); from = ghost = null; };
    b.onpointerdown = (e) => { if (e.button) return; e.preventDefault(); b.setPointerCapture(e.pointerId); from = spot(e); w.note(''); };
    b.onpointermove = (e) => { if (!from) return; const [x, y] = spot(e); if (!ghost) { if (Math.hypot(x - from[0], y - from[1]) < 8) return;
      ghost = el(pc, 'div', 'carry'); ghost.append(pic(name, S.PIC)); if (at) b.style.opacity = 0; }
      ghost.style.left = x - S.PIC / 2 + 'px'; ghost.style.top = y - S.PIC / 2 + 'px'; };
    b.onpointercancel = () => { clear(); b.style.opacity = ''; };
    b.onpointerup = (e) => { if (!from) return; const hit = ghost && spot(e); clear(); if (!hit) { if (!at) { w.note(T.say.drag); tell('no', name); } return; }
      r = w.querySelector('.board').getBoundingClientRect(); const g = pc.getBoundingClientRect(), k = 1280 / g.width, x = hit[0] - (r.left - g.left) * k,
        y = hit[1] - (r.top - g.top) * k, on = x > 0 && y > 0 && x < S.W && y < S.H, s = S.now;
      if (at) s.pics = s.pics.filter((p) => p !== at); if (on && s.pics.length > 5) { w.note(T.say.full); paint(w); return; }
      if (on) s.pics.push({ w: name, x: Math.round(Math.max(PAD, Math.min(S.W - PAD, x))), y: Math.round(Math.max(PAD, Math.min(S.H - PAD, y))) });
      s.dirty = true; paint(w); if (on && !at) tell('put', name); };
  }
  function paint(w) { // วาดพื้นป้ายและรูปที่วางใหม่ ช่องพิมพ์คงเดิม
    const s = S.now, v = w.querySelector('.board canvas.ground'), c = v.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, v.width, v.height);
    c.scale(1.5, 1.5); S.base(c, s); w.querySelectorAll('.stuck').forEach((e) => e.remove()); s.pics.forEach((p) => { const b = el(w.querySelector('.board'),
      'button',
      'stuck'); b.append(pic(p.w, S.PIC)); b.setAttribute('aria-label', p.w); b.style.left = p.x - S.PIC / 2 + 'px'; b.style.top = p.y - S.PIC / 2 + 'px';
    carry(w, b, p.w, p); });
  }
  function field(w, board, e) {
    const s = S.now, n = el(board, 'input'), size = () => { const px = S.fit(n.value || e.hold, e.w, e.size); Object.assign(n.style, { fontSize: px + 'px',
      height: px * LH + 'px', lineHeight: LH, top: e.y - rise(px) + 'px', color: S.col(s, e) }); };
    n.dataset.id = 'f:' + e.id; n.value = s.v[e.id] || ''; n.placeholder = e.hold; n.setAttribute('aria-label', e.hold); n.maxLength = e.max;
      n.spellcheck = false;
    n.autocomplete = 'off'; n.inputMode = e.lang === 'num' ? 'numeric' : 'text'; n.style.left = e.x + 'px'; n.style.width = e.w + 'px'; size(); n.ink = size;
    const mark = () => n.classList.toggle('done', S.done(s, e.id)), good = () => { const why = S.why(e, n.value); if (why) return why;
      n.classList.remove('bad');
      const was = s.ok[e.id]; s.ok[e.id] = true; mark(); if (!was) tell('field', e.id); return ''; };
    const no = (why) => { w.note(T.say[why]); n.classList.add('bad'); tell('no', e.id); };
    n.onfocus = () => { w.at = e; w.hues(); };
    n.oninput = () => { if (e.lang === 'num') { const had = n.value; n.value = had.replace(/\D/g, ''); w.note(had === n.value ? '' : T.say.pad); }
      else w.note('');
      s.v[e.id] = n.value; s.dirty = true; n.typed = performance.now(); size(); const why = S.why(e, n.value); n.classList.remove('bad'); tell('text', e.id);
      if (e.word && !why) { good(); return; } mark(); if (why === 'toThai' || why === 'toEn' || why === 'caps' || (why === 'look'
        && (n.value.length >= e.word.length
        || !e.word.startsWith(n.value)))) no(why);
      else if (e.lang === 'th' && In.caps) w.note(T.say.capsOn); };
    n.onkeydown = (k) => { if (/^Numpad\d$/.test(k.code) && !/^\d$/.test(k.key)) { w.note(T.say.lock); k.preventDefault(); }
      if (!/Enter$/.test(k.code) && k.key !== 'Enter') return; const why = good(); if (why) { no(why); return; }
      const next = !Game.players.two() && [...board.querySelectorAll('input')].find((i) => !S.done(s, i.dataset.id.slice(2))); if (next) next.focus();
        else n.blur(); };
    n.onblur = () => { if (n.value.trim() && document.hasFocus()) good(); }; mark();
  }

  Desk.apps.sign = (w, name) => {
    if (name && S.files[name]) S.now = S.files[name]; const s = S.now || (S.now = S.blank('main', S.dealt(Math.random)));
    w.querySelectorAll('.stop, .sbody, .shade, .empty').forEach((e) => e.remove()); w.classList.add('signer'); w.at = null; named(w); w.ask = () => ask(w);
    w.asks = !!(Desk.opt.sign && Desk.opt.sign.save);
    const top = el(w, 'div', 'stop'), dots = el(top, 'div', 'dots', T.hue), note = el(top, 'p'), body = el(w, 'div', 'sbody'), tray = el(body, 'div', 'tray9'),
      board = el(body, 'div', 'board'), v = el(board, 'canvas', 'ground'); note.setAttribute('role', 'status'); w.note = (t) => { note.textContent = t || ''; };
    w.hues = () => dots.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', !!w.at && S.col(s, w.at) === S.HUES[i]));
    S.HUES.forEach((k, i) => { const b = btn(dots, 'c:' + i, '', () => { if (!w.at) { w.note(T.say.field); return; } s.hue[w.at.id] = i; s.dirty = true;
      board.querySelectorAll('input').forEach((n) => n.ink()); w.hues(); tell('hue', w.at.id); }); b.style.setProperty('--c', k);
        b.setAttribute('aria-label', `${T.hue} ${i + 1}`);
    b.onpointerdown = (e) => e.preventDefault(); }); // กดสีแล้วช่องที่พิมพ์อยู่ไม่หลุดโฟกัส
    btn(top, 'save', T.save, () => { if (!w.querySelector('.shade')) save(w); }, 'keep'); board.dataset.id = 'board'; v.width = S.W * 1.5; v.height = S.H * 1.5;
    const faces = s.kind === 'pal' && !Object.keys(s.ok).length && !(Desk.opt.sign && Desk.opt.sign.save); w.tray = (on) => { tray.textContent = '';
      tray.classList.toggle('faces', on);
      (on ? Art.FRIENDS : s.tray).forEach((k) => { const b = el(tray, 'button'); b.dataset.id = 't:' + k; b.setAttribute('aria-label', on ? T.friends[k] : k);
        b.append(pic(k, on ? 78 : 84, on)); if (!on) { carry(w, b, k); return; } b.onclick = () => { s.friend = k; s.dirty = true;
          tray.querySelectorAll('button').forEach((o) => o.classList.toggle('sel', o === b)); fields(); paint(w); tell('pal', k); }; if (s.friend === k)
          b.classList.add('sel'); }); }; w.tray(!!faces);
    const fields = () => { board.querySelectorAll('input').forEach((e) => e.remove()); if (s.kind !== 'pal' || s.friend) S.boxes(s).forEach((e) => field(w,
      board, e)); };
    fields(); paint(w); w.onkeydown = (e) => { if (e.ctrlKey && e.code === 'KeyS') { e.preventDefault(); if (!w.querySelector('.shade')) save(w); } };
  };
  // หน้าต่างของโปรแกรมที่เปิดอยู่ ย่ออยู่นับว่ายังไม่เปิด
  Desk.signer = () => { const w = Desk.pc && Desk.pc.querySelector('.win.signer'); return w && !w.classList.contains('min') ? w : null; };
  // แถบงานของสองคน ใต้หน้าต่าง rows = [ข้อความคนเมาส์, ข้อความคนแป้น] หรือ null  lamps = ไฟสองดวงของ s9z3 [เมาส์พร้อม, แป้นพร้อม]
  Desk.pair = (rows, lamps) => { const pc = Desk.pc; if (!pc) return; let b = pc.querySelector('.pair'); if (!rows) { if (b) b.remove(); return; }
    const who = Game.players.who(), X = Game.text, key = JSON.stringify([rows, who]); if (!b) b = el(pc, 'div', 'pair');
      if (b.dataset.key !== key) { b.dataset.key = key;
      b.innerHTML = [[who.mouse, X.mouse, rows[0]], [who.keys, X.keys, rows[1]]].map(([n, k, t]) => `<b>${X.duo.who(n, k)}</b><span>${t}</span>`).join('')
        + (lamps ? '<i></i><i></i>' : ''); }
    if (lamps) b.querySelectorAll('i').forEach((e, i) => e.classList.toggle('on', !!lamps[i])); };
})();
