// ฉากหลังของทุกหน้า วาดบน canvas ล่าง วาดใหม่เฉพาะเมื่อมีอะไรเปลี่ยน
(function () {
  const Game = window.Game, Art = window.Art, V = Art.view, Q = Art.paper, W = 1280, H = 720, X = W / 2;
  const S = (Game.scene = {
    name: '', C: 0, // กล้องเลื่อน
    open: 0, // ม่าน 0 ปิด 1 เปิด
    dark: 0.8, // ความมืดที่ทับฉาก (ไม่ทับเป้า)
    lite: false, // โหมดเบา: กล้องหยุด ไฟเปลี่ยนเป็นขั้น
    spots: [], // สปอตไลต์ { x, y, f: พื้นที่ไฟตก, w: กว้าง, a: 0-1 }
    glows: [], // แสงรอบของที่ตื่นแล้ว { x, y, r, a }
    grow: 0, // ของที่ at ไม่เกินค่านี้เด้งตั้งขึ้น
    still: null, // still(c) ของที่ปกติขยับบน canvas บน วาดนิ่งที่นี่แทนตอนมีการ์ดเปิดอยู่ ไม่อย่างนั้นจะทับการ์ด
    over: null, stamp: '' // over(c) วาดเป้าทับความมืด stamp เปลี่ยน = วาดใหม่
  });
  let set = null, props = [], last = '', id = '', shut = -1;
  const sets = new Map(), packs = new Map(), KEEP = 4; // ฉากและของในฉากที่วาดแล้ว เก็บไว้ KEEP ฉากล่าสุด
  const recall = (map, key, make) => { let v = map.get(key); map.delete(key); if (!v) v = make(); map.set(key, v);
    if (map.size > KEEP) map.delete(map.keys().next().value); return v; };
  // งานวาดของฉากหนึ่งเก็บเป็นรายการ ฉากที่เตรียมค้างไว้ทำต่อหลังม่านได้
  const jobs = (fn) => { const old = V.todo; V.todo = []; const v = fn(); v.jobs = V.todo; V.todo = old; return v; };
  const dress = (name) => recall(sets, name, () => jobs(() => Art.set(Art.sets[name])));
  const pack = (key, list) => recall(packs, key, () => jobs(() => (list || []).map((p) => { const k = p.k || 1,
    card = V.card({ X: p.x, z: p.z, w: 340 * k, h: (p.h || 340) * k, d: 0.05, edge: '#a8764a' }, (d) => { d.scale(k, k); Art.paperProps[p.art](d); });
    V.todo.push(() => card.refl, () => card.shade); return { at: p.at || 0, z: p.z, card }; }).sort((a, b) => b.z - a.z)));
  S.warm = (name) => { if (Art.sets[name] && !sets.has(name)) V.warm.push(...dress(name).jobs); }; // วาดฉากที่น่าจะไปต่อเผื่อไว้
  const shadow = () => S.shade || (S.shade = Art.stageParts.glow(10, 4, 40, 0.55));

  // props: [{ art: ชื่อใน paperProps, x, z, k: ขนาด, h: สูง (340), at: เด้งขึ้นเมื่อ grow ถึงเท่าไร }]
  S.load = (name, list, key) => {
    const want = name + (key || ''); last = ''; S.spots = []; S.glows = []; S.over = null; S.grow = 0;
    if (want !== id) {
      set = dress(name); props = pack(want, list); id = want; S.name = name; V.todo.push(...set.jobs, ...props.jobs);
    }
    props.forEach((p) => { p.p = 0; p.v = 0; });
  };
  S.front = () => set.parts.front; // กรอบโรงละคร ใช้เจาะรูปกันสาดและม่าน
  // เปิดช่องระหว่างม่านบน canvas บน ของที่วาดในช่องนี้จะไม่ทับม่าน
  S.gap = (c) => { const x = 168 + 480 * (1 - S.open); c.beginPath(); c.rect(x, 66, 1280 - x * 2, 562); c.clip(); };
  S.halo = (c, x, y, r, a) => { c.globalCompositeOperation = 'screen'; c.globalAlpha = a; c.drawImage(set.parts.halo, x - r, y - r, r * 2, r * 2);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; };

  // ของเด้งตั้งขึ้นแบบหนังสือป๊อปอัป
  function pop(dt) {
    let moving = false;
    props.forEach((p) => { const goal = S.grow >= p.at ? 1 : 0; if (S.lite) { p.p = goal; p.v = 0; return; } const h = dt / 3;
      for (let i = 0; i < 3; i++) { p.v += ((goal - p.p) * 150 - p.v * 13) * h; p.p += p.v * h; }
      if (Math.abs(goal - p.p) < 0.004 && Math.abs(p.v) < 0.05) { p.p = goal; p.v = 0; } else moving = true; });
    return moving;
  }
  function night() { // ความมืดคูณทับฉาก แล้วเปิดแสงตามจุด
    const [v, m] = set.parts.mul, lite = set.parts.lite, hole = (x, y, w, h, a) => { m.globalAlpha = a; m.drawImage(lite, (x - w) / 2, (y - h) / 2, w, h); };
    m.globalAlpha = 1; m.fillStyle = set.night; m.fillRect(0, 0, W, H); m.globalAlpha = 1 - S.dark; m.fillStyle = '#fff'; m.fillRect(0, 0, W, H);
    const moon = Art.sets[S.name].moon; if (moon) hole(moon[0], moon[1], 170, 170, 1);
    S.glows.forEach((g) => hole(g.x, g.y, g.r, g.r, g.a)); S.spots.forEach((s) => { hole(s.x, s.y, 150 * s.w, 150 * s.w, s.a);
      hole(s.x, s.f, 200 * s.w, 62 * s.w, 0.9 * s.a); }); m.globalAlpha = 1; return v;
  }
  // ฉากกับของที่ตั้งบนพื้น ยังไม่มีแสงและเป้า
  function world(c, C) {
    if (C) set.draw(c, C); else c.drawImage(set.img, 0, 0);
    const up = props.filter((p) => p.p > 0.015); c.save(); c.beginPath(); c.rect(168, 400, 944, 230); c.clip(); c.globalAlpha = set.shine;
    up.forEach((p) => V.stand(c, p.card, C, -0.9 * p.p, p.card.refl)); c.globalAlpha = 0.5;
    up.forEach((p) => V.cast(c, p.card, C, p.p, (p.card.bx - X) / 900, 0.26)); c.restore(); up.forEach((p) => V.stand(c, p.card, C, p.p));
  }
  function lights(c) {
    if (S.dark > 0.01) { const v = night(); c.globalCompositeOperation = 'multiply'; c.drawImage(v, 0, 0, W, H); }
    c.globalCompositeOperation = 'screen'; S.spots.forEach((s) => { if (s.a < 0.01) return; const w = s.w * 320; c.globalAlpha = s.a;
      c.drawImage(set.parts.beam, s.x - w / 2, 60, w, s.f - 40); }); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  const strip = (c, img, x, y, w, h) => c.drawImage(img, x, y, w, h, x, y, w, h);
  const [wingL, wingR] = document.querySelectorAll('.drape'), front = document.querySelector('.front').getContext('2d');
  // ม่านและกรอบโรงละครอยู่คนละ canvas กับฉาก
  function curtains() {
    if (shut < 0) { const f = set.parts.front; front.drawImage(f, 0, 0); for (let i = 0; i < 14; i++) front.drawImage(Art.paperGuide.spark, 65 + i * 86, 627,
      34, 34);
      [wingL, wingR].forEach((v) => Art.stageParts.drape(v.getContext('2d'), 330, 560)); }
    if (shut === S.open) return; shut = S.open; const k = ((118 + 480 * (1 - shut)) / 598).toFixed(4);
    [wingL, wingR].forEach((v) => { v.style.visibility = shut < 1 ? '' : 'hidden'; v.style.transform = `scaleX(${k})`; });
  }
  let store = null, kept = '', plain = null, held = '';
  S.draw = (c, dt) => {
    if (!set) return; curtains(); if (S.open <= 0) { last = ''; return; }
    const part = S.open < 1, moving = pop(dt), C = S.lite ? 0 : S.C,
      spots = S.spots.map((s) => [Math.round(s.x), Math.round(s.y), Math.round(s.f), s.a.toFixed(2)]),
      base = [id, Math.round(C * 3), S.dark.toFixed(2), S.grow >= 1, props.map((p) => p.p.toFixed(2)), spots, S.glows.map((g) => [Math.round(g.x),
        Math.round(g.y), g.a.toFixed(2)])].join('|'), key = [base, part, S.lite, S.stamp, !!S.still].join('|');
    if (key === last && !moving) return; last = key; S.paints = (S.paints || 0) + 1;
    if (S.lite || part) { // โหมดเบาและตอนม่านกำลังเลื่อน: เก็บฉากเป็นภาพสองชั้น แสงเปลี่ยนไม่ต้องวาดของในฉากใหม่ เป้าขยับก็วาดใหม่แค่เป้า
      if (!store) { store = Q.canvas(W, H); plain = Q.canvas(W, H); }
      if (kept !== base) { kept = base; const now = [id, C, props.map((p) => p.p)].join(); if (held !== now) { held = now; world(plain[1], C); }
        store[1].drawImage(plain[0], 0, 0); lights(store[1]); } strip(c, store[0], 50, 60, 1180, 604);
    } else { world(c, C); lights(c); }
    if (S.over) S.over(c); if (S.still) S.still(c);
  };

  // ตัวละครยืนบนเวที วาดบน canvas บน มีเงาและภาพสะท้อน x = ตำแหน่งบนจอ z = ลึก hop = กระโดดสูงเท่าไร
  S.floor = (z) => V.Y + V.H / z;
  S.stand = (c, art, w, x, z, hop, foot, dim) => { // foot = ระยะจากกลางภาพถึงเท้า
    const f = S.floor(z); if (set.shine > 0.3) { c.save(); c.beginPath(); c.rect(168, 430, 944, S.name === 'home' ? 112 : 196); c.clip();
      c.translate(0, f * 2); c.scale(1, -1);
      c.globalAlpha = 0.3; V.paste(c, art, x, f - foot - hop, w, w, 0); c.restore(); }
    c.globalAlpha = 1 - hop / 90; const s = w * 0.62; c.drawImage(shadow(), x - s / 2, f - s * 0.11, s, s * 0.22); c.globalAlpha = 1;
    V.paste(c, art, x, f - foot - hop, w, w, 0, dim);
  };
  S.actor = (c, who, mood, size, x, z, hop, dim) => S.stand(c, Art.paperDuo(who, mood, size, 0, false), size * Art.PAPER_PAD, x, z, hop || 0, size * 0.545,
    dim);
  S.friend = (c, name, mood, size, x, z, hop) => S.stand(c, Art.friend(name, mood), size, x, z, hop || 0, size * 0.364);
})();
