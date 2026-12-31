# หน้าฟังเสียงที่ทำรอไว้: กดฟัง เลือกผ่านหรือทำใหม่ แล้วคัดลอกผลมาส่ง  และเทียบแบบบีบ 3 แบบ
#   python3 tools/voice-page.py [ไฟล์ปลายทาง]   ค่าเดิม drafts/voice/listen.html  (ใช้ ffmpeg ไม่ต้องลงโปรแกรมเสียง AI)
import base64, concurrent.futures as cf, json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
READY, OUT = 'drafts/voice/ready', sys.argv[1] if len(sys.argv) > 1 else 'drafts/voice/listen.html'
FORMATS = {'mp3-24': ('mp3 24k', 'audio/mpeg', '-c:a libmp3lame -b:a 24k -ar 24000 -write_xing 0 -id3v2_version 0 -f mp3'),
           'mp3-32': ('mp3 32k', 'audio/mpeg', '-c:a libmp3lame -b:a 32k -ar 24000 -write_xing 0 -id3v2_version 0 -f mp3'),
           'opus-16': ('opus 16k', 'audio/webm', '-c:a libopus -b:a 16k -ar 24000 -application voip -f webm')}

def squeeze(src, fmt):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-map_metadata', '-1', *FORMATS[fmt][2].split(), 'pipe:1'], capture_output=True)
    if r.returncode or not r.stdout: sys.exit(f'บีบ {src} ไม่ได้: ' + r.stderr.decode()[-300:])
    return r.stdout
uri = lambda b, fmt: f'data:{FORMATS[fmt][1]};base64,' + base64.b64encode(b).decode()

index = json.load(open(f'{READY}/index.json', encoding='utf8')); ids = list(index)
with cf.ThreadPoolExecutor(4) as ex:
    small = {f: list(ex.map(lambda i, f=f: squeeze(f'{READY}/{i}.flac', f), ids)) for f in FORMATS}
total = {f: sum(map(len, small[f])) for f in FORMATS}
order = {}
for n, i in enumerate(ids): order.setdefault(index[i]['group'], []).append(n)
odd = lambda e: e['same'] < .75 or e['off'] > 4   # เครื่องฟังแล้วไม่แน่ใจ ให้คนฟังก่อน
items = [dict(id=i, say=index[i]['say'], show=index[i]['show'], who=index[i]['who'], group=index[i]['group'], odd=odd(index[i]),
              src=uri(small['mp3-32'][n], 'mp3-32')) for n, i in enumerate(ids)]
pick, seen = [], set()   # ตัวอย่างเทียบแบบบีบ: กลุ่มละเสียง ไม่เกิน 4
for n, i in enumerate(ids):
    if index[i]['group'] not in seen and len(pick) < 4: seen.add(index[i]['group']); pick.append(n)
compare = [dict(say=items[n]['say'], src=[uri(small[f][n], f) for f in FORMATS]) for n in pick]
forms = [dict(id=f, name=FORMATS[f][0], kb=round(total[f] / 1000)) for f in FORMATS]
data = json.dumps(dict(items=items, groups=list(order), compare=compare, forms=forms), ensure_ascii=False).replace('</', '<\\/')
page = open('tools/voice-page.html', encoding='utf8').read().replace('/*DATA*/null', data)
open(OUT, 'w', encoding='utf8').write(page)
print(f'{OUT} {len(ids)} เสียง {len(page) / 1e6:.1f} MB  ' + '  '.join(f"{f['name']} {f['kb']} KB" for f in forms))
