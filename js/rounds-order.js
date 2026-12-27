// วิธีเล่นกลางที่ 5 และ 6: ตามใบสั่ง (order) กับ คิดเอง (make)  ช่องของแผนดูหัวไฟล์ js/rounds.js ตัวอย่างการใช้อยู่ใน js/stages/s2.js
// ใบสั่ง ด่านส่ง: layout({ len ต้องทำกี่อย่าง, all รวมตัวหลอก, size }, rnd, ฉาก, ชุด) => { list, order, kit ของที่ด่านใช้เองอยู่ที่ st.kit },
//   any = ทำอันไหนก่อนก็ได้, page: { title, w, h, on(เป้า) ติดถูกเมื่อไร (ไม่ใส่ = ทำเสร็จ), row(c, เป้า) วาดหนึ่งบรรทัด หรือ pic(c, st) วาดเป็นรูปเดียว
//   หรือ sum(c, ชนิด) รวมเป็นชนิดละกี่อัน }, send = สองคน ครบแล้วคนแป้นกดส่งเอง  สองคน: ใบสั่งปิดอยู่ คนแป้นกด Space
//   เปิดทีละข้อ
// คิดเอง ไม่มีผิดถูก มีสองแบบ
//   เรียงแถว: config ใส่ lens = กี่ช่องต่อฉาก ที่เรียกมาแล้วอยู่ใน st.made [{ t เป้า, k ลำดับเป้า, at เวลา, tool }] ด่านวาดแถวเองใน above
//     ครบแล้วเป้าทุกอันเปิด ฉากจบเอง (st.show = เวลาที่เริ่มโชว์) shown = ป้ายตอนโชว์
//   แต่งของ: ใส่ count = กี่ฉาก least = ทำกี่อย่างจึงกดเสร็จได้ ด่านส่ง take(เป้า, st) และ made(st) => ทำไปแล้วกี่อย่าง
// ทั้งสองวิธี: under(c, st, up) วาดใต้เป้า above(c, st, up) วาดทุกเฟรม  up = ฉากเลื่อนออกไปแล้วกี่พิกเซล
(function () {
  const Game = window.Game, Art = window.Art, Q = Art.paper, V = Art.view, U = Art.board, C = Game.config, T = Game.text, R = Game.rounds;
  const two = () => Game.players.two(), slide = (st) => (st.targets[0] ? st.targets[0].up : 0), X = 184, Y = 112;
  const tick = (c, x, y, on) => { V.piece(c, V.disc(x, y, 17), on ? '#3fa563' : '#fff', 4); if (on) Q.line(c, [[x - 8, y], [x - 2, y + 7], [x + 9, y - 7]], 5,
    '#fff'); };

  R.ways.order = (st, def, own) => {
    const cfg = { ...C.ways.order, ...C.zones[st.id].order }, page = own.page, w = page.w || 160;
    const slip = (c) => { // แผ่นใบสั่ง วาดเก็บไว้ เปลี่ยนเมื่อทำเสร็จหนึ่งข้อหรือเพื่อนเปิดปิด
      const list = st.order.map((k) => st.targets[k]), shut = st.turn(), on = page.on || ((t) => t.done), n = list.findIndex((t) => !on(t)),
        h = page.h || 78 + list.length * 58,
        sum = page.sum && [...new Set(list.map((t) => t.need))].sort().map((k) => [k, list.filter((t) => t.need === k)]),
        key = ['slip', st.id, st.set, st.n, shut, sum ? sum.map(([, a]) => a.filter((t) => t.done).length) : page.pic ? '' : list.map((t) => +!!on(t))].join();
      U.put(c, key, w + 60, h + 60, X + w / 2, Y + h / 2, 1, (d) => { d.translate(-w / 2, -h / 2); U.card(d, 0, 0, w, h, 'cream', 14);
        V.piece(d, V.box2(w / 2 - 40, -16, 80, 28, 9), '#e8604a', 5); U.text(d, page.title, w / 2, 46, 28, '#a8583c');
        if (page.pic) { if (shut) U.text(d, '?', w / 2, h / 2 + 54, 90, '#c9a890'); else page.pic(d, st, w, h); return; }
        if (sum) { if (shut) { U.text(d, '?', w / 2, 170, 90, '#c9a890'); return; } sum.forEach(([k, a], i) => { const y = 94 + i * 58; d.save();
          d.translate(44, y); page.sum(d, k); d.restore(); a.forEach((t, j) => tick(d, 98 + j * 42, y, j < a.filter((o) => o.done).length)); }); return; }
        list.forEach((t, i) => { const y = 88 + i * 58; if (i === n) { d.fillStyle = '#ffdf8a'; V.box2(9, y - 27, w - 18, 54, 12)(d); d.fill(); }
          d.save(); d.translate(50, y); if (shut && !on(t)) U.text(d, '?', 0, 12, 34, '#c9a890'); else page.row(d, t); d.restore(); tick(d, w - 32, y, on(t));
        }); });
    };
    return {
      count: cfg.lens.length, strict: !own.any, secret: true, slip: true, send: own.send,
      tick: () => { if (st.phase === 'play' && st.next < 0 && !(own.send && two())) st.finish(); }, // เพื่อนลุกไปก่อนกดส่ง
      make: (n, rnd) => { const lv = R.level(st.id), len = cfg.lens[n]; return own.layout({ len, all: len + cfg.extra + (n && lv > 1 ? 1 : 0),
        size: cfg.size[lv] }, rnd, n, st.set); },
      under: own.under && ((c) => own.under(c, st, slide(st))),
      above: (c) => { if (own.above) own.above(c, st, slide(st)); if (st.phase !== 'over') slip(c); }
    };
  };

  // คิดเอง: เรียงแถว (lens) หรือแต่งของ (count least)
  R.ways.make = (st, def, own) => {
    const cfg = { ...C.ways.make, ...C.zones[st.id].make }, row = !!cfg.lens, len = () => cfg.lens[st.n], goal = st.goal;
    const made = () => (row ? st.made.length : own.made(st)), full = () => row && made() >= len(),
      ready = () => st.phase === 'play' && !full() && made() >= (row ? 1 : cfg.least);
    return {
      count: row ? cfg.lens.length : cfg.count, secret: true, free: true, clear: cfg.clear, end: cfg.end, len,
      tally: row && (() => Array.from({ length: len() }, (_, i) => ({ done: i < made() }))),
      make: (n, rnd) => own.layout({ size: cfg.size[R.level(st.id)] }, rnd, n, st.set),
      begin: () => { st.made = []; st.goal = goal; st.intro(); },
      take: (t) => { if (full()) return; // ครบแล้วทำเพิ่มไม่ได้
        const i = st.targets.indexOf(t); t.jump = 1; st.live = st.fresh = true; Game.hint.hit(); if (!row) { own.take(t, st); return; }
        st.made.push({ t, k: i, at: st.t, tool: 0 }); t.flash = true; t.off = st.t + cfg.flash; st.next = (i + 1) % st.targets.length; },
      tick: () => { st.targets.forEach((t) => { if (t.flash && st.t > t.off) { t.flash = false; st.live = true; } });
        if (st.phase !== 'play' || !full() || st.t - st.made[len() - 1].at < cfg.walk) return; st.goal = own.shown || goal; st.show = st.t; st.finish(); },
      look: () => { if (!ready()) return; if (row) { st.made = []; st.fresh = true; } else st.finish(); },
      low: () => (st.phase !== 'play' ? null : { at: 'corner', say: '', look: row ? T.redo : T.finish, icon: row ? 'again' : 'play', off: !ready() }),
      under: own.under && ((c) => own.under(c, st, slide(st))),
      above: own.above && ((c) => own.above(c, st, slide(st))),
      // ของที่แต่งเองไม่มีวันครบ บอตทำทุกชิ้นแล้วกดเสร็จ
      bot: () => { if (row || made() < st.targets.length) return null; const b = document.querySelector('#ui .low .btn'), r = b.getBoundingClientRect(),
        g = document.getElementById('game').getBoundingClientRect(), k = 1280 / g.width;
      return [{ do: 'click', x: (r.left + r.width / 2 - g.left) * k, y: (r.top + r.height / 2 - g.top) * k }]; }
    };
  };
})();
