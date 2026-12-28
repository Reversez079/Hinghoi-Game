// รวมภาพร่างเป็นแผ่น: node drafts/ux/sheet.js <โฟลเดอร์ภาพจาก shot.js>
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), dir = process.argv[2], ROOT = 'file://' + path.join(__dirname, '../..');
(async () => { const b = await chromium.launch(), uri = (x) => 'data:image/png;base64,' + x.toString('base64'), pic = (n) => uri(fs.readFileSync(`${dir}/${n}.png`));
  // ตุ่นก่อนและหลังแก้ ภาพจังหวะที่ขยายสุด
  const m = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 }), two = []; await m.goto(ROOT + '/index.html#s2z2'); await m.waitForSelector('html[data-ready]', { state: 'attached' });
  await m.evaluate(fs.readFileSync(path.join(__dirname, 'mock.js'), 'utf8')); await m.waitForFunction(() => window.Game.stage.now && window.Game.stage.now.targets[0].show >= 1); await m.waitForTimeout(6000);
  for (const k of ['old', 'mole']) { await m.evaluate((n) => { window.Draft[n](); window.Game.hint.draw = () => 0; }, k); await m.waitForTimeout(200); await m.waitForFunction(() => Math.sin(window.Game.stage.now.t * 9) > 0.6);
    two.push(uri(await m.screenshot({ clip: await m.evaluate(() => { const t = window.Game.stage.now.targets[0]; return { x: t.x - 100, y: t.y - 80, width: 200, height: 150 }; }) }))); }
  await m.close(); const f = (n, t) => `<figure><img src="${n.startsWith('data') ? n : pic(n)}"><figcaption>${t}</figcaption></figure>`;
  const out = async (name, cols, title, body, foot) => { const p = await b.newPage({ viewport: { width: 1800, height: 400 } }); await p.goto(ROOT + '/drafts/class/print.html');
    await p.setContent(`<link rel="stylesheet" href="${ROOT}/lib/fonts.css"><style>body{margin:0;padding:30px;background:#1d1340;color:#fff3da;font:500 27px/1.5 'Noto Sans Thai Looped'}h1{font:700 42px/1.4 Kodchasan;margin:0 0 18px;color:#ffe07a}
      .g{display:grid;gap:26px;grid-template-columns:repeat(${cols},1fr)}figure{margin:0}img{width:100%;display:block;border-radius:10px}figcaption{padding:8px 2px 0}b{color:#ffcf4a}</style><h1>${title}</h1><div class="g">${body.join('')}</div>${foot ? `<p>${foot}</p>` : ''}`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); await p.screenshot({ path: path.join(__dirname, name + '.jpg'), type: 'jpeg', quality: 85, fullPage: true }); await p.close(); };
  await Promise.all([
    out('1-home', 2, '1. หน้าแรก เลือก 1 แบบ', [f('homeA', '<b>แบบ ก แก้น้อย</b> หน้าเดิม เพิ่มปุ่มเสียง และบอกว่าเกมนี้ฝึกอะไร'), f('homeB', '<b>แบบ ข ปุ่มเล่นใหญ่ปุ่มเดียว (แนะนำ)</b> กดแล้วไปด่านที่ควรเล่นต่อทันที บอกว่าฝึกอะไร'),
      f('homeC', '<b>แบบ ค เลือกจากเรื่องที่อยากฝึก</b> 4 ประตู เมาส์ พิมพ์ โปรแกรม อินเทอร์เน็ต')]),
    out('2-map', 2, '2. หน้าเลือกด่าน เลือก 1 แบบ', [f('mapA', '<b>แบบ ก การ์ดใหญ่ 9 ใบ</b> ชื่อด่าน ฝึกอะไร และภาพทักษะ อยู่ในการ์ดใบเดียว'), f('mapB', '<b>แบบ ข ถนนในเมือง</b> บ้านที่เล่นจบไฟติด วิบยืนบ้านถัดไป คลิกบ้านแล้วข้างล่างบอกว่าฝึกอะไร'),
      f('mapC', '<b>แบบ ค แบ่งหมวด (แนะนำ)</b> เห็นทันทีว่าด่านไหนฝึกเมาส์ พิมพ์ หรือไฟล์ มีป้ายต่อไปบอกทาง')]),
    out('7-map-c', 2, '7. หน้าเลือกด่านแบบ ค ให้ไปรษณีย์ หอดูดาว ถามวับ เด่นขึ้น เลือก 1 แบบ', [f('mapC1', '<b>แบบ ค1 แถวใหญ่ด้านล่าง</b> การ์ดใหญ่ 3 ใบ ลานซ้อมย้ายไปอยู่หมวดแป้นพิมพ์'), f('mapC2', '<b>แบบ ค2 เสาขวา (แนะนำ)</b> 3 ที่อยู่ด้านขวา สูงเท่าหมวดด่าน เห็นพร้อมกันทั้งจอ'),
      f('mapC3', '<b>แบบ ค3 ของตั้งหน้าเวที</b> ตู้ไปรษณีย์ กล้องดูดาว และวับ ยืนอยู่จริง คลิกที่ตัวของได้'), f('homeB2', '<b>หน้าแรกแบบ ข ปรับเพิ่ม</b> มีปุ่มสีของ 3 ที่นี้ในแถวล่าง และปุ่ม ? มุมซ้าย')]),
    out('8-airy', 2, '8. ปรับให้โปร่งขึ้น', [f('home1', '<b>หน้าแรก เลือกคนเดียว</b> แสงส่องวิบ วับอยู่ในเงา'), f('home2', '<b>หน้าแรก เลือกสองคน</b> แสงส่องทั้งคู่'),
      f('air1', '<b>เลือกด่าน แบบโปร่ง 1</b> ตัดกล่องสีออก เหลือชื่อหมวดเหนือการ์ด'), f('air2', '<b>เลือกด่าน แบบโปร่ง 2</b> ไม่มีชื่อหมวด ใช้แถบสีใต้การ์ดแทน ช่องไฟกว้างที่สุด'),
      f('set2', '<b>ตั้งค่า</b> เครดิตเป็นป้ายของตัวเอง ตัวใหญ่ขึ้น'), f('book2', '<b>เลือกโซน</b> บอกว่าฝึกอะไรเฉพาะโซนที่เลือก เว้นช่องไฟเพิ่ม')]),
    out('9-box', 2, '9. หน้าเลือกด่าน ค2 กล่องสีแบบเดิม ปรับไม่ให้อึดอัด', [f('mapC2', '<b>ค2 เดิม</b> ไว้เทียบ'), f('box1', '<b>แบบ 1 (แนะนำ)</b> หน้าตาเดิม คำครบทุกการ์ด เส้นขอบน้อยลง ช่องไฟกว้างขึ้น'),
      f('box2', '<b>แบบ 2</b> การ์ดมีแค่ชื่อด่าน ย้ายคำฝึกไปไว้หัวหมวด'), f('home1', '<b>หน้าแรกที่ตกลงแล้ว</b> วางคู่ให้ดูว่าเข้าชุดกัน')]),
    out('10-new-mouse', 2, '10. รู้จักของใหม่: เมาส์ (ขึ้นครั้งแรกที่ต้องใช้ ก่อนเริ่มเล่น)', [f('n_move', '<b>ด่าน 1 ดอกไม้หลับ</b> จับเมาส์และเลื่อน'), f('n_left', '<b>ด่าน 1 โคมไฟ</b> คลิกซ้าย'), f('n_dbl', '<b>ด่าน 2</b> ดับเบิลคลิก'),
      f('n_wheel', '<b>ด่าน 2 ลิฟต์ช่าง</b> หมุนล้อ รวม 2 ภาพเดิมไว้ใบเดียว'), f('n_right', '<b>ด่าน 2 ซ่อมบ้าน</b> คลิกขวา'), f('n_hold', '<b>ด่าน 3</b> กดค้างแล้วลาก')]),
    out('11-new-keys', 2, '11. รู้จักของใหม่: แป้นพิมพ์ และปุ่มบนจอ', [f('n_home', '<b>ด่าน 4</b> วางนิ้วที่ปุ่มนูน'), f('n_enter', '<b>ด่าน 4</b> Enter'), f('n_shift', '<b>ด่าน 4</b> Shift'), f('n_lang', '<b>ด่าน 4</b> ปุ่มเปลี่ยนภาษา'),
      f('n_pad', '<b>ด่าน 4</b> แป้นตัวเลข'), f('n_win', '<b>ด่าน 5</b> ปุ่มปิดหน้าต่าง ปุ่มบนจออื่น ๆ ใช้แบบเดียวกัน')]),
    out('3-next', 2, '3. บอกทางไปต่อ และบอกว่าฝึกอะไร', [f('next', '<b>จบโซน</b> ปุ่มใหญ่ไปโซนถัดไป แถวจุดบอกว่าเหลืออีกกี่โซนจบด่าน'), f('stage', '<b>จบด่าน</b> ชวนไปด่าน 2 พร้อมบอกว่าจะได้ฝึกอะไร'),
      f('book', '<b>หน้าเลือกโซน</b> เขียนใต้ชื่อทุกโซนว่าฝึกอะไร')]),
    out('4-wheel', 2, '4. ด่านลูกกลิ้งเมาส์ (โซนลิฟต์ช่าง)', [f('w1', '<b>1 รู้จักล้อ</b> ภาพเมาส์ใหญ่ชี้ล้อ ให้ก้มดูเมาส์ของตัวเอง'), f('w2', '<b>2 ลองหมุนก่อนเล่น</b> หมุนขึ้นให้ไฟติดครบ แล้วหมุนลง ไม่มีถูกผิด'),
      f('w3', '<b>3 ในเกม</b> เปลี่ยนเฟืองเป็นภาพเมาส์จริง มีนิ้วขยับให้ดูตลอดฉากแรก'), f('w4', '<b>4 ถ้ายังติด</b> คลิกแทนหมุน หรือนิ่ง 8 วินาที เกมบอกทันที และชี้ปุ่มลูกศรให้กดแทนได้')]),
    out('5-file', 3, '5. โรงเก็บของ โซนจอจริง: ดาวขึ้นเมื่อทำเสร็จจริงเท่านั้น', [f('f1', '<b>พิมพ์ผิด</b> คำที่ผิดเป็นสีแดง ยังไม่ได้ดาว'), f('f2', '<b>พิมพ์ตรงครบ</b> จึงได้ดาว'), f('f3', '<b>ตั้งชื่อไม่ครบ</b> กดบันทึกแล้วบอกว่าขาดอะไร'),
      f('f4', '<b>เพิ่มขั้นเปลี่ยนชื่อไฟล์</b> ตามลำดับของ Windows'), f('f5', '<b>กำลังพิมพ์ชื่อใหม่</b> เกมรอ ไม่ตัดจบกลางคัน'), f('f6', '<b>กด Enter แล้ว</b> จึงได้ดาว')]),
    out('6-small', 3, '6. จุดเล็ก', [f(two[0], '<b>ตุ่น ตอนนี้</b> วาดสองตัวซ้อนกัน ตัวหน้าขยับ ตัวหลังนิ่ง'), f(two[1], '<b>ตุ่น หลังแก้</b> เหลือตัวเดียว ขยับได้เหมือนเดิม'), f('set', '<b>ตั้งค่า</b> มีเครดิตผู้พัฒนาด้านล่าง และมีปุ่มเสียงมุมขวาบน')])]);
  await b.close(); })();
