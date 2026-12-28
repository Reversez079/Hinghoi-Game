// คำใบ้ 3 ระดับตามที่เด็กติด: กะพริบและจุดนำทาง, สาธิตท่า, เป้าใหญ่ขึ้น และภาพเมาส์มุมจอ
(function () {
  const Game = window.Game, Art = window.Art, B = Art.board, G = Art.paperGuide, H = (Game.hint = {}), N = Game.config.hint;
  let idle = 0, miss = 0, demo = 0, wrong = 0, slow = 1, which = '';
  let spot = null, since = 0; // ปลายลูกศรหยุดอยู่ตรงไหน ตั้งแต่เมื่อไร
  H.reset = (k) => { spot = null; idle = miss = demo = wrong = 0; slow = k || 1; }; // k = ให้เวลาคิดนานขึ้นกี่เท่าก่อนใบ้
  H.update = (dt) => { idle += dt; demo = Math.max(0, demo - dt); wrong = Math.max(0, wrong - dt); };
  H.touch = () => { idle = 0; };
  H.hit = () => { idle = miss = demo = 0; Game.sound.hit(); };
  H.miss = () => { idle = 0; miss++; Game.sound.miss(); };
  H.stuck = (n) => { miss = Math.max(miss, n); }; // หาเป้าไม่เจอนาน นับเหมือนพลาด n ครั้ง
  H.busy = () => { idle = demo = 0; }; // กำลังทำถูกอยู่
  H.wrongButton = (side) => { wrong = 2; which = side || 'left'; Game.sound.miss(); }; // กดปุ่มเมาส์ผิดข้าง side = ปุ่มที่ถูก
  H.show = (t) => { demo = t || N.demoTime; }; // สาธิตตอนเปิดโซน
  H.state = () => ({ trail: miss >= N.trail || idle >= N.idle * slow, blink: idle >= N.idle * slow, late: Math.floor(idle / (N.idle * slow)),
    demo: demo > 0 || miss >= N.demo, big: miss >= N.big, miss, idle });

  // ภาพสาธิต: วิบโปร่งแสงบินมาที่เป้า แล้วเมาส์ข้าง ๆ กดให้ดู วน 2.4 วินาที
  // ท่าบินผ่าน: เมาส์เลื่อนตาม ท่าหยุดนิ่ง: วงแหวนค่อย ๆ เต็ม
  function show(c, p, r, how, t) {
    if (p.path) { haul(c, p.path, how, t); return; }
    const u = (t % 2.4) / 2.4, fly = Math.min(1, u / 0.45), e = 1 - Math.pow(1 - fly, 3), side = p.x < 500 ? 1 : -1, x = p.x + side * 190 * (1 - e),
      y = p.y + 150 * (1 - e), tap = !/move|still|wheel/.test(how), two = how === 'double', press = two ? (u > 0.5 && u < 0.58) || (u > 0.65 && u < 0.73)
        : u > 0.52 && u < 0.72, size = 112, w = size * Art.PAPER_PAD, far = r + 100;
    c.globalAlpha = 0.6 * Math.min(1, (1 - u) * 5); Art.view.paste(c, Art.paperDuo('wib', 'normal', size, 0, true), x - Art.PAPER_TIP.x * size,
      y - Art.PAPER_TIP.y * size, w, w, 0); c.globalAlpha = 1;
    if (how === 'still' && u > 0.45) { c.strokeStyle = '#ffe07a'; c.lineWidth = 12; c.beginPath(); c.arc(p.x, p.y, r * 0.93, -1.571,
      -1.571 + Math.min(1, (u - 0.45) / 0.42) * 6.283); c.stroke(); }
    if (press && tap) { c.strokeStyle = '#ffe07a'; c.lineWidth = 7; c.globalAlpha = 1 - (u - 0.52) / 0.2; c.beginPath(); c.arc(p.x, p.y,
      r + (u - 0.52) * 190, 0, 7);
      c.stroke(); c.globalAlpha = 1; }
    const go = tap ? 0 : 1 - e; B.putMouse(c, p.x + (p.x < 430 ? far : -far) + side * 70 * go, p.y + 6 + 55 * go, 1.15, how,
      tap && press ? (how === 'right' ? 'right' : 'left') : '');
  }
  // ท่าลาก: บินมาจับ กดค้าง พาไปตามเส้น แล้วปล่อย เมาส์ข้าง ๆ แดงตลอดที่กดค้าง
  function haul(c, path, how, t) {
    const u = (t % 3) / 3, a = path[0], go = Math.max(0, Math.min(1, (u - 0.32) / 0.44)), k = go * go * (3 - 2 * go) * (path.length - 1),
      i = Math.min(path.length - 2, Math.floor(k)), e = 1 - Math.pow(1 - Math.min(1, u / 0.22), 3), hold = u > 0.24 && u < 0.8, size = 112,
      x = path[i][0] + (path[i + 1][0] - path[i][0]) * (k - i) + (a[0] < 500 ? 150 : -150) * (1 - e),
      y = path[i][1] + (path[i + 1][1] - path[i][1]) * (k - i) + 120 * (1 - e), w = size * Art.PAPER_PAD; c.globalAlpha = 0.7 * Math.min(1, (1 - u) * 7);
    c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash([4, 18]); c.lineWidth = 9; c.strokeStyle = '#ffe07a'; c.beginPath();
    path.forEach((q, j) => { if (j) c.lineTo(...q); else { const b = path[1],
      d = Math.min(0.9, 52 / (Math.hypot(b[0] - q[0], b[1] - q[1]) || 1)); // เว้นไม่ทับของ
      c.moveTo(q[0] + (b[0] - q[0]) * d, q[1] + (b[1] - q[1]) * d); } }); c.stroke(); c.setLineDash([]);
    if (hold) { c.lineWidth = 7; c.beginPath(); c.arc(x, y, 34, 0, 7); c.stroke(); }
    Art.view.paste(c, Art.paperDuo('wib', hold ? 'happy' : 'normal', size, 0, true), x - Art.PAPER_TIP.x * size, y - Art.PAPER_TIP.y * size, w, w, 0);
    c.globalAlpha = 1; B.putMouse(c, x - (y > 400 ? 0 : 130), y + (y > 400 ? -150 : 10), 1.15, how, hold ? 'left' : '');
  }
  // เด็กเอาตัววิบไปวางบนเป้า แต่ปลายลูกศรยังไม่ถึง คืนเป้านั้น  ใช้กับท่าที่ชี้เป้าตรง ๆ เท่านั้น
  const AIM = /^(move|click|still|knock|tool)$/;
  H.off = (st, act) => { const I = Game.input, p = I.tip, w = Game.config.wib.play, a = Art.PAPER_TIP, b = Art.PAPER_BODY;
    if (!AIM.test(act) || !I.touched || I.button) { spot = null; return null; }
    if (!spot || st.t < since || Math.hypot(p.x - spot.x, p.y - spot.y) > N.slack) { spot = { ...p }; since = st.t; } if (st.t - since < N.body ||
      st.near(p.x, p.y)) return null; const t = st.near(p.x + (b.x - a.x) * w, p.y + (b.y - a.y) * w); return t && !t.done && st.ok(t) ? t : null; };
  H.body = (c, t, tip, clock) => { const up = t.y - t.s * 0.9 > 190; c.save(); c.lineCap = 'round'; c.setLineDash([3, 15]); c.lineDashOffset = -clock * 25;
    [['#5a1f3c', 13], ['#ffe07a', 8]].forEach(([k, w]) => { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(tip.x, tip.y);
      c.quadraticCurveTo(t.x - 6, tip.y - 14, t.x, t.y - t.s * 0.3); c.stroke(); }); c.restore();
    B.putSign(c, t.x, t.y + (up ? -1 : 1) * (t.s * 0.75 + 8), up ? 'up' : 'down', Game.text.useTip, ''); };
  // near = ชี้ตรงไหนก็ทำได้ (ล้อ) ไม่ต้องมีจุดนำทาง
  // o: { p: เป้า (p.path = เส้นที่ต้องลากไป), r: รัศมีเป้า, tip, how, word, sign: ยังขึ้นป้ายไหม, t }
  H.draw = (c, o) => {
    const s = H.state(); if (s.trail && Game.input.touched && !o.near) G.trail(c, o.tip, o.p, o.r, o.t);
    if (s.demo) { show(c, o.p, o.r, o.how, o.t); return; }
    // ป้ายอยู่ซ้ายของเป้าเสมอ เพราะวิบยืนทางขวาล่าง ยกเว้นชิดม่านซ้าย
    if ((o.sign || s.trail) && /left|right/.test(o.side)) { const e = o.side === 'right' ? 1 : -1; // บังคับข้าง
      B.putSign(c, o.p.x + e * (o.r + 6 + Math.abs(Math.sin(o.t * 2.6)) * 9), o.p.y, o.side, o.word, o.how); return; }
    if ((o.sign || s.trail) && o.side) { const gap = o.r + 6 + Math.abs(Math.sin(o.t * 2.6)) * 9; // side: up ป้ายอยู่เหนือเป้า down อยู่ใต้
      B.putSign(c, o.p.x, o.p.y + (o.side === 'up' ? -gap : gap), o.side, o.word, o.how); return; }
    if (o.sign || s.trail) { const left = o.p.x - o.r - 200 > 172, gap = o.r + 8 + Math.abs(Math.sin(o.t * 2.6)) * 9;
      B.putSign(c, o.p.x + (left ? -gap : gap), o.p.y, left ? 'left' : 'right', o.word, /move|still/.test(o.how) ? '' : o.how); }
  };
  // เมาส์มุมจอ ขยับตามปุ่มที่เด็กกดจริง กดผิดข้างมีป้ายชี้ปุ่มที่ถูก
  H.mouse = (c, how) => { const b = Game.input.button; B.putMouse(c, 1196, 632, 1, how, b === 'left' || b === 'right' ? b : '');
    if (wrong) B.putSign(c, 1160, 556, 'up', which === 'right' ? Game.text.rightBtn : Game.text.leftBtn, ''); };
})();
