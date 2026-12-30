// เบราว์เซอร์จำลองในจอคอมจำลอง ใช้ในด่าน 7 ด่าน 8 และหอดูดาว  เว็บทั้งหมดมาจาก js/sites.js ไม่ออกเน็ตจริง
// โปรแกรม chrome edge web หน้าตาเดียวกัน เปิดพร้อมกันได้  ช่องบนสุดรับทั้งที่อยู่และคำค้น ช่องกลางหน้าเป็นของเว็บค้นหา เหมือนเครื่องจริง
// Desk.web.now() = เบราว์เซอร์ที่อยู่หน้าสุด { app, kind: new find site none, url, q, addr box ข้อความในช่อง, on ช่องที่พิมพ์อยู่ } ไม่มีคืน null
// แจ้งด่านทาง Desk.on: { do: 'go', url, by: addr link back, ok มีเว็บนี้ไหม }, { do: 'search', text, by: addr box, n กี่ผล }, { do: 'type', text }
// id ที่คำใบ้และบอตใช้ ขึ้นต้นด้วยชื่อโปรแกรม เช่น chrome:addr :box :find :back  ผลค้นหา chrome:r:ที่อยู่  ลิงก์ในหน้า chrome:l:ที่อยู่
(function () {
  const Game = window.Game, Art = window.Art, T = Game.text.desk, W = T.web, I = Art.deskIcons, Desk = Game.desktop, Q = Art.paper;
  const el = (p, tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text;
    return p.appendChild(e); };
  const tell = (what, w, more) => Desk.on && Desk.on({ do: what, art: w.dataset.app, ...more });
  const isUrl = (s) => /^[^\s]+\.[^\s]+$/.test(s), tidy = (s) => s.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '');
  const thai = (s) => /[\u0E01-\u0E5B]/.test(s);
  const cell = (p, wide, high, fn) => { const [v, c] = Q.canvas(wide * 2, high * 2); c.scale(2, 2); fn(c); v.style.width = wide + 'px'; v.style.height = high
    + 'px'; p.appendChild(v); };

  // หน้าต่าง ๆ  now = { kind, url, q }
  const PAGE = {
    new(w, p) { const box = el(p, 'form', 'wseek'), h = el(box, 'h2'); W.head.forEach((ch, i) => { el(h, 'span', 'c' + (i % 4), ch); });
      const row = el(box, 'div', 'row'), n = el(row, 'input'), b = el(row, 'button', '', W.go); field(w, n, 'box'); n.setAttribute('aria-label', W.go);
      b.dataset.id = id(w, 'find'); box.onsubmit = (e) => { e.preventDefault(); if (n.value.trim()) search(w, n.value, 'box'); else n.focus(); };
      w.box2 = n; },
    find(w, p, s) { const list = Game.web.find(s.q); if (s.by === 'box' && isUrl(tidy(s.q))) el(p, 'p', 'wtip', W.wrongBox);
      el(p, 'p', 'wq', list.length ? W.results(s.q) : W.nothing(s.q)); if (!list.length) el(p, 'p', 'wtip', thai(s.q) ? W.spell : W.toThai);
      list.forEach(([t, u, d]) => { const a = el(p, 'button', 'res'); el(a, 'b', '', t); el(a, 'i', '', u); el(a, 'span', '', d); a.dataset.id = id(w,
        'r:' + u);
        a.onclick = () => go(w, u, 'link'); }); },
    site(w, p, s) { const m = Game.web.page(s.url), S = Game.store; if (m.paint) { m.paint(p); return; } el(p, 'h2', 'wname', m.title);
      el(p, 'p', '', m.body); const pics = el(p, 'div', 'wpics');
      if (m.art) cell(pics, 300, 210, (c) => Game.web.isle(c, m.art, 150, 204, 0.82)); m.pics.forEach((k) => cell(pics, 150, 140, (c) => S.pic(c, k, 75, 72,
        124)));
      const nav = el(p, 'nav'); m.links.forEach(([t, u]) => { const a = el(nav, 'button', u === s.url ? 'on' : '', t); a.dataset.id = id(w, 'l:' + u);
        a.onclick = () => go(w, u, 'link'); }); },
    none(w, p, s) { const d = el(p, 'div', 'wnone'); d.innerHTML = I.find; el(d, 'h2', '', W.none); el(d, 'b', '', s.url); el(d, 'p', 'wtip',
      thai(s.url) ? W.toEn
      : W.check); }
  };
  const id = (w, n) => w.dataset.app + ':' + n;
  // คลิกช่องที่อยู่ครั้งแรกแล้วคลุมทั้งช่อง พิมพ์ทับได้เลย เหมือนเบราว์เซอร์จริง
  function field(w, n, name) { n.dataset.id = id(w, name); n.spellcheck = false; n.autocomplete = 'off'; n.maxLength = 60; let fresh = false;
    n.onfocus = () => { n.select(); fresh = true; if (Desk.opt.focus) tell('focus', w, { id: name }); }; n.onpointerup = (e) => { if (fresh) e.preventDefault(); fresh = false; };
    n.onmouseup = n.onpointerup; n.oninput = () => { fresh = false; tell('type', w, { text: n.value }); }; }
  function show(w, s) {
    w.at = s; const p = w.page; p.textContent = ''; p.scrollTop = 0; p.className = 'wpage ' + s.kind; w.box2 = null; PAGE[s.kind](w, p, s);
    w.addr.value = s.kind === 'find' ? s.q : s.url || ''; w.addr.blur(); w.back.disabled = !w.past.length;
    w.querySelector('.wtab span').textContent = s.kind === 'new' ? W.fresh : s.kind === 'find' ? s.q : s.kind === 'none' ? W.none : Game.web.page(s.url).title;
  }
  const move = (w, s) => { w.past.push(w.at); if (w.past.length > 30) w.past.shift(); show(w, s); };
  function go(w, url, by) { const ok = !!Game.web.page(url); move(w, { kind: ok ? 'site' : 'none', url }); tell('go', w, { url, by, ok }); }
  function search(w, text, by) { const q = text.trim(); move(w, { kind: 'find', q, by }); tell('search', w, { text: q, by, n: Game.web.find(q).length }); }
  const app = (w) => { // เปิดซ้ำ = กลับมาหน้าต่างเดิม
    if (w.page) return; w.classList.add('web'); w.past = []; const bar = el(w, 'form', 'wurl'), back = (w.back = el(bar, 'button', '', '←'));
      back.type = 'button';
    back.setAttribute('aria-label', W.back); back.dataset.id = id(w, 'back'); back.onclick = () => { const s = w.past.pop(); if (!s) return; show(w, s);
      tell('go', w, { url: s.url || '', by: 'back', ok: true }); };
    const n = (w.addr = el(bar, 'input')); field(w, n, 'addr'); n.placeholder = W.hint; n.setAttribute('aria-label', W.addr);
    bar.onsubmit = (e) => { e.preventDefault(); const v = n.value.trim(), u = tidy(v); if (!v) return; if (isUrl(u)) go(w, u, 'addr'); else search(w, v,
      'addr'); };
    w.page = el(w, 'div', 'wpage'); show(w, { kind: 'new' });
  };
  ['chrome', 'edge', 'web'].forEach((k) => { Desk.apps[k] = app; });
  Desk.web = { apps: ['chrome', 'edge', 'web'],
    visit: (k, url) => { const w = Desk.run(k); if (w && w.page) show(w, { kind: 'site', url }); }, // เปิดหน้าเว็บให้เลย ไม่แจ้งด่าน
    now: () => { const all = Desk.pc ? [...Desk.pc.querySelectorAll('.win.web:not(.min)')] : [], w = all.sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
      const f = document.activeElement; return w ? { app: w.dataset.app, ...w.at, addr: w.addr.value, box: w.box2 ? w.box2.value : '', on: f === w.addr ? 'addr'
        : w.box2 && f === w.box2 ? 'box' : '' } : null; } };
})();
