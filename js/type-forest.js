// หน้าตาโซนพิมพ์ของด่าน 4 กลางป่า: ปลูกต้นไม้ (grow) คำลอยมา (drift) และสะพานคำไทย (bridge)  ช่องทั้งหมดอยู่หัวไฟล์ js/typing.js
(function () {
  const Game = window.Game, Art = window.Art, U = Art.board, D = Art.paperProps, V = Art.view, Q = Art.paper, T = Game.text, C = Game.config,
    Scene = Game.scene,
    Ty = Game.typing, K = Ty.skins, P = Game.players, R = Game.rounds, Hint = Game.hint, ease = (u) => { u = Math.max(0, Math.min(1, u));
      return u * u * (3 - 2 * u); };
  const inside = (c, fn) => { c.save(); Scene.gap(c); fn(); c.restore(); }, over = (st) => st.phase === 'end' || st.phase === 'over';
  const worm = (K.worm = (c, st, x, z, hop) => { const b = st.w.bad, eat = b && !st.w.stuck && b.t < 1.6 && !Scene.lite;
    Scene.friend(c, 'worm', 'awake', 142, x, z, hop || (eat ? Math.abs(Math.sin(b.t * 9)) * 12 : 0)); });
  const bob = (st) => (Scene.lite ? 0 : Math.abs(Math.sin(st.t * (st.t - st.nag < 0.8 ? 12 : 4))) * (st.t - st.nag < 0.8 ? 12 : 5));
  const shaken = (st, on) => (on && st.shake ? Math.sin(st.shake * 50) * 9 : 0);

  // ---- ปลูกต้นไม้: พิมพ์แล้วต้นโต Enter ส่งคำ Space กระโดดข้ามตอไม้ ฉากเลื่อนไปต้นถัดไป
  const STEP = 300, pick3 = [[372, 226], [640, 200], [908, 226]];
  const seed = (c, w, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); U.put(c, 'seed' + w, 300, 190, 0, 0, 1, (d) => {
    V.piece(d, (e) => { e.beginPath(); e.moveTo(-112, 6); e.quadraticCurveTo(0, -104, 112, 6); e.quadraticCurveTo(0, 96, -112, 6); e.closePath();
      }, '#ffe07a', 9);
    U.text(d, w, 0, 18, w.length > 6 ? 40 : 48); }); c.restore(); };
  K.grow = { tiles: [640, 204, 96, 620], card: [800, 118], mouth: [1012, 408], burst: () => [500, 330],
    icon: (c, on) => { c.save(); if (!on) c.globalAlpha = 0.4; c.translate(0, 48); c.scale(0.42, 0.42); D.tree(c); c.restore(); },
    prep: (st) => { const pool = T.forest.home.filter((w) => !st.words.some((v) => v.startsWith(w + '\n'))), rnd = R.rng(st.key + 'seed', st.k);
      st.seeds = R.shuffle([st.w.w, ...R.shuffle(pool, rnd).slice(0, 2)], rnd); },
    hide: (st) => st.locked() || (Ty.tail(st.w) && st.w.ch[st.w.i] === ' '),
    cast: (c, st, hop) => {
      const u = st.phase === 'play' ? 0 : st.t - st.solved, jump = over(st) ? ease(u / 0.6) : ease(u / 0.55), pan = over(st) ? 0 : ease((u - 0.6) / 0.7),
        at = (j) => (j - st.k - pan) * STEP, now = st.phase === 'play' ? Math.min(1, st.w.i / st.w.w.length) : 1,
          lerp = st.size === undefined || st.sized !== st.k ? 0
          : st.size; st.sized = st.k; st.size = Scene.lite ? now : lerp + (now - lerp) * 0.16;
      inside(c, () => { for (let j = st.k - 2; j <= st.k + 2; j++) { if (j < 0 || j > st.words.length) continue; const x = at(j), end = j === st.words.length;
        if (!end) { const s = j < st.k ? 1 : j === st.k ? st.size : 0, k = 0.2 + s * 0.48; if (s > 0.9) Scene.halo(c, 500 + x, 330, 150, 0.5);
          U.put(c, 'tree', 200, 300, 500 + x, Scene.floor(2) - 112 * k, k, (d) => { d.translate(0, 112); D.tree(d); });
          U.put(c, 'stump', 140, 100, 624 + x, Scene.floor(1.75) - 24, 0.7, (d) => { d.translate(0, 34); D.stump(d); }); } } });
      const x = 366 + STEP * (jump - pan), up = Math.sin(jump * 3.14) * 96; Scene.actor(c, 'wab', st.mood, 104, x, 1.75, up || hop(1));
        worm(c, st, 1030, 2.0, hop(0));
    },
    // สองคน: คนเมาส์เลือกเมล็ดคำ
    mate: { event: (st, kind, e) => { if (kind !== 'down' || e.button !== 'left') return null; const i = pick3.findIndex(([x, y]) => Math.abs(e.x - x) < 112
      && Math.abs(e.y - y) < 60); if (i < 0) return null; const w = st.seeds[i]; st.words[st.k] = w + '\n '; st.w = Ty.word(st.words[st.k]); return 'ok'; },
    draw: (c, st) => { if (st.locked()) st.seeds.forEach((w, i) => seed(c, w, pick3[i][0], pick3[i][1] - (Hint.state().trail || st.t - st.nag < 0.8
      ? bob(st) : bob({ t: st.t + i * 0.4, nag: -9 })), 0.92)); },
    bot: () => [{ do: 'click', x: pick3[1][0], y: pick3[1][1] }] } };

  // ---- ของขยับ: ใบไม้พาคำลอยมา พิมพ์คำไหนก่อนก็ได้ ใบที่เริ่มพิมพ์แล้วหยุดรอ
  const TINT = ['#ffb0a0', '#ffe07a', '#a8e4b8', '#b8d0ff'], LANE = [168, 250, 332], X0 = 80, WIDE = 1120, seen = (l) => l.x > 270 && l.x < 1010;
  const leafY = (l, x) => LANE[l.lane] + Math.sin(x / 80 + l.beat) * 10, leafOf = (st) => st.leaves.find((l) => l.raw === st.words[st.k]);
  K.drift = { card: [800, 118], burst: (st) => { const l = leafOf(st); return [l.x, leafY(l, l.x)]; },
    icon: (c, on) => { c.save(); if (!on) c.globalAlpha = 0.4; V.piece(c, (e) => { e.beginPath(); e.moveTo(-48, 0); e.quadraticCurveTo(0, -56, 50, 0);
      e.quadraticCurveTo(0, 56, -48, 0); e.closePath(); }, '#7fd07a', 5); Q.line(c, [[-40, 0], [36, 0]], 4, '#3f8f4c'); c.restore(); },
    prep: (st) => { if (st.leaves && st.leafN === st.n) return; st.leafN = st.n; const list = st.words.slice(st.n * st.per, (st.n + 1) * st.per),
      rnd = R.rng(st.key + 'leaf', st.n), lane = R.shuffle([0, 1, 2], rnd); st.leaves = list.map((raw, i) => ({ raw, lane: lane[i % 3], tint: (i + st.n) % 4,
        x: 330 + (i * WIDE) / list.length, beat: rnd() * 6 })); },
    tick: (st, dt) => { const v = C.ways.move.speed[R.level(st.id)] / (1 + Hint.state().late * 0.6), now = leafOf(st), play = st.phase === 'play';
      st.leaves.forEach((l) => { if (l.gone) { l.gone += dt; return; } if (l === now && !play && !st.locked()) { l.gone = 0.01; return; }
        if (l === now && (st.w.i || st.w.why || st.picked)) return; l.x += v * dt; if (l.x > X0 + WIDE) l.x -= WIDE; });
      if (!play || st.w.i || st.picked || !now || seen(now)) return; // ใบที่ชี้อยู่ลอยพ้นไปแล้ว ชี้ใบที่เห็น
      const l = st.leaves.filter((o) => !o.gone && seen(o)).sort((a, b) => a.x - b.x)[0]; if (l) st.choose(l.raw); },
    front: (c, st) => { if (over(st)) return; const now = leafOf(st); inside(c, () => st.leaves.forEach((l) => { const g = l.gone || 0; if (g > 0.8) return;
      const on = l === now && !st.locked(), x = l.x + shaken(st, st.hitLeaf === l), y = leafY(l, l.x) - g * 90, k = on ? 1.08 : 1; c.save();
        c.globalAlpha = 1 - g / 0.8;
      if (on) { Scene.halo(c, x, y, 130, 0.55 * (1 - g / 0.8)); c.globalAlpha = 1 - g / 0.8; } c.strokeStyle = 'rgba(255,246,214,.6)'; c.lineWidth = 5;
      c.setLineDash([10, 10]); c.beginPath(); for (let i = 0; i < 5; i++) c.lineTo(x - 100 - i * 14, leafY(l, l.x - 100 - i * 14) - g * 90); c.stroke();
      c.translate(x, y); c.scale(k, k); U.put(c, 'leaf' + l.tint, 250, 150, 0, 0, 1, (d) => V.piece(d, (e) => { e.beginPath(); e.moveTo(-92, 0);
        e.quadraticCurveTo(0, -84, 98, 0); e.quadraticCurveTo(0, 84, -92, 0); e.closePath(); }, TINT[l.tint], 9));
      const px = l.raw.length > 6 ? 34 : 42, w = U.width(c, l.raw, px), n = l === now ? (g ? 99 : st.w.i) : 0; U.text(c, l.raw, -w / 2, 14, px, n
        ? 'rgba(107,47,60,.45)' : U.PLUM, 'left'); if (n) U.text(c, [...l.raw].slice(0, n).join(''), -w / 2, 14, px, '#2f8a3e', 'left'); c.restore(); })); },
    cast: (c, st, hop) => { Scene.actor(c, 'wab', st.mood, 104, 250, 1.72, hop(1)); worm(c, st, 1030, 2.0, hop(0)); },
    // สองคน: คนเมาส์คลิกจับใบไม้ให้หยุด
    mate: { event: (st, kind, e) => { if (kind !== 'down' || e.button !== 'left') return null;
      const l = st.leaves.find((o) => !o.gone && Math.abs(e.x - o.x) < 104
      && Math.abs(e.y - leafY(o, o.x)) < 52); if (!l) return null; st.choose(l.raw); return 'ok'; }, draw: () => 0,
    bot: (st) => { const l = st.leaves.filter((o) => !o.gone && seen(o))[0]; return l ? [{ do: 'click', x: l.x + 14, y: leafY(l, l.x) }] : null; } } };

  // ---- สะพานคำไทย: พิมพ์ครบหนึ่งคำ แผ่นสะพานเต็ม วับเดินข้าม สลับฝั่งทุกคำ
  const BY = 372, SLOT = { x0: 380, x1: 900, y0: 290, y1: 440 }, say = (st) => st.k >= st.main, bits = (st) => st.bits || [];
  const card = (c, st) => { // การ์ดบอกว่าพิมพ์ไปถึงไหน เห็นสระและวรรณยุกต์ในที่จริง
    const all = say(st) ? st.words.slice(st.main).join('') : st.w.w, past = say(st) ? st.words.slice(st.main, st.k).join('') : '', px = say(st) ? 46 : 62,
      w = U.width(c, all, px), W = Math.max(210, Math.round(w) + 70), got = past + (st.phase === 'play' ? st.w.ch.slice(0, st.w.i).join('') : st.w.w),
      x = say(st) ? 640 : 330, y = say(st) ? 170 : 176; U.put(c, 'word' + W, W + 60, 170, x, y, 1, (d) => U.card(d, -W / 2, -52, W, 104, 'cream'));
    U.text(c, all, x - w / 2, y + 22, px, 'rgba(107,47,60,.3)', 'left'); U.text(c, got, x - w / 2, y + 22, px, '#2f8a3e', 'left'); };
  K.bridge = { tiles: [640, BY, 84, 470], card: [800, 118], glow: () => ({ x: 640, y: 330, r: 560, a: 1 }),
    icon: (c, on) => { c.save(); if (!on) c.globalAlpha = 0.42; Q.curve(c, [-46, 6, 0, 26, 46, 6], 7, '#f0c890'); c.translate(0, -2); c.scale(0.62, 0.62);
      D.tile('', on ? 'done' : 'wait')(c); c.restore(); },
    over: (c) => { const g = c.createLinearGradient(0, 430, 0, 628); g.addColorStop(0, '#4f9cd4'); g.addColorStop(1, '#2a5a9c'); c.save(); Scene.gap(c);
      c.fillStyle = g;
      V.poly([[440, 432], [840, 432], [1010, 628], [270, 628]])(c); c.fill(); // แม่น้ำไหลมาหน้าเวที
      [[470, 500, 120], [690, 530, 150], [420, 575, 170], [720, 600, 130]].forEach(([x, y, w]) => Q.curve(c, [x, y, x + w / 2, y - 12, x + w, y], 5,
        'rgba(255,255,255,.35)'));
      c.restore();
      for (const y of [BY - 26, BY + 44]) Q.curve(c, [388, y, 640, y + 26, 892, y], 7, '#f0c890'); },
    prep: (st) => { const ch = st.w.ch, g = Ty.group(ch).map((p) => ({ n: p.n, t: ch.slice(p.at, p.at + p.n).join('') })), rnd = R.rng(st.key + 'bit', st.k);
      st.got = 0;
      let o = g.map((_, i) => i); for (let i = 0; i < 9 && o.length > 1 && o.every((v, k) => v === k); i++) o = R.shuffle(o, rnd); // ต้องไม่เรียงมาให้แล้ว
      st.bits = g.map((b, i) => ({ ...b, x: 640 + (o[i] - (g.length - 1) / 2) * 84, y: 272 })); },
    blank: (st, p) => st.locked && P.two() && !st.picked && p.at >= st.w.i && p.at >= K.bridge.mate.open(st),
    front: (c, st) => { if (!over(st)) card(c, st); },
    cast: (c, st, hop) => { const u = st.phase === 'play' ? 0 : ease((st.t - st.solved) / 1.1), a = st.k % 2 ? 952 : 312, b = 1264 - a, walk = u > 0 && u < 1;
      worm(c, st, 1050, 1.95, hop(0)); if (over(st) || (st.phase === 'clear' && !(say(st) && st.k < st.words.length - 1))) Scene.actor(c, 'wab', 'happy', 104,
        a + (b - a) * u, walk ? 2.15 : 1.75, walk && !Scene.lite ? Math.abs(Math.sin(u * 15)) * 26 : hop(1));
          else Scene.actor(c, 'wab', st.mood, 104, a, 1.75, hop(1)); },
    // สองคน: คนเมาส์ลากแผ่นมาวางบนสะพานตามลำดับ วางแล้วคนแป้นจึงพิมพ์แผ่นนั้นได้
    mate: { open: (st) => { let n = 0; bits(st).forEach((b, i) => { if (n < st.w.i && i >= st.got) st.got = i + 1; n += b.n; });
      return bits(st).slice(0, st.got).reduce((s, b) => s + b.n, 0); },
    event: (st, kind, e) => { K.bridge.mate.open(st); if (st.got >= st.bits.length) return 'ok'; const near = () => st.bits.findIndex((b, i) => i >= st.got
      && Math.abs(e.x - b.x) < 46 && Math.abs(e.y - b.y) < 48); if (kind === 'down') { const i = e.button === 'left' ? near() : -1;
        st.drag = i < 0 ? null : { i, x: e.x, y: e.y };
      return null; } if (!st.drag) return null; if (kind === 'move') { Object.assign(st.drag, { x: e.x, y: e.y }); return null;
        } if (kind !== 'up') return null;
    const { i } = st.drag, b = st.bits[i]; st.drag = null; st.hitBit = i; if (e.x < SLOT.x0 || e.x > SLOT.x1 || e.y < SLOT.y0 || e.y > SLOT.y1) return null;
    if (b.t !== st.bits[st.got].t) return 'miss'; if (i !== st.got) [b.x, st.bits[st.got].x] = [st.bits[st.got].x, b.x]; st.got++;
      return st.got === st.bits.length ? 'ok' : 'step'; },
    draw: (c, st) => { if (st.phase !== 'play' || st.picked) return; const trail = Hint.state().trail, next = st.bits[st.got]; if (next && trail && !st.drag)
      Art.paperGuide.trail(c, next, { x: 640, y: BY }, 40, st.t); st.bits.forEach((b, i) => { if (i < st.got) return;
        const d = st.drag && st.drag.i === i ? st.drag : null;
      Ty.tile(c, b.t, d || (trail && i === st.got) ? 'now' : 'wait', (d ? d.x : b.x) + shaken(st, st.hitBit === i),
        (d ? d.y : b.y) - (d ? 0 : bob(st) * (i === st.got && trail
        ? 1.6 : 0.6)), d ? 78 : 68, Art.fit(st.w.w)); }); },
    bot: (st) => { const b = st.bits[st.got]; return b ? [{ do: 'drag', x: b.x, y: b.y, to: [[640, BY]] }] : null; } } };
})();
