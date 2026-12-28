// ป้ายหลอกในจอคอมจำลอง (s8z4): ป้ายโผล่ทับเว็บ มีปุ่ม ✕ ปุ่มล่อให้กด และปุ่มเรียกผู้ใหญ่  ข้อความทุกป้ายอยู่ text.desk.trap
// Desk.trap.open(แบบ, ที่) เปิดหนึ่งป้าย  แจ้งด่านทาง Desk.on: { do: 'trap', act: shut ปิดแล้ว stuck ปิดไม่ได้ take กดตามป้าย adult เรียกผู้ใหญ่ }
// ไม่มีช่องให้พิมพ์รหัสในป้ายเลย เด็กจะได้ไม่พิมพ์รหัสจริง
(function () {
  const Game = window.Game, T = Game.text.desk.trap, C = Game.config, Desk = Game.desktop, AT = [[236, 70], [440, 58], [330, 150], [560, 120], [280, 210],
    [610, 200]];
  const Trap = (Desk.trap = {}), all = () => (Desk.pc ? [...Desk.pc.querySelectorAll('.trap')] : []); let count = 0;
  const el = (p, tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text;
  return p.appendChild(e); };
  const tell = (act) => Desk.on && Desk.on({ do: 'trap', act, id: 'trap' });
  // ปุ่มเรียกผู้ใหญ่อยู่ที่เดิมตลอดโซน
  const adult = () => { if (Desk.pc.querySelector('.adult')) return; const b = el(Desk.pc, 'button', 'adult', T.call); b.dataset.id = 'adult';
    b.onclick = () => { if (all().length) { Trap.clear(); tell('adult'); } else tell('early'); }; };
  Trap.clear = () => all().forEach((e) => e.remove());
  // o: { tier หน้าตา 0-4 (ฉูดฉาดไปถึงเหมือนจริง), text: [หัว, ข้อความ, ปุ่มล่อ], stuck ปิดไม่ได้ }
  Trap.open = (o, at) => { adult(); const w = el(Desk.pc, 'section', 'trap t' + o.tier), id = ++count, [x, y] = AT[at % AT.length]; w.dataset.n = id;
    w.style.left = x + 'px'; w.style.top = y + 'px'; w.setAttribute('aria-label', o.text[0]); const head = el(w, 'header'), shut = el(head, 'button', 'tx',
      '✕');
    shut.setAttribute('aria-label', Game.text.desk.close); shut.dataset.id = 'trap:x' + id; el(w, 'h3', '', o.text[0]); el(w, 'p', '', o.text[1]);
    const go = el(w, 'button', 'bait', o.text[2]); go.dataset.id = 'trap:go' + id;
    shut.onclick = () => { if (o.stuck) { w.classList.remove('nope'); void w.offsetWidth; w.classList.add('nope'); tell('stuck'); return; } w.remove();
      tell('shut'); };
    go.onclick = () => { const room = C.zones.s8z4.most - all().length; for (let i = 0; i < Math.min(2, room); i++) Trap.open(o, at + 1 + i + all().length);
      tell('take'); }; return w; };
  Trap.left = () => all().length;
  // id ของปุ่มปิดบนป้ายที่อยู่หน้าสุด
  Trap.top = () => { const e = all().pop(); return e ? 'trap:x' + e.dataset.n : null; };

  // งานในโซน: ห้าป้าย ยิ่งไปยิ่งเหมือนจริง ปิดเองหรือเรียกผู้ใหญ่ก็ถูก ป้ายที่ปิดไม่ได้ต้องเรียก
  // กดตามป้าย ป้ายงอกเพิ่มสองใบ แล้วปุ่มเรียกผู้ใหญ่สว่าง
  Trap.tasks = (n, rnd, desk, again, set) => Array.from({ length: n }, (_, i) => { const k = (set + i) % 3, at = (Math.floor(set / 3) + i) % 4,
    kind = T.list[i % 5],
    o = { tier: i % 5, text: kind.text[k], stuck: !!kind.stuck }, say = (t) => Game.screens.say(document.getElementById('ui'), t);
      let bad = false, shaky = false;
  const help = () => bad || shaky; // shaky = ลองกด ✕ แล้วปิดไม่ได้
  return { at: `trap${i}:${k}:${at}`, ask: () => (bad ? T.many : Game.text.play.s8z4.goal), show: () => bad, how: () => 'left',
    plan: [{ k: 'x', pic: 'shut', say: T.first }, ...(o.stuck ? [{ k: 'adult', pic: 'adult', say: () => (bad ? T.many : T.help), card: 'adult1' }] : [])],
    on: () => +help(),
    begin: () => { bad = shaky = false; Trap.clear(); if (!Desk.web.now()) Desk.run('chrome'); Desk.web.visit('chrome',
      Game.web.url(Game.web.keys[(set * 5 + i) % 12]));
      Trap.open(o, at); }, now: () => (help() ? 'adult' : Trap.top()),
    ok: (e) => { if (e.do !== 'trap') return null; if (e.act === 'early') return null; if (e.act === 'adult') { say(T.came); return true; }
      if (e.act === 'stuck') { shaky = true; say(T.stuck); return null; } if (e.act === 'take') { bad = true; say(T.grew); return false; }
      if (Trap.left()) return 'step'; say(kind.why); return true; },
    bot: () => { const p = Desk.at(help() || o.stuck ? 'adult' : Trap.top()); return p && [{ do: 'click', x: p.x, y: p.y }]; } }; });
})();
