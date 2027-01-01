# ให้ผู้ใช้เลือกระดับเสียงสูงของวิบ และความดังของเสียงพูดในเกม: python voice-tone.py  ได้ tone/listen.html (ใช้ full/raw/ ที่มีแล้ว ไม่ต้องใช้โมเดล)
#   ต้องมี voice-pick.py กับ mix/music.mp3 mix/fx.mp3 (เพลงและเอฟเฟกต์ของเกมที่ระดับ 4 ซึ่งเป็นค่าเริ่มต้น)
import importlib.util, json, os, sys
import numpy as np, librosa, soundfile as sf
from scipy.signal import butter, sosfiltfilt
spec = importlib.util.spec_from_file_location('pick', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice-pick.py')); P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
SAY = [('s1z1', 'ปลุกดอกไม้ให้ตื่น'), ('c-hold-0', 'กดค้าง แล้วลาก'), ('c-point-0', 'ปลายลูกศร คือจุดที่ชี้'), ('t-go', 'กดค้างไว้ รอเป็ดข้าม'), ('s2z4-can', 'ทำเป็นแล้ว เปิดแฟ้ม เลื่อนหา และลบไฟล์')]
TONE = [('0', 'เดิม', 0), ('1', 'ต่ำลงนิดเดียว', 1), ('2', 'ต่ำลง', 2), ('3', 'ต่ำลงมากที่สุด', 3), ('s', 'สูงเท่าเดิม แต่นุ่มลง', 0)]
def soft(w, sr): return w - .55 * sosfiltfilt(butter(2, 3000, 'high', fs=sr, output='sos'), w)  # ลดเสียงแหลมเหนือ 3000 Hz ราว 7 dB
os.makedirs('tone', exist_ok=True)
for id, say in SAY:
    raw, sr = librosa.load(f'full/raw/{id}-1.flac', sr=None); raw = P.tighten(raw.astype(np.float64), sr); got = []
    for k, _, semi in TONE:
        w = P.lower(raw, sr, semi, P.WHO['wib'][2]); w = P.loud(soft(w, sr) if k == 's' else w); sf.write(f'tone/{id}-{k}.wav', w, sr); got.append(f'{P.pitch(w, sr):.0f}Hz/{len(w) / sr:.2f}s')
    print(id, *got, flush=True)
PAGE = '''<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>ปรับเสียงวิบ</title><style>
body{font:19px/1.5 system-ui,sans-serif;max-width:820px;margin:auto;padding:16px 16px 100px;background:#f6efe0;color:#33283f}h2{font-size:21px;margin:22px 0 8px}p{margin:6px 0}
.r{display:flex;flex-wrap:wrap;gap:8px}button{font:inherit;padding:8px 16px;border:1px solid #cdbb98;border-radius:10px;background:#fffaf0;color:inherit;cursor:pointer}button.on{background:#f0a93a;font-weight:700}
#say button{width:100%;text-align:left}footer{position:fixed;left:0;right:0;bottom:0;background:#33283f;color:#fff;padding:12px;text-align:center}</style>
<h1>ปรับเสียงวิบ</h1><p>เลือกข้อ 1 กับ 2 แล้วกดประโยคในข้อ 3 เพื่อฟัง เปลี่ยนตัวเลือกแล้วประโยคเดิมเล่นให้ใหม่</p>
<h2>1. เสียงวิบ</h2><div class="r" id="tone"></div><h2>2. ความดังของเสียงพูด</h2><div class="r" id="vol"></div><p><label><input type="checkbox" id="mix" checked> เปิดเพลงและเสียงเอฟเฟกต์ของเกมด้วย (ดังเท่าในเกมจริง)</label></p>
<h2>3. กดฟัง</h2><div class="r" id="say"></div><footer id="foot"></footer><script>
const SAY = @SAY, TONE = @TONE, VOL = [[1, 'เท่าเกมตอนนี้'], [0.65, 'เบาลง'], [0.45, 'เบาลงอีก']], DUCK = 0.35, st = { tone: '0', vol: 1, say: '' }, $ = (i) => document.getElementById(i);
const voice = new Audio(), music = new Audio('../mix/music.mp3'), fx = new Audio('../mix/fx.mp3'); let wait = 0;
const play = () => { clearTimeout(wait); voice.pause(); fx.pause(); music.pause(); if (!st.say) return; voice.src = st.say + '-' + st.tone + '.wav'; voice.volume = st.vol; const mix = $('mix').checked;
  if (mix) { music.currentTime = 0; fx.currentTime = 0; music.volume = 1; music.play(); } wait = setTimeout(() => { if (mix) music.volume = DUCK; voice.play(); }, mix ? 1500 : 0); };
voice.onended = () => { if (!$('mix').checked) return; music.volume = 1; fx.play(); wait = setTimeout(() => music.pause(), 4200); };
const row = (id, list, pick) => list.forEach(([k, t]) => { const b = document.createElement('button'); b.textContent = (id === 'say' ? '▶ ' : '') + t; b.dataset.k = k; b.onclick = () => { st[id] = k; if (pick) st.say = k; draw(); play(); }; $(id).append(b); });
const draw = () => { for (const id of ['tone', 'vol', 'say']) for (const b of $(id).children) b.classList.toggle('on', b.dataset.k === String(st[id]));
  $('foot').textContent = 'บอกในแชท: เสียงวิบ "' + TONE.find((x) => x[0] === st.tone)[1] + '"  ความดัง "' + VOL.find((x) => x[0] === st.vol)[1] + '"'; };
row('tone', TONE); row('vol', VOL); row('say', SAY, 1); $('mix').onchange = play; draw();</script></html>'''
with open('tone/listen.html', 'w', encoding='utf-8') as f: f.write(PAGE.replace('@SAY', json.dumps(SAY, ensure_ascii=False)).replace('@TONE', json.dumps([t[:2] for t in TONE], ensure_ascii=False)))
print('ฟังได้ที่ ' + os.path.abspath('tone/listen.html'))
