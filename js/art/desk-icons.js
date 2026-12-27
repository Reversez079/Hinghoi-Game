// ไอคอนในจอคอมจำลอง วาดเองทั้งหมด (SVG) ใช้โดย js/desktop.js
(function () {
  const Art = window.Art, S = (Art.deskSvg = (inner, box) => `<svg viewBox="0 0 ${box || '48 48'}" aria-hidden="true">${inner}</svg>`);
  Art.deskIcons = {
    start: S('<path d="M23 25C10 26 3 18 5 6c12-1 19 6 18 19z" fill="#f5a524"/><path d="M25 25c13 1 20-7 18-19-12-1-19 6-18 19z" fill="#2b8de0"/>'
      + '<path d="M23 27c-9 0-14 5-13 14 9 1 14-5 13-14z" fill="#ffd23f"/><path d="M25 27c9 0 14 5 13 14-9 1-14-5-13-14z" fill="#5bc8ff"/>'),
    find: S('<circle cx="21" cy="21" r="13" fill="none" stroke="#1b1b1f" stroke-width="4"/><path d="M31 31l11 11"'
      + ' stroke="#1b1b1f" stroke-width="4" stroke-linecap="round"/>'),
    folder: S('<path d="M4 12a4 4 0 0 1 4-4h10l5 6h17a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#d98a1f"/>'
      + '<rect x="4" y="18" width="40" height="24" rx="4" fill="#ffc83d"/>'),
    explorer: S('<path d="M4 12a4 4 0 0 1 4-4h10l5 6h17a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#d98a1f"/>'
      + '<rect x="4" y="17" width="40" height="25" rx="4" fill="#ffc83d"/>'
      + '<rect x="13" y="29" width="22" height="13" rx="3" fill="#2b8de0"/>'),
    note: S('<rect x="8" y="6" width="32" height="38" rx="4" fill="#fff" stroke="#6f87b5" stroke-width="2"/>'
      + '<path d="M8 10a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v5H8z" fill="#3c8fd6"/>'
      + '<path d="M14 23h20M14 30h20M14 37h12" stroke="#6f87b5" stroke-width="2.6" stroke-linecap="round"/>'),
    web: S('<circle cx="24" cy="24" r="19" fill="#1fa58c"/><path d="M5 24h38M24 5c-13 11-13 27 0 38M24 5c13 11 13 27 0 38" fill="none"'
      + ' stroke="#fff" stroke-width="2.6"/>'),
    sign: S('<path d="M12 24v20M36 24v20" stroke="#8a5430" stroke-width="4"/><rect x="3" y="6" width="42" height="29" rx="4" fill="#b8763f"/>'
      + '<rect x="7" y="10" width="34" height="21" rx="2" fill="#fffdf4"/><path d="M11 17h15M11 24h10" stroke="#e8596a" stroke-width="3.4"'
      + ' stroke-linecap="round"/><circle cx="33" cy="21" r="5" fill="#ffc23e"/>'),
    paint: S('<path d="M24 5C12 5 4 13 4 24s9 19 18 19c5 0 5-4 3-7s0-6 5-6h6c5 0 8-3 8-8C44 12 35 5 24 5z" fill="#f3dfc6" stroke="#a87b4f" stroke-width="2"/>'
      + '<circle cx="15" cy="17" r="4" fill="#e8596a"/><circle cx="26" cy="12" r="4" fill="#ffb52e"/><circle cx="36" cy="19" r="4" fill="#2b8de0"/>'),
    calc: S('<rect x="8" y="4" width="32" height="40" rx="5" fill="#3f4a5c"/><rect x="13" y="9" width="22" height="9" rx="2" fill="#cfe6ff"/>'
      + '<path d="M16 25h.01M24 25h.01M32 25h.01M16 32h.01M24 32h.01M32 32h.01M16 38h.01M24 38h.01M32 38h.01"'
      + ' stroke="#fff" stroke-width="5" stroke-linecap="round"/>'),
    gear: S('<path d="M24 6v36M6 24h36M11 11l26 26M37 11L11 37" stroke="#6b7488" stroke-width="7" stroke-linecap="round"/>'
      + '<circle cx="24" cy="24" r="12" fill="#6b7488"/><circle cx="24" cy="24" r="6" fill="#fff"/>'),
    photo: S('<rect x="4" y="8" width="40" height="32" rx="4" fill="#fff" stroke="#8d97ab" stroke-width="2"/>'
      + '<rect x="8" y="12" width="32" height="24" fill="#8fd3f5"/>'
      + '<circle cx="31" cy="19" r="4" fill="#ffd23f"/><path d="M8 36l11-14 8 9 5-5 8 10z" fill="#3fae6a"/>'),
    song: S('<rect x="5" y="5" width="38" height="38" rx="8" fill="#d9608f"/><path d="M19 33V15l14-3v18" fill="none" stroke="#fff" stroke-width="3.4"/>'
      + '<ellipse cx="15.5" cy="33" rx="4.5" ry="3.6" fill="#fff"/><ellipse cx="29.5" cy="30" rx="4.5" ry="3.6" fill="#fff"/>'),
    bin: S('<path d="M10 14h28l-3 27a4 4 0 0 1-4 3H17a4 4 0 0 1-4-3z" fill="#dfe8f2" stroke="#7f8ea3" stroke-width="2"/>'
      + '<path d="M19 21l1 16M29 21l-1 16M24 21v16" stroke="#7f8ea3" stroke-width="2.5"/>'
      + '<rect x="7" y="8" width="34" height="7" rx="3" fill="#b4c2d3" stroke="#7f8ea3" stroke-width="2"/>'),
    pc: S('<rect x="4" y="7" width="40" height="27" rx="3" fill="#3f4a5c"/><rect x="7" y="10" width="34" height="21" fill="#5bc8ff"/>'
      + '<path d="M20 34h8l2 7H18z" fill="#8d97ab"/><rect x="13" y="40" width="22" height="3" fill="#6b7488"/>'),
    down: S('<path d="M24 6v24M13 21l11 11 11-11M8 41h32" fill="none" stroke="#0f6cbd" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'),
    turn: S('<path d="M39 24a15 15 0 1 1-5-11M35 5v9h-9" fill="none" stroke="#1b1b1f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'),
    user: S('<circle cx="24" cy="24" r="21" fill="#8a9bd8"/><circle cx="24" cy="19" r="8" fill="#fff"/><path d="M10 39c3-14 25-14 28 0" fill="#fff"/>'),
    power: S('<path d="M15 13a16 16 0 1 0 18 0M24 5v18" fill="none" stroke="#1b1b1f" stroke-width="4" stroke-linecap="round"/>'),
    net: S('<path d="M4 19c12-12 28-12 40 0M11 27c8-8 18-8 26 0M18 34c4-4 8-4 12 0" fill="none"'
      + ' stroke="#1b1b1f" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="40" r="3"/>'),
    vol: S('<path d="M6 18h8l11-10v32L14 30H6z"/><path d="M32 17c4 4 4 10 0 14M38 11c7 7 7 19 0 26" fill="none"'
      + ' stroke="#1b1b1f" stroke-width="3.5" stroke-linecap="round"/>')
  };
  // เบราว์เซอร์สองตัวหน้าตาเดียวกัน สีตรงกับใบเรือในด่าน 7 ไม่ใช่โลโก้จริง
  Art.deskIcons.chrome = Art.deskIcons.web.replace('#1fa58c', '#2f8a5c'); Art.deskIcons.edge = Art.deskIcons.web.replace('#1fa58c', '#2f78b8');
  // รูปผลไม้ ใช้ในด่าน 3  photo-ชื่อ เปิดด้วยโปรแกรมดูรูป
  const FRUIT = { orange: '<circle cx="24" cy="25" r="10" fill="#ff9a2e"/><path d="M24 15q3-4 8-3-2 5-8 3z" fill="#3fae6a"/>',
    mango: '<path d="M15 29c-2-8 6-15 14-13 6 2 7 9 2 14-5 6-14 6-16-1z" fill="#ffc52e"/><path d="M30 16q1-4 5-4-1 5-5 4z" fill="#3fae6a"/>',
    melon: '<path d="M11 19h26a13 13 0 0 1-26 0z" fill="#2f9a56"/><path d="M14 19h20a10 10 0 0 1-20 0z" fill="#ff5f6a"/>'
      + '<path d="M20 22v2M24 24v2M28 22v2" stroke="#4a2030" stroke-width="2" stroke-linecap="round"/>',
    banana: '<path d="M13 17c1 12 13 18 23 11-8 0-15-4-17-12z" fill="#ffd52e" stroke="#c98a1a" stroke-width="1.6" stroke-linejoin="round"/>',
    grape: '<g fill="#8a5ad0"><circle cx="18" cy="20" r="4.2"/><circle cx="25" cy="20" r="4.2"/><circle cx="32" cy="20" r="4.2"/>'
      + '<circle cx="21" cy="26" r="4.2"/><circle cx="29" cy="26" r="4.2"/><circle cx="25" cy="32" r="4.2"/></g>'
      + '<path d="M25 16v-4" stroke="#7a5230" stroke-width="2.4"/>',
    apple: '<path d="M24 18c5-4 12-1 10 7-1 6-6 9-10 7-4 2-9-1-10-7-2-8 5-11 10-7z" fill="#e8404a"/>'
      + '<path d="M24 17v-5" stroke="#7a5230" stroke-width="2.4"/>' };
  Object.keys(FRUIT).forEach((k) => { Art.deskIcons['photo-' + k] = S('<rect x="4" y="7" width="40" height="34" rx="4" fill="#fff" stroke="#8d97ab"'
    + ' stroke-width="2"/><rect x="8" y="11" width="32" height="26" fill="#dff2ff"/>' + FRUIT[k]); });
})();
