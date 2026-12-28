// หอดูดาว (ด่านพิเศษ sx) เรื่องที่เกิน ป.4: หน้าเลือกดาว 8 ดวง ดวงไหนก่อนก็ได้  ดาวที่ N = โซน sxzN ลิงก์ #sxdN  ตัวดาวอยู่ js/stages/sx.js
(function () {
  const Game = window.Game, T = Game.text, W = T.sky, Save = Game.save, S = Game.screens, H = S.html, Sky = (Game.sky = {});
  // ซ่อนจากรายชื่อด่าน แผนที่ ใบสรุป และชุดทดสอบโซนจึงไม่นับเป็นด่าน (เหมือนไปรษณีย์)
  Object.defineProperty(Game.stage.all, 'sx', { value: { set: 'sxroom', zones: {} }, enumerable: false });
  Sky.has = (n) => !!Game.stage.zone('sx', n);
  // 0 ยังไม่ลอง 1 เล่นค้างไว้ 2 ได้ดาวแล้ว
  Sky.state = (n) => ((Save.data.stars['sxz' + n] || []).length ? 2 : Save.data.at['sxz' + n] ? 1 : 0);
  Sky.count = () => W.names.filter((_, i) => Sky.state(i + 1) === 2).length;

  // ที่ของดาวและเส้นที่โยงถึงกัน ตามภาพร่าง
  const AT = [[300, 164], [520, 236], [740, 160], [960, 184], [330, 338], [546, 400], [776, 346], [1004, 398]],
    LINE = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [1, 5], [5, 6], [6, 7], [3, 7]];
  H.sky = (arg) => { const two = Game.players.two(), got = arg && arg.got;
    const star = (t, i) => { const n = i + 1, s = Sky.state(n), on = Sky.has(n); return `<button class="star8 s${s}${on ? '' : ' later'}${got === n ? ' new' : ''}"
      style="left:${AT[i][0]}px;top:${AT[i][1]}px" data-go="star:${n}"><span data-art="star${s}:1.7:4"></span><b>${t}${s === 2
      ? `<i role="img" aria-label="${W.done}">✓</i>` : ''}</b>${on ? '' : `<small>${T.soonTag}</small>`}</button>`; };
    const seat = (n, t) => `<button class="btn${two === (n === 2) ? ' go' : ''}" data-go="mode:${n}" aria-pressed="${two === (n === 2)}" aria-label="${t}"
      ><span data-duo="${n}"></span><span class="t">${t}</span></button>`;
    return `${S.bar('map', 'map', T.back)}<div class="hang card goal"><em class="hard">${W.hard}</em><span class="say">${W.pick}</span><span class="tot"
      ><i data-star="1"></i>${Sky.count()} / ${AT.length}</span></div>
      <svg class="sky8" viewBox="0 0 1280 720" aria-hidden="true">${LINE.map(([a, b]) => `<path d="M${AT[a]}L${AT[b]}"/>`).join('')}</svg>
      ${W.names.map(star).join('')}${got ? `<div class="card gotit" role="status"><i data-star="1"></i><b>${W.got}</b><span>${W.names[got - 1]}</span></div>` : ''}
      <div class="crew">${seat(1, T.one)}${seat(2, T.two)}</div>`; };
  Sky.PROPS = [{ art: 'scope', x: -250, z: 1.12, k: 1.05, w: 340, h: 300 }];
  // ฮูกกับวับยืนข้างกล้อง
  Sky.decor = (c, t) => { const A = Game.scene, hop = Sky.count() && !A.lite ? Math.max(0, Math.sin(t * 2.4)) * 8 : 0;
    A.friend(c, 'owl', 'awake', 150, 236, 1.05, hop); A.actor(c, 'wab', 'happy', 80, 1046, 1.04, 0); };
})();
