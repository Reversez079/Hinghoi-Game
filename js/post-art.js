// ภาพของไปรษณีย์: ซองและตราประทับ ของแต่งเมือง ภาพท่าบนการ์ดงาน และสมุดแสตมป์
(function () {
  const Game = window.Game, Art = window.Art, Q = Art.paper, V = Art.view, U = Art.board, D = Art.paperProps, P = Game.post, B = V.box2, O = V.disc,
    Y = V.poly, W = Game.text.post,
    PL = U.PLUM, g = D.grad, F = Game.config.post;
  const at = (P.at = (c, x, y, s, fn) => { c.save(); c.translate(x, y); c.scale(s, s); fn(c); c.restore(); });
  P.COL = { chick: ['#fff2b0', '#ffce5a'], mole: ['#ffe0c0', '#e8a878'], snail: ['#ffd8c8', '#f09a80'], worm: ['#e8f8c8', '#a8d880'], owl: ['#e4dcff',
    '#b8a4f0'],
    hamster: ['#d8ecff', '#90c0ec'], crab: ['#d0f0f4', '#7cc4d8'], octo: ['#ffd8e8', '#f09abf'], all: ['#ffe07a', '#ffa62e'], sky: ['#c8d0f4', '#7a88d0'] };

  // ---- ซองที่ต้องประทับตรา  kind = สี * 4 + รูปมุมซ้าย  on = ประทับแล้ว
  const PAPER = [['#fffdf4', '#ffe4bc'], ['#ffd6de', '#f4a0b8'], ['#d8f0ff', '#94c8ee'], ['#dcf6d0', '#9cd48c']],
    SIGN = [(c) => D.starDraw(c), (c) => { P.heart(c); }, (c) => { V.piece(c, O(0, 0, 32), '#3a8fd0', 3); },
      (c) => { V.piece(c, Y([[0, -36], [36, 28], [-36, 28]]), '#3fa563', 3); }];
  P.heart = (c) => { c.beginPath(); c.moveTo(0, 34); c.bezierCurveTo(-58, -6, -34, -48, 0, -20); c.bezierCurveTo(34, -48, 58, -6, 0, 34);
    c.fillStyle = '#e8485f'; c.fill(); };
  P.mail = (c, kind, on) => { V.piece(c, B(-60, -42, 120, 84, 8), g(c, 0, -42, 0, 42, ...PAPER[Math.floor(kind / 4)]), 6); at(c, -34, -16, 0.42,
    SIGN[kind % 4]);
    [[-46, 14, 58], [-46, 26, 40]].forEach(([x, y, w]) => { c.fillStyle = 'rgba(107,47,60,.35)'; c.fillRect(x, y, w, 5); });
    if (on) { at(c, 32, -4, 0.62, D.stamp('chick', true, P.COL.chick)); c.save(); c.translate(14, 10); c.rotate(-0.3); c.globalAlpha *= 0.85; c.lineWidth = 5;
      c.strokeStyle = '#d9364a';
      O(0, 0, 22)(c); c.stroke(); O(0, 0, 14)(c); c.lineWidth = 3; c.stroke(); c.restore();
        } else { c.setLineDash([6, 5]); c.lineWidth = 3; c.strokeStyle = 'rgba(107,47,60,.4)';
      B(12, -34, 40, 48, 4)(c); c.stroke(); c.setLineDash([]); } };

  // ---- ของแต่งเมือง fn วาดโดยฐานอยู่ที่ 0,0  w h = ขนาดเดิม  k = ย่อขยายตอนตั้งในเมือง
  const lamp = (c) => { V.piece(c, B(-6, -150, 12, 150, 3), '#8a5430', 4); at(c, 0, -176, 0.8, (d) => D.lamp(d, true)); };
  P.ITEM = { house: { fn: D.home, w: 260, h: 300, k: 0.9 }, stall: { fn: D.stall, w: 280, h: 280, k: 0.7 },
    light: { fn: D.lighthouse, w: 260, h: 420, k: 0.62 },
    apple: { fn: D.orchard, w: 300, h: 340, k: 0.72 }, tree: { fn: D.tree, w: 260, h: 320, k: 0.8 }, lamp: { fn: lamp, w: 110, h: 250, k: 0.74 },
    flowers: { fn: D.flowers, w: 200, h: 130, k: 0.95 }, mailbox: { fn: D.mailbox, w: 180, h: 240, k: 0.62 }, mush: { fn: D.mush, w: 110, h: 110, k: 0.9 } };
  // ของหนึ่งชิ้นพร้อมสี hue 0-3  วาดเก็บไว้ครั้งเดียว ไม่คำนวณสีตอนวาดเมือง
  const cuts = {}; P.item = (k, hue) => { const key = k + (hue || 0), I = P.ITEM[k]; if (cuts[key]) return cuts[key]; const s = 1.5 * I.k, w = I.w + 40,
    h = I.h + 50,
    [v, c] = Q.canvas(w * s, h * s); c.scale(s, s); c.translate(w / 2, h - 24); I.fn(c);
      if (!hue) return (cuts[key] = { img: v, w: w * I.k, h: h * I.k, foot: 24 * I.k });
    const [u, d] = Q.canvas(w * s, h * s); if ('filter' in d) d.filter = `hue-rotate(${F.hues[hue]}deg)`; d.drawImage(v, 0, 0);
    return (cuts[key] = { img: u, w: w * I.k, h: h * I.k, foot: 24 * I.k }); };
  // วาดชิ้นหนึ่งให้พอดีช่องกว้างสูงไม่เกิน s กลางช่องที่ x, y
  P.icon = (c, k, x, y, s, hue) => { const i = P.item(k, hue), q = s / Math.max(i.w, i.h); c.drawImage(i.img, x - (i.w * q) / 2, y - (i.h * q) / 2, i.w * q,
    i.h * q); };

  // ---- ภาพท่าบนการ์ดงาน: ปุ่มเมาส์หรือปุ่มบนแป้น
  const HOW = { 11: 'left', 12: 'left', 13: 'left', 21: 'double', 22: 'wheel', 23: 'left double right', 31: 'hold', 32: 'hold', 33: 'hold', 41: 'ก',
    42: 'ก A', 43: 'ก A 1', 51: 'left',
    52: 'hold', 53: 'left', 61: 'hold', 62: 'Ctrl C', 63: 'ก double', 71: 'ก left', 72: 'A Enter', 73: 'ก A', 81: 'left', 82: 'Ctrl C', 83: 'hold',
      91: 'left ก A', 92: 'left ก A', 93: 'left ก A' };
  const how = (c, no) => { const list = HOW[no].split(' '), mouse = (n) => /left|right|double|hold|wheel/.test(n),
    w = list.map((n) => (mouse(n) ? 62 : n.length > 1 ? 86 : 52)),
    all = w.reduce((a, b) => a + b + 10, -10); let x = 110 - all / 2; list.forEach((n, i) => { if (mouse(n)) U.mouse(c, x + 31, 46, 0.42, n);
      else U.key(c, x, 18, w[i], 48, n, null, ''); x += w[i] + 10; }); };

  // ---- สมุดแสตมป์: ทักษะละ 3 ดวง เห็นช่องที่ยังว่าง  แถวท้าทาย = ดาว 8 ดวงของหอดูดาว ดวงที่ได้แล้วขึ้นสี
  const book = (c) => { V.piece(c, B(8, 6, 888, 500, 18), '#a8443c', 12); [24, 458].forEach((x) => V.piece(c, B(x, 18, 422, 476, 12), g(c, x, 0, x + 422, 0,
    '#fffaf0', '#ffeccc'), 4));
    Q.line(c, [[452, 22], [452, 490]], 6, 'rgba(107,47,60,.25)'); [...P.SKILLS, 'all'].forEach((s,
      i) => { const x = 24 + Math.floor(i / 5) * 434, y = 68 + (i % 5) * 93, n = P.shown(s);
      U.text(c, W.skills[s], x + 16, y + 10, 27, PL, 'left'); for (let j = 0; j < 3; j++) at(c, x + 186 + j * 91, y, 0.74, D.stamp(s, j < n, P.COL[s])); });
    U.text(c, W.skills.sky, 474, 450, 27, PL, 'left'); for (let j = 0; j < 8; j++) at(c, 626 + (j % 4) * 66, 418 + Math.floor(j / 4) * 46, 0.42,
      D.stamp('sky', Game.sky.state(j + 1) === 2, P.COL.sky)); };

  // ภาพในหน้าจอ HTML: data-draw="ชื่อ:ค่า"
  const PIC = { gift: [84, 84, (c, k) => P.icon(c, k, 42, 42, 74)], mail: [54, 54, (c, k) => at(c, 27, 27, 0.4,
    (d) => { if (k === '0') d.globalAlpha = 0.32; D.envelope(d); })],
    stamp: [58, 66, (c, k) => at(c, 29, 33, 0.58, D.stamp(k, true, P.COL[k]))], how: [220, 88, how], book: [904, 516, book],
    who: [128, 128, (c, k) => { if (k === 'all') at(c, 64, 66, 1.02, D.starDraw); else U.face(c, k, 64, 60, 150); }] };
  P.draw = (key) => { const [n, k] = key.split(':'), [w, h, fn] = PIC[n], [v, c] = Q.canvas(w * 2, h * 2); c.scale(2, 2); v.style.width = w + 'px';
    v.style.height = h + 'px'; fn(c, k); return v; };
  // วับกับเพื่อนที่เคยฝากงาน ยืนหลังเคาน์เตอร์ในหน้าเลือกงาน
  P.decor = (c) => { const S = Game.scene, n = Game.post.now().n; S.actor(c, 'wab', n ? 'happy' : 'normal', 112, 214, 1.3, 0); };
  P.PROPS = [{ art: 'pigeon', x: 0, z: 2, k: 1.55, w: 640, h: 360 }, { art: 'counter', x: 0, z: 1.12, k: 1, w: 900, h: 170 }];
})();
