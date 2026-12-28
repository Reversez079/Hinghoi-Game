// ทำพลาดในด่าน 9 (ชุด sign ใน tools/test.js) ทางที่ถูกบอตปกติตรวจแล้ว
module.exports = async ({ open, onPage, until, press, clean, need, DO, bot }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), NAME = 'กขคงจฉ';
  const start = async (hash, speed = 6) => { const p = await open({ hash: '#' + hash, speed }); await onPage(p, 'play');
    await until(p, () => window.Game.desktop.full() || !window.Game.stage.now.desk); return p; };
  const end = async (p) => { clean(p); await p.context().close(); };
  const at = (p, id) => p.locator(`#desk [data-id="${id}"]`).last(), note = (p) => p.locator('#desk .stop p').textContent();
  const says = (p, t, why) => until(p, (k) => document.querySelector('#desk .stop p').textContent === window.Game.text.sign.say[k], t, 4000).catch(async () =>
    need(false, `${why} ได้ "${await note(p)}"`));
  const field = async (p, id, text, enter) => { const n = at(p, 'f:' + id); await n.click(); await n.fill(''); await p.keyboard.type(text);
    if (enter) await p.keyboard.press('Enter'); };
  const n = (p) => g(p, () => window.Game.stage.now.n), openSign = async (p) => { await at(p, 'sign').dblclick(); await p.waitForSelector('#desk .signer'); };
  const step = (p, k, why) => until(p, (v) => window.Game.stage.now.n === v && window.Game.stage.now.phase === 'play', k, 6000).catch(() => need(false, why));

  // พิมพ์ผิดภาษา ตัวเล็ก หยุดก่อนกด Enter และชื่อเล่นต้องไม่ถูกเก็บลงเครื่อง
  const type = async () => { const p = await start('s9z1'); await openSign(p); await step(p, 1, 'เปิดโปรแกรมแล้วต้องไปข้อต่อไป');
    await field(p, 'name', 'abc', true); await says(p, 'toThai', 'พิมพ์อังกฤษในช่องไทย'); need(await n(p) === 1, 'ผิดภาษาต้องไม่ผ่าน');
    await field(p, 'name', NAME); await until(p, () => document.querySelector('#desk .stop p').textContent === window.Game.text.sign.enter, 0, 6000)
      .catch(() => need(false, 'ลืมกด Enter ต้องเตือน'));
    await p.keyboard.press('Escape'); await onPage(p, 'pause'); await press(p, 'resume'); await until(p, () => window.Game.desktop.full());
    need(await at(p, 'f:name').inputValue() === NAME, 'พักแล้วคำที่พิมพ์ต้องอยู่'); await at(p, 'f:name').press('Enter');
      await step(p, 2, 'พิมพ์ชื่อแล้วต้องผ่าน');
    await field(p, 'like', 'แมว', true); await step(p, 3, 'พิมพ์สิ่งที่ชอบแล้วต้องผ่าน'); await field(p, 'hello', 'hello', true);
      await says(p, 'caps', 'ตัวเล็ก');
    await field(p, 'hello', 'HELLO'); await onPage(p, 'done'); // คำที่กำหนดครบแล้วผ่านเลย
    need(!(await g(p, () => JSON.stringify(Object.entries(localStorage)) + location.href)).includes(NAME), 'ชื่อเล่นต้องไม่ถูกเก็บลงเครื่อง');
    await g(p, () => { location.hash = '#sum'; }); await onPage(p, 'sum'); need(await p.locator('[data-own] canvas').count() === 1, 'ใบสรุปต้องมีป้าย');
      await end(p); };

  // ปิดก่อนบันทึกแล้วป้ายไม่หาย ชื่อไฟล์ว่าง ผิด และซ้ำ
  const save = async () => { const p = await start('s9z2'), why = () => p.locator('#desk .dlg .why').textContent();
    await bot(p, 30000, async () => await n(p) === 2);
    await step(p, 2, 'ต้องถึงข้อบันทึก'); const pics = await g(p, () => window.Game.sign.now.pics.length);
    await p.locator('#desk .signer .wctl .x').click(); await at(p, 'q:drop').click();
      need(await n(p) === 2, 'ยังไม่บันทึกต้องไม่ผ่าน');
    await openSign(p); const left = await g(p, () => [window.Game.sign.now.pics.length, document.querySelectorAll('#desk .stuck').length]);
    need(left.join() === [pics, pics].join(), 'ปิดโดยไม่บันทึกแล้วเปิดใหม่ รูปต้องอยู่ ' + left);
    await g(p, () => { const D = window.Game.desktop, w = window.Game.text.sign.where; (D.files[w] = D.files[w] || []).push(['note', 'ซ้ำ']); });
    await at(p, 'save').click(); const n1 = at(p, 'd:name'), seen = [];
    for (const v of ['', 'ก/ข', 'ซ้ำ']) { await n1.fill(v); await at(p, 'd:ok').click(); seen.push(await why());
      need(await n(p) === 2, `ชื่อ "${v}" ต้องบันทึกไม่ได้`); }
    need(new Set(seen).size === 3 && seen.every(Boolean), 'ต้องบอกเหตุผลคนละแบบ ' + seen); await n1.fill('ป้ายดี'); await n1.press('Enter');
    await step(p, 3, 'ชื่อดีต้องบันทึกได้'); await p.locator('#desk .signer .wctl .x').click(); await onPage(p, 'done');
    need(await g(p, () => window.Game.sign.now.file) === 'ป้ายดี', 'ต้องได้ชื่อไฟล์ที่ตั้ง'); await end(p); };

  // ไม่มีคำใบ้เอง จนติดนานจึงมีปุ่มให้ขอ ชี้ขั้นเดียว และยังได้ดาว
  const clue = async () => { const p = await start('s9z3', 12), lit = () => p.locator('#desk .lit').count(); await p.mouse.click(700, 300);
    await p.waitForTimeout(400);
    need(!await lit() && await p.locator('.task .help').isHidden(), 'ยังไม่ติดนาน ต้องไม่มีคำใบ้'); await p.waitForSelector('.task .help:not([hidden])',
      { timeout: 20000 });
    need(!await lit(), 'ยังไม่ขอ ต้องไม่ชี้'); await press(p, 'clue'); await p.waitForSelector('#desk .lit[data-id=folder]'); await at(p, 'folder').dblclick();
    await step(p, 1, 'เปิดแฟ้มแล้วต้องไปข้อต่อไป'); need(!await lit(), 'คำใบ้ต้องหายเมื่อทำขั้นนั้นแล้ว'); const wrong = await g(p, () =>
      [...document.querySelectorAll('#desk .files [data-id]')].map((e) => e.dataset.id).find((e) => e !== window.Game.sign.now.file));
    await at(p, wrong).dblclick(); await p.waitForTimeout(200); need(await n(p) === 1, 'เปิดไฟล์ผิดต้องไม่ผ่าน'); await bot(p, 30000);
    need(await g(p, () => window.Game.save.data.stars.s9z3.includes('main')), 'ใช้คำใบ้แล้วยังได้ดาว'); await end(p); };

  // สองคน: ไม่กด Space ค้าง ดับเบิลคลิกไม่ติด
  const lamps = async () => { const p = await start('s9z3-2p'); await at(p, 'folder').dblclick(); await p.waitForTimeout(300);
    need(await n(p) === 0 && await p.locator('#desk .pair.nag').count() === 1, 'ไม่มีไฟดวงที่สอง ต้องเปิดไม่ได้และแถบเด้ง'); await p.keyboard.down('Space');
    await p.waitForSelector('#desk .pair i + i.on'); await at(p, 'folder').dblclick(); await step(p, 1, 'ไฟครบสองดวงต้องเปิดได้'); await p.keyboard.up('Space');
    await end(p); };

  // ช่องราคารับแต่ตัวเลข เปลี่ยนเพื่อนได้หลังเลือกแล้ว
  const kinds = async () => { const p = await start('s9z1-menu'); await openSign(p); await step(p, 1, 'เมนูต้องเริ่ม'); await field(p, 'price0', 'ab', true);
    need(await at(p, 'f:price0').inputValue() === '', 'ช่องราคาต้องไม่รับตัวหนังสือ'); await g(p, () => { location.hash = '#s9z1-pal'; });
    await until(p, () => window.Game.stage.now.way === 'pal' && window.Game.desktop.full()); await openSign(p); await step(p, 1, 'ต้องได้เลือกเพื่อน');
    await at(p, 't:owl').click(); await step(p, 2, 'เลือกเพื่อนแล้วต้องไปต่อ'); await at(p, 't:crab').click();
    need(await g(p, () => window.Game.sign.now.friend) === 'crab', 'ต้องเปลี่ยนเพื่อนได้'); await bot(p, 30000); await end(p); };

  // ฉากจบ: กดดูใบสรุปได้เลยโดยไม่ต้องคลิกเพื่อน และคนใหม่ไม่เห็นป้ายของคนก่อน
  const last = async () => { const p = await start('s9z4'); await DO.click(p, { x: 262, y: 420 }); await until(p, () => window.Game.stage.now.hits === 1);
    await press(p, 'finish'); await onPage(p, 'sum'); need(await g(p, () => window.Game.save.data.stars.s9z4.length) === 1, 'ฉากจบต้องได้ดาว');
    await press(p, 'book:s9:1'); await onPage(p, 'book'); await g(p, () => { window.Game.sign.now = window.Game.sign.blank('main',
      window.Game.sign.dealt(Math.random)); window.Game.sign.clear(); }); need(await g(p, () => !window.Game.sign.now), 'เริ่มใหม่ต้องไม่เหลือป้าย');
        await end(p); };
  const jobs = { type, save, clue, lamps, kinds, last }, bad = [];
  await Promise.all(Object.entries(jobs).map(([k, f]) => f().catch((e) => bad.push(`${k}: ${e.message}`)))); need(!bad.length, bad.join('\n'));
};
