// วาดวิบและวับด้วย Canvas 2D ทุกตัวอยู่ในกรอบ 100x100 จุดกลางคือ 0,0
// ใช้: Art.sprite(แบบ, 'wib'|'wab', อารมณ์, ขนาดพิกเซล, ท่าปีก) ได้ภาพที่เก็บไว้ใช้ซ้ำ
(function () {
  const Art = (window.Art = window.Art || {});
  const INK = '#2b1b4d';
  const PAL = {
    wib: { body: '#ffce3a', light: '#fff6c4', shade: '#f0981c', wing: '#fff3cf', cheek: '#ff8a5c', deep: '#6b3f8f' },
    wab: { body: '#4fc3ff', light: '#dcf8ff', shade: '#2478d6', wing: '#d9f2ff', cheek: '#ff9ec4', deep: '#2b4ba8' }
  };
  const PAD = 1.7; // พื้นที่รอบตัวเผื่อปีกและหนวด
  Art.PAD = PAD;
  Art.GLOW = { wib: '255,205,70', wab: '90,200,255' };

  function shape(c, fill, line) {
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (line) { c.strokeStyle = INK; c.lineWidth = line; c.stroke(); }
  }
  function oval(c, x, y, rx, ry, rot) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot || 0, 0, 7);
  }
  function box(c, x, y, w, h, r) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
  }
  function curve(c, pts, width, color) {
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    if (pts.length === 4) c.lineTo(pts[2], pts[3]);
    else if (pts.length === 6) c.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]);
    else c.bezierCurveTo(pts[2], pts[3], pts[4], pts[5], pts[6], pts[7]);
    c.strokeStyle = color || INK;
    c.lineWidth = width;
    c.stroke();
  }
  function wings(c, p, x, y, size, flap, square) {
    const lift = [-0.75, -0.35, 0.05][flap || 0];
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      c.translate(x, y);
      c.rotate(lift);
      c.globalAlpha = 0.86;
      if (square) box(c, 0, -size * 0.36, size * 1.25, size * 0.72, size * 0.3);
      else oval(c, size * 0.62, 0, size * 0.72, size * 0.42);
      shape(c, p.wing, 2.4);
      c.globalAlpha = 0.5;
      curve(c, [size * 0.15, 0, size * 0.95, 0], 1.6, p.shade);
      c.restore();
    }
  }

  // หน้า: อารมณ์ normal happy oops sleep blink
  function face(c, x, y, gap, r, mood, p) {
    for (const side of [-1, 1]) {
      const ex = x + side * gap;
      if (mood === 'happy') {
        curve(c, [ex - r * 0.8, y + r * 0.35, ex, y - r * 1.2, ex + r * 0.8, y + r * 0.35], 3.4);
      } else if (mood === 'sleep' || mood === 'blink') {
        curve(c, [ex - r * 0.8, y, ex, y + r * 0.9, ex + r * 0.8, y], 3.2);
      } else if (mood === 'oops') {
        curve(c, [ex - side * r * 0.1 + side * r * 0.7, y - r * 0.7, ex - side * r * 0.6, y], 3.2);
        curve(c, [ex - side * r * 0.6, y, ex + side * r * 0.6, y + r * 0.7], 3.2);
      } else {
        oval(c, ex, y, r * 0.86, r * 1.08);
        shape(c, INK);
        oval(c, ex - r * 0.22, y - r * 0.4, r * 0.36, r * 0.4);
        shape(c, '#fff');
        oval(c, ex + r * 0.3, y + r * 0.42, r * 0.17, r * 0.17);
        shape(c, '#fff');
      }
      c.globalAlpha = 0.75;
      oval(c, ex + side * r * 0.9, y + r * 1.3, r * 0.5, r * 0.32);
      shape(c, p.cheek);
      c.globalAlpha = 1;
    }
    const my = y + r * 1.15;
    if (mood === 'happy') {
      c.beginPath();
      c.moveTo(x - r * 0.62, my - 1);
      c.quadraticCurveTo(x, my + r * 1.7, x + r * 0.62, my - 1);
      c.closePath();
      shape(c, '#c8385a', 2.2);
    } else if (mood === 'oops') {
      oval(c, x + 1.5, my + r * 0.52, r * 0.3, r * 0.42);
      shape(c, '#ff7f9c', 1.8);
      curve(c, [x - r * 0.6, my + 1, x, my + r * 0.4, x + r * 0.6, my + 1], 2.6);
    } else if (mood === 'sleep') {
      oval(c, x, my + 2, r * 0.2, r * 0.24);
      shape(c, INK);
    } else {
      curve(c, [x - r * 0.42, my, x, my + r * 0.6, x + r * 0.42, my], 2.6);
    }
  }
  function lampFill(c, p, x, y, r) {
    const g = c.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, '#fffef0');
    g.addColorStop(0.45, p.light);
    g.addColorStop(1, p.body);
    return g;
  }

  // แบบ ก ก้อนแสง: ตัวเดียวกลม ๆ วิบเป็นหยดแสงปลายแหลมชี้จุดคลิก วับเป็นปุ่มแป้นพิมพ์
  function styleA(c, who, mood, flap) {
    const p = PAL[who];
    if (who === 'wib') {
      wings(c, p, 26, -6, 26, flap);
      oval(c, -8, 40, 7, 5); shape(c, p.shade, 2.6);
      oval(c, 15, 40, 7, 5); shape(c, p.shade, 2.6);
      c.beginPath();
      c.moveTo(-44, -44);
      c.bezierCurveTo(-30, -35, 5, -37, 22, -27);
      c.arc(4, 4, 36, -Math.PI / 3, Math.PI * 5 / 6);
      c.bezierCurveTo(-37, 5, -35, -30, -44, -44);
      c.closePath();
      shape(c, lampFill(c, p, 6, 30, 52), 3.6);
      c.globalAlpha = 0.8;
      curve(c, [-24, -26, -12, -29, 2, -27], 4, '#fffbe0');
      c.globalAlpha = 1;
      face(c, 5, 1, 14, 8.6, mood, p);
      return;
    }
    wings(c, p, 30, -4, 26, flap, true);
    oval(c, -14, 42, 7, 5); shape(c, p.shade, 2.6);
    oval(c, 14, 42, 7, 5); shape(c, p.shade, 2.6);
    for (const s of [-1, 1]) {
      curve(c, [s * 13, -32, s * 15, -46], 3.4);
      box(c, s * 15 - 5, -54, 10, 10, 3); shape(c, p.light, 2.6);
    }
    box(c, -38, -30, 76, 70, 20); shape(c, p.shade, 3.6);
    box(c, -31, -33, 62, 60, 17); shape(c, lampFill(c, p, 0, 22, 54), 2.4);
    c.globalAlpha = 0.8;
    curve(c, [-17, -27, 6, -27], 4, '#f4fdff');
    c.globalAlpha = 1;
    face(c, 0, -5, 14, 8.6, mood, p);
  }

  // แบบ ข แมลงนิทาน: หัวใส่ฮู้ด มีหนวด ก้นใหญ่เป็นโคมลายปล้อง
  function styleB(c, who, mood, flap) {
    const p = PAL[who], wib = who === 'wib';
    wings(c, p, 14, 6, 32, flap, !wib);
    c.save();
    if (wib) oval(c, 0, 27, 22, 24); else box(c, -21, 4, 42, 46, 12);
    shape(c, lampFill(c, p, 0, 34, 28), 3.4);
    c.clip();
    c.globalAlpha = 0.75;
    for (const y of [19, 31, 42]) curve(c, [-26, y, 0, y + 7, 26, y], 2.8, p.shade);
    c.restore();
    for (const s of [-1, 1]) {
      if (wib) {
        curve(c, [s * 9, -38, s * 12, -58, s * 28, -56, s * 25, -45], 3.2, p.shade);
        oval(c, s * 24, -45, 4.4, 4.4); shape(c, p.light, 2);
      } else {
        curve(c, [s * 10, -38, s * 21, -52], 3.4, p.shade);
        box(c, s * 22 - 5, -59, 10, 10, 2.5); shape(c, p.light, 2);
      }
    }
    if (wib) oval(c, 0, -14, 30, 28); else box(c, -29, -41, 58, 54, 17);
    shape(c, p.deep, 3.4);
    if (wib) oval(c, 0, -9, 24, 20); else box(c, -23, -28, 46, 38, 13);
    shape(c, '#fff0d6', 2);
    face(c, 0, -12, 11, 7.6, mood, p);
  }

  // แบบ ค นักสำรวจ: มีแขนขาและของประจำตัว วิบสวมหมวกนักบิน วับสวมหูฟัง
  function styleC(c, who, mood, flap) {
    const p = PAL[who], wib = who === 'wib';
    wings(c, p, 12, 8, 28, flap, !wib);
    for (const s of [-1, 1]) {
      curve(c, [s * 8, 36, s * 9, 47], 7, INK);
      oval(c, s * 11, 48, 7, 4.5); shape(c, p.deep, 2.4);
    }
    curve(c, [-15, 20, -26, 24, -28, 33], 7.5, INK);
    curve(c, [-15, 20, -26, 24, -28, 33], 3.6, p.body);
    const raised = mood === 'happy' ? [15, 20, 30, 16, 33, 2] : [15, 20, 26, 24, 28, 33];
    curve(c, raised, 7.5, INK);
    curve(c, raised, 3.6, p.body);
    if (wib) oval(c, 0, 25, 18, 18); else box(c, -18, 8, 36, 34, 10);
    shape(c, lampFill(c, p, 0, 32, 22), 3.2);
    if (wib) oval(c, 0, -15, 32, 27); else box(c, -31, -41, 62, 52, 20);
    shape(c, '#ffeccb', 3.4);
    if (wib) {
      c.beginPath();
      c.moveTo(-34, -6);
      c.bezierCurveTo(-42, -58, 42, -58, 34, -6);
      c.quadraticCurveTo(29, 0, 25, -6);
      c.bezierCurveTo(25, -28, -25, -28, -25, -6);
      c.quadraticCurveTo(-29, 0, -34, -6);
      c.closePath();
      shape(c, '#a4562c', 3.2);
      curve(c, [-32, -27, 0, -37, 32, -27], 5, '#5e2d1c');
      for (const s of [-1, 1]) { oval(c, s * 11, -34, 9.5, 8); shape(c, '#bff0ff', 3); }
      curve(c, [-14, 11, 0, 18, 14, 11], 8, INK);
      curve(c, [-14, 11, 0, 18, 14, 11], 5, '#ff6b4a');
      curve(c, [13, 12, 27, 10, 34, 19], 7.5, INK);
      curve(c, [13, 12, 27, 10, 34, 19], 4.5, '#ff6b4a');
    } else {
      c.beginPath();
      c.moveTo(-31, -20);
      c.bezierCurveTo(-32, -46, -18, -44, 0, -44);
      c.bezierCurveTo(22, -46, 32, -42, 31, -20);
      c.lineTo(18, -29); c.lineTo(8, -21); c.lineTo(-4, -30); c.lineTo(-17, -21);
      c.closePath();
      shape(c, p.shade, 3);
      curve(c, [-33, -16, -34, -56, 34, -56, 33, -16], 7.5, INK);
      curve(c, [-33, -16, -34, -56, 34, -56, 33, -16], 3.8, '#eaf6ff');
      for (const s of [-1, 1]) { box(c, s * 34 - 6, -22, 12, 20, 5); shape(c, '#ff8f3d', 3); }
      curve(c, [-33, -3, -30, 9, -13, 6], 3, INK);
      oval(c, -12, 6, 4, 3); shape(c, '#ff8f3d', 2);
    }
    face(c, 0, -9, 12, 7.6, mood, p);
  }

  const STYLES = { a: styleA, b: styleB, c: styleC };
  const cache = {};
  Art.sprite = function (style, who, mood, size, flap) {
    const key = [style, who, mood, size, flap || 0].join();
    if (cache[key]) return cache[key];
    const cv = document.createElement('canvas');
    cv.width = cv.height = Math.ceil(size * PAD);
    const c = cv.getContext('2d');
    c.translate(cv.width / 2, cv.height / 2);
    c.scale(size / 100, size / 100);
    c.lineCap = c.lineJoin = 'round';
    STYLES[style](c, who, mood, flap || 0);
    return (cache[key] = cv);
  };

  // แสงเรือง: ไล่สีครั้งเดียว เก็บไว้ใช้ซ้ำ
  Art.glow = function (rgb) {
    const key = 'glow' + rgb;
    if (cache[key]) return cache[key];
    const cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    const c = cv.getContext('2d');
    const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    [[0, 1], [0.25, 0.62], [0.55, 0.22], [1, 0]].forEach(([at, a]) => g.addColorStop(at, `rgba(${rgb},${a})`));
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
    return (cache[key] = cv);
  };
})();
