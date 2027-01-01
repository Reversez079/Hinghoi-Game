# ออกแบบเสียงใหม่ของวิบกับวับบนคอมของตัวเอง (Windows, Mac หรือ Linux)  ใช้ไฟล์นี้ไฟล์เดียว ไม่ต้องมีไฟล์อื่นของเกม  เสียงที่ได้เป็นเสียงสังเคราะห์
#   python voice-design.py            ขั้น 1: สร้างต้นแบบจากคำบรรยายใน TONE อย่างละ 3 แบบ ลงโฟลเดอร์ voices
#   python voice-design.py wib-a-2    ขั้น 2: ใช้ต้นแบบที่ชอบ (ชื่อไฟล์ ไม่ต้องมี .wav) พูดประโยคในเกม ใส่ได้หลายชื่อ
#   มีเสียงที่ชอบอยู่แล้ว: วางในโฟลเดอร์ voices ตั้งชื่อ wib-my.wav หรือ wab-my.wav แล้วรัน  python voice-design.py wib-my
#     จะชัดขึ้นมากถ้ามีไฟล์ wib-my.txt คู่กัน เขียนคำที่พูดในไฟล์เสียงให้ตรงทุกคำ (เขียนไม่ครบเสียงจะเพี้ยนหนัก)
#   ไฟล์ที่ทำแล้วจะข้าม อยากสุ่มใหม่ให้ลบไฟล์นั้นก่อน  อยากเปลี่ยนโทนให้แก้คำใน TONE
# ต้องทำสองขั้น เพราะถ้าบรรยายใหม่ทุกประโยค จะได้คนละเสียงทุกครั้ง
import os, sys

MODEL, OUT, TAKES = 'openbmb/VoxCPM2', 'voices', 3  # VoxCPM2 ตัวที่ติดตั้งไว้ ไม่ต้องโหลดอะไรเพิ่ม
TONE = {  # เขียนเป็นภาษาอังกฤษ ถ้าเขียนไทย VoxCPM2 บางครั้งอ่านคำบรรยายออกเสียงไปด้วย
    'wib-a': 'A ten-year-old girl, bright, cheerful and playful, smiling, clear pronunciation, not too fast',  # เด็กผู้หญิง ร่าเริง ซน
    'wib-b': 'A tiny firefly in a children\'s cartoon, small high-pitched voice, excited, full of energy, clear pronunciation',  # หิ่งห้อยในนิทาน
    'wib-c': 'A teenage girl, bright and energetic, inviting a friend on an adventure, friendly, clear pronunciation, not too fast',  # พี่สาววัยรุ่น
    'wab-a': 'A twelve-year-old girl, soft, calm and gentle, slow and clear pronunciation',  # เด็กผู้หญิง ใจเย็น
    'wab-b': 'A teenage girl, soft, warm and calm, telling a bedtime story, slow and clear pronunciation',  # พี่สาวเล่านิทาน
    'wab-c': 'A twelve-year-old boy, soft, calm and friendly, slow and clear pronunciation',  # เด็กผู้ชาย ใจเย็น
}
HELLO = {
    'wib': 'สวัสดี เราชื่อวิบ วันนี้มาเล่นเมาส์ด้วยกันนะ ค่อย ๆ ทำไปทีละขั้น',
    'wab': 'สวัสดี เราชื่อวับ วันนี้มาฝึกแป้นพิมพ์ด้วยกันนะ ค่อย ๆ ทำไปทีละขั้น',
}
LINES = {
    'wib': ['ปลุกดอกไม้ให้ตื่น', 'พาช่างขึ้นลิฟต์', 'กดค้าง แล้วลาก', 'ทำเป็นแล้ว เปิดแฟ้ม เลื่อนหา และลบไฟล์'],
    'wab': ['จำที่อยู่ แล้วพิมพ์เอง', 'ค้างไว้ แล้วกด เอ หนึ่งที', 'กดหนึ่งที เพื่อส่งคำ', 'พูดตามนะ... กอ ไก่'],
}

at = lambda name: os.path.join(OUT, name + '.wav')
def said(name):  # คำที่พูดในต้นแบบ: จากไฟล์ .txt หรือประโยคแนะนำตัวถ้าสร้างจากขั้น 1
    f = os.path.join(OUT, name + '.txt')
    if os.path.exists(f): return open(f, encoding='utf-8-sig').read().strip()
    return HELLO[name[:3]] if name[:-2] in TONE else None
picks = [p[:-4] if p.endswith('.wav') else p for p in map(os.path.basename, sys.argv[1:])]
for p in picks:
    if p[:3] not in LINES or not os.path.exists(at(p)): sys.exit(f'ไม่เจอ {at(p)} รันขั้น 1 ก่อน แล้วใส่ชื่อไฟล์ที่ชอบ เช่น wib-a-2')
if picks: jobs = [(f'{p}-say{i}', t, at(p)) for p in picks for i, t in enumerate(LINES[p[:3]], 1)]
else: jobs = [(f'{k}-{n}', f'({how}){HELLO[k[:3]]}', None) for k, how in TONE.items() for n in range(1, TAKES + 1)]
jobs = [j for j in jobs if not os.path.exists(at(j[0]))]
if not jobs: sys.exit('ทำครบแล้ว ฟังได้ในโฟลเดอร์ ' + OUT)

import soundfile as sf
from voxcpm import VoxCPM
os.makedirs(OUT, exist_ok=True)
tts = VoxCPM.from_pretrained(MODEL, load_denoiser=False, optimize=False)
for i, (name, text, ref) in enumerate(jobs, 1):
    words = said(name.rsplit('-say', 1)[0]) if ref else None
    more = dict(prompt_wav_path=ref, prompt_text=words) if words else {}
    wav = tts.generate(text=text, reference_wav_path=ref, cfg_value=2.5, inference_timesteps=20, **more)
    sf.write(at(name), wav, tts.tts_model.sample_rate); print(f'{i}/{len(jobs)} {at(name)}', flush=True)
print('ครบแล้ว ฟังได้ในโฟลเดอร์ ' + OUT)
