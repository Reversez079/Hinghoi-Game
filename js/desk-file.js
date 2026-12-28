// Notepad ที่บันทึกไฟล์ได้จริงในจอคอมจำลอง (s6z6): เมนูไฟล์ หน้าต่างบันทึกเป็น และถามก่อนปิดเมื่อยังไม่บันทึก
// ใช้เมื่อ Desk.open({ files: true })  Desk.docs[ชื่อไฟล์] = ข้อความในไฟล์ บันทึกแล้วไอคอนขึ้นบนจอ
// แจ้งด่านทาง Desk.on: { do: 'file', act: 'menu' | 'dialog' }, { do: 'saved', id: ชื่อ, text }, { do: 'badname' }, { do: 'ask' }
// id ที่คำใบ้และบอตใช้: paper m:file m:save m:saveas d:name d:ok d:no q:yes q:drop q:no
(function () {
  const Game = window.Game, T = Game.text.desk, V = T.save, I = window.Art.deskIcons, Desk = Game.desktop, plain = Desk.apps.note;
  Desk.docs = {}; Desk.must = ''; // must = ชื่อไฟล์ที่งานนี้ต้องการ ตั้งไม่ตรงยังบันทึกไม่ได้และบอกเหตุผล
  const el = (p, tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html;
    return p.appendChild(e); },
    tell = (what, more) => Desk.on && Desk.on({ do: what, art: 'note', ...more }), btn = (p, id, html, fn, cls) => { const b = el(p, 'button', cls, html);
      b.dataset.id = id; b.onclick = fn; return b; };
  // หน้าต่างถามอยู่กลาง Notepad ระหว่างนั้นกดอย่างอื่นใน Notepad ไม่ได้
  const modal = (w, cls) => { const back = el(w, 'div', 'shade'), d = el(back, 'div', 'dlg ' + cls); return [back, d]; };
  const later = (w, name) => { w.file = name; w.kept = w.querySelector('textarea').value; w.querySelector('.wtab span').textContent = name;
    w.dataset.dir = name; };
  const dirty = (w) => { const t = w.querySelector('textarea'); return t && t.value !== (w.kept || ''); };
  function write(w, name, then) {
    const t = w.querySelector('textarea').value, had = name in Desk.docs; Desk.docs[name] = t; later(w, name);
    if (!had) Desk.icon('note', name, Desk.opt.icons.length + Object.keys(Desk.docs).length - 1, name); tell('saved', { id: name, text: t }); if (then) then();
  }
  // ชื่อนี้ใช้ไม่ได้เพราะอะไร '' = ใช้ได้  was = ชื่อเดิมของไฟล์นี้
  const wrong = (v, was) => (!v ? V.empty : /[\\/:*?"<>|]/.test(v) ? V.bad : v in Desk.docs && v !== was ? V.twin : !Desk.must || v === Desk.must ? ''
    : V[Desk.must.startsWith(v) ? 'part' : 'other'](Desk.must));
  // บันทึกเป็น: ช่องชื่อไฟล์ว่างไว้ให้เด็กตั้งเอง ชื่อที่ Windows ไม่ให้ใช้ บอกเหตุผลในหน้าต่างเลย
  function saveAs(w, then) {
    const [back, d] = modal(w, 'save'); el(d, 'b', '', V.title); el(d, 'div', 'where', `${I.pc}${T.name.pc}  ›  ${V.where}`);
    const row = el(d, 'label', '', V.name), n = el(row, 'input'), why = el(d, 'div', 'why'), foot = el(d, 'footer'); n.dataset.id = 'd:name'; n.maxLength = 20;
    n.spellcheck = false; n.value = w.file || '';
    const no = (t) => { why.textContent = t; n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); n.focus(); tell('badname'); };
    const ok = () => { const v = n.value.trim(), why = wrong(v, w.file); if (why) { no(why); return; } back.remove(); write(w, v, then); };
    btn(foot, 'd:ok', V.ok, ok, 'main'); btn(foot, 'd:no', V.no, () => { back.remove(); w.querySelector('textarea').focus(); });
    n.oninput = () => { why.textContent = ''; tell('naming', { text: n.value }); }; n.onkeydown = (e) => { if (e.key === 'Enter') ok(); };
    n.focus({ preventScroll: true }); tell('file', { act: 'dialog' });
  }
  // เปลี่ยนชื่อบนไอคอนแบบ Windows: คลิกขวา เลือกเปลี่ยนชื่อ พิมพ์ แล้ว Enter  Esc หรือคลิกที่อื่น = ใช้ชื่อเดิม
  // Desk.why = เหตุผลที่ชื่อนี้ใช้ไม่ได้ ป้ายล่างจอของด่านเอาไปขึ้น
  Desk.rename = (b) => { Desk.why = ''; const was = b.dataset.id, text = [...b.childNodes].pop(), n = document.createElement('input'), back = () => {
    n.onblur = null; n.replaceWith(text); };
    n.className = 'rename'; n.dataset.id = 'rename'; n.value = was; n.maxLength = 20; n.spellcheck = false; text.replaceWith(n);
      n.focus({ preventScroll: true }); n.select();
    ['pointerdown', 'click', 'dblclick'].forEach((k) => n.addEventListener(k, (e) => e.stopPropagation())); n.oninput = () => { Desk.why = '';
      tell('naming', { text: n.value }); };
    n.onblur = () => { back(); tell('naming', { text: '' }); }; n.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Escape') { n.blur(); return;
      } if (e.key !== 'Enter') return;
      e.preventDefault(); const v = n.value.trim(), why = wrong(v, was); if (why) { Desk.why = why; n.classList.remove('shake');
        void n.offsetWidth; n.classList.add('shake'); tell('badname'); return; }
      const at = [b.style.left, b.style.top]; back(); b.remove(); Desk.docs[v] = Desk.docs[was]; if (v !== was) delete Desk.docs[was];
      const x = Desk.icon('note', v, 0, v); [x.style.left, x.style.top] = at; tell('renamed', { id: v, was }); };
    tell('file', { id: was, act: 'name' }); };
  const save = (w, then) => (w.file ? write(w, w.file, then) : saveAs(w, then));
  // ปิดก่อนบันทึก โปรแกรมถามแบบเครื่องจริง คืน true = ยังไม่ปิด
  const ask = (w) => { if (w.querySelector('.shade') || !dirty(w)) return !!w.querySelector('.shade'); const [back, d] = modal(w, 'quiz');
    el(d, 'b', '', T.noteApp); el(d, 'p', '', V.ask(w.file || T.blank)); const foot = el(d, 'footer'), off = (fn) => () => { back.remove(); if (fn) fn(); };
    btn(foot, 'q:yes', V.save, off(() => save(w, w.done)), 'main'); btn(foot, 'q:drop', V.drop, off(w.done)); btn(foot, 'q:no', V.no, off()); tell('ask');
      return true; };
  Desk.apps.note = (w, name) => {
    if (!Desk.opt.files) { plain(w, name); return; }
    w.querySelectorAll('.drop, .shade').forEach((e) => e.remove()); plain(w, name); w.classList.add('files-on'); const t = w.querySelector('textarea'),
      menu = w.querySelector('.wmenu'), first = menu.firstChild, drop = el(w, 'div', 'ctx drop'); drop.hidden = true; w.ask = () => ask(w);
    w.file = null; w.kept = ''; t.dataset.id = 'paper'; t.value = Desk.docs[name] || ''; if (name in Desk.docs) later(w, name);
      else w.querySelector('.wtab span').textContent = T.blank;
    const file = document.createElement('button'); file.textContent = first.textContent; file.dataset.id = 'm:file'; first.replaceWith(file);
    file.onclick = () => { drop.hidden = !drop.hidden; if (!drop.hidden) tell('file', { act: 'menu' }); };
    [['save', () => save(w)], ['saveas', () => saveAs(w)]].forEach(([k, fn]) => btn(drop, 'm:' + k, V[k] + (k === 'save' ? '<kbd>Ctrl+S</kbd>' : ''), () => {
      drop.hidden = true; fn(); }));
    t.addEventListener('pointerdown', () => { drop.hidden = true; });
    w.onkeydown = (e) => { if (e.ctrlKey && e.code === 'KeyS') { e.preventDefault(); if (!w.querySelector('.shade')) save(w); } };
  };
})();
