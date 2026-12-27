// ด่าน 4 ป่าตัวอักษร: มี z2 ประตูสองภาษา โซนพิมพ์ใช้ type: true เครื่องพิมพ์อยู่ js/typing.js หน้าตาอยู่ js/type-skins.js
(function () {
  const Game = window.Game, D = window.Art.paperProps, trees = [{ art: 'tree', x: -560, z: 1.7, k: 1.2 }, { art: 'tree', x: 560, z: 1.7, k: 1.2 }];
  Game.stage.add('s4', { set: 's4', zones: {
    z2: { type: true, ways: { main: {}, order: {}, memo: {} }, props: trees,
      look: (c) => { c.save(); c.translate(0, 62); c.scale(0.4, 0.4); D.gate(c); c.restore(); } }
  } });
})();
