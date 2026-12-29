// ภาพบัตรภารกิจ 9 ใบ (SVG 220x130 ใช้ภาพเดียวกันทั้งบนจอและบนกระดาษ) และโคมโหลแสงบอกเวลา
(function () {
  const Art = window.Art, I = Art.deskIcons, T = window.Game.text.lesson;
  const at = (k, x, y, w) => I[k].replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
  const win = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="#6b2f3c" stroke-width="3"/>
    <path d="M${x} ${y + 18}h${w}" stroke="#6b2f3c" stroke-width="3"/>
      <rect x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="15" rx="4" fill="${c || '#cfe0fa'}"/>`;
  const tip = (x, y) => `<path d="M${x} ${y}l0 30 7-6 6 13 7-3-6-13 10-1z" fill="#fff" stroke="#3a1a24" stroke-width="3" stroke-linejoin="round"/>`;
  const go = (d) => `<path d="${d}" fill="none" stroke="#e2603a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const key = (x, y, w, t) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="7" fill="#fff" stroke="#6b2f3c" stroke-width="3"/>
      <text x="${x + w / 2}" y="${y + 24}"
    text-anchor="middle" font-size="19">${t}</text>`;
  const P = { // ภาพบัตร 220x130 ใช้ภาพเดียวกันทั้งบนจอและบนกระดาษ
    1: `<rect x="20" y="78" width="180" height="40" rx="9" fill="#e6ecfa" stroke="#6b2f3c" stroke-width="3"/>${at('start', 84, 80, 36)}${tip(118, 92)}
      ${go('M102 66v-18M78 70l-10-14M126 70l10-14')}`,
    2: `${at('folder', 24, 26, 78)}${tip(74, 72)}${win(122, 26, 84, 74)}<path d="M191 30l9 9m0-9l-9 9" stroke="#d9403a" stroke-width="3.5"/>
      ${go('M104 58h12')}`,
    3: `<rect x="14" y="10" width="192" height="110" rx="9" fill="#dfeafc" stroke="#6b2f3c" stroke-width="3"/><g opacity=".35">${at('photo', 26, 18, 42)}</g>
      ${at('photo', 150, 68, 42)}${go('M74 46q46 4 66 32m-2-15l3 16-16-2')}${tip(180, 92)}`,
    4: `${key(12, 14, 44, '~ `')}<text x="78" y="39" text-anchor="middle" font-size="18">${T.or}</text>${key(100, 14, 48, '')}<path d="M115 23h8v8h-8zm10 0h8v8h-8zm-10 10h8v8h-8zm10 0h8v8h-8z" fill="#6b2f3c"/>
      <text x="124" y="62" text-anchor="middle" font-size="14">Win</text>
      <text x="156" y="38" font-size="20">+</text>${key(170, 14, 42, 'Spc')}
      <rect x="20" y="78" width="180" height="38" rx="9" fill="#e6ecfa" stroke="#6b2f3c" stroke-width="3"/>
      <rect x="142" y="82" width="50" height="30" rx="6" fill="#ffd66b"/>
      <text x="167" y="104" text-anchor="middle" font-size="18">${T.thai}</text>${go('M167 56v14m-7-7l7 8 7-8')}`,
    5: `${win(52, 12, 116, 70)}<path d="M118 25h11M137 18h10v8h-10zM154 18l8 8m0-8l-8 8" stroke="#6b2f3c" stroke-width="2.5" fill="none"/>
      <rect x="20" y="96" width="180" height="26" rx="8" fill="#e6ecfa" stroke="#6b2f3c" stroke-width="3"/>${at('note', 99, 98, 22)}
      ${go('M34 40v44m-8-9l8 10 8-10M186 84V40m-8 9l8-10 8 10')}`,
    6: `${at('note', 14, 32, 68)}${go('M92 66h26m-9-8l10 8-10 8')}${at('folder', 130, 26, 80)}`,
    7: `${win(16, 12, 188, 106)}<rect x="28" y="38" width="164" height="24" rx="12" fill="#fff6d0" stroke="#e2603a" stroke-width="3.5"/>
      <text x="42" y="56" font-size="16">www. ...</text>
      ${at('find', 86, 70, 42)}${tip(170, 52)}`,
    8: `${win(10, 14, 100, 96)}<path d="M14 17h38v14H14z" fill="#ffd66b"/><path d="M56 17h38v14H56z" fill="#b9d6ff"/>
      <path d="M22 52h72M22 68h50M22 84h62" stroke="#9aa6bf" stroke-width="4"/>
      <path d="M22 68h50" stroke="#e2603a" stroke-width="7"/>${go('M116 66h22m-8-7l9 7-9 7')}${at('note', 142, 32, 68)}`,
    9: `<rect x="50" y="12" width="120" height="76" rx="9" fill="#fff" stroke="#6b2f3c" stroke-width="3"/>${at('power', 122, 44, 38)}
      <path d="M62 32h44M62 48h34" stroke="#c9d2e4" stroke-width="6"/>
      <rect x="20" y="94" width="180" height="28" rx="8" fill="#e6ecfa" stroke="#6b2f3c" stroke-width="3"/>${at('start', 98, 96, 24)}${tip(146, 66)}` };
  Art.mission = (n) => `<svg viewBox="0 0 220 130" class="mpic" aria-hidden="true"
    font-family="Kodchasan, 'Noto Sans Thai Looped', sans-serif" font-weight="700"
    fill="#6b2f3c">${P[n]}</svg>`;

  // โคมโหลแสง v = เวลาที่เหลือ 0-1  low = ช่วงท้ายคาบ แสงเป็นสีส้ม
  Art.jar = (v, low) => { const y = 88 - 52 * v, k = low ? ['#ff9a5e', '#d9603a'] : ['#fff2a0', '#ffb52e'];
    return `<svg viewBox="0 0 84 104"><defs><linearGradient id="j${Math.round(v * 100)}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${k[0]}"/>
      <stop offset="1" stop-color="${k[1]}"/>
      </linearGradient><clipPath id="jc"><rect x="16" y="32" width="52" height="60" rx="15"/></clipPath></defs>
      <path d="M28 20C28 0 56 0 56 20" fill="none" stroke="#ffcf7a" stroke-width="5"/>
      <rect x="12" y="28" width="60" height="68" rx="19" fill="#241447" stroke="#ffcf7a" stroke-width="4"/><g clip-path="url(#jc)">
      <rect x="16" y="${y}" width="52" height="70" fill="url(#j${Math.round(v * 100)})"/>
      <path d="M16 ${y + 2}q13-6 26 0t26 0" fill="none" stroke="#fffbe0" stroke-width="3"/></g>
      <rect x="21" y="18" width="42" height="14" rx="5" fill="#a8683c" stroke="#ffcf7a" stroke-width="3"/>
      <path d="M23 44v28" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/></svg>`; };
})();
