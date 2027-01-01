// รูปย่อของไฟล์และแฟ้มในจอจริงด่าน 2-3 เด็กที่ยังอ่านไม่ออกหาเจอจากรูป  Windows 11 ก็โชว์รูปย่อแบบนี้
// Art.deskPic(ไอคอน, ชื่อ) = รูปของชื่อนั้นถ้ามี ไม่มีก็ไอคอนเดิม  ชื่อเป็นคำเดียวกับใน js/text.js (desk.job desk.fruit)
(function () {
  const Art = window.Art, I = Art.deskIcons, S = Art.deskSvg, BR = '#8a5430', INK = '#5b2338';
  const line = (d, w, c) => `<path d="${d}" fill="none" stroke="${c || INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, fill = (d,
    c) => `<path d="${d}" fill="${c}"/>`;
  // วาดในกรอบ 8-40 x 11-37
  const PIC = {
    บ้าน: fill('M14 24h20v12H14z', '#ffe2a8') + fill('M10 25l14-12 14 12z', '#e2603a') + fill('M21 28h6v8h-6z', BR),
    ประตู: fill('M17 36V18a7 5 0 0 1 14 0v18z', '#2f9a94') + '<circle cx="27.5" cy="27" r="1.6" fill="#ffcf4a"/>',
    ลิฟต์: fill('M15 13h18v23H15z', '#9fb0cf') + line('M24 14v21', 1.6, '#5b6a8c') + line('M19.5 27v-6m-2 2l2-2 2 2M28.5 21v6m-2-2l2 2 2-2', 1.8, '#fff'),
    ค้อน: line('M17 34l11-12', 4, BR) + fill('M22 14l12 11-4 4-12-11z', '#7d8aa5'),
    หลังคา: fill('M9 31l15-15 15 15z', '#e2603a') + line('M17 27h14M20.5 22.500h7', 1.6, '#ffb69a') + fill('M30 15h4v8h-4z', BR),
    หน้าต่าง: '<rect x="14" y="14" width="20" height="20" rx="2" fill="#bfe6ff" stroke="#8a5430" stroke-width="3"/>' + line('M24 14v20M14 24h20', 2.4, BR),
    บันได: line('M17 35l3-22M31 35l-3-22', 2.8, BR) + line('M19.500 17h9M19 22h10M18.500 27h11M18 32h12', 2.2, BR),
    โคมไฟ: fill('M19 13h10l5 11H14z', '#ffcf4a') + line('M24 24v9M18 35h12', 2.6, INK),
    รั้ว: fill('M12 36V19l3-4 3 4v17zM21 36V19l3-4 3 4v17zM30 36V19l3-4 3 4v17z',
      '#fff') + line('M12 36V19l3-4 3 4v17M21 36V19l3-4 3 4v17M30 36V19l3-4 3 4v17M10 24h28M10 31h28', 1.6, BR),
    สะพาน: fill('M8 31h32v6H8z', '#7cc4f0') + line('M9 29q15-17 30 0', 3.6, BR) + line('M17 23v10M24 21v12M31 23v10', 2.2, BR),
    เก้าอี้: line('M18 13v22M18 25h12v10', 3.4, BR) + line('M18 16h0M18 25h12', 4.4, '#e2603a'),
    โต๊ะ: line('M14 23v12M34 23v12', 3, BR) + line('M11 21h26', 4.6, '#c98a50')
  };
  Object.keys(PIC).forEach((k) => { I['photo-' + k] = S('<rect x="4" y="7" width="40" height="34" rx="4" fill="#fff" stroke="#8d97ab" stroke-width="2"/>'
    + '<rect x="8" y="11" width="32" height="26" fill="#eaf6ff"/>' + PIC[k]); });
  // แฟ้มที่มีรูปโผล่ วาดในกรอบ 9-39 x 4-26
  const IN = {
    งานช่าง: line('M14 24l11-12', 4, BR) + fill('M20 4l13 11-5 5L15 9z', '#7d8aa5'),
    บ้านตุ่น: '<circle cx="24" cy="17" r="9" fill="#9a6a50"/>' + fill('M14 13a10 8 0 0 1 20 0z',
      '#ffcf4a') + '<circle cx="20.500" cy="17" r="1.500"/>'
      + '<circle cx="27.500" cy="17" r="1.500"/><ellipse cx="24" cy="20.500" rx="2.600" ry="1.900" fill="#ff9aa8"/>',
    ของซ่อม: '<circle cx="24" cy="15" r="7" fill="none" stroke="#5f7fb5" stroke-width="5"/>' 
      + line('M24 5v2M24 23v2M14 15h2M32 15h2M17 8l1.500 1.500M31 8l-1.500 1.500M17 22l1.500-1.500M31 22l-1.500-1.500', 3.6, '#5f7fb5'),
    สวน: fill('M22 16h4v10h-4z',
      BR) + '<circle cx="24" cy="12" r="8" fill="#3fa85c"/><circle cx="18" cy="15" r="5" fill="#3fa85c"/><circle cx="30" cy="15" r="5" fill="#3fa85c"/>',
    ตลาด: fill('M13 13h22v12H13z',
      '#ffe2b4') + fill('M11 5h26v6a3.250 3.250 0 0 1-6.500 0 3.250 3.250 0 0 1-6.500 0 3.250 3.250 0 0 1-6.500 0 3.250 3.250 0 0 1-6.500 0z',
        '#e2603a') + fill('M17.500 5H24v6a3.250 3.250 0 0 1-6.500 0zM30.500 5H37v6a3.250 3.250 0 0 1-6.500 0z', '#fff6e2'),
    ของฝาก: fill('M13 11h22v15H13z', '#e8596a') + fill('M22 11h4v15h-4zM13 15h22v3H13z', '#ffe07a') + line('M24 11q-7-1-6-5 3-2 6 5 3-7 6-5 1 4-6 5', 2.2,
      '#f0a92e')
  };
  Object.keys(IN).forEach((k) => { I['folder-' + k] = S(fill('M4 12a4 4 0 0 1 4-4h10l5 6h17a4 4 0 0 1 4 4v10H4z',
    '#d98a1f') + '<rect x="8" y="2" width="32" height="28" rx="2" fill="#fff" stroke="#c9b48a"/>'
    + IN[k] + fill('M4 25h40v13a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z', '#ffc83d')); });
  Art.deskPic = (art, name) => I[`${art}-${String(name || '').replace(/ \(2\)$/, '')}`] || I[art];
})();
