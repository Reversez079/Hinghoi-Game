// แผนที่ 9 ด่านกับ 3 ที่พิเศษ รายการโซนของแต่ละด่าน และลิงก์ตรงจุด เช่น #s1z3 #s4z2-2p #s1z3-memo-2p-40
(function () {
  const Game = window.Game, T = Game.text, S = Game.screens, H = S.html, M = (Game.map = {}), POSTER = [0, 1, 2, 3, 4, 5, 6, 8, 7]; // โปสเตอร์ใน paper-ui.js
  const stars = (id) => (Game.save.data.stars[id] || []).length;

  H.map = () => {
    const card = (s, i) => `<button class="btn place${i ? '' : ' first'}" data-go="book:${s.id}"><i>${i + 1}</i><span data-face="${s.who || 'star'}"></span>
      <b>${s.s}</b></button>`;
    const special = (s) => `<button class="btn spot ${s.id === 'sq' ? 'go' : 'nav'}" data-go="${s.id === 'sq' ? 'ask' : 'soon'}">${s.id === 'sq'
      ? '<span class="mark">?</span>' : `<span data-art="${s.id === 'sp' ? 'sp:1.05:4' : 'sx:1.7:0'}"></span>`}
      <span><b>${s.n}</b><small>${s.d}</small></span></button>`;
    return `${S.bar('home', 'home', T.home)}<div class="hang card goal">${T.where}</div><div class="town">${T.stages.map(card).join('')}</div>
      <div class="extra">${T.specials.map(special).join('')}</div>`;
  };
  H.book = (sid) => {
    const i = T.stages.findIndex((s) => s.id === sid), s = T.stages[i];
    const zone = (z, k) => { const id = `${sid}z${k + 1}`, on = Game.stage.zone(sid, k + 1); return `<button class="btn${on ? ' go' : ' later'}"
      data-go="${on ? 'play:' + sid + ':' + (k + 1) : 'soon'}"><span class="no">${k + 1}</span>${z}${on ? '<span class="got" aria-hidden="true">'
      + '★'.repeat(stars(id)) + '</span>' : `<em>${T.soonTag}</em>`}</button>`; };
    return `${S.bar('map', 'map', T.back)}<div class="hang card book"><div><span data-poster="${POSTER[i]}"></span><h2>${i + 1}. ${s.n}</h2>
      <p>${s.line}</p><p>${T.skill}${s.k}</p></div><div class="zones n${s.z.length}">${s.z.map(zone).join('')}</div></div>`;
  };
  // โซนถัดไปที่เล่นได้ในด่านเดียวกัน หรือด่านถัดไป
  M.next = (sid, z) => {
    const i = T.stages.findIndex((s) => s.id === sid); for (let k = z + 1; k <= T.stages[i].z.length; k++) if (Game.stage.zone(sid, k)) return [sid, k];
    for (let j = i + 1; j < T.stages.length; j++) for (let k = 1; k <= T.stages[j].z.length;
      k++) if (Game.stage.zone(T.stages[j].id, k)) return [T.stages[j].id, k];
    return null;
  };
  // อ่านลิงก์ คืน null ถ้าไม่ใช่ลิงก์ของเกม
  M.link = (hash) => {
    if (hash === '#map') return { to: 'map' }; const q = /^#q(\d\d)$/.exec(hash); if (q) return { to: 'ask', no: +q[1] };
    const y = /^#sl(?:-(th|en|mix|num|check|(?:shift|say)(?:-(?:th|en))?))?(-2p)?$/.exec(hash); if (y) return { to: 'yard', kind: y[1], mode: y[2] ? 2 : 1 };
    const m = /^#(s[1-9])(?:z(\d))?((?:-\w+)*)$/.exec(hash); if (!m) return null; const s = T.stages.find((e) => e.id === m[1]), z = +m[2] || 0,
      opt = m[3].split('-').filter(Boolean), out = { to: z && z <= s.z.length ? 'play' : 'book', sid: s.id, z, mode: opt.includes('2p') ? 2 : 1 };
    opt.forEach((o) => { if (/^\d+$/.test(o)) out.time = +o; else if (o !== '2p' && o !== '1p') out.way = o; }); return out;
  };
})();
