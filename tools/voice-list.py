# รายการประโยคและวิธีเขียนให้เครื่องอ่าน สำหรับ tools/voice-home.py: python3 tools/voice-list.py (ต้องมี pythainlp กับ python-crfsuite) ได้ drafts/voice/home.json (ทำใหม่เมื่อข้อความในเกมเปลี่ยน)
# กติกาอยู่ docs/design/voice.md: ไม่เว้นวรรคที่ทำให้พูดขาดเป็นท่อน และทำเครื่องหมายประโยคที่ไม่มั่นใจ (ask)
import json, os, re, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.dont_write_bytecode = True; sys.path.insert(0, 'drafts/voice')
from names import NAMES
OLD = json.load(open('drafts/voice/ready/index.json', encoding='utf8'))
HARD = ('ลิฟต์|แท็บ|ชิฟต์|คอนโทรล|เอ็นเทอร์|แคปส์|นัมล็อก|สเปซ|แฟ้ม|ไฟล์|คลุม|ค้าง|ล้อ|ปลุก|ย้อนกลับ|ลูกศร|วรรณยุกต์|[A-Za-z]')
PICKED = set()
KEYS = {'เอ็นเทอร์': 'Enter', 'ชิฟต์': 'Shift', 'คอนโทรล': 'Control', 'แคปส์ล็อก': 'Caps Lock', 'นัมล็อก': 'Num Lock', 'สเปซบาร์': 'Spacebar'}
ABC = {'เอ': 'A', 'ซี': 'C', 'วี': 'V', 'แซด': 'Z'}
TRY = {  # วิธีเขียนเฉพาะประโยค (ผู้ใช้ฟังแล้วไม่ผ่าน)  ก่อน | = คำนำที่ตัดทิ้ง ช่วยคำสั้น เช่น 'ทีนี้นะ...|หมุนล้อ'
    'c-point-0': ['ปลายลูกสอน คือจุดที่ชี้'],  # ผู้ใช้เลือก
    's8z2': ['เปิดหลายแท็ป แล้วเลือกเกาะ'], 's8z2-can': ['ทำเป็นแล้ว สลับและปิดแท็ป'], 's4z4-can': ['ทำเป็นแล้ว กดเลขที่นัมแพ็ด'],
    's7z1-can': ['ทำเป็นแล้ว เปิดบาวเซ้อ', 'ทำเป็นแล้ว เปิดบราวเซ้อ', 'ทำเป็นแล้ว เปิด browser'],  # ผู้ใช้บอกว่าอ่าน บาว-เซ้อ
    's4z3-order': ['พิมพ์ป้ายให้เหมือนแบบ', 'พิมพ์ป้าย ให้เหมือนแบบ', 'พิมพ์ป้ายให้เหมือนแบบ.'],
    'm-post': ['ไปสะนีย์'], 'd-into0': ['ใส่แฟ้มสวน'], 'd-drag-apple': ['ลากรูปแอปเปิ้ล']}
READ = {'กากบาท': 'กากะบาท', 'ไปรษณีย์': 'ไปสะนีย์', 'หน้าต่าง ๆ': 'หน้าต่างต่าง'}  # ผู้ใช้บอกคำอ่าน ใช้ทุกประโยค
RISK = {'ประภาคาร': 'ประพาคาน', 'พัสดุ': 'พัดสะดุ', 'เบราว์เซอร์': 'เบราเซ่อ', 'ลิงก์': 'ลิ้ง', 'ผลไม้': 'ผนละไม้', 'ประโยค': 'ประโหยก',
        'แท็บ': 'แท็ป', 'แอปเปิล': 'แอปเปิ้ล'}  # คำเสี่ยง ทำให้เลือกทั้งสองวิธีเขียน
def ways(id, say):  # แบบแรกคือคำไทยล้วน แบบที่สอง (ถ้ามีชื่อปุ่ม) เขียนชื่อปุ่มเป็นอังกฤษ
    if id in TRY: return TRY[id]
    t = re.sub(r'(คำว่า|ฝึกเคาะ|กด) (?=\S)', r'\1', say)
    t = t.replace('ดับเบิลคลิก', 'ดับเบิ้ลคลิก')  # ผู้ใช้เลือกแบบมีไม้โท
    for k, v in READ.items(): t = t.replace(k, v)
    if 'ลูกศร' in t: return [t, t.replace('ลูกศร', 'ลูกสอน')]
    if re.match('d-(in|open|pic|into|note|drag|mark)', id): t = t.replace(' ', '')
    t = t.replace(' หนึ่งที', 'หนึ่งที')
    r = t
    for a, b in RISK.items(): r = r.replace(a, b)
    if r != t: return [t, r]
    e = re.sub('กด(' + '|'.join(ABC) + r')(?= |$|หนึ่งที)', lambda m: 'กด ' + ABC[m[1]] + ' ', t)
    for k, v in KEYS.items(): e = re.sub(f' ?{k} ?', f' {v} ', e)
    e = re.sub(' +', ' ', e).strip(); return [t] if e == t else [t, e]
