// ตัวเดินเรื่องของต้นแบบ: ฉาก ม่าน สปอตไลต์ วิบเป็นตัวชี้ทุกหน้า และโซนคลิกโคม
(function () {
  const Art = window.Art, S = window.Screens, V = Art.view, calm = matchMedia('(prefers-reduced-motion: reduce)').matches,
    game = document.getElementById('game'), ui = document.getElementById('ui');
  const [cb, ct] = ['.base', '.top'].map((q) => game.querySelector(q).getContext('2d'));
  new ResizeObserver((e) => game.style.setProperty('--k', e[0].contentRect.width / 1280)).observe(game.parentNode);
  const put = (c, who, mood, size, flap, wand, x, y, dim, lift) => { const w = size * Art.PAPER_PAD; V.paste(c, Art.paperDuo(who, mood, size, flap,
    wand), x, y, w, w, lift, dim); };
  const shadow = document.createElement('canvas'); shadow.width = shadow.height = 128;
  { const d = shadow.getContext('2d'), g = d.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(10,4,40,.6)'); g.addColorStop(1,
    'rgba(10,4,40,0)'); d.fillStyle = g; d.fillRect(0, 0, 128, 128); }

  Promise.all([['Kodchasan', 'หิ่งห้อยปลุกเมืองคอมกฟ1'], ['Noto Sans Thai Looped', 'ACPU'], ['Noto Sans Thai Looped', 'คลิก']].map(([f, t]) =>
    document.fonts.load(`700 24px '${f}'`, t))).catch(() => 0).then(() => {
    const show = Art.paperStage(), L = show.lamps, G = show.guide;
    game.style.setProperty('--grain', `url(${Art.paperUI.grain()})`);
    const s = { power: L.map(() => 0), day: 0, t: 0, dt: 0, px: 0, open: 0, still: calm, me: { x: 640, y: 450 }, spots: [], bare: true, next: -1 };
    let scr = '', after = null, lit = L.map(() => false), tip = { x: 640, y: 420 }, touched = false, down = false, mood = 'normal', end = 0, last = 0,
      face = 1, turn = 1, miss = 0, idle = 0, burst = null, slow = 0, key = '', curtain = 0, day = 0, want = 0, hover = 0, mode = 1, won = 0, toast = 0;
    const playing = () => scr === 'play' || scr === 'done' || scr === 'pause';

    function enter(name, arg) {
      scr = name; S.show(ui, name, arg); hover = 0; s.bare = !playing(); s.mode = mode;
      if (name === 'play') icons();
      want = name === 'home' || name === 'play' || name === 'done' ? 1 : name === 'pause' ? 0.55 : 0; if (calm) frame(last);
    }
    const reset = () => { lit = L.map(() => false); s.power = L.map(() => 0); s.day = day = 0; miss = idle = won = 0; s.spots = []; };
    // เปลี่ยนฉากหลังม่านปิดเสมอ
    function go(to) {
      const [n, a, b] = to.split(':');
      if (n === 'soon') { say('ร่างนี้เล่นได้ที่ ด่าน 1 โซน 3 คลิกปลุกโคม'); return; }
      if (n === 'opt') { S.opt[a] = +b; enter('set'); return; }
      if (n === 'mute') { S.opt.sound = 1 - S.opt.sound; enter('play'); return; }
      if (n === 'resume') { enter('play'); return; }
      if (n === 'pause' || (n === 'map' && scr === 'book') || (n === 'book' && scr === 'map')) { enter(n, a); return; }
      if (n === 'map' && +a) mode = +a;
      ui.innerHTML = ''; want = 0; after = () => { reset(); enter(n, a); }; if (calm) { after(); after = null; frame(last); }
    }
    function say(t) { game.querySelectorAll('.toast').forEach((e) => e.remove()); const d = document.createElement('div'); d.className = 'card toast';
      d.setAttribute('role', 'status'); d.textContent = t; ui.append(d); clearTimeout(toast); toast = setTimeout(() => d.remove(), 2600); }
    function icons() {
      const box = ui.querySelector('.lamps'); if (!box) return; const n = lit.filter(Boolean).length; box.innerHTML = '';
      L.forEach((_, i) => { const v = document.createElement('canvas'); v.width = v.height = 108; const c = v.getContext('2d'); c.translate(54, 51);
        c.scale(0.8, 0.8); Art.paperProps.lamp(c, i < n); box.append(v); });
    }
    const near = () => L.findIndex((l, i) => { const p = show.pos(i, s); return Math.hypot(p.x - tip.x, p.y - tip.y) < Math.max(62, l.s * 0.66); });
    const at = (e) => { const b = game.getBoundingClientRect(), x = ((e.clientX - b.left) * 1280) / b.width;
      if (Math.abs(x - tip.x) > 2) face = x > tip.x ? 1 : -1; tip = { x, y: ((e.clientY - b.top) * 720) / b.height }; idle = 0; touched = true; };
    game.onpointermove = (e) => { at(e); const p = e.target.closest && e.target.closest('.pick'); hover = p ? +p.dataset.who : 0; if (calm) frame(last); };
    game.onpointerdown = (e) => {
      at(e); down = e.button === 0; if (scr !== 'play' || e.button || e.target.closest('button') || s.open < 0.95) return;
      const i = near(); if (i >= 0 && !lit[i]) { lit[i] = true; burst = { i, at: s.t }; icons(); }
      const good = i >= 0 || lit.every(Boolean); miss = good ? 0 : miss + 1; mood = good ? 'happy' : 'oops'; end = performance.now() + 800;
      if (lit.every(Boolean) && !won) { won = 1; setTimeout(() => scr === 'play' && lit.every(Boolean) && enter('done'), calm ? 0 : 1500);
        } if (calm) frame(last);
    };
    addEventListener('pointerup', () => { down = false; if (calm) frame(last); });
    game.oncontextmenu = (e) => e.preventDefault();
    ui.onclick = (e) => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); };
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && scr === 'play') go('pause');
      else if (e.key === 'Escape' && scr === 'pause') go('resume'); });

    const floor = (z) => V.Y + V.H / z;
    function stand(who, m, size, x, z, hop, dim) { // ยืนบนเวที มีเงาและภาพสะท้อน
      const g = floor(z), h = size * 0.545; ct.save(); ct.beginPath(); ct.rect(168, 430, 944, scr === 'home' ? 112 : 196); ct.clip(); ct.translate(0,
        g * 2); ct.scale(1, -1);
        ct.globalAlpha = 0.3; put(ct, who, m, size, 0, false, x, g - h - hop); ct.restore();
      const a = 1 - hop / 90; ct.globalAlpha = a; ct.drawImage(shadow, x - size * 0.6, g - size * 0.13, size * 1.2, size * 0.26); ct.globalAlpha = 1;
        put(ct, who, m, size, 0, false, x, g - h - hop, dim, 5);
    }
    function lights(k) { // สปอตไลต์: หน้าแรกส่องตัวละคร ในด่านส่องโคมดวงถัดไป
      if (scr === 'home') { const f = floor(1.36); s.spots = [[364, 1], [916, 2]].map(([x, w]) => ({ x, y: 430, f, w: 1.5,
        a: s.open > 0.9 ? (hover && hover !== w ? 0.55 : 1) : 0 })); return; }
      const n = s.next, l = L[n], q = l && show.pos(n, s), to = q && { x: q.x, y: q.y, f: floor(l.z) }, o = s.spots[0] || (s.spots[0] = { x: 640,
        y: 300, f: 560, a: 0 }); s.spots.length = 1; o.w = 1;
      if (to) for (const e of ['x', 'y', 'f']) o[e] += Math.abs(to[e] - o[e]) < 0.6 ? to[e] - o[e] : (to[e] - o[e]) * k;
        const goal = to && playing() && s.open > 0.9 ? 1 : 0; o.a += Math.abs(goal - o.a) < 0.02 ? goal - o.a : (goal - o.a) * k;
    }
    function frame(now) {
      const gap = (now - last) / 1000; s.dt = Math.min(0.1, gap); last = now; s.t = calm ? 0.25 : now / 1000; idle += s.dt; const all = lit.every(Boolean);
      slow = gap > 0.026 ? slow + gap : Math.max(0, slow - 0.03); if (slow > 0.6 && gap < 1) s.lite = true; // เครื่องช้า เปิดโหมดเบา
      const ease = (v, g, k) => { const n = v + (g - v) * Math.min(1, s.dt * k); return calm || Math.abs(g - n) < 0.01 ? g : n; };
      curtain = calm ? want : curtain + Math.max(-s.dt * 2.2, Math.min(s.dt * 1.3, want - curtain));
        s.open = curtain === 1 ? 1 : 1 - Math.pow(1 - curtain, 2.4); if (after && curtain <= 0) { const f = after; after = null; f(); }
      // โหมดเบา: ไฟเปลี่ยนเป็นขั้น ฉากใหญ่จึงวาดใหม่ไม่กี่ครั้ง
      lit.forEach((on, i) => (s.power[i] = s.lite ? +on : ease(s.power[i], +on, 7)));
      day = Math.max(0, Math.min(1, day + (all && playing() ? s.dt : -s.dt) / 1.2));
        s.day = calm ? +(all && playing()) : s.lite ? Math.round(day * 3) / 3 : day; turn = ease(turn, face, 13);
        s.px = playing() ? ease(s.px, (tip.x - 640) / 640, 4) : 0; s.next = playing() ? lit.indexOf(false) : -1;
      const size = scr === 'play' ? 112 : 84; s.me = { x: tip.x - Art.PAPER_TIP.x * size, y: tip.y - Art.PAPER_TIP.y * size };
        lights(calm ? 1 : Math.min(1, s.dt * 7));
      const k = show.key(s); if (k !== key) { key = k; show.base(cb, s); }
      ct.clearRect(0, 0, 1280, 720); if (now > end) mood = all && playing() ? 'happy' : s.t % 4 < 0.14 ? 'blink' : 'normal';
      const bob = (p) => (calm ? 0 : Math.abs(Math.sin(s.t * 5 + p)) * 14);
      if (scr === 'home' && s.open > 0.9) { const m = (w) => (hover === w ? 'happy' : 'normal'), h = (w, p) => (hover === w ? bob(p) : 0); stand('wib',
        m(1), 184, 364, 1.36, h(1, 0), 0); stand('wib', m(2), 170, 846, 1.36, h(2, 0), 0); stand('wab', m(2), 170, 990, 1.36, h(2, 1.5), 0); }
      if (playing() && s.open > 0.9) {
        const C = s.lite || calm ? 0 : s.px * 24, dim = 0.24 * (1 - s.day) * (1 - Math.max(s.power[0], s.power[1])); stand('wab',
          all ? 'happy' : 'normal', 108, 640 - (60 + C) / 1.16, 1.16, all ? bob(1) : 0, dim);
        const n = s.next, hot = near(); if (burst) { const a = (s.t - burst.at) / 0.7; if (a > 1 || calm) burst = null; else {
          const p = show.pos(burst.i, s); show.lamp(ct, burst.i, true, 1 + Math.sin(a * 3.14) * 0.28, s); G.burst(ct, p.x, p.y, p.s / 2, a); } }
        if (scr === 'play' && n >= 0) { const p = show.pos(n, s), r = L[n].s * 0.62; if (hot >= 0 && !lit[hot]) show.lamp(ct, hot, false, 1.14, s);
          if (hot !== n) show.lamp(ct, n, false, 1.03 + Math.sin(s.t * 5) * 0.04, s); if (miss > 2 || (idle > 5 && touched)) G.trail(ct, tip, p, r,
            s.t); G.bubble(ct, p.x, p.y, r, L[n].side, s.t); }
      }
      if (scr === 'play') Art.paperUI.mouse(ct, 1196, 632, down);
      if (touched || scr === 'play') { const flap = calm ? 0 : [0, 1, 2, 1][Math.floor(s.t * 13) % 4], w = Math.abs(turn) < 0.98 ? Math.max(0.12,
        Math.abs(turn)) : 1; ct.save(); ct.translate(tip.x, 0); ct.scale(w, 1); ct.translate(-tip.x, 0); put(ct, 'wib', mood, size, flap, true, s.me.x,
          s.me.y, 0, 9); ct.restore(); G.dot(ct, tip.x, tip.y); }
      if (!calm && !document.hidden) requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !calm) { last = performance.now(); requestAnimationFrame(frame); } });
    enter('home'); if (calm) frame(0); else requestAnimationFrame(frame); document.documentElement.dataset.ready = 1;
  });
})();
