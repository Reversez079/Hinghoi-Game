// ร่าง S20 รอบเมนูกับด่าน 1-3 (1 ม.ค. 2570) วางทับเกมที่ build แล้ว ยังไม่ใช่โค้ดของเกม  ถ่ายภาพด้วย make.js
(function () {
  const Game = window.Game, Art = window.Art, S = Game.screens, H = S.html, T = Game.text, B = Art.board, D = (window.Draft = {}), css = document.createElement('style');
  document.head.append(css); Game.save.write = () => 0; Game.config.news.on = false;
  css.textContent = `
  .ears { position: absolute; left: 0; right: 0; top: 232px; display: flex; justify-content: center; gap: 44px; }
  .ear { width: 330px; height: 376px; padding: 16px 0 18px; flex-direction: column; gap: 4px; font-size: 46px; }
  .ear .epic { display: flex; align-items: center; justify-content: center; gap: 2px; flex: none; height: 224px; } .ear small { font-size: 27px; font-weight: 500; }
  .ear .epic [data-cast] canvas { width: 200px; height: 200px; display: block; } .ear b { line-height: 1.2; } .ear [data-icon] { margin: 0; }
  .duo2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; width: calc(100% - 44px); } .goes .duo2 .btn { width: auto; min-width: 0; min-height: 128px; flex-direction: column;
    font-size: 32px; gap: 0; padding: 6px 0; }
  .talkon { box-shadow: 0 0 0 5px #fff6e2, 0 0 0 11px #e2603a !important; }
  .badge { position: absolute; z-index: 9; width: 54px; height: 54px; display: grid; place-items: center; border-radius: 50%; background: #e2603a; box-shadow: 0 0 0 4px #fff6e2; }
  .ringbox { position: absolute; z-index: 8; border-radius: 20px; box-shadow: 0 0 0 5px #fff6e2, 0 0 0 11px #e2603a; }
  .foot .btn [data-prop] { display: inline-grid; margin: -10px 6px -6px 0; } .foot .btn [data-prop] canvas { width: 46px; height: 54px; }
  .rail .btn .zp { flex: none; width: 74px; height: 64px; overflow: hidden; border-radius: 10px; } .rail .btn .zp canvas { width: 74px; height: 65px; display: block; }
  .rail .btn.zz { gap: 10px; padding: 0 10px; font-size: 25px; }`;
  const go = (n) => Game.app.go(n), ui = () => document.getElementById('ui'), old = { home: H.home, book: H.book };
  // ก: หน้าเลือกก่อนถึงหน้าแรก
  const ear = (k, who, icon, t, s) => `<button class="btn ear${k ? ' go' : ''}"><span class="epic"><span data-cast="${who}"></span>${S.icon(icon, 104)}</span><b>${t}</b><small>${s}</small></button>`;
  D.choose = () => { H.map = () => `<h1 class="title"></h1><div class="ears">${ear(1, 'wib:happy:170', 'sound', 'มีเสียง', 'วิบพูดให้ฟัง')}${
    ear(0, 'wab:happy:170', 'mute', 'ไม่มีเสียง', 'ดูภาพ แล้วทำตาม')}</div>`; go('map'); };
  // ข: เลือกในกรอบเล่นเลยของหน้าแรก
  D.inside = () => { H.home = () => old.home().replace(/<button class="btn go big".*?<\/button>/s, `<div class="duo2"><button class="btn go">${S.icon('sound', 62)}เล่นมีเสียง</button><button
    class="btn go">${S.icon('mute', 62)}เล่นไม่มีเสียง</button></div>`); go('home'); };
  const pics = (h) => [['hp post', 'post'], ['hp sky', 'sky'], ['hp wab', 'wab']].reduce((t, [c, p]) => t.replace(new RegExp(`(<button class="btn ${c}"[^>]*>)`),
    `$1<span data-prop="${p}:46:54"></span>`), h);
  D.home = () => { H.home = () => pics(old.home()); go('home'); };
  D.book = () => { H.book = (a) => old.book(a).replace(/(<button class="btn)([^>]*data-go="zone:(s\d):(\d)"[^>]*><span class="no">\d<\/span>)/g,
    '$1 zz$2<span class="zp" data-way="$3z$4:main"></span>'); go('book:s1'); };
  // ของที่กำลังพูดถึง: วงส้มรอบปุ่มกับรูปลำโพง
  const badge = (x, y) => { const b = document.createElement('div'), v = Art.paperUI.icon('sound', 36, '#fff6e2'); v.style.width = v.style.height = '36px'; b.className = 'badge'; b.append(v); b.style.left = x - 27 + 'px';
    b.style.top = y - 27 + 'px'; ui().firstElementChild.append(b); };
  D.talk = (q) => { const e = document.querySelector(q), r = e.getBoundingClientRect(); e.classList.add('talkon'); badge(r.right - 6, r.top + 6); };
  D.box = (x, y, w, h) => { const b = document.createElement('div'); b.className = 'ringbox'; Object.assign(b.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
    ui().firstElementChild.append(b); badge(x + w, y); };
  // ป้ายที่เป้าในด่าน 1 มีรูปท่า: เมาส์กับลูกศรสี่ทาง และเมาส์นิ่งกับนาฬิกา
  const sign = B.putSign; B.putSign = (c, x, y, side, word, how) => { D.sign = [x, y, side, word]; return sign(c, x, y, side, word, D.pic && !how && /บินไป|หยุดนิ่ง/.test(word)
    ? (/บินไป/.test(word) ? 'move' : 'still') : how); };
  // หยุดนิ่ง: เมาส์กับวงแหวนที่กำลังเต็ม แบบเดียวกับวงรอบไข่
  const mouse = B.mouse, still = B.putSign; B.putSign = (c, x, y, side, word, how) => { still(c, x, y, side, word, how); if (!D.pic || !/หยุดนิ่ง/.test(word)) return;
    const w = B.width(c, word, 31) + 78, mx = (side === 'left' ? x - w - 24 : side === 'right' ? x + 24 : x - w / 2) + 40, my = side === 'up' ? y - 62 : side === 'down' ? y + 62 : y;
    c.save(); c.lineCap = 'round'; [['#e9c9a0', 7, 6.283], ['#f09a1e', 7, 4.5]].forEach(([k, l, a]) => { c.strokeStyle = k; c.lineWidth = l; c.beginPath(); c.arc(mx, my, 31, -1.571, a - 1.571); c.stroke(); }); c.restore(); };
  // แฟ้มมีรูปโผล่ เหมือนแฟ้มที่มีรูปอยู่ข้างในของ Windows 11
  const IN = { สวน: '<path d="M24 5c7 0 10 5 9 9 3 5-2 9-7 8v6h-4v-6c-5 1-10-3-7-8-1-4 2-9 9-9z" fill="#3fa85c"/>',
    ตลาด: '<path d="M10 7h28v7H10z" fill="#e2603a"/><path d="M15 7h6v7h-6zM27 7h6v7h-6z" fill="#fff"/><path d="M12 14h24v12H12z" fill="#ffe2b4"/>',
    ของฝาก: '<rect x="12" y="10" width="24" height="18" fill="#e8596a"/><path d="M22 6h4v22h-4zM12 15h24v4H12z" fill="#ffe07a"/>' };
  D.folders = () => document.querySelectorAll('#desk [data-id]').forEach((e) => { const s = e.querySelector('svg'), p = IN[e.dataset.id]; if (!s || !p || s.dataset.in) return;
    s.outerHTML = Art.deskSvg('<path d="M4 12a4 4 0 0 1 4-4h10l5 6h17a4 4 0 0 1 4 4v8H4z" fill="#d98a1f"/><rect x="8" y="3" width="32" height="28" rx="2" fill="#fff"/>' + p
      + '<path d="M4 25h40v13a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#ffc83d"/>'); });
  D.mini = (k) => `<span style="display:inline-block;width:62px;height:62px;vertical-align:middle">${Art.deskSvg('<path d="M4 12a4 4 0 0 1 4-4h10l5 6h17a4 4 0 0 1 4 4v8H4z" fill="#d98a1f"/><rect x="8" y="3" width="32" height="28" rx="2" fill="#fff"/>'
    + IN[k] + '<path d="M4 25h40v13a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#ffc83d"/>')}</span>`;
})();
