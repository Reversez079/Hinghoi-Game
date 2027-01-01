# คำที่อาจอ่านไม่ชัด: ทำประโยคละ 3 แบบ (เขียนให้โมเดลอ่านต่างกัน) ให้ผู้ใช้ฟังเลือกก่อนทำทั้งชุด  รายการอยู่ WORDS ใน drafts/voice/tries.py
#   python3 tools/voice-words.py         ทำเสียงลง drafts/voice/words/ ทำต่อจากที่ค้างได้
#   python3 tools/voice-words.py --page  หน้าให้กดฟัง drafts/voice/words.html (ใช้หน้าเดียวกับ voice-page.py)
import base64, difflib, json, os, re, subprocess, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.dont_write_bytecode = True; sys.path[:0] = ['drafts/voice', 'tools']
from tries import WORDS
OUT, NOTE = 'drafts/voice/words', 'drafts/voice/words/index.json'; os.makedirs(OUT, exist_ok=True)
note = json.load(open(NOTE, encoding='utf8')) if os.path.exists(NOTE) else {}
LINE = {m[1]: (m[3], 'wib' if m[2] == 'วิบ' else 'wab') for m in re.finditer(r'^\| ([\w-]+) \| (วิบ|วับ) \| (.+?) \|', open('docs/voice-lines.md', encoding='utf8').read(), re.M)}
assert all(w in LINE[i][0] for i, w, _ in WORDS), [i for i, w, _ in WORDS if w not in LINE[i][0]]

if '--page' in sys.argv:
    MP3 = '-ac 1 -map_metadata -1 -c:a libmp3lame -b:a 24k -ar 24000 -write_xing 0 -id3v2_version 0 -f mp3 pipe:1'.split()
    mp3 = lambda f: 'data:audio/mpeg;base64,' + base64.b64encode(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, *MP3], capture_output=True, check=True).stdout).decode()
    items = [dict(id=i, v=1, odd=False, say=LINE[i][0], show=f'คำว่า {w}', who=LINE[i][1], group='วิบ' if LINE[i][1] == 'wib' else 'วับ',
                  src=[mp3(f'{OUT}/{i}.{n}.flac') for n in range(3)]) for i, w, _ in WORDS if f'{i}.2' in note]
    data = json.dumps(dict(items=items, groups=['วับ', 'วิบ'], done=0), ensure_ascii=False).replace('</', '<\\/')
    page = open('tools/voice-page.html', encoding='utf8').read().replace('/*DATA*/null', data).replace('hinghoi-voice-2', 'hinghoi-words-4')
    open('drafts/voice/words.html', 'w', encoding='utf8').write(page); sys.exit(print(f'{len(items)} ประโยค {len(page) / 1e6:.2f} MB'))

from voice_kit import LEAD, SAID, SR, cut, doubt, flat, hear, librosa, np, sf, torch, trim, tts
@torch.inference_mode()
def one(text, want, seed, who):
    torch.manual_seed(seed); w = np.asarray(tts.generate(text=LEAD + text, reference_wav_path=f'drafts/voice/{who}.flac', cfg_value=2.0, inference_timesteps=10,
        max_len=100, retry_badcase=False), dtype=np.float32).squeeze(); two = cut(w)  # พูดประโยคนำก่อน แล้วตัดเอาท้าย
    if not two: return 0, -9, '', w
    heard, enc = hear(w); return max(difflib.SequenceMatcher(None, flat(heard), flat(SAID + t)).ratio() for t in want), -min(doubt(enc, SAID + t) for t in want), heard, trim(two[1])

for k, (i, word, ways) in enumerate(WORDS):
    say, who = LINE[i]; want = list(dict.fromkeys([say] + [say.replace(word, x.split('@')[0]) for x in ways]))
    for n, (x, _, fast) in enumerate(w.partition('@') for w in ways):
        if f'{i}.{n}' in note: continue
        r = (-1, 0)
        for seed in range(4):
            r = max(r, one(say.replace(word, x), want, 5000 + k * 100 + n * 10 + seed, who), key=lambda t: t[:2])
            if r[0] >= .99 and r[1] > -.3: break
        if fast: r = (*r[:3], np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-i', 'pipe:0', '-af', f'atempo={fast}',
            '-f', 'f32le', 'pipe:1'], input=r[3].astype('<f4').tobytes(), capture_output=True, check=True).stdout, dtype='<f4'))
        sf.write(f'{OUT}/{i}.{n}.flac', librosa.resample(r[3], orig_sr=SR, target_sr=24000), 24000, subtype='PCM_16')
        note[f'{i}.{n}'] = dict(way=x, fast=fast, heard=r[2], sec=round(len(r[3]) / SR, 2), same=round(r[0], 2), nll=round(-r[1], 2)); json.dump(note, open(NOTE, 'w', encoding='utf8'), ensure_ascii=False, indent=0)
        print(f'{i}.{n}', note[f'{i}.{n}'], flush=True)
print('ครบแล้ว', flush=True)
