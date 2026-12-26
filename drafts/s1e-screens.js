// หน้าจอทั้งหมดของต้นแบบ สร้างเป็น HTML ทับบนฉาก ปุ่มเป็น <button> จริง ใช้ Tab และ Enter ได้
(function () {
  const U = window.Art.paperUI, S = (window.Screens = {});
  S.STAGES = [
    { n: 'สวนมืด', k: 'คลิก', z: ['ขยับเมาส์ ปลุกดอกไม้', 'หยุดนิ่ง ฟักไข่', 'คลิกปลุกโคม', 'คลิกบนจอคอมจริง'] },
    { n: 'บ้านช่างเคาะ', k: 'ดับเบิลคลิก', z: ['เคาะประตูสองที', 'หมุนล้อขึ้นลิฟต์', 'คลิกขวาหาเครื่องมือ', 'ลองบนจอคอมจริง'] },
    { n: 'สวนผลไม้', k: 'ลาก', z: ['คลิกหยิบ คลิกวาง', 'ลากผลไม้ลงตะกร้า', 'ลากรถเข็นตามทาง', 'ลากไฟล์บนจอคอมจริง'] },
    { n: 'ป่าตัวอักษร', k: 'พิมพ์', z: ['สวนแป้นเหย้า', 'เปลี่ยนไทย อังกฤษ', 'หอ Caps Lock', 'ถ้ำ Numpad', 'สะพานคำไทย'] },
    { n: 'หอหน้าต่าง', k: 'หน้าต่าง', z: ['เปิดและปิดห้อง', 'ย้าย ย่อ ขยาย', 'หาเพื่อนที่ซ่อน', 'ลองบนจอคอมจริง'] },
    { n: 'โรงเก็บของ', k: 'ไฟล์', z: ['ตั้งชื่อแล้วบันทึก', 'พายุไฟดับ', 'จัดกล่องเข้าชั้น', 'คัดลอก วาง ย้อนกลับ'] },
    { n: 'ท่าเรือเน็ต', k: 'อินเทอร์เน็ต', z: ['รหัสลับขึ้นเรือ', 'ค้นหาเกาะ', 'เปิดหลายแท็บ', 'ป้ายหลอก ไม่คลิก'] },
    { n: 'วันเมืองตื่น', k: 'รวมทุกอย่าง', z: ['ใช้ทุกอย่างที่ฝึกมา'] }
  ];
  const SET = [
    ['เวลาเรียน', 'time', ['30 นาที', '40 นาที', '50 นาที']], ['คำสั่งในเกม', 'read', ['ภาพนำ', 'อ่านเอง']], ['เสียง', 'sound', ['เปิด', 'ปิด']],
      ['ปุ่มเปลี่ยนภาษา', 'lang', ['ตัวหนอน', 'Win + Space']]
  ];
  const btn = (go, label, icon, cls) => `<button class="btn ${cls || ''}"
    data-go="${go}">${icon ? `<span data-icon="${icon}" data-px="38"></span>` : ''}${label}</button>`;
  const sq = (go, icon, label, cls) => `<button class="btn nav sq ${cls}" data-go="${go}" aria-label="${label}" title="${label}"><span
    data-icon="${icon}" data-px="42" data-c="#f4fffb"></span></button>`;
  const HTML = {
    home: () => `<h1 class="title" aria-label="หิ่งห้อยปลุกเมืองคอม"></h1><div class="card en" lang="en">Firefly: Wake Up PC Town</div>
      <button class="pick" data-go="map:1" data-who="1" style="left:178px"><span class="btn go">คนเดียว</span></button><button class="pick"
        data-go="map:2" data-who="2" style="left:730px"><span class="btn go">สองคน</span></button>
      <div class="foot">${btn('soon', 'ลานซ้อม', 'keys')}${btn('map:0', 'เลือกด่าน', 'map')}${btn('set', 'ตั้งค่า', 'gear')}</div>`,
    map: () => `${sq('home', 'home', 'กลับหน้าแรก', 'tl')}<div class="hang card goal">เลือกด่าน</div><div
      class="wall">${S.STAGES.map((s, i) => `<button class="btn poster${i ? '' : ' go'}" data-go="book:${i}" style="animation-delay:${i * 40}ms">
      <span data-poster="${i}"></span><i>${i + 1}</i><em>${s.k}</em><b>${s.n}</b></button>`).join('')}</div>`,
    book: (i) => { const s = S.STAGES[i]; return `${sq('map', 'map', 'กลับไปเลือกด่าน', 'tl')}<div class="hang card book"><div><span data-poster="${i}"
      data-big="1"></span><h2>${+i + 1}. ${s.n}</h2><p>ฝึก: ${s.k}</p></div>
      <div
        class="zones n${s.z.length}">${s.z.map((z, k) => { const on = +i === 0 && k === 2; return btn(on ? 'play' : 'soon', `<span>${k + 1}</span>${z}`,
          '', on ? 'go' : ''); }).join('')}</div></div>`; },
    play: () => `${sq('pause', 'pause', 'พัก', 'tl')}<div class="hang card goal"><span class="say">ปลุกโคมให้ครบ</span><span
      class="lamps"></span></div>${sq('mute', S.opt.sound ? 'mute' : 'sound', 'เปิดหรือปิดเสียง', 'tr')}`,
    pause: () => `<div class="hang card panel"><h2>พักก่อน</h2><div
      class="rows">${btn('resume', 'เล่นต่อ', 'play', 'go')}${btn('play', 'เริ่มใหม่', 'again')}${btn('book:0', 'เลือกโซน', 'map')}</div></div>`,
    done: () => `<div class="hang card panel" style="top:104px"><div class="stars" role="img"
      aria-label="ได้ 3 ดาว"></div><h2>ปลุกครบแล้ว!</h2><p>ทำเป็นแล้ว: ชี้และคลิก</p><div class="row">${btn('play', 'เล่นอีกครั้ง',
        'again')}${btn('book:0', 'ไปต่อ', 'play', 'go')}</div></div>`,
    set: () => `${sq('home', 'home', 'กลับหน้าแรก', 'tl')}<div class="hang card panel"><h2>ตั้งค่า (สำหรับครู)</h2><div
      class="set">${SET.map(([t, k, v]) => `<span>${t}</span><span class="seg" role="group"
        aria-label="${t}">${v.map((x, i) => `<button class="btn" data-go="opt:${k}:${i}"
      aria-pressed="${S.opt[k] === i}">${x}</button>`).join('')}</span>`).join('')}</div></div>`
  };
  S.opt = { time: 1, read: 0, sound: 0, lang: 0 };
  const posters = {};
  S.show = (ui, name, arg) => {
    ui.innerHTML = `<section class="scr" data-name="${name}">${HTML[name](arg)}</section>`;
    ui.querySelectorAll('[data-icon]').forEach((e) => { const px = +e.dataset.px, v = U.icon(e.dataset.icon, px, e.dataset.c);
      v.style.width = v.style.height = px + 'px'; e.append(v); });
    ui.querySelectorAll('[data-poster]').forEach((e) => {
      const i = +e.dataset.poster, big = !!e.dataset.big, k = i + (big ? 'b' : ''), src = posters[k] || (posters[k] = big ? U.poster(i, 440,
        330) : U.poster(i, 250, 150)), v = document.createElement('canvas');
      v.width = src.width; v.height = src.height; v.getContext('2d').drawImage(src, 0, 0); if (big) v.className = 'big'; e.append(v);
    });
    const t = ui.querySelector('.title'); if (t) t.append(S.title || (S.title = U.title([['หิ่งห้อย', ['#fff6c0', '#ffc23e']], ['ปลุก', ['#ffd2b8',
      '#f2705a']], ['เมืองคอม', ['#dcfff4', '#5fd0c4']]], 104, 1280, 226)));
    const st = ui.querySelector('.stars'); if (st) for (let i = 0; i < 3; i++) st.append(U.star(true, 92));
  };
})();
