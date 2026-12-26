// เครื่องมือวาดแนวอบอุ่น: เส้นบางสีน้ำตาลขาดเป็นช่วง มุมมน สีไล่นิด ๆ มุมเฉียงจากด้านบน
(function () {
  const Art = (window.Art = window.Art || {});
  const K = (Art.cozy = { L: '#5e3b36' });
  K.canvas = (w, h) => {
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const c = cv.getContext('2d');
    c.lineCap = c.lineJoin = 'round';
    return [cv, c];
  };
  K.rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  K.P = (a, b, z) => [a - b, (a + b) / 2 - (z || 0)];
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  K.mix = (p, q, t) => {
    const a = hex(p), b = hex(q);
    return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  const lite = (h, t) => K.mix(h, '#fff3d6', t), dark = (h, t) => K.mix(h, '#6b3a4a', t);
  K.lite = lite; K.dark = dark;
  K.grad = (c, x0, y0, x1, y1, p, q) => {
    const g = c.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, p); g.addColorStop(1, q);
    return g;
  };
  let n = 0;
  // เติมสีแล้วเดินเส้นที่ขาดเป็นช่วง ๆ เหมือนวาดมือ
  K.ink = (c, fill, w, line) => {
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (w === 0) return;
    c.setLineDash([58, 3.5, 90, 0, 37, 4, 71, 0]); c.lineDashOffset = (n = (n + 53) % 260);
    c.strokeStyle = line || K.L; c.lineWidth = w || 2.2; c.stroke(); c.setLineDash([]);
  };
  K.path = (c, pts, r) => {
    const m = pts.length;
    c.beginPath();
    const s = pts[0], e = pts[m - 1];
    c.moveTo((s[0] + e[0]) / 2, (s[1] + e[1]) / 2);
    for (let i = 0; i < m; i++) {
      const o = pts[(i + m - 1) % m], p = pts[i], q = pts[(i + 1) % m];
      const u = Math.hypot(o[0] - p[0], o[1] - p[1]), v = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const cos = ((o[0] - p[0]) * (q[0] - p[0]) + (o[1] - p[1]) * (q[1] - p[1])) / (u * v || 1);
      const tan = Math.tan(Math.acos(Math.max(-1, Math.min(1, cos))) / 2); // กันมุมแหลมยื่นเกินด้าน
      c.arcTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.min(r === undefined ? 2.5 : r, 0.45 * Math.min(u, v) * tan));
    }
    c.closePath();
  };
  K.poly = (c, pts, fill, w, r, line) => { K.path(c, pts, r); K.ink(c, fill, w, line); };
  K.line = (c, pts, w, color) => {
    c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
    c.strokeStyle = color || K.L; c.lineWidth = w || 2; c.stroke();
  };
  K.curve = (c, p, w, color) => {
    c.beginPath(); c.moveTo(p[0], p[1]);
    if (p.length === 6) c.quadraticCurveTo(p[2], p[3], p[4], p[5]); else c.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]);
    c.strokeStyle = color || K.L; c.lineWidth = w || 2; c.stroke();
  };
  K.oval = (c, x, y, rx, ry, fill, w, rot) => { c.beginPath(); c.ellipse(x, y, rx, ry === undefined ? rx : ry, rot || 0, 0, Math.PI * 2); K.ink(c, fill, w); };
  K.rect = (c, x, y, w, h, r, fill, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); K.ink(c, fill, lw); };
  // กล่องไม้: สีเดียว คำนวณด้านบน ซ้าย ขวา ให้เอง
  K.box = (c, a, b, z, da, db, dz, col, o) => {
    const P = K.P, A = a + da, B = b + db, Z = z + dz, w = o && o.w !== undefined ? o.w : 2.2, r = o && o.r;
    const l0 = P(a, B, Z), l1 = P(A, B, Z), l2 = P(A, B, z), l3 = P(a, B, z), r1 = P(A, b, Z), r2 = P(A, b, z);
    K.poly(c, [l0, l1, l2, l3], K.grad(c, 0, l0[1], 0, l2[1], col, dark(col, 0.12)), w, r);
    K.poly(c, [r1, l1, l2, r2], K.grad(c, 0, r1[1], 0, l2[1], dark(col, 0.2), dark(col, 0.34)), w, r);
    K.poly(c, [P(a, b, Z), r1, l1, l0], (o && o.top) || lite(col, 0.3), w, r);
    if (dz > 8 && w) { c.globalAlpha = 0.55; K.line(c, [[l0[0] + 5, l0[1] + 5.5], [l1[0] - 3, l1[1] + 1.5]], 1.6, lite(col, 0.75)); c.globalAlpha = 1; }
  };
  K.cyl = (c, x, y, rx, h, col, top, o) => {
    const ry = rx / 2, t = (o && o.t) || rx, ty = t / 2;
    c.beginPath(); c.moveTo(x - t, y - h); c.lineTo(x - rx, y); c.ellipse(x, y, rx, ry, 0, Math.PI, 0, true); c.lineTo(x + t, y - h); c.closePath();
    K.ink(c, K.grad(c, x - rx, 0, x + rx, 0, lite(col, 0.22), dark(col, 0.28)), 2.2);
    K.oval(c, x, y - h, t, ty, top || lite(col, 0.35), 2);
  };
  const face = (m) => (c, a, b, z, fn) => {
    const p = K.P(a, b, z);
    c.save(); c.transform(m[0], m[1], m[2], m[3], p[0], p[1]); fn(c); c.restore();
  };
  K.onA = face([1, 0.5, 0, 1]);   // ผนังขวาหลัง และหน้ากล่องด้านซ้าย
  K.onB = face([1, -0.5, 0, 1]);  // ผนังซ้ายหลัง และหน้ากล่องด้านขวา
  K.onTop = face([1, 0.5, -1, 0.5]);
  K.shade = (c, x, y, rx, ry) => { c.fillStyle = 'rgba(98,48,52,.2)'; c.beginPath(); c.ellipse(x, y, rx, ry || rx / 2, 0, 0, 7); c.fill(); };
  // ใบไม้หนึ่งใบ
  K.leaf = (c, x, y, len, rot, col, w) => {
    c.save(); c.translate(x, y); c.rotate(rot);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -len * 0.36, len, 0); c.quadraticCurveTo(len * 0.5, len * 0.36, 0, 0);
    K.ink(c, K.grad(c, 0, 0, len, 0, dark(col, 0.18), lite(col, 0.16)), w === undefined ? 1.7 : w); K.line(c, [[len * 0.15, 0], [len * 0.75, 0]], 1,
      dark(col, 0.35)); c.restore();
  };
})();
