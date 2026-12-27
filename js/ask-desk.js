// รอบลองบนจอคอมจำลองของถามวับ: เปิดโปรแกรม 3 ทาง ปิด เรียกกลับ ทำให้ใหญ่ สลับ ที่อยู่เว็บ และปิดเครื่อง (งานหน้าตาเดียวกับ js/desk-zone.js)
(function () {
  const Game = window.Game, Art = window.Art, T = Game.text, K = T.askDesk, N = T.desk.name, C = Game.config.ask, Desk = Game.desktop, Web = Game.web,
    A = Game.ask, Scene = Game.scene;
  const win = (k) => Desk.pc && Desk.pc.querySelector(`.win[data-app="${k}"]`), menu = () => Desk.pc && !Desk.pc.querySelector('.start').hidden;
  const click = (t, more) => () => { const p = Desk.at(t.now()); return p && [{ do: t.how && t.how() === 'double' ? 'dblclick' : 'click', x: p.x, y: p.y },
    ...(more ? more() : [])]; };
  const task = (t) => { t.at = t.at || t.now(); t.how = t.how || (() => 'left'); t.bot = t.bot || click(t); return t; };
  const cast = (c, S, s) => S.actor(c, 'wab', s.fin ? 'happy' : 'normal', 150, 300, 1.2, s.hop(1));
  const icon = (c) => { c.fillStyle = '#ffcf4a'; Art.view.disc(0, 0, 30)(c); c.fill(); };
  const zone = (no, desk, make) => A.add(no, { set: 'sq', keep: true, desk, tasks: make, cast, icon }, { tasks: C.desk[no], next: C.next });
  const near = (k, id) => { const w = win(k); return !w || w.classList.contains('min') ? k : id; }; // ปิดหรือย่อไปแล้ว เรียกกลับจากแถบล่างก่อน

  // 31 สามทาง: รูปบนจอ แถบล่าง และ Start  ป้ายเลข 1-3 ติดอยู่บนจอ ทางที่กำลังทำสว่าง
  const LINE = ['M212 66 C186 66 176 62 152 58', 'M800 452 C800 500 790 520 764 566', 'M420 360 C440 420 452 480 454 566'],
    AT = [[214, 28], [600, 376], [170, 284]];
  const ways = (n) => { let e = Desk.pc.querySelector('.askways'); if (!e) { e = document.createElement('div'); e.className = 'askways';
    e.innerHTML = `<svg viewBox="0 0 1280 636">${LINE.map((d) => `<path d="${d}"/>`).join('')}</svg>${K.way.map((t, i) => `<p style="left:${AT[i][0]}px;
      top:${AT[i][1]}px"><i>${i + 1}</i>${t}</p>`).join('')}`; Desk.pc.prepend(e); }
  [...e.querySelectorAll('p')].forEach((p, i) => p.classList.toggle('on', i === n)); [...e.querySelectorAll('path')].forEach((p, i) =>
    p.classList.toggle('on', i === n)); };
  zone(31, { icons: ['chrome', 'folder'], pins: ['explorer', 'photo', 'edge'], seek: true }, () => ['chrome', 'edge', 'note'].map((k, i) => {
    const t = task({ pic: k, at: 'way' + i, ask: () => K.ask[i], begin: () => { Desk.tidy(); ways(i); }, now: () => (i < 2 ? k : menu() ? 'seek' : 'start'),
      how: () => (i ? 'left' : 'double'), ok: (e) => (e.do === 'open' ? e.art === k : null), show: () => i === 2 });
    if (i === 2) t.bot = click(t, () => (menu() ? [{ do: 'type', text: 'note' }, { do: 'key', key: 'Enter' }] : [])); return t; }));

  // 32 ปิด: ย่อหรือเปิดอย่างอื่นไม่นับว่าผิด
  zone(32, { icons: ['pc', 'bin', 'folder'], pins: ['explorer', 'chrome', 'note'] }, (n) => ['chrome', 'note'].slice(0, n).map((k) => task({ pic: k,
    at: 'x:' + k, begin: () => { Desk.tidy(); if (k === 'chrome') Desk.web.visit(k, Web.url(Web.keys[2])); else Desk.run(k); }, now: () => near(k, 'x:' + k),
    ok: (e) => (e.do === 'close' ? e.art === k || null : null) })));

  // 33 ย่ออยู่: คลิกรูปที่แถบล่าง
  zone(33, { icons: ['pc', 'bin', 'folder'], pins: ['explorer', 'chrome', 'note', 'photo'] }, (n) => ['note', 'chrome'].slice(0, n).map((k) => task({ pic: k,
    at: k, ask: () => K.back(k === 'note' ? T.desk.noteApp : N[k]), begin: () => { Desk.tidy(); if (k === 'chrome') Desk.web.visit(k, Web.url(Web.keys[5]));
      else Desk.run(k); Desk.hide(k); }, now: () => k,
    ok: (e) => ((e.do === 'click' || e.do === 'open') && e.art === k ? true : e.do === 'open' ? false : null) })));

  // 34 ใหญ่เต็มจอด้วยปุ่ม แล้วใหญ่เท่าที่อยากได้ด้วยมุม
  const dot = () => { const e = document.createElement('i'); e.className = 'askdot'; e.dataset.id = 'dot'; Desk.pc.append(e); };
  const small = () => { Desk.tidy(); Desk.pc.querySelectorAll('.askdot').forEach((e) => e.remove()); Desk.run('note'); };
  zone(34, { icons: ['pc', 'bin', 'folder'], pins: ['explorer', 'chrome', 'note'], place: { note: [330, 60, 520, 300] } }, (n) => [
    task({ pic: 'note', at: 'max:note', ask: () => K.max, begin: small, now: () => near('note', 'max:note'), ok: (e) => (e.do === 'max'
      ? win('note').classList.contains('max') || null : null) }),
    { pic: 'note', at: 'se:note', ask: () => K.pull, begin: () => { small(); dot(); }, now: () => near('note', 'se:note'), how: () => (near('note', 0)
      ? 'left' : 'hold'), to: () => (near('note', 0) ? null : 'dot'), show: () => true, // ปลายทางเห็นตลอด มุมหน้าต่างเล็ก หายาก
    ok: (e) => (e.do === 'size' ? win('note').box[2] > 660 && win('note').box[3] > 380 : null),
    bot: () => { const p = Desk.at('se:note'), q = Desk.at('dot'); return p && q && [{ do: 'drag', x: p.x, y: p.y, to: [[q.x, q.y]] }]; } }].slice(0, n));

  // 35 สองหน้าต่างซ้อนกัน คลิกรูปที่แถบล่างหรือคลิกที่หน้าต่างก็ได้
  zone(35, { icons: ['pc', 'bin', 'folder'], pins: ['explorer', 'chrome', 'note'], place: { note: [250, 34, 700, 430], chrome: [360, 90, 760, 440] } },
    (n) => Array.from({ length: n }, (_, i) => { const k = i % 2 ? 'chrome' : 'note', other = i % 2 ? 'note' : 'chrome'; return task({ pic: k, at: k + i,
      ask: () => K.swap(k === 'note' ? T.desk.noteApp : N[k]), now: () => k, how: () => 'left',
      begin: () => { if (!win(k)) Desk.run(k); if (!win(other) || (other === 'chrome' && Desk.web.now().kind !== 'site')) { if (other === 'chrome')
        Desk.web.visit(other, Web.url(Web.keys[7])); else Desk.run(other); } Desk.front(other); },
      ok: (e) => (/^(click|open|front)$/.test(e.do) && e.art === k ? true : null) }); }));

  // 53 ที่อยู่เว็บอยู่ช่องบนสุด ทั้งสองเบราว์เซอร์
  zone(53, { icons: ['chrome', 'edge', 'folder'], pins: ['explorer', 'chrome', 'edge'], focus: true, place: { chrome: [170, 14, 960, 548],
    edge: [170, 14, 960, 548] } }, (n, rnd, desk, again, set) => ['chrome', 'edge'].slice(0, n).map((k, i) => task({ pic: k, at: k + ':addr' + set,
    ask: () => K.url, begin: () => { Desk.tidy(); Desk.web.visit(k, Web.url(Web.keys[(set * 5 + i * 4) % 12])); }, now: () => near(k, k + ':addr'),
    ok: (e) => (e.do === 'focus' ? e.id === 'addr' : null) })));

  // 61 ปิดเครื่อง: Start ปุ่มปิดเครื่อง แล้วเลือก ปิดเครื่อง  จอมืดเหมือนเครื่องจริง
  const step = () => (!menu() ? 0 : Desk.pc.querySelector('.pmenu:not([hidden])') ? 2 : 1);
  zone(61, { icons: ['pc', 'bin', 'folder'], pins: ['explorer', 'chrome', 'note'], power: [['off', K.off[3]], ['again', K.restart]] }, () => [task({
    pic: 'start', at: 'off', ask: () => K.off[step()], now: () => ['start', 'power', 'p:off'][step()], show: () => true,
    ok: (e) => { if (e.do === 'power') { if (e.id !== 'off') return false; const d = document.createElement('div'); d.className = 'askoff';
      d.textContent = K.bye; Desk.pc.append(d); return true; } return null; } })]);
})();
