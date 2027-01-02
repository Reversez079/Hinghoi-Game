// หน้าจอที่เป็น HTML ทับบนฉาก ปุ่มเป็น <button> จริง ใช้ Tab และ Enter ได้ data-go บอกว่าไปไหน (อ่านใน app.js)
(function () {
  const Game = window.Game, Art = window.Art, U = Art.paperUI, T = Game.text, S = (Game.screens = { html: {}, pics: {} }), H = S.html;
  const icon = (n, px, col) => `<span data-icon="${n}" data-px="${px}"${col ? ` data-c="${col}"` : ''}></span>`;
  S.icon = icon;
  S.btn = (go, label, ic, cls, col) => `<button class="btn ${cls || ''}" data-go="${go}">${ic ? icon(ic, 38, col) : ''}${label}</button>`;
  S.sq = (go, ic, label, cls) => `<button class="btn nav sq ${cls}" data-go="${go}" aria-label="${label}" title="${label}">${ic === '?'
    ? '<b class="q">?</b>' : icon(ic, 42, '#f4fffb')}</button>`;
  // เต็มจอ: เกมใหญ่ขึ้นเมื่อแถบเบราว์เซอร์กินที่ (ห้องคอมเหลือสูง 591 จาก 720)  ฝังอยู่ในหน้าที่ไม่ให้ใช้ก็ไม่มีปุ่ม
  S.full = () => (document.fullscreenEnabled ? S.sq('full', document.fullscreenElement ? 'small' : 'full', T.menu.full[+!!document.fullscreenElement], 'tl') : '');
  // ปุ่มฟังคำสั่งซ้ำบนป้าย มีเฉพาะโซนที่มีเสียงพูด
  S.hear = () => (Game.sound.line(Game.stage.now) ? `<button class="spk" data-go="hear" aria-label="${T.menu.hear}" title="${T.menu.hear}">${
    icon('sound', 38)}</button>` : '');
  // ปุ่มเดียวกันบนการ์ดสอน
  S.hearCard = (k) => (Game.newsTalk.has(k) ? `<button class="spk" data-go="newsay" aria-label="${T.menu.hear}" title="${T.menu.hear}">${
    icon('sound', 38)}</button>` : '');
  S.sound = () => S.sq('sound', Game.save.data.opt.sound ? 'sound' : 'mute', T.soundBtn, 'tr');
  // แถบบน: ปุ่มซ้าย ปุ่มถามวับ และปุ่มเสียง อยู่ที่เดิมทุกจอ
  S.bar = (go, ic, label) => S.sq(go, ic, label, 'tl') + S.sq('ask', '?', T.ask, 'tl two') + S.sound();
  const btn = S.btn;
  // ⊞ ในข้อความ HTML = ปุ่มรูปหน้าต่าง (บนฉากใช้ U.text วาดให้)
  S.keys = (t) => t.replace(/⊞/g, '<i class="winkey" role="img" aria-label="ปุ่มหน้าต่าง"></i>');

  // งานของไปรษณีย์หยุดได้ทันทีทุกหน้า และข้ามข้อเช็กฝีมือได้
  const enough = () => { const id = Game.stage.now.sid; return id === 'sp' ? Game.post.enough() : id === 'sc' ? Game.check.skip() : ''; };
  H.play = () => `${S.bar('pause', 'pause', T.pause)}${enough()}<div class="hang card goal">${S.hear()}<span class="say"></span><span class="lamps"></span></div>
    <div class="card low" hidden></div>`;
  // โซนจอจริง: แถบคำสั่งด้านบน ปุ่มพักกับถามวับอยู่ขวาบน ข้างล่างคือจอคอมจำลองทั้งจอ
  H.desk = () => `<div class="task"><span class="role" hidden></span>${S.hear()}<b class="mine" hidden>${T.desk.own}</b>
    <span class="say" aria-live="polite"></span><span class="pic" role="img"></span><span class="chips" aria-hidden="true"></span>
    <button class="btn go help" data-go="clue" hidden>${T.sign.clue}</button><span class="got"></span>
    ${enough()}${S.sq('pause', 'pause', T.pause, '')}${S.sq('ask', '?', T.ask, '')}</div>`;
  // รอบลองของถามวับ (sq) พักแล้วกลับไปโซนเดิมได้เลย
  // หน้าหยุด: เล่นต่อใหญ่สุด ที่เหลือเป็นปุ่มภาพ  กรอบต้องอยู่ในเวที (ชุดทดสอบ pause วัดให้)
  const tile = (go, t, icon) => `<button class="tile4" data-go="${go}">${S.icon(icon, 58)}<b>${t}</b></button>`;
  H.pause = (id) => `<div class="hang card panel rest"><h2>${T.rest}</h2>${btn('resume', T.resume, 'play', 'go')}<div class="four">${tile('again', T.again,
    'again')}${id === 'sq' ? tile('unask', Game.ask.held && Game.ask.held.st ? T.askUi.back : T.askUi.back0, 'map') : id === 'sl' ? tile('yard',
      T.yard.other, 'keys')
    : id === 'sp' ? tile('post', T.post.post, 'map') : id === 'sx' ? tile('sky', T.sky.other, 'map') : id === 'sc' ? tile('map', T.lesson.leave, 'map') : tile('book:' + id, T.zones, 'map')}${
    tile('set', T.set, 'gear')}${tile('home', T.menu.home, 'home')}</div>${Game.players.two()
    ? btn('mode:1', T.alone) : /^s[qc]$/.test(id) ? '' : btn('mode:2', `<span data-duo></span>${T.friend}`)}</div>`;
  const pickOne = ([t, k, v], i, a, more) => `<span>${t}</span><span class="seg" role="group" aria-label="${t}">${v.map((x, i) => `<button class="btn" data-go="opt:${k}:${i}"
    aria-pressed="${Game.save.data.opt[k] === i}">${S.keys(x)}</button>`).join('')}${more || ''}</span>`;
  // ระดับเสียง 0-5 กดบวกลบ ไม่ต้องลาก
  const level = ([t, k]) => { const n = Game.save.data.opt[k], b = (to, x, name) => `<button class="btn" data-go="vol:${k}:${to}" aria-label="${t} ${name}"${
    to < 0 || to > 5 ? ' disabled' : ''}>${x}</button>`; return `<span>${t}</span><span class="loud${
    k === 'voice' && !Game.save.data.opt.talk ? ' off' : ''}">${b(n - 1, '−', T.softer)}<i role="img" aria-label="${T.level(n)}">${
    [1, 2, 3, 4, 5].map((i) => `<u${i <= n ? ' class="on"' : ''}></u>`).join('')}</i>${b(n + 1, '+', T.louder)}<em>${n ? '' : T.level(0)}</em></span>`; };
  const mice = () => `<div class="mps" role="group" aria-label="${T.setTabs[2]}">${T.points.map((p, i) => `<button class="mp" data-go="opt:mouse:${i}" aria-pressed="${
    Game.save.data.opt.mouse === i}"><canvas data-ptr="${i}" width="476" height="410"></canvas><b>${p.n}</b></button>`).join('')}</div>`;
  // เปิดจากหน้าหยุด (ยังมีโซนค้างอยู่): มีปุ่มกลับแทนหน้าแรก
  H.set = (tab) => `${Game.stage.now ? btn('resume', T.goBack, 'play', 'goback') : S.sq('home', 'home', T.home, 'tl')}${S.sound()}<div class="hang card panel tight sheets"><h2>${T.setTitle}</h2><div class="picks">${
    T.setTabs.map((t, i) => btn('set:' + i, t, '', i === (tab || 0) ? 'go' : '')).join('')}</div>${tab === 2 ? mice() : `<div class="set">${tab ? pickOne(T.allSound, 0, 0,
    btn('tryout', T.tryout, 'sound')) + pickOne(T.guideSound) + T.volume.map(level).join('') : T.settings.map(pickOne).join('')}</div>`}</div>${
    Game.stage.now ? '' : btn('teach', T.share.grown, '', 'toteach')}
    <div class="card made"><span data-cast="wib:happy:74"></span><span><small>${T.menu.by}</small><b>${T.menu.maker}</b></span></div>`;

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
    if (e.children.length !== 1 + (o.dots || []).length + !!o.look) e.innerHTML = `<span></span>
      ${(o.dots || []).map((_, i) => `<i>${i + 1}</i>`).join('')}${o.look ? btn('look', o.look, o.icon || 'again') : ''}`, icons(e);
    e.firstChild.textContent = o.say; (o.dots || []).forEach((d, i) => { const b = e.querySelectorAll('i')[i], l = b.classList;
      l.toggle('on', !!d);
      l.toggle('blue', !!o.blue && o.blue(i)); });
    if (o.look) e.lastElementChild.disabled = o.off;
  }
  const icons = (box) => box.querySelectorAll('[data-icon]').forEach((e) => { const px = +e.dataset.px, v = U.icon(e.dataset.icon, px, e.dataset.c);
    v.style.width = v.style.height = px + 'px'; e.append(v); });
  // ภาพของโซนจอจริงทุกด่าน: จอคอมที่มีหน้าต่างเปิดอยู่
  const monitor = (c) => { const V = Art.view, bit = (x, y, w, h, r, k, lift) => V.piece(c, V.box2(x, y, w, h, r), k, lift || 0);
    bit(-15, 46, 30, 34, 4, '#8f86a8', 3); bit(-46, 74, 92, 13, 6, '#a9a0c0', 4); bit(-98, -74, 196, 126, 10, '#3d3357', 6); c.save(); c.beginPath();
    c.rect(-90, -66, 180, 110); c.clip(); ['#2f5bb5', '#8a55c4', '#ec6a78', '#ffb25e'].forEach((k, i) => { c.beginPath();
      c.arc(-50, 60, 220 - i * 48, 0, Math.PI * 2); c.fillStyle = k; c.fill(); }); c.fillStyle = '#eef1fa'; c.fillRect(-90, 32, 180, 12); c.restore();
    ['#ffc23e', '#4aa7e8', '#5cc47c'].forEach((k, i) => bit(-22 + i * 16, 34, 9, 8, 2, k)); bit(-40, -48, 98, 62, 5, '#ffffff', 4);
    bit(-40, -48, 98, 13, 5, '#cfe0fa'); bit(46, -45, 8, 7, 2, '#ec6a52'); [70, 52, 62].forEach((w, i) => bit(-32, -26 + i * 12, w, 5, 2, '#b9c2d6'));
    V.piece(c, V.poly([[48, 2], [48, 38], [57, 30], [63, 43], [70, 40], [64, 27], [76, 26]]), '#ffffff', 3); };
  // ภาพบนการ์ดแบบฝึก: เวทีเล็ก มีผ้าใบ ผนัง แสงไฟ และพื้นไม้  แบบหลักใช้เป้าของโซน
  const wayArt = (id, w) => { const def = Game.stage.zone(id.slice(0, 2), +id.slice(3)), [v, c] = Art.paper.canvas(448, 392), fill = (x, y, a, b, k) => {
    c.fillStyle = k; c.fillRect(x, y, a, b); }, fade = (y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a);
      g.addColorStop(1, b); return g; };
  fill(0, 0, 448, 306, fade(0, 306, '#5a3f86', '#a8649a')); fill(0, 306, 448, 86, fade(306, 392, '#c07a48', '#8a4c34'));
  const spot = c.createRadialGradient(224, 206, 20, 224, 206, 240); spot.addColorStop(0, 'rgba(255,236,176,.9)'); spot.addColorStop(0.5,
    'rgba(255,214,150,.42)');
  spot.addColorStop(1, 'rgba(255,214,150,0)'); fill(0, 0, 448, 392, spot);
  for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64 + 64, 0); c.lineTo(i * 64 + 64, 22); c.arc(i * 64 + 32, 22, 32, 0, Math.PI);
    c.fillStyle = i % 2 ? '#fff0d0' : '#ec6a52'; c.fill(); }
  c.translate(224, 222); c.scale(1.62, 1.62); if (def.ways[w].card) def.ways[w].card(c); else if (def.desk) monitor(c);
  else if (w === 'main') { c.scale(0.95, 0.95); def.look(c, 'on', 0, 0); }
  else Art.paperProps.way[w](c); return v; };
  let title = null; const posters = {};
  const face = (who) => { const [v, c] = Art.paper.canvas(236, 200); if (who === 'star') { c.translate(118, 104); c.scale(1.9, 1.9); Art.paperProps.starDraw(c);
  } else c.drawImage(Art.friend(who, 'awake').img, 0, -18, 236, 236); return v; };
  const copy = (src) => { const v = document.createElement('canvas'); v.width = src.width; v.height = src.height; v.getContext('2d').drawImage(src, 0, 0);
    return v; };
  S.show = (ui, name, arg) => {
    const same = ui.firstElementChild && ui.firstElementChild.dataset.name === name && !/^(news|done)$/.test(name); // วาดหน้าเดิมใหม่ ไม่เล่นท่าเปิดหน้าซ้ำ
    ui.innerHTML = `<section class="scr${same ? ' still' : ''}" data-name="${name}">${
      H[name !== 'play' ? name : Game.stage.now.screen || (Game.stage.now.desk ? 'desk' : name)](arg)}</section>`;
    const all = (q, fn) => ui.querySelectorAll(q).forEach(fn);
    icons(ui); all('[data-star]', (e) => e.append(U.star(+e.dataset.star, 44)));
    all('[data-way]', (e) => { const k = e.dataset.way; e.append(copy(posters[k] || (posters[k] = wayArt(...k.split(':'))))); });
    all('[data-duo]', (e) => { const one = e.dataset.duo === '1', [v, c] = Art.paper.canvas(one ? 116 : 200, 132); ['wib', 'wab'].slice(0, one ? 1 : 2)
      .forEach((w, i) => { const s = 110 * Art.PAPER_PAD; c.drawImage(Art.paperDuo(w, 'happy', 110, 0, false).img, 56 + i * 88 - s / 2, 66 - s / 2, s, s); });
    e.append(v); });
    all('[data-pic]', (e) => { const k = 'p' + e.dataset.pic, v = copy(posters[k] || (posters[k] = S.pics[e.dataset.pic]()));
      v.style.cssText = posters[k].style.cssText; e.append(v); });
    all('[data-ptr]', (e) => { const c = e.getContext('2d'); c.scale(e.width / 300, e.width / 300); Art.pointerPic(c, +e.dataset.ptr); });
    all('[data-face]', (e) => { const k = 'f' + e.dataset.face; e.append(copy(posters[k] || (posters[k] = face(e.dataset.face)))); });
    all('[data-art]', (e) => { const [k, s, y] = e.dataset.art.split(':'), key = 'a' + k; if (!posters[key]) { const [v, c] = Art.paper.canvas(200, 200);
      c.translate(100, 100 + +y); c.scale(+s, +s); (/^star\d/.test(k) ? Art.paperProps.topicStar(+k[4]) : Art.paperProps.envelope)(c); posters[key] = v; }
    e.append(copy(posters[key])); });
    all('[data-draw]', (e) => { const k = 'd' + e.dataset.draw, v = Game.post.draw(e.dataset.draw); posters[k] = v; e.append(v); });
    all('[data-poster]', (e) => { const v = U.poster(+e.dataset.poster, 440, 290); v.className = 'big'; e.append(v); });
    all('[data-own]', (e) => { const s = Game.sign.now, home = Game.post.now().town.length, [v, c] = Art.paper.canvas(660, 340);
      if (home) Game.post.photo(c, s ? 336 : 60, s ? 70 : 20, s ? 318 : 540, s ? 200 : 300); if (s) Game.sign.board(c, s, home ? 166 : 330, 170,
        home ? 320 : 650);
     
      else if (!home) { c.globalAlpha = 0.5; c.translate(330, 170); c.scale(1.4, 1.4); Art.paperProps.starDraw(c); } e.append(v); });
    Game.skills.paint(ui); all('.title', (e) => e.append(title || (title = U.title(T.title, 104, 1280, 226))));
  };
  S.say = (ui, t) => { ui.querySelectorAll('.toast').forEach((e) => e.remove()); const d = document.createElement('div'); d.className = 'card toast';
    d.setAttribute('role', 'status'); d.textContent = t; ui.append(d); clearTimeout(S.timer); S.timer = setTimeout(() => d.remove(), 2600); };
})();
