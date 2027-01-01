// หน้าเลือกโซนกับแบบฝึก และลิงก์ตรงจุด เช่น #s1z3 #s4z2-2p #s1z3-memo-2p-40
(function () {
  const Game = window.Game, T = Game.text, S = Game.screens, H = S.html, M = (Game.map = {}), POSTER = [0, 1, 2, 3, 4, 5, 6, 8, 7]; // โปสเตอร์ใน paper-ui.js

  // เลือกโซนและแบบฝึก: ซ้ายคือโซน ขวาคือการ์ดของโซนที่เลือก กดแบบไหนก่อนก็ได้ เกมไม่ชี้นำ  หน้านี้คือหน้าจบด้วย (st = โซนที่เพิ่งเล่นจบ)
  const star = (id, w) => { const on = (Game.save.data.stars[id] || []).includes(w);
    return `<i data-star="${+on}"${on ? ` role="img" aria-label="${T.stars}"` : ''}></i>`; };
  // ชื่อของแบบฝึกบนการ์ด
  M.way = (sid, z, w) => { const d = Game.stage.zone(sid, z); return d.names ? d.names[w] : d.desk ? T.stages.find((s) => s.id === sid).z[z - 1]
    : w === 'main' ? T.pickWay.main : T.ways[w]; };
  H.book = ({ sid, z }) => {
    const i = T.stages.findIndex((s) => s.id === sid), s = T.stages[i], id = `${sid}z${z}`, def = Game.stage.zone(sid, z), two = Game.players.two(),
      P = T.pickWay;
    const tab = (name, k) => { const on = Game.stage.zone(sid, k + 1); return `<button class="btn${k + 1 === z ? ' go' : ''}${on ? '' : ' later'}"
      data-go="zone:${sid}:${k + 1}" aria-pressed="${k + 1 === z}"><span class="no">${k + 1}</span>${
        on ? `<span class="zp" data-way="${sid}z${k + 1}:main"></span>` : ''}<span class="name">${name}<span class="got">${on
      ? Object.keys(on.ways).map((w) => star(`${sid}z${k + 1}`, w)).join('') : `<em>${T.soonTag}</em>`}</span></span></button>`; };
    const real = def && def.desk, named = def && def.names, // names = ชื่อการ์ดของแต่ละแบบ (ด่าน 9)
      card = (w, k) => `<button class="btn go way" data-go="play:${sid}:${z}:${w}">
      <span class="pic" data-way="${id}:${w}"></span><small>${real
        && !named ? P.real : P.no(k + 1)}</small><b>${M.way(sid, z, w)}</b>${star(id, w)}</button>`;
    const seat = (n, t) => `<button class="btn${two === (n === 2) ? ' go' : ''}" data-go="mode:${n}" aria-pressed="${two === (n === 2)}" aria-label="${t}"
      ><span data-duo="${n}"></span><span class="t">${t}</span></button>`;
    return `${S.bar('map', 'map', T.back)}<div class="hang card goal">${T.menu.stage(i + 1, s.n)}</div>
      <div class="rail n${s.z.length}">${s.z.map(tab).join('')}</div><div class="card book"><div class="hd2"><h2>${named ? T.sign.which[z - 1]
      : s.z[z - 1]}</h2><div class="train">${Game.skills.html(Game.skills.of(sid, z),
        58)}<span>${T.menu.train(T.play[id].brief || T.play[id].can)}</span></div></div>${def
      ? `<div class="trio n${Object.keys(def.ways).length}">${Object.keys(def.ways).map(card).join('')}</div>`
      : `<span data-poster="${POSTER[i]}"></span><p>${T.soon}</p>`}</div><div class="crew">${seat(1, T.one)}${seat(2,
        T.two)}</div>`;
  };
  // อ่านลิงก์ คืน null ถ้าไม่ใช่ลิงก์ของเกม
  M.link = (hash) => {
    // ลิงก์ที่ไม่ใช่โซนก็ลงท้ายด้วยเวลาเรียนได้ เช่น #map-40 #sl-th-40
    const min = /^(#(?:map|sum|card|check|sl|sp|sx).*)-(30|40|50)$/.exec(hash); if (min) { const l = M.link(min[1]); return l && { ...l, time: +min[2] }; }
    if (hash === '#check') return { to: 'check' }; const c = /^#card([1-9])?$/.exec(hash); if (c) return { to: 'card', no: +c[1] || 0 };
    if (hash === '#map' || hash === '#sum') return { to: hash.slice(1) }; const q = /^#q(\d\d)$/.exec(hash); if (q) return { to: 'ask', no: +q[1] };
    const y = /^#sl(?:-(th|en|mix|num|check|(?:shift|say)(?:-(?:th|en))?))?(-2p)?$/.exec(hash); if (y) return { to: 'yard', kind: y[1], mode: y[2] ? 2 : 1 };
    const p = /^#sp(?:z(\d\d?))?(-2p)?$/.exec(hash); if (p) return { to: 'post', no: +p[1] || 0, mode: p[2] ? 2 : 1 };
    const x = /^#sx(?:d([1-8]))?(-2p)?$/.exec(hash); if (x) return { to: 'sky', no: +x[1] || 0, mode: x[2] ? 2 : 1 };
    const m = /^#(s[1-9])(?:z(\d))?((?:-\w+)*)$/.exec(hash); if (!m) return null; const s = T.stages.find((e) => e.id === m[1]), z = +m[2] || 0,
      opt = m[3].split('-').filter(Boolean), out = { to: z && z <= s.z.length ? 'play' : 'book', sid: s.id, z, mode: opt.includes('2p') ? 2 : 1 };
    opt.forEach((o) => { if (/^\d+$/.test(o)) out.time = +o; else if (o !== '2p' && o !== '1p') out.way = o; }); return out;
  };
})();
