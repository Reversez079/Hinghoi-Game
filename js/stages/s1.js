// ด่าน 1 สวนมืด: ดอกไม้หลับ รังไข่ โคมไฟ จอจริง
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, Z = Game.config.zones, bloom = [0, 1, 2, 3].map((k) => [D.bloom(false, k), D.bloom(true, k)]),
    eggs = [0, 1, 2, 3].map((k) => D.egg(k));
  const shuffle = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]];
    } return a; };
  // ดอกไม้: 4 ดอก = สี่ทิศ 8 ดอก = รอบเวทีถึงมุม แถวกลางเหลื่อมกันไม่ให้ก้านบังดอกล่าง ซ้ายล่างเว้นให้วับ
  const FOUR = [[0, -1], [0, 1], [-1, 0], [1, 0]], EIGHT = [[-1, -1], [-0.05, -1], [1, -1], [-0.52, 0], [0.5, 0], [-0.6, 1], [0.12, 1], [1, 1]];
  const garden = (sizes, avoid, rnd, n) => { const far = Z.s1z1.spread[n], at = shuffle(sizes.length > 4 ? EIGHT : FOUR, rnd), jit = (k) => (rnd() - 0.5) * k;
    return sizes.map((s, i) => { const [x, y] = at[i] || [0, 0]; return { s, x: Math.round(640 + x * 395 * far + jit(36)),
      y: Math.round(342 + y * 148 * far + jit(20)) }; }); };
  // รังวางบนพื้น ใบเล็กอยู่ลึกเข้าไป
  const nests = (sizes, avoid, rnd) => { const col = shuffle([430, 680, 930], rnd); return sizes.map((s, i) => ({ s,
    x: Math.round(col[i % 3] + (rnd() - 0.5) * 110),
    y: Math.round(598 - (124 - s) * 1.9 - s * 0.72 + (rnd() - 0.5) * 24) })); };
  // เพื่อนบนเวที: วับยืนซ้ายเสมอ
  const wab = (S, c, s) => S.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', 108, 262, 1.16, s.hop(1));
  // ตัวอย่างโซน ด่านอื่นใช้ช่องเดียวกันนี้
  Game.stage.add('s1', {
    set: 's1', // ฉากใน Art.sets
    zones: {
      z1: { // บินแตะให้บาน ไม่ต้องคลิก
        act: 'move', ways: ['main'], kinds: 4, layout: garden, leave: 'down',
        look: (c, k, kind) => bloom[kind][+(k === 'on')](c),
        icon: (c, on) => { c.translate(0, -8); c.scale(0.68, 0.68); bloom[0][+on](c); },
        props: [
          { art: 'tree', x: -560, z: 1.75, k: 1.3 }, { art: 'tree', x: 560, z: 1.85, k: 1.2 }, { art: 'mush', x: 430, z: 1.35, k: 1.1, at: 0.15 },
          { art: 'flowers', x: -230, z: 1.6, at: 0.3 }, { art: 'mush', x: -300, z: 1.4, k: 0.9, at: 0.45 }, { art: 'flowers', x: 250, z: 1.5, at: 0.6 },
          { art: 'tree', x: 300, z: 2, k: 1.1, at: 0.75 }, { art: 'flowers', x: 20, z: 1.7, at: 0.9 }
        ],
        cast: (c, S, s) => wab(S, c, s)
      },
      z2: { // หยุดนิ่งให้ไข่ฟัก
        act: 'still', ways: ['main'], parts: 4, layout: nests, firstY: 450, leave: 'down',
        look: (c, k, kind, part) => { c.save(); c.translate(0, 72); c.scale(1.15, 1.15); D.nest(c); c.restore();
          if (k === 'on') c.drawImage(Art.friend('chick', 'awake').img, -88, -88, 176, 176); else eggs[part](c); },
        icon: (c, on) => { if (on) c.drawImage(Art.friend('chick', 'awake').img, -72, -72, 144, 144); else { c.globalAlpha = 0.6; eggs[0](c);
          c.globalAlpha = 1; } },
        props: [
          { art: 'tree', x: -560, z: 1.7, k: 1.3 }, { art: 'tree', x: 580, z: 1.8, k: 1.3 }, { art: 'mush', x: -120, z: 1.9, at: 0.15 },
          { art: 'flowers', x: 330, z: 2, at: 0.3 }, { art: 'flowers', x: -430, z: 1.5, at: 0.45 }, { art: 'mush', x: 560, z: 1.5, k: 1.1, at: 0.6 },
          { art: 'tree', x: -260, z: 2.05, k: 1.1, at: 0.75 }, { art: 'flowers', x: 120, z: 2, at: 0.9 }
        ],
        cast: (c, S, s) => wab(S, c, s)
      },
      z3: {
        act: 'click', // ท่าใน Stage.acts: click move still
        // ใส่เพิ่มได้: kinds จำนวนชนิดของเป้า, parts จำนวนภาพระหว่างทำ (ไข่ร้าว), layout(ขนาด, avoid, rnd, ฉากที่) วางเป้าเอง, firstY ความสูงของเป้าลองเอง,
        // leave 'down' จบฉากแล้วจมลงใต้เวที
        ways: ['main'], // วิธีเล่นที่มีแล้ว วิธีละ 1 ดาว
        spot: true, // มีหน้าตา spot แยก (ไม่ใส่ = ใช้ off)
        look: (c, k) => D.lamp(c, k === 'on', k === 'spot'), // หน้าตาเป้า (c, สถานะ, ชนิด, ทำไปแล้วกี่ส่วน 0-3)
        // off หลับ, spot ถึงตา, on ตื่นแล้ว วาดรอบ 0,0 กว้างราว 100
        icon: (c, on) => D.lamp(c, on), // ตัวนับในป้ายบนสุด
        avoid: [[890, 150, 60], [262, 560, 95]], // ห้ามวางเป้าทับดวงจันทร์และวับ
        props: [ // at 0-1 = เด้งขึ้นเมื่อเล่นไปแล้วเท่าไร
          { art: 'tree', x: -480, z: 1.7, k: 1.3 }, { art: 'tree', x: 540, z: 1.8, k: 1.3, at: 0.12 }, { art: 'flowers', x: -420, z: 1.25, k: 1.1, at: 0.2 },
          { art: 'mush', x: 480, z: 1.4, k: 1.1, at: 0.3 }, { art: 'flowers', x: -250, z: 1.5, at: 0.4 }, { art: 'flowers', x: 300, z: 1.55, at: 0.5 },
          { art: 'mush', x: -80, z: 1.75, k: 0.9, at: 0.6 }, { art: 'tree', x: 250, z: 2, k: 1.1, at: 0.7 }, { art: 'flowers', x: 90, z: 1.7, at: 0.8 },
          { art: 'tree', x: -240, z: 2, k: 1.1, at: 0.9 }
        ],
        // ตัวละครบนเวที วาดทุกเฟรม
        cast: (c, S, s) => { wab(S, c, s);
          if (s.fin) S.friend(c, 'chick', 'awake', 170, 1000, 1.2, s.hop(0)); }
      },
      z4: { // จอจริง: คลิกไอคอนให้ตรงกับรูปในป้าย บนจอก่อน แล้วค่อยแถบงาน ปิดท้ายด้วยปุ่มเริ่ม
        ways: ['main'], desk: { icons: ['pc', 'bin', 'folder', 'note'], pins: ['web', 'paint', 'calc'] },
        tasks: (n, rnd) => [...shuffle(['pc', 'bin', 'folder', 'note'], rnd).slice(0, n - 2), shuffle(['web', 'paint', 'calc'], rnd)[0],
          'start'].map(Game.desktop.find),
        props: [{ art: 'tree', x: -560, z: 1.75, k: 1.3 }, { art: 'tree', x: 560, z: 1.85, k: 1.2 }, { art: 'flowers', x: 430, z: 1.35, k: 1.1 },
          { art: 'mush', x: -430, z: 1.5 }],
        cast: (c, S, s) => { wab(S, c, s); if (s.fin) S.friend(c, 'chick', 'awake', 170, 1000, 1.2, s.hop(0)); }
      }
    }
  });
})();
