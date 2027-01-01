// หน้าแรก หน้าเลือกด่าน และหน้าจบโซน: บอกเสมอว่าฝึกอะไร และขั้นต่อไปคืออะไร  ข้อความอยู่ js/text-menu.js
(function () {
  const Game = window.Game, T = Game.text, W = T.menu, S = Game.screens, H = S.html, K = Game.skills, Save = Game.save, M = (Game.menu = {}), st = T.stages;
  const stars = (sid, z) => Save.data.stars[`${sid}z${z}`] || [], ways = (sid, z) => Object.keys((Game.stage.zone(sid, z) || { ways: {} }).ways);
  M.full = (i) => st[i].z.every((_, k) => stars(st[i].id, k + 1).length); // ทุกโซนมีดาวแล้ว
  // โซนแรกที่ยังไม่มีดาว นับต่อจากโซน z แล้ววนกลับมาต้นด่าน
  const open = (i, z) => { const n = st[i].z.length; for (let k = 0; k < n; k++) { const q = ((z + k) % n) + 1; if (!stars(st[i].id, q).length) return q; }
    return 0; };
  // ขั้นต่อไป { i ด่าน, sid, z }: ด่านที่เล่นล่าสุดถ้ายังไม่ครบ ไม่งั้นด่านถัดไปที่ยังไม่ครบ  ไม่เคยเล่น = ด่านที่เช็กฝีมือแนะนำ  ครบหมด = null
  M.next = (from, z) => { const a = from === undefined ? (Save.data.last || Game.check.stage()) - 1 : from;
    for (let k = 0; k < 9; k++) { const i = (a + k) % 9, q = open(i, k ? 0 : z || 0); if (q) return { i, sid: st[i].id, z: q }; } return null; };
  const face = (i) => `<span data-face="${st[i].who || 'star'}"></span>`, sum = () => (Save.any() ? S.btn('sum', T.lesson.sum) : '');

  H.home = () => { const two = Game.players.two(), n = M.next() || { i: 0, sid: 's1', z: 1 },
    who = (k, t, on) => `<button class="pick p${k}" data-go="mode:${k}" data-who="${k}" aria-pressed="${on}"><span class="btn${on ? ' go' : ''}">${
      t}</span></button>`;
  return `<h1 class="title" aria-label="${T.name}"></h1>${S.full()}<div class="nook">${S.sq('set', 'gear', T.set, '')}${S.sound()}</div>${who(1, T.one, !two)}${who(2,
    T.two, two)}${W.names.map(([t, k], i) => `<div class="named n${
    i + 1}"><b>${t}</b>${K.html(k, 42)}</div>`).join('')}<div class="card goes"><div class="nx">${face(n.i)}<span><b>${W.stage(n.i + 1, st[n.i].s)}</b><small>${W.train(W.long[n.i])}</small></span></div>
    <button class="btn go big" data-go="play:${n.sid}:${n.z}:main">${S.icon('play', 60)}${W.play}</button>${S.btn('map', W.every, 'map', 'allb')}</div>
    <div class="foot">${S.btn('yard', W.yard, 'keys', 'hp pad', '#f4fffb')}${[['post', T.specials[0].n, 'post'], ['sky', T.specials[1].n, 'sky'], ['ask', T.ask,
      'wab']].map(([go, t, c]) =>
    S.btn(go, `<span data-prop="${c}:46:54"></span>${t}`, '', 'hp ' + c)).join('')}${Save.any() ? S.btn('fresh', T.fresh, 'again') : ''}</div>`; };

  H.map = () => { const n = M.next(), tile = (i) => { const on = n && n.i === i, ok = M.full(i);
    return `<div class="slot"><button class="btn place${on ? ' first' : ''}" data-go="book:${st[i].id}">${face(
      i)}<span class="tx"><b>${
      st[i].s}</b><small>${W.short[i]}</small></span></button><i class="n${ok ? ' ok' : ''}"${ok ? ` role="img" aria-label="${W.ok}"` : ''}>${
        ok ? '✓' : i + 1}</i>${on ? `<em class="tag">${W.next}</em>` : ''}</div>`; };
  const group = ([t, k, l, c]) => `<div class="group ${c}" style="grid-column:span ${l.length}"><div class="hd">${K.html(k, 46)}<b>${t}</b></div><div
    class="in3">${l.map(tile).join('')}</div></div>`;
  const spot = (s, go, c) => `<button class="spot ${c}" data-go="${go}"><span data-prop="${c}:104:126"></span><span><b>${s.n}</b><small>${s.d}</small></span></button>`, [a, b, c] = T.specials;
  return `${S.bar('home', 'home', T.home)}<div class="hang card goal">${T.pick}</div><div class="town">${W.kinds.map(group).join('')}</div>
    <div class="extra">${spot(a, 'post', 'post')}${spot(b, 'sky', 'sky')}${spot(c, 'ask', 'wab')}</div>
    <div class="foot">${S.btn('yard', W.yard, 'keys')}${S.btn('check', T.lesson.check)}${sum()}</div>`; };

  // หน้าจบโซน: เด็กเลือกเองว่าจะเก็บดาวเพิ่มหรือไปต่อ สองทางหน้าตาเท่ากัน  ไม่มีดาวให้เก็บแล้วจึงเหลือปุ่มใหญ่ปุ่มเดียว  a = { sid, z, st }
  const lack = (sid, z) => ways(sid, z).filter((w) => !stars(sid, z).includes(w));
  H.done = (a) => { const { sid, z } = a, i = st.findIndex((s) => s.id === sid), s = st[i], n = M.next(i, z), same = n && n.i === i, own = lack(sid, z),
    row = (k) => ways(sid, k).map((w) => `<i data-star="${+stars(sid, k).includes(w)}"${k === z && w === a.st.way ? ' class="new"' : ''}></i>`).join(''),
    card = (go, pic, name, tail) => `<button class="btn wy" data-go="${go}"><span class="pic" ${pic}></span><b>${name}</b>${tail || ''}</button>`,
    // โซนอื่นในด่านที่ดาวยังไม่ครบ เริ่มจากโซนถัดไป
    rest = s.z.map((_, k) => ((z + k) % s.z.length) + 1).filter((k) => k !== z && lack(sid, k).length), sum = rest.reduce((m, k) => m + lack(sid, k).length, 0);
    const more = own.length ? [`<span class="st3">${row(z)}</span>${W.more}`, own.map((w) => card(`play:${sid}:${z}:${w}`, `data-way="${sid}z${z}:${w}"`,
      Game.map.way(sid, z, w)))] : !same && sum ? [W.lack(sum), rest.slice(0, 3).map((k) => card(`play:${sid}:${k}:${lack(sid, k)[0]}`,
      `data-way="${sid}z${k}:main"`, s.z[k - 1], `<span class="st3">${row(k)}</span>`))] : null;
    const go = n ? `play:${n.sid}:${n.z}:main` : 'sum', to = !n ? T.lesson.sum : same ? W.zone : W.to(n.i + 1), name = n && (same ? s.z[n.z - 1] : st[n.i].s);
    const next = same ? 'zone' : 'stage', box = (t, list,
      c) => `<div class="box ${c}"${c === 'onto' && n ? ` data-say="${next}"` : ''}><div class="lab">${t}</div><div class="ws">${list.join('')}</div></div>`;
    const main = more ? `<h2>${W.choose}</h2><div class="two${more[1].length > 2 ? ' slim' : ''}">${box(...more, 'more')}${box(to,
      [n ? card(go, `data-way="${n.sid}z${n.z}:main"`, name)
      : card(go, 'data-cast="wib:happy:140"', W.look)], 'onto')}</div>`
      : `<div class="st3 big3">${row(z)}</div><h2>${!n ? W.all : same ? W.got : W.call[n.i]}</h2>${
        n ? `<button class="btn go big nz" data-go="${go}" data-say="${
          next}"><span class="pic" data-way="${n.sid}z${n.z}:main"></span><span class="tx"><em>${to}</em><b>${
          same ? `<i>${n.z}</i>` : ''}${name}</b></span>${S.icon('play', 44)}</button>` : S.btn(go, to, '', 'go big')}`;
    const rail = Game.players.two() ? Game.players.strip() : `<div class="card dz" aria-hidden="true">${s.z.map((_, k) => `<span class="${k + 1 === z ? 'me'
      : ''}"><b>${k + 1}</b><span class="st3">${row(k + 1)}</span></span>`).join('')}</div>`;
    return `${S.bar('map', 'map', T.back)}<div class="hang card goal">${same || !M.full(i) ? T.can + a.st.can : W.end(i + 1)}</div><div class="card fin${
      more ? '' : ' one'}">${main}</div>${rail}<div class="foot">${S.btn(`book:${sid}:${z}`, T.zones, 'map')}${Game.lesson.low()
      ? S.btn('card', T.lesson.card, '', 'go topost') : S.btn('post', T.specials[0].n, '', 'hp post topost')}</div>`; };
})();
