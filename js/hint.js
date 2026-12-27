// คำใบ้ 3 ระดับตามที่เด็กติด: กะพริบและจุดนำทาง, สาธิตท่า, เป้าใหญ่ขึ้น และภาพเมาส์มุมจอ
(function () {
  const Game = window.Game, Art = window.Art, B = Art.board, G = Art.paperGuide, H = (Game.hint = {}), N = Game.config.hint;
  let idle = 0, miss = 0, demo = 0, wrong = 0, slow = 1, which = '';
  H.reset = (k) => { idle = miss = demo = wrong = 0; slow = k || 1; }; // k = ให้เวลาคิดนานขึ้นกี่เท่าก่อนใบ้
  H.update = (dt) => { idle += dt; demo = Math.max(0, demo - dt); wrong = Math.max(0, wrong - dt); };
  H.touch = () => { idle = 0; };
  H.hit = () => { idle = miss = demo = 0; };
  H.miss = () => { idle = 0; miss++; };
  H.stuck = (n) => { miss = Math.max(miss, n); }; // หาเป้าไม่เจอนาน นับเหมือนพลาด n ครั้ง
  H.busy = () => { idle = demo = 0; }; // กำลังทำถูกอยู่
  H.wrongButton = (side) => { wrong = 2; which = side || 'left'; }; // กดปุ่มเมาส์ผิดข้าง side = ปุ่มที่ถูก
  H.show = (t) => { demo = t || N.demoTime; }; // สาธิตตอนเปิดโซน
  H.state = () => ({ trail: miss >= N.trail || idle >= N.idle * slow, blink: idle >= N.idle * slow, late: Math.floor(idle / (N.idle * slow)),
    demo: demo > 0 || miss >= N.demo, big: miss >= N.big, miss, idle });

  // ภาพสาธิต: วิบโปร่งแสงบินมาที่เป้า แล้วเมาส์ข้าง ๆ กดให้ดู วน 2.4 วินาที
  // ท่าบินผ่าน: เมาส์เลื่อนตาม ท่าหยุดนิ่ง: วงแหวนค่อย ๆ เต็ม
  function show(c, p, r, how, t) {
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
  // near = ชี้ตรงไหนก็ทำได้ (ล้อ) ไม่ต้องมีจุดนำทาง
  // o: { p: เป้า, r: รัศมีเป้า, tip, how, word, sign: ยังขึ้นป้ายไหม, t }
  H.draw = (c, o) => {
    const s = H.state(); if (s.trail && Game.input.touched && !o.near) G.trail(c, o.tip, o.p, o.r, o.t);
    if (s.demo) { show(c, o.p, o.r, o.how, o.t); return; }
    // ป้ายอยู่ซ้ายของเป้าเสมอ เพราะวิบยืนทางขวาล่าง ยกเว้นชิดม่านซ้าย
    if ((o.sign || s.trail) && o.side) { const gap = o.r + 6 + Math.abs(Math.sin(o.t * 2.6)) * 9; // side: up ป้ายอยู่เหนือเป้า down อยู่ใต้
      B.putSign(c, o.p.x, o.p.y + (o.side === 'up' ? -gap : gap), o.side, o.word, o.how); return; }
    if (o.sign || s.trail) { const left = o.p.x - o.r - 200 > 172, gap = o.r + 8 + Math.abs(Math.sin(o.t * 2.6)) * 9;
      B.putSign(c, o.p.x + (left ? -gap : gap), o.p.y, left ? 'left' : 'right', o.word, /move|still/.test(o.how) ? '' : o.how); }
  };
  // เมาส์มุมจอ ขยับตามปุ่มที่เด็กกดจริง กดผิดข้างมีป้ายชี้ปุ่มที่ถูก
  H.mouse = (c, how) => { const b = Game.input.button; B.putMouse(c, 1196, 632, 1, how, b === 'left' || b === 'right' ? b : '');
    if (wrong) B.putSign(c, 1160, 556, 'up', which === 'right' ? Game.text.rightBtn : Game.text.leftBtn, ''); };
})();
