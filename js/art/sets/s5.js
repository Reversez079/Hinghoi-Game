// ด่าน 5 หอหน้าต่าง ตีสี่: ฉาก ของ และเป้า
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc, Y = V.poly, CR = '#fff0d0',
    PL = '#6b2f3c', FONT = "Kodchasan, 'Noto Sans Thai Looped', sans-serif"; Art.sets = Art.sets || {};
  Art.sets.s5 = { sky: ['#2f3f9e', '#8a6ac8', '#f0a0a8'], stars: 24, back: [[D.town, 0, 2.9, 1540, 360, 40]], wall: ['#5a4a9e', '#8a78cc'], hole: [-150,
    -520, 300, 230], trim: '#ffcf7a', roof: '#2a2064', floor: ['tile', ['#c8b8f0', '#8a78c8']], night: '#5650a0' };
  // หน้าต่างกระดาษ ปุ่มสามปุ่มเรียงเหมือน Windows hot: 0 ย่อ 1 ขยาย 2 ปิด 3 แถบบน   จุด 0,0 อยู่กลางหน้าต่าง
  D.pwin = (t, w, h, k, fn, hot) => (c) => {
    const x = -w / 2, y = -h / 2; P(c, B(x - 7, y - 7, w + 14, h + 14, 20), CR, 12); P(c, B(x, y, w, h, 14), g(c, 0, y, 0, y + h, '#fffaf0', '#ffe6c4'),
      3); c.save(); B(x, y + 48, w, h - 48, [0, 0, 14, 14])(c); c.clip(); c.translate(0, 24); if (fn) fn(c, w, h - 48); c.restore();
    P(c, B(x, y, w, 50, [14, 14, 0, 0]), hot === 3 ? g(c, 0, y, 0, y + 50, '#ffe07a', '#ffa62e') : g(c, 0, y, 0, y + 50, ...k), 5);
      c.fillStyle = hot === 3 ? PL : '#fff8e6'; c.font = `700 26px ${FONT}`; c.textAlign = 'left'; c.fillText(t, x + 18, y + 34);
    for (let i = 0; i < 3; i++) { const u = x + w - 128 + i * 42, q = i === hot; P(c, B(u, y + 8, 35, 34, 8), q ? '#d9493d' : 'rgba(255,248,230,.92)',
      q ? 5 : 2); const z = q ? '#fff' : PL; if (i === 0) Q.line(c, [[u + 10, y + 27], [u + 25, y + 27]], 4, z); else if (i === 1) { c.lineWidth = 3.4;
        c.strokeStyle = z; c.strokeRect(u + 11, y + 18, 13, 13); } else { Q.line(c, [[u + 11, y + 18], [u + 24, y + 32]], 4, z); Q.line(c, [[u + 24,
          y + 18], [u + 11, y + 32]], 4, z); } }
  };
  D.stairs = (c) => { for (let i = 5; i >= 0; i--) P(c, B(-150, -44 * (i + 1), 300 - i * 50, 46, 4), g(c, 0, -44 * (i + 1), 0, -44 * i, '#ffd9a0',
    '#c98a58'), 6); P(c, B(-150, -330, 100, 68, [40, 40, 0, 0]), '#ffc45a', 4); };
  D.appIcon = (k, fn) => (c) => { P(c, B(-46, -46, 92, 92, 22), CR, 8); P(c, B(-38, -38, 76, 76, 17), g(c, 0, -38, 0, 38, ...k), 3); if (fn) fn(c); };
  D.roomIn = (k) => (c, w, h) => { c.fillStyle = g(c, 0, -h / 2, 0, h / 2, ...k); c.fillRect(-w / 2, -h / 2, w, h); c.fillStyle = '#c98a58';
    c.fillRect(-w / 2, h / 2 - 40, w, 40); P(c, B(-w / 2 + 24, -h / 2 + 22, 64, 58, 6), '#fff0d0', 4); c.fillStyle = '#ffd86a'; B(-w / 2 + 31,
      -h / 2 + 29, 50, 44, 3)(c); c.fill(); };

  // ---- ของที่ใช้ในเกมจริง (js/panes.js)
  // ห้องทั้งสี่: สีแถบบน สีผนัง และรูปประจำห้อง ชื่อห้องอยู่ใน text.pane.rooms
  const star = (c) => { const p = []; for (let i = 0; i < 10; i++) { const q = i % 2 ? 13 : 26; p.push([Math.sin(i * 0.628) * q, -Math.cos(i * 0.628) * q]); }
    P(c, Y(p), '#fff6d0', 3); };
  const moon = (c) => P(c, (d) => { d.beginPath(); d.arc(0, 0, 23, 0.5, 4.9); d.quadraticCurveTo(-14, 2, 20, 11); d.closePath(); }, '#fff6d0', 3);
  const leaf = (c) => { P(c, (d) => { d.beginPath(); d.moveTo(-22, 20); d.quadraticCurveTo(-20, -22, 24, -24); d.quadraticCurveTo(22, 20, -22, 20);
    d.closePath(); }, '#eaffd0', 3); Q.line(c, [[-18, 17], [10, -11]], 3, '#8fc870'); };
  const drop = (c) => P(c, (d) => { d.beginPath(); d.moveTo(0, -28); d.quadraticCurveTo(26, 4, 0, 24); d.quadraticCurveTo(-26, 4, 0, -28); d.closePath(); },
    '#e8f8ff', 3);
  const cloud = (c) => P(c, (d) => { d.beginPath(); d.arc(-14, 6, 13, 1.57, 4.4); d.arc(2, -7, 16, 3.7, 6); d.arc(18, 6, 12, 5, 1.57); d.closePath();
    }, '#fff6fa', 3);
  D.ROOM = [{ bar: ['#ff936a', '#cf4038'], wall: ['#ffd9b0', '#ff9a8a'], art: star }, { bar: ['#8f7cf0', '#5a46b8'], wall: ['#d8d0ff', '#a898e8'], art: moon },
    { bar: ['#8fdc7a', '#3f9a5c'], wall: ['#e2f8c8', '#a8d890'], art: leaf }, { bar: ['#7cc8ff', '#3a84c8'], wall: ['#c8e8ff', '#8ab8e8'], art: drop },
    { bar: ['#ff9ac0', '#d0507e'], wall: ['#ffe0ec', '#f4a8c4'], art: cloud }];
  // กรอบหน้าต่างไม่มีชื่อและปุ่ม ยืดได้ด้วยการตัดเป็น 9 ชิ้น  0,0 อยู่มุมซ้ายบน  hot = แถบบนสว่างบอกที่จับ
  D.pane = (k, w, h, hot) => (c) => { const r = D.ROOM[k]; P(c, B(-7, -7, w + 14, h + 14, 20), CR, 6); c.save(); B(0, 0, w, h, 14)(c); c.clip();
    c.translate(w / 2, 25 + h / 2); D.roomIn(r.wall)(c, w, h - 50); c.restore();
    P(c, B(0, 0, w, 50, [14, 14, 0, 0]), hot ? g(c, 0, 0, 0, 50, '#ffe07a', '#ffa62e') : g(c, 0, 0, 0, 50, ...r.bar), 5); };
  // ปุ่มสามปุ่ม  hot = ปุ่มที่ต้องกด  off = ปุ่มที่กดไม่ได้  big = หน้าต่างเต็มจออยู่ ปุ่มกลางเป็นสี่เหลี่ยมซ้อน  0,0 = กลางปุ่มกลาง
  D.paneBtns = (hot, off, big) => (c) => { for (let i = 0; i < 3; i++) { const u = -59.5 + i * 42, q = i === hot, z = q ? '#fff' : PL; c.save();
    if (off.includes(i)) c.globalAlpha = 0.4; P(c, B(u, -17, 35, 34, 8), q ? '#d9493d' : 'rgba(255,248,230,.95)', q ? 5 : 2); c.lineWidth = 3.4;
    c.strokeStyle = z;
    if (i === 0) Q.line(c, [[u + 10, 3], [u + 25, 3]], 4, z); else if (i === 2) { Q.line(c, [[u + 11, -7], [u + 24, 7]], 4, z);
      Q.line(c, [[u + 24, -7], [u + 11, 7]], 4, z); } else if (big) { c.strokeRect(u + 9, -3, 11, 11);
        Q.line(c, [[u + 14, -8], [u + 26, -8], [u + 26, 4]], 3.4, z);
    } else c.strokeRect(u + 11, -7, 13, 13); c.restore(); } };
  // ปุ่มกลมสีทองตรงขอบที่จับดึงได้ ลูกศรชี้ตามทิศของขอบ
  D.grip = (dir) => (c) => { P(c, O(0, 0, 25), '#ffb93e', 7); c.rotate({ e: 0, w: 0, s: 1.571, n: 1.571, se: 0.7, nw: 0.7, sw: -0.7, ne: -0.7 }[dir]);
    for (const e of [-1, 1]) { Y([[e * 19, 0], [e * 8, -9], [e * 8, 9]])(c); c.fillStyle = PL; c.fill(); } Q.line(c, [[-10, 0], [10, 0]], 5, PL); };
  // ระฆังหอนาฬิกา จุดหมุนอยู่ที่ 0,0
  D.bell = (c) => { Q.line(c, [[0, -60], [0, 6]], 9, '#8a5430'); P(c, O(0, 118, 17), '#a8583c', 5); P(c, (d) => { d.beginPath(); d.moveTo(-26, 12);
    d.quadraticCurveTo(0, -10, 26, 12); d.quadraticCurveTo(40, 66, 66, 98); d.lineTo(-66, 98); d.quadraticCurveTo(-40, 66, -26, 12); d.closePath(); },
  g(c, 0, 0, 0, 100, '#ffe28a', '#e09a2a'), 8); P(c, B(-72, 92, 144, 18, 9), g(c, 0, 92, 0, 110, '#ffd46a', '#c87a20'), 5); };

  // ---- วิธีเล่นซ้ำ
  // หมวกฮูก ทรงต่างกันทุกสี จึงไม่ต้องแยกด้วยสีอย่างเดียว  0,0 = กลางขอบล่าง กว้างราว 90
  const brim = (c, w, k) => P(c, B(-w / 2, -8, w, 16, 8), k, 4);
  D.HATS = {
    red: (c) => { P(c, Y([[-34, 0], [34, 0], [10, -62]]), '#e8483f', 5); brim(c, 84, '#fff6e2'); P(c, O(10, -62, 10), '#fff6e2', 4); },
    blue: (c) => { P(c, B(-28, -56, 56, 58, [8, 8, 0, 0]), '#3f8fe0', 5); P(c, B(-28, -20, 56, 13, 0), '#ffe07a', 2); brim(c, 96, '#3f8fe0'); },
    gold: (c) => { P(c, Y([[-36, 4], [-40, -48], [-18, -24], [0, -58], [18, -24], [40, -48], [36, 4]]), '#ffc83a', 5);
      for (const x of [-20, 0, 20]) P(c, O(x, -8, 5), '#e8604a', 2); },
    green: (c) => { P(c, (d) => { d.beginPath(); d.ellipse(4, -16, 48, 24, -0.12, 0, 7); }, '#4fae4c', 5); P(c, O(8, -42, 7), '#8fdc7a', 3);
      brim(c, 62, '#3a8a4a'); },
    pink: (c) => { for (const e of [-1, 1]) P(c, Y([[0, -20], [e * 46, -46], [e * 46, 6]]), '#ff7fb0', 5); P(c, O(0, -20, 13), '#ffd0e2', 4); }
  };
  D.hatOwl = (c, x, y, s, hat, mood) => { c.drawImage(Art.friend('owl', mood || 'awake').img, x - s / 2, y - s * 0.864, s, s); if (!hat) return; c.save();
    c.translate(x, y - s * 0.56); c.scale(s / 210, s / 210); D.HATS[hat](c); c.restore(); };
  // ประตูห้องมีเลข  on = เปิดอยู่
  D.roomDoor = (n, on, done) => (c) => { P(c, B(-50, -52, 100, 104, 18), on ? '#ffe07a' : done ? '#d8cdea' : g(c, 0, -52, 0, 52, '#a593f8', '#7a62d8'), 6);
    P(c, O(34, 14, 6),
    '#ffc83a', 2); Art.board.text(c, String(n), 0, 17, 46, on || done ? PL : '#fff8e6'); };
  D.feet = (c) => { for (const e of [-1, 1]) P(c, (d) => { d.beginPath(); d.ellipse(e * 15, 0, 12, 8, 0, 0, 7); }, '#ffe07a', 3); };
  // ของที่ซ่อนหลังหน้าต่าง
  D.lost = { bell: (c) => { c.translate(0, -14); c.scale(0.34, 0.34); D.bell(c); }, key: (c) => { P(c, B(-5, -6, 11, 40, 4), '#ffc83a', 4);
    P(c, B(2, 14, 20, 9, 3), '#ffc83a', 4);
    P(c, B(2, 27, 14, 8, 3), '#ffc83a', 4); P(c, O(0, -16, 17), '#ffc83a', 4); O(0, -16, 7)(c); c.fillStyle = '#8a5430'; c.fill(); },
  lamp: (c) => { Q.line(c, [[-12, -24], [0, -36], [12, -24]], 5, '#8a5430'); P(c, B(-18, -24, 36, 9, 3), '#c98a50', 3);
    P(c, B(-15, -15, 30, 34, 4), '#fff0a8', 4);
    P(c, O(0, 4, 8), '#ff9138', 2); P(c, B(-19, 18, 38, 10, 3), '#c98a50', 3); },
  book: (c) => { P(c, B(-26, -28, 52, 56, 6), '#e8604a', 5); P(c, B(-18, -28, 6, 56, 0), '#a83a34', 0); P(c, B(-4, -14, 22, 14, 3), '#fff6e2', 2); } };
  // ภาพเต็มที่ตัดเป็นหน้าต่าง  spec = [สิ่งก่อสร้าง 0-3, ฟ้า 0-2, หมวกฮูกซ้าย, หมวกฮูกขวา] ชื่ออยู่ใน text.pane.views
  const SKY = [['#2f3a8e', '#e08ab8', '#fff0b4'], ['#5fb8f0', '#ffe6b0', '#ffd84d'], ['#1c1450', '#5a4ab8', '#fff6d0']];
  const BUILT = [
    (c) => { P(c, B(-62, -200, 124, 210, 8), '#c98a68', 7); P(c, Y([[-84, -196], [0, -290], [84, -196]]), '#8f5ac0', 7); P(c, O(0, -146, 38), '#fff6e2', 6);
      Q.line(c, [[0, -172], [0, -146], [17, -136]], 6, PL); P(c, B(-22, -60, 44, 70, [22, 22, 0, 0]), '#7a4230', 4); },
    (c) => { P(c, Y([[-58, 10], [-38, -180], [38, -180], [58, 10]]), '#f3dfc6', 7); P(c, Y([[-48, -178], [0, -236], [48, -178]]), '#e8604a', 7);
      P(c, B(-18, -50, 36, 60, 5),
      '#a8683c', 4); for (let i = 0; i < 4; i++) { c.save(); c.translate(0, -176); c.rotate(0.5 + i * 1.571); P(c, B(6, -14, 104, 28, 5), '#fff6e2', 5);
        Q.line(c, [[10, 0],
        [106, 0]], 4, '#c98a50'); c.restore(); } P(c, O(0, -176, 13), '#ffc83a', 4); },
    (c) => { P(c, Y([[-54, 10], [-34, -206], [34, -206], [54, 10]]), '#fff6e2', 7); P(c, Y([[-49, -50], [-43, -106], [43, -106], [49, -50]]), '#e8483f', 0);
      P(c, Y([[-38, -156],
      [-34, -200], [34, -200], [38, -156]]), '#e8483f', 0); P(c, B(-30, -250, 60, 44, 4), '#ffe07a', 5);
        P(c, Y([[-42, -248], [0, -290], [42, -248]]), '#5a46b8', 6);
      c.save(); c.globalAlpha = 0.4; c.fillStyle = '#ffe07a'; Y([[30, -230], [230, -286], [230, -170]])(c); c.fill(); c.restore(); },
    (c) => { P(c, B(-120, -130, 240, 140, 4), '#b8a8e0', 7); for (const x of [-120, 120]) { P(c, B(x - 34, -200, 68, 210, 4), '#a593d8', 7);
      P(c, Y([[x - 46, -198], [x, -272],
      [x + 46, -198]]), '#e8604a', 6); P(c, B(x - 10, -160, 20, 34, 10), '#ffe07a', 3); } P(c, B(-34, -80, 68, 90, [34, 34, 0, 0]), '#7a4230', 5); }];
  D.view = ([b, k, l, r]) => (c, w, h) => { const [top, low, sun] = SKY[k], q = h / 400; c.fillStyle = g(c, 0, 0, 0, h, top, low); c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.75)'; if (k !== 1) for (let i = 0; i < 16; i++) { O((i * 197 + 40) % w, (i * 71 + 24) % (h * 0.5), i % 3 + 2)(c);
      c.fill(); }
    P(c, O(w * 0.83, h * 0.24, 34 * q), sun, 5); P(c, (d) => { d.beginPath(); d.ellipse(w / 2, h * 1.3, w * 0.8, h * 0.52, 0, 0, 7); }, '#4a9a72', 5);
    c.save(); c.translate(w / 2, h * 0.86); c.scale(q, q); BUILT[b](c); c.restore(); D.hatOwl(c, w * 0.16, h * 0.95, 130 * q, l);
      D.hatOwl(c, w * 0.84, h * 0.95, 130 * q, r); };
})();
