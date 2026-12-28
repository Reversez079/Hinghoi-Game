// แป้นตัวเลข (Numpad) ของเครื่องพิมพ์กลาง: ปุ่มไหน ผิดเพราะอะไร และภาพแป้น ใช้ในถ้ำตัวเลข (s4z4) และลานซ้อม
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, G = Game.input, Scene = Game.scene, Ty = Game.typing, X = 826, Y = 236;
  Ty.padFind = (ch) => ({ code: ch === '\n' ? 'NumpadEnter' : 'Numpad' + ch, shift: false });
  Ty.padName = (code) => (code === 'NumpadEnter' ? 'Ent' : code === 'NumLock' ? 'Num' : (/^Numpad(\d)$/.exec(code) || [])[1]);
  // '' ถูก  num ไฟ Num ดับ  row กดเลขแถวบนแทน Numpad  key ผิดปุ่ม  null ไม่เกี่ยว
  Ty.padWhy = (e, want) => {
    if (/^Numpad\d$/.test(e.code)) return e.key === want ? '' : /^\d$/.test(e.key) ? 'key' : 'num'; if (e.mod) return null;
    return e.code === 'Digit' + want ? 'row' : [...e.key].length === 1 ? 'key' : null;
  };
  // ต้องกด Num ก่อนไหม: ไฟดับอยู่ หรือรอบแรกที่ให้ลองกดดูไฟ
  Ty.dim = (st) => !Ty.noPad() && (G.num === false || (st.first && !st.k && !st.w.i && !st.numSeen));
  const at = (n) => { const b = U.padBox(n, X, Y); return b && [b[0] + b[2] / 2, b[1] + b[3] / 2, b[2], b[3]]; };
  const cap = (c, n, st, dy) => { const [x, y, w, h] = at(n); U.put(c, ['pad', n, st].join(), w + 16, h + 16, x, y + dy, 1, (d) => U.key(d, -w / 2, -h / 2, w,
    h,
    n, null, st)); };
  const NAMES = ['Num', 'Ent', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  Ty.padAt = at; Ty.padCap = cap; Ty.padHit = (x, y) => NAMES.find((n) => { const [a, b, w, h] = at(n);
    return Math.abs(x - a) < w / 2 && Math.abs(y - b) < h / 2; });
  // แถบสีบอกนิ้วมือขวา ชี้ กลาง นาง (สีเดียวกับแป้นพิมพ์)
  const strips = (d) => { for (let i = 1; i < 10; i++) { const [x, y, w, h] = at(String(i)); d.fillStyle = Art.paperProps.FINGER[[3, 2, 1][(i - 1) % 3]];
    Art.view.box2(x - w / 2 + 9, y + h / 2 - 17, w - 23, 6, 2)(d); d.fill(); } };
  Ty.pad = (c, o) => {
    c.save(); c.translate(Math.round((1 - o.slide) * 460), 0);
    U.put(c, ['numpad', !!o.off, !!o.fingers].join(), 320, 420, 960, 390, 1, (d) => { d.translate(-960, -390); U.numpad(d, { x: X, y: Y, off: o.off });
      if (o.fingers) strips(d); });
    o.hot.forEach((n) => cap(c, n, 'hot', Scene.lite ? 0 : -Math.abs(Math.sin(o.t * 4)) * 5));
    G.keys.forEach((code) => { const n = Ty.padName(code); if (n) cap(c, n, o.hot.includes(n) ? 'hot' : 'on', 4); }); c.restore();
  };
  Ty.padSign = (c, n, t) => { const p = at(n); if (p) U.putSign(c, p[0] - p[2] / 2 - 2, p[1], 'left', t, 'key'); };
})();
