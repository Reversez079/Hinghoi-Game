(function () {
  const Art = window.Art, $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let style = 'a';
  const INFO = {
    a: ['แบบ ก ก้อนแสง', 'ตัวเดียวกลม ๆ วิบเป็นหยดแสง ปลายแหลมคือจุดที่คลิก วับเป็นปุ่มแป้นพิมพ์'],
    b: ['แบบ ข แมลงนิทาน', 'เหมือนหิ่งห้อยจริงที่สุด มีหนวด ก้นใหญ่เรืองแสงเป็นปล้อง'],
    c: ['แบบ ค นักสำรวจ', 'มีแขนขาและของประจำตัว วิบใส่หมวกนักบินกับผ้าพันคอ วับใส่หูฟัง']
  };
  const star = (on) => `<svg viewBox="0 0 24 24"><path
    d="M12 2.500l2.900 6.100 6.600.8-4.900 4.600 1.300 6.600L12 17.300 6.100 20.600l1.300-6.600L2.500 9.400l6.600-.8z"
    fill="${on ? '#ffd24a' : 'rgba(255,255,255,.16)'}" stroke="${on ? '#fff3b0' : 'rgba(255,255,255,.45)'}" stroke-width="1.300"
      stroke-linejoin="round"/></svg>`;
  const MOUSE = `<svg viewBox="0 0 92 116"><path d="M46 20C46 4 62 10 64 1" fill="none" stroke="#cfc6f2" stroke-width="4" stroke-linecap="round"/>
    <rect x="12" y="18" width="68" height="94" rx="34" fill="#fff8e6" stroke="#2b1b4d" stroke-width="4"/>
    <path class="left" d="M44 20h2a34 34 0 0 0-32 34v10h30z" stroke="#2b1b4d" stroke-width="4" stroke-linejoin="round"/>
    <path d="M14 64h64M48 20v44" stroke="#2b1b4d" stroke-width="4"/><rect x="39" y="32" width="14" height="22" rx="7" fill="#8576b4" stroke="#2b1b4d"
      stroke-width="4"/></svg>`;

  // วาดหิ่งห้อยนิ่งลง canvas ขนาดเท่าที่แสดงจริง
  function paint(cv, st, who, mood, px, glow) {
    const real = Math.round(px * Math.min(devicePixelRatio || 1, 2)), side = Math.round(real * Art.PAD);
    cv.width = cv.height = side;
    const c = cv.getContext('2d');
    if (glow) { c.globalAlpha = 0.5; c.drawImage(Art.glow(Art.GLOW[who]), 0, 0, side, side); c.globalAlpha = 1; }
    c.drawImage(Art.sprite(st, who, mood, real, 0), 0, 0, side, side);
  }

  // การ์ดเลือกแบบ
  $('cards').innerHTML = Object.keys(INFO).map((k) => `<button data-k="${k}" aria-pressed="${k === style}">
    <span class="pair"><canvas data-w="wib"></canvas><canvas data-w="wab"></canvas></span><b>${INFO[k][0]}</b><small>${INFO[k][1]}</small>
    <span class="faces" title="ขนาดจริงในเกม 48 พิกเซล"></span></button>`).join('');
  document.querySelectorAll('.cards button').forEach((b) => {
    b.querySelectorAll('.pair canvas').forEach((cv) => paint(cv, b.dataset.k, cv.dataset.w, 'normal', 130, true));
    [['wib', 'normal'], ['wib', 'happy'], ['wib', 'oops'], ['wab', 'normal'], ['wab', 'sleep']].forEach(([w, m]) => {
      const cv = document.createElement('canvas');
      paint(cv, b.dataset.k, w, m, 48);
      cv.style.width = 48 * Art.PAD + 'px';
      b.querySelector('.faces').append(cv);
    });
    b.onclick = () => {
      style = b.dataset.k;
      document.querySelectorAll('.cards button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      flies(); frame(last, true);
    };
  });
  function flies() {
    document.querySelectorAll('canvas.fly').forEach((cv) => {
      const px = +cv.dataset.size;
      paint(cv, style, cv.dataset.who, cv.dataset.mood || 'normal', px, cv.classList.contains('big'));
      cv.style.width = cv.style.height = `calc(${px * Art.PAD} * var(--u))`;
    });
  }

  // ฉากสวน
  const L = Art.LANTERNS, g = $('garden'), ctx = g.getContext('2d'), draw = Art.garden();
  const lit = L.map((_, i) => i === 0), power = lit.map(Number);
  let tip = { x: 540, y: 392 }, touched = false, day = 0, mood = 'normal', moodEnd = 0, last = 0, seen = true;
  function count() {
    $('gStars').innerHTML = lit.map((v, i) => star(i < lit.filter(Boolean).length)).join('');
    const done = lit.every(Boolean);
    $('gWord').textContent = done ? 'สวนตื่นแล้ว!' : 'คลิก = จุดโคม';
    $('again').hidden = !done;
  }
  function at(e) {
    const b = g.getBoundingClientRect();
    tip = { x: ((e.clientX - b.left) * 1280) / b.width, y: ((e.clientY - b.top) * 720) / b.height };
    touched = true;
    if (calm) frame(last, true);
  }
  g.onpointermove = at;
  g.onpointerdown = (e) => {
    if (e.button) return;
    at(e);
    $('gMouse').classList.add('down');
    const i = L.findIndex((l) => Math.abs(l.x - tip.x) < l.s * 0.62 && Math.abs(l.y - tip.y) < l.s * 0.85);
    if (i >= 0) { mood = 'happy'; lit[i] = true; count(); } else mood = 'oops';
    moodEnd = performance.now() + 800;
    if (calm) frame(last, true);
  };
  addEventListener('pointerup', () => document.querySelectorAll('.mouse').forEach((m) => m.classList.remove('down')));
  $('again').onclick = () => { lit.fill(false); lit[0] = true; count(); if (calm) frame(last, true); };

  function fly(who, x, y, size, m, t) {
    const flap = calm ? 0 : [0, 1, 2, 1][Math.floor(t * 14) % 4], s = size * Art.PAD, q = size * 1.5;
    ctx.globalAlpha = 0.55;
    ctx.drawImage(Art.glow(Art.GLOW[who]), x - q, y - q, q * 2, q * 2);
    ctx.globalAlpha = 1;
    ctx.drawImage(Art.sprite(style, who, m, size, flap), x - s / 2, y - s / 2, s, s);
  }
  function frame(now, once) {
    const t = now / 1000, dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const all = lit.every(Boolean), k = calm ? 1 : dt * 4;
    L.forEach((_, i) => { power[i] += ((lit[i] ? 1 : 0) - power[i]) * k; if (power[i] < 0.01) power[i] = 0; });
    day += ((all ? 1 : 0) - day) * (calm ? 1 : dt * 1.6);
    if (!touched && !calm) tip = { x: 540 + Math.sin(t * 0.7) * 150, y: 392 + Math.sin(t * 1.4) * 50 };
    if (now > moodEnd) mood = all ? 'happy' : t % 4 < 0.14 ? 'blink' : 'normal';
    draw(ctx, t, { x: tip.x + 30, y: tip.y + 30, r: 400 }, power, day);
    fly('wab', 128, 418 + (calm ? 0 : Math.sin(t * 2) * 5), 78, all ? 'happy' : 'normal', t);
    fly('wib', tip.x + 37, tip.y + 37 + (calm ? 0 : Math.sin(t * 6) * 1.5), 84, mood, t);
    ctx.drawImage(Art.glow('255,255,255'), tip.x - 15, tip.y - 15, 30, 30);
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(tip.x, tip.y, 4, 0, 7); ctx.fill();
    if (!once && !calm && seen && !document.hidden) requestAnimationFrame(frame); else if (!once) running = false;
  }
  let running = false;
  function wake() { if (!running && !calm && seen && !document.hidden) { running = true; requestAnimationFrame(frame); } }
  new IntersectionObserver((es) => { seen = es[0].isIntersecting; wake(); }).observe(g);
  document.addEventListener('visibilitychange', wake);

  // หน้าแรก
  Art.garden(true)($('homeBg').getContext('2d'), 0, null, [1, 1, 1, 1, 1, 1], 0.62);
  $('minor').innerHTML = [
    ['ลานซ้อม', '<rect x="2" y="6" width="20" height="13" rx="3"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 15h10"/>'],
    ['แผนที่', '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'],
    ['ตั้งค่า', '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/>']
  ].map(([n, p]) => `<button><svg viewBox="0 0 24 24">${p}</svg>${n}</button>`).join('');

  // จอคอมจำลอง
  const ICON = {
    'เอกสาร': '<path d="M4 12a4 4 0 0 1 4-4h10l5 6h17a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#d98a2b"/>'
      + '<rect x="4" y="18" width="40" height="24" rx="4" fill="#ffc45c"/>',
    'รูปภาพ': '<rect x="4" y="7" width="40" height="34" rx="4" fill="#fff"/><rect x="8" y="11" width="32" height="26" fill="#79c8ee"/>'
      + '<circle cx="31" cy="18" r="4" fill="#ffd24a"/>'
      + '<path d="M8 37l11-15 8 9 5-5 8 11z" fill="#3f9d6b"/>',
    'สมุดโน้ต': '<rect x="9" y="5" width="32" height="38" rx="4" fill="#5b74d6"/><rect x="14" y="5" width="27" height="38" rx="4" fill="#fff"/>'
      + '<path d="M20 15h15M20 23h15M20 31h9" stroke="#5b74d6" stroke-width="3" stroke-linecap="round"/>',
    'เพลง': '<rect x="4" y="4" width="40" height="40" rx="9" fill="#e85d83"/><path d="M19 33V14l15-3v19" fill="none" stroke="#fff" stroke-width="3.500"/>'
      + '<ellipse cx="15" cy="33" rx="5" ry="4" fill="#fff"/><ellipse cx="30" cy="30" rx="5" ry="4" fill="#fff"/>',
    'เครื่องคิดเลข': '<rect x="8" y="3" width="32" height="42" rx="5" fill="#46545e"/><rect x="13" y="8" width="22" height="9" rx="2" fill="#c8f0d0"/>'
      + '<path d="M16 24h.01M24 24h.01M32 24h.01M16 31h.01M24 31h.01M32 31h.01M16 38h.01M24 38h.01M32 38h.01"'
        + ' stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    'วาดรูป': '<path d="M24 5C12 5 4 13 4 24s9 19 18 19c5 0 5-4 3-7s0-6 5-6h6c5 0 8-3 8-8C44 12 35 5 24 5z" fill="#f1dcc0" stroke="#a87b4f" stroke-width="2"/>'
      + '<circle cx="15" cy="17" r="4" fill="#e8596a"/><circle cx="26" cy="12" r="4" fill="#ffc45c"/><circle cx="36" cy="19" r="4" fill="#4aa3df"/>'
        + '<circle cx="12" cy="28" r="4" fill="#3f9d6b"/>',
    'อินเทอร์เน็ต': '<circle cx="24" cy="24" r="20" fill="#3f8fd8"/>'
      + '<path d="M4 24h40M24 4c-14 12-14 28 0 40M24 4c14 12 14 28 0 40M8 13h32M8 35h32" fill="none" stroke="#fff" stroke-width="2.500"/>',
    'ถังขยะ': '<path d="M10 14h28l-3 27a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4z" fill="#8fa3ad"/>'
      + '<path d="M19 21l1 16M29 21l-1 16M24 21v16" stroke="#fff" stroke-width="2.500"/>'
      + '<rect x="7" y="9" width="34" height="6" rx="3" fill="#5f747f"/><rect x="18" y="4" width="12" height="7" rx="3" fill="#5f747f"/>'
  };
  const names = Object.keys(ICON), svg = (n) => `<svg viewBox="0 0 48 48">${ICON[n]}</svg>`;
  const order = [1, 4, 7, 0, 5, 2, 6, 3, 1, 7];
  let step = 0, busy = false, miss = 0;
  names.forEach((n, i) => {
    const b = document.createElement('button');
    b.className = 'ico'; b.innerHTML = svg(n) + n; b.dataset.n = n;
    const col = Math.floor(i / 4), row = i % 4;
    b.style.left = `calc(${18 + col * 172} * var(--u))`;
    b.style.top = `calc(${10 + row * 130} * var(--u))`;
    b.onclick = () => pick(b, n);
    $('pc').append(b);
  });
  function ask() {
    const end = step >= order.length;
    $('ask').innerHTML = end ? 'ครบ 10 แล้ว คลิกจอจริงได้แล้ว!' : `คลิก ${svg(names[order[step]])} ${names[order[step]]}`;
    $('dots').innerHTML = order.map((_, i) => star(i < step)).join('');
  }
  function pick(b, n) {
    if (busy) return;
    if (step >= order.length) { step = 0; ask(); return; }
    const right = n === names[order[step]];
    b.classList.add(right ? 'ok' : 'no');
    busy = true;
    if (right) { step++; miss = 0; } else if (++miss >= 2) document.querySelector(`[data-n="${names[order[step]]}"]`).classList.add('hint');
    setTimeout(() => {
      document.querySelectorAll('.ico').forEach((x) => x.classList.remove('ok', 'no', ...(right ? ['hint'] : [])));
      busy = false; ask();
    }, right ? 550 : 320);
  }
  $('pc').onpointerdown = () => $('pMouse').classList.add('down');
  $('gMouse').innerHTML = $('pMouse').innerHTML = MOUSE;

  flies(); count(); ask(); frame(0, true); wake();
})();
