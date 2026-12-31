// การ์ด "ของใหม่": ขึ้นเองก่อนใช้เมาส์ ปุ่ม หรือสิ่งบนจอแต่ละอย่างเป็นครั้งแรก เข้าด่านไหนก่อนก็ได้  เปิดเกมหนึ่งครั้งขึ้นเรื่องละหนึ่งหน
// ลองทำถูกครบทุกไฟแล้วเล่นต่อเอง ไม่นับผิดและไม่จับเวลา  ภาพและท่าอยู่ js/news-pics.js
(function () {
  const Game = window.Game, S = Game.screens, In = Game.input, T = Game.text, W = T.news, P = Game.newsPics, Duo = Game.players, C = Game.config.news,
    N = (Game.news = {}), L = Game.newsLang, Talk = Game.newsTalk, KB = /^(home|enter|del|space|shift|caps|lang|pad|num|copy|paste|undo)$/;
  let seen = {}, now = null, soon = 0; // now = การ์ดที่เปิดอยู่ { k, i ขั้นที่, t ตัวที่พิมพ์, view ดูซ้ำ, end, idle }
  N.drop = () => { seen = {}; }; N.last = '';
  // ของที่โซนนั้นใช้ตั้งแต่ต้น นอกจากท่าเมาส์ซึ่งดูจาก st.how  ชื่อเดียวกับใน news-pics
  const ZONE = { s5z1: ['shut'], s5z2: (st) => { const t = st.targets[st.next], w = st.way === 'main' && t && t.wins;
    return w ? [w.some((o) => o.max) && 'max', w.some((o) => o.big) && 'min'] : []; },
     s5z3: ['edge'], s5z4: ['task'], s6z1: (st) => ((st.kit.rule === 'bill' ? st.kit.got.length > 1 : st.pic || (st.pen && st.pen.length &&
       !st.held)) ? ['name1'] : []),
     s6z2: ['keep'], s6z3: ['folder1'],
    s6z4: ['folder1'], s6z5: ['copy', 'paste'], s7z1: ['browser'], s7z2: ['link1', 'back'], s7z3: ['url'], s7z4: ['find'], s8z2: ['tab'], s8z3: ['copy',
      'paste'],
    s8z4: ['shut'] };
  // จอจริง: ของที่ต้องกดตอนนี้คืออะไร
  const DESK = [[/^x:/, 'shut'], [/^d:name$/, 'name1'], [/^(m:file|m:save|save)$/, 'keep'], [/^menu:name$/, 'rename1'], [/:addr$/, 'url'], [/:box$/, 'find'],
    [/:r:/, 'link1']];
  const HOW = { move: 'move', still: 'move', left: 'left', double: 'double', right: 'right', hold: 'hold' };
  // โซนพิมพ์: ปุ่มที่ต้องใช้กดตัวต่อไป
  const typing = (st) => { const w = st.w, ch = w && w.ch[w.i]; if (!ch || (st.locked && st.locked())) return [];
    const pad = typeof st.pad === 'function' ? st.pad(st) : !!st.pad;
    if (pad && Game.typing.noPad()) return []; if (pad) return [In.num === false ? 'num' : '', 'pad', ch === '\n' ? 'enter' : '']; const at = In.find(ch), q = [];
    if (ch !== '\n' && ch !== ' ') q.push('home', 'lang'); if (w.stuck) q.push('del');
      if (w.caps && In.caps !== true) q.push('caps');
    if (ch === '\n') q.push('enter'); if (ch === ' ') q.push('space'); if (at && at.shift && !w.caps) q.push('shift'); return q; };
  const list = (st) => { if (st.type) return typing(st); const q = []; let how = st.how;
    if (st.desk) { const s = st.need(); if (!s) return q; const { id, word, card } = s; how = s.how; if (s.low) return ['wheel'];
      if (how === 'type') return [/[ก-๙]/.test(word) || /[a-z]/i.test(word) ? 'lang' : '', /^[A-Z]+$/.test(word) && In.caps !== true ? 'caps' : ''];
      if (how === 'enter') return ['enter']; const own = card !== 'enter' && card; if (!(SAME[own] || []).includes(HOW[how])) q.push(HOW[how]);
      q.push(own); DESK.forEach(([re, k]) => { if (re.test(id)) q.push(k); }); } else q.push(...(/^wheel/.test(how) ? ['wheel'] : how === 'move' ||
        how === 'still' ? ['move', 'point'] : HOW[how] ? ['point', HOW[how]] : []));
    const z = ZONE[st.id]; return [st.wants, ...q, ...(typeof z === 'function' ? z(st) : z || [])]; };
  // เรียกทุกเฟรมตอนเล่น คืนชื่อเรื่องที่ต้องขึ้นการ์ดตอนนี้
  N.due = (st, dt) => { soon -= dt; if (!C.on || soon > 0) return ''; soon = 0.2; if (st.sid === 'sc' || st.sid === 'sq' || st.phase !== 'play' ||
    In.button || In.keys.size
    || (st.turn && st.turn())) return ''; return list(st).find((k) => k && P[k] && !seen[k]) || ''; };
  // เรื่องที่ดูซ้ำได้จากปุ่ม ?: ของที่ใช้อยู่ในโซนนี้
  N.about = (st) => { if (!st || st.sid === 'sc' || st.phase !== 'play') return ''; const q = list(st).filter((k) => k && P[k]); return q[q.length - 1] || '';
    };

  const SAME = { rename1: ['right'], del1: ['right'], mark1: ['hold'], shift: [] }; // ใบนี้สอนอีกเรื่องไปด้วยแล้ว
  N.open = (k, view) => { const a = document.activeElement; now = { k, i: 0, t: '', view, end: 0, idle: 0, a: null, d: null, box: a &&
    /^(INPUT|TEXTAREA)$/.test(a.tagName) ? a : null, lit: In.caps === true };
    if (k === 'lang') L.open(now); if (now.box) a.blur(); N.last = k; };
  S.html.news = () => { if (now.k === 'lang') return L.html(now); const { k, i, view } = now, p = P[k], [h, tag, say] = W[k], [x, y, d] = p.tag || [], two = Duo.two();
    return `<div class="dim"></div><div class="card nw${p.wide ? ' wide' : ''}${p.on ? ' on' : ''}" data-k="${k}"><span class="new">${W.badge}</span>${two &&
      !view
      ? `<span class="whom ${KB.test(k) ? 'k' : 'm'}">${T.duo.who(Duo.who()[KB.test(k) ? 'keys' : 'mouse'],
        KB.test(k) ? T.keys : T.mouse)}</span>` : ''}<h2>${h}</h2>
      <div class="pz">${tag && d ? `<b class="p${d}" style="left:${x}px;top:${y}px">${tag}</b>` : ''}<i class="hot" hidden></i></div>
      <div class="do">${S.hearCard(k)}<p>${Array.isArray(say) ? say[i] : say}</p><span class="lights">${p.steps.map(() => '<i></i>').join('')}</span><small>${
        W.go}</small></div></div>
      ${S.btn('newsoff', view ? W.close : W.skip, view ? 'play' : '', 'nskip')}`; };
  const q = (s) => document.querySelector('#ui ' + s), step = () => P[now.k].steps[now.i];
  // วาดภาพ กรอบที่ต้องกด คำสั่ง และไฟ ของขั้นนี้
  N.paint = () => { if (now.k === 'lang') { L.paint(now); return; } const p = P[now.k], z = q('.pz'), old = z.querySelector('canvas'), s = step(), hot = q('.hot'), say = W[now.k][2];
    if (old && p.pull) { const c = old.getContext('2d'); c.clearRect(0, 0, p.w, p.h); 
      p.pic(c, now.i, now.t, now.pull); } // ลากอยู่ วาดทับผืนเดิม
    else if (!old || p.live) { const [v, c] = Art.paper.canvas(p.w * 2, p.h * 2); c.scale(2, 2); v.style.cssText = `width:${p.w}px;height:${p.h}px`;
      p.pic(c, now.i, now.t, now.pull);
      if (old) old.replaceWith(v); else z.prepend(v); z.style.left = (980 - p.w) / 2 + 'px'; }
    hot.hidden = !Array.isArray(s); if (!hot.hidden) hot.style.cssText = `left:${s[1]}px;top:${s[2]}px;width:${s[3]}px;height:${s[4]}px${
      s[0] === 'touch' ? ';border-radius:50%' : ''}`;
    if (!hot.hidden && p.pull) { const [dx, dy] = p.pull(now.pull); hot.style.transform = `translate(${dx}px,${dy}px)`;
      hot.classList.toggle('held', !!now.pull); }
    const tag = z.querySelector('b'); if (tag) tag.hidden = p.hold ? !!Art.hold.grip(p.hold) : (!!p.live && now.i > 0) || !!now.pull;
    if (Array.isArray(say) && say[now.i]) q('.do p').textContent = say[now.i];
    if (p.hold) q('.do p').textContent = Art.hold.grip(p.hold) && s ? W.heldTo(p.key.toUpperCase()) : say; if (!s) q('.do small').textContent = W.well;
    q('.lights').querySelectorAll('i').forEach((e, i) => e.classList.toggle('on', i < now.i)); const b = q('.nskip');
      b.hidden = !now.view && now.idle < C.skip; };
  const Art = window.Art, origin = () => [150 + (980 - P[now.k].w) / 2, 96 + 88];
  const inside = (s, e) => { if (!Array.isArray(s)) return true; const [x, y] = origin(), m = s[0] === 'drag' ? C.grab : 8;
    return e.x > x + s[1] - m && e.x < x + s[1] + s[3] + m && e.y > y + s[2] - m && e.y < y + s[2] + s[4] + m; };
  const hit = () => { now.i++; now.redo = false; now.idle = 0; now.roll = 0; Game.sound.right(now.i - 1); if (!step()) { now.end = C.end; Game.sound.fx('star'); } N.paint(); };
  // ยังไม่ใช่: ป้ายที่ชี้เด้งให้ดู ไม่นับว่าผิด
  const shy = (say) => { const b = !say && q('.pz b') && !q('.pz b').hidden ? q('.pz b') : q('.do p'); b.classList.remove('hop'); void b.offsetWidth;
    b.classList.add('hop'); };
  N.nudge = () => { if (now.k !== 'lang') shy(); };
  N.event = (kind, e) => { if (now && now.k === 'lang') { L.event(now, kind, e); return; } const s = now && step(); if (!s || (e.el && kind === 'down')) return; const k = Array.isArray(s) ? s[0] : s, [, how,
    code] = /^(\w+):(\w+)$/.exec(k) || [];
    if (kind === 'swap') return;
    if (kind === 'key') { if (e.repeat || !KB.test(now.k) && !how && k !== 'char') return; const same = e.code === code || (code === 'Enter' &&
      e.code === 'NumpadEnter');
      if (how === 'key' ? same : how === 'shift' ? same && e.shift : how === 'ctrl' ? same &&
        e.mod : k === 'pad' ? /^Numpad[456]$/.test(e.code) : k === 'char' ? [...e.key].length === 1
        && !e.mod : false) { if (k === 'char') now.t = [...now.t, e.key].join('').slice(0, 8); 
        if (now.k === 'caps' && code && (now.lit || (now.i === 2 && In.caps))) { now.lit = false; N.paint(); return; } hit(); }
      else if (!/^(Shift|Control|Meta|Alt|Backquote|CapsLock|Escape)/.test(e.code)) shy(); return; }
    if (/^key|^shift|^ctrl|^char$|^pad$/.test(k)) return;
    if (k === 'touch') { if (kind === 'move' && inside(s, e)) hit(); else if (kind === 'down') shy(); return; }
    // ภาพขยับตามเมาส์ระหว่างลาก วาดเฟรมละครั้งใน N.tick
    if (kind === 'move' && now.d && P[now.k].pull) { const [x, y] = origin(), [a, b] = now.d;
      now.pull = [a - x, b - y, e.x - a, e.y - b]; now.redo = true; }
    if (kind === 'move') { if (k === 'move') { const [x, y] = now.a || [e.x, e.y]; now.a = [e.x, e.y]; now.far = (now.far || 0) + Math.hypot(e.x - x, e.y - y);
      if (now.far > C.move) { now.far = 0; hit(); } } return; }
    if (kind === 'wheel') { const up = e.dy < 0; if (!/^wheel/.test(k)) return; if (up !== (k === 'wheelup')) { shy(); return;
      } now.roll = (now.roll || 0) + Math.abs(e.dy);
      if (now.roll >= C.roll && performance.now() - (now.at || 0) > 260) { now.at = performance.now(); hit(); } return; }
    if (kind === 'down') { if (/^wheel|^move$/.test(k)) { shy(); return; } if (e.button !== (k === 'right' ? 'right' : 'left') || !inside(s, e)) {
      now.d = null; shy(); return; }
      const t = performance.now(); if (k === 'double') { if (now.tap && t - now.tap < C.double) { now.tap = 0; hit(); } else now.tap = t; return;
        } now.d = [e.x, e.y]; now.pull = null; return; }
    if (kind === 'up' && now.d) { const far = Math.hypot(e.x - now.d[0], e.y - now.d[1]); now.d = null;
      if (k === 'drag' ? far > (s[5] || C.drag) : far < 60 && inside(s, e)) hit();
      // จับถูกแล้วแต่ลากสั้นไป: ภาพคืนที่เดิม แล้วชี้ที่วิธีทำ
      else { now.pull = null; if (k === 'drag') N.paint(); shy(k === 'drag'); } } };
  // คืน true = จบการ์ดนี้ กลับไปเล่น
  N.tick = (dt) => { if (!now) return false; Talk.tick(now, dt); if (now.k === 'lang') return L.tick(now, dt);
    const g = Art.hold.grip(P[now.k].hold); if (g !== (now.g || '')) { now.g = g; now.redo = true; }
    if (now.redo) { now.redo = false; N.paint(); } if (now.end) { now.end = Math.max(0.01, now.end - dt); return now.end <= 0.01 && !Talk.busy(dt); } const was = now.idle; now.idle += dt;
    if (was < C.skip && now.idle >= C.skip) N.paint();
    return false; };
  N.shut = () => { if (!now) return; Talk.shut(); [now.k, ...(SAME[now.k] || [])].forEach((k) => { seen[k] = true; }); const b = now.box; now = null; soon = 0.35;
    if (b && b.isConnected) b.focus({ preventScroll: true }); };
  N.now = () => now;
  // บอตทดสอบ: ท่าต่อไปของการ์ด
  N.bot = () => { if (now && now.k === 'lang') return L.bot(now); const s = now && !now.end && step(); if (!s) return null; const k = Array.isArray(s) ? s[0] : s, [ox, oy] = origin(),
    x = Array.isArray(s) ? ox + s[1] + s[3] / 2 : 560,
    y = Array.isArray(s) ? oy + s[2] + s[4] / 2 : 360, [, how, code] = /^(\w+):(\w+)$/.exec(k) || [];
  return [how ? { do: 'key', key: { key: '', shift: 'Shift+', ctrl: 'Control+' }[how] + code } : k === 'char' ? { do: 'key', key: 'a' } : k === 'pad' ? { do: 'key', key: 'Numpad5' } : /^wheel/.test(k) ? { do: 'wheel', x, y,
      dy: k === 'wheelup' ? -100 : 100 }
    : k === 'touch' ? { do: 'move', x, y } : k === 'move' ? { do: 'move', x: In.tip.x < 640 ? 1000 : 300, y } : { do: { left: 'click', double: 'dblclick', right: 'right', drag: 'drag' }[k], x, y,
      to: [[x + 130, y + 20]] }]; };
})();
