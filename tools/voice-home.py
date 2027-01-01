# ทำเสียงชุดใหม่บนคอมผู้ใช้: สุ่มหลายแบบ คัด 3 แบบ แล้วทำหน้ากดฟังให้เลือก (กติกาอยู่ docs/design/voice.md)
#   python voice-home.py ask          ประโยคที่ไม่มั่นใจ   --minutes 9  หยุดเองเมื่อครบเวลา รันใหม่แล้วทำต่อ   --only s1z1,s1z3
#   python voice-home.py remake     ปรับความสูง ความเร็ว ความแหลม และความดังใหม่จาก full/raw/ ไม่ต้องสุ่มเสียงใหม่
#   ต้องมี home.json (จาก tools/voice-list.py) voice-pick.py และ chosen/wib.wav chosen/wab.wav  ผลอยู่ full/ ต้นฉบับก่อนปรับความเร็วอยู่ full/raw/
import argparse, html, importlib.util, json, os, sys, time
import numpy as np, librosa, soundfile as sf
spec = importlib.util.spec_from_file_location('pick', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice-pick.py')); P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
ap = argparse.ArgumentParser(); ap.add_argument('set', choices=['ask', 'remake']); ap.add_argument('--only', default='')
for k, v in (('minutes', 9), ('takes', 6)): ap.add_argument('--' + k, type=int, default=v)
a = ap.parse_args(); OUT, INDEX = 'full', 'full/index.json'; os.makedirs(OUT + '/raw', exist_ok=True)
rows = [r for r in json.load(open('home.json', encoding='utf8')) if r['ask'] and not r.get('name') and (not a.only or r['id'] in a.only.split(','))]
index = json.load(open(INDEX, encoding='utf8')) if os.path.exists(INDEX) else {}
done = lambda r: index.get(r['id'], {}).get('ways') == r['ways']

def dips(w, sr):  # เวลารวมกลางประโยคที่เสียงเบากว่า 12% ของจุดดังสุด (วินาที) มาก = สะดุด
    h = sr // 200; e = np.sqrt(np.convolve(w ** 2, np.ones(h * 4) / (h * 4), 'same')[::h] + 1e-12); on = np.flatnonzero(e > e.max() * .12); return float((on[-1] - on[0] + 1 - len(on)) * h / sr)
def rank(all):  # จังหวะมาก่อน: ไม่สะดุด ไม่เงียบนาน ไม่เร็วกว่าแบบอื่น  เสียงต่างจากต้นแบบได้ถึง 3.5 ครึ่งเสียง
    mid = float(np.median([t['sec'] for t in all])); speed = lambda t: np.log2(t['sec'] / mid)
    return sorted(all, key=lambda t: 2 * max(0, t['off'] - 3.5) + 15 * t['dip'] + 8 * max(0, t['gap'] - .2) + 6 * max(0, -speed(t)) + 6 * max(0, speed(t) - .3))

def page():
    ready = [r for r in json.load(open('home.json', encoding='utf8')) if r['id'] in index]; body = ''
    for g in dict.fromkeys(r['group'] for r in ready):
        body += f'<h2>{html.escape(g)}</h2>'
        for r in (r for r in ready if r['group'] == g):
            n = len(index[r['id']]['takes']); flag = ' <i>เครื่องว่าน่าสงสัย</i>' if index[r['id']]['bad'] else ''
            body += f'<article data-id="{r["id"]}"><b>{html.escape(r["say"])}</b> <small>{"วิบ" if r["who"] == "wib" else "วับ"} {r["id"]}</small>{flag}<div>' + ''.join(
                f'<button data-n="{k}" data-src="{r["id"]}-{k}.wav">▶ {"กขค"[k - 1]}</button>' for k in range(1, n + 1)) + '<button data-n="0">ไม่ผ่านเลย</button><input placeholder="แปลกตรงไหน (ไม่ใส่ก็ได้)"></div></article>'
    with open(f'{OUT}/listen.html', 'w', encoding='utf-8') as f: f.write(PAGE.replace('@BODY', body).replace('@N', str(len(ready))))
PAGE = '''<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>เลือกเสียงวิบกับวับ</title><style>
body{font:18px/1.5 system-ui,sans-serif;max-width:900px;margin:auto;padding:16px 16px 90px;background:#f6efe0;color:#33283f}h2{font-size:20px;margin:26px 0 6px}small,i{color:#6d6078}i{color:#a4480f}
article{background:#fffaf0;border:1px solid #ddcfb4;border-radius:12px;padding:10px 14px;margin:8px 0}article.ok{background:#e8f3dc}article.no{background:#fbe3d3}div{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
button,input{font:inherit;padding:6px 14px;border:1px solid #cdbb98;border-radius:10px;background:#fff;color:inherit}button{cursor:pointer}button.on{background:#f0a93a;font-weight:700}input{flex:1;min-width:160px}
footer{position:fixed;left:0;right:0;bottom:0;background:#33283f;color:#fff;padding:10px;text-align:center}footer button{color:#33283f;margin-left:12px}</style>
<h1>เลือกเสียงวิบกับวับ</h1><p>กด ก ข ค เพื่อฟัง แบบที่กดล่าสุดคือแบบที่เลือก ถ้าไม่ดีสักแบบกด "ไม่ผ่านเลย" ปิดหน้านี้แล้วเปิดใหม่ได้ ที่เลือกไว้ไม่หาย</p>@BODY
<footer><span id="c"></span><button id="copy">คัดลอกผลไปส่งในแชท</button></footer><script>
const KEY = 'hinghoi-pick', mem = JSON.parse(localStorage.getItem(KEY) || '{}'), all = [...document.querySelectorAll('article')], au = new Audio(); au.volume = 0.65; // เท่าในเกม
const draw = () => { let n = 0; for (const a of all) { const m = mem[a.dataset.id] || {}; a.className = m.n === undefined ? '' : +m.n ? 'ok' : 'no'; if (m.n !== undefined) n++;
  a.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.n === m.n)); } document.getElementById('c').textContent = `เลือกแล้ว ${n} จาก @N`; localStorage.setItem(KEY, JSON.stringify(mem)); };
for (const a of all) { const i = a.querySelector('input'), id = a.dataset.id; i.value = (mem[id] || {}).t || ''; i.oninput = () => { (mem[id] = mem[id] || {}).t = i.value; draw(); };
  a.querySelectorAll('button').forEach((b) => b.onclick = () => { if (b.dataset.src) { au.src = b.dataset.src; au.play(); } (mem[id] = mem[id] || {}).n = b.dataset.n; draw(); }); }
document.getElementById('copy').onclick = async (e) => { const on = all.map((a) => [a.dataset.id, mem[a.dataset.id] || {}]).filter((x) => x[1].n !== undefined || x[1].t);
  const text = 'ผลฟังเสียง\\n' + on.map(([id, m]) => `${id}=${m.n === undefined ? '?' : m.n}${m.t ? ' (' + m.t + ')' : ''}`).join('\\n');
  try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); } e.target.textContent = 'คัดลอกแล้ว ไปวางในแชทได้เลย'; };
draw();</script></html>'''

if a.set == 'remake':
    for r in (r for r in rows if r['id'] in index):
        for n in range(1, len(index[r['id']]['takes']) + 1): w, sr = librosa.load(f'{OUT}/raw/{r["id"]}-{n}.flac', sr=None); sf.write(f'{OUT}/{r["id"]}-{n}.wav', P.finish(r['who'], w, sr), sr)
    page(); sys.exit(f'ปรับใหม่แล้ว {len(index)} ประโยค')
todo = [r for r in rows if not done(r)]; print(f'ทั้งหมด {len(rows)} เสร็จแล้ว {len(rows) - len(todo)}', flush=True)
if todo:
    start = time.time()
    from voxcpm import VoxCPM
    model = next((d for d in ('model', '../model') if os.path.exists(d + '/config.json')), 'openbmb/VoxCPM2')
    tts = VoxCPM.from_pretrained(model, load_denoiser=False, optimize=False); sr = tts.tts_model.sample_rate
    ref = {w: f'chosen/{w}.wav' for w in P.WHO}; base = {w: P.pitch(*librosa.load(f, sr=None)) for w, f in ref.items()}
for r in todo:
    if time.time() - start > a.minutes * 60 - 45: print('ครบเวลา รันใหม่เพื่อทำต่อ', flush=True); break
    who, all = r['who'], []
    for n in range(a.takes):
        k = n % len(r['ways'])
        w = np.asarray(tts.generate(text=r['ways'][k], reference_wav_path=ref[who], prompt_wav_path=ref[who], prompt_text=P.WHO[who][1], cfg_value=2.5, inference_timesteps=20, max_len=60), dtype=np.float64).squeeze()
        if len(w) < .3 * sr: continue
        w = P.trim(w, sr); all.append(dict(off=float(abs(12 * np.log2(max(P.pitch(w, sr), 40) / base[who]))), dip=dips(w, sr), gap=max(P.gaps(w, sr), default=0), sec=len(w) / sr, way=k, w=w))
        fine = [t for t in all if t['off'] < 3.5 and t['gap'] <= .25]
        if n >= 3 and len(fine) >= 3: break
    if not all: print(r['id'], 'ไม่ได้เสียงเลย', flush=True); continue
    best = rank(all); top = best[:3]
    if len(r['ways']) > 1 and len({t['way'] for t in top}) == 1: top = top[:2] + [t for t in best[3:] if t['way'] != top[0]['way']][:1]  # มีให้ฟังทั้งสองวิธีเขียน
    for n, t in enumerate(top, 1):
        sf.write(f'{OUT}/raw/{r["id"]}-{n}.flac', t['w'], sr); sf.write(f'{OUT}/{r["id"]}-{n}.wav', P.finish(who, t['w'], sr), sr)
    bad = len([t for t in top if t['off'] < 3.5 and t['gap'] <= .25]) < 2
    index[r['id']] = dict(ways=r['ways'], bad=bad, takes=[{k: (round(v, 2) if k != 'way' else v) for k, v in t.items() if k != 'w'} for t in top])
    with open(INDEX + '.tmp', 'w', encoding='utf8') as f: json.dump(index, f, ensure_ascii=False, indent=0)
    os.replace(INDEX + '.tmp', INDEX); page()
    print(f'{sum(map(done, rows))}/{len(rows)} {r["id"]} {r["say"]}{"  น่าสงสัย" if bad else ""}  ' + ' '.join(f'{t["off"]:.1f}/{t["gap"]:.2f}/{t["sec"]:.1f}' for t in top) + f'  สุ่ม {len(all)}  รวม {time.time() - start:.0f} วินาที', flush=True)
page(); print('ฟังได้ที่ ' + os.path.abspath(f'{OUT}/listen.html'))
