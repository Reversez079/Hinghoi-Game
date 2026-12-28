// ร่างปุ่มเต็มจอ (29 ธ.ค. 2569) วางทับเกมที่ build แล้ว ยังไม่ใช่โค้ดของเกม
(function () { const n = document.querySelector('.nook'); if (!n) return;
  n.insertAdjacentHTML('afterbegin', `<button class="btn sq tr" aria-label="เต็มจอ"><svg viewBox="0 0 48 48" width="46" height="46" fill="none" stroke="#fff6e2" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17V7h10M31 7h10v10M41 31v10H31M17 41H7V31"/></svg></button>`);
  const b = n.firstElementChild; b.className = n.children[1].className; b.style.cssText = 'position:absolute;left:24px;top:14px'; n.parentNode.append(b); })();
