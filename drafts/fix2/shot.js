// node drafts/fix2/shot.js <โฟลเดอร์ปลายทาง>  ถ่ายหน้าจริงก่อนแก้และหลังวางร่าง แล้วรวมเป็นแผ่น
const { chromium } = require('playwright'), path = require('path'), out = process.argv[2], ROOT = path.resolve(__dirname, '../..');
const SHOTS = [['done', '', 'done'], ['done', '{done:"a"}', 'done-a'], ['done', '{done:"b"}', 'done-b'], ['book:s9:1', '', 'b91'], ['book:s9:1', '{book:"a"}', 'b91-a'], ['book:s9:1', '{book:"b"}', 'b91-b'],
  ['book:s7:4', '', 'b74'], ['book:s7:4', '{book:"a",font:1}', 'b74-a'], ['book:s7:4', '{book:"b",font:1}', 'b74-b'], ['ask:63', '', 'q63'], ['ask:63', '{ask:"a"}', 'q63-a'], ['ask:63', '{ask:"b"}', 'q63-b'],
  ['ask:21', '', 'q21'], ['ask:21', '{ask:"a"}', 'q21-a'], ['map', '', 'map'], ['map', '{font:1}', 'map-a'], ['book:s1:4', '', 'b14'], ['book:s1:4', '{ask:"a",book:"a",font:1}', 'b14-a'], ['book:s9:2', '{book:"a",font:1}', 'b92-a'], ['book:s5:2', '{book:"a",font:1}', 'b52-a'], ['book:s9:3', '{book:"a",font:1}', 'b93-a']];
(async () => { const b = await chromium.launch(), work = async () => { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' }); p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('file://' + path.join(ROOT, 'hinghoi-game.html')); await p.waitForSelector('html[data-ready]'); await p.addScriptTag({ path: path.join(__dirname, 'draft.js') });
  await p.evaluate(() => { const G = window.Game; G.config.news.on = false; G.config.speed = 8; G.players.set(1); });
  while (SHOTS.length) { const [go, fix, name] = SHOTS.shift(); await p.evaluate(([g, f]) => { const G = window.Game; window.Draft.set(f ? (0, eval)('(' + f + ')') : {}); G.save.data.stars = {};
    if (g === 'done') { G.save.data.stars = { s1z1: Object.keys(G.stage.zone('s1', 1).ways) }; G.app.go('play:s1:1:main'); } else G.app.go(g); }, [go, fix]);
  if (go === 'done') { await p.waitForFunction(() => window.Game.app.page === 'play'); await p.evaluate(() => { const G = window.Game; G.app.finish(G.stage.now); }); }
  await p.waitForTimeout(1700); await p.screenshot({ path: path.join(out, name + '.png') }); console.log(name, await p.evaluate(() => { const h = document.querySelector('.book h2'), n = document.querySelector('.train');
    if (!h) return window.Game.app.page; const r = document.createRange(); r.selectNodeContents(h); return Math.round(n.getBoundingClientRect().left - r.getBoundingClientRect().right); })); } };
await Promise.all([work(), work(), work()]);
  // แผ่นรวม: แถวละเรื่อง ป้ายบอกว่าอันไหนก่อนแก้ อันไหนร่าง
  const fs = require('fs'), img = (n) => 'data:image/png;base64,' + fs.readFileSync(path.join(out, n + '.png')).toString('base64');
  const SHEETS = { '1-next': ['1. ปุ่มไปโซนต่อไป', [['ตอนนี้ ปนสองฟอนต์ในปุ่มเดียว', 'done'], ['ก (แนะนำ) ฟอนต์เดียว มีรูปและเลขโซน', 'done-a'], ['ข ฟอนต์เดียว บรรทัดเดียว', 'done-b']]],
    '2-title': ['2. หัวข้อทับบรรทัด "ฝึก…"', [['ตอนนี้ ด่าน 9', 'b91'], ['ก (แนะนำ) ตัดชื่อที่ซ้ำกับแถบซ้าย', 'b91-a'], ['ข แยกสองบรรทัด การ์ดเตี้ยลง', 'b91-b'], ['ตอนนี้ ด่าน 7', 'b74'], ['ก', 'b74-a'], ['ข', 'b74-b']]],
    '3-ask': ['3. ปุ่มในถามวับ', [['ตอนนี้ เป็นแบบนี้ครบ 30 ข้อ', 'q63'], ['ก (แนะนำ) ปุ่มกลับมาตรงกับการ์ด', 'q63-a'], ['ข ข้อที่เหลือปุ่มเดียว เสนอคำถามใกล้กัน', 'q63-b'], ['ตอนนี้ ข้อที่มีสองปุ่ม', 'q21'], ['หลังแก้', 'q21-a']]],
    '4-more': ['4. ที่เจอเพิ่ม', [['ตอนนี้ แผ่นเหลืองหลังการ์ดจอจริง', 'b14'], ['หลังแก้', 'b14-a']]] };
  for (const [f, [t, list]] of Object.entries(SHEETS)) { const cols = list.length === 2 ? 2 : 3, p = await b.newPage({ viewport: { width: cols * 660 + 20, height: 500 }, deviceScaleFactor: 1.5 });
    await p.setContent(`<body style="margin:0;padding:18px 20px;background:#2a1c4a;color:#fff6e2;font:600 21px 'Noto Sans Thai Looped','Noto Sans Thai','Loma',sans-serif"><style>${/@font-face[^}]*Kodchasan[^}]*\}/.exec(fs.readFileSync(
      path.join(ROOT, 'hinghoi-game.html'), 'utf8'))[0]} body{font-family:Kodchasan,sans-serif!important}</style><div style="font-size:30px;margin-bottom:12px">${t}</div><div style="display:grid;grid-template-columns:repeat(${cols},640px);gap:16px 20px">${
      list.map(([w, n]) => `<div><div style="margin-bottom:6px;color:${/ตอนนี้/.test(w) ? '#ff9a8a' : '#ffe07a'}">${w}</div><img width="640" src="${img(n)}"></div>`).join('')}</div>`);
    await p.waitForTimeout(400); await p.screenshot({ path: path.join(out, f + '.jpg'), type: 'jpeg', quality: 88, fullPage: true }); }
  await b.close(); })();
