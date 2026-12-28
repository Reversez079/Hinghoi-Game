// มือขวามองจากด้านบน วาดจากโครงกระดูกมือจริง  หน่วย: ฝ่ามือกว้าง 80  จุด 0,0 คือข้อโคนนิ้วกลาง  ปลายนิ้วชี้ขึ้น
// นิ้ว = [โคน x, y, ยาว, เอียง, งอต่อข้อ (องศา), รัศมีโคน]  โป้ง = จุดข้อต่อ 4 จุด [x, y, รัศมี]
window.Hand = (() => {
  const S = 4, W = 190, H = 230, OX = 92, OY = 98, R = Math.PI / 180, mix = (a, b, t) => a + (b - a) * t, step = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
  const cap = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) - mix(a[2], b[2], t); };
  const POSE = {
    rest: { index: [-27, 4, 63, -11, 3, 10.2], mid: [-5, -2, 68, 3, 1, 10.4], ring: [16, 3, 58, 12, -2, 9.8], pink: [34, 14, 44, 17, -4, 8.7], thumb: [[-24, 62, 15], [-46, 36, 11.6], [-58, 12, 10.4], [-60, -7, 8.8]] },
    keys: { index: [-27, 4, 54, -9, 2, 10.2], mid: [-5, -2, 60, 0, 0, 10.4], ring: [16, 3, 54, 7, -1, 9.8], pink: [34, 14, 46, 16, -3, 8.7], thumb: [[-24, 62, 15], [-47, 38, 11.6], [-62, 19, 10.4], [-72, 4, 8.8]] },
    point: { index: [-27, 4, 78, -2, 0.5, 10.2], mid: [-5, -2, 27, 0, 0, 11.2], ring: [16, 3, 24, 3, 0, 10.6], pink: [34, 13, 18, 6, 0, 9.4], thumb: [[-24, 62, 15], [-45, 36, 11.6], [-51, 12, 10.4], [-44, -6, 9]] } };
  const chain = ([x, y, len, ang, bend, r]) => { const P = [[x, y, r]], L = len - r * 0.82; let a = ang * R; [[0.48, 0.99], [0.29, 0.92], [0.23, 0.82]].forEach(([f, q], i) => { if (i) a += bend * R; x += Math.sin(a) * L * f; y -= Math.cos(a) * L * f; P.push([x, y, r * q]); }); P.a = a; return P; };
  const bake = (o) => { const pose = POSE[o.pose], F = {}; for (const n of ['index', 'mid', 'ring', 'pink']) F[n] = chain((o.set && o.set[n]) || pose[n]);
    const th = (o.set && o.set.thumb) || pose.thumb; F.thumb = th.map((p) => p.slice()); F.thumb.a = Math.atan2(th[3][0] - th[2][0], th[2][1] - th[3][1]);
    const names = Object.keys(F), wrist = [0, 92], palmSeg = [[[-25, 9, 14.5], [-13, 84, 14]], [[-5, 5, 14.5], [-2, 84, 14]], [[15, 9, 14], [6, 84, 14]], [[31, 19, 13.5], [14, 84, 14]], [[-25, 9, 14.5], [31, 19, 13.5]], [[-3, 40, 26], [0, 60, 22]], [[0, 80, 26], [0, 140, 27]]];
    const palmD = (x, y) => { let d = 1e9; for (const [a, b] of palmSeg) d = smin(d, cap(x, y, a, b), 6); return d; };
    const fin = (n, x, y) => { const P = F[n]; let d = 1e9; for (let i = 0; i < 3; i++) d = Math.min(d, cap(x, y, P[i], P[i + 1])); return d; };
    // ระยะถึงขอบมือ คิดทีละนิ้วเพื่อให้เห็นรอยแยกระหว่างนิ้ว
    const at = (x, y) => { const p = palmD(x, y); let d = p, who = '', two = 1e9; for (const n of names) { const f = fin(n, x, y), m = smin(p, f, n === 'thumb' ? 16 : 7); if (f < two) { if (f < at.f1) { two = at.f1; at.f1 = f; who = n; } else two = f; } if (m < d) d = m; } at.p = p; at.two = two; at.who = who; const one = at.f1; at.f1 = 1e9; at.one = one; return d; }; at.f1 = 1e9;
    const v = document.createElement('canvas'); v.width = W * S; v.height = H * S; const c = v.getContext('2d'), im = c.createImageData(W * S, H * S), D = im.data, act = o.act || [], LINE = [150, 78, 58], A = [255, 226, 203], B = [247, 190, 157], C = [222, 142, 112];
    for (let j = 0; j < H * S; j++) for (let i = 0; i < W * S; i++) { const x = i / S - OX, y = j / S - OY, d = at(x, y), k = (j * W * S + i) * 4, one = at.one, two = at.two, p = at.p, who = at.who; if (d > 9) continue;
      if (d > 1.9) { let g = 0; for (const n of act) { const f = fin(n, x, y); g = Math.max(g, 1 - step(5.4, 6.4, f)); } if (g && p > 5) { D[k] = 255; D[k + 1] = 190; D[k + 2] = 30; D[k + 3] = 255 * g * (d < 2.3 ? 1 : 1); } if (d > 2.2) continue; }
      // แสงจากซ้ายบน: ดูว่าขยับไปทางขวาล่างแล้วใกล้ขอบแค่ไหน
      const wf = who ? step(-3, 11, p) : 0, fx = wf ? [fin(who, x + 3.6, y + 2.6), fin(who, x - 3.2, y - 3)] : [0, 0], whole = (u, w) => { let q = palmD(u, w); for (const n of names) q = smin(q, fin(n, u, w), n === 'thumb' ? 16 : 12); return q; };
      const dark = mix(step(-9, 1, whole(x + 3.6, y + 2.6)), step(-7, 1, fx[0]), wf), lit = mix(step(-8, 0, whole(x - 3.2, y - 3)), step(-6, 0, fx[1]), wf) * (1 - dark);
      let col = [0, 1, 2].map((q) => mix(mix(B[q], C[q], dark * 0.75), A[q], lit * 0.6 + 0.25 * (1 - dark)));
      const gap = p > 1.5 && two < 2.2 ? 1 - step(0.5, 1.5, (two - one) / 2) : 0, edge = step(0.1, 0.6, d), ln = Math.max(edge, gap * step(1.5, 5, p)); col = col.map((q, e) => mix(q, LINE[e], ln));
      const al = 1 - step(1.7, 2.2, d), g0 = D[k + 3] / 255; D[k] = mix(g0 ? 255 : col[0], col[0], al); D[k + 1] = mix(g0 ? 190 : col[1], col[1], al); D[k + 2] = mix(g0 ? 30 : col[2], col[2], al); D[k + 3] = 255 * Math.max(al, g0); }
    c.putImageData(im, 0, 0); c.scale(S, S); c.translate(OX, OY); c.lineCap = c.lineJoin = 'round';
    for (const n of names) { const P = F[n], curl = o.pose === 'point' && n !== 'index' && n !== 'thumb', t = P[3], r = t[2]; if (!curl) { // เล็บ และรอยข้อนิ้ว
        c.save(); c.translate(t[0], t[1]); c.rotate(P.a); if (n === 'thumb') c.scale(0.86, 1); c.beginPath(); c.moveTo(-r * 0.56, r * 0.62); c.bezierCurveTo(-r * 0.66, -r * 0.2, -r * 0.6, -r * 0.78, 0, -r * 0.8); c.bezierCurveTo(r * 0.6, -r * 0.78, r * 0.66, -r * 0.2, r * 0.56, r * 0.62); c.quadraticCurveTo(0, r * 1.02, -r * 0.56, r * 0.62);
        c.fillStyle = '#ffeae2'; c.fill(); c.lineWidth = 0.9; c.strokeStyle = 'rgba(196,112,92,.75)'; c.stroke(); c.restore(); }
      const joint = (a, b, q, w) => { const e = Math.atan2(b[0] - a[0], a[1] - b[1]); c.save(); c.translate(b[0], b[1]); c.rotate(e); c.lineWidth = 0.9; c.strokeStyle = 'rgba(172,92,68,.5)'; for (const z of q) { c.beginPath(); c.moveTo(-w, z); c.quadraticCurveTo(0, z - 1.4, w, z); c.stroke(); } c.restore(); };
      if (curl) continue; joint(P[0], P[1], n === 'thumb' ? [] : [-1.8, 1.4], P[1][2] * 0.42); joint(P[1], P[2], [0], P[2][2] * 0.36); }
    c.save(); c.translate(wrist[0], wrist[1]); c.lineWidth = 2; c.strokeStyle = '#7f3a2e'; c.fillStyle = o.cuff || '#e2603a'; c.beginPath(); c.moveTo(-34, 12); c.lineTo(-39, 60); c.lineTo(39, 60); c.lineTo(34, 12); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ffe9c4'; c.beginPath(); c.roundRect(-37, 0, 74, 16, 7); c.fill(); c.stroke(); c.restore();
    return { v, F }; };
  const memo = {};
  // tip = นิ้วที่ให้ปลายแตะจุด x, y พอดี  flip = มือซ้าย  turn = เอียงทั้งมือ
  const draw = (c, x, y, k, o) => { const key = JSON.stringify(o), h = memo[key] || (memo[key] = bake(o)), t = o.tip ? h.F[o.tip][3] : [0, 0]; c.save(); c.translate(x, y); c.scale(o.flip ? -k : k, k); c.rotate((o.turn || 0) * R); c.translate(-t[0], -t[1]); c.shadowColor = 'rgba(60,16,50,.32)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.drawImage(h.v, -OX, -OY, W, H); c.restore(); };
  return draw;
})();
