# โมเดลเสียงและหูฟังตรวจเสียง ใช้ร่วมกันระหว่าง voice-make.py กับ voice-try.py  (เรียกจากโฟลเดอร์หลักของเกม)
import os, re
import warnings; warnings.filterwarnings('ignore'); os.environ['TQDM_DISABLE'] = '1'
import librosa, numpy as np, parselmouth, soundfile as sf, torch
from transformers import WhisperForConditionalGeneration, WhisperProcessor, logging
from transformers.modeling_outputs import BaseModelOutput
from voxcpm import VoxCPM
if not re.search('avx512_bf16|amx_bf16', open('/proc/cpuinfo').read()):  # ซีพียูที่คำนวณ bfloat16 เองไม่ได้ ช้ากว่า float32 เกิน 5 เท่า (กินแรม 13 GB)
    import voxcpm.model.voxcpm2 as vm; vm.pick_runtime_dtype = lambda *_: 'float32'
tts = VoxCPM.from_pretrained(os.environ.get('VOICE_MODEL', 'pythainlp/MaFaiTTS-v1'), load_denoiser=False, optimize=False); SR = tts.tts_model.sample_rate
W = 'openai/whisper-large-v3-turbo'; ear = WhisperForConditionalGeneration.from_pretrained(W, dtype=torch.bfloat16).eval()
proc = WhisperProcessor.from_pretrained(W)
START = [ear.config.decoder_start_token_id] + [t for _, t in proc.get_decoder_prompt_ids(language='th', task='transcribe')]
logging.set_verbosity_error()
NUM = {'1': 'หนึ่ง', '2': 'สอง', '4': 'สี่', '5': 'ห้า', '6': 'หก'}  # Whisper เขียนเลขหรือคำก็ได้
flat = lambda t: re.sub('[12456]', lambda m: NUM[m[0]], re.sub(r'[\s.,!?ๆ]', '', t).lower())

def pitch(w, sr):  # praat วัดคำสั้น ๆ ได้แม่นกว่า librosa.pyin
    f = parselmouth.Sound(w.astype(np.float64), sr).to_pitch_ac(.02, 130, voicing_threshold=.3, pitch_ceiling=900).selected_array['frequency']
    return float(np.median(f[f > 0])) if (f > 0).any() else 0
def trim(w):  # ตัดเงียบหัวท้าย เหลือขอบนิดเดียว ปรับดังเท่ากัน
    _, (s, e) = librosa.effects.trim(w, top_db=38, frame_length=1024, hop_length=256); w = w[max(0, s - int(.03 * SR)):e + int(.09 * SR)].copy()
    n, m = int(.01 * SR), int(.04 * SR); w[:n] *= np.linspace(0, 1, n); w[-m:] *= np.linspace(1, 0, m)
    r = librosa.feature.rms(y=w, frame_length=2048, hop_length=512)[0]; w *= 10 ** (-19 / 20) / np.sqrt(np.mean(r[r > r.max() * .15] ** 2))
    p = np.abs(w).max(); return w * min(1, .94 / p)

def listen(x):  # ฟังแค่ 8 วินาทีแรก (ประโยคยาวไม่ถึง 4) เร็วกว่าฟังเต็ม 30 วินาทีหลายเท่า
    m = ear.model.encoder; h = torch.nn.functional.gelu(m.conv2(torch.nn.functional.gelu(m.conv1(x[..., :800])))).permute(0, 2, 1)
    h = h + m.embed_positions.weight[:h.shape[1]]
    for layer in m.layers: h = layer(h, None); h = h[0] if isinstance(h, tuple) else h
    return BaseModelOutput(last_hidden_state=m.layer_norm(h))

def doubt(enc, text):  # Whisper แปลกใจแค่ไหนถ้าประโยคเป็นแบบนี้ (น้อย = ชัด)
    ids = proc.tokenizer(text, add_special_tokens=False).input_ids; seq = torch.tensor([START + ids])
    lp = ear(encoder_outputs=enc, decoder_input_ids=seq).logits[0, len(START) - 1:-1].float().log_softmax(-1)
    return -float(lp[range(len(ids)), ids].mean())

def hear(w):  # คืน (ที่ได้ยินเป็นตัวหนังสือ, ตัวช่วยถามต่อว่าเดายากแค่ไหน)
    x = proc(librosa.resample(w, orig_sr=SR, target_sr=16000), sampling_rate=16000, return_tensors='pt').input_features
    enc = listen(x.to(ear.dtype)); g = ear.generate(encoder_outputs=enc, language='th', task='transcribe', max_new_tokens=48)
    return proc.batch_decode(g, skip_special_tokens=True)[0].strip(), enc

LEAD, SAID = 'พูดตามนะ... ', 'พูดตามนะ'  # ชื่อสั้น ๆ พูดเดี่ยวแล้วเพี้ยน (กอ ไก่ เป็น กะกาย) ให้พูดทั้งประโยคแล้วตัดเอาท้าย
def cut(w):  # ช่วงเงียบแรกหลังคำว่า พูดตามนะ คืน (หน้า, ชื่อ) หรือ None ถ้าไม่มีช่วงเงียบชัด ๆ
    part = librosa.effects.split(w, top_db=34, frame_length=1024, hop_length=256)
    for (_, a1), (b0, _) in zip(part, part[1:]):
        if a1 > part[0][0] + .45 * SR and b0 - a1 > .14 * SR: return w[:a1 + int(.05 * SR)], w[max(a1, b0 - int(.06 * SR)):]
    return None
