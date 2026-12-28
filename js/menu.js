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
  return `<h1 class="title" aria-label="${T.name}"></h1><div class="nook">${S.sq('set', 'gear', T.set, '')}${S.sound()}</div>${who(1, T.one, !two)}${who(2,
    T.two, two)}${W.names.map(([t, k], i) => `<div class="named n${
    i + 1}"><b>${t}</b>${K.html(k, 42)}</div>`).join('')}<div class="card goes"><div class="nx">${face(n.i)}<span><b>${W.stage(n.i + 1, st[n.i].s)}</b><small>${W.train(W.long[n.i])}</small></span></div>
    <button class="btn go big" data-go="play:${n.sid}:${n.z}:main">${S.icon('play', 60)}${W.play}</button>${S.btn('map', W.every, 'map', 'allb')}</div>
    <div class="foot">${S.btn('post', T.specials[0].n, '', 'hp post')}${S.btn('soon', T.specials[1].n, '', 'hp sky')}${S.btn('ask',
    T.ask, '', 'hp wab')}${Save.any() ? S.btn('fresh', T.fresh, 'again') : ''}</div>`; };

  H.map = () => { const n = M.next(), tile = (i) => { const on = n && n.i === i, ok = M.full(i);
    return `<div class="slot"><button class="btn place${on ? ' first' : ''}" data-go="book:${st[i].id}">${on ? `<em class="tag">${W.next}</em>` : ''}${face(
      i)}<span class="tx"><b>${
      st[i].s}</b><small>${W.short[i]}</small></span></button><i class="n${ok ? ' ok' : ''}"${ok ? ` role="img" aria-label="${W.ok}"` : ''}>${
        ok ? '✓' : i + 1}</i></div>`; };
  const group = ([t, k, l, c]) => `<div class="group ${c}" style="grid-column:span ${l.length}"><div class="hd">${K.html(k, 46)}<b>${t}</b></div><div
    class="in3">${l.map(tile).join('')}</div></div>`;
  const spot = (s, go, c) => `<button class="spot ${c}" data-go="${go}"><span data-prop="${c}:104:126"></span><span><b>${s.n}</b><small>${
    c === 'sky' ? W.building
    : s.d}</small></span></button>`, [a, b, c] = T.specials;
  return `${S.bar('home', 'home', T.home)}<div class="hang card goal">${T.pick}</div><div class="town">${W.kinds.map(group).join('')}</div>
    <div class="extra">${spot(a, 'post', 'post')}${spot(b, 'soon', 'sky')}${spot(c, 'ask', 'wab')}</div>
    <div class="foot">${S.btn('yard', W.yard, 'keys')}${S.btn('check', T.lesson.check)}${sum()}</div>`; };

  // หน้าจบโซน: ปุ่มใหญ่ปุ่มเดียวพาไปต่อ  a = { sid, z, st }
  H.done = (a) => { const i = st.findIndex((s) => s.id === a.sid), s = st[i], n = M.next(i, a.z), same = n && n.i === i, two = Game.players.two(),
    low = Game.lesson.low(), got = stars(a.sid, a.z).length, all = ways(a.sid, a.z).length;
  const dot = (cls, t) => `<span class="${cls}">${t}</span>`, row = same || !n ? s.z.map((_, k) => dot(stars(a.sid, k + 1).length ? 'ok' : n &&
    k + 1 === n.z ? 'on'
    : '', stars(a.sid, k + 1).length ? '✓' : k + 1)) : st.map((_, k) => dot(M.full(k) ? 'ok' : k === n.i ? 'on' : '', M.full(k) ? '✓' : k + 1));
  const left = `<div class="l">${same ? '<span data-cast="wib:happy:150"></span>' : `<span class="hi">${face(i)}</span>`}<i data-star="1"></i><small>${
    W.stars(got,
    all)}</small></div>`;
  const right = !n ? `<div class="r"><h2>${W.all}</h2>${S.btn('sum', T.lesson.sum, '', 'go big')}</div>` : same ? `<div class="r"><small>${W.next}</small><h2><i
      class="no">${n.z}</i>${s.z[n.z - 1]}</h2><div class="skl">${K.html(K.of(n.sid, n.z), 92)}<span>${W.train(T.play[`${n.sid}z${n.z}`].can)}</span></div>
      ${S.btn(`play:${n.sid}:${n.z}:main`, W.on + S.icon('play', 44), '', 'go big')}</div>`
    : `<div class="r"><small>${W.call[n.i]}</small><h2><i class="no">${n.i + 1}</i>${st[n.i].n}</h2><div class="skl many">${W.does[n.i].map(([k, t]) => `<span
      class="x">${K.html(k, 84)}<small>${t}</small></span>`).join('')}<span class="fr">${face(n.i)}</span></div>
      ${S.btn(`play:${n.sid}:${n.z}:main`, W.to(n.i + 1) + S.icon('play', 44), '', 'go big')}</div>`;
  return `${S.bar('map', 'map', T.back)}<div class="hang card goal">${same ||
    !M.full(i) ? T.can + a.st.can : W.end(i + 1)}</div><div class="card fin">${left}${right}</div>
    ${two ? Game.players.strip() : `<div class="dotrow" aria-hidden="true">${row.join('<u></u>')}</div>`}
    <div class="foot">${S.btn(`book:${a.sid}:${a.z}`, same ? W.other : W.redo(i + 1), 'again')}${S.btn(same ? `book:${a.sid}:${n.z}` : 'map',
      same ? T.zones : T.pick,
    'map')}${low ? S.btn('card', T.lesson.card, '', 'go topost') : S.btn('post', T.specials[0].n, '', 'hp post topost')}</div>`; };
})();
