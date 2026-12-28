# แผนงาน

ทำแยกแชทได้เพราะทุกด่านยึด docs/design/stage-kit.md และ docs/design/replay.md เดียวกัน 
ลำดับ: S2 S2B S2C S3 S4 (ระบบกลาง เสร็จแล้ว) → S6 S7 S8 S9 S10 S11 S17 S12 ด่านที่เหลือ (เสร็จแล้ว) → ของเสริม S18 S16 S13 S14 (เสร็จแล้ว) S19 → S5 ลองกับเด็กจริง → S15
S5 ย้ายไปท้ายเพราะตอนนี้ยังลองจริงไม่ได้ ทุกด่านจึงต้องใช้ระบบกลางและค่าใน `js/config.js` เพื่อให้แก้ที่เดียวได้ทั้งเกมทีหลัง
ทำทีละแชท เพราะทุกงานแก้ `js/text.js` และ `js/config.js` ร่วมกัน
หนึ่งงานต่อหนึ่งแชท เริ่มด้วย `/start-work รหัส` จบด้วย `/end-work`
รุ่นที่แนะนำ: Opus สำหรับงานออกแบบและระบบใหม่ Sonnet สำหรับงานที่ทำตามแบบเดิม

## S0 ตรวจเครื่องห้องคอม
ผู้ใช้ทำเอง: เปิด `tools/check-pc.html` บนเครื่องห้องคอม คัดลอกผลมาวาง แล้วบันทึกผลลง docs/code.md
เสร็จเมื่อ: รู้สเปก ความลื่น วิธีเปลี่ยนภาษาที่ใช้ได้ และจำนวนปุ่มที่คีย์บอร์ดรับพร้อมกัน
ไม่ต้องรอ: S1 ถึง S3 ทำก่อนได้ แต่ควรได้ผลก่อน S4

## S1 ภาพร่าง
อ่าน: docs/design/core.md, docs/design/screens.md, docs/stages/s1.md
ทำ: วิบกับวับ 3 แบบให้เลือก ฉากสวนมืด หน้าแรก และจอคอมจำลอง เป็นหน้า HTML เดียว
เสร็จเมื่อ: ผู้ใช้เลือกแบบแล้ว และจดลง docs/decisions.md
รุ่น: Opus

## S2 โครงเกมและชุดทดสอบกลาง
อ่าน: docs/code.md, docs/design/core.md, docs/design/stage-kit.md, docs/stages/s1.md เฉพาะ s1z3
ทำ: config, text, input, hint, stage, map ย้ายของกลางจาก drafts/boards/kit.js เข้า js/ แผนที่มีที่ให้ 9 ด่านกับ 3 ที่พิเศษ ปุ่ม ? ในแถบบน (ยังไม่มีคำถาม) `build.py` และโซน s1z3 หนึ่งโซนไว้พิสูจน์ว่าโครงใช้ได้
ชุดทดสอบ: `tools/test.js` ตามหัวข้อ "ทดสอบ" ใน docs/code.md
เสร็จเมื่อ: เปิดไฟล์เดียวแล้วไปแผนที่ เล่น s1z3 จบ และบอตเล่นโซนนี้เองผ่าน
รุ่น: Opus

## S2B ด่าน 1 ครบ 4 โซน
อ่าน: docs/design/stage-kit.md, docs/stages/s1.md, docs/code.md
ทำ: s1z1 s1z2 และจอคอมจำลอง desktop.js กับ s1z4
เสร็จเมื่อ: บอตเล่นด่าน 1 จบทั้งด่าน และวัดความเร็วผ่านงบ
รุ่น: Opus (desktop.js ใช้ต่อทุกด่าน)

## S2C ระบบเล่นซ้ำ
อ่าน: docs/design/replay.md, docs/stages/s1.md, docs/code.md
ทำ: `js/rounds.js` หน้าเลือกวิธีเล่น วิธี move pic memo dark ใน s1z1-s1z3 และชุดโจทย์ของ s1z4
เสร็จเมื่อ: ทุกโซนในด่าน 1 เล่น 3 รอบติดกันแล้วโจทย์ไม่ซ้ำ และบอตผ่านทุกวิธี
รุ่น: Opus

## S3 โหมดสองคน
อ่าน: docs/design/players.md, docs/stages/s1.md
ทำ: หน้า "วันนี้เล่นกี่คน" players.js เลือกโหมด สลับหน้าที่ เข้าออกกลางเกม ในด่าน 1
เสร็จเมื่อ: บอตสองฝั่งเล่นจบ และออกกลางทางแล้วเล่นต่อคนเดียวได้
รุ่น: Opus

## S4 เปลี่ยนภาษาและลานซ้อม
อ่าน: docs/design/stage-kit.md, docs/design/typing.md, docs/stages/s4.md
ทำ: ตรวจสาเหตุที่ผิดใน input.js โซน s4z2 และลานซ้อมแป้นไทย/อังกฤษ
เสร็จเมื่อ: พิมพ์ผิดภาษาแล้วเกมบอกสาเหตุถูก และฝึกซ้ำได้คำใหม่ทุกรอบ
รุ่น: Opus

## S6 ด่าน 2
อ่าน: docs/design/stage-kit.md, docs/design/replay.md, docs/stages/s2.md, docs/code.md
ทำเพิ่ม: วิธีเล่นกลาง order และ make ใน `js/rounds.js` (ด่านอื่นใช้ต่อ)
รุ่น: Sonnet

