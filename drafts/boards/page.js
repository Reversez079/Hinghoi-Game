// หน้ารวมภาพร่าง ดูด่านเดียวได้ด้วย index.html#s3 (หลายด่าน #s3,s5) ไม่ใส่คือครบทุกด่าน
(async () => {
  const q = +new URLSearchParams(location.search).get('q') || 1.5, pick = /^#s\w(,s\w)*$/.test(location.hash) ? location.hash.slice(1).split(',') : null,
    list = window.NOTES.filter((n) => !pick || pick.includes(n.id));
  const load = (src) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no;
    document.body.append(e); });
  const el = (tag, text, up) => { const e = document.createElement(tag); if (text) e.textContent = text; if (up) up.append(e); return e; },
    main = document.querySelector('main'), nav = document.querySelector('nav');
  if (pick) document.querySelector('header').hidden = true;
  await Promise.all([['Kodchasan', 'กขคิ่1'], ['Noto Sans Thai Looped', 'กขคิ่'], ['Noto Sans Thai Looped', 'ABC']].flatMap(([f, t]) => [500,
    700].map((w) => document.fonts.load(`${w} 24px '${f}'`, t))));
  await load('kit.js'); await load('desk.js'); for (const n of window.NOTES) await load(`../../js/art/sets/${n.id}.js`);
    for (const n of list) await load(`${n.id}.js`);
  for (const n of list) {
    const no = n.id.slice(1), a = el('a', n.title ? n.name : `${no}. ${n.name}`, nav); a.href = '#' + n.id + '-top'; el('small', n.time, a);
    const s = el('section', '', main); s.id = n.id + '-top'; const h = el('div', '', s); h.className = 'head';
    if (n.who) { const c = window.Art.paper.canvas(208, 208), f = window.Art.friend(n.who, 'awake'); c[1].drawImage(f.img, -46, -64, 300, 300);
      c[0].dataset.file = n.id; h.append(c[0]); }
    const d = el('div', '', h); el('h2', `${n.title || 'ด่าน ' + no} ${n.name}`, d); el('p', n.line, d); const m = el('p',
      `${n.time}  ·  ฝึก ${n.skill}  ·  ${n.title ? '' : 'เพื่อนใหม่: '}${n.pal}`, d); m.className = 'meta';
    const z = el('div', '', s); z.className = 'zones';
    n.zones.forEach(([t, act, learn, duo], i) => { const f = el('figure', '', z), item = window.Boards.list.find((b) => b.id === `${n.id}z${i + 1}`),
      v = window.Boards.render(item, q); v.id = item.id; v.dataset.file = item.id; f.append(v); const k = el('figcaption', '', f); el('h3',
      `${n.title ? i + 1 : no + '.' + (i + 1)} ${t}`, k); const l = el('dl', '', k); [['ทำ', act], ['ฝึก', learn], ['สองคน', duo]].forEach(([x, y]) => {
        el('dt', x, l); el('dd',
      y, l); }); });
    await new Promise((r) => setTimeout(r));
  }
  document.documentElement.dataset.ready = 1;
})();
