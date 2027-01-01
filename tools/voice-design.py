# ตัวอย่างเสียงใหม่ของวิบ (ผู้หญิง) กับวับ (ผู้ชาย) โทนสดใสร่าเริง  รันบนคอมที่ลง VoxCPM2 ไว้ ใช้ไฟล์นี้ไฟล์เดียว  เสียงที่ได้เป็นเสียงสังเคราะห์
#   python voice-design.py      เสร็จแล้วเปิด voices/listen.html กดฟังได้เลย
#   หยุดกลางคันด้วย Ctrl+C แล้วรันใหม่ได้ ไฟล์ที่เสร็จแล้วจะข้าม  อยากสุ่มใหม่ให้ลบโฟลเดอร์ voices  อยากเปลี่ยนโทนให้แก้คำใน TONE
# ทำต้นแบบจากคำบรรยายก่อน แล้วให้ต้นแบบนั้นพูดประโยคในเกม เพราะถ้าบรรยายใหม่ทุกประโยค จะได้คนละเสียงทุกครั้ง
import os, sys
for s in (sys.stdout, sys.stderr): s.reconfigure(encoding='utf-8', errors='replace')  # หน้าต่างคำสั่งของ Windows บางเครื่องพิมพ์ไทยไม่ได้

OUT, TAKES = 'voices', 2
TONE = [  # คำบรรยายเป็นภาษาอังกฤษ ถ้าเขียนไทย VoxCPM2 บางครั้งอ่านคำบรรยายออกเสียงไปด้วย
    ('wib-a', 'วิบ ก เด็กผู้หญิง ร่าเริง ซน', 'A cheerful ten-year-old girl, bright high-pitched voice, joyful and playful, big smile, clear pronunciation'),
    ('wib-b', 'วิบ ข สาวน้อยการ์ตูน พลังล้น', 'An anime girl hero, sparkling bright high voice, excited and joyful, full of energy, clear pronunciation'),
    ('wib-c', 'วิบ ค พี่สาวรายการเด็ก', 'A lively young woman hosting a kids TV show, sunny and cheerful, smiling voice, clear pronunciation'),
    ('wab-a', 'วับ ก เด็กผู้ชาย ร่าเริง', 'A cheerful twelve-year-old boy, bright clear voice, happy and friendly, big smile, clear pronunciation'),
    ('wab-b', 'วับ ข หนุ่มน้อยการ์ตูน สดใส', 'An anime boy hero, bright youthful male voice, excited and joyful, full of energy, clear pronunciation'),
    ('wab-c', 'วับ ค พี่ชายรายการเด็ก', 'A lively young man hosting a kids TV show, sunny and cheerful, smiling male voice, clear pronunciation'),
]
HELLO = {'wib': 'เย้! สวัสดี เราชื่อวิบ มาปลุกเมืองด้วยกันนะ ไปกันเลย!', 'wab': 'เย้! สวัสดี เราชื่อวับ มาฝึกพิมพ์ด้วยกันนะ ไปกันเลย!'}
SAY = {'wib': ['ปลุกดอกไม้ให้ตื่น', 'ทำเป็นแล้ว หมุนล้อเมาส์'], 'wab': ['จำที่อยู่ แล้วพิมพ์เอง', 'กดหนึ่งที เพื่อส่งคำ']}

at = lambda name: os.path.join(OUT, name + '.wav')
jobs = []
for key, _, how in TONE:
    who = key[:3]
    for n in range(1, TAKES + 1):
        ref = f'{key}{n}'; jobs.append((ref, f'({how}){HELLO[who]}', {}))
        jobs += [(f'{ref}-{i}', t, dict(reference_wav_path=at(ref), prompt_wav_path=at(ref), prompt_text=HELLO[who])) for i, t in enumerate(SAY[who], 1)]

def page():  # หน้ากดฟัง
    row = lambda f, t: f'<p>{t}<br><audio controls preload="none" src="{f}.wav"></audio></p>' if os.path.exists(at(f)) else ''
    body = ''.join(f'<h2>{label} (แบบ {n})</h2><div>' + row(f'{key}{n}', 'แนะนำตัว') + ''.join(row(f'{key}{n}-{i}', t) for i, t in enumerate(SAY[key[:3]], 1)) + '</div>'
                   for key, label, _ in TONE for n in range(1, TAKES + 1) if os.path.exists(at(f'{key}{n}')))
    css = 'body{font:18px/1.6 system-ui,sans-serif;max-width:1000px;margin:auto;padding:20px;background:#f6efe0;color:#33283f}div{display:flex;flex-wrap:wrap;gap:20px}h2{margin:24px 0 0}p{margin:6px 0}'
    with open(os.path.join(OUT, 'listen.html'), 'w', encoding='utf-8') as f:
        f.write(f'<!DOCTYPE html><html lang="th"><meta charset="utf-8"><title>เสียงใหม่ของวิบกับวับ</title><style>{css}</style><h1>เสียงใหม่ของวิบกับวับ</h1>{body}</html>')

todo = [j for j in jobs if not os.path.exists(at(j[0]))]
if todo:
    import soundfile as sf, torch
    from voxcpm import VoxCPM
    print('ใช้การ์ดจอ ' + torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'ไม่เจอการ์ดจอ จะช้ามาก', flush=True)
    os.makedirs(OUT, exist_ok=True)
    model = next((d for d in ('model', '../model') if os.path.exists(d + '/config.json')), 'openbmb/VoxCPM2')  # มีโมเดลในเครื่องแล้วใช้เลย
    tts = VoxCPM.from_pretrained(model, load_denoiser=False, optimize=False)
    for i, (name, text, ref) in enumerate(todo, 1):
        wav = tts.generate(text=text, cfg_value=2.5, inference_timesteps=20, **ref)
        sf.write(OUT + '/tmp.wav', wav, tts.tts_model.sample_rate); os.replace(OUT + '/tmp.wav', at(name)); page(); print(f'{i}/{len(todo)} {name}', flush=True)
page(); print('เสร็จแล้ว เปิดไฟล์นี้เพื่อฟัง: ' + os.path.abspath(os.path.join(OUT, 'listen.html')))
