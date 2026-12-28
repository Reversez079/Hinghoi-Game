// ฉากของทุกด่าน: กล่องโรงละคร ม่าน และเวทีเดียวกัน เปลี่ยนแค่ฟ้า ฉากหลัง ผนัง และพื้นตามข้อมูลใน js/art/sets/
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, W = 1280, H = 720, LIP = 628, g = D.grad, P = V.piece, B = V.box2,
    O = V.disc, Y = V.poly;
  const glow = (r, g, b, mid) => {
    const [v, d] = Q.canvas(256, 256), q = d.createRadialGradient(128, 128, 0, 128, 128, 128);
    [[0, 1], [0.4, mid], [0.72, mid * 0.35], [1, 0]].forEach(([s, a]) => q.addColorStop(s, `rgba(${r},${g},${b},${a})`)); d.fillStyle = q; d.fillRect(0,
      0, 256, 256); return v;
  };
  function drape(c, w, h) { // ม่านพับนุ่ม แสงเข้มสลับ
    const n = 6, k = w / n; for (let i = 0; i < n; i++) { const g = c.createLinearGradient(i * k, 0, (i + 1) * k, 0); [[0, '#0a4650'], [0.35,
      '#27a3a3'], [0.5, '#4cc7c0'], [0.7, '#1b8088'], [1, '#0a4650']].forEach(([s, a]) => g.addColorStop(s, a)); c.fillStyle = g; c.beginPath();
        c.rect(i * k, 0, k + 1, h); c.ellipse(i * k + k / 2, h, k / 2, 9, 0, 0, 7); c.fill(); }
    const q = c.createLinearGradient(0, 0, 0, h); [[0, 'rgba(8,4,40,.75)'], [0.2, 'rgba(8,4,40,.15)'], [0.75, 'rgba(8,4,40,0)'], [1,
      'rgba(8,4,40,.45)']].forEach(([s, a]) => q.addColorStop(s, a)); c.globalCompositeOperation = 'source-atop'; c.fillStyle = q; c.fillRect(0, 0, w, h + 12);
  }
  function frame(c) { // กล่องลูกฟูก มีความหนาและเงาด้านใน
    const kraft = c.createLinearGradient(0, 0, 0, H); kraft.addColorStop(0, '#e0b078'); kraft.addColorStop(1, '#a8713f');
    c.save(); c.shadowColor = 'rgba(8,2,30,.7)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.beginPath(); c.rect(-40, -40, W + 80, H + 140);
      c.roundRect(58, 66, W - 116, 760, 14); c.fillStyle = kraft; c.fill('evenodd'); c.restore();
    c.save(); c.beginPath(); c.rect(0, 0, W, H + 140); c.roundRect(58, 66, W - 116, 760, 14); c.clip('evenodd'); c.fillStyle = 'rgba(110,60,24,.16)';
      for (let x = 0; x < W; x += 14) c.fillRect(x, 0, 5, 64); for (let y = 66; y < H; y += 14) c.fillRect(0, y, W, 5); c.restore();
    c.strokeStyle = '#7b4a28'; c.lineWidth = 7; c.beginPath(); c.roundRect(58, 66, W - 116, 760, 14); c.stroke();
      c.strokeStyle = 'rgba(255,232,190,.7)'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(53, 61, W - 106, 770, 18); c.stroke();
    for (let i = 0; i < 12; i++) { const x = 60 + i * 96.7; V.piece(c, (d) => { d.beginPath(); d.moveTo(x, 62); d.lineTo(x + 96.7, 62);
      d.lineTo(x + 96.7, 82); d.quadraticCurveTo(x + 48, 122, x, 82); d.closePath(); }, D.grad(c, 0, 62, 0, 108, i % 2 ? '#e0593f' : '#e8d2a8',
        i % 2 ? '#ff9468' : '#fff6e0'), 12); }
  }
  function pit(c) { // ขอบเวที ไฟเวที และผู้ชมด้านหลังย้อนแสง
    c.fillStyle = D.grad(c, 0, LIP, 0, LIP + 34, '#d99a5c', '#8a5430'); c.fillRect(0, LIP, W, 34); c.fillStyle = 'rgba(255,240,200,.8)'; c.fillRect(0,
      LIP, W, 3); c.fillStyle = D.grad(c, 0, LIP + 34, 0, H, '#1a1040', '#0d0826'); c.fillRect(0, LIP + 34, W, H);
    for (let i = 0; i < 13; i++) { const x = 100 + i * 90, k = i % 3, y = 716; c.save(); c.shadowColor = 'rgba(255,190,110,.75)'; c.shadowBlur = 5;
      c.shadowOffsetY = -2.5; c.fillStyle = '#2b2152'; c.beginPath(); if (k === 0) c.roundRect(x - 34, y - 52, 68, 70, 14); else c.ellipse(x, y, 36, 44,
        0, 0, 7); c.fill(); if (k === 1) for (const s of [-1, 1]) { Q.curve(c, [x + s * 9, y - 40, x + s * 10, y - 60, x + s * 22, y - 60], 5,
          '#2b2152'); V.disc(x + s * 23, y - 59, 6)(c); c.fill(); } if (k === 2) for (const s of [-1, 1]) { V.disc(x + s * 26, y - 36, 13)(c); c.fill();
            } c.restore(); }
  }
  Art.stageParts = { glow, drape, frame, pit };
  const bake = (w, h, fn) => { const [v, d] = Q.canvas(w, h); fn(d); return v; };

  // พื้นแต่ละแบบ
  const FLOOR = {
    tile: (c, w, L, [a, b]) => { const k = w / 14; for (let i = 0; i < 14; i++) for (let j = 0; j < L / k; j++) { c.fillStyle = (i + j) % 2 ? a : b;
      c.fillRect(i * k, j * k, k, k); } },
    plank: (c, w, L, [a, b]) => { const n = 18, k = w / n; for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? a : b; c.fillRect(i * k, 0, k, L);
      c.fillStyle = 'rgba(60,20,40,.35)'; c.fillRect(i * k, 0, 4, L); c.fillRect(i * k, ((i * 137) % 400) + 100, k, 4); } },
    grass: (c, w, L, [a, b]) => { c.fillStyle = a; c.fillRect(0, 0, w, L); const r = Q.rng(7); for (let i = 0; i < 60; i++) { c.fillStyle = b;
      c.globalAlpha = 0.5; O(r() * w, r() * L, 60 + r() * 90, 16 + r() * 26)(c); c.fill(); } c.globalAlpha = 1; for (let i = 0; i < 900; i++) {
        const x = r() * w, y = r() * L; Q.line(c, [[x, y], [x + 5, y - 20 - r() * 16]], 5, r() > 0.5 ? b : 'rgba(210,250,170,.35)'); } },
    sand: (c, w, L, [a, b]) => { c.fillStyle = a; c.fillRect(0, 0, w, L); const r = Q.rng(5); for (let i = 0; i < 26; i++) { const y = (i * L) / 26;
      c.strokeStyle = b; c.lineWidth = 7; c.beginPath(); for (let x = 0; x <= w; x += 40) c.lineTo(x, y + Math.sin(x / 90 + i * 1.7) * 12); c.stroke();
        } for (let i = 0; i < 200; i++) { c.fillStyle = 'rgba(255,255,255,.35)'; O(r() * w, r() * L, 4)(c); c.fill(); } },
    water: (c, w, L, [a, b]) => { c.fillStyle = a; c.fillRect(0, 0, w, L); for (let i = 0; i < 16; i++) { const y = (i * L) / 16; c.fillStyle = b;
      c.beginPath(); c.moveTo(0, y + 30); for (let x = 0; x < w; x += 82) c.quadraticCurveTo(x + 41, y - 22 + (i % 2) * 10, x + 82, y + 30); c.lineTo(w,
        y + 40); c.lineTo(0, y + 40); c.fill(); } },
    stone: (c, w, L, [a, b]) => { c.fillStyle = b; c.fillRect(0, 0, w, L); const r = Q.rng(11); for (let j = 0; j < 9; j++) for (let i = 0; i < 12;
      i++) { c.fillStyle = a; c.globalAlpha = 0.7 + r() * 0.3; B(i * (w / 12) + 6 + (j % 2) * 50 - 50, (j * L) / 9 + 5, w / 12 - 12, L / 9 - 10, 20)(c);
        c.fill(); } c.globalAlpha = 1; }
  };
  const shine = { tile: 0.8, plank: 0.45, water: 0.8, stone: 0.3, sand: 0.12, grass: 0.1 };

  // แผ่นผนังหลังเต็มความกว้าง hole = ช่องหน้าต่างรูปจอ [x, y, w, h]
  const flat = (t) => (c) => {
    const h = t.hole, body = () => { c.beginPath(); c.rect(-800, -570, 1600, 570); if (h) c.roundRect(h[0], h[1], h[2], h[3], 50); };
    body(); c.fillStyle = g(c, 0, -570, 0, 0, t.wall[0], t.wall[1], t.wall[0]); c.fill('evenodd'); c.save(); body(); c.clip('evenodd');
    if (t.brick) for (let j = 0; j < 15; j++) for (let i = 0; i < 17; i++) {
      c.fillStyle = (i * 7 + j * 5) % 4 ? 'rgba(255,240,210,.12)' : 'rgba(60,10,50,.18)'; B(-800 + i * 100 + (j % 2) * 50 - 50, -570 + j * 38, 94, 32,
        5)(c); c.fill(); }
    else for (let i = 0; i < 20; i++) { c.fillStyle = i % 2 ? 'rgba(255,240,210,.14)' : 'rgba(70,10,60,.1)'; c.fillRect(-800 + i * 80, -570, 80, 570); }
    if (h) { c.strokeStyle = t.trim || '#ffcf7a'; c.lineWidth = 17; c.beginPath(); c.roundRect(h[0] - 12, h[1] - 12, h[2] + 24, h[3] + 24, 60);
      c.stroke(); c.strokeStyle = '#fff0c4'; c.lineWidth = 5; c.beginPath(); c.roundRect(h[0] - 17, h[1] - 17, h[2] + 34, h[3] + 34, 64); c.stroke(); }
    c.fillStyle = g(c, 0, -54, 0, 0, '#a8583c', '#743726'); c.fillRect(-800, -54, 1600, 54); c.restore();
  };
  const sideWall = (t) => (c, L, h) => { c.fillStyle = g(c, 0, 0, L, 0, t.wall[1], t.wall[0]); c.fillRect(0, -h, L, h); for (let i = 0; i < L / 90;
    i++) { c.fillStyle = i % 2 ? 'rgba(255,240,210,.12)' : 'rgba(50,10,60,.16)'; c.fillRect(i * 90, -h, 90, h); } c.fillStyle = g(c, 0, -66, 0, 0,
      '#a8683c', '#6b3f2c'); c.fillRect(0, -66, L, 66); c.fillStyle = t.trim || '#ffcf7a'; c.fillRect(0, -72, L, 7); };

  let common = null;
  const parts = () => common || (common = {
    front: bake(W, H, (d) => { for (const s of [0, 1]) { d.save(); if (s) { d.translate(W, 0); d.scale(-1, 1); } d.shadowColor = 'rgba(6,0,30,.7)';
      d.shadowBlur = 22; d.shadowOffsetX = s ? -8 : 8; d.drawImage(bake(118, 580, (q) => drape(q, 118, 562)), 50, 66); d.restore(); } pit(d); frame(d); }),
    lite: glow(255, 246, 226, 0.92), halo: glow(255, 205, 100, 0.42), beam: bake(320, 560, (d) => { d.filter = 'blur(7px)'; d.fillStyle = g(d, 0, 0, 0,
      540, 'rgba(255,232,180,.72)', 'rgba(255,214,140,.24)'); Y([[142, 0], [178, 0], [268, 540], [52, 540]])(d); d.fill(); }), mul: Q.canvas(W / 2, H / 2)
  });
  // t: { sky, stars, moon, back: [[fn, X, z, w, h, y]], wall, hole, brick, trim, floor: [ชนิด, [สี, สี]], night }
  // หรือส่งฟังก์ชันวาดเอง: face (ผนังหลัง) side (ผนังข้าง) ground (พื้น) ceil (เพดาน) gloss (เงาพื้น)
  // คืน img = ภาพกล้องตรงกลาง และ draw(c, cx) = วาดใหม่ตามกล้อง
  Art.set = (t) => {
    const K = parts(), sky = V.lazy({}, ['far'], () => { const [far, s] = Q.canvas(W, H);
    s.fillStyle = g(s, 0, 90, 0, 430, ...t.sky); s.fillRect(0, 0, W, H); const r = Q.rng(t.seed || 5);
    for (let i = 0; i < (t.stars || 0); i++) { s.fillStyle = 'rgba(255,248,220,.85)'; O(170 + r() * 940, 80 + r() * 210, 0.9 + r() * 1.6)(s); s.fill(); }
    if (t.moon) { const [x, y, q, k] = t.moon; s.save(); s.shadowColor = k || '#ffe9a0'; s.shadowBlur = 44; s.fillStyle = k || '#fff0b4'; O(x, y, q)(s);
      s.fill(); s.fill(); s.restore(); } return { far }; });
    const floor = V.ground({ w: 1640, Y: 0, z0: 0.98, z1: 2.1, len: 820 }, t.ground || ((f, w, L) => { FLOOR[t.floor[0]](f, w, L, t.floor[1]);
      f.fillStyle = g(f, 0, 0, 0, L, 'rgba(40,10,70,0)', 'rgba(40,10,70,.3)'); f.fillRect(0, 0, w, L); }));
    const back = (t.back || []).map(([fn, X, z, w, h, y]) => V.card({ X, z, w, h, y: y || 0, d: 0.05, edge: '#7a5a8a', foot: 0.3 }, fn));
    let room = null; if (t.wall || t.face) {
      const ceil = V.ground({ w: 1640, Y: 566, z0: 0.92, z1: 2.1, len: 820 }, t.ceil || ((f, w, L) => { f.fillStyle = t.roof || '#2a2070';
        f.fillRect(0, 0, w, L); for (let i = 0; i < 8; i++) { f.fillStyle = 'rgba(255,220,160,.12)'; f.fillRect(0, i * 110, w, 26); } }));
      const wall = V.card({ X: 0, z: 2.1, w: 1600, h: 570, d: 0.12, edge: '#ffd9a0', foot: 0.3, flat: 1 }, t.face || flat(t));
      room = { ceil, wall, sides: [-760, 760].map((X) => V.side({ X, z0: 0.92, z1: 2.1, h: 566, len: 820 }, t.side || sideWall(t))) };
    }
    const sh = t.gloss || shine[t.floor[0]], refl = room ? [room.wall] : [];
    const draw = (d, C) => { d.drawImage(sky.far, 0, 0); back.forEach((q) => V.stand(d, q, C, 1)); if (room) { V.lay(d, room.ceil, C);
      V.stand(d, room.wall, C, 1); room.sides.forEach((q) => V.wall(d, q, C, 1)); } V.lay(d, floor, C);
    if (sh > 0.3) { d.save(); d.beginPath(); d.rect(0, 427, W, 300); d.clip(); d.globalAlpha = sh; [...refl, ...back].forEach((q) => V.stand(d, q, C,
      -0.9, q.refl)); d.restore(); } };
    if (sh > 0.3) [...refl, ...back].forEach((q) => V.todo.push(() => q.refl));
    return V.lazy({ draw, shine: sh, night: t.night || '#4c4696', parts: K }, ['img'], () => { const [img, c] = Q.canvas(W, H); draw(c, 0); return { img }; });
  };
})();
