// เมาส์และแป้นพิมพ์ทั้งเกมอยู่ที่นี่ที่เดียว แปลงเป็นพิกัด 1280x720 แล้วส่งต่อให้ app.js ด่านห้ามฟัง event เอง
(function () {
  const Game = window.Game, I = (Game.input = {
    tip: { x: 640, y: 420 }, touched: false, // ปลายไม้แสงของวิบ และเด็กเริ่มขยับเมาส์หรือยัง
    button: '', // ปุ่มเมาส์ที่กดค้างอยู่: left right middle
    keys: new Set(), // ปุ่มที่กดค้างอยู่ (code)
    caps: null, num: null, lang: null, // null = ยังไม่รู้ จนกว่าจะกดปุ่มแรก
    shake: -9, // เวลาที่เขย่าเมาส์หาตัวชี้ครั้งล่าสุด
    on: {} // app.js ใส่ move down up key ไว้ที่นี่
  });
  const BUTTON = ['left', 'middle', 'right'], call = (n, e) => I.on[n] && I.on[n](e);
  let turns = [], way = 0, run = 0;
  // เขย่าซ้ายขวาเร็ว ๆ 4 ครั้งใน 0.9 วินาที
  function shaking(dx, now) {
    const d = Math.sign(dx); if (!d) return; if (d === way) { run += Math.abs(dx); return; }
    if (run > 60) turns.push(now); way = d; run = Math.abs(dx); turns = turns.filter((t) => now - t < 900);
    if (turns.length >= 4) { turns = []; I.shake = now / 1000; }
  }
  // ภาษาที่แป้นส่งมาจริง ดูจากตัวอักษรเทียบกับปุ่ม
  function state(e) {
    if (e.getModifierState) { I.caps = e.getModifierState('CapsLock'); I.num = e.getModifierState('NumLock'); }
    if (/^[\u0E01-\u0E5B]$/.test(e.key)) I.lang = 'th'; else if (/^Key/.test(e.code) && /^[a-z]$/i.test(e.key)) I.lang = 'en';
  }
  I.init = (box) => {
    const at = (e) => { const b = box.getBoundingClientRect(), x = ((e.clientX - b.left) * 1280) / b.width, y = ((e.clientY - b.top) * 720) / b.height;
      shaking(x - I.tip.x, e.timeStamp); I.tip = { x, y }; I.touched = true; };
    // เป้าอยู่บนฉาก ถ้าชี้ปุ่ม HTML อยู่ ให้ปุ่มทำงานแทน
    const info = (e) => ({ x: I.tip.x, y: I.tip.y, button: BUTTON[e.button] || '', el: e.target.closest ? e.target.closest('button') : null });
    box.addEventListener('pointermove', (e) => { at(e); call('move', info(e)); });
    box.addEventListener('pointerdown', (e) => { at(e); I.button = BUTTON[e.button] || ''; call('down', info(e)); });
    window.addEventListener('pointerup', (e) => { const b = I.button; I.button = ''; if (b) call('up', { ...info(e), button: b }); });
    window.addEventListener('pointercancel', () => { I.button = ''; });
    window.addEventListener('blur', () => { I.button = ''; I.keys.clear(); });
    ['contextmenu', 'dragstart'].forEach((n) => window.addEventListener(n, (e) => e.preventDefault()));
    // กันเผลอซูมหน้าเว็บด้วย Ctrl กับล้อ
    window.addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); else call('wheel', { x: I.tip.x, y: I.tip.y, dy: e.deltaY }); },
      { passive: false });
    window.addEventListener('keydown', (e) => {
      state(e); I.keys.add(e.code); const onButton = document.activeElement && document.activeElement.tagName === 'BUTTON';
      const typing = /^(TEXTAREA|INPUT)$/.test(e.target.tagName); // กำลังพิมพ์ในจอคอมจำลอง
      if (!typing && (/^Arrow/.test(e.code) || (e.code === 'Space' && !onButton))) e.preventDefault();
      call('key', { code: e.code, key: e.key, repeat: e.repeat });
    });
    window.addEventListener('keyup', (e) => { state(e); I.keys.delete(e.code); });
  };
})();
