# ทำเสียงชุดใหม่บนคอมผู้ใช้: สุ่มหลายแบบ คัด 3 แบบ แล้วทำหน้ากดฟังให้เลือก (กติกาอยู่ docs/design/voice.md)
#   python voice-home.py ask          ประโยคที่ไม่มั่นใจ   --minutes 9  หยุดเองเมื่อครบเวลา รันใหม่แล้วทำต่อ   --only s1z1,s1z3
#   python voice-home.py rest         ประโยคที่เหลือ (ดับเบิลคลิก make-voices.bat ทำเองจนเสร็จ) หน้าเลือกตั้งแบบ ก ไว้ให้ แก้เฉพาะข้อที่ไม่ชอบ
#   python voice-home.py name         ชื่อตัวอักษร เลข และปุ่ม 122 เสียง (วับ)
#   python voice-home.py remake     ปรับความสูง ความเร็ว ความแหลม และความดังใหม่จาก full/raw/ ไม่ต้องสุ่มเสียงใหม่
#   python voice-home.py pick --out end --result "s1z1=2 s1z3=1"   เก็บต้นฉบับแบบที่ผู้ใช้เลือกไว้ใน keep/ แล้วไม่ทำประโยคนั้นอีก
#   python voice-home.py pack         รวมทุกประโยคที่เลือกแล้วเป็น hinghoi-voice.zip (flac 24 kHz) ไว้ใส่เกม
#   ต้องมี home.json (จาก tools/voice-list.py) voice-pick.py และต้นแบบใน clear/ (คัดลอกไป keep/ ให้เอง)  ผลอยู่ full/ ต้นฉบับก่อนปรับความเร็วอยู่ full/raw/
import argparse, html, importlib.util, json, os, shutil, sys, time
import numpy as np, librosa, soundfile as sf
spec = importlib.util.spec_from_file_location('pick', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice-pick.py')); P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
ap = argparse.ArgumentParser(); ap.add_argument('set', choices=['ask', 'rest', 'name', 'remake', 'pick', 'pack']); ap.add_argument('--only', default=''); ap.add_argument('--out', default='full'); ap.add_argument('--result', default='')
for k, v in (('minutes', 9), ('takes', 8), ('top', 3)): ap.add_argument('--' + k, type=int, default=v)
a = ap.parse_args(); OUT, INDEX, VER = a.out, a.out + '/index.json', 3; os.makedirs(OUT + '/raw', exist_ok=True); KEEP = 'keep'; os.makedirs(KEEP, exist_ok=True)  # chosen/ เป็นของเสียงชุดก่อน
for w in P.WHO:
    if not os.path.exists(f'{KEEP}/{w}.wav'): shutil.copyfile(P.WHO[w][0], f'{KEEP}/{w}.wav')
picked = lambda r: any(os.path.exists(f'{KEEP}/{r["id"]}.{x}') for x in ('flac', 'wav')); once = {}
for r in json.load(open('home.json', encoding='utf8')): once.setdefault((r['who'], r['say']), r)  # ข้อความซ้ำทำครั้งเดียว
rows = [r for r in once.values() if (a.set in ('pick', 'remake') or ('name' if r.get('name') else 'ask' if r['ask'] else 'rest') == a.set) and (not a.only or r['id'] in a.only.split(','))]
index = json.load(open(INDEX, encoding='utf8')) if os.path.exists(INDEX) else {}
done = lambda r: index.get(r['id'], {}).get('ways') == r['ways'] and index[r['id']].get('v') == VER

PACE = {'wib': .25, 'wab': .25}  # วินาทีต่อพยางค์ (ผู้ใช้ว่า .26 พอดี .21 เร็วติดกันไป)
pace = lambda who, sec, syl: (sec - .16) / P.WHO[who][2] / syl
def measure(r, w, sr, base):
    a, b, fade = P.last(w, sr); e = P.tail(w, sr); k = P.WHO[r['who']][2]
    return dict(off=float(abs(12 * np.log2(max(P.pitch(w, sr), 40) / base))), gap=max(P.gaps(w, sr), default=0), sec=len(w) / sr, pace=float(pace(r['who'], len(w) / sr, r['syl'])), word=float((b - a) / k), fade=float(fade), up=e[2] if e else 0)
def drift(t, r): x = np.log2(t['pace'] / PACE[r['who']]); return max(0, -x, x - 1.2) if r.get('name') else abs(x)  # ชื่อสั้นลากได้นานกว่าในประโยค
def cost(t, r, low):  # คำท้ายครบก่อน แล้วจังหวะ ช่องไฟ ความเหมือนต้นแบบ และท้ายไม่สูงกว่าแบบอื่นของประโยคเดียวกัน
    return (12 * max(0, (.33 if r['live'] else .26) - t['word']) + (20 * max(0, .06 - t['fade']) if r['live'] else 0) + 8 * max(0, drift(t, r) - .15)
            + 8 * max(0, t['gap'] - .2) + 2 * max(0, t['off'] - 3) + .2 * min(8, t['up'] - low))
def fine(t, r): return t['off'] < 3.5 and t['gap'] <= .25 and t['word'] > (.26 if r['live'] else .11) and drift(t, r) < .35
GROW = {'s4z3-order': 1.75}  # ผู้ใช้ขอให้คำท้าย (แบบ) ยาวขึ้น  ปกติยืดได้ไม่เกิน 1.3
def final(r, w, sr, t):  # แบบที่ยังเร็วไป ทำให้ช้าลงได้อีกนิด
    return P.finish(r['who'], w, sr, live=r['live'], grow=GROW.get(r['id']), pace=float(np.clip(t['pace'] / PACE[r['who']] * 1.1, .88, 1)))

def page():
    ready = [r for r in json.load(open('home.json', encoding='utf8')) if r['id'] in index and not picked(r)]; body = ''
    for g in dict.fromkeys(r['group'] for r in ready):
        body += f'<h2>{html.escape(g)}</h2>'
        for r in (r for r in ready if r['group'] == g):
            n = len(index[r['id']]['takes']); flag = ' <i>เครื่องว่าน่าสงสัย</i>' if index[r['id']]['bad'] else ''
            body += f'<article data-id="{r["id"]}"><b>{html.escape(r["say"])}</b> <small>{"วิบ" if r["who"] == "wib" else "วับ"} {r["id"]}</small>{flag}<div>' + ''.join(
                f'<button data-n="{k}" data-src="{r["id"]}-{k}.wav">▶ {"กขคงจฉช"[k - 1]}</button>' for k in range(1, n + 1)) + '<button data-n="0">ไม่ผ่านเลย</button><input placeholder="แปลกตรงไหน (ไม่ใส่ก็ได้)"></div></article>'
    with open(f'{OUT}/listen.html', 'w', encoding='utf-8') as f: f.write(PAGE.replace('@BODY', body).replace('@N', str(len(ready))).replace('@AUTO', 'true'))
PAGE = '''<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>เลือกเสียงวิบกับวับ</title><style>
body{font:18px/1.5 system-ui,sans-serif;max-width:900px;margin:auto;padding:16px 16px 90px;background:#f6efe0;color:#33283f}h2{font-size:20px;margin:26px 0 6px}small,i{color:#6d6078}i{color:#a4480f}
article{background:#fffaf0;border:1px solid #ddcfb4;border-radius:12px;padding:10px 14px;margin:8px 0}article.ok{background:#e8f3dc}article.no{background:#fbe3d3}div{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
button,input{font:inherit;padding:6px 14px;border:1px solid #cdbb98;border-radius:10px;background:#fff;color:inherit}button{cursor:pointer}button.on{background:#f0a93a;font-weight:700}input{flex:1;min-width:160px}
footer{position:fixed;left:0;right:0;bottom:0;background:#33283f;color:#fff;padding:10px;text-align:center}footer button{color:#33283f;margin-left:12px}</style>
<h1>เลือกเสียงวิบกับวับ</h1><p>กด ก ข ค ง เพื่อฟัง แบบที่กดล่าสุดคือแบบที่เลือก ถ้าไม่ดีสักแบบกด "ไม่ผ่านเลย" ปิดหน้านี้แล้วเปิดใหม่ได้ ที่เลือกไว้ไม่หาย<span id="auto"></span></p>@BODY
<footer><span id="c"></span><button id="copy">คัดลอกผลไปส่งในแชท</button></footer><script>
const AUTO = @AUTO, KEY = 'hinghoi-pick-' + location.pathname.split('/').slice(-2)[0], mem = JSON.parse(localStorage.getItem(KEY) || '{}'), all = [...document.querySelectorAll('article')], au = new Audio(); au.volume = 0.65; // เท่าในเกม
if (AUTO) for (const a of all) if (!a.querySelector('i')) { const m = (mem[a.dataset.id] = mem[a.dataset.id] || {}); if (m.n === undefined) m.n = '1'; } // ข้อที่เครื่องมั่นใจ เลือก ก ไว้ให้
const draw = () => { let n = 0; for (const a of all) { const m = mem[a.dataset.id] || {}; a.className = m.n === undefined ? '' : +m.n ? 'ok' : 'no'; if (m.n !== undefined) n++;
  a.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.n === m.n)); } document.getElementById('c').textContent = `เลือกแล้ว ${n} จาก @N`; localStorage.setItem(KEY, JSON.stringify(mem)); };
for (const a of all) { const i = a.querySelector('input'), id = a.dataset.id; i.value = (mem[id] || {}).t || ''; i.oninput = () => { (mem[id] = mem[id] || {}).t = i.value; draw(); };
  a.querySelectorAll('button').forEach((b) => b.onclick = () => { if (b.dataset.src) { au.src = b.dataset.src; au.play(); } (mem[id] = mem[id] || {}).n = b.dataset.n; draw(); }); }
document.getElementById('copy').onclick = async (e) => { const on = all.map((a) => [a.dataset.id, mem[a.dataset.id] || {}]).filter((x) => x[1].n !== undefined || x[1].t);
  const text = 'ผลฟังเสียง\\n' + on.map(([id, m]) => `${id}=${m.n === undefined ? '?' : m.n}${m.t ? ' (' + m.t + ')' : ''}`).join('\\n');
  try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); } e.target.textContent = 'คัดลอกแล้ว ไปวางในแชทได้เลย'; };
if (AUTO) document.getElementById('auto').textContent = ' ข้อที่เครื่องมั่นใจเลือก ก ไว้ให้แล้ว แก้เฉพาะข้อที่ไม่ชอบ และเลือกเองในข้อที่มีป้ายน่าสงสัย';
draw();</script></html>'''

if a.set == 'pick':
    for k, n in (x.split('=') for x in a.result.split()): shutil.copyfile(f'{OUT}/raw/{k}-{n}.flac', f'{KEEP}/{k}.flac')
    sys.exit(f'เลือกแล้ว {sum(map(picked, rows))} จาก {len(rows)} ประโยค')
if a.set == 'pack':
    import io, zipfile; base = {w: 200 for w in P.WHO}; lost = []; n = 0
    with zipfile.ZipFile('hinghoi-voice.zip', 'w') as z:
        for r in json.load(open('home.json', encoding='utf8')):
            k = once[(r['who'], r['say'])]; f = f'{KEEP}/{k["id"]}.flac'
            if r.get('name'): continue
            if not os.path.exists(f): lost.append(r['id']); continue
            w, sr = librosa.load(f, sr=None); w = final(k, w, sr, measure(k, w, sr, base[k['who']])); b = io.BytesIO(); n += 1
            sf.write(b, np.clip(librosa.resample(w, orig_sr=sr, target_sr=24000), -1, 1), 24000, format='FLAC', subtype='PCM_16'); z.writestr(r['id'] + '.flac', b.getvalue())
    sys.exit(f'รวมแล้ว {n} ประโยค  ขาด {len(lost)} {" ".join(lost)}  {os.path.getsize("hinghoi-voice.zip") / 1e6:.1f} MB')
if a.set == 'remake':
    for r in filter(done, rows):
        for n in range(1, len(index[r['id']]['takes']) + 1): w, sr = librosa.load(f'{OUT}/raw/{r["id"]}-{n}.flac', sr=None); sf.write(f'{OUT}/{r["id"]}-{n}.wav', final(r, w, sr, index[r['id']]['takes'][n - 1]), sr)
    page(); sys.exit(f'ปรับใหม่แล้ว {len(index)} ประโยค')
rows = [r for r in rows if not picked(r)]; todo = [r for r in rows if not done(r)]; print(f'ทั้งหมด {len(rows)} เสร็จแล้ว {len(rows) - len(todo)}', flush=True)
if todo:
    start = time.time()
    from voxcpm import VoxCPM
    model = next((d for d in ('model', '../model') if os.path.exists(d + '/config.json')), 'openbmb/VoxCPM2')
    tts = VoxCPM.from_pretrained(model, load_denoiser=False, optimize=False); sr = tts.tts_model.sample_rate
    SET = {w: [dict(reference_wav_path=f'{KEEP}/{w}.wav', prompt_wav_path=f'{KEEP}/{w}.wav', prompt_text=P.WHO[w][1])] for w in P.WHO}  # พูดต่อจากต้นแบบ
    base = {w: P.pitch(*librosa.load(f'{KEEP}/{w}.wav', sr=None)) for w in P.WHO}
def make(r):
    who, all, modes = r['who'], [], SET[r['who']]
    for n in range(a.takes):
        k, m = n % len(r['ways']), int(len(modes) > 1 and n % 4 == 3)  # ผู้ใช้เลือกแบบพูดต่อจากต้นแบบ 6 ใน 7
        w = np.asarray(tts.generate(text=r['ways'][k].replace('|', ' '), **modes[m], cfg_value=2.5, inference_timesteps=20, max_len=60), dtype=np.float64).squeeze()
        if len(w) < .3 * sr: continue
        if '|' in r['ways'][k]:  # ตัดคำนำตรงช่วงเงียบยาวสุดในครึ่งแรก
            q = [x for x in P.quiet(w, sr) if x[0] > .15 * sr and x[1] < len(w) * .7]
            if not q: continue
            x = max(q, key=lambda x: x[1] - x[0]); w = w[x[1] - int(min(.08 * sr, (x[1] - x[0]) / 2)):]
        w = P.trim(w, sr); all.append(dict(measure(r, w, sr, base[who]), way=k, mode=m, w=w))
        if len(r['ways']) < 3 and n >= 3 and sum(fine(t, r) for t in all) >= 3: break
    if not all: raise ValueError('ไม่ได้เสียงเลย')
    low = min(t['up'] for t in all); best = sorted(all, key=lambda t: cost(t, r, low)); top = best[:3]
    if len({t['way'] for t in top}) == 1: top = top[:2] + ([t for t in best[3:] if t['way'] != top[0]['way']] or top[2:])[:1]  # มีให้ฟังทุกวิธีเขียน
    if len(r['ways']) > 2: top = sorted([t for k in range(len(r['ways'])) for t in [t for t in best if t['way'] == k][:2]], key=lambda t: cost(t, r, low))[:a.top]
    for n, t in enumerate(top, 1): sf.write(f'{OUT}/raw/{r["id"]}-{n}.flac', t['w'], sr); sf.write(f'{OUT}/{r["id"]}-{n}.wav', final(r, t['w'], sr, t), sr)
    bad = bool(sum(fine(t, r) for t in top) < 2)
    index[r['id']] = dict(ways=r['ways'], v=VER, bad=bad, takes=[{k: (round(v, 3) if k not in ('way', 'mode') else v) for k, v in t.items() if k != 'w'} for t in top])
    with open(INDEX + '.tmp', 'w', encoding='utf8') as f: json.dump(index, f, ensure_ascii=False, indent=0)
    os.replace(INDEX + '.tmp', INDEX); page()
    print(f'{sum(map(done, rows))}/{len(rows)} {r["id"]} {r["say"]}{"  น่าสงสัย" if bad else ""}  ' + ' '.join(f'[{"AB"[t["mode"]]}{t["way"] + 1} คำท้าย {t["word"]:.2f} จาง {t["fade"]:.2f} จังหวะ {t["pace"]:.2f} สูง {t["up"]:+.0f} ต่าง {t["off"]:.0f}]' for t in top) + f'  สุ่ม {len(all)}  รวม {time.time() - start:.0f} วิ', flush=True)
if todo and os.name == 'nt': import ctypes; ctypes.windll.kernel32.SetThreadExecutionState(0x80000001)  # ไม่ให้เครื่องหลับระหว่างทำ เลิกเองเมื่อโปรแกรมปิด
for n, r in enumerate(todo):
    if time.time() - start > a.minutes * 60 - 50: print('ครบเวลา รันใหม่เพื่อทำต่อ', flush=True); break
    try: make(r)
    except Exception as e: print(f'{r["id"]} {r["say"]} ข้ามไปก่อน: {type(e).__name__} {e}', flush=True)
    if a.minutes > 60: print(f'    เหลืออีก {len(todo) - n - 1} ประโยค ราว {(time.time() - start) / (n + 1) * (len(todo) - n - 1) / 60:.0f} นาที', flush=True)
page(); print('ฟังได้ที่ ' + os.path.abspath(f'{OUT}/listen.html'))
left = [r['id'] for r in rows if not done(r)]; sys.exit(1 if left and a.minutes > 60 else 0)
