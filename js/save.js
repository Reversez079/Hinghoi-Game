// จำดาวและจุดที่เล่นค้างไว้ในเครื่องนี้ เว้นไปนานถามก่อนว่าใครเล่น (S.old) ถ้าเบราว์เซอร์ไม่ให้เก็บ เกมยังเล่นได้ตามปกติ
(function () {
  const Game = window.Game, KEY = 'hinghoi', // past = โจทย์ 3 รอบล่าสุดของแต่ละวิธี lv = ระดับของแต่ละโซน yard = ผลในลานซ้อม duo = ดู players.js
    blank = () => ({ t: 0, at: {}, stars: {}, past: {}, lv: {}, duo: null, yard: {}, post: null, lesson: null, did: {}, last: 0, check: null,
      opt: { time: 0, read: 0, sound: 1, on: 1, lang: 0, fingers: 1, mouse: 0, music: 4, fx: 4, voice: 5, talk: 1 } });
  const S = (Game.save = { data: blank() });
  S.any = () => !!(Object.keys(S.data.at).length || Object.keys(S.data.stars).length || (S.data.post && S.data.post.n));
  try {
    const d = JSON.parse(window.localStorage.getItem(KEY)), age = d ? Date.now() - d.t : -1;
    if (d && d.at && d.stars && d.opt && age >= 0 && age < Game.config.keepDays * 864e5) {
      S.data = { ...blank(), ...d, opt: { ...blank().opt, ...d.opt } }; if (!S.data.opt.voice) S.data.opt.talk = 0;
      if (!d.opt.on) S.data.opt.sound = 1; // เครื่องที่จำค่าเดิมไว้ (เคยเริ่มแบบปิดเสียง)
      // คาบก่อนจบไปแล้ว: เวลาเรียน คู่เล่น บัตรที่ทำ และผลพิมพ์เริ่มนับใหม่ ดาวยังอยู่
      if (age > Game.config.saveHours * 36e5) { Object.assign(S.data, { lesson: null, duo: null, did: {}, typed: undefined }); S.old = S.any(); } }
  } catch (e) { /* ไม่มีที่เก็บ ใช้ค่าในหน่วยความจำ */ }
  S.write = () => { S.data.t = Date.now(); try { window.localStorage.setItem(KEY, JSON.stringify(S.data)); } catch (e) { /* ข้าม */ } };
  // จุดที่เล่นค้างในโซน (เลขฉาก) null = ลบ
  S.at = (id, n) => { if (n) S.data.at[id] = n; else delete S.data.at[id]; S.write(); };
  // ได้ดาววิธีละหนึ่งดวง
  S.star = (id, way) => { const a = S.data.stars[id] || (S.data.stars[id] = []); if (!a.includes(way)) a.push(way); S.write(); };
  S.same = () => { S.old = false; S.data.kept = 1; S.write(); };
  // เด็กเปลี่ยน แต่คาบยังเดินต่อ
  S.clear = () => { S.old = false; S.data = { ...blank(), opt: S.data.opt, lesson: S.data.lesson }; S.write(); };
})();
