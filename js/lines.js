// ประโยคในลานซ้อม ตรวจแล้วทุกประโยค ห้ามให้เกมแต่งเอง  [ง่าย 40, กลาง 40, ยาก 20] ต่อภาษา
// ไทย: | คือจุดแบ่งคำ (พิมพ์ติดกัน ไม่เว้นวรรค) ระดับง่ายห้ามใช้ตัวที่ต้องกด Shift  อังกฤษ: แบ่งที่เว้นวรรค มีตัวใหญ่ต้นประโยคและจุดท้าย
(function () {
  const Game = (window.Game = window.Game || {});
  Game.lines = {
    th: [
      [ // ง่าย 40
        'แมว|กิน|ปลา', 'หมา|กิน|ข้าว', 'นก|บิน|ไป|มา', 'ปลา|ว่าย|น้ำ', 'ลิง|กิน|กล้วย', 'ไก่|ออก|ไข่', 'ช้าง|มี|งา', 'กา|กิน|น้ำ', 'มด|เดิน|แถว',
        'กบ|กิน|แมลง', 'แม่|ทำ|ขนม', 'พ่อ|ล้าง|รถ', 'ตา|นอน|พัก', 'น้อง|นอน|หลับ', 'พี่|อาบ|น้ำ', 'ยาย|ขาย|ผัก', 'ป้า|ไป|ตลาด', 'ลม|พัด|แรง',
        'ฝน|ตก|หนัก', 'ฟ้า|มี|ดาว', 'เรา|กิน|ข้าว', 'แพะ|กิน|ใบไม้', 'วัว|นอน|ใน|นา', 'ม้า|วิ่ง|ไว', 'ผึ้ง|บิน|มา', 'มะม่วง|หวาน|ดี', 'ข้าว|ร้อน|มาก',
        'แม่|ไป|นา', 'หนอน|กิน|ผัก', 'นก|ทำ|รัง', 'เต่า|เดิน|ช้า', 'หมา|วิ่ง|เล่น', 'แมว|นอน|บน|เตียง', 'กวาง|กิน|น้ำ', 'เรือ|ลอย|น้ำ',
        'น้อง|ยิ้ม|หวาน', 'พ่อ|อ่าน|ข่าว', 'อา|มา|หา|เรา', 'รถ|วิ่ง|บน|ถนน', 'ไฟ|ดับ|แล้ว'
      ],
      [ // กลาง 40
        'นก|บิน|ไป|หา|แม่', 'แมว|นอน|อยู่|บน|หลังคา', 'หมา|เห่า|อยู่|หน้า|บ้าน', 'แม่|ซื้อ|ผลไม้|ที่|ตลาด', 'พ่อ|ปลูก|ผัก|หลัง|บ้าน',
        'เรา|ไป|โรงเรียน|แต่|เช้า', 'น้อง|ดื่ม|นม|ทุก|วัน', 'ครู|สอน|เรา|อ่าน|หนังสือ', 'พี่|ช่วย|แม่|ล้าง|จาน', 'ปลา|ว่าย|อยู่|ใน|บ่อ',
        'ฉัน|ชอบ|กิน|แตงโม', 'เพื่อน|ชวน|ฉัน|เล่น|บอล', 'ยาย|เล่า|นิทาน|ให้|ฟัง', 'ตา|ปลูก|ต้น|มะม่วง', 'เด็ก|วิ่ง|เล่น|ใน|สนาม',
        'ผีเสื้อ|เกาะ|บน|ดอกไม้', 'ช้าง|อาบ|น้ำ|ใน|แม่น้ำ', 'กระต่าย|วิ่ง|เร็ว|มาก', 'เต่า|เดิน|ช้า|กว่า|กระต่าย', 'ฝน|ตก|แล้ว|กบ|ร้อง',
        'คืน|นี้|มี|ดาว|เต็ม|ฟ้า', 'หิ่งห้อย|มี|แสง|ที่|ก้น', 'หนู|ขอ|ยืม|ยางลบ|หน่อย', 'เรา|เข้า|แถว|หน้า|เสาธง', 'แม่ไก่|พา|ลูก|เดิน|เล่น',
        'ลิง|ปีน|ต้นไม้|เก่ง|มาก', 'ฉัน|ล้าง|มือ|ก่อน|กิน|ข้าว', 'พี่|รด|น้ำ|ต้นไม้|ตอน|เย็น', 'รถไฟ|แล่น|ไป|ทาง|เหนือ', 'น้อง|วาด|รูป|บ้าน|สี|ฟ้า',
        'เรา|เก็บ|ขยะ|ลง|ถัง', 'พ่อ|พา|เรา|ไป|ทะเล', 'ปู|เดิน|อยู่|บน|หาด|ทราย', 'ผึ้ง|หา|น้ำหวาน|จาก|ดอกไม้', 'ฉัน|แปรงฟัน|ก่อน|นอน',
        'ลุง|พาย|เรือ|ข้าม|คลอง', 'ป้า|ทำ|แกง|อร่อย|มาก', 'ห้อง|นี้|มี|คอม|หลาย|เครื่อง', 'นกฮูก|ตื่น|ตอน|กลางคืน', 'ฉัน|กด|ปุ่ม|เปิด|เครื่อง'
      ],
      [ // ยาก 20
        'เด็ก|ปิด|คอม|ก่อน|กลับ|บ้าน', 'ฉัน|ใช้|เมาส์|คลิก|เปิด|โฟลเดอร์', 'เรา|บันทึก|งาน|ก่อน|ปิด|โปรแกรม', 'ครู|ให้|เรา|พิมพ์|ชื่อ|ไฟล์',
        'ห้าม|บอก|รหัสผ่าน|ให้|คน|อื่น', 'วันเสาร์|เรา|ไป|ดู|โลมา|ที่|ทะเล', 'แม่|ซื้อ|เสื้อ|ใหม่|ให้|ฉัน|สอง|ตัว',
        'หิ่งห้อย|ช่วย|กัน|ปลุก|เมือง|ให้|ตื่น', 'ฉัน|กับ|เพื่อน|ช่วย|กัน|ทำ|การบ้าน', 'พระจันทร์|คืน|นี้|กลม|และ|สว่าง|มาก',
        'ถ้า|สงสัย|ให้|ยก|มือ|ถาม|ครู', 'วันอาทิตย์|ฉัน|ช่วย|แม่|กวาด|บ้าน', 'กระรอก|เก็บ|ลูก|สน|ไว้|กิน|หน้า|หนาว', 'เรา|พูด|เสียง|เบา|ใน|ห้องสมุด',
        'กด|แป้น|เว้นวรรค|ด้วย|นิ้วโป้ง', 'ตำรวจ|ช่วย|พา|ยาย|ข้าม|ถนน', 'ชาวนา|ตื่น|แต่|เช้า|ไป|เกี่ยว|ข้าว', 'ฉัน|อยาก|เป็น|หมอ|รักษา|สัตว์',
        'ก่อน|ข้าม|ถนน|ต้อง|มอง|ซ้าย|ขวา', 'ขอบคุณ|ที่|ช่วย|เก็บ|ของ|ให้|ฉัน'
      ]
    ],
    en: [
      [ // ง่าย 40
        'I see a cat.', 'I am happy.', 'The sun is hot.', 'It is a dog.', 'I like milk.', 'We can run.', 'The cat is big.', 'She has a hat.',
        'He is my dad.', 'I can swim.', 'The bus is red.', 'A bird can fly.', 'This is my bag.', 'I love my mom.', 'The egg is hot.', 'We go home.',
        'The pig is pink.', 'I have a pen.', 'The sky is blue.', 'It is a frog.', 'My cat is cute.', 'I eat rice.', 'Fish can swim.',
        'The box is big.', 'He can jump.', 'She is my mom.', 'I like red.', 'We like cake.', 'The ant is small.', 'It is cold.', 'I can sing.',
        'The tree is tall.', 'Cows eat grass.', 'I have two hands.', 'The moon is up.', 'You are kind.', 'Dogs like to run.', 'I see a star.',
        'We are friends.', 'It is my book.'
      ],
      [ // กลาง 40
        'The dog is in the box.', 'I go to school by bus.', 'My mother has a red bag.', 'There are five birds.', 'The cat sleeps on the bed.',
        'I like to eat bananas.', 'We play in the park.', 'She reads a good book.', 'He has a new bike.', 'The monkey is in the tree.',
        'I drink water every day.', 'My father drives a car.', 'The rabbit runs fast.', 'The turtle walks slowly.', 'I can see the moon.',
        'Please open the door.', 'The flowers are yellow.', 'We eat lunch at noon.', 'My sister is ten.', 'The elephant is big.', 'I wash my hands.',
        'The fish is in the water.', 'He kicks the ball.', 'She draws a house.', 'It is raining today.', 'Thank you very much.',
        'I say hello to you.', 'The duck has two legs.', 'I brush my teeth.', 'My brother is at home.', 'The shop is open now.',
        'I want a glass of milk.', 'The frog jumps high.', 'We sit under the tree.', 'The baby is sleeping.', 'I can count to ten.',
        'The stars are bright.', 'She helps her mother.', 'The train is very long.', 'I know this song.'
      ],
      [ // ยาก 20
        'We play a game at school.', 'I save my work on the computer.', 'Click the left mouse button.', 'Please turn off the computer.',
        'Do not tell anyone your password.', 'The firefly has a yellow light.', 'My friends and I like football.', 'On Sunday I help my mother.',
        'Bangkok is a very big city.', 'Can you type this sentence?', 'The library is next to my room.', 'I want to be a doctor one day.',
        'We live in Thailand.', 'Press Enter to start a new line.', 'There are seven days in a week.', 'My English teacher is very kind.',
        'Look left and right before you go.', 'I clean my room on Saturday.', 'The little owl wakes up at night.', 'I can type with both hands.'
      ]
    ]
  };
})();
