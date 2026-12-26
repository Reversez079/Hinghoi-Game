(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s8, SEA = Art.sets.s8bay,
    isle = (k) => { const f = D.isle(k); return (c) => { c.translate(0, 60); f(c); }; }, cr = (c) => { const f = Art.friend('octo', 'awake');
      c.drawImage(f.img, -58, -66, 116, 116); };
  K.add('s8z1', T, (b) => { // รหัสลับ ไม่บอกใคร
    b.dark(0.35); b.prop(D.ship, 330, 1.75, 1.35, { w: 420, h: 380 }); b.prop(D.booth, -290, 1.4, 1.35); b.prop(D.barrel, 470, 1.15, 1);
      b.friend('octo', 'awake', -290, 1.4, 0.78, 150); b.actor('wab', 'happy', -130, 1.12, 118); const pr = (c) => { c.translate(0, 60); D.parrot(c); };
        b.target(pr, 1052, 470, 105);
    b.top((c = b.c) => { K.card(c, 500, 128, 330, 178, 'cream'); K.text(c, 'บัตรขึ้นเรือ', 524, 170, 28, K.PLUM, 'left'); P(c, B(524, 186, 282, 46, 9),
      '#fff', 2); K.text(c, 'ชื่อ  firefly', 540, 219, 26, K.PLUM, 'left'); P(c, B(524, 242, 282, 46, 9), '#fff', 2); K.text(c, 'รหัส', 540, 275, 26,
        K.PLUM, 'left'); for (let i = 0; i < 4; i++) { O(622 + i * 26, 266, 7)(c); c.fillStyle = K.PLUM; c.fill(); } K.card(c, 862, 250, 236, 64,
          'cream', 26); K.text(c, 'รหัสอะไรเหรอ?', 980, 293, 27); Y([[1010, 312], [1040, 312], [1036, 340]])(c); c.fillStyle = '#ffe2b4'; c.fill();
            K.card(c, 650, 408, 210, 66, 'go'); K.text(c, 'ไม่บอก', 755, 453, 32); }); b.wib(846, 462, 'happy'); b.mouse('left');
              b.goal('ใส่รหัส แล้วขึ้นเรือ', () => {}, 0, 0);
  });
  K.add('s8z2', SEA, (b) => { // แท็บคือธง
    b.dark(0.3); b.prop(D.ship, -310, 1.5, 1.1, { w: 420, h: 380 }); b.friend('octo', 'awake', 420, 1.15, 1); b.actor('wab', 'normal', 270, 1.15, 104);
    b.top((c = b.c) => { [['ภูเขาไฟ', 332, 0], ['มะพร้าว', 536, 1], ['ต้นสน', 740, 0]].forEach(([t, x, on]) => { K.card(c, x, 124, 192, 72,
      on ? 'go' : 'cream', 14); K.text(c, t, x + 18, 168, 27, K.PLUM, 'left'); Q.line(c, [[x + 160, 150], [x + 174, 164]], 4, K.PLUM); Q.line(c,
        [[x + 174, 150], [x + 160, 164]], 4, K.PLUM); }); K.card(c, 300, 186, 680, 300, 'cream', 18); K.card(c, 324, 206, 64, 54, 'nav', 12); Q.line(c,
          [[370, 233], [342, 233]], 6, '#fff'); Q.line(c, [[354, 221], [342, 233], [354, 245]], 6, '#fff'); P(c, B(406, 206, 550, 54, 27), '#fff', 2);
            K.text(c, 'เกาะมะพร้าว', 434, 243, 27, K.PLUM, 'left'); c.save(); c.beginPath(); c.roundRect(324, 276, 632, 190, 12); c.clip();
              c.fillStyle = g(c, 0, 276, 0, 466, '#a8dcff', '#4a9ad0'); c.fillRect(324, 276, 632, 190); c.translate(500, 460); c.scale(0.8, 0.8);
                D.isle('coco')(c); c.restore(); K.text(c, 'มีมะพร้าว 12 ลูก', 780, 380, 32, '#fff'); });
    b.wib(910, 164, 'happy'); b.mouse('left'); b.goal('เปิด 3 เกาะ แล้วปิดที่ไม่ไป', () => {}, 0, 0);
  });
  K.add('s8z3', SEA, (b) => { // คัดลอกจากเว็บไปวางในบันทึก
    b.dark(0.3); b.friend('octo', 'awake', 20, 1.05, 0.95); b.actor('wab', 'happy', 430, 1.05, 104);
    b.top((c = b.c) => { K.card(c, 214, 118, 420, 314, 'cream', 16); K.text(c, 'เกาะมะพร้าว', 240, 166, 32, '#c9502c', 'left'); c.fillStyle = '#a8d0ff';
      B(236, 188, 344, 52, 6)(c); c.fill(); K.text(c, 'มีมะพร้าว 12 ลูก', 244, 226, 32, K.PLUM, 'left'); K.text(c, 'น้ำใส มีปูเยอะ', 244, 284, 30,
      'rgba(107,47,60,.6)', 'left'); c.save(); c.translate(530, 418); c.scale(0.62, 0.62); D.isle('coco')(c); c.restore();
      K.card(c, 686, 118, 380, 314, 'cream', 16); K.text(c, 'การ์ดเชิญ', 712, 166, 32, '#2f7a9a', 'left'); c.save(); c.setLineDash([10, 8]);
        c.lineWidth = 4; c.strokeStyle = '#2f7fe0'; B(706, 188, 338, 52, 6)(c); c.stroke(); c.restore(); K.text(c, 'มีมะพร้าว 12 ลูก', 716, 226, 32,
        'rgba(107,47,60,.4)', 'left'); K.text(c, 'เอามาจาก coco.test', 712, 396, 27, '#a8583c', 'left');
      [[318, 'C', 'คัดลอก', 'on'], [778, 'V', 'วาง', 'hot']].forEach(([x, k, t, st]) => { K.card(c, x - 16, 462, 218, 124, 'nav'); K.key(c, x, 510, 92,
        62, 'Ctrl', null, st); K.text(c, '+', x + 103, 552, 34, '#ffe9a0'); K.key(c, x + 120, 510, 66, 62, k, null, st); K.text(c, t, x + 92, 498, 28,
        '#ffe9a0'); }); });
    b.arrow([560, 206, 640, 176, 694, 206]); b.goal('คัดลอกไปวางในการ์ดเชิญ', cr, 1, 3);
  });
  K.add('s8z4', null, (b) => b.desk(['มีป้ายแปลกโผล่มา ทำยังไงดี', 3], (c) => { // ป้ายหลอก
    K.running = ['web']; K.item(c, 'pc', 82, 136, 'พีซีเครื่องนี้', 0, '#fff'); K.item(c, 'bin', 82, 264, 'ถังขยะ', 0, '#fff'); K.win(c, 190, 112, 940,
      524, 'เกาะมะพร้าว', 'web', (d, w, h) => { d.fillStyle = '#eef1f6'; d.fillRect(0, 0, w, 58); Q.line(d, [[46, 29], [24, 29]], 3.4, '#1d2433');
        Q.line(d, [[33, 20], [24, 29], [33, 38]], 3.4, '#1d2433'); B(74, 9, w - 100, 40, 20)(d); d.fillStyle = '#fff'; d.fill(); K.ui(d,
          'coco.test', 96, 38, 24, '#5a6377'); d.fillStyle = g(d, 0, 58, 0, h, '#bfe6ff', '#5aa8dc'); d.fillRect(0, 58, w, h); d.save();
            d.translate(190, 440); d.scale(1.5, 1.5); D.isle('coco')(d); d.restore(); }, { back: 1 });
    c.save(); c.shadowColor = 'rgba(8,14,40,.5)'; c.shadowBlur = 30; B(470, 230, 540, 300, 12)(c); c.fillStyle = '#fff3b0'; c.fill(); c.restore();
      B(470, 230, 540, 46, [12, 12, 0, 0])(c); c.fillStyle = '#e2493b'; c.fill(); B(958, 230, 52, 46, [0, 12, 0, 0])(c); c.fillStyle = '#a82a26';
        c.fill(); Q.line(c, [[976, 245], [992, 261]], 3, '#fff'); Q.line(c, [[992, 245], [976, 261]], 3, '#fff');
    K.ui(c, 'คุณได้รางวัลใหญ่!!', 740, 350, 40, '#c9302c', 'center', 700); K.ui(c, 'กดรับ แล้วบอกรหัสของคุณ', 740, 396, 28, '#1d2433', 'center'); B(630,
      424, 220, 66, 33)(c); c.fillStyle = '#3fa563'; c.fill(); K.ui(c, 'กดรับเลย', 740, 468, 32, '#fff', 'center', 700); b.top(() => { K.card(c, 850,
        562, 256, 62, 'nav', 16); K.text(c, 'เรียกผู้ใหญ่', 978, 604, 30, '#fff'); }); K.cursor(c, 984, 254);
  }));
})();
