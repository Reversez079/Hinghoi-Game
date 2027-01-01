// จอคอมจำลองแบบ Windows 11 ใช้ร่วมทุกด่าน: ไอคอนบนจอ แถบงาน เมนูเริ่ม หน้าต่าง คลิกขวา
// Desk.open({ icons, pins, menu }) แล้วรับทุกอย่างที่เด็กทำทาง Desk.on(e)  e = { do, art, id }
//   do: click ไอคอนหรือพื้นจอ (art เป็น null), start เปิดเมนูเริ่ม, open close min max move front หน้าต่าง (open: id = ชื่อแฟ้มหรือไฟล์), type พิมพ์ (e.text),
//   menu เลือกเมนูคลิกขวาที่พื้นจอ, file เลือกเมนูคลิกขวาที่ไฟล์ (id = ชื่อไฟล์ act = open copy del name), right คลิกขวา,
//   size ดึงขอบปรับขนาดหน้าต่าง (id = โปรแกรม), ink fill โปรแกรมระบายสี (js/desk-paint.js),
//   drop ลากไอคอนไปปล่อย (id = ของที่ลาก to = แฟ้มที่ปล่อยใส่ หรือ null) ต้องใส่ตัวเลือก drag: true, select ลากคลุมข้อความในบันทึก (e.text)
(function () {
  const Game = window.Game, Art = window.Art, T = Game.text.desk, I = Art.deskIcons, S = Art.deskSvg, W = 1280, H = 636, FLOOR = 572; // FLOOR = ขอบบนของแถบงาน
  const Desk = (Game.desktop = { on: null, zoom: 0, want: 0, apps: {}, live: false }), root = document.getElementById('desk'); let layer = root;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
  const add = (p, tag, cls, html) => p.appendChild(el(tag, cls, html)), tell = (what, art, more) => Desk.on && Desk.on({ do: what, art: art || null, ...more });
  const svg = (d) => S(d, '20 20'), title = (k) => (k === 'note' ? T.noteApp : T.name[k]);
  let mon = null, pc = null, bar = null, tray = null, start = null, ctx = null, startBtn = null, opt = {}, wins = {}, apps = {}, top = 10, count = 0, rise = 0,
    pose = '', timer = 0;

  // o: { icons: [ชื่อไอคอน หรือ { art, name, id, slot ช่องที่ (ลงล่างก่อน คอลัมน์ละ 4) }], pins: [โปรแกรมบนแถบงาน],
  //   menu: [[ไอคอน, ข้อความ, id]] คลิกขวาที่พื้นจอ,
  //   fileMenu: [open copy del name] คลิกขวาที่ไฟล์ ชื่ออยู่ใน T.files,
  //   place: { โปรแกรม: [x, y, กว้าง, สูง] } หน้าต่างเปิดครั้งแรกตรงไหน (ไม่ใส่ = เยื้องกันไปทีละบาน) }
  Desk.open = (o) => {
    Desk.close(); opt = Desk.opt = o; mon = add(layer, 'div', 'mon'); pc = add(mon, 'div', 'pc'); pc.lang = 'th'; Desk.live = true; Desk.pc = pc;
      rise = Desk.zoom = 0;
      pose = '';
    bar = el('div', 'tbar'); startBtn = taskbar('start', T.start); startBtn.onclick = () => { tell('click', 'start'); toggle(start.hidden); };
    const find = add(bar, 'button', 'find', I.find + T.find); find.onclick = () => toggle(start.hidden);
    (o.pins || ['explorer', 'web', 'note']).forEach(pin); tray = add(bar, 'div', 'tray'); const lang = add(tray, 'button', '', T.lang[0]);
    lang.setAttribute('aria-label', T.langBtn); lang.onclick = () => { lang.textContent = T.lang[+(lang.textContent === T.lang[0])]; };
    add(tray, 'button', '', I.net + I.vol).setAttribute('aria-label', T.netBtn); clock(add(tray, 'button', 'clock')); menus();
    (o.icons || []).forEach((d, i) => { const it = typeof d === 'string' ? { art: d } : d;
      Desk.icon(it.art, it.name || T.name[it.art], it.slot === undefined ? i : it.slot, it.id); });
    pc.append(start, ctx, bar); pc.addEventListener('pointerdown', outside); pc.addEventListener('contextmenu', right);
  };
  // ถามวับ: พักจอเดิมไว้ทั้งจอ (หน้าต่าง ข้อความ ไฟล์) แล้วใช้จอใหม่ในรอบลอง release คืนจอเดิม
  let kept = null; const PLAIN = ['files', 'notes', 'docs', 'pics'];
  Desk.hold = () => { kept = { layer, mon, pc, bar, tray, start, ctx, startBtn, opt, wins, apps, top, count, rise, timer, zoom: Desk.zoom, on: Desk.on,
    ink: Desk.ink }; PLAIN.forEach((k) => { kept[k] = Desk[k]; Desk[k] = JSON.parse(JSON.stringify(Desk[k])); });
  layer.id = ''; layer.style.display = 'none'; timer = 0; layer = el('div'); layer.id = 'desk'; kept.layer.after(layer); Desk.close(); };
  Desk.release = () => { if (!kept) return; const k = kept; kept = null; Desk.close(); layer.remove(); PLAIN.forEach((n) => { Desk[n] = k[n]; });
    ({ layer, mon, pc, bar, tray, start, ctx, startBtn, opt, wins, apps, top, count, rise, timer } = k); layer.id = 'desk'; layer.style.display = '';
    Object.assign(Desk, { zoom: k.zoom, on: k.on, ink: k.ink, pc, opt, live: true }); pose = ''; };
  Desk.close = () => { clearInterval(timer); layer.textContent = ''; mon = pc = Desk.pc = Desk.on = null; Desk.live = false; wins = {}; apps = {}; top = 10;
    count = 0; };
  function clock(b) {
    const tick = () => { const d = new Date(); b.innerHTML = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}<br>${d.getDate()}/${d.getMonth()
      + 1}/${d.getFullYear() + 543}`; }; tick(); timer = setInterval(tick, 20000);
  }

  // จอเลื่อนขึ้นเวทีแล้วขยายจนเต็ม want 1 = เต็มจอ 0 = ตั้งอยู่บนเวที  open = ม่านเปิดแค่ไหน ม่านบังจอได้
  Desk.tick = (dt, open, jump) => {
    if (!mon) return; const calm = Game.scene.lite; if (open > 0.9 || Desk.want) rise = calm ? 1 : Math.min(1, rise + dt * 1.6);
    const goal = rise >= 1 ? Desk.want : 0, step = dt * (jump ? 5 : 1.5); Desk.zoom = calm ? goal : Desk.zoom + Math.max(-step, Math.min(step,
      goal - Desk.zoom));
    const ease = (u) => u * u * (3 - 2 * u), z = ease(Desk.zoom), up = 1 - Math.pow(1 - rise, 3), mix = (a, b) => a + (b - a) * z, k = mix(0.42, 1);
    const side = mix(168 + 480 * (1 - open), 0), next = [k, mix(640 - (W * 0.42) / 2, 0), mix(222, 84) + (1 - up) * 460, side, mix(66, 0), mix(100, 0)]
      .map((v) => v.toFixed(3)); if (next.join() === pose) return; pose = next.join();
    mon.style.transform = `translate(${next[1]}px, ${next[2]}px) scale(${next[0]})`; layer.style.clipPath = `inset(${next[4]}px ${next[3]}px ${next[5]}px)`;
  };
  Desk.full = () => Desk.live && Desk.zoom > 0.98;

  // ไอคอนบนจอ เรียงลงมาจากซ้ายบน คอลัมน์ละ 4  คลิกหนึ่งทีเลือก สองทีเปิด
  Desk.icon = (art, name, slot, id) => {
    const b = add(pc, 'button', 'dicon', Art.deskPic(art, name) + name); b.style.left = 12 + Math.floor(slot / 4) * 142 + 'px';
      b.style.top = 10 + (slot % 4) * 138 + 'px';
    const run = /note|photo|song|sign|^(web|chrome|edge)$/.test(art) ? kind(art) : 'explorer'; if (opt.drag) carry(b); return Desk.pick(b, art, id || art, pc,
      () => Desk.run(run, name));
  };
  const kind = (art) => art.split('-')[0]; // photo-orange เปิดด้วยโปรแกรมดูรูป
  // ลากไอคอน: ภาพจาง ๆ ตามตัวชี้ ปล่อยบนแฟ้ม (หรือเกือบถึง) ด่านตัดสินทาง drop ปล่อยที่ว่างแล้วค้างอยู่ตรงนั้น
  function carry(b) {
    let from = null, ghost = null, skip = false, over = null; const folder = (x, y) => [...pc.querySelectorAll('.dicon[data-art=folder]')].find((e) => e !== b
      && x > e.offsetLeft - 18 && x < e.offsetLeft + e.offsetWidth + 18 && y > e.offsetTop - 14 && y < e.offsetTop + e.offsetHeight + 14);
    const clear = () => { if (ghost) ghost.remove(); if (over) over.classList.remove('over'); from = ghost = over = null; };
    const end = (e) => { if (!ghost) { clear(); return; } const x = ghost.offsetLeft, y = ghost.offsetTop, to = over; clear(); skip = true;
      if (!to) { b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.zIndex = 1; } tell('drop', b.dataset.art, { id: b.dataset.id,
        to: to && to.dataset.id }); };
    b.addEventListener('click', (e) => { if (skip) e.stopImmediatePropagation(); skip = false; }, true);
    b.onpointerdown = (e) => { skip = false; if (e.button) return; b.setPointerCapture(e.pointerId); from = [...spot(e), b.offsetLeft, b.offsetTop]; };
    b.onpointermove = (e) => { if (!from) return; if (!e.buttons) { end(e); return; } const [x, y] = spot(e);
      if (!ghost) { if (Math.hypot(x - from[0], y - from[1]) < 8) return; ghost = b.cloneNode(true); ghost.className = 'dicon ghost';
        ghost.removeAttribute('data-id'); pc.append(ghost); unpick(pc); b.classList.add('sel'); }
      ghost.style.left = Math.max(0, Math.min(W - 134, from[2] + x - from[0])) + 'px'; ghost.style.top = Math.max(0, Math.min(FLOOR - 116, from[3] + y
        - from[1])) + 'px'; const f = folder(x, y);
      if (f !== over) { if (over) over.classList.remove('over'); over = f || null; if (f) f.classList.add('over'); } };
    b.onpointerup = end; b.onpointercancel = clear;
  }
  // ย้ายไอคอนบนจอเข้าแฟ้ม
  Desk.into = (id, dir) => { const b = find(id), f = find(dir); if (!b) return; Desk.files[dir] = [...(Desk.files[dir] || []), [b.dataset.art, id]]; b.remove();
    if (f) { f.classList.remove('gulp'); void f.offsetWidth; f.classList.add('gulp'); } };
  Desk.pick = (b, art, id, box, run) => {
    b.dataset.art = art; b.dataset.id = id; b.run = run; b.onclick = () => { unpick(box); b.classList.add('sel'); tell('click', art, { id }); };
      b.ondblclick = run;
    b.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } }; return b;
  };
  const unpick = (box) => box.querySelectorAll('.sel').forEach((x) => x.classList.remove('sel'));
  // จุดกลางของไอคอนเป็นพิกัดเกม ใช้กับคำใบ้และบอต
  const find = (id) => pc && [...pc.querySelectorAll('[data-id]')].find((e) => e.dataset.id === id && e.offsetParent);
  Desk.at = (id) => { const e = find(id); if (!e) return null; const r = e.getBoundingClientRect(), g = layer.getBoundingClientRect(), k = 1280 / g.width;
    const f = e.closest('.files'), q = f && f.getBoundingClientRect(); // low = ต้องเลื่อนก่อนจึงเห็น 1 เลื่อนลง -1 เลื่อนขึ้น 0 เห็นอยู่
    const low = !q ? 0 : r.top + r.height * 0.7 > q.bottom ? 1 : r.top + r.height * 0.3 < q.top ? -1 : 0;
    return { x: (r.left + r.width / 2 - g.left) * k, y: (r.top + r.height / 2 - g.top) * k, r: (r.width / 2) * k, low }; };
  Desk.where = (e) => { const r = e.getBoundingClientRect(), g = layer.getBoundingClientRect(), k = 1280 / g.width;
    return { x: (r.left + r.width / 2 - g.left) * k, y: (r.top + r.height / 2 - g.top) * k, w: r.width * k, h: r.height * k }; };
  Desk.mark = (id) => { if (!pc) return; const e = id && find(id); pc.querySelectorAll('.lit').forEach((x) => x !== e && x.classList.remove('lit'));
    if (e) e.classList.add('lit'); };
  // id ของที่ต้องคลิกเพื่อปิดหน้าต่างบนสุด (ย่ออยู่ = ปุ่มบนแถบงานก่อน) ไม่มีหน้าต่างเปิดอยู่คืน null
  Desk.last = () => { const [k] = Object.keys(wins).sort((a, b) => wins[a].classList.contains('min') - wins[b].classList.contains('min')
    || wins[b].style.zIndex - wins[a].style.zIndex); const m = k && wins[k].querySelector('.shade .main'); // มีหน้าต่างถามค้างอยู่ ตอบก่อน
    return !k ? null : wins[k].classList.contains('min') ? k : m ? m.dataset.id : 'x:' + k; };
  Desk.tidy = () => { Object.keys(wins).forEach((k) => shut(k)); toggle(false); ctx.hidden = true; unpick(pc); }; // เก็บจอให้โล่งก่อนข้อใหม่

  // แถบงาน
  function taskbar(k, name) { const b = add(bar, 'button', 'app', I[k]); b.setAttribute('aria-label', name); b.title = name;
    b.dataset.id = b.dataset.art = k; return b; }
  function pin(k) {
    const b = (apps[k] = taskbar(k, title(k))); b.onclick = () => { tell('click', k); if (!wins[k]) Desk.run(k);
      else if (wins[k].classList.contains('act')) hide(k);
    else Desk.front(k); };
  }
  // เมนูเริ่ม และเมนูคลิกขวา
  function menus() {
    const seek = opt.seek; // seek = ช่องค้นหาในเมนูเริ่มพิมพ์ได้จริง (รอบลองข้อ 31)
    start = el('div', 'start', `${seek ? `<input class="sfind" data-id="seek" placeholder="${T.findLong}" spellcheck="false" autocomplete="off">`
      : `<div class="sfind">${T.findLong}</div>`}<b>${T.pinned}</b><div class="pins"></div><footer><span>${I.user}${T.user}</span>
      <span>${I.power}</span></footer>`); start.hidden = true;
    ['explorer', 'web', 'note', 'paint', 'calc', 'photo', 'song', 'gear'].forEach((k) => { add(start.querySelector('.pins'), 'button', '', I[k]
      + title(k)).onclick = () => { toggle(false); Desk.run(k); }; }); if (seek) search(); if (opt.power) power();
    ctx = el('div', 'ctx'); ctx.hidden = true;
  }
  // พิมพ์ชื่อโปรแกรม เหลือเฉพาะที่ตรง กด Enter เปิดตัวแรก
  function search() { const n = start.querySelector('input'), all = [...start.querySelectorAll('.pins button')], KEYS = ['explorer', 'web', 'note', 'paint',
    'calc', 'photo', 'song', 'gear'], near = () => { const q = n.value.trim().toLowerCase(); all.forEach((b, i) => { const k = KEYS[i];
      b.hidden = !!q && ![k, title(k), T.name[k]].some((s) => s.toLowerCase().includes(q)); }); return q && all.find((b) => !b.hidden); };
  n.oninput = near; n.onkeydown = (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const b = near(); if (b) b.click(); }; }
  // ปุ่มปิดเครื่อง opt.power = [[id, ข้อความ]] แจ้งด่านทาง { do: 'power', id }
  function power() { const s = start.querySelector('footer span:last-child'), b = el('button', 'pbtn', I.power), m = add(start, 'div', 'pmenu');
    m.hidden = true; b.dataset.id = 'power'; b.setAttribute('aria-label', T.power); s.replaceWith(b); b.onclick = () => { m.hidden = !m.hidden; };
    opt.power.forEach(([id, t]) => { const x = add(m, 'button', '', t); x.dataset.id = 'p:' + id; x.onclick = () => { m.hidden = true; toggle(false);
      tell('power', 'start', { id }); }; }); }
  function toggle(on) { start.hidden = !on; const n = start.querySelector('input'), m = start.querySelector('.pmenu'); if (m) m.hidden = true;
    if (n && on) { n.value = ''; n.oninput(); requestAnimationFrame(() => n.isConnected && n.focus({ preventScroll: true })); }
    startBtn.classList.toggle('on', on); if (on) { ctx.hidden = true; tell('start'); } }
  function outside(e) {
    if (!e.target.closest('.ctx')) ctx.hidden = true; if (!e.target.closest('.start, .tbar')) toggle(false);
    if (e.target === pc && e.button === 0) { Desk.front(null); unpick(pc); tell('click'); }
  }
  function right(e) {
    e.preventDefault(); const b = e.target.closest('[data-id]:not(.x)'); tell('right', b && b.dataset.art, { id: b && b.dataset.id });
    const list = b && opt.fileMenu && (!opt.menuFor || b.matches(opt.menuFor)) ? opt.fileMenu.map((k) => [T.files[k], () => { if (k === 'open') b.run();
      else if (k === 'name' && opt.files) Desk.rename(b); else tell('file', b.dataset.art,
      { id: b.dataset.id, act: k }); }, k]) : e.target === pc && (opt.menu || []).map(([art, name, id]) => [I[art] + name, () => tell('menu', art, { id }),
        id]);
    ctx.hidden = true; if (!list || !list.length) return; if (b) { unpick(b.parentNode); b.classList.add('sel'); } ctx.textContent = '';
    list.forEach(([html, fn, k]) => { const i = add(ctx, 'button', '', html); i.dataset.act = k; if (typeof k === 'string') i.dataset.id = 'menu:' + k;
      i.onclick = () => { ctx.hidden = true; fn(); }; });
    const [x, y] = spot(e); toggle(false); ctx.hidden = false; ctx.style.left = Math.min(W - 340, x) + 'px'; ctx.style.top = Math.min(FLOOR - 20
      - list.length * 50, y) + 'px';
  }
  const spot = (e) => { const r = pc.getBoundingClientRect(), q = W / r.width; return [(e.clientX - r.left) * q, (e.clientY - r.top) * q]; };

  // หน้าต่าง
  Desk.front = (k) => {
    Object.keys(wins).forEach((n) => wins[n].classList.toggle('act', n === k)); if (k) { wins[k].classList.remove('min'); wins[k].style.zIndex = ++top; }
    Object.keys(apps).forEach((n) => { apps[n].classList.toggle('run', !!wins[n]); apps[n].classList.toggle('act', n === k && !!wins[n]); });
  };
  const hide = (k) => { wins[k].classList.add('min'); Desk.front(null); tell('min', k); };
  Desk.hide = hide;
  // ดูและจัดหน้าต่างจากในโซน: box คืน { el, at: [x, y, กว้าง, สูง], min, max } ไม่ได้เปิดคืน null  covered = แถบบนของหน้าต่างนี้ถูกบานอื่นบังกลางแถบ
  Desk.box = (k) => { const w = wins[k]; return w ? { el: w, at: w.box, min: w.classList.contains('min'), max: w.classList.contains('max') } : null; };
  Desk.place = (k, at) => { const w = wins[k]; if (!w) return; w.classList.remove('min', 'max'); place(w, ...at); };
  Desk.covered = (k) => { const w = wins[k], x = w.box[0] + w.box[2] / 2, y = w.box[1] + 26; return Object.keys(wins).some((n) => { const o = wins[n],
    [a, b, c, d] = o.box; return n !== k && !o.classList.contains('min') && +o.style.zIndex > +w.style.zIndex && x > a && x < a + c && y > b && y < b + d;
      }); };
  const place = (w, x, y, a, b) => { w.box = [x, y, a, b]; Object.assign(w.style, { left: x + 'px', top: y + 'px', width: a + 'px', height: b + 'px' }); };
  function shut(k) { wins[k].remove(); delete wins[k]; if (!(opt.pins || []).includes(k)) { apps[k].remove(); delete apps[k]; } Desk.front(null); }
  // เปิดโปรแกรม k หน้าตาข้างในมาจาก Desk.apps[k](หน้าต่าง, arg) ด่านเพิ่มเองได้ คืน element ของหน้าต่าง
  Desk.run = (k, arg) => {
    if (wins[k]) { Desk.front(k); if (arg && wins[k].dataset.dir !== arg) Desk.apps[k](wins[k], arg); if (arg) tell('open', k, { id: arg }); return wins[k];
      } if (!apps[k]) { pin(k); bar.append(tray); }
    const w = (wins[k] = add(pc, 'section', 'win')), n = count++ % 4, big = k === 'explorer'; w.setAttribute('aria-label', title(k)); w.dataset.app = k;
    w.innerHTML = `<div class="wtop"><div class="wtab">${I[k]}<span>${k === 'note' ? T.blank : title(k)}</span></div><div class="wctl">
      <button aria-label="${T.min}">${svg('<path d="M4 10h12"/>')}</button>
      <button aria-label="${T.max}">${svg('<rect x="4.5" y="4.5" width="11" height="11" rx="1.5"/>')}</button>
      <button class="x" aria-label="${T.close}">${svg('<path d="M4 4l12 12M16 4L4 16"/>')}</button></div></div>`;
    place(w, ...((opt.place || {})[k] || [330 + n * 44, 44 + n * 30, big ? 760 : 660, big ? 430 : 400]));
      const [mi, ma, x] = w.querySelectorAll('.wctl button'),
      head = w.querySelector('.wtop');
    const full = () => { if (w.classList.toggle('max')) { w.old = w.box; place(w, 0, 0, W, FLOOR); } else place(w, ...w.old); tell('max', k); };
    mi.onclick = () => hide(k); ma.onclick = full; ma.dataset.id = 'max:' + k; x.dataset.id = 'x:' + k;
      x.onclick = () => { if (w.ask && w.ask()) return; shut(k); tell('close', k); };
      // w.ask() คืน true = โปรแกรมขอถามก่อน (ยังไม่บันทึก) w.done() = ปิดจริง
      w.done = () => { shut(k); tell('close', k); };
    w.addEventListener('pointerdown', () => { if (!w.classList.contains('act')) { Desk.front(k); tell('front', k); } }, true);
    head.ondblclick = (e) => { if (!e.target.closest('.wctl')) full(); }; drag(w, head, k); stretch(w, k);
    (Desk.apps[k] || ((v) => add(v, 'div', 'empty', I[k] + title(k))))(w, arg); Desk.front(k); tell('open', k, { id: arg }); return w;
  };
  // ลากแถบบน ชนขอบบนเต็มจอ ชนขอบข้างครึ่งจอ
  function drag(w, head, k) {
    let from = null, zone = null, ghost = null, moved = false;
    head.onpointerdown = (e) => { if (e.button || e.target.closest('.wctl')) return; head.setPointerCapture(e.pointerId); from = [...spot(e), ...w.box]; };
    head.onpointermove = (e) => {
      if (!from) return; const [x, y] = spot(e); if (Math.hypot(x - from[0], y - from[1]) < 6 && !moved) return;
      if (w.classList.contains('max')) { w.classList.remove('max'); place(w, x - w.old[2] / 2, 0, w.old[2], w.old[3]); from = [x, y, ...w.box]; }
      moved = true; place(w, from[2] + x - from[0], Math.max(0, Math.min(FLOOR - 50, from[3] + y - from[1])), w.box[2], w.box[3]);
      zone = y < 6 ? [0, 0, W, FLOOR] : x < 12 ? [0, 0, W / 2, FLOOR] : x > W - 12 ? [W / 2, 0, W / 2, FLOOR] : null; if (ghost) ghost.remove();
      ghost = zone && add(pc, 'div', 'snap'); if (ghost) place(ghost, zone[0] + 8, zone[1] + 8, zone[2] - 16, zone[3] - 16);
    };
    head.onpointerup = head.onpointercancel = () => {
      if (ghost) ghost.remove(); if (zone) { if (zone[2] === W) { w.old = [300, 60, 660, 400]; w.classList.add('max'); } place(w, ...zone); }
      if (from && moved) tell('move', k); from = zone = ghost = null; moved = false;
    };
  }

  // ดึงขอบขวา ขอบล่าง หรือมุม เพื่อปรับขนาด
  function stretch(w, k) {
    ['e', 's', 'se'].forEach((d) => { const h = add(w, 'i', 'rim ' + d); h.dataset.id = d + ':' + k; let from = null;
      h.onpointerdown = (e) => { if (e.button) return;
      h.setPointerCapture(e.pointerId); from = [...spot(e), ...w.box]; };
    h.onpointermove = (e) => { if (!from) return; const [x, y] = spot(e), [a, b, l, t, wide, high] = from;
      place(w, l, t, /e/.test(d) ? Math.max(360, Math.min(W - l,
      wide + x - a)) : wide, /s/.test(d) ? Math.max(260, Math.min(FLOOR - t, high + y - b)) : high); };
    h.onpointerup = h.onpointercancel = () => { if (from && (from[4] !== w.box[2] || from[5] !== w.box[3])) tell('size', k); from = null; }; });
  }

  // โปรแกรมพื้นฐาน
  // Desk.notes[ชื่อไฟล์] = [บรรทัด] เปิดแล้วอ่านอย่างเดียว ลากคลุมข้อความได้ แต่ละบรรทัดมี data-id ให้คำใบ้และบอตหาเจอ
  Desk.notes = {};
  Desk.apps.note = (w, name) => {
    w.dataset.dir = name || ''; w.querySelectorAll('.wmenu, textarea, .line, .wfoot').forEach((e) => e.remove());
    add(w, 'div', 'wmenu', T.menu.map((t) => `<span>${t}</span>`).join('')); const t = add(w, 'textarea'), f = add(w, 'div', 'wfoot');
    t.setAttribute('aria-label', T.paper); t.spellcheck = false; const info = () => { const up = t.value.slice(0, t.selectionStart).split('\n');
      f.innerHTML = `<span>${T.at(up.length, up[up.length - 1].length + 1)}</span><span>${T.chars(t.value.length)}</span>`; };
    t.onkeyup = t.onclick = info; t.oninput = () => { info(); tell('type', 'note', { text: t.value }); };
    const list = Desk.notes[name]; if (list) { t.value = list.join('\n'); t.readOnly = true; w.classList.add('page');
      w.querySelector('.wtab span').textContent = name;
      list.forEach((s, i) => { const e = add(w, 'div', 'line', `<span>${s}</span>`); e.firstChild.dataset.id = s;
        e.style.top = `${t.offsetTop + 14 + i * 62}px`; });
      // ล้างที่คลุมไว้ก่อน ไม่งั้นกดซ้ำที่เดิมจะกลายเป็นลากข้อความแทนการคลุมใหม่
      t.ondragstart = () => false; t.onpointerdown = () => { t.setSelectionRange(0, 0); window.addEventListener('pointerup',
        () => setTimeout(() => { const s = t.value.slice(t.selectionStart, t.selectionEnd);
        info(); if (t.isConnected && s) tell('select', 'note', { text: s }); }), { once: true }); }; } info();
    requestAnimationFrame(() => t.isConnected && t.focus({ preventScroll: true }));
  };
  Desk.apps.photo = (w, name) => { w.dataset.dir = name || ''; w.querySelectorAll('.empty').forEach((e) => e.remove()); // ดูรูป
    const e = name && find(name); add(w, 'div', 'empty', Art.deskPic((e && e.dataset.art) || 'photo', name) + (name || T.name.photo)); };
  // ย้ายไฟล์ไปถังรีไซเคิล
  Desk.drop = (dir, name) => { const f = Desk.files[dir], i = f.findIndex((e) => e[1] === name); if (i < 0) return;
    Desk.files[T.name.bin] = [...(Desk.files[T.name.bin] || []), f.splice(i, 1)[0]]; const w = wins.explorer; if (w && w.dataset.dir === dir) {
      const y = w.querySelector('.files').scrollTop; Desk.apps.explorer(w, dir); w.querySelector('.files').scrollTop = y; } };
  // Desk.files[ชื่อแฟ้ม] = [[ไอคอน, ชื่อ]] ด่านใส่ของตัวเองได้
  Desk.files = {};
  const SIDE = { docs: 'note', photo: 'photo', down: 'down', song: 'song' };
  Desk.apps.explorer = function list(w, name) {
    name = name || T.side.docs; w.dataset.dir = name; w.querySelectorAll('.wmenu, .wbody, .wfoot').forEach((e) => e.remove());
      const items = Desk.files[name] || [];
    add(w, 'div', 'wmenu', '<span>←</span><span>→</span><span>↑</span><span class="addr"></span>').lastChild.textContent = name === T.name.pc ? name
      : `${T.name.pc}  ›  ${name}`; const b = add(w, 'div', 'wbody'), s = add(b, 'div', 'wside'), f = add(b, 'div', 'files');
    Object.keys(SIDE).forEach((k) => { add(s, 'div', T.side[k] === name ? 'on' : '', I[SIDE[k]] + T.side[k]).onclick = () => list(w, T.side[k]); });
    items.forEach(([art, n]) => Desk.pick(add(f, 'button', '', Art.deskPic(art, n) + n), art, n, f, () => (art === 'folder' ? list(w, n) : Desk.run(kind(art),
      n))));
    if (!items.length) add(f, 'div', 'empty', T.empty); add(w, 'div', 'wfoot', `<span>${T.items(items.length)}</span>`);
  };
})();
