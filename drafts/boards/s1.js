(function () {
  const K = window.Boards, Art = window.Art, D = Art.paperProps, T = Art.sets.s1, lamp = (on) => (c) => D.lamp(c, on, !on), LON = lamp(true),
    LOFF = (c) => D.lamp(c, false), LSPOT = lamp(false), F = [0, 1, 2, 3].map((k) => [D.bloom(false, k), D.bloom(true, k)]), E = [D.egg(0), D.egg(2,
    0.62), D.egg(0)];
  const icon = (fn) => (c, on) => { c.save(); c.scale(0.9, 0.9); fn(c, on); c.restore(); };
  K.add('s1z1', T, (b) => { // บินผ่าน ดอกไม้บาน
    b.dark(0.72); b.prop(D.tree, -560, 1.75, 1.3); b.prop(D.tree, 560, 1.85, 1.2); b.prop(D.mush, 430, 1.35, 1.1); b.prop(D.mush, -470, 1.2, 0.9);
    const L = [[262, 230, 1, 1], [386, 330, 0, 1], [520, 250, 2, 1], [668, 330, 3, 1], [950, 200, 1, 0], [1010, 460, 0, 0], [330, 505, 3, 0], [742, 520,
      2, 0]]; L.forEach(([x, y, k, on]) => { if (on) b.glow(x, y, 210); b.target(F[k][on], x, y, 88, { halo: on ? 90 : 0 }); });
    b.glow(800, 290, 330); b.arrow([700, 300, 740, 262, 775, 280]); b.arrow([846, 262, 870, 226, 896, 212]); b.wib(800, 306, 'happy'); b.burst(668, 330,
      0.4, 40); b.mouse('move'); b.sign(950, 296, 'down', 'บินไปหา'); b.goal('ปลุกดอกไม้', icon((c, on) => D.bloom(on, 0)(c)), 4, 8);
  });
  K.add('s1z2', T, (b) => { // หยุดนิ่งให้ไข่ฟัก
    b.prop(D.tree, -560, 1.7, 1.3); b.prop(D.tree, 580, 1.8, 1.3); b.prop(D.mush, -120, 1.8, 1); b.prop(D.nest, -330, 1.25, 1.1); b.prop(D.nest, 30, 1.18,
      1.35); b.prop(D.nest, 390, 1.3, 1);
    b.spot(665, 440, 1.6, 576); b.friend('chick', 'awake', -330, 1.25, 0.9); b.glow(376, 480, 260); b.target(E[1], 665, 474, 118); b.target(E[2], 940,
      462, 80, { dim: 0.25 }); b.wib(664, 470); b.mouse(); b.sign(768, 452, 'right', 'หยุดนิ่ง ๆ'); b.goal('ฟักไข่ให้ครบ', icon((c, on) => D.egg(0)(c)), 1, 3);
  });
  K.add('s1z3', T, (b) => { // คลิกปลุกโคม โคมเล็กลงทุกฉาก
    b.prop(D.tree, -480, 1.7, 1.3); b.prop(D.flowers, -420, 1.25, 1.1); b.prop(D.flowers, -250, 1.5, 1); b.prop(D.mush, 480, 1.4, 1.1); b.prop(D.tree,
      540, 1.8, 1.3);
    [[330, 226, 100, LON], [470, 420, 84, LON]].forEach(([x, y, s, f]) => { b.glow(x, y, 330); b.target(f, x, y, s, { halo: 130 }); }); b.spot(700, 300,
      1.1, 556); b.target(LSPOT, 700, 300, 74); b.target(LOFF, 900, 200, 56); b.target(LOFF, 980, 440, 44);
    b.wib(640, 420); b.mouse('left'); b.sign(742, 300, 'right', 'คลิก', 'left'); b.goal('ปลุกโคมให้ครบ', (c, on) => D.lamp(c, on), 2, 5);
  });
  K.add('s1z4', null, (b) => b.desk(['คลิกรูปนี้', 3], (c) => { // จอจริง: คลิกตามภาพ
    b.top(() => K.put(c, 'folder', 214, 42, 0.95)); [['pc', 'พีซีเครื่องนี้'], ['bin', 'ถังขยะ'], ['folder', 'งานของฉัน'], ['note',
      'บันทึก']].forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t, i === 2, '#fff')); K.cursor(c, 92, 388);
  }));
})();
