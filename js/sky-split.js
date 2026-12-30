// หอดูดาว ดาว 4 แบ่งครึ่งจอ (จอจำลอง): ลากเว็บไปขอบหนึ่ง ลากบันทึกไปอีกขอบ แล้วอ่านข้างหนึ่งจดอีกข้าง  ข้อสุดท้ายเกาะใหม่ ทำเองทั้งหมด
// ชนขอบไหนก่อนก็ได้ อีกบานต้องไปอีกฝั่ง  ปิดหน้าต่างที่ต้องใช้ เกมเปิดกลับมาให้พร้อมคำที่จดไว้
(function () {
  const Game = window.Game, Art = window.Art, Desk = Game.desktop, Web = Game.web, Sky = Game.sky, T = Game.text.sky.split, HALF = 640,
    HOME = { web: [430, 30, 700, 470], note: [70, 90, 520, 400] },
    // ที่เริ่มของหน้าต่าง: อยู่ค่อนไปทางขอบที่จะไป พอเว็บไปถึงขอบแล้วจะไม่บังบันทึก
    home = (k, web) => { const [x, y, w, h] = HOME[k]; return [web === 'l' ? 1280 - x - w : x, y, w, h]; };
  const say = (t) => Game.screens.say(document.getElementById('ui'), t), el = (p, tag, cls, text) => { const e = document.createElement(tag);
    if (cls) e.className = cls; if (text) e.textContent = text; return p.appendChild(e); };
  // เปิดหน้าเว็บที่โซนวาดเอง ล็อกช่องที่อยู่ไว้ เด็กจะได้ไม่หลุดไปหน้าอื่น
  Sky.visit = (app, k, paint) => { const u = Web.url(k, 'sky'); Web.extra[u] = { title: Web.name(k), paint }; Desk.web.visit(app, u);
    const w = Desk.box(app).el; w.addr.disabled = true; w.page.classList.add('own'); return w; };
  // ครึ่งไหนของจอ l r หรือ '' ถ้ายังไม่ชนขอบ
  const half = (k) => { const b = Desk.box(k); return !b || b.min || b.max || b.at[2] !== HALF ? '' : b.at[0] === 0 ? 'l' : b.at[0] === HALF ? 'r' : ''; },
    far = { l: 'r', r: 'l', '': '' }, both = () => !!half('web') && half('note') === far[half('web')];

  const tasks = (count, rnd, desk, again, set) => {
    const pick = (list, no) => { const l = list.filter((w) => w !== no); return l[Math.floor(rnd() * l.length)]; };
    // หนึ่งเกาะ: ของสามแถวในเว็บ ถามแถวเดียว  side = เว็บไปขอบไหน
    const isle = (k, q, side) => { const w = Web.sites[k].w, rows = T.rows.map(([t, list]) => [t, pick(list, w)]); return { k, rows, ask: rows[q][0],
      quiz: T.rows[q][2],
      word: rows[q][1], side: { web: side, note: far[side] }, head: `${T.to(Web.name(k))}\n${rows[q][0]} ` }; };
    const a = isle(Web.keys[set % 12], set % 3, set % 2 ? 'l' : 'r'), b = isle(Web.keys[(set + 5) % 12], (set + 1) % 3, set % 2 ? 'r' : 'l');
    let memo = '', best = 9;
    const area = () => { const n = Desk.box('note'); return n && n.el.querySelector('textarea'); };
    const page = (o) => (p) => { p.classList.add('trip'); el(p, 'h2', 'wname', T.title(Web.name(o.k))); o.rows.forEach(([t, w]) => { const r = el(p, 'div',
      'trow'),
      [v, c] = Art.paper.canvas(168, 168); el(r, 'span', '', t); c.scale(2, 2); Game.store.pic(c, w, 42, 42, 76); v.style.width = v.style.height = '84px';
      r.append(v); el(r, 'b', '', w); }); };
    const web = (o, at) => { Sky.visit('web', o.k, page(o)); Desk.place('web', at); Desk.box('web').el.querySelector('.wtop').dataset.id = 'top:web'; };
    const note = (o, at) => { const w = Desk.run('note'), t = area(); Desk.place('note', at); w.querySelector('.wtop').dataset.id = 'top:note';
      t.dataset.id = 'memo';
      t.value = o.head + memo; const end = () => { if (t.selectionStart < o.head.length
        && t.selectionStart === t.selectionEnd) t.setSelectionRange(t.value.length,
        t.value.length); }; t.addEventListener('click', end); t.setSelectionRange(t.value.length, t.value.length); };
    const typed = (o) => { const t = area(), v = t ? t.value : '', i = v.lastIndexOf(o.ask); return (i < 0 ? v : v.slice(i + o.ask.length)).trim(); };
    const side = (s) => [s === 'l' ? 0 : HALF, 0, HALF, 572];
    return Array.from({ length: count }, (_, i) => {
      const last = i === count - 1, o = last ? b : a, want = (k) => far[half(k === 'web' ? 'note' : 'web')] || o.side[k];
      const move = (k, ok) => ({ k: 'half', app: k, pic: () => (t.now() === k ? k : 'half' + want(k)), say: () => T[k](T.side[want(k)]), ok });
      const all = [move('web', () => !!half('web')), move('note', both), { k: 'write', pic: 'key:' + o.word[0], say: () => T.write(o.quiz), word: o.word,
        ok: () => typed(o) === o.word }], need = last ? all : all.slice(0, i + 1), plan = last ? all : [all[i]],
      cur = () => need.find((s) => !s.ok()) || need[need.length - 1];
      const t = { pic: 'web', at: `split${i}`, sig: [o.k, o.word, i].join(), plan, on: () => Math.max(0, plan.indexOf(cur())),
        goal: () => (last ? T.last(o.quiz) : cur().say()),
        ask: () => cur().say(), keys: () => cur().k === 'write',
        begin: () => { const was = !last && i && half('web'); if (was) o.side = { web: was, note: far[was] }; // เด็กเอาเว็บไปขอบไหน ข้อต่อไปอยู่ขอบนั้น
          best = 9; memo = ''; Desk.tidy(); web(o, !last && i ? side(o.side.web) : home('web', o.side.web));
          note(o, !last && i > 1 ? side(o.side.note) : home('note', o.side.web));
          ['l', 'r'].forEach((s) => { if (!Desk.pc.querySelector('.edge.' + s)) el(Desk.pc, 'i', 'edge ' + s).dataset.id = 'edge:' + s; }); },
        // เรียกทุกเฟรม: จำคำที่จดไว้ และเปิดหน้าต่างที่ถูกปิดกลับมา
        keep: () => { if (area()) memo = area().value.startsWith(o.head) ? area().value.slice(o.head.length) : memo;
          const lost = !Desk.box('web') ? 'web' : !Desk.box('note')
          ? 'note' : ''; if (!lost) return; if (lost === 'web') web(o, home('web', o.side.web)); else note(o, home('note', o.side.web)); say(T.still); },
        now: () => { const s = cur(), k = s.app || 'note', w = Desk.box(k); return !w || w.min || Desk.covered(k) ? k : s.app ? 'top:' + k : 'memo'; },
        how: () => (/^top:/.test(t.now()) ? 'hold' : 'left'), to: () => (/^top:/.test(t.now()) ? 'edge:' + want(cur().app) : null),
        part: () => (cur().k === 'write' ? [typed(o), o.word] : null),
        note: () => { const v = cur().k === 'write' && typed(o); return !v || o.word.startsWith(v) ? '' : /[a-z;'[\]]/i.test(v) ? T.lang : T.look; },
        ok: (e) => { if (!/^(type|move|max|size|min)$/.test(e.do)) return null; const left = need.filter((s) => !s.ok()).length; if (!left) return true;
          if (left < best) { const first = best === 9; best = left; if (!first || left < need.length) return 'step'; }
          if (e.do === 'move' && e.art === cur().app && !half(e.art)) { say(T.edge); return false; } return null; },
        bot: () => { const id = t.now(), p = Desk.at(id); if (!p) return null; if (id === 'memo') return [{ do: 'click', x: p.x, y: p.y },
          { do: 'key', key: 'Control+a' }, { do: 'type', text: o.head.split('\n')[1] + o.word }]; if (t.how() !== 'hold') return [{ do: 'click', x: p.x,
            y: p.y }];
        const x = t.to() === 'edge:l' ? 3 : 1277; return [{ do: 'drag', x: p.x, y: p.y, to: [[(p.x + x) / 2, 300], [x, 300]] }]; } };
      return t; }); };
  Sky.split = { desk: { icons: ['bin'], pins: ['web', 'note'], place: HOME }, tasks, tick: (st) => st.targets[st.n].keep() };
})();
