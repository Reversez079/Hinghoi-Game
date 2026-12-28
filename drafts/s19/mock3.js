// ร่างรอบ S19 ครั้งที่สี่ (28 ธ.ค. 2569) วางทับเกมที่ build แล้ว: ชื่อตัวละครในหน้าแรก และหน้าหยุดที่มีตั้งค่ากับหน้าแรก ยังไม่ใช่โค้ดของเกม
(function () {
  const Game = window.Game, S = Game.screens, H = S.html, T = Game.text, K = Game.skills, btn = S.btn, D = (window.Draft = { name: 0, stop: 0 }), css = document.createElement('style');
  document.head.append(css); Game.config.news.on = false; Game.save.write = () => 0; const old = { home: H.home, pause: H.pause, set: H.set };
  const NAME = [() => '', () => `<div class="tag t1"><b>วิบ</b>${K.html('m:left', 40)}</div><div class="tag t2"><b>วับ</b>${K.html('keys', 46)}</div>`,
    () => `<div class="say1 s1">เราชื่อ<b>วิบ</b></div><div class="say1 s2">เราชื่อ<b>วับ</b></div>`];
  H.home = () => old.home() + NAME[D.name]();
  const tile = (go, icon, t, c) => `<button class="tl4 ${c || ''}" data-go="${go}">${S.icon(icon, 62)}<b>${t}</b></button>`, two = () => Game.players.two();
  const mate = () => btn(two() ? 'mode:1' : 'mode:2', two() ? T.alone : `<span data-duo></span>${T.friend}`, '', 'mate');
  const quick = ([t, k]) => { const n = Game.save.data.opt[k]; return `<span>${t}</span><span class="loud"><button class="btn">−</button><i>${[1, 2, 3, 4, 5].map((i) => `<u${i <= n ? ' class="on"' : ''}></u>`).join('')}</i><button class="btn">+</button></span>`; };
  const PAUSE = [old.pause,
    () => `<div class="hang card panel stopa"><h2>${T.rest}</h2>${btn('resume', T.resume, 'play', 'go bigr')}<div class="four">${tile('again', 'again', T.again)}${tile('book:s1', 'map', T.zones)}${
      tile('set', 'gear', 'ตั้งค่า')}${tile('home', 'home', 'หน้าแรก')}</div>${mate()}</div>`,
    () => `<div class="hang card panel stopb"><h2>${T.rest}</h2><div class="lr"><div class="l2">${btn('resume', T.resume, 'play', 'go bigr')}${btn('again', T.again, 'again')}${btn('book:s1', T.zones, 'map')}${btn('home',
      'หน้าแรก', 'home')}${mate()}</div><div class="r2"><div class="set">${T.volume.map(quick).join('')}</div>${btn('set', 'ตั้งค่าอื่น', 'gear')}</div></div></div>`];
  H.pause = (id) => PAUSE[D.stop](id);
  H.set = (tab) => (D.back ? old.set(tab).replace(/<button[^>]*data-go="home"[\s\S]*?<\/button>/, btn('resume', 'กลับ', 'play', 'backb')) : old.set(tab));
  css.textContent = `.tag{position:absolute;top:220px;height:58px;padding:0 16px;display:flex;align-items:center;gap:8px;border-radius:14px;transform:translateX(-50%);color:#4a1a30;font-size:36px;line-height:1;box-shadow:0 0 0 3px #fff6e2,0 6px 10px rgba(20,4,44,.45);white-space:nowrap}
  .tag::after{content:'';position:absolute;left:50%;bottom:-15px;margin-left:-11px;border:11px solid transparent;border-bottom:0;border-top:14px solid #fff6e2}.t1{left:292px;background:linear-gradient(#ffe38a,#ffc13a)}.t2{left:492px;background:linear-gradient(#a8ecf6,#55c8de)}
  .say1{position:absolute;top:226px;transform:translateX(-50%);padding:6px 16px;border-radius:22px;background:#fffaf0;color:#4a1a30;font-size:27px;line-height:1.5;white-space:nowrap;box-shadow:0 6px 10px rgba(20,4,44,.45)}.say1 b{font-size:36px;margin-left:8px;color:#c9612a}.s2 b{color:#14708f}
  .say1::after{content:'';position:absolute;left:50%;bottom:-16px;border:9px solid transparent;border-bottom:0;border-top:18px solid #fffaf0}.s1{left:290px}.s2{left:510px}
  .stopa{width:800px;padding:14px 40px 28px}.stopa h2,.stopb h2{margin:0 0 10px}.bigr{width:100%;min-height:100px!important;font-size:50px!important}.four{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin:26px 0 24px}
  .tl4{border:0;height:150px;border-radius:18px;font:inherit;color:var(--plum);background:var(--grain),linear-gradient(#fffaf0,#f6dcb0);box-shadow:0 0 0 3px #e0b070,0 7px 0 #c98a50;display:grid;place-items:center;align-content:center;gap:6px;cursor:none}.tl4 b{font-size:30px;line-height:1.3}
  .mate{min-height:62px;font-size:29px}.stopb{width:900px;padding:8px 40px 24px}.lr{display:grid;grid-template-columns:330px 1fr;gap:40px;align-items:center}.l2{display:grid;gap:13px}.l2 .btn{min-height:62px;font-size:29px}.l2 .bigr{min-height:84px!important;font-size:42px!important}
  .r2{display:grid;gap:30px;justify-items:center;padding:26px 20px;border-radius:20px;background:#f3dcb4}.r2 .set{gap:22px 18px;font-size:27px}.r2 .loud{gap:10px}.r2 .loud .btn{width:54px}.r2 .loud u{width:18px}
  .backb{position:absolute;left:24px;top:14px;min-height:70px;font-size:30px}.backb [data-icon]{transform:scaleX(-1)}`;
})();
