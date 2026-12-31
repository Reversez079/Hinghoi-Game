# ทำเสียงพูด AI ของวิบกับวับ เก็บต้นฉบับใน drafts/voice/ready/ (ยังไม่ใส่ในเกม)  ทำต่อจากที่ค้างได้ ข้ามตัวที่ทำแล้วและข้อความยังตรง
#   python3 tools/voice-make.py                     ทำทุกเสียงที่ยังขาด
#   python3 tools/voice-make.py --only ko01,s1z1-pic  ทำเฉพาะตัวนี้    --redo ko01  ทำใหม่ด้วยเสียงสุ่มชุดอื่น
#   --result ผล.txt  รับข้อความที่ผู้ใช้คัดลอกจากหน้าฟัง: จดตัวที่ผ่าน เก็บแบบที่เลือก แล้วบอกคำสั่งทำใหม่
#   แต่ละเสียงเก็บ 3 แบบ: <รหัส>.flac คือแบบที่เครื่องว่าดีสุด  .2.ogg .3.ogg คือตัวเลือก
#   --ship  บีบเสียงคำสั่งโซนและการ์ดสอนที่ทำแล้วเป็น mp3 24k ใส่ voice/ และรวมเข้าเกม
#   --push 25  commit และ push ทุก 25 เสียง   --seeds 5  สุ่มกี่แบบต่อประโยค  --good 1  ได้แบบที่ชัดครบกี่แบบแล้วหยุดสุ่ม   --list  แค่บอกว่ายังขาดอะไร
# วิธีลงโปรแกรมอยู่ drafts/voice/README.md
import argparse, difflib, json, os, re, subprocess, sys, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); sys.dont_write_bytecode = True; sys.path[:0] = ['drafts/voice', 'tools']
from names import NAMES
OUT, INDEX, RATE = 'drafts/voice/ready', 'drafts/voice/ready/index.json', 24000
MP3 = '-ac 1 -map_metadata -1 -c:a libmp3lame -b:a 24k -ar 24000 -write_xing 0 -id3v2_version 0'.split()  # แบบบีบที่ผู้ใช้เลือก
ap = argparse.ArgumentParser()
for k in ('only', 'redo', 'result'): ap.add_argument('--' + k, default='')
for k, v in (('push', 0), ('seeds', 5), ('good', 3)): ap.add_argument('--' + k, type=int, default=v)
[ap.add_argument('--' + k, action='store_true') for k in ('list', 'ship')]; a = ap.parse_args()

def lines():  # ทุกประโยคจากตารางที่ tools/voice.js สร้าง
    got, group = [], ''
    for s in open('docs/voice-lines.md', encoding='utf8'):
        if s.startswith('## '): group = s[3:].strip()
        m = re.match(r'\| ([\w-]+) \| (วิบ|วับ) \| (.+?) \| (.+?) \|', s)
        if m and group: got.append((m[1], group, m[4], m[3], 'wib' if m[2] == 'วิบ' else 'wab'))
    return sorted(got, key=lambda e: not GAME(e[1]))
GAME = lambda group: group.startswith(('ชุดที่ 1', 'การ์ดสอน'))  # ชุดที่ใส่ในเกมแล้ว ทำก่อน
ALL = lines() + [(*n, 'wab') for n in NAMES]
index = json.load(open(INDEX, encoding='utf8')) if os.path.exists(INDEX) else {}
redo, only = [set(filter(None, v.split(','))) for v in (a.redo, a.only)]
unknown = (redo | only) - {e[0] for e in ALL}
if unknown: sys.exit('ไม่มีรหัสนี้: ' + ' '.join(sorted(unknown)))
def save():
    with open(INDEX + '.tmp', 'w', encoding='utf8') as f: json.dump(index, f, ensure_ascii=False, indent=0)
    os.replace(INDEX + '.tmp', INDEX)
def drop(i, keep=1):  # ลบตัวเลือก ถ้าเลือกแบบอื่นให้ขึ้นมาแทนตัวหลัก
    if keep > 1: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{OUT}/{i}.{keep}.ogg', '-ar', str(RATE), f'{OUT}/{i}.flac'], check=True)
    for n in (2, 3):
        if os.path.exists(f'{OUT}/{i}.{n}.ogg'): os.remove(f'{OUT}/{i}.{n}.ogg')
