// โปรแกรมระบายสีในจอคอมจำลอง (s5z5 และ s6): จานสีบนแถบ คลิกสีแล้วคลิกรูปที่จะเติม
// Desk.pics = [{ id ชื่อรูป, art ชื่อใน Desk.SHAPES, x, y, s ขนาด, col สีที่เติมแล้ว }] ด่านใส่ก่อนเปิดโปรแกรม  Desk.ink = สีที่เลือกอยู่
// แจ้งด่านทาง Desk.on: { do: 'ink', id: สี } และ { do: 'fill', id: ชื่อรูป, ink: สี }  id ของปุ่มสีคือ 'ink:' + สี
// พื้นที่วาดกว้าง 926 สูง 250 หน้าต่างเล็กหรือใหญ่กว่านั้นภาพย่อขยายตาม
(function () {
  const Game = window.Game, S = window.Art.deskSvg, T = Game.text.desk, Desk = Game.desktop;
  Desk.INKS = { red: '#e8483f', yellow: '#ffcf33', green: '#4fae4c', blue: '#4a9ff0', purple: '#9a63d8', orange: '#ff9138' }; // ชื่อสีอยู่ใน text.desk.inks
  // รูปหนึ่งรูป = [ส่วนที่เติมสี, เส้นรายละเอียด] กรอบ 100 x 100
  Desk.SHAPES = {
    star: ['<path d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z"/>', ''],
    moon: ['<path d="M62 8A43 43 0 1 0 92 70 36 36 0 0 1 62 8z"/>', ''],
    kite: ['<path d="M50 4l34 38-34 44-34-44z"/>', '<path d="M50 4v82M16 42h68M50 86q12 6 2 12"/>'],
    house: ['<path d="M50 6L4 46h10v48h72V46h10z"/>', '<path d="M40 94V64h20v30M26 48h13v11H26zM61 48h13v11H61z"/>'],
    tree: ['<path d="M50 4C28 4 22 20 24 30 8 34 6 60 26 66h48c20-6 18-32 2-36C78 20 72 4 50 4z"/>', '<path d="M43 66v29h14V66M50 66V46M50 56l10-9"/>'],
    boat: ['<path d="M6 66h88L80 92H20z"/>', '<path d="M50 66V8l32 48H50M50 18L24 56h26"/>'],
    bell: ['<path d="M50 10c-22 0-26 18-27 36-1 16-6 22-13 30h80c-7-8-12-14-13-30-1-18-5-36-27-36z"/>', '<path d="M42 76a8 9 0 0 0 16 0M50 10V3"/>'],
    leaf: ['<path d="M12 88C2 40 34 8 92 10 94 68 60 98 12 88z"/>', '<path d="M12 88L64 38M34 67V44M46 55h22"/>']
  };
  Desk.pics = []; Desk.ink = null;
  Desk.shape = (art, col) => { const [a, b] = Desk.SHAPES[art]; return S(`<g fill="${col || '#fff'}" stroke="#3a3350" stroke-width="4" stroke-linejoin="round"
    stroke-linecap="round">${a}<g fill="none" pointer-events="none">${b}</g></g>`, '100 100'); };
  Desk.apps.paint = (w) => {
    w.classList.add('paint'); const el = (p, tag, cls, html) => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html || '';
      return p.appendChild(e); },
      top = el(w, 'div', 'inks'), view = el(w, 'div', 'sheet'), page = el(view, 'div', 'scene');
    const pick = () => top.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === 'ink:' + Desk.ink));
    Object.keys(Desk.INKS).forEach((k) => { const b = el(top, 'button', '', `<i style="background:${Desk.INKS[k]}"></i>${T.inks[k]}`);
      b.dataset.id = 'ink:' + k;
      b.dataset.art = 'ink'; b.onclick = () => { Desk.ink = k; pick(); Desk.on({ do: 'ink', id: k }); }; }); pick();
    Desk.pics.forEach((q) => { const b = el(page, 'button', 'shape', Desk.shape(q.art, Desk.INKS[q.col])), g = b.querySelector('g'); b.dataset.id = q.id;
      b.setAttribute('aria-label', q.id); b.dataset.art = 'shape'; Object.assign(b.style, { left: q.x - q.s / 2 + 'px', top: q.y - q.s / 2 + 'px',
        width: q.s + 'px',
        height: q.s + 'px' }); b.onclick = () => { if (Desk.ink) { q.col = Desk.ink; g.setAttribute('fill', Desk.INKS[q.col]); } Desk.on({ do: 'fill', id: q.id,
        ink: Desk.ink }); }; });
    const fit = () => { const k = Math.min(view.clientWidth / 926, view.clientHeight / 250);
      page.style.transform = `translate(${(view.clientWidth - 926 * k) / 2}px,
      ${(view.clientHeight - 250 * k) / 2}px) scale(${k})`; }; new ResizeObserver(fit).observe(view); fit();
  };
})();
