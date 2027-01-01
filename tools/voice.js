// เสียงพูด: สร้างรายการประโยคให้คนอัด (docs/voice-lines.md) จาก js/text.js กับ js/text-say*.js และรวมไฟล์ใน voice/ เป็น js/voice-data.js
//   node tools/voice.js          ทำทั้งสองอย่าง แล้วบอกว่ายังขาดประโยคไหน ไฟล์ไหนชื่อผิดหรือใหญ่ไป
//   node tools/voice.js --check  ไม่เขียนไฟล์ แค่ตรวจว่ารายการยังตรงกับข้อความในเกม
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), at = (p) => path.join(ROOT, p);
global.window = {}; for (const f of ['config', 'text', 'text-lesson', 'text-menu', 'text-news', 'text-say', 'text-say2']) (0, eval)(fs.readFileSync(at(`js/${f}.js`), 'utf8'));
const T = global.window.Game.text, WAYS = Object.keys(T.ways), MIME = { '.m4a': 'mp4', '.mp3': 'mpeg', '.ogg': 'ogg', '.webm': 'webm', '.wav': 'wav' };
const BIG = 60e3, TOTAL = 4.5e6; // ต่อไฟล์ และรวมทุกไฟล์ (ไบต์) เกมทั้งไฟล์ต้องไม่เกิน 8 MB

const ids = T.stages.flatMap((s) => s.z.map((_, i) => `${s.id}z${i + 1}`)).filter((id) => T.play[id]);
const who = (id) => (/^s[478]/.test(id) ? 'วับ' : 'วิบ'), str = (v) => typeof v === 'string';
const place = (id) => { const s = T.stages.find((e) => id.startsWith(e.id)), z = /z(\d+)/.exec(id); return s.n + (z ? ` / ${s.z[z[1] - 1]}` : ''); };
const SETS = [
  ['ชุดที่ 1 คำสั่งของแต่ละโซน (อัดชุดนี้ก่อน)', 'พูดตอนเริ่มโซน ช่วยเด็กที่ยังอ่านไม่คล่องมากที่สุด',
    [...ids.filter((id) => str(T.play[id].goal)).map((id) => [id, T.play[id].goal]), ['swap', T.swap]]],
  ['ชุดที่ 2 คำสั่งของวิธีเล่นซ้ำ', 'พูดตอนเริ่มแบบที่ 2 และ 3 ของโซน',
    ids.flatMap((id) => WAYS.filter((w) => str(T.play[id][w])).map((w) => [`${id}-${w}`, T.play[id][w]]))],
  ['ชุดที่ 3 ทำเป็นแล้ว', 'พูดตอนได้ดาว', ids.filter((id) => str(T.play[id].can)).map((id) => [`${id}-can`, T.can.replace(':', '') + T.play[id].can])],
  ['การ์ดสอน', 'พูดบนการ์ดของใหม่ ชื่อก่อน แล้ววิธีทำทีละขั้น ช่องสุดท้ายคือข้อความที่เห็น', T.cards.list.map(([id, show, say, by]) => [id, say, by, show])],
  ['เมนูและขั้นในด่าน 1-3', 'ชี้ปุ่มในเมนูแล้วอ่านให้ฟัง และพูดท่าที่ต้องทำตามป้ายที่เป้า (js/text-say2.js) ช่องสุดท้ายคือข้อความที่เห็น',
    T.says.list.map(([id, show, say]) => [id, say, 'วิบ', show])]
];
const all = SETS.flatMap((s) => s[2]);
const empty = all.filter((e) => !str(e[1])); if (empty.length) throw new Error('ประโยคว่าง: ' + empty.map((e) => e[0]).join(' '));
for (const [k, p] of Object.entries(T.cards.plan)) { const s = [].concat(T.news[k][2] || []), seen = (n) => (T.cards.list.find((e) => e[0] === p[n]) || [])[1];
  if (k !== 'lang') s.forEach((t, i) => { if (seen(i + 1) !== t) throw new Error(`การ์ด ${k} ขั้น ${i + 1} ใน js/text-say.js ไม่ตรงกับ js/text-news.js: ${t}`); }); }
