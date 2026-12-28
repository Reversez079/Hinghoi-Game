// เวลาในคาบ (ชุด lesson ใน tools/test.js): โคม ชวนตอนเหลือ 7 นาที บัตรภารกิจ เช็กฝีมือ ใบสรุป และใบพิมพ์
module.exports = async ({ open, onPage, until, press, clean, need, DO, bot }) => {
  const g = (p, fn, a) => p.evaluate(fn, a), end = async (p) => { clean(p); await p.context().close(); };
  const past = (p, min) => g(p, (m) => { window.Game.save.data.lesson.from -= m * 6e4; }, min), jar = (p) => p.locator('#ui .jar').count(),
    veil = '#ui .veil';
  const goes = (p, go) => g(p, (t) => window.Game.app.go(t), go);

  // ตั้งเวลา โคมค่อย ๆ ลด ชวนเมื่อเหลือ 7 นาทีเฉพาะตอนไม่ได้เล่นอยู่ ครั้งเดียว และหายเองเมื่อเลยคาบ
  const time = async () => { const p = await open(); await onPage(p, 'home'); await press(p, 'map'); await onPage(p, 'map');
    need(!await jar(p), 'ยังไม่ตั้งเวลาต้องไม่มีโคม'); await press(p, 'home'); await onPage(p, 'home'); await press(p, 'set'); await onPage(p, 'set');
    await press(p, 'opt:time:2'); need(await p.locator('[data-go="opt:time:2"][aria-pressed=true]').count(), 'เลือก 40 แล้วปุ่มต้องติด');
    await g(p, () => { location.hash = '#s1z3'; }); await onPage(p, 'play'); need(await jar(p) === 1, 'ในโซนต้องมีโคม');
    const look = () => g(p, () => document.querySelector('.jar').getAttribute('aria-label') + document.querySelector('.jar').innerHTML), a = await look();
    await past(p, 25); await until(p, (was) => !was.startsWith(document.querySelector('.jar').getAttribute('aria-label')), a);
    need(!/\d/.test(await p.locator('.jar').textContent()), 'โคมต้องไม่มีตัวเลข'); await past(p, 9); await p.waitForTimeout(2300);
    need(!await p.locator(veil).count(), 'กำลังเล่นอยู่ห้ามมีแผ่นชวนมาบัง'); await bot(p); await onPage(p, 'done'); await p.locator(veil).waitFor();
    need(await g(p, () => document.querySelector('#ui .scr').inert), 'ปุ่มข้างหลังแผ่นชวนต้องกดไม่ได้'); await press(p, 'stay');
    need(!await p.locator(veil).count() && await p.locator('.topost[data-go=card]').count(), 'กดเล่นต่อแล้วแผ่นหาย เหลือปุ่มบัตรภารกิจ');
    await press(p, 'map'); await onPage(p, 'map'); await p.waitForTimeout(2300); need(!await p.locator(veil).count(), 'ชวนได้ครั้งเดียว');
    // คนใหม่มาเล่น คาบยังเดินต่อ
    await press(p, 'home'); await onPage(p, 'home'); await press(p, 'fresh'); need(await g(p, () => window.Game.lesson.low()), 'คนใหม่มาเล่น โคมต้องเดินต่อ');
    await past(p, 30); await press(p, 'map'); await onPage(p, 'map'); need(!await jar(p), 'เลยคาบไปนานแล้วโคมต้องหาย'); await end(p); };

  // ลิงก์ตั้งเวลาได้ รีเฟรชแล้วไม่เริ่มใหม่ จอจริงมีโคมในแถบ และชวนที่หน้าอื่น
  const link = async () => { const p = await open({ hash: '#s1z4-30' }); await onPage(p, 'play'); need(await p.locator('.task .jar').count() === 1,
    'จอจริงต้องมีโคมในแถบ');
    await past(p, 10); await g(p, () => window.Game.save.write()); await p.reload(); await p.waitForSelector('html[data-ready]'); await onPage(p, 'play');
    const left = await g(p, () => window.Game.lesson.left()); need(left > 1190 && left <= 1200, 'รีเฟรชแล้วต้องนับต่อ เหลือ ' + left);
    for (const [h, page] of [['#map-40', 'map'], ['#sl-th-50', 'play'], ['#sp-30', 'post'], ['#check-40', 'play'], ['#card3', 'card'], ['#sum-40', 'sum']]) {
      await g(p, (x) => { location.hash = x; }, h); await onPage(p, page).catch(() => need(false, 'ลิงก์ ' + h + ' ไม่เปิด')); }
    await past(p, 34); await goes(p, 'post'); await onPage(p, 'post'); await p.locator(veil).waitFor(); await press(p, 'card'); await onPage(p, 'card');
      await end(p); };

  // บัตรภารกิจ: ขึ้นข้อของด่านที่เพิ่งเล่น ครูดูแล้วขึ้นในใบสรุป กดผิดแล้วกดคืนได้
  const card = async () => { const p = await open({ hash: '#s3z1' }); await onPage(p, 'play'); await goes(p, 'card'); await onPage(p, 'card');
    const no = () => p.locator('.mnums [aria-pressed=true]').textContent(); need(await no() === '3', 'ต้องขึ้นบัตรของด่าน 3'); await press(p, 'seen:3');
    need(await p.locator('.mnums .ok').count() === 1, 'ครูดูแล้วต้องมีเครื่องหมายถูก'); await press(p, 'seen:3');
    need(!await p.locator('.mnums .ok').count(), 'กดซ้ำต้องยกเลิกได้'); await press(p, 'seen:3'); await press(p, 'sum'); await onPage(p, 'sum');
    need(await p.locator('.sum .did b').textContent() === '3' && await p.locator('.sum .mpic').count() === 1, 'ใบสรุปต้องมีบัตรที่ทำแล้ว');
    await press(p, 'card'); await onPage(p, 'card'); need(await no() === '1', 'ทำข้อ 3 แล้วต้องไปข้อที่ยังไม่ได้ทำ');
    for (let i = 1; i < 9; i++) { await press(p, 'card:' + i); if (i !== 3) await press(p, 'seen:' + i); } await press(p, 'map'); await onPage(p, 'map');
    await goes(p, 'card'); await onPage(p, 'card'); need(await no() === '9', 'เหลือข้อเดียวต้องขึ้นข้อ 9'); await end(p); };

  // เช็กฝีมือ: ทำได้หมด = ด่าน 5  พลาดที่ลาก = ด่าน 3  ข้าม = ยังไม่ได้ลอง ไม่ได้ดาว ไม่ค้างในข้อมูล
  const play = async (two, spoil) => { const p = await open({ speed: 2 }); await onPage(p, 'home'); await press(p, 'mode:' + (two ? 2 : 1));
    await press(p, 'map'); await onPage(p,
    'map');
    await press(p, 'check'); for (let z = 1; z <= 4; z++) { await until(p, (n) => window.Game.app.page === 'play' && window.Game.stage.now.z === n
      && window.Game.scene.open > 0.96, z); need(await p.locator('.steps .on').count() === 1 && await p.locator('.steps .ok').count() === z - 1,
        'ป้ายต้องบอกข้อที่ ' + z);
      if (spoil[z] === 'skip') { await press(p, 'skip'); await until(p, (n) => window.Game.app.page !== 'play' || window.Game.stage.now.z !== n, z);
        continue; }
      if (spoil[z] === 'miss') { await until(p, () => window.Game.stage.now.bot()); await g(p, () => { const s = window.Game.stage.now; for (let i = 0;
        i < 3; i++) s.miss(); }); }
      const t = Date.now(); while (Date.now() - t < 40000 && await g(p, (n) => window.Game.app.page === 'play' && window.Game.stage.now.z === n
        && !/end|over/.test(window.Game.stage.now.phase), z)) {
        const s = await g(p, () => window.Game.stage.now.bot()); if (s) for (const a of s) await DO[a.do](p, a); else await p.waitForTimeout(25); } }
    await onPage(p, 'checked'); const r = await g(p, () => [Object.values(window.Game.save.data.check).join(), window.Game.check.stage(),
      Object.keys(window.Game.save.data.stars).length + Object.keys(window.Game.save.data.at).filter((k) => /^sc/.test(k)).length].join(' ')); return { p,
        r }; };
  const check = async () => { const all = await Promise.all([play(false, {}), play(true, { 3: 'miss' }), play(false, { 1: 'skip', 4: 'skip' })]);
    ['ok,ok,ok,ok 5 0', 'ok,ok,weak,ok 3 0', 'skip,ok,ok,skip 1 0'].forEach((w, i) => need(all[i].r === w,
      `เช็กฝีมือรอบ ${i + 1} ได้ ${all[i].r} ต้องได้ ${w}`));
    const p = all[1].p; await press(p, 'map'); await onPage(p, 'map'); need(await p.locator('.place.first').getAttribute('data-go') === 'book:s3',
      'แผนที่ต้องชี้ด่าน 3');
    await press(p, 'check'); await onPage(p, 'play'); await press(p, 'pause'); await press(p, 'map'); await onPage(p, 'map');
      for (const a of all) await end(a.p); };

  // ใบพิมพ์: จำนวนหน้าและขนาดกระดาษถูก สั่งพิมพ์แล้วเก็บกวาด และโปสเตอร์กลับมาหน้าเดิมได้
  const print = async () => { const p = await open({ init: () => { window.print = () => { window.asked = (window.asked || 0) + 1; }; } }); await onPage(p,
    'home');
    await press(p, 'set'); await onPage(p, 'set'); await press(p, 'teach'); await onPage(p, 'teach');
    for (const [kind, pages, wide] of [['cards', 1, false], ['book', 2, true]]) { await press(p, 'sheet:' + kind);
      need(await p.locator('.prints').count() === 1, 'ต้องมีกระดาษชุดเดียว');
      const pdf = (await p.pdf({ preferCSSPageSize: true })).toString('latin1'), box = /MediaBox\s*\[\s*0 0 ([\d.]+) ([\d.]+)/.exec(pdf);
      need((pdf.match(/\/Type\s*\/Page\b/g) || []).length === pages && (+box[1] > +box[2]) === wide, `ใบพิมพ์ ${kind} ต้องมี ${pages} หน้า`);
      await p.emulateMedia({ media: 'print' }); const over = await g(p, () => [...document.querySelectorAll('.a4')].filter((e) => {
        const r = e.getBoundingClientRect();
        return [...e.querySelectorAll('*')].some((c) => { const q = c.getBoundingClientRect(); return q.bottom > r.bottom + 1 || q.right > r.right + 1; });
          }).length);
      await p.emulateMedia({ media: null }); need(!over, `ใบพิมพ์ ${kind} ล้นกระดาษ`); }
    need(await g(p, () => window.asked) === 2, 'ต้องเปิดหน้าต่างพิมพ์'); await g(p, () => window.dispatchEvent(new Event('afterprint')));
    need(!await p.locator('.prints').count(), 'พิมพ์เสร็จต้องเก็บกระดาษ'); await press(p, 'poster'); await onPage(p, 'poster'); await press(p, 'asklist');
      await press(p, 'unask');
    await onPage(p, 'teach'); await press(p, 'set'); await onPage(p, 'set'); await end(p); };
  await Promise.all([time(), link(), card(), print()]); await check();
};
