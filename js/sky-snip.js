// หอดูดาว ดาว 7 ถ่ายภาพหน้าจอ (จอจำลอง): กดสามปุ่มบนแผ่น แล้วลากกรอบให้ได้ของครบ ไม่ติดของอื่น  เครื่องมืออยู่ js/desk-snip.js
// ข้อ 1 เกาะทั้งเกาะ  2 รูปเดียวจากสามรูป  3 ทั้งหน้าต่าง  4 สองรูปในภาพเดียว ทำเอง   สองคน: คนเมาส์ลากกรอบ คนแป้นขยับขอบแล้วกด Enter ถ่าย
(function () {
  const Game = window.Game, Art = window.Art, Desk = Game.desktop, Snip = Desk.snip, Web = Game.web, Sky = Game.sky, T = Game.text.sky.snip, U = Art.board,
    two = () => Game.players.two(), ONE = { web: [90, 8, 1000, 470] }, PAIR = { web: [40, 8, 590, 470], chrome: [650, 8, 590, 470] }, SLACK = 12,
      INK = '#1d3a5c',
    THINGS = ['แมว', 'ปลา', 'กล้วย', 'ว่าว', 'บ้าน', 'รถ', 'ดอกไม้', 'ไข่', 'ขนม', 'เรือ', 'หมา', 'ลิง'], shuffle = Game.rounds.shuffle;
  const say = (t) => Game.screens.say(document.getElementById('ui'), t), size = {};
  // ขอบจริงของรูป วัดจากจุดที่มีสี (ครั้งเดียวต่อรูป) คืน [x, y, w, h] เทียบกับจุดที่วาง
  const tight = (key, fn) => { if (size[key]) return size[key]; const R = 220, v = document.createElement('canvas'); v.width = v.height = R * 2;
    const c = v.getContext('2d', { willReadFrequently: true }); c.translate(R, R); fn(c); const d = c.getImageData(0, 0, R * 2, R * 2).data;
    let [a, b, p, q] = [R * 2, R * 2, 0, 0]; for (let y = 0; y < R * 2; y += 2) for (let x = 0; x < R * 2; x += 2) if (d[(y * R * 2 + x) * 4 + 3] > 60) {
      a = Math.min(a, x); p = Math.max(p, x + 2); b = Math.min(b, y); q = Math.max(q, y + 2); } return (size[key] = [a - R, b - R, p - a, q - b]); };
  const join = (list) => { const x = Math.min(...list.map((r) => r[0])), y = Math.min(...list.map((r) => r[1])); return [x, y,
    Math.max(...list.map((r) => r[0] + r[2])) - x, Math.max(...list.map((r) => r[1] + r[3])) - y]; };

  // หน้าเว็บทั้งหน้าเป็นผืนเดียว  items = [{ name, fn, x, y, hit ต้องได้ }]  lines = ตัวหนังสือด้านซ้าย  o.page = ผืนที่วาด o.items[].b = ขอบบนผืน
  const paint = (o) => (p) => { p.classList.add('shot'); const w = p.clientWidth, h = p.clientHeight, [v, c] = Art.paper.canvas(w * 2, h * 2); c.scale(2, 2);
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#e4f5ff'); g.addColorStop(1, '#a4d6f2'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    let wide = 0; o.lines.forEach((t, i) => { const s = i ? 28 : 38; U.text(c, t, 34, i ? 74 + i * 48 : 62, s, INK, 'left'); wide = Math.max(wide,
      U.width(c, t, s)); });
    o.items.forEach((e) => { const b = tight(e.key, e.fn); e.b = [e.x + b[0], e.y + b[1], b[2], b[3]]; c.save(); c.translate(e.x, e.y); e.fn(c);
      c.restore(); });
    o.words = { name: T.words, b: [34, 26, wide, 48 * o.lines.length] }; v.style.width = w + 'px'; v.style.height = h + 'px'; v.className = 'shotpage';
    p.append(v); o.page = v; };
  // ขอบบนผืน → ขอบบนจอจำลอง
  const real = (o, b) => { const r = Snip.rect(o.page); return [r[0] + b[0], r[1] + b[1], b[2], b[3]]; };
  // กรอบนี้ได้ของครบและไม่ติดของอื่นไหม  '' = พอดี ไม่อย่างนั้นคืนเหตุผล
  const judge = (box, need, rest) => { const [x, y, w, h] = box, t = join(need); if (x > t[0] + SLACK) return T.lack.l;
    if (x + w < t[0] + t[2] - SLACK) return T.lack.r;
    if (y > t[1] + SLACK) return T.lack.u; if (y + h < t[1] + t[3] - SLACK) return T.lack.d; const e = rest.find(({ b }) => Math.min(x + w, b[0] + b[2])
      - Math.max(x, b[0]) > SLACK && Math.min(y + h, b[1] + b[3]) - Math.max(y, b[1]) > SLACK); return e ? T.extra(e.name) : ''; };

  const tasks = (count, rnd, desk, again, set) => {
    const key = (i) => Web.keys[(set + i * 5) % 12], about = (k) => [Web.name(k), Web.fair[k].see.join(''), Web.fair[k].at],
      isle = (k, x, y, s) => ({ key: k + s, name: Web.name(k), fn: (c) => Web.isle(c, k, 0, 0, s), x, y, hit: true }),
      pic = (w, x, y, s) => ({ key: w + s, name: w, fn: (c) => Game.store.pic(c, w, 0, 0, s), x, y }), COL = [500, 690, 880];
    const make = [
      () => { const k = key(0); return { ask: T.isle, wins: { web: { k, lines: about(k), items: [isle(k, 700, 330, 1.06)] } } }; },
      () => { const l = shuffle(THINGS, rnd).slice(0, 3), n = set % 3, items = l.map((w, i) => pic(w, COL[i], 190, 128)); items[n].hit = true;
        return { ask: T.one(l[n]), wins: { web: { k: key(1), lines: [Web.name(key(1)), ...l], items } } }; },
      () => { const ks = [key(2), key(3)], n = set % 2, wins = {}; ['web', 'chrome'].forEach((w, i) => { wins[w] = { k: ks[i], lines: about(ks[i]).slice(0, 2),
        items: [isle(ks[i], 400, 330, 0.84)] }; }); return { ask: T.whole(Web.name(ks[n])), app: ['web', 'chrome'][n], name: Web.name(ks[n]), wins }; },
      // สองรูปที่อยู่ติดกัน ข้างกันหรือบนล่าง
      () => { const l = shuffle(THINGS, rnd).slice(0, 6), [p, q] = [[0, 1], [1, 4], [4, 5], [2, 5], [3, 4], [0, 3], [1, 2]][Math.floor(rnd() * 7)],
        items = l.map((w, i) => pic(w, COL[i % 3], i < 3 ? 92 : 262, 116)); items[p].hit = items[q].hit = true;
        return { ask: T.two(l[p], l[q]), wins: { web: { k: key(4), lines: [Web.name(key(4))], items } } }; }];
    return make.slice(0, count).map((fn, i) => {
      const o = fn(), apps = Object.keys(o.wins), HOME = apps.length > 1 ? PAIR : ONE, main = o.wins.web,
        need = () => main.items.filter((e) => e.hit).map((e) => real(main, e.b)),
        rest = () => [...main.items.filter((e) => !e.hit), main.words].map((e) => ({ name: e.name, b: real(main, e.b) }));
      const show = (k) => { Sky.visit(k, o.wins[k].k, paint(o.wins[k])); Desk.place(k, HOME[k]); };
      const aim = () => { if (o.app) return { app: o.app }; const [x, y, w, h] = join(need()); return { box: [x - 14, y - 14, w + 28, h + 28] }; };
      // ถ่ายแล้วได้อะไร
      const why = () => { if (Snip.mode === 'full') return T.all;
        if (o.app) { if (Snip.mode === 'window') return Snip.app === o.app ? '' : T.other(o.wins[Snip.app] ?
        Web.name(o.wins[Snip.app].k) : T.win); return judge(Snip.box, [HOME[o.app]], apps.filter((k) => k !== o.app).map((k) => ({ name: Web.name(o.wins[k].k),
        b: HOME[k] }))); } return judge(Snip.box, need(), rest()); }, ready = () => two() && !!Snip.box && (Snip.mode !== 'window' || Snip.sure) && !why();
      const K = (k, name, press) => ({ k: 'key', pic: k === 'win' ? 'win' : 'key:' + name, say: press,
        tx: () => (two() && k !== 'win' ? T.keyTip(name) : '') }),
        steps = [K('win', '', T.press), K('shift', 'Shift', T.after('Shift')), K('s', 'S', T.after('S')), ...(o.app ? [{ k: 'mode', pic: 'wmode', say: T.mode,
          tx: T.modes.window }, { k: 'pick', pic: 'pick', say: T.pick(o.name) }] : [{ k: 'frame', pic: 'frame', say: o.ask }])],
        ENTER = { k: 'enter', pic: 'key:Enter', say: T.enter, card: 'enter' };
      const now = () => { const h = Snip.held; if (!Snip.on) return !h.win ? 'snip:win' : !h.shift ? 'snip:shift' : 'snip:s'; if (ready()) return 'snip:frame';
        return o.app ? (Snip.mode === 'window' ? 'snip:pick' : 'snip:window') : Snip.mode === 'rect' ? 'snip:a' : 'snip:rect'; };
      const t = { pic: 'frame', at: `snip${i}`, sig: [o.ask, set % 12, i].join(), get plan() { return two() ? [...steps, ENTER] : steps; }, goal: o.ask,
        ask: o.ask,
        on: () => { if (Snip.got) return steps.length - (two() ? 0 : 1); const n = ['snip:win', 'snip:shift', 'snip:s'].indexOf(now());
          return n >= 0 ? n : now() === 'snip:frame' ? steps.length : now() === 'snip:window' ? 3
          : steps.length - 1; },
        now, how: () => (now() === 'snip:a' ? 'hold' : now() === 'snip:frame' ? 'enter' : 'left'), to: () => (now() === 'snip:a' ? 'snip:b' : null),
        begin: () => { Desk.tidy(); apps.forEach(show); Snip.open(aim); },
        keep: () => { const lost = apps.find((k) => !Desk.box(k)); if (lost) show(lost); },
        ok: (e) => { if (e.do !== 'snip') return null; if (e.act === 'key') return 'step'; if (e.act === 'early') { say(T.early); return false; }
          if (e.act === 'on') { apps.forEach((k) => { Desk.place(k, HOME[k]); Desk.front(k); }); return 'step'; } // หน้าต่างที่ย้ายไป กลับมาอยู่ที่เห็นได้
          if (e.act === 'mode') return (e.id === 'window') === !!o.app ? 'step' : null; if (e.act === 'tiny') { say(T.tiny); return false; }
          if (e.act === 'frame') { const w = why(); if (w) say(w); return w ? null : 'step'; } if (e.act !== 'shot') return null;
          const w = why(); if (w) { say(w); Snip.again(); return false; } Snip.keep(); return true; },
        bot: () => { const id = now(), p = Desk.at(id), q = id === 'snip:a' && Desk.at('snip:b'); if (!p) return null;
          if (id === 'snip:frame') return [{ do: 'key',
          key: 'Enter' }]; return q ? [{ do: 'drag', x: p.x, y: p.y, to: [[q.x, q.y]] }] : [{ do: 'click', x: p.x, y: p.y }]; },
        rows: () => (!Snip.on ? T.rows.keys : Snip.mode === 'window' || (o.app && !Snip.box) ? (Snip.sure ? T.rows.sure : T.rows.pick)
          : Snip.box ? T.rows.go : T.rows.frame) };
      return t; }); };

  const ARROW = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' };
  // คนแป้น: Shift กับ S ตอนเริ่ม ลูกศรขยับขอบ Enter ถ่าย
  const key = (st, e) => { if (!two()) return false; if (!Snip.on) { if (/^Shift/.test(e.code)) { Snip.press('shift', true); return true; }
    if (e.code === 'KeyS' && !e.repeat) { Snip.press('s'); return true; } return false; }
  if (ARROW[e.code]) { Snip.nudge(ARROW[e.code], e.shift); return true; }
  if (/Enter$/.test(e.code) && !e.repeat && Snip.box && (Snip.mode !== 'window' || Snip.sure)) { Desk.on({ do: 'snip', act: 'shot' }); return true;
    } return false; };
  let was = '';
  Sky.snip = { desk: { icons: ['bin'], pins: ['web', 'chrome'], place: { ...PAIR, ...ONE } }, tasks, key,
    tick: (st) => { const t = st.targets[st.n], r = t.rows().join(); t.keep(); if (r !== was) { was = r; st.fresh = true; } },
    pair: (st) => ({ rows: st.targets[st.n].rows(), lamps: null }) };
})();
