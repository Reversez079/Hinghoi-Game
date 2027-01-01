# ลองเสียงที่ผู้ใช้เลือกกับประโยคในเกม และเทียบความเร็วของวับ  รันในโฟลเดอร์ที่มี voices/ จาก voice-design.py ได้ pick/listen.html
#   หยุดกลางคันแล้วรันใหม่ได้ ไฟล์ที่เสร็จแล้วจะข้าม
import os, sys
import numpy as np, librosa, soundfile as sf
for s in (sys.stdout, sys.stderr): s.reconfigure(encoding='utf-8', errors='replace')
OUT, TAKES = 'pick', 3
WHO = {  # ต้นแบบ, คำที่ต้นแบบพูด, ความเร็วที่ให้เทียบ (น้อยกว่า 1 = ช้าลง), (ที่เห็น, ที่พูด)
    'wib': ('voices/wib-c1.wav', 'เย้! สวัสดี เราชื่อวิบ มาปลุกเมืองด้วยกันนะ ไปกันเลย!', [1],
            [('ปลุกดอกไม้ให้ตื่น', 'ปลุกดอกไม้ให้ตื่น'), ('กดค้าง แล้วลาก', 'กดค้าง แล้วลาก'), ('พาช่างขึ้นลิฟต์', 'พาช่าง ขึ้นลิฟต์'), ('ทำเป็นแล้ว หมุนล้อเมาส์', 'ทำเป็นแล้ว หมุนล้อเมาส์')]),
    'wab': ('voices/wab-c1.wav', 'เย้! สวัสดี เราชื่อวับ มาฝึกพิมพ์ด้วยกันนะ ไปกันเลย!', [1, .93, .87],
            [('จำที่อยู่ แล้วพิมพ์เอง', 'จำที่อยู่ แล้วพิมพ์เอง'), ('กด 1 ที เพื่อส่งคำ', 'กดหนึ่งที เพื่อส่งคำ'), ('กด Shift ค้าง แล้วกด A', 'กด Shift ค้าง แล้วกด A'), ('ปุ่ม Enter อยู่ขวามือ', 'ปุ่ม Enter อยู่ขวามือ')])}
NAME = {1: 'ปกติ', .93: 'ช้าลงนิดเดียว (7%)', .87: 'ช้าลงอีกหน่อย (13%)'}

def slow(w, sr, rate):  # ยืดเวลาโดยเสียงไม่ทุ้มลง (WSOLA): ต่อชิ้นสั้น ๆ ตรงที่คลื่นเข้ากันที่สุด
    if rate == 1: return w
    n = int(.04 * sr) // 2 * 2; h, s = n // 2, int(.01 * sr); win = np.hanning(n + 1)[:n]; w = np.concatenate([np.zeros(s), w, np.zeros(n * 2 + s)])
    k = int((len(w) - 2 * n - 2 * s) / (h * rate)); out = np.zeros(k * h + n); at = s
    for i in range(k):
        if i:
            mid = s + int(i * h * rate); want = w[at + h:at + h + n]; area = w[mid - s:mid + s + n]
            power = np.sqrt(np.convolve(area ** 2, np.ones(n), 'valid') + 1e-6); at = mid - s + int(np.argmax(np.correlate(area, want, 'valid') / power))
        out[i * h:i * h + n] += w[at:at + n] * win
    return out

def pitch(w, sr):
    p, v, _ = librosa.pyin(librosa.resample(w, orig_sr=sr, target_sr=16000), fmin=80, fmax=700, sr=16000); return float(np.median(p[v])) if v.any() else 0
def trim(w, sr):
    _, (a, b) = librosa.effects.trim(w, top_db=38); w = w[max(0, a - int(.04 * sr)):b + int(.12 * sr)]; return w * (.9 / max(abs(w).max(), 1e-6))

def page():
    row = ''
    for who, (ref, _, rates, says) in WHO.items():
        row += f"<h2>{'วิบ ค แบบ 1' if who == 'wib' else 'วับ ค แบบ 1'}</h2><table><tr><th></th>" + ''.join(f'<th>{NAME[r]}</th>' for r in rates) + '</tr>'
        for i, (show, _) in enumerate(says):
            row += f'<tr><td>{show}</td>' + ''.join(f'<td><audio controls preload="none" src="{who}{i}-{r}.wav"></audio></td>' for r in rates) + '</tr>'
        row += '</table>'
    css = 'body{font:18px/1.6 system-ui,sans-serif;max-width:1150px;margin:auto;padding:20px;background:#f6efe0;color:#33283f}td,th{padding:6px 12px;text-align:left}audio{width:260px}'
    with open(f'{OUT}/listen.html', 'w', encoding='utf-8') as f: f.write(f'<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>วิบกับวับที่เลือก</title><style>{css}</style><h1>วิบกับวับที่เลือก</h1>{row}</html>')

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    todo = [(w, i) for w, c in WHO.items() for i in range(len(c[3])) if not all(os.path.exists(f'{OUT}/{w}{i}-{r}.wav') for r in c[2])]
    if todo:
        from voxcpm import VoxCPM
        model = next((d for d in ('model', '../model') if os.path.exists(d + '/config.json')), 'openbmb/VoxCPM2')
        tts = VoxCPM.from_pretrained(model, load_denoiser=False, optimize=False); sr = tts.tts_model.sample_rate
        base = {w: pitch(*librosa.load(c[0], sr=None)) for w, c in WHO.items()}
    for who, i in todo:  # สุ่มหลายแบบ เก็บแบบที่เสียงสูงต่ำใกล้ต้นแบบที่สุด
        ref, said, rates, says = WHO[who]; got = []
        for _ in range(TAKES):
            w = np.asarray(tts.generate(text=says[i][1], reference_wav_path=ref, prompt_wav_path=ref, prompt_text=said, cfg_value=2.5, inference_timesteps=20), dtype=np.float64).squeeze()
            w = trim(w, sr); got.append((abs(12 * np.log2(max(pitch(w, sr), 40) / base[who])), w))
        off, w = min(got, key=lambda g: g[0])
        for r in rates: sf.write(f'{OUT}/{who}{i}-{r}.wav', slow(w, sr, r), sr)
        print(who, i, says[i][0], 'เพี้ยนจากต้นแบบ(ครึ่งเสียง)', [round(g[0], 1) for g in got], f'{len(w) / sr:.1f} วินาที', flush=True)
    page(); print('เสร็จแล้ว ' + os.path.abspath(f'{OUT}/listen.html'))
