// ของในห้อง (แนวอบอุ่น) วาดรอบจุด 0,0 ที่พื้น ทุกชิ้นปนของใช้ในบ้านกับชิ้นส่วนคอม
(function () {
  const Art = window.Art, K = Art.cozy, P = K.P, T = (K.things = {});
  const WOOD = '#c48a58', DWOOD = '#a0673f', CREAM = '#fbeed2';
  const BOOK = ['#d8594c', '#4f8f8b', '#e9b44c', '#41507f', '#7a9a4e', '#e88f6a', '#8a6a9f'];

  T.plant = (c, k) => {
    K.shade(c, 0, 2, 22); K.cyl(c, 0, 0, 12, 19, ['#d97b55', '#f3e6cf', '#5f9aa0'][k % 3], '#6b4636', { t: 16 });
    const g = ['#6f9f58', '#4f8f6c', '#8fae55'][k % 3];
    if (k % 3 === 0) for (const [r, l] of [[-2.7, 30], [-0.4, 30], [-2.1, 38], [-1, 38], [-1.57, 42], [-2.95, 20], [-0.15, 20]]) K.leaf(c, 0, -20, l, r, g);
    else if (k % 3 === 1) for (const [x, y, r] of [[-9, -30, -2.6], [9, -32, -0.5], [-8, -44, -2.4], [8, -47, -0.7], [0, -52, -1.57], [-3, -24, 2.7],
      [5, -24, 0.3]]) {
      K.line(c, [[0, -18], [x * 0.4, y]], 2, K.dark(g, 0.3)); K.leaf(c, x * 0.4, y, 21, r, g);
    } else { for (const [x, y, q] of [[-9, -29, 11], [9, -30, 11], [0, -40, 13]]) K.oval(c, x, y, q, q, K.grad(c, 0, y - q, 0, y + q, K.lite(g, 0.25),
      g)); for (const [x, y] of [[-9, -33], [4, -43], [11, -29], [-2, -30]]) K.oval(c, x, y, 3, 3, '#fff2e0', 1.4); }
  };
  T.bigplant = (c) => {
    K.shade(c, 0, 3, 34); K.cyl(c, 0, 0, 19, 32, '#efe0c6', '#6b4636', { t: 24 }); K.curve(c, [-21, -18, 0, -6, 21, -18], 3, '#5f9aa0');
    for (const [x, y, r, l] of [[-6, -80, -2.7, 46], [6, -92, -0.45, 46], [0, -112, -1.7, 40], [-4, -60, 2.95, 42], [5, -66, 0.05, 44], [2, -100, -1.0,
      40], [-3, -98, -2.2, 42]]) {
      K.curve(c, [0, -30, x * 0.2, y * 0.6, x, y], 3, '#5d7f45'); K.leaf(c, x, y, l, r, '#5f9a5e', 2);
    }
  };
  // ชั้นหนังสือ: หนังสือปนแผ่นดิสก์และแรม
  T.shelf = (c) => {
    const r = K.rng(12);
    K.box(c, 0, 0, 0, 40, 112, 172, WOOD);
    K.onB(c, 40, 112, 172, () => {
      for (let s = 0; s < 4; s++) {
        const y = 7 + s * 41; K.rect(c, 6, y, 100, 35, 2, '#7a4a36', 1.8);
        let x = 9;
        while (x < 94) {
          const w = 6 + r() * 7, h = 21 + r() * 11, col = BOOK[Math.floor(r() * 7)];
          if (r() > 0.86) { K.oval(c, x + 8, y + 26, 7, 8, '#efd9a8', 1.6); K.rect(c, x + 3, y + 14, 10, 5, 2, '#d8594c', 1.4); x += 18; continue; }
          if (r() > 0.8 && x < 80) { K.rect(c, x, y + 14, 20, 20, 2, '#41507f', 1.6); K.rect(c, x + 4, y + 15, 11, 7, 1, '#dfe6ee', 1); K.rect(c, x + 4,
            y + 25, 12, 9, 1, CREAM, 1); x += 23; continue; }
          K.rect(c, x, y + 34 - h, w, h, 1.5, col, 1.5); K.line(c, [[x + 2, y + 39 - h], [x + w - 2, y + 39 - h]], 1.4, K.lite(col, 0.6)); x += w + 0.6;
        }
      }
    });
  };
  T.desk = (c) => {
    K.box(c, 0, 0, 0, 62, 38, 52, WOOD); K.box(c, 54, 124, 0, 7, 8, 52, DWOOD); K.box(c, 2, 124, 0, 7, 8, 52, DWOOD);
    K.onB(c, 62, 38, 52, () => { for (const y of [5, 28]) { K.rect(c, 4, y, 30, 19, 2, K.lite(WOOD, 0.12), 1.8); K.oval(c, 19, y + 9, 2.6, 2.6,
      '#f0c65a', 1.4); } });
    K.box(c, -2, -3, 52, 68, 140, 7, '#d59a63');
    // จอคอมหัวโต คีย์บอร์ด แก้ว
    K.box(c, 6, 48, 59, 32, 42, 5, '#e2d3b8'); K.box(c, 2, 44, 64, 34, 52, 44, '#f1e4c9', { r: 5 });
    K.onB(c, 36, 96, 108, () => { K.rect(c, 5, 5, 42, 29, 6, '#5fa79f', 2); K.curve(c, [15, 17, 18, 21, 21, 17], 2); K.curve(c, [31, 17, 34, 21, 37,
      17], 2); K.curve(c, [23, 24, 26, 27, 29, 24], 1.8); K.oval(c, 41, 39, 2, 2, '#d8594c', 1.2); });
    K.box(c, 44, 42, 59, 17, 54, 5, '#efe2c8');
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) K.box(c, 46 + j * 7, 45 + i * 8.3, 64, 5, 6, 2, i === 3 && j ? '#e9b44c' : '#fffaf0', { w: 1 });
    const [mx, my] = P(48, 112, 59); K.cyl(c, mx, my, 7, 13, '#d8594c', '#7a4a36'); K.curve(c, [mx + 7, my - 11, mx + 15, my - 9, mx + 7, my - 3], 2.4);
    const [px, py] = P(18, 14, 59); K.cyl(c, px, py, 8, 14, '#5f9aa0', '#41507f');
    [['#e9b44c', -5], ['#d8594c', 0], ['#7a9a4e', 4]].forEach(([k, d]) => { K.line(c, [[px + d, py - 14], [px + d * 1.7, py - 32]], 4.4); K.line(c,
      [[px + d, py - 14], [px + d * 1.7, py - 31]], 2.4, k); });
  };
  // ตู้เย็นทำจากเคสคอม
  T.fridge = (c) => {
    K.shade(c, 0, 48, 58, 22); K.box(c, 0, 0, 0, 56, 58, 118, '#9cc4b2', { r: 6 });
    K.onB(c, 56, 58, 118, () => {
      K.line(c, [[2, 38], [56, 38]], 2.2); K.rect(c, 7, 12, 4, 18, 2, CREAM, 1.6); K.rect(c, 7, 46, 4, 26, 2, CREAM, 1.6);
      K.rect(c, 20, 8, 30, 6, 2, '#6b8f85', 1.5); K.oval(c, 26, 25, 3.6, 3.6, '#e9b44c', 1.5); K.oval(c, 37, 25, 3.6, 3.6, '#d8594c', 1.5);
      K.rect(c, 22, 50, 25, 20, 1, '#fffaf0', 1.6); K.curve(c, [26, 65, 32, 52, 37, 64], 1.6, '#7a9a4e'); K.oval(c, 40, 55, 2.4, 2.4, '#e9b44c', 1);
        K.oval(c, 34, 50, 2.4, 2.4, '#d8594c', 1);
      for (let i = 0; i < 4; i++) K.line(c, [[18, 90 + i * 6], [48, 90 + i * 6]], 2.4, '#6b8f85');
    });
  };
  T.tv = (c) => {
    K.box(c, 0, 0, 0, 118, 44, 34, DWOOD);
    K.onA(c, 0, 44, 34, () => { for (const x of [5, 61]) { K.rect(c, x, 5, 52, 24, 2, '#7a4a36', 1.8); } let x = 9; for (const k of BOOK.slice(0, 5)) {
      K.rect(c, x, 9, 7, 20, 1, k, 1.4); x += 8; } K.rect(c, 68, 15, 30, 13, 3, '#8a6a9f', 1.6); K.oval(c, 104, 21, 5, 5, '#f0c65a', 1.5); });
    K.box(c, 20, 2, 34, 70, 36, 58, '#d8775a', { r: 7 });
    K.onA(c, 20, 38, 92, () => {
      K.rect(c, 6, 7, 44, 42, 9, '#f7e7b8', 2); K.oval(c, 28, 32, 12, 9, '#e9b44c', 1.6); K.oval(c, 23, 30, 1.5, 2, K.L, 0); K.oval(c, 33, 30, 1.5, 2,
        K.L, 0); K.curve(c, [26, 34, 28, 36, 30, 34], 1.5);
      K.curve(c, [22, 24, 18, 14, 14, 17], 1.6); K.curve(c, [34, 24, 38, 14, 42, 17], 1.6); K.oval(c, 60, 16, 4.6, 4.6, CREAM, 1.6); K.oval(c, 60, 30,
        4.6, 4.6, CREAM, 1.6); for (const y of [40, 45]) K.line(c, [[56, y], [65, y]], 1.6);
    });
    const [ax, ay] = P(50, 18, 92); K.line(c, [[ax, ay], [ax - 20, ay - 30]], 2.4); K.line(c, [[ax, ay], [ax + 17, ay - 32]], 2.4); K.oval(c, ax - 20,
      ay - 30, 3, 3, '#f0c65a', 1.4); K.oval(c, ax + 17, ay - 32, 3, 3, '#f0c65a', 1.4);
  };
  // เตียงผ้าห่มปะ
  T.bed = (c) => {
    K.box(c, 0, 0, 0, 170, 104, 16, DWOOD); K.box(c, 4, 4, 16, 158, 96, 17, '#fff4df', { r: 6 });
    K.box(c, 160, 0, 0, 10, 104, 68, WOOD, { r: 6 });
    K.box(c, 120, 14, 33, 34, 36, 11, '#fffaf0', { r: 9 }); K.box(c, 120, 56, 33, 34, 36, 11, '#f6cfa8', { r: 9 });
    K.box(c, 0, 0, 24, 112, 106, 15, '#e88f6a', { r: 9 });
    const q = ['#f4c98a', '#d8775a', '#7fb0a4', '#fbeed2', '#8a9cc0'];
    K.onTop(c, 0, 0, 39, () => {
      for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
        const k = q[(i * 2 + j * 3) % 5]; K.rect(c, 3 + i * 18, 3 + j * 17, 17, 16, 3, k, 1.2);
        if ((i + j) % 3 === 0) K.oval(c, 11 + i * 18, 11 + j * 17, 3.6, 3.6, K.lite(k, 0.6), 0); else if ((i + j) % 3 === 1) K.line(c, [[6 + i * 18,
          7 + j * 17], [17 + i * 18, 16 + j * 17]], 1.4, K.lite(k, 0.6));
      }
    });
    K.onA(c, 0, 106, 39, () => { for (let i = 0; i < 6; i++) K.rect(c, 3 + i * 18, 1, 17, 13, 3, q[(i + 1) % 5], 1.2); });
  };
  T.table = (c) => {
    K.shade(c, 0, 52, 110, 48);
    for (const [a, b] of [[4, 4], [98, 4], [4, 82], [98, 82]]) K.box(c, a, b, 0, 9, 9, 22, DWOOD);
    K.box(c, 0, 0, 22, 112, 96, 8, '#d59a63', { r: 7 });
    K.onTop(c, 0, 0, 30, () => { K.rect(c, 40, 10, 34, 76, 2, '#7fb0a4', 1.6); for (const y of [16, 80]) K.line(c, [[42, y], [72, y]], 2.4, CREAM); });
    const at = (a, b) => P(a, b, 30);
    let [x, y] = at(56, 46); K.shade(c, x, y + 1, 19); c.beginPath(); c.ellipse(x, y - 12, 17, 14, 0, 0, 7); K.ink(c, K.grad(c, x - 16, 0, x + 16, 0,
      '#7ba7c4', '#4d7698')); K.oval(c, x, y - 24, 8, 4, '#8db6cf', 1.8); K.oval(c, x, y - 28, 3, 3, '#f0c65a', 1.6);
    K.curve(c, [x - 15, y - 12, x - 27, y - 12, x - 27, y - 24], 6.5); K.curve(c, [x - 15, y - 12, x - 27, y - 12, x - 27, y - 23], 3, '#6b98b7');
      K.curve(c, [x + 13, y - 20, x + 30, y - 20, x + 16, y - 5], 3); K.curve(c, [x - 8, y - 9, x, y - 5, x + 8, y - 9], 2, CREAM);
    [x, y] = at(22, 66); K.oval(c, x, y, 21, 10.5, '#fffaf0'); K.oval(c, x, y - 1, 15, 7, '#f1e4cf', 1.2);
    for (const [d, e, k] of [[-7, -2, '#d99a55'], [6, -1, '#c98045'], [-1, -7, '#e3ad66']]) { K.oval(c, x + d, y + e - 3, 7, 5, k, 1.8); K.oval(c,
      x + d - 2, y + e - 4, 1.1, 0.9, '#7a4a36', 0); K.oval(c, x + d + 2, y + e - 2, 1.1, 0.9, '#7a4a36', 0); }
    [x, y] = at(92, 26); K.cyl(c, x, y, 7, 11, '#f0c65a', '#a86a3f'); K.curve(c, [x + 7, y - 9, x + 14, y - 7, x + 7, y - 2], 2.2);
    K.onTop(c, 84, 72, 30, () => { K.rect(c, 0, 0, 20, 17, 1, '#fffaf0', 1.4); K.line(c, [[4, 5], [15, 5]], 1.3, '#d8594c'); K.line(c, [[4, 9], [13,
      9]], 1.3, '#41507f'); });
  };
  // เบาะปุ่มแป้นพิมพ์
  T.cushion = (c, k) => {
    const col = ['#e88f6a', '#8fb2cf', '#f0c65a', '#9cc08a'][k % 4]; K.shade(c, 0, 20, 34, 15);
    K.box(c, 0, 0, 0, 40, 40, 9, col, { r: 9 }); K.box(c, 5, 5, 9, 30, 30, 4, K.lite(col, 0.18), { r: 8, w: 1.8 });
    K.onTop(c, 20, 20, 13, () => { c.fillStyle = K.L; c.font = '700 19px Mali'; c.textAlign = 'center'; c.fillText(['ก', 'A', 'ฟ', 'Z'][k % 4], 0, 7); });
  };
  // แมวนอนบนเราเตอร์อุ่น ๆ
  T.cat = (c, awake) => {
    K.shade(c, 0, 30, 46, 20); K.box(c, 0, 0, 0, 58, 40, 12, '#f6ead3', { r: 5 });
    K.onA(c, 0, 40, 12, () => [10, 19, 28, 37].forEach((x, i) => K.oval(c, x, 6, 2.2, 2.2, ['#8fcf7a', '#8fcf7a', '#f0c65a', '#8fcf7a'][i], 1.1)));
    for (const [a, b] of [[4, 3], [52, 3]]) { const [x, y] = P(a, b, 12); K.line(c, [[x, y], [x, y - 36]], 5.5); K.line(c, [[x, y], [x, y - 36]], 2.4,
      '#8a7a78'); }
    const [x, y] = P(27, 22, 12), f = '#f3c78f';
    K.curve(c, [x + 24, y - 8, x + 42, y + 2, x + 16, y + 6, x - 4, y + 5], 9.5); K.curve(c, [x + 24, y - 8, x + 42, y + 2, x + 16, y + 6, x - 4,
      y + 5], 5.4, f);
    c.beginPath(); c.moveTo(x - 26, y + 3); c.bezierCurveTo(x - 26, y - 30, x + 26, y - 34, x + 29, y - 6); c.quadraticCurveTo(x + 26, y + 7, x, y + 7);
      c.closePath(); K.ink(c, K.grad(c, 0, y - 28, 0, y + 6, '#f9d9a8', '#eab677'));
    for (const d of [0, 9, 18]) K.curve(c, [x + d, y - 25 + d * 0.2, x + d + 4, y - 19, x + d + 2, y - 13], 3, '#d9955a');
    const hx = x - 21, hy = y - 8 - (awake ? 10 : 0);
    for (const s of [-1, 1]) K.poly(c, [[hx + s * 13, hy - 4], [hx + s * 11, hy - 20], [hx + s * 2, hy - 11]], f, 2.2, 3);
    K.oval(c, hx, hy, 15, 12, f); K.oval(c, hx, hy + 5, 6, 4, '#fff3df', 0);
    for (const s of [-1, 1]) awake ? K.oval(c, hx + s * 6, hy - 1, 1.8, 2.6, K.L, 0) : K.curve(c, [hx + s * 6 - 3, hy - 1, hx + s * 6, hy + 2,
      hx + s * 6 + 3, hy - 1], 1.9);
    K.oval(c, hx, hy + 3, 1.5, 1.1, '#d8775a', 0); K.curve(c, [hx - 3, hy + 6, hx, hy + 4, hx + 3, hy + 6], 1.4);
  };
  // หนูเมาส์: ตัวเป็นเมาส์คอม หางเป็นสาย
  T.mouse = (c, k) => {
    K.shade(c, 0, 2, 21); K.curve(c, [15, -5, 36, 2, 30, -20, 46, -16], 3.6); K.curve(c, [15, -5, 36, 2, 30, -20, 46, -16], 1.6, '#cfc4bb');
    c.beginPath(); c.moveTo(-20, 1); c.bezierCurveTo(-22, -25, 14, -30, 18, -6); c.quadraticCurveTo(18, 5, -2, 5); c.quadraticCurveTo(-16, 5, -20, 1);
      c.closePath(); K.ink(c, K.grad(c, 0, -24, 0, 5, '#fffaf0', '#dccfc4'));
    K.curve(c, [-1, -23, -3, -14, -12, -11], 1.6); K.rect(c, -4, -21, 5, 8, 2.5, '#d8775a', 1.4);
    K.oval(c, -6, -23, 5.5, 5.5, '#f6cfc0', 2); K.oval(c, 6, -23, 5.5, 5.5, '#f6cfc0', 2); K.oval(c, -15, -6, 1.6, 2.2, K.L, 0); K.oval(c, -6, -5, 1.6,
      2.2, K.L, 0); K.oval(c, -20, -1, 2.2, 1.8, '#e88f6a', 1.2);
    if (k) { K.oval(c, -14, 3, 7, 5, '#d99a55', 1.8); K.oval(c, -15, 2, 1, 0.8, '#7a4a36', 0); K.oval(c, -12, 4, 1, 0.8, '#7a4a36', 0); }
  };
  T.basket = (c) => {
    K.shade(c, 0, 2, 34); K.cyl(c, 0, 0, 25, 26, '#dba561', '#8a5a3a', { t: 30 }); for (const y of [-7, -15]) K.curve(c, [-27, y - 1, 0, y + 24, 27,
      y - 1], 1.6, '#a8713f');
    K.oval(c, -11, -30, 13, 11, '#d8594c'); K.oval(c, 11, -31, 13, 11, '#7fb0a4'); K.oval(c, 0, -38, 12, 11, '#f0c65a');
    for (const [x, y] of [[-11, -30], [11, -31], [0, -38]]) { K.curve(c, [x - 9, y - 3, x, y + 4, x + 9, y - 5], 1.4); K.curve(c, [x - 7, y + 4, x + 1,
      y - 9, x + 7, y + 5], 1.4); }
    K.curve(c, [16, -24, 34, -10, 30, 6, 50, 6], 2.4, '#5b8f86');
  };
  T.box = (c, k) => {
    K.box(c, 0, 0, 0, 44, 38, 28, '#dcae76'); K.onTop(c, 0, 0, 28, () => K.rect(c, 17, 0, 9, 38, 0, '#f3dfb4', 1.2));
    K.onA(c, 0, 38, 28, () => { c.fillStyle = K.L; c.font = '700 11px Mali'; c.fillText(k ? 'สายไฟ' : 'ของเล่น', 5, 17); });
  };
  T.slippers = (c) => { for (const [x, y] of [[0, 0], [19, 8]]) { K.oval(c, x, y, 13, 6.5, '#8fb2cf', 2, 0.45); c.beginPath(); c.ellipse(x - 5, y - 4,
    8, 6, 0.45, 0, 7); K.ink(c, '#fff1cf', 1.8); } };
  T.car = (c) => {
    K.shade(c, 0, 4, 20); K.poly(c, [[-18, -2], [-14, -13], [6, -17], [18, -9], [18, 0], [2, 8]], '#d8594c', 2, 5); K.poly(c, [[-8, -12], [-4, -21], [7,
      -22], [11, -13], [2, -8]], '#bfe0e4', 1.8, 4);
    for (const [x, y] of [[-10, 3], [12, 3]]) K.oval(c, x, y, 4.6, 5, '#4a3a42', 1.6);
  };
  T.books = (c) => { [['#4f8f8b', 0, 0], ['#e9b44c', 3, 9], ['#d8594c', -2, 17]].forEach(([k, d, z]) => K.box(c, d, 0, z, 34, 26, 8, k, { r: 2 })); };
  T.lantern = (c, on, s) => { // โคมกระดาษพับ จุดกลางคือกลางโคม
    const q = s / 96; c.save(); c.scale(q, q);
    K.oval(c, 0, 0, 42, 36, on ? K.grad(c, 0, -34, 0, 36, '#fffbe2', '#ffd27a') : K.grad(c, 0, -34, 0, 36, '#efe2cf', '#cdb7a4'), 3);
    for (const d of [18, 32]) for (const e of [-1, 1]) K.curve(c, [0, -36, e * d * 1.9, 0, 0, 36], 1.8, on ? '#eda94e' : '#a78d80');
    K.rect(c, -15, -43, 30, 9, 3, '#8a5a3a', 2.6); K.rect(c, -15, 34, 30, 9, 3, '#8a5a3a', 2.6); K.line(c, [[0, 43], [0, 56]], 2.6, '#d8594c');
      K.oval(c, 0, 58, 4, 5, '#d8594c', 2); c.restore();
  };
  T.lamp = (c, on, s, col, h) => { // โคมมีขา จุดกลางคือกลางโป๊ะ
    const q = s / 96; c.save(); c.scale(q, q);
    K.oval(c, 0, h, 24, 12, '#8a5a3a', 2.6 / Math.sqrt(q)); K.line(c, [[0, 26], [0, h]], 9); K.line(c, [[0, 26], [0, h - 2]], 4.5, '#c98d5e');
    if (on) K.oval(c, 0, 30, 12, 13, '#fffbe2', 2.2);
    K.path(c, [[-23, -34], [23, -34], [45, 30], [-45, 30]], 7); K.ink(c, on ? K.grad(c, 0, -34, 0, 32, K.lite(col, 0.35), '#fff3bd') : K.grad(c, 0, -34,
      0, 32, K.lite(col, 0.1), K.dark(col, 0.2)), 2.8 / Math.sqrt(q));
    K.line(c, [[-37, 20], [37, 20]], 4, on ? '#fffaf0' : K.lite(col, 0.4)); K.curve(c, [-14, -26, -20, -4, -26, 12], 3, on ? '#fffaf0' : K.lite(col,
      0.4)); c.restore();
  };
  T.jar = (c, on, s) => { // โหลแก้วใส่หลอดไฟดวงเล็ก
    const q = s / 96; c.save(); c.scale(q, q);
    c.beginPath(); c.roundRect(-34, -30, 68, 76, 20); K.ink(c, on ? '#fff3b8' : '#c9dad6', 4.5);
    for (const [x, y, k] of [[-14, 26, '#ff9d6b'], [13, 24, '#ffd45e'], [0, 6, '#8fdcd0'], [-13, -10, '#ffd45e'], [15, -12, '#ff9d6b']]) K.oval(c, x, y,
      9, 10, on ? k : '#8b8fae', 3);
    K.rect(c, -30, -46, 60, 18, 5, '#c98d5e', 4.5); K.curve(c, [-24, -12, -27, 10, -23, 30], 5, '#fff'); c.restore();
  };
})();
