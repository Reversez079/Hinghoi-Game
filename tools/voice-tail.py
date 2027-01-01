# ให้ผู้ใช้เลือกวิธีแก้ท้ายประโยคของวิบ และจังหวะของวับ: python voice-tail.py  ได้ tail/listen.html
#   ข = แก้จากไฟล์เดิม  ค = พูดใหม่จากต้นแบบที่ตัด "ไปกันเลย!" (จบเสียงสูง) ออก แล้วคัดแบบที่ท้ายไม่สูง
import importlib.util, json, os
import numpy as np, librosa, soundfile as sf
spec = importlib.util.spec_from_file_location('pick', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice-pick.py')); P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
WIB = [('s1z1', 'ปลุกดอกไม้ให้ตื่น'), ('c-hold-0', 'กดค้าง แล้วลาก'), ('c-point-0', 'ปลายลูกศร คือจุดที่ชี้'), ('t-go', 'กดค้างไว้ รอเป็ดข้าม'), ('s2z4-can', 'ทำเป็นแล้ว เปิดแฟ้ม เลื่อนหา และลบไฟล์')]
CUT, SAID, TAKES = 4.36, 'เย้! สวัสดี เราชื่อวิบ มาปลุกเมืองด้วยกันนะ', 4
load = lambda f: librosa.load(f, sr=None); os.makedirs('tail', exist_ok=True)
def save(name, w, sr): sf.write(f'tail/{name}.wav', w, sr); e = P.tail(w, sr); return f'{len(w) / sr:.2f}s' + (f' ท้ายสูงกว่าต้น {e[2]:+.1f} ลาก {e[1] - e[3]:.2f}s' if e else '')
if not os.path.exists('chosen/wib-short.wav'): w, sr = load('chosen/wib.wav'); w = w[:int(CUT * sr)].copy(); n = int(.03 * sr); w[-n:] *= np.linspace(1, 0, n); sf.write('chosen/wib-short.wav', w, sr)
if not all(os.path.exists(f'tail/raw-{id}.flac') for id, _ in WIB):
    from voxcpm import VoxCPM
    tts = VoxCPM.from_pretrained(next((d for d in ('model', '../model') if os.path.exists(d + '/config.json')), 'openbmb/VoxCPM2'), load_denoiser=False, optimize=False); rate = tts.tts_model.sample_rate; ref = 'chosen/wib-short.wav'; base = P.pitch(*load(ref))
    for id, say in WIB:
        got = []
        for _ in range(TAKES):
            w = P.trim(np.asarray(tts.generate(text=say, reference_wav_path=ref, prompt_wav_path=ref, prompt_text=SAID, cfg_value=2.5, inference_timesteps=20, max_len=60), dtype=np.float64).squeeze(), rate); e = P.tail(w, rate)
            off = abs(12 * np.log2(max(P.pitch(w, rate), 40) / base)); up, run = (e[2], e[1] - e[3]) if e else (9, 1)
            got.append((max(0, off - 3) * 2 + max(0, up) + 10 * max(0, run - .3) + 8 * max(0, max(P.gaps(w, rate), default=0) - .2), w)); print(f'  {id} ต่าง {off:.1f} ท้าย {up:+.1f} ลาก {run:.2f} ยาว {len(w) / rate:.2f}', flush=True)
        sf.write(f'tail/raw-{id}.flac', min(got, key=lambda g: g[0])[1], rate)
rows = []
for id, say in WIB:
    w, sr = load(f'full/raw/{id}-1.flac'); v, r = load(f'tail/raw-{id}.flac')
    print(id, '| ก', save(id + '-a', P.finish('wib', w, sr, calm=False), sr), '| ข', save(id + '-b', P.finish('wib', w, sr), sr), '| ค', save(id + '-c', P.finish('wib', v, r), r), flush=True)
    rows.append(('wib', say, [('ก เดิม', id + '-a'), ('ข แก้ท้ายประโยค', id + '-b'), ('ค พูดใหม่', id + '-c')]))
for id, say, names in (('s4z4', 'กดรหัสตามจอ', ('ก เดิม', 'ข ช้ากว่า', 'ค ช้ากว่า อีกแบบ')), ('c-copy-1', 'กด Ctrl ค้าง แล้วกด C', ('ที่ว่าพอดี (นุ่มลงแล้ว)',))):
    got = []
    for n, name in enumerate(names, 1): w, sr = load(f'full/raw/{id}-{n}.flac'); print(id, n, save(f'{id}-{n}', P.finish('wab', w, sr, calm=False), sr), flush=True); got.append((name, f'{id}-{n}'))
    rows.append(('wab', say, got))
PAGE = '''<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>แก้ท้ายประโยค</title><style>
body{font:19px/1.5 system-ui,sans-serif;max-width:860px;margin:auto;padding:16px;background:#f6efe0;color:#33283f}h2{font-size:21px;margin:24px 0 8px}
section{background:#fffaf0;border:1px solid #ddcfb4;border-radius:12px;padding:10px 14px;margin:8px 0}div{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
button{font:inherit;padding:8px 16px;border:1px solid #cdbb98;border-radius:10px;cursor:pointer;color:inherit}.wib button{background:#ffe08a}.wab button{background:#bfe0ff}button.on{outline:3px solid #33283f}</style>
<h1>แก้ท้ายประโยคของวิบ และจังหวะของวับ</h1><p>กดฟังเทียบในแต่ละกรอบ แล้วบอกในแชทว่าชอบ ก ข หรือ ค</p><div id="x" style="display:block"></div><script>
const au = new Audio(); au.volume = 0.65; let who = ''; for (const [w, say, list] of @ROWS) { if (w !== who) { who = w; const h = document.createElement('h2'); h.textContent = w === 'wib' ? 'วิบ' : 'วับ (นุ่มลงแล้ว)'; x.append(h); }
  const s = document.createElement('section'), d = document.createElement('div'), b0 = document.createElement('b'); s.className = w; b0.textContent = say; s.append(b0, d); for (const [name, f] of list) { const b = document.createElement('button'); b.textContent = '▶ ' + name;
    b.onclick = () => { document.querySelectorAll('.on').forEach((o) => o.classList.remove('on')); b.classList.add('on'); au.src = f + '.wav'; au.play(); }; d.append(b); } x.append(s); }</script></html>'''
with open('tail/listen.html', 'w', encoding='utf-8') as f: f.write(PAGE.replace('@ROWS', json.dumps(rows, ensure_ascii=False)))
print('ฟังได้ที่ ' + os.path.abspath('tail/listen.html'))
