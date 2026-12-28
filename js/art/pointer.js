// ตัวชี้ 3 แบบให้เลือกในตั้งค่า: 0 ลูกศร (หลัก) 1 ไม้แสง (ตัวเดิม ดาวใหญ่ขึ้น) 2 ดาวหาง  หน่วย 100 = ขนาดตัวชี้
// tip = จุดที่คลิกจริง  body = กลางตัววิบ ใช้จับว่าเด็กเอาตัวไปวางบนเป้าแทนปลาย  เพิ่มแบบใหม่ที่นี่และ T.points ที่เดียว
(function () {
  const Art = window.Art, V = Art.view, INK = '#5a1f3c', cache = {}; let now = 0;
  const poly = (c, a) => { c.beginPath(); a.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...p)); c.closePath(); };
  const rim = (c, w, fill) => { c.lineJoin = 'round'; c.lineWidth = w; c.strokeStyle = INK; c.stroke(); c.fillStyle = fill; c.fill(); };
  const wib = (c, mood, flap, x, y, k) => { c.save(); c.translate(x, y); c.scale(k, k); Art.duoDraw(c, 'wib', mood, flap); c.restore(); };
  const star = (c, x, y, r, w) => { const a = []; for (let i = 0; i < 10; i++) { const q = i % 2 ? r / 2 : r, u = i * Math.PI / 5;
    a.push([x + Math.sin(u) * q, y - Math.cos(u) * q]); }
    const g = c.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, '#fff0a0'); g.addColorStop(1, '#ffbe3a');
    poly(c, a); rim(c, w, g); };
  const ARROW = [[-50, -50], [-50, 0], [-38.5, -10.5], [-30, 9], [-20, 4.5], [-28.5, -14], [-13, -15]];
  const TAIL = [['#ffd23c', -34, -24, 14, 22, 11], ['#ff8a5c', -24, -36, 26, 6, 8], ['#66d9e8', -38, -14, -2, 30, 8]];
  const KIND = [
    { tip: [-50, -50], body: [20, 30], draw: (c, m, f) => { wib(c, m, f, 20, 30, 0.6); const g = c.createLinearGradient(0, -50, 0, 0);
      g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#ffe9a0'); poly(c, ARROW); rim(c, 9, g); } },
    // ไม้ยาวพอให้ดาวพ้นไข่ฟองใหญ่สุดเมื่อเด็กเอาตัววิบไปทับไข่
    { tip: [-66, -52], body: [0, 0], draw: (c, m, f) => { c.lineCap = 'round'; [[INK, 9], ['#c98a50', 4.5]].forEach(([k, w]) => { c.strokeStyle = k; c.lineWidth = w;
      c.beginPath(); c.moveTo(-27, 7); c.lineTo(-62, -46); c.stroke(); }); Art.duoDraw(c, 'wib', m, f, true); star(c, -66, -52, 21, 8); } },
    { tip: [-50, -50], body: [26, 32], draw: (c, m, f) => { c.lineCap = 'round'; TAIL.forEach(([k, x, y, a, b, w]) => { c.strokeStyle = k; c.lineWidth = w;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + a) / 2 - 3, (y + b) / 2 + 4, a, b); c.stroke(); });
      wib(c, m, f, 26, 32, 0.62); star(c, -50, -50, 27, 9); } }];
  Art.PAPER_TIP = {}; Art.PAPER_BODY = {}; Art.pointers = KIND.length;
  // เลือกแบบ i ให้ทั้งเกม  ค่าแปลก = แบบหลัก
  Art.usePointer = (i) => { now = KIND[i] ? i : 0; const { tip, body } = KIND[now], P = 100; Object.assign(Art.PAPER_TIP, { x: tip[0] / P, y: tip[1] / P });
    Object.assign(Art.PAPER_BODY, { x: body[0] / P, y: body[1] / P }); return now; };
  Art.pointer = (mood, size, flap, i = now) => { const k = [i, mood, size, flap || 0].join(), w = 100 * Art.PAPER_PAD;
    return cache[k] || (cache[k] = V.cutout(w, w, w / 2, w / 2, (c) => KIND[i].draw(c, mood, flap || 0), size / 100)); };
  // ไข่ในรังที่ตัวชี้แตะกลางพอดี ใช้ในหน้าตั้งค่า กล่อง 300x258
  Art.pointerPic = (c, i) => { const P = Art.paperProps, x = 120, y = 108, z = 130, w = z * Art.PAPER_PAD, [a, b] = KIND[i].tip; c.save(); c.translate(x, y); c.save();
    c.translate(0, 78); c.scale(1.2, 1.2); P.nest(c); c.restore(); c.scale(1.12, 1.12); P.egg(0)(c); c.restore();
    c.drawImage(Art.pointer('happy', z, 0, i).img, x - a * z / 100 - w / 2, y - b * z / 100 - w / 2, w, w); };
  Art.usePointer(0);
})();
