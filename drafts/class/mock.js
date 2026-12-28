// ร่าง S14: วางหน้าจอร่างทับเกมจริง (รันผ่าน shot.js) ยังไม่ใช่โค้ดของเกม
(function () {
  const Game = window.Game, Art = window.Art, S = Game.screens, H = S.html, T = Game.text, I = Art.deskIcons, D = (window.Draft = {});
  const at = (k, x, y, w) => I[k].replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
  const win = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="#6b2f3c" stroke-width="3"/>
    <path d="M${x} ${y + 18}h${w}" stroke="#6b2f3c" stroke-width="3"/><rect x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="15" rx="4" fill="${c || '#cfe0fa'}"/>`;
  const tip = (x, y) => `<path d="M${x} ${y}l0 30 7-6 6 13 7-3-6-13 10-1z" fill="#fff" stroke="#3a1a24" stroke-width="3" stroke-linejoin="round"/>`;
  const go = (d) => `<path d="${d}" fill="none" stroke="#e2603a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const key = (x, y, w, t) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="7" fill="#fff" stroke="#6b2f3c" stroke-width="3"/><text x="${x + w / 2}" y="${y + 24}"
    text-anchor="middle" font-size="19">${t}</text>`;
  const P = { // ภาพบัตร 220x130 ใช้ภาพเดียวกันทั้งบนจอและบนกระดาษ
    1: `<rect x="20" y="78" width="180" height="40" rx="9" fill="#e6ecfa" stroke="#6b2f3c" stroke-width="3"/>${at('start', 84, 80, 36)}${tip(118, 92)}
      ${go('M102 66v-18M78 70l-10-14M126 70l10-14')}`,
    2: `${at('folder', 24, 26, 78)}${tip(74, 72)}${win(122, 26, 84, 74)}<path d="M191 30l9 9m0-9l-9 9" stroke="#d9403a" stroke-width="3.5"/>${go('M104 58h12')}`,
    3: `<rect x="14" y="10" width="192" height="110" rx="9" fill="#dfeafc" stroke="#6b2f3c" stroke-width="3"/><g opacity=".35">${at('photo', 26, 18, 42)}</g>
      ${at('photo', 150, 68, 42)}${go('M74 46q46 4 66 32m-2-15l3 16-16-2')}${tip(180, 92)}`,
    4: `${key(12, 14, 44, '~ `')}<text x="78" y="39" text-anchor="middle" font-size="18">หรือ</text>${key(100, 14, 48, 'Win')}<text x="156" y="38" font-size="20">+</text>${key(170, 14, 42, 'Spc')}
      <rect x="20" y="78" width="180" height="38" rx="9" fill="#e6ecfa" stroke="#6b2f3c" stroke-width="3"/><rect x="142" y="82" width="50" height="30" rx="6" fill="#ffd66b"/>
      <text x="167" y="104" text-anchor="middle" font-size="18">ไทย</text>${go('M167 56v14m-7-7l7 8 7-8')}`,
    5: `${win(52, 12, 116, 70)}<path d="M118 25h11M137 18h10v8h-10zM154 18l8 8m0-8l-8 8" stroke="#6b2f3c" stroke-width="2.5" fill="none"/>
      <rect x="20" y="96" width="180" height="26" rx="8" fill="#e6ecfa" stroke="#6b2f3c" stroke-width="3"/>${at('note', 99, 98, 22)}${go('M34 40v44m-8-9l8 10 8-10M186 84V40m-8 9l8-10 8 10')}`,
    6: `${at('note', 14, 32, 68)}${go('M92 66h26m-9-8l10 8-10 8')}${at('folder', 130, 26, 80)}`,
    7: `${win(16, 12, 188, 106)}<rect x="28" y="38" width="164" height="24" rx="12" fill="#fff6d0" stroke="#e2603a" stroke-width="3.5"/><text x="42" y="56" font-size="16">www. ...</text>
      ${at('find', 86, 70, 42)}${tip(170, 52)}`,
    8: `${win(10, 14, 100, 96)}<path d="M14 17h38v14H14z" fill="#ffd66b"/><path d="M56 17h38v14H56z" fill="#b9d6ff"/><path d="M22 52h72M22 68h50M22 84h62" stroke="#9aa6bf" stroke-width="4"/>
      <path d="M22 68h50" stroke="#e2603a" stroke-width="7"/>${go('M116 66h22m-8-7l9 7-9 7')}${at('note', 142, 32, 68)}`,
    9: `<rect x="50" y="12" width="120" height="76" rx="9" fill="#fff" stroke="#6b2f3c" stroke-width="3"/>${at('power', 122, 44, 38)}<path d="M62 32h44M62 48h34" stroke="#c9d2e4" stroke-width="6"/>
      <rect x="20" y="94" width="180" height="28" rx="8" fill="#e6ecfa" stroke="#6b2f3c" stroke-width="3"/>${at('start', 98, 96, 24)}${tip(146, 66)}` };
  D.pic = (n) => `<svg viewBox="0 0 220 130" class="mpic" font-family="Kodchasan, Noto Sans Thai Looped, sans-serif" font-weight="700" fill="#6b2f3c">${P[n]}</svg>`;
  D.say = ['คลิกปุ่มเริ่ม 1 ครั้ง', 'ดับเบิลคลิก|เปิดแฟ้ม แล้วปิด', 'ลากไอคอน|ไปอีกมุมจอ', 'เปลี่ยนภาษา 2 แบบ|แล้วชี้ ไทย/ENG', 'เปิดโปรแกรม ย่อ|เรียกกลับ แล้วปิด',
    'บันทึกไฟล์|แล้วเปิดกลับมา', 'ค้นคำที่ครูให้|แล้วชี้ที่อยู่เว็บ', 'เปิด 2 แท็บ|คัดลอกไปวาง Notepad', 'ปิดเครื่องจากเมนูเริ่ม'];

  // โคมบอกเวลา ก = โหลแสง แสงลดระดับลง  ข = โคมกระดาษมีหน้า ค่อย ๆ ง่วง   v = เวลาที่เหลือ 0-1
  D.jar = (v) => { const y = 88 - 52 * v, dim = v < 0.16, k = dim ? ['#ff9a5e', '#d9603a'] : ['#fff2a0', '#ffb52e'];
    return `<svg viewBox="0 0 84 104"><defs><linearGradient id="j${Math.round(v * 100)}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${k[0]}"/><stop offset="1" stop-color="${k[1]}"/>
      </linearGradient><clipPath id="jc"><rect x="16" y="32" width="52" height="60" rx="15"/></clipPath></defs><path d="M28 20C28 0 56 0 56 20" fill="none" stroke="#ffcf7a" stroke-width="5"/>
      <rect x="12" y="28" width="60" height="68" rx="19" fill="#241447" stroke="#ffcf7a" stroke-width="4"/><g clip-path="url(#jc)"><rect x="16" y="${y}" width="52" height="70" fill="url(#j${Math.round(v * 100)})"/>
      <path d="M16 ${y + 2}q13-6 26 0t26 0" fill="none" stroke="#fffbe0" stroke-width="3"/></g><rect x="21" y="18" width="42" height="14" rx="5" fill="#a8683c" stroke="#ffcf7a" stroke-width="3"/>
      <path d="M23 44v28" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/></svg>`; };
  D.paper = (v) => { const a = v > 0.5 ? ['#fff3b0', '#ffb93e'] : v > 0.16 ? ['#ffd99a', '#dc8a4a'] : ['#a58bb0', '#6d5488'], sleepy = v <= 0.16, half = v <= 0.5 && !sleepy;
    const eye = (x) => (sleepy ? `<path d="M${x - 6} 56q6 6 12 0" fill="none" stroke="#4a2030" stroke-width="3.6" stroke-linecap="round"/>` : `<ellipse cx="${x}" cy="56" rx="4.4" ry="${half ? 3 : 6}" fill="#4a2030"/>`
      + (half ? `<path d="M${x - 7} 51h14" stroke="#4a2030" stroke-width="3.4" stroke-linecap="round"/>` : ''));
    return `<svg viewBox="0 0 84 104"><defs><linearGradient id="p${Math.round(v * 100)}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a[0]}"/><stop offset="1" stop-color="${a[1]}"/></linearGradient></defs>
      <path d="M42 2v14" stroke="#ffcf7a" stroke-width="4"/><ellipse cx="42" cy="55" rx="36" ry="36" fill="url(#p${Math.round(v * 100)})" stroke="#ffcf7a" stroke-width="3"/>
      <path d="M22 26q-12 29 0 58M62 26q12 29 0 58" fill="none" stroke="#a8683c" stroke-width="2" opacity=".5"/><rect x="24" y="13" width="36" height="10" rx="4" fill="#a8683c"/><rect x="24" y="87" width="36" height="10" rx="4" fill="#a8683c"/>
      ${eye(30)}${eye(54)}${sleepy ? '<circle cx="42" cy="69" r="4" fill="#4a2030"/>' : `<path d="M36 67q6 ${half ? 2 : 7} 12 0" fill="none" stroke="#4a2030" stroke-width="3.4" stroke-linecap="round"/>`}</svg>`; };
  D.lamp = (v) => `<span class="dlamp">${D.jar(v)}</span>`;

  const css = document.createElement('style'); css.textContent = `
    .dlamp { position: absolute; right: 108px; top: 4px; width: 78px; height: 96px; } .dlamp svg { width: 78px; height: 96px; display: block; } .mpic { display: block; }
    .dcheck { height: 142px; padding: 0 6px; flex-direction: column; gap: 2px; border-radius: 14px; } .dcheck canvas { width: 64px; height: 64px; } .dcheck b { font-size: 23px; line-height: 30px; }
    .dcheck span:first-child { height: 64px; } .dsum { position: absolute; right: 24px; bottom: 26px; }
    .dset { display: grid; } .dset .set { gap: 15px 34px; } .panel.dp { top: 92px; padding: 16px 44px 24px; } .panel.dp h2 { font-size: 38px; margin-bottom: 8px; } .dp .last { margin-top: 20px; }
    .invite { top: 150px; padding: 24px 50px 34px; text-align: center; } .invite h2 { margin: 0 0 4px; font-size: 42px; } .invite p { margin: 0 0 20px; font-size: 30px; }
    .invite .pics { display: flex; gap: 34px; justify-content: center; margin-bottom: 24px; } .invite .big svg { width: 118px; height: 146px; }
    .mission { position: absolute; left: 200px; top: 110px; width: 880px; height: 404px; padding: 22px 34px; display: grid; grid-template-columns: 430px 1fr; gap: 30px; align-items: center; }
    .mission .mpic { width: 430px; height: 254px; background: #fff8e4; border-radius: 16px; box-shadow: inset 0 0 0 3px #e8c89a; padding: 8px; }
    .mission h2 { margin: 0 0 10px; font-size: 42px; line-height: 1.45; } .mission small { font-size: 28px; color: #c9502c; } .mission .big { grid-column: 1 / -1; }
    .mnums { position: absolute; left: 0; right: 0; top: 540px; display: flex; gap: 14px; justify-content: center; } .mnums .btn { width: 62px; min-height: 58px; padding: 0; }
    .mgo { position: absolute; left: 0; right: 0; top: 632px; display: flex; gap: 26px; justify-content: center; } .mgo .btn { min-height: 68px; }
    .dres { position: absolute; left: 190px; top: 112px; width: 900px; padding: 24px 34px 28px; } .dres .four { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
    .dres .four div { padding: 12px 6px 10px; text-align: center; border-radius: 14px; background: #fff8e4; box-shadow: inset 0 0 0 3px #e8c89a; } .dres .four div.no { background: #ffe49a; box-shadow: inset 0 0 0 5px #ffb03a; }
    .dres .four canvas { width: 118px; height: 100px; margin: 0 auto; } .dres b { display: block; font-size: 29px; } .dres small { display: block; font-size: 25px; color: #2f7d58; } .dres .no small { color: #b0452a; }
    .dres .next { display: flex; align-items: center; justify-content: center; gap: 26px; margin-top: 26px; font-size: 32px; }
    .dmis { position: absolute; left: 648px; top: 366px; font-size: 27px; } .teach { position: absolute; left: 150px; top: 112px; width: 980px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; }
    .teach .btn { display: block; height: 430px; padding: 16px; white-space: normal; } .teach .sheet { display: block; height: 270px; margin-bottom: 14px; background: #fffdf6; box-shadow: 0 3px 8px rgba(70, 20, 50, .35); overflow: hidden; }
    .teach .sheet img { width: 100%; height: 100%; object-fit: contain; display: block; } .teach b { display: block; font-size: 32px; } .teach small { display: block; font-size: 25px; line-height: 1.4; }
    .steps4 { display: inline-flex; gap: 8px; margin-left: 6px; } .steps4 i { width: 26px; height: 26px; border-radius: 50%; background: #d9c3b4; } .steps4 i.on { background: #ffb03a; box-shadow: 0 0 0 3px #c9502c; } .steps4 i.ok { background: #4fae7a; }`;
  document.head.append(css);
  const $ = (q) => document.querySelector('#ui ' + q), put = (html, box) => { const d = document.createElement('template'); d.innerHTML = html.trim(); (box || $('.scr')).append(d.content); };
  const show = (n) => { Game.app.go(n); }, old = { map: H.map, set: H.set };
  // ---- หน้าจอ
  D.map = () => { H.map = () => old.map().replace('</div>\n      <div class="extra">', `<button class="btn dcheck nav"><span data-star="1"></span><b>เริ่มไหนดี</b><b>เช็กฝีมือ</b></button></div>
      <div class="extra">`) + `<button class="btn dsum">ใบสรุปวันนี้</button>${D.lamp(0.62)}`; show('map'); };
  D.set = () => { H.set = () => old.set().replace('class="hang card panel"', 'class="hang card panel dp"').replace('<div class="set">', `<div class="set"><span>เวลาเรียน</span><span class="seg">
      ${['ไม่ตั้ง', '30', '40', '50 นาที'].map((x, i) => `<button class="btn" aria-pressed="${i === 2}">${x}</button>`).join('')}</span>`).replace(/<\/div><\/div>$/,
    `</div><div class="last"><button class="btn">ใบพิมพ์สำหรับครู</button></div></div>`); show('set'); };
  H.invite = () => `${S.bar('home', 'home', '')}<div class="hang card invite"><h2>โคมใกล้หมดแสงแล้ว</h2><p>ลองทำกับคอมจริงกัน</p><div class="pics"><span class="big">${D.jar(0.14)}</span></div>
    <div class="row"><button class="btn go">ไปบัตรภารกิจ</button><button class="btn">เล่นต่อ</button></div></div>`;
  H.mission = (n) => `${S.bar('map', 'map', '')}${D.lamp(0.12)}<div class="hang card goal">บัตรภารกิจ ทำกับคอมจริง</div><div class="card mission">${D.pic(n)}<div><small>ด่าน ${n} ${T.stages[n - 1].n}</small>
    <h2>${D.say[n - 1].replace('|', '<br>')}</h2><small>ทำเสร็จแล้ว ยกมือให้ครูดู</small></div></div>
    <div class="mnums">${T.stages.map((s, i) => `<button class="btn${i + 1 === n ? ' go' : ''}">${i + 1}</button>`).join('')}</div>
    <div class="mgo"><button class="btn go"><span data-icon="play" data-px="38"></span>ครูดูแล้ว</button><button class="btn">ใบสรุปวันนี้</button></div>`;
  H.checked = () => `${S.bar('map', 'map', '')}<div class="hang card goal">เช็กฝีมือเสร็จแล้ว</div><div class="card dres"><div class="four">
    ${[['คลิก', 'chick', 1], ['ดับเบิลคลิก', 'mole', 1], ['ลาก', 'snail', 0], ['พิมพ์', 'worm', 1]].map(([t, w, ok]) => `<div class="${ok ? '' : 'no'}"><span data-face="${w}"></span><b>${t}</b>
    <small>${ok ? 'คล่องแล้ว' : 'ฝึกอันนี้ก่อน'}</small></div>`).join('')}</div><div class="next">เริ่มที่นี่ดีไหม <button class="btn go">ด่าน 3 สวนผลไม้</button></div></div>
    <div class="mgo"><button class="btn">เลือกด่านเอง</button><button class="btn">เช็กใหม่</button></div>`;
  H.teach = (img) => `${S.sq('set', 'gear', '', 'tl')}<div class="hang card goal">ใบพิมพ์สำหรับครู</div><div class="teach">${[['บัตรภารกิจ', '9 ใบใน A4 แผ่นเดียว ตัดแจก'],
    ['สมุดหิ่งห้อย', 'A4 สองหน้า พับครึ่ง ใช้ทั้งเทอม'], ['โปสเตอร์ถามวับ', 'ติดห้อง มีอยู่แล้ว']].map(([t, d], i) => `<button class="btn"><span class="sheet"><img src="${img[i]}"></span><b>${t}</b><small>${d}</small></button>`).join('')}</div>`;
  D.page = (n, a) => { H.map = () => H[n](a); show('map'); };
  D.sum = () => { const d = Game.save.data; d.stars = { s1z1: ['main', 'pic'], s1z2: ['main'], s1z3: ['main', 'memo'], s1z4: ['main'], s4z1: ['main'] }; d.typed = { all: 120, right: 111, time: 180 }; d.yard = { weak: { 'ด': 3, 'เ': 2, '้': 2 } };
    const f = H.sum; H.sum = () => f().replace(/<div class="sumrow">[\s\S]*$/, '') + `${D.lamp(0.08)}<div class="sumrow"><button class="btn go">บัตรภารกิจ</button><button class="btn">ไปแผนที่</button></div>`;
    show('sum'); setTimeout(() => { $('.own').innerHTML = `<div style="transform:translateY(-6px)">${D.pic(1)}</div><small>บัตรภารกิจด่าน 1 ครูดูแล้ว</small>`; }, 1500); };
  D.check = (k) => { $('.goal').innerHTML = `<span>เช็กฝีมือ: ${['คลิกโคม', 'เคาะ 2 ที', 'ลากใส่รถ', 'พิมพ์คำนี้'][k]}</span><span class="steps4">${[0, 1, 2, 3].map((i) => `<i class="${i < k ? 'ok' : i === k ? 'on' : ''}"></i>`).join('')}</span>`;
    put('<button class="btn" style="position:absolute;right:24px;top:96px;min-height:54px;font-size:26px">ข้าม</button>'); };
})();
