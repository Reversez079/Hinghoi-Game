"""สร้างหน้า index.html สำหรับ artifact ทดลองเล่น: python3 tools/artifact.py <โฟลเดอร์ปลายทาง> (นอก repo)
เนื้อหาคือ hinghoi-game.html ที่ build แล้ว เติมคำอธิบายสำหรับค้นหาหนึ่งบรรทัด"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TITLE = "<title>หิ่งห้อยปลุกเมืองคอม</title>"
META = ('<meta name="claude:search" content="เกมสอนเด็กประถมใช้คอมพิวเตอร์ครั้งแรก ฝึกเมาส์ แป้นพิมพ์ หน้าต่าง การบันทึกไฟล์ และเว็บไซต์ '
        "เลือกด่าน โซน และแบบฝึกได้เอง เล่นคนเดียวหรือสองคนกับหิ่งห้อย ภาพแนวโรงละครกระดาษ "
        'A paper-theatre typing and mouse tutor game for kids, in Thai.">')

page = (ROOT / "hinghoi-game.html").read_text(encoding="utf-8")
assert page.count(TITLE) == 1, "ไม่เจอ <title> ถ้าเปลี่ยนชื่อเกมแล้ว ให้แก้ TITLE ในไฟล์นี้ด้วย"
out = pathlib.Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
(out / "index.html").write_text(page.replace(TITLE, TITLE + "\n" + META), encoding="utf-8")
print(out / "index.html")
