// แผนที่ 9 ด่านกับ 3 ที่พิเศษ หน้าเลือกโซนกับแบบฝึก และลิงก์ตรงจุด เช่น #s1z3 #s4z2-2p #s1z3-memo-2p-40
(function () {
  const Game = window.Game, T = Game.text, S = Game.screens, H = S.html, M = (Game.map = {}), POSTER = [0, 1, 2, 3, 4, 5, 6, 8, 7],
    GOES = { sq: 'ask', sp: 'post' }; // โปสเตอร์ใน paper-ui.js

  H.map = () => {
    const card = (s, i) => `<button class="btn place${i + 1 === Game.check.stage() ? ' first' : ''}" data-go="book:${s.id}"><i>${i + 1}</i><span
      data-face="${s.who || 'star'}"></span>
      <b>${s.s}</b></button>`;
    const special = (s) => `<button class="btn spot ${s.id === 'sq' ? 'go' : 'nav'}" data-go="${GOES[s.id] || 'soon'}">${s.id === 'sq'
      ? '<span class="mark">?</span>' : `<span data-art="${s.id === 'sp' ? 'sp:1.05:4' : 'sx:1.7:0'}"></span>`}
      <span><b>${s.n}</b><small>${s.d}</small></span></button>`;
    return `${S.bar('home', 'home', T.home)}<div class="hang card goal">${T.where}</div><div
      class="town">${T.stages.map(card).join('')}${Game.check.tile()}</div>
      <div class="extra">${T.specials.map(special).join('')}</div>${Game.save.any() ? S.btn('sum', T.lesson.sum, '', 'tosheet') : ''}`;
  };
  // เลือกโซนและแบบฝึก: ซ้ายคือโซน ขวาคือการ์ดของโซนที่เลือก กดแบบไหนก่อนก็ได้ เกมไม่ชี้นำ  หน้านี้คือหน้าจบด้วย (st = โซนที่เพิ่งเล่นจบ)
  const star = (id, w) => { const on = (Game.save.data.stars[id] || []).includes(w);
    return `<i data-star="${+on}"${on ? ` role="img" aria-label="${T.stars}"` : ''}></i>`; };
  H.book = ({ sid, z, st }) => {
    const i = T.stages.findIndex((s) => s.id === sid), s = T.stages[i], id = `${sid}z${z}`, def = Game.stage.zone(sid, z), two = Game.players.two(),
      P = T.pickWay;
    const tab = (name, k) => { const on = Game.stage.zone(sid, k + 1); return `<button class="btn${k + 1 === z ? ' go' : ''}${on ? '' : ' later'}"
      data-go="zone:${sid}:${k + 1}" aria-pressed="${k + 1 === z}"><span class="no">${k + 1}</span><span class="name">${name}<span class="got">${on
      ? Object.keys(on.ways).map((w) => star(`${sid}z${k + 1}`, w)).join('') : `<em>${T.soonTag}</em>`}</span></span></button>`; };
    const real = def && def.desk, named = def && def.names, // names = ชื่อการ์ดของแต่ละแบบ (ด่าน 9)
      card = (w, k) => `<button class="btn go way${st && st.z === z && st.way === w ? ' new' : ''}" data-go="play:${sid}:${z}:${w}">
      <span class="pic" data-way="${id}:${w}"></span><small>${real
        && !named ? P.real : P.no(k + 1)}</small><b>${named ? named[w] : real ? s.z[z - 1] : w === 'main' ? P.main
      : T.ways[w]}</b>${star(id, w)}</button>`;
    const seat = (n, t) => `<button class="btn${two === (n === 2) ? ' go' : ''}" data-go="mode:${n}" aria-pressed="${two === (n === 2)}" aria-label="${t}"
      ><span data-duo="${n}"></span><span class="t">${t}</span></button>`, strip = st ? Game.players.strip() : '';
    return `${S.bar('map', 'map', T.back)}<div class="hang card goal">${st ? T.can + st.can : `${i + 1}. ${s.n}`}</div>
      <div class="rail n${s.z.length}">${s.z.map(tab).join('')}</div><div class="card book"><h2>${z}. ${s.z[z - 1]}${named
      ? `: ${T.sign.which[z - 1]}` : ''}</h2>${def
      ? `<div class="trio n${Object.keys(def.ways).length}">${Object.keys(def.ways).map(card).join('')}</div>`
      : `<span data-poster="${POSTER[i]}"></span><p>${T.soon}</p>`}</div>${strip}<div class="crew${strip ? ' mini' : ''}">${seat(1, T.one)}${seat(2,
        T.two)}</div>`;
  };
  // หน้าจบโซนชวนไปเล่นรอเพื่อนที่ไปรษณีย์
  H.done = (a) => H.book(a) + (Game.lesson.low() ? S.btn('card', T.lesson.card, '', 'go topost') : S.btn('post',
    `<span data-art="sp:1.05:4"></span>${T.post.play}`, '', 'nav topost'));
  // อ่านลิงก์ คืน null ถ้าไม่ใช่ลิงก์ของเกม
  M.link = (hash) => {
    // ลิงก์ที่ไม่ใช่โซนก็ลงท้ายด้วยเวลาเรียนได้ เช่น #map-40 #sl-th-40
    const min = /^(#(?:map|sum|card|check|sl|sp).*)-(30|40|50)$/.exec(hash); if (min) { const l = M.link(min[1]); return l && { ...l, time: +min[2] }; }
    if (hash === '#check') return { to: 'check' }; const c = /^#card([1-9])?$/.exec(hash); if (c) return { to: 'card', no: +c[1] || 0 };
    if (hash === '#map' || hash === '#sum') return { to: hash.slice(1) }; const q = /^#q(\d\d)$/.exec(hash); if (q) return { to: 'ask', no: +q[1] };
    const y = /^#sl(?:-(th|en|mix|num|check|(?:shift|say)(?:-(?:th|en))?))?(-2p)?$/.exec(hash); if (y) return { to: 'yard', kind: y[1], mode: y[2] ? 2 : 1 };
    const p = /^#sp(?:z(\d\d?))?(-2p)?$/.exec(hash); if (p) return { to: 'post', no: +p[1] || 0, mode: p[2] ? 2 : 1 };
    const m = /^#(s[1-9])(?:z(\d))?((?:-\w+)*)$/.exec(hash); if (!m) return null; const s = T.stages.find((e) => e.id === m[1]), z = +m[2] || 0,
      opt = m[3].split('-').filter(Boolean), out = { to: z && z <= s.z.length ? 'play' : 'book', sid: s.id, z, mode: opt.includes('2p') ? 2 : 1 };
    opt.forEach((o) => { if (/^\d+$/.test(o)) out.time = +o; else if (o !== '2p' && o !== '1p') out.way = o; }); return out;
  };
})();
