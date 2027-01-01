# ทำประโยคที่พูดแปลกใหม่ ด้วยวิธีเขียนหลายแบบ ให้ผู้ใช้ฟังแล้วเลือก  รันในโฟลเดอร์เดียวกับ voice-pick.py ได้ say/listen.html
#   แก้ JOBS แล้วรัน  ห้ามใส่เว้นวรรคที่ไม่มีในประโยคจริง เครื่องจะพูดขาดเป็นท่อน
import importlib.util, os, sys
import numpy as np, librosa, soundfile as sf
spec = importlib.util.spec_from_file_location('pick', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice-pick.py')); P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
OUT, TAKES = 'say', 5
JOBS = [('wib', 's2z2', 'พาช่างขึ้นลิฟต์', ['พาช่างขึ้นลิฟต์', 'พาช่างขึ้นลิฟท์', 'พาช่างขึ้นลิฟ'])]  # ใครพูด, รหัส, ที่เห็น, วิธีเขียนให้เครื่องอ่าน

def dips(w, sr):  # ความสะดุด: เวลารวมกลางประโยคที่เสียงเบากว่า 12% ของจุดดังสุด (วินาที)
    h = sr // 200; e = np.sqrt(np.convolve(w ** 2, np.ones(h * 4) / (h * 4), 'same')[::h] + 1e-12); on = np.flatnonzero(e > e.max() * .12); return float((on[-1] - on[0] + 1 - len(on)) * h / sr)

os.makedirs(OUT, exist_ok=True)
from voxcpm import VoxCPM
model = next((d for d in ('model', '../model') if os.path.exists(d + '/config.json')), 'openbmb/VoxCPM2')
tts = VoxCPM.from_pretrained(model, load_denoiser=False, optimize=False); sr = tts.tts_model.sample_rate; body = ''
for who, id, show, ways in JOBS:
    ref, said, rate, _ = P.WHO[who]; base = P.pitch(*librosa.load(ref, sr=None)); all = []
    for k, way in enumerate(ways):
        for n in range(TAKES):
            w = np.asarray(tts.generate(text=way, reference_wav_path=ref, prompt_wav_path=ref, prompt_text=said, cfg_value=2.5, inference_timesteps=20), dtype=np.float64).squeeze()
            w = P.trim(w, sr); off = abs(12 * np.log2(max(P.pitch(w, sr), 40) / base)); all.append([off, dips(w, sr), len(w) / sr, k, w])
            print(f'{id} {"กขค"[k]}{n + 1} เพี้ยน {off:.1f} ครึ่งเสียง  สะดุด {all[-1][1]:.2f}  ยาว {all[-1][2]:.2f}', flush=True)
    mid = float(np.median([a[2] for a in all])); cost = lambda a: max(0, a[0] - 1) + 15 * a[1] + 6 * abs(np.log2(a[2] / mid))
    body += f'<h2>{show}</h2>'
    for k, way in enumerate(ways):
        for n, a in enumerate(sorted((a for a in all if a[3] == k), key=cost)[:2], 1):
            f = f'{id}-{k}{n}.wav'; sf.write(f'{OUT}/{f}', P.slow(P.tighten(a[4], sr), sr, rate), sr); print('เลือก', f, [round(float(x), 2) for x in a[:3]], flush=True)
            body += f'<p>{"กขค"[k]} {n}<br><audio controls preload="none" src="{f}"></audio></p>'
css = 'body{font:20px/1.6 system-ui,sans-serif;max-width:900px;margin:auto;padding:20px;background:#f6efe0;color:#33283f}p{display:inline-block;margin:8px 20px 8px 0}'
with open(f'{OUT}/listen.html', 'w', encoding='utf-8') as f: f.write(f'<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>เลือกเสียง</title><style>{css}</style>{body}</html>')
print('เสร็จแล้ว ' + os.path.abspath(f'{OUT}/listen.html'))
