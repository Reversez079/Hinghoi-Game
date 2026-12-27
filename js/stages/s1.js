// ด่าน 1 สวนมืด: ดอกไม้หลับ รังไข่ โคมไฟ จอจริง
(function () {
  const Game = window.Game, Art = window.Art, D = Art.paperProps, Z = Game.config.zones, bloom = [0, 1, 2, 3].map((k) => [D.bloom(false, k), D.bloom(true, k)]),
    eggs = [0, 1, 2, 3].map((k) => D.egg(k)), flies = [0, 1, 2, 3].map((k) => [D.fly(false, k), D.fly(true, k)]);
  const shuffle = Game.rounds.shuffle, awake = (c, k) => c.drawImage(Art.friend('chick', 'awake').img, -k, -k, k * 2, k * 2);
  // ดอกไม้: 4 ดอก = สี่ทิศ 8 ดอก = รอบเวทีถึงมุม แถวใกล้กันเหลื่อมกันไม่ให้ก้านบังดอกล่าง ซ้ายล่างเว้นให้วับ มี 4 แบบ เลือกตามชุดโจทย์
  const FOUR = [[[0, -1], [0, 1], [-1, 0], [1, 0]], [[-0.8, -0.9], [0.85, -0.7], [-0.45, 0.8], [0.8, 0.9]], [[-1, -0.3], [-0.3, 0.8], [0.35, -0.9], [1, 0.4]],
    [[-0.9, 0.2], [-0.35, -1], [0.3, 0.7], [0.95, -0.4]]];
  const EIGHT = [[[-1, -1], [-0.05, -1], [1, -1], [-0.52, 0], [0.5, 0], [-0.6, 1], [0.12, 1], [1, 1]],
    [[-0.7, -1], [0.22, -1], [0.95, -1], [-1, 0], [-0.22, 0], [0.62, 0], [0.2, 1], [1, 1]],
    [[-0.45, -1], [0.55, -1], [-1, -0.15], [0.08, -0.05], [1, 0], [-0.45, 1], [0.42, 1], [0.95, 1]],
    [[-1, -0.6], [-0.62, 0.3], [-0.32, -0.95], [0, 0.35], [0.3, -0.75], [0.6, 0.6], [0.95, -0.95], [1, 0.65]]];
  const garden = (sizes, avoid, rnd, n, set) => { const far = Z.s1z1.spread[n], at = shuffle((sizes.length > 4 ? EIGHT : FOUR)[(set + n) % 4], rnd),
    jit = (k) => (rnd() - 0.5) * k;
    return sizes.map((s, i) => { const [x, y] = sizes.length > 1 ? at[i] : [0, 0]; return { s, x: Math.round(640 + x * 395 * far + jit(36)),
      y: Math.round(342 + y * 148 * far + jit(20)) }; }); };
  // รังวางบนพื้น ใบเล็กอยู่ลึกเข้าไป
  const nests = (sizes, avoid, rnd, n, set) => { const col = shuffle([[430, 680, 930], [470, 640, 900], [420, 730, 960], [500, 760, 990]][(set + n) % 4],
    rnd); return sizes.map((s, i) => ({ s,
    x: Math.round(col[i % 3] + (rnd() - 0.5) * 40),
    y: Math.round(598 - (124 - s) * 1.9 - s * 0.72 + (rnd() - 0.5) * 24) })); };
  // จำลำดับ: รังวางสลับหน้าหลัง ใกล้กันพอให้เห็นครบในตาเดียว
  const row = (sizes, avoid, rnd) => { const n = sizes.length, gap = Math.min(190, 640 / (n - 1)), up = rnd() > 0.5 ? 0 : 1; return sizes.map((s, i) => ({ s,
    x: Math.round(700 + (i - (n - 1) / 2) * gap + (rnd() - 0.5) * 20), y: Math.round(((i + up) % 2 ? 500 : 372) + (rnd() - 0.5) * 24) })); };
  // หาในที่มืด: 10 ที่ซ่อนทั่วสนามหญ้า สองแถวเหลื่อมกัน
  const hide = (sizes, avoid, rnd) => shuffle(sizes.map((s, i) => ({ s, x: Math.round(262 + (i % 5) * 172 + (i > 4 ? 78 : 0) + (rnd() - 0.5) * 44),
    y: Math.round((i > 4 ? 500 : 366) + (rnd() - 0.5) * 36) })), rnd);
  // เพื่อนบนเวที: วับยืนซ้ายเสมอ (สองคน js/duo.js วาดเอง)
  const wab = (S, c, s) => s.duo || S.actor(c, 'wab', s.fin || s.clear ? 'happy' : 'normal', 108, 262, 1.16, s.hop(1));
  // ตัวอย่างโซน ด่านอื่นใช้ช่องเดียวกันนี้
  Game.stage.add('s1', {
    set: 's1', // ฉากใน Art.sets
    zones: {
      z1: { // บินแตะให้บาน ไม่ต้องคลิก
        act: 'move', duo: 'wind', ways: { main: {},
          // ผีเสื้อละเมอ plain = ตอนหลับหน้าตาเดียวกันทุกสี card = ภาพบนการ์ดเลือกวิธี
          move: { kinds: 4, plain: true, word: Game.text.follow, look: (c, k, kind) => flies[kind][+(k === 'on')](c), leave: 'up',
            icon: (c, on) => { c.scale(0.86, 0.86); flies[0][+on](c); }, card: (c) => [[-44, 22, 0.62, 1, 1], [46, -14, 0.8, 0, 0]].forEach(([x, y, s, k,
              on]) => { c.save(); c.translate(x, y); c.scale(s, s); flies[k][on](c); c.restore(); }) }, pic: {} }, kinds: 4, layout: garden, leave: 'down',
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
        act: 'still', duo: 'warm',
        ways: { main: {}, memo: { layout: row, low: 'up' }, dark: { layout: hide, cast: (c, S, s) => { if (s.fin || s.clear) wab(S, c, s);
          } } }, parts: 4, layout: nests, firstY: 450, leave: 'down',
        look: (c, k, kind, part) => { c.save(); c.translate(0, 72); c.scale(1.15, 1.15); D.nest(c); c.restore();
          if (k === 'on') awake(c, 88); else eggs[part](c); },
        icon: (c, on) => { if (on) awake(c, 72); else { c.globalAlpha = 0.6; eggs[0](c);
          c.globalAlpha = 1; } },
        props: [
          { art: 'tree', x: -560, z: 1.7, k: 1.3 }, { art: 'tree', x: 580, z: 1.8, k: 1.3 }, { art: 'mush', x: -120, z: 1.9, at: 0.15 },
          { art: 'flowers', x: 330, z: 2, at: 0.3 }, { art: 'flowers', x: -430, z: 1.5, at: 0.45 }, { art: 'mush', x: 560, z: 1.5, k: 1.1, at: 0.6 },
          { art: 'tree', x: -260, z: 2.05, k: 1.1, at: 0.75 }, { art: 'flowers', x: 120, z: 2, at: 0.9 }
        ],
        cast: (c, S, s) => wab(S, c, s)
      },
      z3: {
        act: 'click', duo: 'wind', // duo = งานของคนแป้นในเรื่องหลัก ชื่ออยู่ใน js/duo.js วิธีเล่นซ้ำมีงานประจำอยู่แล้ว
        // ท่าใน Stage.acts: click move still
        // ใส่เพิ่มได้: kinds จำนวนชนิดของเป้า, parts จำนวนภาพระหว่างทำ (ไข่ร้าว), layout(ขนาด, avoid, rnd, ฉากที่) วางเป้าเอง, firstY ความสูงของเป้าลองเอง,
        // leave 'down' จบฉากแล้วจมลงใต้เวที
        // วิธีเล่น วิธีละ 1 ดาว กติกาอยู่ใน js/rounds.js ใส่ layout avoid ของวิธีนั้นได้ (memo ต้องเว้นแผ่นล่างของจอ)
        ways: { main: {}, memo: { avoid: [[890, 150, 60], [262, 520, 120], ...[430, 520, 610, 700, 790, 880, 970, 1060].map((x) => [x, 560, 62])] }, pic: {} },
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
        // จุดร้องนำในวิธีจำลำดับ และมาดูรูปในวิธีต่อเป็นภาพ
        cast: (c, S, s) => { if (s.way === 'memo') { // สองคน: ถอยให้วับยืน
          S.friend(c, 'chick', 'awake', s.duo ? 130 : 190, s.duo ? 352 : 262, s.duo ? 1.5 : 1.16, s.fin ? s.hop(0) : s.show && !S.lite
          ? Math.abs(Math.sin(s.t * 6)) * 10 : 0); return; }
        wab(S, c, s); if (s.fin || s.way === 'pic') S.friend(c, 'chick', 'awake', 170, 1000, 1.2, s.hop(0)); }
      },
      z4: { // จอจริง: คลิกไอคอนให้ตรงกับรูปในป้าย บนจอก่อน แล้วค่อยแถบงาน ปิดท้ายด้วยปุ่มเริ่ม
        // รอบแรกไอคอนอยู่ที่เดิม เล่นซ้ำไอคอนเปลี่ยนชนิดและเปลี่ยนที่ ปุ่มเริ่มแทรกข้อไหนก็ได้
        ways: { main: {} }, desk: (rnd, again) => (again ? { icons: shuffle(['pc', 'bin', 'folder', 'note', 'photo', 'song'], rnd).slice(0, 5),
          pins: shuffle(['web', 'paint', 'calc', 'gear'], rnd).slice(0, 3) } : { icons: ['pc', 'bin', 'folder', 'note'], pins: ['web', 'paint', 'calc'] }),
        tasks: (n, rnd, desk, again, set) => { // เริ่มจากไอคอนที่ set % 4 กับแถบงานที่ set % 3 ครบ 12 ชุดไม่ซ้ำกัน
          const from = set % 4, a = [desk.icons[from], ...shuffle(desk.icons.filter((_, i) => i !== from), rnd).slice(0, n - 3), desk.pins[set % 3], 'start'];
          return (again ? shuffle(a, rnd) : a).map(Game.desktop.find); },
        props: [{ art: 'tree', x: -560, z: 1.75, k: 1.3 }, { art: 'tree', x: 560, z: 1.85, k: 1.2 }, { art: 'flowers', x: 430, z: 1.35, k: 1.1 },
          { art: 'mush', x: -430, z: 1.5 }],
        cast: (c, S, s) => { wab(S, c, s); if (s.fin) S.friend(c, 'chick', 'awake', 170, 1000, 1.2, s.hop(0)); }
      }
    }
  });
})();
