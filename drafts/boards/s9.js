(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s9, icons = (c, l,
    sel) => l.forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t, i === sel, '#fff'));
  const app = (c, fn, pic, title) => K.win(c, 190, 108, 960, 534, title || 'ทำป้าย', 'paint', (d, w, h) => { d.fillStyle = '#eef1f6'; d.fillRect(0, 0, w,
    62); ['ไฟล์', 'รูปภาพ', 'ตัวหนังสือ'].forEach((t, i) => K.ui(d, t, 26 + i * 118, 42, 26)); B(w - 164, 9, 144, 45, 8)(d); d.fillStyle = '#2f7fe0';
    d.fill(); K.ui(d, 'บันทึก', w - 92, 41, 26, '#fff', 'center'); d.fillStyle = '#dfe5ee'; d.fillRect(0, 62, w, h); d.fillStyle = '#f7f9fc';
    d.fillRect(0, 62, 190, h); [D.catDraw, D.carDraw, D.starDraw].forEach((f, i) => { d.save(); d.translate(95, 132 + i * 126);
    if (pic && !i) d.globalAlpha = 0.35; f(d); d.restore(); }); B(230, 92, w - 270, h - 124, 8)(d); d.fillStyle = '#fffdf4'; d.fill(); fn(d); });
  K.add('s9z1', null, (b) => b.desk(['เปิดโปรแกรมทำป้าย แล้วพิมพ์ชื่อเล่น', 1], (c) => { K.running = ['paint']; K.lang = 'ไทย'; icons(c, [['pc',
    'พีซีเครื่องนี้'], ['folder', 'งานของฉัน'], ['paint', 'ทำป้าย']], 2); app(c, (d) => { d.save(); d.setLineDash([10, 8]); d.lineWidth = 3;
    d.strokeStyle = '#2f7fe0'; B(290, 124, 400, 84, 6)(d); d.stroke(); d.restore(); K.text(d, 'ฉันชื่อ ส้ม', 314, 184, 50, '#c9502c', 'left');
    d.fillStyle = '#1d2433'; d.fillRect(556, 138, 4, 58); K.ui(d, 'พิมพ์สิ่งที่ชอบ', 314, 278, 32, '#a9b2c4'); K.ui(d, 'HELLO', 314, 362, 32, '#a9b2c4');
    }); K.cursor(c, 780, 340); }));
  K.add('s9z2', null, (b) => b.desk(['ลากรูปมาวาง ตั้งชื่อ แล้วบันทึก', 3], (c) => { K.running = ['paint']; K.lang = 'ENG'; icons(c, [['pc',
    'พีซีเครื่องนี้'], ['folder', 'งานของฉัน'], ['paint', 'ทำป้าย']]); app(c, (d) => { K.text(d, 'ฉันชื่อ ส้ม', 314, 184, 50, '#c9502c', 'left');
    K.text(d, 'ชอบแมว', 314, 284, 40, K.PLUM, 'left'); K.text(d, 'HELLO', 314, 380, 48, '#2f7a9a', 'left'); d.save(); d.translate(730, 280); d.scale(1.9,
    1.9); d.globalAlpha = 0.85; D.catDraw(d); d.restore(); }, 1, 'ป้ายของส้ม'); b.arrow([330, 270, 560, 200, 800, 372], '#2f7fe0'); K.cursor(c, 926, 446); }));
  const PO = D.poster, cast = [['chick', -600, 1.6], ['mole', -300, 1.6], ['snail', 270, 1.65], ['owl', 640, 1.6], ['worm', -400, 1.08], ['hamster', 235,
    1.1], ['crab', 420, 1.1], ['octo', 20, 1.62]];
  K.add('s9z3', T, (b) => { // เปิดไฟล์กลับมา ป้ายขึ้นกลางเมือง
    b.dark(0); b.actor('wab', 'happy', 350, 1.15, 122, 12); b.friend('hamster', 'awake', -400, 1.15, 1.05); b.later(() => { const c = b.c;
      for (const x of [520, 760]) Q.line(c, [[x, 90], [x, 230]], 5, '#d9a878'); }); b.target(PO, 640, 330, 128, { box: 360 }); b.wib(420, 440, 'happy');
      b.burst(640, 330, 0.45, 210); b.burst(640, 330, 0.3, 160); b.mouse(); b.goal('ป้ายของเธอขึ้นกลางเมืองแล้ว!', () => {}, 0, 0);
  });
  K.add('s9z4', T, (b) => { // ฉากจบ: เพื่อนทุกด่านออกมาโค้ง
    b.dark(0); cast.sort((x, y) => y[2] - x[2]).forEach(([n, X, z], i) => b.friend(n, 'awake', X, z, 1.05, (i % 2) * 14)); b.actor('wib', 'happy', -80,
      1.12, 136, 16); b.actor('wab', 'happy', 80, 1.12, 136, 4);
    b.top((c = b.c) => { c.drawImage(S.title || (S.title = Art.paperUI.title([['เมือง', ['#fff6c0', '#ffc23e']], ['ตื่น', ['#ffd2b8', '#f2705a']],
      ['แล้ว!', ['#dcfff4', '#5fd0c4']]], 96, 900, 210)), 190, 66, 900, 210); }); for (const [x, y] of [[300, 330], [980, 320], [640, 350]]) b.burst(x, y,
      0.4, 70); K.card && b.top((c = b.c) => { K.card(c, 470, 648, 340, 62, 'go'); K.text(c, 'ดูใบสรุปวันนี้', 640, 690, 31); });
  }); const S = {};
})();
