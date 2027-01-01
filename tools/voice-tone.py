# ฟังวิบกับวับเทียบกันด้วยค่าที่ผู้ใช้เลือก พร้อมเพลงของเกมคลอ: python voice-tone.py  ได้ duo/listen.html (ใช้ full/raw/ ที่มีแล้ว ไม่ต้องใช้โมเดล)
#   ต้องมี voice-pick.py กับ mix/music.mp3 mix/fx.mp3 (เพลงและเอฟเฟกต์ของเกมที่ระดับ 4 ซึ่งเป็นค่าเริ่มต้น)
import importlib.util, json, os
import numpy as np, librosa, soundfile as sf
spec = importlib.util.spec_from_file_location('pick', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice-pick.py')); P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
PAIR = [(('s1z1', 'ปลุกดอกไม้ให้ตื่น'), ('s4z4', 'กดรหัสตามจอ')), (('c-hold-0', 'กดค้าง แล้วลาก'), ('c-copy-1', 'กด Ctrl ค้าง แล้วกด C')),
        (('c-point-0', 'ปลายลูกศร คือจุดที่ชี้'), ('c-space-0', 'ปุ่ม Spacebar คือปุ่มยาวที่สุด')), (('t-go', 'กดค้างไว้ รอเป็ดข้าม'), ('c-lang-4', 'กดปุ่มหน้าต่าง ค้างไว้')),
        (('s2z4-can', 'ทำเป็นแล้ว เปิดแฟ้ม เลื่อนหา และลบไฟล์'), ('s4z1-can', 'ทำเป็นแล้ว พิมพ์ แล้วกด Enter'))]
os.makedirs('duo', exist_ok=True)
for pair in PAIR:
    for who, (id, say) in zip(('wib', 'wab'), pair):
        raw, sr = librosa.load(f'full/raw/{id}-1.flac', sr=None); got = []
        for k, tone in (('0', None), ('s', (P.TONE[who][0], True))):  # s = ลดความแหลมด้วย (วิบลดอยู่แล้ว)
            w = P.finish(who, raw, sr, tone); sf.write(f'duo/{id}-{k}.wav', w, sr); got.append(f'{P.pitch(w, sr):.0f}Hz/{len(w) / sr:.2f}s')
        print(who, id, *got, flush=True)
PAGE = '''<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>วิบกับวับ</title><style>
body{font:19px/1.5 system-ui,sans-serif;max-width:900px;margin:auto;padding:16px;background:#f6efe0;color:#33283f}h2{font-size:21px;margin:22px 0 8px}p{margin:6px 0}
button{font:inherit;padding:10px 16px;border:1px solid #cdbb98;border-radius:10px;background:#fffaf0;color:inherit;cursor:pointer;text-align:left}button.on{outline:3px solid #33283f}
.r{display:flex;flex-wrap:wrap;gap:8px}.pair{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin:8px 0}.wib{background:#ffe08a}.wab{background:#bfe0ff}#soft .on{background:#f0a93a;outline:0;font-weight:700}</style>
<h1>วิบกับวับ</h1><p>เหลืองคือวิบ ฟ้าคือวับ กด "ฟังคู่" ให้พูดต่อกัน ความดังเท่าที่จะใช้ในเกม</p><p><label><input type="checkbox" id="mix" checked> เปิดเพลงของเกมด้วย</label></p>
<h2>เสียงวับ</h2><div class="r" id="soft"><button data-k="0" class="on">เดิม</button><button data-k="s">นุ่มลงเหมือนวิบ</button></div><h2>กดฟัง</h2><div id="list"></div><script>
const PAIR = @PAIR, $ = (i) => document.getElementById(i), voice = new Audio(), music = new Audio('../mix/music.mp3'); voice.volume = 0.65; music.loop = true; let tone = '0', queue = [], last = [], wait = 0;
const next = () => { document.querySelectorAll('.pair .on').forEach((b) => b.classList.remove('on')); const q = queue.shift(); if (!q) { music.volume = 1; wait = setTimeout(() => music.pause(), 1500); return; }
  q.b.classList.add('on'); music.volume = 0.35; voice.src = q.id + '-' + (q.wab ? tone : '0') + '.wav'; voice.play(); };
const play = (list) => { clearTimeout(wait); voice.pause(); last = list; queue = [...list]; if ($('mix').checked) music.play(); else music.pause(); wait = setTimeout(next, $('mix').checked && music.currentTime < 0.1 ? 1000 : 150); };
voice.onended = () => { wait = setTimeout(next, queue.length ? 350 : 0); };
for (const p of PAIR) { const d = document.createElement('div'), it = p.map(([id, say], i) => { const b = document.createElement('button'); b.className = i ? 'wab' : 'wib'; b.textContent = '▶ ' + say; const q = { id, b, wab: i }; b.onclick = () => play([q]); d.append(b); return q; });
  const both = document.createElement('button'); both.textContent = '▶▶ ฟังคู่'; both.onclick = () => play(it); d.className = 'pair'; d.append(both); $('list').append(d); }
for (const b of $('soft').children) b.onclick = () => { tone = b.dataset.k; for (const x of $('soft').children) x.classList.toggle('on', x === b); const w = last.filter((q) => q.wab); if (w.length) play(w); };
$('mix').onchange = () => { if (!$('mix').checked) music.pause(); };</script></html>'''
with open('duo/listen.html', 'w', encoding='utf-8') as f: f.write(PAGE.replace('@PAIR', json.dumps(PAIR, ensure_ascii=False)))
print('ฟังได้ที่ ' + os.path.abspath('duo/listen.html'))
