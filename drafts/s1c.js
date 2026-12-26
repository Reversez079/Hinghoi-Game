(function () {
  const Art = window.Art, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const star = (on, l) => `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"
    fill="${on ? '#f2bb3f' : '#e6dccb'}" stroke="${l}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  const mouse = (l) => `<svg viewBox="0 0 92 120"><path d="M46 22C46 4 62 12 64 3" fill="none" stroke="${l}" stroke-width="5" stroke-linecap="round"/>
    <rect x="10" y="20" width="72" height="96" rx="36" fill="#fff6e2" stroke="${l}" stroke-width="5"/>
    <path class="left" d="M46 20a36 36 0 0 0-36 36v12h36z" stroke="${l}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M10 68h72M46 20v48" stroke="${l}" stroke-width="5"/>
    <rect x="38" y="34" width="16" height="24" rx="8" fill="#8fb2cf" stroke="${l}" stroke-width="4"/></svg>`;
  const fit = new ResizeObserver((es) => es.forEach((e) => e.target.style.setProperty('--k', e.contentRect.width / 1280)));
  document.querySelectorAll('.stage').forEach((s) => fit.observe(s));

  // ตัวละครของแต่ละแนว: วาดลง ctx โดยให้จุดกลางอยู่ที่ x, y
  const KIT = {
    cozy: { pad: Art.COZY_PAD, tip: Art.COZY_TIP, line: '#573433',
      put(c, who, mood, size, flap, wand, x, y) { const w = size * Art.COZY_PAD; c.drawImage(Art.cozyDuo(who, mood, size, flap, wand), x - w / 2,
        y - w / 2, w, w); } },
    paper: { pad: Art.PAPER_PAD, tip: Art.PAPER_TIP, line: '#211a2e',
      put(c, who, mood, size, flap, wand, x, y, turn) {
        const w = size * Art.PAPER_PAD, s = Art.paperDuo(who, mood, size, flap, wand), d = size * 0.07;
        c.save(); c.translate(x, y); c.scale(turn === undefined ? 1 : turn, 1);
        c.globalAlpha = 0.3; c.drawImage(s.shade, -w / 2 + d, -w / 2 + d, w, w); c.globalAlpha = 1; c.drawImage(s.img, -w / 2, -w / 2, w, w); c.restore();
      } }
  };
  function paint(cv, kit, who, mood, px, wand) {
    const q = Math.min(2, Math.max(1, devicePixelRatio || 1)), side = Math.round(px * KIT[kit].pad * q);
    cv.width = cv.height = side;
    KIT[kit].put(cv.getContext('2d'), who, mood, Math.round(px * q), 0, wand, side / 2, side / 2);
  }
  document.querySelectorAll('canvas.duo').forEach((cv) => {
    const k = cv.dataset.kit, px = +cv.dataset.size;
    paint(cv, k, cv.dataset.who, 'normal', px); cv.style.width = cv.style.height = px * KIT[k].pad + 'px';
  });
  const POSE = [['normal', 'ปกติ'], ['happy', 'ดีใจ'], ['oops', 'พลาด'], ['sleep', 'หลับ']];
  document.querySelectorAll('.cast').forEach((box) => {
    const kit = box.dataset.kit;
    ['wib', 'wab'].forEach((w) => {
      const d = document.createElement('div');
      d.innerHTML = `<div class="poses">${POSE.map((p) => `<div><canvas data-m="${p[0]}" data-s="170"></canvas>${p[1]}</div>`).join('')}</div>
        <div class="small">ขนาดในเกม 48 พิกเซล ${POSE.slice(0, 3).map((p) => `<canvas data-m="${p[0]}" data-s="48"
          style="width:${48 * KIT[kit].pad}px"></canvas>`).join('')}</div>`;
      d.querySelectorAll('canvas').forEach((cv) => paint(cv, kit, w, cv.dataset.m, +cv.dataset.s, w === 'wib' && cv.dataset.m === 'normal'));
      box.append(d);
    });
  });

  // เกมย่อหนึ่งฉาก ใช้ร่วมกันทั้งสองแนว
  function play(id, kit, lamps, size, words, render) {
    const el = document.getElementById(id), cv = el.querySelector('canvas'), c = cv.getContext('2d'), $ = (s) => el.querySelector(s), K = KIT[kit];
    const s = { lit: lamps.map((_, i) => i === 0), power: lamps.map((_, i) => +(i === 0)), tip: { x: 560, y: 380 }, day: 0, t: 0, dt: 0, face: 1,
      turn: 1, cheer: 0, clicks: [] };
    let touched = false, mood = 'normal', end = 0, last = 0, seen = false, running = false;
    $('.mouse').innerHTML = mouse(K.line);
    const count = () => {
      const n = s.lit.filter(Boolean).length;
      $('.stars').innerHTML = lamps.map((_, i) => star(i < n, K.line)).join('');
      $('.word').textContent = n === lamps.length ? words[1] : words[0];
      $('.again').hidden = n < lamps.length; s.all = n === lamps.length;
    };
    const move = (e) => {
      const b = cv.getBoundingClientRect(), x = ((e.clientX - b.left) * 1280) / b.width;
      if (Math.abs(x - s.tip.x) > 2) s.face = x > s.tip.x ? 1 : -1;
      s.tip = { x, y: ((e.clientY - b.top) * 720) / b.height }; touched = true;
      if (calm) frame(last);
    };
    cv.onpointermove = move;
    cv.onpointerdown = (e) => {
      if (e.button) return;
      move(e); $('.mouse').classList.add('down');
      const i = lamps.findIndex((l) => Math.abs(l.x - s.tip.x) < l.s * 0.55 && Math.abs(l.y - s.tip.y) < l.s * 0.6);
      const other = i < 0 && s.poke && s.poke(s.tip);
      if (i >= 0) { s.lit[i] = true; count(); }
      mood = i >= 0 || other ? 'happy' : 'oops'; end = performance.now() + 800;
      if (calm) frame(last);
    };
    addEventListener('pointerup', () => $('.mouse').classList.remove('down'));
    $('.again').onclick = () => { s.lit.fill(false); s.lit[0] = true; s.restart = true; count(); if (calm) frame(last); };
    function frame(now) {
      s.dt = Math.min(0.04, (now - last) / 1000); last = now; s.t = calm ? 1 : now / 1000; s.still = calm;
      const go = (v, g, k) => (calm ? g : v + (g - v) * Math.min(1, s.dt * k));
      lamps.forEach((_, i) => { s.power[i] = go(s.power[i], +s.lit[i], 6); if (s.power[i] < 0.01) s.power[i] = 0; if (s.power[i] > 0.99) s.power[i] = 1; });
      s.day = go(s.day, +s.all, 1.8); if (s.day > 0.985) s.day = 1; if (s.day < 0.01) s.day = 0; s.cheer = go(s.cheer, +s.all, 3); s.turn = go(s.turn,
        s.face, 13);
      if (!touched && !calm) { const x = 560 + Math.sin(s.t * 0.7) * 130; s.face = Math.cos(s.t * 0.7) > 0 ? 1 : -1; s.tip = { x,
        y: 380 + Math.sin(s.t * 1.4) * 40 }; }
      if (now > end) mood = s.all ? 'happy' : s.t % 4 < 0.14 ? 'blink' : 'normal';
      const flap = calm ? 0 : [0, 1, 2, 1][Math.floor(s.t * 13) % 4];
      s.me = { x: s.tip.x - K.tip.x * size, y: s.tip.y - K.tip.y * size };
      render(c, s, () => {
        K.put(c, 'wib', mood, size, flap, true, s.me.x, s.me.y);
        c.beginPath(); c.arc(s.tip.x, s.tip.y, 4, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = K.line; c.stroke();
      }, flap);
      if (!calm && seen && !document.hidden) requestAnimationFrame(frame); else running = false;
    }
    const wake = () => { if (!running && !calm && seen && !document.hidden) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
    new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; wake(); }).observe(cv);
    document.addEventListener('visibilitychange', wake);
    count(); frame(0);
    return s;
  }

  // ตัวหนังสือในภาพต้องรอฟอนต์
  Promise.all(['กฟสายไฟของเล่น', 'ACPUZ'].map((t) => document.fonts.load('700 24px Mali', t))).catch(() => 0).then(() => {
    const room = Art.cozyRoom(), sit = Art.cozyAt(148, 160, 12), cat = Art.cozyAt(Art.CAT.a, Art.CAT.b, 20);
    let purr = 0;
    const a = play('room', 'cozy', Art.COZY_LAMPS, 88, ['คลิก = เปิดโคม', 'บ้านอุ่นแล้ว!'], (c, s, wib) => {
      purr = Math.max(0, purr - s.dt);
      room(c, s.power, { x: s.me.x, y: s.me.y, r: 330 }, s.day, (s.all ? 1 : 0) + (purr > 0 ? 2 : 0), (q) => KIT.cozy.put(q, 'wab', 'sit', 84, 0, false,
        sit.x, sit.y - 22));
      if (purr > 0) {
        c.fillStyle = '#fff6e2'; c.strokeStyle = '#573433'; c.lineWidth = 3; c.beginPath(); c.roundRect(cat.x - 62, cat.y - 104, 124, 46, 22); c.fill();
          c.stroke();
        c.fillStyle = '#573433'; c.font = '700 26px Mali'; c.textAlign = 'center'; c.fillText('เหมียว', cat.x, cat.y - 72);
      }
      wib();
    });
    a.poke = (p) => Math.abs(p.x - cat.x) < 50 && Math.abs(p.y - cat.y) < 42 && (purr = 2);

    const stage = Art.paperStage(); let open = calm ? 1 : 0, px = 0, shut = false, slow = 0, lite = false;
    play('show', 'paper', Art.PAPER_LAMPS, 92, ['คลิก = เปิดโคม', 'ฉากครบแล้ว ปรบมือ!'], (c, s, wib, flap) => {
      if (s.restart) { s.restart = false; shut = !calm; }
      open = calm ? 1 : Math.max(0, Math.min(1, open + s.dt * (shut ? -2 : 0.9))); if (open === 0) shut = false;
      // เฟรมช้ากว่า 26 ms ต่อเนื่อง ถือว่าเครื่องช้า เปิดโหมดเบา
      if (open === 1 && !calm && !lite) { slow = s.dt > 0.026 ? slow + 1 : Math.max(0, slow - 2); lite = slow > 20; }
      px += ((s.tip.x - 640) / 640 - px) * (calm ? 1 : Math.min(1, s.dt * 4));
      stage(c, { power: s.power, me: s.me, day: s.day, dt: s.dt, t: s.t, px: calm ? 0 : px, open: 1 - Math.pow(1 - open, 3), still: s.still,
        cheer: s.cheer, lite,
        actors: (q, top) => {
          if (!top) return KIT.paper.put(q, 'wab', s.all ? 'happy' : 'normal', 88, flap, false, 566,
            520 - (s.all && !calm ? Math.abs(Math.sin(s.t * 5)) * 14 : 0));
          const t = Math.abs(s.turn) < 0.98 ? Math.max(0.12, Math.abs(s.turn)) : 1; // พลิกแผ่นกระดาษตอนหันกลับ
          q.save(); q.translate(s.tip.x, 0); q.scale(t, 1); q.translate(-s.tip.x, 0); wib(); q.restore();
        } });
    });

    // หน้าแรกของแต่ละแนว
    const h = document.getElementById('homeCozy').getContext('2d'); Art.cozyBack(h);
    const [mini, mc] = Art.cozy.canvas(1280, 720); room(mc, [1, 1, 1, 1, 1, 1], null, 1, false, (q) => KIT.cozy.put(q, 'wab', 'sit', 84, 0, false,
      sit.x, sit.y - 22), true);
    h.drawImage(mini, 440, 84, 952, 535.5); KIT.cozy.put(h, 'wib', 'happy', 150, 1, true, 1080, 560);
    stage(document.getElementById('homePaper').getContext('2d'), { power: [1, 1, 0, 0, 0, 0], day: 0.55, dt: 0, t: 1, px: 0, open: 1, still: true, cheer: 0,
      actors: (q, top) => { if (top) { KIT.paper.put(q, 'wib', 'happy', 150, 1, true, 224, 480); KIT.paper.put(q, 'wab', 'happy', 150, 1, false, 1062,
        480); } } });
    document.documentElement.dataset.ready = 1;
  });
})();
