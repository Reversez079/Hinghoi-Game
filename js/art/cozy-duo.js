// วิบกับวับแนวอบอุ่น: เด็กหิ่งห้อยใส่เสื้อคลุม หน้าเรียบง่าย ท่า: normal happy oops sleep blink sit
(function () {
  const Art = window.Art, K = Art.cozy, L = '#573433';
  const PAL = {
    wib: { coat: '#f2bb3f', trim: '#fff1cf', hair: '#8a4b32', boot: '#c9563f', scarf: '#d8594c', lamp: '#fff0a0', skin: '#ffdcbb' },
    wab: { coat: '#5fa3cf', trim: '#eaf4f2', hair: '#39476b', boot: '#3e5a94', scarf: '#f0c65a', lamp: '#c4f1f5', skin: '#ffdcbb' }
  };
  Art.COZY_PAD = 1.7;
  Art.COZY_TIP = { x: -0.5, y: -0.36 }; // ปลายไม้แสงของวิบ
  const ink = (c, f, w) => K.ink(c, f, w === undefined ? 2.6 : w, L);
  const oval = (c, x, y, a, b, f, w, r) => { c.beginPath(); c.ellipse(x, y, a, b, r || 0, 0, 7); ink(c, f, w); };
  function arm(c, p, pts, wib) {
    K.curve(c, pts, 11.5, L); K.curve(c, pts, 7, p.coat);
    oval(c, pts[4], pts[5], 4.3, 4.3, p.skin, 2.2);
  }
  function face(c, y, mood) {
    for (const s of [-1, 1]) {
      const x = s * 10.5;
      if (mood === 'happy') K.curve(c, [x - 4.6, y + 2, x, y - 5.5, x + 4.6, y + 2], 2.8, L);
      else if (mood === 'sleep' || mood === 'blink') K.curve(c, [x - 4.6, y, x, y + 4, x + 4.6, y], 2.6, L);
      else if (mood === 'oops') { K.line(c, [[x + s * 4, y - 3.5], [x - s * 3.5, y], [x + s * 4, y + 3.5]], 2.6, L); }
      else { oval(c, x, y, 2.9, 4.3, L, 0); oval(c, x - 0.9, y - 1.6, 1, 1.2, '#fff', 0); }
      c.globalAlpha = 0.6; oval(c, x + s * 5.5, y + 7.5, 4.4, 2.7, '#f58f7c', 0); c.globalAlpha = 1;
    }
    if (mood === 'happy') { c.beginPath(); c.moveTo(-5, y + 5); c.quadraticCurveTo(0, y + 15, 5, y + 5); c.closePath(); ink(c, '#c9484a', 2); }
    else if (mood === 'oops') K.curve(c, [-5, y + 9, -2, y + 5, 2, y + 12, 5, y + 7], 2.2, L);
    else if (mood === 'sleep') oval(c, 0, y + 8, 1.8, 2.3, '#c9484a', 1.6);
    else K.curve(c, [-3.4, y + 6.5, 0, y + 9.5, 3.4, y + 6.5], 2.2, L);
  }
  function draw(c, who, mood, flap, wand) {
    const p = PAL[who], wib = who === 'wib', sit = mood === 'sit', up = mood === 'happy';
    // ปีกใส
    c.globalAlpha = 0.85;
    for (const s of [-1, 1]) for (const [y, a, len] of [[13, -0.5, 27], [21, 0.25, 20]]) {
      c.save(); c.scale(s, 1); c.translate(9, y); c.rotate(a + [0, 0.22, 0.4][flap]);
      c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(len * 0.4, -len * 0.5, len * 1.2, -len * 0.4, len * 1.1, 0); c.bezierCurveTo(len, len * 0.38,
        len * 0.3, len * 0.3, 0, 0);
      ink(c, '#f3fbf2', 2); K.line(c, [[len * 0.3, -1], [len * 0.85, -2]], 1.2, '#b7cfc9'); c.restore();
    }
    c.globalAlpha = 1;
    // ก้นโคม
    if (wib) oval(c, 15, 35, 9.5, 9.5, p.lamp); else { c.beginPath(); c.roundRect(7, 26, 18, 18, 5); ink(c, p.lamp); }
    K.curve(c, [10, 41, 16, 38, 18, 28], 1.8, K.dark(p.coat, 0.25));
    // ขา
    if (sit) for (const s of [-1, 1]) oval(c, s * 11, 41, 9, 5.5, p.boot, 2.4, s * 0.15);
    else for (const s of [-1, 1]) {
      K.line(c, [[s * 6, 36], [s * 6.5, 43]], 9, L); K.line(c, [[s * 6, 36], [s * 6.5, 42]], 5, p.skin);
      c.beginPath(); c.roundRect(s * 7 - 6.5, 41, 13, 9, [4, 4, 3, 3]); ink(c, p.boot, 2.4);
    }
    // เสื้อคลุม
    c.beginPath(); c.moveTo(-9, 11); c.quadraticCurveTo(-16, 24, -19, 37); c.quadraticCurveTo(0, 44, 19, 37); c.quadraticCurveTo(16, 24, 9, 11); c.closePath();
    ink(c, K.grad(c, 0, 12, 0, 42, K.lite(p.coat, 0.15), K.dark(p.coat, 0.12)));
    K.curve(c, [-17.5, 33.5, 0, 40, 17.5, 33.5], 2.6, p.trim);
    for (const y of [23, 30]) oval(c, 0, y, 1.9, 1.9, p.trim, 1.4);
    const hold = wand ? [-9, 19, -24, 18, -31, 2] : null;
    if (up) { arm(c, p, hold || [-9, 19, -22, 20, -28, 6]); arm(c, p, [9, 19, 22, 20, 28, 6]); }
    else if (sit) { arm(c, p, [-10, 20, -16, 28, -5, 31]); arm(c, p, [10, 20, 16, 28, 5, 31]); }
    else { arm(c, p, hold || [-10, 19, -18, 25, -19, 33]); arm(c, p, mood === 'oops' ? [10, 19, 22, 18, 21, 3] : [10, 19, 18, 25, 19, 33]); }
    if (wand) {
      K.line(c, [[-28, 8], [-45, -31]], 6, L); K.line(c, [[-28, 8], [-45, -31]], 2.8, '#c98d5e');
      oval(c, -50, -36, 6.5, 6.5, '#fff6c2', 2.4);
    }
    // ฮู้ดและหัว
    if (wib) { c.beginPath(); c.ellipse(0, -13, 29, 27.5, 0, 0, 7); } else { c.beginPath(); c.roundRect(-28, -41, 56, 55, 23); }
    ink(c, K.grad(c, -20, -40, 20, 14, K.lite(p.coat, 0.22), K.dark(p.coat, 0.1)));
    for (const s of [-1, 1]) {
      if (wib) { K.curve(c, [s * 9, -39, s * 10, -56, s * 23, -57, s * 21, -48], 4.6, L); K.curve(c, [s * 9, -39, s * 10, -56, s * 23, -57, s * 21,
        -48], 1.8, p.coat); oval(c, s * 20.5, -47, 3.6, 3.6, p.lamp, 2); }
      else { K.line(c, [[s * 11, -40], [s * 15, -53]], 4.6, L); K.line(c, [[s * 11, -40], [s * 15, -53]], 1.8, p.coat); c.beginPath();
        c.roundRect(s * 16 - 4.5, -60, 9, 9, 2.5); ink(c, p.lamp, 2); }
    }
    c.beginPath(); c.ellipse(0, -9, 22.5, 20, 0, 0, 7); ink(c, p.skin, 2.2);
    c.save(); c.beginPath(); c.ellipse(0, -9, 22, 19.5, 0, 0, 7); c.clip();
    c.beginPath();
    if (wib) { c.moveTo(-26, -8); c.quadraticCurveTo(-17, -11, -15, -18); c.quadraticCurveTo(-9, -11, -3, -19); c.quadraticCurveTo(6, -10, 14, -19);
      c.quadraticCurveTo(17, -11, 26, -9); }
    else { c.moveTo(-26, -5); c.quadraticCurveTo(-19, -8, -18, -16); c.lineTo(8, -16.5); c.quadraticCurveTo(15, -15, 26, -6); }
    c.lineTo(26, -36); c.lineTo(-26, -36); c.closePath(); ink(c, p.hair, 2); K.curve(c, [-9, -24, -1, -27, 7, -25], 2, K.lite(p.hair, 0.35)); c.restore();
    c.beginPath(); c.ellipse(0, -9, 22.5, 20, 0, 0, 7); ink(c, null, 2.2);
    face(c, -4.5, sit ? 'happy' : mood);
    // ผ้าพันคอ
    K.curve(c, [-13, 11, 0, 18, 13, 11], 9.5, L); K.curve(c, [-13, 11, 0, 18, 13, 11], 5.5, p.scarf);
    c.beginPath(); c.moveTo(6, 13); c.lineTo(15, 14); c.lineTo(17, 27); c.lineTo(9, 27); c.closePath(); ink(c, p.scarf, 2.2);
    if (sit) { c.beginPath(); c.roundRect(-6, 25, 12, 11, 3); ink(c, '#fff6e2', 2.2); }
  }
  const cache = {};
  Art.cozyDuo = (who, mood, size, flap, wand) => {
    const key = [who, mood, size, flap || 0, !!wand].join();
    if (cache[key]) return cache[key];
    const s = Math.ceil(size * Art.COZY_PAD), [cv, c] = K.canvas(s, s);
    c.translate(s / 2, s / 2); c.scale(size / 100, size / 100); draw(c, who, mood, flap || 0, wand);
    return (cache[key] = cv);
  };
})();
