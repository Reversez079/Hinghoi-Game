// เครื่องมือถ่ายภาพหน้าจอในจอคอมจำลอง (หอดูดาว ดาว 7): แผ่นปุ่มสามปุ่ม จอมืดลง แถบเลือกแบบ กรอบที่ลากได้ และภาพที่ได้
// ปุ่มหน้าต่าง + Shift + S จริงเกมรับไม่ได้ (Windows เอาไปก่อน) เด็กจึงคลิกปุ่มบนแผ่นแทน
// แจ้งด่านทาง Desk.on: { do: 'snip', act: key กดปุ่ม | early กด S ก่อน | on จอมืดแล้ว | mode | frame ได้กรอบ (สองคน รอ Enter) | tiny | shot ถ่าย | off }
// id ที่คำใบ้และบอตใช้: snip:win :shift :s  snip:rect :window :full :x  snip:a ถึง snip:b มุมของกรอบที่ควรลาก  snip:pick หน้าต่างที่ควรเลือก  snip:frame
// พิกัดทุกตัวเป็นของจอจำลอง 1280x636
(function () {
  const Game = window.Game, Art = window.Art, Desk = Game.desktop, T = Game.text.sky.snip, W = 1280, H = 636, TOP = 84,
    Snip = (Desk.snip = { held: {}, on: false, mode: 'rect', box: null, app: '', got: false });
  let card = null, layer = null, frame = null, from = null, aim = null;
  const el = (p, tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html;
    return p.appendChild(e); };
  const tell = (act, id) => Desk.on && Desk.on({ do: 'snip', act, id }), two = () => Game.players.two(),
    drop = () => { const a = document.activeElement; if (a && a.blur) a.blur(); }; // ปุ่มที่คลิกค้างไว้ต้องไม่ทำงานเมื่อกด Enter
  const icon = (d) => Art.deskSvg(d, '20 20'), LOGO = icon('<path d="M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z" fill="#5b2338"/>'),
    MODE = { rect: '<rect x="3" y="4" width="14" height="12"/>', window: '<rect x="3" y="4" width="14" height="12"/><path d="M3 8h14"/>',
      full: '<rect x="2" y="3" width="16" height="11"/><path d="M6 17h8"/>', x: '<path d="M4 4l12 12M16 4L4 16"/>' };
  const put = (e, [x, y, w, h]) => Object.assign(e.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  const spot = (e) => { const r = Desk.pc.getBoundingClientRect(), k = W / r.width; return [Math.max(0, Math.min(W, (e.clientX - r.left) * k)),
    Math.max(0, Math.min(H, (e.clientY - r.top) * k))]; };
  // กรอบของ element ในพิกัดจอจำลอง
  Snip.rect = (e) => { const p = Desk.where(e); return [p.x - p.w / 2, p.y - p.h / 2 - TOP, p.w, p.h]; };

  // วางแผ่นปุ่มใหม่ เรียกตอนเริ่มทุกข้อ  want() = { box: กรอบที่ควรลาก } หรือ { app: หน้าต่างที่ควรเลือก } ใช้กับคำใบ้
  Snip.open = (want) => { aim = want; [card, layer].forEach((e) => e && e.remove()); Desk.pc.querySelectorAll('.snshot').forEach((e) => e.remove());
    layer = frame = from = null; Object.assign(Snip, { held: {}, on: false, sure: false, mode: 'rect', box: null, app: '', got: false });
    card = el(Desk.pc, 'div', 'card sncard');
    [['win', LOGO], ['shift', 'Shift'], ['s', 'S']].forEach(([k, t], i) => { if (i) el(card, 'i', '', '+'); const b = el(card, 'button', 'key', t);
      b.dataset.id = 'snip:' + k; b.setAttribute('aria-label', k === 'win' ? T.press : t); b.onclick = () => { drop(); Snip.press(k); }; });
    el(card, 'span', '', T.card); };
  // สองปุ่มแรกกดแล้วค้าง คลิกซ้ำ = ปล่อย  S ใช้ได้เมื่อค้างครบสองปุ่ม
  Snip.press = (k, down) => { if (Snip.on || !card) return; const h = Snip.held; if (k === 's') { if (h.win && h.shift) start(); else tell('early'); return; }
    if (down && h[k]) return; h[k] = !h[k]; card.querySelector(`[data-id="snip:${k}"]`).classList.toggle('down', h[k]); tell(h[k] ? 'key' : 'up', k); };
  function start() {
    Snip.on = true; card.classList.add('on'); card.querySelectorAll('.key').forEach((b) => { b.classList.add('down'); b.disabled = true; });
    card.lastChild.textContent = T.on; layer = el(Desk.pc, 'div', 'snip'); const bar = el(layer, 'div', 'sbar');
    Object.keys(MODE).forEach((m) => { const b = el(bar, 'button', '', icon(MODE[m])); b.dataset.id = 'snip:' + m; b.title = T.modes[m];
      b.setAttribute('aria-label', T.modes[m]); b.onclick = () => { drop(); choose(m); }; });
    bar.onpointerdown = (e) => e.stopPropagation(); layer.onpointerdown = down; layer.onpointermove = move; layer.onpointerup = up;
    layer.onpointercancel = () => { from = null; }; tell('on'); if (layer) paint();
  }
  function choose(m) { if (m === 'x') { Snip.open(aim); tell('off'); return; } Snip.mode = m; clear(); if (m !== 'full') { paint(); tell('mode', m); return; }
    set([0, 0, W, H]); if (two()) tell('frame'); else tell('shot'); }
  // แถบเลือกแบบ และจุดที่คำใบ้ชี้
  function paint() { layer.querySelectorAll('.sbar button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === 'snip:' + Snip.mode));
    layer.querySelectorAll('.aim').forEach((e) => e.remove()); const a = aim && aim(); if (!a) return; const dot = (id, r) => { const e = el(layer, 'i', 'aim');
      e.dataset.id = id; put(e, r); }; if (a.app) { const b = Desk.box(a.app); if (b) dot('snip:pick', b.at); return; } const [x, y, w, h] = a.box;
    dot('snip:a', [x - 6, y - 6, 12, 12]); dot('snip:b', [x + w - 6, y + h - 6, 12, 12]); }
  function clear() { if (frame) frame.remove(); frame = null; Snip.box = null; Snip.app = ''; layer.classList.remove('cut'); }
  function set(r) { if (!frame) { frame = el(layer, 'div', 'sframe', '<i></i><i></i><i></i><i></i>'); frame.dataset.id = 'snip:frame';
    layer.classList.add('cut'); }
    Snip.box = r; put(frame, r); }
  // หน้าต่างบนสุดที่ตัวชี้อยู่
  const under = (x, y) => [...Desk.pc.querySelectorAll('.win:not(.min)')].filter((w) => { const [a, b, c, d] = Desk.box(w.dataset.app).at;
    return x > a && x < a + c && y > b && y < b + d; }).sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
  const hover = (x, y) => { const w = under(x, y); if (!w) return ''; set(Desk.box(w.dataset.app).at); return (Snip.app = w.dataset.app); };
  function down(e) { if (e.button || Snip.mode === 'full') return; layer.setPointerCapture(e.pointerId); from = spot(e); if (Snip.mode === 'rect') clear(); }
  function move(e) { const [x, y] = spot(e); if (Snip.mode === 'window') { if (!Snip.sure) hover(x, y); return; } if (!from) return;
    if (!e.buttons) { up(e); return; } const [a, b] = from; if (frame || Math.hypot(x - a, y - b) > 6) set([Math.min(a, x), Math.min(b, y), Math.abs(x - a),
      Math.abs(y - b)]); }
  function up(e) { if (!from) return; from = null; if (Snip.mode === 'window') { if (!hover(...spot(e))) return; Snip.sure = two();
    } else if (!frame || Snip.box[2] < 30
    || Snip.box[3] < 30) { clear(); tell('tiny'); return; } tell(two() ? 'frame' : 'shot'); }
  // คนแป้น: ลูกศรดันขอบด้านนั้นออก กด Shift ด้วย = ดึงเข้า
  Snip.nudge = (d, inn) => { if (!frame || from || Snip.mode !== 'rect') return; let [x, y, w, h] = Snip.box; const s = inn ? -10 : 10;
    if (d === 'l') { x -= s; w += s; } if (d === 'r') w += s; if (d === 'u') { y -= s; h += s; } if (d === 'd') h += s;
    if (w < 30 || h < 30 || x < 0 || y < 0 || x + w > W || y + h > H) return; set([x, y, w, h]); };
  Snip.again = () => { Snip.sure = false; if (Snip.mode === 'full') { Snip.mode = 'rect'; clear(); paint(); } };

  // เก็บภาพ: ตัดจากผืนที่วาดหน้าเว็บจริง ย่อไว้มุมขวาล่าง
  Snip.keep = () => { const [x, y, w, h] = Snip.box, k = Math.min(1, 230 / w, 150 / h), [v, c] = Art.paper.canvas(w * k * 2, h * k * 2); c.scale(k * 2, k * 2);
    c.fillStyle = '#e9eef8'; c.fillRect(0, 0, w, h); c.translate(-x, -y); Desk.pc.querySelectorAll('.win:not(.min)').forEach((n) => {
      const [a, b, q, r] = Desk.box(n.dataset.app).at; c.fillStyle = '#fff'; c.fillRect(a, b, q, r); c.fillStyle = '#c9d6ec'; c.fillRect(a, b, q, 52);
      n.querySelectorAll('canvas.shotpage').forEach((p) => c.drawImage(p, ...Snip.rect(p))); });
    v.style.width = w * k + 'px'; v.style.height = h * k + 'px'; layer.remove(); layer = frame = null; Snip.on = Snip.sure = false; Snip.got = true;
    const s = el(Desk.pc, 'div', 'card snshot'); s.setAttribute('role', 'status'); s.append(v); el(s, 'b', '', T.got); el(s, 'span', '', T.paste);
    Game.sound.fx('stamp'); };
})();
