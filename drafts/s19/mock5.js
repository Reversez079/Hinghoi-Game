// ร่างรอบห้า (28 ธ.ค. 2569) วางทับเกมที่ build แล้ว ยังไม่ใช่โค้ดของเกม: หน้าจบโซนให้เลือกเอง ป้ายต่อไปในหน้าเลือกด่าน และปุ่มฟังคำสั่งซ้ำ
(function () {
  const Game = window.Game, S = Game.screens, H = S.html, T = Game.text, W = T.menu, K = Game.skills, Save = Game.save, D = (window.Draft = { done: 0, map: 0, say: 0 }),
    old = { done: H.done, map: H.map, play: H.play }, css = document.createElement('style'), st = T.stages; document.head.append(css); Save.write = () => 0;
  const has = (id, w) => (Save.data.stars[id] || []).includes(w), star = (on) => `<i data-star="${+on}"></i>`;
  const waysOf = (sid, z) => Object.keys(Game.stage.zone(sid, z).ways), nm = (w) => (w === 'main' ? T.pickWay.main : T.ways[w]);
  const three = (sid, k) => waysOf(sid, k).map((w) => star(has(`${sid}z${k}`, w))).join('');
  H.done = (a) => { if (!D.done) return old.done(a); const i = st.findIndex((s) => s.id === a.sid), s = st[i], id = `${a.sid}z${a.z}`, ws = waysOf(a.sid, a.z), left = ws.filter((w) => !has(id, w)),
      nz = (a.z % s.z.length) + 1, head = `${S.bar('map', 'map', T.back)}<div class="hang card goal">${T.can + a.st.can}</div>`;
    const rail = `<div class="dz">${s.z.map((n, k) => `<span class="${k + 1 === a.z ? 'me' : ''}"><b>${k + 1}</b><em>${three(a.sid, k + 1)}</em></span>`).join('')}</div>`;
    const foot = `<div class="foot">${S.btn('book:' + a.sid, T.zones, 'map')}${S.btn('post', T.specials[0].n, '', 'hp post')}</div>`;
    const way = (w) => { const on = has(id, w); return `<button class="btn wy${on ? ' got' : ''}" data-go="play:${a.sid}:${a.z}:${w}"><span class="pic" data-way="${id}:${w}"></span><b>${nm(w)}</b>${star(on)}</button>`; };
    const next = `<div class="nz"><i class="no">${nz}</i><b>${s.z[nz - 1]}</b></div>`;
    const lack = s.z.map((n, k) => [k + 1, waysOf(a.sid, k + 1).filter((w) => !has(`${a.sid}z${k + 1}`, w))]).filter((e) => e[1].length), sum = lack.reduce((n, e) => n + e[1].length, 0);
    if (D.done === 3) return `${head.replace(T.can + a.st.can, W.end(i + 1))}<div class="card fn"><h2>ทำอะไรต่อดี เลือกได้เลย</h2><div class="two"><div class="box"><div class="lab"><b>เก็บดาวในด่านนี้ เหลือ ${sum} ดวง</b></div><div class="ws">${lack.map(([k, w]) =>
      `<button class="btn wy" data-go="play"><span class="pic" data-way="${a.sid}z${k}:${w[0]}"></span><b>${k}. ${s.z[k - 1]}</b><em>${three(a.sid, k)}</em></button>`).join('')}</div></div>
      <div class="box"><div class="lab"><b>ไปด่าน ${i + 2}</b></div><button class="btn wy nx2" data-go="play"><span class="pic" data-way="${st[i + 1].id}z1:main"></span><b>${st[i + 1].s}</b></button></div></div></div>${rail}${foot}`;
    if (!left.length) return `${head}<div class="card fn all"><div class="big3">${ws.map(() => star(1)).join('')}</div><h2>เก็บดาวครบแล้ว</h2><div class="two one"><button class="btn go ch" data-go="play">${next}<strong>ไปโซนต่อไป</strong></button></div></div>${rail}${foot}`;
    if (D.done === 1) return `${head}<div class="card fn"><h2>ทำอะไรต่อดี เลือกได้เลย</h2><div class="two"><div class="box"><div class="lab">${three(a.sid, a.z)}<b>เก็บดาวเพิ่ม</b></div><div class="ws">${left.map(way).join('')}</div></div>
      <div class="box"><div class="lab"><b>ไปโซนต่อไป</b></div><button class="btn wy nx2" data-go="play"><span class="pic" data-way="${a.sid}z${nz}:main"></span><b>${nz}. ${s.z[nz - 1]}</b></button></div></div></div>${rail}${foot}`;
    return `${head}<div class="card fn"><h2>${a.z}. ${s.z[a.z - 1]}</h2><div class="ws w3">${ws.map(way).join('')}</div></div><div class="foot f2">${S.btn('book:' + a.sid, T.zones, 'map')}<button class="btn" data-go="play">ไปโซน ${nz} ${s.z[nz - 1]} ${S.icon('play', 34)}</button></div>${rail}`; };
  H.map = () => { let h = old.map(); if (D.map === 1) h = h.replace('class="tag"', 'class="tag low"');
    if (D.map === 2) h = h.replace(/<em class="tag">([^<]*)<\/em>/, '').replace(/(place first[\s\S]*?<\/button>)<i class="n">(\d)<\/i>/, '$1<i class="n big">$2</i>'); return h; };
  H.play = () => { const h = old.play(); return D.say ? h.replace('<div class="hang card goal"><span class="say">', `<div class="hang card goal"><span class="spk${D.say > 1 ? ' on' : ''}">${S.icon('sound', 40)}</span><span class="say">`) : h; };
  css.textContent = `.fn{position:absolute;left:118px;top:104px;width:1044px;height:398px;padding:12px 30px;box-sizing:border-box}.fn h2{margin:0 0 8px;text-align:center;font-size:38px;line-height:1.4}
  .fn .two{display:grid;grid-template-columns:1.72fr 1fr;gap:24px}.box{padding:10px 16px 18px;border-radius:20px;background:#f3dcb4}.lab{display:flex;justify-content:center;align-items:center;gap:6px;height:50px;font-size:30px}.lab b{margin-left:6px}.lab canvas{width:34px;height:34px}
  .ws{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:18px}.btn.wy{display:grid;justify-items:center;gap:4px;height:250px;padding:12px 10px 6px;align-content:start;font-size:28px;line-height:1.3;border-radius:18px;min-width:0}.wy .pic canvas{display:block;width:100%;max-width:236px;height:142px;border-radius:10px;object-fit:cover}
  .wy i canvas{width:34px;height:34px}.wy.nx2{width:100%}.w3 .btn.wy{height:296px;grid-template-rows:auto auto auto}.w3 .pic canvas{max-width:280px;height:176px}.wy.got{filter:saturate(.75)}
  .dz{position:absolute;left:50%;top:516px;translate:-50% 0;display:flex;gap:14px;padding:9px 20px;border-radius:24px;background:#fff3da;box-shadow:0 0 0 3px #e0b070,0 6px 12px rgba(20,4,44,.4)}.dz span{display:flex;align-items:center;gap:8px;padding:3px 12px;border-radius:16px}.dz .me{background:#ffd873}.dz b{width:40px;height:40px;border-radius:50%;background:#c9574a;color:#fff6e2;text-align:center;line-height:40px;font-size:25px}.dz em{display:flex}.dz canvas{width:28px;height:28px}
  .all{text-align:center}.big3{display:flex;justify-content:center;gap:10px}.big3 canvas{width:104px;height:104px}.all h2{font-size:46px}.fn .two.one{display:block}.btn.ch{margin:0 auto;justify-items:center;width:560px;height:128px;display:grid;gap:0;font-size:36px}.nz{display:flex;gap:10px;align-items:center;font-size:28px}.nz .no{width:40px;height:40px;border-radius:50%;background:#c9574a;color:#fff6e2;font-style:normal;line-height:40px;font-size:25px}
  .tag.low{top:auto;left:50%;translate:-50% 0;bottom:-27px;line-height:32px;z-index:3}.wy em canvas{width:30px;height:30px}.wy em{display:flex}
  .slot .n.big{width:50px;height:50px;line-height:49px;font-size:31px;right:-9px;top:-17px;color:#5a1f3c;background:linear-gradient(#ffe07a,#ffb03a);box-shadow:0 0 0 4px #fff6e2,0 0 0 8px #e2603a}
  .place.first{outline:5px solid #fff3b0;box-shadow:0 0 0 5px #fff3b0,0 5px 0 rgba(60,20,40,.28)}.ptr{position:absolute;left:auto;right:-34px;bottom:-40px;z-index:3;pointer-events:none}
  .spk{display:grid;place-items:center;width:52px;height:52px;margin:-4px 0 -4px -18px;border-radius:14px;background:linear-gradient(#ffe07a,#ffb03a)}.spk.on{box-shadow:0 0 0 4px #fff6e2,0 0 0 9px #e2603a}`;
})();
