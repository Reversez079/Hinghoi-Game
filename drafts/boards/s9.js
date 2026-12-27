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

  // ส่วนที่เพิ่ม: ป้ายเล่นซ้ำ 4 แบบ งานของคนที่สอง ปุ่มขอคำใบ้ เปิดไฟล์ และใบสรุป
  const PL = K.PLUM, RED = '#c9502c', TEAL = '#2f7a9a', DIM = '#a9b2c4', FR = ['chick', 'mole', 'snail', 'worm', 'owl', 'hamster', 'crab', 'octo'],
    DESK = [['pc', 'พีซีเครื่องนี้'], ['folder', 'งานของฉัน'], ['paint', 'ทำป้าย']], none = () => {};
  const pic = (c, w, x, y, h) => Art.story(c, w, x, y, h / 130), face = (n, s) => (c, x, y) => K.face(c, n, x, y, s);
  const dash = (c, x, y, w, h) => { c.save(); c.setLineDash([10, 8]); c.lineWidth = 3; c.strokeStyle = '#2f7fe0'; B(x, y, w, h, 6)(c); c.stroke();
    c.restore(); };
  const caret = (c, x, y, h) => { c.fillStyle = '#1d2433'; c.fillRect(x, y, 4, h); };
  // หน้าต่างทำป้าย: tray = รูปแถบซ้าย [(c, x, y)] h = สูง  ข้างในวาดบนพื้นที่กว้าง 960
  const maker = (c, title, tray, fn, h) => K.win(c, 190, 104, 960, h || 540, title, 'paint', (d, w, H) => { d.fillStyle = '#eef1f6'; d.fillRect(0, 0, w, 62);
    ['ไฟล์', 'รูปภาพ', 'ตัวหนังสือ'].forEach((t, i) => K.ui(d, t, 26 + i * 118, 42, 26)); B(w - 164, 9, 144, 45, 8)(d); d.fillStyle = '#2f7fe0'; d.fill();
    K.ui(d, 'บันทึก', w - 92, 41, 26, '#fff', 'center'); d.fillStyle = '#dfe5ee'; d.fillRect(0, 62, w, H);
    d.fillStyle = '#f7f9fc'; d.fillRect(0, 62, 190, H); tray.forEach((f, i) => f(d, 50 + (i % 2) * 90, 116 + (i >> 1) * 104));
      B(214, 84, w - 238, H - 106, 8)(d); d.fillStyle = '#fffdf4'; d.fill(); fn(d); });
  const things = (...w) => w.map((t) => (c, x, y) => pic(c, t, x, y + 40, t === 'แมว' ? 56 : 74));
  // แถบบอกงานของสองคน อยู่ใต้หน้าต่าง
  const pair = (b, wib, wab) => b.top((c = b.c) => [[wib, '#ffd86a', 'เมาส์'], [wab, '#9adcf4', 'แป้น']].forEach(([t, k, n], i) => { const y = 566 + i * 44;
    P(c, B(190, y, 92, 40, 11), k, 5); K.text(c, n, 236, y + 29, 25); P(c, B(290, y, K.width(c, t, 25) + 34, 40, 11), '#fff6e2', 5);
    K.text(c, t, 307, y + 29, 25, PL, 'left'); }));
  // ป้ายย่อบนการ์ด
  const mini = { me: (c) => { K.text(c, 'ฉันชื่อ ส้ม', 0, -26, 29, RED); K.text(c, 'HELLO', -40, 40, 25, TEAL); K.small(c, D.catDraw, 58, 24, 0.8); },
    pal: (c) => { K.text(c, 'เพื่อนชื่อ ฮูก', 0, -26, 27, RED); K.text(c, 'HI', -46, 40, 27, TEAL); K.face(c, 'owl', 50, 16, 96); },
    menu: (c) => { K.text(c, 'ร้านขนม', 0, -30, 27, RED); [['กล้วย', '5'], ['ไข่', '8']].forEach(([w, n], i) => { pic(c, w, -62, 24 + i * 36, 40);
      K.text(c, w, -38, 18 + i * 36, 23, PL, 'left'); K.text(c, n, 72, 18 + i * 36, 25, TEAL); }); },
    school: (c) => { K.text(c, 'งานกีฬาสี', 0, -26, 28, RED); K.text(c, '9:00', -46, 38, 27, TEAL); pic(c, 'ว่าว', 54, 52, 76); } };

  K.add('s9z5', T, (b) => { // เลือกป้ายที่จะทำ หน้าเดียวกับทุกด่าน แต่มีการ์ด 4 ใบ
    b.dark(0.25); b.top((c = b.c) => { [['ทำป้าย 1', 4], ['ทำป้าย 2', 4], ['ป้ายขึ้นเมือง', 4], ['ทุกคนตื่น', 1]].forEach(([t, n],
      i) => { const y = 112 + i * 96;
      K.card(c, 84, y, i ? 330 : 362, 84, i ? 'cream' : 'go'); P(c, O(122, y + 42, 24), '#e8604a', 4);
      K.text(c, String(i + 1), 122, y + 53, 28, '#fff6e2');
      K.text(c, t, 162, y + 38, 27, PL, 'left'); for (let k = 0; k < n; k++) c.drawImage(Art.paperUI.star(!i && !k, 40), 160 + k * 29, y + 46, 27, 27); });
    K.card(c, 436, 104, 762, 500, 'cream', 20); K.text(c, '1. ทำป้าย 1: อยากทำป้ายอะไร', 462, 152, 34, PL, 'left');
    [['me', 'แนะนำตัว'], ['pal', 'แนะนำเพื่อน'], ['menu', 'เมนูร้าน'], ['school', 'งานโรงเรียน']].forEach(([k, t], i) => { const x = 462 + (i % 2) * 362,
      y = 172 + (i >> 1) * 212;
      K.card(c, x, y, 346, 198, 'go', 16); P(c, B(x + 12, y + 14, 196, 170, 10), '#a8683c', 4);
      P(c, B(x + 18, y + 20, 184, 158, 7), '#fffdf4', 0); K.small(c, mini[k], x + 110, y + 96, 0.94); K.text(c, `แบบ ${i + 1}`, x + 277, y + 58, 25, '#8f3f2a');
      K.text(c, t, x + 277, y + 98, t.length > 10 ? 23 : 26); c.drawImage(Art.paperUI.star(!i, 60), x + 254, y + 122, 46, 46); });
    [['คนเดียว', 1], ['สองคน', 0]].forEach(([t, on], i) => { K.card(c, 572 + i * 250, 624, 232, 72, on ? 'go' : 'cream'); K.text(c, t, 688 + i * 250, 671, 30);
    }); }); b.wib(1172, 560, 'happy', 92); b.goal('9. วันเมืองตื่น', none, 0, 0);
  });
  K.add('s9z6', null, (b) => b.desk(['เลือกเพื่อน 1 ตัว แล้วพิมพ์แนะนำ', 2], (c) => { K.running = ['paint']; K.lang = 'ไทย'; icons(c, DESK, 2);
    maker(c, 'ทำป้าย', FR.map((n) => face(n, 92)), (d) => { K.text(d, 'เพื่อนชื่อ ฮูก', 246, 150, 48, RED, 'left'); dash(d, 240, 190, 400, 76);
      K.text(d, 'เก่งเรื่อง ตีระฆัง', 252, 244, 40, PL, 'left'); caret(d, 548, 202, 52); K.ui(d, 'พิมพ์ HI', 252, 344, 32, DIM);
      K.face(d, 'owl', 800, 268, 290);
      K.ui(d, 'เพื่อนในเกม 8 ตัว เลือกได้ตามใจ', 252, 444, 24, '#6a7488'); }); K.cursor(c, 800, 392); }));
  K.add('s9z7', null, (b) => { b.desk(['พิมพ์ชื่อของ แล้วใส่ราคาด้วยแป้นตัวเลข', 2], (c) => { K.running = ['paint']; K.lang = 'ไทย'; icons(c, DESK, 2);
    maker(c, 'ทำป้าย', things('กล้วย', 'ไข่', 'ขนม', 'ปลา', 'ดอกไม้', 'ว่าว'), (d) => { K.text(d, 'ร้านของเรา', 246, 142, 44, RED, 'left');
      K.text(d, 'OPEN', 640, 142, 38, TEAL, 'right'); [['กล้วย', '5'], ['ไข่', '8'], ['ขนม', '']].forEach(([w, n], i) => { const y = 176 + i * 92;
        pic(d, w, 280, y + 68, 76); K.text(d, w, 330, y + 54, 38, PL, 'left'); if (i === 2) { dash(d, 470, y + 6, 66, 64); caret(d, 484, y + 14, 46); }
        else K.text(d, n, 502, y + 54, 42, TEAL); K.text(d, 'บาท', 550, y + 54, 30, PL, 'left'); }); }); K.cursor(c, 700, 560); });
    b.pad({ x: 862, y: 270 }); });
  K.add('s9z8', null, (b) => b.desk(['พิมพ์ชื่องาน วัน และเวลา', 3], (c) => { K.running = ['paint']; K.lang = 'ENG'; icons(c, DESK, 2);
    maker(c, 'ทำป้าย', things('ว่าว', 'ดาว', 'รถ', 'บ้าน', 'ต้นไม้', 'ขนม'), (d) => { K.text(d, 'งานกีฬาสี', 246, 156, 54, RED, 'left');
      K.text(d, 'วันศุกร์  9 โมง', 246, 244, 40, PL, 'left'); dash(d, 240, 284, 340, 80); K.text(d, 'WELCO', 254, 342, 48, TEAL, 'left',
        "'Noto Sans Thai Looped', sans-serif"); caret(d, 426, 298, 52); pic(d, 'ว่าว', 770, 340, 230); pic(d, 'ดาว', 640, 200, 74); });
    K.cursor(c, 960, 470); }));
  K.add('s9z9', null, (b) => { b.desk(['ป้ายเดียว สองชื่อ พิมพ์คนละบรรทัด', 2], (c) => { K.running = ['paint']; K.lang = 'ไทย'; icons(c, DESK, 2);
    maker(c, 'ทำป้าย', things('แมว', 'รถ', 'ดาว', 'ว่าว'), (d) => { K.text(d, 'เราชื่อ ส้ม', 246, 150, 46, RED, 'left'); K.text(d, 'ชอบแมว', 590, 150, 38, PL,
      'left'); dash(d, 240, 182, 310, 74); K.text(d, 'กับ บอล', 254, 236, 46, '#7d5ac8', 'left'); caret(d, 436, 194, 50);
      K.ui(d, 'สิ่งที่ชอบ', 592, 232, 32, DIM); K.ui(d, 'HELLO', 254, 330, 32, DIM); ['#c9502c', '#7d5ac8', '#2f7a9a', '#2f8a5c'].forEach((k, i) => {
        O(620 + i * 66, 318, i === 1 ? 26 : 21)(d); d.fillStyle = k; d.fill(); if (i === 1) { d.lineWidth = 4; d.strokeStyle = '#1d2433'; d.stroke(); } });
      }, 446); K.cursor(c, 882, 470); });
    pair(b, 'คลิกช่อง แล้วเลือกสีให้ชื่อ', 'พิมพ์ชื่อเล่นตัวเอง 1 บรรทัด แล้วสลับที่กัน'); });
  K.add('s9z10', null, (b) => { b.desk(['', 1], (c) => { K.running = ['paint']; K.lang = 'ไทย'; icons(c, DESK, 2);
    maker(c, 'ทำป้าย', things('แมว', 'รถ', 'ดาว', 'ว่าว'), (d) => { K.text(d, 'ฉันชื่อ ส้ม', 246, 156, 50, RED, 'left');
      d.lineWidth = 7; d.strokeStyle = '#ffb03a'; B(238, 192, 420, 82, 10)(d); d.stroke(); K.ui(d, 'พิมพ์สิ่งที่ชอบ', 254, 246, 34, DIM);
      K.ui(d, 'HELLO', 254, 344, 32, DIM); });
      K.cursor(c, 960, 520); });
    b.top((c = b.c) => { K.text(c, 'ทำป้ายแนะนำตัวให้เสร็จ', 28, 54, 33, PL, 'left'); K.card(c, 640, 12, 236, 56, 'go', 14); K.text(c, 'ขอคำใบ้', 772, 51, 30);
      K.text(c, '!', 672, 53, 36, RED); }); b.sign(862, 383, 'right', 'คลิกช่องนี้', 'left'); });
  K.add('s9z11', null, (b) => { b.desk(['เปิดป้ายของเราขึ้นกลางเมือง', 4], (c) => { K.running = ['folder']; K.lang = 'ไทย'; icons(c, DESK, 1);
    K.win(c, 190, 104, 960, 446, 'งานของฉัน', 'folder', (d, w) => { d.fillStyle = '#eef1f6'; d.fillRect(0, 0, w, 62); B(24, 9, w - 48, 44, 8)(d);
      d.fillStyle = '#fff'; d.fill(); K.ui(d, 'พีซีเครื่องนี้  ›  งานของฉัน', 44, 41, 25); [['pic', 'รูปทะเล'], ['note', 'การบ้าน'], ['paint', 'ป้ายของส้ม'],
        ['pic', 'รูปแมว']].forEach(([n, t], i) => { const x = 140 + i * 214; if (i === 2) { B(x - 92, 104, 184, 216, 10)(d); d.fillStyle = '#d6e6fc'; d.fill();
          d.lineWidth = 3; d.strokeStyle = '#2f7fe0'; d.stroke(); } K.put(d, n, x, 186, 2); K.ui(d, t, x, 296, 26, '#1d2433', 'center'); }); });
    K.cursor(c, 770, 352); }); pair(b, 'ดับเบิลคลิกไฟล์ ตอนไฟสองดวงติด', 'กด Space ค้างไว้ ส่งไฟให้ป้าย');
    b.top((c = b.c) => [['#ffd86a', 1000], ['#9adcf4', 1074]].forEach(([k, x]) => { P(c, O(x, 606, 28), '#6b4a5a', 5); P(c, O(x, 606, 21), k, 0);
      P(c, O(x - 7, 599, 6), '#fff', 0); })); });
  K.add('s9z12', T, (b) => { // ใบสรุปท้ายคาบ หน้าเดียว ครูเดินดูได้
    b.dark(0.2); b.top((c = b.c) => { K.card(c, 190, 104, 900, 500, 'cream', 20); K.text(c, 'ดาววันนี้', 222, 152, 31, RED, 'left');
      c.drawImage(Art.paperUI.star(1, 60), 344, 122, 40, 40); K.text(c, '14', 392, 154, 34, PL, 'left');
      [3, 2, 0, 4, 0, 0, 0, 1, 4].forEach((n, i) => { const x = 222 + (i % 3) * 148, y = 172 + Math.floor(i / 3) * 92; P(c, B(x, y, 138, 82, 12),
        n ? '#ffe9a0' : '#f2ece2', 3); K.text(c, String(i + 1), x + 16, y + 30, 24, '#8f3f2a'); c.save(); c.globalAlpha = n ? 1 : 0.35;
        if (i < 8) K.face(c, FR[i], x + 58, y + 42, 78); else K.small(c, D.starDraw, x + 56, y + 44, 0.62); c.restore();
        K.text(c, n ? String(n) : '-', x + 112, y + 54, 32, n ? PL : '#b8a8a0'); });
      K.small(c, D.poster, 890, 230, 0.86); K.text(c, 'ป้ายของเรา', 890, 366, 26, '#8f3f2a');
      Q.line(c, [[222, 462], [1058, 462]], 3, '#e8c89a'); K.text(c, 'พิมพ์แม่น', 222, 506, 27, RED, 'left'); K.text(c, '94%', 222, 562, 46, PL, 'left');
      K.text(c, 'พิมพ์เร็ว', 392, 506, 27, RED, 'left'); K.text(c, '38', 392, 562, 46, PL, 'left'); K.text(c, 'ตัวต่อนาที', 468, 560, 26, PL, 'left');
      K.text(c, 'ปุ่มที่ควรฝึก', 620, 506, 27, RED, 'left'); [['ั', 'y'], ['ภ', '4'],
        ['ฝ', '/']].forEach(([t, e], i) => K.key(c, 620 + i * 72, 522, 66, 62, t, e,
        'on')); K.text(c, 'ลองครบทั้งคู่', 866, 506, 27, RED, 'left'); K.mouse(c, 892, 556, 0.42); P(c, B(922, 532, 88, 42, 8), '#5b4390', 4);
      for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) P(c, B(929 + i * 12.6, 538 + j * 11, 10, 8, 2), '#fff', 0);
      Q.line(c, [[1026, 552], [1036, 564], [1056, 536]], 7, '#2f8a5c'); K.card(c, 424, 628, 208, 64, 'cream'); K.text(c, 'ไปแผนที่', 528, 671, 30);
      K.card(c, 652, 628, 208, 64, 'go'); K.text(c, 'ทำป้ายอีก', 756, 671, 30); }); b.goal('ใบสรุปวันนี้ จดลงสมุดได้เลย', none, 0, 0);
  });
})();
