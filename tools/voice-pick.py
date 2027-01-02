# ลองเสียงที่ผู้ใช้เลือกกับประโยคในเกม: คุมความเร็วและช่องไฟ  รันในโฟลเดอร์ที่มี voices/ จาก voice-design.py ได้ pick2/listen.html
#   หยุดกลางคันแล้วรันใหม่ได้ ไฟล์ที่เสร็จแล้วจะข้าม
import os, sys
import numpy as np, librosa, soundfile as sf
from scipy.signal import butter, sosfiltfilt
from scipy.ndimage import map_coordinates
for s in (sys.stdout, sys.stderr): s.reconfigure(encoding='utf-8', errors='replace')
OUT, OLD, TAKES, GAP = 'pick2', 'pick', 6, .17  # GAP = ช่วงเงียบกลางประโยคยาวสุด (วินาที) ก่อนทำให้ช้าลง
WHO = {  # ต้นแบบ, คำที่ต้นแบบพูด, ความเร็ว (น้อยกว่า 1 = ช้าลง), (ที่เห็น, ที่พูด)
    'wib': ('clear/wib-d-ref.wav', 'สวัสดี เราชื่อวิบ วันนี้มาฝึกใช้เมาส์ด้วยกัน ค่อยทำตามไปทีละขั้นตอน', 1,
            [('ปลุกดอกไม้ให้ตื่น', 'ปลุกดอกไม้ให้ตื่น'), ('กดค้าง แล้วลาก', 'กดค้าง แล้วลาก'), ('พาช่างขึ้นลิฟต์', 'พาช่างขึ้นลิฟต์'), ('ทำเป็นแล้ว หมุนล้อเมาส์', 'ทำเป็นแล้ว หมุนล้อเมาส์')]),
    'wab': ('clear/wab-a-ref.wav', 'สวัสดี เราชื่อวับ วันนี้มาฝึกพิมพ์ด้วยกัน ค่อยทำตามไปทีละขั้นตอน', 1,
            [('จำที่อยู่ แล้วพิมพ์เอง', 'จำที่อยู่ แล้วพิมพ์เอง'), ('กด 1 ที เพื่อส่งคำ', 'กดหนึ่งที เพื่อส่งคำ'), ('กด Shift ค้าง แล้วกด A', 'กด Shift ค้าง แล้วกด A'), ('ปุ่ม Enter อยู่ขวามือ', 'ปุ่ม Enter อยู่ขวามือ')])}
REDO = {'wab2'}  # ประโยคที่สุ่มใหม่ ที่เหลือใช้เสียงเดิมแล้วแก้ช่องไฟ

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

def loud(w):  # ดังเท่ากันทุกประโยค (เท่าไฟล์ในเกม) ลดทั้งเกมที่ sound.voice ใน js/config.js
    r = librosa.feature.rms(y=w, frame_length=2048, hop_length=512)[0]; w = w * 10 ** (-19 / 20) / np.sqrt(np.mean(r[r > r.max() * .15] ** 2)); return w * min(1, .94 / np.abs(w).max())

TONE = {'wib': (0, False), 'wab': (0, False)}  # เสียงผู้ใหญ่ชุดใหม่ใช้ตามที่ผู้ใช้ฟังแล้วเลือก ไม่ปรับ: (ต่ำลงกี่ครึ่งเสียง, ลดความแหลม)
def soft(w, sr, k=.55): return w - k * sosfiltfilt(butter(2, 3000, 'high', fs=sr, output='sos'), w)  # เหนือ 3000 Hz เบาลงราว 7 dB
def shape(w, sr, semi, rate):  # ลดความสูง (ครึ่งเสียง) และปรับความเร็วแบบเปลี่ยนไปตามเวลา semi กับ rate ยาวเท่า w
    low = np.cumsum(2 ** (semi / 12)); out = np.cumsum(1 / rate)  # ตัวอย่างที่ k อยู่ตรงไหนหลังทำให้ทุ้ม และหลังปรับความเร็ว
    x = map_coordinates(w, [np.interp(np.arange(int(low[-1])), low, np.arange(len(w)))], order=3, mode='nearest')
    n = int(.04 * sr) // 2 * 2; h, s = n // 2, int(.01 * sr); win = np.hanning(n + 1)[:n]; x = np.concatenate([np.zeros(s), x, np.zeros(n * 2 + s)])
    k = int((out[-1] - h) / h); y = np.zeros(k * h + n); at = s
    for i in range(k):
        if i:
            mid = s + int(np.interp(i * h, out, low)); want = x[at + h:at + h + n]; area = x[mid - s:mid + s + n]
            power = np.sqrt(np.convolve(area ** 2, np.ones(n), 'valid') + 1e-6); at = mid - s + int(np.argmax(np.correlate(area, want, 'valid') / power))
        y[i * h:i * h + n] += x[at:at + n] * win
    return y
