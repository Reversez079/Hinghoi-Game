// ด่าน 1 สวนมืด ตอนนี้มีโซน 3 โคมไฟ
(function () {
  const Game = window.Game, D = window.Art.paperProps;
  // ตัวอย่างโซน ด่านอื่นใช้ช่องเดียวกันนี้
  Game.stage.add('s1', {
    set: 's1', // ฉากใน Art.sets
    zones: {
      z3: {
        act: 'click', // ท่าใน Stage.acts
        ways: ['main'], // วิธีเล่นที่มีแล้ว วิธีละ 1 ดาว
        look: (c, k) => D.lamp(c, k === 'on', k === 'spot'), // หน้าตาเป้า: off หลับ, spot ถึงตา, on ตื่นแล้ว วาดรอบ 0,0 กว้างราว 100
        icon: (c, on) => D.lamp(c, on), // ตัวนับในป้ายบนสุด
        avoid: [[890, 150, 60], [262, 560, 95]], // ห้ามวางเป้าทับดวงจันทร์และวับ
        props: [ // at 0-1 = เด้งขึ้นเมื่อเล่นไปแล้วเท่าไร
          { art: 'tree', x: -480, z: 1.7, k: 1.3 }, { art: 'tree', x: 540, z: 1.8, k: 1.3, at: 0.12 }, { art: 'flowers', x: -420, z: 1.25, k: 1.1, at: 0.2 },
          { art: 'mush', x: 480, z: 1.4, k: 1.1, at: 0.3 }, { art: 'flowers', x: -250, z: 1.5, at: 0.4 }, { art: 'flowers', x: 300, z: 1.55, at: 0.5 },
          { art: 'mush', x: -80, z: 1.75, k: 0.9, at: 0.6 }, { art: 'tree', x: 250, z: 2, k: 1.1, at: 0.7 }, { art: 'flowers', x: 90, z: 1.7, at: 0.8 },
          { art: 'tree', x: -240, z: 2, k: 1.1, at: 0.9 }
        ],
        // ตัวละครบนเวที วาดทุกเฟรม
        cast: (c, S, s) => { S.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', 108, 262, 1.16, s.hop(1));
          if (s.fin) S.friend(c, 'chick', 'awake', 170, 1000, 1.2, s.hop(0)); }
      }
    }
  });
})();
