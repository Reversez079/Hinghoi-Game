// ฉากสวนมืด 1280x720 พื้นหลังวาดครั้งเดียว ความมืดเป็นแผ่นครึ่งขนาดที่เจาะรูตามแสง
(function () {
  const Art = (window.Art = window.Art || {});
  const W = 1280, H = 720;
  // โคม: ตำแหน่งกลางตัวโคมและขนาด เรียงจากใหญ่ไปเล็ก
  Art.LANTERNS = [
    { x: 262, y: 452, s: 96 }, { x: 610, y: 508, s: 80 }, { x: 842, y: 392, s: 66 },
    { x: 1010, y: 330, s: 54 }, { x: 452, y: 372, s: 44 }, { x: 716, y: 338, s: 36 }
  ];

  function canvas(w, h) {
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    return [cv, cv.getContext('2d')];
  }
  function rng(seed) {
    return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  }
  function fade(c, y0, y1, stops) {
    const g = c.createLinearGradient(0, y0, 0, y1);
    stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
    return g;
  }
  function fill(c, color) { c.fillStyle = color; c.fill(); }
  function oval(c, x, y, rx, ry, color, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, 7); fill(c, color);
  }
  function box(c, x, y, w, h, r, color) {
    c.beginPath(); c.roundRect(x, y, w, h, r); fill(c, color);
  }
  function line(c, pts, w, color) {
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    if (pts.length === 6) c.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]);
    else for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.strokeStyle = color; c.lineWidth = w; c.stroke();
  }
  function hill(c, pts, color) {
    c.beginPath();
    c.moveTo(0, H); c.lineTo(0, pts[0]);
    const n = pts.length - 1;
    for (let i = 0; i < n; i++) {
      const x0 = (W * i) / n, x1 = (W * (i + 1)) / n, m = (x0 + x1) / 2;
      c.bezierCurveTo(m, pts[i], m, pts[i + 1], x1, pts[i + 1]);
    }
    c.lineTo(W, H); c.closePath(); fill(c, color);
  }

  // เมืองคอมไกล ๆ: ตึกคือชิ้นส่วนในเครื่อง (ตัวเก็บประจุ ชิป ครีบระบายความร้อน)
  function town(c, windowsOnly) {
    const r = rng(77), far = '#574a9c', near = '#6a59b4', edge = '#8372cc';
    const win = (x, y, w, h) => { if (windowsOnly) box(c, x, y, w, h, 2, r() > 0.3 ? '#ffd978' : '#9fe4ff'); };
    const cap = (x, w, top) => {
      if (!windowsOnly) {
        box(c, x, top, w, 330 - top, 6, near);
        oval(c, x + w / 2, top + 4, w / 2, w * 0.17, edge);
        line(c, [x + w * 0.25, top + 4, x + w * 0.75, top + 4], 2, far);
        line(c, [x + w / 2, top - 1, x + w / 2, top + 9], 2, far);
        box(c, x + w * 0.74, top + 12, w * 0.12, 300 - top, 2, edge);
      }
      for (let y = top + 24; y < 280; y += 22) { win(x + w * 0.2, y, 8, 11); win(x + w * 0.48, y, 8, 11); }
    };
    const chip = (x, w, top) => {
      if (!windowsOnly) {
        for (let y = top + 12; y < 300; y += 16) box(c, x - 7, y, w + 14, 6, 2, edge);
        box(c, x, top, w, 330 - top, 5, far);
        oval(c, x + 12, top + 12, 4, 4, edge);
      }
      for (let y = top + 28; y < 285; y += 24) for (let k = x + 12; k < x + w - 14; k += 22) win(k, y, 11, 12);
    };
    const fins = (x, w, top) => {
      if (windowsOnly) return;
      for (let k = 0; k < w; k += 13) box(c, x + k, top + (k % 26 ? 9 : 0), 8, 330 - top, 3, near);
      box(c, x - 4, 262, w + 4, 60, 4, far);
    };
    chip(36, 84, 196); cap(140, 44, 150); cap(192, 34, 190); fins(252, 104, 206); chip(384, 70, 168);
    cap(474, 40, 205); chip(548, 110, 212); cap(678, 48, 142); cap(734, 32, 182); fins(790, 90, 196); chip(908, 76, 176);
  }

  function mushroom(c, x, y, s, cap, dots) {
    c.save(); c.translate(x, y); c.scale(s, s);
    oval(c, 0, 4, 58, 11, 'rgba(20,16,60,.28)');
    c.beginPath(); c.moveTo(-26, -62); c.quadraticCurveTo(-36, 0, -40, 2);
    c.quadraticCurveTo(0, 14, 40, 2); c.quadraticCurveTo(36, 0, 26, -62); c.closePath(); fill(c, '#f6e2c6');
    c.beginPath(); c.moveTo(12, -62); c.quadraticCurveTo(20, 0, 18, 8); c.quadraticCurveTo(34, 6, 40, 2);
    c.quadraticCurveTo(36, 0, 26, -62); c.closePath(); fill(c, '#dcbf9f');
    box(c, -14, -34, 26, 41, [13, 13, 3, 3], '#7d4a35'); oval(c, 6, -12, 2.4, 2.4, '#ffd978');
    c.beginPath(); c.moveTo(-72, -52); c.bezierCurveTo(-70, -132, 70, -132, 72, -52);
    c.quadraticCurveTo(0, -34, -72, -52); c.closePath(); fill(c, cap);
    c.beginPath(); c.moveTo(-72, -52); c.quadraticCurveTo(0, -34, 72, -52); c.quadraticCurveTo(0, -56, -72, -52);
    fill(c, 'rgba(40,14,60,.3)');
    for (const [a, b, q] of [[-38, -72, 11], [-6, -92, 13], [34, -76, 10], [6, -62, 6], [-58, -58, 5]]) oval(c, a, b, q, q * 0.8, dots);
    c.restore();
  }
  function bush(c, x, y, s, a, b) {
    for (const [dx, dy, q] of [[-34, 0, 26], [34, 2, 24], [-14, -18, 28], [16, -16, 27], [0, 4, 30]]) oval(c, x + dx * s, y + dy * s, q * s, q * s, a);
    for (const [dx, dy] of [[-28, -14], [-4, -30], [22, -26], [34, -6], [4, -8], [-14, -2]]) {
      oval(c, x + dx * s, y + dy * s, 7 * s, 4 * s, b, -0.5);
    }
  }
  function tuft(c, x, y, h, color, r) {
    for (let i = -2; i <= 2; i++) line(c, [x + i * 3, y, x + i * 4, y - h * 0.6, x + i * 7 + r() * 4, y - h * (1 - Math.abs(i) * 0.16)], 3.2, color);
  }
  function tree(c) {
    c.beginPath(); c.moveTo(1108, 640); c.bezierCurveTo(1150, 560, 1142, 420, 1126, 300);
    c.lineTo(1206, 280); c.bezierCurveTo(1206, 430, 1212, 560, 1262, 642); c.quadraticCurveTo(1180, 616, 1108, 640); fill(c, '#6b4263');
    c.beginPath(); c.moveTo(1180, 625); c.bezierCurveTo(1192, 520, 1186, 420, 1176, 290);
    c.lineTo(1206, 280); c.bezierCurveTo(1206, 430, 1212, 560, 1262, 642); c.quadraticCurveTo(1220, 626, 1180, 625); fill(c, '#54324f');
    line(c, [1140, 356, 1060, 300, 1002, 262], 20, '#6b4263');
    line(c, [1150, 330, 1090, 250, 1080, 190], 18, '#6b4263');
    oval(c, 1168, 452, 17, 24, '#3c2140');
    const r = rng(5);
    const blobs = [[1010, 214, 62], [1070, 150, 84], [1160, 100, 104], [1250, 170, 96], [1130, 218, 78], [1220, 262, 72], [1040, 250, 44]];
    for (const [x, y, q] of blobs) oval(c, x, y + 9, q, q * 0.86, '#2c6a66');
    for (const [x, y, q] of blobs) oval(c, x - 5, y - 5, q * 0.93, q * 0.78, '#3b8a78');
    for (let i = 0; i < 130; i++) {
      const [x, y, q] = blobs[i % blobs.length], a = r() * 7, d = Math.sqrt(r()) * q * 0.8;
      oval(c, x + Math.cos(a) * d - 5, y + Math.sin(a) * d * 0.78 - 5, 9, 5, r() > 0.45 ? '#57aa86' : '#2f7a70', a);
    }
  }

  function background(plain) {
    const [cv, c] = canvas(W, H), r = rng(21);
    c.lineCap = c.lineJoin = 'round';
    c.fillStyle = fade(c, 0, 380, ['#2a1f78', '#5746b5', '#b684d6', '#ffc3b0']); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) { const q = 0.8 + r() * 1.7; oval(c, r() * W, r() * 230, q, q, 'rgba(255,246,214,.85)'); }
    if (!plain) {
      oval(c, 870, 104, 46, 46, '#fff3cf'); oval(c, 858, 94, 9, 8, '#f2ddb0'); oval(c, 884, 116, 13, 10, '#f2ddb0'); oval(c, 860, 122, 6, 5, '#f2ddb0');
    }
    for (const [x, y, s] of [[180, 96, 1], [610, 76, 0.8], [420, 150, 0.6]]) {
      for (const [dx, dy, q] of [[-46, 6, 22], [-14, -6, 32], [24, 0, 28],
        [52, 8, 18]]) oval(c, x + dx * s, y + dy * s, q * 1.4 * s, q * 0.62 * s, 'rgba(255,226,240,.42)');
    }
    town(c, false);
    hill(c, [306, 276, 300, 268, 292, 280, 300], '#4b8f8a');
    for (let i = 0; i < 26; i++) bush(c, i * 52 + r() * 20, 300 + r() * 16, 0.42 + r() * 0.2, '#3f7f80', '#5fa898');
    hill(c, [380, 352, 400, 374, 356, 388, 366], '#58a87e');
    hill(c, [470, 440, 470, 462, 436, 452, 440], '#6cbb79');
    // ทางเดิน
    c.beginPath(); c.moveTo(486, H); c.bezierCurveTo(560, 610, 760, 590, 716, 512); c.bezierCurveTo(690, 462, 560, 456, 600, 392);
    c.bezierCurveTo(612, 372, 640, 372, 640, 372); c.bezierCurveTo(626, 432, 780, 448, 806, 512);
    c.bezierCurveTo(838, 600, 730, 640, 740, H); c.closePath(); fill(c, '#e9cf9d');
    for (const [x, y, q] of [[610, 684, 30], [668, 640, 25], [744, 604, 24], [772, 552, 21], [738, 508, 18], [682, 474, 14], [634, 444, 11], [612, 412, 8]]) {
      oval(c, x, y + 4, q * 1.3, q * 0.56, '#c9a878'); oval(c, x, y, q * 1.3, q * 0.52, '#fbe9c4');
    }
    // บ่อน้ำ
    oval(c, 946, 582, 132, 46, '#4c9a78'); oval(c, 946, 578, 122, 39, '#5aa9d8'); oval(c, 936, 570, 98, 26, '#7cc6ea');
    line(c, [880, 566, 918, 562, 950, 566], 3, '#d6f4ff'); line(c, [948, 588, 980, 584, 1010, 588], 3, '#d6f4ff');
    for (const [x, y] of [[882, 590], [1012, 568]]) { oval(c, x, y, 23, 9, '#4aa56a'); oval(c, x + 5, y - 6, 8, 6, '#ffb3d1');
      oval(c, x + 5, y - 8, 4, 4, '#fff0b8'); }
    // รั้ว
    for (let x = 12; x < 190; x += 34) { box(c, x, 428, 14, 62, [7, 7, 2, 2], '#f3e3d3'); }
    box(c, 0, 444, 196, 8, 4, '#dcc4b8'); box(c, 0, 468, 196, 8, 4, '#dcc4b8');
    mushroom(c, 112, 590, 1.18, '#e8596a', '#ffeccb'); mushroom(c, 408, 470, 0.62, '#8c62d6', '#e8dcff'); mushroom(c, 880, 470, 0.5, '#f0923e', '#ffeccb');
    tree(c);
    bush(c, 20, 640, 1.2, '#3f9470', '#69bb83'); bush(c, 330, 604, 0.85, '#469c70', '#7cc986'); bush(c, 1080, 640, 1, '#3f9470', '#69bb83');
    for (let i = 0; i < 70; i++) {
      const x = r() * W, y = 470 + r() * 240;
      if (!(x > 470 && x < 860) && !(x > 810 && x < 1080 && y < 640)) tuft(c, x, y, 13 + r() * 13, r() > 0.5 ? '#4d9f6d' : '#8bd48a', r);
    }
    if (!plain) Art.LANTERNS.forEach((l, i) => pole(c, l, i));
    for (let x = -10; x < W; x += 17) tuft(c, x, 732, 32 + r() * 26, r() > 0.5 ? '#2f7d68' : '#3b9072', r);
    return cv;
  }
  function pole(c, l, i) {
    const top = l.y - l.s * 0.74;
    if (i === 3) { line(c, [l.x, 268, l.x, top + 6], 3, '#3d2a5c'); return; }
    const side = i % 2 ? 1 : -1, px = l.x + side * l.s * 0.72, w = Math.max(4, l.s * 0.085);
    oval(c, px, l.y + l.s * 1.05, l.s * 0.3, l.s * 0.08, 'rgba(20,16,60,.3)');
    c.beginPath(); c.moveTo(px, l.y + l.s * 1.05); c.lineTo(px, top + l.s * 0.1);
    c.quadraticCurveTo(px, top - l.s * 0.26, l.x + side * l.s * 0.3, top - l.s * 0.24);
    c.quadraticCurveTo(l.x, top - l.s * 0.22, l.x, top + 4);
    c.strokeStyle = '#3d2a5c'; c.lineWidth = w; c.stroke();
  }
  function lantern(on) {
    const [cv, c] = canvas(160, 200);
    c.lineCap = c.lineJoin = 'round'; c.translate(80, 104);
    c.strokeStyle = '#2b1b4d'; c.lineWidth = 6;
    c.beginPath(); c.arc(0, -66, 11, 0, 7); c.stroke();
    c.beginPath(); c.roundRect(-46, -40, 92, 84, 30);
    const g = c.createRadialGradient(0, 6, 4, 0, 6, 58);
    (on ? ['#fffdea', '#ffe071', '#ff9f38'] : ['#a99ccc', '#8576b4', '#6a5b9c']).forEach((s, i) => g.addColorStop(i / 2, s));
    c.fillStyle = g; c.fill(); c.stroke();
    line(c, [-19, -36, -26, 2, -19, 40], 4, on ? '#e98a2c' : '#554785'); line(c, [19, -36, 26, 2, 19, 40], 4, on ? '#e98a2c' : '#554785');
    for (const y of [-54, 38]) { c.beginPath(); c.roundRect(-34, y, 68, 18, 7); c.fillStyle = on ? '#d2553f' : '#4b3b78'; c.fill(); c.stroke(); }
    if (on) { c.beginPath(); c.moveTo(0, -18); c.bezierCurveTo(20, 6, 13, 24, 0, 24); c.bezierCurveTo(-13, 24, -20, 6, 0, -18); c.fillStyle = '#fff';
      c.fill(); }
    return cv;
  }
  function flower(color, open) {
    const [cv, c] = canvas(64, 84);
    c.lineCap = 'round';
    line(c, [32, 80, 28, 58, 32, 34], 4.5, '#3d8a5c'); oval(c, 22, 62, 10, 5, '#56a96e', 0.5); oval(c, 41, 56, 10, 5, '#56a96e', -0.5);
    if (open) {
      for (let i = 0; i < 6; i++) oval(c, 32 + Math.cos(i * 1.047) * 13, 28 + Math.sin(i * 1.047) * 13, 11, 8, color, i * 1.047);
      oval(c, 32, 28, 8.5, 8.5, '#ffe27a'); oval(c, 30, 26, 3, 3, '#fff8d8');
    } else { oval(c, 32, 30, 8, 12, color); oval(c, 32, 38, 8, 6, '#3d8a5c'); }
    return cv;
  }

  // สร้างฉากหนึ่งชุด draw(ctx, เวลา, แสงของหิ่งห้อย {x,y,r}, ความสว่างทั้งสวน 0-1)
  // plain = ไม่มีโคมและพระจันทร์ ใช้เป็นพื้นหลังหน้าเมนู
  Art.garden = function (plain) {
    const bg = background(plain), off = lantern(false), on = lantern(true);
    const [lights, lc] = canvas(W, 340); town(lc, true);
    const [dark, d] = canvas(W / 2, H / 2), r = rng(9);
    const night = fade(d, 0, H / 2, ['rgba(17,11,62,.8)', 'rgba(14,9,54,.93)', 'rgba(12,8,46,.96)']);
    const hole = Art.glow('0,0,0'), warm = Art.glow('255,196,90');
    const colors = ['#ff7fa8', '#ffffff', '#ffa04d', '#b98cff', '#7fd0ff'];
    const heads = colors.map((k) => [flower(k, false), flower(k, true)]);
    const spots = [[196, 620], [232, 580], [292, 640], [340, 560], [60, 520], [400, 640], [520, 560], [560, 600], [480, 520], [656, 560], [820, 500],
      [860, 520], [780, 470], [1060, 520], [1090, 480], [1030, 462], [990, 650], [376, 500], [500, 440], [700, 410], [760, 400], [1230, 660],
        [1160, 668], [850, 660]];
    const flowers = spots.map(([x, y], i) => {
      let best = 0;
      Art.LANTERNS.forEach((l, k) => { if (Math.hypot(l.x - x, l.y - y) < Math.hypot(Art.LANTERNS[best].x - x, Art.LANTERNS[best].y - y)) best = k; });
      return { x, y, k: i % 5, near: best, s: 0.35 + (y - 380) / 420, wave: r() * 6 };
    });
    const punch = (x, y, q) => d.drawImage(hole, (x - q) / 2, (y - q) / 2, q, q);
    return function draw(c, t, lamp, power, day) {
      c.drawImage(bg, 0, 0);
      flowers.forEach((f) => {
        const p = power[f.near], w = 64 * f.s, h = 84 * f.s, grow = 0.75 + 0.25 * p;
        c.save(); c.translate(f.x, f.y); c.rotate(Math.sin(t * 1.3 + f.wave) * 0.06);
        c.drawImage(heads[f.k][p > 0.5 ? 1 : 0], -w / 2 * grow, -h * 0.95 * grow, w * grow, h * grow); c.restore();
      });
      d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, W / 2, H / 2);
      d.globalAlpha = 1 - day * 0.8; d.fillStyle = night; d.fillRect(0, 0, W / 2, H / 2); d.globalAlpha = 1;
      d.globalCompositeOperation = 'destination-out';
      Art.LANTERNS.forEach((l, i) => { if (power[i] > 0) { const q = l.s * 3.4 * power[i]; punch(l.x, l.y, q); punch(l.x, l.y, q * 0.75); } });
      if (lamp) { punch(lamp.x, lamp.y, lamp.r); punch(lamp.x, lamp.y, lamp.r * 0.8); }
      c.drawImage(dark, 0, 0, W, H);
      if (day > 0) { c.globalAlpha = day; c.drawImage(lights, 0, 0); c.globalAlpha = 1; }
      if (!plain) Art.LANTERNS.forEach((l, i) => {
        const w = l.s * 1.6, h = l.s * 2, p = power[i];
        if (p > 0) { const q = l.s * (3 + Math.sin(t * 2 + i) * 0.12) * p; c.globalAlpha = 0.6; c.drawImage(warm, l.x - q, l.y - q, q * 2, q * 2);
          c.globalAlpha = 1; }
        c.drawImage(p > 0 ? on : off, l.x - w / 2, l.y - h * 0.52, w, h);
      });
    };
  };
})();
