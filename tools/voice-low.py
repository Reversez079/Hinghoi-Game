# ให้ผู้ใช้เลือกระดับความสูงและความนุ่มของวิบ ใช้กับทุกประโยค: python voice-low.py  ได้ low/listen.html (ใช้ไฟล์ใน ask2/raw ไม่ต้องใช้โมเดล)
import importlib.util, json, os
import librosa, soundfile as sf
spec = importlib.util.spec_from_file_location('pick', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice-pick.py')); P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
IDS = ['s2z1', 's1z1-move', 's2z2-can', 'c-keep-1', 't-hold', 'd-open0', 'd-mark-banana', 's6z3']
KIND = [('ก ตอนนี้', None, True), ('ข ต่ำลง', 390, True), ('ค ต่ำลงและนุ่มกว่า', 390, .78), ('ง ต่ำสุดและนุ่มกว่า', 360, .78)]
home = {r['id']: r for r in json.load(open('home.json', encoding='utf8'))}; os.makedirs('low', exist_ok=True); rows = []
for id in IDS:
    r, got, said = home[id], [], []; w, sr = librosa.load(f'ask2/raw/{id}-1.flac', sr=None)
    for n, (name, aim, mild) in enumerate(KIND):
        o = P.finish('wib', w, sr, tone=(1, mild), live=r['live'], aim=aim); sf.write(f'low/{id}-{n}.wav', o, sr); got.append((name, f'{id}-{n}')); said.append(f'{P.pitch(o, sr):.0f}')
    rows.append(('wib', r['say'], got)); print(id, r['say'], *said, flush=True)
PAGE = '''<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>เสียงวิบต่ำและนุ่ม</title><style>
body{font:19px/1.5 system-ui,sans-serif;max-width:860px;margin:auto;padding:16px;background:#f6efe0;color:#33283f}h2{font-size:21px;margin:24px 0 8px}
section{background:#fffaf0;border:1px solid #ddcfb4;border-radius:12px;padding:10px 14px;margin:8px 0}div{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
button{font:inherit;padding:8px 16px;border:1px solid #cdbb98;border-radius:10px;cursor:pointer;color:inherit}.wib button{background:#ffe08a}.wab button{background:#bfe0ff}button.on{outline:3px solid #33283f}</style>
<h1>เสียงวิบให้ต่ำและนุ่มเท่ากันทุกประโยค</h1><p>กดฟังเทียบในแต่ละกรอบ แล้วบอกในแชทว่าชอบ ก ข ค หรือ ง (เลือกแบบเดียวใช้กับทุกประโยค)</p><div id="x" style="display:block"></div><script>
const au = new Audio(); au.volume = 0.65; let who = ''; for (const [w, say, list] of @ROWS) { if (w !== who) { who = w; const h = document.createElement('h2'); h.textContent = w === 'wib' ? 'วิบ' : 'วับ'; x.append(h); }
  const s = document.createElement('section'), d = document.createElement('div'), b0 = document.createElement('b'); s.className = w; b0.textContent = say; s.append(b0, d); for (const [name, f] of list) { const b = document.createElement('button'); b.textContent = '▶ ' + name;
    b.onclick = () => { document.querySelectorAll('.on').forEach((o) => o.classList.remove('on')); b.classList.add('on'); au.src = f + '.wav'; au.play(); }; d.append(b); } x.append(s); }</script></html>'''
with open('low/listen.html', 'w', encoding='utf-8') as f: f.write(PAGE.replace('@ROWS', json.dumps(rows, ensure_ascii=False)))
print('ฟังได้ที่ ' + os.path.abspath('low/listen.html'))
