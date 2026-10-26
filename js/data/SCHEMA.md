# Cấu trúc dữ liệu bài học (bắt buộc tuân theo)

Mỗi cấp độ là một file `js/data/<id>.js` (không dùng ES module, chỉ script thường).
Nếu file quá dài có thể tách: `<id>.js` (khai báo level + topic 1-5) và `<id>-2.js` (topic 6-9, dùng `MARUGOTO.addTopics`).

```js
MARUGOTO.addLevel({
  id: "a2-1",                 // a1 | a2-1 | a2-2 | a2b1 | b1-1 | b1-2
  order: 2,                   // 1..6
  code: "A2",                 // nhãn CEFR hiển thị
  name: "Sơ cấp 1",           // tên tiếng Việt
  nameJp: "初級1",
  nameEn: "Elementary 1",
  color: "#2a7f62",           // màu chủ đạo của cấp
  description: "1-2 câu tiếng Việt mô tả mục tiêu cấp độ.",
  topics: [ /* 9 topic */ ]
});
```

## Topic
```js
{
  num: 1,
  title: { jp: "私と かぞく", vi: "Tôi và gia đình", en: "My family and myself" },
  culture: { title: "はじめて 会った 人と 話すこと", vi: "2-4 câu tiếng Việt giải thích nét văn hoá (mục ことばと文化)." },
  lessons: [ /* 2 lesson (A1, A2) — với A2/B1, B1 thì 1 lesson/topic */ ]
}
```

## Lesson
```js
{
  num: 1,                                   // số bài trong cả cuốn (1..18) — B1: dùng số topic
  title: { jp: "東京に すんでいます", romaji: "Tookyoo ni sunde imasu", vi: "Tôi sống ở Tokyo" },
  cando: [ "Nói được mình sống ở đâu, làm nghề gì.", "..." ],          // 2-5 mục tiêu Can-do, tiếng Việt
  parts: [ { num: 1, title: { jp: "...", vi: "..." }, cando: "..." } ], // CHỈ cho B1-1/B1-2 (5 part/topic). Bỏ qua ở cấp khác.
  vocab: [                                   // 18-30 từ cho A1/A2, 25-40 từ cho B1
    { jp: "東京", kana: "とうきょう", romaji: "Tookyoo", vi: "Tokyo", type: "n" }
    // jp: dạng viết trong sách (có kanji nếu sách dùng kanji ở cấp đó, A1 chỉ dùng kana)
    // kana: cách đọc toàn kana (dùng cho phát âm TTS). Nếu jp đã là kana thì kana = jp.
    // type: n | v | adj-i | adj-na | adv | expr | counter | other
  ],
  grammar: [                                 // 3-6 mẫu, lấy từ mục "きほんぶん / 文法・文型" của sách
    {
      pattern: "N に すんでいます",
      meaning: "Sống ở N",
      explain: "Giải thích tiếng Việt 2-6 câu: cách dùng, cách chia, lưu ý, so sánh với tiếng Việt.",
      examples: [ { jp: "私は 東京に すんでいます。", vi: "Tôi sống ở Tokyo." } ]   // 2-4 ví dụ
    }
  ],
  dialogue: {                                // hội thoại mẫu 6-12 dòng, đúng chủ đề & mẫu câu của bài
    title: { jp: "...", vi: "..." },
    lines: [ { s: "カーラ", jp: "はじめまして。カーラです。", vi: "Rất hân hạnh. Tôi là Carla." } ]
  },
  reading: {                                 // bài đọc ngắn (mục どっかい) 4-10 câu, có \n ngắt dòng
    title: { jp: "まごからの メール", vi: "Email từ cháu" },
    jp: "おばあちゃん、元気ですか。\n...",
    vi: "Bà ơi, bà khoẻ không?\n..."
  },
  kanji: [                                   // đúng danh sách kanji của bài trong sách (có thể rỗng [])
    { k: "私", on: "シ", kun: "わたし", vi: "tôi", ex: "私（わたし）: tôi" }
  ],
  quiz: [                                    // 6-10 câu trắc nghiệm, 4 lựa chọn, trộn: nghĩa từ, điền trợ từ, chọn mẫu câu, nghe-hiểu
    { q: "「すんでいます」 có nghĩa là gì?", options: ["đang sống", "đang làm việc", "đang ăn", "đang đi"], answer: 0, explain: "すんでいます = đang sống (ở đâu đó)." }
    // answer là chỉ số trong mảng options như soạn; khi hiển thị app xáo trộn thứ tự lựa chọn nên vị trí đáp án không quan trọng
  ]
}
```

## Quy tắc nội dung
- Toàn bộ giải thích, nghĩa, Can-do bằng **tiếng Việt**. Tiếng Nhật đúng chuẩn sách giáo khoa.
- A1: viết tiếng Nhật toàn kana, cách khoảng trắng giữa từ như sách (わたしは カーラです。). Từ A2 trở lên dùng kanji theo mức sách.
- Mỗi bài phải có đủ các trường: cando, vocab, grammar, dialogue, reading, kanji, quiz.
- Từ vựng phải bao phủ các từ dùng trong grammar/dialogue/reading của bài.
- Romaji kiểu Marugoto (oo, uu kéo dài: Tookyoo, kuukoo).
- Dùng dấu nháy kép trong chuỗi JS; nếu trong chuỗi có " thì dùng 「」 thay thế.

## Kiểm tra tự động
`node build.js --check` kiểm tra: trường bắt buộc của bài, `quiz.answer` trong phạm vi, mỗi kanji có âm Hán Việt (kanji-info.js), gợi nhớ (kanji-mn.js) và nét chữ (kanjivg/), khoá trùng trong kanji-info/kanji-mn, mục trùng trong dict-extra. `node build.js` tự chạy kiểm tra này trước khi đóng gói.
