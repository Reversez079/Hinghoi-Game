// หน้าจอที่เป็น HTML ทับบนฉาก ปุ่มเป็น <button> จริง ใช้ Tab และ Enter ได้ data-go บอกว่าไปไหน (อ่านใน app.js)
(function () {
  const Game = window.Game, Art = window.Art, U = Art.paperUI, T = Game.text, S = (Game.screens = { html: {} }), H = S.html;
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
    <button class="pick" data-go="two" data-who="2" style="left:730px"><span class="btn go">${T.two}</span></button>
    <div class="foot">${btn('soon', T.practice, 'keys')}${btn('map', T.pick, 'map')}${btn('set', T.set, 'gear')}${Game.save.any()
    ? btn('fresh', T.fresh, 'again') : ''}</div>`;
  H.play = () => `${S.bar('pause', 'pause', T.pause)}<div class="hang card goal"><span class="say"></span><span class="lamps"></span></div>`;
  // โซนจอจริง: แถบคำสั่งด้านบน ปุ่มพักกับถามวับอยู่ขวาบน ข้างล่างคือจอคอมจำลองทั้งจอ
  H.desk = () => `<div class="task"><span class="say" aria-live="polite"></span><span class="pic" role="img"></span><span class="got"></span>
    ${S.sq('pause', 'pause', T.pause, '')}${S.sq('ask', '?', T.ask, '')}</div>`;
  H.pause = (id) => `<div class="hang card panel"><h2>${T.rest}</h2><div class="rows">${btn('resume', T.resume, 'play', 'go')}${btn('again', T.again,
    'again')}${btn('book:' + id, T.zones, 'map')}</div></div>`;
  H.ask = () => `<div class="hang card panel"><h2>${T.askTitle}</h2><p>${T.askBody}</p><p>${T.askTip}</p><div class="row">${btn('resume', T.askBack,
    'play', 'go')}</div></div>`;
  H.done = (st) => `${S.sound()}<div class="hang card panel end"><div class="stars" role="img" aria-label="${T.stars}"></div><h2>${T.done}</h2>
    <p>${T.can}${st.can}</p><div class="row">${btn('again', T.replay, 'again')}${btn('map', T.toMap, 'map')}${btn('next', T.next, 'play', 'go')}</div></div>`;
  H.set = () => `${S.sq('home', 'home', T.home, 'tl')}<div class="hang card panel"><h2>${T.setTitle}</h2><div class="set">${T.settings.map(([t, k,
    v]) => `<span>${t}</span><span class="seg" role="group" aria-label="${t}">${v.map((x, i) => `<button class="btn" data-go="opt:${k}:${i}"
    aria-pressed="${Game.save.data.opt[k] === i}">${x}</button>`).join('')}</span>`).join('')}</div></div>`;

  // ตัวนับในป้ายบนสุด วาดด้วยไอคอนของโซน
  S.count = (ui, st) => {
    if (st.count) { st.count(ui); return; }
    const box = ui.querySelector('.lamps'); if (!box) return; const n = st.targets.filter((t) => t.done).length; ui.querySelector('.say').textContent = st.goal;
    while (box.children.length > st.targets.length) box.lastChild.remove(); while (box.children.length < st.targets.length) {
      const v = document.createElement('canvas'); v.width = v.height = 108; box.append(v); }
    [...box.children].forEach((v, i) => { const on = i < n ? '1' : '0'; if (v.dataset.on === on) return; v.dataset.on = on; const c = v.getContext('2d');
      c.clearRect(0, 0, 108, 108); c.drawImage(st.icons[+on], 0, 0); });
  };
  let title = null; const posters = {};
  const face = (who) => { const [v, c] = Art.paper.canvas(236, 200); if (who === 'star') { c.translate(118, 104); c.scale(1.9, 1.9); Art.paperProps.starDraw(c);
  } else c.drawImage(Art.friend(who, 'awake').img, 0, -18, 236, 236); return v; };
  const copy = (src) => { const v = document.createElement('canvas'); v.width = src.width; v.height = src.height; v.getContext('2d').drawImage(src, 0, 0);
    return v; };
  S.show = (ui, name, arg) => {
    ui.innerHTML = `<section class="scr" data-name="${name}">${H[name === 'play' && Game.stage.now.desk ? 'desk' : name](arg)}</section>`;
    const all = (q, fn) => ui.querySelectorAll(q).forEach(fn);
    all('[data-icon]', (e) => { const px = +e.dataset.px, v = U.icon(e.dataset.icon, px, e.dataset.c); v.style.width = v.style.height = px + 'px'; e.append(v);
      });
    all('[data-face]', (e) => { const k = 'f' + e.dataset.face; e.append(copy(posters[k] || (posters[k] = face(e.dataset.face)))); });
    all('[data-art]', (e) => { const [k, s, y] = e.dataset.art.split(':'), key = 'a' + k; if (!posters[key]) { const [v, c] = Art.paper.canvas(200, 200);
      c.translate(100, 100 + +y); c.scale(+s, +s); (k === 'sx' ? Art.paperProps.topicStar(1) : Art.paperProps.envelope)(c); posters[key] = v; }
    e.append(copy(posters[key])); });
    all('[data-poster]', (e) => { const v = U.poster(+e.dataset.poster, 440, 290); v.className = 'big'; e.append(v); });
    all('.title', (e) => e.append(title || (title = U.title(T.title, 104, 1280, 226))));
    all('.stars', (e) => { const got = Game.save.data.stars[arg.id] || []; arg.def.ways.forEach((w) => e.append(U.star(got.includes(w), 92))); });
  };
  S.say = (ui, t) => { ui.querySelectorAll('.toast').forEach((e) => e.remove()); const d = document.createElement('div'); d.className = 'card toast';
    d.setAttribute('role', 'status'); d.textContent = t; ui.append(d); clearTimeout(S.timer); S.timer = setTimeout(() => d.remove(), 2600); };
})();
