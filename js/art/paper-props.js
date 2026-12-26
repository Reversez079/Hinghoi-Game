// ของในฉากโรงละครกระดาษ ไม่มีเส้นดำ แยกชั้นด้วยเงา เพื่อให้ตัวละครกับโคมเป็นสิ่งเดียวที่มีขอบเด่น
(function () {
  const Art = window.Art, Q = Art.paper, V = Art.view, B = V.box2, O = V.disc, Y = V.poly, D = (Art.paperProps = {});
  const g = (c, x0, y0, x1, y1, ...s) => { const q = c.createLinearGradient(x0, y0, x1, y1); s.forEach((k, i) => q.addColorStop(i / (s.length - 1), k));
    return q; };
  D.grad = g;
  const glass = (c, x, y, w, h) => { // หน้าต่างมีไฟ
    V.piece(c, B(x - 5, y - 5, w + 10, h + 10, 4), '#fff0d0', 4); c.fillStyle = g(c, 0, y, 0, y + h, '#fff3a8', '#ffb53e'); c.fillRect(x, y, w, h);
    c.fillStyle = '#fff0d0'; c.fillRect(x + w / 2 - 2.5, y, 5, h); c.fillRect(x, y + h / 2 - 2.5, w, 5);
  };
  D.house = (c) => {
    V.piece(c, Y([[-130, 0], [-130, -190], [0, -292], [130, -190], [130, 0]]), g(c, -130, 0, 130, 0, '#2c9c93', '#46c2ac'));
    for (let i = 0; i < 5; i++) V.piece(c, B(-124, -186 + i * 38, 248, 5), 'rgba(12,80,84,.35)', 0);
    V.piece(c, Y([[-152, -176], [0, -300], [152, -176], [140, -160], [0, -272], [-140, -160]]), g(c, 0, -300, 0, -160, '#ff8a5e', '#d9493d'), 10);
    V.piece(c, O(0, -212, 27), '#fff0d0', 5); c.fillStyle = g(c, 0, -232, 0, -190, '#fff3a8', '#ffb53e'); O(0, -212, 20)(c); c.fill();
    V.piece(c, B(-38, -112, 76, 112, [38, 38, 0, 0]), '#fff0d0'); V.piece(c, B(-30, -104, 60, 104, [30, 30, 0, 0]), g(c, 0, -104, 0, 0, '#ffb53e',
      '#e27f2a'), 4); V.piece(c, O(16, -48, 5), '#fff3c4', 3);
    glass(c, -106, -132, 46, 50); glass(c, 60, -132, 46, 50);
    V.piece(c, B(-40, -160, 80, 34, 6), '#fff8e6', 6); c.fillStyle = '#4a2f52'; c.font = "700 27px Kodchasan, 'Noto Sans Thai Looped'";
      c.textAlign = 'center'; c.fillText('CPU',
      0, -133);
  };
  D.houseSide = (c, L, h) => { c.fillStyle = g(c, 0, 0, L, 0, '#23877f', '#13535f'); c.fillRect(0, -h, L, h); for (let i = 0; i < 5; i++) {
    c.fillStyle = 'rgba(6,50,60,.35)'; c.fillRect(0, -186 + i * 38, L, 5); } glass(c, 40, -132, 46, 50); glass(c, 136, -132, 46, 50); };
  D.tower = (c) => { // ตึกจอยิ้ม
    V.piece(c, B(-120, -330, 240, 330, 8), g(c, -120, 0, 120, 0, '#8f6cf0', '#6d4bd0')); V.piece(c, B(-104, -314, 208, 158, 16), '#fff0d0'); V.piece(c,
      B(-94, -304, 188, 138, 10), g(c, 0, -304, 0, -166, '#c9fff0', '#5fd6c4'), 3);
    c.fillStyle = 'rgba(255,255,255,.4)'; Y([[-94, -304], [-30, -304], [-94, -210]])(c); c.fill();
    for (const s of [-1, 1]) { Q.curve(c, [s * 36 - 15, -232, s * 36, -262, s * 36 + 15, -232], 9, '#3a2a5e'); O(s * 66, -214, 11)(c);
      c.fillStyle = '#ff9aa8'; c.fill(); }
    c.beginPath(); c.arc(0, -222, 20, 0.15, 2.99); c.closePath(); c.fillStyle = '#d9493d'; c.fill();
    for (let i = 0; i < 4; i++) V.piece(c, B(-98 + i * 50, -132, 40, 34, 7), ['#ffcf4a', '#ff8a5e', '#7fdc9a', '#7cc8ff'][i], 5);
    V.piece(c, B(-34, -78, 68, 78, [12, 12, 0, 0]), '#fff0d0'); V.piece(c, B(-26, -70, 52, 70, [8, 8, 0, 0]), g(c, 0, -70, 0, 0, '#ffb53e', '#e27f2a'), 3);
  };
  D.towerSide = (c, L, h) => { c.fillStyle = g(c, 0, 0, L, 0, '#5a3cb6', '#33216f'); c.fillRect(0, -h, L, h); for (let i = 0; i < 3;
    i++) for (let j = 0; j < 3; j++) glass(c, 28 + i * 66, -296 + j * 78, 38, 44); };
  D.tree = (c) => {
    V.piece(c, B(-13, -60, 26, 60, 3), g(c, -13, 0, 13, 0, '#b8763f', '#7d4a2c'));
    [[-44, 74, '#2f8f5c', '#1f6e4e'], [-100, 60, '#49b268', '#2b8a58'], [-152, 45, '#74d07a', '#3fa563']].forEach(([y, w, a, b]) => {
      const p = [[0, y - 88], [-w, y]]; for (let i = 0; i < 5; i++) { const x = -w + (i * w * 2) / 5; p.push([x + w * 0.2, y + 15], [x + w * 0.4, y]);
        } V.piece(c, Y(p), g(c, -w, 0, w, 0, a, b), 9);
    });
  };
  const tube = (c, x, w, h, a, b, d) => { // ตัวเก็บประจุทรงกลม มีแสงสะท้อนข้างตัว
    V.piece(c, B(x - w, -h, w * 2, h, [w * 0.5, w * 0.5, 4, 4]), g(c, x - w, 0, x + w, 0, d, a, b, a, d), 8); V.piece(c, O(x, -h + 3, w, w * 0.34), g(c,
      x - w, 0, x + w, 0, '#e6ecf5', '#fff', '#b6c0d6'), 2);
    Q.line(c, [[x - w * 0.5, -h + 3], [x + w * 0.5, -h + 3]], 3, '#8f9ab5'); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(x - w, -h + 34, w * 2,
      14); c.fillStyle = 'rgba(255,255,255,.5)'; B(x - w * 0.55, -h + 58, w * 0.2, h - 84, 5)(c); c.fill();
  };
  D.caps = (c) => { tube(c, -58, 34, 150, '#ff6f9c', '#ffb0c8', '#b93468'); tube(c, 58, 32, 122, '#ffb53e', '#ffe08a', '#c06a1c'); tube(c, 0, 38, 196,
    '#3fa9f0', '#a5dcff', '#1b5fae'); };
  D.car = (c) => { // รถเมาส์
    Q.curve(c, [92, -44, 134, -88, 128, -16, 176, -62], 10, '#4a4270'); Q.curve(c, [92, -46, 134, -90, 128, -18, 176, -64], 4, '#8a80b8');
    c.save(); c.beginPath(); c.moveTo(-106, -20); c.bezierCurveTo(-104, -104, -20, -112, 14, -108); c.bezierCurveTo(78, -102, 104, -66, 104, -20);
      c.closePath(); c.shadowColor = 'rgba(16,6,44,.5)'; c.shadowBlur = 8; c.shadowOffsetY = 4; c.fillStyle = g(c, 0, -108, 0, -20, '#ffffff',
        '#e9e4f6', '#b9aed6'); c.fill(); c.restore();
    const win = g(c, 0, -96, 0, -58, '#d8f6ff', '#58b4e6'); V.piece(c, Y([[-78, -58], [-54, -88], [-12, -96], [-12, -58]]), win, 3); V.piece(c, Y([[2,
      -96], [44, -90], [70, -58], [2, -58]]), win, 3);
    V.piece(c, O(-92, -36, 10), g(c, 0, -46, 0, -26, '#fff6b8', '#ffb53e'), 4); V.piece(c, B(78, -46, 22, 14, 4), '#e2493b', 3);
    for (const x of [-56, 56]) { V.piece(c, O(x, -22, 24), g(c, 0, -46, 0, 2, '#5b5080', '#2a2148'), 6); V.piece(c, O(x, -22, 10), g(c, 0, -32, 0, -12,
      '#ffe08a', '#d18f2a'), 3); }
  };
  D.flowers = (c) => {
    for (const [x, h, k, d] of [[-46, 66, '#ff7fa6', '#d1447a'], [46, 60, '#c39bff', '#7f55d0'], [0, 96, '#ffcf4a', '#e8952a']]) {
      V.piece(c, B(x - 4, -h, 8, h, 2), '#3fa563', 4); V.piece(c, Y([[x, -10], [x + 28, -36], [x + 6, -38]]), '#74d07a', 4); V.piece(c, Y([[x, -4],
        [x - 26, -26], [x - 6, -30]]), '#49b268', 4);
      for (let i = 0; i < 6; i++) V.piece(c, O(x + Math.cos(i * 1.047) * 16, -h + Math.sin(i * 1.047) * 16, 12), g(c, 0, -h - 28, 0, -h + 28, k, d), 4);
        V.piece(c, O(x, -h, 11), '#fff6d8', 4);
    }
  };
  // กรอบหลังเวที เจาะช่องเป็นรูปจอ เห็นเมืองข้างนอก
  D.arch = (c) => {
    c.beginPath(); c.rect(-800, -570, 1600, 570); c.roundRect(-330, -470, 660, 400, 60); c.fillStyle = g(c, 0, -570, 0, 0, '#c8687c', '#f0a08a',
      '#d27a7c'); c.fill('evenodd');
    c.save(); c.beginPath(); c.rect(-800, -570, 1600, 570); c.roundRect(-330, -470, 660, 400, 60); c.clip('evenodd');
    for (let i = 0; i < 20; i++) { c.fillStyle = i % 2 ? 'rgba(255,240,210,.16)' : 'rgba(110,20,60,.1)'; c.fillRect(-800 + i * 80, -570, 80, 570); }
    c.strokeStyle = '#ffcf7a'; c.lineWidth = 17; c.beginPath(); c.roundRect(-342, -482, 684, 424, 70); c.stroke(); c.strokeStyle = '#fff0c4';
      c.lineWidth = 5; c.beginPath(); c.roundRect(-347, -487, 694, 434, 74); c.stroke();
    c.fillStyle = g(c, 0, -54, 0, 0, '#a8583c', '#743726'); c.fillRect(-800, -54, 1600, 54); c.restore();
  };
  D.town = (c) => { const r = Q.rng(6); let x = -760; while (x < 760) { const w = 70 + r() * 70, h = 150 + r() * 190, k = ['#5a4bb8', '#7059cc',
    '#4a3da4'][Math.floor(r() * 3)]; V.piece(c, B(x, -h, w, h + 8, r() > 0.5 ? [24, 24, 0, 0] : 4), k, 9); for (let y = 24 - h; y < -20;
      y += 32) for (let q = x + 13; q < x + w - 22; q += 28) if (r() > 0.42) { c.fillStyle = '#ffd98a'; c.fillRect(q, y, 13, 16); } x += w + 6; } };
  // ผนังข้าง: วอลเปเปอร์ลายเส้นวงจร
  D.wall = (c, L, h) => {
    c.fillStyle = g(c, 0, 0, L, 0, '#e08a80', '#b85f74'); c.fillRect(0, -h, L, h); for (let i = 0; i < L / 90; i++) {
      c.fillStyle = i % 2 ? 'rgba(255,240,210,.16)' : 'rgba(110,20,60,.1)'; c.fillRect(i * 90, -h, 90, h); }
    for (let i = 0; i < L / 180; i++) { const x = 60 + i * 180, y = -150 - (i % 2) * 120; Q.line(c, [[x, -70], [x, y], [x + 50, y - 50], [x + 50,
      y - 130]], 6, 'rgba(255,226,150,.6)'); O(x + 50, y - 138, 11)(c); c.fillStyle = 'rgba(255,207,122,.8)'; c.fill(); }
    c.fillStyle = g(c, 0, -66, 0, 0, '#a8683c', '#6b3f2c'); c.fillRect(0, -66, L, 66); c.fillStyle = '#ffcf7a'; c.fillRect(0, -72, L, 7);
  };
  // พื้นกระเบื้องขัดเงา
  D.floor = (c, w, L) => {
    const n = 14, k = w / n, m = Math.ceil(L / k); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      c.fillStyle = (i + j) % 2 ? '#ffe0b0' : '#d58f66'; c.fillRect(i * k, j * k, k, k); c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 2;
        c.strokeRect(i * k + 3, j * k + 3, k - 6, k - 6); }
    const q = g(c, 0, 0, 0, L, 'rgba(110,30,70,0)', 'rgba(110,30,70,.35)'); c.fillStyle = q; c.fillRect(0, 0, w, L);
  };
  D.roof = (c, w, L) => { c.fillStyle = '#2a2070'; c.fillRect(0, 0, w, L); const r = Q.rng(3); for (let i = 0; i < 70; i++) {
    c.fillStyle = `rgba(255,236,180,${0.3 + r() * 0.6})`; O(r() * w, r() * L, 2 + r() * 4)(c); c.fill(); } };
  // โคมหิ่งห้อย: โคมกระดาษพับ ฝาไม้ขอบทองแบบหน้าต่างในฉาก
  D.lamp = (c, on, spot) => { // spot = ยังหลับ แต่ถูกสปอตไลต์ส่อง
   
    const P = V.piece, I = '#4a2f52', wood = (y, h) => g(c, 0, y, 0, y + h, on || spot ? '#ffdc8c' : '#c9a08c',
      on ? '#c9782f' : spot ? '#b8704a' : '#80586e'); V.piece(c, B(-3,
      40, 6, 20, 2), on ? '#e2553f' : '#7d5a80', 3);
    P(c, O(0, 60, 6), on ? '#ffcf4a' : '#a58aa8', 3); if (on || spot) { c.save(); c.shadowColor = on ? '#ffb93e' : '#ffe9b8';
      c.shadowBlur = on ? 26 : 34; O(0, 0, 43, 37)(c);
      c.fillStyle = '#ffd05a'; c.fill(); c.restore(); }
    P(c, O(0, 0, 43, 37), on ? g(c, 0, -37, 0, 37, '#fff7c4', '#ffd662', '#ff9f35') : g(c, 0, -37, 0, 37, ...(spot ? ['#fffdf2', '#ffe6cc',
      '#d9a3a0'] : ['#f3dfe0', '#cdb0c6', '#94779f'])), 6);
    c.save(); O(0, 0, 43, 37)(c); c.clip(); for (const [w, k] of [[43, 0.1], [31, 0.1], [17, 0.09]]) for (const s of [-1, 1]) {
      c.fillStyle = on ? `rgba(214,96,20,${k * 1.5})` : `rgba(70,30,90,${k * 1.4})`; c.beginPath(); c.ellipse(0, 0, w, 40, 0, 0, 7); c.ellipse(s * -3,
        0, w - 3, 40, 0, 0, 7); c.fill('evenodd'); }
    c.fillStyle = 'rgba(255,255,255,.4)'; O(-17, -19, 13, 7)(c); c.fill(); c.restore();
    P(c, B(-21, -45, 42, 12, 4), wood(-45, 12), 5); P(c, B(-12, -53, 24, 9, 3), wood(-53, 9), 3); P(c, B(-19, 32, 38, 11, 4), wood(32, 11), 4);
      c.lineCap = 'round'; c.strokeStyle = I;
    for (const e of [-1, 1]) { if (on) { O(e * 13, -4, 4.4, 7.6)(c); c.fillStyle = I; c.fill(); O(e * 13 - 1.3, -7, 1.7, 2.3)(c); c.fillStyle = '#fff';
      c.fill(); O(e * 25, 7, 5.4, 4)(c); c.fillStyle = 'rgba(240,90,70,.6)'; c.fill(); } else { c.beginPath(); c.arc(e * 14, -6, 6.4, 0.35, 2.8);
        c.lineWidth = 4; c.stroke(); } }
    c.beginPath(); if (on) { c.arc(0, 7, 7.5, 0.1, 3.04); c.closePath(); c.fillStyle = '#c23b3f'; c.fill(); } else { c.arc(0, 11, 3, 0, 7);
      c.lineWidth = 3; c.stroke(); }
  };
})();
