// ห้องของวิบกับวับในเคสคอม 1280x720 ผ่าให้เห็นข้างในแบบบ้านตุ๊กตา
// ภาพห้องวาดครั้งเดียว ความมืดเป็นแผ่นสีครึ่งขนาดที่คูณทับของในห้อง แต่ไม่ทับโคม แสงโคมคือภาพไล่สีสำเร็จที่ใช้ซ้ำ
(function () {
  const Art = window.Art, K = Art.cozy, P = K.P, W = 1280, H = 720, X = 640, Y = 246, F = 424, WALL = 214;
  const at = (a, b, z) => { const p = P(a, b, z); return { x: X + p[0], y: Y + p[1] }; };
  // โคมทุกดวงอยู่บนที่ว่าง ห่างกันอย่างน้อย 150 side = ด้านที่กล่องคำสั่งโผล่
  Art.COZY_LAMPS = [
    { ...at(384, 262, 122), s: 116, side: 'right', pole: 122 }, { ...at(30, 382, 158), s: 100, side: 'up' }, { ...at(196, 226, 204), s: 96,
      side: 'left', top: 0 },
    { ...at(116, 14, 168), s: 86, side: 'right' }, { ...at(398, 14, 118), s: 86, side: 'up', top: 52 }
  ];
  const BOOK = ['#d8594c', '#4f8f8b', '#e9b44c', '#41507f', '#7a9a4e'];

  function walls(c) {
    const r = K.rng(4);
    // พื้นไม้
    K.poly(c, [P(0, 0, 0), P(F, 0, 0), P(F, F, 0), P(0, F, 0)], K.grad(c, 0, 0, 0, F, '#cf9863', '#dba56f'), 2.4);
    K.onTop(c, 0, 0, 0, () => {
      for (let i = 0; i < 16; i++) {
        const b = i * 26.5; c.fillStyle = ['rgba(150,88,54,.12)', 'rgba(255,226,170,.14)', 'rgba(0,0,0,0)'][i % 3]; c.fillRect(1, b, F - 2, 26.5);
          K.line(c, [[2, b], [F - 2, b]], 1.4, '#a8713f');
        for (let k = 0; k < 3; k++) { const a = ((i % 2) * 70 + k * 146 + 20) % F; K.line(c, [[a, b + 1], [a, b + 25]], 1.4, '#a8713f');
          const g = r() * (F - 60); K.line(c, [[g, b + 9 + r() * 9], [g + 22 + r() * 24, b + 13]], 1, 'rgba(140,84,52,.5)'); }
      }
    });
    // ผนังสองด้าน: บนครีมลายจุด ล่างไม้สีเขียวหม่น
    for (const [on, col, low, len] of [[K.onA, '#f7e3bd', '#93b7a0', F], [K.onB, '#efd6ae', '#7fa692', F]]) {
      on(c, 0, on === K.onB ? F : 0, WALL, () => {
        K.rect(c, 0, 0, len, WALL, 0, K.grad(c, 0, 0, 0, WALL, col, K.dark(col, 0.06)), 2.4);
        for (let i = 0; i < 27; i++) for (let j = 0; j < 9; j++) { c.fillStyle = 'rgba(226,160,104,.34)'; c.beginPath(); c.arc(9 + i * 16 + (j % 2) * 8,
          12 + j * 15, 1.9, 0, 7); c.fill(); }
        K.rect(c, 0, 146, len, WALL - 146, 0, low, 2); for (let i = 1; i < 22; i++) K.line(c, [[i * 19.5, 152], [i * 19.5, WALL - 8]], 1.3, K.dark(low, 0.25));
        K.rect(c, 0, 140, len, 9, 2, '#c98d5e', 1.8); K.rect(c, 0, WALL - 9, len, 9, 1, '#b87a4b', 1.8);
      });
    }
    // สันผนังหนา เห็นว่าเป็นแผงวงจรอยู่ข้างใน
    K.poly(c, [P(0, 0, WALL), P(F, 0, WALL), P(F, -16, WALL), P(-16, -16, WALL), P(-16, F, WALL), P(0, F, WALL)], '#b87a4b', 2.4);
    K.box(c, -16, F, -14, F + 16, 14, 26, '#b87a4b'); K.box(c, F, 0, -14, 14, F + 14, 26, '#b87a4b');
    K.poly(c, [P(-16, F, WALL), P(0, F, WALL), P(0, F, 0), P(-16, F, 0)], '#5f9a6e', 2.2); K.poly(c, [P(F, -16, WALL), P(F, 0, WALL), P(F, 0, 0), P(F,
      -16, 0)], '#4f8560', 2.2);
    for (let z = 30; z < 200; z += 34) { K.line(c, [P(-9, F, z), P(-9, F, z + 18)], 2, '#e9c86a'); K.line(c, [P(F, -8, z), P(F, -8, z + 18)], 2, '#e9c86a'); }
  }
  function onWalls(c) {
    // หน้าต่างเห็นเมืองคอมไกล ๆ
    K.onA(c, 226, 0, WALL - 22, () => {
      K.rect(c, -9, -9, 146, 104, 5, '#c98d5e'); K.rect(c, 0, 0, 128, 86, 2, K.grad(c, 0, 0, 0, 86, '#4a5a94', '#d99aa0'), 2);
      K.oval(c, 98, 21, 11, 11, '#fff0c4', 0); for (const [x, y] of [[20, 14], [48, 25], [70, 12], [34, 36], [114, 42]]) K.oval(c, x, y, 1.4, 1.4,
        '#fff6dc', 0);
      [[4, 42, 22], [28, 54, 16], [46, 36, 24], [73, 50, 20], [95, 44, 28]].forEach(([x, y, w], i) => { K.rect(c, x, y, w, 86 - y, 3, ['#5b5f8f',
        '#6d6a9c', '#4f5688'][i % 3], 1.4); for (let k = y + 7; k < 78; k += 11) for (let q = x + 4; q < x + w - 5; q += 8) K.rect(c, q, k, 4, 5, 1,
          '#ffd98a', 0); });
      K.line(c, [[64, 0], [64, 86]], 5, '#c98d5e'); K.line(c, [[0, 43], [128, 43]], 4, '#c98d5e');
      for (const s of [0, 1]) { c.save(); if (s) { c.translate(128, 0); c.scale(-1, 1); } c.beginPath(); c.moveTo(-14, -12); c.lineTo(34, -12);
        c.quadraticCurveTo(28, 40, 4, 58); c.lineTo(4, 96); c.lineTo(-14, 96); c.closePath(); K.ink(c, '#e88f6a', 2); K.curve(c, [2, -8, 2, 30, -4, 56],
          1.5, '#b8604a'); K.curve(c, [16, -8, 14, 26, 2, 50], 1.5, '#b8604a'); K.rect(c, -14, 54, 21, 7, 3, '#f0c65a', 1.8); c.restore(); }
      K.line(c, [[-20, -14], [148, -14]], 5); K.line(c, [[-20, -14], [148, -14]], 2.4, '#8a5a3a'); K.rect(c, -12, 92, 152, 8, 2, '#d59a63');
    });
    // ชั้นลอยและของสะสม
    K.box(c, 26, 0, 128, 150, 24, 6, '#c98d5e');
    [[40, 0], [166, 2]].forEach(([a, k]) => {
      const [x, y] = P(a, 14, 134); c.save(); c.translate(x, y); c.scale(0.66, 0.66);
      K.things.plant(c, k); c.restore();
    });
    // รูปวาดของวับและวิบ
    K.onB(c, 0, 208, WALL - 26, () => {
      K.rect(c, 0, 0, 44, 34, 2, '#fffaf0'); K.oval(c, 14, 18, 7, 7, '#f0c65a', 1.6); K.rect(c, 25, 11, 13, 13, 3, '#8fb2cf', 1.6); K.line(c, [[4, 29],
        [40, 29]], 2, '#7a9a4e'); K.rect(c, 15, -4, 14, 7, 1, '#e88f6a', 1.2);
      K.rect(c, 54, 8, 30, 40, 2, '#d8594c', 2); c.fillStyle = '#fff6e2'; c.font = '700 22px Mali'; c.textAlign = 'center'; c.fillText('ก', 69, 36);
    });
    K.onB(c, 0, 322, WALL - 28, () => {
      K.oval(c, 20, 20, 20, 20, '#c98d5e'); K.oval(c, 20, 20, 15, 15, '#fffaf0', 1.6); K.line(c, [[20, 20], [20, 10]], 2.4); K.line(c, [[20, 20], [27,
        23]], 2.4);
      K.line(c, [[58, 2], [58, 8]], 3); K.curve(c, [44, 34, 42, 8, 58, 8], 5); K.curve(c, [72, 34, 74, 8, 58, 8], 5); K.rect(c, 38, 26, 11, 18, 4,
        '#5f9aa0', 2); K.rect(c, 67, 26, 11, 18, 4, '#5f9aa0', 2);
    });
    // ไฟราวและธงเล็ก
    for (const [on, o] of [[K.onA, 0], [K.onB, F]]) on(c, 0, o, WALL, () => {
      for (let i = 0; i < 4; i++) {
        const x = i * 106; K.curve(c, [x, 6, x + 53, 34, x + 106, 6], 2, '#7a5a50');
        for (let k = 1; k < 6; k++) { const t = k / 6, y = 6 + 28 * 2 * t * (1 - t); K.poly(c, [[x + t * 106 - 6, y], [x + t * 106 + 6, y],
          [x + t * 106, y + 14]], [...BOOK, '#fbeed2'][(i * 2 + k) % 6], 1.5, 1); }
      }
    });
  }

  function room(c) {
    const T = K.things, put = (a, b, z, fn, s) => { const p = P(a, b, z); c.save(); c.translate(p[0], p[1]); if (s) c.scale(s, s); fn(); c.restore(); };
    walls(c); onWalls(c);
    K.onTop(c, 212, 236, 0, () => {
      K.oval(c, 0, 0, 132, 132, '#f3dcae', 2.2); K.oval(c, 0, 0, 114, 114, '#e39a74', 1.8); K.oval(c, 0, 0, 92, 92, '#f7e7c6', 1.8); for (let i = 0;
        i < 20; i++) K.oval(c, Math.cos(i * 0.314) * 103, Math.sin(i * 0.314) * 103, 5, 5, '#fff3d6', 0);
    });
    K.onTop(c, 330, 340, 0, () => { K.rect(c, 0, 0, 82, 52, 8, '#7fb0a4', 2); K.rect(c, 7, 7, 68, 38, 5, '#a9cfc0', 1.4); });
    put(0, 0, 0, () => T.shelf(c)); put(3, 122, 0, () => T.books(c), 0.9);
    put(50, 0, 0, () => T.tv(c)); put(204, 22, 0, () => T.bigplant(c), 0.86);
    put(0, 172, 0, () => T.desk(c)); put(72, 226, 0, () => T.cushion(c, 1), 0.95);
    put(0, 352, 0, () => T.fridge(c)); put(246, 4, 0, () => T.bed(c));
    put(90, 312, 0, () => T.plant(c, 0), 1.1); put(26, 412, 0, () => T.slippers(c));
    put(122, 142, 0, () => T.cushion(c, 0)); put(156, 188, 0, () => T.table(c)); put(290, 214, 0, () => T.cushion(c, 2)); put(190, 306, 0,
      () => T.cushion(c, 3));
    put(404, 146, 0, () => T.plant(c, 1), 1.15); put(306, 142, 0, () => T.slippers(c), 0.9);
    put(94, 376, 0, () => T.box(c, 1)); put(150, 384, 0, () => T.box(c, 0), 0.86); put(262, 392, 0, () => T.basket(c));
    put(402, 336, 0, () => T.plant(c, 2), 1.15); put(320, 312, 0, () => T.car(c)); put(256, 152, 0, () => T.mouse(c, 1), 1.05);
    // ของนอกบ้าน
    put(F + 50, 210, -14, () => T.plant(c, 0), 1.05); put(F + 52, 262, -14, () => T.plant(c, 2), 0.95); put(300, F + 52, -14, () => T.plant(c, 1),
      1.05); put(240, F + 46, -14, () => T.plant(c, 0), 0.8);
  }

  Art.CAT = { a: 338, b: 356 };
  Art.cozyBack = (c) => {
    c.fillStyle = '#f3c9a5'; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,236,205,.5)'; for (let i = -10; i < 24; i++) for (let j = 0; j < 14; j++) if ((i + j) % 2 === 0) { c.beginPath();
      c.arc(i * 60 + 30, j * 56 + 20, 6, 0, 7); c.fill(); }
  };
  Art.cozyHouse = () => {
    const [v, c] = K.canvas(W, H);
    c.fillStyle = 'rgba(150,84,66,.24)'; c.beginPath(); c.ellipse(X, Y + F * 0.62, F * 1.12, F * 0.5, 0, 0, 7); c.fill();
    c.save(); c.translate(X, Y); room(c); c.restore();
    return v;
  };
  Art.cozyRoom = function () {
    const [bg, c] = K.canvas(W, H); const house = Art.cozyHouse(); Art.cozyBack(c); c.drawImage(house, 0, 0);
    const cats = [false, true].map((w) => { const [v, d] = K.canvas(150, 130); d.translate(60, 70); K.things.cat(d, w); return v; }),
      cat = at(Art.CAT.a, Art.CAT.b, 0);
    const pad = 0.75, lamp = Art.COZY_LAMPS.map((l) => [false, true].map((on) => {
      const [v, d] = K.canvas(l.s * 3, l.s * 3); d.scale(2, 2); d.translate(l.s * pad, l.s * pad); K.things.lantern(d, on, l.s); return v;
    }));
    const glow = (r, g, b) => {
      const [v, d] = K.canvas(256, 256), q = d.createRadialGradient(128, 128, 0, 128, 128, 128);
      [[0, 1], [0.3, 0.9], [0.62, 0.42], [1, 0]].forEach(([s, a]) => q.addColorStop(s, `rgba(${r},${g},${b},${a})`));
      d.fillStyle = q; d.fillRect(0, 0, 256, 256); return v;
    };
    const warm = glow(255, 246, 224), halo = glow(255, 190, 96), [mul, m] = K.canvas(W / 2, H / 2);
    const put = (c, i, on, k) => { const l = Art.COZY_LAMPS[i], r = l.s * pad * k; c.drawImage(lamp[i][on ? 1 : 0], l.x - r, l.y - r, r * 2, r * 2); };
    const rope = (c, l) => {
      if (l.pole) { K.oval(c, l.x, l.y + l.pole, 30, 15, '#8a5a3a', 3); K.line(c, [[l.x, l.y + 40], [l.x, l.y + l.pole]], 11); K.line(c, [[l.x,
        l.y + 40], [l.x, l.y + l.pole - 2]], 6, '#c98d5e'); }
      if (l.top !== undefined) K.line(c, [[l.x, l.y - 40], [l.x, l.top ? l.y - l.s * 0.5 - l.top : -4]], 4, '#fff6e2');
    };
    return {
      lamps: Art.COZY_LAMPS, line: '#573433', pos: (i) => Art.COZY_LAMPS[i], cat, lamp: put,
      key: (s) => [s.power, s.day, s.awake].join(),
      // ภาพนิ่ง วาดใหม่เฉพาะตอนไฟเปลี่ยน โคมวาดทับความมืด จึงเห็นชัดเสมอ
      base(ctx, s, clear) {
        ctx.drawImage(clear ? house : bg, 0, 0); ctx.drawImage(cats[s.awake ? 1 : 0], cat.x - 60, cat.y - 70);
        if (s.day < 1) {
          m.globalAlpha = 1; m.fillStyle = '#6d68a6'; m.fillRect(0, 0, W / 2, H / 2);
          Art.COZY_LAMPS.forEach((l, i) => { if (s.power[i] < 0.01) return; const r = 190 + l.s * 1.4; m.globalAlpha = s.power[i]; m.drawImage(warm,
            (l.x - r) / 2, (l.y + 30 - r) / 2, r, r); });
          if (s.day > 0) { m.globalAlpha = s.day; m.fillStyle = '#fff6e6'; m.fillRect(0, 0, W / 2, H / 2); }
          ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(mul, 0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
        }
        Art.COZY_LAMPS.forEach((l, i) => {
          const p = s.power[i], q = l.s * 1.7; rope(ctx, l);
          if (p > 0.01) { ctx.globalAlpha = 0.5 * p; ctx.globalCompositeOperation = 'screen'; ctx.drawImage(halo, l.x - q, l.y - q, q * 2, q * 2);
            ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; }
          put(ctx, i, p > 0.4, 1);
        });
      }
    };
  };
  Art.cozyAt = at;
})();
