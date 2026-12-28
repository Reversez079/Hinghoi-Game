// เช็กฝีมือ (#check): งานสั้น 4 ข้อ คลิก ดับเบิลคลิก ลาก พิมพ์ ตรงกับด่าน 1-4 แล้วชี้ด่านที่ควรเริ่ม  ข้ามได้ทุกข้อ ไม่บอกเด็กว่าดูเวลา
// ยืมโซนเดิมมาฉากเดียวแบบเดียวกับรอบลองของถามวับ เกณฑ์อยู่ config.lesson.check
(function () {
  const Game = window.Game, T = Game.text, W = T.lesson, S = Game.screens, H = S.html, C = Game.config, K = C.lesson.check, Stage = Game.stage,
    Save = Game.save, Ch = (Game.check = {});
  // ซ่อนจากรายชื่อด่าน แผนที่ ใบสรุป และชุดทดสอบโซนจึงไม่นับเป็นด่าน
  Object.defineProperty(Stage.all, 'sc', { value: { set: 's1', zones: {} }, enumerable: false }); const zones = Stage.all.sc.zones;
  K.from.forEach(([from, over, skip], i) => { const sid = from.slice(0, 2), base = Stage.zone(sid, from.slice(3)), lay = base.layout, id = 'scz' + (i + 1);
    const def = { ...base, ways: { main: base.ways.main }, set: base.set || Stage.all[sid].set, duo: null, keep: true };
    // duo null = คนเมาส์ทำเองทั้งข้อ จึงวัดได้  keep = ไม่ย้ายเป้าแรกมากลางจอ
    if (lay) def.layout = (a, b, c, n, set) => lay(a, b, c, n + skip, set);
    zones['z' + (i + 1)] = def; C.zones[id] = { ...C.zones[from], ...over }; T.play[id] = { ...T.play[from], goal: W.tasks[i] }; });
  zones.z4 = { set: 'sl', props: [], ways: { main: {} }, finale: (o) => Game.typing.run({ ...o, key: null, words: T.words.check.slice(0, K.words),
    skin: Game.typing.skins.yard, per: K.words, pause: C.typing.between, fingers: false, bare: true, goal: () => W.tasks[3], can: '' }) };
  T.play.scz4 = { goal: W.tasks[3], can: '' };

  const dots = (z) =>
    `<span class="steps" role="img" aria-label="${W.step(z)}">${[1, 2, 3, 4].map((k) => `<i class="${k < z ? 'ok' : k === z ? 'on' : ''}"></i>`)
    .join('')}</span>`;
  const forget = () => { const d = Save.data; [d.stars, d.at, d.lv, d.past].forEach((o) => Object.keys(o).forEach((k) => { if (/^scz/.test(k)) delete o[k];
    })); };
  // จัดโซนที่เพิ่งเริ่มให้เป็นข้อเช็ก: ป้ายบอกข้อที่เท่าไร และนับว่าพลาดกี่ครั้ง
  Ch.begin = (z) => { if (z === 1) Save.data.check = {}; const st = Stage.now, miss = st.miss; st.lost = 0; if (miss) st.miss = (at) => { st.lost++;
    miss(at); };
    if (st.plan) st.plan.end = K.end; st.count = (ui) => { const b = ui.querySelector('.lamps'); if (!b) return;
      ui.querySelector('.say').textContent = W.tasks[z - 1];
      b.innerHTML = dots(z); }; };
  Ch.skip = () => S.btn('skip', W.skip, '', 'nav enough');
  // คล่อง = พลาดไม่เกินเกณฑ์ และไม่ได้หาอยู่นาน
  const good = (st) => { if (st.z === 4) return st.total > 0 && st.right / st.total >= K.acc && (st.total / Math.max(1, st.time)) * 60 >= K.cpm;
    const [miss, slow] = K.pass[st.z - 1]; return st.lost <= miss && st.t <= slow * Math.max(1, st.hits) + K.free; };
  Ch.done = (st, skipped) => { (Save.data.check = Save.data.check || {})[st.z] = skipped ? 'skip' : good(st) ? 'ok' : 'weak'; forget(); Save.write();
    return st.z < 4 ? st.z + 1 : 0; };
  // ด่านที่ควรเริ่ม: ข้อแรกที่ยังไม่คล่อง คล่องหมด = ด่าน 5  ยังไม่ได้เช็ก = ด่าน 1
  Ch.stage = () => { const r = Save.data.check; if (!r || Object.keys(r).length < 4) return 1; return [1, 2, 3, 4].find((k) => r[k] !== 'ok') || 5; };
  H.checked = () => { const r = Save.data.check || {}, to = Ch.stage(),
    say = (k) => (r[k] === 'ok' ? W.ok : k === to ? W.weak : r[k] === 'skip' ? W.skipped : W.later);
    return `${S.bar('map', 'map', T.back)}<div class="hang card goal">${W.done}</div><div class="card checked"><div class="four">${W.skills.map((t, i) => `<div
      class="${r[i + 1] === 'ok' ? 'ok' : i + 1 === to ? 'to' : ''}"><span data-face="${T.stages[i].who}"></span><b>${t}</b><small>${say(i + 1)}</small></div>`)
      .join('')}</div><div class="next"><span>${W.start}</span>${S.btn(`book:s${to}:1`, W.stage(to, T.stages[to - 1].n), '', 'go')}</div></div>
      <div class="mgo">${S.btn('map', W.pick)}${S.btn('check', W.again)}</div>`; };
  Ch.tile = () => `<button class="btn nav ctile" data-go="check"><span data-star="1"></span><b>${W.where}</b><b>${W.check}</b></button>`;
})();
