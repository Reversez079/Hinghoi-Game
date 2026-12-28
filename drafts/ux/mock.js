// ร่าง UX/UI รอบ 28 ธ.ค. 2569 วางทับเกมจริง (รันผ่าน shot.js) ยังไม่ใช่โค้ดของเกม
(function () {
  const Game = window.Game, Art = window.Art, S = Game.screens, H = S.html, T = Game.text, U = Art.board, I = Art.deskIcons, D = (window.Draft = {});
  Game.save.data.opt.sound = 1; const css = document.createElement('style'); document.head.append(css);
  // ฝึกอะไร [ประโยคสั้น, ภาพทักษะ]
  const K = [['ชี้ และคลิก', 'm:left'], ['เคาะ หมุนล้อ', 'm:double'], ['จับแล้วลาก', 'm:hold'], ['พิมพ์สองภาษา', 'k'], ['เปิดปิดหน้าต่าง', 'i:win'],
    ['ตั้งชื่อ บันทึก', 'i:folder'], ['เข้าเว็บ ค้นหา', 'i:web'], ['แท็บ รหัสผ่าน', 'i:tabs'], ['ทำงานจริงเอง', 'star']];
  const st = T.stages, DONE = 0, NEXT = 1; // ตัวอย่าง: จบด่าน 1 แล้ว
  const win = (tabs) => `<svg viewBox="0 0 64 64"><rect x="5" y="9" width="54" height="46" rx="6" fill="#fff" stroke="#3a78c8" stroke-width="4"/><path d="M7 11h50v12H7z" fill="#8fc0f4"/>${tabs
    ? '<path d="M9 11h18v12H9z" fill="#fff"/><path d="M31 13h16v10H31z" fill="#cfe4fb"/><path d="M14 33h36M14 42h24" stroke="#9aa6bf" stroke-width="4"/>'
    : '<path d="M40 13l6 7m0-7l-6 7" stroke="#d9403a" stroke-width="3.5"/><path d="M22 39h20m-6-6l7 6-7 6" fill="none" stroke="#e2603a" stroke-width="4"/>'}</svg>`;
  const keys = `<svg viewBox="0 0 64 64"><rect x="3" y="15" width="58" height="36" rx="7" fill="#eef2fb" stroke="#4a5f9a" stroke-width="4"/>
    <g fill="#5f78b8">${[0, 1, 2, 3, 4].map((i) => `<rect x="${10 + i * 9.4}" y="22" width="6.4" height="6.4" rx="1.6"/>`).join('')}${[0, 1, 2, 3].map((i) =>
    `<rect x="${14 + i * 9.4}" y="31" width="6.4" height="6.4" rx="1.6"/>`).join('')}<rect x="19" y="40" width="26" height="6" rx="2"/></g></svg>`;
  const sk = (k, px) => { const [a, b] = k.split(':'); return `<span class="sk" style="width:${px}px;height:${px}px">${a === 'm' ? `<span data-m="${b}" data-s="${px}"></span>`
    : a === 'k' ? keys : a === 'star' ? `<i data-star="1"></i>` : b === 'win' ? win() : b === 'tabs' ? win(1) : I[b]}</span>`; };
  const paint = () => { document.querySelectorAll('[data-m]').forEach((e) => { const s = +e.dataset.s, [v, c] = Art.paper.canvas(s, s); c.translate(s / 2, s * 0.6); c.scale(s / 150, s / 150);
    U.mouse(c, 0, 0, 1, e.dataset.m); v.style.cssText = `width:${s}px;height:${s}px`; e.append(v); });
  document.querySelectorAll('[data-cast]').forEach((e) => { const [w, mood, s] = e.dataset.cast.split(':'), z = +s * Art.PAPER_PAD, v = Art.paper.canvas(+s * 1.3, +s * 1.3);
    v[1].drawImage(Art.paperDuo(w, mood, +s, 0, false).img, s * 0.65 - z / 2, s * 0.65 - z / 2, z, z); v[0].style.cssText = `width:${s * 1.3}px;height:${s * 1.3}px`; e.append(v[0]); });
  document.querySelectorAll('.title canvas').forEach((v) => { v.style.width = '1280px'; }); };
  const show = (html, style) => { css.textContent = BASE + style; H.mock = () => html; Game.app.page = 'mock'; S.show(document.getElementById('ui'), 'mock'); paint(); };
  const bar = S.bar('home', 'home', ''), snd = S.sq('sound', 'sound', 'เสียง', 'tr'), btn = S.btn;
  const BASE = `.scr{font-weight:700}.sk{display:inline-grid;place-items:center;flex:none}.sk svg{width:82%;height:82%}.sk canvas{display:block}.sk i canvas{width:100%!important;height:100%!important}.sk i{display:block;width:100%;height:100%}.now{background:var(--grain),linear-gradient(#ffe07a,#ffb03a)!important}
    .tag{position:absolute;padding:0 16px;font-size:25px;line-height:38px;color:#fff6e2;background:linear-gradient(#3fb3ae,#14686f);border-radius:11px;box-shadow:0 0 0 3px var(--gold),0 5px 10px rgba(20,4,44,.5);white-space:nowrap}
    .num{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;background:linear-gradient(#ff936a,#cf4038);color:#fff6e2;font-size:27px;flex:none}.scr small{font-family:'Noto Sans Thai Looped';font-weight:600}`;
  const seg = `<span class="seg who"><button class="btn" aria-pressed="true">${T.one}</button><button class="btn" aria-pressed="false">${T.two}</button></span>`;

  // ---- หน้าแรก
  D.homeA = () => show(`<h1 class="title"></h1>${snd}<div class="card what">ฝึกใช้เมาส์ พิมพ์ และใช้คอม</div>
    <div class="pick" style="left:178px"><span class="act" data-cast="wib:happy:184"></span><span class="btn go">${T.one}</span></div>
    <div class="pick" style="left:730px"><span class="act" data-cast="wib:normal:160"></span><span class="act b" data-cast="wab:normal:160"></span><span class="btn go">${T.two}</span></div>
    <div class="foot">${btn('', 'ลานซ้อมพิมพ์', 'keys')}${btn('', '<b style="color:#c9484e;font-size:38px;line-height:1">?</b> ถามวับ', '')}${btn('', T.set, 'gear')}</div>`,
  `.what{position:absolute;left:50%;top:230px;translate:-50% 0;padding:2px 26px 4px;font-size:29px}.pick .act{position:absolute;left:66px;top:0}.pick .act+.act{left:180px}.pick:nth-of-type(3) .act:first-child{left:-6px}`);
  D.homeB = () => show(`<h1 class="title"></h1>${snd}
    <div class="duo"><span data-cast="wib:happy:200"></span><span data-cast="wab:happy:190"></span></div>
    <div class="play card"><div class="tag">ต่อจากเมื่อกี้</div><div class="row1"><span class="fc" data-face="mole"></span><span><b>ด่าน 2 ช่างเคาะ</b><small>ฝึก เคาะ 2 ที และหมุนล้อ</small></span>${sk('m:double', 92)}</div>
      <button class="btn go big">${`<span data-icon="play" data-px="54"></span>`}เล่นเลย</button><div class="row2">${seg}</div></div>
    <div class="foot">${btn('', T.pick, 'map')}${btn('', 'ลานซ้อมพิมพ์', 'keys')}${btn('', T.set, 'gear')}</div>`,
  `.duo{position:absolute;left:170px;top:300px;display:flex}.duo span+span{margin-left:-52px}.play{position:absolute;left:620px;top:262px;width:486px;height:340px;padding:30px 24px 0;text-align:center}
    .play .tag{left:24px;top:-20px}.row1{display:flex;align-items:center;gap:8px;text-align:left}.row1 b{display:block;font-size:35px;line-height:1.35}.row1 small{font-size:24px;white-space:nowrap}.fc canvas{width:94px;height:80px}
    .row1 .sk{margin-left:auto}.big{width:100%;min-height:104px;font-size:54px;margin:14px 0 18px}.who .btn{min-height:56px}`);
  D.homeB2 = () => { D.homeB(); const scr = document.querySelector('#ui .scr'); scr.insertAdjacentHTML('beforeend', '<button class="btn nav sq tl"><b class="q">?</b></button>');
    scr.querySelector('.foot').innerHTML = `<button class="btn">เลือกด่าน</button><button class="btn hp" style="--c:#ff8a66,#c93a3a">ไปรษณีย์</button><button class="btn hp" style="--c:#5a62d0,#2a2a7a">หอดูดาว</button><button class="btn hp" style="--c:#3fc4d8,#146f94">ถามวับ</button><button class="btn">ลานซ้อม</button><button class="btn">ตั้งค่า</button>`;
    css.textContent += '.foot{gap:18px!important}.hp{color:#fff!important;background:linear-gradient(var(--c))!important}'; };
  D.homeC = () => show(`<h1 class="title"></h1>${snd}<div class="card what">วันนี้อยากฝึกอะไร</div>
    <div class="doors">${[['เมาส์', 'ด่าน 1 2 3', 'm:left', 'chick'], ['พิมพ์', 'ด่าน 4 และลานซ้อม', 'k', 'worm'], ['โปรแกรม ไฟล์', 'ด่าน 5 6', 'i:folder', 'hamster'], ['อินเทอร์เน็ต', 'ด่าน 7 8', 'i:web', 'crab']]
      .map(([a, b, k, f], i) => `<div class="card door${i ? '' : ' now'}">${i ? '' : '<div class="tag">เริ่มตรงนี้</div>'}${sk(k, 128)}<b>${a}</b><small>${b}</small><span class="f" data-face="${f}"></span></div>`).join('')}</div>
    <div class="foot">${seg}${btn('', 'ดูทุกด่าน', 'map')}${btn('', T.set, 'gear')}</div>`,
  `.what{position:absolute;left:50%;top:226px;translate:-50% 0;padding:2px 26px 4px;font-size:31px}.doors{position:absolute;left:184px;top:300px;display:grid;grid-template-columns:repeat(4,212px);gap:21px}
    .door{position:relative;height:304px;padding:14px 6px 0;text-align:center}.door b{display:block;font-size:29px;line-height:1.35;margin-top:2px}.door small{font-size:24px;line-height:1.3}.door .f canvas{width:88px;height:74px;margin:2px auto 0}.door .tag{left:50%;translate:-50% 0;top:-22px}`);

  // ---- เลือกด่าน
  const got = (i) => `<span class="g">${[0, 1, 2, 3].map((k) => `<i data-star="${+(i === DONE)}"></i>`).join('')}</span>`;
  const side = (y) => `<div class="side" style="top:${y}px"><button class="btn nav">${'ไปรษณีย์'}</button><button class="btn nav">หอดูดาว</button><button class="btn nav">เช็กฝีมือ</button></div>`;
  D.mapA = () => show(`${bar.replace(/data-icon="mute"/, 'data-icon="sound"')}<div class="hang card goal">เลือกด่าน</div><div class="ga">${st.map((s, i) => `<div class="card c${i === NEXT ? ' now' : ''}">
      ${i === NEXT ? '<div class="tag">ต่อไป</div>' : ''}<span class="num">${i + 1}</span><span class="fc" data-face="${s.who || 'star'}"></span><span class="t"><b>${s.s}</b><small>${K[i][0]}</small></span>${sk(K[i][1], 62)}${i === DONE ? '<span class="ok">✓</span>' : ''}</div>`).join('')}</div>
    <div class="foot">${btn('', 'ไปรษณีย์', '')}${btn('', 'หอดูดาว', '')}${btn('', 'เช็กฝีมือ', '')}</div>`,
  `.ga{position:absolute;left:98px;top:114px;display:grid;grid-template-columns:repeat(3,348px);gap:24px 20px}.c{position:relative;height:148px;display:flex;align-items:center;padding:0 8px 0 6px;gap:2px}.c .num{position:absolute;left:-12px;top:-12px}
    .c .fc canvas{width:100px;height:85px}.c .t{flex:1}.c .t b{display:block;font-size:30px;line-height:1.35}.c .t small{display:block;white-space:nowrap;font-size:24px;line-height:1.3;color:#8f3f2a}.c .sk{margin-right:2px}.c .tag{left:120px;top:-22px}
    .ok{position:absolute;right:-8px;bottom:-8px;width:44px;height:44px;border-radius:50%;background:#2f8a5a;color:#fff;text-align:center;line-height:42px;font-size:30px;box-shadow:0 0 0 3px var(--gold)}`);
  // ถนนในเมือง
  const P = [[150, 250], [330, 190], [520, 232], [700, 176], [890, 214], [1078, 292], [900, 398], [690, 372], [470, 398]];
  D.mapB = () => show(`${bar.replace(/data-icon="mute"/, 'data-icon="sound"')}<div class="hang card goal">ปลุกเมืองทีละบ้าน</div>
    <svg class="road" viewBox="0 0 1280 720"><path d="M${P.map((p) => p.join(' ')).join('L')}" fill="none" stroke="#2a1650" stroke-opacity=".6" stroke-width="54" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M${P.map((p) => p.join(' ')).join('L')}" fill="none" stroke="#c99a6a" stroke-width="42" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M${P.map((p) => p.join(' ')).join('L')}" fill="none" stroke="#fff3d0" stroke-width="5" stroke-dasharray="14 16"/><path d="M${P[0].join(' ')}L${P[1].join(' ')}" stroke="#ffd75a" stroke-width="42" stroke-linecap="round"/></svg>
    ${P.map(([x, y], i) => `<div class="n${i === NEXT ? ' on' : i === DONE ? ' lit' : ''}" style="left:${x}px;top:${y}px"><span class="disc"><span data-face="${st[i].who || 'star'}"></span></span><span class="num">${i + 1}</span><b class="card">${st[i].s}</b></div>`).join('')}
    <span class="wibhere" data-cast="wib:happy:86"></span>
    <div class="card info"><span class="fc" data-face="mole"></span><span class="t"><b>ด่าน 2 ช่างเคาะ</b><small>ด่านนี้ฝึก 3 อย่าง</small></span>
      ${[['m:double', 'เคาะ 2 ที'], ['m:wheel', 'หมุนล้อ'], ['m:right', 'คลิกขวา']].map(([k, t]) => `<span class="sks">${sk(k, 84)}<small>${t}</small></span>`).join('')}<button class="btn go">เล่นด่านนี้</button></div>
    <div class="foot">${btn('', 'ไปรษณีย์', '')}${btn('', 'หอดูดาว', '')}${btn('', 'เช็กฝีมือ', '')}</div>`,
  `.road{position:absolute;inset:0}.n{position:absolute;translate:-50% -50%;text-align:center}.disc{display:grid;place-items:center;width:118px;height:118px;border-radius:50%;background:linear-gradient(#7d6a9a,#54447a);box-shadow:0 0 0 4px var(--kraft),0 8px 14px rgba(20,4,44,.6)}
    .disc canvas{width:104px;height:88px}.n:not(.on):not(.lit) .disc canvas{filter:brightness(.78) saturate(.75)}.lit .disc{background:linear-gradient(#fff3b8,#ffd05a);box-shadow:0 0 0 4px var(--gold),0 0 34px #ffd75a}.on .disc{background:linear-gradient(#ffe07a,#ffb03a);box-shadow:0 0 0 7px #fff3d0,0 0 0 11px #e2603a,0 0 30px #ffd75a}
    .n b{position:absolute;left:50%;top:104px;translate:-50% 0;padding:0 14px;font-size:25px;line-height:36px;border-radius:10px;white-space:nowrap}.n .num{position:absolute;left:-10px;top:-8px}.on b{background:var(--grain),linear-gradient(#ffe07a,#ffb03a)}
    .wibhere{position:absolute;left:356px;top:78px}.info{position:absolute;left:104px;top:494px;width:1072px;height:128px;display:flex;align-items:center;gap:14px;padding:0 24px 0 10px}.info .fc canvas{width:120px;height:102px}.info .t{flex:1}.info .t b{display:block;font-size:34px;line-height:1.3}
    .info .t small{font-size:26px;color:#8f3f2a}.sks{text-align:center;width:112px}.sks .sk{margin-bottom:-8px}.sks small{display:block;font-size:24px;line-height:1.2;white-space:nowrap}.info .btn{font-size:33px;min-height:84px;margin-left:12px}`);
  D.mapC = () => show(`${bar.replace(/data-icon="mute"/, 'data-icon="sound"')}<div class="hang card goal">เลือกด่าน</div>
    <div class="gc">${[['เมาส์', 'm:left', [0, 1, 2], '#ff9a6a,#d4553c'], ['แป้นพิมพ์', 'k', [3], '#6fb0f0,#3a6cc0'], ['โปรแกรม ไฟล์', 'i:folder', [4, 5], '#a58cf0,#6a50c0'], ['อินเทอร์เน็ต', 'i:web', [6, 7], '#4cc3b4,#1c7a78'], ['ใช้ทุกอย่าง', 'star', [8], '#ffd05a,#e08a2a']]
      .map(([t, k, l, col]) => `<div class="grp" style="grid-column:span ${l.length};--g:linear-gradient(${col})"><div class="hd">${sk(k, 60)}<b>${t}</b></div><div class="in2">${l.map((i) =>
        `<div class="card c${i === NEXT ? ' now' : ''}">${i === NEXT ? '<div class="tag">ต่อไป</div>' : ''}<span class="num">${i + 1}</span><span class="fc" data-face="${st[i].who || 'star'}"></span><b>${st[i].s}</b><small>${['คลิก', 'เคาะ หมุนล้อ', 'ลาก', 'พิมพ์', 'หน้าต่าง', 'บันทึกไฟล์', 'เข้าเว็บ', 'แท็บ รหัส', 'ทำป้าย'][i]}</small>${i === DONE ? '<span class="ok">✓</span>' : ''}</div>`).join('')}</div></div>`).join('')}
</div>
    <div class="foot">${btn('', 'ลานซ้อมพิมพ์', 'keys')}${btn('', 'ไปรษณีย์', '')}${btn('', 'หอดูดาว', '')}${btn('', 'เช็กฝีมือ', '')}</div>`,
  `.gc{position:absolute;left:92px;top:112px;width:1096px;display:grid;grid-template-columns:repeat(5,1fr);gap:18px 14px}.grp{border-radius:20px;background:var(--g);padding:2px 12px 14px;box-shadow:0 0 0 3px var(--gold),0 8px 16px rgba(20,4,44,.5)}.hd{display:flex;align-items:center;gap:8px;height:58px;color:#fff;font-size:29px;white-space:nowrap;text-shadow:0 2px 3px rgba(40,10,40,.45)}.hd .sk{scale:.92}
    .in2{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:14px}.in2 .c{position:relative;height:166px;text-align:center;padding-top:4px;display:block}.in2 .fc canvas{width:112px;height:92px;margin:0 auto}.in2 b{display:block;font-size:27px;line-height:1.3}.in2 small{display:block;font-size:24px;line-height:1.3;color:#8f3f2a;white-space:nowrap}
    .in2 .num{position:absolute;left:-7px;top:-9px}.in2 .tag{right:-6px;top:-16px}.ex{grid-auto-flow:row;gap:12px}.ex .btn{min-height:50px;padding:0 6px;font-size:26px}
    .ok{position:absolute;right:-6px;bottom:-8px;width:40px;height:40px;border-radius:50%;background:#2f8a5a;color:#fff;line-height:38px;font-size:27px;box-shadow:0 0 0 3px var(--gold)}`);

  // ---- หน้าเลือกด่านแบบ ค รอบสอง: ไปรษณีย์ หอดูดาว ถามวับ เด่นขึ้น
  const SHORT = ['คลิก', 'เคาะ หมุนล้อ', 'ลาก', 'พิมพ์', 'หน้าต่าง', 'บันทึกไฟล์', 'เข้าเว็บ', 'แท็บ รหัส', 'ทำป้าย'], KIND = [['เมาส์', 'm:left', [0, 1, 2], '#ff9a6a,#d4553c'], ['แป้นพิมพ์', 'k', [3], '#6fb0f0,#3a6cc0'],
    ['โปรแกรม ไฟล์', 'i:folder', [4, 5], '#a58cf0,#6a50c0'], ['อินเทอร์เน็ต', 'i:web', [6, 7], '#4cc3b4,#1c7a78'], ['ใช้ทุกอย่าง', 'star', [8], '#ffd05a,#e08a2a']];
  const tile = (i) => `<div class="card c${i === NEXT ? ' now' : ''}">${i === NEXT ? '<div class="tag">ต่อไป</div>' : ''}<span class="num">${i + 1}</span><span class="fc" data-face="${st[i].who || 'star'}"></span><span class="tx"><b>${st[i].s}</b><small>${SHORT[i]}</small></span>${i === DONE ? '<span class="ok">✓</span>' : ''}</div>`;
  const group = ([t, k, l, col], n) => `<div class="grp" style="grid-column:span ${n || l.length};--g:linear-gradient(${col})"><div class="hd">${sk(k, 50)}<b>${t}</b></div><div class="in2">${l.map(tile).join('')}</div></div>`;
  const prop = (k, w, h) => `<span data-prop="${k}:${w}:${h}"></span>`, WHO = [['post', 'ไปรษณีย์', 'เล่นรอเพื่อน', 'mailbox'], ['sky', 'หอดูดาว', 'ด่านท้าทาย', 'scope'], ['ask', 'ถามวับ', 'สงสัย ถามได้', 'wab']];
  const props = () => document.querySelectorAll('[data-prop]').forEach((e) => { const [k, w, h] = e.dataset.prop.split(':').map((v, i) => (i ? +v : v)), [v, c] = Art.paper.canvas(w * 2, h * 2); c.scale(2, 2); c.translate(w / 2, h - 8);
    if (k === 'wab') { const z = h * 0.86, q = z * Art.PAPER_PAD; c.drawImage(Art.paperDuo('wab', 'happy', Math.round(z * 2), 0, false).img, -q / 2, -z * 0.545 - q / 2 + 2, q, q); } else { const f = (h - 16) / (k === 'scope' ? 205 : 222); c.scale(f, f); Art.paperProps[k](c); }
    v.style.cssText = `width:${w}px;height:${h}px`; e.append(v); });
  const page = (body, foot, style) => { show(`${S.bar('home', 'home', '')}<div class="hang card goal">เลือกด่าน</div>${body}<div class="foot">${foot}</div>`, MAPCSS + style); props(); };
  const MAPCSS = `.gc{position:absolute;left:92px;width:1096px;top:112px;display:grid;gap:16px 14px}.grp{border-radius:20px;background:var(--g);padding:0 11px 13px;box-shadow:0 0 0 3px var(--gold),0 8px 16px rgba(20,4,44,.5)}.hd{display:flex;align-items:center;gap:8px;height:52px;color:#fff;font-size:28px;white-space:nowrap;text-shadow:0 2px 3px rgba(40,10,40,.45)}
    .in2{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:13px}.c{position:relative;text-align:center}.fc canvas{margin:0 auto}.c b{display:block;font-size:26px;line-height:1.3;white-space:nowrap}.c small{display:block;font-size:24px;line-height:1.25;color:#8f3f2a;white-space:nowrap}.c .num{position:absolute;left:-7px;top:-9px;width:40px;height:40px;font-size:25px}
    .c .tag{right:-6px;top:-18px}.ok{position:absolute;right:-6px;bottom:-8px;width:38px;height:38px;border-radius:50%;background:#2f8a5a;color:#fff;line-height:36px;font-size:26px;box-shadow:0 0 0 3px var(--gold)}
    .post{--a:#ff8a66,#c93a3a}.sky{--a:#5a62d0,#2a2a7a}.ask{--a:#3fc4d8,#146f94}.sp{position:relative;border-radius:20px;color:#fff;background:linear-gradient(var(--a));box-shadow:0 0 0 4px var(--gold),0 6px 0 4px var(--kraft),0 16px 18px rgba(20,4,44,.5);text-shadow:0 2px 3px rgba(20,4,44,.5)}.sp b{display:block;font-size:36px;line-height:1.35;white-space:nowrap}.sp small{display:block;font-size:24px;line-height:1.3;white-space:nowrap}`;
  const extra = btn('', 'ลานซ้อมพิมพ์', 'keys') + btn('', 'เช็กฝีมือ', '');
  // สองแถว 5 ช่อง ลานซ้อมอยู่ในหมวดแป้นพิมพ์
  const yard = `<div class="card c"><span class="yk">${keys}</span><span class="tx"><b>ลานซ้อม</b><small>พิมพ์คล่อง</small></span></div>`;
  const two5 = () => `<div class="gc" style="grid-template-columns:repeat(5,1fr);gap:13px 14px">${group(KIND[0])}${group(KIND[1], 2).replace(/<\/div><\/div>$/, yard + '</div></div>')}${KIND.slice(2).map((q) => group(q)).join('')}</div>`;
  const FIVE = `.gc{grid-template-columns:repeat(5,minmax(0,1fr))!important}.in2{grid-auto-columns:minmax(0,1fr)!important;gap:10px!important}.grp{padding-bottom:11px!important}.hd{height:44px!important;font-size:26px!important}.hd .sk{scale:.86}.c{height:104px;display:flex;align-items:center;text-align:left;padding:0 2px 0 4px;gap:2px}.fc canvas{width:74px;height:63px}.yk{width:74px;padding:0 4px 0 8px}.yk svg{width:62px;display:block}.c .tx{letter-spacing:-.4px}`;
  // ค1 แถวใหญ่ด้านล่าง
  D.mapC1 = () => page(`${two5()}<div class="row3">${WHO.map(([c, t, d, p]) => `<div class="sp ${c}">${prop(p, 124, 144)}<span><b>${t}</b><small>${d}</small></span></div>`).join('')}</div>`, btn('', 'เช็กฝีมือ เริ่มด่านไหนดี', ''),
  FIVE + `.row3{position:absolute;left:92px;top:464px;width:1096px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.row3 .sp{height:154px;display:flex;align-items:center;gap:12px;padding:0 10px 0 22px}.row3 b{font-size:40px!important}.row3 small{font-size:26px!important}`);
  // ค2 เสาขวา
  D.mapC2 = () => page(`<div class="gc" style="grid-template-columns:repeat(3,1fr);width:760px;left:84px;gap:13px 14px">${KIND.map((k) => group(k)).join('')}</div>
    <div class="col">${WHO.map(([c, t, d, p]) => `<div class="sp ${c}">${prop(p, 112, 146)}<span><b>${t}</b><small>${d}</small></span></div>`).join('')}</div>`, extra,
  `.grp{padding-bottom:11px!important}.hd{height:46px!important;font-size:26px!important}.hd .sk{scale:.9}.c{height:108px;display:flex;align-items:center;text-align:left;padding:0 2px 0 4px}.fc canvas{width:86px;height:73px}.c b{font-size:25px!important}.c .tx{letter-spacing:-.4px}
    .col{position:absolute;left:870px;top:112px;width:326px;display:grid;gap:22px}.col .sp{height:156px;display:flex;align-items:center;padding:0 4px 0 6px;gap:4px}.col small{white-space:normal!important}`);
  // ค3 ของตั้งหน้าเวที
  D.mapC3 = () => page(`${two5()}<button class="btn chk">เช็กฝีมือ</button><div class="floor">${WHO.map(([c, t, d, p]) => `<div class="it ${c}"><i class="sh"></i>${prop(p, 200, 176)}<div class="sp"><b>${t}</b><small>${d}</small></div></div>`).join('')}</div>`, '',
  FIVE + `.chk{position:absolute;right:112px;top:14px;min-height:62px!important;font-size:27px!important}.floor{position:absolute;left:130px;top:452px;width:1020px;display:grid;grid-template-columns:repeat(3,1fr)}.it{position:relative;text-align:center;height:262px}.it canvas{margin:0 auto;position:relative}.it .sp{position:absolute;left:50%;top:160px;translate:-50% 0;padding:0 18px 6px;width:290px}.it .sp b{font-size:35px}
    .sh{position:absolute;left:50%;top:-20px;translate:-50% 0;width:320px;height:230px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,226,140,.75),rgba(255,226,140,0))}`);

  // ---- รอบสาม: โปร่งขึ้น  หน้าแรกเลือกจำนวนคนด้วยแสง  หน้าเลือกด่าน ค2 สองระดับความโปร่ง  ตั้งค่าเห็นเครดิตชัด
  const spots = (list) => { const v = list.map((x) => ({ x, y: 430, f: Game.scene.floor(1.36), w: 1.45, a: 1 })); Object.defineProperty(Game.scene, 'spots', { get: () => v, set() {}, configurable: true }); };
  const airy = (two) => { spots(two ? [292, 492] : [292]); show(`<h1 class="title"></h1><div class="corner">${S.sq('', 'gear', '', '')}${S.sq('sound', 'sound', '', '')}</div>
    <div class="who1"><span data-cast="wib:happy:200"></span><button class="btn${two ? '' : ' go'}">${T.one}</button></div><div class="who1 w2${two ? '' : ' off'}"><span data-cast="wab:${two ? 'happy' : 'normal'}:200"></span><button class="btn${two ? ' go' : ''}">${T.two}</button></div>
    <div class="goes"><div class="nx"><span data-face="mole"></span><span><b>ด่าน 2 ช่างเคาะ</b><small>ฝึกเคาะ 2 ที และหมุนล้อ</small></span></div><button class="btn go big"><span data-icon="play" data-px="60"></span>เล่นเลย</button></div>
    <div class="foot"><button class="btn">${T.pick}</button>${WHO.map(([c, t]) => `<button class="btn hp ${c}">${t}</button>`).join('')}</div>`,
  `.title{transform:scale(.8);transform-origin:50% 0}.corner{position:absolute;right:24px;top:14px;display:flex;gap:14px}.who1{position:absolute;left:162px;top:290px;width:260px;text-align:center}.who1 canvas{margin:0 auto}.who1 .btn{position:relative;margin-top:2px;min-height:58px;font-size:30px}.w2{left:362px}.off canvas{filter:brightness(.42) saturate(.7)}
    .goes{position:absolute;left:664px;top:306px;width:436px}.nx{display:flex;align-items:center;gap:24px;color:#fff3da;text-shadow:0 3px 5px #1d1340;margin-bottom:22px}.nx b{display:block;font-size:38px;line-height:1.35}.nx small{font-size:26px}.nx canvas{width:112px;height:95px}.big{width:100%;min-height:132px;font-size:62px}
    .foot{gap:36px}.post{--a:#ff8a66,#c93a3a}.sky{--a:#5a62d0,#2a2a7a}.ask{--a:#3fc4d8,#146f94}.hp{color:#fff!important;background:linear-gradient(var(--a))!important}`); };
  D.home1 = () => airy(0); D.home2 = () => airy(1);
  const COL = ['#e2603a', '#e2603a', '#e2603a', '#3a6cc0', '#6a50c0', '#6a50c0', '#1c8a84', '#1c8a84', '#d07a1a'], HEAD = { 0: ['เมาส์', 3], 3: ['แป้นพิมพ์', 1], 4: ['โปรแกรม ไฟล์', 2], 6: ['อินเทอร์เน็ต', 2], 8: ['ใช้ทุกอย่าง', 1] };
  const right = `<div class="col">${WHO.map(([c, t, d, p]) => `<div class="sp ${c}">${prop(p, 104, 126)}<span><b>${t}</b><small>${c === 'sky' ? 'กำลังสร้าง' : d}</small></span></div>`).join('')}</div>`;
  const soft = (i) => `<div class="card c${i === NEXT ? ' now' : ''}" style="--c:${COL[i]}">${i === NEXT ? '<div class="tag">ต่อไป</div>' : ''}<span class="fc" data-face="${st[i].who || 'star'}"></span><span><b><i>${i + 1}</i>${st[i].s}</b><small>${SHORT[i]}</small></span>${i === DONE ? '<span class="ok">✓</span>' : ''}</div>`;
  const SOFT = `.veil2{position:absolute;left:50px;right:50px;top:66px;height:560px;z-index:-1;background:rgba(20,10,52,.5)}.card.c{box-shadow:0 0 0 3px var(--gold),0 5px 0 3px var(--kraft),0 12px 14px rgba(20,4,44,.4)}.c{display:flex!important;align-items:center;text-align:left!important;gap:0;padding:0 10px 0 2px}.c b{letter-spacing:-.3px;font-size:27px!important}.c b i{font-style:normal;color:var(--c);margin-right:7px;font-size:29px}.c small{font-size:25px!important}
    .col{position:absolute;left:910px;width:282px;display:grid}.col .sp{display:flex;align-items:center;gap:8px;padding:0 8px 0 12px}.sp b{font-size:33px!important}.ok{right:10px!important;top:10px;bottom:auto!important;width:32px!important;height:32px!important;line-height:32px!important;font-size:22px!important;box-shadow:none!important;text-align:center}.c .tag{left:50%;right:auto!important;translate:-50% 0;top:-22px!important}.foot{gap:44px}`;
  D.air1 = () => page(`<div class="veil2"></div><div class="lv">${st.map((s, i) => `<div>${HEAD[i] ? `<div class="h" style="--c:${COL[i]}">${HEAD[i][0]}</div>` : '<div class="h e"></div>'}${soft(i)}</div>`).join('')}</div>${right}`, extra,
    SOFT + `.lv{position:absolute;left:84px;top:104px;width:784px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 22px}.c{height:102px}.fc canvas{width:76px;height:64px}.h{height:42px;font-size:27px;line-height:38px;color:#fff3da;padding-left:16px;position:relative;white-space:nowrap;text-shadow:0 2px 4px #1d1340}.h:not(.e)::before{content:'';position:absolute;left:0;top:7px;width:7px;height:25px;border-radius:4px;background:var(--c);box-shadow:0 0 0 1.5px #ffe9c4}.col{top:146px;gap:62px}.col .sp{height:102px}.c .tag{top:-24px!important}`);
  D.air2 = () => page(`<div class="veil2"></div><div class="lv">${st.map((s, i) => soft(i)).join('')}</div>${right}`, extra,
    SOFT + `.lv{position:absolute;left:84px;top:122px;width:784px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 24px}.c{height:134px;padding-bottom:10px}.c::after{content:'';position:absolute;left:0;right:0;bottom:0;height:12px;border-radius:0 0 16px 16px;background:var(--c)}.fc canvas{width:76px;height:64px}.col{top:122px;gap:36px}.col .sp{height:134px}`);
  // ค2 แบบกล่องสีเดิม เว้นช่องไฟ: box1 คงคำครบ  box2 ย้ายคำฝึกไปไว้หัวหมวด
  const HEADS = ['คลิก เคาะ ลาก', '', 'หน้าต่าง บันทึก', 'เว็บ แท็บ', ''];
  const tile2 = (i, lite) => `<div class="card c${i === NEXT ? ' now' : ''}">${i === NEXT ? '<div class="tag">ต่อไป</div>' : ''}<span class="fc" data-face="${st[i].who || 'star'}"></span><span><b>${st[i].s}</b>${lite ? '' : `<small>${SHORT[i]}</small>`}</span><i class="n">${i === DONE ? '✓' : i + 1}</i></div>`;
  const boxes = (lite) => `<div class="gb">${KIND.map(([t, k, l, col], g) => `<div class="g2" style="grid-column:span ${l.length};--g:linear-gradient(${col})"><div class="h2">${sk(k, 46)}<b>${t}</b>${lite && HEADS[g] ? `<small>${HEADS[g]}</small>` : ''}</div><div class="in2">${l.map((i) => tile2(i, lite)).join('')}</div></div>`).join('')}</div>`;
  const BOX = `.gb{position:absolute;left:78px;top:109px;width:806px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 20px}.g2{border-radius:24px;background:var(--g);padding:0 12px 14px;box-shadow:0 0 0 3px var(--gold),0 8px 16px rgba(20,4,44,.45)}.h2{display:flex;align-items:center;gap:8px;height:46px;color:#fff;font-size:27px;white-space:nowrap;text-shadow:0 2px 3px rgba(40,10,40,.45)}.h2 small{font-size:24px;margin-left:10px;opacity:.95}
    .in2{gap:14px;grid-auto-columns:minmax(0,1fr)}.c{height:98px;display:flex;align-items:center;text-align:left;padding:0 6px 0 2px;gap:2px;box-shadow:0 5px 0 rgba(60,20,40,.28)!important;border-radius:16px}.c .fc canvas{width:78px;height:66px}.c b{font-size:26px;letter-spacing:-.3px}.c .n{position:absolute;right:-5px;top:-11px;width:34px;height:34px;border-radius:50%;background:#fff3da;color:#6b2a3a;font:700 24px/33px Mitr,sans-serif;text-align:center;box-shadow:0 2px 4px rgba(40,10,40,.4)}.c .tag{left:14px;right:auto!important;top:-24px}
    .col{position:absolute;left:912px;top:109px;width:290px;display:grid;gap:18px}.col .sp{height:158px;display:flex;align-items:center;padding:0 8px 0 12px;gap:10px;border-radius:24px;box-shadow:0 0 0 3px var(--gold),0 8px 16px rgba(20,4,44,.45)}.sp b{font-size:34px!important}.foot{gap:44px}`;
  D.box1 = () => { page(boxes(0) + right, extra, BOX); done(); };
  D.box2 = () => { page(boxes(1) + right, extra, BOX + '.c b{font-size:28px!important}.c .n{top:-3px!important}.c .tag{left:52px!important;top:-20px!important}'); done(); };
  const done = () => document.querySelectorAll('.c .n').forEach((e) => { if (e.textContent === '✓') e.style.cssText = 'background:#2f8a5a;color:#fff'; });
  D.set2 = () => { const h = H.set().replace(S.btn('teach', T.lesson.teach), ''); show(h + `<div class="corner">${S.sq('sound', 'sound', '', '')}</div><div class="foot">${btn('', T.lesson.teach, '')}</div><div class="card made"><span data-cast="wib:happy:74"></span><span><small>พัฒนาโดย</small><b>KruPonlawat</b></span></div>`,
    `.corner{position:absolute;right:24px;top:14px}.panel{top:108px!important;padding:16px 46px 30px!important;scale:.94;transform-origin:50% 0}.set{row-gap:20px!important}.foot{justify-content:flex-start!important;left:250px!important;right:auto!important;bottom:22px}.made{position:absolute;right:250px;bottom:12px;height:84px;display:flex;align-items:center;gap:6px;padding:0 30px 0 8px}.made small{display:block;font-size:24px;line-height:1.2;color:#8f3f2a}.made b{display:block;font-size:34px;line-height:1.25}`); };
  D.book2 = () => { css.textContent = BASE + `.rail{gap:24px!important}.rail .btn{height:86px!important}.trio{gap:30px!important}.train{position:absolute;right:30px;top:20px;font-size:29px;display:flex;align-items:center;gap:6px}`;
    H.mock = () => H.book({ sid: 's1', z: 1 }); Game.app.page = 'mock'; S.show(document.getElementById('ui'), 'mock'); document.querySelector('.book').insertAdjacentHTML('beforeend', `<div class="train">${sk('m:move', 60)}ฝึก ${T.play.s1z1.can}</div>`); document.querySelector('.goal').textContent = 'ด่าน 1 สวนมืด'; paint(); };

  // ---- ในด่านและหน้าจบ
  const can = (k) => T.play['s1z' + k].can;
  D.book = () => { css.textContent = BASE + `.rail .btn{height:96px!important}.rail .name{display:block}.rail .name small{display:block;font-size:24px;line-height:1.3;color:#8f3f2a}.rail .got{position:absolute;right:12px;top:10px}.rail .got canvas{width:20px!important;height:20px!important}
      .train{position:absolute;right:26px;top:22px;font-size:27px;display:flex;align-items:center;gap:4px}`;
  H.mock = () => H.book({ sid: 's1', z: 1 }); Game.app.page = 'mock'; S.show(document.getElementById('ui'), 'mock');
  document.querySelectorAll('.rail .name').forEach((e, i) => { const g = e.querySelector('.got'); e.insertAdjacentHTML('beforeend', `<small>ฝึก ${can(i + 1)}</small>`); if (i > 1) g.style.top = '8px'; });
  document.querySelector('.book').insertAdjacentHTML('beforeend', `<div class="train">${sk('m:move', 62)}ฝึก ${can(1)}</div>`); document.querySelector('.goal').textContent = 'ด่าน 1 สวนมืด'; paint(); };
  D.next = () => show(`${S.bar('map', 'map', '')}<div class="hang card goal">ทำเป็นแล้ว: ${can(1)}</div>
    <div class="card fin"><div class="l"><span data-cast="wib:happy:150"></span><div><i data-star="1"></i></div><small>ได้ดาวแล้ว 1 ใน 3</small></div>
      <div class="r"><small>ต่อไป</small><h2><span class="num">2</span> รังไข่</h2><div class="skl">${sk('m:still', 96)}<span>ฝึก ${can(2)}</span></div><button class="btn go big">ไปต่อ <span data-icon="play" data-px="44"></span></button></div></div>
    <div class="dots">${[1, 2, 3, 4].map((k) => `<span class="${k === 1 ? 'd' : k === 2 ? 'e' : ''}">${k === 1 ? '✓' : k}</span>`).join('<u></u>')}<u></u><span class="gate" data-face="mole"></span></div>
    <div class="foot">${btn('', 'เล่นแบบอื่นในโซนนี้', 'again')}${btn('', T.zones, 'map')}</div>`, NEXTCSS);
  const NEXTCSS = `.fin{position:absolute;left:180px;top:112px;width:920px;height:388px;display:grid;grid-template-columns:320px 1fr;padding:24px 34px;align-items:center}.fin .l{text-align:center;border-right:4px dashed #e8c89a;padding-right:26px}.fin .l [data-cast] canvas{margin:0 auto}
    .fin .l i canvas{width:76px;height:76px;margin:-8px auto 0}.fin .l small{font-size:25px}.fin .r{padding-left:36px}.fin h2{margin:0;font-size:46px;line-height:1.4;display:flex;align-items:center;gap:14px}.fin .r>small{font-size:28px;color:#c9502c}.skl{display:flex;align-items:center;gap:10px;font-size:31px;margin:2px 0 14px}
    .big{width:100%;min-height:96px;font-size:46px}.dots{position:absolute;left:0;right:0;top:534px;display:flex;justify-content:center;align-items:center}.dots span{display:grid;place-items:center;width:62px;height:62px;border-radius:50%;background:#fff3da;box-shadow:0 0 0 4px var(--kraft);font-size:32px}
    .dots .d{background:#2f8a5a;color:#fff}.dots .e{background:linear-gradient(#ffe07a,#ffb03a);box-shadow:0 0 0 5px #fff3d0,0 0 0 9px #e2603a}.dots u{width:54px;height:10px;background:#e8c89a}.gate{overflow:hidden}.gate canvas{width:62px;height:53px}.skills{display:flex;gap:18px;margin:4px 0 14px}.skills span.x{text-align:center}.skills small{display:block;font-size:24px;line-height:1.2}`;
  D.stage = () => show(`${S.bar('map', 'map', '')}<div class="hang card goal">จบด่าน 1 แล้ว ไฟสวนติดแล้ว!</div>
    <div class="card fin"><div class="l"><span data-face="chick" class="hi"></span><small>ทำเป็นแล้ว<br>ชี้ และคลิก</small><div class="four">${'<i data-star="1"></i>'.repeat(4)}</div></div>
      <div class="r"><small>ต๊อกยังหลับอยู่ ไปปลุกกัน</small><h2><span class="num">2</span> บ้านช่างเคาะ</h2><div class="skills">${[['m:double', 'เคาะ 2 ที'], ['m:wheel', 'หมุนล้อ'], ['m:right', 'คลิกขวา']].map(([k, t]) => `<span class="x">${sk(k, 92)}<small>${t}</small></span>`).join('')}<span class="fr" data-face="mole"></span></div>
      <button class="btn go big">ไปด่าน 2 <span data-icon="play" data-px="44"></span></button></div></div>
    <div class="dots">${st.map((s, i) => `<span class="${i === 0 ? 'd' : i === 1 ? 'e' : ''}">${i ? i + 1 : '✓'}</span>`).join('<u></u>')}</div>
    <div class="foot">${btn('', 'เล่นด่าน 1 อีก', 'again')}${btn('', T.pick, 'map')}</div>`, NEXTCSS + `.hi canvas{width:200px;height:170px;margin:0 auto}.four{display:flex;justify-content:center}.four canvas{width:46px!important;height:46px!important;margin:6px 0 0!important}.fr{margin-left:auto}.fr canvas{width:142px;height:120px}.dots u{width:26px}.dots span{width:54px;height:54px;font-size:28px}`);
  // ---- ตั้งค่า
  D.set = () => { const h = H.set(); show(h + snd + '<div class="made">พัฒนาโดย KruPonlawat</div>', `.made{position:absolute;left:0;right:0;bottom:22px;text-align:center;font:600 24px/1.4 'Noto Sans Thai Looped';color:#ffe9c4;text-shadow:0 2px 4px #1d1340}`); };

  // ---- ล้อเมาส์ (ทับฉาก s2z2)
  const big = (how, s, finger) => `<span class="bm"><span data-m="${how}" data-s="${s}"></span>${finger ? `<svg class="fg" viewBox="0 0 120 190"><path d="M38 186V62a20 20 0 0 1 40 0v124z" fill="#f3c9a4" stroke="#6b2f3c" stroke-width="6"/><path d="M47 60a11 14 0 0 1 22 0v8H47z" fill="#ffe9da" stroke="#c98a6a" stroke-width="3"/></svg>` : ''}</span>`;
  const over = (html, style, top) => { document.querySelector('.top').style.visibility = top ? '' : 'hidden'; css.textContent = BASE + style; document.querySelector('#ui .scr').insertAdjacentHTML('beforeend', html); paint(); };
  const W = `.wc{position:absolute;left:330px;top:120px;width:620px;height:470px;text-align:center;padding-top:10px}.wc h2{margin:0;font-size:44px;line-height:1.5}.bm{position:relative;display:inline-block}.fg{position:absolute;width:23%;left:41%;top:36%;rotate:-28deg;transform-origin:50% 0}
    .lights{display:flex;justify-content:center;gap:16px;margin-top:6px}.lights i{width:44px;height:44px;border-radius:50%;background:#dcc6c0;box-shadow:inset 0 0 0 4px #b98f80}.lights i.on{background:#ffd23c;box-shadow:inset 0 0 0 4px #e08a2a,0 0 18px #ffd23c}
    .dim{position:absolute;inset:0;background:rgba(20,8,48,.55)}.ar{position:absolute;font-size:0}.gearfix{position:absolute;left:878px;top:376px;width:226px;height:232px;text-align:center}.gearfix b{display:block;font-size:30px;line-height:1.3;margin-top:-6px}.low{display:none!important}`;
  const arrow = (up) => `<svg class="ar" style="left:404px;top:${up ? 60 : 118}px;width:86px;${up ? '' : 'rotate:180deg'}" viewBox="0 0 80 120"><path d="M40 6l34 42H54v66H26V48H6z" fill="#e2603a" stroke="#6b2f3c" stroke-width="5" stroke-linejoin="round"/></svg>`;
  D.w1 = () => over(`<div class="dim"></div><div class="card wc"><h2>นี่คือล้อเมาส์</h2>${big('wheel', 310)}<div class="tag" style="left:392px;top:150px;font-size:30px;line-height:46px">ล้ออยู่ตรงนี้</div><div style="font-size:30px">ก้มดูเมาส์ของเรา เจอล้อไหม</div></div>`, W, 0);
  D.w2 = () => over(`<div class="dim"></div><div class="card wc"><h2>วางนิ้วชี้ หมุนล้อขึ้น</h2><div style="position:relative">${big('wheelup', 290, 1)}${arrow(1)}</div><div class="lights"><i class="on"></i><i class="on"></i><i></i><i></i></div></div>`, W);
  const lift = (hide) => { const L = Game.stage.acts.liftAt, t = Game.stage.now.targets[0]; L.gear[0] = 2400; L.up.splice(0, 2, hide ? 2400 : 934, 268); L.down.splice(0, 2, hide ? 2400 : 1040, 268); t.x = 440; t.side = -1; Game.scene.stamp = 'x'; };
  D.w3 = () => lift(1) || over(`<div class="card gearfix">${big('wheelup', 158, 1)}<b>หมุนล้อขึ้น</b></div>`, W, 1);
  D.w4 = () => lift(0) || over(`<div class="card gearfix now">${big('wheelup', 158, 1)}<b>หมุนล้อขึ้น</b></div><div class="card" style="position:absolute;left:560px;top:120px;padding:8px 26px 12px;font-size:31px">ไม่ต้องคลิก ใช้นิ้วชี้หมุนล้อ</div>
    <b class="card" style="position:absolute;left:878px;top:314px;font-size:25px;padding:0 14px">ล้อเสีย กดนี่แทน</b>`, W, 1);
  // ตุ่นชิ้นเดียว: ซ่อนภาพชั้นล่างของเป้าที่กำลังขยับ
  D.old = () => 0;
  D.mole = () => { const st1 = Game.stage.now, o = st1.over; st1.over = (c) => { const t = st1.targets, k = t[st1.next]; const show1 = k && k.show; if (k) k.show = 0; o(c); if (k) k.show = show1; }; Game.scene.over = st1.over; Game.scene.dark -= 0.1; };

  // ---- ไฟล์ (ทับจอจริง s6z6)
  const task = (html) => { document.querySelector('.task .say').innerHTML = html; };
  const X = `.top{visibility:hidden}.g1{color:#2f8a5a}.g2{color:#d9403a;text-decoration:underline}.tip{position:absolute;padding:6px 22px 9px;font-size:29px;z-index:20;white-space:nowrap}.ren{position:absolute;z-index:9}`;
  const lay = (html) => { css.textContent = BASE + X; document.querySelector('#ui .scr').insertAdjacentHTML('beforeend', html); };
  const stars = (n) => document.querySelectorAll('.task .got canvas').forEach((v, i) => { const [a, c] = [v, v.getContext('2d')]; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, a.width, a.height); c.drawImage(Art.paperUI.star(+(i < n), 44), 0, 0, a.width, a.height); });
  D.f = (k) => { const pc = document.querySelector('#desk'), ta = pc.querySelector('textarea');
    if (k === 1) { ta.value = 'ลิงกินกลวย'; ta.dispatchEvent(new Event('input')); task('พิมพ์ <span class="g1">ลิงกิน</span><span class="g2">กล้วย</span>'); lay('<div class="card tip" style="left:430px;top:470px">คำนี้ยังไม่ตรง กด Backspace แล้วพิมพ์ใหม่</div>'); stars(0); }
    if (k === 2) { ta.value = 'ลิงกินกล้วย'; ta.dispatchEvent(new Event('input')); task('พิมพ์ <span class="g1">ลิงกินกล้วย ✓</span>'); lay('<div class="card tip" style="left:470px;top:470px">ตรงทุกตัวแล้ว จึงได้ดาว</div>'); stars(1); }
    if (k === 3) { task('บันทึก ตั้งชื่อว่า <span class="g1">ลิ</span><span class="g2">ง</span>'); lay('<div class="card tip" style="left:410px;top:584px">กดบันทึกแล้ว แต่ชื่อยังไม่ครบ จึงยังไม่ได้ดาว</div>'); stars(1); }
    if (k >= 4) { const f = [...pc.querySelectorAll('button')].find((b) => b.dataset.id === 'ลิง'); stars(k === 6 ? 5 : 4); task(k === 4 ? 'เปลี่ยนชื่อไฟล์ ลิง เป็น ลิงน้อย' : k === 5 ? 'พิมพ์ชื่อใหม่ <span class="g1">ลิงน้</span>อย' : 'เปลี่ยนชื่อเป็น <span class="g1">ลิงน้อย ✓</span>');
      const g = document.getElementById('game').getBoundingClientRect(), z = 1280 / g.width, r = f.getBoundingClientRect(), x = (r.left - g.left) * z, y = (r.top - g.top) * z, w = r.width * z, h = r.height * z, label = [...f.childNodes].pop();
      if (k === 4) lay(`<div class="ctx" style="left:${x + w - 10}px;top:${y - 60}px;font:500 26px/1.4 'Noto Sans Thai Looped';color:#1b1b1f;padding:8px">${['เปิด', 'คัดลอก', 'ลบ', 'เปลี่ยนชื่อ'].map((t, i) => `<button style="font:inherit;color:inherit;border:0;${i === 3 ? 'background:#ffe07a;box-shadow:0 0 0 4px #e2603a' : 'background:none'}">${t}</button>`).join('')}</div>
        <div class="card tip" style="left:480px;top:250px">1. คลิกขวาที่ไฟล์&nbsp; 2. เลือกเปลี่ยนชื่อ</div>`);
      if (k === 5) lay(`<div class="ren" style="left:${x + w / 2}px;top:${y + h - 42}px;translate:-50% 0;white-space:nowrap;background:#fff;border:3px solid #0f6cbd;padding:0 8px;font:500 26px/1.4 'Noto Sans Thai Looped';color:#1b1b1f">ลิงน้<span style="border-left:3px solid #000;margin-left:2px"></span></div><div class="card tip" style="left:400px;top:300px">3. พิมพ์ให้ครบ&nbsp; 4. กด Enter<br><small>ยังไม่กด Enter ยังไม่ได้ดาว</small></div>`);
      if (k === 6) { if (label) label.textContent = 'ลิงน้อย'; lay('<div class="card tip" style="left:420px;top:300px">ชื่อตรง และกด Enter แล้ว จึงได้ดาว</div>'); } } };
})();
