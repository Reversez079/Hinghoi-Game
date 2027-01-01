# ลองเสียงใหม่ของวิบกับวับ: สร้างเสียงต้นแบบจากคำบรรยาย แล้วให้พูดประโยคในเกมด้วยเสียงนั้น  เสียงสังเคราะห์ ไม่เลียนเสียงคนจริง
#   python3 tools/voice-try.py   ได้ drafts/voice/try/<ชื่อ>.flac (ต้นแบบ) และ <ชื่อ>-<เลข>.flac  ทำต่อจากที่ค้างได้
#   เลือกแล้วคัดลอกต้นแบบทับ drafts/voice/wib.flac หรือ wab.flac แล้วทำเสียงใหม่ด้วย tools/voice-make.py
import difflib, json, os, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.dont_write_bytecode = True; sys.path[:0] = ['drafts/voice', 'tools']
from tries import SAY, VOICES
OUT, NOTE = 'drafts/voice/try', 'drafts/voice/try/index.json'; os.makedirs(OUT, exist_ok=True)
note = json.load(open(NOTE, encoding='utf8')) if os.path.exists(NOTE) else {}
from voice_kit import SR, doubt, flat, hear, np, pitch, librosa, sf, torch, trim, tts

@torch.inference_mode()
def best(text, want, seeds, **k):  # สุ่มหลายแบบ เลือกแบบที่หูฟังได้ยินตรงที่สุด
    got = []
    for s in seeds:
        torch.manual_seed(s); w = np.asarray(tts.generate(text=text, cfg_value=2.0, inference_timesteps=10, max_len=120, retry_badcase=False, **k), dtype=np.float32).squeeze()
        if len(np.ravel(w)) < .3 * SR: continue
        w = trim(w); heard, enc = hear(w); same = max(difflib.SequenceMatcher(None, flat(heard), flat(t)).ratio() for t in want)
        got.append((same - .25 * min(doubt(enc, want[0]), 4), same, heard, w))
        if same == 1 and got[-1][0] > .9: break
    return max(got, key=lambda g: g[0])

def keep(name, r):
    sf.write(f'{OUT}/{name}.flac', librosa.resample(r[3], orig_sr=SR, target_sr=24000), 24000, subtype='PCM_16')
    hz = pitch(librosa.resample(r[3], orig_sr=SR, target_sr=16000), 16000)
    note[name] = dict(heard=r[2], same=round(r[1], 2), hz=round(hz), sec=round(len(r[3]) / SR, 2)); json.dump(note, open(NOTE, 'w', encoding='utf8'), ensure_ascii=False, indent=0)
    print(name, note[name], flush=True)

for n, (name, who, _, how, line) in enumerate(VOICES):
    ref = f'{OUT}/{name}.flac'
    if name not in note: keep(name, best(f'({how}){line}', [line], range(n * 100 + 1, n * 100 + 4)))
    for i, (show, say) in enumerate(SAY[who]):
        if f'{name}-{i}' not in note: keep(f'{name}-{i}', best(say, [say, show], range(1, 4), reference_wav_path=ref))
print('ครบแล้ว', flush=True)
