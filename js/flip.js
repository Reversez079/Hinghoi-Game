// ฉากเปลี่ยนภาษา (ก่อนลองของจริงของการ์ดแบบที่ 2) เต็มจอและล็อกแป้น จึงเห็นปุ่มหน้าต่างกับ Space ครบทุกจังหวะ
// ระหว่างนี้ Windows ไม่เปลี่ยนภาษาจริง เกมพลิกฉากให้ดูเอง  ดักปุ่มทั้งหมดไว้เอง ส่วนอื่นของเกมไม่เห็น  ออกได้ตลอด ไม่จับเวลา
(function () {
  const Game = window.Game, Art = window.Art, A = Art.flip, W = Game.text.news.flip, C = Game.config.news.flip, F = (Game.flip = {}), d = document;
  let st = null;
  // ล็อกแป้นได้เฉพาะหน้าที่ไม่ได้อยู่ในกรอบของหน้าอื่น (หน้าทดลองเล่นอยู่ในกรอบ จึงข้ามฉากไป)
  F.can = () => !!(C.on && window.top === window.self && navigator.keyboard && navigator.keyboard.lock && d.fullscreenEnabled &&
    window.matchMedia('(pointer: fine)').matches);
  F.on = () => !!st && st.box.isConnected;
  // ฟังก์ชันที่ให้ทดสอบดูสถานะได้
  F.state = () => st && { phase: st.phase, lamps: st.lamps, win: !!st.win, space: !!st.space, flipped: !!st.flipped, early: !!st.early };

  const other = (g) => (g === 'th' ? 'en' : 'th');
  const view = (s) => { if (s.phase === 'start' || s.phase === 'wait') return { start: true, name: W.name, say: W.title };
    const goal = s.round % 2 ? 'en' : 'th', done = s.phase === 'done', beat = done ? 4 : s.flipped ? 3 : s.win ? 2 : 1, held = [];
    if (s.win) held.push('Win'); if (s.space) held.push('Space');
    const say = done ? W.done(C.rounds) : beat === 3 ? W.there(goal) : s.early ? W.early : beat === 2 ? W.tap : W.go(goal);
    return { name: W.name, base: other(goal), goal, slide: s.slide, lamps: s.lamps, all: C.rounds, beat, beats: W.beats, say,
      red: !done && (beat === 3 || !!s.early), burst: done || (s.flipped && s.slide >= 1),
      hot: done ? [] : [...held, ...(beat < 3 ? [beat === 1 ? 'Win' : 'Space'] : [])], up: beat === 3 ? held : [] }; };
  const paint = () => A.draw(st.c, view(st));

  const unlock = (s) => { if (navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock();
    if (s.entered && d.fullscreenElement) d.exitFullscreen().catch(() => 0); };
  const listen = (on) => { const f = on ? 'addEventListener' : 'removeEventListener'; window[f]('keydown', key, true); window[f]('keyup', key, true);
    window[f]('blur', lost); d[f]('fullscreenchange', left); };
  // ปิดฉากโดยไม่บอกใคร
  F.drop = () => { const s = st; if (!s) return; st = null; listen(false); unlock(s); s.box.remove(); A.free(); };
  F.end = () => { const s = st; if (!s) return; F.drop(); s.done(); };

  const next = (s) => { if (s.lamps >= C.rounds) { s.phase = 'done'; s.wait = C.done; Game.sound.fx('star'); }
    else { s.round++; s.flipped = false; s.early = false; s.slide = 0; } paint(); };
  const release = (s) => { if (s.flipped && !s.win && !s.space && !s.rest) s.rest = C.rest; };
  function key(e) { const s = st; if (!s.box.isConnected) { F.drop(); return; } e.preventDefault(); e.stopImmediatePropagation();
    const down = e.type === 'keydown'; if (e.repeat) return; if (e.code === 'Escape') { if (down) F.end(); return; } if (s.phase !== 'play') return;
    if (/^Meta/.test(e.code)) { s.win = down; if (down && !s.space) s.early = false; }
    else if (e.code === 'Space') { s.space = down;
      if (down && !s.flipped) { if (s.win) { s.flipped = true; s.early = false; s.lamps++; Game.sound.hit(); } else s.early = true; } }
    else return;
    release(s); paint(); }
  function lost() { const s = st; s.win = s.space = false; release(s); paint(); }
  // กด Esc ค้าง หรือออกจากเต็มจอเอง = ออกจากฉาก
  function left() { if (!d.fullscreenElement) { st.entered = false; F.end(); } }

  // กด "เริ่ม": ต้องมาจากการคลิก เบราว์เซอร์จึงยอมให้เต็มจอ เครื่องไม่ยอมก็ข้ามไปการ์ดเดิม
  const go = () => { const s = st; s.box.querySelector('.fgo').hidden = true; s.phase = 'wait'; s.entered = !d.fullscreenElement;
    (s.entered ? d.documentElement.requestFullscreen() : Promise.resolve()).then(() => navigator.keyboard.lock()).then(() => {
      if (st !== s) { unlock(s); return; } s.phase = 'play'; listen(true); paint(); }, () => { if (st === s) F.end(); else unlock(s); }); };

  // done = เรียกเมื่อจบหรือออก
  F.open = (done) => { F.drop(); const box = d.createElement('div'), [v, c] = Art.paper.canvas(1280 * A.K, 720 * A.K); c.scale(A.K, A.K);
    box.className = 'flip'; box.innerHTML = `<button class="btn go fgo">${W.start} ▶</button><button class="btn nav fout">${W.exit}</button>`;
    box.prepend(v); d.querySelector('#ui').append(box); st = { box, c, done, phase: 'start', round: 0, lamps: 0, slide: 0 };
    box.querySelector('.fgo').onclick = go; box.querySelector('.fout').onclick = () => F.end(); paint(); };
  F.tick = (dt) => { const s = st; if (s.phase === 'done') { if ((s.wait -= dt) <= 0) F.end(); return; } if (s.phase !== 'play') return;
    if (s.rest && (s.rest -= dt) <= 0) { s.rest = 0; next(s); return; }
    const to = s.flipped ? 1 : s.win && !s.early ? 0.5 : 0; if (s.slide === to) return; const step = dt / C.slide;
    s.slide = to > s.slide ? Math.min(to, s.slide + step) : Math.max(to, s.slide - step); paint(); };
})();
