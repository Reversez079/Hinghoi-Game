// วิบอ่านให้ฟัง: ชี้ปุ่มในเมนูแล้วอ่านชื่อปุ่ม และในด่าน 1-3 พูดท่าที่ต้องทำตามป้ายที่เห็นทีละขั้น  ประโยคอยู่ js/text-say2.js ตัวเลขอยู่ config.guide
// ในด่านพูดเฉพาะข้อความที่เห็นอยู่ตอนนั้น: ที่วาดป้ายเรียก guide.see(ข้อความ) ทุกเฟรม  คำสั่งของโซนพูดจบก่อนเสมอ  ทำขั้นนั้นเสร็จเสียงเก่าหยุด
// ปิดเสียงหรือไม่มีไฟล์ก็เงียบ ไม่มีอะไรบนจอเปลี่ยน
(function () {
  const Game = window.Game, Sound = Game.sound, T = Game.text, says = T.says, N = () => Game.config.guide, G = (Game.guide = {}),
    ui = document.getElementById('ui');
  let run = null; // ที่กำลังพูด { ids, i, key ขั้นไหน, el ปุ่มไหน, wait }
  const stop = () => { if (!run) return; const mine = run.live; run = null; if (mine) Sound.hush(); };
  const next = () => { const me = run, id = me.ids[me.i++]; if (!id) { run = null; return; } me.live = true;
    Sound.say(id, 0, () => { if (run !== me) return; me.live = false; next(); }); };
  // พูดหลายชิ้นต่อกัน เช่น ลากรูป ส้ม + ใส่แฟ้ม ตลาด
  const talk = (ids, more) => { stop(); run = { ids: ids.filter(Sound.has), i: 0, ...more }; next(); return !!run; };
  const lost = () => { if (run && run.live && !Sound.talking()) run = null; }; // เสียงอื่นมาแทน หรือปิดเสียง

  // ---- เมนู: ชี้ค้างแล้วอ่าน  ปุ่มเดียวกันอ่านครั้งเดียวจนกว่าจะชี้ใหม่
  let over = null, rest = 0, ring = null;
  const ID = (b, page) => { const go = b.dataset.go, [k, sid, z, w] = go.split(':'), M = says.go;
    if (k === 'play') { if (page === 'home') return M.play; const to = b.closest('[data-say]'); if (to) return M[to.dataset.say];
      const d = Game.stage.zone(sid, z); return d.names ? '' : d.desk ? M[`zone:${sid}:${z}`] : w === 'main' || T.ways[w] ? M['way:' + w] : ''; }
    if (k === 'map') return page === 'home' ? M.map : M.back; if (k === 'book') return page === 'map' ? M[go] : M.book;
      if (k === 'mode') return page === 'pause' ? '' : M[go];
    return k === 'zone' ? M[go] : sid === undefined ? M[k] : ''; };
  const PAGES = /^(home|map|book|pause|done)$/;
  const enter = (e) => { const b = e.target.closest && e.target.closest('[data-go]'); if (b === over || e.pointerType === 'touch') return; over = b; rest = 0; };
  ui.addEventListener('pointerover', enter); ui.addEventListener('pointerleave', () => { over = null; });
  ui.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) enter(e); });
  const light = (b) => { if (ring === b) return; if (ring) { ring.classList.remove('reading'); ring = null; } if (b &&
    b.isConnected) { b.classList.add('reading'); ring = b; } };
  const menu = (page, dt) => { if (over && !over.isConnected) over = null; // หน้าเปลี่ยนแล้ว
    if (over && rest >= 0 && (rest += dt) > N().hover && (!Sound.talking() || run)) { rest = -1; const id = ID(over, page); if (id && Sound.has(id)) talk([id],
      { el: over }); }
    light(run && run.el); };

  // ---- ในด่าน: ขั้น = ข้อความที่เห็น  used นับว่าพูดขั้นนี้เองไปกี่ครั้งในโซนนี้
  let seen = [], step = { st: null }, lit = '';
  const ZONE = /^s[123q]$/, WAY = /^(play|show)$/;
  G.see = (t) => { if (t && !seen.includes(t)) seen.push(t); };
  G.lit = (t) => !!t && lit === t; // ป้ายนี้กำลังถูกพูดอยู่ วาดขอบส้ม
  G.on = () => !!run;
  const text = (st) => { if (st.desk) { const b = ui.ownerDocument.querySelector('#desk .gbub span'); return [st.said, b && b.textContent]; }
    const t = seen.filter((s) => says.find(s)).pop(); if (t) return [t]; const low = ui.querySelector('.low:not([hidden]) > span'); return [low &&
      low.textContent]; };
  const zone = (st, dt) => {
    if (step.st !== st) step = { st, key: '', hits: 0, idle: 0, more: 0, used: {}, due: false };
    const show = WAY.test(st.phase) ? text(st).filter((t) => t && says.find(t)) : [], key = show.join('|');
    if (st.hits !== step.hits) { step.hits = st.hits; step.idle = step.more = 0; }
    if (!Sound.able()) { stop(); lit = ''; step.key = ''; return; }
    // ป้ายที่กำลังพูดหายไปแล้ว = ทำขั้นนั้นเสร็จ หยุด  ยังเห็นอยู่ (แค่มีป้ายเพิ่ม) พูดต่อจนจบ แต่ตัดชิ้นที่ไม่เห็นแล้วออก
    if (run && run.of && run.key !== key && (key || !WAY.test(st.phase))) { if (!show.includes(run.of[run.i - 1])) stop();
      else { const keep = run.of.map((t, i) => i < run.i || show.includes(t)); run.ids = run.ids.filter((x, i) => keep[i]); run.of = run.of.filter((x,
        i) => keep[i]); run.key = key; } }
    if (key && key !== step.key) { const old = step.key.split('|'), late = step.due ? step.fresh : []; step.fresh = show.filter((t) => !old.includes(t) ||
      late.includes(t)); step.key = key; step.idle = step.more = 0; step.due = true; step.gap = N().gap; }
    if (!key || run || Sound.talking() || Sound.owes()) { step.idle = 0; } // รอคำสั่งของโซนพูดจบก่อน
    else if (step.due) { step.gap -= dt; if (step.gap <= 0) { step.due = false; const l = step.fresh.filter((t) => (step.used[t] || 0) < N().times); say(l,
      key); } }
    else if (step.more < N().again && (step.idle += dt) > N().idle) { step.more++; say(show, key); }
    lit = run && run.of ? run.of[run.i - 1] : '';
    ui.querySelectorAll('.task .say').forEach((e) => e.classList.toggle('talk', !!lit && lit === st.said)); const b = st.desk &&
      document.querySelector('#desk .gbub');
    if (b) b.classList.toggle('talk', !!lit && lit === b.textContent.trim()); };
  const say = (list, key) => { if (!list.length) return; const ids = [], of = []; list.forEach((t) => { step.used[t] = (step.used[t] || 0) + 1;
    says.find(t).filter(Sound.has).forEach((id) => { ids.push(id); of.push(t); }); }); if (ids.length) talk(ids, { key, of }); };
  // ปุ่มลำโพงบนป้าย: พูดคำสั่งของโซน แล้วต่อด้วยขั้นที่ทำอยู่  จอจริงที่ป้ายบอกงานเองอยู่แล้ว พูดป้ายเลย
  G.again = (st) => { stop(); if (step.st === st) { step.used = {}; step.key = ''; step.more = 0; } if (st.desk && says.find(st.said) &&
    says.find(st.said).some(Sound.has)) Sound.wake();
    else Sound.hear(st); };

  G.tick = (st, page, dt) => { lost(); if (page === 'play' && st && ZONE.test(st.sid)) { light(null); if (run && run.el) stop(); zone(st, dt); }
    else { lit = ''; if (run && run.key) stop(); if (PAGES.test(page)) menu(page, dt); else { if (run) stop(); light(null); } } seen = []; };
})();