const doc = `# รายการประโยคให้คนอัดเสียง

ไฟล์นี้สร้างเองจาก \`js/text.js\` และ \`js/text-say.js\` \`js/text-say2.js\` ด้วย \`node tools/voice.js\` ห้ามแก้ด้วยมือ ทั้งหมด ${all.length} ประโยค เกมเล่นได้ครบโดยไม่มีเสียงพูด อัดเท่าที่ไหวได้

## วิธีอัด
- ใช้แอปอัดเสียงในโทรศัพท์ ในห้องเงียบ ถือห่างปากราวหนึ่งฝ่ามือ
- หนึ่งประโยคต่อหนึ่งไฟล์ ไม่เกิน 4 วินาที เว้นเงียบหัวท้ายไม่เกินครึ่งวินาที
- พูดช้าและชัด เหมือนชวนน้องเล่น ไม่ต้องตะโกน คำต้องตรงกับในตาราง เพราะเด็กเห็นข้อความเดียวกันบนจอ
- วิบ (เมาส์) เสียงสดใส วับ (คีย์บอร์ด) เสียงใจเย็น คนเดียวอัดทั้งสองตัวได้
- ตั้งชื่อไฟล์ตามรหัส เช่น \`s1z1.m4a\` วางใน \`voice/\` แล้วรัน \`node tools/voice.js\`
- อย่าพูดชื่อจริงของใคร

โซนพิมพ์บางโซนไม่มีในชุดที่ 1 เพราะป้ายเปลี่ยนตามคำที่ต้องพิมพ์

${SETS.map(([h, p, l]) => `## ${h}\n${p} (${l.length} ประโยค)\n\n| รหัส | ใครพูด | ประโยค | อยู่ที่ |\n|---|---|---|---|\n${l.map(([id, t, by, show]) =>
    `| ${id} | ${id === 'swap' ? 'วิบ' : by || who(id)} | ${t} | ${id === 'swap' ? 'หน้าสลับที่' : show || place(id)} |`).join('\n')}`).join('\n\n')}
`;
const files = fs.readdirSync(at('voice')).filter((f) => MIME[path.extname(f).toLowerCase()]).sort(), voices = {}, warn = []; let sum = 0;
for (const f of files) { const id = path.parse(f).name, b = fs.readFileSync(at('voice/' + f)); sum += b.length;
  if (!all.some((e) => e[0] === id)) { warn.push(`ชื่อไม่ตรงกับรหัสไหน: ${f}`); continue; } if (voices[id]) warn.push(`มีสองไฟล์: ${id}`);
  if (b.length > BIG) warn.push(`ใหญ่ไป ${Math.round(b.length / 1e3)} KB: ${f}`);
  voices[id] = `data:audio/${MIME[path.extname(f).toLowerCase()]};base64,${b.toString('base64')}`; }
if (sum > TOTAL) warn.push(`รวม ${(sum / 1e6).toFixed(1)} MB เกิน ${TOTAL / 1e6} MB ให้บีบไฟล์เป็น 48 kbps`);
const data = `// สร้างเองจากไฟล์ใน voice/ ด้วย node tools/voice.js ห้ามเปิดอ่านหรือแก้ด้วยมือ
window.Game.voices = {${Object.entries(voices).map(([k, v]) => `\n'${k}': '${v}'`).join(',')}${files.length ? '\n' : ''}};\n`;
const OUT = [['docs/voice-lines.md', doc], ['js/voice-data.js', data]], check = process.argv.includes('--check');
const stale = OUT.filter(([p, s]) => !fs.existsSync(at(p)) || fs.readFileSync(at(p), 'utf8') !== s).map((e) => e[0]);
if (check) { if (stale.length) { console.error('ยังไม่ตรงกับข้อความหรือไฟล์ล่าสุด รัน node tools/voice.js: ' + stale.join(' ')); process.exit(1); } }
else { OUT.forEach(([p, s]) => fs.writeFileSync(at(p), s)); console.log(`${all.length} ประโยค มีเสียงแล้ว ${Object.keys(voices).length}`); }
warn.forEach((w) => console.log(w));
