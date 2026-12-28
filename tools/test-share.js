// ชุด share: เปิดจากมือถือ ส่งลิงก์ ภาพตัวอย่างลิงก์ หน้าผู้ใหญ่ และถามว่าใครเล่นเมื่อกลับมา
const fs = require('fs'), path = require('path'), { devices } = require('playwright'), LOOK = require('./look.js'), ROOT = path.resolve(__dirname, '..');
module.exports = async ({ open, onPage, press, clean, need, until }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), bye = async (p) => { clean(p); await p.context().close(); }, tap = (p, k) => p.tap(`[data-share="${k}"]`);
  const fits = (p) => g(p, () => { const v = document.querySelector('.pg'), out = [], w = innerWidth, r = (e) => e.getBoundingClientRect(); if (v.scrollWidth > w + 1) out.push('กว้างเกินจอ');
    v.querySelectorAll('.btn, .skip, h2, h3, p, li, b').forEach((e) => { if (r(e).left < 0 || r(e).right > w + 1 || e.scrollWidth > e.clientWidth + 2) out.push('ล้น ' + e.textContent.slice(0, 20)); });
    const b = [...v.querySelectorAll('.btn, .skip, .tt')]; b.forEach((x, i) => b.slice(i + 1).forEach((y) => { const [a, c] = [r(x), r(y)];
      if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) out.push('ทับกัน ' + y.textContent); }));
    v.querySelectorAll('.btn').forEach((e) => { if (r(e).height < 44) out.push('ปุ่มเตี้ย ' + e.textContent); }); return out.join(); });
  // จอมือถือตั้ง นอน เล็กมาก และแท็บเล็ต
  const phone = async (name) => { const { defaultBrowserType, ...d } = typeof name === 'string' ? devices[name] : name, o = { ctx: d };
    const p = await open({ ...o, init: () => { Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { window.sent = t; return Promise.resolve(); } } }); } });
    await p.waitForSelector('.pg.phone'); let bad = await fits(p); need(!bad, `${name} หน้าแรก: ${bad}`); await tap(p, 'send');
    await until(p, () => window.sent && document.querySelector('[data-share="send"]').textContent === window.Game.text.share.sent);
    need(await g(p, () => window.sent) === 'https://reversez079.github.io/Hinghoi-Game/', 'ลิงก์ที่ส่งผิด'); await tap(p, 'grown'); bad = await fits(p); need(!bad, `${name} หน้าผู้ใหญ่: ${bad}`);
    await g(p, () => { Object.defineProperty(navigator, 'share', { configurable: true, value: (o) => { window.shared = o.url; return Promise.resolve(); } }); }); await tap(p, 'send');
    need(await g(p, () => window.shared) === 'https://reversez079.github.io/Hinghoi-Game/', 'มีหน้าต่างแชร์ต้องใช้'); await tap(p, 'phone'); await tap(p, 'skip');
    need(!await p.locator('.pg').count(), 'กดเล่นเลยแล้วต้องเข้าเกม'); await onPage(p, 'home'); await p.tap('[data-go="map"]'); await onPage(p, 'map'); await bye(p); };
  // เสียบเมาส์ทีหลัง เข้าเกมให้เอง
  const plug = async () => { const { defaultBrowserType, ...d } = devices['iPad (gen 7) landscape'], p = await open({ ctx: d }); await p.waitForSelector('.pg');
    const move = (x, y) => g(p, ([clientX, clientY]) =>
      window.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', clientX, clientY })), [x, y]);
    await move(0, 0); await move(200, 200); need(await p.locator('.pg').count(), 'เมาส์หลอกตอนเปิดหน้าต้องไม่ปิดหน้านี้'); await move(300, 240); need(!await p.locator('.pg').count(), 'เสียบเมาส์แล้วต้องเข้าเกมเอง'); await bye(p); };
  // กลับมาหลังเว้นไปนาน
  const back = async (hours, ask, pick, hash) => { const p = await open({ hash });
    await g(p, (t) => localStorage.setItem('hinghoi', JSON.stringify({ t, at: {}, stars: { s1z1: ['main', 'move'] }, opt: { sound: 0 }, last: 1, did: { 1: 1 },
      typed: { all: 9, right: 9, time: 9 }, lesson: { from: 1 } })), Date.now() - hours * 36e5); await p.reload();
    const page = ask ? 'who' : hash ? 'book' : 'home'; await onPage(p, page); need(!await p.locator('.pg').count(), 'บนคอมต้องไม่ขึ้นหน้ามือถือ');
    if (ask) { const bad = await g(p, LOOK); need(!bad.length, 'หน้าใครเล่น ' + bad); need(/2/.test(await p.locator('[data-go="same"]').textContent()), 'ต้องบอกจำนวนดาว');
      await p.reload(); await onPage(p, 'who'); await p.waitForTimeout(1500); // ทิ้งไว้สักครู่ปุ่มต้องไม่เปลี่ยนหน้าที่
      await press(p, pick); await onPage(p, hash ? 'book' : 'home'); }
    const d = await g(p, () => { const d = window.Game.save.data; return [Object.keys(d.stars).length, d.lesson, Object.keys(d.did).length, !!d.typed]; });
    need(d[0] === (hours > 720 || pick === 'fresh' ? 0 : 1), `${hours} ชม. ${pick} ดาวผิด ${d}`); if (ask) { need(!d[1] && !d[2] && !d[3], 'ของในคาบก่อนต้องล้าง ' + d);
      if (pick === 'same') { await g(p, () => window.Game.app.go('sum')); await onPage(p, 'sum'); need((await p.locator('.goal').textContent()) === 'ใบสรุปของฉัน', 'ดาวหลายวันต้องไม่เรียกว่าวันนี้'); }
      await p.goto(p.url().split('#')[0]); await onPage(p, 'home'); } await bye(p); };
  // ภาพตัวอย่างลิงก์อยู่ใน index.html เท่านั้น ไฟล์เดียวที่เล่นไม่ใช้เน็ตต้องไม่มี
  const web = () => { const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), one = fs.readFileSync(path.join(ROOT, 'hinghoi-game.html'), 'utf8');
    need(/og:image" content="https:\/\/reversez079\.github\.io\/Hinghoi-Game\/og\.jpg"/.test(html) && !/og:image|icon\.png/.test(one), 'ภาพตัวอย่างลิงก์ผิด');
    ['og.jpg', 'icon.png'].forEach((f) => need(fs.statSync(path.join(ROOT, f)).size < 3e5, f + ' ใหญ่ไป')); };
  const tag = (t, f) => f.catch((e) => { throw new Error(t + ': ' + e.message); });
  web(); await Promise.all(['iPhone 13', 'iPhone 13 landscape', 'iPad (gen 7) landscape', { ...devices['iPhone SE'], viewport: { width: 320, height: 568 } }].map((d) =>
    tag('จอ ' + (d.viewport ? 'เล็กสุด' : d), phone(d))));
  await Promise.all([['เสียบเมาส์', plug()], ['1 ชม.', back(1, false)], ['คนเดิม', back(5, true, 'same')], ['คนใหม่', back(5, true, 'fresh')],
    ['เปิดด้วยลิงก์', back(200, true, 'same', '#s2')], ['เกิน 30 วัน', back(800, false)]].map((a) => tag(...a)));
};
