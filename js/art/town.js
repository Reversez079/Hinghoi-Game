// ของในเมืองคอม: ทุกชิ้นเป็นชิ้นส่วนคอมพิวเตอร์ วาดรอบจุด 0,0 ที่พื้น (c, on, n) on = ตื่นแล้ว
(function () {
  const Art = window.Art, I = Art.ink, INK = I.INK, P = I.P;
  const T = (Art.things = {});
  const WIN = (on) => (on ? '#ffe27a' : '#5a6aa8');
  const CREAM = ['#fff6df', '#f4dcb8', '#dfb98f'];

  // บ้านชิป
  T.chip = function (c, on, n) {
    const col = n ? ['#8f7bff', '#7560e8', '#5744bd'] : ['#38c7a8', '#25a78f', '#178071'];
    I.shadow(c, 0, 6, 128);
    for (let i = -44; i <= 44; i += 22) {
      I.box(c, i - 5, 58, 0, 10, 12, 12, ['#fff', '#ffe9a8', '#e8b84a'], 2.4); I.box(c, 58, i - 5, 0, 12, 10, 12, ['#fff', '#ffe9a8', '#e8b84a'], 2.4);
    }
    I.box(c, -58, -58, 6, 116, 116, 74, col, 3.6);
    I.onLeft(c, -58, 58, 80, () => {
      I.rect(c, 44, 24, 30, 48, [15, 15, 0, 0], '#ff7a59'); I.oval(c, 67, 50, 2.6, 2.6, '#ffe27a', 2);
      for (const u of [12, 84]) { I.rect(c, u, 22, 22, 24, 5, WIN(on)); I.line(c, [[u + 11, 22], [u + 11, 46]], 2.4); }
    });
    I.onRight(c, 58, 58, 80, () => {
      for (const u of [14, 48, 82]) { I.rect(c, u, 20, 22, 26, 5, WIN(on)); I.line(c, [[u, 33], [u + 22, 33]], 2.4); }
    });
    I.box(c, -48, -48, 80, 96, 96, 5, [col[0], col[1], col[2]], 2.4);
    I.onTop(c, 0, 0, 85, () => {
      I.oval(c, -32, 32, 7, 7, col[2], 2.4);
      I.rect(c, -34, -22, 68, 44, 8, '#fff6df', 3);
      c.fillStyle = INK; c.font = '700 26px Mali'; c.textAlign = 'center'; c.fillText(n ? 'ROM' : 'CPU', 0, 9);
    });
    I.box(c, 22, -42, 85, 16, 16, 24, ['#5a3a6e', '#ff9d8a', '#e8685c'], 3);
  };
  // หอตัวเก็บประจุ
  T.cap = function (c, on, n) {
    const k = [['#ff8fb8', '#ff6fa3', '#d94a84'], ['#6fa8ff', '#4d86f2', '#3565c9'], ['#ffb54d', '#ff9a2e', '#d97516']][n % 3], h = 118 + (n % 2) * 40;
    I.shadow(c, 0, 4, 48);
    I.cyl(c, 0, 0, 40, 10, '#ddd', '#cfd3ea', '#9aa0c8');
    I.cyl(c, 0, -8, 34, h, '#eef0ff', k[1], k[2], 3.6);
    I.oval(c, 0, -8 - h, 26, 13, '#cfd3ea', 2.4);
    I.line(c, [[-15, -15 - h], [15, -1 - h]], 2.6); I.line(c, [[15, -15 - h], [-15, -1 - h]], 2.6);
    c.beginPath(); c.moveTo(-34, -h + 22); c.ellipse(0, -h + 22, 34, 17, 0, Math.PI, 0, true); c.lineTo(34, -h + 36);
    c.ellipse(0, -h + 36, 34, 17, 0, 0, Math.PI); c.closePath(); I.done(c, '#fff6df', 2.6);
    for (let y = -h + 68; y < -26; y += 32) for (const x of [-19, 4]) I.rect(c, x, y + (x < 0 ? -3 : 3), 13, 18, 4, WIN(on), 2.4);
  };
  // จอใหญ่กลางเมือง หลับกับตื่นหน้าไม่เหมือนกัน
  T.screen = function (c, on) {
    I.shadow(c, 0, 4, 96);
    I.box(c, -34, -26, 0, 68, 52, 8, CREAM); I.box(c, -9, -8, 8, 18, 16, 34, ['#cfd3ea', '#b5bbdf', '#8d94c4']);
    I.box(c, -92, -8, 40, 184, 18, 112, ['#6a5ae0', '#5546c4', '#3d319a'], 3.8);
    I.onLeft(c, -92, 10, 152, () => {
      I.rect(c, 10, 9, 164, 90, 10, on ? '#a8f0e0' : '#34427f', 3);
      if (on) {
        for (const x of [60, 124]) I.curve(c, [x - 11, 50, x, 30, x + 11, 50], 5);
        c.beginPath(); c.moveTo(78, 58); c.quadraticCurveTo(92, 88, 106, 58); c.closePath(); I.done(c, '#ff6b57', 4);
        for (const x of [42, 142]) I.oval(c, x, 62, 9, 5, '#ff9ecb', 0);
      } else {
        for (const x of [60, 124]) I.curve(c, [x - 11, 48, x, 60, x + 11, 48], 5, '#cfe0ff');
        I.curve(c, [84, 70, 92, 76, 100, 70], 4, '#cfe0ff');
      }
    });
  };
  // พัดลมเคสเป็นกังหัน
  T.fan = function (c, on) {
    I.shadow(c, 0, 4, 74);
    I.box(c, -42, -20, 0, 84, 40, 14, CREAM);
    I.box(c, -58, -12, 14, 116, 24, 116, ['#ff9d8a', '#ff7a59', '#cc4f3b'], 3.6);
    I.onLeft(c, -58, 12, 130, () => {
      I.oval(c, 58, 58, 49, 49, on ? '#fff6df' : '#6a78b8', 3);
      for (let i = 0; i < 7; i++) {
        c.save(); c.translate(58, 58); c.rotate(i * 0.8976);
        c.beginPath(); c.moveTo(6, -8); c.quadraticCurveTo(22, -46, 38, -26); c.quadraticCurveTo(30, -8, 10, 4); c.closePath();
          I.done(c, '#38c7a8', 2.6); c.restore();
      }
      I.oval(c, 58, 58, 15, 15, '#ffd23f', 3);
      for (const [x, y] of [[10, 10], [106, 10], [10, 106], [106, 106]]) I.oval(c, x, y, 4, 4, '#fff6df', 2.4);
    });
  };
  // เรือนกระจกครีบระบายความร้อน
  T.sink = function (c, on) {
    I.shadow(c, 0, 4, 100);
    I.box(c, -52, -40, 0, 104, 80, 14, ['#cfd3ea', '#b5bbdf', '#8d94c4'], 3.4);
    for (let i = 0; i < 6; i++) I.box(c, -50 + i * 18, -38, 14, 9, 76, 52, on ? ['#d9fbff', '#8fe3ee', '#4fc0d6'] : ['#e6e9fb', '#bcc3e6', '#939bcb'], 2.6);
  };
  // แรมเป็นรั้ว
  T.ram = function (c, on, n) {
    I.box(c, -70, -4, 0, 140, 8, 6, ['#ffe27a', '#ffd23f', '#d99a1a'], 2.4);
    I.box(c, -70, -4, 6, 140, 8, 26, n ? ['#8fd9ff', '#5bc8ff', '#2b8de0'] : ['#7fe0a0', '#3fbf74', '#23904f'], 3);
    I.onLeft(c, -70, 4, 32, () => { for (let i = 0; i < 5; i++) I.rect(c, 9 + i * 26, 5, 18, 14, 3, '#3b2d6b', 2); });
  };
  // ปุ่มแป้นพิมพ์เป็นที่นั่งและทางเดิน
  T.key = function (c, on, n) {
    const [ch, col] = [['ก', ['#fff', '#ffe3ee', '#f0a9c5']], ['A', ['#fff', '#dff3ff', '#9ccff0']], ['Z', ['#ffe27a', '#ffd23f', '#d99a1a']],
      ['ฟ', ['#c9f7df', '#9beac0', '#55bd8b']]][n % 4];
    I.box(c, -21, -21, 0, 42, 42, 13, col, 3); I.box(c, -16, -16, 13, 32, 32, 4, [col[0], col[1], col[1]], 2.4);
    I.onTop(c, 0, 0, 17, () => { c.fillStyle = INK; c.font = '700 24px Mali'; c.textAlign = 'center'; c.fillText(ch, 0, 8); });
  };
  // ต้นไม้
  T.tree = function (c, on, n) {
    const k = [['#5fd07a', '#38a85f', '#a5eb9c'], ['#ff9ecb', '#e56aa3', '#ffd0e6'], ['#2fc0a0', '#1a917d', '#8cebcf']][n % 3];
    I.shadow(c, 0, 2, 44);
    I.poly(c, [[-8, 0], [-6, -44], [7, -44], [9, 2], [0, 6]], '#a8623f');
    const blob = (dx, dy, f, w) => {
      c.beginPath();
      for (const [x, y, q] of [[-22, -58, 23], [23, -56, 22], [0, -84, 27], [0, -56, 25]]) { c.moveTo(x + dx + q, y + dy); c.arc(x + dx, y + dy, q, 0, 7); }
      I.done(c, f, w);
    };
    blob(0, 0, null, 7); blob(0, 0, k[1], 0);
    c.save(); c.beginPath();
    for (const [x, y, q] of [[-22, -58, 23], [23, -56, 22], [0, -84, 27], [0, -56, 25]]) { c.moveTo(x + q, y); c.arc(x, y, q, 0, 7); }
    c.clip(); blob(-7, -8, k[0], 0); c.restore();
    for (const [x, y] of [[-24, -66], [-6, -94], [14, -72], [-8, -56]]) I.curve(c, [x - 6, y, x, y - 6, x + 6, y], 3.4, k[2]);
  };
  // น้ำพุถ่านกระดุม
  T.fountain = function (c, on) {
    I.shadow(c, 0, 8, 100);
    I.cyl(c, 0, 0, 88, 20, '#f3f5ff', '#cfd3ea', '#a2a9d4', 3.6);
    I.oval(c, 0, -20, 74, 37, '#4fc0f0', 3); I.oval(c, -6, -23, 54, 24, '#8fe0ff', 0);
    I.cyl(c, 0, -20, 22, 24, '#fff', '#ffd23f', '#e8a51f', 3);
    I.line(c, [[-7, -44], [7, -44]], 4); I.line(c, [[0, -47.5], [0, -40.5]], 4);
    if (!on) return;
    for (const s of [-1, 1]) {
      I.curve(c, [0, -48, s * 14, -104, s * 44, -26], 9); I.curve(c, [0, -48, s * 14, -104, s * 44, -26], 4.5, '#c9f4ff');
      I.oval(c, s * 48, -44, 4, 5, '#c9f4ff', 2.4);
    }
  };
  // ร้านขายหลอดไฟ หลังคาลาย
  T.stall = function (c, on) {
    I.shadow(c, 0, 4, 84);
    for (const [a, b] of [[-44, -30], [44, -30], [-44, 30]]) I.line(c, [P(a, b, 0), P(a, b, 84)], 7);
    I.box(c, -46, -30, 0, 92, 60, 34, ['#ffe0ad', '#ffa94d', '#d97a2b'], 3.4);
    [['#ff6b57', -30], ['#ffd23f', -10], ['#5bc8ff', 10], ['#7fe0a0', 30]].forEach(([k, a]) => {
      const [x, y] = P(a, 14, 34); I.oval(c, x, y - 13, 9, 10, on ? k : '#8f9ad0', 2.6); I.rect(c, x - 5, y - 5, 10, 7, 2, '#fff', 2.4);
    });
    I.line(c, [P(44, 30, 0), P(44, 30, 84)], 7);
    for (let i = 0; i < 6; i++) {
      const a = -54 + i * 18, f = i % 2 ? '#fff6df' : '#ff6b57';
      I.poly(c, [P(a, -36, 104), P(a + 18, -36, 104), P(a + 18, 38, 80), P(a, 38, 80)], f, 2.6);
      I.poly(c, [P(a, 38, 80), P(a + 18, 38, 80), P(a + 18, 38, 68), P(a + 9, 38, 62), P(a, 38, 68)], f, 2.6);
    }
  };
  // รถเมาส์ มีสายเป็นหาง
  T.car = function (c, on) {
    I.shadow(c, 0, 6, 66);
    I.curve(c, [46, -30, 78, -58, 74, -12, 108, -34], 7); I.curve(c, [46, -30, 78, -58, 74, -12, 108, -34], 3, '#cfd3ea');
    for (const [x, y] of [[-34, 2], [8, 20], [44, 0]]) I.oval(c, x, y, 10, 12, '#3b2d6b');
    c.beginPath(); c.moveTo(-58, -6); c.bezierCurveTo(-62, -44, -10, -66, 26, -54); c.bezierCurveTo(60, -44, 66, -22, 56, -6);
    c.bezierCurveTo(40, 14, 10, 22, -8, 18); c.bezierCurveTo(-34, 14, -54, 6, -58, -6); c.closePath(); I.done(c, '#fff6df', 3.8);
    c.beginPath(); c.moveTo(-56, -14); c.bezierCurveTo(-34, -2, -14, 4, 4, 2); c.bezierCurveTo(20, -14, 24, -34, 14, -56);
    c.bezierCurveTo(-20, -58, -54, -38, -56, -14); c.closePath(); I.done(c, on ? '#8fe0ff' : '#5a6aa8', 3);
    I.curve(c, [-24, -46, -12, -28, -20, 0], 3); I.oval(c, -17, -30, 5, 9, '#ff6b57', 2.6, 0.3);
    I.oval(c, -48, 0, 5, 5, on ? '#ffe27a' : '#8f9ad0', 2.6); I.oval(c, -14, 13, 5, 5, on ? '#ffe27a' : '#8f9ad0', 2.6);
  };
  // ตู้จดหมาย
  T.mail = function (c) {
    I.shadow(c, 0, 2, 20); I.box(c, -4, -4, 0, 8, 8, 28, CREAM, 2.6); I.box(c, -16, -12, 28, 32, 24, 26, ['#ff9d8a', '#ff6b57', '#c9433a'], 3);
    I.onLeft(c, -16, 12, 54, () => { I.rect(c, 5, 6, 22, 14, 2, '#fff', 2.4); I.line(c, [[5, 7], [16, 14], [27, 7]], 2.4); });
  };
  T.flower = function (c, on, n) {
    const k = ['#ff6fa3', '#fff', '#ffb54d', '#b89bff', '#5bc8ff'][n % 5];
    I.curve(c, [0, 0, -3, -10, 0, -18], 5); I.curve(c, [0, 0, -3, -10, 0, -18], 2.4, '#38a85f');
    if (!on) return I.oval(c, 0, -21, 5, 7, k, 2.4);
    c.beginPath();
    for (let i = 0; i < 5; i++) { const x = Math.cos(i * 1.2566 - 0.3) * 7, y = -22 + Math.sin(i * 1.2566 - 0.3) * 6; c.moveTo(x + 5.5, y);
      c.arc(x, y, 5.5, 0, 7); }
    I.done(c, null, 4.5); c.fillStyle = k; c.fill(); I.oval(c, 0, -22, 4, 3.6, '#ffd23f', 2);
  };
  // ชาวเมือง 0 เต่าทอง 1 หอยทาก 2 หนอน
  T.folk = function (c, on, n) {

      const eyes = (x, y) => [0, 10].forEach((d) => (on ? I.oval(c, x + d, y, 2.6, 3.6, INK, 0) : I.curve(c, [x + d - 3.5, y, x + d, y + 3.5,
        x + d + 3.5, y], 2.6)));
    I.shadow(c, 0, 2, 26);
    if (n === 0) {
      I.oval(c, -17, -12, 13, 12, '#fff0d6'); I.oval(c, 5, -15, 22, 17, '#ff5a4f', 3.4); I.curve(c, [-6, -30, 4, -16, 2, 1], 2.6);
      for (const [x, y] of [[-6, -18], [13, -21], [10, -8], [20, -13]]) I.oval(c, x, y, 3.4, 3, INK, 0);
      I.line(c, [[-22, -23], [-27, -33]], 2.6); I.line(c, [[-14, -24], [-13, -34]], 2.6); eyes(-23, -11);
    } else if (n === 1) {
      c.beginPath(); c.moveTo(-28, 2); c.quadraticCurveTo(-36, -28, -20, -26); c.quadraticCurveTo(-10, -24, -10, -8); c.lineTo(28, -4);
      c.quadraticCurveTo(34, 3, 24, 4); c.closePath(); I.done(c, '#ffe0ad', 3.2);
      I.oval(c, 6, -19, 19, 18, '#b89bff', 3.4); I.curve(c, [6, -30, 24, -24, 12, -8, 2, -14], 3); I.curve(c, [2, -14, -1, -22, 7, -21], 3);
      I.line(c, [[-26, -26], [-30, -37]], 2.6); I.line(c, [[-18, -26], [-15, -37]], 2.6); eyes(-27, -14);
    } else {
      for (const x of [24, 12]) I.oval(c, x, -8 - (x === 12 ? 5 : 0), 10, 10, '#8fe07a'); I.oval(c, -6, -13, 15, 14, '#b5f29b', 3.2);
      I.rect(c, -20, -36, 27, 12, [8, 8, 2, 2], '#4d86f2', 3); eyes(-13, -13);
    }
  };
  // หลอด LED: เป้าคลิก s คือความสูงของหัวหลอด
  Art.led = function (c, s, on, k) {
    const q = s / 96;
    c.save(); c.scale(q, q); c.lineCap = c.lineJoin = 'round';
    for (const x of [-14, 14]) { I.line(c, [[x, 34], [x, 82]], 10); I.line(c, [[x, 34], [x, 80]], 4.5, '#dfe3f7'); }
    c.beginPath(); c.moveTo(-36, 30); c.lineTo(-36, -14); c.bezierCurveTo(-36, -62, 36, -62, 36, -14); c.lineTo(36, 30); c.closePath();
    I.done(c, on ? k[0] : '#7f8bc9', 5 / Math.sqrt(q));
    c.beginPath(); c.moveTo(20, 30); c.lineTo(20, -36); c.quadraticCurveTo(36, -30, 36, -12); c.lineTo(36, 30); c.closePath();
      I.done(c, on ? k[1] : '#6370b0', 0);
    if (on) I.poly(c, [[-14, 28], [-14, 4], [-4, -8], [4, 0], [13, -12], [13, 28]], '#fff', 0);
    I.curve(c, [-24, 2, -25, -30, -8, -38], 7, on ? '#fff' : '#a9b3e4');
    I.rect(c, -44, 26, 88, 15, 7, on ? k[1] : '#6370b0', 5 / Math.sqrt(q)); c.restore();
  };
})();
