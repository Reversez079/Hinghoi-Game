// รวมภาพร่างเป็นแผ่นพร้อมคำอธิบาย: node drafts/s20/sheet.js <โฟลเดอร์ภาพจาก make.js>  ได้ 1-4 .jpg ในโฟลเดอร์นี้
const { chromium } = require('playwright'), path = require('path'), IN = path.resolve(process.argv[2]);
const img = (n, t, s) => `<figure><img src="file://${IN}/${n}.png">${t ? `<figcaption><b>${t}</b>${s ? `<span>${s}</span>` : ''}</figcaption>` : ''}</figure>`;
const row = (...f) => `<div class="r n${f.length}">${f.join('')}</div>`;
const SHEETS = {
  '1-choose': ['เปิดเกมแล้วเลือก มีเสียง หรือ ไม่มีเสียง', row(img('choose', 'แบบ ก  หน้าเลือกก่อนถึงหน้าแรก (แนะนำ)', 'คลิกมีเสียง วิบพูดทักทันที เด็กรู้เลยว่าลำโพงดังไหม  เพิ่มหนึ่งคลิกต่อการเปิดเกม'),
    img('inside', 'แบบ ข  เลือกที่ปุ่มเล่นในหน้าแรก', 'ไม่เพิ่มหน้า  แต่เด็กที่ไปกดดูทุกด่านจะไม่ได้เลือก และปุ่มเล่นเล็กลง'))],
  '2-menu': ['มีเสียง: ชี้ปุ่มไหน อ่านปุ่มนั้นให้ฟัง', row(img('home', 'หน้าแรก', 'ชี้ค้างครึ่งวินาทีแล้วอ่าน วงส้มคือปุ่มที่กำลังอ่าน'), img('map', 'เลือกด่าน', 'พูดว่า "บ้านช่างเคาะ ฝึกเคาะสองที และหมุนล้อ"'),
    img('book', 'เลือกโซน', 'แถบซ้ายมีรูปของโซนเพิ่มเข้ามา'))],
  '3-speak': ['มีเสียง: ในด่านพูดทีละขั้น ตรงกับป้ายที่เห็น', row(img('say1', '1  เริ่มโซน', 'พูดคำสั่งบนป้ายใหญ่ "เก็บให้ตรงตะกร้า" (มีอยู่แล้ว)'), img('say2', '2  ต่อด้วยท่าที่ต้องทำ', 'พูด "คลิกหยิบ" พร้อมป้ายที่ผลไม้'),
    img('say3', '3  ทำได้แล้วพูดขั้นถัดไป', 'หยิบแล้วพูด "วางตรงนี้" ทำก่อนพูดจบ เสียงเก่าหยุดเอง'))],
  '4-picture': ['ลองซ่อนตัวหนังสือทั้งหมด แบบที่เด็กอ่านไม่ออกเห็น', row(img('homeold', 'เดิม  ปุ่มล่าง 3 ปุ่มไม่มีรูป'), img('homenew', 'ใหม่  มีรูปทุกปุ่ม')) + row(img('bookold', 'เดิม  แถบโซนเหมือนกันหมด'), img('booknew', 'ใหม่  มีรูปของแต่ละโซน'))
    + row(img('stillold', 'เดิม  ป้ายที่ไข่ว่างเปล่า'), img('still', 'ใหม่  เมาส์นิ่ง มีวงแหวน (ดอกไม้เป็นเมาส์ขยับ)')) + row(img('deskold', 'เดิม  แฟ้มเหมือนกัน ไม่รู้ว่าใส่แฟ้มไหน'), img('desknew', 'ใหม่  แฟ้มมีรูปโผล่ และป้ายบอก แอปเปิล ➜ แฟ้มนี้'))] };
(async () => { const b = await chromium.launch(), F = 'file://' + path.join(__dirname, '../../');
  await Promise.all(Object.entries(SHEETS).map(async ([k, [t, h]]) => { const p = await b.newPage({ viewport: { width: 1600, height: 400 } }); await p.goto(F + 'index.html').catch(() => 0);
    await p.evaluate(([t, h]) => { document.body.className = ''; document.querySelectorAll('style.x').forEach((e) => e.remove()); document.body.innerHTML = `<style>html, body { all: unset; display: block; background: #fff6e2 !important; cursor: auto }
      main { padding: 28px; font: 500 25px/1.45 'Noto Sans Thai Looped', Loma, sans-serif; color: #4a2030 } h1 { font: 700 42px/1.3 Kodchasan, Loma, sans-serif; margin: 0 0 18px } .r { display: grid; gap: 22px; margin-bottom: 20px }
      .n2 { grid-template-columns: 1fr 1fr } .n3 { grid-template-columns: 1fr 1fr 1fr } figure { margin: 0 } img { width: 100%; display: block; border-radius: 10px } figcaption b { display: block; font-size: 28px; margin-top: 8px }</style><main><h1>${t}</h1>${h}</main>`; }, [t, h]);
    await p.waitForTimeout(800); await p.locator('main').screenshot({ path: path.join(__dirname, k + '.jpg'), type: 'jpeg', quality: 84 }); await p.close(); })); await b.close(); })();
