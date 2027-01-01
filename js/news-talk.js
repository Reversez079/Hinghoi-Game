// เสียงพูดบนการ์ดสอน: พูดชื่อก่อน แล้วพูดวิธีทำทีละขั้นตามที่เด็กทำจริง  ข้อความที่พูดอยู่สว่างขึ้น  ประโยคอยู่ js/text-say.js
// ทำก่อนพูดจบ = เสียงเก่าหยุด พูดขั้นใหม่เลย  นิ่งนานพูดขั้นนั้นซ้ำ  ปิดเสียงหรือไม่มีไฟล์ก็เงียบ การ์ดทำงานเหมือนเดิมทุกอย่าง
(function () {
  const Game = window.Game, Sound = Game.sound, plan = Game.text.cards.plan, K = (Game.newsTalk = {}), C = () => Game.config.news.talk;
  // v = { q รอพูด, on ช่องที่พูดอยู่, at ช่องล่าสุดของขั้นนี้, gap, idle, more พูดซ้ำไปกี่ครั้ง, wait รอพูดจบมานานเท่าไร }
  let v = null; const has = (slot) => K.fits(v.k) && Sound.has(plan[v.k][slot]);
  // ตัวชี้แบบไม้แสงหรือดาวหาง การ์ดเขียนว่าดาว แต่เสียงพูดว่าลูกศร จึงไม่พูดใบนี้
  K.fits = (k) => k !== 'point' || Game.text.news.point[0] === Game.text.points[0].card;
  // ตอนนี้ควรพูดช่องไหน '' = ทำท่าเดิมต่อ (Enter 3 ที) ไม่ต้องพูดใหม่
  const lang = (s) => { if (s.to) return '7'; if (!s.from) return '1';
    if (!s.ways[s.i]) return s.saw ? '3' : '2'; return s.saw ? '6' : s.held && !s.early ? '5' : '4'; };
  const slot = (n) => { if (n.k === 'lang') return lang(n.s); if (n.end) return 'well';
    if (plan[n.k].held && window.Art.hold.grip(Game.newsPics[n.k].hold)) return 'held'; const i = n.i + 1; return plan[n.k][i] ? String(i) : ''; };
  // เปลี่ยนเมื่อไรพูดใหม่: ปกติดูช่อง การ์ดเปลี่ยนภาษาดูด้วยว่าทำแล้วยังไม่ได้
  const stamp = (n, at) => (n.k === 'lang' ? [at, n.s.i, n.s.bad, !!n.s.early].join() : at);
  const queue = (...q) => { if (v.on) Sound.hush(); v.on = ''; v.q = q.filter(has); v.gap = C().gap; v.idle = 0; };
  K.has = (k) => K.fits(k) && Object.values(plan[k] || {}).some(Sound.has);
  K.open = (n) => { v = { n, k: n.k, q: [], on: '', at: '', key: null, gap: 0, idle: 0, more: 0, wait: 0, heard: {} }; };
  K.shut = () => { if (v && v.on) Sound.hush(); v = null; };
  // ปุ่มลำโพงบนการ์ด: ขั้นแรกพูดชื่อด้วย
  K.again = () => { if (!v) return; v.more = 0; queue(...(!v.n.i && /^1?$/.test(v.at) ? ['0', '1'] : [v.at])); v.gap = 0; };
  // กำลังชมว่าทำได้แล้ว รอพูดจบก่อนปิดการ์ด แต่ไม่เกิน hold วินาที
  K.busy = (dt) => !!v && !!(v.on || v.q.length) && Sound.able() && (v.wait += dt) < C().hold;
  const say = (at) => { const me = v; v.on = at; v.idle = 0; Sound.say(plan[v.k][at], 0, () => { if (me !== v) return; v.on = ''; v.gap = C().gap; }); };
  const light = () => { const on = v.on, name = on === '0', q = (s) => document.querySelector('#ui .nw ' + s),
      step = !!on && !name && on !== 'well' && v.k !== 'lang';
    [['h2', name], ['.pz b', name], ['.do p', step], ['.do small', on === 'well']].forEach(([s, y]) => {
      const e = q(s); if (e) e.classList.toggle('talk', y); }); };
  K.tick = (n, dt) => { if (!v || v.n !== n) K.open(n); const at = slot(n), key = stamp(n, at), first = v.key === null;
    if (first) { v.key = key; v.at = at || '1'; queue('0', v.at); }
    else if (key !== v.key) { const held = at === 'held', back = v.key === 'held' && at !== 'well' && v.at === 'held'; v.key = key;
      // ค้างปุ่มแรก: พูดครั้งเดียว  ปล่อยมือแล้วกลับขั้นเดิม ไม่พูดซ้ำ
      if (at && !(held && v.heard.held) && !(back && v.heard[at])) { v.at = at; v.more = 0; queue(at); }
      else { v.idle = 0; v.at = at || v.at; if (!at) { v.at = '1'; v.q = v.q.filter((s) => s === '1'); if (v.on === '0') queue(); } } }
    if (!Sound.able()) { v.on = ''; light(); return; } // ปิดเสียงอยู่ เปิดเมื่อไรพูดขั้นที่ทำอยู่
    // ถูกตัดกลางคัน (กดพัก) พูดใหม่หนึ่งครั้ง
    if (v.on && !Sound.talking()) { const lost = v.on; v.on = ''; if (!v.heard['x' + lost]) { v.heard['x' + lost] = 1; v.q.unshift(lost); } }
    if (!v.on) { if (v.q.length) { v.gap -= dt; if (v.gap <= 0) { const s = v.q.shift(); v.heard[s] = 1; say(s); } }
      else if (!n.end && at !== '7' &&
        v.more < C().again && (v.idle += dt) > C().idle && has(v.at)) { v.more++; say(v.at); Game.news.nudge(); } }
    light(); };
})();
