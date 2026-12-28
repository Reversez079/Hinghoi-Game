// node drafts/s23/shot.js <โฟลเดอร์>  ถ่ายร่าง S23 ด้วยจอมือถือ แท็บเล็ต และคอม
const { chromium, devices } = require('playwright'), path = require('path'), out = process.argv[2], ROOT = path.resolve(__dirname, '../..');
(async () => { const b = await chromium.launch(), run = async (dev, name, js, seed) => { const o = dev ? { ...devices[dev] } : { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 }; delete o.defaultBrowserType;
  const p = await (await b.newContext({ ...o, reducedMotion: 'reduce' })).newPage(); p.on('pageerror', (e) => console.log(name, e.message)); await p.goto('file://' + path.join(ROOT, 'hinghoi-game.html'));
  await p.waitForSelector('html[data-ready]'); await p.addScriptTag({ path: path.join(__dirname, 'draft.js') }); await p.waitForTimeout(1200); if (seed) { await p.evaluate(seed); await p.waitForTimeout(1500); }
  if (js) await p.evaluate(js); await p.waitForTimeout(500); await p.screenshot({ path: path.join(out, name + '.png') }); console.log(name); };
await Promise.all([run('iPhone 13', 'p-now'), run('iPhone 13', 'p-a', 'Draft.phone("a")'), run('iPhone 13', 'p-g', 'Draft.grown()'), run('iPhone 13 landscape', 'l-b', 'Draft.phone("b")'),
  run('iPhone 13 landscape', 'l-a', 'Draft.phone("a")')]);
await Promise.all([run('iPad (gen 7) landscape', 't-a', 'Draft.phone("a")'), run('', 'd-t', 'Draft.desk()', 'Game.app.go("teach")'), run('', 'd-tnow', '', 'Game.app.go("teach")'), run('', 'd-b', 'Draft.back()', 'Game.app.go("set")')]); 
  // ภาพตัวอย่างลิงก์ 1200x630 จากภาพปกเดิม เปลี่ยนป้ายล่างเป็นคำบอกว่าเกมอะไร
  const fs = require('fs'), uri = (f, t) => `data:image/${t || 'png'};base64,` + fs.readFileSync(f).toString('base64'), font = /@font-face[^}]*Kodchasan[^}]*\}/.exec(fs.readFileSync(path.join(ROOT, 'lib/fonts.css'), 'utf8'))[0];
  const og = await b.newPage({ viewport: { width: 1200, height: 630 } }); await og.setContent(`<style>${font} body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;background:url(${uri(path.join(ROOT,
    'drafts/cover/cover.png'))}) 0 0/1200px auto} b{position:absolute;left:50%;bottom:9px;translate:-50% 0;padding:8px 40px;border-radius:20px;white-space:nowrap;font:700 42px/1.4 Kodchasan;color:#6b2f3c;
    background:linear-gradient(#fffaf0,#ffe2b4);box-shadow:0 0 0 4px #ffcf7a,0 5px 0 4px #a8683c}</style><b>เกมฝึกใช้คอม สำหรับเด็กประถม เล่นฟรี</b>`); await og.waitForTimeout(400);
  await og.screenshot({ path: path.join(out, 'og.jpg'), type: 'jpeg', quality: 86 });
  // แผ่นรวม
  const I = (n) => uri(path.join(out, n + '.png')), box = (t, h) => `<div><p class="${/ตอนนี้/.test(t) ? 'n' : ''}">${t}</p>${h}</div>`, ph = (n) => `<img src="${I(n)}" height="720" style="border-radius:26px">`;
  const chat = (inner) => `<div class="chat"><u>https://reversez079.github.io/Hinghoi-Game/</u>${inner}</div>`;
  const SHEET = { '1-phone': ['1. เปิดจากมือถือ', [['ตอนนี้ ภาพเล็ก แต่กดเล่นได้', ph('p-now')], ['ก (แนะนำ) บอกให้เปิดบนคอม ส่งลิงก์ได้เลย', ph('p-a')], ['กด "สำหรับครูและผู้ปกครอง"', ph('p-g')],
      ['ก จอแนวนอน', `<img src="${I('l-a')}" width="640" style="border-radius:20px"><p>ข เล่นได้ตามเดิม มีแถบเตือน</p><img src="${I('l-b')}" width="640" style="border-radius:20px">`]]],
    '2-link': ['2. แชร์ลิงก์ในแชท (หน้าตาจริงต่างกันไปตามแอป)', [['ตอนนี้ มีแต่ข้อความ', chat('<div class="cd"><b>หิ่งห้อยปลุกเมืองคอม</b><span>เกมสอนใช้คอมพิวเตอร์ครั้งแรกและฝึกพิมพ์ สำหรับเด็กประถม</span></div>')],
      ['แบบใหม่', chat(`<div class="cd"><img src="${uri(path.join(out, 'og.jpg'), 'jpeg')}" width="100%"><b>หิ่งห้อยปลุกเมืองคอม</b><span>เกมฝึกเมาส์ แป้นพิมพ์ ไฟล์ และเน็ต สำหรับเด็กประถม เล่นฟรีบนคอม</span></div>`)]]],
    '3-pc': ['3. บนคอม', [['ตอนนี้ ใบพิมพ์สำหรับครู', `<img src="${I('d-tnow')}" width="760">`], ['แบบใหม่ เพิ่มข้อมูลสำหรับครูและผู้ปกครอง', `<img src="${I('d-t')}" width="760">`],
      ['เปิดเกมอีกครั้งหลังเว้นไปนาน ถามก่อนว่าใครเล่น', `<img src="${I('d-b')}" width="760">`]]] };
  for (const [f, [t, list]] of Object.entries(SHEET)) { const p = await b.newPage({ viewport: { width: 2400, height: 600 }, deviceScaleFactor: 1 }); await p.setContent(`<style>${font} body{margin:0;width:max-content;padding:22px;background:#241640;
    color:#ffe07a;font:700 26px/1.4 Kodchasan} h1{margin:0 0 6px;font-size:36px;color:#fff6e2} .r{display:flex;gap:28px;align-items:flex-start} p{margin:8px 0} .n{color:#ff9a8a} img{display:block} .chat{width:620px;padding:18px;border-radius:24px;background:#dfe8f4;color:#223}
    .chat u{display:block;margin-bottom:12px;color:#2456b0;font-size:20px} .cd{border-radius:16px;overflow:hidden;background:#fff;padding-bottom:14px} .cd b,.cd span{display:block;padding:10px 18px 0} .cd span{font-size:20px;color:#667}</style><h1>${t}</h1><div class="r">${
    list.map(([a, h]) => box(a, h)).join('')}</div>`); await p.waitForTimeout(500); await (await p.$('body')).screenshot({ path: path.join(out, f + '.jpg'), type: 'jpeg', quality: 86 }); }
  await b.close(); })();
