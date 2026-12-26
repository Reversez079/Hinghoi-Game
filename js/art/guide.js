// ตัวชี้เป้า ใช้ร่วมทุกแนวภาพ: บอกตรงที่เป้าว่าต้องทำอะไร ไม่ใช่บอกไว้มุมจอ
(function () {
  const Art = (window.Art = window.Art || {});
  const G = (Art.guide = {});
  const FONT = "700 30px Mali, 'Noto Sans Thai Looped', sans-serif";
  G.mouse = (c, x, y, s, down, line) => { // เมาส์ ปุ่มซ้ายเป็นสีแดงตอนกด
    c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 3.4; c.strokeStyle = line; c.lineJoin = 'round';
    c.beginPath(); c.roundRect(-16, -22, 32, 44, 16); c.fillStyle = '#fff'; c.fill();
    c.beginPath(); c.moveTo(0, -22); c.arcTo(-16, -22, -16, -6, 16); c.lineTo(-16, -2); c.lineTo(0, -2); c.closePath();
    c.fillStyle = down ? '#e2493b' : '#ffc83a'; c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-16, -22, 32, 44, 16); c.moveTo(-16, -2); c.lineTo(16, -2); c.stroke();
    c.restore();
  };
  // กล่องคำสั่งมีหางชี้เป้า side: up อยู่เหนือเป้า, left/right อยู่ข้างเป้า, down อยู่ใต้เป้า
  G.bubble = (c, x, y, r, side, t, line) => {
    const hop = Math.abs(Math.sin(t * 3.4)) * 10, d = r + 22 + hop, w = 146, h = 66;
    const [ux, uy] = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[side];
    const px = x + ux * d, py = y + uy * d, bx = px + ux * (w / 2 + 14), by = py + uy * (h / 2 + 14);
    c.save(); c.lineJoin = 'round'; c.lineWidth = 9; c.strokeStyle = line; c.fillStyle = '#ffd84d';
    const shape = () => {
      c.beginPath(); c.roundRect(bx - w / 2, by - h / 2, w, h, 20);
      c.moveTo(px, py); c.lineTo(px + ux * 18 - uy * 17, py + uy * 18 - ux * 17); c.lineTo(px + ux * 18 + uy * 17, py + uy * 18 + ux * 17); c.closePath();
    };
    shape(); c.stroke(); shape(); c.fill();
    G.mouse(c, bx - 42, by, 1.05, t % 1 < 0.4, line);
    c.fillStyle = line; c.font = FONT; c.textAlign = 'left'; c.fillText('คลิก', bx - 14, by + 11);
    c.restore();
  };
  // วงขาวกระเพื่อมรอบเป้า
  G.ring = (c, x, y, r, t) => {
    const k = (t * 0.8) % 1;
    c.save(); c.lineWidth = 6 * (1 - k) + 1; c.strokeStyle = `rgba(255,250,225,${0.95 * (1 - k)})`;
    c.beginPath(); c.arc(x, y, r + 6 + k * 34, 0, 7); c.stroke(); c.restore();
  };
  // จุดนำทางจากวิบไปหาเป้า ใช้ตอนพลาดหรือหยุดนิ่ง
  G.trail = (c, a, b, stop, t) => {
    const L = Math.hypot(b.x - a.x, b.y - a.y), n = Math.floor((L - stop) / 34); if (n < 1) return;
    c.save(); c.lineWidth = 3; c.strokeStyle = 'rgba(70,40,60,.55)';
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.6 + ((t * 1.6) % 1)) * 34) / L; if (u * L > L - stop) continue;
      c.beginPath(); c.arc(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, 7, 0, 7); c.fillStyle = '#ffe680'; c.fill(); c.stroke();
    }
    c.restore();
  };
  // ประกายตอนสำเร็จ age 0-1
  G.burst = (c, x, y, r, age) => {
    c.save(); c.globalAlpha = 1 - age; c.fillStyle = '#ffe680'; c.strokeStyle = '#fff'; c.lineWidth = 3;
    for (let i = 0; i < 10; i++) { const a = i * 0.628 + 0.3, d = r + 10 + age * 60; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d,
      9 * (1 - age) + 1, 0, 7); c.fill(); c.stroke(); }
    c.restore();
  };
})();
