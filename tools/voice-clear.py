# ออกแบบเสียงใหม่ เน้นพูดไทยชัด ไม่ต้องเป็นเด็ก: python voice-clear.py --minutes 9  ได้ clear/listen.html (หยุดแล้วรันใหม่ ทำต่อได้)
#   ต้นแบบพูดเรียบ จบประโยคเสียงกลาง ไม่ตื่นเต้น เพราะประโยคอื่นจะพูดตามจังหวะและท้ายเสียงของต้นแบบ
import argparse, importlib.util, json, os, time
import numpy as np, librosa, soundfile as sf
spec = importlib.util.spec_from_file_location('pick', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice-pick.py')); P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
ap = argparse.ArgumentParser(); ap.add_argument('--minutes', type=int, default=9); ap.add_argument('--only', default=''); a = ap.parse_args(); os.makedirs('clear', exist_ok=True)
BASE = ' Native Thai speaker, standard Central Thai, very clear articulation of every syllable and final consonant, calm steady pace, even volume, studio recording, no background noise'
WHO = {'wib': ('วิบ (ผู้หญิง)', 'สวัสดี เราชื่อวิบ วันนี้มาฝึกใช้เมาส์ด้วยกัน ค่อยทำตามไปทีละขั้นตอน', (150, 330), [
    ('a', 'ครูประถม อบอุ่น', 'A warm adult female primary school teacher, medium pitch, friendly and patient.'),
    ('b', 'ผู้ประกาศข่าว', 'A professional adult female Thai news announcer, medium-low pitch, crisp and confident.'),
    ('c', 'คนอ่านหนังสือเสียง', 'An adult female audiobook narrator, soft low gentle voice, smooth and relaxed.'),
    ('d', 'เสียงแนะนำในแอป', 'A young adult female voice assistant, medium pitch, clean, neutral and pleasant.'),
    ('e', 'พิธีกรใจดี', 'A cheerful adult female educational TV host, medium pitch, light smile in the voice.')],
    [('ปลุกดอกไม้ให้ตื่น',) * 2, ('กดค้าง แล้วลาก',) * 2, ('ปลายลูกศร คือจุดที่ชี้',) * 2, ('ทำเป็นแล้ว เปิดแฟ้ม เลื่อนหา และลบไฟล์',) * 2]),
  'wab': ('วับ (ผู้ชาย)', 'สวัสดี เราชื่อวับ วันนี้มาฝึกพิมพ์ด้วยกัน ค่อยทำตามไปทีละขั้นตอน', (85, 190), [
    ('a', 'ครูประถม ใจดี', 'A warm adult male primary school teacher, medium pitch, friendly and patient.'),
    ('b', 'ผู้ประกาศข่าว', 'A professional adult male Thai news announcer, medium-low pitch, crisp and confident.'),
    ('c', 'คนอ่านหนังสือเสียง', 'An adult male audiobook narrator, soft low gentle voice, smooth and relaxed.'),
    ('d', 'เสียงแนะนำในแอป', 'A young adult male voice assistant, medium pitch, clean, neutral and pleasant.'),
    ('e', 'พิธีกรใจดี', 'A cheerful adult male educational TV host, medium pitch, light smile in the voice.')],
    [('กดรหัสตามจอ',) * 2, ('กด Ctrl ค้าง แล้วกด C', 'กดคอนโทรลค้าง แล้วกดซี'), ('ปุ่ม Spacebar คือปุ่มยาวที่สุด', 'ปุ่มสเปซบาร์ คือปุ่มยาวที่สุด'), ('ค้างไว้ แล้วกด A 1 ที', 'ค้างไว้ แล้วกดเอหนึ่งที')])}
start, todo = time.time(), [(w, v) for w in WHO for v in WHO[w][3] if not os.path.exists(f'clear/{w}-{v[0]}-4.wav') and (not a.only or f'{w}-{v[0]}' in a.only.split(','))]
if todo:
    from voxcpm import VoxCPM
    tts = VoxCPM.from_pretrained(next((d for d in ('model', '../model') if os.path.exists(d + '/config.json')), 'openbmb/VoxCPM2'), load_denoiser=False, optimize=False); sr = tts.tts_model.sample_rate
def say(text, **k): return P.trim(np.asarray(tts.generate(text=text, cfg_value=2.5, inference_timesteps=20, **k), dtype=np.float64).squeeze(), sr)
def save(f, w): sf.write(f, np.concatenate([P.loud(P.tighten(w, sr)), np.zeros(int(.08 * sr))]), sr)
for who, (v, name, text) in todo:
    if time.time() - start > a.minutes * 60 - 100: print('ครบเวลา รันใหม่เพื่อทำต่อ', flush=True); break
    _, said, (lo, hi), _, says = WHO[who]; got = []
    for _ in range(4):  # ต้นแบบ: เสียงอยู่ในช่วงผู้ใหญ่ ไม่เงียบนาน ท้ายไม่สูง ความเร็วพอดี (ราว 17 พยางค์)
        w = say(f'({text}{BASE}){said}'); p = P.pitch(w, sr); e = P.tail(w, sr); off = 12 * abs(np.log2(max(p, 40) / np.clip(p, lo, hi)))
        got.append((2 * off + 6 * max(0, max(P.gaps(w, sr), default=0) - .4) + .4 * max(0, e[2] if e else 9) + 6 * abs(np.log2(len(w) / sr / 5.2)), p, w))
    _, base, ref = min(got, key=lambda g: g[0]); f = f'clear/{who}-{v}-ref.wav'; sf.write(f, ref, sr); save(f'clear/{who}-{v}-0.wav', ref); line = []
    for n, (_, text2) in enumerate(says, 1):
        all = []
        for _ in range(4):
            w = say(text2, reference_wav_path=f, prompt_wav_path=f, prompt_text=said, max_len=60)
            if len(w) < .3 * sr: continue
            x, y, _ = P.last(w, sr); all.append((abs(12 * np.log2(max(P.pitch(w, sr), 40) / base)) + 10 * max(0, .28 - (y - x)) + 8 * max(0, max(P.gaps(w, sr), default=0) - .2), len(all), w))
        best = min(all, key=lambda g: g[:2]); save(f'clear/{who}-{v}-{n}.wav', best[2]); line.append(f'{P.pitch(best[2], sr):.0f}Hz/{len(best[2]) / sr:.1f}s')
    print(who, v, name, f'ต้นแบบ {base:.0f}Hz/{len(ref) / sr:.1f}s', *line, f' รวม {time.time() - start:.0f} วิ', flush=True)
PAGE = '''<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>เสียงใหม่ เน้นชัด</title><style>
body{font:19px/1.5 system-ui,sans-serif;max-width:900px;margin:auto;padding:16px;background:#f6efe0;color:#33283f}h2{font-size:22px;margin:26px 0 8px}
section{background:#fffaf0;border:1px solid #ddcfb4;border-radius:12px;padding:10px 14px;margin:8px 0}div{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
button{font:inherit;padding:8px 14px;border:1px solid #cdbb98;border-radius:10px;cursor:pointer;color:inherit;background:#fff}.wib button{background:#ffe08a}.wab button{background:#bfe0ff}button.on{outline:3px solid #33283f}</style>
<h1>เสียงใหม่ เน้นพูดไทยชัด</h1><p>กด "ฟังทุกประโยค" หรือกดทีละประโยค แล้วบอกในแชท เช่น วิบ ก วับ ค</p><div id="x" style="display:block"></div><script>
const au = new Audio(); au.volume = 0.65; let q = [], t = 0; const next = () => { document.querySelectorAll('.on').forEach((o) => o.classList.remove('on')); const b = q.shift(); if (!b) return; b.classList.add('on'); au.src = b.dataset.f; au.play(); };
au.onended = () => { t = setTimeout(next, 500); }; const go = (l) => { clearTimeout(t); au.pause(); q = [...l]; next(); };
for (const [w, title, list, says] of @ROWS) { const h = document.createElement('h2'); h.textContent = title; x.append(h); list.forEach(([v, name], i) => { const s = document.createElement('section'), d = document.createElement('div'), b0 = document.createElement('b'), bs = [];
  s.className = w; b0.textContent = 'กขคงจ'[i] + ' ' + name; s.append(b0, d); const all = document.createElement('button'); all.textContent = '▶▶ ฟังทุกประโยค'; all.style.background = '#fff'; d.append(all);
  says.forEach((say, n) => { const b = document.createElement('button'); b.textContent = '▶ ' + say; b.dataset.f = w + '-' + v + '-' + n + '.wav'; b.onclick = () => go([b]); bs.push(b); d.append(b); }); all.onclick = () => go(bs); x.append(s); }); }</script></html>'''
rows = [(w, t, [v[:2] for v in vs if os.path.exists(f'clear/{w}-{v[0]}-4.wav')], ['แนะนำตัว'] + [s[0] for s in says]) for w, (t, _, _, vs, says) in WHO.items()]
with open('clear/listen.html', 'w', encoding='utf-8') as f: f.write(PAGE.replace('@ROWS', json.dumps(rows, ensure_ascii=False)))
print('ฟังได้ที่ ' + os.path.abspath('clear/listen.html'))
