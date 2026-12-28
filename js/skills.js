// ภาพทักษะเล็ก ๆ (เมาส์ แป้น หน้าต่าง เว็บ) ของโผล่ในหน้าเมนู และแผนที่ว่าแต่ละโซนฝึกอะไร
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, I = Art.deskIcons, K = (Game.skills = {});
  const svg = (s) => `<svg viewBox="0 0 64 64">${s}</svg>`, box = '<rect x="5" y="9" width="54" height="46" rx="6" fill="#fff" stroke="#3a78c8" stroke-width="4"/>',
    line = (d, k, w) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cap = (t, k) => svg(`<rect x="6" y="8" width="52" height="50" rx="11" fill="#a89ac0"/><rect x="6" y="5" width="52" height="46" rx="11" fill="${k
    || '#fff'}"/><text x="32" y="39" text-anchor="middle" font-size="29" font-weight="700" fill="#5a1f3c" font-family="Kodchasan">${t}</text>`);
  const PIC = {
    keys: svg(`<rect x="3" y="15" width="58" height="36" rx="7" fill="#eef2fb" stroke="#4a5f9a" stroke-width="4"/><g fill="#5f78b8">${[0, 1, 2, 3, 4].map((i) =>
      `<rect x="${10 + i * 9.4}" y="22" width="6.4" height="6.4" rx="1.6"/>`).join('')}${[0, 1, 2, 3].map((i) =>
      `<rect x="${14 + i * 9.4}" y="31" width="6.4" height="6.4" rx="1.6"/>`).join('')}<rect x="19" y="40" width="26" height="6" rx="2"/></g>`),
    win: svg(box + '<path d="M7 11h50v12H7z" fill="#8fc0f4"/>' + line('M41 13.5l7 7m0-7l-7 7', '#d9403a', 3.5) + line('M20 39h22m-7-7l8 7-8 7', '#e2603a', 4)),
    size: svg(box + '<path d="M7 11h50v12H7z" fill="#8fc0f4"/>' + line('M22 32l22 16m0-9v9h-9M31 32h-9v9', '#e2603a', 4)),
    tabs: svg(box + '<path d="M7 11h50v12H7z" fill="#8fc0f4"/><path d="M9 11h18v12H9z" fill="#fff"/><path d="M31 13h16v10H31z" fill="#cfe4fb"/>'
      + line('M14 33h36M14 42h24', '#9aa6bf', 4)),
    save: svg('<path d="M9 7h38l9 9v41H9z" fill="#4a78d0" stroke="#2f4f9a" stroke-width="3" stroke-linejoin="round"/><path d="M19 8h24v16H19z" fill="#dfe8fb"/>'
      + '<path d="M36 10h5v11h-5z" fill="#4a78d0"/><path d="M17 34h31v22H17z" fill="#fff"/>' + line('M22 41h21M22 48h14', '#9aa6bf', 3.5)),
    copy: svg('<rect x="8" y="7" width="33" height="40" rx="5" fill="#cfe4fb" stroke="#3a78c8" stroke-width="4"/><rect x="23" y="18" width="33" height="40" rx="5" '
      + 'fill="#fff" stroke="#3a78c8" stroke-width="4"/>' + line('M31 32h17M31 41h17', '#9aa6bf', 4)),
    lock: svg(line('M20 30v-9a12 12 0 0 1 24 0v9', '#7a6a9a', 6) + '<rect x="11" y="28" width="42" height="30" rx="7" fill="#ffcf4a" stroke="#c9802a" stroke-width="4"/>'
      + '<circle cx="32" cy="42" r="5" fill="#8a4a1a"/>'),
    lang: cap('กA', '#ffe07a'), num: cap('123', '#fff').replace('29"', '22"')
  };
  const pic = (k) => PIC[k] || I[k] || '';
  // ภาพทักษะ px พิกเซล  m:left = เมาส์ท่านั้น  star = ดาว
  K.html = (k, px) => `<span class="sk" style="width:${px}px;height:${px}px" aria-hidden="true">${k.startsWith('m:')
    ? `<span data-m="${k.slice(2)}:${px}"></span>` : k === 'star' ? `<i data-star="1"></i>` : pic(k)}</span>`;
  // โซนไหนใช้ภาพไหน เรียงตามโซน
  K.zone = { s1: ['m:move', 'm:move', 'm:left', 'm:left'], s2: ['m:double', 'm:wheel', 'm:right', 'folder'], s3: ['m:left', 'm:hold', 'm:hold', 'm:hold'],
    s4: ['keys', 'lang', 'keys', 'num', 'keys'], s5: ['win', 'size', 'size', 'win', 'win'], s6: ['save', 'save', 'folder', 'find', 'copy', 'save'],
    s7: ['web', 'web', 'web', 'find', 'web'], s8: ['lock', 'tabs', 'copy', 'win'], s9: ['keys', 'save', 'folder', 'star'] };
  K.of = (sid, z) => (K.zone[sid] || [])[z - 1] || 'star';

  const saved = {}, copy = (src) => { const [v, c] = Art.paper.canvas(src.width, src.height); c.drawImage(src, 0, 0); return v; };
  const keep = (key, w, h, fn) => { if (!saved[key]) { const [v, c] = Art.paper.canvas(w * 2, h * 2); c.scale(2, 2); fn(c); saved[key] = v; }
    const v = copy(saved[key]); v.style.cssText = `width:${w}px;height:${h}px`; return v; };
  const PROP = { post: ['mailbox', 222], sky: ['scope', 205] };
  // เรียกจาก S.show: data-m เมาส์  data-prop ตู้จดหมาย กล้อง วับ  data-cast ตัวเอก
  K.paint = (ui) => {
    ui.querySelectorAll('[data-m]').forEach((e) => { const [how, px] = e.dataset.m.split(':'), s = +px;
      e.append(keep('m' + e.dataset.m, s, s, (c) => { c.translate(s / 2, s * 0.6); c.scale(s / 150, s / 150); U.mouse(c, 0, 0, 1, how); })); });
    ui.querySelectorAll('[data-prop]').forEach((e) => { const [k, a, b] = e.dataset.prop.split(':'), w = +a, h = +b;
      e.append(keep('p' + e.dataset.prop, w, h, (c) => { c.translate(w / 2, h - 8); if (PROP[k]) { const f = (h - 16) / PROP[k][1]; c.scale(f, f);
        Art.paperProps[PROP[k][0]](c); return; } const z = h * 0.86, q = z * Art.PAPER_PAD;
      c.drawImage(Art.paperDuo('wab', 'happy', Math.round(z * 2), 0, false).img, -q / 2, -z * 0.545 - q / 2 + 2, q, q); })); });
    ui.querySelectorAll('[data-cast]').forEach((e) => { const [w, mood, s] = e.dataset.cast.split(':'), z = +s * Art.PAPER_PAD, b = Math.round(s * 1.3);
      e.append(keep('c' + e.dataset.cast, b, b, (c) => c.drawImage(Art.paperDuo(w, mood, Math.round(s * 1.5), 0, false).img, (b - z) / 2, (b - z) / 2, z,
        z))); });
  };
})();
