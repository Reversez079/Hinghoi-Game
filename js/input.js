// เมาส์และแป้นพิมพ์ทั้งเกมอยู่ที่นี่ที่เดียว แปลงเป็นพิกัด 1280x720 แล้วส่งต่อให้ app.js ด่านห้ามฟัง event เอง
(function () {
  const Game = window.Game, I = (Game.input = {
    tip: { x: 640, y: 420 }, touched: false, // จุดที่ชี้จริง และเด็กเริ่มขยับเมาส์หรือยัง
    button: '', // ปุ่มเมาส์ที่กดค้างอยู่: left right middle
    keys: new Set(), // ปุ่มที่กดค้างอยู่ (code)
    caps: null, num: null, lang: null, // null = ยังไม่รู้ จนกว่าจะกดปุ่มแรก
    guess: false, // เพิ่งกดเปลี่ยนภาษา lang เป็นค่าที่เดาว่าได้ รู้จริงเมื่อพิมพ์ตัวถัดไป
    canGrave: () => true, // typing.js บอกว่าเครื่องนี้ใช้ปุ่มตัวหนอนเปลี่ยนภาษาได้ไหม
    moved: -1e9, // เมาส์ขยับครั้งล่าสุด (มิลลิวินาที)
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
  // ตัวอักษรของแต่ละปุ่ม [อังกฤษ, อังกฤษ+Shift, ไทย, ไทย+Shift] แป้นไทยเกษมณี
  const L = (I.layout = {}), ROWS = [
    ['Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal', '`1234567890-=', '~!@#$%^&*()_+', '_ๅ/-ภถุึคตจขช',
      '%+๑๒๓๔ู฿๕๖๗๘๙'],
    ['KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight', 'qwertyuiop[]', 'QWERTYUIOP{}', 'ๆไำพะัีรนยบล', '๐"ฎฑธํ๊ณฯญฐ,'],
    ['KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote', "asdfghjkl;'", 'ASDFGHJKL:"', 'ฟหกดเ้่าสวง', 'ฤฆฏโฌ็๋ษศซ.'],
    ['KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash', 'zxcvbnm,./', 'ZXCVBNM<>?', 'ผปแอิืทมใฝ', '()ฉฮฺ์?ฒฬฦ']];
  ROWS.forEach(([codes, ...sets]) => codes.split(' ').forEach((k, i) => { L[k] = sets.map((s) => [...s][i]); }));
  const thai = (ch) => /[\u0E01-\u0E5B]/.test(ch), side = (code, key) => { const k = L[code]; if (!k) return null; // ได้ตัวของภาษาไหน null = บอกไม่ได้
    const en = k.indexOf(key) >= 0 && k.indexOf(key) < 2, th = k.lastIndexOf(key) > 1; return en === th ? null : th ? 'th' : 'en'; };
  I.side = side;
  // ต้องกดปุ่มไหน { code, shift }
  I.find = (want) => { const from = thai(want) ? 2 : 0; for (const code in L) for (const n of [0, 1]) if (L[code][from + n] === want) return { code,
    shift: !!n };
    return want === ' ' ? { code: 'Space', shift: false } : want === '\n' ? { code: 'Enter', shift: false } : null; };
  // ผิดเพราะอะไร: '' ถูกแล้ว  lang แป้นเป็นอีกภาษา  caps Caps Lock ค้าง  shift กด Shift ไม่ตรง  num Num Lock ปิด  key ผิดปุ่ม
  // ปุ่มผิดบอกเรื่องปุ่มก่อน เด็กกดถูกปุ่มแล้วจึงบอกเรื่องภาษา
  I.why = (e, want) => {
    if (e.key === want) return ''; if (/^[0-9]$/.test(want) && /^Numpad\d$/.test(e.code)) return /^\d$/.test(e.key) ? 'key' : 'num';
    const at = I.find(want); if (!at || e.code !== at.code) return 'key'; const now = side(e.code, e.key);
    if (now && now !== (thai(want) ? 'th' : 'en')) return 'lang'; return e.caps && !!e.shift === at.shift ? 'caps' : 'shift';
  };
  // ภาษาที่แป้นส่งมาจริง ดูจากตัวอักษรเทียบกับปุ่ม
  // ปุ่มเปลี่ยนภาษาที่เพิ่งกด แป้นบนจอใช้ทาเขียว { keys, at, half เห็นแค่ปุ่มหน้าต่าง ยังไม่เห็น Space }
  let echo = null;
  const did = (by, half) => { echo = { keys: by === 'grave' ? ['`'] : ['Win', 'Space'], at: performance.now(), half }; };
  const fresh = () => echo && performance.now() - echo.at < Game.config.typing.echo * 1000;
  I.echo = () => (fresh() ? echo.keys : null); I.half = () => !!(fresh() && echo.half);
  function state(e) {
    if (e.getModifierState) { I.caps = e.getModifierState('CapsLock'); I.num = e.getModifierState('NumLock'); }
    const now = e.type === 'keydown' && e.code !== 'Backquote' && !(e.ctrlKey || e.altKey || e.metaKey) && side(e.code, e.key);
    // ภาษาเปลี่ยนโดยไม่เห็นปุ่มเลย = กดตัวหนอน (เครื่องห้องคอมไม่ส่งปุ่มนี้มาให้หน้าเว็บ)
    if (now) { if (I.lang && now !== I.lang && !I.guess) did('grave'); I.lang = now; I.guess = false; }
    if (e.type === 'keydown' && /^Numpad\d$/.test(e.code)) I.num = /^\d$/.test(e.key); // ตัวที่ได้จริงเชื่อได้กว่าสถานะที่เบราว์เซอร์บอก
  }
  // Windows ไม่บอกหน้าเว็บว่าเปลี่ยนภาษาแล้ว และบางเครื่องส่งมาแค่บางปุ่ม จึงจับทุกทางที่เห็นได้ แล้วตอบเด็กทันทีด้วยค่าที่เดา
  let win = null; // กำลังกดปุ่ม Windows ค้าง { done เปลี่ยนแล้ว other กดปุ่มอื่นด้วย }
  function swap(by) {
    if (by === 'grave' && !I.canGrave()) return; if (win) win.done = true;
    if (I.lang) I.lang = I.lang === 'th' ? 'en' : 'th'; I.guess = true; did(by); call('swap', { by });
  }
  function hotkey(e, had) {
    const down = e.type === 'keydown', meta = /^Meta/.test(e.code); if (e.repeat) return;
    if (down && meta) { win = { done: false, other: false }; did('win', true); } // กด ⊞ อย่างเดียวก็ทาเขียวทั้ง ⊞ และ Space
    else if (e.code === 'Backquote' && (down ? !(e.ctrlKey || e.altKey || e.metaKey) : !had)) swap('grave');
    else if (e.code === 'Space' && (win || e.metaKey) && (down || !(had || (win && win.done)))) swap('win');
    else if (down && win) win.other = true;
    else if (meta && win) { const w = win; win = null; // ไม่เห็น Space: ถ้าไม่ใช่การเปิดเมนูเริ่ม (หน้าเว็บจะเสียโฟกัส) ถือว่าเปลี่ยนภาษา
      if (!w.done && !w.other) setTimeout(() => { if (document.hasFocus()) swap('win'); }, 250); }
  }
  // เครื่องห้องคอมไม่ส่ง "ปล่อยปุ่มหน้าต่าง" มาให้ (29 ธ.ค. 2569) ปุ่มหรือเมาส์ถัดไปที่บอกว่าไม่ได้ค้างแล้ว จึงลืมได้
  const dropWin = (e) => { if (e.metaKey || /^Meta/.test(e.code || '')) return; I.keys.delete('MetaLeft'); I.keys.delete('MetaRight'); win = null; };
  I.init = (box) => {
    const lost = (e) => { if (I.button && !e.buttons) { const b = I.button; I.button = ''; call('up', { ...info(e), button: b }); } }; // ปล่อยปุ่มนอกหน้าต่าง
    const at = (e) => { const b = box.getBoundingClientRect(), x = ((e.clientX - b.left) * 1280) / b.width, y = ((e.clientY - b.top) * 720) / b.height;
      shaking(x - I.tip.x, e.timeStamp); I.tip = { x, y }; I.touched = true; I.moved = performance.now(); };
    // เป้าอยู่บนฉาก ถ้าชี้ปุ่ม HTML อยู่ ให้ปุ่มทำงานแทน
    const info = (e) => ({ x: I.tip.x, y: I.tip.y, button: BUTTON[e.button] || '', el: e.target.closest ? e.target.closest('button') : null });
    box.addEventListener('pointermove', (e) => { at(e); lost(e); dropWin(e); call('move', info(e)); });
    // ลากของออกไปนอกจอเกมแล้วยังตามอยู่
    window.addEventListener('pointermove', (e) => { if (I.button && !box.contains(e.target)) { at(e); call('move', info(e)); } });
    box.addEventListener('pointerdown', (e) => { at(e); I.button = BUTTON[e.button] || ''; call('down', info(e)); });
    window.addEventListener('pointerup', (e) => { const b = I.button; I.button = ''; if (b) call('up', { ...info(e), button: b }); });
    window.addEventListener('pointercancel', () => { I.button = ''; });
    window.addEventListener('blur', () => { if (win && !win.done && !win.other) swap('win'); win = null; I.button = ''; I.keys.clear(); });
    ['contextmenu', 'dragstart'].forEach((n) => window.addEventListener(n, (e) => e.preventDefault()));
    // กันเผลอซูมหน้าเว็บด้วย Ctrl กับล้อ
    window.addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); else call('wheel', { x: I.tip.x, y: I.tip.y,
      dy: e.deltaY * (e.deltaMode === 1 ? 33 : 1) }); // บางเบราว์เซอร์ส่งเป็นบรรทัด
      },
      { passive: false });
    window.addEventListener('keydown', (e) => {
      dropWin(e); state(e); I.keys.add(e.code); const onButton = document.activeElement && document.activeElement.tagName === 'BUTTON';
      const typing = /^(TEXTAREA|INPUT)$/.test(e.target.tagName); // กำลังพิมพ์ในจอคอมจำลอง
      if (!typing && (/^Arrow/.test(e.code) || (e.code === 'Space' && !onButton) || /^(Alt|Slash|Quote|Backspace)/.test(e.code))) e.preventDefault();
      // ปุ่มลัดของเบราว์เซอร์ที่ชนกับปุ่มลัดในเกม (คัดลอก วาง ย้อนกลับ บันทึก)
      if (!typing && e.ctrlKey && /^Key[CVXZASDFP]$/.test(e.code)) e.preventDefault();
      call('key', { code: e.code, key: e.key, repeat: e.repeat, shift: e.shiftKey, caps: I.caps, mod: e.ctrlKey || e.altKey || e.metaKey });
      hotkey(e);
    });
    window.addEventListener('keyup', (e) => { state(e); hotkey(e, I.keys.has(e.code)); I.keys.delete(e.code); dropWin(e); });
  };
})();
