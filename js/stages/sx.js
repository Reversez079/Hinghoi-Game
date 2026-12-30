// หอดูดาว (sx) ดาว 1-8 (ดาว 4 กับ 7 อยู่บนจอจำลอง)  หน้าเลือกดาวอยู่ js/sky.js กติกาอยู่ js/sky-*.js
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, S = Game.store;
  const icon = (c, on) => { if (!on) c.globalAlpha *= 0.45; c.translate(0, 2); c.scale(0.62, 0.62); D.topicStar(2)(c); };
  // ฮูกและวับ = [x, ลึก, ขนาด]  สองคน duo.js วาดวับให้เอง
  const cast = (owl, wab) => (c, A, s) => { const m = s.fin || s.clear ? 'happy' : 'awake'; A.friend(c, 'owl', m, owl[2], owl[0], owl[1], s.hop(0));
    if (!s.duo && wab) A.actor(c, 'wab', m === 'happy' ? m : 'normal', wab[2], wab[0], wab[1], s.hop(1)); };
  const zone = (o) => ({ act: 'store', duo: 'store', ways: { main: { plan: S.plan, bare: true, kinds: 1, look: () => 0 } }, keep: true, props: [], icon,
    each: true, ...o });
  const desk = (o) => ({ ways: { main: {} }, keep: true, props: [], icon, cast: (c, A, s) => { const m = s.fin ? 'happy' : 'awake';
    A.friend(c, 'owl', m, 170, 280, 1.16, s.hop(0)); A.actor(c, 'wab', s.fin ? m : 'normal', 120, 1000, 1.16, s.hop(1)); }, ...o });
  Object.assign(Game.stage.all.sx.zones, {
    z1: zone({ layout: S.sky1, cast: cast([132, 1.1, 130], [1156, 1.1, 88]) }),
    z2: zone({ layout: S.sky2, cast: cast([120, 1.1, 130], [1150, 1.1, 88]) }),
    z3: zone({ layout: S.sky3, cast: cast([132, 1.1, 140], [1156, 1.1, 92]) }),
    z4: desk(Game.sky.split), z7: desk(Game.sky.snip),
    z5: zone({ layout: S.sky5, cast: cast([132, 1.1, 130], [1156, 1.1, 88]) }),
    z6: zone({ layout: S.sky6, cast: cast([132, 1.1, 130], [1156, 1.1, 88]) }),
    z8: zone({ layout: S.sky8, cast: cast([132, 1.1, 130], [1156, 1.1, 88]) })
  });
})();
