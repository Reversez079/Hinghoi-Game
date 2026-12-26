(function () {
  const Art = window.Art, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fit = new ResizeObserver((es) => es.forEach((e) => e.target.style.setProperty('--k', e.contentRect.width / 1280)));
  document.querySelectorAll('.stage').forEach((s) => fit.observe(s));

  // วาดตัวละคร จุดกลางอยู่ที่ x, y
  const KIT = {
    cozy: { pad: Art.COZY_PAD, tip: Art.COZY_TIP,
      put(c, who, mood, size, flap, wand, x, y) { const w = size * Art.COZY_PAD; c.drawImage(Art.cozyDuo(who, mood, size, flap, wand), x - w / 2,
        y - w / 2, w, w); } },
    paper: { pad: Art.PAPER_PAD, tip: Art.PAPER_TIP,
      put(c, who, mood, size, flap, wand, x, y, dim, lift) { const w = size * Art.PAPER_PAD; Art.view.paste(c, Art.paperDuo(who, mood, size, flap,
        wand), x, y, w, w, lift, dim); } }
  };
  document.querySelectorAll('canvas.duo').forEach((cv) => {
    const k = cv.dataset.kit, px = +cv.dataset.size, q = Math.min(2, Math.max(1, devicePixelRatio || 1)), side = Math.round(px * KIT[k].pad * q);
    cv.width = cv.height = side; KIT[k].put(cv.getContext('2d'), cv.dataset.who, 'normal', Math.round(px * q), 0, false, side / 2, side / 2);
    cv.style.width = cv.style.height = px * KIT[k].pad + 'px';
  });

  // เกมย่อหนึ่งฉาก ใช้ร่วมกันสองแนว: ผืนล่างคือฉาก ผืนบนคือวิบ วับ และตัวชี้เป้า
  function play(id, kit, scene, size, words, extra) {
    const el = document.getElementById(id), [cb, ct] = [...el.querySelectorAll('canvas')].map((v) => v.getContext('2d')), cv = ct.canvas, K = KIT[kit],
      N = scene.lamps.length, G = scene.guide || Art.guide;
    const s = { lit: Array(N).fill(false), power: Array(N).fill(0), tip: { ...extra.start }, day: 0, t: 0, dt: 0, px: 0, open: 1, cheer: 0, still: calm,
      me: { x: 640, y: 450 } };
    let mood = 'normal', end = 0, last = 0, seen = false, running = false, key = '', face = 1, turn = 1, miss = 0, idle = 0, burst = null, slow = 0,
      touched = false;
    const icons = scene.lamps.map(() => { const v = document.createElement('canvas'); v.width = v.height = 108; el.querySelector('.lamps').append(v);
      return v; });
    const next = () => s.lit.indexOf(false);
    const count = () => {
      const n = s.lit.filter(Boolean).length; s.all = n === N;
      icons.forEach((v, i) => { const c = v.getContext('2d'); c.clearRect(0, 0, 108, 108); c.save(); c.translate(54, 54); scene.icon(c, i < n); c.restore(); });
      el.querySelector('.say').textContent = s.all ? words[1] : words[0]; el.querySelector('.again').hidden = !s.all;
    };
    const near = () => scene.lamps.findIndex((l, i) => { const p = scene.pos(i, s); return Math.hypot(p.x - s.tip.x, p.y - s.tip.y) < Math.max(62,
      l.s * 0.66); });
    const move = (e) => {
      const b = cv.getBoundingClientRect(), x = ((e.clientX - b.left) * 1280) / b.width; if (Math.abs(x - s.tip.x) > 2) face = x > s.tip.x ? 1 : -1;
      s.tip = { x, y: ((e.clientY - b.top) * 720) / b.height }; idle = 0; touched = true; if (calm) frame(last);
    };
    cv.onpointermove = move;
    cv.onpointerdown = (e) => {
      if (e.button) return; move(e); const i = near(), fresh = i >= 0 && !s.lit[i], other = i < 0 && scene.poke && scene.poke(s.tip);
      if (fresh) { s.lit[i] = true; burst = { i, at: s.t }; count(); }
      miss = i >= 0 || other || s.all ? 0 : miss + 1; mood = i >= 0 || other || s.all ? 'happy' : 'oops'; end = performance.now() + 800; if (calm) frame(last);
    };
    el.querySelector('.again').onclick = () => { s.lit.fill(false); s.restart = true; miss = 0; count(); if (calm) frame(last); };
    function frame(now) {
      const gap = (now - last) / 1000; s.dt = Math.min(0.04, gap); last = now; s.t = calm ? 0.25 : now / 1000; idle += s.dt;
      slow = gap > 0.026 ? slow + 1 : Math.max(0, slow - 2); if (slow > 24) s.lite = true; // เครื่องช้า เปิดโหมดเบา
      const go = (v, g, k) => { const n = v + (g - v) * Math.min(1, s.dt * k); return calm || Math.abs(g - n) < 0.01 ? g : n; };
      s.lit.forEach((on, i) => (s.power[i] = go(s.power[i], +on, 7))); s.day = go(s.day, +s.all, 2); s.cheer = go(s.cheer, +s.all, 3); turn = go(turn,
        face, 13); s.px = go(s.px, (s.tip.x - 640) / 640, 4);
      s.me = { x: s.tip.x - K.tip.x * size, y: s.tip.y - K.tip.y * size }; s.next = next(); if (extra.step) extra.step(s);
      if (now > end) mood = s.all ? 'happy' : s.t % 4 < 0.14 ? 'blink' : 'normal';
      const k = scene.key(s); if (k !== key) { key = k; scene.base(cb, s); }
      ct.clearRect(0, 0, 1280, 720); if (extra.under) extra.under(ct, s);
      const n = next(), hot = near();
      if (burst) { const a = (s.t - burst.at) / 0.7; if (a > 1 || calm) burst = null; else { const p = scene.pos(burst.i, s); scene.lamp(ct, burst.i,
        true, 1 + Math.sin(a * 3.14) * 0.28, s); G.burst(ct, p.x, p.y, p.s / 2, a); } }
      if (n >= 0 && s.open === 1) {
        const p = scene.pos(n, s), l = scene.lamps[n], r = l.s * 0.62; G.ring(ct, p.x, p.y, r, s.t);
        if (hot >= 0 && !s.lit[hot]) scene.lamp(ct, hot, false, 1.16, s); if (hot !== n) scene.lamp(ct, n, false, 1.03 + Math.sin(s.t * 5) * 0.05, s);
        if (miss > 1 || (idle > 5 && touched)) G.trail(ct, s.tip, p, r, s.t);
        G.bubble(ct, p.x, p.y, r, l.side, s.t, scene.line);
      }
      const flap = calm ? 0 : [0, 1, 2, 1][Math.floor(s.t * 13) % 4], tw = kit === 'paper' && Math.abs(turn) < 0.98 ? Math.max(0.12, Math.abs(turn)) : 1;
      ct.save(); ct.translate(s.tip.x, 0); ct.scale(tw, 1); ct.translate(-s.tip.x, 0); K.put(ct, 'wib', mood, size, flap, true, s.me.x, s.me.y, 0, 9);
        ct.restore();
      if (G.dot) G.dot(ct, s.tip.x, s.tip.y); else { ct.beginPath(); ct.arc(s.tip.x, s.tip.y, 5, 0, 7); ct.fillStyle = '#fff'; ct.fill();
        ct.lineWidth = 3; ct.strokeStyle = scene.line; ct.stroke(); }
      if (!calm && seen && !document.hidden) requestAnimationFrame(frame); else running = false;
    }
    const wake = () => { if (!running && !calm && seen && !document.hidden) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
    new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; wake(); }).observe(cv); document.addEventListener('visibilitychange', wake);
    count(); frame(0); return s;
  }

  // ตัวหนังสือในภาพต้องรอฟอนต์
  Promise.all(['กฟสายไฟของเล่นคลิกเหมียว', 'ACPUZ'].map((t) => document.fonts.load('700 24px Mali', t))).catch(() => 0).then(() => {
    const room = Art.cozyRoom(), sit = Art.cozyAt(148, 160, 12), cat = room.cat, full = { power: [1, 1, 1, 1, 1], day: 1, awake: false }; let purr = 0;
    room.icon = (c, on) => Art.cozy.things.lantern(c, on, 76); room.poke = (p) => Math.abs(p.x - cat.x) < 50 && Math.abs(p.y - cat.y) < 42 && (purr = 2);
    play('room', 'cozy', room, 84, ['ปลุกโคมให้ครบ', 'บ้านอุ่นแล้ว!'], {
      start: { x: 520, y: 500 },
      step: (s) => { purr = Math.max(0, purr - s.dt); s.awake = s.all || purr > 0; },
      under: (c, s) => {
        KIT.cozy.put(c, 'wab', 'sit', 84, 0, false, sit.x, sit.y - 22 - (s.all && !calm ? Math.abs(Math.sin(s.t * 5)) * 8 : 0)); if (purr <= 0) return;
        c.fillStyle = '#fff6e2'; c.strokeStyle = room.line; c.lineWidth = 3; c.beginPath(); c.roundRect(cat.x - 62, cat.y - 104, 124, 46, 22); c.fill();
          c.stroke();
        c.fillStyle = room.line; c.font = '700 26px Mali'; c.textAlign = 'center'; c.fillText('เหมียว', cat.x, cat.y - 72);
      } });

    const show = Art.paperStage(), halo = document.createElement('canvas'), V = Art.view; let open = calm ? 1 : 0, shut = false;
    halo.width = halo.height = 128; { const d = halo.getContext('2d'), g = d.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0,
      'rgba(10,4,40,.6)'); g.addColorStop(1, 'rgba(10,4,40,0)'); d.fillStyle = g; d.fillRect(0, 0, 128, 128); }
    show.icon = (c, on) => { c.scale(0.8, 0.8); c.translate(0, -3); Art.paperProps.lamp(c, on); };
    play('show', 'paper', show, 112, ['ปลุกโคมให้ครบ', 'ฉากครบแล้ว ปรบมือ!'], {
      start: { x: 730, y: 490 },
      step: (s) => { if (s.restart) { s.restart = false; shut = !calm; } open = calm ? 1 : Math.max(0, Math.min(1, open + s.dt * (shut ? -2 : 0.9)));
        if (open === 0) shut = false; s.open = 1 - Math.pow(1 - open, 3);
        // สปอตไลต์กวาดไปหาโคมดวงถัดไป
        const n = s.next, q = n >= 0 ? show.pos(n, s) : null, l = show.lamps[n], to = q && { x: q.x, y: q.y, f: V.Y + V.H / l.z },
          k = calm ? 1 : Math.min(1, s.dt * 7); if (!s.spot) s.spot = { ...(to || { x: 640, y: 300, f: 560 }), a: 0 };
        if (to) for (const e of ['x', 'y', 'f']) s.spot[e] += Math.abs(to[e] - s.spot[e]) < 0.6 ? to[e] - s.spot[e] : (to[e] - s.spot[e]) * k;
        const want = to && s.open > 0.95 ? 1 : 0; s.spot.a += Math.abs(want - s.spot.a) < 0.02 ? want - s.spot.a : (want - s.spot.a) * k;
      },
      under: (c, s) => {
        if (s.open < 0.9) return; const C = s.lite || calm ? 0 : s.px * 24, x = 640 - (60 + C) / 1.16,
          hop = s.all && !calm ? Math.abs(Math.sin(s.t * 5)) * 16 : 0, y = V.Y + V.H / 1.16 - 59 - hop,
            dim = 0.24 * (1 - s.day) * (1 - Math.max(s.power[0], s.power[1])), m = s.all ? 'happy' : 'normal';
        const shade = (z, X, foot) => { const g = V.Y + V.H / z, a = Math.max(0.15, 1 - Math.max(0, g - foot) / 420); c.globalAlpha = a;
          c.drawImage(halo, X - 60 * a, g - 13 * a, 120 * a, 26 * a); c.globalAlpha = 1; };
        c.save(); c.beginPath(); c.rect(168, 430, 944, 196); c.clip(); c.translate(0, (V.Y + V.H / 1.16) * 2); c.scale(1, -1); c.globalAlpha = 0.34;
          KIT.paper.put(c, 'wab', m, 108, 0, false, x, y); c.restore();
        shade(1.16, x, y + 59); shade(1.08, Math.max(190, Math.min(1090, s.me.x)), s.me.y + 61); KIT.paper.put(c, 'wab', m, 108, 0, false, x, y, dim, 5);
        if (s.lite) return; c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.5 * (1 - s.day); c.drawImage(show.guide.spark,
          s.me.x - 120, s.me.y - 100,
          260, 260); c.restore(); // แสงตัววิบ
      } });

    // หน้าแรกของแต่ละแนว
    const h = document.getElementById('homeCozy').getContext('2d'); Art.cozyBack(h);
    const [mini, mc] = Art.cozy.canvas(1280, 720); room.base(mc, full, true); KIT.cozy.put(mc, 'wab', 'sit', 84, 0, false, sit.x, sit.y - 22);
    h.drawImage(mini, 440, 84, 952, 535.5); KIT.cozy.put(h, 'wib', 'happy', 150, 1, true, 1080, 560);
    const q = document.getElementById('homePaper').getContext('2d'); Art.paperStage().base(q, { power: [1, 1, 0, 1, 1], day: 0.35, dt: 0, t: 1, px: 0,
      open: 1, still: true, me: { x: 640, y: 400 } });
    KIT.paper.put(q, 'wib', 'happy', 150, 1, true, 234, 520); KIT.paper.put(q, 'wab', 'happy', 150, 1, false, 1052, 520);
    document.documentElement.dataset.ready = 1;
  });
})();
