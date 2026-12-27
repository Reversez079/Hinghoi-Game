// หน้าจอที่เป็น HTML ทับบนฉาก ปุ่มเป็น <button> จริง ใช้ Tab และ Enter ได้ data-go บอกว่าไปไหน (อ่านใน app.js)
(function () {
  const Game = window.Game, Art = window.Art, U = Art.paperUI, T = Game.text, S = (Game.screens = { html: {}, pics: {} }), H = S.html;
  const icon = (n, px, col) => `<span data-icon="${n}" data-px="${px}"${col ? ` data-c="${col}"` : ''}></span>`;
  S.btn = (go, label, ic, cls) => `<button class="btn ${cls || ''}" data-go="${go}">${ic ? icon(ic, 38) : ''}${label}</button>`;
  S.sq = (go, ic, label, cls) => `<button class="btn nav sq ${cls}" data-go="${go}" aria-label="${label}" title="${label}">${ic === '?'
    ? '<b class="q">?</b>' : icon(ic, 42, '#f4fffb')}</button>`;
  S.sound = () => S.sq('sound', Game.save.data.opt.sound ? 'sound' : 'mute', T.soundBtn, 'tr');
  // แถบบน: ปุ่มซ้าย ปุ่มถามวับ และปุ่มเสียง อยู่ที่เดิมทุกจอ
  S.bar = (go, ic, label) => S.sq(go, ic, label, 'tl') + S.sq('ask', '?', T.ask, 'tl two') + S.sound();
  const btn = S.btn;

  H.home = () => `<h1 class="title" aria-label="${T.name}"></h1><div class="card en" lang="en">${T.en}</div>
    <button class="pick" data-go="map:1" data-who="1" style="left:178px"><span class="btn go">${T.one}</span></button>
    <button class="pick" data-go="map:2" data-who="2" style="left:730px"><span class="btn go">${T.two}</span></button>
    <div class="foot">${btn('yard', T.practice, 'keys')}${btn('map', T.pick, 'map')}${btn('set', T.set, 'gear')}${Game.save.any()
    ? btn('fresh', T.fresh, 'again') : ''}</div>`;
  H.play = () => `${S.bar('pause', 'pause', T.pause)}<div class="hang card goal"><span class="say"></span><span class="lamps"></span></div>
    <div class="card low" hidden></div>`;
  // โซนจอจริง: แถบคำสั่งด้านบน ปุ่มพักกับถามวับอยู่ขวาบน ข้างล่างคือจอคอมจำลองทั้งจอ
  H.desk = () => `<div class="task"><span class="role" hidden></span><span class="say" aria-live="polite"></span>
    <span class="pic" role="img"></span><span class="got"></span>
    ${S.sq('pause', 'pause', T.pause, '')}${S.sq('ask', '?', T.ask, '')}</div>`;
  H.pause = (id) => `<div class="hang card panel"><h2>${T.rest}</h2><div class="rows">${btn('resume', T.resume, 'play', 'go')}${btn('again', T.again,
    'again')}${id === 'sl' ? btn('yard', T.yard.other, 'keys')
    : btn('book:' + id, T.zones, 'map')}${Game.players.two()
    ? btn('mode:1', T.alone) : btn('mode:2', `<span data-duo></span>${T.friend}`)}</div></div>`;
  H.ask = () => `<div class="hang card panel"><h2>${T.askTitle}</h2><p>${T.askBody}</p><p>${T.askTip}</p><div class="row">${btn('resume', T.askBack,
    'play', 'go')}</div></div>`;
  // เลือกวิธีเล่นรอบต่อไป หลังจบโซน หรือเข้าโซนที่เคยเล่นจบแล้ว วิธีที่ยังไม่ได้เล่นใบแรกเป็นสีอำพัน
  H.ways = ({ id, sid, z, def }) => { const got = Game.save.data.stars[id] || [], keys = Object.keys(def.ways), next = keys.find((w) => !got.includes(w));
    return `${S.bar('book:' + sid, 'map', T.zones)}<div class="hang card goal">${T.which}<span class="stars mini" role="img" aria-label="${T.stars}
      ${got.length}/${keys.length}"></span></div><div class="ways n${keys.length}">${keys.map((w) => `<button class="btn way${w === next ? ' go' : ''}"
      data-go="play:${sid}:${z}:${w}"><span class="pic" data-way="${w}"></span><b>${w === 'main' ? T.play[id].n : T.ways[w]}</b><em${got.includes(w)
      ? ' class="on"' : ''}><i data-star="${+got.includes(w)}"></i>${got.includes(w) ? T.got : T.tryIt}</em></button>`).join('')}</div>
      <div class="ways last">${Game.players.two() ? btn('mode:1', T.one)
      : btn('mode:2', `<span data-duo></span>${T.two}`)}${btn('map', T.toMap)}${btn(`next:${sid}:${z}`, T.next,
        '',
      'nav')}</div>${Game.players.strip()}`; };
  // มีวิธีให้เลือกหลายวิธีไหม
  S.many = (def) => Object.keys(def.ways).length > 1;
  H.done = (st) => (S.many(st.def) ? H.ways(st) : one(st));
  const one = (st) => `${S.sound()}<div class="hang card panel end"><div class="stars" role="img" aria-label="${T.stars}"></div><h2>${T.done}</h2>
    <p>${T.can}${st.can}</p><div class="row">${btn('again', T.replay, 'again')}${btn('map', T.toMap, 'map')}${btn(`next:${st.sid}:${st.z}`, T.next, 'play',
      'go')}</div></div>${Game.players.strip()}`;
  H.set = () => `${S.sq('home', 'home', T.home, 'tl')}<div class="hang card panel"><h2>${T.setTitle}</h2><div class="set">${T.settings.map(([t, k,
    v]) => `<span>${t}</span><span class="seg" role="group" aria-label="${t}">${v.map((x, i) => `<button class="btn" data-go="opt:${k}:${i}"
    aria-pressed="${Game.save.data.opt[k] === i}">${x}</button>`).join('')}</span>`).join('')}</div></div>`;

  // ตัวนับในป้ายบนสุด วาดด้วยไอคอนของโซน
  S.count = (ui, st) => {
    if (st.count) { st.count(ui); return; }
    const box = ui.querySelector('.lamps'); if (!box) return; const list = st.tally(), n = list.filter((t) => t.done).length;
      ui.querySelector('.say').textContent = st.goal;
    while (box.children.length > list.length) box.lastChild.remove(); while (box.children.length < list.length) {
      const v = document.createElement('canvas'); v.width = v.height = 108; box.append(v); }
    [...box.children].forEach((v, i) => { const on = i < n ? '1' : '0'; if (v.dataset.on === on) return; v.dataset.on = on; const c = v.getContext('2d');
      c.clearRect(0, 0, 108, 108); c.drawImage(st.icons[+on], 0, 0); });
    low(ui.querySelector('.low'), st.plan.low && st.plan.low());
  };
  // แผ่นล่างของจอ: จำลำดับมีเลขกับปุ่มดูอีกครั้ง ต่อเป็นภาพเฉลยชื่อรูป
  function low(e, o) {
    e.hidden = !o; if (!o) return; e.classList.toggle('big', !!o.big);
    e.classList.toggle('up', o.at === 'up'); e.classList.toggle('side', o.at === 'side'); e.classList.toggle('corner', o.at === 'corner');
      if (e.children.length !== (o.dots ?
      o.dots.length + 2 : 1)) e.innerHTML = `<span></span>
      ${(o.dots || []).map((_, i) => `<i>${i + 1}</i>`).join('')}${o.look ? btn('look', o.look, o.icon || 'again') : ''}`, icons(e);
    e.firstChild.textContent = o.say; (o.dots || []).forEach((d, i) => { const b = e.querySelectorAll('i')[i], l = b.classList;
      if (d && d.t !== undefined) { b.textContent = d.t; b.style.background = d.col; l.toggle('now', d.now); l.toggle('ink', !!d.t); return; } l.toggle('on', !!d); // ช่องของคิดเอง
      l.toggle('blue', !!o.blue && o.blue(i)); });
    if (o.look) e.lastElementChild.disabled = o.off;
  }
  const icons = (box) => box.querySelectorAll('[data-icon]').forEach((e) => { const px = +e.dataset.px, v = U.icon(e.dataset.icon, px, e.dataset.c);
    v.style.width = v.style.height = px + 'px'; e.append(v); });
  // ภาพบนการ์ดวิธีเล่น วิธีหลักใช้เป้าของโซน
  const wayArt = (w, st) => { const [v, c] = Art.paper.canvas(472, 352); c.translate(236, 176); c.scale(1.9, 1.9);
    if (w === 'main') { c.scale(0.95, 0.95); st.def.look(c, 'on', 0, 0); } else (st.def.ways[w].card || Art.paperProps.way[w])(c);
    return v; };
  let title = null; const posters = {};
  const face = (who) => { const [v, c] = Art.paper.canvas(236, 200); if (who === 'star') { c.translate(118, 104); c.scale(1.9, 1.9); Art.paperProps.starDraw(c);
  } else c.drawImage(Art.friend(who, 'awake').img, 0, -18, 236, 236); return v; };
  const copy = (src) => { const v = document.createElement('canvas'); v.width = src.width; v.height = src.height; v.getContext('2d').drawImage(src, 0, 0);
    return v; };
  S.show = (ui, name, arg) => {
    ui.innerHTML = `<section class="scr" data-name="${name}">${H[name === 'play' && Game.stage.now.desk ? 'desk' : name](arg)}</section>`;
    const all = (q, fn) => ui.querySelectorAll(q).forEach(fn);
    icons(ui); all('[data-star]', (e) => e.append(U.star(+e.dataset.star, 44)));
    all('[data-way]', (e) => { const k = 'w' + arg.id + e.dataset.way; e.append(copy(posters[k] || (posters[k] = wayArt(e.dataset.way, arg)))); });
    all('[data-duo]', (e) => { const [v, c] = Art.paper.canvas(200, 132); ['wib', 'wab'].forEach((w, i) => { const s = 110 * Art.PAPER_PAD;
      c.drawImage(Art.paperDuo(w, 'happy', 110, 0, false).img, 56 + i * 88 - s / 2, 66 - s / 2, s, s); }); e.append(v); });
    all('[data-pic]', (e) => { const k = 'p' + e.dataset.pic, v = copy(posters[k] || (posters[k] = S.pics[e.dataset.pic]()));
      v.style.cssText = posters[k].style.cssText; e.append(v); });
    all('[data-face]', (e) => { const k = 'f' + e.dataset.face; e.append(copy(posters[k] || (posters[k] = face(e.dataset.face)))); });
    all('[data-art]', (e) => { const [k, s, y] = e.dataset.art.split(':'), key = 'a' + k; if (!posters[key]) { const [v, c] = Art.paper.canvas(200, 200);
      c.translate(100, 100 + +y); c.scale(+s, +s); (k === 'sx' ? Art.paperProps.topicStar(1) : Art.paperProps.envelope)(c); posters[key] = v; }
    e.append(copy(posters[key])); });
    all('[data-poster]', (e) => { const v = U.poster(+e.dataset.poster, 440, 290); v.className = 'big'; e.append(v); });
    all('.title', (e) => e.append(title || (title = U.title(T.title, 104, 1280, 226))));
    all('.stars', (e) => { const got = Game.save.data.stars[arg.id] || []; Object.keys(arg.def.ways).forEach((w) => e.append(U.star(got.includes(w), 92))); });
  };
  S.say = (ui, t) => { ui.querySelectorAll('.toast').forEach((e) => e.remove()); const d = document.createElement('div'); d.className = 'card toast';
    d.setAttribute('role', 'status'); d.textContent = t; ui.append(d); clearTimeout(S.timer); S.timer = setTimeout(() => d.remove(), 2600); };
})();
