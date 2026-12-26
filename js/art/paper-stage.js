// โรงละครกระดาษ 2.5D ในกล่องคอม 1280x720: ห้องลึกจริง พื้นเงาสะท้อน เงาทอดตามแสง ของเด้งตั้งขึ้นเมื่อโคมติด
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, D = Art.paperProps, W = 1280, H = 720, LIP = 628, PAN = 24;
  // โคม 5 ดวง pole = ตั้งพื้น ไม่มี = แขวน
  Art.PAPER_LAMPS = [
    { X: -236, Y: 196, z: 1.12, s: 118, side: 'right', pole: 1 }, { X: 262, Y: 200, z: 1.25, s: 104, side: 'left', pole: 1 }, { X: 0, Y: 398, z: 1.6,
      s: 96, side: 'left' },
    { X: -520, Y: 452, z: 1.32, s: 88, side: 'right' }, { X: 520, Y: 462, z: 1.32, s: 88, side: 'left' }
  ].map((l) => ({ ...l, ...V.at(l.X, l.Y, l.z) }));
  // ของที่เด้งขึ้นเมื่อโคมดวงที่ l ติด เรียงจากหลังมาหน้า
  const CARDS = [
    ['tree', -210, 1.95, 160, 260, 2], ['tree', 150, 1.98, 160, 260, 2], ['caps', 262, 1.78, 200, 210, 1], ['tree', -300, 1.7, 160, 260, 0],
    ['flowers', -196, 1.3, 160, 130, 2], ['car', 400, 1.1, 300, 130, 1], ['flowers', 90, 1.2, 160, 130, 2], ['flowers', -470, 1.06, 160, 130, 0]
  ];
  const BOX = [
    { n: 'house', X: -500, w: 260, z0: 1.42, z1: 1.9, h: 190, full: 300, l: 3, in: 1, roof: [[-370, 190, -500, 292]], col: ['#ff7f58', '#b23a3a'] },
    { n: 'tower', X: 520, w: 240, z0: 1.42, z1: 1.9, h: 330, full: 330, l: 4, in: -1, roof: [[400, 330, 640, 330]], col: ['#b79aff', '#7d5fe0'] }
  ];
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

  Art.paperStage = function () {
    const bake = (w, h, fn) => { const [v, d] = Q.canvas(w, h); fn(d); return v; };
    const sky = bake(560, 330, (c) => { c.fillStyle = D.grad(c, 0, 0, 0, 300, '#2a2f8e', '#a050b4', '#ff9a72'); c.fillRect(0, 0, 560, 330);
      const r = Q.rng(5); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,248,220,.8)'; V.disc(r() * 560, r() * 150, 0.8 + r() * 1.4)(c);
        c.fill(); } c.save(); c.shadowColor = '#ffe9a0'; c.shadowBlur = 40; c.fillStyle = '#fff0b4'; V.disc(150, 84, 36)(c); c.fill(); c.fill();
          c.restore(); });
    const town = V.card({ X: 0, z: 2.9, w: 1540, h: 360, d: 0.06, edge: '#3a2f80', y: 40 }, D.town), arch = V.card({ X: 0, z: 2.1, w: 1600, h: 570,
      d: 0.12, edge: '#ffd9a0', foot: 0.3, flat: 1 }, D.arch);
    const walls = [-760, 760].map((X) => V.side({ X, z0: 0.92, z1: 2.1, h: 566, len: 820 }, D.wall));
    const floor = V.ground({ w: 1640, Y: 0, z0: 0.98, z1: 2.1, len: 820 }, D.floor), roof = V.ground({ w: 1640, Y: 566, z0: 0.92, z1: 2.1, len: 820 }, D.roof);
    const cards = CARDS.map(([n, X, z, w, h, l]) => ({ ...V.card({ X, z, w, h, d: n === 'flowers' ? 0.014 : 0.045,
      edge: n === 'tree' ? '#1d5f48' : '#b98a5c' }, D[n]), l, X }));
    const boxes = BOX.map((b) => ({ ...b, front: V.card({ X: b.X, z: b.z0, w: b.w + 50, h: b.full }, D[b.n]), side: V.side({ X: b.X + (b.in * b.w) / 2,
      z0: b.z0, z1: b.z1, h: b.h, len: 230 }, D[b.n + 'Side']) }));
    const all = [...cards, ...boxes.map((b) => Object.assign(b, { z: b.z0 }))].sort((a, b) => b.z - a.z); all.forEach((p) => { p.p = 0; p.v = 0; });
    const lampArt = Art.PAPER_LAMPS.map((l) => [0, 1, 2].map((k) => V.cutout(150, 150, 75, 75, (d) => D.lamp(d, k === 1, k === 2), l.s / 96)));
    // ลำไฟสปอตไลต์จากเพดาน ส่องโคมดวงที่ต้องคลิก
    const beam = bake(320, 560, (d) => { d.filter = 'blur(7px)'; d.fillStyle = D.grad(d, 0, 0, 0, 540, 'rgba(255,232,180,.72)',
      'rgba(255,214,140,.24)'); V.poly([[142, 0], [178, 0], [268, 540], [52, 540]])(d); d.fill(); });
    const front = bake(W, H, (d) => { for (const s of [0, 1]) { d.save(); if (s) { d.translate(W, 0); d.scale(-1, 1);
      } d.shadowColor = 'rgba(6,0,30,.7)'; d.shadowBlur = 22; d.shadowOffsetX = s ? -8 : 8; d.drawImage(bake(118, 580, (q) => drape(q, 118, 562)), 50,
        66); d.restore(); } pit(d); frame(d); });
    const curtain = bake(330, 580, (q) => drape(q, 330, 560));
    const lite = glow(255, 246, 226, 0.92), halo = glow(255, 205, 100, 0.42), pool = glow(255, 196, 96, 0.55), [mul, m] = Q.canvas(W / 2, H / 2);
    const shaft = bake(560, 420, (d) => { d.filter = 'blur(9px)'; for (const [x, w, a] of [[60, 70, 0.34], [170, 46, 0.22], [256, 90, 0.3]]) {
      d.fillStyle = D.grad(d, 0, 0, 0, 400, `rgba(255,214,190,${a})`, 'rgba(190,160,255,0)'); V.poly([[x, 0], [x + w, 0], [x + w + 190, 400], [x + 70,
        400]])(d); d.fill(); } });
    const pane = (c, C) => { // แสงจากหน้าต่างตกบนพื้นเป็นรูปช่อง
      for (const X of [-190, 10]) {
        const q = (x, z) => { const o = V.at(x, 0, z, C); return [o.x, o.y]; };
        c.globalAlpha = 0.34; c.fillStyle = '#c79bff'; V.poly([q(X, 1.9), q(X + 180, 1.9), q(X + 290, 1.4), q(X + 110, 1.4)])(c); c.fill();
      }
    };
    const cx = (s) => (s.lite || s.still ? 0 : s.px * PAN);
    const pos = (i, s) => { // ตำแหน่งบนจอหลังกล้องเลื่อน
      const l = Art.PAPER_LAMPS[i]; return { x: l.x - cx(s) / l.z, y: l.y, s: l.s }; };
    const lamp = (c, i, on, k, s, dim) => { const l = pos(i, s), w = (150 * l.s * k) / 96; V.paste(c,
      lampArt[i][on ? 1 : i === s.next && s.spots && s.spots[0].a > 0.5 ? 2 : 0], l.x, l.y, w, w,
      on ? 0 : 8, dim); };
    const top = (c, b, C, p) => { // หลังคา วาดเป็นแผ่นเอียงลึกเข้าไป
      const [xa, ya, xb, yb] = b.roof[0], q = (X, Y, z) => { const o = V.at(X, Y * p, z, C); return [o.x, o.y]; }, a = q(xa, ya, b.z0), d = q(xb, yb, b.z1);
      c.fillStyle = D.grad(c, a[0], a[1], d[0], d[1] - 1, b.col[0], b.col[1]); V.poly([a, q(xb, yb, b.z0), d, q(xa, ya, b.z1)])(c); c.fill();
      c.strokeStyle = 'rgba(60,10,40,.22)'; c.lineWidth = 3; for (let i = 1; i < 5; i++) { const t = i / 5, X = xa + (xb - xa) * t,
        Y = ya + (yb - ya) * t, u = q(X, Y, b.z0), v = q(X, Y, b.z1); c.beginPath(); c.moveTo(...u); c.lineTo(...v); c.stroke(); }
    };
    const moving = () => all.some((p) => Math.abs(p.v) > 0.02 || (p.p > 0.01 && p.p < 0.985));
    return {
      lamps: Art.PAPER_LAMPS, line: '#6b2f3c', pos, lamp, guide: Art.paperGuide,
      // เครื่องช้า: กล้องหยุดนิ่ง ฉากวาดใหม่เฉพาะตอนไฟเปลี่ยน
      key: (s) => [s.power, s.day, s.open, moving() ? s.t : 0, Math.round(cx(s) * 3), s.next, s.bare, (s.spots || []).map((q) => [Math.round(q.x),
        Math.round(q.y), q.a.toFixed(2)]), s.lite || s.still ? 0 : Math.round(s.me.x / 24)].join(),
      base(c, s) {
        const C = cx(s), P = Art.PAPER_LAMPS, lit = (i) => s.power[i], up = all.filter((p) => { const goal = lit(p.l) > 0.05 ? 1 : 0;
          if (s.still || s.lite || !s.dt) { p.p = goal; p.v = 0; } else { const h = s.dt / 3; for (let k = 0; k < 3; k++) {
            p.v += ((goal - p.p) * 150 - p.v * 13) * h; p.p += p.v * h; }
            if (Math.abs(goal - p.p) < 0.004 && Math.abs(p.v) < 0.05) { p.p = goal; p.v = 0; } } return p.p > 0.015; });
        c.drawImage(sky, 360 - C / 4, 130); V.stand(c, town, C, 1); V.lay(c, roof, C); V.stand(c, arch, C, 1); walls.forEach((w) => V.wall(c, w, C, 1));
          V.lay(c, floor, C);
        // เงาสะท้อนบนพื้น: ผนัง ของ และโคม
        c.save(); c.beginPath(); c.moveTo(0, LIP + 4); c.lineTo(0, 620); c.lineTo(278 - C / 2, 427); c.lineTo(1002 - C / 2, 427); c.lineTo(W, 620);
          c.lineTo(W, LIP + 4); c.clip();
        c.globalAlpha = 0.8; V.stand(c, arch, C, -0.9, arch.refl); up.forEach((p) => { if (p.front) { V.wall(c, p.side, C, -p.p, p.side.refl);
          V.stand(c, p.front, C, -p.p, p.front.refl); } else V.stand(c, p, C, -p.p, p.refl); });
        c.globalCompositeOperation = 'screen'; P.forEach((l, i) => { const a = lit(i), q = V.at(l.X, 0, l.z, C); if (a < 0.01) return;
          c.globalAlpha = 0.85 * a; c.drawImage(pool, q.x - 210 / l.z, q.y - 62 / l.z, 420 / l.z, 124 / l.z); c.globalAlpha = a; c.drawImage(halo,
            q.x - 46 / l.z, q.y - 50, 92 / l.z, 250 / l.z); });
        c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
        // เงาทอด: หนีจากโคมที่ติดและใกล้ที่สุด
        up.forEach((p) => { const o = p.front || p; let best = null; P.forEach((l, i) => { const d = Math.hypot(l.X - p.X, (l.z - p.z) * 500);
          if (lit(i) > 0.3 && (!best || d < best.d)) best = { d, l }; }); const l = best ? best.l : P[2], kx = Math.max(-0.9, Math.min(0.9,
            (p.X - l.X) / 300)), ky = 0.3; c.globalAlpha = 0.62; V.cast(c, o, C, p.p, kx, ky); });
        c.globalAlpha = 1; c.restore();
        up.forEach((p) => { if (p.front) { V.wall(c, p.side, C, p.p); if (p.n === 'house') top(c, p, C, p.p); V.stand(c, p.front, C, p.p);
          if (p.n === 'tower') top(c, p, C, p.p); } else V.stand(c, p, C, p.p); });
        if (s.day < 1) {
          m.globalAlpha = 1; m.fillStyle = '#4c4696'; m.fillRect(0, 0, W / 2, H / 2); const spot = (x, y, a, b, k) => { m.globalAlpha = k;
            m.drawImage(lite, (x - a) / 2, (y - b) / 2, a, b); };
          spot(640 - C / 2, 285, 260, 175, 0.62); spot(640, 580, 330, 90, 0.45);
          P.forEach((l, i) => { const k = lit(i), q = V.at(l.X, 0, l.z, C); if (k < 0.01) return; spot(q.x, l.y, 260, 250, k); spot(q.x, q.y, 300, 110,
            k); up.forEach((p) => { if (p.l === i) spot(p.bx || p.front.bx, (p.by || p.front.by) - 80, 170, 170, k * 0.9); }); });
          (s.spots || []).forEach((q) => { const w = q.w || 1; spot(q.x, q.y, 150 * w, 150 * w, q.a); spot(q.x, q.f, 200 * w, 62 * w, 0.9 * q.a); });
          if (s.day > 0) { m.globalAlpha = s.day; m.fillStyle = '#fff8ee'; m.fillRect(0, 0, W / 2, H / 2); } c.globalCompositeOperation = 'multiply';
            c.drawImage(mul, 0, 0, W, H);
        }
        c.globalCompositeOperation = 'screen'; pane(c, C); c.globalAlpha = 0.9; c.drawImage(shaft, 430 - C / 1.8, 150); (s.spots || []).forEach((q) => {
          const w = (q.w || 1) * 320; c.globalAlpha = q.a; c.drawImage(beam, q.x - w / 2, 60, w, q.f - 40); }); c.globalAlpha = 1;
          c.globalCompositeOperation = 'source-over';
        if (!s.bare) P.forEach((l, i) => { // โคมวาดทับความมืด จึงเห็นชัดเสมอ
          const q = pos(i, s), b = V.at(l.X, 0, l.z, C), k = lit(i), h = l.s * 1.9; if (l.pole) {
            const lx = c.createLinearGradient(q.x - 6, 0, q.x + 7, 0); lx.addColorStop(0, '#f0b878'); lx.addColorStop(0.45, '#b5703a');
              lx.addColorStop(1, '#5d3228');
            V.piece(c, V.disc(b.x, b.y, 36, 10), D.grad(c, 0, b.y - 10, 0, b.y + 10, '#d99a5c', '#7b4a34'), 7); c.fillStyle = lx; c.fillRect(q.x - 5,
              q.y + 40, 10, b.y - q.y - 42);
          } else Q.line(c, [[q.x, 60], [q.x, q.y - 40]], 3, '#d9a878');
          if (k > 0.01) { c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.8 * k; c.drawImage(halo, q.x - h, q.y - h, h * 2, h * 2);
            c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
          lamp(c, i, k > 0.4, 1, s, k > 0.4 || i === s.next ? 0 : 0.3);
        });
        if (s.open < 1) for (const e of [0, 1]) { c.save(); if (e) { c.translate(W, 0); c.scale(-1, 1); } c.drawImage(curtain, 50, 66,
          118 + 480 * (1 - s.open), 580); c.restore(); }
        c.drawImage(front, 0, 0); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 13; i++) { c.globalAlpha = 0.7; c.drawImage(halo,
          71 + i * 89, LIP - 20, 70, 70); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 13; i++) {
            c.fillStyle = '#fff6c8'; V.disc(106 + i * 89, LIP + 15, 7)(c); c.fill(); }
      }
    };
  };
})();
