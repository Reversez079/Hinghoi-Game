// วิบกับวับแนวเส้นหมึก: หัววิบเป็นตัวชี้เมาส์ หัววับเป็นปุ่มแป้นพิมพ์
// Art.duo('wib'|'wab', ท่า, ขนาด, ท่าปีก) ท่า: normal happy oops sleep blink
(function () {
  const Art = window.Art, I = Art.ink, INK = I.INK;
  const PAL = {
    wib: { head: '#ffd23f', dark: '#f5a524', suit: '#ff6b57', suit2: '#d9463f', iris: '#c2571a', lamp: '#fff2a0', wing: '#fff8e0' },
    wab: { head: '#5bc8ff', dark: '#2b8de0', suit: '#4a55d9', suit2: '#343aa8', iris: '#1f56b5', lamp: '#c9f6ff', wing: '#eaf8ff' }
  };
  Art.DUO_PAD = 1.6;
  Art.TIP = { x: -0.36, y: -0.5 }; // ปลายแหลมของวิบเทียบกับกลางตัว คิดเป็นสัดส่วนของขนาด

  function limb(c, pts, color) { I.curve(c, pts, 11); I.curve(c, pts, 5.5, color); }
  function eye(c, x, y, side, mood, p) {
    if (mood === 'happy') return I.curve(c, [x - 7, y + 3, x, y - 9, x + 7, y + 3], 4);
    if (mood === 'sleep' || mood === 'blink') return I.curve(c, [x - 7, y, x, y + 7, x + 7, y], 4);
    if (mood === 'oops') { I.line(c, [[x + side * 6, y - 6], [x - side * 5, y], [x + side * 6, y + 6]], 4); return; }
    I.oval(c, x, y, 6.8, 9, INK, 0);
    c.save(); c.beginPath(); c.ellipse(x, y, 5.4, 7.6, 0, 0, 7); c.clip(); I.oval(c, x, y + 7, 7, 6, p.iris, 0); c.restore();
    I.oval(c, x - 2, y - 4, 2.8, 3.2, '#fff', 0); I.oval(c, x + 2.4, y + 4, 1.5, 1.5, '#fff', 0);
  }
  function face(c, x, y, mood, p) {
    for (const s of [-1, 1]) {
      eye(c, x + s * 13, y, s, mood, p);
      I.oval(c, x + s * 21, y + 11, 5, 3.2, '#ff8f8f', 0);
    }
    if (mood === 'happy') {
      c.beginPath(); c.moveTo(x - 7, y + 8); c.quadraticCurveTo(x, y + 24, x + 7, y + 8); c.closePath(); I.done(c, '#c22f52', 3);
    } else if (mood === 'oops') I.curve(c, [x - 7, y + 13, x - 3, y + 7, x + 2, y + 18, x + 7, y + 11], 3);
    else if (mood === 'sleep') I.oval(c, x, y + 12, 2.6, 3.4, INK, 0);
    else I.curve(c, [x - 5, y + 9, x, y + 15, x + 5, y + 9], 3);
  }
  function wings(c, p, flap, square) {
    const lift = [-0.55, -0.15, 0.25][flap];
    for (const s of [-1, 1]) for (const [dy, len, add] of square ? [[20, 40, 0]] : [[26, 27, 0.55], [16, 38, 0]]) {
      c.save(); c.scale(s, 1); c.translate(7, dy); c.rotate(lift + add);
      if (square) I.rect(c, 4, -9, len, 18, 6, p.wing); else I.oval(c, 4 + len / 2, 0, len / 2, 9, p.wing);
      c.restore();
    }
  }
  function wibHead(c) {
    c.beginPath(); c.moveTo(-36, -50);
    c.bezierCurveTo(-22, -46, 4, -50, 20, -38); c.arc(4, -10, 32, -Math.PI / 3, Math.PI * 5 / 6);
    c.bezierCurveTo(-34, -8, -34, -30, -36, -50); c.closePath();
  }
  function draw(c, who, mood, flap) {
    const p = PAL[who], wib = who === 'wib';
    wings(c, p, flap, !wib);
    // ก้นโคม
    if (wib) I.oval(c, 15, 36, 12, 12, p.lamp); else I.rect(c, 5, 25, 22, 22, 6, p.lamp);
    I.curve(c, wib ? [10, 45, 17, 41, 20, 27] : [16, 25, 17, 36, 16, 47], 2.4, p.dark);
    for (const s of [-1, 1]) { limb(c, [s * 6, 38, s * 7, 42, s * 7, 46], p.suit2); I.oval(c, s * 8, 49, 7.5, 4.6, p.dark); }
    const up = mood === 'happy';
    for (const s of [-1, 1]) {
      const arm = up ? [s * 9, 27, s * 26, 26, s * 31, 10] : mood === 'oops' ? [s * 9, 27, s * 20, 34, s * 30, 26] : [s * 9, 27, s * 19, 29, s * 20, 39];
      limb(c, arm, p.suit); I.oval(c, arm[4], arm[5], 5, 5, p.head);
    }
    if (wib) I.oval(c, 0, 31, 13, 14, p.suit); else I.rect(c, -13, 17, 26, 28, 8, p.suit);
    I.oval(c, 0, 34, 4, 4, p.lamp, 2.4);
    if (wib) {
      wibHead(c); I.done(c, p.head, 0);
      c.save(); wibHead(c); c.clip();
      c.beginPath(); c.rect(-60, -70, 130, 110); c.moveTo(27, -18); c.ellipse(-9, -18, 36, 38, 0, 0, Math.PI * 2, true); I.done(c, p.dark, 0);
      I.poly(c, [[-40, -54], [-14, -50], [-36, -28]], '#fff2a0', 0);
      c.restore(); wibHead(c); I.done(c, null, 4);
      I.line(c, [[-6, -37], [6, -35]], 5, '#fffbe0');
      face(c, 3, -10, mood, p);
      I.curve(c, [-11, 19, 0, 27, 12, 19], 10); I.curve(c, [-11, 19, 0, 27, 12, 19], 5, '#fff');
      return;
    }
    for (const s of [-1, 1]) { I.line(c, [[s * 13, -42], [s * 16, -54]], 4); I.rect(c, s * 16 - 5, -62, 10, 10, 3, '#ffd23f'); }
    I.rect(c, -35, -40, 70, 62, 15, p.dark, 4);
    I.rect(c, -28, -43, 56, 52, 13, p.head, 3);
    I.line(c, [[-16, -35], [-2, -35]], 5, '#e6f8ff');
    face(c, 0, -15, mood, p);
    I.curve(c, [-11, 21, 0, 28, 11, 21], 9); I.curve(c, [-11, 21, 0, 28, 11, 21], 4.5, '#ffd23f');
  }
  const cache = {};
  Art.duo = function (who, mood, size, flap) {
    const key = [who, mood, size, flap || 0].join();
    if (cache[key]) return cache[key];
    const side = Math.ceil(size * Art.DUO_PAD), [cv, c] = I.canvas(side, side);
    c.translate(side / 2, side / 2); c.scale(size / 100, size / 100);
    draw(c, who, mood, flap || 0);
    return (cache[key] = cv);
  };
})();
