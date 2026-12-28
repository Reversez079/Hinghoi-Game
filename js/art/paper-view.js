// กล้องแบบ 2.5D บน Canvas 2D: ทุกอย่างเป็นแผ่นกระดาษที่วางในห้องลึกจริง ใช้สูตรเส้นนำสายตาจุดเดียว
// หน่วย: X ซ้ายขวา (0 = กลาง) Y สูงจากพื้น z ความลึก (1 = หน้าสุด) cx = กล้องเลื่อนซ้ายขวา
// เมื่อกล้องเลื่อน แผ่นที่หันหน้าหาเราแค่เลื่อน พื้นเอียง ผนังข้างยืดหด ทั้งหมดเป็น affine จึงใช้ drawImage ธรรมดาได้
(function () {
  const Art = window.Art, Q = Art.paper;
  const V = (Art.view = { X: 640, Y: 236, H: 400 });
  // งานวาดหนักถูกเลื่อนไปทำทีละชิ้นหลังม่านหรือตอนว่าง เครื่องจึงไม่ค้างเป็นก้อน
  // ภาพที่ยังไม่ได้วาดจะวาดทันทีที่มีคนเรียกใช้ จึงใช้เหมือนภาพปกติได้ทุกที่
  V.todo = []; V.warm = []; // todo ต้องเสร็จก่อนม่านเปิด  warm ทำเผื่อไว้ตอนเมาส์นิ่ง
  V.draft = false; // true = แค่จดว่าต้องวาดชิ้นไหน ยังไม่วาด
  V.lazy = (o, names, make, skip) => { let got = null; const run = () => { if (got) return; got = make(); make = null; names.forEach((n) => { o[n] = got[n];
    }); };
    names.forEach((n) => Object.defineProperty(o, n, { configurable: true, enumerable: true, get: () => { run(); return got[n]; },
      set: (v) => Object.defineProperty(o, n, { value: v, writable: true, enumerable: true, configurable: true }) }));
    if (!skip) V.todo.push(run); return o; };
  V.work = (list, ms) => { const t = performance.now(); while (list.length && performance.now() - t < ms) list.shift()(); return list.length; };
  V.at = (X, Y, z, cx) => ({ x: V.X + (X - (cx || 0)) / z, y: V.Y + (V.H - Y) / z });
  const mirror = (img, by) => { // แผ่นสำหรับเงาสะท้อน จางลงตามความสูง
    const [v, c] = Q.canvas(img.width, img.height), g = c.createLinearGradient(0, by - 190, 0, by);
    if ('filter' in c) c.filter = 'blur(1.6px)'; c.drawImage(img, 0, 0); if ('filter' in c) c.filter = 'none';
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.8)');
    c.globalCompositeOperation = 'destination-in'; c.fillStyle = g; c.fillRect(0, 0, v.width, v.height); return v;
  };
  const soft = (img, blur) => { // เงาทอดบนพื้น ขอบนุ่ม ทำครั้งเดียว
    const [v, c] = Q.canvas(img.width, img.height); if ('filter' in c) c.filter = `blur(${blur}px)`; c.drawImage(Q.tint(img, '#0d0826'), 0, 0); return v;
  };
  // แสงในชิ้นงาน: ด้านบนสว่าง โคนมืด
  const light = (c, x, y, w, h, top, foot) => {
    const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, `rgba(255,240,200,${top})`); g.addColorStop(0.4, 'rgba(255,240,200,0)');
    g.addColorStop(0.72, 'rgba(24,10,60,0)'); g.addColorStop(1, `rgba(24,10,60,${foot})`);
    c.globalCompositeOperation = 'source-atop'; c.fillStyle = g; c.fillRect(x, y, w, h); c.globalCompositeOperation = 'source-over';
  };
  // กระดาษหนึ่งชั้น มีเงาตกบนชั้นล่าง ใช้แทนเส้นดำ
  V.piece = (c, path, col, lift) => {
    c.save(); c.shadowColor = 'rgba(16,6,44,.55)'; c.shadowBlur = lift === undefined ? 7 : lift; c.shadowOffsetY = (lift === undefined ? 7 : lift) * 0.55;
    path(c); c.fillStyle = col; c.fill(); c.restore();
    c.save(); path(c); c.clip(); c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.3)'; c.translate(0, 1.2); path(c); c.stroke(); c.restore();
  };
    // ชิ้นกระดาษลอยหน้าฉาก (ตัวละคร โคม ป้าย): สันกระดาษสีลัง ขอบตัดสีครีมบาง ๆ แล้วจึงเป็นชิ้นงาน
  V.cutout = (w, h, ox, oy, fn, k) => {
    const o = {}; V.lazy(o, ['img', 'shade'], () => {
      const [art, a] = Q.canvas(w * k, h * k); a.scale(k, k); a.translate(ox, oy); fn(a); Q.texture(a, art.width, art.height); a.setTransform(1, 0, 0, 1, 0, 0);
      light(a, 0, 0, art.width, art.height, 0.14, 0.2); const [img, c] = Q.canvas(w * k, h * k), rim = Q.tint(art, '#ffe9c4'), edge = Q.tint(art,
        '#a8683c'), b = 1.3 * k;
      for (let i = 4; i > 0; i--) c.drawImage(edge, i * 0.8 * k, i * 0.45 * k);
      for (let i = 0; i < 12; i++) c.drawImage(rim, Math.cos(i * 0.5236) * b, Math.sin(i * 0.5236) * b);
      c.drawImage(art, 0, 0); return { img, shade: soft(img, 5 * k) }; });
    return V.lazy(o, ['dim'], () => ({ dim: Q.tint(o.img, '#3a2a78') }), true);
  };
  // วางชิ้นงานกลาง x, y มีเงานุ่มห่าง d และหรี่ตามแสงในฉาก dim 0-1
  V.paste = (c, s, x, y, w, h, d, dim) => {
    const a = c.globalAlpha; let img = s.img;
    if (d) { // เงากับชิ้นงานรวมเป็นภาพเดียว เก็บไว้ใช้ซ้ำ
      if (!s.both) { const [v, e] = Q.canvas(img.width, img.height), k = Math.min(3, img.width / w); e.globalAlpha = 0.42;
        e.drawImage(s.shade, d * 0.6 * k, d * k);
        e.globalAlpha = 1; e.drawImage(img, 0, 0); s.both = v; }
      img = s.both;
    }
    x = Math.round(x - w / 2) + w / 2; y = Math.round(y - h / 2) + h / 2; c.drawImage(img, x - w / 2, y - h / 2, w, h); if (dim) {
      c.globalAlpha = a * dim; c.drawImage(s.dim, x - w / 2, y - h / 2, w, h); c.globalAlpha = a; }
  };
  V.poly = (p) => (c) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); };
  V.box2 = (x, y, w, h, r) => (c) => { c.beginPath(); c.roundRect(x, y, w, h, r || 0); };
  V.disc = (x, y, a, b) => (c) => { c.beginPath(); c.ellipse(x, y, a, b || a, 0, 0, 7); };

  // แผ่นตั้งหันหน้าหาเรา หนา d (เห็นสันกระดาษด้านใน) draw วาดโดยมี 0,0 ที่กลางฐาน
  V.card = ({ X, z, w, h, d, edge, y, foot, flat }, draw) => {
    const M = 40, b = V.at(X, y || 0, z), cw = Math.ceil(w / z + M * 2), ch = Math.ceil(h / z + M * 2), ox = Math.round(b.x - cw / 2),
      oy = Math.round(b.y - ch + M);
    const o = { ox, oy, bx: b.x, by: b.y, z, w: w / z };
    V.lazy(o, ['img'], () => {
      const [art, a] = Q.canvas(cw, ch); a.translate(b.x - ox, b.y - oy); a.scale(1 / z, 1 / z); draw(a); Q.texture(a, cw, ch);
      a.setTransform(1, 0, 0, 1, 0, 0); light(a, 0, M, cw, ch - M * 2, 0.2, foot === undefined ? 0.38 : foot);
      const [img, c] = Q.canvas(cw, ch), rim = Q.tint(art, '#fff3d2'), side = d && [Q.tint(art, '#5d3a2c'), Q.tint(art, edge || '#a8764a')];
      if (d) for (let i = 12; i > 0; i--) {
        const k = z / (z + (d * i) / 12); c.save(); c.translate(V.X - ox, V.Y - oy); c.scale(k, k); c.translate(ox - V.X, oy - V.Y);
        c.drawImage(side[i > 9 ? 0 : 1], 0, 0); c.restore();
      }
      if (!flat) c.drawImage(rim, 0, -1.5); c.drawImage(art, 0, 0); return { img };
    });
    V.lazy(o, ['refl'], () => ({ refl: mirror(o.img, b.y - oy) }), true); return V.lazy(o, ['shade'], () => ({ shade: soft(o.img, 4) }), true);
  };
  // p = ตั้งขึ้นแค่ไหน (0 ราบ 1 ตั้งตรง)
  V.stand = (c, s, cx, p, img) => { c.save(); c.transform(1, 0, 0, p, -cx / s.z, s.by * (1 - p)); c.drawImage(img || s.img, s.ox, s.oy); c.restore(); };
  // เงาทอด kx, ky = ทิศบนพื้น
  V.cast = (c, s, cx, p, kx, ky) => { c.save(); c.transform(1, 0, -kx * p, -ky * p, s.bx - cx / s.z, s.by - 2); c.drawImage(s.shade, s.ox - s.bx,
    s.oy - s.by); c.restore(); };

  // แผ่นข้าง (ระนาบ X คงที่) วาดแบบแบนแล้วบีบตามความลึกทีละแถว
  V.side = ({ X, z0, z1, h, len, foot, top }, draw) => {
    const xa = X / z0, xb = X / z1, lo = Math.floor(Math.min(xa, xb)), hi = Math.ceil(Math.max(xa, xb)), y0 = Math.min((V.H - h) / z0, (V.H - h) / z1),
      oy = Math.floor(V.Y + y0) - 2;
    const o = { lo, oy, X }; V.lazy(o, ['img'], () => {
      const [flat, f] = Q.canvas(len, h); f.translate(0, h); draw(f, len, h); Q.texture(f, len, h); f.setTransform(1, 0, 0, 1, 0, 0);
      light(f, 0, 0, len, h, top === undefined ? 0.1 : top, foot === undefined ? 0.45 : foot);
      const [img, c] = Q.canvas(hi - lo, V.Y + V.H / z0 - oy + 4);
      for (let x = lo; x < hi; x++) { const z = X / (x + 0.5), u = Math.max(0, Math.min(len - 1, ((z - z0) / (z1 - z0)) * len)); c.drawImage(flat, u, 0,
      1, h, x - lo, V.Y + (V.H - h) / z - oy, 1, h / z); } return { img }; });
    return V.lazy(o, ['refl'], () => ({ refl: mirror(o.img, o.img.height) }), true);
  };
  V.wall = (c, s, cx, p, img) => {
    c.save(); c.translate(V.X, V.Y); c.transform((s.X - cx) / s.X, ((1 - p) * V.H) / s.X, 0, p, 0, 0); c.drawImage(img || s.img, s.lo, s.oy - V.Y); c.restore();
  };
  // พื้น (Y = 0) หรือเพดาน: วาดแบบแบนแล้วบีบทีละแถว กว้าง w ลึกเท่า len
  V.ground = ({ w, Y, z0, z1, len }, draw) => {
    const D = V.H - Y, ya = D / z0, yb = D / z1, lo = Math.floor(Math.min(ya, yb)), hi = Math.ceil(Math.max(ya, yb));
    return V.lazy({ lo, D }, ['img'], () => { const [flat, f] = Q.canvas(w, len), [img, c] = Q.canvas(1600, hi - lo); draw(f, w, len); Q.texture(f, w, len);
    for (let y = lo; y < hi; y++) { const z = D / (y + 0.5), v = Math.max(0, Math.min(len - 1, ((z - z0) / (z1 - z0)) * len)); c.drawImage(flat, 0, v,
      w, 1, 800 - w / 2 / z, y - lo, w / z, 1); } return { img }; });
  };
  V.lay = (c, s, cx) => { c.save(); c.transform(1, 0, -cx / s.D, 1, V.X + (cx * 0) / s.D, V.Y); c.drawImage(s.img, -800, s.lo); c.restore(); };
})();
