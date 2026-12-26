// โรงละครกระดาษที่ทำจากกล่องคอม 1280x720: จุดโคมแล้วฉากพับตั้งขึ้นเหมือนหนังสือป๊อปอัป
(function () {
  const Art = window.Art, Q = Art.paper, W = 1280, H = 720, FLOOR = 452, LIP = 622;
  // โคม: จุดกลาง ขนาด ฉากที่ผูกไว้ (go) แขวน (up) หรือตั้งพื้น (y ที่ฐาน)
  Art.PAPER_LAMPS = [
    { x: 236, y: 470, s: 96, base: 574 }, { x: 1010, y: 494, s: 82, base: 596 }, { x: 640, y: 214, s: 66, up: 1 },
    { x: 452, y: 252, s: 54, up: 1 }, { x: 846, y: 262, s: 44, up: 1 }, { x: 640, y: 520, s: 38, base: 566 }
  ];
  const GREEN = ['#7cc25b', '#4f9c4a'], KRAFT = '#d5a469';
  const side = (c, x, y, w, h, d, col) => Q.poly(c, [[x + w, y], [x + w + d, y - d * 0.45], [x + w + d, y + h - d * 0.45], [x + w, y + h]], col, 4);
  const DRAW = {
    house(c) { // บ้านชิป
      for (let i = 0; i < 6; i++) Q.rect(c, -74 + i * 27, -10, 12, 14, 1, '#f3d27a', 3);
      side(c, -84, -118, 160, 110, 34, '#157a63'); Q.rect(c, -84, -118, 160, 110, 2, '#23a283', 4.5); Q.poly(c, [[-96, -116], [-60, -166], [92, -166],
        [124, -134], [88, -116]], '#e2493b', 4.5); Q.poly(c, [[88, -116], [92, -166], [124, -134]], '#a92f2b', 4);
      for (let i = 0; i < 5; i++) Q.line(c, [[-62 + i * 30, -119], [-44 + i * 27, -164]], 2.6, '#a92f2b');
      Q.rect(c, -22, -64, 38, 56, [18, 18, 0, 0], '#ffc928', 4); Q.oval(c, 8, -34, 3, 3, Q.INK, 0);
      for (const x of [-68, 32]) { Q.rect(c, x, -92, 32, 32, 1, '#fff1a0', 4); Q.line(c, [[x + 16, -92], [x + 16, -60]], 3); Q.line(c, [[x, -76],
        [x + 32, -76]], 3); }
      Q.rect(c, -26, -106, 48, 28, 2, '#fffdf6', 3.4); c.fillStyle = Q.INK; c.font = '700 20px Mali'; c.textAlign = 'center'; c.fillText('CPU', -2, -85);
    },
    screen(c) { // จอหน้ายิ้ม
      Q.poly(c, [[-40, 0], [40, 0], [26, -20], [-26, -20]], '#b9bfe0', 4.5); Q.rect(c, -12, -44, 24, 28, 0, '#8f97c6', 4); side(c, -104, -178, 196, 136,
        20, '#4b3a9a'); Q.rect(c, -104, -178, 196, 136, 6, '#7a5fe0', 4.8);
      Q.rect(c, -90, -164, 168, 108, 3, '#a6f0dc', 4); for (const x of [-38, 26]) Q.curve(c, [x - 12, -110, x, -134, x + 12, -110], 5.5); Q.poly(c,
        [[-20, -98], [8, -98], [-6, -78]], '#e2493b', 4); for (const x of [-62, 50]) Q.oval(c, x, -98, 9, 9, '#ff9aa8', 0);
    },
    fan(c) { // กังหันพัดลมเคส
      Q.poly(c, [[-15, 0], [15, 0], [7, -92], [-7, -92]], KRAFT, 4.5); Q.line(c, [[-11, -28], [9, -60]], 3); Q.line(c, [[11, -28], [-9, -60]], 3);
        side(c, -56, -176, 112, 112, 16, '#a92f2b'); Q.rect(c, -56, -176, 112, 112, 5, '#ff7d55', 4.8); Q.oval(c, 0, -120, 47, 47, '#fffdf6', 4);
      for (let i = 0; i < 6; i++) { c.save(); c.translate(0, -120); c.rotate(i * 1.047); Q.poly(c, [[3, -5], [16, -42], [34, -27]],
        i % 2 ? '#3fa9f0' : '#ffc928', 3); c.restore(); } Q.oval(c, 0, -120, 9, 9, '#e2493b', 3.4);
    },
    tree(c) { // ต้นไม้กระดาษซ้อนชั้น
      Q.rect(c, -9, -44, 18, 44, 1, '#a8683c', 4.5);
      for (const [y, w, k] of [[-34, 54, 1], [-74, 45, 0], [-112, 34, 1]]) { const p = [[-w, y]]; for (let i = 0; i < 5; i++) {
        const x = -w + (i * w * 2) / 5; p.push([x + w * 0.2, y + 12], [x + w * 0.4, y]); } p.push([0, y - 62]); Q.poly(c, p, GREEN[k], 4.5); Q.poly(c,
          [[0, y - 56], [w - 10, y - 1], [0, y - 1]], 'rgba(20,50,40,.16)', 0); }
    },
    cap(c) { // หอตัวเก็บประจุ
      for (const [x, h, k, d] of [[-46, 128, '#ff7fa6', '#d44f7e'], [4, 170, '#3fa9f0', '#1f74c4'], [50, 106, '#ffb23e', '#e0821c']]) {
        Q.rect(c, x - 22, -h, 44, h, [8, 8, 0, 0], k, 4.5); Q.poly(c, [[x + 6, -h + 3], [x + 20, -h + 3], [x + 20, -2], [x + 6, -2]], d, 0); Q.line(c,
          [[x - 9, -h + 10], [x + 9, -h + 22]], 3.2); Q.line(c, [[x + 9, -h + 10], [x - 9, -h + 22]], 3.2); Q.rect(c, x - 22, -h + 32, 44, 12, 0,
            '#fffdf6', 3.4);
        for (let y = -h + 56; y < -20; y += 26) Q.rect(c, x - 9, y, 16, 14, 1, '#fff1a0', 3);
      }
    },
    car(c) { // รถเมาส์
      Q.curve(c, [58, -28, 88, -58, 82, -10, 116, -40], 6); for (const x of [-34, 32]) { Q.oval(c, x, -8, 14, 14, '#4a4160', 4.5); Q.oval(c, x, -8, 4.5,
        4.5, '#e8b33a', 2.4); }
      c.beginPath(); c.moveTo(-66, -14); c.quadraticCurveTo(-62, -64, 6, -64); c.quadraticCurveTo(60, -62, 64, -14); c.closePath(); Q.done(c, '#fffdf6',
        4.8); Q.poly(c, [[-52, -36], [-32, -54], [-10, -57], [-10, -34]], '#8fd4ff', 4); Q.poly(c, [[-2, -57], [22, -54], [36, -34], [-2, -34]],
          '#8fd4ff', 4); Q.oval(c, -56, -22, 5.5, 5.5, '#ffc928', 3); Q.rect(c, 40, -34, 14, 9, 2, '#e2493b', 3);
    },
    flower(c) { for (const [x, h, k] of [[-30, 44, '#ff7fa6'], [0, 62, '#ffc928'], [30, 40, '#b58bff']]) { Q.line(c, [[x, 0], [x, -h]], 5.5); Q.line(c,
      [[x, -2], [x, -h]], 2, '#7cc25b'); Q.poly(c, [[x, -8], [x + 17, -22], [x + 4, -24]], '#7cc25b', 3); for (let i = 0; i < 6; i++) Q.oval(c,
        x + Math.cos(i * 1.047) * 10, -h + Math.sin(i * 1.047) * 10, 7, 7, k, 3); Q.oval(c, x, -h, 7, 7, '#fffdf6', 3); } }
  };
  const SET = [['cap', 846, 474, 4, 0.95], ['screen', 640, 480, 2, 1], ['tree', 474, 484, 3, 0.95], ['tree', 398, 500, 3, 1.12], ['tree', 982, 488, 1,
    0.95], ['house', 352, 540, 0, 1.06], ['fan', 1064, 556, 1, 1.05],
    ['car', 770, 604, 5, 1.05], ['flower', 520, 600, 5, 1], ['flower', 902, 590, 1, 0.9], ['flower', 190, 600, 0, 0.9]];

  function lamp(on, i) { // โคมกระดาษพับ จุดกลาง 0,0 ในกรอบ 96
    const k = [['#ffd94a', '#f3a01f'], ['#ff8f7a', '#dd5143'], ['#ffd94a', '#f3a01f'], ['#8fe08a', '#4fae5a'], ['#ff9fc4', '#dc5f92'], ['#8fd4ff',
      '#3f95dc']][i], a = on ? k : ['#b7aecb', '#8d83a8'];
    return (c) => {
      if (Art.PAPER_LAMPS[i].up) {
        const p = []; for (let j = 0; j < 10; j++) { const q = j % 2 ? 23 : 46; p.push([Math.sin(j * 0.628) * q, 4 - Math.cos(j * 0.628) * q]); }
        Q.poly(c, p, a[0], 5); for (let j = 0; j < 5; j++) Q.poly(c, [[0, 4], p[j * 2], p[(j * 2 + 1) % 10]], a[1], 0); Q.poly(c, p, null, 5);
          if (on) Q.oval(c, 0, 4, 11, 11, '#fffbe0', 0);
      } else {
        Q.rect(c, -22, -50, 44, 11, 2, KRAFT, 4.5); Q.poly(c, [[-24, -40], [24, -40], [38, 26], [-38, 26]], a[0], 5); Q.poly(c, [[8, -38], [22, -38],
          [35, 24], [12, 24]], a[1], 0); Q.poly(c, [[-14, -26], [2, -26], [4, 12], [-20, 12]], on ? '#fffbe0' : '#d6cfe3', 0); Q.rect(c, -42, 24, 84,
            12, 2, KRAFT, 4.5);
      }
    };
  }
  function sky(c) {
    const g = c.createLinearGradient(0, 60, 0, FLOOR); g.addColorStop(0, '#2c2a7c'); g.addColorStop(0.55, '#8a4fb0'); g.addColorStop(1, '#ff9a7a');
      c.fillStyle = g; c.fillRect(-40, 0, W + 80, FLOOR + 20);
    for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.045)' : 'rgba(20,0,50,.05)'; c.fillRect(-40 + i * 152, 0, 152, FLOOR + 20); }
  }
  function floor(c) {
    Q.poly(c, [[150, FLOOR], [1130, FLOOR], [1290, LIP], [-10, LIP]], '#d99a5c', 4.5); const X = (t,
      y) => 640 + (t * 980 - 490) * (1 + ((y - FLOOR) / (LIP - FLOOR)) * 0.327);
    for (let i = 0; i < 14; i++) { Q.poly(c, [[X(i / 14, FLOOR), FLOOR + 2], [X((i + 1) / 14, FLOOR), FLOOR + 2], [X((i + 1) / 14, LIP), LIP - 2],
      [X(i / 14, LIP), LIP - 2]], ['#e3a968', '#d3924f', '#dc9d5c'][i % 3], 2.4, '#8a5430'); }
  }
  function frame(c) { // กรอบเวทีจากกล่องลูกฟูก
    const box = (x, y, w, h) => { Q.rect(c, x, y, w, h, 0, KRAFT, 4.5); };
    box(-10, 40, 66, 600); box(W - 56, 40, 66, 600); box(-10, -10, W + 20, 74);
    c.fillStyle = 'rgba(120,70,30,.16)'; for (let x = 0; x < W; x += 14) c.fillRect(x, -8, 5, 68); for (let y = 66; y < 636; y += 14) { c.fillRect(0, y,
      53, 5); c.fillRect(W - 53, y, 53, 5); }
    for (const [x, y, r] of [[56, 52, -0.7], [W - 56, 52, 0.7]]) { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = 'rgba(255,244,196,.86)';
      c.fillRect(-50, -15, 100, 30); c.restore(); }
    c.fillStyle = '#7a4a26'; c.textAlign = 'center'; for (const x of [27, W - 27]) { Q.line(c, [[x, 190], [x, 150]], 6, '#7a4a26'); Q.poly(c, [[x - 11,
      154], [x + 11, 154], [x, 134]], '#7a4a26', 0); Q.line(c, [[x - 14, 200], [x + 14, 200]], 6, '#7a4a26'); }
  }
  const pleat = (c, w, h) => { const n = 7; for (let i = 0; i < n; i++) { const x = (i * w) / n, k = w / n; Q.poly(c, [[x, 0], [x + k / 2, 0],
    [x + k / 2, h + 8], [x, h]], '#1f8f93', 2.6, '#0b4a54'); Q.poly(c, [[x + k / 2, 0], [x + k, 0], [x + k, h], [x + k / 2, h + 8]], '#14686f', 2.6,
      '#0b4a54'); } };
  function valance(c) { for (let i = 0; i < 12; i++) { const x = 46 + i * 99; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 99, 0); c.lineTo(x + 99, 34);
    c.quadraticCurveTo(x + 49, 82, x, 34); c.closePath(); Q.done(c, i % 2 ? '#ff7d55' : '#fff0d2', 4); Q.oval(c, x + 49, 34, 8, 8,
      i % 2 ? '#fff0d2' : '#ff7d55', 0); } }
  function crowd(k) { // ผู้ชมจากด้านหลัง
    return (c) => {
      if (k === 0) { Q.rect(c, -36, -52, 72, 70, 13, '#463a68', 4); Q.rect(c, -27, -58, 54, 50, 10, '#5a4c82', 3.4); } else if (k === 1) { Q.oval(c, 0,
        -10, 38, 38, '#463a68', 4); for (const s of [-1, 1]) { Q.curve(c, [s * 10, -44, s * 12, -66, s * 26, -66], 5); Q.oval(c, s * 27, -64, 6, 6,
          '#5a4c82', 3); } }
      else { Q.oval(c, 0, -8, 34, 42, '#463a68', 4); Q.line(c, [[0, -50], [0, -16]], 3.4); Q.rect(c, -6, -42, 12, 20, 6, '#6e5f9a', 3);
        for (const s of [-1, 1]) Q.oval(c, s * 27, -44, 13, 13, '#5a4c82', 4); }
    };
  }

  Art.paperStage = function () {
    const cut = (w, h, ox, oy, fn, b) => Q.cut(w, h, ox, oy, fn, b);
    const L = {
      sky: cut(W + 80, FLOOR + 20, 40, 0, sky, 0), floor: cut(W, H, 0, 0, floor, 0), frame: cut(W, H, 0, 0, frame, 0), val: cut(W, 100, 0, 6, valance, 3),
      far: cut(W + 80, H, 40, 0, (c) => { const r = Q.rng(6); let x = -30; while (x < W + 30) { const w = 46 + r() * 50, h = 60 + r() * 120; Q.rect(c,
        x, 400 - h, w, h + 60, r() > 0.5 ? [14, 14, 0, 0] : 2, ['#5b4bb0', '#6a58c0', '#4c3f9c'][Math.floor(r() * 3)], 0); for (let y = 414 - h;
          y < 390; y += 20) for (let q = x + 9; q < x + w - 14; q += 18) if (r() > 0.45) Q.rect(c, q, y, 9, 10, 1, '#ffd98a', 0); x += w + 5; } }, 4),
      hill: cut(W + 80, H, 40, 0, (c) => { Q.torn(c, [[-40, 380], [180, 330], [420, 392], [700, 344], [980, 396], [1330, 336]], '#4a9a86', 3, 480);
        Q.torn(c, [[-40, 420], [240, 398], [560, 430], [860, 396], [1330, 426]], '#6bbf72', 5, 480); }, 0),
      moon: cut(150, 150, 75, 75, (c) => { Q.oval(c, 0, 0, 52, 52, '#ffe27a', 4.5); Q.oval(c, -16, -14, 9, 9, '#f0c04a', 0); Q.oval(c, 20, 16, 12, 12,
        '#f0c04a', 0); for (const s of [-1, 1]) Q.curve(c, [s * 15 - 7, 0, s * 15, 7, s * 15 + 7, 0], 4); Q.curve(c, [-6, 17, 0, 23, 6, 17], 4); }, 5),
      cloud: cut(230, 110, 115, 60, (c) => { c.beginPath(); for (const [x, y, q] of [[-58, 6, 26], [-22, -12, 34], [24, -8, 32], [62, 8, 24]]) {
        c.moveTo(x + q, y); c.arc(x, y, q, 0, 7); } c.rect(-60, 4, 124, 28); Q.done(c, '#fff', 0); Q.curve(c, [-50, 12, -34, 0, -20, 12], 4, '#cfd6ee');
          Q.curve(c, [10, 10, 26, -4, 42, 10], 4, '#cfd6ee'); }, 3)
    };
    const drape = cut(330, 600, 0, 0, (c) => pleat(c, 320, 580), 0), crowds = [0, 1, 2].map((k) => Q.cut(100, 130, 50, 78, crowd(k), 2.5, 1, '#8573b5'));
    const props = SET.map(([n, x, y, l, s]) => ({ x, y, l, s, v: 0, p: l === 0 ? 1 : 0, sheet: Q.cut(280, 270, 130, 230, DRAW[n], 5, 1.1) }));
    props.forEach((p) => { p.back = Q.tint(p.sheet.img, '#c99a66'); });
    const lamps = Art.PAPER_LAMPS.map((l, i) => [false, true].map((on) => { const z = l.s / 96; return Q.cut(130, 130, 65, 65, lamp(on, i),
      5 / Math.sqrt(z), z); }));
    const glow = (r, g, b) => { const [v, d] = Q.canvas(256, 256), q = d.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, 1], [0.42, 0.92], [0.7,
      0.35], [1, 0]].forEach(([s, a]) => q.addColorStop(s, `rgba(${r},${g},${b},${a})`)); d.fillStyle = q; d.fillRect(0, 0, 256, 256); return v; };
    const lite = glow(255, 244, 222), halo = glow(255, 214, 110), [mul, m] = Q.canvas(W / 2, H / 2);
    // รวมชั้นที่ไม่ขยับไว้ล่วงหน้า เหลือวาดต่อเฟรมไม่กี่แผ่น
    const bake = (w, h, fn) => { const [v, d] = Q.canvas(w, h); fn(d); return v; };
    const back = bake(W + 80, 480, (d) => { d.drawImage(L.sky.img, 0, 0); Q.place(d, L.far, 40, 0, 9, 0.25); });
    const hills = bake(W + 80, 170, (d) => Q.place(d, L.hill, 40, -315, 9, 0.28));
    const boards = bake(W, 180, (d) => d.drawImage(L.floor.img, 0, -(FLOOR - 4)));
    const drapes = (c, open) => {
      for (const s of [0, 1]) {
        c.save(); if (s) { c.translate(W, 0); c.scale(-1, 1); }
        c.globalAlpha = 0.35; c.drawImage(drape.shade, 52, 34, 330 * open + 14, 594);
        c.globalAlpha = 1; c.drawImage(drape.img, 44, 30, 330 * open, 592); c.restore();
      }
    };
    const front = bake(W, H, (d) => { Q.place(d, L.val, 0, 50, 9, 0.35); d.drawImage(L.frame.img, 0, 0); });
    const ready = bake(W, H, (d) => { drapes(d, 0.36); d.drawImage(front, 0, 0); });
    const part = (c, img, x, y, w, h) => c.drawImage(img, x, y, w, h, x, y, w, h);
    const seat = (c, i, hop) => c.drawImage(crowds[(i * 5) % 3].img, 6 + i * 100 - ((i * 37) % 13), 628 - hop + ((i * 7) % 3) * 6);
    const pits = [0, 1].map((k) => [false, true].map((full) => bake(W, H - LIP + 8, (d) => {
      d.translate(0, 8 - LIP); d.fillStyle = '#2b2148'; d.fillRect(0, LIP, W, H - LIP); Q.rect(d, -10, LIP - 6, W + 20, 42, 0, '#b97e45', 4.5);
      for (let i = 0; i < 17; i++) Q.oval(d, 40 + i * 75, LIP + 14, 9, 9, (k + i) % 2 ? '#fff1a0' : '#ffc04a', 3.4);
      if (full) for (let i = 0; i < 13; i++) seat(d, i, 0);
    })));
    // look = {power[], me{x,y}, day, dt, t, px (-1..1), open 0-1, actors(ctx), cheer}
    // lite = เครื่องช้า: ฉากไม่เลื่อนตามเมาส์ และวาดใหม่เฉพาะลำแสง วับ และแถวผู้ชม
    let oldKey = '', old = null;
    return function draw(c, o) {
      const t = o.t, sh = (k) => (o.lite ? 0 : -o.px * 26 * k), moving = props.some((p) => Math.abs(p.v) > 0.02 || (p.p > 0.02 && p.p < 0.98));
      const key = [o.power, o.day, o.open, moving, !!o.lite].join();
      c.save();
      if (o.lite && o.me) {
        const b = [o.me.x - 182, 0, o.me.x + 182, o.me.y + 172].map(Math.round);
        if (old && key === oldKey && !moving) {
          const x = Math.min(b[0], old[0]);
          c.beginPath(); c.rect(x, 0, Math.max(b[2], old[2]) - x, Math.max(b[3], old[3]));
          if (o.cheer > 0.02) c.rect(476, 420, 180, 180);
          c.rect(0, 600, W, 120); c.clip();
        }
        old = b; oldKey = key;
      } else old = null;
      c.drawImage(back, -40 + sh(0.2), 0);
      const hang = (s, x, y, k, d) => { const q = x + sh(k), sw = o.lite ? 0 : Math.sin(t * 0.9 + x) * 3; Q.line(c, [[q, 0], [q + sw, y]], 2,
        'rgba(255,255,255,.55)'); Q.place(c, s, q + sw, y, d); };
      hang(L.moon, 1010, 176, 0.22, 12); hang(L.cloud, 250, 190, 0.3, 12); hang(L.cloud, 760, 150, 0.35, 12);
      c.drawImage(hills, -40 + sh(0.45), 315); c.drawImage(boards, sh(0.6), FLOOR - 4);
      props.forEach((p) => { // สปริงพับตั้งขึ้น ตอนยังไม่ตื่นนอนราบกับพื้น
        const goal = o.power[p.l] > 0.05 ? 1 : 0; if (o.still) p.p = goal; else { p.v += ((goal - p.p) * 170 - p.v * 13) * o.dt; p.p += p.v * o.dt; }
        const y = p.p < 0.02 ? -0.13 : -0.13 + p.p * 1.13, x = p.x + sh(0.8);
        c.globalAlpha = 0.3; c.save(); c.translate(x, p.y); c.transform(1, 0, -0.5, 1, 0, 0); c.scale(p.s, p.s * 0.2 * Math.max(0.1, p.p));
          c.drawImage(p.sheet.shade, -130, -230, 280, 270); c.restore(); c.globalAlpha = 1;
        c.save(); c.translate(x, p.y); c.scale(p.s, p.s * y); c.drawImage(p.p < 0.1 ? p.back : p.sheet.img, -130, -230, 280, 270); c.restore();
      });
      const lampAt = (i, on) => { const l = Art.PAPER_LAMPS[i], z = l.s / 96, x = l.x, w = 130 * z; if (!on && l.up) Q.line(c, [[x, 40], [x,
        l.y - l.s * 0.4]], 2.4, 'rgba(255,255,255,.7)'); if (!on && l.base) { Q.line(c, [[x, l.y + l.s * 0.3], [x, l.base]], 11 * z + 3, '#fffdf6');
          Q.line(c, [[x, l.y + l.s * 0.3], [x, l.base]], 7 * z + 1, '#7a4a26'); Q.oval(c, x, l.base, 30 * z, 9 * z, KRAFT, 3);
            } c.drawImage(lamps[i][on ? 1 : 0].img, x - w / 2, l.y - w / 2, w, w); };
      Art.PAPER_LAMPS.forEach((l, i) => lampAt(i, false));
      if (o.actors) o.actors(c, false);
      if (o.day < 1) {
        m.globalAlpha = 1; m.fillStyle = '#463c86'; m.fillRect(0, 0, W / 2, H / 2);
        const spot = (x, y, a, b, k) => { m.globalAlpha = k; m.drawImage(lite, (x - a) / 2, (y - b) / 2, a, b); };
        Art.PAPER_LAMPS.forEach((l, i) => { const k = o.power[i]; if (k < 0.01) return; spot(l.x, l.y + 10, 150 + l.s * 1.6, 150 + l.s * 1.4, k);
          props.forEach((p) => { if (p.l === i) spot(p.x, p.y - 70 * p.s, 170 * p.s, 170 * p.s, k * 0.9); }); });
        if (o.me) { m.globalAlpha = 0.2; m.fillStyle = '#fff1cf'; m.beginPath(); m.moveTo(o.me.x / 2 - 9, 0); m.lineTo(o.me.x / 2 + 9, 0);
          m.lineTo(o.me.x / 2 + 62, o.me.y / 2); m.lineTo(o.me.x / 2 - 62, o.me.y / 2); m.closePath(); m.fill(); spot(o.me.x, o.me.y, 178, 168, 1); }
        if (o.day > 0) { m.globalAlpha = o.day; m.fillStyle = '#fffaf0'; m.fillRect(0, 0, W / 2, H / 2); }
        c.globalCompositeOperation = 'multiply'; c.drawImage(mul, 22, 30, W / 2 - 44, 282, 44, 60, W - 88, 564); c.globalCompositeOperation = 'source-over';
      }
      Art.PAPER_LAMPS.forEach((l, i) => { const k = o.power[i], q = l.s * 1.5; if (k < 0.02) return; c.globalCompositeOperation = 'screen';
        c.globalAlpha = 0.42 * k; c.drawImage(halo, l.x - q, l.y - q, q * 2, q * 2); c.globalCompositeOperation = 'source-over'; c.globalAlpha = k;
          lampAt(i, true); c.globalAlpha = 1; });
      if (o.actors) o.actors(c, true);
      // ม่าน กรอบ ไฟเวที ผู้ชม
      if (o.open < 1) { drapes(c, 0.36 + (1 - o.open) * 1.55); c.drawImage(front, 0, 0); }
      else { part(c, ready, 0, 0, W, 134); part(c, ready, 0, 134, 190, 490); part(c, ready, W - 190, 134, 190, 490); }
      const cheer = o.cheer > 0.02; c.drawImage(pits[o.still ? 1 : Math.floor(t * 2) % 2][cheer ? 0 : 1], 0, LIP - 8);
      if (cheer) for (let i = 0; i < 13; i++) seat(c, i, Math.abs(Math.sin(t * 7 + i * 1.3)) * 18 * o.cheer);
      c.restore();
    };
  };
})();
