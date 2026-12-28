// ฉากจบ s9z4: เพื่อนประจำด่าน 8 ตัวกับวิบวับออกมาโค้ง คลิกใครคนนั้นเล่นท่าของตัวเองแล้วพูดหนึ่งประโยค  กด "ดูใบสรุปวันนี้" ได้ตั้งแต่แรก
(function () {
  const Game = window.Game, Art = window.Art, Scene = Game.scene, U = Art.board, G = Art.paperGuide, T = Game.text, S = T.sign, C = Game.config, V = Art.view,
    UI = Art.paperUI;
  // [ชื่อ, x, ลึก, ขนาด] แถวหลังมาก่อน
  const CAST = [['octo', 652, 1.66, 210], ['snail', 818, 1.6, 200], ['chick', 262, 1.58, 200], ['mole', 452, 1.58, 205], ['owl', 1030, 1.58, 205],
    ['worm', 268, 1.09, 200], ['crab', 1024, 1.1, 205], ['hamster', 856, 1.1, 200], ['wib', 560, 1.12, 136], ['wab', 712, 1.12, 136]];
  const sin = Math.sin, PI = Math.PI, arc = (u) => sin(u * PI), hops = (u, n) => Math.abs(sin(u * PI * n));
  // ท่าประจำตัว u 0-1 คืน { x, y ขึ้นเป็นบวก, r หมุน, w h ยืดหด }
  const ACT = {
    chick: (u) => ({ y: hops(u, 3) * 70, r: sin(u * PI * 6) * 0.14 }), // กระโดดสามที
    mole: (u) => ({ y: u < 0.5 ? -170 * arc(Math.min(1, u * 1.6)) : 60 * arc((u - 0.5) * 2) }), // มุดดินแล้วโผล่
    snail: (u) => ({ x: sin(u * PI * 2) * 74, w: 1 + 0.12 * sin(u * PI * 4) }), // เลื่อนไปกลับ
    worm: (u) => ({ w: 1 + 0.24 * sin(u * PI * 6), h: 1 - 0.18 * sin(u * PI * 6) }), // ยืดหด
    owl: (u) => ({ y: arc(u) * 120, w: Math.cos(u * PI * 4) }), // บินหมุนตัว
    hamster: (u) => ({ r: u * PI * 4, y: arc(u) * 50 }), // ตีลังกา
    crab: (u) => ({ x: sin(u * PI * 4) * 62, y: hops(u, 6) * 16 }), // เดินข้างไวๆ
    octo: (u) => ({ r: sin(u * PI * 4) * 0.3, h: 1 + 0.14 * arc(u) }), // โยกโบกธง
    wib: (u) => ({ y: arc(u) * 110, r: sin(u * PI * 2) * 0.4 }), wab: (u) => ({ y: arc(u) * 110, r: -sin(u * PI * 2) * 0.4 })
  };
  let title = null; const art = {}, calm = matchMedia('(prefers-reduced-motion: reduce)');
  // ตัวละครพร้อมเงาและภาพสะท้อนเป็นภาพเดียว วาดสด 10 ตัวทุกเฟรมเครื่องช้าเหลือ 14 ภาพต่อวินาที
  const sprite = (t) => { if (art[t.id]) return art[t.id]; const [v, c] = Art.paper.canvas(Math.round(t.size * 1.5), Math.round(t.size * 1.9));
    c.translate(t.size * 0.75 - t.x, t.size - t.f); if (/^w[ia]b$/.test(t.id)) Scene.actor(c, t.id, 'happy', t.size, t.x, t.z, 0);
    else Scene.friend(c, t.id, 'awake', t.size, t.x, t.z, 0); return (art[t.id] = v); };
  Game.finale = (o) => {
    const st = { ...o, run: true, type: true, sig: () => [], look: null, how: 'left', t: 0, n: 0, hits: 0, phase: 'play', mood: 'happy', targets: [],
      bursts: [], fresh: true, rest: true,
      goal: T.play.s9z4.goal, can: T.play.s9z4.can, talk: null };
    st.targets = CAST.map(([id, x, z, size], i) => { const f = Scene.floor(z), h = size * (/^w[ia]b$/.test(id) ? 1.05 : 0.86);
      return { id, x, z, size, f, y: f - h / 2, h, w: h * 0.8, at: -9,
      done: false, i }; });
    const near = (x, y) => st.targets.filter((t) => Math.abs(t.x - x) < t.w / 2 + 6 && y > t.f - t.h - 8 && y < t.f + 12).sort((a, b) => a.z - b.z)[0];
    st.event = (kind, e) => { if (kind !== 'down' || e.el || st.phase !== 'play') return; const t = near(e.x, e.y); if (!t || st.t - t.at < C.sign.act) return;
      t.at = st.t; st.talk = t; Game.sound.fx('wake', t.i); if (!t.done) { t.done = true; st.hits++; st.fresh = true;
        } st.bursts.push({ x: t.x, y: t.y, at: st.t }); };
    // จบด่าน: ได้ดาวเมื่อไปดูใบสรุป
    st.end = () => { Game.save.star(st.id, 'main'); Game.players.done(st); };
    st.update = (dt) => { st.t += dt; const d = 0 - Scene.dark; Scene.dark = Scene.lite || Math.abs(d) < 0.01 ? 0 : Scene.dark + d * Math.min(1, dt * 2.5);
      Scene.grow = 1; };
    st.count = (ui) => { ui.querySelector('.say').textContent = st.goal; const b = ui.querySelector('.lamps');
      b.replaceChildren(...st.targets.slice(0, 8).map((_, i) =>
      UI.star(i < st.hits, 40))); if (!ui.querySelector('.tosum')) ui.querySelector('.scr').insertAdjacentHTML('beforeend', Game.screens.btn('finish',
        S.toSum, '', 'go tosum')); };
    // โหมดเบา: คนที่ยืนเฉยรวมเป็นภาพเดียวแถวละใบ วาดสดเฉพาะคนที่กำลังเล่นท่า
    const rows = [{}, {}], back = (t) => t.z > 1.3, busy = (t) => st.t - t.at < C.sign.act && !calm.matches;
    const row = (k) => { const r = rows[k], list = st.targets.filter((t) => back(t) === !k && !busy(t)), key = list.map((t) => t.id).join();
      if (!r.v) [r.v, r.c] = Art.paper.canvas(944, 560); if (r.key !== key) { r.key = key; r.c.setTransform(1, 0, 0, 1, 0, 0); r.c.clearRect(0, 0, 944, 560);
        r.c.translate(-168, -66); list.forEach((t) => put(r.c, t, 0)); } return r.v; };
    const put = (c, t, up) => c.drawImage(sprite(t), t.x - t.size * 0.75, t.f - up - t.size);
    const act = (c, t) => { const u = (st.t - t.at) / C.sign.act, on = busy(t), a = on ? ACT[t.id](u) : {}, y = t.f,
        bow = !on && !Scene.lite && st.t > 0.6 && st.t < 2.4 ? arc((st.t - 0.6) / 1.8) : 0, // เปิดฉากมาทุกคนโค้งพร้อมกัน
        idle = on || Scene.lite ? 0 : Math.abs(sin(st.t * 2 + t.i)) * 5, mid = /hamster|owl/.test(t.id) ? t.h / 2 : 0;
      c.save(); if (t.id === 'mole') { c.beginPath(); c.rect(0, 0, 1280, y + 10); c.clip(); }
      c.translate(t.x + (a.x || 0), y - mid - (a.y || 0)); c.rotate((a.r || 0) + bow * 0.1);
      c.scale(a.w === undefined ? 1 : a.w, (a.h || 1) * (1 - bow * 0.16)); c.translate(-t.x, mid - y); put(c, t, idle); c.restore(); };
    // เตรียมภาพให้ครบก่อนม่านเปิด
    title = title || UI.title(S.awake, 84, 780, 180); st.targets.forEach(sprite);
    st.draw = (c, still) => {
      c.save(); c.beginPath(); c.rect(168, 66, 944, 560); c.clip();
      if (!still) c.drawImage(title, 250, 86 + (Scene.lite ? 0 : sin(st.t * 1.4) * 4), 780, 180);
      if (Scene.lite) [0, 1].forEach((k) => { c.drawImage(row(k), 168, 66); st.targets.filter((t) => back(t) === !k && busy(t)).forEach((t) => act(c, t)); });
      else st.targets.forEach((t) => act(c, t));
      c.restore(); if (still) return;
      st.bursts = st.bursts.filter((b) => { const a = (st.t - b.at) / 0.8; if (a < 1) G.burst(c, b.x, b.y, 80, a); return a < 1; });
      if (st.talk && st.t - st.talk.at < C.sign.act + 1.4) { const t = st.talk, s = S.cheer[t.id], w = U.width(c, s, 30) + 48, x = Math.max(190 + w / 2,
        Math.min(1090 - w / 2, t.x)),
        y = Math.max(300, t.f - t.h - 74); V.piece(c, V.poly([[t.x - 14, y + 50], [t.x + 14, y + 50], [t.x, y + 74]]), '#fff6e2', 3);
          U.card(c, x - w / 2, y - 4, w, 58, 'cream', 14);
        U.text(c, s, x, y + 36, 30); }
      if (!Scene.lite) for (let i = 0; i < 4; i++) { const a = (st.t * 0.45 + i * 0.31) % 1; G.burst(c, 230 + ((i * 397) % 820), 150 + ((i * 131) % 120), 26,
        a); }
    };
    st.bot = () => { if (Scene.open < 0.96) return null; const t = st.targets.find((e) => !e.done); if (t && st.hits < 3) return [{ do: 'click', x: t.x,
      y: t.f - t.h * 0.4 }];
      const b = document.querySelector('.tosum').getBoundingClientRect(),
      g = document.getElementById('game').getBoundingClientRect(), k = 1280 / g.width; return [{ do: 'click', x: (b.x + b.width / 2 - g.x) * k,
        y: (b.y + b.height / 2 - g.y) * k }]; };
    return st;
  };
})();
