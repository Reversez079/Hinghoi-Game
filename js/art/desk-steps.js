// รูปของแต่ละขั้นในป้ายจอจริง: เห็นรูปแล้วรู้ว่าต้องกดอะไร  ใช้โดย js/desk-teach.js
// Art.stepPic(รูป) รูป = ชื่อไอคอนใน Art.deskIcons, ชื่อใน STEP ข้างล่าง, 'key:ก' ปุ่มแป้น, 'ink:#e8483f' จุดสี svg ทั้งก้อน หรือฟังก์ชันที่คืนค่าพวกนี้
(function () {
  const Art = window.Art, S = Art.deskSvg, I = Art.deskIcons, INK = '#5b2338', RED = '#e2603a';
  const line = (d, w, c) => `<path d="${d}" fill="none" stroke="${c || INK}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rect = (x, y, w, h, r, f, more) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more || ''}/>`;
  const edge = (c) => `stroke="${c || '#6f87b5'}" stroke-width="2"`;
  const key = (t) => { const wide = t.length > 2, w = wide ? 44 : 32; return rect(24 - w / 2, 10, w, 32, 6, '#b99567') + rect(24 - w / 2, 7, w, 30, 6, '#fff',
    edge('#b99567')) + `<text x="24" y="${wide ? 26 : 29}" text-anchor="middle" font-size="${wide ? 14 : 19}" font-weight="700" fill="${INK}"
    font-family="Kodchasan,'Noto Sans Thai Looped',sans-serif">${t}</text>`; };
  const dots = ['#e8483f', '#ffcf33', '#4fae4c', '#4a9ff0'].map((c, i) => `<circle cx="${14 + (i % 2) * 20}" cy="${14 + (i >> 1) * 20}" r="8.5" fill="${c}"
    stroke="#3a3350" stroke-width="2"/>`).join('');
  const STEP = {
    shut: rect(4, 6, 40, 36, 7, '#d43c35') + line('M16 16l16 16M32 16L16 32', 5, '#fff'),
    // เมนูที่เด้งขึ้นมา แถวสีเหลืองคือแถวที่ต้องคลิก
    menu: rect(7, 5, 34, 38, 4, '#fff', edge()) + line('M13 14h18M13 23h14', 3, '#9fb0cf') + rect(10, 28, 28, 11, 2, '#ffd23f') + line('M14 33.5h12', 3),
    file: rect(3, 11, 42, 26, 4, '#fff', edge()) + rect(6, 14, 17, 10, 2, '#ffd23f') + line('M9 19h10', 3) + line('M28 19h12M8 30h26', 3, '#9fb0cf'),
    save: rect(6, 6, 36, 36, 5, '#4a78d0') + rect(14, 6, 19, 12, 1, '#dfe8fb') + rect(12, 24, 24, 18, 2, '#fff') + line('M17 31h14M17 36h9', 2.6, '#6f87b5'),
    wheel: rect(12, 4, 24, 40, 12, '#fff', edge(INK)) + rect(20, 9, 8, 14, 4, RED) + line('M24 28v9M20 33.5l4 4 4-4', 3, RED),
    link: line('M6 19h36', 6, '#2467c9') + line('M6 30h36', 2.8, '#2467c9'),
    addr: rect(2, 8, 44, 32, 4, '#fff', edge()) + rect(3, 9, 42, 13, 3, '#c9d8ee') + rect(9, 11, 30, 9, 4.5, '#ffd23f'),
    sweep: rect(4, 15, 33, 18, 2, '#8ab8f5') + line('M9 24h23', 4, '#1d3f77') + line('M37 11v26M33 11h8M33 37h8', 2.8, '#1b1b1f'),
    drag: rect(3, 5, 22, 20, 3, '#fff', edge()) + rect(6, 8, 16, 14, 1, '#8fd3f5') + line('M22 28l14 11M36 29v10H26', 4, RED),
    adult: '<circle cx="17" cy="15" r="8" fill="#ffd9b8" stroke="#5b2338" stroke-width="2"/><path d="M4 43c0-11 6-17 13-17s13 6 13 17z" fill="#2f7fa8"'
      + ' stroke="#5b2338" stroke-width="2"/>' + line('M33 12q5 6 0 12M38 8q9 10 0 20', 3, RED),
    // หอดูดาว: ปุ่มหน้าต่าง หน้าต่างชนขอบครึ่งจอ กรอบถ่ายภาพ แบบถ่ายทั้งหน้าต่าง
    win: rect(8, 10, 32, 32, 6, '#b99567') + rect(8, 7, 32, 30, 6, '#fff', edge('#b99567')) + [[15, 13], [25, 13], [15, 23], [25, 23]].map(([x, y]) =>
      rect(x, y, 8, 8, 1, INK)).join(''),
    halfr: rect(3, 7, 42, 32, 4, '#dfe8fb', edge()) + rect(24, 9, 19, 28, 2, '#ffd23f') + line('M9 23h22M25 16l7 7-7 7', 4, RED),
    halfl: rect(3, 7, 42, 32, 4, '#dfe8fb', edge()) + rect(5, 9, 19, 28, 2, '#ffd23f') + line('M39 23H17M23 16l-7 7 7 7', 4, RED),
    frame: rect(7, 10, 32, 26, 1, '#8fd3f5', edge('#2f7fe0')) + [[7, 10], [39, 10], [7, 36], [39, 36]].map(([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="#2f7fe0" stroke-width="2.4"/>`).join('') + line('M13 16l17 14M31 22v9h-9', 3.4, RED),
    wmode: rect(5, 8, 38, 32, 4, '#cfe0fa') + rect(12, 13, 24, 21, 2, '#fff', edge('#1d2433')) + line('M12 20h24', 3, '#1d2433'),
    pick: rect(4, 8, 40, 32, 4, '#ffd23f') + rect(8, 12, 32, 24, 2, '#fff', edge()) + rect(8, 12, 32, 7, 2, '#c9d8ee') + line('M25 24l9 9M25 31v-7h7', 3.4,
      RED),
    inks: dots, ok: rect(4, 8, 40, 32, 7, '#0f6cbd') + line('M15 24l7 7 12-14', 5, '#fff'),
    friend: '<circle cx="24" cy="24" r="19" fill="#ffd86a" stroke="#5b2338" stroke-width="2.4"/><path d="M17 20h.01M31 20h.01" stroke="#5b2338"'
      + ' stroke-width="6" stroke-linecap="round"/>' + line('M16 29q8 8 16 0', 3)
  };
  Art.stepPic = (p) => (typeof p === 'function' ? Art.stepPic(p()) : !p ? '' : p[0] === '<' ? p
    : p.startsWith('key:') ? S(key(p.slice(4)))
    : p.startsWith('ink:') ? S(`<circle cx="24" cy="24" r="17" fill="${p.slice(4)}" stroke="#3a3350" stroke-width="3"/>`) : STEP[p] ? S(STEP[p]) : I[p] || '');
})();
