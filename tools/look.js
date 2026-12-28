// ตรวจหน้าตาของหน้าเมนูในเบราว์เซอร์ คืนรายการที่ผิด: ข้อความทับกัน ฟอนต์ปนกันในปุ่มเดียว และตัวละครที่วาดบน canvas บังปุ่ม
module.exports = () => { const G = window.Game, out = [], ui = document.getElementById('ui'), g = document.getElementById('game').getBoundingClientRect(),
  k = g.width / 1280,
    shown = (e) => { const c = getComputedStyle(e); return c.visibility !== 'hidden' && +c.opacity > 0.05;
      }, texts = [], walk = document.createTreeWalker(ui, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) { const n = walk.currentNode, e = n.parentElement; if (!n.textContent.trim() || !shown(e)) continue;
    const r = document.createRange(); r.selectNodeContents(n);
    const q = r.getBoundingClientRect(); if (q.width) texts.push({ e, t: n.textContent.trim().slice(0, 24), l: q.left, r: q.right,
      a: q.top + q.height * 0.24, b: q.bottom - q.height * 0.24 }); }
  // เทียบเฉพาะแถบกลางของตัวอักษร เพราะสระบนล่างของสองบรรทัดชนกันได้
  texts.forEach((x, i) => texts.slice(i + 1).forEach((y) => { if (x.l < y.r - 2 * k && y.l < x.r - 2 * k && x.a < y.b
    && y.a < x.b) out.push(`ข้อความทับกัน ${x.t} กับ ${y.t}`); }));
  // ชื่อกับบรรทัดฝึกในหน้าเลือกโซนต้องอยู่ในแผ่นและห่างกัน
  const head = ui.querySelector('.hd2'); if (head) { const r = document.createRange(); r.selectNodeContents(head.querySelector('h2'));
    const a = r.getBoundingClientRect(),
    b = head.querySelector('.train').getBoundingClientRect(), c = head.getBoundingClientRect(); if (b.left - a.right < 12 * k
      || b.right > c.right + 1) out.push('หัวข้อชิดบรรทัดฝึก'); }
  // ป้ายที่เด้งขึ้นมาต้องไม่บังปุ่มหรือข้อความเดิม
  const tip = ui.querySelector('.toast'); if (tip) { const a = tip.getBoundingClientRect();
    ui.querySelectorAll('button, .made').forEach((b) => { const r = b.getBoundingClientRect(); if (a.left < r.right - 2 * k && r.left < a.right - 2 * k 
      && a.top < r.bottom - 2 * k && r.top < a.bottom - 2 * k) out.push('ป้ายบังปุ่ม ' + b.textContent.trim().slice(0, 24)); }); }
  ui.querySelectorAll('button').forEach((b) => { const f = new Set(texts.filter((x) => b.contains(x.e)
    && /[\u0E01-\u0E5B]/.test(x.t)).map((x) => getComputedStyle(x.e).fontFamily));
    if (f.size > 1) out.push('ฟอนต์ปนกันในปุ่ม ' + b.textContent.trim().slice(0, 24)); });
  const draw = { answer: G.ask.draw, sky: G.sky.decor }[G.app.page]; if (draw) { const v = document.createElement('canvas'); v.width = 1280; v.height = 720;
    const c = v.getContext('2d');
    draw(c, 0); ui.querySelectorAll('button, .goal').forEach((b) => { const r = b.getBoundingClientRect(), x = (r.left - g.left) / k,
      y = (r.top - g.top) / k, w = r.width / k, h = r.height / k;
      const d = c.getImageData(x, y, w, h).data; let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] > 60;
        if (n > w * h * 0.01) out.push('ตัวละครบังปุ่ม ' + b.textContent.trim().slice(0, 24)); }); }
  // กล่องที่แค่จัดเรียงปุ่มต้องไม่มีพื้นหลัง (ชื่อคลาสสั้น ๆ เคยชนกัน)
  ui.querySelectorAll('.trio, .amore, .rail').forEach((e) => { if (getComputedStyle(e).backgroundImage !== 'none')
    out.push('กล่องมีพื้นหลังเกิน ' + e.className); });
  return out; };
