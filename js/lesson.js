// เวลาในคาบ: โคมบอกเวลา ชวนไปบัตรภารกิจเมื่อเหลือ 7 นาที หน้าบัตรภารกิจ (#card3) และใบพิมพ์ของครู  ข้อความอยู่ js/text-lesson.js
// เริ่มนับเมื่อครูเลือกในหน้าตั้งค่า หรือเปิดลิงก์ที่ลงท้ายด้วยเวลา เช่น #map-40  ใช้นาฬิกาจริงของเครื่อง รีเฟรชแล้วนับต่อ
(function () {
  const Game = window.Game, Art = window.Art, T = Game.text, W = T.lesson, S = Game.screens, H = S.html, C = Game.config.lesson, Save = Game.save,
    L = (Game.lesson = {});
  // เก็บในคาบเดียวกับดาว: lesson = { from เริ่มเมื่อไร, told ชวนไปแล้ว }  did = บัตรที่ครูดูแล้ว  last = ด่านที่เล่นล่าสุด
  const total = () => C.times[Save.data.opt.time] * 60 || 0, gone = () => (Date.now() - Save.data.lesson.from) / 1000;
  L.on = () => !!(total() && Save.data.lesson && gone() >= 0 && gone() < total() + C.over * 60); // เลยเวลามานานแล้ว = คาบก่อน โคมหายไปเอง
  L.left = () => Math.max(0, total() - gone());
  L.low = () => L.on() && L.left() <= C.last * 60;
  L.set = (i) => { Save.data.opt.time = i; Save.data.lesson = C.times[i] ? { from: Date.now(), told: false } : null; Save.write(); };
  // ลิงก์เดิมเปิดซ้ำหรือรีเฟรช ต้องไม่เริ่มนับใหม่
  L.link = (min) => { const i = C.times.indexOf(min); if (i > 0 && !(L.on() && Save.data.opt.time === i)) L.set(i); };

  // ---- โคมข้างปุ่มเสียง (จอจริงอยู่ในแถบคำสั่ง)
  let drawn = '', since = 0, seen = null;
  const lamp = () => { const v = L.left() / total(); return { v, key: Math.round(v * 40) + (L.low() ? 'x' : ''),
    say: W.lamp[L.low() ? 2 : v > 0.5 ? 0 : 1] }; };
  L.paint = (ui) => { drawn = ''; seen = ui.firstElementChild; since = performance.now(); if (!L.on()) return;
    const bar = ui.querySelector('.task [data-go=pause]'), at = bar || ui.querySelector('.tr'); if (!at) return;
    const e = document.createElement('span'); e.className = 'jar'; e.setAttribute('role', 'img'); at.before(e); ink(e); };
  const ink = (e) => { const k = lamp(); if (k.key === drawn) return; drawn = k.key; e.innerHTML = Art.jar(k.v, L.low()); e.setAttribute('aria-label',
    k.say); };

  // ---- เหลือ 7 นาที: ชวนในหน้าที่ไม่ได้กำลังเล่นอยู่เท่านั้น ครั้งเดียว
  const FREE = /^(map|book|done|yard|yardDone|post|stamps|checked|sky)$/;
  L.asking = () => !!document.querySelector('#ui .veil');
  L.tick = (ui, page) => { if (!Save.data.lesson) return; const e = ui.querySelector('.jar'); if (e) { if (L.on()) ink(e); else e.remove(); }
    if (!FREE.test(page) || !L.low() || Save.data.lesson.told || L.asking() || ui.firstElementChild !== seen
      || performance.now() - since < C.wait * 1000) return;
    seen.inert = true; const d = document.createElement('div'); d.className = 'veil'; d.innerHTML = `<div class="hang card invite" role="dialog"
      aria-label="${W.low}"><h2>${W.low}</h2><p>${W.real}</p><span class="big">${Art.jar(0.14, true)}</span><div class="row">${S.btn('card', W.go, '', 'go')}
      ${S.btn('stay', W.stay)}</div></div>`; ui.append(d); };
  L.told = () => { if (L.low()) { Save.data.lesson.told = true; Save.write(); } };
  L.stay = () => { L.told(); const d = document.querySelector('#ui .veil'); if (d) d.remove(); if (seen) seen.inert = false; };

  // ---- บัตรภารกิจบนจอ
  const did = () => Save.data.did || (Save.data.did = {}), nums = T.stages.map((_, i) => i + 1);
  L.did = () => nums.filter((n) => did()[n]);
  L.played = (sid) => { if (/^s\d$/.test(sid)) Save.data.last = +sid[1]; };
  // ข้อของด่านที่เพิ่งเล่น ถ้าทำแล้วเอาด่านที่เคยเล่น แล้วค่อยเป็นข้อแรกที่ยังไม่ได้ทำ  บัตร 9 คือปิดเครื่อง จึงไม่ชวนเองถ้ายังไม่ได้เล่นด่าน 9
  L.best = () => { const open = nums.filter((n) => !did()[n]), stars = Object.keys(Save.data.stars), last = Save.data.last;
    return open.includes(last) ? last : open.find((n) => stars.some((id) => id.startsWith(`s${n}z`))) || open[0] || 9; };
  L.seen = (n) => { did()[n] = did()[n] ? 0 : 1; Save.write(); return !!did()[n]; };
  const lines = (s) => s.replace(/\|/g, '<br>');
  H.card = (n) => { const ok = !!did()[n]; return `${S.bar('map', 'map', T.back)}<div class="hang card goal">${W.cardGoal}</div>
    <div class="card mission">${Art.mission(n)}<div><small>${W.stage(n, T.stages[n - 1].n)}</small><h2>${lines(W.say[n - 1])}</h2>
    <small>${n === 9 ? W.write : W.show}</small></div></div>
    <div class="mnums">${nums.map((i) => `<button class="btn${i === n ? ' go' : ''}${did()[i] ? ' ok' : ''}" data-go="card:${i}"
      aria-label="${W.no(i)}${did()[i]
    ? ' ' + W.seen : ''}" aria-pressed="${i === n}">${i}</button>`).join('')}</div>
    <div class="mgo"><button class="btn${ok ? ' ok' : ' go'}" data-go="seen:${n}" aria-pressed="${ok}">${W.seen}${ok ? ' ✓' : ''}</button>
    ${S.btn('sum', W.sum, '', ok ? 'go' : '')}</div>`; };

  // ---- ใบพิมพ์: กดแล้วเปิดหน้าต่างพิมพ์ของเบราว์เซอร์เลย กระดาษจริงอยู่นอกเวที มองไม่เห็นบนจอ (css/lesson.css)
  const mini = [() => `<span class="nine">${nums.map((n) => `<i>${Art.mission(n)}</i>`).join('')}</span>`,
    () => `<span class="fold"><i>${nums.map(() => '<u></u>').join('')}</i><i><b data-star="1"></b></i></span>`,
    () => `<span class="six">${T.askCats.map(([, , k]) => `<i style="background:${k}"></i>`).join('')}</span>`];
  H.teach = () => `${S.sq('set', 'gear', T.setTitle, 'tl')}<div class="hang card goal">${T.share.grown}</div>
    <div class="card aid">${Game.share.info()}</div><div class="teach">${W.prints.map(([t, d], i) => `<button
    class="btn" data-go="${['sheet:cards', 'sheet:book',
      'poster'][i]}"><span class="thumb">${mini[i]()}</span><b>${t}</b><small>${lines(d)}</small></button>`)
    .join('')}</div>`;
  const cards = () => `<section class="a4 pcards">${nums.map((n) => `<div><h3><i>${n}</i>${T.stages[n - 1].n}</h3>${Art.mission(n)}<b>${lines(W.say[n - 1])}</b>
    <small>${W.seen}</small></div>`).join('')}</section>`;
  const log = (from, n) => `<div class="log"><h2>${from === 1 ? W.book.log : '&nbsp;'}</h2><table><tr>${W.book.cols.map((t) => `<th>${lines(t)}</th>`).join('')}
    </tr>${Array.from({ length: n }, (_, i) => `<tr><td>${from + i}</td>${'<td></td>'.repeat(6)}</tr>`).join('')}</table></div>`;
  const book = () => { const B = W.book, half = C.book / 2, blank = '<td></td>'.repeat(3);
    return `<section class="a4 pbook"><div><h2>${B.real}</h2><p>${B.stamp}</p>
    <div class="nine">${T.stages.map((s,
      i) => `<div><b>${i + 1}. ${s.n}</b>${s.k}</div>`).join('')}</div><h2>${B.type}</h2><table class="fast"><tr><th></th>${
    B.when.map((t) => `<th>${t}</th>`).join('')}</tr><tr><th>${B.acc}</th>${blank}</tr><tr><th>${B.cpm}</th>${blank}</tr></table></div><div class="cover">
    <h1>${B.name}</h1><h2>${T.name}</h2><div class="draw">${B.draw}</div><p>${B.nick}</p><p>${B.room}</p></div></section>
    <section class="a4 pbook">${log(1, half)}${log(half + 1, half)}</section>`; };
  const clear = () => document.querySelectorAll('.prints').forEach((e) => e.remove());
  L.sheet = (kind) => { clear(); const d = document.createElement('div'); d.className = 'prints'; d.innerHTML = kind === 'book' ? book() : cards();
    document.body.append(d); return d; };
  window.addEventListener('afterprint', clear);
})();
