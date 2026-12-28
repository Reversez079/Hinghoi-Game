// หน้ากดฟังร่างเสียง
(function () {
  const $ = (q) => document.querySelector(q), LIST = [
    ['press', 'กดปุ่ม', 'กดปุ่มกระดาษทุกปุ่ม'], ['curtain', 'ม่านเลื่อน', 'เปลี่ยนหน้าใหญ่'], ['wake', 'ทำสำเร็จ', 'ปลุกดอกไม้ คลิกโคม ฯลฯ กดซ้ำแล้วเสียงไล่สูงขึ้น'],
    ['near', 'พลาด', 'คลิกพลาดหรือผิดลำดับ ขำเบา ๆ ไม่ดุ'], ['key', 'พิมพ์ถูก', 'ทุกตัวที่พิมพ์ถูก กดซ้ำแล้วไล่เป็นทำนอง'], ['off', 'พิมพ์ผิด', 'แค่เสียงทึบ ๆ'],
    ['word', 'จบคำ', 'พิมพ์ครบหนึ่งคำ'], ['grab', 'หยิบ', 'จับของที่จะลาก'], ['drop', 'วาง', 'ปล่อยของลงที่'], ['stamp', 'ประทับตรา', 'แสตมป์ไปรษณีย์ และป้ายด่าน 9'],
    ['desk', 'คลิกเมาส์', 'จอคอมจำลอง ดังแบบเมาส์จริง'], ['hint', 'คำใบ้', 'คำใบ้เริ่มขึ้น'], ['swap', 'สลับที่', 'ถึงเวลาสลับคนถือเมาส์'],
    ['clear', 'จบฉาก', 'ทำครบหนึ่งฉาก'], ['star', 'ได้ดาว', 'จบโซน']];
  let syn = null, song = '', lite = false, bar = 0, next = 0, timer = 0, show = [], n = {};
  const vol = () => { if (!syn) return; syn.music.gain.value = (+$('#vm').value / 100) * 0.9; syn.fx.gain.value = (+$('#vf').value / 100) * 0.6; };
  const on = () => { if (!syn) { syn = window.Synth(new (window.AudioContext || window.webkitAudioContext)()); vol(); } syn.ctx.resume(); return syn; };
  const lamps = (k) => document.querySelectorAll('.show.now i').forEach((e, i) => e.classList.toggle('on', i < k));
  function stop() { clearInterval(timer); show.forEach(clearTimeout); show = []; lamps(0); song = '';
    if (syn) { const s = syn; syn = null; s.ctx.close(); } // ตัดเสียงที่จองไว้ทั้งหมด
    document.querySelectorAll('[aria-pressed=true]').forEach((b) => b.setAttribute('aria-pressed', false)); document.querySelectorAll('.now').forEach((e) => e.classList.remove('now')); }
  function pump() { while (syn && next < syn.ctx.currentTime + 0.6) next += syn.bar(window.SONGS[song], bar++, next, lite); }
  function play(id, soft, btn) { const same = btn.getAttribute('aria-pressed') === 'true'; stop(); if (same) return; on(); song = id; lite = soft; bar = 0;
    next = syn.ctx.currentTime + 0.1; btn.setAttribute('aria-pressed', true); pump(); timer = setInterval(pump, 150); if (soft) act(btn); }
  function act(btn) { // เหมือนเล่นจริงหนึ่งฉาก
    btn.closest('.card').querySelector('.show').classList.add('now'); const at = (s, f) => show.push(setTimeout(f, s * 1000)), fx = (k, i) => syn && syn.sfx[k](syn.ctx.currentTime, i);
    at(0.2, () => fx('curtain')); [2.2, 3.7, 5, 7.6, 8.8, 10].forEach((s, i) => at(s, () => { fx('wake', i); lamps(i + 1); })); at(6.4, () => fx('near'));
    at(10.7, () => fx('clear')); at(13, () => { fx('star'); lamps(7); }); at(17, stop); }
  $('#songs').innerHTML = Object.entries(window.SONGS).map(([k, s], i) => `<article class="card"><h3><b>${'กขค'[i]}</b> ${s.name}</h3><p>${s.say}</p>
    <div class="show" aria-hidden="true">${'<i></i>'.repeat(6)}<i class="star">★</i></div>
    <button data-song="${k}" aria-pressed="false">ฟังเพลงเต็ม</button><button data-song="${k}" data-lite="1" aria-pressed="false">ฟังแบบตอนเล่นด่าน</button></article>`).join('');
  $('#fx').innerHTML = LIST.map(([k, a, b]) => `<button data-fx="${k}"><strong>${a}</strong><span>${b}</span></button>`).join('');
  document.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.song) { play(b.dataset.song, !!b.dataset.lite, b); return; }
    const k = b.dataset.fx; on(); n[k] = ((n[k] === undefined ? -1 : n[k]) + 1) % 8; syn.sfx[k](syn.ctx.currentTime + 0.01, n[k]); };
  ['vm', 'vf'].forEach((id) => { $('#' + id).oninput = () => { $(`#${id}n`).textContent = $('#' + id).value; vol(); }; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
})();