def tail(w, sr):  # ท้ายประโยคสูงและลากกว่าต้นประโยคเท่าไร: (เริ่มเสียง, จบเสียง, สูงกว่ากี่ครึ่งเสียง, เริ่มเสียงยาวช่วงสุดท้าย) หน่วยวินาที
    p, v, _ = librosa.pyin(librosa.resample(w, orig_sr=sr, target_sr=16000), fmin=70, fmax=700, sr=16000, hop_length=160); i = np.flatnonzero(v)
    if len(i) < 15: return None
    a, b = i[0], i[-1] + 1; cut = lambda x, y: p[int(a + (b - a) * x):int(a + (b - a) * y)]; mid = lambda q: np.nanmedian(q) if np.isfinite(q).any() else np.nanmedian(p)
    last = i[np.flatnonzero(np.diff(i, prepend=-9) > 2)[-1]]; return a / 100, b / 100, float(12 * np.log2(mid(cut(.7, 1)) / mid(cut(0, .5)))), last / 100
def level(w, sr):  # ความดังทุก 10 ms เทียบจุดดังสุด (dB) เกลี่ย 30 ms
    h = sr // 100; n = len(w) // h; e = np.convolve(np.mean(w[:n * h].reshape(n, h) ** 2, 1), np.ones(3) / 3, 'same'); return 10 * np.log10(e / e.max() + 1e-9)
def last(w, sr):  # คำท้าย: (เริ่ม, จบ, เวลาที่เสียงค่อย ๆ จาง) วินาที  จางสั้นมาก = ฟังเหมือนถูกตัด
    e = level(w, sr); on = np.flatnonzero(e > -38); b = k = on[-1]; top = e[k]
    while k > on[0]:
        k -= 1; top = max(top, e[k])
        if e[k] < top - 9 and top > -18: break
    return k / 100, b / 100, (b - np.flatnonzero(e > -12)[-1]) / 100
def finish(who, w, sr, tone=None, live=None, pace=1, aim=None, grow=None):  # จากไฟล์ใน full/raw เป็นเสียงที่ใช้จริง: ช่องไฟ ความสูง ความเร็ว คำท้าย ความแหลม ความดัง
    # live = คำท้ายลากเสียงได้ (ชี้ ลง) ไม่ใช่คำตาย (ลาก ครบ)  None = ไม่แตะคำท้าย  pace = คูณความเร็ว
    # aim = ความสูงที่ต้องการ (Hz) ลดให้ถึงแต่ไม่เกิน 4 ครึ่งเสียง  ลดเท่ากันทุกไฟล์ไม่พอ เพราะเครื่องพูดแต่ละประโยคสูงไม่เท่ากัน
    semi, mild = tone or TONE[who]; w = tighten(w.astype(np.float64), sr)
    if aim: semi = float(np.clip(12 * np.log2(max(pitch(w, sr), 40) / aim), 0, 4))
    t = np.arange(len(w)) / sr; speed = WHO[who][2] * pace; rate = np.full(len(w), speed)
    if live is not None:
        a, b, _ = last(w, sr); want = .36 if live else .3; a = max(a, b - .4); more = np.clip(want / max((b - a) / speed, .05), 1, 1.3) if grow is None else grow; rate /= 1 + np.clip((t - a) / .05, 0, 1) * (t < b + .02) * (more - 1)  # คำท้ายสั้นไป ยืดได้ถึง 30%
    w = shape(w, sr, np.full(len(w), float(semi)), rate); w = soft(w, sr, .55 if mild is True else mild) if mild else w
    if live:
        _, b, fade = last(w, sr)
        if fade < .09: m = int(.11 * sr); z = min(len(w), int((b + .01) * sr)); w[z - m:z] *= np.cos(np.linspace(0, np.pi / 2, m)) ** .8; w[z:] = 0  # จบห้วน ให้ค่อย ๆ จาง
    return loud(np.concatenate([w, np.zeros(int(.08 * sr))]))

def quiet(w, sr):  # ช่วงเงียบกลางประโยค [(เริ่ม, จบ)] ที่ยาวเกิน 0.06 วินาที (สั้นกว่านั้นคือเสียงกักของพยัญชนะ)
    h = sr // 200; e = np.sqrt(np.convolve(w ** 2, np.ones(h * 2) / (h * 2), 'same')[::h] + 1e-12); on = np.flatnonzero(e > e.max() * .03)
    return [(a * h, b * h) for a, b in zip(on, on[1:]) if (b - a) * h > .06 * sr]
