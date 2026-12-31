"""ร่าง S20: python3 build.py แล้ว python3 drafts/voice-cards/make.py [ปลายทาง]  ใส่เสียงของการ์ดที่ทำแล้วใน drafts/voice/ready"""
import base64, json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.chdir(ROOT); sys.dont_write_bytecode = True; sys.path.insert(0, 'drafts/voice')
from cards import CARDS, PLAN
TRY = [('left', 'ขั้นเดียว วิบพูด'), ('wheel', '4 ขั้น วิบพูด'), ('hold', 'กดค้างแล้วลาก'), ('keep', 'ของบนจอ 2 ขั้น'),
       ('enter', 'ปุ่มเดียว วับพูด'), ('shift', 'กดค้าง พูดต่อเมื่อค้างแล้ว')]
OUT = sys.argv[1] if len(sys.argv) > 1 else 'drafts/voice-cards/index.html'
MP3 = '-ac 1 -map_metadata -1 -c:a libmp3lame -b:a 24k -ar 24000 -write_xing 0 -id3v2_version 0 -f mp3 pipe:1'.split()
clips = {}
for c in CARDS:
    f = f'drafts/voice/ready/{c[0]}.flac'
    if os.path.exists(f): clips[c[0]] = 'data:audio/mpeg;base64,' + base64.b64encode(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, *MP3], capture_output=True, check=True).stdout).decode()
icon = ('<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#5a1f3c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
        '<path fill="#5a1f3c" d="M4 9.5h3.5L12 6v12l-4.500-3.500H4z"/><path d="M15.500 9.500a4 4 0 0 1 0 5M18 7a8 8 0 0 1 0 10"/></svg>')
data = dict(clips=clips, plan=PLAN, cards=TRY, icon=icon, lines=[dict(id=i, show=s, say=t, who=w) for i, _, s, t, w in CARDS])
js = open('drafts/voice-cards/draft.js', encoding='utf8').read(); page = open('hinghoi-game.html', encoding='utf8').read()
add = f'<script>window.DRAFT = {json.dumps(data, ensure_ascii=False)};</script>\n<script>\n{js}</script>\n'
i = page.rindex('</body>') if '</body>' in page else len(page)
page = re.sub(r'<title>.*?</title>', '<title>ร่าง: เสียงพูดบนการ์ดสอน</title>', page[:i] + add + page[i:], count=1)
open(OUT, 'w', encoding='utf8').write(page); need = {c for k, _ in TRY for c in PLAN[k].values()}
print(OUT, f'{len(page) / 1e6:.1f} MB เสียง {len(clips)} ยังขาด', sorted(need - set(clips)))
