// เปิดจากมือถือหรือแท็บเล็ตที่ไม่มีเมาส์: บอกให้เปิดบนคอมและส่งลิงก์ให้  หน้านี้อยู่นอกเวที 1280x720 เพราะจอตั้งเล็กเกินไป
// ข้อมูลสำหรับครูและผู้ปกครองใช้ร่วมกับหน้าใบพิมพ์บนคอม (H.teach)  H.who ถามว่าใครเล่นเมื่อกลับมาหลังเว้นไปนาน
(function () {
  const Game = window.Game, Art = window.Art, T = Game.text, W = T.share, K = Game.skills, H = Game.screens.html, C = Game.config, Share = (Game.share = {});
  const fits = (q) => window.matchMedia(q).matches; let page = null;
  // จอสัมผัสเป็นหลัก และไม่มีเมาส์ต่ออยู่  โทรศัพท์บางรุ่นมีปากกาจึงบอกว่าชี้ละเอียดได้ ดูขนาดจอประกอบ
  Share.need = () => fits('(pointer: coarse)') && (!fits('(any-pointer: fine)') || Math.min(screen.width, screen.height) < C.share.phone);
  const list = (tag, a) => `<${tag}>${a.map((t, i) => `<li><i>${tag === 'ol' ? i + 1 : '✓'}</i>${t}</li>`).join('')}</${tag}>`;
  Share.info = (phone) => `<div><h3>${W.whatHead}</h3><div class="wh">${W.what.map(([k, t]) => `<span>${K.html(k, 54)}<b>${t}</b></span>`).join('')}</div></div>
    <div><h3>${W.howHead}</h3>${list('ol', phone ? [W.phone, W.how[0], W.how.slice(1).join(' ')] : W.how)}</div><div><h3>${W.knowHead}</h3>${list('ul', W.know)}</div>`;
  const btn = (k, t, c) => `<button class="btn ${c || ''}" data-share="${k}">${t}</button>`, near = () => C.site.replace(/^https:\/\/|\/$/g, ''),
    link = () => `${btn('send', W.send, 'go')}<p class="url">${near()}</p>`;
  const VIEW = {
    phone: () => `<div class="tt" role="img" aria-label="${T.name}"></div><div class="pals"><span data-cast="wib:happy:150"></span><span data-cast="wab:happy:150"></span></div>
      <div class="card slip"><h2>${W.head}</h2><p>${W.why}</p>${link()}${btn('grown', W.grown)}</div><button class="skip" data-share="skip">${W.skip}</button>`,
    grown: () => `<div class="card slip grown"><h2>${W.grown}</h2><p>${W.about.join('<br>')}</p>${Share.info(true)}${link()}${btn('phone', W.back)}</div>`
  };
  const show = (k) => { page.className = 'pg ' + k; page.innerHTML = VIEW[k](); page.scrollTop = 0; K.paint(page);
    page.querySelectorAll('.tt').forEach((e) => e.append(Art.paperUI.title(T.title, 104, 1280, 226))); };
  const say = (t) => { const b = page.querySelector('[data-share="send"]'); b.textContent = t; clearTimeout(Share.timer);
    Share.timer = setTimeout(() => { b.textContent = W.send; }, C.share.said * 1000); };
  // แอปแชทบางตัวไม่มีหน้าต่างแชร์ ให้คัดลอกแทน ถ้าคัดลอกไม่ได้อีก ที่อยู่เว็บเขียนไว้ใต้ปุ่มแล้ว
  const copy = () => Promise.resolve().then(() => navigator.clipboard.writeText(C.site)).then(() => say(W.sent), () => say(W.byHand));
  const send = () => { if (!navigator.share) { copy(); return; }
    navigator.share({ title: T.name, url: C.site }).catch((e) => { if (e.name !== 'AbortError') copy(); }); };
  // เบราว์เซอร์ส่งเมาส์หลอกที่มุมจอมาเองหนึ่งครั้งตอนเปิดหน้า จึงนับเฉพาะเมาส์ที่ขยับไปไกลพอ
  let from = null;
  const mouse = (e) => { if (e.pointerType !== 'mouse' || !(e.clientX || e.clientY)) return; from = from || [e.clientX, e.clientY];
    if (Math.hypot(e.clientX - from[0], e.clientY - from[1]) > C.share.move) close(); }, stage = document.querySelector('main');
  function close() { if (!page) return; page.remove(); page = null; stage.inert = false; stage.style.visibility = ''; window.removeEventListener('pointermove', mouse); }
  Share.open = () => { page = document.createElement('div'); page.setAttribute('role', 'dialog'); page.setAttribute('aria-label', W.head);
    page.style.setProperty('--grain', document.getElementById('game').style.getPropertyValue('--grain')); document.body.append(page); show('phone');
    stage.inert = true; stage.style.visibility = 'hidden'; // ซ่อนแต่ไม่เอาออก เวทีจะได้ยังรู้ขนาดตัวเอง
    page.onclick = (e) => { const b = e.target.closest('[data-share]'), k = b && b.dataset.share; if (k === 'send') send(); else if (k === 'skip') close(); else if (k) show(k); };
    window.addEventListener('pointermove', mouse); }; // เพิ่งเสียบเมาส์ เข้าเกมให้เลย

  H.who = () => { const n = Object.values(Game.save.data.stars).reduce((a, s) => a + s.length, 0);
    return `<div class="hang card whose"><h2>${W.who}</h2><div class="ws"><button class="btn go" data-go="same"><span data-cast="wib:happy:150"></span><b>${W.same}</b>${
      n ? `<em><i data-star="1"></i>${W.stars(n)}</em>` : ''}</button><button class="btn" data-go="fresh"><span class="nobody" aria-hidden="true">?</span><b>${
      T.fresh}</b><em>${W.fromStart}</em></button></div></div>`; };
})();
