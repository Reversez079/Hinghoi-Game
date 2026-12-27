// ภาพปกแนวนอนจากฉากและตัวละครจริงของเกม ใช้: node tools/cover.js <ไฟล์.png>  (2560x1440)
// เกมวาดที่ 1280x720 ตัวนี้ทำให้ทุก canvas มีจุดจริงสองเท่า ภาพจึงคมโดยไม่ต้องแก้โค้ดเกม
const { chromium } = require('playwright'), path = require('path'), out = path.resolve(process.argv[2] || 'drafts/cover/cover.png');
const SHARP = () => { const K = 2, H = HTMLCanvasElement.prototype, C = CanvasRenderingContext2D.prototype, prop = (o,
  n) => Object.getOwnPropertyDescriptor(o, n);
  const w0 = prop(H, 'width'), h0 = prop(H, 'height'), get0 = H.getContext, set0 = C.setTransform, draw0 = C.drawImage, pat0 = C.createPattern,
    put0 = C.putImageData;
  const home = (e) => { const c = get0.call(e, '2d'); if (c) set0.call(c, K, 0, 0, K, 0, 0); };
  [['width', w0], ['height', h0]].forEach(([n, d]) => Object.defineProperty(H, n, { configurable: true, get() { return d.get.call(this) / K; },
    set(v) { d.set.call(this, Math.round((v + (n === 'height' && window.more || 0)) * K)); if (this.up) home(this); } }));
  H.getContext = function (t, o) { const c = get0.call(this, t, o); if (c && !this.up && t === '2d') { this.up = true; if (!this.sized) { this.sized = true;
    if (w0.get.call(this) === 300 && h0.get.call(this) === 150) { w0.set.call(this, 600); h0.set.call(this, 300); } } set0.call(c, K, 0, 0, K, 0, 0);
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
const PAINT = () => { const { Art, Game } = window, V = Art.view, Q = Art.paper, U = Art.paperUI, S = Game.scene, [v, c] = Q.canvas(1280, 720);
  const set = Art.set(Art.sets.sqmap); set.draw(c, 0); const { halo, beam, front } = set.parts;
  const glow = (x, y, r, a) => { c.globalCompositeOperation = 'screen'; c.globalAlpha = a; c.drawImage(halo, x - r, y - r, r * 2, r * 2); c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over'; };
  // ฟ้าบนเข้มขึ้นให้ชื่อเกมเด่น และไฟเมืองเรือง ๆ
  let g = c.createLinearGradient(0, 60, 0, 330); g.addColorStop(0, 'rgba(24,12,74,.75)'); g.addColorStop(1, 'rgba(24,12,74,0)'); c.fillStyle = g;
  c.fillRect(0, 0, 1280, 330);
  // ขอบพื้นเฉียงเป็นขั้นบันไดเมื่อขยาย ลากเส้นเรียบทับ
  for (const e of [-1, 1]) Q.line(c, [[640 + e * 474, 467], [640 + e * 393, 428]], 3, '#5b9068');
  [[250, 420], [1030, 420]].forEach(([x, w], i) => { c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.35; c.translate(x, 60); c.rotate(i ?
    0.22 : -0.22);
    c.drawImage(beam, -w / 2, 0, w, 600); c.restore(); });
  // ค่ำลงที่ขอบ สว่างตรงกลาง แสงหิ่งห้อยจึงเด่น
  g = c.createRadialGradient(640, 440, 150, 640, 440, 620); g.addColorStop(0, '#fff'); g.addColorStop(0.5, '#e2d2f2'); g.addColorStop(1, '#7a68b4');
  c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(0, 0, 1280, 720); c.globalCompositeOperation = 'source-over'; glow(640, 520, 330, 0.4);
  c.drawImage(front, 0, 0);
  // เพื่อนประจำด่านเรียงสองข้าง ตัวหลังเล็ก ตัวหน้าใหญ่
  const pal = (n, x, y, s) => { c.globalAlpha = 0.55; c.drawImage(Art.stageParts.glow(10, 4, 40, 0.55), x - s * 0.36, y - s * 0.07, s * 0.72, s * 0.14);
  c.globalAlpha = 1;
    V.paste(c, Art.friend(n, 'awake'), x, y - s * 0.364, s, s, 6); };
  const PALS = [['worm', 366, 474, 132], ['crab', 916, 474, 132], ['chick', 246, 520, 158], ['octo', 1034, 520, 165], ['mole', 356, 586, 186], ['owl', 924,
    586, 186],
    ['snail', 226, 620, 176], ['hamster', 1062, 620, 184]]; PALS.forEach((a) => pal(...a));
  // พระเอกสองตัว
  const star = (who, x, y, s) => { glow(x, y - s * 0.5, s * 1.05, 0.55); c.globalAlpha = 0.7; c.drawImage(Art.stageParts.glow(10, 4, 40, 0.55), x - s * 0.5,
    y - s * 0.1, s,
    s * 0.2); c.globalAlpha = 1; const w = s * Art.PAPER_PAD; V.paste(c, Art.paperDuo(who, 'happy', s, 0, false), x, y - s * 0.545, w, w, 10); };
  star('wib', 540, 626, 256); star('wab', 744, 626, 256);
  // หิ่งห้อยลอยทั่วฉาก
  const r = Q.rng(12), spark = Art.paperGuide.spark; for (let i = 0; i < 110; i++) { const x = 180 + r() * 920, y = 250 + r() * 360, s = 10 + r() * r() * 58;
  if ((Math.abs(x - 640) < 210 && y > 340)
    || PALS.some((a) => Math.hypot(a[1] - x, a[2] - a[3] * 0.36 - y) < a[3] * 0.42)) continue; c.globalCompositeOperation = 'screen';
    c.globalAlpha = 0.5 + r() * 0.5; c.drawImage(spark, x - s / 2, y - s / 2, s, s); }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  // หางสระอุยาวเลยผืนเดิม จึงขอผืนสูงขึ้น 60
  window.more = 60; const t = U.title(Game.text.title, 104, 1280, 226); window.more = 0; c.drawImage(t, 0, 2, 1280, 1280 * t.height / t.width);
  // ชื่ออังกฤษบนขอบเวที
  Art.board.card(c, 640 - 178, 652, 356, 44, 'cream', 14); Art.board.text(c, Game.text.en, 640, 682, 25, Art.board.PLUM, 'center',
    "'Noto Sans Thai Looped', sans-serif");
  // ตัดกรอบไม้รอบนอกออกให้เห็นเวทีเต็มขึ้น
  const o = Q.canvas(1280, 720), w = 1196, h = w * 9 / 16; o[1].drawImage(v, 42, 38, w, h, 0, 0, 1280, 720); return o[0].toDataURL('image/png'); };
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror',
  (e) => console.log(e.message));
  await p.addInitScript(SHARP); await p.goto('file://' + path.resolve(__dirname, '../index.html')); await p.waitForSelector('html[data-ready]');
  await p.waitForTimeout(500);
  require('fs').writeFileSync(out, Buffer.from((await p.evaluate(PAINT)).split(',')[1], 'base64')); await b.close(); console.log(out); })();
