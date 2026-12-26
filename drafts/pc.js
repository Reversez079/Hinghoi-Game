(function () {
  const Art = window.Art, pc = document.getElementById('pc'), ask = document.getElementById('ask');
  const S = (inner, box) => `<svg viewBox="0 0 ${box || '48 48'}">${inner}</svg>`;
  const ICON = {
    start: S('<path d="M23 25C10 26 3 18 5 6c12-1 19 6 18 19z" fill="#f5a524"/><path d="M25 25c13 1 20-7 18-19-12-1-19 6-18 19z" fill="#2b8de0"/>'
      + '<path d="M23 27c-9 0-14 5-13 14 9 1 14-5 13-14z" fill="#ffd23f"/><path d="M25 27c9 0 14 5 13 14-9 1-14-5-13-14z" fill="#5bc8ff"/>'),
    find: S('<circle cx="21" cy="21" r="13" fill="none" stroke="#1b1b1f" stroke-width="4"/><path d="M31 31l11 11"'
      + ' stroke="#1b1b1f" stroke-width="4" stroke-linecap="round"/>'),
    folder: S('<path d="M4 12a4 4 0 0 1 4-4h10l5 6h17a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#d98a1f"/>'
      + '<rect x="4" y="18" width="40" height="24" rx="4" fill="#ffc83d"/>'),
    explorer: S('<path d="M4 12a4 4 0 0 1 4-4h10l5 6h17a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#d98a1f"/>'
      + '<rect x="4" y="17" width="40" height="25" rx="4" fill="#ffc83d"/>'
      + '<rect x="13" y="29" width="22" height="13" rx="3" fill="#2b8de0"/>'),
    note: S('<rect x="8" y="6" width="32" height="38" rx="4" fill="#fff" stroke="#6f87b5" stroke-width="2"/>'
      + '<path d="M8 10a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v5H8z" fill="#3c8fd6"/>'
      + '<path d="M14 23h20M14 30h20M14 37h12" stroke="#6f87b5" stroke-width="2.6" stroke-linecap="round"/>'),
    web: S('<circle cx="24" cy="24" r="19" fill="#1fa58c"/><path d="M5 24h38M24 5c-13 11-13 27 0 38M24 5c13 11 13 27 0 38" fill="none"'
      + ' stroke="#fff" stroke-width="2.6"/>'),
    paint: S('<path d="M24 5C12 5 4 13 4 24s9 19 18 19c5 0 5-4 3-7s0-6 5-6h6c5 0 8-3 8-8C44 12 35 5 24 5z" fill="#f3dfc6" stroke="#a87b4f" stroke-width="2"/>'
      + '<circle cx="15" cy="17" r="4" fill="#e8596a"/><circle cx="26" cy="12" r="4" fill="#ffb52e"/><circle cx="36" cy="19" r="4" fill="#2b8de0"/>'),
    calc: S('<rect x="8" y="4" width="32" height="40" rx="5" fill="#3f4a5c"/><rect x="13" y="9" width="22" height="9" rx="2" fill="#cfe6ff"/>'
      + '<path d="M16 25h.01M24 25h.01M32 25h.01M16 32h.01M24 32h.01M32 32h.01M16 38h.01M24 38h.01M32 38h.01"'
      + ' stroke="#fff" stroke-width="5" stroke-linecap="round"/>'),
    gear: S('<path d="M24 6v36M6 24h36M11 11l26 26M37 11L11 37" stroke="#6b7488" stroke-width="7" stroke-linecap="round"/>'
      + '<circle cx="24" cy="24" r="12" fill="#6b7488"/><circle cx="24" cy="24" r="6" fill="#fff"/>'),
    photo: S('<rect x="4" y="8" width="40" height="32" rx="4" fill="#fff" stroke="#8d97ab" stroke-width="2"/>'
      + '<rect x="8" y="12" width="32" height="24" fill="#8fd3f5"/>'
      + '<circle cx="31" cy="19" r="4" fill="#ffd23f"/><path d="M8 36l11-14 8 9 5-5 8 10z" fill="#3fae6a"/>'),
    song: S('<rect x="5" y="5" width="38" height="38" rx="8" fill="#d9608f"/><path d="M19 33V15l14-3v18" fill="none" stroke="#fff" stroke-width="3.4"/>'
      + '<ellipse cx="15.5" cy="33" rx="4.5" ry="3.6" fill="#fff"/><ellipse cx="29.5" cy="30" rx="4.5" ry="3.6" fill="#fff"/>'),
    bin: S('<path d="M10 14h28l-3 27a4 4 0 0 1-4 3H17a4 4 0 0 1-4-3z" fill="#dfe8f2" stroke="#7f8ea3" stroke-width="2"/>'
      + '<path d="M19 21l1 16M29 21l-1 16M24 21v16" stroke="#7f8ea3" stroke-width="2.5"/>'
      + '<rect x="7" y="8" width="34" height="7" rx="3" fill="#b4c2d3" stroke="#7f8ea3" stroke-width="2"/>'),
    pc: S('<rect x="4" y="7" width="40" height="27" rx="3" fill="#3f4a5c"/><rect x="7" y="10" width="34" height="21" fill="#5bc8ff"/>'
      + '<path d="M20 34h8l2 7H18z" fill="#8d97ab"/><rect x="13" y="40" width="22" height="3" fill="#6b7488"/>'),
    down: S('<path d="M24 6v24M13 21l11 11 11-11M8 41h32" fill="none" stroke="#0f6cbd" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
    turn: S('<path d="M39 24a15 15 0 1 1-5-11M35 5v9h-9" fill="none" stroke="#1b1b1f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'),
    user: S('<circle cx="24" cy="24" r="21" fill="#8a9bd8"/><circle cx="24" cy="19" r="8" fill="#fff"/><path d="M10 39c3-14 25-14 28 0" fill="#fff"/>'),
    power: S('<path d="M15 13a16 16 0 1 0 18 0M24 5v18" fill="none" stroke="#1b1b1f" stroke-width="4" stroke-linecap="round"/>'),
    net: S('<path d="M4 19c12-12 28-12 40 0M11 27c8-8 18-8 26 0M18 34c4-4 8-4 12 0" fill="none"'
      + ' stroke="#1b1b1f" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="40" r="3"/>'),
    vol: S('<path d="M6 18h8l11-10v32L14 30H6z"/><path d="M32 17c4 4 4 10 0 14M38 11c7 7 7 19 0 26" fill="none"'
      + ' stroke="#1b1b1f" stroke-width="3.5" stroke-linecap="round"/>')
  };
  const APP = { explorer: 'ตัวสำรวจไฟล์', web: 'อินเทอร์เน็ต', note: 'Notepad', paint: 'ระบายสี', calc: 'เครื่องคิดเลข', photo: 'รูปภาพ', song: 'เพลง',
    gear: 'การตั้งค่า' };
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
  const add = (p, tag, cls, html) => p.appendChild(el(tag, cls, html));

  // ภารกิจ: ทำถูกแล้วขึ้นข้อต่อไป
  const TASK = [['start', 'คลิกปุ่มเริ่ม ตรงกลางแถบล่าง'], ['note', 'คลิก Notepad เพื่อเปิด'], ['type', 'พิมพ์ชื่อสัตว์ที่ชอบ'],
    ['move', 'ลากแถบบนของหน้าต่าง'], ['close', 'คลิก X มุมขวา เพื่อปิด']];
  let step = 0;
  function show() {
    ask.textContent = step < TASK.length ? TASK[step][1] : 'ใช้คอมเป็นแล้ว! ลองเล่นเองต่อได้';
    document.getElementById('pStars').replaceChildren(...TASK.map((_, i) => Art.paperUI.star(i < step, 40)));
  }
  const did = (what) => { if (TASK[step] && TASK[step][0] === what) { step++; show(); } };

  // แถบงาน
  const bar = el('div', 'tbar'), apps = {};
  const startBtn = add(bar, 'button', 'app', ICON.start); startBtn.setAttribute('aria-label', 'เริ่ม');
  const find = add(bar, 'button', 'find', ICON.find + 'ค้นหา');
  ['explorer', 'web', 'note'].forEach(pin);
  function pin(k) {
    const b = add(bar, 'button', 'app', ICON[k]);
    b.setAttribute('aria-label', APP[k]); b.title = APP[k];
    b.onclick = () => { const w = wins[k]; if (!w) open(k); else if (w.classList.contains('act')) { w.classList.add('min'); focus(null); } else focus(k); };
    apps[k] = b;
  }
  const tray = add(bar, 'div', 'tray');
  const lang = add(tray, 'button', '', 'ไทย'); lang.title = 'ภาษา'; lang.setAttribute('aria-label', 'เปลี่ยนภาษา');
  lang.onclick = () => { lang.textContent = lang.textContent === 'ไทย' ? 'ENG' : 'ไทย'; };
  add(tray, 'button', '', ICON.net + ICON.vol).setAttribute('aria-label', 'เครือข่ายและเสียง');
  const clock = add(tray, 'button', 'clock');
  const tick = () => {
    const d = new Date();
    clock.innerHTML = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}<br>${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear() + 543}`;
  };
  tick(); setInterval(tick, 20000);

  // เมนูเริ่ม
  const menu = el('div', 'start', `<div class="sfind">ค้นหาแอป การตั้งค่า และเอกสาร</div><b>ที่ปักหมุดไว้</b><div class="pins"></div>
    <footer><span>${ICON.user}นักเรียน</span><span>${ICON.power}</span></footer>`);
  menu.hidden = true;
  Object.keys(APP).forEach((k) => { add(menu.querySelector('.pins'), 'button', '', ICON[k] + APP[k]).onclick = () => { toggle(false); open(k); }; });
  function toggle(on) { menu.hidden = !on; startBtn.classList.toggle('on', on); if (on) { ctx.hidden = true; did('start'); } }
  startBtn.onclick = find.onclick = () => toggle(menu.hidden);

  // หน้าต่าง
  const wins = {}, H = 572; let top = 10, count = 0;
  function focus(k) {
    Object.keys(wins).forEach((n) => { wins[n].classList.toggle('act', n === k); });
    if (k) { wins[k].classList.remove('min'); wins[k].style.zIndex = ++top; }
    Object.keys(apps).forEach((n) => { apps[n].classList.toggle('run', !!wins[n]); apps[n].classList.toggle('act', n === k && !!wins[n]); });
  }
  const place = (w, x, y, a, b) => { w.box = [x, y, a, b]; Object.assign(w.style, { left: x + 'px', top: y + 'px', width: a + 'px', height: b + 'px' }); };
  function open(k, folder) {
    did(k);
    if (wins[k]) { if (folder) list(wins[k], folder); return focus(k); }
    if (!apps[k]) { pin(k); bar.append(tray); }
    const w = add(pc, 'section', 'win'), n = count++ % 4;
    w.setAttribute('aria-label', APP[k]);
    w.innerHTML = `<div class="wtop"><div class="wtab">${ICON[k]}<span>${k === 'note' ? 'ไม่มีชื่อ' : APP[k]}</span></div><div class="wctl">
      <button aria-label="ย่อ">${S('<path d="M4 10h12"/>', '20 20')}</button>
      <button aria-label="ขยาย">${S('<rect x="4.5" y="4.5" width="11" height="11" rx="1.5"/>', '20 20')}</button>
      <button class="x" aria-label="ปิด">${S('<path d="M4 4l12 12M16 4L4 16"/>', '20 20')}</button></div></div>`;
    wins[k] = w;
    place(w, 330 + n * 44, 44 + n * 30, k === 'explorer' ? 760 : 660, k === 'explorer' ? 430 : 400);
    const [mi, ma, x] = w.querySelectorAll('.wctl button'), head = w.querySelector('.wtop');
    const full = () => { if (w.classList.toggle('max')) { w.old = w.box; place(w, 0, 0, 1280, H); } else place(w, ...w.old); };
    mi.onclick = () => { w.classList.add('min'); focus(null); };
    ma.onclick = full;
    x.onclick = () => {
      w.remove(); delete wins[k];
      if (!['explorer', 'web', 'note'].includes(k)) { apps[k].remove(); delete apps[k]; }
      focus(null); if (k === 'note') did('close');
    };
    w.addEventListener('pointerdown', () => focus(k), true);
    head.ondblclick = (e) => { if (!e.target.closest('.wctl')) full(); };
    drag(w, head, k);
    if (k === 'note') {
      w.insertAdjacentHTML('beforeend', '<div class="wmenu"><span>ไฟล์</span><span>แก้ไข</span><span>มุมมอง</span></div>');
      const t = add(w, 'textarea'), f = add(w, 'div', 'wfoot');
      t.setAttribute('aria-label', 'พื้นที่พิมพ์'); t.spellcheck = false;
      const info = () => {
        const up = t.value.slice(0, t.selectionStart).split('\n');
        f.innerHTML = `<span>บรรทัด ${up.length}, คอลัมน์ ${up[up.length - 1].length + 1}</span><span>${t.value.length} อักขระ</span>`;
        if (t.value.trim().length >= 2) did('type');
      };
      t.oninput = t.onkeyup = t.onclick = info; info(); setTimeout(() => t.focus({ preventScroll: true }), 0);
    } else if (k === 'explorer') list(w, folder || 'เอกสาร');
    else if (k === 'web') {
      w.insertAdjacentHTML('beforeend', `<div class="wmenu"><span>←</span><span>→</span><span class="addr">พิมพ์ที่อยู่เว็บหรือคำค้นหา</span></div>
        <div class="empty">หน้าเว็บจำลองจะทำในด่าน 7</div>`);
    } else add(w, 'div', 'empty', 'โปรแกรมนี้ยังไม่ได้ทำในภาพร่าง');
    focus(k);
  }
  const FILES = {
    'เอกสาร': [['folder', 'การบ้าน'], ['folder', 'งานกลุ่ม'], ['note', 'เรียงความ'], ['note', 'คำศัพท์']], 'รูปภาพ': [['photo', 'ทะเล'], ['photo',
      'ภูเขา'], ['photo', 'โรงเรียน']],
    'ดาวน์โหลด': [['photo', 'ใบงาน']], 'เพลง': [['song', 'เพลงชาติ'], ['song', 'เพลงโรงเรียน']]
  };
  const SIDE = { 'เอกสาร': 'note', 'รูปภาพ': 'photo', 'ดาวน์โหลด': 'down', 'เพลง': 'song' };
  function list(w, name) {
    w.querySelectorAll('.wmenu, .wbody, .wfoot').forEach((e) => e.remove());
    const m = add(w, 'div', 'wmenu', '<span>←</span><span>→</span><span>↑</span><span class="addr"></span>');
    m.lastChild.textContent = 'พีซีเครื่องนี้  ›  ' + name;
    const b = add(w, 'div', 'wbody'), s = add(b, 'div', 'wside'), f = add(b, 'div', 'files'), items = FILES[name] || [];
    Object.keys(SIDE).forEach((n) => { add(s, 'div', n === name ? 'on' : '', ICON[SIDE[n]] + n).onclick = () => list(w, n); });
    items.forEach(([i, n]) => icon(add(f, 'button', '', ICON[i]), n, f, () => (i === 'folder' ? list(w, n) : i === 'note' ? open('note') : open(i))));
    if (!items.length) add(f, 'div', 'empty', 'โฟลเดอร์นี้ว่าง');
    add(w, 'div', 'wfoot', `<span>${items.length} รายการ</span>`);
  }
  // คลิกหนึ่งทีเลือก สองทีเปิด
  function icon(b, name, box, run) {
    b.append(name);
    b.onclick = () => { box.querySelectorAll('.sel').forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); };
    b.ondblclick = run;
    b.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } };
  }
  function drag(w, head, k) {
    let from = null, zone = null, ghost = null;
    const spot = (e) => { const r = pc.getBoundingClientRect(), q = 1280 / r.width; return [(e.clientX - r.left) * q, (e.clientY - r.top) * q]; };
    head.onpointerdown = (e) => { if (e.button || e.target.closest('.wctl')) return; head.setPointerCapture(e.pointerId); from = [...spot(e), ...w.box]; };
    head.onpointermove = (e) => {
      if (!from) return;
      const [x, y] = spot(e);
      if (Math.hypot(x - from[0], y - from[1]) < 6 && !w.moved) return;
      if (w.classList.contains('max')) { w.classList.remove('max'); place(w, x - w.old[2] / 2, 0, w.old[2], w.old[3]); from = [x, y, ...w.box]; }
      w.moved = true;
      place(w, from[2] + x - from[0], Math.max(0, Math.min(H - 50, from[3] + y - from[1])), w.box[2], w.box[3]);
      zone = y < 6 ? [0, 0, 1280, H] : x < 12 ? [0, 0, 640, H] : x > 1268 ? [640, 0, 640, H] : null;
      if (ghost) { ghost.remove(); ghost = null; }
      if (zone) { ghost = add(pc, 'div', 'snap'); place(ghost, zone[0] + 8, zone[1] + 8, zone[2] - 16, zone[3] - 16); }
    };
    head.onpointerup = head.onpointercancel = () => {
      if (ghost) { ghost.remove(); ghost = null; }
      if (zone) { if (zone[2] === 1280) { w.old = [300, 60, 660, 400]; w.classList.add('max'); } place(w, ...zone); }
      if (from && w.moved && k === 'note') did('move');
      from = zone = null; w.moved = false;
    };
  }

  // ไอคอนบนเดสก์ท็อป
  let slot = 0;
  function desk(i, name, run) {
    const b = add(pc, 'button', 'dicon', ICON[i]);
    b.style.left = 12 + Math.floor(slot / 4) * 142 + 'px'; b.style.top = 10 + (slot++ % 4) * 138 + 'px';
    icon(b, name, pc, run);
    return b;
  }
  desk('pc', 'พีซีเครื่องนี้', () => open('explorer'));
  desk('bin', 'ถังรีไซเคิล', () => open('explorer', 'ถังรีไซเคิล'));
  desk('folder', 'งานของฉัน', () => open('explorer', 'งานของฉัน'));
  desk('note', 'บันทึก', () => open('note'));

  // คลิกขวาที่พื้นจอ
  const ctx = el('div', 'ctx'); ctx.hidden = true;
  [['turn', 'รีเฟรช'], ['folder', 'สร้างโฟลเดอร์ใหม่'], 0, ['gear', 'การตั้งค่าการแสดงผล']].forEach((o, i) => {
    if (!o) return add(ctx, 'hr');
    add(ctx, 'button', '', ICON[o[0]] + o[1]).onclick = () => { ctx.hidden = true; if (i === 1 && slot < 12) make(); if (i === 3) open('gear'); };
  });
  function make() {
    let name = 'โฟลเดอร์ใหม่';
    const b = desk('folder', '', () => open('explorer', name)), t = add(b, 'input');
    t.value = name; t.maxLength = 14; t.setAttribute('aria-label', 'ชื่อโฟลเดอร์');
    const save = () => { if (!t.isConnected) return; name = t.value.trim() || name; t.onblur = null; t.remove(); b.append(name); };
    t.onblur = save;
    t.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); save(); } };
    t.onclick = t.ondblclick = (e) => e.stopPropagation();
    t.focus({ preventScroll: true }); t.select();
  }
  pc.oncontextmenu = (e) => {
    e.preventDefault();
    if (e.target !== pc) return;
    const r = pc.getBoundingClientRect(), q = 1280 / r.width;
    ctx.hidden = false; toggle(false);
    ctx.style.left = Math.min(940, (e.clientX - r.left) * q) + 'px'; ctx.style.top = Math.min(370, (e.clientY - r.top) * q) + 'px';
  };
  pc.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.ctx')) ctx.hidden = true;
    if (!e.target.closest('.start, .tbar')) toggle(false);
    if (e.target === pc) { focus(null); pc.querySelectorAll('.dicon.sel').forEach((x) => x.classList.remove('sel')); }
  });
  pc.append(menu, ctx, bar);
  show();
})();
