// ย่านสวน 1280x720 มุมเฉียง วาดเก็บไว้ 2 ภาพ: ตอนตื่น (สีสด) และตอนหลับ (น้ำเงินสีเดียว)
// ตรงที่แสงส่องถึงจะเห็นภาพตอนตื่น ขอบแสงคมแบบหนังสือการ์ตูน ไม่ใช้เงาเบลอ
(function () {
  const Art = window.Art, I = Art.ink, W = 1280, H = 720;
  const CX = 610, CY = 400; // กลางลานน้ำพุ
  Art.LEDS = [
    { x: 208, y: 548, s: 96, k: ['#ffd23f', '#f5a524'] }, { x: 760, y: 560, s: 80, k: ['#ff7a90', '#d94a6a'] },
    { x: 1012, y: 372, s: 66, k: ['#7fe0a0', '#3fae6a'] }, { x: 452, y: 446, s: 54, k: ['#6fd3ff', '#2f97e0'] },
    { x: 790, y: 322, s: 44, k: ['#ffb54d', '#e6822a'] }, { x: 402, y: 300, s: 36, k: ['#c3a5ff', '#8a68e0'] }
  ];
  // ชื่อของ, x, y ที่พื้น, แบบที่เท่าไร, ขนาด
  const SET = [
    ['cap', 520, 196, 0, 1], ['cap', 604, 214, 1, 0.92], ['cap', 1070, 176, 2, 1], ['cap', 330, 190, 1, 0.8],
    ['chip', 196, 316, 0, 1.12], ['chip', 1010, 262, 1, 0.82], ['screen', 720, 238, 0, 0.94], ['fan', 1172, 356, 0, 1],
    ['sink', 418, 224, 0, 0.72], ['fountain', CX, CY + 6, 0, 1], ['stall', 940, 580, 0, 1.08], ['car', 566, 596, 0, 1.12], ['mail', 330, 392, 0, 1],
    ['ram', 92, 452, 0, 1], ['ram', 1130, 604, 1, 1], ['ram', 330, 668, 1, 0.9], ['key', 420, 520, 0, 1], ['key', 736, 470, 1, 0.9], ['key', 846, 640, 2, 1],
    ['key', 478, 352, 3, 0.8], ['key', 70, 640, 1, 1.1],
    ['tree', 40, 290, 0, 1.1], ['tree', 60, 560, 1, 1.25], ['tree', 306, 566, 2, 0.9], ['tree', 1100, 470, 1, 0.95], ['tree', 1240, 480, 0, 1.2],
    ['tree', 1262, 704, 2, 1.3], ['tree', 990, 712, 0, 1.05], ['tree', 440, 690, 0, 1.1], ['tree', 884, 300, 0, 0.75], ['tree', 262, 170, 2, 0.8],
      ['tree', 1220, 230, 1, 0.9],
    ['tree', 120, 180, 1, 0.85], ['tree', 830, 178, 2, 0.75],
    ['folk', 660, 510, 0, 0.95], ['folk', 862, 410, 1, 0.95], ['folk', 172, 660, 2, 1.1], ['folk', 520, 330, 2, 0.7], ['folk', 1118, 652, 0, 1],
    ['flower', 128, 610, 0, 1.3], ['flower', 156, 590, 1, 1.2], ['flower', 262, 620, 2, 1.4], ['flower', 236, 650, 3, 1.3], ['flower', 366, 610, 4,
      1.2], ['flower', 380, 440, 0, 1],
    ['flower', 356, 456, 2, 1], ['flower', 690, 640, 1, 1.3], ['flower', 716, 662, 0, 1.4], ['flower', 806, 670, 3, 1.3], ['flower', 852, 480, 2, 1.1],
      ['flower', 830, 496, 4, 1.1],
    ['flower', 1060, 540, 1, 1.2], ['flower', 1166, 520, 0, 1.2], ['flower', 940, 396, 3, 1], ['flower', 560, 670, 2, 1.4], ['flower', 604, 690, 4,
      1.4], ['flower', 300, 440, 1, 1],
    ['flower', 960, 660, 0, 1.3], ['flower', 700, 330, 3, 0.9], ['flower', 548, 280, 1, 0.9], ['flower', 890, 340, 4, 0.9]
  ];

  function ground(c) {
    c.fillStyle = '#86d98a'; c.fillRect(0, 0, W, H);
    const r = I.rng(31);
    c.save(); c.translate(CX, CY);
    I.onTop(c, 0, 0, 0, () => {
      c.fillStyle = '#79cd80';
      for (let a = -12; a < 12; a++) for (let b = -12; b < 12; b++) if ((a + b) % 2) c.fillRect(a * 92, b * 92, 92, 92);
      // คลองน้ำ
      I.rect(c, 452, -1200, 116, 2400, 0, '#fff0c9', 4); I.rect(c, 466, -1200, 88, 2400, 0, '#4fc0f0', 3);
      for (let b = -1100; b < 1100; b += 130) { I.line(c, [[486, b], [486, b + 46]], 5, '#a8e8ff'); I.line(c, [[526, b + 60], [526, b + 100]], 5, '#a8e8ff'); }
      // ทางเดินคือลายวงจร
      const path = (x, y, w, h) => I.rect(c, x, y, w, h, 0, '#ffe9b8', 4);
      path(-1200, -52, 2400, 104); path(-52, -1200, 104, 2400);
      c.beginPath(); c.arc(0, 0, 176, 0, 7); I.done(c, '#ffe9b8', 4);
      c.fillStyle = '#ffe9b8'; c.fillRect(-190, -50, 380, 100); c.fillRect(-50, -190, 100, 380);
      for (const s of [-1, 1]) {
        for (const o of [-26, 26]) { I.line(c, [[s * 200, o], [s * 1200, o]], 5, '#f0b84a'); I.line(c, [[o, s * 200], [o, s * 1200]], 5, '#f0b84a'); }
      }
      c.beginPath(); c.arc(0, 0, 150, 0, 7); c.strokeStyle = '#f0b84a'; c.lineWidth = 6; c.stroke();
      for (let i = 0; i < 12; i++) I.oval(c, Math.cos(i * 0.5236) * 150, Math.sin(i * 0.5236) * 150, 9, 9, '#fff', 3);
      I.rect(c, 440, -64, 140, 128, 0, '#ff9d8a', 4);
      for (let a = 456; a < 580; a += 21) I.line(c, [[a, -62], [a, 62]], 3);
      for (const [a, b] of [[-430, 260], [-300, -420], [260, 330], [300, -300]]) {
        I.line(c, [[a, b], [a + 90, b], [a + 90, b + 70]], 6, '#5fb86c'); I.oval(c, a, b, 11, 11, '#d5f5b8', 4); I.oval(c, a + 90, b + 70, 11, 11,
          '#d5f5b8', 4);
      }
    });
    c.restore();
    for (let i = 0; i < 90; i++) {
      const x = r() * W, y = r() * H, p = c.getImageData(x, y, 1, 1).data;
      if (p[1] > 195 && p[0] < 150 && p[2] < 160) I.curve(c, [x - 6, y - 5, x, y + 4, x + 6, y - 5], 3, '#4fae66');
    }
  }
  // เปลี่ยนเป็นน้ำเงินสีเดียวตามความสว่าง ทำครั้งเดียวตอนเริ่ม
  function sleepy(c) {
    const im = c.getImageData(0, 0, W, H), d = im.data, A = [24, 18, 78], B = [112, 122, 214];
    for (let i = 0; i < d.length; i += 4) {
      const l = Math.pow((d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255, 1.25);
      for (let k = 0; k < 3; k++) d[i + k] = A[k] + (B[k] - A[k]) * l;
    }
    c.putImageData(im, 0, 0);
  }

  Art.district = function () {
    const [base, bc] = I.canvas(W, H); ground(bc);
    const items = SET.map(([n, x, y, k, s]) => ({ n, x, y, k, s, hop: 0 })).sort((a, b) => a.y - b.y);
    // วาดทั้งภาพ หรือเฉพาะกรอบ [x, y, w, h] ที่มีของขยับ
    const compose = (c, on, a) => {
      c.save();
      if (a) { c.beginPath(); c.rect(...a); c.clip(); }
      c.drawImage(base, 0, 0);
      items.forEach((o) => {
        if (a && (o.x + 150 * o.s < a[0] || o.x - 150 * o.s > a[0] + a[2] || o.y + 75 * o.s < a[1] || o.y - 190 * o.s > a[1] + a[3])) return;
        const w = Math.sin(o.hop * Math.PI * 3) * o.hop * 0.14;
        c.save(); c.translate(o.x, o.y); c.scale(o.s * (1 + w), o.s * (1 - w)); Art.things[o.n](c, on, o.k); c.restore();
      });
      c.restore();
    };
    const [day, dc] = I.canvas(W, H), [night, nc] = I.canvas(W, H);
    compose(dc, true); compose(nc, false); sleepy(nc);
    let live = false;
    const HIT = { cap: [40, 150], chip: [90, 130], screen: [90, 170], fan: [60, 130], sink: [70, 80], fountain: [80, 60], stall: [70, 110], car: [60,
      60], mail: [24, 60],
      ram: [70, 50], key: [34, 34], tree: [44, 110], folk: [30, 38], flower: [12, 30] };
    return {
      day, night,
      // คลิกของที่ตื่นแล้ว ให้เด้งหนึ่งที
      poke(x, y) {
        const o = items.filter((q) => Math.abs(q.x - x) < HIT[q.n][0] * q.s && y < q.y + 14 && y > q.y - HIT[q.n][1] * q.s).pop();
        if (o) { o.hop = 1; live = true; }
        return !!o;
      },
      // lights = [{x,y,r}] วงแสงทั้งหมด
      draw(c, lights, dt) {
        if (live) {
          live = false;
          items.forEach((o) => {
            if (o.hop <= 0) return;
            o.hop = Math.max(0, o.hop - dt * 2); live = true;
            const w = HIT[o.n][0] * o.s * 1.3 + 14, h = HIT[o.n][1] * o.s * 1.2 + 14;
            compose(dc, true, [o.x - w, o.y - h, w * 2, h + 74 * o.s]);
          });
        }
        if (lights.some((l) => l.r >= 1000)) { c.drawImage(day, 0, 0); return; }
        c.drawImage(night, 0, 0);
        const rings = (grow) => { c.beginPath(); lights.forEach((l) => { if (l.r > 1) { c.moveTo(l.x + l.r + grow, l.y); c.arc(l.x, l.y, l.r + grow, 0,
          7); } }); };
        rings(16); c.fillStyle = 'rgba(255,226,122,.28)'; c.fill();
        rings(5); c.fillStyle = '#fff2b8'; c.fill();
        c.save(); rings(0); c.clip(); c.drawImage(day, 0, 0); c.restore();
      }
    };
  };
})();
