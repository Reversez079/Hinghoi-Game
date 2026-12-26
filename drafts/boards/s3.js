(function () {
  const K = window.Boards, { P, B, O, Y, g } = K, Art = window.Art, Q = Art.paper, D = Art.paperProps, T = Art.sets.s3, A = D.fruit('apple'),
    PE = D.fruit('pear'), PL = D.fruit('plum'), ic = (f) => (c) => { c.scale(1.1, 1.1); f(c); }, crates = ['apple', 'pear', 'plum'].map((n) => {
    const f = D.crate(n); return (c) => { c.translate(0, 45); f(c); }; });
  K.add('s3z1', T, (b) => { // คลิกหยิบ คลิกวาง
    b.dark(0.6); b.prop(D.orchard, -330, 1.5, 1.5, { h: 380 }); b.prop(D.orchard, 520, 1.95, 1.3, { h: 380 }); b.spot(560, 500, 1.3, 566); b.glow(560,
      330, 300);
    b.target(PE, 350, 236, 62); b.target(PL, 460, 210, 62); b.target(PL, 500, 290, 62); crates.forEach((f, i) => b.target(f, [560, 745, 930][i], 520, 96,
      { dim: i === 0 ? 0 : 0.28 })); b.glow(560, 520, 260); b.arrow([420, 330, 480, 330, 552, 446]); b.top((c = b.c) => { c.save(); c.translate(410, 300);
      c.scale(0.74, 0.74); A(c); c.restore(); }); b.wib(424, 312, 'happy'); b.mouse('left'); b.sign(498, 530, 'left', 'วางตรงนี้', 'left');
      b.goal('เก็บให้ตรงตะกร้า', ic(A), 3, 6);
  });
  K.add('s3z2', T, (b) => { // กดค้างแล้วลาก
    b.dark(0.6); b.prop(D.orchard, -420, 1.45, 1.5, { h: 380 }); b.prop(D.orchard, 560, 1.95, 1.2, { h: 380 }); b.glow(560, 300, 280); b.spot(800, 480,
      1.7, 580); b.friend('snail', 'awake', 340, 1.15, 1.35); const cart = (c) => { c.translate(0, 60); D.cart(3)(c); }; b.target(cart, 768, 512, 120, {
      box: 320 }); b.target(A, 300, 230, 60); b.target(PE, 420, 200, 60);
    b.arrow([560, 330, 680, 300, 752, 420]); b.top((c = b.c) => { c.save(); c.translate(530, 326); A(c); c.restore(); }); b.wib(548, 340, 'happy');
      b.actor('wab', 'normal', -60, 1.3, 96); b.mouse('hold'); b.sign(768, 408, 'up', 'ปล่อยในรถ'); b.goal('ลากใส่รถอืด', ic(A), 3, 5);
  });
  const road = (c) => { // ทางโค้งบนพื้นหญ้า
    const p = () => { c.beginPath(); c.moveTo(150, 612); c.bezierCurveTo(420, 640, 470, 520, 400, 486); c.bezierCurveTo(320, 446, 600, 420, 720, 470);
      c.bezierCurveTo(860, 530, 860, 600, 1130, 560); }; c.save(); c.beginPath(); c.rect(168, 427, 944, 201); c.clip(); c.lineCap = 'butt'; p();
      c.lineWidth = 84; c.strokeStyle = 'rgba(60,30,60,.35)'; c.stroke(); p(); c.lineWidth = 74; c.strokeStyle = '#f0c890'; c.stroke(); p();
      c.lineWidth = 60; c.strokeStyle = '#e2ae72'; c.stroke(); c.setLineDash([22, 20]); p(); c.lineWidth = 5; c.strokeStyle = '#fff3d2'; c.stroke();
      c.restore();
  };
  K.add('s3z3', T, (b) => { // ลากรถไปตามทาง
    b.dark(0.55); b.prop(D.stall, 470, 1.35, 1.25); b.prop(D.orchard, -520, 1.7, 1.25, { h: 380 }); b.prop(D.orchard, 60, 2.05, 1, { h: 380 });
      b.later(() => road(b.c)); b.glow(560, 460, 360); b.glow(960, 460, 300); b.friend('snail', 'awake', 392, 1.12, 0.95); const cart = (c) => {
      c.translate(0, 60); D.cart(5)(c); }; b.target(cart, 560, 428, 74, { box: 320 }); b.arrow([648, 440, 760, 460, 822, 520]); b.wib(560, 420, 'happy');
      b.mouse('hold'); b.sign(560, 350, 'up', 'กดค้าง ลากไป'); b.goal('พารถไปตลาด', () => {}, 0, 0);
  });
  K.add('s3z4', null, (b) => b.desk(['ลากรูปผลไม้ 3 รูป เข้าแฟ้มสวน', 1, 3], (c) => {
    [['pc', 'พีซีเครื่องนี้'], ['bin', 'ถังขยะ'], ['folder', 'สวน']].forEach(([n, t], i) => K.item(c, n, 82, 136 + i * 128, t, i === 2, '#fff'));
      K.item(c, 'pic', 560, 250, 'มะม่วง', 0, '#fff'); K.item(c, 'pic', 760, 250, 'ส้ม', 0, '#fff');
    c.save(); c.globalAlpha = 0.75; K.item(c, 'pic', 236, 372, 'ส้ม', 1, '#fff'); c.restore(); b.arrow([700, 300, 520, 400, 312, 392], '#fff');
      K.cursor(c, 246, 380);
  }));
})();
