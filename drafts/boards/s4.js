(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s4, C = Art.sets.s4cave,
    leaf = (c) => { c.translate(0, 48); c.scale(0.44, 0.44); D.tree(c); };
  const row = (b, list, y, s, x0) => list.forEach(([t, st], i) => b.target(D.tile(t, st), (x0 || 640 - ((list.length - 1) * s * 1.12) / 2) + i * s * 1.12,
    y, s));
  K.add('s4z1', T, (b) => { // แป้นเหย้า: พิมพ์แล้วต้นไม้โต
    b.dark(0.6); b.prop(D.tree, -420, 1.75, 1.2); b.prop(D.tree, 400, 1.85, 1); b.prop(D.stump, -40, 1.75, 1); b.prop(D.stump, 170, 1.75, 1); b.glow(640,
      300, 520); row(b, [['ด', 'done'], ['า', 'now'], ['ว', 'wait']], 290, 112); b.friend('worm', 'awake', 520, 1.72, 0.92); b.target(D.tile('ห', 'bad'),
      1010, 250, 60); b.actor('wab', 'happy', -330, 1.75, 104);
    b.keys({ hot: ['k'], on: ['a', 's', 'd', 'f', 'j', 'l', ';'] }); b.sign(640, 228, 'up', 'กดปุ่ม า', 'key'); b.goal('พิมพ์คำว่า ดาว', leaf, 2, 5);
  });
  K.add('s4z2', T, (b) => { // เปลี่ยนภาษา
    b.dark(0.5); b.prop(D.gate, 0, 1.72, 1.3, { w: 460, h: 380 }); b.prop(D.tree, -560, 1.7, 1.2); b.prop(D.tree, 560, 1.7, 1.2); b.glow(700, 300, 420);
      b.actor('wab', 'normal', -330, 1.75, 104); b.friend('worm', 'awake', 420, 1.7, 0.85);
    b.top((c = b.c) => { K.card(c, 800, 128, 296, 104, 'cream'); K.text(c, 'ตอนนี้แป้นเป็น', 822, 168, 26, K.PLUM, 'left'); K.text(c, 'ไทย', 846, 214, 36,
      '#c9502c', 'left'); Q.line(c, [[922, 202], [962, 202]], 6, '#a8683c'); Y([[958, 190], [980, 202], [958, 214]])(c); c.fillStyle = '#a8683c';
      c.fill(); K.text(c, 'ENG', 996, 214, 34, K.PLUM, 'left'); });
    b.keys({ hot: ['`'], dim: 1 }); b.sign(246, 452, 'up', 'กดปุ่มนี้', 'key'); b.goal('ประตูนี้ขอ A ภาษาอังกฤษ', () => {}, 0, 0);
  });
  K.add('s4z3', T, (b) => { // Caps Lock
    b.dark(0.5); b.prop(D.capsTower, 0, 1.75, 1.18, { h: 480, w: 300 }); b.prop(D.tree, -540, 1.7, 1.2); b.prop(D.tree, 520, 1.8, 1.1); b.glow(640, 250,
      480); b.actor('wab', 'oops', -260, 1.75, 104); b.friend('worm', 'awake', 330, 1.72, 0.9); row(b, [['c', 'done'], ['A', 'bad'], ['t', 'wait']], 240,
      78, 862);
    b.keys({ hot: ['Caps'], on: ['Shift'], lang: 'en', dim: 1, caps: 1 }); b.sign(272, 548, 'up', 'ไฟติดอยู่ กดปิด', 'key'); b.goal('พิมพ์ cat ตัวเล็ก',
      () => {}, 0, 0);
  });
  K.add('s4z4', C, (b) => { // ถ้ำ Numpad
    b.prop(D.crystal(), -520, 1.6, 1.4); b.prop(D.crystal(['#ffc8f0', '#c05ab0']), 100, 1.95, 1.3); b.prop(D.crystal(['#d2ffb8', '#5ab07a']), -300, 1.9,
      1); b.prop(D.safe, -170, 1.3, 1.25); b.spot(510, 330, 2, 540); b.glow(890, 420, 460); b.actor('wab', 'happy', -480, 1.15, 116); b.friend('worm',
      'awake', 40, 1.12, 0.85);
    b.top((c = b.c) => { [['3', 1], ['+', 1], ['4', 1], ['=', 1], ['?', 0]].forEach(([t, on], i) => K.text(c, t, 444 + i * 33, 362, 40,
      on ? '#ffe9a0' : '#7cf0e0')); }); b.pad({ hot: ['7'], x: 826, y: 236 }); b.sign(822, 336, 'left', 'กด 7', 'key'); b.goal('ไขตู้สมบัติ', (c, on) => {
      c.translate(0, 52); c.scale(0.36, 0.36); D.safe(c); }, 1, 3);
  });
  K.add('s4z5', T, (b) => { // สะพานคำไทย
    b.dark(0.55); b.prop(D.post, -330, 1.75, 1.1); b.prop(D.post, 330, 1.75, 1.1); b.glow(640, 330, 560); b.actor('wab', 'happy', -440, 1.75, 104);
      b.friend('worm', 'sleep', 470, 1.72, 0.9);
    b.later(() => { const c = b.c; c.fillStyle = g(c, 0, 440, 0, 480, '#3f8cc8', '#2a5a9c'); c.fillRect(454, 432, 372, 60); for (const y of [338,
      410]) Q.curve(c, [452, y, 640, y + 34, 828, y], 7, '#f0c890'); }); row(b, [['บ', 'done'], ['้', 'done'], ['า', 'now'], ['น', 'wait']], 366, 84);
      b.top((c = b.c) => { K.card(c, 330, 118, 220, 132, 'cream'); K.text(c, 'บ้', 412, 208, 74, '#3a8a4a'); K.text(c, 'า', 460, 208, 74,
      'rgba(107,47,60,.28)'); });
    b.keys({ hot: ['k'] }); b.sign(687, 312, 'up', 'ต่อด้วย า', 'key'); b.goal('พิมพ์คำว่า บ้าน', () => {}, 0, 0);
  });
})();
