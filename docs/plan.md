# แผนงาน

ทำแยกแชทได้เพราะทุกด่านยึด docs/design/stage-kit.md และ docs/design/replay.md เดียวกัน S2 ต้องเสร็จและรวมเข้า main ก่อน แล้วเลือกทำด่านไหนก่อนก็ได้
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

## S2 โครงเกมและด่าน 1 คนเดียว
อ่าน: docs/code.md, docs/design/core.md, docs/design/stage-kit.md, docs/design/replay.md, docs/stages/s1.md
ทำ: config, text, input, hint, stage, desktop, map แบบย่อ ย้ายของกลางจาก drafts/boards/kit.js เข้า js/ แผนที่มีที่ให้ 9 ด่านกับ 3 ที่พิเศษ ปุ่ม ? ในแถบบน หน้าเลือกวิธีเล่นซ้ำกับ `js/rounds.js` (docs/design/replay.md) และด่าน 1 ครบ 4 โซน
เสร็จเมื่อ: เล่นด่าน 1 จบได้จากไฟล์เดียว เล่นซ้ำได้ครบ 3 วิธีทุกโซนที่ไม่ใช่จอจริง และผ่านชุดทดสอบ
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

## S5 ลองกับเด็กจริงแล้วปรับ
ผู้ใช้ลองกับ ป.4 สองคู่และเด็กเดี่ยวสองคน กับ ป.1-ป.3 สองคน จดว่าติดตรงไหน
อ่าน: docs/design/core.md และส่วนที่เด็กติด
เสร็จเมื่อ: ปรับค่าใน config.js และแก้จุดที่เด็กติดมากที่สุด 3 จุด
รุ่น: Sonnet

## S6 ด่าน 2
อ่าน: docs/design/stage-kit.md, docs/stages/s2.md, docs/code.md
รุ่น: Sonnet

## S7 ด่าน 3
อ่าน: docs/design/stage-kit.md, docs/stages/s3.md, docs/code.md
รุ่น: Sonnet

## S8 ด่าน 4 โซนที่เหลือ
อ่าน: docs/design/stage-kit.md, docs/design/typing.md, docs/stages/s4.md
ทำ: s4z1, s4z3, s4z4, s4z5 และเพิ่มในลานซ้อม
รุ่น: Opus

## S9 ด่าน 5
อ่าน: docs/design/stage-kit.md, docs/stages/s5.md, docs/code.md
รุ่น: Opus (ระบบหน้าต่างใช้ต่อในด่าน 6-8)

## S10 ด่าน 6
อ่าน: docs/design/stage-kit.md, docs/stages/s6.md, docs/code.md
รุ่น: Sonnet

## S11 ด่าน 7 ท่าเรือเน็ต
อ่าน: docs/design/stage-kit.md, docs/stages/s7.md, docs/code.md
รุ่น: Opus (เบราว์เซอร์จำลองใช้ต่อในด่าน 8 และหอดูดาว)

## S17 ด่าน 8 อ่าวปลาหมึก
อ่าน: docs/design/stage-kit.md, docs/stages/s8.md, docs/code.md
รุ่น: Sonnet

## S12 ด่าน 9 และฉากจบ
อ่าน: docs/design/stage-kit.md, docs/stages/s9.md, docs/design/core.md
รุ่น: Opus

## S18 ถามวับ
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
ทำหลังด่าน 7 ทำทีละ 2-3 ดาวต่อแชทได้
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

## S15 ตรวจรวม
อ่าน: docs/code.md, docs/status.md
ทำ: เล่นครบทุกด่านทั้งสองโหมด บนเครื่องห้องคอมจริง แก้ที่พบ และเผยแพร่ GitHub Pages
รุ่น: Opus
