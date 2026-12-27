// วิธีเล่นกลางที่ 5 และ 6: ตามใบสั่ง (order) กับ คิดเอง (make)  ช่องของแผนดูหัวไฟล์ js/rounds.js ตัวอย่างการใช้อยู่ใน js/stages/s2.js
// ใบสั่ง ด่านส่ง: layout({ len ต้องทำกี่อย่าง, all รวมตัวหลอก, size }, rnd, ฉาก, ชุด) => { list, order, kit ของที่ด่านใช้เองอยู่ที่ st.kit },
//   any = ทำอันไหนก่อนก็ได้, page: { title, w, h, row(c, เป้า) วาดหนึ่งบรรทัด หรือ pic(c, st) วาดเป็นรูปเดียว }  สองคน: ใบสั่งปิดอยู่ คนแป้นกด Space
//   เปิดทีละข้อ
// คิดเอง ไม่มีผิดถูก มีสองแบบ
//   เรียงเป็นลำดับ: config.ways.make หรือ zones.make ใส่ lens = กี่ช่องต่อฉาก ด่านส่ง tint(เป้า) => { t ตัวอักษร, col สี } ครบแล้ววับเล่นตาม สองคนเพื่อนเล่นตาม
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
      const list = st.order.map((k) => st.targets[k]), shut = st.turn(), n = list.findIndex((t) => !t.done), h = page.h || 78 + list.length * 58,
        key = ['slip', st.id, st.set, st.n, shut, page.pic ? '' : n].join();
      U.put(c, key, w + 60, h + 60, X + w / 2, Y + h / 2, 1, (d) => { d.translate(-w / 2, -h / 2); U.card(d, 0, 0, w, h, 'cream', 14);
        V.piece(d, V.box2(w / 2 - 40, -16, 80, 28, 9), '#e8604a', 5); U.text(d, page.title, w / 2, 46, 28, '#a8583c');
        if (page.pic) { if (shut) U.text(d, '?', w / 2, h / 2 + 54, 90, '#c9a890'); else page.pic(d, st, w, h); return; }
        list.forEach((t, i) => { const y = 88 + i * 58; if (i === n) { d.fillStyle = '#ffdf8a'; V.box2(9, y - 27, w - 18, 54, 12)(d); d.fill(); }
          d.save(); d.translate(50, y); if (shut && !t.done) U.text(d, '?', 0, 12, 34, '#c9a890'); else page.row(d, t); d.restore(); tick(d, w - 32, y, t.done);
        }); });
    };
    return {
      count: cfg.lens.length, strict: !own.any, secret: true, slip: true,
      make: (n, rnd) => { const lv = R.level(st.id), len = cfg.lens[n]; return own.layout({ len, all: len + cfg.extra + (n && lv > 1 ? 1 : 0),
        size: cfg.size[lv] }, rnd, n, st.set); },
      under: own.under && ((c) => own.under(c, st, slide(st))),
      above: (c) => { if (own.above) own.above(c, st, slide(st)); if (st.phase !== 'over') slip(c); }
    };
  };

  R.ways.make = (st, def, own) => {
    const cfg = { ...C.ways.make, ...C.zones[st.id].make }, song = !!cfg.lens, len = () => cfg.lens[st.n]; let wait = 0;
    const full = () => { st.beat = 0; wait = cfg.lead; if (two()) st.echo = true; else st.phase = 'show'; st.fresh = true; }; // ให้เพื่อนหรือวับเล่นตาม
    const beat = (t) => { t.flash = st.live = st.fresh = true; t.jump = 1; t.off = st.t + cfg.flash; wait = cfg.gap; st.beat++;
      if (st.act.sound) st.act.sound(st, t); Game.hint.hit(); };
    const made = () => (song ? st.made.length : own.made(st)), ready = () => st.phase === 'play' && !st.echo && made() >= (song ? 1 : cfg.least);
    return {
      count: song ? cfg.lens.length : cfg.count, secret: true, free: true, tally: false, clear: cfg.clear, end: cfg.end, beat,
      make: (n, rnd) => own.layout({ size: cfg.size[R.level(st.id)] }, rnd, n, st.set),
      begin: () => { st.made = []; st.beat = 0; st.echo = false; st.intro(); },
      take: (t) => { if (song && st.made.length >= len()) return; // ครบแล้ว เคาะเพิ่มไม่ได้
        const i = st.targets.indexOf(t); t.jump = 1; st.live = st.fresh = true; Game.hint.hit(); if (!song) { own.take(t, st); return; }
        st.made.push(i); st.next = (i + 1) % st.targets.length; if (st.made.length === len()) full(); },
      tick: (dt) => {
        st.targets.forEach((t) => { if (t.flash && st.t > t.off) { t.flash = false; st.live = true; } }); if (!song) return;
        if (st.echo && !two()) { st.echo = false; st.phase = 'show'; wait = cfg.lead; } // เพื่อนลุกไป วับเล่นต่อให้
        if (st.phase !== 'show' && !(st.echo && st.beat === st.made.length)) return; wait -= dt; if (wait > 0) return;
        if (st.beat < st.made.length) beat(st.targets[st.made[st.beat]]); else { st.echo = false; st.finish(); }
      },
      look: () => { if (!ready()) return; if (song) { st.made = []; st.fresh = true; } else st.finish(); },
      low: () => (st.phase !== 'play' && st.phase !== 'show' ? null : !song ? { at: 'corner', say: '', look: T.finish, icon: 'play', off: !ready() }
        : { say: st.echo ? T.echo : st.phase === 'show' ? T.echoWab : T.song, look: T.redo, off: !ready(), dots: Array.from({ length: len() }, (_, i) => {
          const t = st.targets[st.made[i]]; return { ...(t ? own.tint(t) : { t: '', col: '' }), now: (st.echo || st.phase === 'show') && i === st.beat }; }) }),
      under: own.under && ((c) => own.under(c, st, slide(st))),
      above: (c) => { if (own.above) own.above(c, st, slide(st)); if (st.phase !== 'show') return;
        const t = st.targets[st.made[Math.max(0, st.beat - 1)]]; if (st.beat) Game.duo.fly(c, t.x + t.s * 0.7, t.y - t.s * 0.4, 96, 'happy', st.t); },
      // ของที่แต่งเองไม่มีวันครบ บอตทำทุกชิ้นแล้วกดเสร็จ
      bot: () => { if (song || made() < st.targets.length) return null; const b = document.querySelector('#ui .low .btn'), r = b.getBoundingClientRect(),
        g = document.getElementById('game').getBoundingClientRect(), k = 1280 / g.width;
      return [{ do: 'click', x: (r.left + r.width / 2 - g.left) * k, y: (r.top + r.height / 2 - g.top) * k }]; }
    };
  };
})();
