// สร้างภาพร่างทั้งหมด: node drafts/class/shot.js <โฟลเดอร์ปลายทาง>
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), out = process.argv[2], ROOT = 'file://' + path.join(__dirname, '../..');
(async () => {
  const b = await chromium.launch(), mock = fs.readFileSync(path.join(__dirname, 'mock.js'), 'utf8'), pic = {}, uri = (x) => 'data:image/png;base64,' + x.toString('base64');
  const open = async (hash, wait) => { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 }); p.on('pageerror', (e) => console.log(hash, e.message));
    await p.goto(ROOT + '/index.html' + (hash || '')); await p.waitForSelector('html[data-ready]', { state: 'attached' }); await p.evaluate(mock); await p.waitForTimeout(wait || 2500); return p; };
  const snap = async (n, hash, fn, arg, wait) => { const p = await open(hash, wait); await p.evaluate(fn, arg); await p.waitForTimeout(3200); pic[n] = await p.screenshot(); fs.writeFileSync(`${out}/${n}.png`, pic[n]); await p.close(); };
  // ใบพิมพ์
  const g = await open('', 500), art = await g.evaluate(() => ({ pic: Array.from({ length: 9 }, (_, i) => window.Draft.pic(i + 1)), say: window.Draft.say, st: window.Game.text.stages.map((s) => [s.n, s.k]) })); await g.close();
  const pr = await b.newPage({ viewport: { width: 1130, height: 900 }, deviceScaleFactor: 1.5 }); await pr.goto(ROOT + '/drafts/class/print.html');
  await pr.evaluate(({ art }) => {
    const log = (a, n) => `<div class="h log"><h2>${a === 1 ? 'บันทึกของฉัน' : '&nbsp;'}</h2><table><tr><th>คาบ</th><th>วันที่</th><th>ด่าน</th><th>ดาว</th><th>พิมพ์แม่น<br>%</th><th>ปุ่มที่ควรฝึก</th><th>วันนี้ชอบ</th></tr>
      ${Array.from({ length: n }, (_, i) => `<tr><td>${a + i}</td><td style="width:19mm"></td><td style="width:13mm"></td><td style="width:13mm"></td><td style="width:18mm"></td><td style="width:26mm"></td><td></td></tr>`).join('')}</table></div>`;
    document.getElementById('out').innerHTML = `<div class="a4 p" id="cards"><div class="cards">${art.pic.map((p, i) => `<div class="c"><h3><i>${i + 1}</i>${art.st[i][0]}</h3>${p}<b>${art.say[i].replace('|', '<br>')}</b><small>ครูดูแล้ว</small></div>`).join('')}</div></div>
      <div class="a4 l" id="outside"><div class="h"><h1 style="font-size:7mm">ภารกิจกับคอมจริง</h1>ทำได้แล้ว ให้ครูเซ็นหรือปั๊มในวงกลม<div class="st">${art.st.map((s, i) => `<div><b>${i + 1}. ${s[0]}</b>${s[1]}</div>`).join('')}</div>
        <h1 style="font-size:6mm;margin-top:6mm">พิมพ์ 1 นาที</h1><table><tr><th></th><th>ครั้งแรก</th><th>กลางเทอม</th><th>ท้ายเทอม</th></tr><tr><th>แม่นกี่ %</th><td style="height:12mm"></td><td></td><td></td></tr><tr><th>กี่ตัวต่อนาที</th><td style="height:12mm"></td><td></td><td></td></tr></table></div>
        <div class="h cover"><h1>สมุดหิ่งห้อย</h1><h2>หิ่งห้อยปลุกเมืองคอม</h2><div class="draw">วาดหิ่งห้อยของฉันตรงนี้</div><div class="line">ชื่อเล่น</div><div class="line">ชั้น</div></div></div>
      <div class="a4 l" id="inside">${log(1, 8)}${log(9, 8)}</div>`; }, { art }); await pr.evaluate(() => document.fonts.ready); await pr.waitForTimeout(400);
  for (const n of ['cards', 'outside', 'inside']) { pic[n] = await pr.locator('#' + n).screenshot(); fs.writeFileSync(`${out}/${n}.png`, pic[n]); } await pr.close();
  const jobs = [['set', '', () => window.Draft.set()], ['play', '#s1z3', () => { const s = document.querySelector('#ui .scr'); s.insertAdjacentHTML('beforeend', window.Draft.lamp(0.62)); }, null, 5500],
    ['invite', '#map', () => window.Draft.page('invite')], ['mission', '#map', () => window.Draft.page('mission', 1)], ['map', '', () => window.Draft.map()], ['checked', '#map', () => window.Draft.page('checked')],
    ['sum', '', () => window.Draft.sum()], ['teach', '', (a) => window.Draft.page('teach', a), [uri(pic.cards), uri(pic.outside), null]],
    ...[['s1z3', 0], ['s2z1', 1], ['s3z2', 2], ['s4z1', 3]].map(([z, k]) => ['check' + k, '#' + z, (n) => window.Draft.check(n), k, 5500])];
  const ps = await open('', 500); await ps.evaluate(() => { window.Game.app.go('map'); }); await ps.waitForTimeout(2500); await ps.evaluate(() => window.Game.app.go('ask')); await ps.evaluate(() => window.Game.app.go('poster')); await ps.waitForTimeout(1200);
  jobs.find((j) => j[0] === 'teach')[3][2] = uri(await ps.locator('.askpaper').screenshot()); await ps.close();
  for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map((j) => snap(...j)));
  // แผ่นรวม
  const sheet = async (name, w, body) => { const p = await b.newPage({ viewport: { width: w, height: 400 }, deviceScaleFactor: 1 }); await p.goto(ROOT + '/drafts/class/print.html');
    await p.setContent(`<link rel="stylesheet" href="${ROOT}/lib/fonts.css"><style>body{margin:0;padding:28px;background:#1d1340;color:#fff3da;font:500 25px/1.5 'Noto Sans Thai Looped'}h1{font:700 38px/1.4 Kodchasan;margin:0 0 18px;color:#ffcf7a}
      .g{display:grid;gap:24px}figure{margin:0}img{width:100%;display:block;border-radius:10px}figcaption{padding:8px 2px 0}b{color:#ffcf4a}.lm{display:flex;gap:26px;align-items:end}.lm div{text-align:center}.lm svg{width:120px;height:148px;display:block}</style>${body}`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500); await p.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 86, fullPage: true }); await p.close(); };
  const f = (n, t) => `<figure><img src="${uri(pic[n])}"><figcaption>${t}</figcaption></figure>`, lm = await open('', 300);
  const lamps = await lm.evaluate(() => ['jar', 'paper'].map((k) => [1, 0.62, 0.35, 0.12].map((v) => window.Draft[k](v)))); await lm.close();
  const strip = (a, t) => `<div><h1 style="font-size:30px">${t}</h1><div class="lm">${a.map((s, i) => `<div>${s}${['เริ่มคาบ', 'กลางคาบ', 'เหลือน้อย', '7 นาทีท้าย'][i]}</div>`).join('')}</div></div>`;
  await sheet('1-time', 1960, `<h1>1. โคมบอกเวลา</h1><div class="g" style="grid-template-columns:1fr 1fr">${f('set', '<b>ตั้งค่า</b> ครูเลือก 30 / 40 / 50 หรือไม่ตั้ง')}${f('play', '<b>ในโซน</b> โคมอยู่ข้างปุ่มเสียง ไม่มีตัวเลข')}
    ${strip(lamps[0], 'แบบ ก: โหลแสง แสงลดระดับลง')}${strip(lamps[1], 'แบบ ข: โคมมีหน้า ค่อย ๆ ง่วง')}${f('invite', '<b>เหลือ 7 นาที</b> ขึ้นตอนจบโซน ไม่ตัดกลางคัน กดเล่นต่อได้')}${f('mission', '<b>บัตรภารกิจบนจอ</b> ขึ้นข้อของด่านที่เพิ่งเล่น')}</div>`);
  await sheet('2-check', 1960, `<h1>2. เช็กฝีมือ และใบสรุป</h1><div class="g" style="grid-template-columns:1fr 1fr">${f('map', '<b>แผนที่</b> ปุ่มเช็กฝีมือในช่องว่าง และปุ่มใบสรุป')}${f('checked', '<b>ผลเช็ก</b> ชี้ด่านที่ควรเริ่ม เลือกเองก็ได้')}</div>
    <div class="g" style="grid-template-columns:repeat(4,1fr);margin:24px 0">${[0, 1, 2, 3].map((k) => f('check' + k, ['1 คลิก', '2 เคาะสองที', '3 ลาก', '4 พิมพ์'][k])).join('')}</div>
    <div class="g" style="grid-template-columns:1fr 1fr">${f('sum', '<b>ใบสรุป</b> เพิ่มบัตรภารกิจที่ครูดูแล้ว')}${f('teach', '<b>ใบพิมพ์สำหรับครู</b> เข้าจากหน้าตั้งค่า')}</div>`);
  await sheet('3-print', 1960, `<h1>3. ใบพิมพ์</h1><div class="g" style="grid-template-columns:.72fr 1fr">${f('cards', '<b>บัตรภารกิจ</b> A4 แผ่นเดียว ตัดได้ 9 ใบ')}<div class="g">${f('outside', '<b>สมุดหิ่งห้อย</b> ด้านนอก (ปกหลัง | ปกหน้า)')}${f('inside', '<b>สมุดหิ่งห้อย</b> ด้านใน 16 คาบ')}</div></div>`);
  await b.close();
})();
