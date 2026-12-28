// ร่างแก้ 3 จุดที่ผู้ใช้แจ้ง (28 ธ.ค. 2569) วางทับเกมที่ build แล้ว ยังไม่ใช่โค้ดของเกม: ฟอนต์ปุ่มไปต่อ หัวข้อทับกัน ปุ่มถามวับ
// Draft.fix = ชุดที่ใช้: done a|b, book a|b, ask a|b, font a
(function () {
  const G = window.Game, S = G.screens, H = S.html, T = G.text, old = { done: H.done, book: H.book, answer: H.answer }, D = (window.Draft = { fix: {} }),
    css = document.createElement('style'), near = (html, a, b) => { if (!a.test(html)) throw new Error('หาไม่เจอ ' + a); return html.replace(a, b); };
  document.head.append(css); G.save.write = () => 0;
  // ถามวับ: ชื่อคลาส n1 n2 ชนกับป้ายชื่อหน้าแรก คืนที่เดิมให้ทุกแบบ
  const base = '.amore.n1,.amore.n2{left:544px;background:none}.trio.n1,.trio.n2{background:none}';
  const can = T.play.s9z1.can; // ชื่อทักษะสั้นลงให้พอดีบรรทัด
  D.set = (f) => { D.fix = f; T.play.s9z1.can = f.book ? 'เปิดโปรแกรม พิมพ์ป้าย' : can; css.textContent = [f.ask && base,
    f.font && '.btn small,.spot small{font-family:inherit;font-weight:700}',
    f.done === 'a' && `.fin.one .big.nz{width:640px;min-height:168px;padding:12px 34px 12px 16px;justify-content:flex-start;gap:26px;text-align:left}
      .nz .pic canvas{display:block;width:164px;height:144px;border-radius:12px}.nz .tx{flex:1;display:grid;gap:4px;justify-items:start}.nz .tx em{font-style:normal;font-size:30px;line-height:1.3;color:#8f3f2a}
      .nz .tx b{display:flex;align-items:center;gap:14px;font-size:46px;line-height:1.35}.nz .tx i{width:52px;height:52px;border-radius:50%;font:700 32px/52px Kodchasan,sans-serif;text-align:center;color:#fff6e2;background:linear-gradient(#ff936a,#cf4038)}
      .fin.one:has(.nz) .big3 canvas{width:82px;height:82px}.fin.one:has(.nz) h2{margin-bottom:8px;font-size:42px}.fin.one:has(.nz){padding-top:16px}`,
    f.done === 'b' && '.fin.one .big.nz{width:640px;font-size:46px;gap:18px}',
    f.book === 'a' && '.book .hd2{display:flex;align-items:center;justify-content:space-between;gap:24px;height:58px;margin-top:-6px}.book .hd2 h2{margin:0;white-space:nowrap}.book .hd2 .train{position:static;white-space:nowrap}.book .hd2+.trio{margin-top:10px}',
    f.book === 'b' && `.book .hd2 h2{margin:-8px 0 0}.book .hd2 .train{position:static;height:44px;margin-bottom:6px;font-size:26px}.book .hd2 .train canvas,.book .hd2 .train svg{max-height:40px}
      .book:has(.hd2) .trio.n4 .way{height:164px}.book:has(.hd2) .trio.n4 .way .pic canvas{width:160px;height:139px}.book:has(.hd2) .trio.n4 .way{padding-left:182px}.book:has(.hd2) .trio.n4 .way .pic{width:160px}.book:has(.hd2) .trio.n4 .way b{font-size:24px}`,
    f.ask === 'b' && `.kin{position:absolute;left:544px;top:470px;width:522px;display:grid;gap:9px}.kin em{font-style:normal;font-size:26px;color:#ffe9a0;text-shadow:0 2px 3px rgba(20,4,44,.8)}
      .kin .btn{height:50px;min-height:0;justify-content:flex-start;padding:0 14px;font-size:27px;gap:14px}.kin .btn b{width:56px;height:40px;line-height:40px;border-radius:11px;background:#ffb93e;text-align:center;font-size:27px}`].filter(Boolean).join('\n'); };
  H.done = (a) => { const h = old.done(a), f = D.fix.done; if (!f || !h.includes('fin one')) return h; const n = a.z + 1, s = T.stages.find((e) => e.id === a.sid);
    return near(h, /<button class="btn go big"[\s\S]*?<\/button>/, `<button class="btn go big nz" data-go="play:${a.sid}:${n}:main">${f === 'a' ? `<span class="pic" data-way="${a.sid}z${n}:main"></span>
      <span class="tx"><em>${T.menu.zone}</em><b><i>${n}</i>${s.z[n - 1]}</b></span>` : `<span>ไปโซน ${n} ${s.z[n - 1]}</span>`}${S.icon('play', 44)}</button>`); };
  // ก: ชื่อโซนมีอยู่ที่แถบซ้ายแล้ว หัวข้อจึงเหลือคำเดียว  ข: สองบรรทัด
  H.book = (o) => { let h = old.book(o); const f = D.fix.book; if (!f) return h; const s = T.stages.find((e) => e.id === o.sid), d = G.stage.zone(o.sid, o.z);
    if (f === 'a') h = near(h, /<h2>[^<]*<\/h2>/, `<h2>${d.names ? T.sign.which[o.z - 1] : s.z[o.z - 1]}</h2>`);
    return near(h, /(<h2>[^<]*<\/h2>)(<div class="train">[\s\S]*?<\/span><\/div>)/, '<div class="hd2">$1$2</div>'); };
  H.answer = (no) => { const h = old.answer(no); if (D.fix.ask !== 'b' || !/amore n1/.test(h)) return h; const cat = T.askCats.find((c) => c[0] === String(no)[0])[3], kin = cat.filter((q) => q[0] !== +no).slice(-2);
    return near(h, /<div class="amore[\s\S]*$/, `<div class="kin"><em>คำถามใกล้กัน</em>${kin.map(([n, t]) => `<button class="btn" data-go="ask:${n}"><b>${n}</b>${t}</button>`).join('')}</div>`); };
})();
