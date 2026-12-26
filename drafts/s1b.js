(function () {
  const Art = window.Art, $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  Art.star = (on) => `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.600L12 17.3 6.1 20.600l1.3-6.600L2.5 9.400l6.6-.8z"
    fill="${on ? '#ffd23f' : '#cfd3ea'}" stroke="#2a1a4a" stroke-width="2" stroke-linejoin="round"/></svg>`;
  $('gMouse').innerHTML = `<svg viewBox="0 0 92 120"><path d="M46 22C46 4 62 12 64 3" fill="none" stroke="#2a1a4a" stroke-width="6" stroke-linecap="round"/>
    <rect x="10" y="20" width="72" height="96" rx="36" fill="#fff6df" stroke="#2a1a4a" stroke-width="6"/>
    <path class="left" d="M46 20a36 36 0 0 0-36 36v12h36z" stroke="#2a1a4a" stroke-width="6" stroke-linejoin="round"/>
    <path d="M10 68h72M46 20v48" stroke="#2a1a4a" stroke-width="6"/><rect x="38" y="34" width="16" height="24" rx="8" fill="#5bc8ff"
      stroke="#2a1a4a" stroke-width="5"/></svg>`;
  // ย่อขยายจอ
  const fit = new ResizeObserver((es) => es.forEach((e) => e.target.style.setProperty('--k', e.contentRect.width / 1280)));
  document.querySelectorAll('.stage').forEach((s) => fit.observe(s));

  function paint(cv, who, mood, px) {
    const q = Math.round(px * Math.min(2, Math.max(1, devicePixelRatio || 1))), s = Art.duo(who, mood, q, 0);
    cv.width = s.width; cv.height = s.height;
    cv.getContext('2d').drawImage(s, 0, 0);
  }
  document.querySelectorAll('canvas.duo').forEach((cv) => {
    const px = +cv.dataset.size;
    paint(cv, cv.dataset.who, cv.dataset.mood || 'normal', px);
    cv.style.width = cv.style.height = px * Art.DUO_PAD + 'px';
  });
  const POSE = [['normal', 'ปกติ'], ['happy', 'ดีใจ'], ['oops', 'พลาด'], ['sleep', 'หลับ']];
  $('cast').innerHTML = ['wib', 'wab'].map((w) => `<div><div class="poses">${POSE.map(([m, n]) =>
    `<div><canvas data-w="${w}" data-m="${m}" data-s="170"></canvas>${n}</div>`).join('')}</div>
    <div class="small">ขนาดในเกม 48 พิกเซล ${POSE.slice(0, 3).map(([m]) => `<canvas data-w="${w}" data-m="${m}" data-s="48"
      style="width:${48 * Art.DUO_PAD}px"></canvas>`).join('')}</div></div>`).join('');
  document.querySelectorAll('#cast canvas').forEach((cv) => paint(cv, cv.dataset.w, cv.dataset.m, +cv.dataset.s));

  // ตัวหนังสือบนปุ่มและหลังคาวาดลงภาพ จึงต้องรอฟอนต์ก่อน
  Promise.all(['กฟ', 'ACPUZROM'].map((t) => document.fonts.load('700 24px Mali', t))).catch(() => 0).then(start);

  function start() {
    const town = Art.district(), L = Art.LEDS, cv = $('scene'), ctx = cv.getContext('2d');
    const lit = L.map((_, i) => i === 0), r = L.map((_, i) => (i === 0 ? 190 : 0));
    const bulb = L.map((l) => [false, true].map((on) => {
      const [b, c] = Art.ink.canvas(Math.ceil(l.s * 1.2), Math.ceil(l.s * 1.7));
      c.translate(l.s * 0.6, l.s * 0.7); Art.led(c, l.s, on, l.k);
      return b;
    }));
    let tip = { x: 560, y: 470 }, touched = false, mood = 'normal', moodEnd = 0, last = 0, seen = true, running = false, dayR = 0;
    const count = () => {
      const n = lit.filter(Boolean).length;
      $('gStars').innerHTML = L.map((_, i) => Art.star(i < n)).join('');
      $('gWord').textContent = n === 6 ? 'ย่านสวนตื่นแล้ว!' : 'คลิก = เปิดไฟ';
      $('again').hidden = n < 6;
    };
    const at = (e) => {
      const b = cv.getBoundingClientRect();
      tip = { x: ((e.clientX - b.left) * 1280) / b.width, y: ((e.clientY - b.top) * 720) / b.height };
      touched = true;
      if (calm) frame(last);
    };
    cv.onpointermove = at;
    cv.onpointerdown = (e) => {
      if (e.button) return;
      at(e);
      $('gMouse').classList.add('down');
      const i = L.findIndex((l) => Math.abs(l.x - tip.x) < l.s * 0.5 && tip.y > l.y - l.s * 0.6 && tip.y < l.y + l.s * 0.75);
      const bright = lit.every(Boolean) || L.some((l, k) => lit[k] && Math.hypot(l.x - tip.x, l.y - tip.y) < r[k]);
      if (i >= 0) { lit[i] = true; count(); mood = 'happy'; } else mood = bright && town.poke(tip.x, tip.y) ? 'happy' : 'oops';
      moodEnd = performance.now() + 800;
      if (calm) frame(last);
    };
    addEventListener('pointerup', () => $('gMouse').classList.remove('down'));
    $('again').onclick = () => { lit.fill(false); lit[0] = true; count(); if (calm) frame(last); };

    function fly(who, x, y, size, m, t) {
      const flap = calm ? 0 : [0, 1, 2, 1][Math.floor(t * 14) % 4], s = size * Art.DUO_PAD;
      ctx.drawImage(Art.duo(who, m, size, flap), x - s / 2, y - s / 2, s, s);
    }
    function frame(now) {
      const t = now / 1000, dt = calm ? 1 : Math.min(0.05, (now - last) / 1000), all = lit.every(Boolean);
      last = now;
      L.forEach((l, i) => { r[i] += ((lit[i] ? 95 + l.s : 0) - r[i]) * Math.min(1, dt * 7); if (r[i] < 1) r[i] = 0; });
      dayR = calm ? (all ? 1500 : 0) : Math.max(0, Math.min(1500, dayR + (all ? 900 : -2400) * dt));
      if (!touched && !calm) tip = { x: 560 + Math.sin(t * 0.7) * 170, y: 440 + Math.sin(t * 1.4) * 60 };
      if (now > moodEnd) mood = all ? 'happy' : t % 4 < 0.14 ? 'blink' : 'normal';
      const beat = calm ? 0 : Math.sin(t * 3) * 3, body = { x: tip.x - Art.TIP.x * 88, y: tip.y - Art.TIP.y * 88 };
      const lights = L.map((l, i) => ({ x: l.x, y: l.y, r: r[i] ? r[i] + beat : 0 }));
      lights.push({ x: body.x, y: body.y, r: 118 + beat }, { x: 610, y: 400, r: dayR });
      town.draw(ctx, lights, dt);
      L.forEach((l, i) => ctx.drawImage(bulb[i][+lit[i]], l.x - l.s * 0.6, l.y - l.s * 0.7));
      fly('wab', 104, 356 + (calm ? 0 : Math.sin(t * 2) * 5), 80, all ? 'happy' : 'normal', t);
      fly('wib', body.x, body.y, 88, mood, t);
      ctx.beginPath(); ctx.arc(tip.x, tip.y, 6, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#2a1a4a'; ctx.stroke();
      if (!calm && seen && !document.hidden) requestAnimationFrame(frame); else running = false;
    }
    const wake = () => { if (!running && !calm && seen && !document.hidden) { running = true; requestAnimationFrame(frame); } };
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; wake(); }).observe(cv);
    document.addEventListener('visibilitychange', wake);
    town.draw($('home').getContext('2d'), [{ x: 140, y: 400, r: 265 }, { x: 1140, y: 400, r: 265 }], 0);
    count(); frame(0);
    document.documentElement.dataset.ready = 1;
  }
})();
