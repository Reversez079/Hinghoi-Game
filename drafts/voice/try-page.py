"""หน้าฟังเทียบเสียงใหม่: python3 drafts/voice/try-page.py  ได้ drafts/voice/try.html (mp3 24k เหมือนในเกม)"""
import base64, os, subprocess, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); sys.dont_write_bytecode = True; sys.path.insert(0, 'drafts/voice')
from tries import SAY, VOICES
MP3 = '-ac 1 -map_metadata -1 -c:a libmp3lame -b:a 24k -ar 24000 -write_xing 0 -id3v2_version 0 -f mp3 pipe:1'.split()
mp3 = lambda f: 'data:audio/mpeg;base64,' + base64.b64encode(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, *MP3], capture_output=True, check=True).stdout).decode()
R = 'drafts/voice/ready/'; OLD = {'wib': ['voice/s1z1.mp3', R + 'c-wheel-1.flac', R + 'c-hold-0.flac'], 'wab': [R + f'c-{k}.flac' for k in ('enter-0', 'shift-1', 'enter-1')]}
def row(tag, about, files, says):
    return (f'<article><h3>{tag}</h3><p>{about}</p><button class="all">▶ ฟังทั้งหมด</button><div>' +
            ''.join(f'<button data-src="{mp3(f)}">{t}</button>' for f, t in zip(files, says)) + '</div></article>')
part = ''
for who, name in (('wib', 'วิบ (เมาส์และหน้าจอ)'), ('wab', 'วับ (แป้นพิมพ์)')):
    says = [s for s, _ in SAY[who]]; part += f'<h2>{name}</h2>' + row(name[:3] + ' เสียงตอนนี้', 'เสียงที่ใช้ในเกม', OLD[who], says)
    for l, v in zip('กขคง', [v for v in VOICES if v[1] == who]):
        files = [f'drafts/voice/try/{v[0]}{x}.flac' for x in ('', '-0', '-1', '-2')]
        if all(map(os.path.exists, files)): part += row(f'{name[:3]} {l}', v[2], files, ['แนะนำตัว', *says])
page = f'''<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>เลือกเสียงใหม่ของวิบกับวับ</title><style>
body{{margin:0;background:#f6efe0;color:#33283f;font:18px/1.6 system-ui,"Noto Sans Thai",sans-serif}}main{{max-width:900px;margin:auto;padding:22px 16px 60px}}h1{{font-size:28px;margin:0}}
h2{{font-size:24px;margin:28px 0 8px}}h3{{font-size:21px;margin:0}}p{{margin:0 0 8px;color:#6d6078}}article{{background:#fffaf0;border:1px solid #ddcfb4;border-radius:14px;padding:14px;margin:10px 0}}
div{{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}}button{{font:inherit;min-height:46px;padding:6px 16px;border:1px solid #ddcfb4;border-radius:12px;background:#fff;color:inherit;cursor:pointer}}
.all{{background:#f0a93a;border-color:#b8702a;font-weight:700}}.on{{outline:4px solid #2e7fa8}}button:focus-visible{{outline:4px solid #2e7fa8}}</style></head><body><main>
<h1>เลือกเสียงใหม่ของวิบกับวับ</h1><p>ทุกเสียงเป็นเสียงสังเคราะห์ พูดประโยคเดียวกัน บีบเป็น mp3 24k เหมือนในเกม</p>{part}</main><script>
const a = new Audio(); let q = [], on = null;
const next = () => {{ if (on) on.classList.remove('on'); on = q.shift() || null; if (!on) return; on.classList.add('on'); a.src = on.dataset.src; a.play(); }};
a.onended = () => setTimeout(next, q.length ? 350 : 0);
document.onclick = (e) => {{ const b = e.target.closest('button'); if (!b) return; q = b.dataset.src ? [b] : [...b.nextElementSibling.children]; next(); }};
</script></body></html>'''
open('drafts/voice/try.html', 'w', encoding='utf8').write(page); print(f'{len(page) / 1e6:.2f} MB', part.count('<article>'), 'เสียง')