## S7 ด่าน 3
อ่าน: docs/design/stage-kit.md, docs/design/replay.md, docs/stages/s3.md, docs/code.md
รุ่น: Sonnet

## S8 ด่าน 4 โซนที่เหลือ
อ่าน: docs/design/stage-kit.md, docs/design/replay.md, docs/design/typing.md, docs/stages/s4.md
ทำ: s4z1, s4z3, s4z4, s4z5 และเพิ่ม Numpad ในลานซ้อม (Shift/Caps กับประโยคมีในลานซ้อมแล้ว s4z3 กับ s4z5 ใช้ต่อได้)
รุ่น: Opus

## S9 ด่าน 5
อ่าน: docs/design/stage-kit.md, docs/design/replay.md, docs/stages/s5.md, docs/code.md
รุ่น: Opus (ระบบหน้าต่างใช้ต่อในด่าน 6-8)

## S10 ด่าน 6
อ่าน: docs/design/stage-kit.md, docs/design/replay.md, docs/stages/s6.md, docs/code.md
รุ่น: Sonnet

## S11 ด่าน 7 ท่าเรือเน็ต (เสร็จแล้ว)
อ่าน: docs/design/stage-kit.md, docs/design/replay.md, docs/stages/s7.md, docs/code.md
รุ่น: Opus (เบราว์เซอร์จำลองใช้ต่อในด่าน 8 และหอดูดาว)

## S17 ด่าน 8 อ่าวปลาหมึก (เสร็จแล้ว)
อ่าน: docs/design/stage-kit.md, docs/design/replay.md, docs/stages/s8.md, docs/code.md
รุ่น: Sonnet

## S12 ด่าน 9 และฉากจบ
อ่าน: docs/design/stage-kit.md, docs/stages/s9.md, docs/design/core.md
รุ่น: Opus

## S18 ถามวับ (เสร็จแล้ว)
เริ่มได้หลัง S4 (มีข้อ 21-24 ให้ใช้ก่อน) แล้วแต่ละด่านเติมข้อของตัวเอง
อ่าน: docs/design/stage-kit.md, docs/design/ask.md, docs/code.md
ทำ: หน้าเลือกคำถาม ช่องใส่เลข ลิงก์ `#q21` กลับมาที่เดิม และโปสเตอร์ A4
เสร็จเมื่อ: กด ? จากกลางโซน ทำข้อ 21 แล้วกลับมาเล่นต่อที่เดิมได้
รุ่น: Sonnet

## S16 ไปรษณีย์หิ่งห้อย (เล่นรอเพื่อน)
เริ่มได้เมื่อมีด่านเสร็จอย่างน้อย 3 ด่าน แนะนำหลัง S8 แล้วเพิ่มงานตามด่านที่เสร็จ
อ่าน: docs/design/stage-kit.md, docs/stages/sp.md, docs/code.md
ทำ: หน้าเลือกงาน ตัวเลือกงานตามฝีมือ เมืองของฉัน สมุดแสตมป์ และงานใหญ่บนจอจริง
เสร็จเมื่อ: รับงานต่อกัน 15 งานไม่ซ้ำหน้าตา กดพอแค่นี้ได้ทุกหน้า และทักษะที่ผิดบ่อยออกบ่อยขึ้น
รุ่น: Opus

## S19 หอดูดาว (โหมดท้าทาย)
แบ่ง 3 แชท: หน้าเลือกดาวกับดาว 1 2 3 (เสร็จแล้ว) → ดาว 5 6 8 → ดาว 4 7 กับแถวท้าทายในสมุดแสตมป์
อ่าน: docs/design/stage-kit.md, docs/stages/sx.md, docs/code.md
รุ่น: Sonnet

## S13 เสียง
อ่าน: docs/design/screens.md
ทำ: ดนตรี เอฟเฟกต์ และรายการประโยคให้คนอัดใน docs/voice-lines.md
รุ่น: Sonnet

## S14 เวลาในคาบ เช็กฝีมือ ใบสรุป และของครู
อ่าน: docs/design/core.md, docs/design/lesson.md
ทำ: โคมบอกเวลา เช็กฝีมือ 1 นาที ใบสรุปท้ายคาบ บัตรภารกิจและสมุดหิ่งห้อยแบบพิมพ์
รุ่น: Sonnet

## S5 ลองกับเด็กจริงแล้วปรับ
ทำหลังเกมครบทุกด่าน ก่อน S15 ใบจด: `tools/s5-sheet.html` (มีแค่ด่าน 1 กับ 4 ให้เพิ่มด่านอื่นก่อนใช้)
ผู้ใช้ลองกับ ป.4 สองคู่และเด็กเดี่ยวสองคน กับ ป.1-ป.3 สองคน จดว่าติดตรงไหน
อ่าน: docs/design/core.md และส่วนที่เด็กติด
เสร็จเมื่อ: ปรับค่าใน config.js และแก้จุดที่เด็กติดมากที่สุด 3 จุด
รุ่น: Sonnet

## S15 ตรวจรวม
อ่าน: docs/code.md, docs/status.md
ทำ: เล่นครบทุกด่านทั้งสองโหมด บนเครื่องห้องคอมจริง แก้ที่พบ และเผยแพร่ GitHub Pages
รุ่น: Opus
