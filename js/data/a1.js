/* Marugoto Nhập môn A1 (入門) — Chủ đề 1-5, Bài 1-10 */
MARUGOTO.addLevel({
  id: "a1",
  order: 1,
  code: "A1",
  name: "Nhập môn",
  nameJp: "入門",
  nameEn: "Starter",
  color: "#d94f4f",
  description: "Làm quen với chữ Hiragana, Katakana và những mẫu câu đơn giản nhất để tự giới thiệu, nói về gia đình, món ăn, nhà cửa, sinh hoạt hằng ngày, sở thích, đi lại, mua sắm và kỳ nghỉ.",
  topics: [
    /* ================= TOPIC 1 ================= */
    {
      num: 1,
      title: { jp: "にほんご", vi: "Tiếng Nhật", en: "Japanese" },
      culture: { title: "あいさつと おじぎ", vi: "Người Nhật thường cúi chào (おじぎ) khi gặp nhau. Cúi nhẹ khoảng 15° cho chào hỏi thường ngày, sâu hơn khi cảm ơn hoặc xin lỗi. Khi được giới thiệu, nói 「はじめまして」 rồi 「どうぞ よろしく おねがいします」." },
      lessons: [
        {
          num: 1,
          title: { jp: "ひらがな・こんにちは", romaji: "Hiragana / Konnichiwa", vi: "Chữ Hiragana · Xin chào" },
          cando: [
            "Nhận biết và đọc được 46 chữ Hiragana cơ bản.",
            "Chào hỏi theo thời điểm trong ngày và chào tạm biệt.",
            "Nói cảm ơn, xin lỗi và đáp lại khi được chào."
          ],
          vocab: [
            { jp: "こんにちは", kana: "こんにちは", romaji: "konnichiwa", vi: "xin chào (ban ngày)", type: "expr" },
            { jp: "おはようございます", kana: "おはようございます", romaji: "ohayoo gozaimasu", vi: "chào buổi sáng", type: "expr" },
            { jp: "こんばんは", kana: "こんばんは", romaji: "konbanwa", vi: "chào buổi tối", type: "expr" },
            { jp: "おやすみなさい", kana: "おやすみなさい", romaji: "oyasuminasai", vi: "chúc ngủ ngon", type: "expr" },
            { jp: "さようなら", kana: "さようなら", romaji: "sayoonara", vi: "tạm biệt", type: "expr" },
            { jp: "じゃあ、また", kana: "じゃあ、また", romaji: "jaa, mata", vi: "hẹn gặp lại nhé (thân mật)", type: "expr" },
            { jp: "ありがとうございます", kana: "ありがとうございます", romaji: "arigatoo gozaimasu", vi: "cảm ơn", type: "expr" },
            { jp: "どういたしまして", kana: "どういたしまして", romaji: "doo itashimashite", vi: "không có gì", type: "expr" },
            { jp: "すみません", kana: "すみません", romaji: "sumimasen", vi: "xin lỗi / cho hỏi", type: "expr" },
            { jp: "はい", kana: "はい", romaji: "hai", vi: "vâng, dạ", type: "expr" },
            { jp: "いいえ", kana: "いいえ", romaji: "iie", vi: "không", type: "expr" },
            { jp: "はじめまして", kana: "はじめまして", romaji: "hajimemashite", vi: "rất hân hạnh (lần đầu gặp)", type: "expr" },
            { jp: "どうぞ よろしく", kana: "どうぞ よろしく", romaji: "doozo yoroshiku", vi: "rất mong được giúp đỡ", type: "expr" },
            { jp: "おげんきですか", kana: "おげんきですか", romaji: "ogenki desu ka", vi: "bạn có khoẻ không?", type: "expr" },
            { jp: "げんきです", kana: "げんきです", romaji: "genki desu", vi: "tôi khoẻ", type: "expr" },
            { jp: "いただきます", kana: "いただきます", romaji: "itadakimasu", vi: "mời ăn (nói trước khi ăn)", type: "expr" },
            { jp: "ごちそうさまでした", kana: "ごちそうさまでした", romaji: "gochisoosama deshita", vi: "cảm ơn vì bữa ăn", type: "expr" },
            { jp: "にほんご", kana: "にほんご", romaji: "nihongo", vi: "tiếng Nhật", type: "n" },
            { jp: "ひらがな", kana: "ひらがな", romaji: "hiragana", vi: "chữ Hiragana", type: "n" },
            { jp: "せんせい", kana: "せんせい", romaji: "sensee", vi: "giáo viên, thầy/cô", type: "n" },
            { jp: "～さん", kana: "さん", romaji: "-san", vi: "anh/chị/ông/bà (gắn sau tên)", type: "other" },
            { jp: "わたし", kana: "わたし", romaji: "watashi", vi: "tôi", type: "n" }
          ],
          grammar: [
            {
              pattern: "あいさつ (chào hỏi theo thời điểm)",
              meaning: "Chào buổi sáng / ban ngày / buổi tối",
              explain: "Tiếng Nhật đổi câu chào theo thời gian trong ngày: おはようございます (sáng, đến khoảng 10 giờ), こんにちは (trưa – chiều), こんばんは (tối). Với bạn bè thân có thể nói ngắn おはよう. Khi đi ngủ nói おやすみなさい.",
              examples: [
                { jp: "おはようございます。", vi: "Chào buổi sáng." },
                { jp: "こんにちは。", vi: "Xin chào (ban ngày)." },
                { jp: "こんばんは。", vi: "Chào buổi tối." }
              ]
            },
            {
              pattern: "ありがとうございます / すみません",
              meaning: "Cảm ơn / Xin lỗi, cho hỏi",
              explain: "ありがとうございます là cách cảm ơn lịch sự; đáp lại bằng どういたしまして. すみません dùng rất linh hoạt: xin lỗi nhẹ, gọi người khác (cho hỏi…), hoặc cảm ơn khi làm phiền ai đó.",
              examples: [
                { jp: "ありがとうございます。— どういたしまして。", vi: "Cảm ơn. — Không có gì." },
                { jp: "すみません、せんせい。", vi: "Thưa thầy/cô (cho em hỏi)." }
              ]
            },
            {
              pattern: "N さん",
              meaning: "Anh/chị/ông/bà + tên",
              explain: "Gắn さん sau tên người khác để thể hiện lịch sự, dùng cho cả nam và nữ, mọi lứa tuổi. Không bao giờ gắn さん sau tên của chính mình. Với giáo viên gọi là せんせい thay vì さん.",
              examples: [
                { jp: "たなかさん、こんにちは。", vi: "Chào anh Tanaka." },
                { jp: "カーラさん、おげんきですか。", vi: "Chị Carla, chị khoẻ không?" }
              ]
            }
          ],
          dialogue: {
            title: { jp: "こんにちは", vi: "Xin chào" },
            lines: [
              { s: "たなか", jp: "カーラさん、こんにちは。", vi: "Chị Carla, xin chào." },
              { s: "カーラ", jp: "あ、たなかさん。こんにちは。", vi: "A, anh Tanaka. Xin chào." },
              { s: "たなか", jp: "おげんきですか。", vi: "Chị khoẻ không?" },
              { s: "カーラ", jp: "はい、げんきです。たなかさんは？", vi: "Vâng, tôi khoẻ. Còn anh Tanaka?" },
              { s: "たなか", jp: "げんきです。ありがとうございます。", vi: "Tôi khoẻ. Cảm ơn chị." },
              { s: "カーラ", jp: "じゃあ、また。", vi: "Vậy hẹn gặp lại nhé." },
              { s: "たなか", jp: "さようなら。", vi: "Tạm biệt." }
            ]
          },
          reading: {
            title: { jp: "いちにちの あいさつ", vi: "Lời chào trong một ngày" },
            jp: "あさ、「おはようございます」。\nひる、「こんにちは」。\nよる、「こんばんは」。\nねる まえに、「おやすみなさい」。\nごはんの まえに、「いただきます」。\nごはんの あとで、「ごちそうさまでした」。",
            vi: "Buổi sáng: 「Chào buổi sáng」.\nBuổi trưa: 「Xin chào」.\nBuổi tối: 「Chào buổi tối」.\nTrước khi ngủ: 「Chúc ngủ ngon」.\nTrước bữa ăn: 「Mời ăn」.\nSau bữa ăn: 「Cảm ơn vì bữa ăn」."
          },
          kanji: [],
          quiz: [
            { q: "Buổi sáng gặp thầy giáo, bạn nói gì?", options: ["おはようございます", "こんばんは", "おやすみなさい", "さようなら"], answer: 0, explain: "おはようございます dùng vào buổi sáng." },
            { q: "「ありがとうございます」 nên đáp lại thế nào?", options: ["どういたしまして", "はじめまして", "いただきます", "すみません"], answer: 0, explain: "どういたしまして = không có gì." },
            { q: "Trước khi ăn, người Nhật nói:", options: ["いただきます", "ごちそうさまでした", "おやすみなさい", "こんにちは"], answer: 0, explain: "いただきます nói trước khi ăn, ごちそうさまでした nói sau khi ăn." },
            { q: "Cách gọi người khác lịch sự là thêm gì sau tên?", options: ["さん", "ご", "じん", "です"], answer: 0, explain: "～さん gắn sau tên người khác, không dùng cho chính mình." },
            { q: "「おげんきですか」 có nghĩa là gì?", options: ["Bạn có khoẻ không?", "Bạn tên gì?", "Bạn ở đâu?", "Bạn bao nhiêu tuổi?"], answer: 0, explain: "おげんきですか = Bạn có khoẻ không? Trả lời: はい、げんきです。" },
            { q: "Chữ 「こ」 đọc là:", options: ["ko", "ka", "ki", "ke"], answer: 0, explain: "Hàng か: か ka, き ki, く ku, け ke, こ ko." }
          ]
        },
        {
          num: 2,
          title: { jp: "カタカナ・もういちど おねがいします", romaji: "Katakana / Moo ichido onegaishimasu", vi: "Chữ Katakana · Xin nhắc lại lần nữa" },
          cando: [
            "Nhận biết và đọc được 46 chữ Katakana cơ bản, đọc được từ mượn đơn giản.",
            "Dùng được các câu giao tiếp trong lớp học: xin nhắc lại, nói chậm, hỏi nghĩa từ.",
            "Hiểu các chỉ dẫn đơn giản của giáo viên."
          ],
          vocab: [
            { jp: "もういちど", kana: "もういちど", romaji: "moo ichido", vi: "một lần nữa", type: "adv" },
            { jp: "おねがいします", kana: "おねがいします", romaji: "onegaishimasu", vi: "làm ơn, nhờ (ai)", type: "expr" },
            { jp: "ゆっくり", kana: "ゆっくり", romaji: "yukkuri", vi: "chậm, từ từ", type: "adv" },
            { jp: "わかりました", kana: "わかりました", romaji: "wakarimashita", vi: "tôi hiểu rồi", type: "expr" },
            { jp: "わかりません", kana: "わかりません", romaji: "wakarimasen", vi: "tôi không hiểu", type: "expr" },
            { jp: "ちょっと まって ください", kana: "ちょっと まって ください", romaji: "chotto matte kudasai", vi: "xin đợi một chút", type: "expr" },
            { jp: "いいですか", kana: "いいですか", romaji: "ii desu ka", vi: "được không? / được chứ?", type: "expr" },
            { jp: "なんですか", kana: "なんですか", romaji: "nan desu ka", vi: "là gì?", type: "expr" },
            { jp: "にほんごで", kana: "にほんごで", romaji: "nihongo de", vi: "bằng tiếng Nhật", type: "expr" },
            { jp: "きいて ください", kana: "きいて ください", romaji: "kiite kudasai", vi: "hãy nghe", type: "expr" },
            { jp: "みて ください", kana: "みて ください", romaji: "mite kudasai", vi: "hãy nhìn/xem", type: "expr" },
            { jp: "いって ください", kana: "いって ください", romaji: "itte kudasai", vi: "hãy nói", type: "expr" },
            { jp: "かいて ください", kana: "かいて ください", romaji: "kaite kudasai", vi: "hãy viết", type: "expr" },
            { jp: "よんで ください", kana: "よんで ください", romaji: "yonde kudasai", vi: "hãy đọc", type: "expr" },
            { jp: "カタカナ", kana: "カタカナ", romaji: "katakana", vi: "chữ Katakana", type: "n" },
            { jp: "テキスト", kana: "テキスト", romaji: "tekisuto", vi: "sách giáo khoa", type: "n" },
            { jp: "ノート", kana: "ノート", romaji: "nooto", vi: "vở", type: "n" },
            { jp: "ペン", kana: "ペン", romaji: "pen", vi: "bút", type: "n" },
            { jp: "コーヒー", kana: "コーヒー", romaji: "koohii", vi: "cà phê", type: "n" },
            { jp: "テレビ", kana: "テレビ", romaji: "terebi", vi: "ti vi", type: "n" },
            { jp: "カメラ", kana: "カメラ", romaji: "kamera", vi: "máy ảnh", type: "n" },
            { jp: "パン", kana: "パン", romaji: "pan", vi: "bánh mì", type: "n" },
            { jp: "タクシー", kana: "タクシー", romaji: "takushii", vi: "taxi", type: "n" },
            { jp: "ベトナム", kana: "ベトナム", romaji: "Betonamu", vi: "Việt Nam", type: "n" }
          ],
          grammar: [
            {
              pattern: "V て ください",
              meaning: "Hãy làm… (yêu cầu lịch sự)",
              explain: "Ở bài này bạn chỉ cần nhớ các câu cố định giáo viên hay dùng: きいて ください (hãy nghe), みて ください (hãy xem), いって ください (hãy nói), かいて ください (hãy viết), よんで ください (hãy đọc). Cách chia thể て sẽ học kỹ ở cấp A2.",
              examples: [
                { jp: "きいて ください。", vi: "Hãy nghe." },
                { jp: "もういちど いって ください。", vi: "Hãy nói lại một lần nữa." }
              ]
            },
            {
              pattern: "もういちど おねがいします / ゆっくり おねがいします",
              meaning: "Xin nhắc lại / Xin nói chậm lại",
              explain: "おねがいします đi sau một từ hoặc cụm từ để nhờ vả lịch sự. Đây là hai câu cứu cánh khi bạn chưa nghe kịp.",
              examples: [
                { jp: "すみません、もういちど おねがいします。", vi: "Xin lỗi, làm ơn nhắc lại lần nữa." },
                { jp: "ゆっくり おねがいします。", vi: "Làm ơn nói chậm lại." }
              ]
            },
            {
              pattern: "N は にほんごで なんですか",
              meaning: "N trong tiếng Nhật là gì?",
              explain: "Dùng để hỏi cách nói một từ bằng tiếng Nhật. Có thể thay にほんごで bằng ベトナムごで, えいごで… Trả lời: 「N」です。",
              examples: [
                { jp: "「cà phê」は にほんごで なんですか。— 「コーヒー」です。", vi: "「cà phê」 tiếng Nhật là gì? — Là 「コーヒー」." },
                { jp: "これは にほんごで なんですか。", vi: "Cái này tiếng Nhật gọi là gì?" }
              ]
            },
            {
              pattern: "わかりました / わかりません",
              meaning: "Tôi hiểu rồi / Tôi không hiểu",
              explain: "Dùng để báo cho người nói biết bạn đã hiểu hay chưa. Khi chưa hiểu, nói わかりません rồi thêm もういちど おねがいします.",
              examples: [
                { jp: "わかりましたか。— はい、わかりました。", vi: "Hiểu chưa? — Vâng, hiểu rồi." },
                { jp: "すみません、わかりません。", vi: "Xin lỗi, tôi không hiểu." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "きょうしつで", vi: "Trong lớp học" },
            lines: [
              { s: "せんせい", jp: "では、テキストを みて ください。", vi: "Nào, hãy nhìn vào sách giáo khoa." },
              { s: "カーラ", jp: "すみません、ゆっくり おねがいします。", vi: "Xin lỗi, thầy nói chậm lại được không ạ." },
              { s: "せんせい", jp: "はい。テ・キ・ス・ト・を・みて ください。", vi: "Được. Hãy – nhìn – vào – sách – giáo – khoa." },
              { s: "カーラ", jp: "わかりました。", vi: "Em hiểu rồi." },
              { s: "せんせい", jp: "「ペン」は にほんごで なんですか。", vi: "「pen」 trong tiếng Nhật là gì?" },
              { s: "カーラ", jp: "えーと…「ペン」です。", vi: "Ừm… là 「ペン」 ạ." },
              { s: "せんせい", jp: "はい、そうです。", vi: "Đúng rồi." }
            ]
          },
          reading: {
            title: { jp: "カタカナの ことば", vi: "Những từ viết bằng Katakana" },
            jp: "コーヒー、パン、テレビ、カメラ、タクシー。\nこれは ぜんぶ カタカナの ことばです。\nカタカナは がいこくの ことばです。\nベトナム、アメリカ、フランスも カタカナです。",
            vi: "Cà phê, bánh mì, ti vi, máy ảnh, taxi.\nĐây đều là những từ viết bằng Katakana.\nKatakana dùng cho từ nước ngoài.\nViệt Nam, Mỹ, Pháp cũng viết bằng Katakana."
          },
          kanji: [],
          quiz: [
            { q: "Khi không nghe kịp, bạn nói gì?", options: ["もういちど おねがいします", "いただきます", "おやすみなさい", "どういたしまして"], answer: 0, explain: "もういちど おねがいします = xin nhắc lại lần nữa." },
            { q: "「ゆっくり」 có nghĩa là gì?", options: ["chậm, từ từ", "nhanh", "to", "nhỏ"], answer: 0, explain: "ゆっくり = chậm. ゆっくり おねがいします = xin nói chậm lại." },
            { q: "Giáo viên nói 「かいて ください」 nghĩa là:", options: ["Hãy viết", "Hãy đọc", "Hãy nghe", "Hãy xem"], answer: 0, explain: "かいて ください = hãy viết; よんで = đọc; きいて = nghe; みて = xem." },
            { q: "「コーヒー」 đọc là:", options: ["koohii", "kohi", "koohe", "kaahii"], answer: 0, explain: "ー là dấu kéo dài: コー (koo) ヒー (hii)." },
            { q: "Từ nào KHÔNG phải từ mượn viết bằng Katakana?", options: ["せんせい", "テレビ", "カメラ", "パン"], answer: 0, explain: "せんせい là từ thuần Nhật, viết bằng Hiragana." },
            { q: "「わかりません」 có nghĩa là:", options: ["Tôi không hiểu", "Tôi hiểu rồi", "Tôi không biết tên", "Tôi không có"], answer: 0, explain: "わかりません = không hiểu; わかりました = hiểu rồi." }
          ]
        }
      ]
    },

    /* ================= TOPIC 2 ================= */
    {
      num: 2,
      title: { jp: "わたし", vi: "Bản thân tôi", en: "Myself" },
      culture: { title: "めいし (danh thiếp)", vi: "Ở Nhật, khi gặp đối tác lần đầu người ta trao danh thiếp (めいし) bằng hai tay, hướng chữ về phía người nhận, đồng thời cúi chào. Nhận danh thiếp cũng bằng hai tay, đọc kỹ rồi đặt lên bàn trước mặt, không nhét ngay vào túi." },
      lessons: [
        {
          num: 3,
          title: { jp: "どうぞ よろしく", romaji: "Doozo yoroshiku", vi: "Rất mong được giúp đỡ" },
          cando: [
            "Tự giới thiệu đơn giản: tên, quốc tịch, nghề nghiệp.",
            "Nói được mình biết ngôn ngữ nào.",
            "Hỏi và trả lời về tên, nước, nghề nghiệp của người khác."
          ],
          vocab: [
            { jp: "わたし", kana: "わたし", romaji: "watashi", vi: "tôi", type: "n" },
            { jp: "くに", kana: "くに", romaji: "kuni", vi: "đất nước", type: "n" },
            { jp: "にほん", kana: "にほん", romaji: "Nihon", vi: "Nhật Bản", type: "n" },
            { jp: "ベトナム", kana: "ベトナム", romaji: "Betonamu", vi: "Việt Nam", type: "n" },
            { jp: "アメリカ", kana: "アメリカ", romaji: "Amerika", vi: "Mỹ", type: "n" },
            { jp: "ちゅうごく", kana: "ちゅうごく", romaji: "Chuugoku", vi: "Trung Quốc", type: "n" },
            { jp: "かんこく", kana: "かんこく", romaji: "Kankoku", vi: "Hàn Quốc", type: "n" },
            { jp: "タイ", kana: "タイ", romaji: "Tai", vi: "Thái Lan", type: "n" },
            { jp: "ブラジル", kana: "ブラジル", romaji: "Burajiru", vi: "Brazil", type: "n" },
            { jp: "フランス", kana: "フランス", romaji: "Furansu", vi: "Pháp", type: "n" },
            { jp: "イギリス", kana: "イギリス", romaji: "Igirisu", vi: "Anh", type: "n" },
            { jp: "～じん", kana: "じん", romaji: "-jin", vi: "người (nước)…", type: "other" },
            { jp: "～ご", kana: "ご", romaji: "-go", vi: "tiếng (nước)…", type: "other" },
            { jp: "にほんご", kana: "にほんご", romaji: "nihongo", vi: "tiếng Nhật", type: "n" },
            { jp: "えいご", kana: "えいご", romaji: "eego", vi: "tiếng Anh", type: "n" },
            { jp: "ベトナムご", kana: "ベトナムご", romaji: "Betonamugo", vi: "tiếng Việt", type: "n" },
            { jp: "しごと", kana: "しごと", romaji: "shigoto", vi: "công việc", type: "n" },
            { jp: "かいしゃいん", kana: "かいしゃいん", romaji: "kaishain", vi: "nhân viên công ty", type: "n" },
            { jp: "エンジニア", kana: "エンジニア", romaji: "enjinia", vi: "kỹ sư", type: "n" },
            { jp: "がくせい", kana: "がくせい", romaji: "gakusee", vi: "học sinh, sinh viên", type: "n" },
            { jp: "せんせい", kana: "せんせい", romaji: "sensee", vi: "giáo viên", type: "n" },
            { jp: "いしゃ", kana: "いしゃ", romaji: "isha", vi: "bác sĩ", type: "n" },
            { jp: "しゅふ", kana: "しゅふ", romaji: "shufu", vi: "nội trợ", type: "n" },
            { jp: "てんいん", kana: "てんいん", romaji: "ten'in", vi: "nhân viên cửa hàng", type: "n" },
            { jp: "できます", kana: "できます", romaji: "dekimasu", vi: "có thể, biết (làm)", type: "v" },
            { jp: "すこし", kana: "すこし", romaji: "sukoshi", vi: "một chút", type: "adv" },
            { jp: "も", kana: "も", romaji: "mo", vi: "cũng", type: "other" },
            { jp: "どうぞ よろしく おねがいします", kana: "どうぞ よろしく おねがいします", romaji: "doozo yoroshiku onegaishimasu", vi: "rất mong được giúp đỡ", type: "expr" }
          ],
          grammar: [
            {
              pattern: "N1 は N2 です",
              meaning: "N1 là N2",
              explain: "Mẫu câu cơ bản nhất. は là trợ từ chủ đề (đọc là 「wa」), です đặt ở cuối câu thể hiện sự lịch sự. Phủ định: N2 じゃないです. Câu hỏi: thêm か vào cuối. Người Nhật thường bỏ わたしは khi đã rõ chủ đề.",
              examples: [
                { jp: "わたしは カーラです。", vi: "Tôi là Carla." },
                { jp: "わたしは ベトナムじんです。", vi: "Tôi là người Việt Nam." },
                { jp: "たなかさんは がくせいですか。— いいえ、がくせいじゃないです。かいしゃいんです。", vi: "Anh Tanaka là sinh viên à? — Không, không phải sinh viên. Tôi là nhân viên công ty." }
              ]
            },
            {
              pattern: "N が できます",
              meaning: "Biết / có thể làm N",
              explain: "できます nghĩa là 「có khả năng」. Trước nó dùng trợ từ が. Dùng với ngôn ngữ (にほんご), môn thể thao, nhạc cụ… Thêm すこし (một chút) để nói khiêm tốn.",
              examples: [
                { jp: "わたしは にほんごが できます。", vi: "Tôi biết tiếng Nhật." },
                { jp: "えいごが すこし できます。", vi: "Tôi biết một chút tiếng Anh." }
              ]
            },
            {
              pattern: "N も",
              meaning: "N cũng…",
              explain: "も thay thế cho は khi muốn nói 「cũng」, tức là thông tin giống với câu trước.",
              examples: [
                { jp: "ホセさんは エンジニアです。わたしも エンジニアです。", vi: "Anh Jose là kỹ sư. Tôi cũng là kỹ sư." },
                { jp: "にほんごも できます。", vi: "Tôi cũng biết tiếng Nhật." }
              ]
            },
            {
              pattern: "くに + じん / ご",
              meaning: "người nước… / tiếng nước…",
              explain: "Thêm じん sau tên nước để chỉ người, thêm ご để chỉ ngôn ngữ: ベトナム → ベトナムじん (người Việt), ベトナムご (tiếng Việt). Ngoại lệ: tiếng Anh là えいご, người Mỹ là アメリカじん.",
              examples: [
                { jp: "わたしは ベトナムじんです。ベトナムごと えいごが できます。", vi: "Tôi là người Việt. Tôi biết tiếng Việt và tiếng Anh." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "はじめまして", vi: "Lần đầu gặp mặt" },
            lines: [
              { s: "カーラ", jp: "はじめまして。カーラです。ブラジルじんです。", vi: "Rất hân hạnh. Tôi là Carla. Tôi là người Brazil." },
              { s: "たなか", jp: "はじめまして。たなかです。", vi: "Rất hân hạnh. Tôi là Tanaka." },
              { s: "カーラ", jp: "たなかさんは がくせいですか。", vi: "Anh Tanaka là sinh viên à?" },
              { s: "たなか", jp: "いいえ、かいしゃいんです。カーラさんは？", vi: "Không, tôi là nhân viên công ty. Còn chị Carla?" },
              { s: "カーラ", jp: "わたしは エンジニアです。", vi: "Tôi là kỹ sư." },
              { s: "たなか", jp: "そうですか。にほんごが じょうずですね。", vi: "Vậy à. Chị nói tiếng Nhật giỏi quá." },
              { s: "カーラ", jp: "いいえ、すこし できます。どうぞ よろしく おねがいします。", vi: "Không, tôi chỉ biết một chút. Rất mong được giúp đỡ." },
              { s: "たなか", jp: "こちらこそ、どうぞ よろしく。", vi: "Tôi cũng vậy, rất mong được giúp đỡ." }
            ]
          },
          reading: {
            title: { jp: "ふたりの ことば", vi: "Ngôn ngữ của hai người" },
            jp: "わたしは ホセです。メキシコじんです。\nかいしゃいんです。スペインごと えいごが できます。\nにほんごは すこし できます。\n\nわたしは リンです。ベトナムじんです。\nがくせいです。ベトナムごと にほんごが できます。\nえいごも すこし できます。",
            vi: "Tôi là Jose. Tôi là người Mexico.\nTôi là nhân viên công ty. Tôi biết tiếng Tây Ban Nha và tiếng Anh.\nTiếng Nhật tôi biết một chút.\n\nTôi là Linh. Tôi là người Việt Nam.\nTôi là sinh viên. Tôi biết tiếng Việt và tiếng Nhật.\nTôi cũng biết một chút tiếng Anh."
          },
          kanji: [],
          quiz: [
            { q: "Điền trợ từ: わたし（　）カーラです。", options: ["は", "が", "を", "も"], answer: 0, explain: "N1 は N2 です — は là trợ từ chủ đề." },
            { q: "Điền trợ từ: にほんご（　）できます。", options: ["が", "は", "を", "に"], answer: 0, explain: "Trước できます dùng が." },
            { q: "「Tôi cũng là sinh viên」 nói thế nào?", options: ["わたしも がくせいです。", "わたしは がくせいも。", "わたしが がくせいです。", "わたしも がくせいじゃないです。"], answer: 0, explain: "も thay cho は để nói 「cũng」." },
            { q: "「người Việt Nam」 tiếng Nhật là:", options: ["ベトナムじん", "ベトナムご", "ベトナムさん", "ベトナムくに"], answer: 0, explain: "Tên nước + じん = người nước đó; + ご = tiếng nước đó." },
            { q: "「エンジニア」 nghĩa là:", options: ["kỹ sư", "bác sĩ", "giáo viên", "nhân viên cửa hàng"], answer: 0, explain: "エンジニア = engineer = kỹ sư." },
            { q: "Phủ định của 「がくせいです」 là:", options: ["がくせいじゃないです", "がくせいじゃます", "がくせいではです", "がくせいないです"], answer: 0, explain: "N じゃないです = không phải là N." }
          ]
        },
        {
          num: 4,
          title: { jp: "かぞくは 3にんです", romaji: "Kazoku wa san-nin desu", vi: "Gia đình tôi có 3 người" },
          cando: [
            "Nói được gia đình mình có mấy người, gồm những ai.",
            "Nói ai đang sống ở đâu, bao nhiêu tuổi.",
            "Đếm người và nói số tuổi với số từ 1 đến 100."
          ],
          vocab: [
            { jp: "かぞく", kana: "かぞく", romaji: "kazoku", vi: "gia đình", type: "n" },
            { jp: "ちち", kana: "ちち", romaji: "chichi", vi: "bố (của tôi)", type: "n" },
            { jp: "はは", kana: "はは", romaji: "haha", vi: "mẹ (của tôi)", type: "n" },
            { jp: "あに", kana: "あに", romaji: "ani", vi: "anh trai (của tôi)", type: "n" },
            { jp: "あね", kana: "あね", romaji: "ane", vi: "chị gái (của tôi)", type: "n" },
            { jp: "おとうと", kana: "おとうと", romaji: "otooto", vi: "em trai", type: "n" },
            { jp: "いもうと", kana: "いもうと", romaji: "imooto", vi: "em gái", type: "n" },
            { jp: "おっと", kana: "おっと", romaji: "otto", vi: "chồng (của tôi)", type: "n" },
            { jp: "つま", kana: "つま", romaji: "tsuma", vi: "vợ (của tôi)", type: "n" },
            { jp: "こども", kana: "こども", romaji: "kodomo", vi: "con, trẻ con", type: "n" },
            { jp: "むすこ", kana: "むすこ", romaji: "musuko", vi: "con trai", type: "n" },
            { jp: "むすめ", kana: "むすめ", romaji: "musume", vi: "con gái", type: "n" },
            { jp: "そふ", kana: "そふ", romaji: "sofu", vi: "ông (của tôi)", type: "n" },
            { jp: "そぼ", kana: "そぼ", romaji: "sobo", vi: "bà (của tôi)", type: "n" },
            { jp: "ひとり", kana: "ひとり", romaji: "hitori", vi: "một người", type: "counter" },
            { jp: "ふたり", kana: "ふたり", romaji: "futari", vi: "hai người", type: "counter" },
            { jp: "3にん", kana: "さんにん", romaji: "san-nin", vi: "ba người", type: "counter" },
            { jp: "なんにん", kana: "なんにん", romaji: "nan-nin", vi: "mấy người?", type: "counter" },
            { jp: "～さい", kana: "さい", romaji: "-sai", vi: "… tuổi", type: "counter" },
            { jp: "なんさい", kana: "なんさい", romaji: "nan-sai", vi: "mấy tuổi?", type: "counter" },
            { jp: "すんでいます", kana: "すんでいます", romaji: "sunde imasu", vi: "đang sống (ở)", type: "v" },
            { jp: "おおさか", kana: "おおさか", romaji: "Oosaka", vi: "Osaka", type: "n" },
            { jp: "とうきょう", kana: "とうきょう", romaji: "Tookyoo", vi: "Tokyo", type: "n" },
            { jp: "ハノイ", kana: "ハノイ", romaji: "Hanoi", vi: "Hà Nội", type: "n" },
            { jp: "と", kana: "と", romaji: "to", vi: "và (nối danh từ)", type: "other" },
            { jp: "の", kana: "の", romaji: "no", vi: "của", type: "other" },
            { jp: "ペット", kana: "ペット", romaji: "petto", vi: "thú cưng", type: "n" },
            { jp: "いぬ", kana: "いぬ", romaji: "inu", vi: "chó", type: "n" },
            { jp: "ねこ", kana: "ねこ", romaji: "neko", vi: "mèo", type: "n" },
            { jp: "しゃしん", kana: "しゃしん", romaji: "shashin", vi: "ảnh", type: "n" }
          ],
          grammar: [
            {
              pattern: "N1 と N2",
              meaning: "N1 và N2",
              explain: "と nối hai hay nhiều danh từ (chỉ dùng cho danh từ, không nối câu). Khi kể thành viên gia đình: かぞくは ちちと ははと わたしです。",
              examples: [
                { jp: "かぞくは ちちと ははと わたしです。", vi: "Gia đình tôi gồm bố, mẹ và tôi." },
                { jp: "いぬと ねこが います。", vi: "Có chó và mèo." }
              ]
            },
            {
              pattern: "N (địa điểm) に すんでいます",
              meaning: "Đang sống ở N",
              explain: "すんでいます là thể đang tiếp diễn của すみます, dùng để nói nơi sinh sống hiện tại. Địa điểm đi với trợ từ に.",
              examples: [
                { jp: "あねは おおさかに すんでいます。", vi: "Chị gái tôi sống ở Osaka." },
                { jp: "わたしは ハノイに すんでいます。", vi: "Tôi sống ở Hà Nội." }
              ]
            },
            {
              pattern: "N1 の N2",
              meaning: "N2 của N1",
              explain: "の nối hai danh từ, N1 bổ nghĩa cho N2. Thứ tự ngược với tiếng Việt: あにの こども = con của anh trai.",
              examples: [
                { jp: "あにの こどもは 4さいです。", vi: "Con của anh trai tôi 4 tuổi." },
                { jp: "わたしの かぞくの しゃしんです。", vi: "Đây là ảnh gia đình tôi." }
              ]
            },
            {
              pattern: "～にん / ～さい",
              meaning: "… người / … tuổi",
              explain: "Đếm người: ひとり (1), ふたり (2), さんにん (3), よにん (4), ごにん (5), ろくにん, しちにん, はちにん, きゅうにん, じゅうにん. Hỏi: なんにん. Tuổi: いっさい (1), にさい, さんさい, よんさい, ごさい, ろくさい, ななさい, はっさい (8), きゅうさい, じゅっさい (10), はたち (20). Hỏi: なんさい / おいくつですか (lịch sự).",
              examples: [
                { jp: "かぞくは なんにんですか。— 3にんです。", vi: "Gia đình bạn mấy người? — 3 người." },
                { jp: "むすめは 7さいです。", vi: "Con gái tôi 7 tuổi." }
              ]
            },
            {
              pattern: "Số đếm 1–100",
              meaning: "いち、に、さん…",
              explain: "1 いち, 2 に, 3 さん, 4 よん/し, 5 ご, 6 ろく, 7 なな/しち, 8 はち, 9 きゅう/く, 10 じゅう. 11 = じゅういち, 20 = にじゅう, 21 = にじゅういち, 100 = ひゃく.",
              examples: [
                { jp: "ちちは 58さいです。", vi: "Bố tôi 58 tuổi." },
                { jp: "そぼは 80さいです。", vi: "Bà tôi 80 tuổi." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "かぞくの しゃしん", vi: "Ảnh gia đình" },
            lines: [
              { s: "たなか", jp: "カーラさん、これは かぞくの しゃしんですか。", vi: "Chị Carla, đây là ảnh gia đình chị à?" },
              { s: "カーラ", jp: "はい。かぞくは ちちと ははと あねと わたしです。", vi: "Vâng. Gia đình tôi gồm bố, mẹ, chị gái và tôi." },
              { s: "たなか", jp: "4にんですね。おねえさんは どこに すんでいますか。", vi: "4 người nhỉ. Chị gái chị sống ở đâu?" },
              { s: "カーラ", jp: "あねは おおさかに すんでいます。", vi: "Chị tôi sống ở Osaka." },
              { s: "たなか", jp: "そうですか。おねえさんの こどもですか。", vi: "Vậy à. Đây là con của chị gái chị à?" },
              { s: "カーラ", jp: "はい、あねの こどもです。4さいです。かわいいでしょう？", vi: "Vâng, con của chị tôi. 4 tuổi. Dễ thương đúng không?" },
              { s: "たなか", jp: "ええ、かわいいですね。", vi: "Ừ, dễ thương thật." }
            ]
          },
          reading: {
            title: { jp: "わたしの かぞく", vi: "Gia đình tôi" },
            jp: "わたしの かぞくは 5にんです。\nちちと ははと あにと いもうとと わたしです。\nちちは 60さいです。ははは 55さいです。\nあには かいしゃいんです。とうきょうに すんでいます。\nいもうとは がくせいです。17さいです。\nペットも います。ねこです。なまえは モモです。",
            vi: "Gia đình tôi có 5 người.\nBố, mẹ, anh trai, em gái và tôi.\nBố tôi 60 tuổi. Mẹ tôi 55 tuổi.\nAnh trai tôi là nhân viên công ty. Anh sống ở Tokyo.\nEm gái tôi là học sinh. 17 tuổi.\nNhà tôi cũng có thú cưng. Là mèo. Tên nó là Momo."
          },
          kanji: [],
          quiz: [
            { q: "「Gia đình tôi gồm bố, mẹ và tôi」:", options: ["かぞくは ちちと ははと わたしです。", "かぞくは ちちの ははの わたしです。", "かぞくは ちちも ははも わたしです。", "かぞくは ちちは ははは わたしです。"], answer: 0, explain: "と nối các danh từ." },
            { q: "Điền trợ từ: あねは おおさか（　）すんでいます。", options: ["に", "で", "を", "は"], answer: 0, explain: "Nơi sinh sống + に すんでいます." },
            { q: "「3 người」 đọc là:", options: ["さんにん", "みっつ", "さんじん", "さんさい"], answer: 0, explain: "Đếm người: ひとり、ふたり、さんにん…" },
            { q: "「あにの こども」 nghĩa là:", options: ["con của anh trai", "anh trai của con", "anh trai và con", "anh trai cũng là con"], answer: 0, explain: "N1 の N2 = N2 của N1." },
            { q: "「Mẹ (của tôi)」 nói với người ngoài là:", options: ["はは", "ちち", "あね", "そぼ"], answer: 0, explain: "はは = mẹ tôi; ちち = bố tôi; あね = chị tôi; そぼ = bà tôi." },
            { q: "「8 tuổi」 đọc là:", options: ["はっさい", "はちさい", "はちにん", "やっつ"], answer: 0, explain: "8 tuổi đọc là はっさい (biến âm)." }
          ]
        }
      ]
    },

    /* ================= TOPIC 3 ================= */
    {
      num: 3,
      title: { jp: "たべもの", vi: "Đồ ăn", en: "Food" },
      culture: { title: "にほんの あさごはん", vi: "Bữa sáng kiểu Nhật truyền thống gồm cơm, súp miso, cá nướng, trứng và rau muối. Ngày nay nhiều người ăn bánh mì với cà phê. Trước khi ăn nói いただきます, sau khi ăn nói ごちそうさまでした." },
      lessons: [
        {
          num: 5,
          title: { jp: "なにが すきですか", romaji: "Nani ga suki desu ka", vi: "Bạn thích gì?" },
          cando: [
            "Nói được món ăn, đồ uống mình thích và không thích.",
            "Nói mình thường ăn/uống gì vào bữa sáng.",
            "Hỏi người khác thích gì."
          ],
          vocab: [
            { jp: "たべもの", kana: "たべもの", romaji: "tabemono", vi: "đồ ăn", type: "n" },
            { jp: "のみもの", kana: "のみもの", romaji: "nomimono", vi: "đồ uống", type: "n" },
            { jp: "にく", kana: "にく", romaji: "niku", vi: "thịt", type: "n" },
            { jp: "さかな", kana: "さかな", romaji: "sakana", vi: "cá", type: "n" },
            { jp: "やさい", kana: "やさい", romaji: "yasai", vi: "rau", type: "n" },
            { jp: "くだもの", kana: "くだもの", romaji: "kudamono", vi: "trái cây", type: "n" },
            { jp: "たまご", kana: "たまご", romaji: "tamago", vi: "trứng", type: "n" },
            { jp: "ごはん", kana: "ごはん", romaji: "gohan", vi: "cơm; bữa ăn", type: "n" },
            { jp: "パン", kana: "パン", romaji: "pan", vi: "bánh mì", type: "n" },
            { jp: "みず", kana: "みず", romaji: "mizu", vi: "nước", type: "n" },
            { jp: "コーヒー", kana: "コーヒー", romaji: "koohii", vi: "cà phê", type: "n" },
            { jp: "おちゃ", kana: "おちゃ", romaji: "ocha", vi: "trà (xanh)", type: "n" },
            { jp: "こうちゃ", kana: "こうちゃ", romaji: "koocha", vi: "trà đen, hồng trà", type: "n" },
            { jp: "ぎゅうにゅう", kana: "ぎゅうにゅう", romaji: "gyuunyuu", vi: "sữa bò", type: "n" },
            { jp: "ジュース", kana: "ジュース", romaji: "juusu", vi: "nước ép", type: "n" },
            { jp: "ビール", kana: "ビール", romaji: "biiru", vi: "bia", type: "n" },
            { jp: "おさけ", kana: "おさけ", romaji: "osake", vi: "rượu (sake)", type: "n" },
            { jp: "あさごはん", kana: "あさごはん", romaji: "asa-gohan", vi: "bữa sáng", type: "n" },
            { jp: "ひるごはん", kana: "ひるごはん", romaji: "hiru-gohan", vi: "bữa trưa", type: "n" },
            { jp: "ばんごはん", kana: "ばんごはん", romaji: "ban-gohan", vi: "bữa tối", type: "n" },
            { jp: "すき", kana: "すき", romaji: "suki", vi: "thích", type: "adj-na" },
            { jp: "たべます", kana: "たべます", romaji: "tabemasu", vi: "ăn", type: "v" },
            { jp: "のみます", kana: "のみます", romaji: "nomimasu", vi: "uống", type: "v" },
            { jp: "よく", kana: "よく", romaji: "yoku", vi: "thường, hay", type: "adv" },
            { jp: "まいにち", kana: "まいにち", romaji: "mainichi", vi: "mỗi ngày", type: "adv" },
            { jp: "ときどき", kana: "ときどき", romaji: "tokidoki", vi: "thỉnh thoảng", type: "adv" },
            { jp: "あまり", kana: "あまり", romaji: "amari", vi: "không … lắm (đi với phủ định)", type: "adv" },
            { jp: "ぜんぜん", kana: "ぜんぜん", romaji: "zenzen", vi: "hoàn toàn không (đi với phủ định)", type: "adv" },
            { jp: "なに", kana: "なに", romaji: "nani", vi: "cái gì", type: "other" },
            { jp: "いちばん", kana: "いちばん", romaji: "ichiban", vi: "nhất", type: "adv" }
          ],
          grammar: [
            {
              pattern: "N が すきです / N は すきじゃないです",
              meaning: "Thích N / Không thích N",
              explain: "すき là tính từ đuôi な, đối tượng được thích đi với が. Khi phủ định hoặc đối chiếu, thường dùng は: やさいは すきじゃないです. Hỏi: なにが すきですか (thích gì?).",
              examples: [
                { jp: "にくが すきです。", vi: "Tôi thích thịt." },
                { jp: "やさいは すきじゃないです。", vi: "Rau thì tôi không thích." },
                { jp: "のみものは なにが すきですか。— コーヒーが すきです。", vi: "Đồ uống bạn thích gì? — Tôi thích cà phê." }
              ]
            },
            {
              pattern: "N を たべます / のみます",
              meaning: "Ăn N / Uống N",
              explain: "を đánh dấu tân ngữ trực tiếp của động từ. Động từ đuôi ます là thể lịch sự, dùng cho hiện tại và tương lai. Phủ định: ません.",
              examples: [
                { jp: "あさごはんを たべます。", vi: "Tôi ăn sáng." },
                { jp: "コーヒーを よく のみます。", vi: "Tôi hay uống cà phê." },
                { jp: "おさけを のみません。", vi: "Tôi không uống rượu." }
              ]
            },
            {
              pattern: "よく / まいにち / ときどき / あまり～ません / ぜんぜん～ません",
              meaning: "Tần suất: hay / mỗi ngày / thỉnh thoảng / không mấy / hoàn toàn không",
              explain: "Các phó từ chỉ tần suất đặt trước động từ. あまり và ぜんぜん bắt buộc đi với thể phủ định ません.",
              examples: [
                { jp: "まいにち ごはんを たべます。", vi: "Mỗi ngày tôi ăn cơm." },
                { jp: "パンは あまり たべません。", vi: "Bánh mì thì tôi không mấy khi ăn." },
                { jp: "ビールは ぜんぜん のみません。", vi: "Bia thì tôi hoàn toàn không uống." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "なにが すきですか", vi: "Bạn thích gì?" },
            lines: [
              { s: "たなか", jp: "カーラさんは たべものは なにが すきですか。", vi: "Chị Carla, đồ ăn thì chị thích gì?" },
              { s: "カーラ", jp: "さかなが すきです。にくも すきです。", vi: "Tôi thích cá. Thịt tôi cũng thích." },
              { s: "たなか", jp: "やさいは？", vi: "Còn rau?" },
              { s: "カーラ", jp: "やさいは あまり すきじゃないです。", vi: "Rau thì tôi không thích lắm." },
              { s: "たなか", jp: "あさごはんは なにを たべますか。", vi: "Bữa sáng chị ăn gì?" },
              { s: "カーラ", jp: "パンと たまごを たべます。コーヒーを のみます。たなかさんは？", vi: "Tôi ăn bánh mì và trứng. Tôi uống cà phê. Còn anh Tanaka?" },
              { s: "たなか", jp: "わたしは まいにち ごはんと さかなを たべます。", vi: "Tôi thì mỗi ngày ăn cơm và cá." }
            ]
          },
          reading: {
            title: { jp: "かぞくの あさごはん", vi: "Bữa sáng của gia đình" },
            jp: "わたしの かぞくの あさごはんです。\nちちは ごはんと さかなを たべます。おちゃを のみます。\nははは パンと くだものを たべます。こうちゃを のみます。\nわたしは パンと たまごを たべます。コーヒーを のみます。\nいもうとは あさごはんを たべません。ぎゅうにゅうを のみます。",
            vi: "Đây là bữa sáng của gia đình tôi.\nBố ăn cơm và cá. Bố uống trà.\nMẹ ăn bánh mì và trái cây. Mẹ uống hồng trà.\nTôi ăn bánh mì và trứng. Tôi uống cà phê.\nEm gái tôi không ăn sáng. Em uống sữa."
          },
          kanji: [
            { k: "魚", on: "ギョ", kun: "さかな", vi: "cá", ex: "魚（さかな）: cá" },
            { k: "肉", on: "ニク", kun: "", vi: "thịt", ex: "肉（にく）: thịt" },
            { k: "卵", on: "ラン", kun: "たまご", vi: "trứng", ex: "卵（たまご）: trứng" },
            { k: "水", on: "スイ", kun: "みず", vi: "nước", ex: "水（みず）: nước" }
          ],
          quiz: [
            { q: "Điền trợ từ: にく（　）すきです。", options: ["が", "を", "に", "で"], answer: 0, explain: "Đối tượng của すき đi với が." },
            { q: "Điền trợ từ: コーヒー（　）のみます。", options: ["を", "が", "は", "と"], answer: 0, explain: "Tân ngữ của động từ đi với を." },
            { q: "Câu nào đúng với 「あまり」?", options: ["やさいは あまり たべません。", "やさいは あまり たべます。", "やさいが あまり すきです。", "やさいを あまり すきです。"], answer: 0, explain: "あまり luôn đi với phủ định ません/じゃないです." },
            { q: "「くだもの」 nghĩa là:", options: ["trái cây", "rau", "cá", "trứng"], answer: 0, explain: "くだもの = trái cây; やさい = rau." },
            { q: "Kanji 「魚」 đọc là:", options: ["さかな", "にく", "みず", "たまご"], answer: 0, explain: "魚 = さかな (cá)." },
            { q: "「Tôi không ăn sáng」:", options: ["あさごはんを たべません。", "あさごはんを たべます。", "あさごはんが すきです。", "あさごはんを のみません。"], answer: 0, explain: "たべません = không ăn." }
          ]
        },
        {
          num: 6,
          title: { jp: "どこで たべますか", romaji: "Doko de tabemasu ka", vi: "Bạn ăn ở đâu?" },
          cando: [
            "Nói món ăn yêu thích của mình.",
            "Nói ăn trưa ở đâu, ăn gì.",
            "Nhận xét đơn giản về quán ăn (ngon, đắt, rẻ)."
          ],
          vocab: [
            { jp: "りょうり", kana: "りょうり", romaji: "ryoori", vi: "món ăn, ẩm thực", type: "n" },
            { jp: "カレー", kana: "カレー", romaji: "karee", vi: "cà ri", type: "n" },
            { jp: "ラーメン", kana: "ラーメン", romaji: "raamen", vi: "mì ramen", type: "n" },
            { jp: "すし", kana: "すし", romaji: "sushi", vi: "sushi", type: "n" },
            { jp: "てんぷら", kana: "てんぷら", romaji: "tenpura", vi: "tempura", type: "n" },
            { jp: "うどん", kana: "うどん", romaji: "udon", vi: "mì udon", type: "n" },
            { jp: "そば", kana: "そば", romaji: "soba", vi: "mì soba", type: "n" },
            { jp: "ピザ", kana: "ピザ", romaji: "piza", vi: "pizza", type: "n" },
            { jp: "サンドイッチ", kana: "サンドイッチ", romaji: "sandoicchi", vi: "bánh sandwich", type: "n" },
            { jp: "おべんとう", kana: "おべんとう", romaji: "obentoo", vi: "cơm hộp", type: "n" },
            { jp: "フォー", kana: "フォー", romaji: "foo", vi: "phở", type: "n" },
            { jp: "みせ", kana: "みせ", romaji: "mise", vi: "cửa hàng, quán", type: "n" },
            { jp: "レストラン", kana: "レストラン", romaji: "resutoran", vi: "nhà hàng", type: "n" },
            { jp: "ラーメンや", kana: "ラーメンや", romaji: "raamen'ya", vi: "quán ramen", type: "n" },
            { jp: "コンビニ", kana: "コンビニ", romaji: "konbini", vi: "cửa hàng tiện lợi", type: "n" },
            { jp: "しょくどう", kana: "しょくどう", romaji: "shokudoo", vi: "nhà ăn, căng tin", type: "n" },
            { jp: "カフェ", kana: "カフェ", romaji: "kafe", vi: "quán cà phê", type: "n" },
            { jp: "うち", kana: "うち", romaji: "uchi", vi: "nhà (của mình)", type: "n" },
            { jp: "かいしゃ", kana: "かいしゃ", romaji: "kaisha", vi: "công ty", type: "n" },
            { jp: "がっこう", kana: "がっこう", romaji: "gakkoo", vi: "trường học", type: "n" },
            { jp: "おいしい", kana: "おいしい", romaji: "oishii", vi: "ngon", type: "adj-i" },
            { jp: "たかい", kana: "たかい", romaji: "takai", vi: "đắt; cao", type: "adj-i" },
            { jp: "やすい", kana: "やすい", romaji: "yasui", vi: "rẻ", type: "adj-i" },
            { jp: "あの", kana: "あの", romaji: "ano", vi: "… kia (xa cả hai)", type: "other" },
            { jp: "どこ", kana: "どこ", romaji: "doko", vi: "ở đâu", type: "other" },
            { jp: "きょう", kana: "きょう", romaji: "kyoo", vi: "hôm nay", type: "n" },
            { jp: "いつも", kana: "いつも", romaji: "itsumo", vi: "luôn luôn", type: "adv" },
            { jp: "ひとりで", kana: "ひとりで", romaji: "hitori de", vi: "một mình", type: "adv" },
            { jp: "ともだち", kana: "ともだち", romaji: "tomodachi", vi: "bạn bè", type: "n" }
          ],
          grammar: [
            {
              pattern: "すきな N",
              meaning: "N mà tôi thích",
              explain: "Tính từ đuôi な khi đứng trước danh từ phải thêm な: すきな りょうり (món ăn yêu thích). Mẫu すきな N は X です dùng để nói thứ yêu thích là X.",
              examples: [
                { jp: "すきな りょうりは カレーです。", vi: "Món tôi thích là cà ri." },
                { jp: "すきな のみものは おちゃです。", vi: "Đồ uống tôi thích là trà." }
              ]
            },
            {
              pattern: "N (địa điểm) で V ます",
              meaning: "Làm gì ở đâu",
              explain: "で chỉ nơi diễn ra hành động. Phân biệt với に của すんでいます (nơi tồn tại). Hỏi: どこで たべますか.",
              examples: [
                { jp: "ラーメンやさんで ラーメンを たべます。", vi: "Tôi ăn ramen ở quán ramen." },
                { jp: "きょう どこで ひるごはんを たべますか。— かいしゃの しょくどうで たべます。", vi: "Hôm nay bạn ăn trưa ở đâu? — Ăn ở căng tin công ty." }
              ]
            },
            {
              pattern: "N は Adj-い です",
              meaning: "N thì (tính chất)…",
              explain: "Tính từ đuôi い đứng cuối câu giữ nguyên い rồi thêm です: おいしいです, たかいです. Phủ định: bỏ い thêm くないです (おいしくないです).",
              examples: [
                { jp: "あの みせは おいしいです。", vi: "Quán kia ngon." },
                { jp: "この レストランは たかいです。", vi: "Nhà hàng này đắt." },
                { jp: "コンビニの おべんとうは やすいです。", vi: "Cơm hộp ở cửa hàng tiện lợi rẻ." }
              ]
            },
            {
              pattern: "この / その / あの + N",
              meaning: "N này / N đó / N kia",
              explain: "この (gần người nói), その (gần người nghe), あの (xa cả hai). Luôn đứng trước danh từ.",
              examples: [
                { jp: "あの みせは おいしいですか。", vi: "Quán kia có ngon không?" },
                { jp: "この カレーは おいしいです。", vi: "Cà ri này ngon." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "ひるごはん", vi: "Bữa trưa" },
            lines: [
              { s: "ホセ", jp: "カーラさん、きょう どこで ひるごはんを たべますか。", vi: "Chị Carla, hôm nay chị ăn trưa ở đâu?" },
              { s: "カーラ", jp: "えきの ラーメンやさんで たべます。", vi: "Tôi ăn ở quán ramen gần ga." },
              { s: "ホセ", jp: "あの みせ、おいしいですか。", vi: "Quán đó có ngon không?" },
              { s: "カーラ", jp: "はい、とても おいしいです。やすいです。ホセさんは？", vi: "Có, rất ngon. Lại rẻ nữa. Còn anh Jose?" },
              { s: "ホセ", jp: "わたしは いつも コンビニの おべんとうを たべます。", vi: "Tôi thì luôn ăn cơm hộp ở cửa hàng tiện lợi." },
              { s: "カーラ", jp: "そうですか。すきな りょうりは なんですか。", vi: "Vậy à. Món ăn anh thích là gì?" },
              { s: "ホセ", jp: "すきな りょうりは カレーです。", vi: "Món tôi thích là cà ri." },
              { s: "カーラ", jp: "じゃあ、あした いっしょに カレーを たべませんか。", vi: "Vậy mai cùng đi ăn cà ri không?" },
              { s: "ホセ", jp: "いいですね！", vi: "Hay quá!" }
            ]
          },
          reading: {
            title: { jp: "どこで ひるごはんを たべますか", vi: "Bạn ăn trưa ở đâu?" },
            jp: "たなかさんは かいしゃの しょくどうで ひるごはんを たべます。\nしょくどうは やすいです。\nカーラさんは ともだちと レストランで たべます。\nすきな りょうりは すしです。\nホセさんは ひとりで うちで たべます。\nホセさんの すきな りょうりは カレーです。",
            vi: "Anh Tanaka ăn trưa ở căng tin công ty.\nCăng tin rẻ.\nChị Carla ăn ở nhà hàng với bạn.\nMón chị thích là sushi.\nAnh Jose ăn một mình ở nhà.\nMón anh Jose thích là cà ri."
          },
          kanji: [
            { k: "食", on: "ショク", kun: "た-べる", vi: "ăn", ex: "食べます（たべます）: ăn" },
            { k: "飲", on: "イン", kun: "の-む", vi: "uống", ex: "飲みます（のみます）: uống" }
          ],
          quiz: [
            { q: "Điền trợ từ: レストラン（　）ひるごはんを たべます。", options: ["で", "に", "を", "が"], answer: 0, explain: "Nơi diễn ra hành động + で." },
            { q: "「Món tôi thích là cà ri」:", options: ["すきな りょうりは カレーです。", "すき りょうりは カレーです。", "すきの りょうりは カレーです。", "すきい りょうりは カレーです。"], answer: 0, explain: "Tính từ đuôi な + な + danh từ." },
            { q: "「あの みせは おいしいです」 nghĩa là:", options: ["Quán kia ngon.", "Quán này đắt.", "Quán đó rẻ.", "Quán kia xa."], answer: 0, explain: "あの = kia; おいしい = ngon." },
            { q: "Phủ định của 「たかいです」:", options: ["たかくないです", "たかいじゃないです", "たかくありますん", "たかないです"], answer: 0, explain: "Adj-い: bỏ い + くないです." },
            { q: "Kanji 「食」 có trong từ nào?", options: ["食べます", "飲みます", "魚", "水"], answer: 0, explain: "食べます (たべます) = ăn." },
            { q: "「コンビニ」 là:", options: ["cửa hàng tiện lợi", "nhà hàng", "căng tin", "quán cà phê"], answer: 0, explain: "コンビニ = convenience store." }
          ]
        }
      ]
    },

    /* ================= TOPIC 4 ================= */
    {
      num: 4,
      title: { jp: "いえ", vi: "Nhà cửa", en: "Home" },
      culture: { title: "にほんの いえ", vi: "Nhà Nhật có げんかん (sảnh vào) nơi mọi người cởi giày. Phòng kiểu Nhật (わしつ) trải chiếu tatami, có cửa trượt và tủ âm tường để cất chăn đệm (ふとん). Khi được mời đến chơi, người Nhật nói おじゃまします lúc bước vào." },
      lessons: [
        {
          num: 7,
          title: { jp: "へやが 3つ あります", romaji: "Heya ga mittsu arimasu", vi: "Nhà có 3 phòng" },
          cando: [
            "Nói trong nhà có gì (đồ đạc, thú nuôi), có mấy phòng.",
            "Nói gần nhà có gì.",
            "Mô tả đơn giản nhà mình (rộng, hẹp, mới, cũ)."
          ],
          vocab: [
            { jp: "いえ", kana: "いえ", romaji: "ie", vi: "nhà", type: "n" },
            { jp: "うち", kana: "うち", romaji: "uchi", vi: "nhà (của mình)", type: "n" },
            { jp: "へや", kana: "へや", romaji: "heya", vi: "phòng", type: "n" },
            { jp: "アパート", kana: "アパート", romaji: "apaato", vi: "căn hộ (nhà trọ)", type: "n" },
            { jp: "マンション", kana: "マンション", romaji: "manshon", vi: "chung cư", type: "n" },
            { jp: "エアコン", kana: "エアコン", romaji: "eakon", vi: "máy điều hoà", type: "n" },
            { jp: "テレビ", kana: "テレビ", romaji: "terebi", vi: "ti vi", type: "n" },
            { jp: "れいぞうこ", kana: "れいぞうこ", romaji: "reezooko", vi: "tủ lạnh", type: "n" },
            { jp: "せんたくき", kana: "せんたくき", romaji: "sentakuki", vi: "máy giặt", type: "n" },
            { jp: "ベッド", kana: "ベッド", romaji: "beddo", vi: "giường", type: "n" },
            { jp: "テーブル", kana: "テーブル", romaji: "teeburu", vi: "bàn", type: "n" },
            { jp: "いす", kana: "いす", romaji: "isu", vi: "ghế", type: "n" },
            { jp: "ソファ", kana: "ソファ", romaji: "sofa", vi: "ghế sofa", type: "n" },
            { jp: "ほんだな", kana: "ほんだな", romaji: "hondana", vi: "giá sách", type: "n" },
            { jp: "かぐ", kana: "かぐ", romaji: "kagu", vi: "đồ nội thất", type: "n" },
            { jp: "ねこ", kana: "ねこ", romaji: "neko", vi: "mèo", type: "n" },
            { jp: "いぬ", kana: "いぬ", romaji: "inu", vi: "chó", type: "n" },
            { jp: "きんじょ", kana: "きんじょ", romaji: "kinjo", vi: "hàng xóm, khu lân cận", type: "n" },
            { jp: "ちかく", kana: "ちかく", romaji: "chikaku", vi: "gần", type: "n" },
            { jp: "えき", kana: "えき", romaji: "eki", vi: "nhà ga", type: "n" },
            { jp: "スーパー", kana: "スーパー", romaji: "suupaa", vi: "siêu thị", type: "n" },
            { jp: "こうえん", kana: "こうえん", romaji: "kooen", vi: "công viên", type: "n" },
            { jp: "びょういん", kana: "びょういん", romaji: "byooin", vi: "bệnh viện", type: "n" },
            { jp: "あります", kana: "あります", romaji: "arimasu", vi: "có (đồ vật, cây cối)", type: "v" },
            { jp: "います", kana: "います", romaji: "imasu", vi: "có (người, động vật)", type: "v" },
            { jp: "ひろい", kana: "ひろい", romaji: "hiroi", vi: "rộng", type: "adj-i" },
            { jp: "せまい", kana: "せまい", romaji: "semai", vi: "hẹp, chật", type: "adj-i" },
            { jp: "あたらしい", kana: "あたらしい", romaji: "atarashii", vi: "mới", type: "adj-i" },
            { jp: "ふるい", kana: "ふるい", romaji: "furui", vi: "cũ", type: "adj-i" },
            { jp: "ひとつ", kana: "ひとつ", romaji: "hitotsu", vi: "một (cái)", type: "counter" },
            { jp: "ふたつ", kana: "ふたつ", romaji: "futatsu", vi: "hai (cái)", type: "counter" },
            { jp: "みっつ", kana: "みっつ", romaji: "mittsu", vi: "ba (cái)", type: "counter" },
            { jp: "いくつ", kana: "いくつ", romaji: "ikutsu", vi: "mấy (cái)?", type: "counter" }
          ],
          grammar: [
            {
              pattern: "N (nơi) に N が あります / います",
              meaning: "Ở (nơi) có N",
              explain: "あります dùng cho đồ vật, cây cối (không tự di chuyển); います dùng cho người và động vật. Nơi chốn + に, thứ tồn tại + が. Phủ định: ありません / いません.",
              examples: [
                { jp: "いえに エアコンが あります。", vi: "Trong nhà có máy điều hoà." },
                { jp: "いえに ねこが います。", vi: "Trong nhà có mèo." },
                { jp: "うちの ちかくに スーパーが あります。", vi: "Gần nhà tôi có siêu thị." }
              ]
            },
            {
              pattern: "Đếm đồ vật: ひとつ、ふたつ、みっつ…",
              meaning: "1, 2, 3… cái",
              explain: "Số đếm thuần Nhật dùng cho đồ vật nói chung: ひとつ(1) ふたつ(2) みっつ(3) よっつ(4) いつつ(5) むっつ(6) ななつ(7) やっつ(8) ここのつ(9) とお(10). Hỏi: いくつ. Số lượng đặt ngay trước động từ: ベッドが ふたつ あります.",
              examples: [
                { jp: "へやが 3つ あります。", vi: "Có 3 phòng." },
                { jp: "ベッドが ふたつ あります。", vi: "Có hai cái giường." },
                { jp: "いすは いくつ ありますか。— よっつ あります。", vi: "Có mấy cái ghế? — Có 4 cái." }
              ]
            },
            {
              pattern: "N は Adj-い です (ひろい / せまい / あたらしい / ふるい)",
              meaning: "N thì rộng / hẹp / mới / cũ",
              explain: "Dùng tính từ đuôi い để mô tả nhà cửa. Có thể thêm とても (rất) hoặc ちょっと (hơi) ở trước tính từ.",
              examples: [
                { jp: "わたしの いえは せまいです。", vi: "Nhà tôi chật." },
                { jp: "たなかさんの マンションは あたらしいです。", vi: "Chung cư của anh Tanaka mới." },
                { jp: "この へやは ちょっと ふるいです。", vi: "Phòng này hơi cũ." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "あそびに きて ください", vi: "Mời đến nhà chơi" },
            lines: [
              { s: "カーラ", jp: "たなかさんの うちは どこですか。", vi: "Nhà anh Tanaka ở đâu?" },
              { s: "たなか", jp: "えきの ちかくです。あたらしい マンションです。", vi: "Gần ga. Là chung cư mới." },
              { s: "カーラ", jp: "へやは いくつ ありますか。", vi: "Có mấy phòng?" },
              { s: "たなか", jp: "3つ あります。ちょっと せまいですが…。", vi: "Có 3 phòng. Hơi chật một chút…" },
              { s: "カーラ", jp: "ペットが いますか。", vi: "Anh có nuôi thú cưng không?" },
              { s: "たなか", jp: "はい、ねこが 2ひき います。", vi: "Có, tôi nuôi 2 con mèo." },
              { s: "カーラ", jp: "いいですね。", vi: "Thích thế." },
              { s: "たなか", jp: "こんど あそびに きて ください。", vi: "Lần tới chị đến chơi nhé." }
            ]
          },
          reading: {
            title: { jp: "わたしの いえ", vi: "Nhà tôi" },
            jp: "わたしの いえは アパートです。ちょっと ふるいです。\nへやが ふたつ あります。\nへやに ベッドと テーブルと ほんだなが あります。\nテレビは ありません。\nいえの ちかくに えきと スーパーと こうえんが あります。\nとても べんりです。",
            vi: "Nhà tôi là căn hộ. Hơi cũ một chút.\nCó hai phòng.\nTrong phòng có giường, bàn và giá sách.\nKhông có ti vi.\nGần nhà có ga, siêu thị và công viên.\nRất tiện lợi."
          },
          kanji: [],
          quiz: [
            { q: "「Trong nhà có mèo」:", options: ["いえに ねこが います。", "いえに ねこが あります。", "いえで ねこが います。", "いえは ねこが あります。"], answer: 0, explain: "Động vật dùng います; nơi chốn + に." },
            { q: "Điền: へやに テレビ（　）あります。", options: ["が", "を", "は", "で"], answer: 0, explain: "Thứ tồn tại + が あります." },
            { q: "「ba cái」 đọc là:", options: ["みっつ", "さんにん", "みつ", "さんつ"], answer: 0, explain: "ひとつ、ふたつ、みっつ、よっつ…" },
            { q: "「せまい」 nghĩa là:", options: ["hẹp, chật", "rộng", "mới", "cũ"], answer: 0, explain: "せまい = chật; ひろい = rộng." },
            { q: "「れいぞうこ」 là:", options: ["tủ lạnh", "máy giặt", "điều hoà", "giá sách"], answer: 0, explain: "れいぞうこ = tủ lạnh." },
            { q: "Phủ định của 「あります」:", options: ["ありません", "いません", "ないです", "あらない"], answer: 0, explain: "あります → ありません." }
          ]
        },
        {
          num: 8,
          title: { jp: "いい へやですね", romaji: "Ii heya desu ne", vi: "Phòng đẹp nhỉ" },
          cando: [
            "Nói đồ vật ở vị trí nào trong phòng (trên, dưới, trong, cạnh…).",
            "Khen phòng/nhà của người khác.",
            "Mô tả phòng của mình."
          ],
          vocab: [
            { jp: "リビング", kana: "リビング", romaji: "ribingu", vi: "phòng khách", type: "n" },
            { jp: "キッチン", kana: "キッチン", romaji: "kicchin", vi: "bếp", type: "n" },
            { jp: "しんしつ", kana: "しんしつ", romaji: "shinshitsu", vi: "phòng ngủ", type: "n" },
            { jp: "トイレ", kana: "トイレ", romaji: "toire", vi: "nhà vệ sinh", type: "n" },
            { jp: "おふろ", kana: "おふろ", romaji: "ofuro", vi: "phòng tắm, bồn tắm", type: "n" },
            { jp: "げんかん", kana: "げんかん", romaji: "genkan", vi: "sảnh vào (cởi giày)", type: "n" },
            { jp: "にわ", kana: "にわ", romaji: "niwa", vi: "sân vườn", type: "n" },
            { jp: "うえ", kana: "うえ", romaji: "ue", vi: "trên", type: "n" },
            { jp: "した", kana: "した", romaji: "shita", vi: "dưới", type: "n" },
            { jp: "なか", kana: "なか", romaji: "naka", vi: "trong", type: "n" },
            { jp: "まえ", kana: "まえ", romaji: "mae", vi: "trước", type: "n" },
            { jp: "うしろ", kana: "うしろ", romaji: "ushiro", vi: "sau", type: "n" },
            { jp: "となり", kana: "となり", romaji: "tonari", vi: "bên cạnh", type: "n" },
            { jp: "よこ", kana: "よこ", romaji: "yoko", vi: "bên, cạnh", type: "n" },
            { jp: "たな", kana: "たな", romaji: "tana", vi: "kệ, giá", type: "n" },
            { jp: "つくえ", kana: "つくえ", romaji: "tsukue", vi: "bàn học/làm việc", type: "n" },
            { jp: "まど", kana: "まど", romaji: "mado", vi: "cửa sổ", type: "n" },
            { jp: "ドア", kana: "ドア", romaji: "doa", vi: "cửa ra vào", type: "n" },
            { jp: "にんぎょう", kana: "にんぎょう", romaji: "ningyoo", vi: "búp bê", type: "n" },
            { jp: "しゃしん", kana: "しゃしん", romaji: "shashin", vi: "ảnh", type: "n" },
            { jp: "え", kana: "え", romaji: "e", vi: "tranh", type: "n" },
            { jp: "とけい", kana: "とけい", romaji: "tokee", vi: "đồng hồ", type: "n" },
            { jp: "かばん", kana: "かばん", romaji: "kaban", vi: "cặp, túi", type: "n" },
            { jp: "ほん", kana: "ほん", romaji: "hon", vi: "sách", type: "n" },
            { jp: "パソコン", kana: "パソコン", romaji: "pasokon", vi: "máy tính", type: "n" },
            { jp: "きれい", kana: "きれい", romaji: "kiree", vi: "đẹp; sạch", type: "adj-na" },
            { jp: "あかるい", kana: "あかるい", romaji: "akarui", vi: "sáng sủa", type: "adj-i" },
            { jp: "おおきい", kana: "おおきい", romaji: "ookii", vi: "to, lớn", type: "adj-i" },
            { jp: "ちいさい", kana: "ちいさい", romaji: "chiisai", vi: "nhỏ", type: "adj-i" },
            { jp: "いい", kana: "いい", romaji: "ii", vi: "tốt, đẹp", type: "adj-i" },
            { jp: "どこ", kana: "どこ", romaji: "doko", vi: "ở đâu", type: "other" }
          ],
          grammar: [
            {
              pattern: "N1 は N2 の うえ / した / なか / まえ / うしろ / となり です",
              meaning: "N1 ở trên / dưới / trong / trước / sau / cạnh N2",
              explain: "Từ chỉ vị trí đi sau danh từ mốc với の. Đây là cách nói ngắn gọn thay cho …に あります. Hỏi vị trí: N は どこですか.",
              examples: [
                { jp: "にんぎょうは たなの うえです。", vi: "Búp bê ở trên kệ." },
                { jp: "かばんは つくえの したです。", vi: "Cái cặp ở dưới bàn." },
                { jp: "とけいは どこですか。— まどの よこです。", vi: "Đồng hồ ở đâu? — Ở cạnh cửa sổ." }
              ]
            },
            {
              pattern: "Adj + N (いい へや / きれいな へや)",
              meaning: "Tính từ bổ nghĩa danh từ",
              explain: "Tính từ đuôi い đứng trực tiếp trước danh từ: ひろい へや, あたらしい いえ. Tính từ đuôi な thêm な: きれいな へや, すきな いろ.",
              examples: [
                { jp: "いい へやですね。", vi: "Phòng đẹp nhỉ." },
                { jp: "おおきい まどが あります。", vi: "Có cửa sổ lớn." },
                { jp: "きれいな にわですね。", vi: "Khu vườn đẹp nhỉ." }
              ]
            },
            {
              pattern: "～ね",
              meaning: "… nhỉ (tìm sự đồng tình)",
              explain: "ね đặt cuối câu khi người nói muốn người nghe đồng tình hoặc chia sẻ cảm nhận, thường dùng khi khen. Khác với よ (báo thông tin người nghe chưa biết).",
              examples: [
                { jp: "あかるい へやですね。", vi: "Phòng sáng sủa nhỉ." },
                { jp: "この え、きれいですね。", vi: "Bức tranh này đẹp nhỉ." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "たなかさんの へや", vi: "Phòng của anh Tanaka" },
            lines: [
              { s: "カーラ", jp: "おじゃまします。わあ、いい へやですね。", vi: "Xin phép vào. Oa, phòng đẹp quá." },
              { s: "たなか", jp: "ありがとうございます。どうぞ、すわって ください。", vi: "Cảm ơn. Mời chị ngồi." },
              { s: "カーラ", jp: "あかるいですね。おおきい まどが ありますね。", vi: "Sáng sủa nhỉ. Có cửa sổ lớn nữa." },
              { s: "たなか", jp: "ええ。まどの よこに ほんだなが あります。", vi: "Ừ. Cạnh cửa sổ có giá sách." },
              { s: "カーラ", jp: "あの にんぎょうは なんですか。", vi: "Con búp bê kia là gì vậy?" },
              { s: "たなか", jp: "にほんの にんぎょうです。たなの うえです。", vi: "Là búp bê Nhật. Ở trên kệ ấy." },
              { s: "カーラ", jp: "きれいですね。", vi: "Đẹp nhỉ." }
            ]
          },
          reading: {
            title: { jp: "ちちの へや", vi: "Phòng của bố" },
            jp: "これは ちちの へやです。\nへやは ちいさいですが、あかるいです。\nまどの まえに つくえが あります。\nつくえの うえに パソコンと しゃしんが あります。\nつくえの よこに ほんだなが あります。ほんが たくさん あります。\nかべに ふるい とけいが あります。",
            vi: "Đây là phòng của bố tôi.\nPhòng nhỏ nhưng sáng sủa.\nTrước cửa sổ có bàn làm việc.\nTrên bàn có máy tính và ảnh.\nCạnh bàn có giá sách. Có rất nhiều sách.\nTrên tường có một chiếc đồng hồ cũ."
          },
          kanji: [
            { k: "大", on: "ダイ", kun: "おお-きい", vi: "to, lớn", ex: "大きい（おおきい）: to" },
            { k: "小", on: "ショウ", kun: "ちい-さい", vi: "nhỏ", ex: "小さい（ちいさい）: nhỏ" },
            { k: "新", on: "シン", kun: "あたら-しい", vi: "mới", ex: "新しい（あたらしい）: mới" },
            { k: "古", on: "コ", kun: "ふる-い", vi: "cũ", ex: "古い（ふるい）: cũ" }
          ],
          quiz: [
            { q: "「Búp bê ở trên kệ」:", options: ["にんぎょうは たなの うえです。", "にんぎょうは たなの したです。", "にんぎょうは うえの たなです。", "にんぎょうは たなに うえです。"], answer: 0, explain: "N1 は N2 の うえ です." },
            { q: "「きれい」 + へや →", options: ["きれいな へや", "きれい へや", "きれいい へや", "きれいの へや"], answer: 0, explain: "Tính từ đuôi な + な + danh từ." },
            { q: "「となり」 nghĩa là:", options: ["bên cạnh", "phía trước", "phía sau", "bên trong"], answer: 0, explain: "となり = bên cạnh; まえ = trước; うしろ = sau; なか = trong." },
            { q: "Kanji 「新」 đọc là:", options: ["あたらしい", "ふるい", "おおきい", "ちいさい"], answer: 0, explain: "新しい = あたらしい (mới)." },
            { q: "Câu khen phòng người khác tự nhiên nhất:", options: ["いい へやですね。", "いい へやですか。", "いい へやです。", "いい へやを。"], answer: 0, explain: "ね cuối câu thể hiện sự đồng cảm/khen." },
            { q: "「おふろ」 là:", options: ["phòng tắm", "bếp", "phòng ngủ", "sân vườn"], answer: 0, explain: "おふろ = bồn tắm/phòng tắm." }
          ]
        }
      ]
    },

    /* ================= TOPIC 5 ================= */
    {
      num: 5,
      title: { jp: "せいかつ", vi: "Sinh hoạt hằng ngày", en: "Daily life" },
      culture: { title: "にほんじんの いちにち", vi: "Nhiều người Nhật đi làm bằng tàu điện và thường rời nhà từ sớm. Giờ làm việc phổ biến là 9 giờ đến 5–6 giờ. Lịch Nhật ghi thứ bằng kanji 月火水木金土日, bạn sẽ gặp hằng ngày ở nhà ga, cửa hàng." },
      lessons: [
        {
          num: 9,
          title: { jp: "なんじに おきますか", romaji: "Nan-ji ni okimasu ka", vi: "Bạn dậy lúc mấy giờ?" },
          cando: [
            "Hỏi và nói giờ.",
            "Nói mình dậy, ngủ, đi làm lúc mấy giờ.",
            "Kể về một ngày của mình."
          ],
          vocab: [
            { jp: "いま", kana: "いま", romaji: "ima", vi: "bây giờ", type: "n" },
            { jp: "なんじ", kana: "なんじ", romaji: "nan-ji", vi: "mấy giờ", type: "other" },
            { jp: "～じ", kana: "じ", romaji: "-ji", vi: "… giờ", type: "counter" },
            { jp: "～ふん／～ぷん", kana: "ふん", romaji: "-fun / -pun", vi: "… phút", type: "counter" },
            { jp: "はん", kana: "はん", romaji: "han", vi: "rưỡi (30 phút)", type: "n" },
            { jp: "ごぜん", kana: "ごぜん", romaji: "gozen", vi: "sáng (AM)", type: "n" },
            { jp: "ごご", kana: "ごご", romaji: "gogo", vi: "chiều (PM)", type: "n" },
            { jp: "あさ", kana: "あさ", romaji: "asa", vi: "buổi sáng", type: "n" },
            { jp: "ひる", kana: "ひる", romaji: "hiru", vi: "buổi trưa", type: "n" },
            { jp: "よる", kana: "よる", romaji: "yoru", vi: "buổi tối", type: "n" },
            { jp: "おきます", kana: "おきます", romaji: "okimasu", vi: "thức dậy", type: "v" },
            { jp: "ねます", kana: "ねます", romaji: "nemasu", vi: "đi ngủ", type: "v" },
            { jp: "いきます", kana: "いきます", romaji: "ikimasu", vi: "đi", type: "v" },
            { jp: "かえります", kana: "かえります", romaji: "kaerimasu", vi: "về (nhà)", type: "v" },
            { jp: "しごとを します", kana: "しごとを します", romaji: "shigoto o shimasu", vi: "làm việc", type: "v" },
            { jp: "べんきょうします", kana: "べんきょうします", romaji: "benkyoo shimasu", vi: "học", type: "v" },
            { jp: "シャワーを あびます", kana: "シャワーを あびます", romaji: "shawaa o abimasu", vi: "tắm vòi sen", type: "v" },
            { jp: "おふろに はいります", kana: "おふろに はいります", romaji: "ofuro ni hairimasu", vi: "tắm bồn", type: "v" },
            { jp: "テレビを みます", kana: "テレビを みます", romaji: "terebi o mimasu", vi: "xem ti vi", type: "v" },
            { jp: "はじまります", kana: "はじまります", romaji: "hajimarimasu", vi: "bắt đầu", type: "v" },
            { jp: "おわります", kana: "おわります", romaji: "owarimasu", vi: "kết thúc", type: "v" },
            { jp: "まいあさ", kana: "まいあさ", romaji: "maiasa", vi: "mỗi sáng", type: "adv" },
            { jp: "まいばん", kana: "まいばん", romaji: "maiban", vi: "mỗi tối", type: "adv" },
            { jp: "いちにち", kana: "いちにち", romaji: "ichinichi", vi: "một ngày", type: "n" },
            { jp: "それから", kana: "それから", romaji: "sorekara", vi: "sau đó", type: "other" },
            { jp: "たいてい", kana: "たいてい", romaji: "taitee", vi: "thường thì", type: "adv" },
            { jp: "はやい", kana: "はやい", romaji: "hayai", vi: "sớm; nhanh", type: "adj-i" },
            { jp: "おそい", kana: "おそい", romaji: "osoi", vi: "muộn; chậm", type: "adj-i" }
          ],
          grammar: [
            {
              pattern: "いま なんじですか。— ～じ（～ふん）です。",
              meaning: "Bây giờ mấy giờ? — … giờ (… phút).",
              explain: "Giờ: いちじ、にじ、さんじ、よじ(4)、ごじ、ろくじ、しちじ(7)、はちじ、くじ(9)、じゅうじ、じゅういちじ、じゅうにじ. Phút: いっぷん(1) にふん さんぷん よんぷん ごふん ろっぷん ななふん はっぷん きゅうふん じゅっぷん; 30 phút = はん. Thêm ごぜん/ごご để phân biệt sáng/chiều.",
              examples: [
                { jp: "いま なんじですか。— 9じです。", vi: "Bây giờ mấy giờ? — 9 giờ." },
                { jp: "ごご 3じはんです。", vi: "3 giờ rưỡi chiều." },
                { jp: "7じ15ふんです。", vi: "7 giờ 15 phút." }
              ]
            },
            {
              pattern: "N (giờ) に V ます",
              meaning: "Làm gì lúc mấy giờ",
              explain: "Thời điểm cụ thể (giờ, ngày, thứ) đi với trợ từ に. Những từ như まいあさ、きょう、あした không cần に.",
              examples: [
                { jp: "わたしは 7じに おきます。", vi: "Tôi dậy lúc 7 giờ." },
                { jp: "まいばん 11じに ねます。", vi: "Mỗi tối tôi ngủ lúc 11 giờ." },
                { jp: "なんじに かいしゃに いきますか。— 8じはんに いきます。", vi: "Bạn đi làm lúc mấy giờ? — 8 giờ rưỡi." }
              ]
            },
            {
              pattern: "V ます / V ません",
              meaning: "Thể lịch sự của động từ: khẳng định / phủ định",
              explain: "Động từ dạng ます dùng cho hiện tại (thói quen) và tương lai. Phủ định đổi ます → ません. Thứ tự câu: Chủ ngữ は + thời gian に + tân ngữ を + động từ.",
              examples: [
                { jp: "あさ シャワーを あびます。", vi: "Buổi sáng tôi tắm vòi sen." },
                { jp: "よる テレビを みません。", vi: "Buổi tối tôi không xem ti vi." }
              ]
            },
            {
              pattern: "それから",
              meaning: "Sau đó, rồi",
              explain: "Dùng để nối các hành động theo trình tự thời gian khi kể về một ngày.",
              examples: [
                { jp: "6じに おきます。それから、あさごはんを たべます。", vi: "Tôi dậy lúc 6 giờ. Sau đó ăn sáng." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "なんじに おきますか", vi: "Bạn dậy lúc mấy giờ?" },
            lines: [
              { s: "ホセ", jp: "カーラさんは まいあさ なんじに おきますか。", vi: "Chị Carla mỗi sáng dậy lúc mấy giờ?" },
              { s: "カーラ", jp: "6じに おきます。", vi: "Tôi dậy lúc 6 giờ." },
              { s: "ホセ", jp: "はやいですね！", vi: "Sớm thế!" },
              { s: "カーラ", jp: "ええ。それから、7じに あさごはんを たべます。8じに かいしゃに いきます。", vi: "Ừ. Sau đó tôi ăn sáng lúc 7 giờ. 8 giờ đi làm." },
              { s: "ホセ", jp: "しごとは なんじに おわりますか。", vi: "Công việc kết thúc lúc mấy giờ?" },
              { s: "カーラ", jp: "6じに おわります。7じに うちに かえります。", vi: "6 giờ kết thúc. 7 giờ tôi về nhà." },
              { s: "ホセ", jp: "よるは なにを しますか。", vi: "Buổi tối chị làm gì?" },
              { s: "カーラ", jp: "テレビを みます。11じに ねます。", vi: "Tôi xem ti vi. 11 giờ đi ngủ." }
            ]
          },
          reading: {
            title: { jp: "わたしの いちにち", vi: "Một ngày của tôi" },
            jp: "わたしは まいあさ 6じはんに おきます。\nシャワーを あびます。それから、あさごはんを たべます。\n8じに がっこうに いきます。\n9じから 3じまで べんきょうします。\n4じに うちに かえります。\nよる、テレビを みます。にほんごを べんきょうします。\n11じに ねます。",
            vi: "Mỗi sáng tôi dậy lúc 6 giờ rưỡi.\nTôi tắm vòi sen. Sau đó ăn sáng.\n8 giờ tôi đến trường.\nTôi học từ 9 giờ đến 3 giờ.\n4 giờ tôi về nhà.\nBuổi tối tôi xem ti vi. Tôi học tiếng Nhật.\n11 giờ tôi đi ngủ."
          },
          kanji: [
            { k: "時", on: "ジ", kun: "とき", vi: "giờ, thời gian", ex: "3時（さんじ）: 3 giờ" },
            { k: "分", on: "フン・プン", kun: "わ-ける", vi: "phút; chia", ex: "5分（ごふん）: 5 phút" },
            { k: "半", on: "ハン", kun: "なか-ば", vi: "nửa, rưỡi", ex: "3時半（さんじはん）: 3 giờ rưỡi" }
          ],
          quiz: [
            { q: "「4 giờ」 đọc là:", options: ["よじ", "しじ", "よんじ", "よっつじ"], answer: 0, explain: "4 giờ đọc là よじ (không phải しじ/よんじ)." },
            { q: "Điền trợ từ: 7じ（　）おきます。", options: ["に", "で", "を", "は"], answer: 0, explain: "Thời điểm cụ thể + に." },
            { q: "「9 giờ」 đọc là:", options: ["くじ", "きゅうじ", "ここのじ", "くうじ"], answer: 0, explain: "9 giờ = くじ." },
            { q: "「3時半」 nghĩa là:", options: ["3 giờ rưỡi", "3 giờ 15", "3 giờ 45", "3 giờ 3 phút"], answer: 0, explain: "半 (はん) = rưỡi." },
            { q: "Phủ định của 「みます」:", options: ["みません", "みないです", "みますん", "みないます"], answer: 0, explain: "ます → ません." },
            { q: "「かえります」 nghĩa là:", options: ["về nhà", "đi", "thức dậy", "đi ngủ"], answer: 0, explain: "かえります = về (nhà)." }
          ]
        },
        {
          num: 10,
          title: { jp: "いつが いいですか", romaji: "Itsu ga ii desu ka", vi: "Khi nào thì tiện?" },
          cando: [
            "Nói giờ làm việc/học từ mấy giờ đến mấy giờ, mấy tiếng.",
            "Nói các thứ trong tuần và lịch của mình.",
            "Hẹn ngày thuận tiện với người khác."
          ],
          vocab: [
            { jp: "カレンダー", kana: "カレンダー", romaji: "karendaa", vi: "lịch", type: "n" },
            { jp: "げつようび", kana: "げつようび", romaji: "getsuyoobi", vi: "thứ Hai", type: "n" },
            { jp: "かようび", kana: "かようび", romaji: "kayoobi", vi: "thứ Ba", type: "n" },
            { jp: "すいようび", kana: "すいようび", romaji: "suiyoobi", vi: "thứ Tư", type: "n" },
            { jp: "もくようび", kana: "もくようび", romaji: "mokuyoobi", vi: "thứ Năm", type: "n" },
            { jp: "きんようび", kana: "きんようび", romaji: "kin'yoobi", vi: "thứ Sáu", type: "n" },
            { jp: "どようび", kana: "どようび", romaji: "doyoobi", vi: "thứ Bảy", type: "n" },
            { jp: "にちようび", kana: "にちようび", romaji: "nichiyoobi", vi: "Chủ nhật", type: "n" },
            { jp: "なんようび", kana: "なんようび", romaji: "nan'yoobi", vi: "thứ mấy", type: "other" },
            { jp: "しゅうまつ", kana: "しゅうまつ", romaji: "shuumatsu", vi: "cuối tuần", type: "n" },
            { jp: "きょう", kana: "きょう", romaji: "kyoo", vi: "hôm nay", type: "n" },
            { jp: "あした", kana: "あした", romaji: "ashita", vi: "ngày mai", type: "n" },
            { jp: "あさって", kana: "あさって", romaji: "asatte", vi: "ngày kia", type: "n" },
            { jp: "こんしゅう", kana: "こんしゅう", romaji: "konshuu", vi: "tuần này", type: "n" },
            { jp: "らいしゅう", kana: "らいしゅう", romaji: "raishuu", vi: "tuần sau", type: "n" },
            { jp: "よてい", kana: "よてい", romaji: "yotee", vi: "lịch trình, dự định", type: "n" },
            { jp: "かいしゃ", kana: "かいしゃ", romaji: "kaisha", vi: "công ty", type: "n" },
            { jp: "ジム", kana: "ジム", romaji: "jimu", vi: "phòng gym", type: "n" },
            { jp: "えいが", kana: "えいが", romaji: "eega", vi: "phim", type: "n" },
            { jp: "テニス", kana: "テニス", romaji: "tenisu", vi: "quần vợt", type: "n" },
            { jp: "さんぽ", kana: "さんぽ", romaji: "sanpo", vi: "đi dạo", type: "n" },
            { jp: "りょうり", kana: "りょうり", romaji: "ryoori", vi: "nấu ăn", type: "n" },
            { jp: "ともだちに あいます", kana: "ともだちに あいます", romaji: "tomodachi ni aimasu", vi: "gặp bạn", type: "v" },
            { jp: "やすみ", kana: "やすみ", romaji: "yasumi", vi: "ngày nghỉ", type: "n" },
            { jp: "～じかん", kana: "じかん", romaji: "-jikan", vi: "… tiếng (thời lượng)", type: "counter" },
            { jp: "ひま", kana: "ひま", romaji: "hima", vi: "rảnh", type: "adj-na" },
            { jp: "いそがしい", kana: "いそがしい", romaji: "isogashii", vi: "bận", type: "adj-i" },
            { jp: "いつ", kana: "いつ", romaji: "itsu", vi: "khi nào", type: "other" },
            { jp: "～から ～まで", kana: "から まで", romaji: "kara / made", vi: "từ … đến …", type: "other" }
          ],
          grammar: [
            {
              pattern: "N1 から N2 まで",
              meaning: "Từ N1 đến N2",
              explain: "Dùng với thời gian (giờ, thứ, ngày) và cả địa điểm. Có thể dùng riêng から hoặc まで.",
              examples: [
                { jp: "かいしゃは 9じから 5じまでです。", vi: "Công ty làm việc từ 9 giờ đến 5 giờ." },
                { jp: "げつようびから きんようびまで しごとを します。", vi: "Tôi làm việc từ thứ Hai đến thứ Sáu." }
              ]
            },
            {
              pattern: "～じかん (thời lượng)",
              meaning: "… tiếng đồng hồ",
              explain: "Phân biệt ～じ (mốc giờ, có に) và ～じかん (thời lượng, không có に): 7じに おきます (dậy lúc 7 giờ) / 7じかん ねます (ngủ 7 tiếng).",
              examples: [
                { jp: "7じかん しごとを します。", vi: "Tôi làm việc 7 tiếng." },
                { jp: "まいにち 1じかん にほんごを べんきょうします。", vi: "Mỗi ngày tôi học tiếng Nhật 1 tiếng." }
              ]
            },
            {
              pattern: "いつが いいですか。— N が いいです。",
              meaning: "Khi nào thì tiện? — N thì tiện.",
              explain: "Dùng để hỏi và đề xuất thời gian hẹn. いい = tốt/ổn. Thứ/ngày + が いいです.",
              examples: [
                { jp: "いつが いいですか。— きんようびが いいです。", vi: "Khi nào thì tiện? — Thứ Sáu thì tiện." },
                { jp: "なんじが いいですか。— 3じが いいです。", vi: "Mấy giờ thì tiện? — 3 giờ." }
              ]
            },
            {
              pattern: "Thứ trong tuần + に",
              meaning: "Vào thứ…",
              explain: "Thứ trong tuần là thời điểm cụ thể nên đi với に: どようびに テニスを します. Các từ きょう、あした、しゅうまつ、まいしゅう không cần に.",
              examples: [
                { jp: "すいようびに ジムに いきます。", vi: "Thứ Tư tôi đi tập gym." },
                { jp: "しゅうまつ ともだちに あいます。", vi: "Cuối tuần tôi gặp bạn." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "いつが いいですか", vi: "Khi nào thì tiện?" },
            lines: [
              { s: "たなか", jp: "カーラさん、らいしゅう いっしょに えいがを みませんか。", vi: "Chị Carla, tuần sau cùng đi xem phim không?" },
              { s: "カーラ", jp: "いいですね。いつが いいですか。", vi: "Hay đấy. Khi nào thì tiện?" },
              { s: "たなか", jp: "もくようびは どうですか。", vi: "Thứ Năm thì sao?" },
              { s: "カーラ", jp: "もくようびは ちょっと…。しごとが 8じまでです。", vi: "Thứ Năm thì hơi khó… Tôi làm việc đến 8 giờ." },
              { s: "たなか", jp: "そうですか。じゃあ、きんようびは？", vi: "Vậy à. Thế thứ Sáu thì sao?" },
              { s: "カーラ", jp: "きんようびは ひまです。きんようびが いいです。", vi: "Thứ Sáu tôi rảnh. Thứ Sáu thì tiện." },
              { s: "たなか", jp: "なんじが いいですか。", vi: "Mấy giờ thì tiện?" },
              { s: "カーラ", jp: "7じが いいです。", vi: "7 giờ nhé." },
              { s: "たなか", jp: "わかりました。じゃあ、きんようびの 7じに。", vi: "Được rồi. Vậy 7 giờ thứ Sáu nhé." }
            ]
          },
          reading: {
            title: { jp: "らいしゅうの よてい", vi: "Lịch tuần sau" },
            jp: "らいしゅうの よていです。\nげつようびから きんようびまで しごとです。9じから 6じまでです。\nかようびの よる、ジムに いきます。\nすいようびは いそがしいです。しごとは 9じまでです。\nきんようびの よる、ともだちと えいがを みます。\nどようびは ひまです。にちようびは かぞくと さんぽを します。",
            vi: "Đây là lịch tuần sau của tôi.\nTừ thứ Hai đến thứ Sáu đi làm. Từ 9 giờ đến 6 giờ.\nTối thứ Ba tôi đi tập gym.\nThứ Tư bận. Làm việc đến 9 giờ.\nTối thứ Sáu tôi xem phim với bạn.\nThứ Bảy rảnh. Chủ nhật đi dạo với gia đình."
          },
          kanji: [
            { k: "月", on: "ゲツ・ガツ", kun: "つき", vi: "mặt trăng; tháng", ex: "月曜日（げつようび）: thứ Hai" },
            { k: "火", on: "カ", kun: "ひ", vi: "lửa", ex: "火曜日（かようび）: thứ Ba" },
            { k: "水", on: "スイ", kun: "みず", vi: "nước", ex: "水曜日（すいようび）: thứ Tư" },
            { k: "木", on: "モク", kun: "き", vi: "cây, gỗ", ex: "木曜日（もくようび）: thứ Năm" },
            { k: "金", on: "キン", kun: "かね", vi: "vàng; tiền", ex: "金曜日（きんようび）: thứ Sáu" },
            { k: "土", on: "ド", kun: "つち", vi: "đất", ex: "土曜日（どようび）: thứ Bảy" },
            { k: "日", on: "ニチ", kun: "ひ", vi: "mặt trời; ngày", ex: "日曜日（にちようび）: Chủ nhật" }
          ],
          quiz: [
            { q: "「Từ 9 giờ đến 5 giờ」:", options: ["9じから 5じまで", "9じまで 5じから", "9じに 5じに", "9じと 5じ"], answer: 0, explain: "N1 から N2 まで." },
            { q: "「thứ Sáu」 là:", options: ["きんようび", "もくようび", "どようび", "かようび"], answer: 0, explain: "金曜日 = きんようび." },
            { q: "「Tôi làm việc 7 tiếng」:", options: ["7じかん しごとを します。", "7じに しごとを します。", "7じかんに しごとを します。", "7じまで しごとを します。"], answer: 0, explain: "Thời lượng ～じかん không dùng に." },
            { q: "Hỏi 「Khi nào thì tiện?」:", options: ["いつが いいですか。", "いつを いいですか。", "いつは いいですか。", "いつに いいですか。"], answer: 0, explain: "いつが いいですか là mẫu cố định." },
            { q: "Kanji 「木」 là thứ mấy?", options: ["thứ Năm", "thứ Tư", "thứ Ba", "thứ Hai"], answer: 0, explain: "木曜日 = thứ Năm." },
            { q: "「ひま」 nghĩa là:", options: ["rảnh", "bận", "mệt", "vui"], answer: 0, explain: "ひま = rảnh; いそがしい = bận." }
          ]
        }
      ]
    }
  ]
});
