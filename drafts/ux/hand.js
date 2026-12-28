// มือขวามองจากหลังมือ แบบเรียบเหมือนสัญลักษณ์มือที่คนคุ้นตา: ไม่มีเล็บ ไม่มีรอยย่น นิ้วชิดขนาน ฝ่ามือก้นมน
// หน่วย: ฝ่ามือกว้าง 84  นิ้ว = [โคน x, y, ยาว, เอียงองศา, ครึ่งความกว้าง]
window.Hand = (() => {
  const LINE = '#8e4a36', SKIN = '#ffd4b2', SHADE = '#f5b78f', GLOW = '#ffbe1e', R = Math.PI / 180, WEB = 9;
  // ฝ่ามือกับนิ้วโป้งเป็นเส้นเดียว ต่างกันแค่ท่าโป้ง: แนบเมาส์ / กางวางบนแป้น
  const heel = 'C-41 85 -29 86 -29 100L-29 120L29 120L29 100C29 86 42 76 42 52L42 8', top = 'L20 -6L-20 -6Z';
  const PALM = { near: `M-41.6 4L-41.6 22C-42 27 -46 27 -48 21C-51 11 -56 4 -64 7C-73 11 -72 24 -69 33C-64 48 -57 60 -48 74${heel}`, wide: `M-41.6 4L-41.6 20C-42 29 -48 30 -55 24C-63 17 -71 11 -78 16C-85 22 -81 32 -75 39C-66 50 -57 61 -49 74${heel}` };
  const POSE = { rest: { p: 'near', index: [-31, 8, 80, -5, 10.6], mid: [-10.3, 4, 88, 3, 10.8], ring: [10.8, 6, 80, 5, 10.5], pink: [31, 10, 60, 8, 10] },
    keys: { p: 'wide', index: [-31, 8, 78, -6, 10.6], mid: [-10.3, 4, 86, 0, 10.8], ring: [10.8, 6, 79, 6, 10.5], pink: [31, 10, 60, 13, 10] },
    point: { p: 'near', index: [-31, 8, 92, 0, 10.8], mid: [-9.6, 8, 25, 0, 10.8], ring: [11.4, 8, 24, 0, 10.6], pink: [31.6, 9, 22, 0, 10.3] } };
  const finger = ([x, y, L, a, r], n) => { const s = Math.sin(a * R), k = Math.cos(a * R), P = (u, w) => [x + k * u + s * w, y + s * u - k * w], t = L - r, w = L < 40 ? 7 : 13, make = (l, q) => { const p = new Path2D(); p.moveTo(...P(-r, l)); p.lineTo(...P(-r, t)); p.arc(...P(0, t), r, a * R + Math.PI, a * R + Math.PI * 2); p.lineTo(...P(r, q)); return p; };
    const right = new Path2D(); right.arc(...P(0, t), r, a * R - 1.1, a * R); right.lineTo(...P(r, WEB)); return { fill: make(-10, -10), edge: make(n === 'index' ? 2 : w, n === 'pink' ? (a > 4 ? 5 : 1) : w), right, tip: P(0, t) }; };
  const build = (o) => { const q = { ...POSE[o.pose], ...(o.set || {}) }, F = {}; for (const n of ['pink', 'ring', 'index', 'mid']) F[n] = finger(q[n], n); return { F, palm: new Path2D(PALM[q.p] + top), rim: new Path2D(PALM[q.p]) }; };
  const paint = (c, h, o) => { const names = Object.keys(h.F), ink = (p, w, col) => { c.lineWidth = w; c.strokeStyle = col; c.stroke(p); }; c.lineCap = c.lineJoin = 'round';
    for (const n of o.act || []) ink(h.F[n].edge, 13, GLOW); for (const n of names) ink(h.F[n].fill, 4, LINE); ink(h.palm, 4, LINE); c.fillStyle = SKIN; c.fill(h.palm);
    c.save(); c.clip(h.palm); c.lineWidth = 13; c.strokeStyle = SHADE; c.stroke(new Path2D('M42 -10L42 52C42 76 29 86 29 100L29 130')); c.restore();
    for (const n of names) { const f = h.F[n]; c.fillStyle = SKIN; c.fill(f.fill); c.save(); c.clip(f.fill); c.lineCap = 'butt'; ink(f.right, 9, SHADE); c.restore(); if (n === 'pink') { c.save(); c.clip(f.fill); c.lineCap = 'butt'; ink(new Path2D('M42 3L42 30'), 13, SHADE); c.restore(); } }
    ink(h.rim, 1.8, LINE); for (const n of names) ink(h.F[n].edge, 1.8, LINE);
    const box = (x, y, w, t, r, f) => { c.beginPath(); c.roundRect(x, y, w, t, r); c.fillStyle = f; c.fill(); c.lineWidth = 2.4; c.strokeStyle = LINE; c.stroke(); }; box(-33, 116, 66, 40, 4, o.cuff || '#e2603a'); box(-37, 104, 74, 17, 7.5, '#ffe9c4'); };
  // tip = นิ้วที่ให้ปลายแตะจุด x, y พอดี  flip = มือซ้าย  turn = เอียงทั้งมือ
  return (c, x, y, k, o) => { const h = build(o), t = o.tip ? h.F[o.tip].tip : [0, 0], S = 4, W = 210, H = 270, v = document.createElement('canvas'); v.width = W * S; v.height = H * S; const q = v.getContext('2d'); q.scale(S, S); q.translate(100, 110); paint(q, h, o);
    c.save(); c.translate(x, y); c.scale(o.flip ? -k : k, k); c.rotate((o.turn || 0) * R); c.translate(-t[0], -t[1]); c.shadowColor = 'rgba(60,16,50,.28)'; c.shadowBlur = 12; c.shadowOffsetY = 5; c.drawImage(v, -100, -110, W, H); c.restore(); };
})();
