// ร่างงานพร้อมแชร์ (S23) วางทับเกมที่ build แล้ว ยังไม่ใช่โค้ดของเกม  Draft.phone(แบบ) Draft.grown(จอเล็กไหม) Draft.back()
(function () {
  const G = window.Game, S = G.screens, K = G.skills, D = (window.Draft = {}), css = document.createElement('style'); document.head.append(css);
  const WHAT = [['m:left', 'เมาส์'], ['keys', 'แป้นพิมพ์'], ['folder', 'ไฟล์'], ['web', 'อินเทอร์เน็ต']],
    HOW = ['เปิดบนคอมด้วย Chrome หรือ Edge', 'กด เล่นเลย เริ่มที่ด่าน 1', 'โซนละ 5-6 นาที หยุดเมื่อไรก็ได้'],
    KNOW = ['ฟรี ไม่มีโฆษณา ไม่ต้องสมัคร', 'ไม่ถามชื่อจริง ไม่ส่งข้อมูลเด็กออกจากเครื่อง', 'เปิดเสียงได้ที่ปุ่มลำโพงมุมขวาบน'];
  const what = () => `<div class="wh">${WHAT.map(([k, t]) => `<span>${K.html(k, 54)}<b>${t}</b></span>`).join('')}</div>`,
    how = () => `<ol>${HOW.map((t, i) => `<li><i>${i + 1}</i>${t}</li>`).join('')}</ol>`, know = () => `<ul>${KNOW.map((t) => `<li><i>✓</i>${t}</li>`).join('')}</ul>`;
  const page = (html, c) => { document.querySelectorAll('.pg').forEach((e) => e.remove()); const p = document.createElement('div'); p.className = 'pg stage ' + c; p.innerHTML = html; p.style.setProperty('--grain', getComputedStyle(document.getElementById('game')).getPropertyValue('--grain') || 'none'); document.body.append(p);
    const t = document.querySelector('.title canvas'); if (t) p.querySelectorAll('.tt').forEach((e) => { const v = document.createElement('canvas'); v.width = t.width; v.height = t.height; v.getContext('2d').drawImage(t, 0, 0); e.append(v); });
    K.paint(p); };
  const pair = '<div class="two2"><span data-cast="wib:happy:150"></span><span data-cast="wab:happy:150"></span></div>';
  D.phone = (k) => page(k === 'b' ? '<div class="strip card"><b>เกมนี้ต้องใช้เมาส์กับแป้นพิมพ์ เปิดบนคอมดีกว่านะ</b><button class="btn go">ส่งลิงก์</button><button class="btn">✕</button></div>'
    : `<div class="tt"></div>${pair}<div class="card slip"><h2>เกมนี้เล่นบนคอม</h2><p>ใช้เมาส์กับแป้นพิมพ์ เปิดบนคอมนะ</p>
      <button class="btn go">ส่งลิงก์ไปเปิดบนคอม</button><button class="btn">สำหรับครูและผู้ปกครอง</button></div><a>ต่อเมาส์กับแป้นแล้ว เล่นเลย</a>`, k === 'b' ? 'ban' : 'ph');
  D.grown = () => page(`<div class="card slip gr"><h2>สำหรับครูและผู้ปกครอง</h2><p>เกมฝึกใช้คอม<br>สำหรับเด็กประถมที่เพิ่งเริ่ม</p>${what()}<h3>เริ่มยังไง</h3>${how()}<h3>ควรรู้</h3>${know()}
    <button class="btn go">ส่งลิงก์ไปเปิดบนคอม</button><button class="btn">กลับ</button></div>`, 'ph gp');
  // ในเกมบนคอม: หน้าใบพิมพ์เดิมกลายเป็นหน้าสำหรับผู้ใหญ่
  D.desk = () => { const u = document.getElementById('ui'), t = u.querySelector('.teach'), g = u.querySelector('.goal'); g.textContent = 'สำหรับครูและผู้ปกครอง'; t.classList.add('mini');
    const d = document.createElement('div'); d.className = 'card gd'; d.innerHTML = `<div><h3>ได้ฝึกอะไร</h3>${what()}</div><div><h3>เริ่มยังไง</h3><ol>${['กด เล่นเลย เริ่มที่ด่าน 1', 'โซนละ 5-6 นาที', 'หยุดเมื่อไรก็ได้'].map((t, i) => `<li><i>${i + 1}</i>${t}</li>`).join('')}</ol></div><div><h3>ควรรู้</h3><ul>${['ฟรี ไม่มีโฆษณา ไม่ต้องสมัคร', 'ไม่ถามชื่อจริง ไม่ส่งข้อมูลออก', 'เปิดเสียงที่ปุ่มลำโพงขวาบน'].map((t) => `<li><i>✓</i>${t}</li>`).join('')}</ul></div>`; t.before(d); K.paint(d); };
  D.back = () => { const u = document.getElementById('ui'); u.innerHTML = ''; const d = document.createElement('div'); d.className = 'bk'; d.innerHTML = `<div class="card bkc"><h2>ใครเล่นอยู่นะ</h2><div class="bks"><button class="btn go">
    <span data-cast="wib:happy:150"></span><b>คนเดิม เล่นต่อ</b><em><i data-star="1"></i>12 ดวง</em></button><button class="btn"><span class="q">?</span><b>คนใหม่มาเล่น</b><em>เริ่มใหม่ตั้งแต่ต้น</em></button></div></div>`;
    u.append(d); K.paint(d); d.querySelectorAll('[data-star]').forEach((e) => { e.textContent = '★'; e.style.cssText = 'font-style:normal;color:#e8930c;font-size:32px'; }); };
  css.textContent = `.pg{position:fixed;inset:0;width:auto!important;max-width:none!important;z-index:99;aspect-ratio:auto;font:700 18px/1.5 Kodchasan,'Noto Sans Thai Looped',sans-serif;color:var(--plum);box-sizing:border-box}.pg *{box-sizing:border-box;cursor:auto}
  .pg.ph{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;overflow:auto;background:radial-gradient(90% 50% at 50% 34%,#7a4d9c,#2b1d5e 60%,#1d1340)}
  .pg .tt{width:100%;max-width:460px}.pg .tt canvas{width:100%;height:auto;display:block}.two2{display:flex;justify-content:center;gap:6px;margin:0 0 -8px}.two2 span{width:150px;height:150px;overflow:visible;display:grid;place-items:center}.two2 canvas{width:172px;height:auto;flex:none}
  @media (max-height:500px){.pg.ph{display:grid;grid-template-columns:auto 390px;align-content:center;justify-content:center;gap:0 26px}.pg .tt{max-width:330px}.pg .slip{grid-column:2;grid-row:1/4;padding:14px 20px;gap:10px}.pg .two2 span{width:130px;height:130px}.pg .two2 canvas{width:140px}.slip .btn{min-height:52px}}
  .slip{width:100%;max-width:440px;padding:20px;display:grid;gap:14px;text-align:center}.slip h2{margin:0;font-size:min(29px,7vw);line-height:1.35}.slip p{margin:-8px 0 0;font-size:19px}.slip .btn{min-height:62px;padding:6px 12px;font-size:21px}
  .pg a{padding:10px;color:#ffe7a6;font-size:18px;text-decoration:underline}.pg.gp{justify-content:flex-start}
  .gr h3,.gd h3{margin:4px 0 -4px;font-size:21px;color:#b0452a;text-align:left}.wh{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}.wh span{display:grid;justify-items:center;font-size:15px}.wh canvas{display:block}
  .pg ol,.pg ul,.gd ol,.gd ul{margin:0;padding:0;list-style:none;display:grid;gap:8px;text-align:left;font-size:18px}.pg li,.gd li{display:flex;gap:10px;align-items:flex-start;line-height:1.45}
  .pg li i,.gd li i{flex:none;width:28px;height:28px;border-radius:50%;font:700 17px/28px Kodchasan;text-align:center;color:#fff6e2;background:linear-gradient(#ff936a,#cf4038)}.pg ul i,.gd ul i{background:linear-gradient(#5cc47c,#2c8a4a)}
  .pg.ban{inset:auto 8px 8px;background:none;overflow:visible}.strip{display:flex;align-items:center;gap:10px;padding:8px 14px;font-size:17px}.strip b{flex:1;line-height:1.35}.strip .btn{min-height:48px;padding:4px 14px;font-size:18px}
  .gd{position:absolute;left:92px;top:104px;width:1096px;height:236px;padding:14px 26px;display:grid;grid-template-columns:290px 1fr 1.25fr;gap:24px}.gd h3{margin:0 0 8px;font-size:27px}.gd .wh{grid-template-columns:1fr 1fr;gap:4px}
  .gd .wh span{font-size:24px;line-height:1.25}.gd li{font-size:24px;line-height:1.35}.gd li i{width:36px;height:36px;font-size:22px;line-height:36px}
  .teach.mini{left:92px!important;top:372px!important;width:1096px!important;translate:0 0!important;display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:22px!important}
  .teach.mini .btn{display:grid!important;grid-template-columns:104px 1fr;grid-template-rows:1fr auto auto 1fr;column-gap:14px;height:212px!important;padding:12px 14px!important;text-align:left;justify-items:start;align-items:center;width:auto!important}
  .teach.mini .thumb{grid-row:1/5;height:180px!important;width:104px;overflow:hidden}.teach.mini .thumb>*{zoom:.4}.teach.mini b{grid-column:2;grid-row:2;font-size:27px;line-height:1.3}.teach.mini small{grid-column:2;grid-row:3;font-size:24px!important;line-height:1.35!important;white-space:normal}
  .bk{position:absolute;inset:0;z-index:5;background:none}.bkc{position:absolute;left:290px;top:150px;width:700px;padding:22px 34px 34px;text-align:center}.bkc h2{margin:0 0 16px;font-size:42px}.bks{display:grid;grid-template-columns:1fr 1fr;gap:26px}
  .bks .btn{display:grid;justify-items:center;gap:4px;height:300px;padding:14px}.bks b{font-size:32px}.bks em{display:flex;align-items:center;gap:6px;font-style:normal;font-size:25px;color:#8f3f2a}.bks em canvas{width:36px;height:36px}
  .bks .q{width:120px;height:120px;margin:14px;border-radius:50%;background:#f0d2a4;font-size:76px;line-height:120px;color:#a8683c}.bks span canvas{max-height:180px;width:auto}
  @media (max-height:500px){.pg.ph .two2{margin:0}.pg.ph .two2{zoom:.66}.pg.ph .two2 span{width:190px;height:230px}.pg.ph a{padding:4px;text-align:center}}`;
})();
