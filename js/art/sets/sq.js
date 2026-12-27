// ห้องถามวับ (คำถามทั้งหมดอยู่ js/text-ask.js)
(function () {
  const Art = window.Art, V = Art.view, D = Art.paperProps, g = D.grad, P = V.piece, B = V.box2, O = V.disc; Art.sets = Art.sets || {};
  Art.sets.sq = { sky: ['#2f3f9e', '#8a6ac8'], back: [], wall: ['#2f7f94', '#6cc0c4'], trim: '#ffcf7a', roof: '#17455c', floor: ['tile', ['#ffe6b8',
    '#e8b890']], night: '#6a78a8' };
  Art.sets.sqmap = { sky: ['#3a4a9e', '#c088b8', '#ffd0a0'], stars: 20, back: [[(c) => D.hills(c, ['#7a8ac8', '#5a6ab0']), 0, 3, 1800, 260, 0], [D.town,
    0, 2.6, 1540, 360, 0]], floor: ['grass', ['#6aae72', '#54986a']], night: '#6a68a8' };
  D.askDesk = (c) => { P(c, B(-230, -112, 460, 112, 10), g(c, 0, -112, 0, 0, '#ff936a', '#c9484e'), 9); P(c, B(-246, -128, 492, 24, 7), '#ffd9a0', 6);
    P(c, O(0, -52, 38), '#fff0d0', 5); c.fillStyle = '#c9484e'; c.font = "700 58px Kodchasan, 'Noto Sans Thai Looped'"; c.textAlign = 'center';
    c.fillText('?', 0, -32); };
})();
