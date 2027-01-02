// เสียงดังเมื่อไร: เอฟเฟกต์ เพลง และเสียงพูด (ตัวเสียงอยู่ js/synth.js)  ทุกเสียงมีภาพหรือข้อความคู่กันอยู่แล้ว ปิดเสียงแล้วเกมเหมือนเดิมทุกอย่าง
//   ท่าใหม่ไม่ต้องสั่งเสียงเอง: Hint.hit() = ทำสำเร็จ  Hint.miss() = พลาด  Ty.press() = เสียงพิมพ์  st.held มีของ/ว่าง = หยิบ/วาง
//   st.phase เป็น clear/end = จบฉาก/ได้ดาว  ที่ไม่เข้าแบบนี้ค่อยเรียก Game.sound.fx(ชื่อใน synth.sfx, ลำดับเสียง, อีกกี่วินาที)
(function () {
  const Game = window.Game, Save = Game.save, S = (Game.sound = { heard: {}, mode: '' }), N = () => Game.config.sound;
  let ctx = null, syn = null, woke = false, run = null, last = {}, wakes = 0, typed = -99, talk = null, old = {};
  const now = () => performance.now() / 1000, on = () => !!Save.data.opt.sound,
    vol = (k) => (k === 'voice' && !Save.data.opt.talk ? 0 : N()[k] * N().steps[Save.data.opt[k]]); // ความดังตามระดับในหน้าตั้งค่า
  // เบราว์เซอร์ให้เริ่มเสียงหลังคลิกหรือกดปุ่มครั้งแรก  iPhone กับ iPad ให้เปิดเฉพาะระหว่างที่กำลังแตะหรือกดอยู่ สั่งทีหลังใน tick ไม่ได้
  // จึงเปิดในตัวรับเหตุการณ์เลย ทั้งก่อนปุ่มทำงาน (true) และหลังปุ่มทำงาน (เพิ่งกดปุ่มลำโพง)  ไม่เปิดเสียงก็ไม่สร้างเครื่องเสียง
  const press = (e) => { if (e.type === 'pointerdown' && e.pointerType === 'touch') return; woke = true; ready(true); }; // นิ้วแตะนับตอนยกนิ้ว
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach((n) => [true, false].forEach((c) => window.addEventListener(n, press, c)));
  function ready(hand) { // hand = เรียกจากการแตะหรือกดจริง
    if (!on() || !woke || document.hidden) return false;
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { woke = false; return false; }
      try { navigator.audioSession.type = 'playback'; } catch (e) { /* มีแค่ Safari: ให้ดังแม้สวิตช์ข้างเครื่องปิดเสียงเรียกเข้าอยู่ */ }
      syn = Game.synth(ctx); syn.music.gain.value = vol('music'); syn.fx.gain.value = vol('fx'); }
    // interrupted = iPhone กับ iPad พักเสียงให้สายเรียกเข้าหรือแอปอื่น
    if (/^(suspended|interrupted)$/.test(ctx.state) && (hand || now() - (last.resume || -9) > 0.5)) { last.resume = now(); ctx.resume().catch(() => 0); }
    return ctx.state === 'running' || (ctx.state === 'suspended' && ctx.currentTime < 0.1); // เพิ่งเปิด เสียงที่จองไว้จะดังเมื่อเครื่องพร้อม
  }
  const just = (k, s) => now() - (last[k] || -9) < s;
  S.fx = (k, n, wait) => { if (just(k, k === 'hint' ? N().hintGap : 0.045) || !ready()) return; last[k] = now(); S.heard[k] = (S.heard[k] || 0) + 1;
    syn.sfx[k](ctx.currentTime + 0.01 + (wait || 0), n); };
  // ---- เรียกจากระบบกลาง
  S.hit = () => { const st = Game.stage.now; if ((st && st.type) || now() - typed < 0.08) return; S.fx('wake', Math.min(wakes++, 9)); };
  S.right = (i) => S.fx('wake', Math.min(i, 9)); // ทำถูกบนการ์ดสอน ต้องดังทุกโซนรวมทั้งโซนพิมพ์ (S.hit ข้ามโซนพิมพ์)
  S.miss = () => { if (!just('off', 0.08)) S.fx('near'); };
  S.typed = (r, i) => { typed = now(); if (r === 'word') S.fx('word'); else if (r === 'hit' || r === 'eat') S.fx('key', i); else S.fx('off'); };

  // ---- ดูสิ่งที่เปลี่ยนในโซนทุกเฟรม
  const see = (st, page) => ({ st, page, n: st && st.n, phase: st && st.phase, offer: !!(st && st.offer),
    held: !!(st && (st.held || st.drag || (st.grip && st.grip.moved))), pick: !!(st && st.type && st.picked),
    trail: !!(st && st.phase === 'play' && page === 'play' && Game.hint.state().trail) });
  function watch(st, page) {
    const a = old, b = (old = see(st, page)); if (page === 'swap' && a.page !== 'swap') { S.fx('swap'); S.say('swap'); }
    if (a.st !== st || !st) { wakes = 0; return; }
    if (a.phase !== b.phase) {
      if (b.phase === 'clear' && (!st.type || (st.per > 1 && (st.k + 1) % st.per === 0))) S.fx(st.sid === 's9' ? 'stamp' : 'clear', 0, 0.25);
      if (b.phase === 'end') { S.fx('star', 0, 0.3); S.say(st.id + '-can', 1.6); } }
    if (a.n !== b.n) { wakes = 0; return; }
    if (a.held !== b.held) S.fx(b.held ? 'grab' : 'drop'); if (b.pick && !a.pick) S.fx('wake', 2);
    if ((b.trail && !a.trail) || (b.offer && !a.offer)) S.fx('hint', 0, 0.35);
  }

  // ---- เพลง: full = มีทำนอง (เมนู ไปรษณีย์ ฉากจบ)  lite = เสียงประกอบเบา ๆ ตอนเล่นด่าน  '' = เงียบ (โซนพิมพ์ ลานซ้อม จอจริง พัก ถามวับ)
  const mood = (st, page) => { if (page === 'moving') return S.mode; if (page === 'set') return 'full'; if (/^(pause|ask|answer|poster|yard|yardDone)$/.test(page)) return '';
    if (!st || page === 'done') return 'full'; if (st.id === 's9z4' || st.id === 'spz5') return 'full';
    if (st.desk || st.type || /^s[lq]$/.test(st.sid) || now() - typed < N().quiet) return ''; return 'lite'; };
  const stop = () => { if (!run) return; const g = run.g; g.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
    setTimeout(() => g.disconnect(), 2500); run = null; };
  function music(want) {
    if (want !== S.mode) { S.mode = want; stop(); if (want) {
      const g = ctx.createGain(); g.connect(syn.music); run = { g, i: 0, at: ctx.currentTime + 0.4 }; } }
    // จองทีละห้องล่วงหน้า เครื่องกระตุกแล้วเพลงไม่ขาด
    while (run && run.at < ctx.currentTime + N().ahead) { run.at = Math.max(run.at, ctx.currentTime + 0.05);
      run.at += syn.bar(run.i++, run.at, want === 'lite', run.g); }
  }

  // ---- เสียงพูด (AI สังเคราะห์ หรือคนอัด): ไฟล์อยู่ใน voice/ รวมเป็น js/voice-data.js ด้วย tools/voice.js  ไม่มีไฟล์ก็เงียบ มีแต่ข้อความ
  let owed = null; // โซนที่คำสั่งยังพูดไม่จบ (การ์ดสอนขึ้นทับ กดพัก หรือยังไม่เปิดเสียง) กลับมาเล่นแล้วพูดใหม่
  const hush = () => { if (!talk) return; talk.off = true; if (talk.st) owed = talk.st; if (talk.src) { talk.src.onended = null; talk.src.stop(); } talk = null;
    syn.music.gain.setTargetAtTime(vol('music'), ctx.currentTime, 0.2); };
  S.has = (id) => !!(Game.voices && Game.voices[id]);
  S.able = () => !!vol('voice') && ready(); S.talking = () => !!talk; // เปิดเสียงพูดอยู่ไหม และกำลังพูดอยู่ไหม
  S.say = (id, wait, then) => { if (!S.has(id) || !vol('voice') || !ready()) return; hush(); const me = (talk = { id, off: false }), raw = atob(Game.voices[id].split(',')[1]),
      b = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) b[i] = raw.charCodeAt(i);
    // ถอดรหัสทีละไฟล์ตอนใช้ แล้วทิ้ง ไม่เก็บค้างในหน่วยความจำ
    ctx.decodeAudioData(b.buffer).then((buf) => { if (me.off) return; const g = ctx.createGain(); g.gain.value = vol('voice'); g.connect(ctx.destination);
      me.src = ctx.createBufferSource(); me.src.buffer = buf; me.src.connect(g); me.src.start(ctx.currentTime + (wait || 0));
      S.heard['พูด ' + id] = (S.heard['พูด ' + id] || 0) + 1; syn.music.gain.setTargetAtTime(vol('music') * N().duck, ctx.currentTime + (wait || 0), 0.1);
      me.src.onended = () => { me.st = null; hush(); S.heard['พูดจบ ' + id] = (S.heard['พูดจบ ' + id] || 0) + 1; if (then) then(); }; }).catch(() => { if (talk === me) talk = null; }); };
  // เริ่มโซน: พูดคำสั่งเดียวกับที่อยู่บนป้าย
  S.line = (st) => { if (!st || !st.id) return ''; const own = st.way && st.way !== 'main' && (Game.text.play[st.id] || {})[st.way],
    id = own ? `${st.id}-${st.way}` : st.id; return S.has(id) ? id : ''; };
  S.zone = (st, wait) => { const id = S.line(st); owed = null; if (!id) return; if (!vol('voice') || !ready()) { owed = st; return; }
    S.say(id, wait === undefined ? 0.8 : wait); if (talk) talk.st = st; owed = null; };
  // ปุ่มลำโพงบนป้าย: ปิดเสียงอยู่ก็เปิดให้
  S.wake = () => { const o = Save.data.opt; if (!o.voice) o.voice = 3; o.talk = o.sound = 1; Save.write(); };
  // สวิตช์เสียงช่วยสอน (วิบกับวับพูด): ปิดแล้วเพลงกับเสียงประกอบยังดัง ระดับเสียงพูดที่ตั้งไว้ไม่หาย
  S.guide = (v) => { if (v) S.wake(); else { Save.data.opt.talk = 0; Save.write(); hush(); } };
  S.hear = (st) => { S.wake(); S.zone(st, 0); };
  // ทำเสร็จก่อนพูดจบ: รอให้พูดจบก่อนเปลี่ยนฉาก แต่ไม่เกิน hold วินาทีต่อหนึ่งครั้งที่พูด  app.js ถามทุกเฟรม
  S.hold = (st, dt) => { if (!talk || talk.st !== st || talk.off || !/^(clear|end)$/.test(st.phase)) return false; talk.held = (talk.held || 0) + dt;
    return talk.held < N().hold; };
  const again = (st, page) => { if (st !== owed || st.phase === 'over') owed = null; else if (page === 'play' && vol('voice')) S.zone(st, 0.4); };
  const mark = () => { const b = document.querySelector('.spk'); if (b) b.classList.toggle('on', !!(talk && talk.src && (talk.st || b.dataset.go === 'newsay'))); };
  S.hush = () => hush(); S.owes = () => !!owed;
  // หน้าตั้งค่า: ปรับระดับ (ปรับแล้วเปิดเสียงให้เลย) และให้ฟังตัวอย่าง  k = music fx voice ไม่ใส่ = ลองฟังทุกอย่าง
  S.level = (k, v) => { const o = Save.data.opt; if (k) o[k] = Math.max(0, Math.min(5, v)); if (k === 'voice') o.talk = o.voice ? 1 : 0;
    o.sound = 1; Save.write();
    if (syn) ['music', 'fx'].forEach((n) => syn[n].gain.setTargetAtTime(vol(n), ctx.currentTime, 0.05)); };
  S.sample = (k) => { if (k !== 'music' && k !== 'voice') S.fx('word'); if (!k || k === 'voice') S.say('s1z1', k ? 0 : 0.5); };

  // app.js เรียกทุกเฟรม
  S.tick = (st, page) => { watch(st, page); mark(); if (ready()) { if (owed) again(st, page); if (ctx.state === 'running') music(mood(st, page)); return; }
    if (ctx && !on() && ctx.state === 'running') { hush(); stop(); S.mode = ''; ctx.suspend(); } };
  window.addEventListener('input', () => S.fx('desk')); // พิมพ์ในช่องของจอคอมจำลอง เคาะเบา ๆ ไม่บอกว่าถูกหรือผิด
  document.addEventListener('visibilitychange', () => { if (document.hidden && ctx) ctx.suspend(); }); // กลับมาแล้ว tick เปิดต่อที่เดิม
})();
