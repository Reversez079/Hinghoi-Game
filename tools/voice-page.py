# หน้าฟังเสียงที่ทำรอไว้: กดฟัง เลือกผ่านหรือทำใหม่ แล้วคัดลอกผลมาส่ง  ไม่เอาตัวที่ผ่านแล้วมาให้ฟังซ้ำ
#   --group เมนู  เฉพาะกลุ่มที่ชื่อมีคำนี้
#   --odd  เฉพาะประโยคในเกมที่ตัวตรวจไม่แน่ใจ
#   python3 tools/voice-page.py [ไฟล์ปลายทาง]   ค่าเดิม drafts/voice/listen.html  (ใช้ ffmpeg ไม่ต้องลงโปรแกรมเสียง AI)
import base64, concurrent.futures as cf, json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
ODD = '--odd' in sys.argv and not sys.argv.remove('--odd')
GROUP = sys.argv.pop(sys.argv.index('--group') + 1) if '--group' in sys.argv else ''; GROUP and sys.argv.remove('--group')
READY, OUT = 'drafts/voice/ready', sys.argv[1] if len(sys.argv) > 1 else 'drafts/voice/listen.html'
MP3 = '-ac 1 -map_metadata -1 -c:a libmp3lame -b:a 24k -ar 24000 -write_xing 0 -id3v2_version 0 -f mp3 pipe:1'  # แบบที่ผู้ใช้เลือก (31 ธ.ค. 2569)

def squeeze(src):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, *MP3.split()], capture_output=True)
    if r.returncode or not r.stdout: sys.exit(f'บีบ {src} ไม่ได้: ' + r.stderr.decode()[-300:])
    return 'data:audio/mpeg;base64,' + base64.b64encode(r.stdout).decode()

index = json.load(open(f'{READY}/index.json', encoding='utf8')); ids = [i for i in index if not index[i].get('ok') and GROUP in index[i]['group']]
if ODD: ids = sorted((i for i in ids if os.path.exists(f'voice/{i}.mp3') and index[i]['same'] - .25 * index[i]['nll'] < .8), key=lambda i: index[i]['same'] - .25 * index[i]['nll'])
odd = lambda e: e['same'] < .75 or e['off'] > 4   # เครื่องฟังแล้วไม่แน่ใจ ให้คนฟังก่อน
files = lambda i: [f'{READY}/{i}.flac'] + [f'{READY}/{i}.{n}.ogg' for n in range(2, index[i].get('alts', 1) + 1)]
with cf.ThreadPoolExecutor(4) as ex: src = list(ex.map(lambda i: [squeeze(f) for f in files(i)], ids))
items = [dict(id=i, v=index[i]['next'], odd=odd(index[i]), src=s, **{k: index[i][k] for k in ('say', 'show', 'who', 'group')}) for i, s in zip(ids, src)]
data = json.dumps(dict(items=items, groups=list(dict.fromkeys(i['group'] for i in items)), done=0 if ODD or GROUP else len(index) - len(ids)), ensure_ascii=False)
page = open('tools/voice-page.html', encoding='utf8').read().replace('/*DATA*/null', data.replace('</', '<\\/'))
open(OUT, 'w', encoding='utf8').write(page)
print(f'{OUT} ในหน้านี้ {len(ids)} จาก {len(index)}  {len(page) / 1e6:.1f} MB')
