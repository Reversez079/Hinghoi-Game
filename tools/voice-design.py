# ออกแบบเสียงใหม่ของวิบกับวับบนคอมของตัวเอง (Windows, Mac หรือ Linux)  ใช้ไฟล์นี้ไฟล์เดียว ไม่ต้องมีไฟล์อื่นของเกม  เสียงที่ได้เป็นเสียงสังเคราะห์
#   python voice-design.py            ขั้น 1: สร้างต้นแบบจากคำบรรยายใน TONE อย่างละ 3 แบบ ลงโฟลเดอร์ voices
#   python voice-design.py wib-a-2    ขั้น 2: ใช้ต้นแบบที่ชอบ (ชื่อไฟล์ ไม่ต้องมี .wav) พูดประโยคในเกม ใส่ได้หลายชื่อ
#   มีเสียงที่ชอบอยู่แล้ว: วางในโฟลเดอร์ voices ตั้งชื่อ wib-my.wav หรือ wab-my.wav แล้วรัน  python voice-design.py wib-my
#   ไฟล์ที่ทำแล้วจะข้าม อยากสุ่มใหม่ให้ลบไฟล์นั้นก่อน  อยากเปลี่ยนโทนให้แก้คำใน TONE
# ต้องทำสองขั้น เพราะถ้าบรรยายใหม่ทุกประโยค จะได้คนละเสียงทุกครั้ง
import os, sys

MODEL, OUT, TAKES = 'pythainlp/MaFaiTTS-v1', 'voices', 3
TONE = {
    'wib-a': 'เด็กผู้หญิงอายุสิบขวบ เสียงใส ร่าเริง ซุกซน ยิ้มแย้ม พูดไม่เร็ว ชัดถ้อยชัดคำ',
    'wib-b': 'ตัวละครหิ่งห้อยในการ์ตูนเด็ก เสียงเล็กใส สูง ตื่นเต้น พลังล้น พูดชัดถ้อยชัดคำ',
    'wib-c': 'ผู้หญิงวัยรุ่น เสียงสดใส มีพลัง ชวนเพื่อนไปผจญภัย เป็นมิตร พูดไม่เร็ว ชัดถ้อยชัดคำ',
    'wab-a': 'เด็กผู้หญิงอายุสิบสองขวบ เสียงนุ่ม ใจเย็น อ่อนโยน พูดช้า ชัดถ้อยชัดคำ',
    'wab-b': 'ผู้หญิงวัยรุ่น เสียงนุ่ม อบอุ่น ใจเย็น แบบเล่านิทานก่อนนอน พูดช้า ชัดถ้อยชัดคำ',
    'wab-c': 'เด็กผู้ชายอายุสิบสองขวบ เสียงนุ่ม ใจเย็น เป็นมิตร พูดช้า ชัดถ้อยชัดคำ',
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
    wav = tts.generate(text=text, reference_wav_path=ref, cfg_value=2.0, inference_timesteps=10)
    sf.write(at(name), wav, tts.tts_model.sample_rate); print(f'{i}/{len(jobs)} {at(name)}', flush=True)
print('ครบแล้ว ฟังได้ในโฟลเดอร์ ' + OUT)
