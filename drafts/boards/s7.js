(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s7, SEA = Art.sets.s7sea,
    LAT = "'Noto Sans Thai Looped', sans-serif", LINK = '#1f6fc0';
  const isle = (c) => { c.translate(0, 46); c.scale(0.5, 0.5); D.isle('coco')(c); }, CH = (() => { const f = D.browserBoat('Google', 'Chrome', ['#6cc08a',
    '#2f8a5c']); return (c) => { c.translate(0, 160); f(c); }; })(), ED = (() => { const f = D.browserBoat('Microsoft', 'Edge', ['#7cc8ff', '#2f78b8']);
    return (c) => { c.translate(0, 160); f(c); }; })();
  K.add('s7z1', SEA, (b) => { // เบราว์เซอร์คือเรือ ลำไหนก็ไปเกาะเดียวกัน
    b.dark(0.25); b.friend('crab', 'awake', 0, 1.12, 0.95); b.target(CH, 392, 400, 100, { box: 360 }); b.target(ED, 888, 400, 100, { box: 360 });
      b.actor('wab', 'happy', 425, 1.04, 100);
    b.top((c = b.c) => { K.card(c, 510, 112, 260, 150, 'cream'); K.text(c, 'เรือไปอินเทอร์เน็ต', 640, 152, 26); K.text(c, 'เรียกว่า', 640, 192, 26);
      K.text(c, 'เบราว์เซอร์', 640, 240, 40, '#c9502c'); }); b.wib(470, 460, 'happy'); b.mouse('double'); b.sign(392, 220, 'up', 'เคาะ 2 ที', 'double');
      b.goal('ขึ้นเรือไปเกาะมะพร้าว', isle, 1, 2);
  });
  const S1 = D.linkSign('หน้าแรก'), S2 = D.linkSign('ผลไม้', 1), S3 = D.linkSign('แผนที่');
  K.add('s7z2', SEA, (b) => { // เว็บไซต์คือเกาะ หนึ่งเกาะมีหลายหน้า
    b.dark(0.25); b.prop(D.bigIsle, 0, 1.3, 1.15, { w: 880, h: 220 }); const palm = (c) => { c.scale(1.9, 1.9); D.isle('coco')(c); }; b.prop(palm, -10,
      1.45, 1, { w: 420, h: 400, y: 110 }); b.friend('crab', 'awake', -410, 1.06, 0.9); b.actor('wab', 'happy', 430, 1.06, 100);
    b.target(S1, 420, 420, 100); b.target(S2, 640, 440, 100, { halo: 130 }); b.target(S3, 856, 420, 100); b.top((c = b.c) => { K.card(c, 214, 112, 300,
      132, 'cream'); K.text(c, 'เกาะมะพร้าว', 364, 156, 34, '#c9502c'); K.text(c, '1 เว็บไซต์ มี 3 หน้า', 364, 208, 28); });
    b.wib(684, 456, 'happy'); b.mouse('left'); b.sign(640, 392, 'up', 'ไปหน้าผลไม้', 'left'); b.goal('เที่ยวให้ครบทุกหน้า', isle, 1, 3);
  });
  const urlBar = (c, x, y, w, parts, s) => { P(c, B(x, y, w, 76, 38), '#fff', 5); c.lineWidth = 4; c.strokeStyle = '#ffcf7a'; B(x, y, w, 76, 38)(c);
    c.stroke(); let u = x + 34; parts.forEach(([t, k]) => { c.font = `700 ${s}px ${LAT}`; c.textAlign = 'left'; c.fillStyle = k; c.fillText(t, u, y + 54);
    u += c.measureText(t).width; }); return u; };
  K.add('s7z3', T, (b) => { // URL คือที่อยู่เกาะ
    b.dark(0.4); b.glow(640, 280, 900); b.actor('wab', 'happy', -700, 1.72, 104); b.friend('crab', 'awake', 700, 1.72, 0.9);
    b.top((c = b.c) => { K.card(c, 296, 108, 688, 296, 'cream', 18); K.text(c, 'ที่อยู่เว็บ เรียกว่า URL', 640, 156, 34, '#a8583c'); const e = urlBar(c,
      330, 184, 620, [['coco.test', '#c9502c'], ['/', K.PLUM], ['fru', LINK], ['it', 'rgba(31,111,192,.3)']], 52); void e;
      Q.line(c, [[364, 276], [364, 288], [594, 288], [594, 276]], 5, '#c9502c'); Q.line(c, [[622, 276], [622, 288], [728, 288], [728, 276]], 5, LINK);
        K.text(c, 'ชื่อเกาะ', 479, 334, 34, '#c9502c'); K.text(c, 'หน้าไหน', 676, 334, 34, LINK); K.text(c, 'พิมพ์ถูกทุกตัว ถึงไปถูกเกาะ', 640, 384, 27); });
    b.keys({ hot: ['i'], lang: 'en' }); b.goal('พิมพ์ที่อยู่ไปเกาะ', isle, 2, 3);
  });
  K.add('s7z4', SEA, (b) => { // เว็บค้นหาคือประภาคาร
    b.dark(0.3); b.prop(D.lighthouse, 420, 1.3, 1.2, { h: 390 }); b.friend('crab', 'awake', -405, 1.03, 0.8); b.actor('wab', 'happy', 250, 1.06, 100);
    b.top((c = b.c) => { c.save(); c.globalAlpha = 0.45; Y([[930, 176], [300, 108], [300, 300]])(c); c.fillStyle = '#fff2a0'; c.fill(); c.restore(); P(c,
      B(250, 116, 560, 68, 34), '#fff', 6); c.lineWidth = 6; c.strokeStyle = K.PLUM; O(288, 147, 12)(c); c.stroke(); Q.line(c, [[297, 157], [308, 168]],
      6, K.PLUM); K.text(c, 'เกาะ มะพร้าว', 326, 162, 33, K.PLUM, 'left');
      [['เกาะมะพร้าว', 'coco.test', 'ทะเล ต้นมะพร้าว', 1], ['ขนมมะพร้าว', 'khanom.test', 'วิธีทำขนม', 0], ['ตุ๊กตามะพร้าว', 'toy.test', 'ร้านขายของเล่น',
        0]].forEach(([t, u, d, on], i) => { const y = 206 + i * 112; K.card(c, 250, y, 560, 98, on ? 'go' : 'cream', 14); K.text(c, t, 276, y + 42, 32,
        LINK, 'left'); const w = K.width(c, t, 32); Q.line(c, [[276, y + 51], [276 + w, y + 51]], 3, LINK); K.text(c, u, 786, y + 40, 24, '#3a7a5a',
        'right', LAT); K.text(c, d, 276, y + 84, 25, K.PLUM, 'left'); }); });
    b.wib(506, 264, 'happy'); b.mouse('left'); b.goal('ไม่รู้ที่อยู่ ถามประภาคาร', isle, 1, 3);
  });
  K.add('s7z5', null, (b) => b.desk(['เปิดเบราว์เซอร์ แล้วค้นหา เกาะมะพร้าว', 2], (c) => { // จอจริง: ช่องที่อยู่ กับช่องค้นหา
    K.running = ['web']; [['web', 'Chrome'], ['web', 'Edge'], ['bin', 'ถังขยะ']].forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t, i === 0, '#fff'));
    K.win(c, 190, 108, 990, 536, 'แท็บใหม่', 'web', (d, w, h) => { d.fillStyle = '#eef1f6'; d.fillRect(0, 0, w, 62); Q.line(d, [[46, 31], [24, 31]], 3.4,
      '#1d2433'); Q.line(d, [[33, 22], [24, 31], [33, 40]], 3.4, '#1d2433'); B(78, 10, w - 108, 42, 21)(d); d.fillStyle = '#fff'; d.fill(); K.ui(d,
      'พิมพ์ที่อยู่เว็บ หรือคำค้นหา', 104, 40, 24, '#8a94a8');
      ['ค้น', 'หา', 'เว็บ'].reduce((x, t, i) => { d.font = "700 68px 'Noto Sans Thai Looped'"; d.textAlign = 'left'; d.fillStyle = ['#c9502c', '#2f7a9a',
        '#3a8a4a'][i]; d.fillText(t, x, 196); return x + d.measureText(t).width; }, w / 2 - 128); B(w / 2 - 300, 236, 600, 64, 32)(d);
        d.fillStyle = '#fff'; d.fill(); d.lineWidth = 3; d.strokeStyle = '#2f7fe0'; d.stroke(); d.strokeStyle = '#5a6377'; d.lineWidth = 3.4;
        O(w / 2 - 266, 265, 9)(d); d.stroke(); Q.line(d, [[w / 2 - 259, 272], [w / 2 - 251, 281]], 3.4, '#5a6377'); K.ui(d, 'เกาะมะพร้าว', w / 2 - 234,
        279, 30); B(w / 2 - 82, 334, 164, 54, 8)(d); d.fillStyle = '#eef1f6'; d.fill(); K.ui(d, 'ค้นหา', w / 2, 370, 26, '#1d2433', 'center'); });
    K.cursor(c, 704, 520);
  }));
})();
