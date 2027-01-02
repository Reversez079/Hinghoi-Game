"""หน้าฟังเทียบก่อนและหลังทำให้ชัดขึ้น ของเสียงที่ผู้ใช้เลือก (วิบ ค วับ ง): python3 drafts/voice/clear-page.py  ได้ drafts/voice/clear.html"""
import base64, os, re, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
MP3 = '-ac 1 -map_metadata -1 -c:a libmp3lame -b:a 24k -ar 24000 -write_xing 0 -id3v2_version 0 -f mp3 pipe:1'.split()
mp3 = lambda f: 'data:audio/mpeg;base64,' + base64.b64encode(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, *MP3], capture_output=True, check=True).stdout).decode()
SHOW = {'wib': ('วิบ ค', 'wib7', ['ปลุกดอกไม้ให้ตื่น', 'นิ้วชี้ หมุนล้อขึ้น', 'กดค้าง แล้วลาก', 'พาช่างขึ้นลิฟต์', 'ทำเป็นแล้ว หมุนล้อเมาส์']),
        'wab': ('วับ ง', 'wab8', ['ปุ่ม Enter อยู่ขวามือ', 'กด Shift ค้าง แล้วกด A', 'กด 1 ที เพื่อส่งคำ', 'จำที่อยู่ แล้วพิมพ์เอง', 'กอ ไก่'])}
part = ''
for who, (name, old, says) in SHOW.items():
    part += f'<h2>{name}</h2>'
    for i, t in enumerate(says):
        was, now = f'try/{old}-{i}.flac', f'try/clear/best-{who}{i}.flac'
        part += f'<article><h3>{t}</h3><div>' + (f'<button data-src="{mp3(was)}">ก่อน</button>' if os.path.exists(was) else '<span>ประโยคใหม่</span>') + \
                f'<button class="all" data-src="{mp3(now)}">▶ หลัง</button></div></article>'
css = re.search(r'<style>(.*?)</style>', open('try-page.py', encoding='utf8').read(), re.S)[1].replace('{{', '{').replace('}}', '}')
page = f'''<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>วิบ ค กับ วับ ง ชัดขึ้นไหม</title><style>{css}
article{{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px}}article div{{margin:0;align-items:center}}span{{color:#6d6078;padding:0 8px}}</style></head><body><main>
<h1>วิบ ค กับ วับ ง ชัดขึ้นไหม</h1><p>ฟัง "ก่อน" แล้ว "หลัง" ทุกเสียงเป็นเสียงสังเคราะห์ บีบเหมือนในเกม แบบหลังทำด้วย VoxCPM2</p>{part}</main><script>
const a = new Audio(); let on = null; a.onended = () => on && on.classList.remove('on');
document.onclick = (e) => {{ const b = e.target.closest('button'); if (!b) return; if (on) on.classList.remove('on'); on = b; b.classList.add('on'); a.src = b.dataset.src; a.play(); }};
</script></body></html>'''
open('clear.html', 'w', encoding='utf8').write(page); print(f'{len(page) / 1e6:.2f} MB')
