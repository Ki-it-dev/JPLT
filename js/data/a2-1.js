/* Marugoto Sơ cấp 1 (Elementary 1, A2) — Topic 1-5 */
MARUGOTO.addLevel({
  id: "a2-1",
  order: 2,
  code: "A2",
  name: "Sơ cấp 1",
  nameJp: "初級1",
  nameEn: "Elementary 1",
  color: "#2a7f62",
  description: "Mở rộng từ A1: nói về gia đình, sở thích, mùa và thời tiết, thị trấn, hẹn gặp, học ngoại ngữ, ăn ngoài trời, công tác, sức khoẻ và chúc mừng. Bắt đầu dùng kanji trong câu.",
  topics: [
    /* ================= TOPIC 1 ================= */
    {
      num: 1,
      title: { jp: "私と かぞく", vi: "Tôi và gia đình", en: "My family and myself" },
      culture: {
        title: "はじめて 会った 人と 話すこと",
        vi: "Khi gặp người Nhật lần đầu, người ta thường hỏi về nơi ở, công việc, sở thích; ít khi hỏi tuổi, tình trạng hôn nhân hay thu nhập. Hỏi về gia đình thì nên hỏi chung chung (何人 かぞくですか) trước khi hỏi chi tiết. Nhắc đến vợ/chồng/con của người khác phải dùng dạng kính ngữ (ごしゅじん、おくさん、お子さん)."
      },
      lessons: [
        {
          num: 1,
          title: { jp: "東京に すんでいます", romaji: "Tookyoo ni sunde imasu", vi: "Tôi sống ở Tokyo" },
          cando: [
            "Nói được mình sống ở đâu, làm việc ở công ty nào.",
            "Nói được mình đi làm bằng phương tiện gì.",
            "Giới thiệu đơn giản về gia đình và họ hàng.",
            "Đọc hiểu email ngắn của người thân kể về cuộc sống."
          ],
          vocab: [
            { jp: "私", kana: "わたし", romaji: "watashi", vi: "tôi", type: "n" },
            { jp: "かぞく", kana: "かぞく", romaji: "kazoku", vi: "gia đình", type: "n" },
            { jp: "しんせき", kana: "しんせき", romaji: "shinseki", vi: "họ hàng", type: "n" },
            { jp: "父", kana: "ちち", romaji: "chichi", vi: "bố (của tôi)", type: "n" },
            { jp: "母", kana: "はは", romaji: "haha", vi: "mẹ (của tôi)", type: "n" },
            { jp: "お父さん", kana: "おとうさん", romaji: "otoosan", vi: "bố (của người khác)", type: "n" },
            { jp: "お母さん", kana: "おかあさん", romaji: "okaasan", vi: "mẹ (của người khác)", type: "n" },
            { jp: "子ども", kana: "こども", romaji: "kodomo", vi: "con, trẻ con", type: "n" },
            { jp: "むすこ", kana: "むすこ", romaji: "musuko", vi: "con trai (của tôi)", type: "n" },
            { jp: "むすめ", kana: "むすめ", romaji: "musume", vi: "con gái (của tôi)", type: "n" },
            { jp: "おっと", kana: "おっと", romaji: "otto", vi: "chồng (của tôi)", type: "n" },
            { jp: "つま", kana: "つま", romaji: "tsuma", vi: "vợ (của tôi)", type: "n" },
            { jp: "そふ", kana: "そふ", romaji: "sofu", vi: "ông (của tôi)", type: "n" },
            { jp: "そぼ", kana: "そぼ", romaji: "sobo", vi: "bà (của tôi)", type: "n" },
            { jp: "まご", kana: "まご", romaji: "mago", vi: "cháu (của ông bà)", type: "n" },
            { jp: "おじ", kana: "おじ", romaji: "oji", vi: "chú, bác, cậu", type: "n" },
            { jp: "おば", kana: "おば", romaji: "oba", vi: "cô, dì, bác gái", type: "n" },
            { jp: "いとこ", kana: "いとこ", romaji: "itoko", vi: "anh chị em họ", type: "n" },
            { jp: "男の人", kana: "おとこのひと", romaji: "otoko no hito", vi: "người đàn ông", type: "n" },
            { jp: "女の人", kana: "おんなのひと", romaji: "onna no hito", vi: "người phụ nữ", type: "n" },
            { jp: "何人", kana: "なんにん", romaji: "nan-nin", vi: "mấy người", type: "counter" },
            { jp: "東京", kana: "とうきょう", romaji: "Tookyoo", vi: "Tokyo", type: "n" },
            { jp: "すんでいます", kana: "すんでいます", romaji: "sunde imasu", vi: "đang sống (ở)", type: "v" },
            { jp: "はたらいています", kana: "はたらいています", romaji: "hataraite imasu", vi: "đang làm việc (ở)", type: "v" },
            { jp: "かいしゃ", kana: "かいしゃ", romaji: "kaisha", vi: "công ty", type: "n" },
            { jp: "でんしゃ", kana: "でんしゃ", romaji: "densha", vi: "tàu điện", type: "n" },
            { jp: "バス", kana: "バス", romaji: "basu", vi: "xe buýt", type: "n" },
            { jp: "じてんしゃ", kana: "じてんしゃ", romaji: "jitensha", vi: "xe đạp", type: "n" },
            { jp: "くるま", kana: "くるま", romaji: "kuruma", vi: "ô tô", type: "n" },
            { jp: "いっしょに", kana: "いっしょに", romaji: "issho ni", vi: "cùng nhau", type: "adv" }
          ],
          grammar: [
            {
              pattern: "N（địa điểm）に すんでいます",
              meaning: "Sống ở N",
              explain: "Động từ すみます (sống) luôn dùng ở dạng 〜ています để chỉ trạng thái đang sinh sống. Địa điểm đi với trợ từ に. Ở Sơ cấp 1, chủ ngữ 私は thường được lược bỏ khi đã rõ.",
              examples: [
                { jp: "私は 東京に すんでいます。", vi: "Tôi sống ở Tokyo." },
                { jp: "父と 母は 大阪に すんでいます。", vi: "Bố mẹ tôi sống ở Osaka." },
                { jp: "どこに すんでいますか。", vi: "Bạn sống ở đâu?" }
              ]
            },
            {
              pattern: "N（nơi làm việc）で はたらいています",
              meaning: "Đang làm việc ở N",
              explain: "はたらきます (làm việc) ở dạng 〜ています diễn tả công việc hiện tại. Nơi làm việc đi với trợ từ で (chỉ nơi diễn ra hành động), khác với に của すんでいます.",
              examples: [
                { jp: "でんしゃの かいしゃで はたらいています。", vi: "Tôi làm ở công ty đường sắt." },
                { jp: "母は びょういんで はたらいています。", vi: "Mẹ tôi làm việc ở bệnh viện." },
                { jp: "どこで はたらいていますか。", vi: "Bạn làm việc ở đâu?" }
              ]
            },
            {
              pattern: "N（nơi）まで N（phương tiện）で 行きます",
              meaning: "Đi đến N bằng phương tiện N",
              explain: "まで chỉ điểm đến (đến tận), で chỉ phương tiện. Đi bộ thì nói あるいて 行きます (không dùng で).",
              examples: [
                { jp: "かいしゃまで でんしゃで 行きます。", vi: "Tôi đi đến công ty bằng tàu điện." },
                { jp: "学校まで じてんしゃで 行きます。", vi: "Tôi đi đến trường bằng xe đạp." },
                { jp: "えきまで あるいて 行きます。", vi: "Tôi đi bộ đến ga." }
              ]
            },
            {
              pattern: "Lược bỏ chủ ngữ",
              meaning: "東京に すんでいます。(= Tôi sống ở Tokyo.)",
              explain: "Trong hội thoại tiếng Nhật, khi đã rõ đang nói về ai thì chủ ngữ (私は, あなたは) thường được bỏ. Khi hỏi người khác cũng chỉ cần nói どこに すんでいますか mà không cần あなたは.",
              examples: [
                { jp: "A：どこに すんでいますか。 B：東京に すんでいます。", vi: "A: Bạn sống ở đâu? B: (Tôi) sống ở Tokyo." },
                { jp: "何人 かぞくですか。…4人です。", vi: "Gia đình bạn mấy người? ... 4 người." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "どこに すんでいますか", vi: "Bạn sống ở đâu?" },
            lines: [
              { s: "たなか", jp: "カーラさんは どこに すんでいますか。", vi: "Carla sống ở đâu vậy?" },
              { s: "カーラ", jp: "東京に すんでいます。たなかさんは？", vi: "Tôi sống ở Tokyo. Còn anh Tanaka?" },
              { s: "たなか", jp: "私は さいたまに すんでいます。かいしゃは 東京です。", vi: "Tôi sống ở Saitama. Công ty thì ở Tokyo." },
              { s: "カーラ", jp: "そうですか。かいしゃまで 何で 行きますか。", vi: "Vậy à. Anh đi đến công ty bằng gì?" },
              { s: "たなか", jp: "でんしゃで 行きます。1時間ぐらいです。", vi: "Tôi đi tàu điện. Khoảng 1 tiếng." },
              { s: "カーラ", jp: "たいへんですね。どこで はたらいていますか。", vi: "Vất vả nhỉ. Anh làm việc ở đâu?" },
              { s: "たなか", jp: "でんしゃの かいしゃで はたらいています。", vi: "Tôi làm ở công ty đường sắt." },
              { s: "カーラ", jp: "かぞくは 何人ですか。", vi: "Gia đình anh mấy người?" },
              { s: "たなか", jp: "4人です。つまと 子どもが 2人 います。", vi: "4 người. Vợ tôi và 2 đứa con." }
            ]
          },
          reading: {
            title: { jp: "まごからの メール", vi: "Email từ cháu" },
            jp: "おばあちゃん、元気ですか。\n私は 今、東京に すんでいます。\nコンピューターの かいしゃで はたらいています。\nかいしゃまで でんしゃで 行きます。30分ぐらいです。\nかいしゃの 人は みんな しんせつです。\n来月、大阪に 帰ります。いっしょに ごはんを 食べましょう。\nけんじ",
            vi: "Bà ơi, bà có khoẻ không?\nCháu hiện đang sống ở Tokyo.\nCháu làm việc ở một công ty máy tính.\nCháu đi tàu điện đến công ty, khoảng 30 phút.\nMọi người ở công ty đều tốt bụng.\nTháng sau cháu về Osaka. Mình cùng ăn cơm nhé.\nKenji"
          },
          kanji: [
            { k: "私", on: "シ", kun: "わたし", vi: "tôi", ex: "私（わたし）: tôi" },
            { k: "父", on: "フ", kun: "ちち", vi: "bố", ex: "父（ちち）: bố tôi" },
            { k: "母", on: "ボ", kun: "はは", vi: "mẹ", ex: "母（はは）: mẹ tôi" },
            { k: "子", on: "シ", kun: "こ", vi: "con, trẻ", ex: "子ども（こども）: trẻ con" },
            { k: "男", on: "ダン", kun: "おとこ", vi: "nam", ex: "男の人（おとこのひと）: người đàn ông" },
            { k: "女", on: "ジョ", kun: "おんな", vi: "nữ", ex: "女の人（おんなのひと）: người phụ nữ" },
            { k: "人", on: "ジン、ニン", kun: "ひと", vi: "người", ex: "人（ひと）: người、何人（なんにん）: mấy người" },
            { k: "何", on: "カ", kun: "なに、なん", vi: "gì, mấy", ex: "何人（なんにん）: mấy người" }
          ],
          quiz: [
            { q: "「はたらいています」 có nghĩa là gì?", options: ["đang làm việc", "đang sống", "đang học", "đang đi"], answer: 0, explain: "はたらきます = làm việc → はたらいています = đang làm việc (ở đâu)." },
            { q: "東京（　）すんでいます。", options: ["に", "で", "を", "へ"], answer: 0, explain: "Nơi sinh sống dùng trợ từ に với すんでいます." },
            { q: "かいしゃ（　）はたらいています。", options: ["で", "に", "と", "から"], answer: 0, explain: "Nơi làm việc (nơi diễn ra hành động) dùng で." },
            { q: "かいしゃまで でんしゃ（　）行きます。", options: ["で", "に", "を", "は"], answer: 0, explain: "Phương tiện đi lại dùng で." },
            { q: "Từ nào dùng để nói về MẸ của người khác?", options: ["お母さん", "母", "はは", "そぼ"], answer: 0, explain: "母/はは là mẹ của mình; お母さん là mẹ của người khác (hoặc gọi mẹ mình trong nhà)." },
            { q: "「何人 かぞくですか」 nghĩa là gì?", options: ["Gia đình bạn mấy người?", "Bạn là người nước nào?", "Bạn mấy tuổi?", "Bạn sống ở đâu?"], answer: 0, explain: "何人（なんにん）= mấy người." },
            { q: "「まご」 là ai?", options: ["cháu (của ông bà)", "anh chị em họ", "chú, bác", "vợ"], answer: 0, explain: "まご = cháu nội/ngoại; いとこ = anh chị em họ." }
          ]
        },
        {
          num: 2,
          title: { jp: "しゅみは クラシックを 聞くことです", romaji: "Shumi wa kurashikku o kiku koto desu", vi: "Sở thích của tôi là nghe nhạc cổ điển" },
          cando: [
            "Nói được sở thích của mình bằng mẫu 〜ことです.",
            "Kể về những việc thường làm khi còn nhỏ, khi còn trẻ.",
            "Nói về việc mình làm khi rảnh.",
            "Viết đoạn ngắn giới thiệu sở thích."
          ],
          vocab: [
            { jp: "しゅみ", kana: "しゅみ", romaji: "shumi", vi: "sở thích", type: "n" },
            { jp: "クラシック", kana: "クラシック", romaji: "kurashikku", vi: "nhạc cổ điển", type: "n" },
            { jp: "音楽", kana: "おんがく", romaji: "ongaku", vi: "âm nhạc", type: "n" },
            { jp: "聞きます", kana: "ききます", romaji: "kikimasu", vi: "nghe", type: "v" },
            { jp: "見ます", kana: "みます", romaji: "mimasu", vi: "xem", type: "v" },
            { jp: "読みます", kana: "よみます", romaji: "yomimasu", vi: "đọc", type: "v" },
            { jp: "つくります", kana: "つくります", romaji: "tsukurimasu", vi: "làm, nấu", type: "v" },
            { jp: "りょこうします", kana: "りょこうします", romaji: "ryokoo-shimasu", vi: "đi du lịch", type: "v" },
            { jp: "あつめます", kana: "あつめます", romaji: "atsumemasu", vi: "sưu tầm", type: "v" },
            { jp: "とります", kana: "とります", romaji: "torimasu", vi: "chụp (ảnh)", type: "v" },
            { jp: "しゃしん", kana: "しゃしん", romaji: "shashin", vi: "ảnh", type: "n" },
            { jp: "アニメ", kana: "アニメ", romaji: "anime", vi: "phim hoạt hình", type: "n" },
            { jp: "マンガ", kana: "マンガ", romaji: "manga", vi: "truyện tranh", type: "n" },
            { jp: "えいが", kana: "えいが", romaji: "eega", vi: "phim", type: "n" },
            { jp: "読書", kana: "どくしょ", romaji: "dokusho", vi: "đọc sách", type: "n" },
            { jp: "本", kana: "ほん", romaji: "hon", vi: "sách", type: "n" },
            { jp: "りょうり", kana: "りょうり", romaji: "ryoori", vi: "nấu ăn, món ăn", type: "n" },
            { jp: "スポーツ", kana: "スポーツ", romaji: "supootsu", vi: "thể thao", type: "n" },
            { jp: "ゲーム", kana: "ゲーム", romaji: "geemu", vi: "trò chơi điện tử", type: "n" },
            { jp: "子どもの とき", kana: "こどものとき", romaji: "kodomo no toki", vi: "khi còn nhỏ", type: "expr" },
            { jp: "わかい", kana: "わかい", romaji: "wakai", vi: "trẻ", type: "adj-i" },
            { jp: "ひま", kana: "ひま", romaji: "hima", vi: "rảnh rỗi", type: "adj-na" },
            { jp: "よく", kana: "よく", romaji: "yoku", vi: "thường, hay", type: "adv" },
            { jp: "ときどき", kana: "ときどき", romaji: "tokidoki", vi: "thỉnh thoảng", type: "adv" },
            { jp: "国", kana: "くに", romaji: "kuni", vi: "đất nước", type: "n" },
            { jp: "外国", kana: "がいこく", romaji: "gaikoku", vi: "nước ngoài", type: "n" },
            { jp: "日本語", kana: "にほんご", romaji: "Nihongo", vi: "tiếng Nhật", type: "n" },
            { jp: "英語", kana: "えいご", romaji: "Eego", vi: "tiếng Anh", type: "n" },
            { jp: "中国語", kana: "ちゅうごくご", romaji: "Chuugokugo", vi: "tiếng Trung", type: "n" },
            { jp: "日本人", kana: "にほんじん", romaji: "Nihonjin", vi: "người Nhật", type: "n" },
            { jp: "好き", kana: "すき", romaji: "suki", vi: "thích", type: "adj-na" }
          ],
          grammar: [
            {
              pattern: "しゅみは V-る ことです",
              meaning: "Sở thích (của tôi) là việc V",
              explain: "Động từ ở dạng từ điển (V-る) + こと biến động từ thành danh từ. 聞きます → 聞く → 聞くこと (việc nghe). Cách chia dạng từ điển: nhóm 1 đổi âm い → う (ききます→きく、よみます→よむ), nhóm 2 bỏ ます thêm る (みます→みる、たべます→たべる), nhóm 3: します→する、きます→くる.",
              examples: [
                { jp: "しゅみは クラシックを 聞くことです。", vi: "Sở thích của tôi là nghe nhạc cổ điển." },
                { jp: "しゅみは マンガを 読むことです。", vi: "Sở thích của tôi là đọc truyện tranh." },
                { jp: "父の しゅみは しゃしんを とることです。", vi: "Sở thích của bố tôi là chụp ảnh." }
              ]
            },
            {
              pattern: "N の とき、よく V-ました",
              meaning: "Hồi N, (tôi) thường V",
              explain: "N の とき = vào lúc/thời N. よく (thường) + động từ quá khứ để kể thói quen ngày xưa. 子どもの とき = hồi còn nhỏ; 学生の とき = hồi còn là sinh viên.",
              examples: [
                { jp: "子どもの とき、よく 日本の アニメを 見ました。", vi: "Hồi nhỏ tôi hay xem hoạt hình Nhật." },
                { jp: "学生の とき、よく 音楽を 聞きました。", vi: "Hồi sinh viên tôi hay nghe nhạc." }
              ]
            },
            {
              pattern: "い-adj とき / な-adj な とき",
              meaning: "Khi (tính từ)",
              explain: "Tính từ đuôi い giữ nguyên + とき (わかい とき: khi còn trẻ). Tính từ đuôi な thêm な + とき (ひまな とき: khi rảnh). Vế sau có thể ở quá khứ (kể chuyện xưa) hoặc hiện tại (thói quen).",
              examples: [
                { jp: "わかい とき、よく りょこうしました。", vi: "Hồi trẻ tôi hay đi du lịch." },
                { jp: "ひまな とき、りょうりを つくります。", vi: "Khi rảnh tôi nấu ăn." },
                { jp: "ひまな とき、何を しますか。", vi: "Khi rảnh bạn làm gì?" }
              ]
            },
            {
              pattern: "〜語 / 〜人",
              meaning: "tiếng 〜 / người 〜",
              explain: "Tên nước + 語 = tiếng nước đó; tên nước + 人 = người nước đó. 日本語 (tiếng Nhật), 日本人 (người Nhật), ベトナム語, ベトナム人. Riêng tiếng Anh là 英語.",
              examples: [
                { jp: "私は ベトナム人です。日本語と 英語が できます。", vi: "Tôi là người Việt Nam. Tôi biết tiếng Nhật và tiếng Anh." },
                { jp: "中国語の 本を 読みます。", vi: "Tôi đọc sách tiếng Trung." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "しゅみは 何ですか", vi: "Sở thích của bạn là gì?" },
            lines: [
              { s: "さとう", jp: "ホセさん、しゅみは 何ですか。", vi: "José, sở thích của bạn là gì?" },
              { s: "ホセ", jp: "しゅみは 日本の アニメを 見ることです。", vi: "Sở thích của tôi là xem hoạt hình Nhật." },
              { s: "さとう", jp: "へえ、そうですか。", vi: "Ồ, vậy à." },
              { s: "ホセ", jp: "子どもの とき、よく 見ました。今も よく 見ます。", vi: "Hồi nhỏ tôi hay xem. Bây giờ vẫn hay xem." },
              { s: "さとう", jp: "いいですね。", vi: "Hay quá." },
              { s: "ホセ", jp: "さとうさんの しゅみは？", vi: "Còn sở thích của chị Sato?" },
              { s: "さとう", jp: "私の しゅみは りょうりを つくることです。ひまな とき、よく つくります。", vi: "Sở thích của tôi là nấu ăn. Khi rảnh tôi hay nấu." },
              { s: "ホセ", jp: "どんな りょうりを つくりますか。", vi: "Chị nấu món gì?" },
              { s: "さとう", jp: "日本の りょうりや 外国の りょうりを つくります。", vi: "Tôi nấu món Nhật và món nước ngoài." }
            ]
          },
          reading: {
            title: { jp: "私の しゅみ", vi: "Sở thích của tôi" },
            jp: "私は アンナです。ロシア人です。\n私の しゅみは 本を 読むことです。日本の マンガが 好きです。\n子どもの とき、よく 日本の アニメを 見ました。\nわかい とき、よく 日本に りょこうしました。\n今は 大学で 日本語を べんきょうしています。\nひまな とき、日本語の 本を 読みます。",
            vi: "Tôi là Anna. Tôi là người Nga.\nSở thích của tôi là đọc sách. Tôi thích truyện tranh Nhật.\nHồi nhỏ tôi hay xem hoạt hình Nhật.\nHồi trẻ tôi hay đi du lịch Nhật Bản.\nBây giờ tôi đang học tiếng Nhật ở trường đại học.\nKhi rảnh tôi đọc sách tiếng Nhật."
          },
          kanji: [
            { k: "国", on: "コク", kun: "くに", vi: "nước, quốc gia", ex: "国（くに）: đất nước、外国（がいこく）: nước ngoài" },
            { k: "外", on: "ガイ", kun: "そと", vi: "ngoài", ex: "外国（がいこく）: nước ngoài" },
            { k: "語", on: "ゴ", kun: "かた-る", vi: "ngôn ngữ", ex: "日本語（にほんご）、英語（えいご）、中国語（ちゅうごくご）" },
            { k: "日", on: "ニチ", kun: "ひ", vi: "ngày, mặt trời", ex: "日本（にほん）: Nhật Bản" },
            { k: "本", on: "ホン", kun: "もと", vi: "sách, gốc", ex: "本（ほん）: sách、日本（にほん）" },
            { k: "好", on: "コウ", kun: "す-き", vi: "thích", ex: "好き（すき）: thích" },
            { k: "読", on: "ドク", kun: "よ-む", vi: "đọc", ex: "読書（どくしょ）: đọc sách、読みます（よみます）" },
            { k: "書", on: "ショ", kun: "か-く", vi: "viết", ex: "読書（どくしょ）: đọc sách" },
            { k: "何", on: "カ", kun: "なに、なん", vi: "gì", ex: "何（なに）: cái gì" }
          ],
          quiz: [
            { q: "しゅみは 音楽を（　）ことです。", options: ["聞く", "聞きます", "聞いて", "聞いた"], answer: 0, explain: "Trước こと dùng động từ dạng từ điển: 聞く." },
            { q: "Dạng từ điển của 「読みます」 là gì?", options: ["読む", "読る", "読く", "読す"], answer: 0, explain: "Động từ nhóm 1: み → む: 読む." },
            { q: "（　）とき、りょうりを つくります。", options: ["ひまな", "ひまの", "ひまい", "ひま"], answer: 0, explain: "ひま là tính từ đuôi な → ひまな とき." },
            { q: "「わかい とき、よく りょこうしました」 nghĩa là gì?", options: ["Hồi trẻ tôi hay đi du lịch.", "Khi rảnh tôi đi du lịch.", "Tôi muốn đi du lịch khi trẻ.", "Tôi sẽ đi du lịch."], answer: 0, explain: "わかい とき = khi còn trẻ; よく〜ました = đã thường làm." },
            { q: "「読書」 đọc là gì?", options: ["どくしょ", "よみかき", "どくほん", "よみしょ"], answer: 0, explain: "読書（どくしょ）= đọc sách." },
            { q: "「người Nhật」 tiếng Nhật là?", options: ["日本人", "日本語", "日本国", "日本の"], answer: 0, explain: "〜人（じん）= người nước 〜." },
            { q: "子ども（　）とき、よく アニメを 見ました。", options: ["の", "な", "に", "が"], answer: 0, explain: "Danh từ + の + とき." }
          ]
        }
      ]
    },
    /* ================= TOPIC 2 ================= */
    {
      num: 2,
      title: { jp: "きせつと 天気", vi: "Mùa và thời tiết", en: "Seasons and weather" },
      culture: {
        title: "道で だれかに 会った とき",
        vi: "Khi tình cờ gặp người quen ngoài đường, người Nhật thường chào bằng một câu về thời tiết: いい 天気ですね、あついですね、さむいですね. Đây không phải câu hỏi thật mà là cách mở đầu thân thiện; người nghe chỉ cần đáp そうですね. Cuối câu chào thường có ね để tìm sự đồng tình."
      },
      lessons: [
        {
          num: 3,
          title: { jp: "日本は 今、春です", romaji: "Nihon wa ima, haru desu", vi: "Nhật Bản bây giờ đang là mùa xuân" },
          cando: [
            "Nói được các mùa ở nước mình bắt đầu khi nào và thay đổi ra sao.",
            "Nói được mùa mình thích và lý do.",
            "Miêu tả sự thay đổi bằng 〜く/〜に なります."
          ],
          vocab: [
            { jp: "きせつ", kana: "きせつ", romaji: "kisetsu", vi: "mùa", type: "n" },
            { jp: "春", kana: "はる", romaji: "haru", vi: "mùa xuân", type: "n" },
            { jp: "夏", kana: "なつ", romaji: "natsu", vi: "mùa hè", type: "n" },
            { jp: "秋", kana: "あき", romaji: "aki", vi: "mùa thu", type: "n" },
            { jp: "冬", kana: "ふゆ", romaji: "fuyu", vi: "mùa đông", type: "n" },
            { jp: "あめの きせつ", kana: "あめのきせつ", romaji: "ame no kisetsu", vi: "mùa mưa", type: "n" },
            { jp: "今", kana: "いま", romaji: "ima", vi: "bây giờ", type: "n" },
            { jp: "〜月ごろ", kana: "〜がつごろ", romaji: "-gatsu goro", vi: "khoảng tháng 〜", type: "expr" },
            { jp: "だんだん", kana: "だんだん", romaji: "dandan", vi: "dần dần", type: "adv" },
            { jp: "あたたかい", kana: "あたたかい", romaji: "atatakai", vi: "ấm áp", type: "adj-i" },
            { jp: "あつい", kana: "あつい", romaji: "atsui", vi: "nóng", type: "adj-i" },
            { jp: "すずしい", kana: "すずしい", romaji: "suzushii", vi: "mát mẻ", type: "adj-i" },
            { jp: "さむい", kana: "さむい", romaji: "samui", vi: "lạnh", type: "adj-i" },
            { jp: "きれい", kana: "きれい", romaji: "kiree", vi: "đẹp, sạch", type: "adj-na" },
            { jp: "花", kana: "はな", romaji: "hana", vi: "hoa", type: "n" },
            { jp: "さくら", kana: "さくら", romaji: "sakura", vi: "hoa anh đào", type: "n" },
            { jp: "海", kana: "うみ", romaji: "umi", vi: "biển", type: "n" },
            { jp: "山", kana: "やま", romaji: "yama", vi: "núi", type: "n" },
            { jp: "川", kana: "かわ", romaji: "kawa", vi: "sông", type: "n" },
            { jp: "こうえん", kana: "こうえん", romaji: "kooen", vi: "công viên", type: "n" },
            { jp: "もみじ", kana: "もみじ", romaji: "momiji", vi: "lá đỏ, lá phong", type: "n" },
            { jp: "雪", kana: "ゆき", romaji: "yuki", vi: "tuyết", type: "n" },
            { jp: "なります", kana: "なります", romaji: "narimasu", vi: "trở thành, trở nên", type: "v" },
            { jp: "夏休み", kana: "なつやすみ", romaji: "natsu-yasumi", vi: "nghỉ hè", type: "n" },
            { jp: "いちばん", kana: "いちばん", romaji: "ichiban", vi: "nhất", type: "adv" },
            { jp: "スキー", kana: "スキー", romaji: "sukii", vi: "trượt tuyết", type: "n" },
            { jp: "およぎます", kana: "およぎます", romaji: "oyogimasu", vi: "bơi", type: "v" },
            { jp: "日本", kana: "にほん", romaji: "Nihon", vi: "Nhật Bản", type: "n" }
          ],
          grammar: [
            {
              pattern: "N に なります",
              meaning: "Trở thành N / đến mùa N",
              explain: "なります diễn tả sự thay đổi. Danh từ + に なります. Dùng nói mùa đến: 春に なります (sang xuân). ごろ (khoảng) đặt sau thời điểm: 3月ごろ = khoảng tháng 3.",
              examples: [
                { jp: "3月ごろ、春に なります。", vi: "Khoảng tháng 3 thì sang xuân." },
                { jp: "12月に 冬に なります。", vi: "Tháng 12 vào mùa đông." }
              ]
            },
            {
              pattern: "い-adj く なります / な-adj に なります",
              meaning: "Trở nên (tính từ)",
              explain: "Tính từ đuôi い: bỏ い thêm く + なります (あたたかい → あたたかく なります). Tính từ đuôi な: thêm に + なります (きれい → きれいに なります). だんだん (dần dần) hay đi kèm.",
              examples: [
                { jp: "3月ごろ、だんだん あたたかく なります。", vi: "Khoảng tháng 3 trời dần ấm lên." },
                { jp: "こうえんが きれいに なります。", vi: "Công viên trở nên đẹp." },
                { jp: "夜は さむく なります。", vi: "Buổi tối trời trở lạnh." }
              ]
            },
            {
              pattern: "い-adj のは 好きじゃないです",
              meaning: "Không thích (việc/cái) ...",
              explain: "の đứng sau tính từ (hoặc động từ dạng từ điển) để danh từ hoá: あついの = cái nóng, việc trời nóng. 好きじゃないです là phủ định của 好きです.",
              examples: [
                { jp: "私は 夏が 好きです。でも、あついのは 好きじゃないです。", vi: "Tôi thích mùa hè. Nhưng không thích cái nóng." },
                { jp: "さむいのは 好きじゃないです。", vi: "Tôi không thích lạnh." }
              ]
            },
            {
              pattern: "S1 から、S2（いちばん 好きです）",
              meaning: "Vì S1 nên S2",
              explain: "から đặt sau mệnh đề lý do (dạng lịch sự ます/です). いちばん 好きです = thích nhất. Khi hỏi thích nhất thì dùng どの きせつが いちばん 好きですか.",
              examples: [
                { jp: "夏休みが ありますから、夏が いちばん 好きです。", vi: "Vì có nghỉ hè nên tôi thích mùa hè nhất." },
                { jp: "さくらが きれいですから、春が 好きです。", vi: "Vì hoa anh đào đẹp nên tôi thích mùa xuân." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "どの きせつが 好きですか", vi: "Bạn thích mùa nào?" },
            lines: [
              { s: "さとう", jp: "ベトナムは 今、どんな きせつですか。", vi: "Việt Nam bây giờ là mùa gì?" },
              { s: "リン", jp: "ハノイは 今、夏です。とても あついです。", vi: "Hà Nội bây giờ là mùa hè. Rất nóng." },
              { s: "さとう", jp: "そうですか。日本は 今、春です。", vi: "Vậy à. Nhật bây giờ đang là mùa xuân." },
              { s: "リン", jp: "日本の 春は どうですか。", vi: "Mùa xuân ở Nhật thế nào?" },
              { s: "さとう", jp: "3月ごろ、だんだん あたたかく なります。さくらが きれいです。", vi: "Khoảng tháng 3 trời dần ấm lên. Hoa anh đào rất đẹp." },
              { s: "リン", jp: "いいですね。さとうさんは どの きせつが いちばん 好きですか。", vi: "Thích thật. Chị Sato thích mùa nào nhất?" },
              { s: "さとう", jp: "秋です。すずしいですから。リンさんは？", vi: "Mùa thu. Vì mát mẻ. Còn Linh?" },
              { s: "リン", jp: "私は 冬が 好きです。あついのは 好きじゃないです。", vi: "Tôi thích mùa đông. Tôi không thích nóng." }
            ]
          },
          reading: {
            title: { jp: "今、どんな きせつですか", vi: "Bây giờ là mùa gì?" },
            jp: "日本には 春、夏、秋、冬が あります。\n3月ごろ、春に なります。だんだん あたたかく なります。4月に さくらが さきます。\n7月と 8月は 夏です。とても あついです。海や 山に 行きます。\n10月ごろ、秋に なります。すずしく なります。山の もみじが きれいに なります。\n12月から 2月までは 冬です。さむいです。北の 町では 雪が ふります。\n私は 秋が いちばん 好きです。すずしいですから。",
            vi: "Nhật Bản có mùa xuân, hạ, thu, đông.\nKhoảng tháng 3 thì sang xuân. Trời dần ấm lên. Tháng 4 hoa anh đào nở.\nTháng 7 và 8 là mùa hè. Rất nóng. Người ta đi biển, đi núi.\nKhoảng tháng 10 thì sang thu. Trời mát mẻ. Lá đỏ trên núi trở nên đẹp.\nTừ tháng 12 đến tháng 2 là mùa đông. Lạnh. Ở các thành phố phía bắc tuyết rơi.\nTôi thích mùa thu nhất. Vì mát mẻ."
          },
          kanji: [
            { k: "春", on: "シュン", kun: "はる", vi: "mùa xuân", ex: "春（はる）: mùa xuân" },
            { k: "夏", on: "カ", kun: "なつ", vi: "mùa hè", ex: "夏（なつ）、夏休み（なつやすみ）: nghỉ hè" },
            { k: "秋", on: "シュウ", kun: "あき", vi: "mùa thu", ex: "秋（あき）: mùa thu" },
            { k: "冬", on: "トウ", kun: "ふゆ", vi: "mùa đông", ex: "冬（ふゆ）: mùa đông" },
            { k: "今", on: "コン", kun: "いま", vi: "bây giờ", ex: "今（いま）: bây giờ" },
            { k: "花", on: "カ", kun: "はな", vi: "hoa", ex: "花（はな）: hoa" },
            { k: "海", on: "カイ", kun: "うみ", vi: "biển", ex: "海（うみ）: biển" },
            { k: "山", on: "サン", kun: "やま", vi: "núi", ex: "山（やま）: núi、富士山（ふじさん）" },
            { k: "川", on: "セン", kun: "かわ", vi: "sông", ex: "川（かわ）: sông" }
          ],
          quiz: [
            { q: "3月ごろ、だんだん（　）なります。", options: ["あたたかく", "あたたかい", "あたたかに", "あたたかいに"], answer: 0, explain: "Tính từ đuôi い: bỏ い thêm く + なります." },
            { q: "こうえんが（　）なります。", options: ["きれいに", "きれいく", "きれい", "きれいな"], answer: 0, explain: "きれい là tính từ đuôi な → きれいに なります." },
            { q: "「秋」 đọc là gì?", options: ["あき", "はる", "なつ", "ふゆ"], answer: 0, explain: "秋（あき）= mùa thu." },
            { q: "あつい（　）は 好きじゃないです。", options: ["の", "こと", "な", "が"], answer: 0, explain: "Tính từ + の để danh từ hoá: あついの = cái nóng." },
            { q: "夏休みが あります（　）、夏が いちばん 好きです。", options: ["から", "が", "と", "でも"], answer: 0, explain: "から = vì, đặt sau mệnh đề lý do." },
            { q: "「すずしい」 nghĩa là gì?", options: ["mát mẻ", "ấm áp", "nóng", "lạnh"], answer: 0, explain: "すずしい = mát (mùa thu); あたたかい = ấm (mùa xuân)." },
            { q: "12月に（　）に なります。", options: ["冬", "春", "夏", "秋"], answer: 0, explain: "Tháng 12 vào mùa đông (冬・ふゆ)." }
          ]
        },
        {
          num: 4,
          title: { jp: "いい 天気ですね", romaji: "Ii tenki desu ne", vi: "Thời tiết đẹp nhỉ" },
          cando: [
            "Chào hỏi người quen bằng câu nói về thời tiết.",
            "Nói về thời tiết hôm qua, hôm nay (dạng quá khứ của tính từ và danh từ).",
            "Đọc hiểu bưu thiếp ngắn kể về thời tiết nơi du lịch."
          ],
          vocab: [
            { jp: "天気", kana: "てんき", romaji: "tenki", vi: "thời tiết", type: "n" },
            { jp: "今日", kana: "きょう", romaji: "kyoo", vi: "hôm nay", type: "n" },
            { jp: "きのう", kana: "きのう", romaji: "kinoo", vi: "hôm qua", type: "n" },
            { jp: "あした", kana: "あした", romaji: "ashita", vi: "ngày mai", type: "n" },
            { jp: "晴れ", kana: "はれ", romaji: "hare", vi: "trời nắng, quang", type: "n" },
            { jp: "くもり", kana: "くもり", romaji: "kumori", vi: "trời nhiều mây", type: "n" },
            { jp: "雨", kana: "あめ", romaji: "ame", vi: "mưa", type: "n" },
            { jp: "雪", kana: "ゆき", romaji: "yuki", vi: "tuyết", type: "n" },
            { jp: "雲", kana: "くも", romaji: "kumo", vi: "mây", type: "n" },
            { jp: "風", kana: "かぜ", romaji: "kaze", vi: "gió", type: "n" },
            { jp: "空", kana: "そら", romaji: "sora", vi: "bầu trời", type: "n" },
            { jp: "たいふう", kana: "たいふう", romaji: "taifuu", vi: "bão", type: "n" },
            { jp: "ふります", kana: "ふります", romaji: "furimasu", vi: "rơi (mưa, tuyết)", type: "v" },
            { jp: "ふきます", kana: "ふきます", romaji: "fukimasu", vi: "thổi (gió)", type: "v" },
            { jp: "やみます", kana: "やみます", romaji: "yamimasu", vi: "tạnh (mưa)", type: "v" },
            { jp: "すごい", kana: "すごい", romaji: "sugoi", vi: "ghê gớm, kinh khủng", type: "adj-i" },
            { jp: "つよい", kana: "つよい", romaji: "tsuyoi", vi: "mạnh", type: "adj-i" },
            { jp: "あたたかい", kana: "あたたかい", romaji: "atatakai", vi: "ấm", type: "adj-i" },
            { jp: "さむい", kana: "さむい", romaji: "samui", vi: "lạnh", type: "adj-i" },
            { jp: "むしあつい", kana: "むしあつい", romaji: "mushiatsui", vi: "oi bức", type: "adj-i" },
            { jp: "きおん", kana: "きおん", romaji: "kion", vi: "nhiệt độ không khí", type: "n" },
            { jp: "〜ど", kana: "〜ど", romaji: "-do", vi: "〜 độ", type: "counter" },
            { jp: "かさ", kana: "かさ", romaji: "kasa", vi: "ô, dù", type: "n" },
            { jp: "てがみ", kana: "てがみ", romaji: "tegami", vi: "thư", type: "n" },
            { jp: "はがき", kana: "はがき", romaji: "hagaki", vi: "bưu thiếp", type: "n" },
            { jp: "京都", kana: "きょうと", romaji: "Kyooto", vi: "Kyoto", type: "n" },
            { jp: "お元気ですか", kana: "おげんきですか", romaji: "o-genki desu ka", vi: "Bạn có khoẻ không?", type: "expr" }
          ],
          grammar: [
            {
              pattern: "N でした / N じゃなかったです",
              meaning: "Đã là N / đã không phải N (quá khứ của danh từ)",
              explain: "Danh từ + でした là quá khứ của です. すごい 雨でしたね = hôm qua mưa to nhỉ. Phủ định quá khứ: じゃなかったです (hoặc じゃありませんでした).",
              examples: [
                { jp: "きのうは すごい 雨でしたね。", vi: "Hôm qua mưa to ghê nhỉ." },
                { jp: "きのうは 晴れでした。", vi: "Hôm qua trời nắng." },
                { jp: "きのうは いい 天気じゃなかったです。", vi: "Hôm qua thời tiết không đẹp." }
              ]
            },
            {
              pattern: "い-adj かったです / くなかったです",
              meaning: "Đã (tính từ) / đã không (tính từ)",
              explain: "Tính từ đuôi い ở quá khứ: bỏ い thêm かったです (さむい → さむかったです). Phủ định quá khứ: bỏ い thêm くなかったです (さむくなかったです). Lưu ý いい → よかったです / よくなかったです.",
              examples: [
                { jp: "きのうは さむかったです。", vi: "Hôm qua lạnh." },
                { jp: "先週は あつくなかったです。", vi: "Tuần trước không nóng." },
                { jp: "りょこうは たのしかったです。天気も よかったです。", vi: "Chuyến đi vui. Thời tiết cũng đẹp." }
              ]
            },
            {
              pattern: "〜に なりましたね",
              meaning: "Đã trở nên 〜 rồi nhỉ",
              explain: "Quá khứ của なります là なりました. Danh từ + に なりました; い-adj く なりました; な-adj に なりました. Thêm ね để tìm sự đồng tình khi chào hỏi.",
              examples: [
                { jp: "今日は いい 天気に なりましたね。", vi: "Hôm nay trời đẹp lên rồi nhỉ." },
                { jp: "さむく なりましたね。", vi: "Trời trở lạnh rồi nhỉ." }
              ]
            },
            {
              pattern: "雨/雪が ふっています",
              meaning: "Đang mưa / đang có tuyết",
              explain: "ふります (rơi) ở dạng 〜ています diễn tả hiện tượng đang diễn ra. Gió: 風が ふいています (gió đang thổi). Dạng て của ふります là ふって (nhóm 1, đuôi り → って).",
              examples: [
                { jp: "今、雪が ふっています。", vi: "Bây giờ tuyết đang rơi." },
                { jp: "外は 雨が ふっています。かさを もって 行きましょう。", vi: "Ngoài trời đang mưa. Mang ô đi nhé." },
                { jp: "つよい 風が ふいています。", vi: "Gió mạnh đang thổi." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "さむく なりましたね", vi: "Trời lạnh rồi nhỉ" },
            lines: [
              { s: "やまだ", jp: "あ、カーラさん。おはようございます。", vi: "A, Carla. Chào buổi sáng." },
              { s: "カーラ", jp: "おはようございます。今日は いい 天気ですね。", vi: "Chào buổi sáng. Hôm nay trời đẹp nhỉ." },
              { s: "やまだ", jp: "そうですね。きのうは すごい 雨でしたね。", vi: "Đúng vậy. Hôm qua mưa to ghê nhỉ." },
              { s: "カーラ", jp: "ええ。さむかったですね。", vi: "Vâng. Lạnh nữa." },
              { s: "やまだ", jp: "でも、今日は いい 天気に なりましたね。", vi: "Nhưng hôm nay trời đẹp lên rồi nhỉ." },
              { s: "カーラ", jp: "ええ。あしたは どうですか。", vi: "Vâng. Ngày mai thì sao?" },
              { s: "やまだ", jp: "あしたは くもりです。夜は 雨が ふります。", vi: "Ngày mai nhiều mây. Tối có mưa." },
              { s: "カーラ", jp: "そうですか。じゃ、かさを もって 行きます。", vi: "Vậy à. Thế thì tôi sẽ mang ô." }
            ]
          },
          reading: {
            title: { jp: "京都からの てがみ", vi: "Thư từ Kyoto" },
            jp: "田中さん、お元気ですか。\n私は 今、京都に います。\nきのうは 雨でした。さむかったです。\nでも、今日は いい 天気に なりました。空が とても きれいです。\n京都の 秋は もみじが きれいです。\n来週、東京に 帰ります。おみやげを 買いました。\nそれでは、また。\nカーラ",
            vi: "Anh Tanaka, anh có khoẻ không?\nTôi hiện đang ở Kyoto.\nHôm qua trời mưa. Lạnh lắm.\nNhưng hôm nay trời đẹp lên rồi. Bầu trời rất đẹp.\nMùa thu Kyoto lá đỏ rất đẹp.\nTuần sau tôi về Tokyo. Tôi đã mua quà.\nHẹn gặp lại.\nCarla"
          },
          kanji: [
            { k: "今", on: "コン", kun: "いま", vi: "bây giờ", ex: "今日（きょう）: hôm nay" },
            { k: "日", on: "ニチ", kun: "ひ", vi: "ngày", ex: "今日（きょう）: hôm nay" },
            { k: "天", on: "テン", kun: "あま", vi: "trời", ex: "天気（てんき）: thời tiết" },
            { k: "気", on: "キ", kun: "", vi: "khí", ex: "天気（てんき）、元気（げんき）" },
            { k: "晴", on: "セイ", kun: "は-れる", vi: "nắng, quang đãng", ex: "晴れ（はれ）: trời nắng" },
            { k: "雨", on: "ウ", kun: "あめ", vi: "mưa", ex: "雨（あめ）: mưa" },
            { k: "雪", on: "セツ", kun: "ゆき", vi: "tuyết", ex: "雪（ゆき）: tuyết" },
            { k: "雲", on: "ウン", kun: "くも", vi: "mây", ex: "雲（くも）: mây" },
            { k: "風", on: "フウ", kun: "かぜ", vi: "gió", ex: "風（かぜ）: gió" },
            { k: "空", on: "クウ", kun: "そら", vi: "bầu trời", ex: "空（そら）: bầu trời" }
          ],
          quiz: [
            { q: "きのうは すごい 雨（　）ね。", options: ["でした", "です", "かったです", "だった"], answer: 0, explain: "Danh từ 雨 ở quá khứ lịch sự: 雨でした." },
            { q: "きのうは（　）です。", options: ["さむかった", "さむいでした", "さむかったでした", "さむいかった"], answer: 0, explain: "Tính từ đuôi い quá khứ: さむかったです." },
            { q: "今、雪が（　）。", options: ["ふっています", "ふります", "ふりました", "ふって"], answer: 0, explain: "Hiện tượng đang diễn ra: 〜ています." },
            { q: "Quá khứ của 「いい 天気です」 là?", options: ["いい 天気でした", "よかった 天気です", "いい 天気かったです", "いい 天気だったです"], answer: 0, explain: "天気 là danh từ → でした." },
            { q: "「晴れ」 đọc là gì?", options: ["はれ", "あめ", "くもり", "ゆき"], answer: 0, explain: "晴れ（はれ）= trời nắng." },
            { q: "「むしあつい」 nghĩa là gì?", options: ["oi bức", "mát mẻ", "ấm áp", "gió mạnh"], answer: 0, explain: "むしあつい = nóng ẩm, oi bức (mùa hè Nhật)." },
            { q: "先週は あつくなかったです。= ?", options: ["Tuần trước không nóng.", "Tuần trước rất nóng.", "Tuần trước không lạnh.", "Tuần này không nóng."], answer: 0, explain: "あつくなかったです = phủ định quá khứ của あつい." }
          ]
        }
      ]
    },
    /* ================= TOPIC 3 ================= */
    {
      num: 3,
      title: { jp: "私の 町", vi: "Thị trấn của tôi", en: "My town" },
      culture: {
        title: "町を あんないする とき",
        vi: "Khi chỉ đường, người Nhật dùng các mốc dễ thấy (コンビニ, しんごう, こうさてん) hơn là tên đường. Ở ga và khu phố lớn thường có bản đồ khu vực (ちず) đặt ở lối ra. Khi được hỏi đường mà không biết, có thể nói すみません、わかりません rồi gợi ý hỏi ở こうばん (đồn cảnh sát nhỏ)."
      },
      lessons: [
        {
          num: 5,
          title: { jp: "この こうえんは 広くて、きれいです", romaji: "Kono kooen wa hirokute, kiree desu", vi: "Công viên này rộng và đẹp" },
          cando: [
            "Miêu tả thị trấn, khu phố bằng hai tính từ nối nhau.",
            "Nói được điểm tốt và điểm chưa tốt của một nơi với 〜けど.",
            "Đọc hiểu bài giới thiệu ngắn về một khu phố."
          ],
          vocab: [
            { jp: "町", kana: "まち", romaji: "machi", vi: "thị trấn, phố", type: "n" },
            { jp: "この あたり", kana: "このあたり", romaji: "kono atari", vi: "quanh đây", type: "expr" },
            { jp: "店", kana: "みせ", romaji: "mise", vi: "cửa hàng", type: "n" },
            { jp: "ビル", kana: "ビル", romaji: "biru", vi: "toà nhà", type: "n" },
            { jp: "ホテル", kana: "ホテル", romaji: "hoteru", vi: "khách sạn", type: "n" },
            { jp: "ゆうえんち", kana: "ゆうえんち", romaji: "yuuenchi", vi: "công viên giải trí", type: "n" },
            { jp: "こうえん", kana: "こうえん", romaji: "kooen", vi: "công viên", type: "n" },
            { jp: "しょうてんがい", kana: "しょうてんがい", romaji: "shootengai", vi: "phố mua sắm", type: "n" },
            { jp: "スーパー", kana: "スーパー", romaji: "suupaa", vi: "siêu thị", type: "n" },
            { jp: "デパート", kana: "デパート", romaji: "depaato", vi: "trung tâm thương mại", type: "n" },
            { jp: "えき", kana: "えき", romaji: "eki", vi: "nhà ga", type: "n" },
            { jp: "人気が あります", kana: "にんきがあります", romaji: "ninki ga arimasu", vi: "được yêu thích, nổi tiếng", type: "expr" },
            { jp: "広い", kana: "ひろい", romaji: "hiroi", vi: "rộng", type: "adj-i" },
            { jp: "せまい", kana: "せまい", romaji: "semai", vi: "chật, hẹp", type: "adj-i" },
            { jp: "高い", kana: "たかい", romaji: "takai", vi: "cao, đắt", type: "adj-i" },
            { jp: "安い", kana: "やすい", romaji: "yasui", vi: "rẻ", type: "adj-i" },
            { jp: "多い", kana: "おおい", romaji: "ooi", vi: "nhiều", type: "adj-i" },
            { jp: "少ない", kana: "すくない", romaji: "sukunai", vi: "ít", type: "adj-i" },
            { jp: "新しい", kana: "あたらしい", romaji: "atarashii", vi: "mới", type: "adj-i" },
            { jp: "古い", kana: "ふるい", romaji: "furui", vi: "cũ", type: "adj-i" },
            { jp: "たのしい", kana: "たのしい", romaji: "tanoshii", vi: "vui", type: "adj-i" },
            { jp: "おもしろい", kana: "おもしろい", romaji: "omoshiroi", vi: "thú vị", type: "adj-i" },
            { jp: "にぎやか", kana: "にぎやか", romaji: "nigiyaka", vi: "nhộn nhịp", type: "adj-na" },
            { jp: "しずか", kana: "しずか", romaji: "shizuka", vi: "yên tĩnh", type: "adj-na" },
            { jp: "べんり", kana: "べんり", romaji: "benri", vi: "tiện lợi", type: "adj-na" },
            { jp: "ふべん", kana: "ふべん", romaji: "fuben", vi: "bất tiện", type: "adj-na" },
            { jp: "きれい", kana: "きれい", romaji: "kiree", vi: "đẹp, sạch", type: "adj-na" },
            { jp: "おとな", kana: "おとな", romaji: "otona", vi: "người lớn", type: "n" },
            { jp: "ちょっと", kana: "ちょっと", romaji: "chotto", vi: "hơi, một chút", type: "adv" }
          ],
          grammar: [
            {
              pattern: "い-adj くて、〜 / な-adj で、〜 / N で、〜",
              meaning: "Vừa ... vừa ... (nối hai tính chất cùng chiều)",
              explain: "Để nối hai tính từ: tính từ đuôi い bỏ い thêm くて (安い → 安くて); tính từ đuôi な và danh từ thêm で (にぎやか → にぎやかで、新しい 町 → 新しい 町で). Hai vế nên cùng hướng (cùng tốt hoặc cùng xấu). いい → よくて.",
              examples: [
                { jp: "この こうえんは 広くて、きれいです。", vi: "Công viên này rộng và đẹp." },
                { jp: "この 店は 安くて、べんりです。", vi: "Cửa hàng này rẻ và tiện." },
                { jp: "この あたりは にぎやかで、おもしろいです。", vi: "Khu này nhộn nhịp và thú vị." },
                { jp: "この あたりは 新しい 町で、人気が あります。", vi: "Khu này là khu phố mới và được yêu thích." }
              ]
            },
            {
              pattern: "い-adj けど、〜 / な-adj だけど、〜 / N だけど、〜",
              meaning: "... nhưng ... (nối hai tính chất trái chiều)",
              explain: "けど (nhưng) dùng trong hội thoại thân mật hơn が. Tính từ đuôi い + けど; tính từ đuôi な và danh từ + だけど. Vế trước và sau trái ngược nhau.",
              examples: [
                { jp: "この ゆうえんちは たのしいけど、高いです。", vi: "Công viên giải trí này vui nhưng đắt." },
                { jp: "この 町は ちょっと ふべんだけど、たのしいです。", vi: "Thị trấn này hơi bất tiện nhưng vui." },
                { jp: "ここは ゆうえんちだけど、おとなも 多いです。", vi: "Đây là công viên giải trí nhưng người lớn cũng nhiều." }
              ]
            },
            {
              pattern: "N や N が あります",
              meaning: "Có N và N (liệt kê không đầy đủ)",
              explain: "や dùng để liệt kê một vài thứ tiêu biểu trong nhiều thứ (khác với と liệt kê đầy đủ). Thường kèm など (vân vân) ở cuối: 高い ビルや ホテルなどが あります.",
              examples: [
                { jp: "この あたりに 高い ビルや ホテルが あります。", vi: "Quanh đây có các toà nhà cao và khách sạn." },
                { jp: "えきの 前に スーパーや レストランが あります。", vi: "Trước ga có siêu thị, nhà hàng..." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "どんな 町ですか", vi: "Thị trấn thế nào?" },
            lines: [
              { s: "ホセ", jp: "さとうさんの 町は どんな 町ですか。", vi: "Thị trấn của chị Sato là thị trấn thế nào?" },
              { s: "さとう", jp: "小さい 町ですが、しずかで、きれいです。", vi: "Là thị trấn nhỏ nhưng yên tĩnh và đẹp." },
              { s: "ホセ", jp: "べんりですか。", vi: "Có tiện không?" },
              { s: "さとう", jp: "うーん、ちょっと ふべんだけど、たのしいです。大きい こうえんが あります。", vi: "Ừm, hơi bất tiện nhưng vui. Có một công viên lớn." },
              { s: "ホセ", jp: "へえ。どんな こうえんですか。", vi: "Ồ. Công viên thế nào?" },
              { s: "さとう", jp: "広くて、きれいです。春は さくらが きれいで、人気が あります。", vi: "Rộng và đẹp. Mùa xuân hoa anh đào đẹp, rất được yêu thích." },
              { s: "ホセ", jp: "いいですね。私の 町は にぎやかで、店が 多いです。でも、ちょっと うるさいです。", vi: "Thích nhỉ. Thị trấn tôi nhộn nhịp, nhiều cửa hàng. Nhưng hơi ồn." }
            ]
          },
          reading: {
            title: { jp: "東京まちあるき ― 吉祥寺 ―", vi: "Dạo phố Tokyo – Kichijoji –" },
            jp: "吉祥寺は 東京の 西に あります。\nえきの 前に デパートや スーパーが あって、とても べんりです。\n古い しょうてんがいは にぎやかで、おもしろいです。安くて おいしい 店が 多いです。\nえきから 5分で 井の頭こうえんです。広くて、きれいな こうえんです。\n春は さくらが きれいで、人気が あります。\n吉祥寺は にぎやかだけど、こうえんも あって、しずかな ところも あります。",
            vi: "Kichijoji nằm ở phía tây Tokyo.\nTrước ga có trung tâm thương mại và siêu thị, rất tiện.\nPhố mua sắm cũ nhộn nhịp và thú vị. Nhiều quán rẻ mà ngon.\nTừ ga đi 5 phút là công viên Inokashira. Đó là công viên rộng và đẹp.\nMùa xuân hoa anh đào đẹp, rất được yêu thích.\nKichijoji nhộn nhịp nhưng có công viên, cũng có chỗ yên tĩnh."
          },
          kanji: [
            { k: "町", on: "チョウ", kun: "まち", vi: "thị trấn, phố", ex: "町（まち）: thị trấn" },
            { k: "店", on: "テン", kun: "みせ", vi: "cửa hàng", ex: "店（みせ）: cửa hàng" },
            { k: "人", on: "ニン、ジン", kun: "ひと", vi: "người", ex: "人気（にんき）: được yêu thích" },
            { k: "気", on: "キ", kun: "", vi: "khí", ex: "人気（にんき）" },
            { k: "多", on: "タ", kun: "おお-い", vi: "nhiều", ex: "多い（おおい）: nhiều" },
            { k: "少", on: "ショウ", kun: "すく-ない、すこ-し", vi: "ít", ex: "少ない（すくない）: ít" },
            { k: "高", on: "コウ", kun: "たか-い", vi: "cao, đắt", ex: "高い（たかい）: cao, đắt" },
            { k: "安", on: "アン", kun: "やす-い", vi: "rẻ, an", ex: "安い（やすい）: rẻ" },
            { k: "広", on: "コウ", kun: "ひろ-い", vi: "rộng", ex: "広い（ひろい）: rộng" }
          ],
          quiz: [
            { q: "この こうえんは（　）、きれいです。", options: ["広くて", "広いで", "広くで", "広いて"], answer: 0, explain: "Tính từ đuôi い nối: bỏ い thêm くて." },
            { q: "この あたりは（　）、おもしろいです。", options: ["にぎやかで", "にぎやかくて", "にぎやかて", "にぎやかだ"], answer: 0, explain: "Tính từ đuôi な nối bằng で." },
            { q: "この ゆうえんちは たのしい（　）、高いです。", options: ["けど", "くて", "で", "から"], answer: 0, explain: "Hai ý trái ngược (vui / đắt) → けど." },
            { q: "この 町は ちょっと ふべん（　）、たのしいです。", options: ["だけど", "けど", "で", "くて"], answer: 0, explain: "Tính từ đuôi な + だけど." },
            { q: "「人気が あります」 nghĩa là gì?", options: ["được yêu thích", "có nhiều người", "có tiếng ồn", "có khí hậu"], answer: 0, explain: "人気（にんき）が あります = được ưa chuộng, nổi tiếng." },
            { q: "「少ない」 đọc là gì?", options: ["すくない", "すこし", "しょうない", "おおい"], answer: 0, explain: "少ない（すくない）= ít." },
            { q: "えきの 前に スーパー（　）レストランが あります。", options: ["や", "を", "に", "で"], answer: 0, explain: "や liệt kê không đầy đủ." }
          ]
        },
        {
          num: 6,
          title: { jp: "まっすぐ 行って ください", romaji: "Massugu itte kudasai", vi: "Hãy đi thẳng" },
          cando: [
            "Chỉ đường đơn giản bằng V-て ください.",
            "Miêu tả hình dáng toà nhà, cửa hàng (to, màu gì).",
            "Sửa lại thông tin bằng 〜じゃなくて、〜です."
          ],
          vocab: [
            { jp: "道", kana: "みち", romaji: "michi", vi: "đường", type: "n" },
            { jp: "通り", kana: "とおり", romaji: "toori", vi: "phố, đường lớn", type: "n" },
            { jp: "しんごう", kana: "しんごう", romaji: "shingoo", vi: "đèn giao thông", type: "n" },
            { jp: "こうさてん", kana: "こうさてん", romaji: "koosaten", vi: "ngã tư", type: "n" },
            { jp: "かど", kana: "かど", romaji: "kado", vi: "góc phố", type: "n" },
            { jp: "はし", kana: "はし", romaji: "hashi", vi: "cây cầu", type: "n" },
            { jp: "右", kana: "みぎ", romaji: "migi", vi: "bên phải", type: "n" },
            { jp: "左", kana: "ひだり", romaji: "hidari", vi: "bên trái", type: "n" },
            { jp: "まっすぐ", kana: "まっすぐ", romaji: "massugu", vi: "thẳng", type: "adv" },
            { jp: "行きます", kana: "いきます", romaji: "ikimasu", vi: "đi", type: "v" },
            { jp: "まがります", kana: "まがります", romaji: "magarimasu", vi: "rẽ", type: "v" },
            { jp: "わたります", kana: "わたります", romaji: "watarimasu", vi: "băng qua", type: "v" },
            { jp: "とまります", kana: "とまります", romaji: "tomarimasu", vi: "dừng lại", type: "v" },
            { jp: "一つ目", kana: "ひとつめ", romaji: "hitotsu-me", vi: "cái thứ nhất", type: "counter" },
            { jp: "二つ目", kana: "ふたつめ", romaji: "futatsu-me", vi: "cái thứ hai", type: "counter" },
            { jp: "たてもの", kana: "たてもの", romaji: "tatemono", vi: "toà nhà, công trình", type: "n" },
            { jp: "大きい", kana: "おおきい", romaji: "ookii", vi: "to", type: "adj-i" },
            { jp: "小さい", kana: "ちいさい", romaji: "chiisai", vi: "nhỏ", type: "adj-i" },
            { jp: "白い", kana: "しろい", romaji: "shiroi", vi: "trắng", type: "adj-i" },
            { jp: "黒い", kana: "くろい", romaji: "kuroi", vi: "đen", type: "adj-i" },
            { jp: "赤い", kana: "あかい", romaji: "akai", vi: "đỏ", type: "adj-i" },
            { jp: "青い", kana: "あおい", romaji: "aoi", vi: "xanh", type: "adj-i" },
            { jp: "茶色", kana: "ちゃいろ", romaji: "chairo", vi: "màu nâu", type: "n" },
            { jp: "日本てき", kana: "にほんてき", romaji: "Nihon-teki", vi: "đậm chất Nhật", type: "adj-na" },
            { jp: "モダン", kana: "モダン", romaji: "modan", vi: "hiện đại", type: "adj-na" },
            { jp: "かわいい", kana: "かわいい", romaji: "kawaii", vi: "dễ thương", type: "adj-i" },
            { jp: "ばしょ", kana: "ばしょ", romaji: "basho", vi: "địa điểm", type: "n" },
            { jp: "きっさてん", kana: "きっさてん", romaji: "kissaten", vi: "quán cà phê (kiểu cũ)", type: "n" },
            { jp: "ゆうびんきょく", kana: "ゆうびんきょく", romaji: "yuubinkyoku", vi: "bưu điện", type: "n" }
          ],
          grammar: [
            {
              pattern: "V-て ください",
              meaning: "Hãy V / xin hãy V",
              explain: "Dạng て của động từ + ください dùng để nhờ hoặc hướng dẫn lịch sự. Cách chia dạng て nhóm 1: き→いて (行きます→行って là ngoại lệ), ぎ→いで, し→して, ち・り・い→って, に・び・み→んで; nhóm 2: bỏ ます + て; します→して, きます→きて.",
              examples: [
                { jp: "まっすぐ 行って ください。", vi: "Hãy đi thẳng." },
                { jp: "しんごうを 右に まがって ください。", vi: "Hãy rẽ phải ở đèn giao thông." },
                { jp: "ここで とまって ください。", vi: "Hãy dừng ở đây." }
              ]
            },
            {
              pattern: "V-て、V-て ください",
              meaning: "Hãy V rồi V (chuỗi hành động)",
              explain: "Nối nhiều hành động theo thứ tự bằng dạng て, chỉ động từ cuối cùng mới thêm ください. Trợ từ を dùng với nơi đi qua (しんごうを まがります、はしを わたります).",
              examples: [
                { jp: "まっすぐ 行って、しんごうを 右に まがって ください。", vi: "Hãy đi thẳng rồi rẽ phải ở đèn giao thông." },
                { jp: "はしを わたって、二つ目の かどを 左に まがって ください。", vi: "Qua cầu rồi rẽ trái ở góc thứ hai." }
              ]
            },
            {
              pattern: "い-adj くて い-adj N / な-adj で い-adj N",
              meaning: "(toà nhà) vừa to vừa trắng",
              explain: "Hai tính từ cùng bổ nghĩa cho một danh từ: tính từ đầu chuyển sang dạng くて/で, tính từ sau giữ nguyên rồi đến danh từ. 大きくて 白い ビル = toà nhà to màu trắng.",
              examples: [
                { jp: "あの 大きくて 白い ビルです。", vi: "Là toà nhà to màu trắng kia." },
                { jp: "日本てきで おもしろい たてものです。", vi: "Đó là công trình đậm chất Nhật và thú vị." },
                { jp: "小さくて かわいい 店が あります。", vi: "Có một cửa hàng nhỏ và dễ thương." }
              ]
            },
            {
              pattern: "N1 じゃなくて、N2 です",
              meaning: "Không phải N1 mà là N2",
              explain: "じゃなくて là dạng nối của じゃないです, dùng để sửa thông tin sai và đưa ra thông tin đúng ngay sau đó.",
              examples: [
                { jp: "左じゃなくて、右です。", vi: "Không phải trái mà là phải." },
                { jp: "一つ目じゃなくて、二つ目の しんごうです。", vi: "Không phải đèn thứ nhất mà là đèn thứ hai." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "ゆうびんきょくは どこですか", vi: "Bưu điện ở đâu?" },
            lines: [
              { s: "カーラ", jp: "すみません。ゆうびんきょくは どこですか。", vi: "Xin lỗi. Bưu điện ở đâu ạ?" },
              { s: "男の人", jp: "ゆうびんきょくですか。この 道を まっすぐ 行って ください。", vi: "Bưu điện à? Chị đi thẳng đường này." },
              { s: "カーラ", jp: "はい。", vi: "Vâng." },
              { s: "男の人", jp: "それから、二つ目の しんごうを 左に まがって ください。", vi: "Sau đó rẽ trái ở đèn giao thông thứ hai." },
              { s: "カーラ", jp: "一つ目ですか。", vi: "Đèn thứ nhất ạ?" },
              { s: "男の人", jp: "いいえ、一つ目じゃなくて、二つ目です。", vi: "Không, không phải thứ nhất mà là thứ hai." },
              { s: "カーラ", jp: "二つ目ですね。どんな たてものですか。", vi: "Thứ hai nhỉ. Toà nhà trông thế nào ạ?" },
              { s: "男の人", jp: "大きくて 白い たてものです。すぐ わかりますよ。", vi: "Toà nhà to màu trắng. Chị sẽ thấy ngay thôi." },
              { s: "カーラ", jp: "ありがとうございました。", vi: "Cảm ơn ông." }
            ]
          },
          reading: {
            title: { jp: "小さくて かわいい 店", vi: "Cửa hàng nhỏ và dễ thương" },
            jp: "私の 好きな ばしょは えきの 近くの きっさてんです。\nえきを 出て、右に まがって ください。\nまっすぐ 行って、一つ目の かどを 左に まがって ください。\n小さくて 赤い たてものが あります。それが その 店です。\n古くて 日本てきな 店ですが、コーヒーが とても おいしいです。\nしずかで、本を 読むのに いいです。",
            vi: "Nơi tôi thích là quán cà phê gần ga.\nRa khỏi ga, rẽ phải.\nĐi thẳng, rẽ trái ở góc thứ nhất.\nCó một toà nhà nhỏ màu đỏ. Đó chính là quán.\nQuán cũ và đậm chất Nhật nhưng cà phê rất ngon.\nYên tĩnh, rất hợp để đọc sách."
          },
          kanji: [
            { k: "道", on: "ドウ", kun: "みち", vi: "đường", ex: "道（みち）: con đường" },
            { k: "通", on: "ツウ", kun: "とお-り", vi: "thông, đi qua", ex: "通り（とおり）: phố" },
            { k: "右", on: "ウ", kun: "みぎ", vi: "phải", ex: "右（みぎ）: bên phải" },
            { k: "左", on: "サ", kun: "ひだり", vi: "trái", ex: "左（ひだり）: bên trái" },
            { k: "一", on: "イチ", kun: "ひと-つ", vi: "một", ex: "一つ（ひとつ）: một cái" },
            { k: "二", on: "ニ", kun: "ふた-つ", vi: "hai", ex: "二つ（ふたつ）: hai cái" },
            { k: "赤", on: "セキ", kun: "あか-い", vi: "đỏ", ex: "赤い（あかい）: đỏ" },
            { k: "青", on: "セイ", kun: "あお-い", vi: "xanh", ex: "青い（あおい）: xanh" },
            { k: "黒", on: "コク", kun: "くろ-い", vi: "đen", ex: "黒い（くろい）: đen" },
            { k: "白", on: "ハク", kun: "しろ-い", vi: "trắng", ex: "白い（しろい）: trắng" }
          ],
          quiz: [
            { q: "Dạng て của 「行きます」 là gì?", options: ["行って", "行いて", "行きて", "行んで"], answer: 0, explain: "行きます là ngoại lệ: 行って." },
            { q: "しんごう（　）右に まがって ください。", options: ["を", "に", "で", "は"], answer: 0, explain: "Điểm rẽ qua dùng を: しんごうを まがります." },
            { q: "あの（　）白い ビルです。", options: ["大きくて", "大きいで", "大きくで", "大きい"], answer: 0, explain: "Tính từ đuôi い đứng trước tính từ khác: 大きくて." },
            { q: "左（　）、右です。", options: ["じゃなくて", "じゃないで", "くなくて", "ではなく"], answer: 0, explain: "N じゃなくて、N です = không phải... mà là..." },
            { q: "「二つ目」 đọc là gì?", options: ["ふたつめ", "にっつめ", "ふたつもく", "ににめ"], answer: 0, explain: "二つ目（ふたつめ）= cái thứ hai." },
            { q: "「まがります」 nghĩa là gì?", options: ["rẽ", "đi thẳng", "băng qua", "dừng"], answer: 0, explain: "まがります = rẽ; わたります = băng qua; とまります = dừng." },
            { q: "はしを（　）、左に まがって ください。", options: ["わたって", "わたりて", "わたんで", "わたして"], answer: 0, explain: "わたります (nhóm 1, đuôi り) → わたって." }
          ]
        }
      ]
    },
    /* ================= TOPIC 4 ================= */
    {
      num: 4,
      title: { jp: "出かける", vi: "Đi chơi, ra ngoài", en: "Going out" },
      culture: {
        title: "待ちあわせに おくれる とき",
        vi: "Người Nhật rất coi trọng đúng giờ. Nếu sắp muộn hẹn, dù chỉ 5 phút, nên nhắn/gọi báo trước: すみません、10分ぐらい おくれます. Khi đến nơi nói おそく なって すみません hoặc お待たせしました. Lý do thường đưa ra là tàu trễ (でんしゃが おくれて) hoặc tắc đường (じゅうたいで)."
      },
      lessons: [
        {
          num: 7,
          title: { jp: "10時でも いいですか", romaji: "Juu-ji demo ii desu ka", vi: "10 giờ có được không?" },
          cando: [
            "Hẹn giờ và địa điểm gặp nhau, đề xuất thay đổi bằng 〜でも いいですか.",
            "Báo mình sẽ đến muộn và nêu lý do.",
            "Viết email ngắn xin lỗi vì đến muộn."
          ],
          vocab: [
            { jp: "待ちあわせ", kana: "まちあわせ", romaji: "machiawase", vi: "hẹn gặp", type: "n" },
            { jp: "待ちます", kana: "まちます", romaji: "machimasu", vi: "đợi", type: "v" },
            { jp: "出かけます", kana: "でかけます", romaji: "dekakemasu", vi: "ra ngoài, đi chơi", type: "v" },
            { jp: "会います", kana: "あいます", romaji: "aimasu", vi: "gặp", type: "v" },
            { jp: "おくれます", kana: "おくれます", romaji: "okuremasu", vi: "đến muộn", type: "v" },
            { jp: "止まります", kana: "とまります", romaji: "tomarimasu", vi: "dừng (tàu, xe)", type: "v" },
            { jp: "まよいます", kana: "まよいます", romaji: "mayoimasu", vi: "lạc (đường)", type: "v" },
            { jp: "時間", kana: "じかん", romaji: "jikan", vi: "thời gian, giờ", type: "n" },
            { jp: "場所", kana: "ばしょ", romaji: "basho", vi: "địa điểm", type: "n" },
            { jp: "駅", kana: "えき", romaji: "eki", vi: "ga", type: "n" },
            { jp: "日", kana: "ひ", romaji: "hi", vi: "ngày", type: "n" },
            { jp: "かいさつ", kana: "かいさつ", romaji: "kaisatsu", vi: "cửa soát vé", type: "n" },
            { jp: "出口", kana: "でぐち", romaji: "deguchi", vi: "lối ra", type: "n" },
            { jp: "東口", kana: "ひがしぐち", romaji: "higashi-guchi", vi: "cửa đông", type: "n" },
            { jp: "西口", kana: "にしぐち", romaji: "nishi-guchi", vi: "cửa tây", type: "n" },
            { jp: "きっぷうりば", kana: "きっぷうりば", romaji: "kippu-uriba", vi: "quầy bán vé", type: "n" },
            { jp: "じゅうたい", kana: "じゅうたい", romaji: "juutai", vi: "tắc đường", type: "n" },
            { jp: "じこ", kana: "じこ", romaji: "jiko", vi: "tai nạn", type: "n" },
            { jp: "ざんぎょう", kana: "ざんぎょう", romaji: "zangyoo", vi: "làm thêm giờ", type: "n" },
            { jp: "ねぼう", kana: "ねぼう", romaji: "neboo", vi: "ngủ quên", type: "n" },
            { jp: "〜でも いいですか", kana: "〜でもいいですか", romaji: "-demo ii desu ka", vi: "〜 có được không?", type: "expr" },
            { jp: "だいじょうぶです", kana: "だいじょうぶです", romaji: "daijoobu desu", vi: "không sao, được", type: "expr" },
            { jp: "ちょっと…", kana: "ちょっと", romaji: "chotto", vi: "hơi khó... (từ chối nhẹ)", type: "expr" },
            { jp: "すみません", kana: "すみません", romaji: "sumimasen", vi: "xin lỗi", type: "expr" },
            { jp: "〜分ぐらい", kana: "〜ふんぐらい", romaji: "-fun gurai", vi: "khoảng 〜 phút", type: "expr" },
            { jp: "お待たせしました", kana: "おまたせしました", romaji: "omatase shimashita", vi: "xin lỗi đã để bạn đợi", type: "expr" },
            { jp: "えいがかん", kana: "えいがかん", romaji: "eegakan", vi: "rạp chiếu phim", type: "n" },
            { jp: "メール", kana: "メール", romaji: "meeru", vi: "email, tin nhắn", type: "n" }
          ],
          grammar: [
            {
              pattern: "N でも いいですか",
              meaning: "N có được không? (đề xuất phương án khác)",
              explain: "でも ở đây mang nghĩa (dù là) N cũng được chứ?, dùng khi đề xuất thời gian/địa điểm thay thế. Trả lời đồng ý: はい、いいですよ / だいじょうぶです; không đồng ý: すみません、ちょっと…",
              examples: [
                { jp: "10時でも いいですか。…はい、いいですよ。", vi: "10 giờ có được không? ... Vâng, được." },
                { jp: "場所は 駅の 東口でも いいですか。", vi: "Địa điểm ở cửa đông của ga có được không?" },
                { jp: "日曜日でも いいですか。…日曜日は ちょっと…", vi: "Chủ nhật có được không? ... Chủ nhật thì hơi khó..." }
              ]
            },
            {
              pattern: "N で、おくれます",
              meaning: "Vì N nên (tôi) sẽ đến muộn",
              explain: "Danh từ chỉ nguyên nhân + で diễn tả lý do (thường là lý do khách quan): じゅうたいで (vì tắc đường), じこで (vì tai nạn), ざんぎょうで (vì làm thêm giờ).",
              examples: [
                { jp: "じゅうたいで、おくれます。", vi: "Vì tắc đường nên tôi sẽ đến muộn." },
                { jp: "ざんぎょうで、30分ぐらい おくれます。", vi: "Vì làm thêm giờ nên tôi muộn khoảng 30 phút." }
              ]
            },
            {
              pattern: "V-て、おくれます",
              meaning: "Vì V nên (tôi) sẽ đến muộn",
              explain: "Dạng て của động từ cũng diễn tả nguyên nhân dẫn đến kết quả ở vế sau. 道に まよって (lạc đường), でんしゃが 止まって (tàu dừng), ねぼうして (ngủ quên).",
              examples: [
                { jp: "道に まよって、おくれます。", vi: "Tôi bị lạc đường nên sẽ đến muộn." },
                { jp: "でんしゃが 止まって、おくれました。", vi: "Tàu dừng nên tôi đã đến muộn." },
                { jp: "ねぼうして、おくれました。すみません。", vi: "Tôi ngủ quên nên đến muộn. Xin lỗi." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "待ちあわせ", vi: "Hẹn gặp" },
            lines: [
              { s: "さとう", jp: "土曜日、いっしょに えいがを 見ませんか。", vi: "Thứ bảy cùng đi xem phim không?" },
              { s: "ホセ", jp: "いいですね。何時に 会いますか。", vi: "Hay đấy. Mấy giờ gặp?" },
              { s: "さとう", jp: "9時は どうですか。", vi: "9 giờ thế nào?" },
              { s: "ホセ", jp: "9時は ちょっと… 10時でも いいですか。", vi: "9 giờ thì hơi khó... 10 giờ có được không?" },
              { s: "さとう", jp: "はい、だいじょうぶです。場所は 駅の 東口でも いいですか。", vi: "Được. Địa điểm ở cửa đông ga được không?" },
              { s: "ホセ", jp: "はい。じゃ、10時に 東口で。", vi: "Vâng. Vậy 10 giờ ở cửa đông nhé." },
              { s: "さとう", jp: "（土曜日 電話で）もしもし、ホセさん？すみません、でんしゃが 止まって、10分ぐらい おくれます。", vi: "(Thứ bảy, qua điện thoại) Alô, José? Xin lỗi, tàu dừng nên tôi muộn khoảng 10 phút." },
              { s: "ホセ", jp: "わかりました。きっぷうりばの 前で 待っています。", vi: "Tôi hiểu rồi. Tôi đợi ở trước quầy vé." }
            ]
          },
          reading: {
            title: { jp: "ちこくの れんらくの メール", vi: "Email báo đến muộn" },
            jp: "田中さん\nおはようございます。カーラです。\nすみません。今、道に まよって、ちょっと おくれます。\n20分ぐらい おくれます。\n駅の 西口の 出口に いますか。\nすぐ 行きます。\nカーラ",
            vi: "Anh Tanaka,\nChào buổi sáng. Carla đây.\nXin lỗi. Bây giờ tôi bị lạc đường nên sẽ đến hơi muộn.\nMuộn khoảng 20 phút.\nAnh đang ở lối ra cửa tây của ga phải không?\nTôi đến ngay.\nCarla"
          },
          kanji: [
            { k: "時", on: "ジ", kun: "とき", vi: "giờ, thời", ex: "時間（じかん）: thời gian、10時（じゅうじ）" },
            { k: "間", on: "カン", kun: "あいだ", vi: "khoảng", ex: "時間（じかん）: thời gian" },
            { k: "場", on: "ジョウ", kun: "ば", vi: "nơi", ex: "場所（ばしょ）: địa điểm" },
            { k: "所", on: "ショ", kun: "ところ", vi: "chỗ", ex: "場所（ばしょ）: địa điểm" },
            { k: "駅", on: "エキ", kun: "", vi: "ga", ex: "駅（えき）: nhà ga" },
            { k: "日", on: "ニチ", kun: "ひ", vi: "ngày", ex: "日（ひ）: ngày、日曜日（にちようび）" },
            { k: "出", on: "シュツ", kun: "で-る、だ-す", vi: "ra", ex: "出かけます（でかけます）: ra ngoài、出口（でぐち）" },
            { k: "待", on: "タイ", kun: "ま-つ", vi: "đợi", ex: "待ちます（まちます）: đợi" },
            { k: "止", on: "シ", kun: "と-まる", vi: "dừng", ex: "止まります（とまります）: dừng" }
          ],
          quiz: [
            { q: "10時（　）いいですか。", options: ["でも", "では", "にも", "が"], answer: 0, explain: "N でも いいですか = N có được không (đề xuất thay thế)." },
            { q: "じゅうたい（　）、おくれます。", options: ["で", "に", "を", "が"], answer: 0, explain: "Danh từ chỉ nguyên nhân + で." },
            { q: "道に（　）、おくれます。", options: ["まよって", "まよいて", "まよんで", "まよりて"], answer: 0, explain: "まよいます (đuôi い) → まよって." },
            { q: "「おくれます」 nghĩa là gì?", options: ["đến muộn", "đợi", "gặp", "ra ngoài"], answer: 0, explain: "おくれます = trễ, đến muộn." },
            { q: "「場所」 đọc là gì?", options: ["ばしょ", "じょうしょ", "ばところ", "ばじょ"], answer: 0, explain: "場所（ばしょ）= địa điểm." },
            { q: "Khi đến muộn, câu nào phù hợp nói với người đang đợi?", options: ["お待たせしました。", "お元気ですか。", "いただきます。", "おつかれさま。"], answer: 0, explain: "お待たせしました = xin lỗi đã để bạn đợi." },
            { q: "でんしゃが（　）、おくれました。", options: ["止まって", "止まりて", "止まんで", "止めて"], answer: 0, explain: "止まります → 止まって." }
          ]
        },
        {
          num: 8,
          title: { jp: "もう やけいを 見に 行きましたか", romaji: "Moo yakee o mi ni ikimashita ka", vi: "Bạn đã đi ngắm cảnh đêm chưa?" },
          cando: [
            "Hỏi và trả lời đã làm việc gì đó chưa với もう / まだ.",
            "Rủ đi đâu đó để làm gì bằng 〜に 行きます.",
            "Nói về thứ tự việc làm: trước/sau một việc khác.",
            "Viết email rủ bạn đi chơi."
          ],
          vocab: [
            { jp: "やけい", kana: "やけい", romaji: "yakee", vi: "cảnh đêm", type: "n" },
            { jp: "びじゅつかん", kana: "びじゅつかん", romaji: "bijutsukan", vi: "bảo tàng mỹ thuật", type: "n" },
            { jp: "はくぶつかん", kana: "はくぶつかん", romaji: "hakubutsukan", vi: "bảo tàng", type: "n" },
            { jp: "どうぶつえん", kana: "どうぶつえん", romaji: "doobutsuen", vi: "sở thú", type: "n" },
            { jp: "すいぞくかん", kana: "すいぞくかん", romaji: "suizokukan", vi: "thuỷ cung", type: "n" },
            { jp: "おてら", kana: "おてら", romaji: "otera", vi: "chùa", type: "n" },
            { jp: "じんじゃ", kana: "じんじゃ", romaji: "jinja", vi: "đền thần đạo", type: "n" },
            { jp: "おんせん", kana: "おんせん", romaji: "onsen", vi: "suối nước nóng", type: "n" },
            { jp: "さくら", kana: "さくら", romaji: "sakura", vi: "hoa anh đào", type: "n" },
            { jp: "買いもの", kana: "かいもの", romaji: "kaimono", vi: "mua sắm", type: "n" },
            { jp: "さんぽ", kana: "さんぽ", romaji: "sanpo", vi: "đi dạo", type: "n" },
            { jp: "食事", kana: "しょくじ", romaji: "shokuji", vi: "bữa ăn", type: "n" },
            { jp: "仕事", kana: "しごと", romaji: "shigoto", vi: "công việc", type: "n" },
            { jp: "朝", kana: "あさ", romaji: "asa", vi: "buổi sáng", type: "n" },
            { jp: "昼", kana: "ひる", romaji: "hiru", vi: "buổi trưa", type: "n" },
            { jp: "夜", kana: "よる", romaji: "yoru", vi: "buổi tối", type: "n" },
            { jp: "前", kana: "まえ", romaji: "mae", vi: "trước", type: "n" },
            { jp: "後", kana: "あと", romaji: "ato", vi: "sau", type: "n" },
            { jp: "もう", kana: "もう", romaji: "moo", vi: "đã, rồi", type: "adv" },
            { jp: "まだ", kana: "まだ", romaji: "mada", vi: "chưa", type: "adv" },
            { jp: "乗ります", kana: "のります", romaji: "norimasu", vi: "lên (xe, tàu)", type: "v" },
            { jp: "おります", kana: "おります", romaji: "orimasu", vi: "xuống (xe, tàu)", type: "v" },
            { jp: "おすし", kana: "おすし", romaji: "osushi", vi: "sushi", type: "n" },
            { jp: "てんぼうだい", kana: "てんぼうだい", romaji: "tenboodai", vi: "đài quan sát", type: "n" },
            { jp: "しせつ", kana: "しせつ", romaji: "shisetsu", vi: "cơ sở, công trình công cộng", type: "n" },
            { jp: "さそいます", kana: "さそいます", romaji: "sasoimasu", vi: "rủ, mời", type: "v" },
            { jp: "東京タワー", kana: "とうきょうタワー", romaji: "Tookyoo tawaa", vi: "tháp Tokyo", type: "n" }
          ],
          grammar: [
            {
              pattern: "もう V-ましたか / いいえ、まだです",
              meaning: "Đã V chưa? / Chưa.",
              explain: "もう + động từ quá khứ = đã... rồi. Hỏi もう〜ましたか (đã... chưa?). Trả lời có: はい、もう V-ました; trả lời chưa: いいえ、まだです (KHÔNG nói まだ V-ませんでした).",
              examples: [
                { jp: "もう びじゅつかんに 行きましたか。…いいえ、まだです。", vi: "Bạn đã đi bảo tàng mỹ thuật chưa? ... Chưa." },
                { jp: "おすしは もう 食べましたか。…はい、もう 食べました。", vi: "Sushi bạn ăn chưa? ... Rồi, tôi ăn rồi." }
              ]
            },
            {
              pattern: "N に 行きます / V-ます（bỏ ます）に 行きます",
              meaning: "Đi để làm N / đi để V",
              explain: "Mục đích di chuyển + に + 行きます/来ます. Với danh từ hành động (買いもの, さんぽ, 食事) dùng trực tiếp; với động từ dùng gốc ます: 見ます → 見に 行きます, 食べます → 食べに 行きます.",
              examples: [
                { jp: "買いものに 行きます。", vi: "Tôi đi mua sắm." },
                { jp: "さくらを 見に 行きます。", vi: "Tôi đi ngắm hoa anh đào." },
                { jp: "いっしょに やけいを 見に 行きませんか。", vi: "Cùng đi ngắm cảnh đêm không?" }
              ]
            },
            {
              pattern: "N の 前に、〜 / N の 後で、〜",
              meaning: "Trước N, ... / Sau N, ...",
              explain: "前に (trước) và 後で (sau) đi với danh từ bằng の. Lưu ý 後 đọc là あと và đi với で, còn 前 đi với に.",
              examples: [
                { jp: "朝ごはんの 前に、さんぽを します。", vi: "Trước bữa sáng tôi đi dạo." },
                { jp: "朝ごはんの 後で、仕事を します。", vi: "Sau bữa sáng tôi làm việc." },
                { jp: "仕事の 後で、食事に 行きませんか。", vi: "Sau giờ làm đi ăn không?" }
              ]
            }
          ],
          dialogue: {
            title: { jp: "もう 行きましたか", vi: "Đã đi chưa?" },
            lines: [
              { s: "やまだ", jp: "ホセさん、もう 東京タワーに 行きましたか。", vi: "José, bạn đã đi tháp Tokyo chưa?" },
              { s: "ホセ", jp: "はい、もう 行きました。先週 行きました。", vi: "Rồi, tôi đi rồi. Tuần trước." },
              { s: "やまだ", jp: "じゃ、やけいは？もう 見に 行きましたか。", vi: "Thế cảnh đêm? Đã đi ngắm chưa?" },
              { s: "ホセ", jp: "いいえ、まだです。", vi: "Chưa." },
              { s: "やまだ", jp: "じゃ、金曜日、いっしょに 見に 行きませんか。", vi: "Vậy thứ sáu cùng đi ngắm không?" },
              { s: "ホセ", jp: "いいですね。何時に 行きますか。", vi: "Hay đấy. Mấy giờ đi?" },
              { s: "やまだ", jp: "仕事の 後で、6時に 駅で 会いましょう。食事の 前に てんぼうだいに 行きましょう。", vi: "Sau giờ làm, 6 giờ gặp ở ga nhé. Trước khi ăn mình lên đài quan sát." },
              { s: "ホセ", jp: "わかりました。たのしみです。", vi: "Tôi hiểu rồi. Mong lắm." }
            ]
          },
          reading: {
            title: { jp: "おすしは もう 食べました", vi: "Sushi thì tôi ăn rồi" },
            jp: "私は 先月 日本に 来ました。\nおすしは もう 食べました。とても おいしかったです。\nおてらにも もう 行きました。京都の おてらは きれいでした。\nでも、おんせんは まだです。来月 友だちと おんせんに 行きます。\n東京の やけいも まだ 見ていません。\n週末、仕事の 後で、やけいを 見に 行きます。",
            vi: "Tháng trước tôi đến Nhật.\nSushi thì tôi ăn rồi. Rất ngon.\nChùa tôi cũng đi rồi. Chùa ở Kyoto rất đẹp.\nNhưng suối nước nóng thì chưa. Tháng sau tôi đi onsen với bạn.\nCảnh đêm Tokyo tôi cũng chưa xem.\nCuối tuần, sau giờ làm, tôi sẽ đi ngắm cảnh đêm."
          },
          kanji: [
            { k: "食", on: "ショク", kun: "た-べる", vi: "ăn", ex: "食事（しょくじ）: bữa ăn、食べます" },
            { k: "事", on: "ジ", kun: "こと", vi: "việc", ex: "食事（しょくじ）、仕事（しごと）" },
            { k: "仕", on: "シ", kun: "", vi: "làm, phụng sự", ex: "仕事（しごと）: công việc" },
            { k: "前", on: "ゼン", kun: "まえ", vi: "trước", ex: "前（まえ）: trước" },
            { k: "後", on: "ゴ", kun: "あと、うし-ろ", vi: "sau", ex: "後で（あとで）: sau đó" },
            { k: "朝", on: "チョウ", kun: "あさ", vi: "sáng", ex: "朝（あさ）、朝ごはん" },
            { k: "昼", on: "チュウ", kun: "ひる", vi: "trưa", ex: "昼（ひる）、昼ごはん" },
            { k: "夜", on: "ヤ", kun: "よる", vi: "tối, đêm", ex: "夜（よる）: buổi tối" },
            { k: "乗", on: "ジョウ", kun: "の-る", vi: "lên xe", ex: "乗ります（のります）: lên (tàu, xe)" }
          ],
          quiz: [
            { q: "もう びじゅつかんに 行きましたか。…いいえ、（　）。", options: ["まだです", "まだ 行きませんでした", "もう 行きません", "まだ 行きました"], answer: 0, explain: "Trả lời chưa làm: いいえ、まだです." },
            { q: "さくらを（　）に 行きます。", options: ["見", "見る", "見て", "見ます"], answer: 0, explain: "Gốc động từ (bỏ ます) + に 行きます: 見に 行きます." },
            { q: "朝ごはんの（　）、さんぽを します。", options: ["前に", "前で", "後に", "後の"], answer: 0, explain: "前に = trước khi; 後で = sau khi." },
            { q: "仕事の（　）、食事に 行きましょう。", options: ["後で", "後に", "前で", "後"], answer: 0, explain: "N の 後で = sau N." },
            { q: "「食事」 đọc là gì?", options: ["しょくじ", "たべごと", "しょくごと", "しょくし"], answer: 0, explain: "食事（しょくじ）= bữa ăn." },
            { q: "買いもの（　）行きます。", options: ["に", "を", "で", "が"], answer: 0, explain: "Mục đích di chuyển + に 行きます." },
            { q: "「乗ります」 nghĩa là gì?", options: ["lên (xe, tàu)", "xuống (xe)", "đợi", "dừng"], answer: 0, explain: "乗ります（のります）= lên tàu/xe; おります = xuống." }
          ]
        }
      ]
    },
    /* ================= TOPIC 5 ================= */
    {
      num: 5,
      title: { jp: "外国語と 外国文化", vi: "Ngoại ngữ và văn hoá nước ngoài", en: "Languages and cultures of other countries" },
      culture: {
        title: "ことばを 学ぶ とき",
        vi: "Ở Nhật có nhiều lớp dạy văn hoá nước ngoài (フラメンコ, 中国語, ヨガ...) tại trung tâm văn hoá địa phương (カルチャーセンター), thường học 週に 1回. Khi nhờ người Nhật giải thích từ, cách nói lịch sự là 〜を おしえて くださいませんか. Người Nhật thường khen 日本語が 上手ですね khi bạn nói tiếng Nhật, chỉ cần đáp いいえ、まだまだです."
      },
      lessons: [
        {
          num: 9,
          title: { jp: "日本語は はつおんが かんたんです", romaji: "Nihongo wa hatsuon ga kantan desu", vi: "Tiếng Nhật có phát âm đơn giản" },
          cando: [
            "Nói được điểm dễ/khó của một ngoại ngữ.",
            "Nhờ người khác giải thích nghĩa từ, cách đọc kanji một cách lịch sự.",
            "Nói về trường học và việc học của mình."
          ],
          vocab: [
            { jp: "はつおん", kana: "はつおん", romaji: "hatsuon", vi: "phát âm", type: "n" },
            { jp: "たんご", kana: "たんご", romaji: "tango", vi: "từ vựng", type: "n" },
            { jp: "ぶんぽう", kana: "ぶんぽう", romaji: "bunpoo", vi: "ngữ pháp", type: "n" },
            { jp: "かんじ", kana: "かんじ", romaji: "kanji", vi: "chữ Hán", type: "n" },
            { jp: "もじ", kana: "もじ", romaji: "moji", vi: "chữ viết", type: "n" },
            { jp: "いみ", kana: "いみ", romaji: "imi", vi: "nghĩa", type: "n" },
            { jp: "読みかた", kana: "よみかた", romaji: "yomikata", vi: "cách đọc", type: "n" },
            { jp: "書きかた", kana: "かきかた", romaji: "kakikata", vi: "cách viết", type: "n" },
            { jp: "かんたん", kana: "かんたん", romaji: "kantan", vi: "đơn giản", type: "adj-na" },
            { jp: "むずかしい", kana: "むずかしい", romaji: "muzukashii", vi: "khó", type: "adj-i" },
            { jp: "やさしい", kana: "やさしい", romaji: "yasashii", vi: "dễ", type: "adj-i" },
            { jp: "話します", kana: "はなします", romaji: "hanashimasu", vi: "nói", type: "v" },
            { jp: "書きます", kana: "かきます", romaji: "kakimasu", vi: "viết", type: "v" },
            { jp: "おしえます", kana: "おしえます", romaji: "oshiemasu", vi: "dạy, chỉ", type: "v" },
            { jp: "わかります", kana: "わかります", romaji: "wakarimasu", vi: "hiểu", type: "v" },
            { jp: "おぼえます", kana: "おぼえます", romaji: "oboemasu", vi: "ghi nhớ", type: "v" },
            { jp: "勉強", kana: "べんきょう", romaji: "benkyoo", vi: "học", type: "n" },
            { jp: "学校", kana: "がっこう", romaji: "gakkoo", vi: "trường học", type: "n" },
            { jp: "小学校", kana: "しょうがっこう", romaji: "shoogakkoo", vi: "trường tiểu học", type: "n" },
            { jp: "中学校", kana: "ちゅうがっこう", romaji: "chuugakkoo", vi: "trường THCS", type: "n" },
            { jp: "高校", kana: "こうこう", romaji: "kookoo", vi: "trường THPT", type: "n" },
            { jp: "大学", kana: "だいがく", romaji: "daigaku", vi: "đại học", type: "n" },
            { jp: "先生", kana: "せんせい", romaji: "sensee", vi: "giáo viên", type: "n" },
            { jp: "学生", kana: "がくせい", romaji: "gakusee", vi: "sinh viên, học sinh", type: "n" },
            { jp: "〜年生", kana: "〜ねんせい", romaji: "-nensee", vi: "học sinh năm thứ 〜", type: "counter" },
            { jp: "スペイン語", kana: "スペインご", romaji: "Supeingo", vi: "tiếng Tây Ban Nha", type: "n" },
            { jp: "中国語", kana: "ちゅうごくご", romaji: "Chuugokugo", vi: "tiếng Trung", type: "n" },
            { jp: "ベトナム語", kana: "ベトナムご", romaji: "Betonamugo", vi: "tiếng Việt", type: "n" },
            { jp: "おねがいが あります", kana: "おねがいがあります", romaji: "onegai ga arimasu", vi: "tôi có việc muốn nhờ", type: "expr" },
            { jp: "じしょ", kana: "じしょ", romaji: "jisho", vi: "từ điển", type: "n" }
          ],
          grammar: [
            {
              pattern: "N1 は N2 が adj です",
              meaning: "N1 thì N2 (tính chất)",
              explain: "Mẫu câu nêu chủ đề N1 rồi nhận xét về một khía cạnh N2 của nó. 日本語は はつおんが かんたんです = Tiếng Nhật, phát âm thì đơn giản. Dùng để so sánh các mặt dễ/khó của ngôn ngữ.",
              examples: [
                { jp: "スペイン語は たんごが かんたんです。", vi: "Tiếng Tây Ban Nha có từ vựng đơn giản." },
                { jp: "日本語は かんじが むずかしいです。", vi: "Tiếng Nhật thì kanji khó." },
                { jp: "ベトナム語は はつおんが むずかしいです。", vi: "Tiếng Việt có phát âm khó." }
              ]
            },
            {
              pattern: "V-る のが adj です",
              meaning: "Việc V thì (tính chất)",
              explain: "Động từ dạng từ điển + の để danh từ hoá, sau đó + が + tính từ. 話すのが おもしろいです = việc nói thì thú vị. Có thể dùng với 好きです, むずかしいです, たのしいです...",
              examples: [
                { jp: "中国語は 話すのが おもしろいです。", vi: "Tiếng Trung nói thì thú vị." },
                { jp: "かんじは 書くのが むずかしいです。", vi: "Kanji viết thì khó." },
                { jp: "日本語を 話すのが 好きです。", vi: "Tôi thích nói tiếng Nhật." }
              ]
            },
            {
              pattern: "V-て くださいませんか",
              meaning: "Bạn có thể V giúp tôi được không? (rất lịch sự)",
              explain: "Lịch sự hơn V-て ください, dùng khi nhờ vả người lớn tuổi hoặc người không thân. Thường mở đầu bằng すみません、おねがいが あるんですが.",
              examples: [
                { jp: "この ことばの いみを おしえて くださいませんか。", vi: "Anh/chị có thể cho tôi biết nghĩa của từ này được không?" },
                { jp: "もう一度 言って くださいませんか。", vi: "Anh/chị nói lại lần nữa được không?" },
                { jp: "この さくぶんを 見て くださいませんか。", vi: "Thầy/cô xem giúp bài văn này được không?" }
              ]
            },
            {
              pattern: "V-ます（bỏ ます）かた",
              meaning: "Cách V",
              explain: "Gốc ます của động từ + かた tạo thành danh từ chỉ cách làm: 読みます → 読みかた (cách đọc), 書きます → 書きかた (cách viết), 使います → 使いかた (cách dùng). Trợ từ trước đó đổi thành の: かんじの 読みかた.",
              examples: [
                { jp: "この かんじの 読みかたが わかりません。", vi: "Tôi không biết cách đọc chữ kanji này." },
                { jp: "この ことばの 使いかたを おしえて ください。", vi: "Hãy chỉ cho tôi cách dùng từ này." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "日本語は どうですか", vi: "Tiếng Nhật thế nào?" },
            lines: [
              { s: "やまだ", jp: "リンさん、日本語の 勉強は どうですか。", vi: "Linh, việc học tiếng Nhật thế nào?" },
              { s: "リン", jp: "日本語は はつおんが かんたんです。でも、かんじが むずかしいです。", vi: "Tiếng Nhật phát âm đơn giản. Nhưng kanji thì khó." },
              { s: "やまだ", jp: "そうですね。かんじは 読みかたが たくさん ありますから。", vi: "Đúng vậy. Vì kanji có nhiều cách đọc mà." },
              { s: "リン", jp: "ええ。でも、日本語を 話すのが 好きです。", vi: "Vâng. Nhưng tôi thích nói tiếng Nhật." },
              { s: "やまだ", jp: "ベトナム語は どうですか。", vi: "Tiếng Việt thì sao?" },
              { s: "リン", jp: "ベトナム語は ぶんぽうが かんたんですが、はつおんが むずかしいです。", vi: "Tiếng Việt ngữ pháp đơn giản nhưng phát âm khó." },
              { s: "リン", jp: "あのう、すみません。おねがいが あるんですが。この かんじの 読みかたを おしえて くださいませんか。", vi: "À, xin lỗi. Tôi có việc muốn nhờ. Chị có thể chỉ cho tôi cách đọc chữ kanji này được không?" },
              { s: "やまだ", jp: "ああ、これは「べんきょう」ですよ。", vi: "À, chữ này đọc là べんきょう." },
              { s: "リン", jp: "ありがとうございます。", vi: "Cảm ơn chị." }
            ]
          },
          reading: {
            title: { jp: "おねがいが あります", vi: "Tôi có việc muốn nhờ" },
            jp: "田中先生\nこんにちは。アンナです。\n今、日本語の さくぶんを 書いています。\nでも、かんじの 書きかたが わかりません。\nそれから、この ことばの いみも わかりません。\nすみませんが、金曜日の じゅぎょうの 後で、おしえて くださいませんか。\nよろしく おねがいします。\nアンナ",
            vi: "Thầy Tanaka,\nEm chào thầy. Em là Anna.\nEm đang viết bài văn tiếng Nhật.\nNhưng em không biết cách viết kanji.\nVà em cũng không hiểu nghĩa của từ này.\nXin lỗi thầy, sau giờ học thứ sáu, thầy có thể chỉ cho em được không ạ?\nEm cảm ơn thầy.\nAnna"
          },
          kanji: [
            { k: "学", on: "ガク", kun: "まな-ぶ", vi: "học", ex: "学校（がっこう）、大学（だいがく）、学生（がくせい）" },
            { k: "校", on: "コウ", kun: "", vi: "trường", ex: "学校（がっこう）: trường học" },
            { k: "小", on: "ショウ", kun: "ちい-さい", vi: "nhỏ", ex: "小学校（しょうがっこう）: tiểu học" },
            { k: "中", on: "チュウ", kun: "なか", vi: "giữa, trung", ex: "中学校（ちゅうがっこう）: THCS" },
            { k: "高", on: "コウ", kun: "たか-い", vi: "cao", ex: "高校（こうこう）: THPT" },
            { k: "大", on: "ダイ", kun: "おお-きい", vi: "lớn", ex: "大学（だいがく）: đại học" },
            { k: "先", on: "セン", kun: "さき", vi: "trước", ex: "先生（せんせい）: giáo viên" },
            { k: "生", on: "セイ", kun: "い-きる", vi: "sinh, sống", ex: "学生（がくせい）、1年生（いちねんせい）" },
            { k: "年", on: "ネン", kun: "とし", vi: "năm", ex: "〜年生（ねんせい）: học sinh năm 〜" },
            { k: "勉", on: "ベン", kun: "", vi: "cố gắng", ex: "勉強（べんきょう）: học" },
            { k: "強", on: "キョウ", kun: "つよ-い", vi: "mạnh", ex: "勉強（べんきょう）: học" }
          ],
          quiz: [
            { q: "日本語（　）はつおん（　）かんたんです。", options: ["は／が", "が／は", "の／を", "は／を"], answer: 0, explain: "N1 は N2 が adj: chủ đề は, khía cạnh が." },
            { q: "中国語は（　）のが おもしろいです。", options: ["話す", "話します", "話して", "話し"], answer: 0, explain: "Trước の dùng động từ dạng từ điển." },
            { q: "この ことばの いみを おしえて（　）。", options: ["くださいませんか", "くださいますか", "ください ませんか", "ませんか"], answer: 0, explain: "V-て くださいませんか = nhờ vả rất lịch sự." },
            { q: "Danh từ chỉ cách đọc của 「読みます」 là?", options: ["読みかた", "読むかた", "読みほう", "読んでかた"], answer: 0, explain: "Gốc ます + かた: 読みかた." },
            { q: "「高校」 đọc là gì?", options: ["こうこう", "たかこう", "こうがっこう", "たかがっこう"], answer: 0, explain: "高校（こうこう）= trường THPT." },
            { q: "「かんたん」 nghĩa là gì?", options: ["đơn giản", "khó", "thú vị", "quan trọng"], answer: 0, explain: "かんたん（な）= đơn giản; むずかしい = khó." },
            { q: "「学生」 đọc là gì?", options: ["がくせい", "がっせい", "がくしょう", "まなぶせい"], answer: 0, explain: "学生（がくせい）= học sinh, sinh viên." }
          ]
        },
        {
          num: 10,
          title: { jp: "いつか 日本に 行きたいです", romaji: "Itsuka Nihon ni ikitai desu", vi: "Một ngày nào đó tôi muốn đi Nhật" },
          cando: [
            "Nói về điều mình muốn làm (〜たいです).",
            "Nói về hoạt động văn hoá đang theo học với tần suất.",
            "Nói thử làm việc gì (〜て みます) và đề nghị cùng làm (〜ましょうか)."
          ],
          vocab: [
            { jp: "文化", kana: "ぶんか", romaji: "bunka", vi: "văn hoá", type: "n" },
            { jp: "外国文化", kana: "がいこくぶんか", romaji: "gaikoku-bunka", vi: "văn hoá nước ngoài", type: "n" },
            { jp: "音楽", kana: "おんがく", romaji: "ongaku", vi: "âm nhạc", type: "n" },
            { jp: "旅行", kana: "りょこう", romaji: "ryokoo", vi: "du lịch", type: "n" },
            { jp: "留学", kana: "りゅうがく", romaji: "ryuugaku", vi: "du học", type: "n" },
            { jp: "友だち", kana: "ともだち", romaji: "tomodachi", vi: "bạn bè", type: "n" },
            { jp: "楽しい", kana: "たのしい", romaji: "tanoshii", vi: "vui", type: "adj-i" },
            { jp: "週", kana: "しゅう", romaji: "shuu", vi: "tuần", type: "n" },
            { jp: "〜回", kana: "〜かい", romaji: "-kai", vi: "〜 lần", type: "counter" },
            { jp: "いつか", kana: "いつか", romaji: "itsuka", vi: "một ngày nào đó", type: "adv" },
            { jp: "ほんやく", kana: "ほんやく", romaji: "hon'yaku", vi: "biên dịch", type: "n" },
            { jp: "つうやく", kana: "つうやく", romaji: "tsuuyaku", vi: "phiên dịch", type: "n" },
            { jp: "フラメンコ", kana: "フラメンコ", romaji: "furamenko", vi: "nhảy flamenco", type: "n" },
            { jp: "ヨガ", kana: "ヨガ", romaji: "yoga", vi: "yoga", type: "n" },
            { jp: "からて", kana: "からて", romaji: "karate", vi: "karate", type: "n" },
            { jp: "しょどう", kana: "しょどう", romaji: "shodoo", vi: "thư pháp", type: "n" },
            { jp: "さどう", kana: "さどう", romaji: "sadoo", vi: "trà đạo", type: "n" },
            { jp: "おどり", kana: "おどり", romaji: "odori", vi: "múa, nhảy", type: "n" },
            { jp: "ならいます", kana: "ならいます", romaji: "naraimasu", vi: "học (có thầy)", type: "v" },
            { jp: "はたらきます", kana: "はたらきます", romaji: "hatarakimasu", vi: "làm việc", type: "v" },
            { jp: "話して みます", kana: "はなしてみます", romaji: "hanashite mimasu", vi: "thử nói", type: "v" },
            { jp: "レストラン", kana: "レストラン", romaji: "resutoran", vi: "nhà hàng", type: "n" },
            { jp: "きょうしつ", kana: "きょうしつ", romaji: "kyooshitsu", vi: "lớp học", type: "n" },
            { jp: "イベント", kana: "イベント", romaji: "ibento", vi: "sự kiện", type: "n" },
            { jp: "きょうみが あります", kana: "きょうみがあります", romaji: "kyoomi ga arimasu", vi: "có hứng thú", type: "expr" },
            { jp: "日本人", kana: "にほんじん", romaji: "Nihonjin", vi: "người Nhật", type: "n" },
            { jp: "アメリカ", kana: "アメリカ", romaji: "Amerika", vi: "Mỹ", type: "n" }
          ],
          grammar: [
            {
              pattern: "V-ます（bỏ ます）たいです",
              meaning: "Muốn V",
              explain: "Gốc ます + たいです diễn tả mong muốn của người nói. Tân ngữ có thể dùng を hoặc が. Phủ định: たくないです; quá khứ: たかったです. Không dùng để nói về mong muốn của người thứ ba.",
              examples: [
                { jp: "いつか 日本に 行きたいです。", vi: "Một ngày nào đó tôi muốn đi Nhật." },
                { jp: "ほんやくの 仕事を したいです。", vi: "Tôi muốn làm công việc biên dịch." },
                { jp: "日本の 大学に 留学したいです。", vi: "Tôi muốn du học ở đại học Nhật." }
              ]
            },
            {
              pattern: "週に 1回 V-ています",
              meaning: "Mỗi tuần V 1 lần (thói quen)",
              explain: "Khoảng thời gian + に + số lần (回) diễn tả tần suất. 〜ています ở đây chỉ thói quen đang duy trì. 月に 2回 = tháng 2 lần; 年に 1回 = năm 1 lần.",
              examples: [
                { jp: "週に 1回 フラメンコを ならっています。", vi: "Tôi học flamenco mỗi tuần 1 lần." },
                { jp: "月に 2回 日本語の きょうしつに 行っています。", vi: "Tôi đến lớp tiếng Nhật tháng 2 lần." }
              ]
            },
            {
              pattern: "V-て みます",
              meaning: "Thử V",
              explain: "Dạng て + みます = thử làm xem sao. Thường dùng khi muốn trải nghiệm điều mới: 食べて みます (ăn thử), 話して みます (nói thử), 行って みたいです (muốn đi thử).",
              examples: [
                { jp: "日本人と 日本語で 話して みます。", vi: "Tôi sẽ thử nói tiếng Nhật với người Nhật." },
                { jp: "この りょうりを 食べて みたいです。", vi: "Tôi muốn ăn thử món này." },
                { jp: "しょどうを やって みました。", vi: "Tôi đã thử tập thư pháp." }
              ]
            },
            {
              pattern: "V-ましょうか",
              meaning: "Chúng ta cùng V nhé? / Để tôi V nhé?",
              explain: "ましょうか dùng để đề nghị cùng làm hoặc đề nghị giúp đỡ. Nhẹ nhàng hơn ましょう. Trả lời đồng ý: はい、おねがいします / ええ、そうしましょう.",
              examples: [
                { jp: "いっしょに 駅に 行きましょうか。", vi: "Cùng đi đến ga nhé?" },
                { jp: "日本語で 話しましょうか。", vi: "Mình nói bằng tiếng Nhật nhé?" }
              ]
            }
          ],
          dialogue: {
            title: { jp: "何を ならっていますか", vi: "Bạn đang học gì?" },
            lines: [
              { s: "さとう", jp: "カーラさんは 今、何か ならっていますか。", vi: "Carla bây giờ đang học gì không?" },
              { s: "カーラ", jp: "はい。週に 1回 しょどうを ならっています。", vi: "Có. Tôi học thư pháp tuần 1 lần." },
              { s: "さとう", jp: "へえ、しょどうですか。どうですか。", vi: "Ồ, thư pháp à. Thế nào?" },
              { s: "カーラ", jp: "むずかしいですが、楽しいです。いつか さどうも ならいたいです。", vi: "Khó nhưng vui. Một ngày nào đó tôi muốn học cả trà đạo." },
              { s: "さとう", jp: "いいですね。私は 外国文化に きょうみが あります。スペインの フラメンコを やって みたいです。", vi: "Hay quá. Tôi có hứng thú với văn hoá nước ngoài. Tôi muốn thử nhảy flamenco Tây Ban Nha." },
              { s: "カーラ", jp: "駅の 近くに フラメンコの きょうしつが ありますよ。", vi: "Gần ga có lớp flamenco đấy." },
              { s: "さとう", jp: "そうですか。", vi: "Vậy à." },
              { s: "カーラ", jp: "土曜日、いっしょに 見に 行きましょうか。", vi: "Thứ bảy cùng đi xem nhé?" },
              { s: "さとう", jp: "ええ、おねがいします。", vi: "Vâng, nhờ bạn." }
            ]
          },
          reading: {
            title: { jp: "私の 町の 外国文化", vi: "Văn hoá nước ngoài ở thị trấn tôi" },
            jp: "私の 町には 外国文化の イベントが たくさん あります。\n春は ブラジルの おどりの イベントが あります。にぎやかで、楽しいです。\n私は 週に 1回 中国語を ならっています。先生は 中国人です。\n中国語は はつおんが むずかしいですが、おもしろいです。\n町には 中国の レストランが あります。ときどき 先生と 行って、中国語で 話して みます。\nいつか 中国に 旅行したいです。",
            vi: "Thị trấn tôi có nhiều sự kiện văn hoá nước ngoài.\nMùa xuân có sự kiện múa Brazil. Nhộn nhịp và vui.\nTôi học tiếng Trung mỗi tuần 1 lần. Giáo viên là người Trung Quốc.\nTiếng Trung phát âm khó nhưng thú vị.\nTrong thị trấn có nhà hàng Trung Quốc. Thỉnh thoảng tôi đi cùng thầy và thử nói tiếng Trung.\nMột ngày nào đó tôi muốn đi du lịch Trung Quốc."
          },
          kanji: [
            { k: "文", on: "ブン", kun: "ふみ", vi: "văn", ex: "文化（ぶんか）: văn hoá" },
            { k: "化", on: "カ", kun: "ば-ける", vi: "hoá", ex: "文化（ぶんか）: văn hoá" },
            { k: "音", on: "オン", kun: "おと", vi: "âm thanh", ex: "音楽（おんがく）: âm nhạc" },
            { k: "楽", on: "ガク、ラク", kun: "たの-しい", vi: "nhạc, vui", ex: "音楽（おんがく）、楽しい（たのしい）" },
            { k: "旅", on: "リョ", kun: "たび", vi: "du lịch", ex: "旅行（りょこう）: du lịch" },
            { k: "行", on: "コウ", kun: "い-く", vi: "đi", ex: "旅行（りょこう）、行きます（いきます）" },
            { k: "留", on: "リュウ", kun: "と-める", vi: "lưu lại", ex: "留学（りゅうがく）: du học" },
            { k: "友", on: "ユウ", kun: "とも", vi: "bạn", ex: "友だち（ともだち）: bạn bè" },
            { k: "週", on: "シュウ", kun: "", vi: "tuần", ex: "週（しゅう）: tuần、週に 1回" },
            { k: "回", on: "カイ", kun: "まわ-る", vi: "lần", ex: "2回（にかい）: 2 lần" }
          ],
          quiz: [
            { q: "いつか 日本に（　）です。", options: ["行きたい", "行くたい", "行ってたい", "行きますたい"], answer: 0, explain: "Gốc ます + たいです: 行きたいです." },
            { q: "週（　）1回 ヨガを ならっています。", options: ["に", "で", "を", "の"], answer: 0, explain: "Khoảng thời gian + に + số lần." },
            { q: "日本人と 日本語で（　）みます。", options: ["話して", "話す", "話し", "話した"], answer: 0, explain: "V-て みます = thử V." },
            { q: "いっしょに 駅に（　）。", options: ["行きましょうか", "行きたいですか", "行ってか", "行きますか"], answer: 0, explain: "ましょうか = đề nghị cùng làm." },
            { q: "「留学」 đọc là gì?", options: ["りゅうがく", "りゅがく", "るがく", "とめがく"], answer: 0, explain: "留学（りゅうがく）= du học." },
            { q: "「ならいます」 nghĩa là gì?", options: ["học (có thầy dạy)", "dạy", "làm việc", "thử"], answer: 0, explain: "ならいます = học với thầy; おしえます = dạy." },
            { q: "Phủ định của 「食べたいです」 là?", options: ["食べたくないです", "食べたいじゃないです", "食べないたいです", "食べたくありますん"], answer: 0, explain: "たい chia như tính từ đuôi い: たくないです." }
          ]
        }
      ]
    }
  ]
});
