// ภาพปกจากฉากและตัวละครจริงของเกม ใช้: node tools/cover.js  ได้ cover.png 2560x1440 และ cover-square.png 2048x2048 ใน drafts/cover
// เกมวาดที่ 1280x720 ตัวนี้ทำให้ทุก canvas มีจุดจริง K เท่า ภาพจึงคมโดยไม่ต้องแก้โค้ดเกม
const { chromium } = require('playwright'), path = require('path'), DIR = path.resolve(__dirname, '../drafts/cover');
const SHARP = (K) => { const H = HTMLCanvasElement.prototype, C = CanvasRenderingContext2D.prototype, prop = (o,
  n) => Object.getOwnPropertyDescriptor(o, n);
  const w0 = prop(H, 'width'), h0 = prop(H, 'height'), get0 = H.getContext, set0 = C.setTransform, draw0 = C.drawImage, pat0 = C.createPattern,
    put0 = C.putImageData;
  const home = (e) => { const c = get0.call(e, '2d'); if (c) set0.call(c, K, 0, 0, K, 0, 0); };
  [['width', w0], ['height', h0]].forEach(([n, d]) => Object.defineProperty(H, n, { configurable: true, get() { return d.get.call(this) / K; },
    set(v) { d.set.call(this, Math.round((v + (n === 'height' && window.more || 0)) * K)); if (this.up) home(this); } }));
  H.getContext = function (t, o) { const c = get0.call(this, t, o); if (c && !this.up && t === '2d') { this.up = true; if (!this.sized) { this.sized = true;
    if (w0.get.call(this) === 300 && h0.get.call(this) === 150) { w0.set.call(this, 300 * K); h0.set.call(this, 150 * K); } } set0.call(c, K, 0, 0, K, 0, 0);
    } return c; };
  C.setTransform = function (a, b, c, d, e, f) { if (typeof a === 'object') { const m = a; return set0.call(this, m.a * K, m.b * K, m.c * K, m.d * K,
    m.e * K, m.f * K); }
    return set0.call(this, a * K, b * K, c * K, d * K, e * K, f * K); };
  C.resetTransform = function () { set0.call(this, K, 0, 0, K, 0, 0); };
  C.drawImage = function (i, ...a) { if (!(i instanceof HTMLCanvasElement)) return draw0.call(this, i, ...a); if (a.length === 2) return draw0.call(this, i,
    ...a, i.width,
    i.height); if (a.length === 8) return draw0.call(this, i, a[0] * K, a[1] * K, a[2] * K, a[3] * K, ...a.slice(4)); return draw0.call(this, i, ...a); };
  C.createPattern = function (i, r) { const p = pat0.call(this, i, r); if (i instanceof HTMLCanvasElement) p.setTransform(new DOMMatrix([1 / K, 0, 0, 1 / K,
    0, 0])); return p; };
  C.putImageData = function (d, x, y) { const e = document.createElement('canvas'); w0.set.call(e, d.width); h0.set.call(e, d.height); put0.call(get0.call(e,
    '2d'), d, 0, 0);
    this.save(); this.globalCompositeOperation = 'copy'; draw0.call(this, e, x, y, d.width, d.height); this.restore(); };
  ['shadowBlur', 'shadowOffsetX', 'shadowOffsetY'].forEach((n) => { const d = prop(C, n); Object.defineProperty(C, n, { get() { return d.get.call(this) / K; },
    set(v) { d.set.call(this, v * K); } }); });
  const f = prop(C, 'filter'); Object.defineProperty(C, 'filter', { get() { return f.get.call(this); }, set(v) { f.set.call(this,
    String(v).replace(/([\d.]+)px/g,
    (_, n) => n * K + 'px')); } }); };
