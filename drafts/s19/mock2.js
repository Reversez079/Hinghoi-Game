// ร่างรอบ S19 ครั้งที่สาม (28 ธ.ค. 2569) วางทับเกมที่ build แล้ว: หน้าแรกแบบ ค ที่จัดระยะใหม่ ตัวชี้ให้เลือก 3 แบบ และการ์ดเปลี่ยนภาษา ยังไม่ใช่โค้ดของเกม
(function () {
  const Game = window.Game, Art = window.Art, S = Game.screens, H = S.html, T = Game.text, W = T.menu, V = Art.view, U = Art.board, st = T.stages, btn = S.btn,
    ui = document.getElementById('ui'), css = document.createElement('style'), D = (window.Draft = { gap: 1, stage: 0, pick: 0, card: null });
  document.head.append(css); Game.config.news.on = false; Game.save.write = () => 0;

  // ---- ตัวชี้  tip = จุดที่ชี้จริง  หน่วย 100 = ขนาดตัวชี้
  const wib = (c, m, x, y, k) => c.drawImage(Art.paperDuo('wib', m, 112, 0, false).img, x - 90 * k, y - 90 * k, 180 * k, 180 * k),
    poly = (c, a) => { c.beginPath(); a.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...p)); c.closePath(); },
    star = (c, x, y, r, line) => { const a = []; for (let i = 0; i < 10; i++) { const q = i % 2 ? r * 0.5 : r; a.push([x + Math.sin(i * 0.628) * q, y - Math.cos(i * 0.628) * q]); }
      c.lineJoin = 'round'; poly(c, a); c.lineWidth = line; c.strokeStyle = '#5a1f3c'; c.stroke(); const g = c.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, '#ffffff');
      g.addColorStop(0.45, '#fff0a0'); g.addColorStop(1, '#ffbe3a'); c.fillStyle = g; c.fill(); };
  const PTR = (D.ptr = {
    main: { tip: [-50, -50], draw: (c, m) => c.drawImage(Art.paperDuo('wib', m, 112, 0, true).img, -90, -90, 180, 180) },
    old: { tip: [-58, -40], draw: (c, m) => { c.drawImage(Art.oldDuo('wib', m, 112, 0, true).img, -90, -90, 180, 180); star(c, -58, -40, 21, 8); } },
    comet: { tip: [-50, -50], draw: (c, m) => { c.lineCap = 'round'; [['#ffd23c', -34, -24, 14, 22, 11], ['#ff8a5c', -24, -36, 26, 6, 8], ['#66d9e8', -38, -14, -2, 30, 8]].forEach(([k, x, y, a, b, w]) => {
      c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + a) / 2 - 3, (y + b) / 2 + 4, a, b); c.stroke(); }); wib(c, m, 26, 32, 0.62); star(c, -50, -50, 27, 9); } },
    glove: { tip: [-44, -56], draw: (c, m) => { wib(c, m, 36, 40, 0.5); c.save(); c.translate(-44, -56); c.rotate(-0.3); c.lineJoin = 'round'; const P = new Path2D(
      'M-8 7Q-8-1 0-1Q8-1 8 7L8 31Q12 27 17 29Q21 30 21 34Q26 31 30 34Q33 36 33 40Q38 39 40 43Q42 46 41 54Q40 68 31 74L4 74Q-4 66-10 56L-20 42Q-22 36-17 34Q-12 33-8 40Z');
      c.lineWidth = 9; c.strokeStyle = '#5a1f3c'; c.stroke(P); const g = c.createLinearGradient(0, 0, 0, 74); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e3e6f8'); c.fillStyle = g; c.fill(P);
      c.lineWidth = 3; c.strokeStyle = '#b7a6c8'; [[8, 31, 8, 44], [21, 35, 21, 46], [33, 41, 32, 50]].forEach(([a, b, x, y]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke(); });
      c.beginPath(); c.roundRect(0, 70, 36, 15, 5); c.lineWidth = 7; c.strokeStyle = '#5a1f3c'; c.stroke(); c.fillStyle = '#e0503c'; c.fill(); c.restore(); } },
    plain: { tip: [-50, -50], draw: (c) => { c.save(); c.translate(-50, -50); c.scale(1.45, 1.45); c.lineJoin = 'round'; poly(c, [[0, 0], [0, 50], [11.5, 39.5], [20, 59], [30, 54.5], [21.5, 36], [37, 35]]);
      c.lineWidth = 7; c.strokeStyle = '#5a1f3c'; c.stroke(); const g = c.createLinearGradient(0, 0, 0, 55); g.addColorStop(0, '#fff6c0'); g.addColorStop(1, '#ffb52e'); c.fillStyle = g; c.fill(); c.restore(); } }
  });
  // วาดลงช่อง: ไข่ในรัง ปลายตัวชี้แตะกลางไข่
  const show1 = (v, k) => { const c = v.getContext('2d'), p = PTR[k], z = v.width / 300; c.scale(z, z); c.save(); c.translate(120, 108); c.save(); c.translate(0, 78); c.scale(1.2, 1.2); Art.paperProps.nest(c);
    c.restore(); c.scale(1.12, 1.12); Art.paperProps.egg(0)(c); c.restore(); const s = 1.3; c.save(); c.translate(120 - p.tip[0] * s, 108 - p.tip[1] * s); c.scale(s, s); p.draw(c, 'happy'); c.restore(); };

  // ---- หน้าแรกแบบ ค: ระยะจากม่านสองข้างเท่ากัน
  const two = () => Game.players.two(), who = (k, t, on) => `<button class="pick p${k}" data-go="mode:${k}" data-who="${k}" aria-pressed="${on}"><span class="btn${on ? ' go' : ''}">${t}</span></button>`;
  const home = () => { const i = D.stage, s = st[i]; return `<h1 class="title" aria-label="${T.name}"></h1><div class="nook">${S.sq('set', 'gear', T.set, '')}${S.sound()}</div>${who(1, T.one, !two())}${who(2, T.two, two())}
    <div class="card box${D.gap ? ' even' : ''}"><div class="scn"><span data-face="${s.who || 'star'}"></span><span><b>${W.stage(i + 1, s.s)}</b><small>${W.train(W.long[i])}</small></span></div>
    <button class="btn go bigp" data-go="map">${S.icon('play', 46)}${W.play}</button>${btn('map', 'ดูทุกด่าน', 'map', 'allb')}</div>
    <div class="foot">${btn('post', T.specials[0].n, '', 'hp post')}${btn('soon', T.specials[1].n, '', 'hp sky')}${btn('ask', T.ask, '', 'hp wab')}${btn('fresh', T.fresh, 'again')}</div>`; };

  // ---- ตั้งค่า แท็บเมาส์
  const three = () => D.set.map((k, i) => `<button class="mp${i === D.pick ? ' on' : ''}"><canvas data-ptr="${k}" width="500" height="430"></canvas><b>${D.names[k]}</b></button>`).join('');
  D.set = ['main', 'old', 'comet']; D.names = { main: 'ลูกศร', old: 'ไม้แสง', comet: 'ดาวหาง', glove: 'ถุงมือ', plain: 'ลูกศรล้วน' };
  const mouse = () => `${S.sq('home', 'home', T.home, 'tl')}${S.sound()}<div class="hang card panel tight sheets"><h2>${T.setTitle}</h2><div class="picks">${[...T.setTabs, 'เมาส์'].map((t, i) =>
    btn('set:' + Math.min(i, 1), t, '', i === 2 ? 'go' : '')).join('')}</div><div class="mps">${three()}</div></div>${btn('teach', T.lesson.teach, '', 'toteach')}`;

  // ---- การ์ดเปลี่ยนภาษา: กดปุ่มเปลี่ยน แล้วพิมพ์ ด ดูว่าตัวหนังสือเปลี่ยน ผ่านจากตัวที่ได้จริง
  const DX = 190, DY = 442, mid = (n) => { const [x, y, w, h] = U.keyBox(n); return [x - DX + w / 2, y - DY + h / 2]; };
  const card = () => { const k = D.card, chip = (s, on) => `<span class="tv${on ? ' on' : ''}${s ? '' : ' wait'}"><b>${s ? s[0] : '?'}</b><small>${s ? s[1] : 'รอดู'}</small></span>`;
    return `<div class="dim"></div><div class="card nw wide lg"><span class="new">${k.n} จาก 2</span><h2>${k.h}</h2><div class="pz" style="left:26px;transform:scale(1.06);transform-origin:432px 0"><canvas data-kb width="1872" height="636" style="width:936px;height:318px"></canvas></div>
      <div class="ab">${chip(k.from, 0)}<i>➜</i>${chip(k.to, k.ok)}</div><p class="sy${k.bad ? ' bad' : ''}">${k.say}</p></div>`; };
  const keys = (v) => { const k = D.card, c = v.getContext('2d'); c.scale(2, 2); c.save(); c.translate(-DX, -DY); U.keyboard(c, { hot: [...k.keys, 'f'], lang: 'th', dim: 1 }); c.restore();
    [[k.keys, 1], [['f'], 2]].forEach(([a, n]) => { const p = a.map(mid), x = p[0][0] + (a.length > 1 ? 40 : 0), y = p[0][1] + (n === 1 && a.length === 1 ? 50 : -46); p.forEach(([px, py]) => { c.strokeStyle = '#5a1f3c';
      c.lineWidth = 5; if (a.length > 1) { c.beginPath(); c.moveTo(x, y); c.lineTo(a.length > 1 && px > x ? x + 110 : px, py - 20); c.stroke(); } }); c.fillStyle = '#5a1f3c'; c.beginPath(); c.arc(x, y, 25, 0, 7); c.fill(); c.fillStyle = k.now === n ? '#ffcf4a' : '#fff3da';
      c.beginPath(); c.arc(x, y, 21, 0, 7); c.fill(); U.text(c, '' + n, x, y + 11, 32, '#5a1f3c'); }); };

  const paint = () => { ui.querySelectorAll('[data-ptr]').forEach((v) => show1(v, v.dataset.ptr)); ui.querySelectorAll('[data-kb]').forEach(keys); };
  D.home = () => { H.home = home; Game.app.go('home'); }; D.mouse = () => { H.set = mouse; Game.app.go('set'); paint(); }; D.lang = (k) => { D.card = k; H.set = card; Game.app.go('set'); paint(); }; D.show1 = show1;
  css.textContent = `.box{position:absolute;left:640px;top:200px;width:462px;height:416px;padding:0 0 22px;display:flex;flex-direction:column;justify-content:space-between;align-items:center}.box.even{left:644px;width:426px;height:404px}
  .box .btn{width:calc(100% - 44px)}.box .bigp{min-height:116px;font-size:56px}.box .allb{min-height:64px;font-size:32px}
  .scn{position:relative;box-sizing:border-box;width:100%;height:150px;padding:8px 14px;display:flex;align-items:center;gap:6px;border-radius:16px 16px 0 0;overflow:hidden;color:#fff;text-shadow:0 2px 4px rgba(30,10,60,.6);background:radial-gradient(circle at 20% 60%,rgba(255,224,122,.55),transparent 42%),linear-gradient(#3d2f8e,#a050a4)}
  .scn::after{content:'';position:absolute;left:-5%;right:-5%;bottom:-16px;height:30px;border-radius:50%;background:#3f8f58}.scn>span{position:relative;z-index:1}.scn>span:first-child{width:104px;flex:none}.scn canvas{width:164px;height:139px;margin:-22px -26px -12px}
  .scn b{display:block;font-size:34px;line-height:1.35;white-space:nowrap}.scn small{font-size:24px;color:#ffe7a6;white-space:nowrap}
  .mps{display:flex;justify-content:center;gap:20px}.mp{border:0;padding:8px 8px 6px;border-radius:18px;background:#f3dcb4;font:inherit;color:var(--plum);cursor:none}.mp canvas{display:block;width:238px;height:205px;border-radius:12px;background:linear-gradient(#5a3f86,#a8649a)}
  .mp b{font-size:30px;line-height:46px}.mp.on{background:linear-gradient(#ffe07a,#ffb03a);box-shadow:0 0 0 5px #b8602a}.picks .btn{min-width:190px}
  .lg .ab{position:absolute;right:30px;top:92px;display:flex;align-items:center;gap:14px}.lg .ab i{font-style:normal;font-size:40px}.lg h2{text-align:left;padding-left:180px;font-size:44px}
  .tv{display:grid;justify-items:center;align-content:center;width:112px;height:104px;border-radius:14px;background:#2a1f55;color:#fff;box-shadow:0 0 0 5px #8a6a4a}.tv b{font-size:52px;line-height:1.15}.tv small{font-size:24px;line-height:1.1}.tv.on{background:#2f8a5a;box-shadow:0 0 0 5px #ffcf4a}.tv.wait{opacity:.75}
  .lg{height:560px!important}.lg .ab{top:12px}.lg .pz{top:136px}.sy{position:absolute;left:0;right:0;bottom:34px;margin:0;text-align:center;font-size:42px;line-height:1.5}.sy.bad{color:#b8342c}`;
})();
