// เครื่องมือวาดแนวเส้นหมึก สีเรียบ มุมเฉียงจากด้านบน (2 ต่อ 1)
// จุดในโลก: a ไปทางขวาล่าง, b ไปทางซ้ายล่าง, z ขึ้นบน หน่วยเป็นพิกเซล
(function () {
  const Art = (window.Art = window.Art || {});
  const INK = '#2a1a4a';
  const I = (Art.ink = { INK });

  I.canvas = function (w, h) {
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const c = cv.getContext('2d');
    c.lineCap = c.lineJoin = 'round';
    return [cv, c];
  };
  I.rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  I.P = (a, b, z) => [a - b, (a + b) / 2 - (z || 0)];
  // ปิดรูปที่สร้างไว้: เติมสีแล้วตัดเส้น w=0 คือไม่ตัดเส้น
  I.done = function (c, fill, w, line) {
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (w !== 0) { c.strokeStyle = line || INK; c.lineWidth = w || 3; c.stroke(); }
  };
  I.poly = function (c, pts, fill, w, line) {
    c.beginPath();
    pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
    c.closePath();
    I.done(c, fill, w, line);
  };
  I.line = function (c, pts, w, color) {
    c.beginPath();
    pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
    c.strokeStyle = color || INK; c.lineWidth = w; c.stroke();
  };
  I.curve = function (c, p, w, color) {
    c.beginPath(); c.moveTo(p[0], p[1]);
    if (p.length === 6) c.quadraticCurveTo(p[2], p[3], p[4], p[5]);
    else c.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]);
    c.strokeStyle = color || INK; c.lineWidth = w; c.stroke();
  };
  I.oval = function (c, x, y, rx, ry, fill, w, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry === undefined ? rx : ry, rot || 0, 0, 7); I.done(c, fill, w);
  };
  I.rect = function (c, x, y, w, h, r, fill, lw) {
    c.beginPath(); c.roundRect(x, y, w, h, r); I.done(c, fill, lw);
  };
  // กล่อง: cols = [บน, หน้าซ้าย, หน้าขวา]
  I.box = function (c, a, b, z, da, db, dz, cols, w) {
    const P = I.P, A = a + da, B = b + db, Z = z + dz;
    I.poly(c, [P(a, B, Z), P(A, B, Z), P(A, B, z), P(a, B, z)], cols[1], w);
    I.poly(c, [P(A, b, Z), P(A, B, Z), P(A, B, z), P(A, b, z)], cols[2], w);
    I.poly(c, [P(a, b, Z), P(A, b, Z), P(A, B, Z), P(a, B, Z)], cols[0], w);
  };
  // ทรงกระบอก rx คือครึ่งกว้างบนจอ
  I.cyl = function (c, x, y, rx, h, top, side, shade, w) {
    const ry = rx / 2;
    const body = () => {
      c.beginPath(); c.moveTo(x - rx, y - h); c.lineTo(x - rx, y);
      c.ellipse(x, y, rx, ry, 0, Math.PI, 0, true); c.lineTo(x + rx, y - h); c.closePath();
    };
    body(); I.done(c, side, 0);
    c.save(); body(); c.clip(); c.fillStyle = shade; c.fillRect(x + rx * 0.3, y - h - ry, rx, h + ry * 3); c.restore();
    body(); I.done(c, null, w);
    I.oval(c, x, y - h, rx, ry, top, w);
  };
  // วาดบนผิวกล่อง: fn ได้พิกัด 2 มิติบนผิวนั้น (u ไปขวา v ลงล่าง)
  const face = (m) => (c, a, b, z, fn) => {
    const p = I.P(a, b, z);
    c.save(); c.transform(m[0], m[1], m[2], m[3], p[0], p[1]); fn(c); c.restore();
  };
  I.onLeft = face([1, 0.5, 0, 1]);
  I.onRight = face([1, -0.5, 0, 1]);
  I.onTop = face([1, 0.5, -1, 0.5]);
  I.shadow = (c, x, y, rx) => I.oval(c, x, y, rx, rx / 2, 'rgba(42,26,74,.2)', 0);
})();
