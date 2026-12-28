// มือวาดเองสำหรับการ์ดของใหม่  หน่วยเดียวกับเมาส์ (ตัวเมาส์กว้าง 80 สูง 116 จุดกลาง 0,0)
window.Hand = (() => {
  const LINE = '#9c5540', S = 4;
  // นิ้วเรียว: โคน ปลาย โค้งออกข้าง ครึ่งความกว้างที่โคนและปลาย
  const shape = ([b, t, k, w0, w1]) => { const dx = t[0] - b[0], dy = t[1] - b[1], d = Math.hypot(dx, dy), m = [(b[0] + t[0]) / 2 - (dy / d) * k, (b[1] + t[1]) / 2 + (dx / d) * k], L = [], R = [], N = 18; let a = 0;
    for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u, x = v * v * b[0] + 2 * u * v * m[0] + u * u * t[0], y = v * v * b[1] + 2 * u * v * m[1] + u * u * t[1], gx = 2 * v * (m[0] - b[0]) + 2 * u * (t[0] - m[0]), gy = 2 * v * (m[1] - b[1]) + 2 * u * (t[1] - m[1]);
      const g = Math.hypot(gx, gy), r = w0 + (w1 - w0) * u + 0.7 * Math.exp(-(((u - 0.52) / 0.1) ** 2)); a = Math.atan2(gy, gx); L.push([x + (gy / g) * r, y - (gx / g) * r]); R.push([x - (gy / g) * r, y + (gx / g) * r]); }
    const run = (from) => { const p = new Path2D(); L.slice(from).forEach((q, i) => (i ? p.lineTo(...q) : p.moveTo(...q))); p.arc(t[0], t[1], w1, a - Math.PI / 2, a + Math.PI / 2); R.slice(from).reverse().forEach((q) => p.lineTo(...q)); return p; };
    return { all: run(0), edge: run(Math.round(N * 0.42)), right: R, a, t, w: w1, mid: [m[0] * 0.5 + (b[0] + t[0]) * 0.25, m[1] * 0.5 + (b[1] + t[1]) * 0.25] }; };
  const blob = (P) => { const p = new Path2D(), h = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = P.length; p.moveTo(...h(P[n - 1], P[0])); P.forEach((q, i) => p.quadraticCurveTo(...q, ...h(q, P[(i + 1) % n]))); p.closePath(); return p; };
  const PALM = [[-36, 74], [-30, 40], [-20, 20], [2, 10], [22, 13], [38, 28], [45, 52], [38, 82], [28, 98], [26, 124], [-18, 124], [-20, 100]];
  // นิ้ว: วางบนเมาส์ / ชี้นิ้วเดียว / วางเรียงบนแป้น
  const POSE = { rest: { thumb: [[-24, 76], [-49, 18], -9, 11, 7.6], pink: [[33, 44], [57, 12], -4, 9, 6.6], ring: [[25, 32], [43, -16], -4, 9.8, 7.4], mid: [[9, 26], [19, -38], -3, 10.4, 7.8], index: [[-11, 28], [-19, -36], 2, 10.4, 7.8] },
    point: { thumb: [[-20, 74], [-33, 34], -7, 11, 8], pink: [[33, 50], [36, 32], 0, 9, 8.4], ring: [[23, 44], [25, 22], 0, 9.6, 9], mid: [[8, 40], [9, 15], 0, 10, 9.4], index: [[-13, 34], [-14, -38], 1, 10.6, 8] },
    keys: { thumb: [[-22, 74], [-52, 30], -9, 11, 8], pink: [[34, 44], [60, 2], -4, 9, 7], ring: [[24, 32], [35, -20], -3, 9.8, 7.6], mid: [[7, 26], [9, -25], -1, 10.4, 8], index: [[-13, 28], [-18, -18], 2, 10.4, 8] } };
  // o: pose, act = นิ้วที่ใช้, flip = มือซ้าย, move = เลื่อนปลายนิ้ว, cuff = สีแขนเสื้อ
  return (c, x, y, k, o) => { const set = { ...POSE[o.pose] }, v = document.createElement('canvas'), W = 200, H = 210; v.width = W * S; v.height = H * S; const q = v.getContext('2d'); q.scale(S, S); q.translate(100, 66); q.lineJoin = q.lineCap = 'round';
    for (const n in o.move || {}) set[n] = [set[n][0], o.move[n], ...set[n].slice(2)];
    const F = {}, names = Object.keys(set), palm = blob(PALM), curl = (n) => o.pose === 'point' && n !== 'index' && n !== 'thumb', skin = q.createLinearGradient(-40, -40, 40, 110); skin.addColorStop(0, '#ffe3cc'); skin.addColorStop(0.55, '#fbcfae'); skin.addColorStop(1, '#eeb08b'); names.forEach((n) => { F[n] = shape(set[n]); });
    const ink = (p, w, col) => { q.lineWidth = w; q.strokeStyle = col; q.stroke(p); }; (o.act || []).forEach((n) => ink(F[n].edge, 13, '#ffc62e')); [...names.map((n) => F[n].all), palm].forEach((p) => ink(p, 5, LINE)); q.fillStyle = skin; q.fill(F.thumb.all); q.fill(palm);
    for (const n of names) { const f = F[n]; if (n !== 'thumb') { q.fillStyle = skin; q.fill(f.all); } q.save(); q.clip(f.all); q.lineWidth = 7; q.strokeStyle = 'rgba(214,122,88,.28)'; q.beginPath(); f.right.forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))); q.stroke(); q.restore();
      ink(f.edge, 2.4, LINE); q.save(); q.translate(...f.t); q.rotate(f.a + Math.PI / 2);
      if (!curl(n)) { q.beginPath(); q.roundRect(-f.w * 0.56, -f.w * 0.62, f.w * 1.12, f.w * 1.3, f.w * 0.52); q.fillStyle = '#fff1e8'; q.fill(); q.lineWidth = 1.1; q.strokeStyle = '#e39f86'; q.stroke(); q.beginPath(); q.ellipse(-f.w * 0.16, -f.w * 0.1, 1.1, 2.6, 0, 0, 7); q.fillStyle = '#fff'; q.fill(); } q.restore();
      if (!curl(n) && n !== 'thumb') { q.save(); q.translate(...f.mid); q.rotate(f.a + Math.PI / 2); q.lineWidth = 1.3; q.strokeStyle = 'rgba(170,88,62,.55)'; for (const e of [-1.6, 1.8]) { q.beginPath(); q.moveTo(-4, e); q.quadraticCurveTo(0, e - 1.6, 4, e); q.stroke(); } q.restore(); } }
    const cuff = new Path2D(); cuff.roundRect(-30, 104, 68, 50, 9); ink(cuff, 5, '#7a3030'); q.fillStyle = o.cuff || '#e2603a'; q.fill(cuff); const trim = new Path2D(); trim.roundRect(-34, 98, 76, 17, 8); ink(trim, 4.4, '#7a3030'); q.fillStyle = '#ffe9c4'; q.fill(trim);
    c.save(); c.translate(x, y); c.scale(o.flip ? -k : k, k); c.rotate(o.turn || 0); c.shadowColor = 'rgba(60,16,50,.38)'; c.shadowBlur = 16; c.shadowOffsetY = 7; c.drawImage(v, -100, -66, W, H); c.restore(); };
})();
