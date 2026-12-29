// ปุ่มหน้าต่างถูกกดค้าง และจังหวะกด Spacebar 1 ที  พิกัดเดียวกับ U.keyBox ใช้ทั้งการ์ดสอนและแป้นในโซนพิมพ์ (ร่าง drafts/spacetap/)
(function () {
  const Art = window.Art, H = (Art.hold = {});
  const box = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  // ปุ่มจมในช่อง มีวงแสง และนิ้วชี้กดอยู่ วาดเก็บไว้ครั้งเดียวต่อหน้าตา  o: { turn: เอียงมือ, pulse: 0|1, lift: นิ้วยังลอยอยู่กี่พิกเซล }
  H.win = (c, o) => { const U = Art.board, [x, y, w, h] = U.keyBox('Win'), turn = o.turn, pulse = o.pulse || 0, lift = o.lift || 0;
    U.put(c, ['hold', turn, pulse, lift].join(), 360, 340, x + (w - 5) / 2, y + h / 2, 1, (d) => { const lx = -(w - 5) / 2, ly = -h / 2;
      (pulse ? [[17, 0.2], [10, 0.45]] : [[13, 0.28], [7, 0.6]]).forEach(([r, a]) => { box(d, lx - r, ly - r + 3, w - 5 + 2 * r, h - 5 + 2 * r, 12 + r);
        d.lineWidth = 4; d.strokeStyle = `rgba(255,214,90,${a})`; d.stroke(); });
      box(d, lx - 1, ly + 1, w - 3, h - 2, 10); d.fillStyle = '#1f1340'; d.fill(); box(d, lx + 3, ly + 10, w - 11, h - 14, 7); d.fillStyle = '#d9771a';
      d.fill(); U.winKey(d, 0, ly + 23, 18, '#fff3da');
      Art.hand(d, -8, ly + 16 - lift, 0.66, { pose: 'point', act: ['index'], tip: 'index', flip: true, turn }); }); };
  const arrow = (c, x, y, up) => { c.beginPath(); [[0, 0], [30, -30], [13, -30], [13, -58], [-13, -58], [-13, -30], [-30, -30]]
    .forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](x + a, up ? y - 58 - b : y + b)); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 8;
    c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#d9493d'; c.fill(); };
  // ป้ายเล็กบนแป้น
  H.tag = (c, x, y, t, red) => { const U = Art.board, w = U.width(c, t, 28) + 36; U.card(c, x - w / 2, y - 24, w, 48, red ? 'red' : 'go', 14);
    U.text(c, t, x, y + 10, 28, red ? '#fff' : '#5a1f3c'); };
  // จังหวะ Spacebar: up = ลูกศรชี้ลง  down = ปุ่มยุบ  warn = ยังไม่ปล่อยสักที ให้ยกนิ้ว
  H.tap = (c, f, words) => { const U = Art.board, [x, y, w, h] = U.keyBox('Space'), mid = x + w / 2;
    if (f === 'down') { c.fillStyle = '#4c3880'; c.fillRect(x - 4, y - 4, w + 4, h + 8); U.key(c, x, y + 6, w, h, ' ', null, 'hot'); }
    if (f === 'warn') { arrow(c, mid - 150, y - 6, true); H.tag(c, mid + 40, y - 40, words.lift, true); return; }
    arrow(c, mid - 50, f === 'down' ? y + 4 : y - 14); H.tag(c, mid + 90, y - 34, words.once); };
})();