// wide = แนวนอน 16:9  ไม่ใช่ = จัตุรัส เวทีแคบลงและสูงขึ้น ชื่อเกมสองบรรทัด
const PAINT = (wide) => { const { Art, Game } = window, V = Art.view, Q = Art.paper, U = Art.paperUI, N = 810, [W, H] = wide ? [1280, 720] : [N, N],
    MX = W / 2, SKY = wide ? 0 : 99, [v, c] = Q.canvas(W, H), set = Art.set(Art.sets.sqmap), { halo, beam, front } = set.parts,
      shade = Art.stageParts.glow(10, 4,
    40, 0.55);
  const glow = (x, y, r, a) => { c.globalCompositeOperation = 'screen'; c.globalAlpha = a; c.drawImage(halo, x - r, y - r, r * 2, r * 2); c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over'; };
  // ฉาก: จัตุรัสเลื่อนฉากลงและยืดท้องฟ้าขึ้นไปเติม
  if (wide) set.draw(c, 0); else { const [w, d] = Q.canvas(1280, 720); set.draw(d, 0); c.drawImage(w, 640 - MX, 66, N, 40, 0, 0, N, 106 + SKY);
    c.drawImage(w, 640 - MX, 106, N, 614, 0, 106 + SKY, N, 614); }
  // ฟ้าบนเข้มขึ้นให้ชื่อเกมเด่น
  const low = wide ? 330 : 470; let g = c.createLinearGradient(0, 60, 0, low); g.addColorStop(0, 'rgba(24,12,74,.75)'); g.addColorStop(1, 'rgba(24,12,74,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, low);
  // ขอบพื้นเฉียงเป็นขั้นบันไดเมื่อขยาย ลากเส้นเรียบทับ
  for (const e of [-1, 1]) Q.line(c, [[MX + e * 474, 467 + SKY], [MX + e * 393, 428 + SKY]], 3, '#5b9068');
  for (const e of [-1, 1]) { c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.35; c.translate(MX + e * (wide ? 390 : 260), 60);
    c.rotate(e * 0.22); c.drawImage(beam, -210, 0, 420, 600 + SKY); c.restore(); }
  // ค่ำลงที่ขอบ สว่างตรงกลาง แสงหิ่งห้อยจึงเด่น
  g = c.createRadialGradient(MX, 440 + SKY, 150, MX, 440 + SKY, 620); g.addColorStop(0, '#fff'); g.addColorStop(0.5, '#e2d2f2'); g.addColorStop(1, '#7a68b4');
  c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over';
  glow(MX, 520 + SKY, 330, 0.4);
  // กรอบโรงละคร: จัตุรัสต่อครึ่งซ้ายกับครึ่งขวา (ตัดผ้ากันสาดออกสองคู่) และยืดม่านช่วงกลาง
  if (wide) c.drawImage(front, 0, 0); else for (const e of [0, 1]) [[38, 142, 0, 142], [180, 360, 142, 497], [540, 173, 639, 173]].forEach(([y, h, to, high]) =>
    c.drawImage(front, e ? 1238 - MX : 42, y, MX, h, e ? MX : 0, to, MX, high));
  // เพื่อนประจำด่านเรียงสองข้าง ตัวหลังเล็ก ตัวหน้าใหญ่
  const shadow = (x, y, w, a) => { c.globalAlpha = a; c.drawImage(shade, x - w / 2, y - w * 0.1, w, w * 0.2); c.globalAlpha = 1; };
  const PALS = wide ? [['worm', 366, 474, 132], ['crab', 916, 474, 132], ['chick', 246, 520, 158], ['octo', 1034, 520, 165], ['mole', 356, 586, 186],
    ['owl', 924, 586, 186], ['snail', 226, 620, 176], ['hamster', 1062, 620, 184]]
    : [['worm', 200, 562, 98], ['crab', 612, 562, 100], ['chick', 166, 648, 122], ['octo', 646, 648, 126], ['mole', 186, 733, 146], ['owl', 628, 733, 146],
      ['snail', 92, 798, 158], ['hamster', 722, 798, 160]];
  PALS.forEach(([n, x, y, s]) => { shadow(x, y + s * 0.03, s * 0.72, 0.55); V.paste(c, Art.friend(n, 'awake'), x, y - s * 0.364, s, s, 6); });
  // พระเอกสองตัว
  const star = (who, x, y, s) => { const w = s * Art.PAPER_PAD; glow(x, y - s * 0.5, s * 1.05, 0.55); shadow(x, y, s, 0.7);
    V.paste(c, Art.paperDuo(who, 'happy', s, 0, false), x, y - s * 0.545, w, w, 10); };
  (wide ? [['wib', 540, 626, 256], ['wab', 744, 626, 256]] : [['wib', 318, 724, 214], ['wab', 492, 724, 214]]).forEach((a) => star(...a));
  // หิ่งห้อยลอยทั่วฉาก ไม่ทับหน้าใคร
  const r = Q.rng(12), spark = Art.paperGuide.spark, [x0, xw, y0, yh, gap, deep] = wide ? [180, 920, 250, 360, 210, 340] : [40, 730, 300, 430, 175, 470];
  for (let i = 0; i < 110; i++) { const x = x0 + r() * xw, y = y0 + r() * yh, s = 10 + r() * r() * 58; if ((Math.abs(x - MX) < gap && y > deep)
    || PALS.some((a) => Math.hypot(a[1] - x, a[2] - a[3] * 0.36 - y) < a[3] * 0.42)) continue;
  c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.5 + r() * 0.5; c.drawImage(spark, x - s / 2, y - s / 2, s, s); }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  // ชื่อเกม  หางสระอุยาวเลยผืนเดิม จึงขอผืนสูงขึ้น 60
  const name = (words, size, base) => { const h = Math.ceil(size * 2.2); window.more = 60; const t = U.title(words, size, 1280, h); window.more = 0;
    c.drawImage(t, MX - 640, base - h + size * 0.46, 1280, 1280 * t.height / t.width); }, T = Game.text.title;
  if (wide) name(T, 104, 180.16); else { name(T.slice(2), 130, 314); name(T.slice(0, 2), 110, 150); }
  // ชื่ออังกฤษบนขอบเวที
  const [ey, ew] = wide ? [652, 356] : [748, 356]; Art.board.card(c, MX - ew / 2, ey, ew, 44, 'cream', 14);
  Art.board.text(c, Game.text.en, MX, ey + 30, 25, Art.board.PLUM, 'center', "'Noto Sans Thai Looped', sans-serif");
  if (!wide) return v.toDataURL('image/png'); // แนวนอนตัดกรอบไม้รอบนอกออกให้เห็นเวทีเต็มขึ้น
  const o = Q.canvas(1280, 720), w = 1196, h = w * 9 / 16; o[1].drawImage(v, 42, 38, w, h, 0, 0, 1280, 720); return o[0].toDataURL('image/png'); };
// จัตุรัสวาดใหญ่กว่าแล้วย่อลง 2048 พอดี
const SHRINK = async (src) => { const i = new Image(); i.src = src; await i.decode(); const e = document.createElement('canvas'); e.width = e.height = 2048;
  const c = e.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(i, 0, 0, 2048, 2048); return e.toDataURL('image/png'); };
(async () => { const b = await chromium.launch(), save = (f, u) => require('fs').writeFileSync(path.join(DIR, f), Buffer.from(u.split(',')[1], 'base64'));
  await Promise.all([[true, 2, 'cover.png'], [false, 3, 'cover-square.png']].map(async ([wide, k,
    file]) => { const p = await b.newPage({ viewport: { width: 1280,
    height: 720 } }); p.on('pageerror', (e) => console.log(file, e.message)); await p.addInitScript(SHARP, k);
  await p.goto('file://' + path.resolve(__dirname, '../index.html')); await p.waitForSelector('html[data-ready]'); await p.waitForTimeout(500);
  let u = await p.evaluate(PAINT, wide); if (!wide) { const q = await b.newPage(); u = await q.evaluate(SHRINK, u); } save(file, u); console.log(file); }));
  await b.close(); })();