if a.result:
    text = open(a.result, encoding='utf8').read(); part = lambda k: re.findall(r'[\w-]+(?:=\d)?', (re.search(k + r': *(.*)', text) or ['', ''])[1])
    bad, good = [{i for i in part(k) if i in index} for k in ('ทำใหม่', 'ตัวที่ผ่าน')]; other = dict(v.split('=') for v in part('แบบอื่น') if '=' in v)
    if not good and not bad: sys.exit('ไม่เจอรายการในข้อความผล')
    for i in good:  # เฉพาะตัวที่ผู้ใช้ฟังจริง ตัวที่เพิ่งทำเสร็จทีหลังไม่นับ
        v = index[i]
        if not v.get('ok'): drop(i, int(other.get(i, 1))); v.update(ok=True, alts=1)
    save(); print(f"ผ่านรวม {sum(bool(v.get('ok')) for v in index.values())}\nทำใหม่: --redo {','.join(sorted(bad))}"); sys.exit()
if a.ship:  # เอาเสียงคำสั่งโซนและการ์ดสอนใส่เกม
    got = [i for i, v in index.items() if GAME(v['group'])]
    for i in got: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{OUT}/{i}.flac', *MP3, f'voice/{i}.mp3'], check=True)
    print(f'ใส่ voice/ แล้ว {len(got)}'); sys.exit(subprocess.run(['node', 'tools/voice.js']).returncode)
done = lambda e: e[0] in index and index[e[0]]['say'] == e[3] and os.path.exists(f'{OUT}/{e[0]}.flac')
todo = [e for e in ALL if e[0] in redo or (not redo and (not only or e[0] in only) and not done(e))]
print(f'ทั้งหมด {len(ALL)} ทำแล้ว {sum(map(done, ALL))} จะทำ {len(todo)}', flush=True)
if a.list or not todo: sys.exit()

from voice_kit import SR, doubt, flat, hear, librosa, np, pitch, sf, torch, trim, tts
PITCH = {v: pitch(*librosa.load(f'drafts/voice/{v}.flac', sr=16000)) for v in ('wib', 'wab')}

LEAD, SAID = 'พูดตามนะ... ', 'พูดตามนะ'  # ชื่อสั้น ๆ พูดเดี่ยวแล้วเพี้ยน (กอ ไก่ เป็น กะกาย) ให้พูดทั้งประโยคแล้วตัดเอาท้าย
SHORT = {n[0] for n in NAMES} | {e[0] for e in ALL if e[0].startswith('c-') and len(e[3]) < 15}
def cut(w):  # ช่วงเงียบแรกหลังคำว่า พูดตามนะ คืน (หน้า, ชื่อ) หรือ None ถ้าไม่มีช่วงเงียบชัด ๆ
    part = librosa.effects.split(w, top_db=34, frame_length=1024, hop_length=256)
    for (_, a1), (b0, _) in zip(part, part[1:]):
        if a1 > part[0][0] + .45 * SR and b0 - a1 > .14 * SR: return w[:a1 + int(.05 * SR)], w[max(a1, b0 - int(.06 * SR)):]
    return None

def spell(e):  # เขียนได้หลายแบบแต่ออกเสียงเดียวกัน
    t = [e[3]]
    if e[0].startswith('ko'): t += [e[3].replace('อ ', ' ', 1), e[3].replace(' ', '')]
    if e[0].startswith(('n', 'en-', 'key-', 'c-')): t.append(('ปุ่ม ' if e[3].startswith('ปุ่ม') else '') + e[2])
    return t

@torch.inference_mode()
def judge(w, e, whole=None):  # หูฟัง Whisper: ได้ยินว่าอะไร และเชื่อแค่ไหนว่าเป็นคำนี้  whole = ฟังทั้งประโยคก่อนตัด
    heard, enc = hear(w if whole is None else whole)
    want = [SAID + t if whole is not None else t for t in spell(e)]
    same = max(difflib.SequenceMatcher(None, flat(heard), flat(t)).ratio() for t in want)
    nll = min(doubt(enc, t) for t in want)
    p = pitch(librosa.resample(w, orig_sr=SR, target_sr=16000), 16000); off = abs(12 * np.log2(p / PITCH[e[4]])) if p else 3
    return dict(heard=heard, same=round(same, 2), nll=round(nll, 2), off=round(float(off), 1), sec=round(len(w) / SR, 2))

# ชื่อสระพลาดบ่อยสุด (ได้ดีราว 1 ใน 5) จึงสุ่ม 14 แบบ
SAY = {'ชิฟต์': ['ชิฟต์', 'ชิ้ฟ', 'ชิฟ'], 'แท็บ': ['แท็บ', 'แท๊บ'], 'ดับเบิลยู': ['ดับเบิ้ลยู', 'ดับเบิลยู'], 'สระ อ': ['สระ อ', 'สระอ'], 'แล้ว ': ['แล้ว... ', 'แล้ว, '],
       'มณโฑ': ['มนโท'], 'ฤๅษี': ['รือสี'], 'ปฏัก': ['ปะตัก'], 'เณร': ['เนน'], 'Numpad': ['นัมแพด'], 'วรรณยุกต์': ['วันนะยุก', 'วรรณยุกต์'],
       'ฌอ เฌอ': ['ชอ เชอ'], 'ผู้เฒ่า': ['ผู้เถ้า'], 'ฎอ ชฎา': ['ดอ ชะดา'], 'จุฬา': ['จุลา'], 'ประภาคาร': ['ประพาคาน']}