from pythainlp.tokenize import syllable_tokenize
SPOKEN = {'Enter': 'เอ็นเทอร์', 'Shift': 'ชิฟต์', 'Control': 'คอนโทรล', 'Caps Lock': 'แคปส์ล็อก', 'Num Lock': 'นัมล็อก', 'Spacebar': 'สเปซบาร์', 'Numpad': 'นัมแพด', 'Backspace': 'แบ็กสเปซ', 'รหัส': 'ระ หัส'}
def count(t):  # จำนวนพยางค์ ใช้วัดจังหวะ (วินาทีต่อพยางค์)
    for k, v in SPOKEN.items(): t = t.replace(k, v)
    return sum(1 for x in syllable_tokenize(t) if re.search('[ก-ฮA-Za-z]', x) and not re.fullmatch('[ก-ฮ]์', x))
def live(t):  # คำท้ายลากเสียงได้ไหม (ชี้ ลง ไป) คำตายลากไม่ได้ (ลาก ครบ เคาะ)
    t = re.sub('[็-๋]', '', re.sub('[ก-ฮ][ุิ]?์', '', t.strip()))
    return bool(re.search('[A-Za-z]$', t)) and not re.search('(Shift|Lock|Backspace|Tab)$', t) or bool(re.search('([ไใ][ก-ฮ]{1,2}|[เแโ][ก-ฮ])$', t)) or not re.search('[A-Za-zะกขคฆบปพภฟดตถทธสศษซจชฎฏฐฑฒ]$', t)
SPELL = {'ฃอ ขวด': 'ขอ ขวด', 'ฅอ คน': 'คอ คน', 'ฆอ ระฆัง': 'คอ ระคัง', 'ฌอ เฌอ': 'ชอ เชอ', 'ญอ หญิง': 'ยอ หยิง', 'ฎอ ชฎา': 'ดอ ชะดา', 'ฏอ ปฏัก': 'ตอ ปะตัก', 'ฑอ มณโฑ': 'ทอ มนโท',
         'ฒอ ผู้เฒ่า': 'ทอ ผู้เท่า', 'ณอ เณร': 'นอ เนน', 'ทอ ทหาร': 'ทอ ทะหาน', 'ธอ ธง': 'ทอ ทง', 'ภอ สำเภา': 'พอ สำเพา', 'ศอ ศาลา': 'สอ สาลา', 'ษอ ฤๅษี': 'สอ รือสี', 'ฬอ จุฬา': 'ลอ จุลา',
         'ไม้จัตวา': 'ไม้จัดตะวา', 'การันต์': 'การัน', 'ไปยาลน้อย': 'ไปยานน้อย', 'เอ็กซ์': 'เอ็ก'}  # ชื่อที่เสี่ยงอ่านผิด เพิ่มแบบเขียนตามคำอ่าน
def name(t):  # ชื่อสั้น: พูดเดี่ยว และพูดหลังคำนำที่ตัดทิ้ง  ชื่อปุ่มเขียนอังกฤษได้อีกแบบ
    t = t.replace('ปุ่ม ', 'ปุ่ม').replace('ลูกศร', 'ลูกสอน').replace('แท็บ', 'แท็ป'); e = next((t.replace(k, ' ' + v) for k, v in KEYS.items() if k in t), None)
    s = SPELL.get(t) or ('สะหระ ' + t[3:].strip() if t.startswith('สระ') else None)  # สระ ตัวเดียวอาจถูกอ่านว่า สะ (สระน้ำ)
    return [t, e or 'ทีนี้นะ...|' + t] + ([s] if s else [])
rows, group = [], ''
for s in open('docs/voice-lines.md', encoding='utf8'):
    if s.startswith('## '): group = s[3:].strip()
    m = re.match(r'\| ([\w-]+) \| (วิบ|วับ) \| (.+?) \| (.+?) \|', s)
    if m:
        ask = bool(re.search(HARD, m[3])) or OLD.get(m[1], {}).get('same', 1) < .9
        rows.append(dict(id=m[1], who='wib' if m[2] == 'วิบ' else 'wab', say=m[3], ways=ways(m[1], m[3]), ask=ask and m[1] not in PICKED, group=group))
rows += [dict(id=n[0], who='wab', say=n[3], ways=name(n[3]), ask=True, name=True, group=n[1]) for n in NAMES]
for r in rows:  # คำสั้นมากให้มีแบบที่พูดคำนำก่อนแล้วตัดทิ้งด้วย
    if not r['ask'] and len(r['ways']) == 1 and count(r['ways'][0]) < 3: r['ways'].append('ทีนี้นะ...|' + r['ways'][0])
for r in rows: r['syl'], r['live'] = count(r['ways'][0]), live(r['ways'][0])
json.dump(rows, open('drafts/voice/home.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
print(len(rows), 'เสียง  ประโยคที่ไม่มั่นใจ', sum(r['ask'] and not r.get('name') for r in rows), ' ชื่อสั้น', sum(bool(r.get('name')) for r in rows))
