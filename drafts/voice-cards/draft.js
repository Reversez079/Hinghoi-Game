// ร่าง S20 เสียงพูดบนการ์ดสอน (ยังไม่ใช่เกมจริง) ครอบเกมที่ build แล้ว  สร้างด้วย python3 drafts/voice-cards/make.py
(function () {
  const G = window.Game, D = window.DRAFT, C = G.config.news, W = G.text.news, $ = (s) => document.querySelector(s);
  const GAP = 0.35, IDLE = 7; // เว้นระหว่างประโยค และนิ่งกี่วินาทีจึงพูดซ้ำ
  let style = 'full', s = null, playing = '', ends = 0;
  Object.assign(G.voices, D.clips); C.on = false; C.end = 1.7; G.share.need = () => false; G.sound.zone = () => 0; // ร่างไม่พูดคำสั่งของโซน
  Object.assign(G.save.data.opt, { sound: 1, voice: 5 });
  const say = (slot) => { const id = D.plan[s.k][slot]; if (!D.clips[id]) return; playing = id; ends = G.sound.heard['พูดจบ ' + id] || 0; s.slot = slot; s.idle = 0; G.sound.say(id); };
  const step = (n) => (D.plan[n.k][n.i + 1] ? String(n.i + 1) : '1'); // ทำท่าเดิมซ้ำหลายไฟ (Enter 3 ที) ใช้ประโยคเดียว
  const done = () => playing && (G.sound.heard['พูดจบ ' + playing] || 0) > ends;
  const queue = (...q) => { G.sound.hush(); playing = ''; s.q = q; s.gap = GAP; };
  const now = () => (G.app.page === 'news' ? G.news.now() : null);
  const mark = (n) => { const on = playing ? s.slot : '', name = on === '0'; // ประโยคที่กำลังพูดสว่างขึ้น
    ['h2', '.pz b'].forEach((e) => { const x = $('.nw ' + e); if (x) x.classList.toggle('talk', name); });
    const p = $('.nw .do p'); if (p) p.classList.toggle('talk', !!on && !name && on !== 'well'); const t = $('.nw .do small'); if (t) t.classList.toggle('talk', on === 'well');
    const row = $('.nw .do'); let b = $('.nw .spk'); if (row && !b) { b = document.createElement('button'); b.className = 'spk'; b.setAttribute('aria-label', 'ฟังอีกครั้ง');
      b.innerHTML = D.icon; b.onclick = (e) => { e.stopPropagation(); b.blur(); queue(...(n.end ? ['well'] : s.style === 'full' && !n.i ? ['0', '1'] : [step(n)])); }; row.prepend(b); }
    if (b) b.classList.toggle('on', !!playing); };
  let last = performance.now(), back = false;
  const tick = (t) => { const dt = Math.min(0.1, (t - last) / 1000), n = now(); last = t; requestAnimationFrame(tick);
    if (!n) { if (s && G.app.page === 'play') { s = null; G.sound.hush(); back = true; } if (back && G.app.page === 'play') { back = false; G.app.go('pause'); $('#dr').hidden = false; } return; }
    if (!s || s.n !== n) { s = { n, k: n.k, i: 0, q: [], gap: 0, idle: 0, end: false, style }; queue(...(style === 'full' ? ['0', '1'] : ['1'])); s.gap = 0.5; }
    const grip = !!window.Art.hold.grip(G.newsPics[n.k].hold);
    if (n.end && !s.end) { s.end = true; queue('well'); } else if (!n.end && n.i !== s.i) { s.i = n.i; if (D.plan[n.k][n.i + 1]) queue(String(n.i + 1)); else if (s.slot === '0' || s.q.length) queue(); }
    else if (grip && !s.grip && !n.end && D.plan[n.k].held) queue('held');
    s.grip = grip; if (done()) { playing = ''; s.gap = GAP; }
    if (!playing) { if (s.q.length) { s.gap -= dt; if (s.gap <= 0) say(s.q.shift()); }
      else if (!n.end) { s.idle += dt; if (s.idle > IDLE) { say(grip && D.plan[n.k].held ? 'held' : step(n)); const p = $('.nw .pz .hop, .nw .pz b:not([hidden])') || $('.nw .do p');
        if (p) { p.classList.remove('hop'); void p.offsetWidth; p.classList.add('hop'); } } } }
    mark(n); };
  // หน้าเลือก
  const css = document.createElement('style'); css.textContent = `#dr{position:fixed;inset:0;z-index:99;overflow:auto;background:#f6efe0;color:#33283f;cursor:auto;font:20px/1.55 'Noto Sans Thai Looped',sans-serif}
    #dr[hidden]{display:none}#dr *{cursor:auto;box-sizing:border-box}#dr main{max-width:940px;margin:auto;padding:26px 20px 60px}#dr h1{font-size:32px;margin:0}#dr h3{font-size:23px;margin:26px 0 8px}#dr p{margin:4px 0}
    #dr button{font:inherit;cursor:pointer;border:2px solid #ddcfb4;border-radius:14px;background:#fff;color:inherit;padding:10px 16px}#dr button:focus-visible{outline:4px solid #2e7fa8}
    #dr .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:12px}#dr .g button{text-align:left}#dr .g b{display:block;font-size:24px}#dr small{color:#6d6078;font-size:17px}
    #dr [aria-pressed=true]{background:#f0a93a;border-color:#b8702a}#dr table{border-collapse:collapse;width:100%;font-size:18px}#dr td,#dr th{text-align:left;padding:5px 10px 5px 0;border-top:1px solid #ddcfb4;vertical-align:top}
    #dr td button{padding:2px 12px}.nw .talk{border-radius:14px;box-shadow:0 0 0 5px #ffcf4a;background:#ffe9a6}.nw h2{width:fit-content;margin:0 auto;padding:0 26px}.nw .pz b.talk{background:#ffcf4a;color:#5a1f3c}
    .nw .do .spk{margin:0}`; document.head.append(css);
  const el = document.createElement('div'); el.id = 'dr';
  const row = (c) => `<tr><td>${c.show}</td><td>${c.say === c.show ? 'ตามที่เห็น' : c.say}</td><td>${c.who === 'wib' ? 'วิบ' : 'วับ'}</td><td>${D.clips[c.id] ? `<button data-clip="${c.id}">ฟัง</button>` : ''}</td></tr>`;
  el.innerHTML = `<main><h1>ร่าง: เสียงพูดบนการ์ดสอน</h1><p>กดการ์ดแล้วทำตามจริงด้วยเมาส์และแป้นพิมพ์ เปิดลำโพงด้วย เสียงเป็น mp3 24k แบบที่จะใส่ในเกม</p>
    <h3>1. เลือกว่าให้พูดแค่ไหน</h3><div class="g"><button data-style="full"><b>แบบ ก: บอกชื่อก่อน แล้วบอกวิธีทำ</b><small>"ปุ่มเอ็นเทอร์ อยู่ขวามือ" แล้ว "กดหนึ่งที เพื่อส่งคำ"</small></button>
      <button data-style="do"><b>แบบ ข: บอกวิธีทำอย่างเดียว</b><small>"กดหนึ่งที เพื่อส่งคำ" สั้นกว่า แต่เด็กไม่ได้ยินชื่อปุ่ม</small></button></div>
    <h3>2. ลองการ์ด</h3><div class="g">${D.cards.map(([k, note]) => `<button data-card="${k}"><b>${W[k][0]}</b><small>${note}</small></button>`).join('')}</div>
    <h3>3. ลองสิ่งเหล่านี้บนการ์ด</h3><p>ข้อความที่กำลังพูดสว่างขึ้น / ทำก่อนพูดจบ เสียงเก่าหยุดแล้วไปขั้นต่อไปทันที / ปล่อยนิ่ง 7 วินาที พูดขั้นนั้นซ้ำ / กดปุ่มลำโพงเพื่อฟังอีกครั้ง</p>
    <h3>ประโยคทั้งหมด ${D.lines.length} ประโยค</h3><p>วิบพูดเรื่องเมาส์และหน้าจอ วับพูดเรื่องแป้นพิมพ์ ตอนนี้ทำเสียงแล้ว ${Object.keys(D.clips).length} ประโยค ที่เหลือทำหลังตกลงร่าง</p>
    <table><tr><th>เห็นบนการ์ด</th><th>ที่พูด</th><th>ใคร</th><th></th></tr>${D.lines.map(row).join('')}</table></main>`;
  // เกมต้องไม่รับเมาส์และปุ่มที่กดบนหน้านี้
  const paint = () => el.querySelectorAll('[data-style]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.style === style));
  const run = (k) => { el.hidden = true; document.activeElement.blur(); G.news.open(k); G.app.go('news:' + k); G.news.now().view = false; };
  el.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const { card, clip } = b.dataset; if (b.dataset.style) { style = b.dataset.style; paint(); }
    else if (clip) G.sound.say(clip); else if (G.app.page !== 'moving') run(card); };
  document.body.append(el); paint(); G.config.sound.music *= 0.6;
  const wait = setInterval(() => { if (!document.documentElement.dataset.ready) return; clearInterval(wait); if (!window.location.hash) window.location.hash = '#s1z3';
    requestAnimationFrame(tick); }, 60);
})();