def tighten(w, sr):  # ย่อช่วงเงียบที่ยาวเกิน GAP ให้เหลือ GAP ตัดตรงกลางแล้วเชื่อมให้เนียน
    keep, f = int(GAP * sr), int(.01 * sr); ramp = np.linspace(0, 1, f)
    for a, b in reversed(quiet(w, sr)):
        if b - a > keep:
            l, m = w[:a + keep // 2 + f // 2].copy(), w[b - keep // 2 - f // 2:].copy(); join = l[-f:] * (1 - ramp) + m[:f] * ramp; w = np.concatenate([l[:-f], join, m[f:]])
    return w
gaps = lambda w, sr: [round(float(b - a) / sr, 2) for a, b in quiet(w, sr)]

def pitch(w, sr):
    p, v, _ = librosa.pyin(librosa.resample(w, orig_sr=sr, target_sr=16000), fmin=70, fmax=700, sr=16000); return float(np.median(p[v])) if v.any() else 0
def trim(w, sr):
    _, (a, b) = librosa.effects.trim(w, top_db=50); w = w[max(0, a - int(.08 * sr)):b + int(.12 * sr)]; return w * (.9 / max(abs(w).max(), 1e-6))

def before(who, i, rate):  # ไฟล์ก่อนแก้: ความเร็วนี้ถ้ามี ไม่มีก็ความเร็วปกติ
    f = f'{OLD}/{who}{i}-{rate}.wav'; return f if os.path.exists(f) else f'{OLD}/{who}{i}-1.wav'

def page():
    row = ''
    for who, (_, _, rate, says) in WHO.items():
        row += f"<h2>{'วิบ ค แบบ 1 ช้าลง 8%' if who == 'wib' else 'วับ ค แบบ 1 ช้าลง 13%'}</h2><table><tr><th></th><th>หลังแก้ช่องไฟ</th><th>ก่อนแก้</th></tr>"
        for i, (show, _) in enumerate(says):
            row += f'<tr><td>{show}</td>' + ''.join(f'<td><audio controls preload="none" src="{f}"></audio></td>' for f in (f'{who}{i}.wav', '../' + before(who, i, rate))) + '</tr>'
        row += '</table>'
    css = 'body{font:18px/1.6 system-ui,sans-serif;max-width:1000px;margin:auto;padding:20px;background:#f6efe0;color:#33283f}td,th{padding:6px 12px;text-align:left}audio{width:280px}'
    with open(f'{OUT}/listen.html', 'w', encoding='utf-8') as f: f.write(f'<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>แก้ช่องไฟ</title><style>{css}</style><h1>แก้ช่องไฟการพูด</h1>{row}</html>')

def choose(who, i, rate):  # สุ่มหลายแบบ: เสียงใกล้ต้นแบบ และช่วงเงียบสั้น
    from voxcpm import VoxCPM
    model = next((d for d in ('model', '../model') if os.path.exists(d + '/config.json')), 'openbmb/VoxCPM2')
    tts = VoxCPM.from_pretrained(model, load_denoiser=False, optimize=False); sr = tts.tts_model.sample_rate; ref, said, _, says = WHO[who]
    base, got = pitch(*librosa.load(ref, sr=None)), []
    for _ in range(TAKES):
        w = np.asarray(tts.generate(text=says[i][1], reference_wav_path=ref, prompt_wav_path=ref, prompt_text=said, cfg_value=2.5, inference_timesteps=20), dtype=np.float64).squeeze()
        w = trim(w, sr); off = abs(12 * np.log2(max(pitch(w, sr), 40) / base)); g = gaps(w, sr); got.append((off + 8 * max(0, max(g, default=0) - .2), w))
        print(f'  {who}{i} เพี้ยน {off:.1f} ครึ่งเสียง  เงียบ {g}  ยาว {len(w) / sr:.1f}', flush=True)
    return min(got, key=lambda g: g[0])[1], sr

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for who, (_, _, rate, says) in WHO.items():
        for i, (show, _) in enumerate(says):
            f = f'{OUT}/{who}{i}.wav'
            if os.path.exists(f): continue
            w, sr = choose(who, i, rate) if f'{who}{i}' in REDO else librosa.load(f'{OLD}/{who}{i}-1.wav', sr=None)
            was, old = gaps(w, sr), librosa.load(before(who, i, rate), sr=None); w = slow(tighten(w.astype(np.float64), sr), sr, rate); sf.write(f, w, sr)
            print(f'{who}{i} {show}  เงียบในไฟล์เดิม {gaps(*old)}  ตัวที่ใช้ {was} -> {gaps(w, sr)}  ยาว {len(old[0]) / sr:.2f} -> {len(w) / sr:.2f}', flush=True)
    page(); print('เสร็จแล้ว ' + os.path.abspath(f'{OUT}/listen.html'))
