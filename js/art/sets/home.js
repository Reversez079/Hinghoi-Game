// ฉากหน้าแรก: เมืองที่หลับอยู่นอกช่องหน้าต่างรูปจอ ผู้ใช้เลือกจากต้นแบบ drafts/s1e.html
(function () {
  const Art = window.Art, D = Art.paperProps; Art.sets = Art.sets || {};
  Art.sets.home = { sky: ['#2a2f8e', '#a050b4', '#ff9a72'], stars: 60, moon: [512, 214, 36], back: [[D.town, 0, 2.9, 1540, 360, 40]], face: D.arch,
    side: D.wall, ground: D.floor, ceil: D.roof, gloss: 0.8, night: '#4c4696' };
})();
