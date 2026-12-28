// ร่างรอบ S19 (28 ธ.ค. 2569) วางทับเกมจริง ลองขยับเมาส์ได้ ยังไม่ใช่โค้ดของเกม  สร้างไฟล์ลองด้วย python3 drafts/s19/make.py
(function () {
  const Game = window.Game, Art = window.Art, S = Game.screens, H = S.html, T = Game.text, W = T.menu, K = Game.skills, G = Art.paperGuide, V = Art.view, Q = Art.paper,
    B = Art.board, Scene = Game.scene, In = Game.input, st = T.stages, ui = document.getElementById('ui');
  const D = (window.Draft = { tip: 2, home: 1, vol: 1, view: '' }); let stage = 0; const level = { all: 3, music: 2, fx: 3, voice: 5 };
  const css = document.createElement('style'); document.head.append(css); Game.config.news.on = false; Game.save.write = () => 0;

  // ---- ตัวชี้  หน่วย: 100 = ขนาดตัวชี้  จุดที่ชี้จริงคือ TIP ของแต่ละแบบ  body = กลางตัววิบ ใช้จับว่าเด็กเอาตัวไปวาง
  const now = { tip: { ...Art.PAPER_TIP }, duo: Art.paperDuo, dot: G.dot }, cache = {}, w0 = 180;
  const wib = (c, mood, x, y, k) => c.drawImage(now.duo('wib', mood, 112, 0, false).img, x - 90 * k, y - 90 * k, 180 * k, 180 * k);
  const path = (c, a) => { c.beginPath(); a.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...p)); c.closePath(); };
  const ARROW = [[0, 0], [0, 50], [11.5, 39.5], [20, 59], [30, 54.5], [21.5, 36], [37, 35]];
  const KIND = {
    1: { tip: [-0.5, -0.5], body: [0.26, 0.3], draw: (c, m) => { // โคมใหญ่ ตัวเล็กลอยตามหลัง
      c.lineCap = 'round'; c.strokeStyle = '#a8683c'; c.lineWidth = 6; c.beginPath(); c.moveTo(-36, -36); c.lineTo(8, 14); c.stroke(); wib(c, m, 26, 30, 0.62);
      const g = c.createRadialGradient(-50, -50, 2, -50, -50, 21); g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, '#fff3a8'); g.addColorStop(1, '#ffb52e');
      c.fillStyle = '#8a4a1a'; c.beginPath(); c.arc(-50, -50, 24, 0, 7); c.fill(); c.fillStyle = g; c.beginPath(); c.arc(-50, -50, 20, 0, 7); c.fill(); } },
    2: { tip: [-0.5, -0.5], body: [0.2, 0.3], draw: (c, m) => { // ลูกศรเมาส์ วิบเกาะท้าย
      wib(c, m, 20, 30, 0.6); c.save(); c.translate(-50, -50); c.lineJoin = 'round'; path(c, ARROW); c.lineWidth = 9; c.strokeStyle = '#5a1f3c'; c.stroke();
      const g = c.createLinearGradient(0, 0, 20, 50); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffe9a0'); c.fillStyle = g; c.fill(); c.restore(); } },
    3: { tip: [-0.5, -0.5], body: [0.28, 0.32], ring: true, draw: (c, m) => { c.lineCap = 'round'; c.strokeStyle = '#a8683c'; c.lineWidth = 5; c.beginPath();
      c.moveTo(-30, -30); c.lineTo(12, 16); c.stroke(); wib(c, m, 28, 32, 0.56); } }, // วงเล็ง
    4: { tip: [0, 0.12], body: [0, 0.12], draw: (c, m) => wib(c, m, 0, 0, 0.8) } // ทั้งตัวคือจุดชี้
  };
  Art.paperDuo = (who, mood, size, flap, wand) => { const k = KIND[D.tip]; if (!wand || !k) return now.duo(who, mood, size, flap, wand);
    const key = [D.tip, mood, size].join(); return cache[key] || (cache[key] = V.cutout(w0, w0, w0 / 2, w0 / 2, (c) => k.draw(c, mood), size / 100)); };
  let still = 0, lastAt = [0, 0], prev = 0;
  G.dot = (c, x, y) => {
    const k = KIND[D.tip], z = Game.stage.now, play = Game.app.page === 'play' && z && z.near && z.targets, size = play ? Game.config.wib.play : Game.config.wib.menu;
    const t = play && z.phase === 'play' ? z.near(x, y) : null, hot = t && !t.done;
    if (k) { const r = hot ? 46 : D.tip === 4 ? 16 : 24; c.save(); c.globalCompositeOperation = 'screen'; c.drawImage(G.spark, x - r, y - r, r * 2, r * 2); c.restore(); }
    else now.dot(c, x, y);
    if (k && k.ring) { [['#5a1f3c', 9], [hot ? '#ffcf4a' : '#fff6dc', 5]].forEach(([s, w]) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.arc(x, y, 25, 0, 7); c.stroke(); });
      c.fillStyle = hot ? '#ffcf4a' : '#ffffff'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
    // เอาตัวไปวางบนไข่ แต่ปลายยังไม่ถึง: บอกทันที
    const time = performance.now() / 1000, dt = Math.min(0.1, time - prev); prev = time; still = Math.hypot(x - lastAt[0], y - lastAt[1]) > 5 ? 0 : still + dt; lastAt = [x, y];
    if (!k || D.tip === 4 || !play || t || z.phase !== 'play' || still < 0.35) return;
    const bx = x + (k.body[0] - k.tip[0]) * size, by = y + (k.body[1] - k.tip[1]) * size, o = z.near(bx, by); if (!o || o.done) return;
    const u = (time * 1.4) % 1; c.save(); c.lineCap = 'round'; c.setLineDash([3, 15]); c.lineDashOffset = -u * 18; [['#5a1f3c', 13], ['#ffe07a', 8]].forEach(([s, w]) => {
      c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6, o.y - 4, o.x, o.y); c.stroke(); }); c.restore();
    B.putSign(c, o.x, o.y - o.s * 0.75 - 8, 'up', D.tip === 2 ? 'ใช้ปลายลูกศรแตะ' : D.tip === 3 ? 'ใช้วงกลมแตะ' : 'ใช้โคมแตะ', '');
  };
  const setTip = (n) => { D.tip = n; const k = KIND[n]; Object.assign(Art.PAPER_TIP, k ? { x: k.tip[0], y: k.tip[1] } : now.tip); };

  // ---- หน้าแรก: ชี้ 1 คน วิบกระโดด ชี้ 2 คน กระโดดทั้งคู่ เหมือนรุ่นก่อน
  const over = () => { const e = ui.querySelector('.pick:hover'); return D.hover || (e ? +e.dataset.who : 0); }, actor = Scene.actor, draw = Scene.draw, isHome = () => Game.app.page === 'home';
  Scene.actor = (c, who, mood, size, x, z, hop, dim) => { if (!isHome() || !D.home) return actor(c, who, mood, size, x, z, hop, dim);
    const h = over(), on = h && (who === 'wib' || h === 2), t = performance.now() / 1000;
    return actor(c, who, on ? 'happy' : 'normal', size, x, z, on && !Scene.lite ? Math.abs(Math.sin(t * 5 + (who === 'wab' ? 1.5 : 0))) * 22 : 0, on ? 0 : dim); };
  Scene.draw = (c, dt) => { if (isHome() && D.home && over() === 2 && Scene.spots[1]) Scene.spots[1].a = 1; draw(c, dt); };

  const btn = S.btn, POSTER = [0, 1, 2, 3, 4, 5, 6, 8, 7], COL = ['mouse', 'mouse', 'mouse', 'keys', 'file', 'file', 'net', 'net', 'all'];
  const two = () => Game.players.two(), who = (k, t, on) => `<button class="pick p${k}" data-go="mode:${k}" data-who="${k}" aria-pressed="${on}"><span class="btn${on ? ' go' : ''}">${t}</span></button>`;
  const head = (snd) => `<h1 class="title" aria-label="${T.name}"></h1><div class="nook">${S.sq('set', 'gear', T.set, '')}${snd || S.sound()}</div>${who(1, T.one, !two())}${who(2, T.two, two())}`;
  const foot = (map, fresh) => `<div class="foot">${map ? btn('map', 'ดูทุกด่าน') : ''}${btn('post', T.specials[0].n, '', 'hp post')}${btn('soon', T.specials[1].n, '', 'hp sky')}${btn('ask', T.ask, '', 'hp wab')}${fresh ? btn('fresh', T.fresh, 'again') : ''}</div>`;
  const skills = (i, px) => `<div class="sks">${W.does[i].map(([k, t]) => `<span>${K.html(k, px)}<small>${t}</small></span>`).join('')}</div>`;
  const poster = (i) => `<div class="pst"><span data-poster="${POSTER[i]}"></span></div>`, play = (t) => btn(`play:${st[stage].id}:1:main`, t || W.play, 'play', 'go bigp');
  const name = (i) => `<div class="nm"><i class="no">${i + 1}</i><b>${st[i].s}</b></div>`;
  const old = () => `<div class="old"><span data-face="${st[stage].who || 'star'}"></span><span><b>${W.stage(stage + 1, st[stage].s)}</b><small>${W.train(W.long[stage])}</small></span></div>`;
  const all = (c) => btn('map', 'ดูทุกด่าน', 'map', 'allb ' + c);
  const HOME = {
    1: () => `${head()}<div class="card pan">${poster(stage)}<button class="btn nav ar l" data-d="-1" aria-label="ด่านก่อน">‹</button><button class="btn nav ar r" data-d="1" aria-label="ด่านถัดไป">›</button>
      <div class="mid">${name(stage)}${skills(stage, 58)}</div>${play()}<div class="dots">${st.map((_, i) => `<button data-s="${i}" class="${i === stage ? 'on' : ''}">${i + 1}</button>`).join('')}</div></div>${foot(1)}`,
    2: () => `${head()}<div class="card pan p2"><div class="g9">${st.map((s, i) => `<button data-s="${i}" class="${COL[i]}${i === stage ? ' on' : ''}"><b>${i + 1}</b><span data-face="${s.who || 'star'}"></span></button>`).join('')}</div>
      <div class="mid">${name(stage)}${skills(stage, 54)}</div>${play()}</div>${foot(1)}`,
    3: () => `${head()}<div class="card pan p3">${poster(stage)}<div class="mid">${name(stage)}${skills(stage, 62)}</div><div class="duo2">${btn('map', T.pick, 'map')}${play()}</div></div>${foot()}`,
    // รอบสอง ตามกรอบแดงในภาพของผู้ใช้: คล้ายหน้าเดิม ปุ่มดูทุกด่านย้ายเข้ามาในกรอบ
    4: () => `${head()}<div class="card box ka">${old(136)}${play()}${all('')}</div>${foot(0, 1)}`,
    5: () => `${head()}<div class="box kb">${old(136)}${play()}${all('')}</div>${foot(0, 1)}`,
    6: () => `${head()}<div class="card box kc"><div class="sky">${old(150)}</div>${play()}${all('')}</div>${foot(0, 1)}`
  };

  // ---- เสียง
  const bars = (k, label) => `<span>${label}</span><span class="vol"><button class="btn" data-v="${k}:-1" aria-label="เบาลง">−</button><i>${[1, 2, 3, 4, 5].map((n) => `<u class="${n <= level[k] ? 'on' : ''}" data-v="${k}:=${n}"
    style="height:${18 + n * 7}px"></u>`).join('')}</i><button class="btn" data-v="${k}:1" aria-label="ดังขึ้น">+</button><em>${level[k] ? '' : 'ปิด'}</em></span>`;
  const seg = ([t, k, v]) => `<span>${t}</span><span class="seg" role="group">${v.map((x, i) => `<button class="btn" data-go="opt:${k}:${i}" aria-pressed="${Game.save.data.opt[k] === i}">${x}</button>`).join('')}</span>`;
  const setBox = (rows, tab) => `${S.sq('home', 'home', T.home, 'tl')}${S.sound()}<div class="hang card panel tight">${tab || `<h2>${T.setTitle}</h2>`}<div class="set">${rows}</div></div>${btn('teach', T.lesson.teach, '', 'toteach')}
    <div class="card made"><span data-cast="wib:happy:74"></span><span><small>${W.by}</small><b>${W.maker}</b></span></div>`;
  let tab = 1; const oldSet = H.set, oldHome = H.home;
  const SET = {
    1: () => setBox(T.settings.map((r) => (r[1] === 'sound' ? bars('all', 'เสียง') : seg(r))).join('')),
    2: () => setBox(tab ? bars('music', 'เพลง') + bars('fx', 'เสียงประกอบ') + bars('voice', 'เสียงพูด') + `<span></span><span>${btn('soon', 'ลองฟัง', 'sound')}</span>` : T.settings.filter((r) => r[1] !== 'sound').map(seg).join(''),
      `<div class="tabs"><button class="btn${tab ? '' : ' go'}" data-tab="0">ทั่วไป</button><button class="btn${tab ? ' go' : ''}" data-tab="1">เสียง</button></div>`)
  };
  const POP = () => HOME[D.home || 1]() + `<div class="card pop">${bars('all', 'เสียง')}</div>`;

  // ---- การ์ดก่อนเล่น: ลองแตะไฟ 3 ดวงด้วยปลาย
  const CARD = () => `<div class="card intro"><h2>${D.tip === 2 || !D.tip ? 'ปลายลูกศร คือจุดที่ชี้' : D.tip === 3 ? 'กลางวงกลม คือจุดที่ชี้' : D.tip === 1 ? 'โคมไฟ คือจุดที่ชี้' : 'ตัววิบ คือจุดที่ชี้'}</h2><div class="yn"><div><canvas data-eg="1" width="640" height="380"></canvas><b class="y">✓ แบบนี้</b></div>
    <div><canvas data-eg="0" width="640" height="380"></canvas><b class="n">✕ ตัวทับไข่ แต่ปลายไม่โดน</b></div></div><div class="try"><span>ลองแตะไฟให้ครบ</span><i class="lt"></i><i class="lt"></i><i class="lt"></i></div></div>`;
  const eggs = () => ui.querySelectorAll('[data-eg]').forEach((e) => { const c = e.getContext('2d'), P = Art.paperProps, ok = e.dataset.eg === '1'; c.scale(1.56, 1.56); c.translate(45, 34); c.save(); c.translate(160, 100); c.scale(1.05, 1.05); c.save(); c.translate(0, 72); c.scale(1.15, 1.15); P.nest(c); c.restore();
    P.egg(0)(c); c.restore(); const k = KIND[D.tip] || KIND[2], s = 124, off = ok ? [0, 0] : [(k.tip[0] - k.body[0]) * s, (k.tip[1] - k.body[1]) * s], x = 160 + off[0], y = 96 + off[1];
    if (ok) { c.strokeStyle = '#ffb52e'; c.lineWidth = 9; c.beginPath(); c.arc(160, 100, 66, -1.57, 3.2); c.stroke(); }
    c.drawImage(Art.paperDuo('wib', ok ? 'happy' : 'oops', s, 0, true).img, x - k.tip[0] * s - 90 * s / 100, y - k.tip[1] * s - 90 * s / 100, 180 * s / 100, 180 * s / 100);
    c.strokeStyle = ok ? '#2f8a5a' : '#cf4038'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 20, 0, 7); c.stroke(); });

  const wrap = () => { H.home = () => (D.view === 'pop' ? POP() : D.home ? HOME[D.home]() : oldHome()); H.set = () => (D.view === 'card' ? CARD() : D.vol && D.vol < 3 ? SET[D.vol]() : oldSet()); };
  wrap(); const show = S.show; S.show = (u, n, a) => { show(u, n, a); if (n === 'set' && D.view === 'card') eggs(); };
  const again = () => S.show(ui, Game.app.page);
  ui.addEventListener('click', (e) => { const b = e.target.closest('[data-d],[data-s],[data-v],[data-tab]'); if (!b) return; const d = b.dataset;
    if (d.d) stage = (stage + +d.d + 9) % 9; if (d.s) stage = +d.s; if (d.tab) tab = +d.tab;
    if (d.v) { const [k, v] = d.v.split(':'); level[k] = v[0] === '=' ? +v.slice(1) : Math.max(0, Math.min(5, level[k] + +v)); } again(); });
  document.getElementById('game').addEventListener('pointermove', () => { const g = document.getElementById('game').getBoundingClientRect(), k = g.width / 1280;
    ui.querySelectorAll('.lt:not(.on)').forEach((e) => { const r = e.getBoundingClientRect(); if (Math.hypot((r.left + r.width / 2 - g.left) / k - In.tip.x, (r.top + r.height / 2 - g.top) / k - In.tip.y) < 30) e.classList.add('on'); }); });

  css.textContent = `.stage{width:min(100vw,calc((100vh - 58px)*1.7778))!important}#bar{height:58px;display:flex;align-items:center;justify-content:safe center;gap:8px;background:#120b2c;color:#d9cff5;font:600 16px 'Noto Sans Thai Looped',sans-serif;white-space:nowrap;overflow-x:auto}
  #bar button{font:inherit;padding:7px 12px;border-radius:9px;border:1px solid #55478a;background:#2a1f55;color:#fff;cursor:pointer}#bar button.on{background:#ffcf4a;color:#3a1030;border-color:#ffcf4a}#bar b{margin-left:12px;color:#ffcf7a}
  .pan{position:absolute;left:636px;top:194px;width:470px;height:426px;padding:14px}.pst{height:142px;border-radius:12px;overflow:hidden;box-shadow:inset 0 0 0 3px var(--gold)}.pst canvas{width:442px!important;height:291px!important;margin-top:-104px}
  .ar{position:absolute;top:56px;min-height:0;width:58px;height:64px;padding:0 0 8px;font-size:52px;line-height:1}.ar.l{left:-10px}.ar.r{right:-10px}
  .mid{display:flex;align-items:center;justify-content:space-between;height:108px;padding:0 6px}.nm{display:flex;align-items:center;gap:12px}.nm b{font-size:36px;white-space:nowrap}.nm .no{flex:none;width:50px;height:50px;border-radius:50%;font-style:normal;font-size:30px;line-height:50px;text-align:center;color:#fff6e2;background:linear-gradient(#ff936a,#cf4038)}
  .sks{display:flex;gap:10px}.sks>span{display:grid;justify-items:center}.sks small{font-size:24px;line-height:1.2;white-space:nowrap}.sks .sk{height:56px!important}.sks small{margin-top:-2px}
  .btn.bigp{width:100%;min-height:82px;font-size:44px}.dots{display:flex;justify-content:space-between;margin-top:20px}.dots button,.g9 button{border:0;font:inherit;color:var(--plum);cursor:none}.dots button{width:42px;height:42px;border-radius:50%;font-size:25px;line-height:1;padding:0;background:#f3d6a6}.dots button:hover,.g9 button:hover{filter:brightness(1.1);translate:0 -2px}.dots .on{background:linear-gradient(#ff936a,#cf4038);color:#fff;box-shadow:0 0 0 3px #fff,0 0 0 6px #cf4038}
  .g9{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.g9 button{position:relative;height:62px;border-radius:13px;display:flex;align-items:center;justify-content:center;gap:10px;color:#fff;font-size:30px;padding:0}.g9 canvas{width:66px;height:56px}.g9 .mouse{background:linear-gradient(#ff9a6a,#d4553c)}.g9 .keys{background:linear-gradient(#6fb0f0,#3a6cc0)}.g9 .file{background:linear-gradient(#a58cf0,#6a50c0)}.g9 .net{background:linear-gradient(#4cc3b4,#1c7a78)}.g9 .all{background:linear-gradient(#ffd05a,#e08a2a)}.g9 .on{box-shadow:0 0 0 4px #fff,0 0 0 8px #e2603a;z-index:1}
  .box{position:absolute;left:640px;top:200px;width:462px;height:416px;padding:22px 24px;display:flex;flex-direction:column;justify-content:space-between}.box .bigp{min-height:124px;font-size:58px}.box .allb{width:100%;min-height:66px;font-size:32px}
  .old{display:flex;align-items:center;gap:14px;height:126px}.old>span:first-child{width:130px}.old canvas{width:190px;height:161px;margin:-34px -30px -8px}.old b{display:block;font-size:38px;line-height:1.35;white-space:nowrap}.old small{font-size:27px;color:#8f3f2a;white-space:nowrap}
  .kb{border-radius:26px;color:#fff3da;background:linear-gradient(rgba(58,34,110,.96),rgba(30,16,70,.96));box-shadow:0 0 0 4px var(--gold),0 0 0 11px #8a4a2c,0 0 0 14px var(--gold),0 20px 26px rgba(20,4,44,.6)}.kb .old small{color:#ffdf9a}
  .kc{padding:0 0 22px}.kc .sky{position:relative;height:158px;padding:10px 24px;border-radius:16px 16px 0 0;color:#fff;text-shadow:0 2px 4px rgba(30,10,60,.6);background:radial-gradient(circle at 20% 60%,rgba(255,224,122,.55),transparent 42%),linear-gradient(#3d2f8e,#a050a4)}.kc .sky::after{content:'';position:absolute;left:0;right:0;bottom:0;height:16px;background:linear-gradient(#4f9a5c,#2f7a4a);border-radius:60% 60% 0 0/100% 100% 0 0}.kc .old{position:relative;z-index:1}.kc .old small{color:#ffe9a8}.kc>.btn{width:calc(100% - 48px);margin:0 24px}.kc .bigp{min-height:112px}
  .p2 .mid{height:104px;margin-top:2px}.p3 .pst{height:172px}.p3 .mid{height:112px}.duo2{display:grid;grid-template-columns:190px 1fr;gap:18px}.duo2 .btn{min-height:88px;padding:0 10px;font-size:28px}.duo2 .bigp{font-size:42px}
  .vol{display:flex;align-items:center;gap:16px}.vol .btn{width:62px;min-height:54px;padding:0;font-size:38px;line-height:1}.vol i{display:flex;align-items:flex-end;gap:8px;height:54px}.vol u{width:26px;border-radius:7px;background:#e3c79c}.vol u.on{background:linear-gradient(#ffcf4a,#f08a2a)}.vol em{font-style:normal;font-size:26px;color:#a34f33;width:40px}
  .tabs{display:flex;justify-content:center;gap:20px;margin-bottom:20px}.tabs .btn{min-width:200px}.pop{position:absolute;right:20px;top:104px;z-index:5;padding:18px 22px;display:flex;align-items:center;gap:20px}.pop .vol em:empty{display:none}
  .intro{position:absolute;left:150px;top:96px;width:980px;height:520px;padding:12px 36px;text-align:center}.intro h2{margin:0;font-size:46px}.yn{display:grid;grid-template-columns:1fr 1fr;gap:34px}.yn>div{border-radius:16px;background:linear-gradient(#5a3f86,#a8649a);padding-bottom:8px}.yn canvas{width:404px;height:240px;margin:6px auto 0}.yn b{display:inline-block;padding:2px 18px;border-radius:12px;color:#fff;font-size:27px}.y{background:#2f8a5a}.n{background:#cf4038}
  .try{display:flex;align-items:center;justify-content:center;gap:70px;margin-top:26px;font-size:36px}.lt{width:56px;height:56px;border-radius:50%;background:#cdb7c4;box-shadow:inset 0 0 0 5px #a98ba0}.lt.on{background:radial-gradient(#fff,#ffe07a 45%,#ffae2e);box-shadow:0 0 26px #ffc13a}`;

  // ---- แถบเลือกแบบ
  const bar = document.createElement('div'); bar.id = 'bar'; document.body.prepend(bar);
  const L = [['เมาส์', 'tip', ['ตอนนี้', '1 โคมใหญ่', '2 ลูกศร', '3 วงเล็ง', '4 ทั้งตัว']], ['หน้าแรก', 'home', ['ตอนนี้', '1', '2', '3', 'ก', 'ข', 'ค']], ['เสียง', 'vol', ['ตอนนี้', '1', '2', '3']]];
  const paint = () => { bar.innerHTML = L.map(([t, k, v]) => `<b>${t}</b>` + v.map((x, i) => `<button data-k="${k}" data-i="${i}" class="${D[k] === i ? 'on' : ''}">${x}</button>`).join('')).join('') + `<b></b><button data-k="card" class="${D.view === 'card' ? 'on' : ''}">การ์ดก่อนเล่น</button>`; };
  D.open = (k, i) => { if (k === 'tip') { setTip(i); if (D.view !== 'egg') { D.view = 'egg'; Game.save.data.at.s1z2 = 1; Game.app.go('play:s1:2:main'); } }
    else { D.view = k === 'card' ? 'card' : k === 'vol' && i === 3 ? 'pop' : k; if (k !== 'card') D[k] = i; const p = k === 'home' || D.view === 'pop' ? 'home' : 'set'; Game.app.go(p); } paint(); };
  bar.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) D.open(b.dataset.k, +b.dataset.i || 0); });
  setTip(2); paint();
})();
