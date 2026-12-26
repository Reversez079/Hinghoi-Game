// เครื่องมือแนวกระดาษ: วาดชิ้นงานแล้วตัดเป็นแผ่น มีขอบขาว เนื้อกระดาษ และเงาตกกระทบ
(function () {
  const Art = (window.Art = window.Art || {});
  const Q = (Art.paper = { INK: '#211a2e' });
  Q.canvas = (w, h) => {
    const cv = document.createElement('canvas');
    cv.width = Math.ceil(w); cv.height = Math.ceil(h);
    const c = cv.getContext('2d');
    c.lineCap = c.lineJoin = 'round';
    return [cv, c];
  };
  Q.rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  Q.done = (c, f, w, l) => { if (f) { c.fillStyle = f; c.fill(); } if (w !== 0) { c.strokeStyle = l || Q.INK; c.lineWidth = w || 4; c.stroke(); } };
  Q.poly = (c, p, f, w, l) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); Q.done(c, f, w, l); };
  Q.oval = (c, x, y, a, b, f, w, r) => { c.beginPath(); c.ellipse(x, y, a, b === undefined ? a : b, r || 0, 0, 7); Q.done(c, f, w); };
  Q.rect = (c, x, y, w, h, r, f, lw, l) => { c.beginPath(); c.roundRect(x, y, w, h, r); Q.done(c, f, lw, l); };
  Q.line = (c, p, w, l) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = l || Q.INK;
    c.lineWidth = w || 4; c.stroke(); };
  Q.curve = (c, p, w, l) => {
    c.beginPath(); c.moveTo(p[0], p[1]); if (p.length === 6) c.quadraticCurveTo(p[2], p[3], p[4], p[5]); else c.bezierCurveTo(p[2], p[3], p[4], p[5],
      p[6], p[7]);
    c.strokeStyle = l || Q.INK; c.lineWidth = w || 4; c.stroke();
  };
  // เนื้อกระดาษ: เส้นใยสั้น ๆ และจุด ทำครั้งเดียว
  let fibre = null;
  function grain() {
    if (fibre) return fibre;
    const [cv, c] = Q.canvas(256, 256), r = Q.rng(8);
    for (let i = 0; i < 900; i++) {
      const x = r() * 256, y = r() * 256, a = r() * 6.3, l = 2 + r() * 7;
      Q.line(c, [[x, y], [x + Math.cos(a) * l, y + Math.sin(a) * l]], 0.8, r() > 0.5 ? 'rgba(255,255,255,.2)' : 'rgba(60,30,50,.11)');
    }
    return (fibre = cv);
  }
  Q.texture = (c, w, h) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop';
    c.fillStyle = c.createPattern(grain(), 'repeat'); c.fillRect(0, 0, w, h); c.restore(); };
  const tint = Q.tint = (src, col) => { const [v, d] = Q.canvas(src.width, src.height); d.drawImage(src, 0, 0);
    d.globalCompositeOperation = 'source-in'; d.fillStyle = col; d.fillRect(0, 0, v.width, v.height); return v; };
  // ตัดกระดาษ: fn วาดชิ้นงานโดยมีจุด 0,0 อยู่ที่ (ox, oy) คืนภาพพร้อมขอบขาวหนา b และแผ่นเงา
  Q.cut = (w, h, ox, oy, fn, b, k, edge) => {
    const z = k || 1, [art, a] = Q.canvas(w * z, h * z);
    a.scale(z, z); a.translate(ox, oy); fn(a); Q.texture(a, art.width, art.height);
    const [cv, c] = Q.canvas(w * z, h * z), white = tint(art, edge || '#fffdf6'), n = b ? 20 : 0;
    for (let i = 0; i < n; i++) c.drawImage(white, Math.cos((i / n) * 6.2832) * b * z, Math.sin((i / n) * 6.2832) * b * z);
    c.drawImage(art, 0, 0);
    return { img: cv, shade: tint(cv, '#140c26'), ox, oy, w, h };
  };
  // วางแผ่นกระดาษ: เงาห่างออกไป d
  Q.place = (c, s, x, y, d, alpha) => {
    if (d) { c.globalAlpha = alpha === undefined ? 0.32 : alpha; c.drawImage(s.shade, x - s.ox + d, y - s.oy + d * 0.7, s.w, s.h); c.globalAlpha = 1; }
    c.drawImage(s.img, x - s.ox, y - s.oy, s.w, s.h);
  };
  // ขอบกระดาษฉีก
  Q.torn = (c, pts, color, seed, base) => {
    const r = Q.rng(seed), edge = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.ceil((x1 - x0) / 9);
      for (let k = 0; k < n; k++) { const t = k / n, e = t * t * (3 - 2 * t); edge.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * e + (r() - 0.5) * 5]); }
    }
    edge.push(pts[pts.length - 1]);
    const L = edge[0][0], R = edge[edge.length - 1][0];
    Q.poly(c, [...edge, [R, base], [L, base]], '#fffaf0', 0);
    Q.poly(c, [...edge.map(([x, y]) => [x, y + 6 + r() * 4]), [R, base], [L, base]], color, 0);
  };
})();