def write(e, n):  # คำที่โมเดลอ่านเพี้ยน สลับวิธีเขียนไปตามรอบสุ่ม
    t = e[3]
    for k, v in SAY.items(): t = t.replace(k, v[n % len(v)])
    return (LEAD if e[0] in SHORT else '') + t

def rank(r, mid):  # ตรงคำก่อน แล้วค่อยดูเสียงสูงต่ำเหมือนต้นแบบ พูดเร็วกว่าแบบอื่นโดนหักมากกว่าพูดช้า
    long = np.log2(r['sec'] / mid); return r['same'] - .25 * min(r['nll'], 4) - .06 * max(0, r['off'] - 2) - .5 * max(0, long - .8, -long - .1)

def push(n):
    run = lambda *c: subprocess.run(c, capture_output=True, text=True)
    msg = f'เสียงพูดชุดใหม่ {n} เสียง (S20)\n\n' + os.environ.get('VOICE_TRAILER', '')
    run('git', 'add', OUT); run('git', 'commit', '-m', msg, '--', OUT)
    for i in range(4):
        r = run('git', 'push', '-u', 'origin', 'HEAD')
        if not r.returncode: return print(f'-- push แล้ว {n}', flush=True)
        time.sleep(2 ** (i + 1))
    print('-- push ไม่ได้: ' + r.stderr[-200:], flush=True)

os.makedirs(OUT, exist_ok=True)
for i, e in enumerate(todo):
    t0, old = time.time(), index.get(e[0], {}); first = old.get('next', 1) if e[0] in redo else 1; tries = []
    for s in range(first, first + (max(a.seeds, 14) if e[3].startswith('สระ') else a.seeds)):
        torch.manual_seed(s * 7919 + sum(map(ord, e[0])))
        w = tts.generate(text=write(e, s), reference_wav_path=f'drafts/voice/{e[4]}.flac', cfg_value=2.0,
            inference_timesteps=10, max_len=80, retry_badcase=False)  # เลือกแบบที่ดีเองข้างล่าง ไม่ให้มันวนทำซ้ำเอง
        if len(np.ravel(w)) < .15 * SR: continue
        w = np.asarray(w, dtype=np.float32).squeeze(); whole = None
        if e[0] in SHORT:
            two = cut(w)
            if not two: continue
            whole, w = w, two[1]
        w = trim(w); tries.append((judge(w, e, whole), w))
        good = [t for t, _ in tries if t['same'] == 1 and t['nll'] < .5 and t['off'] < 2]
        if len(good) >= a.good: break
    if not tries: print(f'{i + 1}/{len(todo)} {e[0]} ไม่ได้เสียงเลย ลอง --redo', flush=True); continue
    mid = float(np.median([r['sec'] for r, _ in tries]))
    best = sorted(tries, key=lambda t: -rank(t[0], mid)); r = best[0][0]
    best = best[:1] + [t for t in best[1:3] if t[0]['same'] >= r['same'] - .2]; drop(e[0])
    for n, (_, w) in enumerate(best, 1):
        w = librosa.resample(w, orig_sr=SR, target_sr=RATE); f = f'{OUT}/{e[0]}.flac'
        if n == 1: sf.write(f, w, RATE, subtype='PCM_16'); continue
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-i', 'pipe:0', '-c:a', 'libopus', '-b:a', '64k',
            f'{OUT}/{e[0]}.{n}.ogg'], input=w.astype('<f4').tobytes(), check=True)
    if os.path.exists(INDEX): index = json.load(open(INDEX, encoding='utf8'))  # ระหว่างทำ ผู้ใช้อาจส่งผลฟังมาจดไว้แล้ว
    index[e[0]] = dict(alts=len(best), group=e[1], show=e[2], say=e[3], who=e[4], next=s + 1, **r)
    save(); note = ' '.join(str(r[k]) for k in ('same', 'nll', 'off', 'sec'))
    print(f"{i + 1}/{len(todo)} {e[0]} {e[3]} -> {r['heard']}  ตรง เดายาก เพี้ยน(ครึ่งเสียง) วินาที: {note}  ใช้ {time.time() - t0:.0f}s", flush=True)
    if a.push and (i + 1) % a.push == 0: push(len(index))
if a.push: push(len(index))
print('ครบแล้ว', flush=True)
