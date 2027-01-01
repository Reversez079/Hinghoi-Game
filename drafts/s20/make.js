// ถ่ายภาพร่าง S20: node drafts/s20/make.js <โฟลเดอร์ชั่วคราว>  (ต้อง build เกมก่อน) แล้วรวมแผ่นด้วย sheet.py
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const OUT = process.argv[2], URL = 'file://' + path.join(__dirname, '../../hinghoi-game.html'), MOCK = fs.readFileSync(path.join(__dirname, 'mock.js'), 'utf8');
const HIDE = () => { const P = CanvasRenderingContext2D.prototype, f = P.fillText; P.fillText = function (t, ...a) { if (!/[\u0e00-\u0e7f]/.test(t)) f.call(this, t, ...a); };
  addEventListener('DOMContentLoaded', () => { const c = document.createElement('style'); c.textContent = '#ui *, #desk * { color: transparent !important; text-shadow: none !important; }'; document.head.append(c); }); };
const ev = (f) => (p) => p.evaluate(f), at = (x, y) => (p) => p.mouse.move(x, y, { steps: 4 });
const sign = (p) => p.evaluate(() => { const [x, y, side, word] = window.Draft.sign, w = window.Art.board.width(document.createElement('canvas').getContext('2d'), word, 31) + 78;
  window.Draft.box(side === 'left' ? x - w - 24 : side === 'right' ? x + 24 : x - w / 2, side === 'up' ? y - 100 : side === 'down' ? y + 24 : y - 38, w, 76); });
const SHOTS = { choose: ['', ev(() => window.Draft.choose())], inside: ['', ev(() => window.Draft.inside())],
  home: ['', ev(() => window.Draft.home()), 0, at(590, 672), ev(() => window.Draft.talk('.hp.post'))],
  map: ['#map', 0, 0, at(560, 205), ev(() => window.Draft.talk('[data-go="book:s2"]'))],
  book: ['#s1', ev(() => window.Draft.book()), 0, at(200, 300), ev(() => window.Draft.talk('[data-go="zone:s1:2"]'))],
  say1: ['#s3z1', 0, 0, at(640, 560), ev(() => window.Draft.box(...(() => { const r = document.querySelector('.goal').getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; })()))],
  say2: ['#s3z1', 0, 0, at(640, 560), sign],
  say3: ['#s3z1', 0, 0, async (p) => { const t = await p.evaluate(() => window.Game.stage.now.bot()[0]); await p.mouse.click(t.x, t.y); await p.mouse.move(700, 470, { steps: 4 }); await p.waitForTimeout(700); }, sign],
  fly: ['#s1z1', ev(() => { window.Draft.pic = 1; }), 1], flyold: ['#s1z1', 0, 1], still: ['#s1z2', ev(() => { window.Draft.pic = 1; }), 1, at(330, 480)], stillold: ['#s1z2', 0, 1, at(330, 480)],
  homeold: ['', 0, 1], homenew: ['', ev(() => window.Draft.home()), 1], bookold: ['#s1', 0, 1], booknew: ['#s1', ev(() => window.Draft.book()), 1],
  deskold: ['#s3z4', 0, 1], desknew: ['#s3z4', 0, 1, ev(() => { window.Draft.folders(); const f = window.Game.stage.now.targets, t = document.querySelector('.task .pic');
    const to = ['สวน', 'ตลาด', 'ของฝาก'].find((k) => document.querySelector('.task .say').textContent.endsWith(k)); t.style.cssText += ';display:inline-flex;align-items:center;width:auto;gap:8px';
    t.insertAdjacentHTML('beforeend', '<b style="color:#8f3f2a!important;font-size:40px">➜</b>' + window.Draft.mini(to)); })] };
(async () => { const b = await chromium.launch(), only = process.argv.slice(3), list = Object.entries(SHOTS).filter(([k]) => !only.length || only.includes(k)); fs.mkdirSync(OUT, { recursive: true });
  const one = async ([name, [hash, first, hide, ...then]]) => { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log(name, e.message));
    await p.addInitScript(() => { let a = 7; Math.random = () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; }); // โจทย์เดิมทุกภาพ
    if (hide) await p.addInitScript(HIDE); await p.goto(URL + hash); await p.waitForSelector('html[data-ready]'); await p.evaluate(MOCK); if (first) await first(p);
    await p.waitForTimeout(3600); for (const f of then) { await f(p); await p.waitForTimeout(250); } await p.screenshot({ path: path.join(OUT, name + '.png') }); await p.close(); };
  const work = async () => { while (list.length) { const s = list.shift(); await one(s).catch((e) => console.log(s[0], e.message.slice(0, 200))); } };
  await Promise.all([work(), work(), work()]); await b.close(); })();
