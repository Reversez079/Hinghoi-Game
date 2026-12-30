// ปุ่มที่ถูกกดค้าง (หน้าต่าง Shift Ctrl) จังหวะกด Spacebar 1 ที และมือกดปุ่มตัวหนอน
// พิกัดเดียวกับ U.keyBox ใช้ทั้งการ์ดสอนและแป้นในโซนพิมพ์ (ร่าง drafts/spacetap/ shifthold/)
(function () {
  const Art = window.Art, H = (Art.hold = {});
  const box = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  // ปุ่มจมในช่อง มีวงแสง x, y = มุมซ้ายบนของปุ่ม  name 'Win' = รูปสี่ช่อง  side = เลื่อนชื่อหลบนิ้ว
  H.sunk = (d, x, y, w, h, name, pulse, side) => { const U = Art.board;
    (pulse ? [[17, 0.2], [10, 0.45]] : [[13, 0.28], [7, 0.6]]).forEach(([r, a]) => { box(d, x - r, y - r + 3, w - 5 + 2 * r, h - 5 + 2 * r, 12 + r);
      d.lineWidth = 4; d.strokeStyle = `rgba(255,214,90,${a})`; d.stroke(); });
    box(d, x - 1, y + 1, w - 3, h - 2, 10); d.fillStyle = '#1f1340'; d.fill(); box(d, x + 3, y + 10, w - 11, h - 14, 7); d.fillStyle = '#d9771a'; d.fill();
    if (name === 'Win') U.winKey(d, x + (w - 5) / 2, y + 23, 18, '#fff3da');
    else U.text(d, name, x + (w - 5) / 2 + (side || 0), y + h * 0.5 + 13, Math.min(23, h * 0.46), '#fff3da'); };
  // นิ้วชี้แตะที่ x, y  right = มือขวา  lift = นิ้วลอยอยู่กี่พิกเซล
  H.finger = (c, x, y, turn, right, lift, s) => Art.board.put(c, ['finger', turn, !!right].join(), 380, 380, x, y - (lift || 0), s || 1,
    (d) => Art.hand(d, 0, 0, 0.66, { pose: 'point', act: ['index'], tip: 'index', flip: !right, turn }));
  // ปุ่มบนแป้นที่ถูกกดค้างอยู่ใต้นิ้ว  n: Win Shift ShiftR Ctrl  o: { turn: เอียงมือ, pulse: 0|1, lift, bare: ไม่มีมือ }
  H.key = (c, n, o) => { const U = Art.board, [x, y, w, h, name] = U.keyBox(n), right = n === 'ShiftR', out = n === 'Win' ? 8 : w * 0.3, k = right ? 1 : -1;
    U.put(c, ['sunk', n, o.pulse || 0, !!o.bare].join(), w + 60, h + 60, x + w / 2, y + h / 2, 1,
      (d) => H.sunk(d, -w / 2, -h / 2, w, h, name, o.pulse, n === 'Win' || o.bare ? 0 : -k * w * 0.13));
    if (!o.bare) H.finger(c, x + (w - 5) / 2 + k * out, y + 16, -o.turn, right, o.lift); };
  // ปุ่ม Ctrl ลอยบนเวทีหรือในแผ่นปุ่มลัดที่กดค้างอยู่ x, y = กลางปุ่ม
  H.ctrl = (c, x, y, w, h, s) => { Art.board.put(c, ['ctrl', w, h].join(), w + 60, h + 60, x, y, s || 1, (d) => H.sunk(d, -w / 2, -h / 2, w, h, 'Ctrl', 0, 10));
    H.finger(c, x - w * 0.36, y + 4, -48); H.tag(c, x, y - h / 2 - 34, window.Game.text.type.keep); };
  H.win = (c, o) => H.key(c, 'Win', o);
  // ปุ่มที่กดค้างอยู่ตอนนี้ ในชื่อเดียวกับ U.keyBox
  H.now = () => { const In = window.Game.input, k = In.keys; return In.holding() ? 'Win' : k.has('ShiftLeft') ? 'Shift' : k.has('ShiftRight') ? 'ShiftR'
    : k.has('ControlLeft') ? 'Ctrl' : ''; };
  // กดปุ่มค้าง want (Shift Ctrl) อยู่ไหม คืนข้างที่กด
  H.grip = (want) => { const n = want ? H.now() : ''; return n.replace('R', '') === want ? n : ''; };
  // ลำดับสองจังหวะของปุ่มกดค้าง + อีกปุ่ม  hot = [ปุ่มที่สอง, ปุ่มกดค้าง]  say(ปุ่ม, คำ) = ป้ายชี้ปุ่ม
  H.pair = (c, [key, hold], ch, say) => { const T = window.Game.text.type, now = H.now(), on = now.replace('R', '') === hold.replace('R', '');
    if (on) { say(now, T.keep); say(key, T.press1(ch)); return; } say(hold, T.holdOn(hold.replace('R', ''))); H.badge(c, hold, 1, true); H.badge(c, key, 2); };
  H.badge = (c, n, i, on) => { const U = Art.board, [x, y, w] = U.keyBox(n);
    U.put(c, ['hbadge', i, !!on].join(), 50, 50, x + w - 10, y + 2, 1, (d) => { d.beginPath();
    d.arc(0, 0, 17, 0, 7); d.fillStyle = on ? '#ffd23c' : '#fff6e0'; d.fill(); d.lineWidth = 4; d.strokeStyle = '#5a1f3c'; d.stroke();
    U.text(d, String(i), 0, 9, 25, '#5a1f3c'); }); };
  const arrow = (c, x, y, up) => { c.beginPath(); [[0, 0], [30, -30], [13, -30], [13, -58], [-13, -58], [-13, -30], [-30, -30]]
    .forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](x + a, up ? y - 58 - b : y + b)); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 8;
    c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#d9493d'; c.fill(); };
  // ป้ายเล็กบนแป้น
  H.tag = (c, x, y, t, red) => { const U = Art.board; U.put(c, ['htag', t, red].join(), 420, 100, x, y, 1, (d) => { // วาดเก็บไว้ ป้ายมีเงาเบลอ
    const w = U.width(d, t, 28) + 36; U.card(d, -w / 2, -24, w, 48, red ? 'red' : 'go', 14); U.text(d, t, 0, 10, 28, red ? '#fff' : '#5a1f3c'); }); };
  // มือสาธิตกด 1 ที: down = แตะอยู่ ปุ่มยุบ  ไม่ down = ยกมือขึ้น  ปุ่ม f แตะมุมซ้ายล่าง ตัวอักษรจะได้ไม่ถูกบัง
  H.poke = (c, n, down) => { const U = Art.board, [x, y, w, h, th, en] = U.keyBox(n), low = n === 'f';
    U.put(c, ['poke', n, !!down].join(), 360, 340, x + (w - 5) / 2, y + h / 2, 1, (d) => { const lx = -(w - 5) / 2, ly = -h / 2;
      if (down) { d.fillStyle = '#4c3880'; d.fillRect(lx - 4, ly - 4, w + 3, h + 6);
        [[13, 0.28], [7, 0.6]].forEach(([r, a]) => { box(d, lx - r, ly - r + 3, w - 5 + 2 * r, h - 5 + 2 * r, 12 + r); d.lineWidth = 4;
          d.strokeStyle = `rgba(255,214,90,${a})`; d.stroke(); }); U.key(d, lx, ly + 6, w, h, th, en, 'hot', 'th'); }
      Art.hand(d, low ? -12 : down ? 4 : 14, low ? 16 : down ? 6 : 26, 0.66, { pose: 'point', act: ['index'], tip: 'index', flip: true, turn: 38 }); }); };
  // ป้ายข้างมือ: ปุ่มตัวหนอน = 'กด 1 ที'  ปุ่ม ด = คำที่ส่งมา
  H.say = (c, n, t) => { const [x, y, w] = Art.board.keyBox(n), f = n === 'f';
    H.tag(c, x + w / 2 + (f ? 120 : 118), y + (f ? -8 : 14), t); };
  // จังหวะ Spacebar: up = ลูกศรชี้ลง  down = ปุ่มยุบ  warn = ยังไม่ปล่อยสักที ให้ยกนิ้ว
  H.tap = (c, f, words) => { const U = Art.board, [x, y, w, h] = U.keyBox('Space'), mid = x + w / 2;
    if (f === 'down') { c.fillStyle = '#4c3880'; c.fillRect(x - 4, y - 4, w + 4, h + 8); U.key(c, x, y + 6, w, h, ' ', null, 'hot'); }
    if (f === 'warn') { arrow(c, mid - 150, y - 6, true); H.tag(c, mid + 40, y - 40, words.lift, true); return; }
    arrow(c, mid - 50, f === 'down' ? y + 4 : y - 14); H.tag(c, mid + 90, y - 34, words.once); };
})();
