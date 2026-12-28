// เพลงร่าง 3 แบบ แต่งใหม่ทั้งหมด  tune = ทำนองห้องละบรรทัด ช่องละครึ่งจังหวะ จุด = เงียบ  pat = เลขโน้ตในคอร์ด
window.SONGS = {
  box: { name: 'กล่องดนตรี', say: 'จังหวะวอลตซ์แบบกล่องดนตรีไขลาน เข้ากับโรงละครกระดาษ', bpm: 112, beats: 3, lead: 'box',
    chords: 'F Dm Bb C F Dm Gm F Bb C Am Dm Gm C F C'.split(' '),
    tune: ['C5 . F5 . A5 .', 'A5 . G5 F5 D5 .', 'D5 . F5 . Bb5 .', 'Bb5 A5 G5 . E5 .', 'C5 . F5 . A5 .', 'C6 . A5 F5 D5 .', 'G5 . Bb5 A5 G5 E5', 'F5 . . . . .',
      'D6 . Bb5 . F5 .', 'E5 . G5 . C6 .', 'C6 . A5 . E5 .', 'F5 . A5 . D5 .', 'G5 . Bb5 . D6 .', 'C6 Bb5 A5 . G5 .', 'A5 . F5 . A5 .', 'G5 . E5 . C5 .'],
    parts: [{ ins: 'bass', pat: '0 . . . . .', v: 0.3 }, { ins: 'pluck', pat: '. . 4 . 4 .', v: 0.2 }, { ins: 'pluck', pat: '. . 5 . 5 .', v: 0.16 }] },
  wood: { name: 'ระนาดเดินเล่น', say: 'เสียงไม้แบบระนาด ทำนองห้าเสียงออกไทย ๆ ร่าเริงและขยับตัวตามได้', bpm: 104, beats: 4, lead: 'wood', swing: 0.12,
    chords: 'C C Am G C Am G C F C F G Am Em F C'.split(' '),
    tune: ['G5 . E5 G5 A5 . G5 .', 'E5 . D5 E5 G5 . . .', 'A5 . G5 A5 C6 . A5 .', 'G5 . E5 D5 G5 . . .', 'G5 . E5 G5 A5 . C6 .', 'A5 . G5 E5 A5 . . .',
      'D5 . E5 G5 A5 G5 E5 D5', 'C5 . E5 . C5 . . .', 'C6 . A5 C6 D6 . C6 .', 'G5 . E5 G5 C6 . . .', 'A5 . G5 A5 C6 . A5 G5', 'D5 E5 G5 . D5 . . .',
      'C6 . A5 . E5 . A5 .', 'G5 . E5 . D5 . E5 .', 'A5 G5 E5 G5 A5 . D5 .', 'C5 . G5 E5 C5 . . .'],
    parts: [{ ins: 'bass', pat: '0 . . . 2 . . .', v: 0.34 }, { ins: 'pluck', pat: '. . 4 . . . 4 .', v: 0.2 }, { ins: 'pluck', pat: '. . 5 . . . 5 .', v: 0.16 },
      { ins: 'shake', pat: '. . 0 . . . 0 0', v: 0.16, full: 1 }] },
  night: { name: 'คืนในเมืองเล็ก', say: 'ช้าและโปร่ง มีเสียงจิ้งหรีด เหมือนนั่งดูดาว ไม่แย่งสมาธิ', bpm: 72, beats: 4, lead: 'box',
    chords: 'Dm7 G7 CM7 Am7 Dm7 G7 CM7 CM7'.split(' '),
    tune: ['A5 . . F5 . . E5 .', 'D5 . . . . . . .', 'E5 . . G5 . . B5 .', 'C6 . . . A5 . . .', 'F5 . . A5 . . C6 .', 'B5 . . G5 . . . .', 'G5 . . E5 . . D5 .',
      'E5 . . . . . . .'],
    parts: [{ ins: 'pad', pat: '0 . . . . . . .', v: 0.3, every: 1 }, { ins: 'bass', pat: '0 . . . 2 . . .', v: 0.28 },
      { ins: 'cricket', pat: '. . . 0 . . . .', v: 0.22, every: 2 }] }
};
