// เครื่องเสียง: เครื่องดนตรี เอฟเฟกต์ และเพลง สังเคราะห์สดด้วย Web Audio ไม่มีไฟล์เพลง  จะให้ดังเมื่อไรอยู่ js/sound.js
// กดฟังทุกเสียงได้ที่ drafts/sound/index.html (หน้านั้นมีเครื่องเสียงของตัวเอง แก้ที่นี่แล้วหน้านั้นไม่เปลี่ยนตาม)
(function () {
  const Game = window.Game;
  const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, PENTA = [0, 2, 4, 7, 9];
  const midi = (n) => { const m = /^([A-G])(b|#)?(\d)$/.exec(n); return 12 * (+m[3] + 1) + STEP[m[1]] + (m[2] === 'b' ? -1 : m[2] ? 1 : 0); };
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // เพลงของเกม "กล่องดนตรี" แต่งใหม่  tune = ทำนองห้องละช่อง ตัวละครึ่งจังหวะ จุด = เงียบ  pat = เลขโน้ตในคอร์ด
  const SONG = { bpm: 112, beats: 3, lead: 'box',
    chords: 'F Dm Bb C F Dm Gm F Bb C Am Dm Gm C F C'.split(' '),
    tune: ['C5 . F5 . A5 .', 'A5 . G5 F5 D5 .', 'D5 . F5 . Bb5 .', 'Bb5 A5 G5 . E5 .', 'C5 . F5 . A5 .', 'C6 . A5 F5 D5 .', 'G5 . Bb5 A5 G5 E5', 'F5 . . . . .',
      'D6 . Bb5 . F5 .', 'E5 . G5 . C6 .', 'C6 . A5 . E5 .', 'F5 . A5 . D5 .', 'G5 . Bb5 . D6 .', 'C6 Bb5 A5 . G5 .', 'A5 . F5 . A5 .', 'G5 . E5 . C5 .'],
    parts: [{ ins: 'bass', pat: '0 . . . . .', v: 0.3 }, { ins: 'pluck', pat: '. . 4 . 4 .', v: 0.2 }, { ins: 'pluck', pat: '. . 5 . 5 .', v: 0.16 }] };
  Game.synth = (ctx) => {
    const out = ctx.createDynamicsCompressor(), music = ctx.createGain(), loud = ctx.createGain(), S = { ctx, music, fx: loud };
    let fx = loud; // ช่องที่เอฟเฟกต์กำลังต่อเข้า
    out.threshold.value = -10; out.ratio.value = 8; out.connect(ctx.destination); music.connect(out); loud.connect(out);
    const hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = hiss.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // เสียงหนึ่งตัว: ดังขึ้นใน a วินาที แล้วค่อย ๆ จางใน d วินาที  to = เลื่อนระดับไปถึงไหน
    const env = (t, o, bus) => { const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v, t + (o.a || 0.004));
      if (o.h) g.gain.setValueAtTime(o.v, t + o.h); g.gain.exponentialRampToValueAtTime(0.0001, t + (o.h || o.a || 0.004) + o.d); g.connect(bus); return g; };
    const len = (o) => (o.h || o.a || 0.004) + o.d + 0.02;
    const tone = (t, f, o, bus) => { const w = ctx.createOscillator(); w.type = o.type || 'sine'; w.frequency.setValueAtTime(f, t);
      if (o.to) w.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || o.d)); w.connect(env(t, o, bus)); w.start(t); w.stop(t + len(o)); };
    const puff = (t, f, o, bus) => { const w = ctx.createBufferSource(), b = ctx.createBiquadFilter(); w.buffer = hiss; w.loop = true;
      b.type = o.type || 'bandpass'; b.Q.value = o.q || 1; b.frequency.setValueAtTime(f, t); if (o.to) b.frequency.exponentialRampToValueAtTime(o.to, t + o.d);
      w.connect(b); b.connect(env(t, o, bus)); w.start(t, Math.random() * 0.5); w.stop(t + len(o)); };
    const INS = { // เครื่องดนตรี
      box: (t, f, v, b) => { tone(t, f, { v: v * 0.5, d: 1.3 }, b);
        tone(t, f * 3.01, { v: v * 0.1, d: 0.35 }, b); tone(t, f * 5.4, { v: v * 0.05, d: 0.08 }, b); },
      wood: (t, f, v, b) => { tone(t, f, { v: v * 0.7, d: 0.42 }, b);
        tone(t, f * 3.93, { v: v * 0.16, d: 0.07 }, b); puff(t, 2600, { v: v * 0.14, d: 0.02 }, b); },
      pluck: (t, f, v, b) => { tone(t, f, { type: 'triangle', v: v * 0.45, d: 0.5 }, b); tone(t, f * 2, { v: v * 0.12, d: 0.2 }, b); },
      bass: (t, f, v, b) => { tone(t, f, { type: 'triangle', v: v * 0.8, d: 0.55 }, b); tone(t, f * 2, { v: v * 0.2, d: 0.3 }, b); }
    };
    const up = (i) => hz(72 + 12 * Math.floor(i / 5) + PENTA[i % 5]),
      box = (t, i, v) => INS.box(t, up(i), v, fx), wood = (t, i, v) => INS.wood(t, up(i), v, fx);
    // เอฟเฟกต์ n = ทำสำเร็จมาแล้วกี่ครั้งในฉากนี้ เสียงไล่สูงขึ้นเรื่อย ๆ
    S.sfx = {
      press: (t) => { puff(t, 900, { v: 0.5, d: 0.05 }, fx); tone(t, 210, { v: 0.4, d: 0.07, to: 130 }, fx); },
      curtain: (t) => { puff(t, 350, { v: 0.4, a: 0.25, d: 0.6, to: 1500, q: 0.8 }, fx); },
      wake: (t, n) => { box(t, n || 0, 0.7); box(t + 0.07, (n || 0) + 2, 0.55); },
      near: (t) => { tone(t, 190, { v: 0.45, d: 0.2, to: 120 }, fx); tone(t + 0.13, 240, { v: 0.3, d: 0.18, to: 170 }, fx); },
      key: (t, n) => { wood(t, (n || 0) % 8, 0.75); },
      off: (t) => { puff(t, 420, { v: 0.6, d: 0.05, q: 2 }, fx); tone(t, 150, { v: 0.35, d: 0.08 }, fx); },
      word: (t) => { wood(t, 5, 0.6); wood(t + 0.09, 7, 0.6); box(t + 0.18, 10, 0.5); },
      grab: (t) => { tone(t, 330, { v: 0.35, d: 0.12, to: 620 }, fx); puff(t, 1800, { v: 0.2, d: 0.06 }, fx); },
      drop: (t) => { tone(t, 420, { v: 0.5, d: 0.13, to: 160 }, fx); puff(t + 0.05, 700, { v: 0.45, d: 0.07 }, fx); },
      stamp: (t) => { puff(t, 260, { v: 0.9, d: 0.09 }, fx); tone(t, 120, { v: 0.7, d: 0.14, to: 70 }, fx); puff(t + 0.16, 2400, { v: 0.15, d: 0.05 }, fx); },
      hint: (t) => { box(t, 7, 0.35); box(t + 0.22, 7, 0.3); },
      clear: (t) => { [0, 2, 3, 5].forEach((n, i) => wood(t + i * 0.09, n, 0.6)); box(t + 0.36, 7, 0.6); },
      star: (t) => { [0, 2, 3].forEach((n, i) => box(t + i * 0.13, n, 0.6)); [5, 7, 8, 10].forEach((n) => box(t + 0.48, n, 0.42));
        INS.bass(t + 0.48, hz(48), 0.6, fx); [10, 12, 13, 15].forEach((n, i) => box(t + 0.75 + i * 0.07, n, 0.25)); },
      swap: (t) => { box(t, 7, 0.6); wood(t + 0.24, 2, 0.8); },
      desk: (t) => { puff(t, 2200, { v: 0.4, d: 0.018 }, fx); puff(t + 0.07, 1500, { v: 0.2, d: 0.015 }, fx); }
    };
    // เสียงสั้นฟังเบากว่าเสียงยาว จึงขยายให้ดังใกล้กัน (วัดแล้ว)
    const BOOST = { press: 3.4, curtain: 1.5, near: 1.5, key: 1.5, off: 3, grab: 3, drop: 2.8, stamp: 2.8, desk: 5, hint: 1.4, star: 0.75 };
    Object.entries(S.sfx).forEach(([k, f]) => { const g = ctx.createGain(); g.gain.value = BOOST[k] || 1; g.connect(loud);
      S.sfx[k] = (t, n) => { fx = g; f(t, n); fx = loud; }; });
    // เพลง: เล่นห้องที่ i ของเพลง คืนความยาวห้อง (วินาที)  lite = ตอนเล่นด่าน เหลือแค่เสียงประกอบ
    const CH = { '': [0, 4, 7], m: [0, 3, 7] };
    S.bar = (i, t, lite, bus) => {
      const song = SONG, n = song.beats * 2, e = 30 / song.bpm, k = i % song.chords.length,
        m = /^([A-G]b?)(.*)$/.exec(song.chords[k]), root = midi(m[1] + '3'), ch = CH[m[2]];
      const at = (j) => t + j * e, tone1 = (x) => root + ch[x % ch.length] + 12 * Math.floor(x / ch.length);
      song.tune[k].split(' ').forEach((x, j) => { if (x !== '.' && !lite) INS[song.lead](at(j), hz(midi(x)), 0.34, bus); });
      song.parts.forEach((p) => p.pat.split(' ').forEach((x, j) => { if (x !== '.') INS[p.ins](at(j), hz(tone1(+x)), p.v, bus); }));
      return n * e;
    };
    return S;
  };
})();
