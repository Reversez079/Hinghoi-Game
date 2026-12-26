// วิบกับวับแนวตุ๊กตากระดาษ: ตัดเป็นชิ้น ต่อด้วยหมุดทองเหลือง ปีกพับแบบโอริกามิ ก้นเป็นโคมกระดาษ
(function () {
  const Art = window.Art, Q = Art.paper, I = Q.INK;
  const PAL = {
    wib: { a: '#ffc928', b: '#f09a1a', c: '#ffe278', d: '#e2493b', lamp: '#fff4b0' },
    wab: { a: '#3fa9f0', b: '#1f74c4', c: '#8fd4ff', d: '#3b3f9c', lamp: '#cdf8ff' }
  };
  Art.PAPER_PAD = 1.8;
  Art.PAPER_TIP = { x: -0.56, y: -0.42 };
  const pin = (c, x, y) => { Q.oval(c, x, y, 3.2, 3.2, '#e8b33a', 1.8); Q.oval(c, x - 0.9, y - 0.9, 0.9, 0.9, '#fff', 0); };
  function eyes(c, x, y, mood) {
    for (const s of [-1, 1]) {
      const e = x + s * 10;
      if (mood === 'happy') Q.curve(c, [e - 5.5, y + 5, e, y - 8, e + 5.5, y + 5], 4);
      else if (mood === 'sleep' || mood === 'blink') Q.curve(c, [e - 5.5, y, e, y + 6, e + 5.5, y], 4);
      else if (mood === 'oops') Q.line(c, [[e + s * 5, y - 5.5], [e - s * 4, y], [e + s * 5, y + 5.5]], 4);
      else { Q.oval(c, e, y, 4.6, 9.5, I, 0); Q.oval(c, e - 1.2, y - 4.5, 1.7, 2.6, '#fff', 0); }
      Q.oval(c, x + s * 20, y + 11, 5, 5, '#ff7a6b', 0);
    }
    if (mood === 'happy') { c.beginPath(); c.moveTo(x - 7, y + 11); c.lineTo(x + 7, y + 11); c.quadraticCurveTo(x, y + 25, x - 7, y + 11);
      c.closePath(); Q.done(c, '#a82c3c', 3); }
    else if (mood === 'oops') Q.line(c, [[x - 7, y + 15], [x - 2.5, y + 11], [x + 2, y + 16], [x + 7, y + 11]], 3.2);
    else if (mood === 'sleep') Q.oval(c, x, y + 15, 2.8, 3.6, '#a82c3c', 2.4);
    else Q.curve(c, [x - 5, y + 13, x, y + 18, x + 5, y + 13], 3.2);
  }
  function draw(c, who, mood, flap, wand) {
    const p = PAL[who], wib = who === 'wib', lift = [0, -9, -16][flap];
    // ปีกพับ: สองหน้าเข้มอ่อน
    for (const s of [-1, 1]) {
      Q.poly(c, [[s * 8, 12], [s * 47, -2 + lift], [s * 43, 22 + lift * 0.5]], '#fffdf6', 3.4); Q.poly(c, [[s * 8, 12], [s * 43, 22 + lift * 0.5],
        [s * 30, 33 + lift * 0.3]], '#d3deef', 3.4);
    }
    // โคมก้น
    if (wib) { Q.oval(c, 19, 36, 13, 12, p.lamp, 3.4); for (const d of [-6, 0, 6]) Q.curve(c, [19 + d, 25, 19 + d * 2, 36, 19 + d, 47], 1.8, p.b); }
    else { Q.rect(c, 7, 24, 25, 24, 2, p.lamp, 3.4); for (const y of [30, 36, 42]) Q.line(c, [[8, y], [31, y]], 1.8, p.b); }
    // ขาและแขนเป็นชิ้นแยก
    const leg = (x, r) => { c.save(); c.translate(x, 36); c.rotate(r); Q.rect(c, -4.5, -3, 9, 15, 3, p.a, 3.2); Q.poly(c, [[-6, 10], [6, 10], [9, 19],
      [-7, 19]], p.d, 3.2); c.restore(); };
    leg(-8, mood === 'oops' ? 0.35 : 0.05); leg(8, mood === 'oops' ? -0.35 : -0.05);
    const arm = (x, r, hold) => {
      c.save(); c.translate(x, 18); c.rotate(r);
      if (hold) { Q.line(c, [[0, 19], [0, 54]], 6.5); Q.line(c, [[0, 19], [0, 54]], 3, '#e9c48f'); const pts = []; for (let i = 0; i < 10; i++) {
        const q = i % 2 ? 5.5 : 12; pts.push([Math.sin(i * 0.628) * q, 59 - Math.cos(i * 0.628) * q]); } Q.poly(c, pts, '#fff1a0', 3); }
      Q.rect(c, -4.5, -4, 9, 21, 4, p.a, 3.2); Q.oval(c, 0, 19, 6, 6, '#fffdf6', 3.2); c.restore();
    };
    if (!wand) arm(-13, mood === 'happy' ? 2.5 : mood === 'oops' ? 1.4 : 0.35);
    // ลำตัว มีรอยพับกลาง
    if (wib) { Q.poly(c, [[-13, 10], [13, 10], [18, 38], [-18, 38]], p.d, 3.8); Q.poly(c, [[1, 12], [11, 12], [16, 36], [1, 36]], 'rgba(30,10,40,.16)', 0); }
    else { Q.rect(c, -17, 9, 34, 30, 3, p.d, 3.8); c.fillStyle = 'rgba(20,10,40,.18)'; c.fillRect(1, 11, 14, 26); }
    Q.poly(c, [[-9, 10], [9, 10], [0, 19]], '#fffdf6', 3); pin(c, 0, 29);
    arm(13, mood === 'happy' ? -2.5 : mood === 'oops' ? -1.4 : -0.35); pin(c, 13, 19);
    if (wand) { arm(-13, 2.28, true); }
    pin(c, -13, 19);
    // หนวดและหัว
    for (const s of [-1, 1]) {
      if (wib) { Q.curve(c, [s * 8, -43, s * 9, -64, s * 28, -60, s * 23, -50], 4.4); Q.oval(c, s * 22, -49, 5, 5, p.c, 3); }
      else { Q.line(c, [[s * 11, -44], [s * 17, -58]], 4.4); Q.rect(c, s * 18 - 5.5, -67, 11, 11, 1, p.c, 3); }
    }
    const head = () => { c.beginPath(); if (wib) c.ellipse(0, -17, 34, 29, 0, 0, 7); else c.roundRect(-33, -46, 66, 57, 8); };
    head(); Q.done(c, p.a, 0); c.save(); head(); c.clip();
    if (wib) Q.poly(c, [[-40, 14], [40, -6], [40, 20], [-40, 20]], p.b, 0); else { c.fillStyle = p.b; c.fillRect(-40, 0, 80, 14); }
    Q.poly(c, wib ? [[-34, -30], [-16, -50], [2, -50], [-34, -12]] : [[-34, -47], [-8, -47], [-34, -20]], p.c, 0); c.restore(); head(); Q.done(c, null, 4.4);
    eyes(c, wib ? -3 : 0, -20, mood);
  }
  const cache = {};
  Art.paperDuo = (who, mood, size, flap, wand) => {
    const key = [who, mood, size, flap || 0, !!wand].join();
    if (cache[key]) return cache[key];
    const w = 100 * Art.PAPER_PAD;
    return (cache[key] = Q.cut(w, w, w / 2, w / 2, (c) => draw(c, who, mood, flap || 0, wand), 4, size / 100));
  };
})();
