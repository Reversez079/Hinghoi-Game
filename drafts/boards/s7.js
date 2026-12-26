(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s7, SEA = Art.sets.s7sea,
    isle = (k) => { const f = D.isle(k); return (c) => { c.translate(0, 60); f(c); }; }, cr = (c) => { const f = Art.friend('crab', 'awake');
      c.drawImage(f.img, -58, -66, 116, 116); };
  K.add('s7z1', T, (b) => { // รหัสลับ ไม่บอกใคร
    b.dark(0.35); b.prop(D.ship, 330, 1.75, 1.35, { w: 420, h: 380 }); b.prop(D.booth, -290, 1.4, 1.35); b.prop(D.barrel, 470, 1.15, 1);
      b.friend('crab', 'awake', -290, 1.4, 0.78, 150); b.actor('wab', 'happy', -130, 1.12, 118); const pr = (c) => { c.translate(0, 60); D.parrot(c); };
        b.target(pr, 1052, 470, 105);
    b.top((c = b.c) => { K.card(c, 500, 128, 330, 178, 'cream'); K.text(c, 'บัตรขึ้นเรือ', 524, 170, 28, K.PLUM, 'left'); P(c, B(524, 186, 282, 46, 9),
      '#fff', 2); K.text(c, 'ชื่อ  firefly', 540, 219, 26, K.PLUM, 'left'); P(c, B(524, 242, 282, 46, 9), '#fff', 2); K.text(c, 'รหัส', 540, 275, 26,
        K.PLUM, 'left'); for (let i = 0; i < 4; i++) { O(622 + i * 26, 266, 7)(c); c.fillStyle = K.PLUM; c.fill(); } K.card(c, 862, 250, 236, 64,
          'cream', 26); K.text(c, 'รหัสอะไรเหรอ?', 980, 293, 27); Y([[1010, 312], [1040, 312], [1036, 340]])(c); c.fillStyle = '#ffe2b4'; c.fill();
            K.card(c, 650, 408, 210, 66, 'go'); K.text(c, 'ไม่บอก', 755, 453, 32); }); b.wib(846, 462, 'happy'); b.mouse('left');
              b.goal('ใส่รหัส แล้วขึ้นเรือ', () => {}, 0, 0);
  });
  K.add('s7z2', SEA, (b) => { // ค้นหาบนใบเรือ
    b.dark(0.3); b.prop(D.ship, 0, 1.3, 1.25, { w: 420, h: 380 }); b.friend('crab', 'awake', -170, 1.28, 0.7, 118); b.actor('wab', 'happy', 90, 1.28, 96, 74);
    b.top((c = b.c) => { K.card(c, 420, 112, 440, 70, 'cream', 35); c.lineWidth = 6; c.strokeStyle = K.PLUM; O(458, 143, 12)(c); c.stroke(); Q.line(c,
      [[467, 153], [478, 165]], 6, K.PLUM); K.text(c, 'เกาะมะพร้าว', 494, 159, 32, K.PLUM, 'left'); c.fillStyle = '#d9493d'; c.fillRect(694, 130, 4,
        36); [['เกาะภูเขาไฟ', 'volcano', 196], ['เกาะมะพร้าว', 'coco', 520], ['เกาะต้นสน', 'pine', 844]].forEach(([t, k, x], i) => { K.card(c, x, 204,
          240, 158, i === 1 ? 'go' : 'cream'); c.save(); c.translate(x + 120, 316); c.scale(0.5, 0.5); D.isle(k)(c); c.restore(); K.text(c, t, x + 120,
            350, 27); }); });
    b.wib(752, 318, 'happy'); b.mouse('left'); b.goal('หาเกาะมะพร้าวให้กัปตัน', cr, 1, 3);
  });
  K.add('s7z3', SEA, (b) => { // แท็บคือธง
    b.dark(0.3); b.prop(D.ship, -310, 1.5, 1.1, { w: 420, h: 380 }); b.friend('crab', 'awake', 420, 1.15, 1); b.actor('wab', 'normal', 270, 1.15, 104);
    b.top((c = b.c) => { [['ภูเขาไฟ', 332, 0], ['มะพร้าว', 536, 1], ['ต้นสน', 740, 0]].forEach(([t, x, on]) => { K.card(c, x, 124, 192, 72,
      on ? 'go' : 'cream', 14); K.text(c, t, x + 18, 168, 27, K.PLUM, 'left'); Q.line(c, [[x + 160, 150], [x + 174, 164]], 4, K.PLUM); Q.line(c,
        [[x + 174, 150], [x + 160, 164]], 4, K.PLUM); }); K.card(c, 300, 186, 680, 300, 'cream', 18); K.card(c, 324, 206, 64, 54, 'nav', 12); Q.line(c,
          [[370, 233], [342, 233]], 6, '#fff'); Q.line(c, [[354, 221], [342, 233], [354, 245]], 6, '#fff'); P(c, B(406, 206, 550, 54, 27), '#fff', 2);
            K.text(c, 'เกาะมะพร้าว', 434, 243, 27, K.PLUM, 'left'); c.save(); c.beginPath(); c.roundRect(324, 276, 632, 190, 12); c.clip();
              c.fillStyle = g(c, 0, 276, 0, 466, '#a8dcff', '#4a9ad0'); c.fillRect(324, 276, 632, 190); c.translate(500, 460); c.scale(0.8, 0.8);
                D.isle('coco')(c); c.restore(); K.text(c, 'มีมะพร้าว 12 ลูก', 780, 380, 32, '#fff'); });
    b.wib(910, 164, 'happy'); b.mouse('left'); b.goal('เปิด 3 เกาะ แล้วปิดที่ไม่ไป', () => {}, 0, 0);
  });
  K.add('s7z4', null, (b) => b.desk(['มีป้ายแปลกโผล่มา ทำยังไงดี', 3], (c) => { // ป้ายหลอก
    K.running = ['web']; K.item(c, 'pc', 82, 136, 'พีซีเครื่องนี้', 0, '#fff'); K.item(c, 'bin', 82, 264, 'ถังขยะ', 0, '#fff'); K.win(c, 190, 112, 940,
      524, 'เกาะมะพร้าว', 'web', (d, w, h) => { d.fillStyle = '#eef1f6'; d.fillRect(0, 0, w, 58); Q.line(d, [[46, 29], [24, 29]], 3.4, '#1d2433');
        Q.line(d, [[33, 20], [24, 29], [33, 38]], 3.4, '#1d2433'); B(74, 9, w - 100, 40, 20)(d); d.fillStyle = '#fff'; d.fill(); K.ui(d,
          'coconut-island', 96, 38, 24, '#5a6377'); d.fillStyle = g(d, 0, 58, 0, h, '#bfe6ff', '#5aa8dc'); d.fillRect(0, 58, w, h); d.save();
            d.translate(190, 440); d.scale(1.5, 1.5); D.isle('coco')(d); d.restore(); }, { back: 1 });
    c.save(); c.shadowColor = 'rgba(8,14,40,.5)'; c.shadowBlur = 30; B(470, 230, 540, 300, 12)(c); c.fillStyle = '#fff3b0'; c.fill(); c.restore();
      B(470, 230, 540, 46, [12, 12, 0, 0])(c); c.fillStyle = '#e2493b'; c.fill(); B(958, 230, 52, 46, [0, 12, 0, 0])(c); c.fillStyle = '#a82a26';
        c.fill(); Q.line(c, [[976, 245], [992, 261]], 3, '#fff'); Q.line(c, [[992, 245], [976, 261]], 3, '#fff');
    K.ui(c, 'คุณได้รางวัลใหญ่!!', 740, 350, 40, '#c9302c', 'center', 700); K.ui(c, 'กดรับ แล้วบอกรหัสของคุณ', 740, 396, 28, '#1d2433', 'center'); B(630,
      424, 220, 66, 33)(c); c.fillStyle = '#3fa563'; c.fill(); K.ui(c, 'กดรับเลย', 740, 468, 32, '#fff', 'center', 700); b.top(() => { K.card(c, 850,
        562, 256, 62, 'nav', 16); K.text(c, 'เรียกผู้ใหญ่', 978, 604, 30, '#fff'); }); K.cursor(c, 984, 254);
  }));
})();
