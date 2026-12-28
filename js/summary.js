// ใบสรุปท้ายคาบ หน้าเดียวจบ เด็กจดลงสมุดเองเพราะเครื่องล้างข้อมูล: ดาวทุกด่าน ป้าย ความแม่น ความเร็ว 3 ปุ่มที่ควรฝึก และใครลองอะไรมาแล้ว
(function () {
  const Game = window.Game, Art = window.Art, S = Game.screens, T = Game.text, M = T.sum, C = Game.config, P = Game.players;
  Game.summary = () => { const d = Game.save.data, k = d.typed || { all: 0 }, acc = k.all ? Math.round((k.right / k.all) * 100) : null;
    const per = T.stages.map((s) => Object.keys(d.stars).filter((id) => id.startsWith(s.id + 'z')).reduce((n, id) => n + d.stars[id].length, 0));
    return { per, stars: per.reduce((a, b) => a + b, 0), acc, cpm: acc !== null && acc >= C.typing.fastAt
      && k.time > 0 ? Math.round((k.all / k.time) * 60) : null,
      weak: Object.entries((d.yard || {}).weak || {}).filter(([, n]) => n >= 1).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([ch]) => ch) }; };
  S.html.sum = () => { const s = Game.summary(), two = P.two(), num = (v, t) => (v === null ? '-' : v + t);
    const cell = (n, i) => `<span class="cell${n ? ' on' : ''}" role="img" aria-label="${M.of(i + 1, n)}"><i>${i + 1}</i><span
      data-face="${T.stages[i].who || 'star'}"></span><b>${n || '-'}</b></span>`;
    const box = (t, html, cls) => `<div class="${cls || ''}"><small>${t}</small>${html}</div>`;
    const had = [1, 2].map((n) => `<span>${n}</span>${['m', 'k'].map((k) => `<i class="${P.had(n, k) ? 'on' : ''}" role="img" aria-label="${T.duo.man(n)}
      ${k === 'm'
      ? T.mouse
      : T.keys}${P.had(n, k) ? ' ' + T.got : ''}" data-pic="had${k}"></i>`).join('')}`).join('');
    return `${S.bar('home', 'home', T.home)}<div class="hang card goal">${M.title}</div><div class="card sum">
      <div class="all"><small>${M.stars}</small><i data-star="1"></i><b>${s.stars}</b></div>
      <div class="cells">${s.per.map(cell).join('')}</div><div class="own"><span data-own></span><small>${Game.sign.now ? M.mine
        : Game.post.now().town.length ? T.post.town : M.none}</small></div>
      <div class="nums">${box(M.acc, `<b>${num(s.acc, '%')}</b>`)}${s.cpm === null ? '' : box(M.cpm,
        `<b>${s.cpm}</b><span>${M.unit}</span>`)}${box(s.weak.length || s.acc === null ? M.weak : M.free,
    `<span class="caps">${s.weak.map((ch) => `<kbd>${Art.lone(ch)}</kbd>`).join('') || (s.acc === null ? '<b>-</b>'
      : '<i data-star="1"></i>')}</span>`)}${two ? box(M.both, `<span class="who">${had}</span>`,
      'pairs') : ''}</div></div><div class="sumrow">${S.btn('map', M.map, 'map')}${S.btn('book:s9:1', M.more, '', 'go')}</div>`; };
})();
