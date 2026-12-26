// จอคอมจำลองแบบย่อสำหรับภาพร่าง ของจริงใช้ drafts/pc.js เป็นต้นแบบ
(function () {
  const Art = window.Art, Q = Art.paper, K = window.Boards, { P, B, O, Y, g, text } = K, UI = "'Noto Sans Thai Looped', sans-serif", INK = '#1d2433';
  const flat = (c, path, col) => { path(c); c.fillStyle = col; c.fill(); };
  const I = (K.icons = {
    pc: (c) => { flat(c, B(-26, -24, 52, 36, 4), '#3b4252'); flat(c, B(-22, -20, 44, 28, 2), '#5cc8ff'); flat(c, B(-6, 12, 12, 7), '#8b93a5'); flat(c,
      B(-14, 18, 28, 5, 2), '#6b7385'); },
    bin: (c) => { flat(c, Y([[-18, -14], [18, -14], [14, 24], [-14, 24]]), '#dfe6ee'); flat(c, B(-21, -22, 42, 9, 4), '#aeb9c8'); for (const x of [-7, 0,
      7]) Q.line(c, [[x, -6], [x * 0.9, 16]], 3, '#7d8a9e'); },
    folder: (c) => { flat(c, B(-26, -20, 26, 16, 4), '#d98f1f'); flat(c, B(-26, -13, 52, 36, 4), '#d98f1f'); flat(c, B(-26, -7, 52, 30, 4), '#ffc93c'); },
    note: (c) => { flat(c, B(-19, -24, 38, 48, 4), '#6f86b0'); flat(c, B(-17, -22, 34, 44, 3), '#fff'); flat(c, B(-19, -24, 38, 12, [4, 4, 0, 0]),
      '#3a8fd8'); for (const y of [-4, 4, 12]) Q.line(c, [[-11, y], [11 - (y > 10) * 8, y]], 2.6, '#6f86b0'); },
    pic: (c) => { flat(c, B(-24, -20, 48, 40, 4), '#fff'); flat(c, B(-20, -16, 40, 32, 2), '#8fd0ff'); flat(c, O(9, -6, 5), '#ffd84d'); flat(c, Y([[-20,
      16], [-6, -4], [6, 10], [12, 4], [20, 16]]), '#3fa563'); },
    web: (c) => { flat(c, O(0, 0, 23), '#1fa58c'); c.strokeStyle = '#fff'; c.lineWidth = 2.6; O(0, 0, 10, 23)(c); c.stroke(); Q.line(c, [[-23, 0], [23,
      0]], 2.6, '#fff'); Q.line(c, [[-20, -11], [20, -11]], 2.2, '#fff'); Q.line(c, [[-20, 11], [20, 11]], 2.2, '#fff'); },
    paint: (c) => { flat(c, O(0, 0, 25, 21), '#f0c890'); for (const [x, y, k] of [[-12, -5, '#e2493b'], [-3, -12, '#ffc83a'], [9, -9, '#3fa563'], [13, 3,
      '#3a8fd8']]) flat(c, O(x, y, 4.5), k); flat(c, O(-6, 9, 5, 4), '#fff'); },
    start: (c) => { for (const [a, k] of [[-0.8, '#ffb02e'], [0.8, '#2f8fe8'], [2.35, '#5cc8ff'], [3.93, '#ffd14a']]) { c.save(); c.rotate(a); flat(c,
      (d) => { d.beginPath(); d.ellipse(0, -13, 8, 12, 0, 0, 7); }, k); c.restore(); } }
  });
  const put = (c, n, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); I[n](c); c.restore(); };
  K.put = put;
  K.ui = (c, t, x, y, s, col, al, w) => { c.fillStyle = col || INK; c.font = `${w || 500} ${s || 24}px ${UI}`; c.textAlign = al || 'left'; c.fillText(t,
    x, y); };
  // ตัวชี้จริงแบบ Windows ใช้แทนวิบในช่วงจอจริง
  K.cursor = (c, x, y) => { c.save(); c.translate(x, y); c.scale(1.7, 1.7); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 5; c.shadowOffsetY = 2;
    Y([[0, 0], [0, 17], [4, 13.4], [6.8, 19.6], [9.6, 18.3], [6.9, 12.3], [12, 12]])(c); c.fillStyle = '#fff'; c.fill(); c.shadowColor = 'transparent';
    c.lineWidth = 1.2; c.strokeStyle = '#111'; c.stroke(); c.restore(); };
  // หน้าต่าง: หัวหน้าต่างและปุ่มสามปุ่มเรียงแบบ Windows 11
  K.win = (c, x, y, w, h, title, icon, fn, o) => {
    o = o || {}; c.save(); c.shadowColor = 'rgba(8,14,40,.45)'; c.shadowBlur = o.back ? 12 : 30; c.shadowOffsetY = 10; flat(c, B(x, y, w, h, 12),
      '#fbfcfe'); c.restore(); flat(c, B(x, y, w, 46, [12, 12, 0, 0]), o.back ? '#eef1f6' : '#e3ebf7');
    put(c, icon, x + 28, y + 23, 0.5); K.ui(c, title, x + 52, y + 32, 24, o.back ? '#7a8296' : INK); const bx = x + w - 156;
      if (o.hot !== undefined) flat(c, B(bx + o.hot * 52, y, 52, 46, o.hot === 2 ? [0, 12, 0, 0] : 0), o.hot === 2 ? '#d9302c' : '#c6d4ea');
      const m = (i) => (o.hot === i && i === 2 ? '#fff' : INK);
    Q.line(c, [[bx + 19, y + 24], [bx + 33, y + 24]], 2, m(0)); c.strokeStyle = m(1); c.lineWidth = 2; c.strokeRect(bx + 72, y + 16, 13, 13); Q.line(c,
      [[bx + 123, y + 16], [bx + 137, y + 30]], 2, m(2)); Q.line(c, [[bx + 137, y + 16], [bx + 123, y + 30]], 2, m(2));
    c.save(); c.beginPath(); c.rect(x, y + 46, w, h - 46); c.clip(); c.translate(x, y + 46); fn(c, w, h - 46); c.restore();
  };
  K.menu = (c, x, y, items, hot) => { const h = items.length * 48 + 16; c.save(); c.shadowColor = 'rgba(8,14,40,.4)'; c.shadowBlur = 24;
    c.shadowOffsetY = 8; flat(c, B(x, y, 250, h, 12), '#f9fafd'); c.restore(); items.forEach((t, i) => { if (i === hot) flat(c, B(x + 6, y + 8 + i * 48,
    238, 48, 7), '#dbe6f8'); K.ui(c, t, x + 24, y + 40 + i * 48, 24); }); };
  K.item = (c, n, x, y, t, sel, col) => { if (sel) flat(c, B(x - 62, y - 36, 124, 104, 8), 'rgba(90,150,240,.28)'); put(c, n, x, y, 1.15); K.ui(c, t, x,
    y + 58, 24, col || INK, 'center'); };
  K.desk = (c, ask, fn) => {
    const W = 1280, G = c.createRadialGradient(300, 760, 40, 300, 760, 1100); c.fillStyle = '#183a78'; c.fillRect(0, 0, W, 720);
    [[1000, '#2a4b9c'], [800, '#4b55bf'], [540, '#8a55c4'], [395, '#da6190'], [258, '#ff8f68'], [136, '#ffc46a']].forEach(([r, k]) => flat(c, O(306, 760,
      r), k));
    fn(c); flat(c, B(0, 656, W, 64), 'rgba(236,241,250,.97)'); put(c, 'start', 449, 688, 0.95); c.save(); flat(c, B(484, 666, 188, 45, 22), '#fff');
      c.strokeStyle = '#cdd6e6'; c.lineWidth = 1.5; B(484, 666, 188, 45, 22)(c); c.stroke(); c.restore(); c.strokeStyle = INK; c.lineWidth = 2.6; O(511,
      687, 7)(c); c.stroke(); Q.line(c, [[516, 692], [522, 698]], 2.6, INK); K.ui(c, 'ค้นหา', 536, 697, 24, '#5a6377');
    ['folder', 'web', 'note', 'paint'].forEach((n, i) => { put(c, n, 707 + i * 62, 688, 0.72); if ((K.running || []).includes(n)) flat(c,
      B(707 + i * 62 - 10, 711, 20, 4, 2), '#2f7fe0'); }); K.ui(c, K.lang || 'ไทย', 1014, 697, 24); K.running = []; K.lang = 0; K.ui(c, '07:30', 1258,
      684, 21, INK, 'right'); K.ui(c, '26/12/2569', 1258, 710, 21, INK, 'right');
    c.strokeStyle = INK; c.lineWidth = 3; for (const r of [6, 12]) { c.beginPath(); c.arc(1082, 696, r, -2.3, -0.84); c.stroke(); } flat(c, O(1082, 696,
      2.6), INK); flat(c, Y([[1104, 684], [1109, 684], [1117, 677], [1117, 699], [1109, 692], [1104, 692]]), INK);
    flat(c, B(0, 0, W, 84), '#fff3da'); flat(c, B(0, 80, W, 5), '#e39a3c'); text(c, ask[0], 28, 54, 33, K.PLUM, 'left'); K.ask(c, 1196, 10, 62);
      const n = ask[2] || 5;
      for (let i = 0; i < n; i++) c.drawImage(Art.paperUI.star(i < ask[1], 40), 1170 - (n - i) * 46, 20, 40, 40);
  };
})();
