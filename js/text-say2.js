// สิ่งที่เมนูกับด่าน 1-3 พูด นอกจากคำสั่งของโซน: 'ที่เห็น | ที่พูด' ไม่ใส่ | = พูดตามที่เห็น  จังหวะการพูดอยู่ js/guide-talk.js
// แก้แล้วรัน node tools/voice.js  ป้ายในด่านหาเสียงจากข้อความที่เห็น (says.find) แก้ js/text.js แล้วเสียงตามไปเองถ้าประโยคยังเหมือนเดิม
(function () {
  const T = window.Game.text, W = T.menu, J = T.desk.job, F = T.desk.fruit, H = T.desk.how, P = T.play, list = [], seen = {}, map = {};
  const add = (id, line, where) => { const [show, say = show] = line.split(' | '), k = id[0] + say;
    if (!seen[k]) { seen[k] = id; list.push([id, show, say, where]); }
    return seen[k]; };
  // ---- ปุ่มในเมนู: คำสั่งของปุ่ม (data-go) = รหัสเสียง
  const go = {}, btn = (k, line) => { go[k] = add('m-' + k.replace(/[:]/g, '-'), line, 'เมนู'); };
  btn('play', W.play); btn('map', W.every); btn('mode:1', T.one); btn('mode:2', T.two); btn('yard', W.yard); btn('post', T.specials[0].n); btn('sky',
    T.specials[1].n);
  btn('ask', T.ask); btn('check', T.lesson.check); btn('home', W.home); btn('back', T.back); btn('resume', T.resume); btn('again', T.again); btn('book',
    T.zones); btn('set', T.set);
  btn('zone', W.zone); btn('stage', 'ไปด่านต่อไป');
  T.stages.forEach((s, i) => btn(`book:${s.id}`, `${s.n} ${W.train(W.long[i])}`.replace('2 ที', 'สองที')));
  T.stages.slice(0, 3).forEach((s) => s.z.forEach((n, i) => btn(`zone:${s.id}:${i + 1}`, n)));
  btn('way:main', T.pickWay.main); Object.keys(T.ways).forEach((w) => btn('way:' + w, T.ways[w]));
  // ---- ป้ายที่เป้าในด่าน 1-3: map[ข้อความที่เห็น] = [รหัสเสียงที่พูดต่อกัน]
  const put = (id, show, say) => { map[show] = [add(id, say ? `${show} | ${say}` : show, 'ป้ายในด่าน')]; }, two = (t) => t.replace('2 ที',
    'สองที').replace('1 ที', 'หนึ่งที').replace(/ ๆ/g, 'ๆ');
  const held = { held: 1 }, none = {};
  put('t-fly', P.s1z1.word); put('t-follow', T.follow); put('t-still', P.s1z2.word, 'หยุดนิ่งๆ'); put('t-click', P.s1z3.word); put('t-knock', P.s2z1.word(none),
    'เคาะสองที');
  put('t-bell', P.s2z1.word({ bell: 1 })); ['wheelup', 'wheeldown'].forEach((k) => put('t-' + k, T.lift[k])); put('t-right', P.s2z3.word(0, none));
    put('t-this', P.s2z3.word(0, { menu: 1 }));
  put('t-take', P.s3z1.word(0, none)); put('t-drop', P.s3z1.word(0, held)); put('t-hold', P.s3z2.word(0, none)); put('t-let', P.s3z2.word(0, held));
    put('t-road', P.s3z3.word(0, none));
  put('t-cart', P.s3z3.word(0, held)); put('t-onroad', T.onRoad); put('t-slot', T.place); put('t-draw', T.sketch.draw); put('t-wait', T.ducks.wait); put('t-go',
    T.ducks.hold);
  T.points.forEach((p, i) => put('t-tip' + i, p.use)); put('t-watch', T.watch); put('t-turn', T.turn);
  ['left', 'double', 'right', 'hold', 'wheeldown', 'wheelup'].forEach((k) => put('t-d' + k, H[k], two(H[k])));
  // ---- ป้ายบนจอจริง ด่าน 2 และ 3 ต่อจากชิ้นสั้น ไม่ต้องอัดทุกคู่
  const word = (id, line) => add(id, line, 'จอจริง'), roll = word('d-roll', 'หมุนล้อลง แล้ว'), twin = word('d-twin', 'ลบรูปที่ซ้ำ'), right = word('d-right',
    'คลิกขวาที่รูปซ้ำ');
  const pics = J.pics.map((n, i) => word('d-pic' + i, `เปิดรูป ${n}`));
  J.folders.forEach((f, i) => { const at = word('d-in' + i, `ในแฟ้ม ${f}`); map[J.open(f)] = [word('d-open' + i, J.open(f))]; map[J.del(f)] = [at, twin];
    J.pics.forEach((n, k) => { map[J.find(f, n)] = [at, pics[k]]; }); });
  J.pics.forEach((n, i) => { map[J.roll(n)] = [roll, pics[i]]; map[J.pick(n)] = [pics[i]]; map[J.right(J.twin(n))] = [right]; }); map[J.gone] = [word('d-gone',
    J.gone)];
  map[T.desk.neat] = [word('d-neat', 'เสร็จแล้ว กด ✕ ปิดหน้าต่าง | เสร็จแล้ว กดกากบาท ปิดหน้าต่าง')]; map[T.desk.shut] = [word('d-shut',
    'กด ✕ ปิดหน้าต่าง | กดกากบาท ปิดหน้าต่าง')];
  const into = F.folders.map((f, i) => word('d-into' + i, `ใส่แฟ้ม ${f}`)); map[F.open(F.note)] = [word('d-note', F.open(F.note))];
  Object.keys(F.pics).forEach((k) => { const at = word('d-drag-' + k, `ลากรูป ${F.pics[k]}`); F.folders.forEach((f,
    i) => { map[F.drag(F.pics[k], f)] = [at, into[i]]; }); });
  const NUM = { 1: 'หนึ่ง', 2: 'สอง', 3: 'สาม', 4: 'สี่', 5: 'ห้า', 6: 'หก' };
  F.list.forEach(([k, t]) => { map[F.mark(t)] = [word('d-mark-' + k, `${F.mark(t)} | ${F.mark(t).replace(/\d/, (n) => NUM[n])}`)]; });
  T.says = { list, go, find: (show) => map[show] || null, map };
})();
