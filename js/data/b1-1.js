/* Marugoto Trung cấp 1 (B1) — Topic 1-5 */
MARUGOTO.addLevel({
  id: "b1-1",
  order: 5,
  code: "B1",
  name: "Trung cấp 1",
  nameJp: "中級1",
  nameEn: "Intermediate 1",
  color: "#1f6f9f",
  description: "Cấp trung cấp 1: nghe hiểu và nói được những đoạn hội thoại có mạch lạc về đời sống, sở thích, du lịch; đọc hiểu blog, SNS, công thức nấu ăn, đánh giá; viết email và bài đăng đơn giản. Học kính ngữ, khiêm nhường ngữ, thể sai khiến, bị động sai khiến.",
  topics: [
    /* ===================== TOPIC 1 ===================== */
    {
      num: 1,
      title: { jp: "はじめての人と", vi: "Gặp gỡ lần đầu", en: "Meeting people for the first time" },
      culture: { title: "はじめての人に話しかける・お願いをする", vi: "Khi bắt chuyện với người lạ, người Nhật thường mở đầu bằng 「あのう、失礼ですが…」 hoặc 「すみません」 để giảm bớt sự đường đột. Khi nhờ vả, họ dùng kính ngữ (尊敬語) với người có địa vị cao hơn hoặc chưa thân, ví dụ 「お名前をお聞きしてもよろしいですか」. Tự giới thiệu ở Nhật thường gồm tên, nơi ở, công việc, sở thích và một lời chào kết như 「どうぞよろしくお願いします」." },
      lessons: [
        {
          num: 1,
          title: { jp: "はじめての人と", romaji: "Hajimete no hito to", vi: "Gặp gỡ lần đầu" },
          cando: [
            "Nghe một bài tự giới thiệu mạch lạc và nắm được thông tin quan trọng: hồ sơ, sở thích, mong muốn.",
            "Bắt chuyện với người chưa quen, hỏi về họ và nói chi tiết về bản thân bằng kính ngữ phù hợp.",
            "Tự giới thiệu mạch lạc, có hồ sơ cá nhân, hy vọng và nguyện vọng.",
            "Đọc phần tự giới thiệu trên mạng xã hội và hiểu đại khái người đó là người thế nào.",
            "Viết tự giới thiệu trên mạng xã hội gồm sở thích, hy vọng, nguyện vọng."
          ],
          parts: [
            { num: 1, title: { jp: "みなさん、こんにちは", vi: "Chào mọi người" }, cando: "Nghe bài tự giới thiệu mạch lạc và hiểu các điểm quan trọng (hồ sơ, điều quan tâm, hy vọng). Chiến lược: hỏi lại từ không hiểu." },
            { num: 2, title: { jp: "あのう、失礼ですが…", vi: "Xin lỗi, cho hỏi…" }, cando: "Bắt chuyện với người chưa quen, hỏi về người đó và kể chi tiết về mình. Chiến lược: cách bắt chuyện và nhờ vả." },
            { num: 3, title: { jp: "はじめまして、マイと申します", vi: "Rất hân hạnh, tôi tên là Mai" }, cando: "Tự giới thiệu mạch lạc, có hồ sơ, hy vọng và nguyện vọng." },
            { num: 4, title: { jp: "気軽にフォローしてください", vi: "Cứ thoải mái theo dõi tôi nhé" }, cando: "Đọc tự giới thiệu trên SNS và hiểu đại khái người đó là ai. Chiến lược: đoán nghĩa từ viết bằng kanji." },
            { num: 5, title: { jp: "プロフィールを書こう", vi: "Viết hồ sơ cá nhân" }, cando: "Viết tự giới thiệu trên SNS gồm điều quan tâm, hy vọng, nguyện vọng." }
          ],
          vocab: [
            { jp: "自己紹介", kana: "じこしょうかい", romaji: "jikoshookai", vi: "tự giới thiệu", type: "n" },
            { jp: "プロフィール", kana: "プロフィール", romaji: "purofiiru", vi: "hồ sơ cá nhân", type: "n" },
            { jp: "主婦", kana: "しゅふ", romaji: "shufu", vi: "nội trợ", type: "n" },
            { jp: "在住", kana: "ざいじゅう", romaji: "zaijuu", vi: "đang cư trú (tại)", type: "n" },
            { jp: "～歳", kana: "～さい", romaji: "-sai", vi: "… tuổi", type: "counter" },
            { jp: "独身", kana: "どくしん", romaji: "dokushin", vi: "độc thân", type: "n" },
            { jp: "教師", kana: "きょうし", romaji: "kyooshi", vi: "giáo viên", type: "n" },
            { jp: "専門", kana: "せんもん", romaji: "senmon", vi: "chuyên môn", type: "n" },
            { jp: "出身", kana: "しゅっしん", romaji: "shusshin", vi: "xuất thân, quê quán", type: "n" },
            { jp: "情報交換", kana: "じょうほうこうかん", romaji: "joohoo-kookan", vi: "trao đổi thông tin", type: "n" },
            { jp: "食堂", kana: "しょくどう", romaji: "shokudoo", vi: "nhà ăn, quán ăn bình dân", type: "n" },
            { jp: "音声", kana: "おんせい", romaji: "onsee", vi: "âm thanh, giọng nói", type: "n" },
            { jp: "希望", kana: "きぼう", romaji: "kiboo", vi: "hy vọng, nguyện vọng", type: "n" },
            { jp: "抱負", kana: "ほうふ", romaji: "hoofu", vi: "hoài bão, dự định", type: "n" },
            { jp: "興味", kana: "きょうみ", romaji: "kyoomi", vi: "sự quan tâm, hứng thú", type: "n" },
            { jp: "趣味", kana: "しゅみ", romaji: "shumi", vi: "sở thích", type: "n" },
            { jp: "海外", kana: "かいがい", romaji: "kaigai", vi: "nước ngoài, hải ngoại", type: "n" },
            { jp: "生活", kana: "せいかつ", romaji: "seekatsu", vi: "cuộc sống, sinh hoạt", type: "n" },
            { jp: "職業", kana: "しょくぎょう", romaji: "shokugyoo", vi: "nghề nghiệp", type: "n" },
            { jp: "勤める", kana: "つとめる", romaji: "tsutomeru", vi: "làm việc (cho công ty)", type: "v" },
            { jp: "携帯", kana: "けいたい", romaji: "keetai", vi: "điện thoại di động", type: "n" },
            { jp: "通う", kana: "かよう", romaji: "kayou", vi: "đi (học, làm) đều đặn", type: "v" },
            { jp: "知り合う", kana: "しりあう", romaji: "shiriau", vi: "quen biết nhau", type: "v" },
            { jp: "フォローする", kana: "フォローする", romaji: "foroo suru", vi: "theo dõi (trên SNS)", type: "v" },
            { jp: "気軽に", kana: "きがるに", romaji: "kigaru ni", vi: "một cách thoải mái, không ngại", type: "adv" },
            { jp: "いらっしゃる", kana: "いらっしゃる", romaji: "irassharu", vi: "đi/đến/ở (kính ngữ của 行く・来る・いる)", type: "v" },
            { jp: "おっしゃる", kana: "おっしゃる", romaji: "ossharu", vi: "nói (kính ngữ của 言う)", type: "v" },
            { jp: "召し上がる", kana: "めしあがる", romaji: "meshiagaru", vi: "ăn, uống (kính ngữ)", type: "v" },
            { jp: "ご覧になる", kana: "ごらんになる", romaji: "goran ni naru", vi: "xem (kính ngữ của 見る)", type: "v" },
            { jp: "なさる", kana: "なさる", romaji: "nasaru", vi: "làm (kính ngữ của する)", type: "v" },
            { jp: "ご存じ", kana: "ごぞんじ", romaji: "gozonji", vi: "biết (kính ngữ của 知っている)", type: "expr" },
            { jp: "失礼ですが", kana: "しつれいですが", romaji: "shitsuree desu ga", vi: "xin lỗi, cho hỏi…", type: "expr" },
            { jp: "申す", kana: "もうす", romaji: "moosu", vi: "nói, tên là (khiêm nhường của 言う)", type: "v" },
            { jp: "さっき", kana: "さっき", romaji: "sakki", vi: "vừa nãy", type: "adv" },
            { jp: "ところで", kana: "ところで", romaji: "tokorode", vi: "nhân tiện, à này", type: "expr" },
            { jp: "まとまり", kana: "まとまり", romaji: "matomari", vi: "sự mạch lạc, thống nhất", type: "n" }
          ],
          grammar: [
            {
              pattern: "尊敬語1：特別な形の動詞 (いらっしゃる・おっしゃる・召し上がる・ご覧になる・なさる・ご存じです)",
              meaning: "Kính ngữ dạng động từ đặc biệt",
              explain: "Kính ngữ (尊敬語) dùng để nâng cao hành động của người nghe hoặc người được nói đến (cấp trên, khách, người lớn tuổi, người mới gặp). Một số động từ có dạng kính ngữ riêng: 行く・来る・いる → いらっしゃる, 言う → おっしゃる, 食べる・飲む → 召し上がる, 見る → ご覧になる, する → なさる, 知っている → ご存じです, くれる → くださる. Chú ý: いらっしゃる, おっしゃる, なさる, くださる chia thể ます bất quy tắc: いらっしゃいます, おっしゃいます.",
              examples: [
                { jp: "このヨガクラスに、よくいらっしゃっていますね。", vi: "Anh/chị hay đến lớp yoga này nhỉ." },
                { jp: "田中先生は何とおっしゃいましたか。", vi: "Thầy Tanaka đã nói gì ạ?" },
                { jp: "この映画、もうご覧になりましたか。", vi: "Ngài đã xem bộ phim này chưa ạ?" }
              ]
            },
            {
              pattern: "尊敬語2：お＋V(ます形)＋になります",
              meaning: "Kính ngữ dạng お～になる",
              explain: "Với các động từ không có dạng kính ngữ đặc biệt, ta dùng お + thể ます (bỏ ます) + になります để tạo kính ngữ. Ví dụ: 使う → お使いになる, 帰る → お帰りになる, 読む → お読みになる. Động từ gốc Hán (する) dùng ご + N + になる: ご利用になる. Không dùng với động từ 1 âm tiết như 見る, 寝る (dùng ご覧になる, お休みになる thay thế).",
              examples: [
                { jp: "さっき携帯で日本語をお話しになっていたので、声をかけました。", vi: "Lúc nãy thấy anh nói tiếng Nhật qua điện thoại nên tôi mới bắt chuyện." },
                { jp: "部長は何時にお帰りになりますか。", vi: "Trưởng phòng mấy giờ về ạ?" },
                { jp: "この本はもうお読みになりましたか。", vi: "Ngài đã đọc cuốn sách này chưa ạ?" }
              ]
            },
            {
              pattern: "V(ます形)＋はじめる",
              meaning: "Bắt đầu làm gì",
              explain: "Gắn はじめる vào thể ます (bỏ ます) của động từ để diễn tả hành động bắt đầu. 習う → 習いはじめる, 食べる → 食べはじめる. Trái nghĩa là ～おわる (làm xong). Khác với ～だす (bắt đầu đột ngột), ～はじめる trung tính và dùng được cho hành động có chủ ý.",
              examples: [
                { jp: "3年前からまた習いはじめました。", vi: "Từ 3 năm trước tôi lại bắt đầu học." },
                { jp: "去年から日本語を勉強しはじめました。", vi: "Tôi bắt đầu học tiếng Nhật từ năm ngoái." },
                { jp: "雨が降りはじめたので、急いで帰りました。", vi: "Trời bắt đầu mưa nên tôi vội về." }
              ]
            },
            {
              pattern: "名詞で終わる言い方",
              meaning: "Kết thúc câu bằng danh từ (văn viết SNS, hồ sơ)",
              explain: "Trong hồ sơ cá nhân, SNS, ghi chú, người Nhật thường lược bỏ です/だ và kết thúc câu bằng danh từ hoặc cụm danh từ để câu ngắn gọn: 「海外生活4年目の主婦。」「趣味は読書と旅行。」. Đây là văn phong viết, không dùng khi nói chuyện lịch sự.",
              examples: [
                { jp: "海外生活4年目の主婦。", vi: "Nội trợ, năm thứ 4 sống ở nước ngoài." },
                { jp: "東京在住、35歳、独身。趣味はカメラ。", vi: "Sống tại Tokyo, 35 tuổi, độc thân. Sở thích là máy ảnh." },
                { jp: "専門は日本の歴史。", vi: "Chuyên môn là lịch sử Nhật Bản." }
              ]
            },
            {
              pattern: "～ばと思っている",
              meaning: "Mong rằng…, hy vọng có thể…",
              explain: "Thể điều kiện ば + と思っている diễn tả mong muốn, nguyện vọng một cách khiêm tốn, mềm mại. Thường thấy trong tự giới thiệu, thư từ. Dạng đầy đủ là 「～ばいいと思っている」 nhưng いい thường bị lược. Ví dụ: 情報交換できればと思っています = mong rằng có thể trao đổi thông tin.",
              examples: [
                { jp: "いろいろ情報交換できればと思っています。", vi: "Tôi mong có thể trao đổi nhiều thông tin với mọi người." },
                { jp: "日本の文化について、もっと知ることができればと思っています。", vi: "Tôi hy vọng có thể hiểu thêm về văn hoá Nhật Bản." },
                { jp: "みなさんと仲良くなれればと思います。", vi: "Tôi mong được thân thiết với mọi người." }
              ]
            },
            {
              pattern: "～といいな",
              meaning: "Ước gì…, mong là…",
              explain: "Thể từ điển/thể khả năng + といいな diễn tả ước muốn thân mật, tự nhủ. な là trợ từ cuối câu thể hiện cảm xúc. Dạng lịch sự hơn: ～といいですね (nói với người khác), ～といいんですが (khiêm tốn). Trong SNS, blog thường dùng ～といいな.",
              examples: [
                { jp: "ここではいろいろな人と知り合えるといいな。", vi: "Mong là ở đây mình quen được nhiều người." },
                { jp: "来年、日本に行けるといいな。", vi: "Ước gì năm sau được đi Nhật." },
                { jp: "明日、いい天気だといいですね。", vi: "Mong mai trời đẹp nhỉ." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "あのう、失礼ですが…", vi: "Xin lỗi, cho hỏi…" },
            lines: [
              { s: "マイ", jp: "あのう、失礼ですが、日本の方ですか。", vi: "Xin lỗi, cho hỏi, anh là người Nhật phải không ạ?" },
              { s: "山田", jp: "ええ、そうですが…。", vi: "Vâng, đúng rồi…" },
              { s: "マイ", jp: "さっき携帯で日本語をお話しになっていたので。私、ベトナムから来たマイと申します。", vi: "Lúc nãy thấy anh nói tiếng Nhật qua điện thoại. Tôi là Mai, đến từ Việt Nam." },
              { s: "山田", jp: "ああ、山田です。日本語、お上手ですね。", vi: "À, tôi là Yamada. Tiếng Nhật của chị giỏi quá." },
              { s: "マイ", jp: "いえいえ、まだまだです。山田さんは、このヨガクラスによくいらっしゃるんですか。", vi: "Không đâu, còn kém lắm. Anh Yamada hay đến lớp yoga này ạ?" },
              { s: "山田", jp: "ええ、3年前からまた通いはじめました。マイさんはお仕事は何をなさっているんですか。", vi: "Vâng, tôi đi lại từ 3 năm trước. Chị Mai làm công việc gì vậy?" },
              { s: "マイ", jp: "日本語の教師をしています。専門は日本の文化です。", vi: "Tôi là giáo viên tiếng Nhật. Chuyên môn là văn hoá Nhật Bản." },
              { s: "山田", jp: "へえ、すごいですね。こちらにはいつからいらっしゃるんですか。", vi: "Ồ, giỏi quá. Chị ở đây từ khi nào vậy?" },
              { s: "マイ", jp: "去年の4月からです。まだ友だちが少ないので、いろいろ教えていただけるとうれしいです。", vi: "Từ tháng 4 năm ngoái. Tôi còn ít bạn nên được anh chỉ cho nhiều điều thì vui lắm." },
              { s: "山田", jp: "ええ、もちろん。ところで、連絡先を教えていただいてもいいですか。", vi: "Vâng, tất nhiên rồi. Nhân tiện, chị cho tôi xin thông tin liên lạc được không?" },
              { s: "マイ", jp: "はい、これが私のアカウントです。気軽にフォローしてください。", vi: "Vâng, đây là tài khoản của tôi. Anh cứ thoải mái theo dõi nhé." }
            ]
          },
          reading: {
            title: { jp: "気軽にフォローしてください", vi: "Cứ thoải mái theo dõi nhé" },
            jp: "【プロフィール】\nハノイ出身、東京在住、海外生活4年目の主婦。32歳。\n夫の仕事で日本に来ました。子どもは2人、小学生と幼稚園児です。\nベトナムでは英語の教師をしていました。専門は英語教育です。\n今は、週に2回、近くの大学で日本語を勉強しています。\n趣味は料理と写真。特に日本の家庭料理に興味があります。\n最近、和食を作りはじめました。みそ汁と肉じゃがは、だいぶ上手になったと思います。\n日本の生活について、いろいろ情報交換できればと思っています。\n同じように海外で子育てをしている方、ぜひ話しましょう。\nここでたくさんの人と知り合えるといいな。\n気軽にフォローしてください！",
            vi: "【Hồ sơ】\nQuê Hà Nội, sống tại Tokyo, nội trợ năm thứ 4 ở nước ngoài. 32 tuổi.\nTôi đến Nhật theo công việc của chồng. Có 2 con, một bé tiểu học và một bé mẫu giáo.\nỞ Việt Nam tôi là giáo viên tiếng Anh. Chuyên môn là giáo dục tiếng Anh.\nHiện tại, mỗi tuần 2 buổi tôi học tiếng Nhật ở trường đại học gần nhà.\nSở thích là nấu ăn và chụp ảnh. Đặc biệt quan tâm đến món ăn gia đình Nhật Bản.\nGần đây tôi bắt đầu nấu món Nhật. Tôi nghĩ súp miso và nikujaga đã khá lên nhiều rồi.\nTôi mong có thể trao đổi nhiều thông tin về cuộc sống ở Nhật.\nNhững ai cũng đang nuôi con ở nước ngoài, hãy trò chuyện với tôi nhé.\nMong là ở đây mình quen được thật nhiều người.\nCứ thoải mái theo dõi tôi nhé!"
          },
          kanji: [
            { k: "主", on: "シュ", kun: "ぬし、おも", vi: "chủ, chính", ex: "主婦（しゅふ）: nội trợ" },
            { k: "婦", on: "フ", kun: "", vi: "phụ nữ", ex: "主婦（しゅふ）: nội trợ" },
            { k: "在", on: "ザイ", kun: "あ(る)", vi: "tại, ở", ex: "在住（ざいじゅう）: cư trú tại" },
            { k: "歳", on: "サイ", kun: "とし", vi: "tuổi", ex: "35歳（さんじゅうごさい）: 35 tuổi" },
            { k: "独", on: "ドク", kun: "ひと(り)", vi: "độc, một mình", ex: "独身（どくしん）: độc thân" },
            { k: "教", on: "キョウ", kun: "おし(える)", vi: "dạy", ex: "教師（きょうし）: giáo viên" },
            { k: "師", on: "シ", kun: "", vi: "thầy, sư", ex: "教師（きょうし）: giáo viên" },
            { k: "専", on: "セン", kun: "もっぱ(ら)", vi: "chuyên", ex: "専門（せんもん）: chuyên môn" },
            { k: "門", on: "モン", kun: "かど", vi: "cổng, môn", ex: "専門（せんもん）: chuyên môn" },
            { k: "身", on: "シン", kun: "み", vi: "thân, mình", ex: "出身（しゅっしん）: xuất thân" },
            { k: "情", on: "ジョウ", kun: "なさ(け)", vi: "tình, thông tin", ex: "情報（じょうほう）: thông tin" },
            { k: "報", on: "ホウ", kun: "むく(いる)", vi: "báo", ex: "情報交換（じょうほうこうかん）: trao đổi thông tin" }
          ],
          quiz: [
            { q: "Dạng kính ngữ (尊敬語) của 「食べる」 là gì?", options: ["召し上がる", "いただく", "伺う", "申し上げる"], answer: 0, explain: "召し上がる là kính ngữ của 食べる・飲む. いただく là khiêm nhường ngữ." },
            { q: "Chọn câu đúng: 「部長は何時に（　　）か。」", options: ["お帰りになります", "お帰りします", "帰らせます", "帰っていただきます"], answer: 0, explain: "お＋V(ます形)＋になります là kính ngữ dùng cho hành động của cấp trên." },
            { q: "「3年前からまた習い（　　）ました。」 Điền từ thích hợp:", options: ["はじめ", "おわり", "つづけ", "だし"], answer: 0, explain: "V(ます形)＋はじめる = bắt đầu làm gì. 習いはじめました = bắt đầu học." },
            { q: "「情報交換できればと思っています」 có nghĩa gần nhất là:", options: ["Mong là có thể trao đổi thông tin", "Chắc chắn sẽ trao đổi thông tin", "Không muốn trao đổi thông tin", "Đã trao đổi thông tin rồi"], answer: 0, explain: "～ばと思っている diễn tả nguyện vọng một cách khiêm tốn." },
            { q: "「在住」 đọc là gì?", options: ["ざいじゅう", "ざいすみ", "あるじゅう", "ざいじゅ"], answer: 0, explain: "在住（ざいじゅう）= đang cư trú tại." },
            { q: "Câu nào dùng để bắt chuyện lịch sự với người lạ?", options: ["あのう、失礼ですが…", "ねえ、ちょっと！", "おい、お前", "なんだよ"], answer: 0, explain: "「あのう、失礼ですが…」 là cách mở đầu lịch sự, giảm sự đường đột." },
            { q: "Kính ngữ của 「言う」 là:", options: ["おっしゃる", "申す", "伺う", "存じる"], answer: 0, explain: "おっしゃる là kính ngữ; 申す là khiêm nhường ngữ của 言う." },
            { q: "「たくさんの人と知り合える（　　）な。」 Điền:", options: ["といい", "といく", "とある", "とする"], answer: 0, explain: "～といいな = ước gì, mong là… (thân mật)." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 2 ===================== */
    {
      num: 2,
      title: { jp: "おすすめの料理", vi: "Món ăn tôi gợi ý", en: "Food I recommend" },
      culture: { title: "聞き返す・思い出せない単語を質問する", vi: "Khi không nghe rõ hoặc không hiểu một từ, người Nhật thường lặp lại từ đó với ngữ điệu lên giọng 「うーん、ないみたいですね…」「お好み焼き粉？」 để hỏi lại một cách tự nhiên. Khi quên từ, có thể miêu tả 「あの、白くて、丸いやつ、何でしたっけ」. Mời ai dùng thử món ăn thì dùng kính ngữ 「ぜひ、めしあがってみてください」." },
      lessons: [
        {
          num: 2,
          title: { jp: "おすすめの料理", romaji: "Osusume no ryoori", vi: "Món ăn tôi gợi ý" },
          cando: [
            "Nghe giới thiệu về một nhà hàng và nắm được thông tin quan trọng như món ăn ra sao, giá bao nhiêu.",
            "Vừa đi mua sắm vừa bàn bạc mua nguyên liệu gì, ở đâu, dùng thế nào.",
            "Giải thích dễ hiểu đặc trưng và cách làm một món ăn của nước mình.",
            "Đọc công thức nấu ăn và hiểu nguyên liệu, cách làm, điểm cần chú ý.",
            "Viết ghi chú hướng dẫn bạn cách làm một món ăn."
          ],
          parts: [
            { num: 1, title: { jp: "ここは、とくに魚がうまい", vi: "Ở đây cá đặc biệt ngon" }, cando: "Nghe giới thiệu nhà hàng, hiểu vị, giá cả. Chiến lược: lặp lại từ để hỏi lại nghĩa." },
            { num: 2, title: { jp: "お好み焼き粉は…", vi: "Bột okonomiyaki thì…" }, cando: "Vừa mua sắm vừa bàn về nguyên liệu: mua gì, ở đâu, dùng thế nào. Chiến lược: hỏi về từ không nhớ ra." },
            { num: 3, title: { jp: "ぜひ、めしあがってみてください", vi: "Nhất định hãy thử món này" }, cando: "Giải thích dễ hiểu đặc trưng và cách làm món ăn nước mình." },
            { num: 4, title: { jp: "じゃがいもを入れるのがポイント！", vi: "Bí quyết là cho khoai tây vào!" }, cando: "Đọc công thức, hiểu nguyên liệu, cách làm, điểm chú ý. Chiến lược: đoán nghĩa cả đoạn từ từ đã biết." },
            { num: 5, title: { jp: "「簡単すき焼き」の作り方", vi: "Cách làm 「sukiyaki đơn giản」" }, cando: "Viết ghi chú cách làm món ăn cho bạn." }
          ],
          vocab: [
            { jp: "おすすめ", kana: "おすすめ", romaji: "osusume", vi: "món/điều gợi ý", type: "n" },
            { jp: "うまい", kana: "うまい", romaji: "umai", vi: "ngon (thân mật); giỏi", type: "adj-i" },
            { jp: "お好み焼き", kana: "おこのみやき", romaji: "okonomiyaki", vi: "bánh xèo Nhật okonomiyaki", type: "n" },
            { jp: "粉", kana: "こな", romaji: "kona", vi: "bột", type: "n" },
            { jp: "すき焼き", kana: "すきやき", romaji: "sukiyaki", vi: "sukiyaki (lẩu bò ngọt)", type: "n" },
            { jp: "材料", kana: "ざいりょう", romaji: "zairyoo", vi: "nguyên liệu", type: "n" },
            { jp: "レシピ", kana: "レシピ", romaji: "reshipi", vi: "công thức nấu ăn", type: "n" },
            { jp: "作り方", kana: "つくりかた", romaji: "tsukurikata", vi: "cách làm", type: "n" },
            { jp: "～個", kana: "～こ", romaji: "-ko", vi: "… cái, quả (đếm vật nhỏ)", type: "counter" },
            { jp: "適量", kana: "てきりょう", romaji: "tekiryoo", vi: "lượng vừa đủ", type: "n" },
            { jp: "皮", kana: "かわ", romaji: "kawa", vi: "vỏ, da", type: "n" },
            { jp: "鉄板", kana: "てっぱん", romaji: "teppan", vi: "tấm sắt, chảo gang phẳng", type: "n" },
            { jp: "面", kana: "めん", romaji: "men", vi: "mặt (của vật)", type: "n" },
            { jp: "固まる", kana: "かたまる", romaji: "katamaru", vi: "đông lại, cứng lại (tự động từ)", type: "v" },
            { jp: "裏返す", kana: "うらがえす", romaji: "uragaesu", vi: "lật mặt", type: "v" },
            { jp: "焼く", kana: "やく", romaji: "yaku", vi: "nướng, rán, chiên", type: "v" },
            { jp: "簡単", kana: "かんたん", romaji: "kantan", vi: "đơn giản", type: "adj-na" },
            { jp: "じゃがいも", kana: "じゃがいも", romaji: "jagaimo", vi: "khoai tây", type: "n" },
            { jp: "むく", kana: "むく", romaji: "muku", vi: "gọt (vỏ)", type: "v" },
            { jp: "切る", kana: "きる", romaji: "kiru", vi: "cắt, thái", type: "v" },
            { jp: "ゆでる", kana: "ゆでる", romaji: "yuderu", vi: "luộc", type: "v" },
            { jp: "混ぜる", kana: "まぜる", romaji: "mazeru", vi: "trộn (tha động từ)", type: "v" },
            { jp: "混ざる", kana: "まざる", romaji: "mazaru", vi: "được trộn lẫn (tự động từ)", type: "v" },
            { jp: "入れる", kana: "いれる", romaji: "ireru", vi: "cho vào (tha động từ)", type: "v" },
            { jp: "入る", kana: "はいる", romaji: "hairu", vi: "vào (tự động từ)", type: "v" },
            { jp: "煮る", kana: "にる", romaji: "niru", vi: "ninh, nấu, kho", type: "v" },
            { jp: "つぶす", kana: "つぶす", romaji: "tsubusu", vi: "nghiền nát", type: "v" },
            { jp: "キャベツ", kana: "キャベツ", romaji: "kyabetsu", vi: "bắp cải", type: "n" },
            { jp: "豚肉", kana: "ぶたにく", romaji: "butaniku", vi: "thịt lợn", type: "n" },
            { jp: "牛肉", kana: "ぎゅうにく", romaji: "gyuuniku", vi: "thịt bò", type: "n" },
            { jp: "ねぎ", kana: "ねぎ", romaji: "negi", vi: "hành lá", type: "n" },
            { jp: "しょうゆ", kana: "しょうゆ", romaji: "shooyu", vi: "nước tương", type: "n" },
            { jp: "砂糖", kana: "さとう", romaji: "satoo", vi: "đường", type: "n" },
            { jp: "ソース", kana: "ソース", romaji: "soosu", vi: "sốt", type: "n" },
            { jp: "味", kana: "あじ", romaji: "aji", vi: "vị", type: "n" },
            { jp: "値段", kana: "ねだん", romaji: "nedan", vi: "giá cả", type: "n" },
            { jp: "ポイント", kana: "ポイント", romaji: "pointo", vi: "điểm mấu chốt, bí quyết", type: "n" },
            { jp: "柔らかい", kana: "やわらかい", romaji: "yawarakai", vi: "mềm", type: "adj-i" },
            { jp: "特に", kana: "とくに", romaji: "toku ni", vi: "đặc biệt là", type: "adv" },
            { jp: "めしあがる", kana: "めしあがる", romaji: "meshiagaru", vi: "ăn, dùng (kính ngữ)", type: "v" }
          ],
          grammar: [
            {
              pattern: "～みたいだ",
              meaning: "Có vẻ như…, hình như…",
              explain: "Diễn tả suy đoán dựa trên quan sát trực tiếp, nghĩa giống ～ようだ nhưng thân mật hơn (văn nói). Cách nối: V/A-i thể thường + みたい; N/A-na + みたい (không dùng の/な). Ngoài nghĩa suy đoán còn có nghĩa 「giống như」: 子どもみたい = như trẻ con.",
              examples: [
                { jp: "うーん、ないみたいですね。", vi: "Ừm, hình như không có rồi." },
                { jp: "この店、人気があるみたいです。", vi: "Quán này có vẻ đông khách." },
                { jp: "このソース、まるでケチャップみたいな味ですね。", vi: "Sốt này vị cứ như tương cà vậy." }
              ]
            },
            {
              pattern: "～でしょうか",
              meaning: "Liệu có… không nhỉ? (hỏi nhẹ nhàng, suy đoán)",
              explain: "でしょうか lịch sự và mềm hơn ですか, dùng khi hỏi điều người nghe có thể không chắc, hoặc khi tự hỏi. Nối với thể thường: どれがいいでしょうか, 足りるでしょうか. Với danh từ/tính từ na bỏ だ: 本当でしょうか.",
              examples: [
                { jp: "どれがいいでしょうか。", vi: "Không biết cái nào thì tốt nhỉ?" },
                { jp: "この粉で足りるでしょうか。", vi: "Chỗ bột này liệu có đủ không nhỉ?" },
                { jp: "何時ごろ着くでしょうか。", vi: "Khoảng mấy giờ thì tới ạ?" }
              ]
            },
            {
              pattern: "疑問詞＋V(ば形)＋いい",
              meaning: "Nên làm thế nào/cái gì/ở đâu…?",
              explain: "Từ để hỏi (どう, 何, どこ, いつ, どれ…) + thể điều kiện ば + いい dùng để hỏi xin lời khuyên hoặc hướng dẫn. Ví dụ: どうやって使えばいいですか = dùng thế nào thì được? Trả lời thường dùng ～ばいいですよ hoặc ～てください.",
              examples: [
                { jp: "これは、どうやって使えばいいんですか。", vi: "Cái này dùng thế nào thì được ạ?" },
                { jp: "何を買えばいいか、教えてください。", vi: "Hãy chỉ tôi nên mua gì." },
                { jp: "どこで材料を買えばいいでしょうか。", vi: "Nên mua nguyên liệu ở đâu nhỉ?" }
              ]
            },
            {
              pattern: "連用中止 (V ます形で文をつなぐ)",
              meaning: "Nối câu bằng thể ます (văn viết)",
              explain: "Trong văn viết, công thức nấu ăn, bản hướng dẫn, thay vì dùng thể て để nối hành động, người ta dùng thể ます bỏ ます (連用形): 皮をむき、適量の大きさに切り、… Chức năng như thể て nhưng trang trọng, gọn hơn. Tính từ i: 大きく, tính từ na/danh từ: で.",
              examples: [
                { jp: "じゃがいもの皮をむき、適当な大きさに切り、やわらかくなるまでゆでる。", vi: "Gọt vỏ khoai tây, cắt miếng vừa, luộc đến khi mềm." },
                { jp: "肉を焼き、野菜を入れ、しょうゆと砂糖で味をつける。", vi: "Rán thịt, cho rau vào, nêm bằng nước tương và đường." },
                { jp: "卵を割り、よく混ぜる。", vi: "Đập trứng, trộn đều." }
              ]
            },
            {
              pattern: "V(た形)＋あと",
              meaning: "Sau khi làm gì",
              explain: "Thể た + あと(で) diễn tả thứ tự: sau khi hành động 1 xong thì hành động 2. Với danh từ: N + のあと. Khác với ～てから (nhấn mạnh điểm bắt đầu), ～たあと chỉ đơn thuần nêu trình tự.",
              examples: [
                { jp: "少し冷ましたあと、よくつぶす。", vi: "Sau khi để nguội một chút, nghiền kỹ." },
                { jp: "肉を焼いたあと、野菜を入れます。", vi: "Sau khi rán thịt thì cho rau vào." },
                { jp: "食事のあと、みんなでお茶を飲みました。", vi: "Sau bữa ăn, mọi người cùng uống trà." }
              ]
            },
            {
              pattern: "V(て形)＋おく",
              meaning: "Làm sẵn, chuẩn bị trước",
              explain: "Vておく diễn tả làm trước một việc để chuẩn bị cho sau này, hoặc giữ nguyên trạng thái. Văn nói thường rút gọn thành ～とく (切っておく → 切っとく). Trong công thức nấu ăn rất hay gặp: 切っておく, ゆでておく, 準備しておく.",
              examples: [
                { jp: "キャベツは千切りにしておく。", vi: "Bắp cải thái sợi để sẵn." },
                { jp: "材料は前の日に買っておきます。", vi: "Nguyên liệu mua sẵn từ hôm trước." },
                { jp: "お皿を出しておいてください。", vi: "Hãy lấy đĩa ra để sẵn nhé." }
              ]
            },
            {
              pattern: "自動詞・他動詞 (固まる／固める、混ざる／混ぜる、入る／入れる)",
              meaning: "Tự động từ và tha động từ",
              explain: "Tha động từ (他動詞) có tân ngữ với を, chủ thể là người làm: 卵を混ぜる. Tự động từ (自動詞) diễn tả sự vật tự thay đổi, dùng が: 卵が混ざる. Cặp thường gặp trong nấu ăn: 固まる/固める, 混ざる/混ぜる, 入る/入れる, 煮える/煮る, 焼ける/焼く, 冷める/冷ます, 溶ける/溶かす. Trong công thức, tự động từ hay đi với ～たら、～まで: 固まったら裏返す.",
              examples: [
                { jp: "よく混ぜたら、さらに②のキャベツを入れて混ぜる。", vi: "Trộn đều rồi cho thêm bắp cải ở bước ② vào trộn." },
                { jp: "表面が固まったら、裏返してさらに焼く。", vi: "Khi mặt trên đông lại thì lật và nướng tiếp." },
                { jp: "野菜に火が通ったら、肉を入れます。", vi: "Rau chín thì cho thịt vào." }
              ]
            },
            {
              pattern: "V(て形)＋くる",
              meaning: "Đi làm gì rồi quay lại; bắt đầu xuất hiện (biến đổi)",
              explain: "Vてくる có hai nghĩa chính: (1) đi làm gì rồi quay lại: 買ってくる = đi mua rồi về; (2) sự thay đổi, xuất hiện hướng về hiện tại: 固まってきたら = khi bắt đầu đông lại. Nghĩa (2) hay gặp trong công thức: 焼けてきたら, 色が変わってきたら.",
              examples: [
                { jp: "おもて面の色が変わってきたら、裏返して弱火で焼く。", vi: "Khi mặt trên bắt đầu đổi màu thì lật và nướng lửa nhỏ." },
                { jp: "ちょっとお好み焼き粉を買ってきます。", vi: "Tôi đi mua bột okonomiyaki rồi về ngay." },
                { jp: "最近、和食が好きになってきました。", vi: "Gần đây tôi bắt đầu thích món Nhật." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "お好み焼き粉は…", vi: "Bột okonomiyaki thì…" },
            lines: [
              { s: "ホセ", jp: "今日はお好み焼きを作るんですよね。何を買えばいいですか。", vi: "Hôm nay làm okonomiyaki nhỉ. Mình cần mua gì?" },
              { s: "さくら", jp: "まず、お好み焼き粉。えーっと、この棚のどこかにあると思うんだけど…。", vi: "Trước hết là bột okonomiyaki. Ừm, chắc ở đâu đó trên kệ này…" },
              { s: "ホセ", jp: "うーん、ないみたいですね。", vi: "Ừm, hình như không có rồi." },
              { s: "さくら", jp: "じゃあ、普通の小麦粉でもいいか。それから、キャベツと豚肉、卵。", vi: "Vậy thì bột mì thường cũng được. Rồi bắp cải, thịt lợn, trứng." },
              { s: "ホセ", jp: "あの、キャベツって、あの丸くて緑のやつですよね。", vi: "À, bắp cải là cái tròn tròn màu xanh ấy nhỉ." },
              { s: "さくら", jp: "そうそう。1個あれば十分。あと、ソースとマヨネーズ。", vi: "Đúng rồi. Một cái là đủ. Thêm sốt và mayonnaise nữa." },
              { s: "ホセ", jp: "ソースって、どれがいいでしょうか。いろいろありますね。", vi: "Sốt thì loại nào tốt nhỉ? Có nhiều loại quá." },
              { s: "さくら", jp: "お好み焼き用のがあるから、それにしよう。甘くておいしいよ。", vi: "Có loại chuyên cho okonomiyaki, lấy loại đó đi. Ngọt và ngon lắm." },
              { s: "ホセ", jp: "分かりました。それで、粉はどうやって使えばいいんですか。", vi: "Hiểu rồi. Vậy bột dùng thế nào ạ?" },
              { s: "さくら", jp: "水と卵と混ぜて、キャベツを入れて、鉄板で焼くだけ。簡単だよ。", vi: "Trộn với nước và trứng, cho bắp cải vào, nướng trên chảo gang. Đơn giản thôi." },
              { s: "ホセ", jp: "楽しみです。あとで、ぜひめしあがってみてくださいって、みんなに言わなきゃ。", vi: "Háo hức quá. Lát nữa phải nói với mọi người 「nhất định hãy thử nhé」 mới được." }
            ]
          },
          reading: {
            title: { jp: "じゃがいもを入れるのがポイント！", vi: "Bí quyết là cho khoai tây vào!" },
            jp: "【ふわふわお好み焼き】（2人分）\n材料：お好み焼き粉 100g、水 120ml、卵 2個、キャベツ 1/4個、豚肉 100g、じゃがいも 1個、ソース・マヨネーズ 適量\n\n① じゃがいもの皮をむき、適当な大きさに切り、やわらかくなるまでゆでる。\n② 少し冷ましたあと、よくつぶしておく。\n③ キャベツは細かく切っておく。\n④ ボウルに粉と水と卵を入れ、よく混ぜたら、さらに②のじゃがいもと③のキャベツを入れて混ぜる。\n⑤ 鉄板に油をひき、④を丸く広げる。上に豚肉をのせる。\n⑥ おもて面の色が変わってきたら、裏返して弱火で5分ほど焼く。\n⑦ 中まで火が通ったら、ソースとマヨネーズをかけて、できあがり。\n\nポイント：じゃがいもを入れると、ふわふわで、冷めてもおいしい。\n粉がない場合は、小麦粉でも大丈夫。\nぜひ、作ってみてください！",
            vi: "【Okonomiyaki mềm xốp】(2 người)\nNguyên liệu: bột okonomiyaki 100g, nước 120ml, trứng 2 quả, bắp cải 1/4 cái, thịt lợn 100g, khoai tây 1 củ, sốt và mayonnaise vừa đủ\n\n① Gọt vỏ khoai tây, cắt miếng vừa, luộc đến khi mềm.\n② Để nguội một chút rồi nghiền kỹ, để sẵn.\n③ Bắp cải thái nhỏ để sẵn.\n④ Cho bột, nước, trứng vào tô, trộn đều rồi cho thêm khoai tây ở ② và bắp cải ở ③ vào trộn.\n⑤ Tráng dầu lên chảo gang, dàn ④ thành hình tròn. Đặt thịt lợn lên trên.\n⑥ Khi mặt trên bắt đầu đổi màu, lật lại và nướng lửa nhỏ khoảng 5 phút.\n⑦ Khi chín đến tận bên trong, rưới sốt và mayonnaise là xong.\n\nBí quyết: cho khoai tây vào thì bánh mềm xốp, nguội vẫn ngon.\nKhông có bột okonomiyaki thì bột mì cũng được.\nNhất định hãy thử làm nhé!"
          },
          kanji: [
            { k: "個", on: "コ", kun: "", vi: "cái, cá thể", ex: "1個（いっこ）: 1 cái" },
            { k: "適", on: "テキ", kun: "", vi: "thích hợp", ex: "適量（てきりょう）: lượng vừa đủ" },
            { k: "量", on: "リョウ", kun: "はか(る)", vi: "lượng", ex: "適量（てきりょう）: lượng vừa đủ" },
            { k: "皮", on: "ヒ", kun: "かわ", vi: "vỏ, da", ex: "皮をむく（かわをむく）: gọt vỏ" },
            { k: "鉄", on: "テツ", kun: "", vi: "sắt", ex: "鉄板（てっぱん）: tấm sắt" },
            { k: "板", on: "バン、ハン", kun: "いた", vi: "tấm, ván", ex: "鉄板（てっぱん）: chảo gang phẳng" },
            { k: "面", on: "メン", kun: "おも、つら", vi: "mặt", ex: "おもて面（おもてめん）: mặt trên" },
            { k: "固", on: "コ", kun: "かた(まる)、かた(い)", vi: "cứng, cố định", ex: "固まる（かたまる）: đông lại" },
            { k: "裏", on: "リ", kun: "うら", vi: "mặt sau", ex: "裏返す（うらがえす）: lật mặt" },
            { k: "返", on: "ヘン", kun: "かえ(す)", vi: "trả lại, lật", ex: "裏返す（うらがえす）: lật mặt" },
            { k: "焼", on: "ショウ", kun: "や(く)", vi: "nướng, đốt", ex: "焼く（やく）: nướng" },
            { k: "簡", on: "カン", kun: "", vi: "giản", ex: "簡単（かんたん）: đơn giản" }
          ],
          quiz: [
            { q: "「うーん、ないみたいですね」 có nghĩa là:", options: ["Hình như không có", "Chắc chắn có", "Có rất nhiều", "Tôi không muốn"], answer: 0, explain: "～みたいだ = có vẻ, hình như (suy đoán, văn nói)." },
            { q: "「どうやって使えば（　　）ですか。」 Điền:", options: ["いい", "ある", "だめ", "ない"], answer: 0, explain: "Từ để hỏi + Vば + いい = nên làm thế nào." },
            { q: "Trong công thức nấu ăn, 「皮をむき、切り、ゆでる」 là cách nối câu nào?", options: ["連用中止 (thể ます bỏ ます)", "Thể て", "Thể た", "Thể ば"], answer: 0, explain: "連用中止 dùng trong văn viết thay cho thể て." },
            { q: "Chọn tha động từ (他動詞):", options: ["混ぜる", "混ざる", "固まる", "入る"], answer: 0, explain: "混ぜる (trộn) là tha động từ; 混ざる, 固まる, 入る là tự động từ." },
            { q: "「キャベツは切って（　　）。」 (thái sẵn):", options: ["おく", "くる", "いく", "ある"], answer: 0, explain: "Vておく = làm sẵn để chuẩn bị." },
            { q: "「色が変わってきたら」 nghĩa là:", options: ["Khi bắt đầu đổi màu", "Sau khi đổi màu xong hẳn", "Trước khi đổi màu", "Nếu không đổi màu"], answer: 0, explain: "Vてくる (nghĩa 2) = sự thay đổi bắt đầu xuất hiện." },
            { q: "「裏返す」 đọc là:", options: ["うらがえす", "りへんす", "うらかえす", "うらがえる"], answer: 0, explain: "裏返す（うらがえす）= lật mặt." },
            { q: "Kính ngữ dùng để mời khách ăn thử:", options: ["ぜひ、めしあがってみてください", "ぜひ、食べろ", "ぜひ、いただいてください", "ぜひ、食べさせてください"], answer: 0, explain: "めしあがる là kính ngữ của 食べる, dùng với khách." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 3 ===================== */
    {
      num: 3,
      title: { jp: "私の好きな音楽", vi: "Âm nhạc tôi yêu thích", en: "My favourite music" },
      culture: { title: "あいづちを打つ", vi: "Khi nghe người khác nói, người Nhật liên tục chêm những tiếng đệm (あいづち) như 「へえ」「そうなんですか」「なるほど」「うんうん」 để thể hiện đang lắng nghe. Không あいづち sẽ khiến người nói cảm thấy bị phớt lờ. Khi nói về âm nhạc, 演歌 (enka) là dòng nhạc truyền thống được người lớn tuổi yêu thích, còn J-POP, アニソン phổ biến với giới trẻ." },
      lessons: [
        {
          num: 3,
          title: { jp: "私の好きな音楽", romaji: "Watashi no sukina ongaku", vi: "Âm nhạc tôi yêu thích" },
          cando: [
            "Nghe người khác nói về một thể loại nhạc và hiểu đại khái đặc trưng, sức hấp dẫn của nó.",
            "Nói chuyện với bạn về gu âm nhạc, trải nghiệm âm nhạc và bình luận đơn giản.",
            "Giải thích lý do thích một loại nhạc và sức hấp dẫn của nó.",
            "Đọc blog cảm nhận về buổi hoà nhạc và hiểu buổi diễn thế nào, người viết cảm thấy ra sao.",
            "Viết email rủ bạn đi xem hoà nhạc và giải thích đơn giản về buổi diễn."
          ],
          parts: [
            { num: 1, title: { jp: "やっぱり演歌でしょう", vi: "Đúng là phải enka chứ" }, cando: "Nghe nói về một dòng nhạc và hiểu đặc trưng, sức hấp dẫn. Chiến lược: lặp lại một phần từ để hỏi lại." },
            { num: 2, title: { jp: "いい歌は古くならないんです", vi: "Bài hát hay thì không bao giờ cũ" }, cando: "Nói với bạn về gu nhạc, trải nghiệm và bình luận đơn giản. Chiến lược: あいづち khi nghe." },
            { num: 3, title: { jp: "彼女のすごいところは…", vi: "Điểm tuyệt vời của cô ấy là…" }, cando: "Giải thích lý do thích và sức hấp dẫn của loại nhạc mình yêu." },
            { num: 4, title: { jp: "BEGINのライブに行ってきました！", vi: "Tôi đã đi xem live của BEGIN!" }, cando: "Đọc blog cảm nhận về concert, hiểu buổi diễn ra sao, cảm xúc thế nào. Chiến lược: đoán nghĩa từ katakana." },
            { num: 5, title: { jp: "いっしょに行かない？", vi: "Đi cùng không?" }, cando: "Viết email rủ bạn đi concert, giải thích đơn giản về buổi diễn." }
          ],
          vocab: [
            { jp: "演歌", kana: "えんか", romaji: "enka", vi: "enka (nhạc trữ tình truyền thống Nhật)", type: "n" },
            { jp: "ジャズ", kana: "ジャズ", romaji: "jazu", vi: "nhạc jazz", type: "n" },
            { jp: "クラシック", kana: "クラシック", romaji: "kurashikku", vi: "nhạc cổ điển", type: "n" },
            { jp: "ライブ", kana: "ライブ", romaji: "raibu", vi: "buổi diễn trực tiếp, live", type: "n" },
            { jp: "コンサート", kana: "コンサート", romaji: "konsaato", vi: "buổi hoà nhạc", type: "n" },
            { jp: "会場", kana: "かいじょう", romaji: "kaijoo", vi: "địa điểm tổ chức, hội trường", type: "n" },
            { jp: "曲", kana: "きょく", romaji: "kyoku", vi: "bài hát, bản nhạc", type: "n" },
            { jp: "歌詞", kana: "かし", romaji: "kashi", vi: "lời bài hát", type: "n" },
            { jp: "歌手", kana: "かしゅ", romaji: "kashu", vi: "ca sĩ", type: "n" },
            { jp: "歌声", kana: "うたごえ", romaji: "utagoe", vi: "giọng hát", type: "n" },
            { jp: "友達", kana: "ともだち", romaji: "tomodachi", vi: "bạn bè", type: "n" },
            { jp: "誘う", kana: "さそう", romaji: "sasou", vi: "rủ, mời", type: "v" },
            { jp: "～県", kana: "～けん", romaji: "-ken", vi: "tỉnh …", type: "counter" },
            { jp: "感じ", kana: "かんじ", romaji: "kanji", vi: "cảm giác, ấn tượng", type: "n" },
            { jp: "感動する", kana: "かんどうする", romaji: "kandoo suru", vi: "cảm động", type: "v" },
            { jp: "泣く", kana: "なく", romaji: "naku", vi: "khóc", type: "v" },
            { jp: "笑う", kana: "わらう", romaji: "warau", vi: "cười", type: "v" },
            { jp: "許す", kana: "ゆるす", romaji: "yurusu", vi: "tha thứ, cho phép", type: "v" },
            { jp: "取る", kana: "とる", romaji: "toru", vi: "lấy, mua (vé)", type: "v" },
            { jp: "魅力", kana: "みりょく", romaji: "miryoku", vi: "sức hấp dẫn", type: "n" },
            { jp: "特徴", kana: "とくちょう", romaji: "tokuchoo", vi: "đặc trưng", type: "n" },
            { jp: "盛り上がる", kana: "もりあがる", romaji: "moriagaru", vi: "sôi động, hưng phấn", type: "v" },
            { jp: "チケット", kana: "チケット", romaji: "chiketto", vi: "vé", type: "n" },
            { jp: "参加する", kana: "さんかする", romaji: "sanka suru", vi: "tham gia", type: "v" },
            { jp: "無理に", kana: "むりに", romaji: "muri ni", vi: "một cách miễn cưỡng, ép buộc", type: "adv" },
            { jp: "懐かしい", kana: "なつかしい", romaji: "natsukashii", vi: "hoài niệm, nhớ về xưa", type: "adj-i" },
            { jp: "古い", kana: "ふるい", romaji: "furui", vi: "cũ", type: "adj-i" },
            { jp: "気持ち", kana: "きもち", romaji: "kimochi", vi: "tâm trạng, cảm xúc", type: "n" },
            { jp: "幅広い", kana: "はばひろい", romaji: "habahiroi", vi: "rộng rãi, đa dạng (độ tuổi, phạm vi)", type: "adj-i" },
            { jp: "まるで", kana: "まるで", romaji: "marude", vi: "cứ như là, hoàn toàn như", type: "adv" },
            { jp: "じっくり", kana: "じっくり", romaji: "jikkuri", vi: "kỹ lưỡng, từ từ", type: "adv" },
            { jp: "ぜひ", kana: "ぜひ", romaji: "zehi", vi: "nhất định", type: "adv" },
            { jp: "いつも", kana: "いつも", romaji: "itsumo", vi: "luôn luôn", type: "adv" },
            { jp: "ときどき", kana: "ときどき", romaji: "tokidoki", vi: "thỉnh thoảng", type: "adv" },
            { jp: "沖縄", kana: "おきなわ", romaji: "Okinawa", vi: "Okinawa", type: "n" },
            { jp: "三線", kana: "さんしん", romaji: "sanshin", vi: "đàn sanshin (Okinawa)", type: "n" },
            { jp: "カラオケ", kana: "カラオケ", romaji: "karaoke", vi: "karaoke", type: "n" }
          ],
          grammar: [
            {
              pattern: "V(さ)せてください",
              meaning: "Xin hãy cho tôi làm…",
              explain: "Thể sai khiến (使役形) + てください dùng để xin phép được làm gì một cách lịch sự. Cách chia thể sai khiến: nhóm 1 đổi đuôi u → a + せる (行く → 行かせる, 歌う → 歌わせる); nhóm 2 bỏ る + させる (食べる → 食べさせる); する → させる, 来る → 来させる. Thân mật hơn: V(さ)せて.",
              examples: [
                { jp: "ぜひ参加させてください。", vi: "Nhất định hãy cho tôi tham gia." },
                { jp: "その曲、一度聞かせてください。", vi: "Hãy cho tôi nghe thử bài đó một lần." },
                { jp: "今日は私に払わせてください。", vi: "Hôm nay hãy để tôi trả tiền." }
              ]
            },
            {
              pattern: "Vさ(せら)れる：使役受身形",
              meaning: "Bị bắt phải làm…",
              explain: "Thể bị động sai khiến diễn tả bị ai đó ép làm việc mình không muốn. Nhóm 1: u → a + される (歌う → 歌わされる, 行く → 行かされる; riêng đuôi す: 話す → 話させられる); nhóm 2: bỏ る + させられる (食べる → 食べさせられる); する → させられる, 来る → 来させられる. Người ép dùng に: 父に歌わされた.",
              examples: [
                { jp: "いつも無理に歌わされるから、カラオケはちょっと苦手です。", vi: "Vì lúc nào cũng bị ép hát nên tôi hơi ngại karaoke." },
                { jp: "子どものころ、母にピアノを習わされました。", vi: "Hồi nhỏ tôi bị mẹ bắt học piano." },
                { jp: "先輩にお酒を飲まされて、大変でした。", vi: "Bị đàn anh ép uống rượu, mệt lắm." }
              ]
            },
            {
              pattern: "V(さ)せる：使役形",
              meaning: "Bắt/để cho ai làm gì",
              explain: "Thể sai khiến diễn tả bắt buộc (強制) hoặc cho phép (許可) ai làm gì. Với động từ tự động: người bị sai khiến dùng を (子どもを行かせる); với tha động từ: người dùng に, vật dùng を (子どもに野菜を食べさせる). Còn có nghĩa gây cảm xúc: 泣かせる (làm khóc), 笑わせる (làm cười), 感動させる.",
              examples: [
                { jp: "歌いたくない人に歌わせるなんて。", vi: "Bắt người không muốn hát phải hát, thật là…" },
                { jp: "彼の歌は、いつも私を泣かせます。", vi: "Bài hát của anh ấy lúc nào cũng làm tôi khóc." },
                { jp: "子どもに好きな音楽を聞かせています。", vi: "Tôi cho con nghe nhạc nó thích." }
              ]
            },
            {
              pattern: "V(辞書形)＋こと(が)ある",
              meaning: "Có lúc làm…, thỉnh thoảng có…",
              explain: "Thể từ điển + ことがある diễn tả việc thỉnh thoảng xảy ra (không thường xuyên). Phân biệt với Vたことがある (đã từng trải nghiệm). Thường đi kèm ときどき, たまに. Phủ định: Vないことがある = có lúc không làm.",
              examples: [
                { jp: "ときどきYouTubeで見ることがあります。", vi: "Thỉnh thoảng tôi có xem trên YouTube." },
                { jp: "たまに一人でカラオケに行くことがあります。", vi: "Thỉnh thoảng tôi đi karaoke một mình." },
                { jp: "疲れているときは、音楽を聞かないことがあります。", vi: "Khi mệt, có lúc tôi không nghe nhạc." }
              ]
            },
            {
              pattern: "N をはじめ",
              meaning: "Bắt đầu từ N, tiêu biểu là N (và nhiều thứ khác)",
              explain: "Nêu một ví dụ tiêu biểu nhất rồi ngụ ý còn nhiều thứ khác tương tự. Dạng trang trọng hơn: Nをはじめとして, Nをはじめとする. Hay gặp trong văn viết, blog, bài giới thiệu.",
              examples: [
                { jp: "ライブの前半は「恋しくて」をはじめ、じっくり聞かせる曲が中心でした。", vi: "Nửa đầu buổi live chủ yếu là những bài nghe sâu lắng, tiêu biểu là 「Koishikute」." },
                { jp: "東京をはじめ、日本の大きな町でコンサートを開きます。", vi: "Họ sẽ mở hoà nhạc ở các thành phố lớn của Nhật, bắt đầu từ Tokyo." },
                { jp: "この歌手は若者をはじめ、幅広い年代に人気があります。", vi: "Ca sĩ này được nhiều lứa tuổi yêu thích, nhất là giới trẻ." }
              ]
            },
            {
              pattern: "V(辞書形)＋と、～",
              meaning: "Hễ… thì… (phát hiện, kết quả tự nhiên)",
              explain: "Vると、～ diễn tả: (1) khi làm A thì phát hiện/xảy ra B (vế sau ở thể quá khứ: 会場に行くと、お客さんの幅が広くてびっくりしました); (2) quan hệ tự nhiên, thói quen (春になると、花が咲く). Vế sau không dùng ý chí, mệnh lệnh, rủ rê.",
              examples: [
                { jp: "会場に行くと、お客さんの幅が広くてびっくりしました。", vi: "Đến hội trường thì tôi ngạc nhiên vì khán giả đủ mọi lứa tuổi." },
                { jp: "この曲を聞くと、学生時代を思い出します。", vi: "Nghe bài này là tôi nhớ lại thời sinh viên." },
                { jp: "ドアを開けると、音楽が聞こえてきました。", vi: "Mở cửa ra thì nghe thấy tiếng nhạc." }
              ]
            },
            {
              pattern: "まるで～ようだ",
              meaning: "Cứ như là…, hoàn toàn giống như…",
              explain: "Phó từ まるで nhấn mạnh phép so sánh ví von với ～ようだ/～みたいだ. Nối: N + のようだ, V/A thể thường + ようだ. Dạng bổ nghĩa: まるで～ような N, まるで～ように V.",
              examples: [
                { jp: "まるで沖縄に来ているような気分になりました。", vi: "Tôi có cảm giác cứ như đang ở Okinawa vậy." },
                { jp: "彼女の歌声は、まるで天使のようです。", vi: "Giọng hát của cô ấy cứ như thiên thần." },
                { jp: "会場は、まるでお祭りのように盛り上がりました。", vi: "Hội trường sôi động cứ như lễ hội." }
              ]
            },
            {
              pattern: "～かな(あ)",
              meaning: "Không biết có… không nhỉ (tự hỏi)",
              explain: "Trợ từ cuối câu かな diễn tả sự tự hỏi, nghi ngờ nhẹ, hoặc hỏi thân mật. Kéo dài かなあ thể hiện băn khoăn mạnh hơn. Nối với thể thường: 取れるかな, いいかな, 本当かな. Chỉ dùng với bạn bè, blog, hoặc tự nói với mình.",
              examples: [
                { jp: "でも、チケット取れるかなあ。", vi: "Nhưng không biết có mua được vé không nữa." },
                { jp: "これもBEGINの特徴なのかな？", vi: "Không biết đây có phải là đặc trưng của BEGIN không nhỉ?" },
                { jp: "明日、雨が降るかな。", vi: "Mai trời có mưa không nhỉ?" }
              ]
            }
          ],
          dialogue: {
            title: { jp: "いい歌は古くならないんです", vi: "Bài hát hay thì không bao giờ cũ" },
            lines: [
              { s: "リサ", jp: "健さんは、どんな音楽が好きなんですか。", vi: "Anh Ken thích loại nhạc nào?" },
              { s: "健", jp: "うーん、やっぱり演歌でしょう。", vi: "Ừm, đúng là phải enka chứ." },
              { s: "リサ", jp: "演歌？へえ、若いのにめずらしいですね。", vi: "Enka? Ồ, trẻ mà thích enka hiếm thật." },
              { s: "健", jp: "ええ。子どものころ、祖父にカラオケでよく歌わされたんです。最初は嫌だったんですけど。", vi: "Ừ. Hồi nhỏ tôi hay bị ông bắt hát ở karaoke. Lúc đầu ghét lắm." },
              { s: "リサ", jp: "そうなんですか。", vi: "Vậy à." },
              { s: "健", jp: "でも、歌詞をじっくり聞くと、人の気持ちがよく分かって、泣きたくなるんですよ。いい歌は古くならないんです。", vi: "Nhưng nghe kỹ lời thì hiểu được lòng người, muốn khóc luôn. Bài hát hay thì không bao giờ cũ." },
              { s: "リサ", jp: "なるほど。私はジャズが好きで、ときどきライブに行くことがあります。", vi: "Ra vậy. Tôi thích jazz, thỉnh thoảng đi xem live." },
              { s: "健", jp: "ジャズですか。いいですね。今度、私にも聞かせてください。", vi: "Jazz à. Hay đấy. Lần tới cho tôi nghe với nhé." },
              { s: "リサ", jp: "もちろん。来月、友達のバンドのライブがあるんですけど、いっしょに行きませんか。", vi: "Tất nhiên. Tháng sau có live của ban nhạc bạn tôi, đi cùng không?" },
              { s: "健", jp: "ぜひ参加させてください。でも、チケット取れるかなあ。", vi: "Nhất định cho tôi tham gia. Nhưng không biết có mua được vé không." },
              { s: "リサ", jp: "大丈夫。小さい会場だから、まだあると思いますよ。", vi: "Không sao. Hội trường nhỏ nên chắc vẫn còn." }
            ]
          },
          reading: {
            title: { jp: "BEGINのライブに行ってきました！", vi: "Tôi đã đi xem live của BEGIN!" },
            jp: "昨日、友達に誘われて、BEGINのライブに行ってきました！\nBEGINは沖縄県出身のバンドで、三線を使った曲が有名です。\n会場に行くと、お客さんの幅が広くてびっくりしました。\n小さい子どもからおじいさん、おばあさんまで、みんな楽しそうでした。\nライブの前半は「恋しくて」をはじめ、じっくり聞かせる曲が中心でした。\n歌詞がやさしくて、聞いているうちに泣いている人もいました。\n後半は、三線のリズムで会場全体が踊って、まるで沖縄のお祭りに来ているような気分になりました。\n私も隣の知らない人と笑いながら手をたたきました。\nこれもBEGINの特徴なのかな？\nいい歌は古くならないって、本当ですね。\n次は沖縄で聞いてみたいです。\nでも、チケット取れるかなあ。",
            vi: "Hôm qua được bạn rủ, tôi đã đi xem live của BEGIN!\nBEGIN là ban nhạc đến từ tỉnh Okinawa, nổi tiếng với những bài dùng đàn sanshin.\nĐến hội trường, tôi ngạc nhiên vì khán giả đủ mọi lứa tuổi.\nTừ trẻ nhỏ đến các cụ ông cụ bà, ai cũng có vẻ vui.\nNửa đầu buổi live chủ yếu là những bài nghe sâu lắng, tiêu biểu là 「Koishikute」.\nLời bài hát dịu dàng, có người vừa nghe vừa khóc.\nNửa sau, cả hội trường nhảy theo nhịp sanshin, tôi có cảm giác cứ như đang ở lễ hội Okinawa.\nTôi cũng vừa cười vừa vỗ tay cùng người lạ bên cạnh.\nKhông biết đây có phải là đặc trưng của BEGIN không nhỉ?\nBài hát hay thì không bao giờ cũ, đúng thật.\nLần tới tôi muốn nghe ở Okinawa.\nNhưng không biết có mua được vé không nữa."
          },
          kanji: [
            { k: "友", on: "ユウ", kun: "とも", vi: "bạn", ex: "友達（ともだち）: bạn bè" },
            { k: "達", on: "タツ", kun: "", vi: "số nhiều, đạt", ex: "友達（ともだち）: bạn bè" },
            { k: "誘", on: "ユウ", kun: "さそ(う)", vi: "rủ, mời", ex: "誘う（さそう）: rủ" },
            { k: "県", on: "ケン", kun: "", vi: "tỉnh", ex: "沖縄県（おきなわけん）: tỉnh Okinawa" },
            { k: "曲", on: "キョク", kun: "ま(がる)", vi: "bài hát, cong", ex: "曲（きょく）: bài hát" },
            { k: "感", on: "カン", kun: "", vi: "cảm", ex: "感じ（かんじ）: cảm giác; 感動（かんどう）: cảm động" },
            { k: "泣", on: "キュウ", kun: "な(く)", vi: "khóc", ex: "泣く（なく）: khóc" },
            { k: "笑", on: "ショウ", kun: "わら(う)", vi: "cười", ex: "笑う（わらう）: cười" },
            { k: "許", on: "キョ", kun: "ゆる(す)", vi: "cho phép, tha thứ", ex: "許す（ゆるす）: tha thứ" },
            { k: "取", on: "シュ", kun: "と(る)", vi: "lấy", ex: "チケットを取る（とる）: lấy vé" },
            { k: "歌", on: "カ", kun: "うた、うた(う)", vi: "hát, bài hát", ex: "歌詞（かし）: lời bài hát" }
          ],
          quiz: [
            { q: "「ぜひ参加（　　）ください。」 (xin hãy cho tôi tham gia):", options: ["させて", "されて", "して", "させられて"], answer: 0, explain: "V(さ)せてください = xin phép được làm." },
            { q: "Thể bị động sai khiến (使役受身) của 「歌う」:", options: ["歌わされる", "歌われる", "歌わせる", "歌える"], answer: 0, explain: "Nhóm 1: u → a + される: 歌わされる." },
            { q: "「母にピアノを習わされました」 nghĩa là:", options: ["Bị mẹ bắt học piano", "Dạy mẹ piano", "Mẹ học piano", "Được mẹ cho phép học piano"], answer: 0, explain: "使役受身 = bị ép làm việc mình không muốn." },
            { q: "「ときどきYouTubeで見る（　　）があります。」", options: ["こと", "もの", "とき", "ところ"], answer: 0, explain: "Vることがある = thỉnh thoảng có làm." },
            { q: "「東京（　　）、大きな町でコンサートを開きます。」", options: ["をはじめ", "をおわり", "にはじめ", "からはじめ"], answer: 0, explain: "Nをはじめ = tiêu biểu là N, bắt đầu từ N." },
            { q: "「まるで天使（　　）歌声」", options: ["のような", "ような", "みたい", "らしく"], answer: 0, explain: "N + のような + N: cứ như là…" },
            { q: "「チケット取れるかなあ」 thể hiện:", options: ["Băn khoăn không biết có lấy được vé không", "Chắc chắn lấy được vé", "Đã lấy được vé", "Ra lệnh lấy vé"], answer: 0, explain: "～かな(あ) = tự hỏi, băn khoăn." },
            { q: "「泣く」 và 「笑う」 lần lượt nghĩa là:", options: ["khóc / cười", "cười / khóc", "hát / nhảy", "nghe / nói"], answer: 0, explain: "泣く = khóc, 笑う = cười." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 4 ===================== */
    {
      num: 4,
      title: { jp: "温泉に行こう", vi: "Đi suối nước nóng nào", en: "Let's go to a hot spring!" },
      culture: { title: "考えながら話していることを相手に伝える", vi: "Khi cần thời gian suy nghĩ, người Nhật nói 「えーっと」「そうですねえ」 để báo hiệu mình đang cân nhắc chứ không im lặng. Ở旅館 (ryokan, nhà trọ truyền thống), nhân viên dùng khiêm nhường ngữ và ていねい語 rất cao: 「ご案内いたします」「お食事は7時になります」. Khách cần biết quy tắc tắm onsen: tắm rửa sạch trước khi ngâm, không mang khăn xuống bồn." },
      lessons: [
        {
          num: 4,
          title: { jp: "温泉に行こう", romaji: "Onsen ni ikoo", vi: "Đi suối nước nóng nào" },
          cando: [
            "Nghe phóng sự truyền hình về du lịch và hiểu đặc trưng, sức hấp dẫn của onsen, ryokan.",
            "Yêu cầu khách sạn/ryokan đổi món ăn, phòng và nêu lý do.",
            "Nói khá chi tiết về mong muốn và kế hoạch du lịch: muốn đi đâu, làm gì.",
            "Đọc đánh giá của khách về khách sạn/ryokan trên trang web du lịch và hiểu điểm tốt, điểm xấu.",
            "Gửi email hỏi và nêu nguyện vọng với khách sạn/ryokan dự định ở."
          ],
          parts: [
            { num: 1, title: { jp: "今、私は温泉に来ています", vi: "Hiện giờ tôi đang ở suối nước nóng" }, cando: "Nghe phóng sự trực tiếp từ chương trình du lịch và hiểu đặc trưng của onsen, ryokan. Chiến lược: suy ra nghĩa từ hình ảnh." },
            { num: 2, title: { jp: "日本の旅館ははじめてです", vi: "Lần đầu tôi ở ryokan Nhật" }, cando: "Yêu cầu đổi món ăn, phòng ở khách sạn/ryokan và nêu lý do. Chiến lược: cho người nghe biết mình đang suy nghĩ." },
            { num: 3, title: { jp: "いちばん行きたいのは…", vi: "Nơi tôi muốn đi nhất là…" }, cando: "Nói khá chi tiết về nguyện vọng và kế hoạch du lịch." },
            { num: 4, title: { jp: "とても満足しました", vi: "Tôi rất hài lòng" }, cando: "Đọc đánh giá khách sạn/ryokan trên web, hiểu điểm tốt và xấu. Chiến lược: hiểu cảm xúc người viết qua từ ngữ." },
            { num: 5, title: { jp: "食事についての問い合わせ", vi: "Hỏi về bữa ăn" }, cando: "Gửi email hỏi và nêu nguyện vọng với nơi dự định lưu trú." }
          ],
          vocab: [
            { jp: "温泉", kana: "おんせん", romaji: "onsen", vi: "suối nước nóng", type: "n" },
            { jp: "旅館", kana: "りょかん", romaji: "ryokan", vi: "nhà trọ kiểu Nhật", type: "n" },
            { jp: "過ごす", kana: "すごす", romaji: "sugosu", vi: "trải qua (thời gian)", type: "v" },
            { jp: "お湯", kana: "おゆ", romaji: "oyu", vi: "nước nóng", type: "n" },
            { jp: "風呂", kana: "ふろ", romaji: "furo", vi: "bồn tắm, phòng tắm", type: "n" },
            { jp: "露天風呂", kana: "ろてんぶろ", romaji: "rotenburo", vi: "bồn tắm ngoài trời", type: "n" },
            { jp: "接客", kana: "せっきゃく", romaji: "sekkyaku", vi: "tiếp khách, phục vụ", type: "n" },
            { jp: "泊まる", kana: "とまる", romaji: "tomaru", vi: "nghỉ lại, trọ", type: "v" },
            { jp: "宿泊", kana: "しゅくはく", romaji: "shukuhaku", vi: "sự lưu trú", type: "n" },
            { jp: "値段", kana: "ねだん", romaji: "nedan", vi: "giá", type: "n" },
            { jp: "申し上げる", kana: "もうしあげる", romaji: "mooshiageru", vi: "thưa, nói (khiêm nhường)", type: "v" },
            { jp: "伺う", kana: "うかがう", romaji: "ukagau", vi: "hỏi, thăm, đến (khiêm nhường)", type: "v" },
            { jp: "参る", kana: "まいる", romaji: "mairu", vi: "đi, đến (khiêm nhường)", type: "v" },
            { jp: "いただく", kana: "いただく", romaji: "itadaku", vi: "nhận, ăn, uống (khiêm nhường)", type: "v" },
            { jp: "おる", kana: "おる", romaji: "oru", vi: "có, ở (khiêm nhường của いる)", type: "v" },
            { jp: "拝見する", kana: "はいけんする", romaji: "haiken suru", vi: "xem (khiêm nhường)", type: "v" },
            { jp: "ご案内", kana: "ごあんない", romaji: "goannai", vi: "hướng dẫn, dẫn đường", type: "n" },
            { jp: "お食事", kana: "おしょくじ", romaji: "oshokuji", vi: "bữa ăn (lịch sự)", type: "n" },
            { jp: "お部屋", kana: "おへや", romaji: "oheya", vi: "phòng (lịch sự)", type: "n" },
            { jp: "プラン", kana: "プラン", romaji: "puran", vi: "gói, kế hoạch", type: "n" },
            { jp: "代わり", kana: "かわり", romaji: "kawari", vi: "thay thế", type: "n" },
            { jp: "変更する", kana: "へんこうする", romaji: "henkoo suru", vi: "thay đổi", type: "v" },
            { jp: "満足する", kana: "まんぞくする", romaji: "manzoku suru", vi: "hài lòng", type: "v" },
            { jp: "口コミ", kana: "くちコミ", romaji: "kuchikomi", vi: "đánh giá, truyền miệng", type: "n" },
            { jp: "フロント", kana: "フロント", romaji: "furonto", vi: "quầy lễ tân", type: "n" },
            { jp: "女将", kana: "おかみ", romaji: "okami", vi: "bà chủ ryokan", type: "n" },
            { jp: "浴衣", kana: "ゆかた", romaji: "yukata", vi: "yukata", type: "n" },
            { jp: "和室", kana: "わしつ", romaji: "washitsu", vi: "phòng kiểu Nhật", type: "n" },
            { jp: "景色", kana: "けしき", romaji: "keshiki", vi: "phong cảnh", type: "n" },
            { jp: "問い合わせ", kana: "といあわせ", romaji: "toiawase", vi: "sự hỏi, liên hệ hỏi", type: "n" },
            { jp: "アレルギー", kana: "アレルギー", romaji: "arerugii", vi: "dị ứng", type: "n" },
            { jp: "ベジタリアン", kana: "ベジタリアン", romaji: "bejitarian", vi: "người ăn chay", type: "n" },
            { jp: "鮮度", kana: "せんど", romaji: "sendo", vi: "độ tươi", type: "n" },
            { jp: "不快", kana: "ふかい", romaji: "fukai", vi: "khó chịu", type: "adj-na" },
            { jp: "三修", kana: "さんしゅう", romaji: "sanshuu", vi: "(tên ryokan trong bài) Sanshuu", type: "n" },
            { jp: "ぬるい", kana: "ぬるい", romaji: "nurui", vi: "âm ấm, không đủ nóng", type: "adj-i" },
            { jp: "天然", kana: "てんねん", romaji: "tennen", vi: "thiên nhiên, tự nhiên", type: "n" },
            { jp: "効く", kana: "きく", romaji: "kiku", vi: "có tác dụng, hiệu nghiệm", type: "v" }
          ],
          grammar: [
            {
              pattern: "謙譲語1：特別な形の動詞 (申す・伺う・参る・いただく・おる・拝見する・存じる)",
              meaning: "Khiêm nhường ngữ dạng động từ đặc biệt",
              explain: "Khiêm nhường ngữ (謙譲語) hạ thấp hành động của bản thân để tôn trọng người nghe/người liên quan. Động từ đặc biệt: 言う → 申す/申し上げる, 聞く・訪ねる → 伺う, 行く・来る → 参る, 食べる・もらう → いただく, いる → おる, 見る → 拝見する, 知る → 存じる, する → いたす, 会う → お目にかかる. Khi tự giới thiệu: 「ヨギ・シャルマと申します」.",
              examples: [
                { jp: "ヨギ・シャルマと申します。", vi: "Tôi tên là Yogi Sharma." },
                { jp: "お腹いっぱいいただきました。", vi: "Tôi đã ăn no rồi ạ (cảm ơn)." },
                { jp: "明日、10時に伺います。", vi: "Ngày mai tôi sẽ đến lúc 10 giờ ạ." }
              ]
            },
            {
              pattern: "謙譲語2：お・ご＋V(ます形/N)＋します／いたします",
              meaning: "Khiêm nhường ngữ dạng お～する",
              explain: "お + V(ます形 bỏ ます) + します/いたします (với động từ thuần Nhật); ご + N (gốc Hán) + します/いたします. いたします khiêm nhường hơn します. Dùng khi hành động của mình hướng tới người được tôn trọng: お持ちします (tôi xin cầm), ご案内いたします (xin hướng dẫn), お届けします.",
              examples: [
                { jp: "ご案内いたします。", vi: "Tôi xin hướng dẫn ngài." },
                { jp: "お荷物をお持ちします。", vi: "Tôi xin mang hành lý giúp ngài." },
                { jp: "後ほどご連絡いたします。", vi: "Lát nữa tôi xin liên lạc lại." }
              ]
            },
            {
              pattern: "V(て形)＋いただけますか／いただけませんか",
              meaning: "Có thể làm giúp tôi được không ạ?",
              explain: "Cách nhờ vả rất lịch sự. いただく là khiêm nhường của もらう; thể khả năng いただける + ますか/ませんか. いただけませんか lịch sự hơn いただけますか. Thường dùng với khách sạn, cấp trên, người lạ. Thân mật: ～てもらえますか/もらえませんか.",
              examples: [
                { jp: "代わりに温泉卵をお出ししましょうか。…お願いできますか。", vi: "Thay vào đó chúng tôi mang trứng onsen được chứ? … Nhờ anh được không ạ?" },
                { jp: "食事は牛肉と豚肉を使わないで作っていただけますか。", vi: "Bữa ăn có thể làm không dùng thịt bò, thịt lợn giúp tôi được không ạ?" },
                { jp: "プライベートのお風呂がついた部屋にしていただけませんか。", vi: "Có thể đổi sang phòng có bồn tắm riêng giúp tôi được không ạ?" }
              ]
            },
            {
              pattern: "～になります",
              meaning: "Là…, sẽ là… (cách nói lịch sự của nhân viên)",
              explain: "Trong ngành dịch vụ, nhân viên hay dùng Nになります thay cho Nです để nghe mềm mại, lịch sự: お食事は7時になります, こちらがお部屋になります. Ngoài ra còn nghĩa gốc 「trở thành」. Chú ý không lạm dụng khi nói về bản thân trong đời thường.",
              examples: [
                { jp: "お食事は、お刺身と、すき焼きと、天ぷらなどになります。", vi: "Bữa ăn gồm sashimi, sukiyaki, tempura, v.v. ạ." },
                { jp: "こちらがお部屋になります。", vi: "Đây là phòng của quý khách ạ." },
                { jp: "お会計は12,000円になります。", vi: "Tổng tiền là 12.000 yên ạ." }
              ]
            },
            {
              pattern: "～にもかかわらず",
              meaning: "Mặc dù… nhưng…",
              explain: "Diễn tả kết quả trái với mong đợi, trang trọng hơn ～のに. Nối: V/A-i thể thường + にもかかわらず; N/A-na + (である)にもかかわらず. Hay dùng trong văn viết, đánh giá, báo chí.",
              examples: [
                { jp: "客がたくさんいたにもかかわらず、フロントには二人しかいなかった。", vi: "Mặc dù rất đông khách nhưng ở lễ tân chỉ có hai người." },
                { jp: "雨にもかかわらず、たくさんの人が来ました。", vi: "Dù trời mưa, rất nhiều người đã đến." },
                { jp: "値段が高いにもかかわらず、サービスはよくなかった。", vi: "Dù giá đắt nhưng dịch vụ không tốt." }
              ]
            },
            {
              pattern: "お・ご～いただく",
              meaning: "Được quý khách làm… (khiêm nhường cao)",
              explain: "お + V(ます形) + いただく / ご + N + いただく: diễn tả việc mình được người được tôn trọng làm cho, hạ mình hơn ～ていただく. Thường trong văn phong dịch vụ: ご利用いただく, お越しいただく, お待ちいただく, ご理解いただく.",
              examples: [
                { jp: "三修館をお選びいただき、まことにありがとうございました。", vi: "Chân thành cảm ơn quý khách đã chọn Sanshuukan." },
                { jp: "少々お待ちいただけますか。", vi: "Xin quý khách vui lòng đợi một chút ạ." },
                { jp: "またのご利用をお待ちしております。", vi: "Chúng tôi mong được quý khách sử dụng dịch vụ lần sau." }
              ]
            },
            {
              pattern: "お～・ご～ (美化語・尊敬の接頭辞)",
              meaning: "Tiền tố lịch sự お/ご",
              explain: "お gắn với từ thuần Nhật (お部屋, お食事, お風呂, お名前), ご gắn với từ gốc Hán (ご案内, ご連絡, ご利用, ご家族). Có hai chức năng: tôn kính người nghe (お客様のお名前) và làm đẹp lời nói (お茶, お金). Một số ngoại lệ: お電話, お食事, お時間 (gốc Hán nhưng dùng お).",
              examples: [
                { jp: "お客様にご不快な思いをおかけしました。", vi: "Chúng tôi đã khiến quý khách khó chịu (xin lỗi)." },
                { jp: "お食事は、お部屋にお持ちします。", vi: "Bữa ăn chúng tôi sẽ mang lên phòng ạ." },
                { jp: "ご家族でごゆっくりお過ごしください。", vi: "Xin mời gia đình thong thả nghỉ ngơi." }
              ]
            },
            {
              pattern: "～ております／～でございます",
              meaning: "Đang… / là… (khiêm nhường, lịch sự cao)",
              explain: "ております là khiêm nhường của ています (おる thay cho いる); でございます là dạng lịch sự cao của です. Dùng trong dịch vụ, thư trang trọng, thông báo. Ví dụ: お待ちしております (chúng tôi đang chờ quý khách), こちらがメニューでございます.",
              examples: [
                { jp: "お客様のまたのお越しをお待ちしております。", vi: "Chúng tôi mong được đón quý khách lần nữa." },
                { jp: "おほめのことばをいただきまして、うれしいかぎりでございます。", vi: "Được quý khách khen ngợi, chúng tôi vô cùng vui mừng." },
                { jp: "本日は満室でございます。", vi: "Hôm nay đã hết phòng ạ." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "日本の旅館ははじめてです", vi: "Lần đầu tôi ở ryokan Nhật" },
            lines: [
              { s: "フロント", jp: "いらっしゃいませ。ご予約のお名前をお願いいたします。", vi: "Kính chào quý khách. Xin cho biết tên đặt phòng ạ." },
              { s: "ヨギ", jp: "ヨギ・シャルマと申します。", vi: "Tôi tên là Yogi Sharma." },
              { s: "フロント", jp: "シャルマ様ですね。お調べいたします。…はい、本日は和室のプランでございますね。", vi: "Quý khách Sharma ạ. Để tôi kiểm tra. …Vâng, hôm nay là gói phòng kiểu Nhật ạ." },
              { s: "ヨギ", jp: "あのう、日本の旅館ははじめてなんですが、お食事は何時になりますか。", vi: "Dạ, đây là lần đầu tôi ở ryokan Nhật, bữa ăn là mấy giờ ạ?" },
              { s: "フロント", jp: "お食事は7時になります。お部屋にお持ちいたします。", vi: "Bữa ăn lúc 7 giờ ạ. Chúng tôi sẽ mang lên phòng." },
              { s: "ヨギ", jp: "えーっと、実は、私、牛肉と豚肉が食べられないんです。食事は牛肉と豚肉を使わないで作っていただけますか。", vi: "Ừm, thực ra tôi không ăn được thịt bò và thịt lợn. Bữa ăn có thể làm không dùng hai loại đó được không ạ?" },
              { s: "フロント", jp: "かしこまりました。代わりに魚料理をお出ししましょうか。", vi: "Vâng, tôi hiểu rồi ạ. Thay vào đó chúng tôi mang món cá được chứ ạ?" },
              { s: "ヨギ", jp: "はい、お願いします。それから、そうですねえ…プライベートのお風呂がついた部屋にしていただけませんか。", vi: "Vâng, nhờ anh. Rồi, để xem… có thể đổi sang phòng có bồn tắm riêng giúp tôi được không ạ?" },
              { s: "フロント", jp: "申し訳ございません。本日は、露天風呂付きのお部屋は満室でございます。", vi: "Thành thật xin lỗi. Hôm nay phòng có bồn tắm ngoài trời đã kín ạ." },
              { s: "ヨギ", jp: "そうですか。では、大きいお風呂のほうは、何時まで入れますか。", vi: "Vậy à. Thế bồn tắm chung thì được vào đến mấy giờ ạ?" },
              { s: "フロント", jp: "夜12時までご利用いただけます。それでは、お部屋にご案内いたします。", vi: "Quý khách có thể dùng đến 12 giờ đêm ạ. Vậy, tôi xin dẫn quý khách lên phòng." }
            ]
          },
          reading: {
            title: { jp: "とても満足しました", vi: "Tôi rất hài lòng" },
            jp: "【三修館 口コミ】★★★★☆\n家族4人で2泊しました。\n露天風呂からの景色がすばらしく、朝は山、夜は星が見えて、とても満足しました。\nお湯はぬるくもなく熱くもなく、ちょうどよかったです。\n食事は地元の魚と野菜が中心で、鮮度がよく、子どもたちもよく食べました。\n女将さんの接客も丁寧で、浴衣の着方を教えていただきました。\nただ、客がたくさんいたにもかかわらず、フロントには二人しかいなかったので、チェックインに20分ほど待ちました。\nまた、値段のわりに部屋が少し古かったのが残念です。\nそれでも、全体としてはいい旅館だと思います。\nまた泊まりたいです。\n\n【旅館からの返信】\nこのたびは三修館をお選びいただき、まことにありがとうございました。\nお客様にご不快な思いをおかけしましたこと、お詫び申し上げます。\nおほめのことばをいただきまして、うれしいかぎりでございます。\nお客様のまたのお越しを、スタッフ一同お待ちしております。",
            vi: "【Sanshuukan – Đánh giá】★★★★☆\nGia đình tôi 4 người đã ở 2 đêm.\nPhong cảnh từ bồn tắm ngoài trời tuyệt đẹp, sáng thấy núi, tối thấy sao, tôi rất hài lòng.\nNước không quá ấm cũng không quá nóng, vừa phải.\nBữa ăn chủ yếu là cá và rau địa phương, rất tươi, bọn trẻ cũng ăn nhiều.\nBà chủ tiếp đón chu đáo, còn chỉ cho tôi cách mặc yukata.\nTuy nhiên, dù rất đông khách mà lễ tân chỉ có hai người nên tôi phải đợi khoảng 20 phút để nhận phòng.\nNgoài ra, so với giá tiền thì phòng hơi cũ, hơi tiếc.\nDù vậy, nhìn chung đây là ryokan tốt.\nTôi muốn ở lại lần nữa.\n\n【Phản hồi từ ryokan】\nChân thành cảm ơn quý khách đã chọn Sanshuukan lần này.\nChúng tôi xin lỗi vì đã khiến quý khách khó chịu.\nĐược quý khách khen ngợi, chúng tôi vô cùng vui mừng.\nToàn thể nhân viên mong được đón quý khách lần nữa."
          },
          kanji: [
            { k: "温", on: "オン", kun: "あたた(かい)", vi: "ấm", ex: "温泉（おんせん）: suối nước nóng" },
            { k: "泉", on: "セン", kun: "いずみ", vi: "suối", ex: "温泉（おんせん）: suối nước nóng" },
            { k: "過", on: "カ", kun: "す(ごす)、す(ぎる)", vi: "qua, trải qua", ex: "過ごす（すごす）: trải qua" },
            { k: "湯", on: "トウ", kun: "ゆ", vi: "nước nóng", ex: "お湯（おゆ）: nước nóng" },
            { k: "風", on: "フウ", kun: "かぜ", vi: "gió, phong", ex: "風呂（ふろ）: bồn tắm" },
            { k: "呂", on: "ロ", kun: "", vi: "(dùng trong 風呂)", ex: "露天風呂（ろてんぶろ）: bồn tắm ngoài trời" },
            { k: "接", on: "セツ", kun: "つ(ぐ)", vi: "tiếp", ex: "接客（せっきゃく）: tiếp khách" },
            { k: "泊", on: "ハク", kun: "と(まる)", vi: "trọ, nghỉ đêm", ex: "泊まる（とまる）: nghỉ lại; 2泊（にはく）: 2 đêm" },
            { k: "値", on: "チ", kun: "ね、あたい", vi: "giá trị", ex: "値段（ねだん）: giá" },
            { k: "段", on: "ダン", kun: "", vi: "bậc, đoạn", ex: "値段（ねだん）: giá" },
            { k: "宿", on: "シュク", kun: "やど", vi: "trọ, nhà nghỉ", ex: "宿泊（しゅくはく）: lưu trú" },
            { k: "申", on: "シン", kun: "もう(す)", vi: "thưa, nói", ex: "申し上げる（もうしあげる）: thưa (khiêm nhường)" }
          ],
          quiz: [
            { q: "Khiêm nhường ngữ của 「言う」 khi tự giới thiệu tên:", options: ["申す", "おっしゃる", "伺う", "参る"], answer: 0, explain: "「～と申します」 = tôi tên là…" },
            { q: "「ご案内（　　）。」 (xin hướng dẫn, khiêm nhường):", options: ["いたします", "なさいます", "されます", "いらっしゃいます"], answer: 0, explain: "ご + N + いたします là khiêm nhường ngữ." },
            { q: "Cách nhờ lịch sự nhất:", options: ["作っていただけませんか", "作ってくれる？", "作ってください", "作れ"], answer: 0, explain: "～ていただけませんか là cách nhờ lịch sự, hạ mình." },
            { q: "「お食事は7時（　　）。」 (nhân viên nói):", options: ["になります", "にします", "をします", "がなります"], answer: 0, explain: "Nになります: cách nói lịch sự trong dịch vụ." },
            { q: "「雨（　　）、たくさんの人が来ました。」", options: ["にもかかわらず", "にかかわって", "のおかげで", "によって"], answer: 0, explain: "～にもかかわらず = mặc dù…" },
            { q: "Khiêm nhường của 「見る」:", options: ["拝見する", "ご覧になる", "見られる", "お見になる"], answer: 0, explain: "拝見する là khiêm nhường; ご覧になる là kính ngữ." },
            { q: "「お待ちして（　　）。」 (chúng tôi đang chờ, khiêm nhường):", options: ["おります", "います", "あります", "ございます"], answer: 0, explain: "～ております = khiêm nhường của ～ています." },
            { q: "「宿泊」 đọc là:", options: ["しゅくはく", "やどとまり", "しゅくぱく", "じゅくはく"], answer: 0, explain: "宿泊（しゅくはく）= lưu trú." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 5 ===================== */
    {
      num: 5,
      title: { jp: "最近どう？", vi: "Dạo này thế nào?", en: "How have you been lately?" },
      culture: { title: "話の展開を予測する・知らないことばを簡単なことばで言う", vi: "Khi bạn bè gặp lại, người Nhật hỏi 「最近どう？」 và kể tin gần đây (近況) của mình. Khi nghe tin, họ dự đoán diễn biến bằng 「それで？」「で、どうなったの？」. Thư từ trang trọng kể近況 bắt đầu bằng lời hỏi thăm sức khoẻ, kết bằng 「お体に気をつけてお過ごしください」. Khi quên từ khó, hãy diễn đạt bằng từ đơn giản đã biết." },
      lessons: [
        {
          num: 5,
          title: { jp: "最近どう？", romaji: "Saikin doo?", vi: "Dạo này thế nào?" },
          cando: [
            "Nghe người quen kể về sự việc gần đây và hiểu đại khái chuyện gì đã xảy ra.",
            "Hỏi và kể cho bạn về tình hình gần đây của nhau, nói về chủ đề chung.",
            "Kể khá chi tiết về tình hình, sự việc gần đây của mình: chuyện gì, thế nào.",
            "Đọc thư của người quen và hiểu hầu hết nội dung về tình hình gần đây của họ.",
            "Viết email báo tin gần đây của mình cho người quen."
          ],
          parts: [
            { num: 1, title: { jp: "ねえ、聞いて聞いて", vi: "Này, nghe này nghe này" }, cando: "Nghe người quen kể việc gần đây và hiểu đại khái. Chiến lược: dự đoán diễn biến câu chuyện." },
            { num: 2, title: { jp: "最近、仕事が忙しくて…", vi: "Dạo này công việc bận quá…" }, cando: "Hỏi và kể tình hình gần đây với bạn, nói về chủ đề chung. Chiến lược: nói từ khó bằng từ đơn giản đã biết." },
            { num: 3, title: { jp: "最近、ヨガにはまってるんです", vi: "Dạo này tôi mê yoga" }, cando: "Kể khá chi tiết về tình hình và sự việc gần đây của mình." },
            { num: 4, title: { jp: "わが家の近況ですが…", vi: "Tình hình nhà tôi gần đây…" }, cando: "Đọc thư người quen, hiểu hầu hết về tình hình gần đây. Chiến lược: chú ý phần có thông tin mới." },
            { num: 5, title: { jp: "お元気ですか", vi: "Bạn có khoẻ không?" }, cando: "Viết email báo tin gần đây cho người quen." }
          ],
          vocab: [
            { jp: "最近", kana: "さいきん", romaji: "saikin", vi: "gần đây", type: "n" },
            { jp: "近況", kana: "きんきょう", romaji: "kinkyoo", vi: "tình hình gần đây", type: "n" },
            { jp: "わが家", kana: "わがや", romaji: "wagaya", vi: "nhà tôi, gia đình tôi", type: "n" },
            { jp: "暮らす", kana: "くらす", romaji: "kurasu", vi: "sống, sinh sống", type: "v" },
            { jp: "洗濯する", kana: "せんたくする", romaji: "sentaku suru", vi: "giặt giũ", type: "v" },
            { jp: "準備する", kana: "じゅんびする", romaji: "junbi suru", vi: "chuẩn bị", type: "v" },
            { jp: "退職する", kana: "たいしょくする", romaji: "taishoku suru", vi: "nghỉ việc, nghỉ hưu", type: "v" },
            { jp: "自由", kana: "じゆう", romaji: "jiyuu", vi: "tự do", type: "adj-na" },
            { jp: "美術館", kana: "びじゅつかん", romaji: "bijutsukan", vi: "bảo tàng mỹ thuật", type: "n" },
            { jp: "次", kana: "つぎ", romaji: "tsugi", vi: "tiếp theo", type: "n" },
            { jp: "連絡する", kana: "れんらくする", romaji: "renraku suru", vi: "liên lạc", type: "v" },
            { jp: "はまる", kana: "はまる", romaji: "hamaru", vi: "mê, nghiện (thứ gì)", type: "v" },
            { jp: "ヨガ", kana: "ヨガ", romaji: "yoga", vi: "yoga", type: "n" },
            { jp: "転勤", kana: "てんきん", romaji: "tenkin", vi: "chuyển công tác", type: "n" },
            { jp: "引っ越す", kana: "ひっこす", romaji: "hikkosu", vi: "chuyển nhà", type: "v" },
            { jp: "入学する", kana: "にゅうがくする", romaji: "nyuugaku suru", vi: "nhập học", type: "v" },
            { jp: "卒業する", kana: "そつぎょうする", romaji: "sotsugyoo suru", vi: "tốt nghiệp", type: "v" },
            { jp: "赤ちゃん", kana: "あかちゃん", romaji: "akachan", vi: "em bé", type: "n" },
            { jp: "生まれる", kana: "うまれる", romaji: "umareru", vi: "được sinh ra", type: "v" },
            { jp: "シンガポール", kana: "シンガポール", romaji: "Shingapooru", vi: "Singapore", type: "n" },
            { jp: "ジャカルタ", kana: "ジャカルタ", romaji: "Jakaruta", vi: "Jakarta", type: "n" },
            { jp: "浸かる", kana: "つかる", romaji: "tsukaru", vi: "ngập (nước)", type: "v" },
            { jp: "大変", kana: "たいへん", romaji: "taihen", vi: "vất vả, nghiêm trọng", type: "adj-na" },
            { jp: "忙しい", kana: "いそがしい", romaji: "isogashii", vi: "bận", type: "adj-i" },
            { jp: "うわさ", kana: "うわさ", romaji: "uwasa", vi: "tin đồn", type: "n" },
            { jp: "決まる", kana: "きまる", romaji: "kimaru", vi: "được quyết định", type: "v" },
            { jp: "決める", kana: "きめる", romaji: "kimeru", vi: "quyết định", type: "v" },
            { jp: "元気", kana: "げんき", romaji: "genki", vi: "khoẻ mạnh", type: "adj-na" },
            { jp: "体", kana: "からだ", romaji: "karada", vi: "cơ thể, sức khoẻ", type: "n" },
            { jp: "気をつける", kana: "きをつける", romaji: "ki o tsukeru", vi: "chú ý, giữ gìn", type: "expr" },
            { jp: "通う", kana: "かよう", romaji: "kayou", vi: "đi học/đi làm đều đặn", type: "v" },
            { jp: "教室", kana: "きょうしつ", romaji: "kyooshitsu", vi: "lớp học", type: "n" },
            { jp: "孫", kana: "まご", romaji: "mago", vi: "cháu", type: "n" },
            { jp: "夫", kana: "おっと", romaji: "otto", vi: "chồng", type: "n" },
            { jp: "妻", kana: "つま", romaji: "tsuma", vi: "vợ", type: "n" },
            { jp: "ほとんど", kana: "ほとんど", romaji: "hotondo", vi: "hầu hết", type: "adv" },
            { jp: "久しぶり", kana: "ひさしぶり", romaji: "hisashiburi", vi: "lâu rồi (mới gặp)", type: "n" }
          ],
          grammar: [
            {
              pattern: "～らしい",
              meaning: "Nghe nói là…, có vẻ là… (dựa vào thông tin nghe được)",
              explain: "らしい diễn tả suy đoán dựa trên thông tin từ người khác hoặc dấu hiệu khách quan, gần với ～そうだ (truyền đạt) nhưng người nói có phần tin đó là thật. Nối: V/A-i thể thường + らしい; N/A-na + らしい (không だ). Còn nghĩa 「đúng chất」: 男らしい, 春らしい.",
              examples: [
                { jp: "ジャカルタは大変だったらしいよ。", vi: "Nghe nói Jakarta đã rất vất vả." },
                { jp: "田中さん、来月結婚するらしいです。", vi: "Nghe nói anh Tanaka tháng sau kết hôn." },
                { jp: "あの店、おいしいらしいから、行ってみよう。", vi: "Nghe nói quán đó ngon, đi thử đi." }
              ]
            },
            {
              pattern: "～って",
              meaning: "Nghe nói…, …ấy mà (trích dẫn, chủ đề thân mật)",
              explain: "って trong văn nói có nhiều chức năng: (1) trích dẫn thay cho と/と言っていた: 車が水に浸かっちゃったって = nghe nói xe bị ngập; (2) nêu chủ đề thay cho は: 最近って忙しい?; (3) hỏi lại: ヨガって? Cuối câu って = 「nghe nói」, 「người ta bảo」.",
              examples: [
                { jp: "車が水に浸かっちゃったって。", vi: "Nghe nói xe bị ngập nước rồi." },
                { jp: "山田さん、来年転勤だって。", vi: "Nghe nói anh Yamada năm sau chuyển công tác." },
                { jp: "ヨガって、むずかしい？", vi: "Yoga ấy, có khó không?" }
              ]
            },
            {
              pattern: "V(辞書形)＋ことになる／ことにする",
              meaning: "Được quyết định là… / Tự quyết định là…",
              explain: "Vことになる: việc được quyết định bởi hoàn cảnh, tổ chức, người khác (không do ý chí mình): 転勤することになった. Vことにする: tự mình quyết định: ジムに通うことにした. Dạng ことになっている: quy định, lịch đã định. Phủ định: Vないことにする (quyết định không làm).",
              examples: [
                { jp: "来年、子どもが小学校に入学することになった。", vi: "Năm sau con tôi sẽ vào tiểu học (đã được định)." },
                { jp: "シンガポールに行くことになった。", vi: "Tôi được cử đi Singapore." },
                { jp: "また働くことにした。", vi: "Tôi quyết định đi làm lại." }
              ]
            },
            {
              pattern: "～だっけ",
              meaning: "…nhỉ? …ấy nhỉ? (xác nhận lại điều đã quên)",
              explain: "だっけ dùng khi muốn xác nhận lại thông tin mình từng biết nhưng không nhớ rõ. Nối: N/A-na + だっけ; V/A-i thể thường + (ん)だっけ hoặc thể quá khứ + っけ (行ったっけ). Rất thân mật, dùng với bạn bè hoặc tự hỏi mình. Lịch sự hơn: でしたっけ, ましたっけ.",
              examples: [
                { jp: "赤ちゃんは何歳になるんだっけ？", vi: "Em bé mấy tuổi rồi ấy nhỉ?" },
                { jp: "会議は何時からだっけ？", vi: "Cuộc họp mấy giờ bắt đầu ấy nhỉ?" },
                { jp: "田中さん、今、どこに住んでいるんでしたっけ。", vi: "Anh Tanaka giờ sống ở đâu ấy nhỉ?" }
              ]
            },
            {
              pattern: "～ようだ",
              meaning: "Có vẻ như… (suy đoán dựa trên quan sát, văn viết)",
              explain: "ようだ diễn tả suy đoán của người nói dựa trên quan sát hoặc cảm nhận, trang trọng hơn みたいだ. Nối: V/A-i thể thường + ようだ; N + のようだ; A-na + なようだ. Trong thư từ: 今いろいろ準備しているようです. Dạng bổ nghĩa: ～ような N, ～ように V.",
              examples: [
                { jp: "今いろいろ準備しているようです。", vi: "Có vẻ hiện giờ đang chuẩn bị nhiều thứ." },
                { jp: "息子は新しい仕事に満足しているようです。", vi: "Con trai tôi có vẻ hài lòng với công việc mới." },
                { jp: "外は雨が降っているようだ。", vi: "Bên ngoài hình như đang mưa." }
              ]
            },
            {
              pattern: "N ばかり",
              meaning: "Toàn là N, chỉ N (hơi phê phán)",
              explain: "Nばかり diễn tả 「chỉ toàn…」, thường mang sắc thái người nói cảm thấy quá nhiều, không hài lòng. Với động từ: Vてばかりいる (cứ làm mãi): テレビを見てばかりいる. Khác với だけ (chỉ, trung tính), ばかり nhấn mạnh số lượng/tần suất lớn.",
              examples: [
                { jp: "テレビばかり見ています。", vi: "Cứ xem tivi suốt." },
                { jp: "最近、忙しくて、コンビニの食べ物ばかり食べています。", vi: "Dạo này bận quá, toàn ăn đồ cửa hàng tiện lợi." },
                { jp: "夫は休みの日、寝てばかりいます。", vi: "Chồng tôi ngày nghỉ chỉ ngủ suốt." }
              ]
            },
            {
              pattern: "V(ます形)＋たがる",
              meaning: "(Người thứ ba) muốn làm…",
              explain: "～たい chỉ dùng cho mong muốn của bản thân (hoặc hỏi người đối diện). Khi nói về mong muốn của người thứ ba quan sát được, dùng Vたがる (chia như động từ nhóm 1: たがっている, たがらない). Ví dụ: 娘は留学したがっている. Tương tự: ほしい → ほしがる.",
              examples: [
                { jp: "いろいろ話を聞きたがるのですが、私はよく知らなくて…。", vi: "Nó cứ muốn nghe đủ chuyện nhưng tôi lại không biết rõ…" },
                { jp: "息子は海外で働きたがっています。", vi: "Con trai tôi muốn làm việc ở nước ngoài." },
                { jp: "子どもは新しいゲームをほしがっています。", vi: "Bọn trẻ muốn có game mới." }
              ]
            },
            {
              pattern: "お・ご＋V(ます形/N)＋ください",
              meaning: "Xin hãy… (kính ngữ mềm hơn ～てください)",
              explain: "お + V(ます形) + ください / ご + N + ください là cách yêu cầu lịch sự, tôn kính hơn ～てください. Ví dụ: お過ごしください, お入りください, ご連絡ください, ご注意ください. Dùng với khách, cấp trên, trong thư trang trọng. Không dùng với động từ 1 âm tiết (見る → ご覧ください, 来る → お越しください).",
              examples: [
                { jp: "お体に気をつけてお過ごしください。", vi: "Xin hãy giữ gìn sức khoẻ." },
                { jp: "ぜひご連絡ください。", vi: "Nhất định hãy liên lạc với tôi." },
                { jp: "どうぞお入りください。", vi: "Xin mời vào." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "最近、仕事が忙しくて…", vi: "Dạo này công việc bận quá…" },
            lines: [
              { s: "ゆき", jp: "ひろし、久しぶり！最近どう？", vi: "Hiroshi, lâu quá không gặp! Dạo này thế nào?" },
              { s: "ひろし", jp: "うーん、最近、仕事が忙しくて…。来月からシンガポールに行くことになったんだ。", vi: "Ừm, dạo này công việc bận quá… Tháng sau tôi được cử sang Singapore." },
              { s: "ゆき", jp: "えっ、転勤？ジャカルタからシンガポールに？", vi: "Hả, chuyển công tác? Từ Jakarta sang Singapore á?" },
              { s: "ひろし", jp: "そう。ジャカルタは大変だったらしいって聞いてたから、ちょっと安心してる。", vi: "Ừ. Nghe nói Jakarta vất vả lắm nên cũng hơi yên tâm." },
              { s: "ゆき", jp: "ねえ、聞いて聞いて。うち、赤ちゃんが生まれたの。", vi: "Này, nghe này nghe này. Nhà tôi mới có em bé." },
              { s: "ひろし", jp: "えっ、本当？おめでとう！赤ちゃんは何か月になるんだっけ？", vi: "Hả, thật à? Chúc mừng nhé! Em bé mấy tháng rồi ấy nhỉ?" },
              { s: "ゆき", jp: "3か月。毎日、洗濯ばかりしてるよ。夜もほとんど寝られないし。", vi: "3 tháng. Ngày nào cũng giặt giũ suốt. Đêm cũng hầu như không ngủ được." },
              { s: "ひろし", jp: "大変だね。でも、楽しそう。", vi: "Vất vả nhỉ. Nhưng trông vui đấy." },
              { s: "ゆき", jp: "うん。それで、来年からまた働くことにしたんだ。保育園も決まったし。", vi: "Ừ. Thế nên năm sau tôi quyết định đi làm lại. Nhà trẻ cũng đã định rồi." },
              { s: "ひろし", jp: "そうなんだ。ところで、田中さん、退職したって聞いたけど、本当？", vi: "Vậy à. Nhân tiện, nghe nói anh Tanaka nghỉ việc rồi, thật không?" },
              { s: "ゆき", jp: "うん、本当らしいよ。今は自由に美術館めぐりをしてるって。", vi: "Ừ, hình như thật đấy. Nghe nói giờ đang thong thả đi thăm các bảo tàng." },
              { s: "ひろし", jp: "いいなあ。じゃあ、次に会うときは、僕もシンガポールの話をするよ。", vi: "Thích nhỉ. Vậy lần sau gặp, tôi cũng sẽ kể chuyện Singapore nhé." }
            ]
          },
          reading: {
            title: { jp: "わが家の近況ですが…", vi: "Tình hình nhà tôi gần đây…" },
            jp: "山本先生\n\nお元気ですか。ご無沙汰しておりますが、いかがお過ごしでしょうか。\nわが家の近況ですが、今年の春、夫が退職しました。\n今いろいろ準備しているようですが、来年から田舎で野菜を作りながら暮らしたいと言っています。\n私は相変わらず、週に3回、日本語教室に通っています。\n最近はヨガにもはまっていて、朝早く起きるようになりました。\n娘は来年、小学校に入学することになり、毎日ランドセルの話ばかりしています。\n息子はシンガポールの大学に行きたがっているのですが、私はよく知らなくて、心配です。\n先生は、相変わらず美術館めぐりをなさっているのでしょうか。\n次に日本に帰ったときには、ぜひお会いしたいと思っています。\nまた連絡いたします。\nお体に気をつけてお過ごしください。\n\nマリア",
            vi: "Kính gửi cô Yamamoto,\n\nCô có khoẻ không ạ? Lâu rồi em chưa liên lạc, cô vẫn khoẻ chứ ạ?\nVề tình hình nhà em gần đây, mùa xuân năm nay chồng em đã nghỉ hưu.\nAnh ấy có vẻ đang chuẩn bị nhiều thứ, bảo từ năm sau muốn về quê vừa trồng rau vừa sống.\nEm vẫn như cũ, tuần 3 buổi đi lớp tiếng Nhật.\nGần đây em còn mê yoga, nên đã dậy sớm hơn.\nCon gái em năm sau vào tiểu học, ngày nào cũng chỉ nói chuyện cặp sách.\nCon trai thì muốn đi học đại học ở Singapore, nhưng em không rõ lắm nên hơi lo.\nCô vẫn đi thăm các bảo tàng như trước chứ ạ?\nLần sau về Nhật, em rất muốn được gặp cô.\nEm sẽ liên lạc lại.\nCô giữ gìn sức khoẻ nhé.\n\nMaria"
          },
          kanji: [
            { k: "暮", on: "ボ", kun: "く(らす)", vi: "sống, chiều tối", ex: "暮らす（くらす）: sinh sống" },
            { k: "洗", on: "セン", kun: "あら(う)", vi: "rửa, giặt", ex: "洗濯（せんたく）: giặt giũ" },
            { k: "濯", on: "タク", kun: "", vi: "giặt", ex: "洗濯する（せんたくする）: giặt" },
            { k: "準", on: "ジュン", kun: "", vi: "chuẩn", ex: "準備（じゅんび）: chuẩn bị" },
            { k: "備", on: "ビ", kun: "そな(える)", vi: "chuẩn bị, trang bị", ex: "準備する（じゅんびする）: chuẩn bị" },
            { k: "退", on: "タイ", kun: "しりぞ(く)", vi: "lùi, rút", ex: "退職（たいしょく）: nghỉ việc" },
            { k: "職", on: "ショク", kun: "", vi: "chức, việc", ex: "退職する（たいしょくする）: nghỉ việc" },
            { k: "自", on: "ジ", kun: "みずか(ら)", vi: "tự", ex: "自由（じゆう）: tự do" },
            { k: "由", on: "ユウ、ユ", kun: "よし", vi: "do, lý do", ex: "自由（じゆう）: tự do" },
            { k: "美", on: "ビ", kun: "うつく(しい)", vi: "đẹp", ex: "美術館（びじゅつかん）: bảo tàng mỹ thuật" },
            { k: "術", on: "ジュツ", kun: "", vi: "thuật", ex: "美術館（びじゅつかん）: bảo tàng mỹ thuật" },
            { k: "次", on: "ジ", kun: "つぎ", vi: "tiếp theo", ex: "次（つぎ）: tiếp theo" },
            { k: "連", on: "レン", kun: "つ(れる)", vi: "liên", ex: "連絡（れんらく）: liên lạc" },
            { k: "絡", on: "ラク", kun: "から(む)", vi: "lạc, quấn", ex: "連絡する（れんらくする）: liên lạc" }
          ],
          quiz: [
            { q: "「ジャカルタは大変だった（　　）よ。」 (nghe nói):", options: ["らしい", "ようだ", "そうな", "みたいな"], answer: 0, explain: "～らしい = nghe nói, dựa vào thông tin nghe được." },
            { q: "「シンガポールに行く（　　）。」 (được công ty cử đi):", options: ["ことになった", "ことにした", "ようにした", "ことがある"], answer: 0, explain: "Vことになる: do hoàn cảnh/người khác quyết định." },
            { q: "「また働く（　　）。」 (tự quyết định đi làm lại):", options: ["ことにした", "ことになった", "ことがある", "ようになる"], answer: 0, explain: "Vことにする: tự mình quyết định." },
            { q: "「赤ちゃんは何歳になるん（　　）？」 (xác nhận lại điều đã quên):", options: ["だっけ", "だろう", "でしょう", "かな"], answer: 0, explain: "～だっけ = …ấy nhỉ? (xác nhận lại)." },
            { q: "「息子は海外で働き（　　）います。」 (người thứ ba muốn):", options: ["たがって", "たくて", "たいで", "ほしくて"], answer: 0, explain: "Vたがる dùng cho mong muốn của người thứ ba." },
            { q: "「テレビ（　　）見ています。」 (toàn xem tivi, phê phán):", options: ["ばかり", "だけ", "しか", "ほど"], answer: 0, explain: "Nばかり = chỉ toàn N (hàm ý quá nhiều)." },
            { q: "「お体に気をつけて（　　）ください。」", options: ["お過ごし", "過ごして", "お過ごして", "ご過ごし"], answer: 0, explain: "お + V(ます形) + ください = kính ngữ của ～てください." },
            { q: "「退職」 nghĩa là:", options: ["nghỉ việc, nghỉ hưu", "nhập học", "chuyển công tác", "xin việc"], answer: 0, explain: "退職（たいしょく）= nghỉ việc." }
          ]
        }
      ]
    }
  ]
});
