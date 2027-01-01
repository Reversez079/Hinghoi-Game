// ตัวช่วยเรื่องล้อเมาส์ในด่านลิฟต์: ภาพเมาส์จริงมีนิ้วหมุนล้อให้ดู  คลิกแทนหมุนหรือนิ่งนาน = บอกวิธี และโชว์ปุ่มลูกศรไว้กดแทน
(function () {
  const Game = window.Game, Art = window.Art, A = Game.stage.acts, L = A.liftAt, V = Art.view, U = Art.board, C = Game.config, W = 182, H = 226;
  const H2 = (A.liftHelp = {}), T = () => Game.text.lift;
  // v.nag = เวลาที่บอกวิธี ('' ยังไม่บอก)  v.show = โชว์ปุ่มลูกศรแล้ว
  H2.nag = (st, why) => { const v = st.lift; if (v.nag !== why) v.nag = why; v.show = true; };
  H2.clear = (st) => { st.lift.nag = ''; };
  H2.tick = (st) => { const v = st.lift; if (st.phase === 'play' && !v.nag && !v.hand && Game.hint.state().idle > C.lift.help) H2.nag(st, 'idle'); };
  // d = ต้องไปทางไหน 1 ขึ้น -1 ลง 0 ไม่บอก
  H2.box = (c, st, d) => {
    const v = st.lift, [x, y] = L.gear, hot = !!v.nag, how = d > 0 ? 'wheelup' : d < 0 ? 'wheeldown' : 'wheel', word = T()[how], still = Game.scene.lite;
      if (st.phase === 'play') Game.guide.see(word);
    U.put(c, 'rollbox' + how + hot, W + 60, H + 60, x, y, 1, (g) => { U.card(g, -W / 2, -H / 2, W, H, hot ? 'go' : 'cream', 14); U.mouse(g, -8, -30, 1.05, how);
      U.text(g, word, 0, 97, 30); });
    // นิ้วไปตามทางที่ต้องหมุนแล้วยกกลับ เฉพาะฉากแรกหรือตอนติด ฉากอื่นนิ้ววางนิ่ง
    const u = (st.t % 1.1) / 1.1, e = u < 0.6 ? u / 0.6 : (1 - u) / 0.4, turn = !still && st.phase === 'play' && (st.n === 0 || hot), way = d ||
      (st.t % 2.2 < 1.1 ? 1 : -1),
      dy = turn ? way * (7 - 14 * e) : 0;
    U.put(c, 'rollhand', 130, 130, x + 13, y + 9 + dy, 1, (g) => { g.beginPath(); g.rect(-65, -65, 130, 104); g.clip(); // ตัดก่อนถึงตัวหนังสือ
      Art.hand(g, 0, -1, 0.86, { pose: 'roll', act: ['index'] }); });
  };
  H2.front = (c, st, d) => {
    const v = st.lift; if (v.show && st.phase === 'play') {
      [[L.up, -1, d > 0], [L.down, 1, d < 0]].forEach(([p, e, hot]) => U.put(c, 'updown' + e + hot, 90, 90, p[0], p[1], 1, (g) => {
        U.card(g, -31, -31, 62, 62, hot ? 'go' : 'nav', 14); V.poly([[-15, -e * 9], [15, -e * 9], [0, e * 13]])(g); g.fillStyle = hot ? U.PLUM : '#fff';
          g.fill(); }));
      U.put(c, 'broke', 270, 80, L.gear[0], L.up[1] + 59, 1, (g) => { U.card(g, -103, -20, 206, 40, 'cream', 12); U.text(g, T().broke, 0, 9, 26); });
    }
    if (!v.nag || st.phase !== 'play') return; const word = v.nag === 'click' ? T().noClick : T().finger;
    U.put(c, 'rolltip' + v.nag, 560, 110, 640, 158, 1, (g) => { const w = U.width(g, word, 32) + 56; U.card(g, -w / 2, -32, w, 64, 'cream', 14);
      U.text(g, word, 0, 11, 32); });
  };
})();
