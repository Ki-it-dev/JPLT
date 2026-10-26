/* Marugoto Sơ cấp 2 (Elementary 2, A2) — Topic 1-5 */
MARUGOTO.addLevel({
  id: "a2-2",
  order: 3,
  code: "A2",
  name: "Sơ cấp 2",
  nameJp: "初級2",
  nameEn: "Elementary 2",
  color: "#b8651b",
  description: "Hoàn thiện trình độ A2: nói về bạn bè, ăn uống ở ngoài, du lịch, lễ hội, mua sắm online, lịch sử – văn hoá, sinh hoạt eco và cuộc đời. Học thể khả năng, thể bị động, 〜たら, 〜そうです, 〜ように và nhiều mẫu câu phức hơn.",
  topics: [
    /* ===================== TOPIC 1 ===================== */
    {
      num: 1,
      title: { jp: "新しい 友だち", vi: "Bạn mới", en: "New friends" },
      culture: { title: "かぞくを ほめられたとき", vi: "Khi được khen về người thân (vợ/chồng, con cái), người Nhật thường khiêm tốn đáp lại kiểu 「いえいえ、そんなことないです」 thay vì nói 「ありがとう」. Khen gia đình người khác là cách bắt chuyện thân thiện, nhưng người được khen sẽ hạ thấp mình một chút để giữ phép lịch sự." },
      lessons: [
        {
          num: 1,
          title: { jp: "いい 名前ですね", romaji: "Ii namae desu ne", vi: "Tên đẹp nhỉ" },
          cando: [
            "Giới thiệu bản thân, giải thích ý nghĩa tên của mình.",
            "Hỏi và nói về nơi ở, nơi làm việc, tính cách của người mới quen.",
            "Đọc hiểu bài viết ngắn về cách đặt tên cho em bé."
          ],
          vocab: [
            { jp: "自己紹介", kana: "じこしょうかい", romaji: "jikoshookai", vi: "tự giới thiệu", type: "n" },
            { jp: "名前", kana: "なまえ", romaji: "namae", vi: "tên", type: "n" },
            { jp: "意味", kana: "いみ", romaji: "imi", vi: "ý nghĩa", type: "n" },
            { jp: "本屋", kana: "ほんや", romaji: "hon'ya", vi: "hiệu sách", type: "n" },
            { jp: "近く", kana: "ちかく", romaji: "chikaku", vi: "gần, lân cận", type: "n" },
            { jp: "住みます", kana: "すみます", romaji: "sumimasu", vi: "sống, cư trú", type: "v" },
            { jp: "働きます", kana: "はたらきます", romaji: "hatarakimasu", vi: "làm việc", type: "v" },
            { jp: "～番目", kana: "～ばんめ", romaji: "-banme", vi: "thứ ~ (thứ tự)", type: "counter" },
            { jp: "男の子", kana: "おとこのこ", romaji: "otoko no ko", vi: "bé trai", type: "n" },
            { jp: "女の子", kana: "おんなのこ", romaji: "onna no ko", vi: "bé gái", type: "n" },
            { jp: "ところ", kana: "ところ", romaji: "tokoro", vi: "nơi, chỗ", type: "n" },
            { jp: "せいかく", kana: "せいかく", romaji: "seekaku", vi: "tính cách", type: "n" },
            { jp: "明るい", kana: "あかるい", romaji: "akarui", vi: "vui vẻ, sáng sủa", type: "adj-i" },
            { jp: "やさしい", kana: "やさしい", romaji: "yasashii", vi: "hiền, tốt bụng", type: "adj-i" },
            { jp: "まじめ", kana: "まじめ", romaji: "majime", vi: "nghiêm túc, chăm chỉ", type: "adj-na" },
            { jp: "おもしろい", kana: "おもしろい", romaji: "omoshiroi", vi: "thú vị, hài hước", type: "adj-i" },
            { jp: "しずか", kana: "しずか", romaji: "shizuka", vi: "trầm tính, yên tĩnh", type: "adj-na" },
            { jp: "元気", kana: "げんき", romaji: "genki", vi: "khoẻ, năng động", type: "adj-na" },
            { jp: "あかちゃん", kana: "あかちゃん", romaji: "akachan", vi: "em bé", type: "n" },
            { jp: "生まれます", kana: "うまれます", romaji: "umaremasu", vi: "được sinh ra", type: "v" },
            { jp: "つけます", kana: "つけます", romaji: "tsukemasu", vi: "đặt (tên)", type: "v" },
            { jp: "先週", kana: "せんしゅう", romaji: "senshuu", vi: "tuần trước", type: "n" },
            { jp: "買います", kana: "かいます", romaji: "kaimasu", vi: "mua", type: "v" },
            { jp: "はじめまして", kana: "はじめまして", romaji: "hajimemashite", vi: "rất hân hạnh được gặp", type: "expr" },
            { jp: "どうぞ よろしく", kana: "どうぞ よろしく", romaji: "doozo yoroshiku", vi: "mong được giúp đỡ", type: "expr" },
            { jp: "さいたま", kana: "さいたま", romaji: "Saitama", vi: "Saitama (tỉnh gần Tokyo)", type: "n" }
          ],
          grammar: [
            {
              pattern: "N と いう 意味",
              meaning: "có nghĩa là N",
              explain: "Dùng để giải thích ý nghĩa của một từ hay một cái tên. 「X は Y という意味です」 = X có nghĩa là Y. 「という」 ở đây là cách trích dẫn, giống như 「gọi là / nghĩa là」 trong tiếng Việt.",
              examples: [
                { jp: "「一郎」は 1番目の 男の子と いう 意味です。", vi: "「Ichirō」 có nghĩa là con trai đầu lòng." },
                { jp: "「ハナ」は 花と いう 意味です。", vi: "「Hana」 có nghĩa là bông hoa." },
                { jp: "この ことばは どういう 意味ですか。", vi: "Từ này có nghĩa là gì?" }
              ]
            },
            {
              pattern: "N1 と いう N2",
              meaning: "N2 tên là / gọi là N1",
              explain: "Dùng khi nêu tên của một người, địa điểm, cửa hàng… mà người nghe có thể chưa biết. N1 là tên riêng, N2 là loại sự vật (ところ, 店, 人…).",
              examples: [
                { jp: "さいたまと いう ところに 住んでいます。", vi: "Tôi sống ở một nơi tên là Saitama." },
                { jp: "「さくら」と いう 本屋で 働いています。", vi: "Tôi làm ở hiệu sách tên là Sakura." },
                { jp: "田中さんと いう 人を 知っていますか。", vi: "Bạn có biết một người tên là Tanaka không?" }
              ]
            },
            {
              pattern: "(S が) V-た / V-る + N",
              meaning: "N mà (S) đã/đang làm… (mệnh đề bổ nghĩa cho danh từ)",
              explain: "Trong tiếng Nhật, cả một câu có thể đứng trước danh từ để bổ nghĩa. Động từ dùng thể thường (thể từ điển, thể た…). Chủ ngữ bên trong mệnh đề bổ nghĩa thường đánh dấu bằng 「が」 thay vì 「は」. Tiếng Việt: 「cuốn sách (mà) tôi mua tuần trước」.",
              examples: [
                { jp: "先週 私が 買った 本です。", vi: "Đây là cuốn sách tôi mua tuần trước." },
                { jp: "これは 母が 作った りょうりです。", vi: "Đây là món ăn mẹ tôi nấu." },
                { jp: "きのう 会った 人は だれですか。", vi: "Người bạn gặp hôm qua là ai?" }
              ]
            },
            {
              pattern: "N は どんな 人ですか",
              meaning: "N là người như thế nào?",
              explain: "Hỏi về tính cách hoặc ngoại hình. Trả lời bằng tính từ: 明るい人です / まじめな人です. Tính từ đuôi な khi đứng trước danh từ phải thêm な.",
              examples: [
                { jp: "あべさんは どんな 人ですか。…明るくて、やさしい 人です。", vi: "Abe là người thế nào? …Là người vui vẻ và hiền lành." },
                { jp: "山田さんは まじめな 人です。", vi: "Yamada là người nghiêm túc." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "はじめまして", vi: "Lần đầu gặp mặt" },
            lines: [
              { s: "あべ", jp: "はじめまして。あべ ゆうこです。", vi: "Rất hân hạnh. Tôi là Abe Yuko." },
              { s: "ポール", jp: "はじめまして。ポールです。どうぞ よろしく。", vi: "Rất hân hạnh. Tôi là Paul. Mong được giúp đỡ." },
              { s: "あべ", jp: "ポールさんは どこに 住んでいますか。", vi: "Anh Paul sống ở đâu?" },
              { s: "ポール", jp: "さいたまと いう ところに 住んでいます。駅の 近くの 本屋で 働いています。", vi: "Tôi sống ở một nơi tên là Saitama. Tôi làm ở hiệu sách gần ga." },
              { s: "あべ", jp: "そうですか。「ゆうこ」は、「やさしい 子ども」と いう 意味なんですよ。", vi: "Vậy à. 「Yuko」 có nghĩa là 「đứa trẻ hiền lành」 đấy." },
              { s: "ポール", jp: "へえ、いい 名前ですね。", vi: "Ồ, tên đẹp nhỉ." },
              { s: "あべ", jp: "ポールさんの 名前は、どういう 意味ですか。", vi: "Tên Paul có nghĩa là gì?" },
              { s: "ポール", jp: "「小さい」と いう 意味です。私は 3番目の 子どもで、いちばん 小さかったんです。", vi: "Nghĩa là 「nhỏ bé」. Tôi là con thứ ba và nhỏ nhất nhà." }
            ]
          },
          reading: {
            title: { jp: "あかちゃんの 名前", vi: "Tên của em bé" },
            jp: "先週、妹に あかちゃんが 生まれました。女の子です。\n名前は 「はるか」です。「はる」は 春と いう 意味です。\nあかちゃんは 4月に 生まれましたから、この 名前を つけました。\n日本では、男の子の 名前に 「一郎」や 「二郎」が あります。\n「一郎」は 1番目の 男の子、「二郎」は 2番目の 男の子と いう 意味です。\nみなさんの 国では、どうやって 名前を つけますか。",
            vi: "Tuần trước, em gái tôi sinh em bé. Là bé gái.\nTên bé là 「Haruka」. 「Haru」 có nghĩa là mùa xuân.\nVì bé sinh vào tháng 4 nên đặt tên này.\nỞ Nhật, tên bé trai có 「Ichirō」 hay 「Jirō」.\n「Ichirō」 nghĩa là con trai thứ nhất, 「Jirō」 nghĩa là con trai thứ hai.\nỞ nước các bạn, người ta đặt tên như thế nào?"
          },
          kanji: [
            { k: "自", on: "ジ", kun: "みずか(ら)", vi: "tự, bản thân", ex: "自己紹介（じこしょうかい）: tự giới thiệu" },
            { k: "己", on: "コ", kun: "おのれ", vi: "mình, bản thân", ex: "自己（じこ）: bản thân" },
            { k: "紹", on: "ショウ", kun: "", vi: "giới thiệu", ex: "紹介（しょうかい）: giới thiệu" },
            { k: "介", on: "カイ", kun: "", vi: "giới (thiệu)", ex: "紹介（しょうかい）: giới thiệu" },
            { k: "名", on: "メイ", kun: "な", vi: "tên", ex: "名前（なまえ）: tên" },
            { k: "前", on: "ゼン", kun: "まえ", vi: "trước", ex: "名前（なまえ）: tên、前（まえ）: phía trước" },
            { k: "意", on: "イ", kun: "", vi: "ý", ex: "意味（いみ）: ý nghĩa" },
            { k: "味", on: "ミ", kun: "あじ", vi: "vị, nghĩa", ex: "意味（いみ）: ý nghĩa、味（あじ）: vị" },
            { k: "屋", on: "オク", kun: "や", vi: "tiệm, nhà", ex: "本屋（ほんや）: hiệu sách" },
            { k: "近", on: "キン", kun: "ちか(い)", vi: "gần", ex: "近く（ちかく）: gần" },
            { k: "住", on: "ジュウ", kun: "す(む)", vi: "ở, cư trú", ex: "住みます（すみます）: sống" },
            { k: "働", on: "ドウ", kun: "はたら(く)", vi: "làm việc", ex: "働きます（はたらきます）: làm việc" },
            { k: "番", on: "バン", kun: "", vi: "số thứ tự", ex: "1番目（いちばんめ）: thứ nhất" },
            { k: "目", on: "モク", kun: "め", vi: "mắt; thứ ~", ex: "2番目（にばんめ）: thứ hai" }
          ],
          quiz: [
            { q: "「意味」 đọc là gì?", options: ["いみ", "いま", "あじ", "いし"], answer: 0, explain: "意味（いみ）= ý nghĩa." },
            { q: "「一郎」は 1番目の 男の子（　）意味です。", options: ["という", "といって", "と", "の"], answer: 0, explain: "N という意味 = có nghĩa là N." },
            { q: "Chọn câu đúng: 「Đây là cuốn sách tôi mua tuần trước.」", options: ["先週 私が 買った 本です。", "先週 私は 買います 本です。", "先週 私が 買う 本でした。", "先週 本を 買った 私です。"], answer: 0, explain: "Mệnh đề bổ nghĩa: 私が 買った + 本." },
            { q: "さいたま（　）いう ところに 住んでいます。", options: ["と", "を", "に", "で"], answer: 0, explain: "N1 という N2: nơi tên là Saitama." },
            { q: "「働きます」 có nghĩa là gì?", options: ["làm việc", "sống", "mua", "đặt tên"], answer: 0, explain: "働きます（はたらきます）= làm việc." },
            { q: "「明るくて、やさしい 人です」 nghĩa là gì?", options: ["Là người vui vẻ và hiền lành.", "Là người trầm tính và nghiêm túc.", "Là người nhỏ bé và hiền.", "Là người cao và vui vẻ."], answer: 0, explain: "明るい = vui vẻ/sáng sủa, やさしい = hiền lành." },
            { q: "Cách nối tính từ đuôi な với danh từ: 「người nghiêm túc」", options: ["まじめな 人", "まじめい 人", "まじめ 人", "まじめの 人"], answer: 0, explain: "Tính từ な + な + danh từ: まじめな人." }
          ]
        },
        {
          num: 2,
          title: { jp: "めがねを かけている 人です", romaji: "Megane o kakete iru hito desu", vi: "Là người đang đeo kính" },
          cando: [
            "Miêu tả ngoại hình, trang phục và hành động của một người để chỉ người đó là ai.",
            "Nói ấn tượng về một người (có vẻ hiền, có vẻ giỏi…).",
            "Đọc hiểu đoạn văn giới thiệu bạn bè."
          ],
          vocab: [
            { jp: "兄", kana: "あに", romaji: "ani", vi: "anh trai (của tôi)", type: "n" },
            { jp: "お兄さん", kana: "おにいさん", romaji: "oniisan", vi: "anh trai (người khác)", type: "n" },
            { jp: "姉", kana: "あね", romaji: "ane", vi: "chị gái (của tôi)", type: "n" },
            { jp: "お姉さん", kana: "おねえさん", romaji: "oneesan", vi: "chị gái (người khác)", type: "n" },
            { jp: "弟", kana: "おとうと", romaji: "otooto", vi: "em trai", type: "n" },
            { jp: "妹", kana: "いもうと", romaji: "imooto", vi: "em gái", type: "n" },
            { jp: "家族", kana: "かぞく", romaji: "kazoku", vi: "gia đình", type: "n" },
            { jp: "めがね", kana: "めがね", romaji: "megane", vi: "kính", type: "n" },
            { jp: "かけます", kana: "かけます", romaji: "kakemasu", vi: "đeo (kính)", type: "v" },
            { jp: "ぼうし", kana: "ぼうし", romaji: "booshi", vi: "mũ", type: "n" },
            { jp: "かぶります", kana: "かぶります", romaji: "kaburimasu", vi: "đội (mũ)", type: "v" },
            { jp: "シャツ", kana: "シャツ", romaji: "shatsu", vi: "áo sơ mi", type: "n" },
            { jp: "着ます", kana: "きます", romaji: "kimasu", vi: "mặc (áo)", type: "v" },
            { jp: "ズボン", kana: "ズボン", romaji: "zubon", vi: "quần", type: "n" },
            { jp: "スカート", kana: "スカート", romaji: "sukaato", vi: "váy", type: "n" },
            { jp: "はきます", kana: "はきます", romaji: "hakimasu", vi: "mặc (quần, váy), đi (giày)", type: "v" },
            { jp: "かみ", kana: "かみ", romaji: "kami", vi: "tóc", type: "n" },
            { jp: "長い", kana: "ながい", romaji: "nagai", vi: "dài", type: "adj-i" },
            { jp: "短い", kana: "みじかい", romaji: "mijikai", vi: "ngắn", type: "adj-i" },
            { jp: "せが 高い", kana: "せが たかい", romaji: "se ga takai", vi: "cao (người)", type: "expr" },
            { jp: "せが 低い", kana: "せが ひくい", romaji: "se ga hikui", vi: "thấp (người)", type: "expr" },
            { jp: "歌", kana: "うた", romaji: "uta", vi: "bài hát", type: "n" },
            { jp: "歌います", kana: "うたいます", romaji: "utaimasu", vi: "hát", type: "v" },
            { jp: "上手", kana: "じょうず", romaji: "joozu", vi: "giỏi, khéo", type: "adj-na" },
            { jp: "おどります", kana: "おどります", romaji: "odorimasu", vi: "nhảy, múa", type: "v" },
            { jp: "話します", kana: "はなします", romaji: "hanashimasu", vi: "nói chuyện", type: "v" },
            { jp: "切ります", kana: "きります", romaji: "kirimasu", vi: "cắt", type: "v" },
            { jp: "おいしそう", kana: "おいしそう", romaji: "oishisoo", vi: "trông có vẻ ngon", type: "adj-na" },
            { jp: "けっこんします", kana: "けっこんします", romaji: "kekkon-shimasu", vi: "kết hôn", type: "v" }
          ],
          grammar: [
            {
              pattern: "N が Adj + 人",
              meaning: "người có N (đặc điểm)…",
              explain: "Miêu tả ngoại hình bằng mệnh đề 「N が Adj」 rồi đặt trước danh từ 人. 「あの人は かみが 長いです」 → 「かみが 長い 人」. Chủ ngữ nhỏ bên trong dùng が.",
              examples: [
                { jp: "あの 女の人は かみが 長いです。", vi: "Cô gái kia tóc dài." },
                { jp: "かみが 長い 人は 姉です。", vi: "Người tóc dài là chị tôi." },
                { jp: "せが 高い 人が 兄です。", vi: "Người cao là anh tôi." }
              ]
            },
            {
              pattern: "V-ている + 人",
              meaning: "người đang làm… / người đang mặc, đeo…",
              explain: "Dùng 「V-ている」 trước danh từ để chỉ người đang làm hành động hoặc đang mặc/đeo thứ gì. Lưu ý các động từ mặc: 着る (áo), はく (quần, giày), かぶる (mũ), かける (kính), する (cà vạt, đồng hồ).",
              examples: [
                { jp: "あの 人は 歌を 歌っています。→ 歌を 歌っている 人", vi: "Người kia đang hát. → người đang hát" },
                { jp: "めがねを かけている 人は だれですか。", vi: "Người đang đeo kính là ai?" },
                { jp: "白い シャツを 着ている 人が 弟です。", vi: "Người mặc áo sơ mi trắng là em trai tôi." }
              ]
            },
            {
              pattern: "Adj-そうです / Adj-そうな N",
              meaning: "trông có vẻ… / N trông có vẻ…",
              explain: "Nói ấn tượng từ vẻ bề ngoài. Tính từ い bỏ い + そう (やさしい→やさしそう); tính từ な bỏ な + そう (上手→上手そう). Trước danh từ dùng 「そうな」. Ngoại lệ: いい → よさそう.",
              examples: [
                { jp: "やさしそうです。／上手そうです。", vi: "Trông có vẻ hiền. / Trông có vẻ giỏi." },
                { jp: "やさしそうな 人ですね。", vi: "Trông là người hiền nhỉ." },
                { jp: "その ケーキ、おいしそうですね。", vi: "Cái bánh đó trông ngon quá." }
              ]
            },
            {
              pattern: "Adj-く / Adj-に + V ・ Adj-そうに V",
              meaning: "làm gì một cách… (trạng từ)",
              explain: "Tính từ い đổi い→く, tính từ な thêm に để bổ nghĩa cho động từ. 「そう」 hoạt động như tính từ な nên thành 「そうに」: おいしそうに 食べています = ăn (trông) rất ngon lành.",
              examples: [
                { jp: "かみを 短く 切ります。", vi: "Cắt tóc ngắn." },
                { jp: "上手に 歌います。", vi: "Hát hay." },
                { jp: "子どもが おいしそうに 食べています。", vi: "Đứa bé đang ăn ngon lành." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "どの 人ですか", vi: "Là người nào?" },
            lines: [
              { s: "ポール", jp: "あべさん、この 写真、家族ですか。", vi: "Chị Abe, ảnh này là gia đình chị à?" },
              { s: "あべ", jp: "ええ。これは 兄です。めがねを かけている 人です。", vi: "Vâng. Đây là anh trai tôi. Người đang đeo kính." },
              { s: "ポール", jp: "やさしそうな 人ですね。じゃ、かみが 長い 人は？", vi: "Trông hiền nhỉ. Thế người tóc dài là ai?" },
              { s: "あべ", jp: "姉です。歌が 上手なんですよ。", vi: "Chị gái tôi. Chị ấy hát hay lắm." },
              { s: "ポール", jp: "この 赤い シャツを 着ている 人は？", vi: "Còn người mặc áo sơ mi đỏ này?" },
              { s: "あべ", jp: "弟です。今 歌を 歌っています。", vi: "Em trai tôi. Lúc đó đang hát." },
              { s: "ポール", jp: "楽しそうに 歌っていますね。", vi: "Đang hát rất vui vẻ nhỉ." },
              { s: "あべ", jp: "ええ、弟は いつも 元気です。", vi: "Vâng, em tôi lúc nào cũng năng động." }
            ]
          },
          reading: {
            title: { jp: "あべさんの 新しい 友だち", vi: "Bạn mới của Abe" },
            jp: "私の 新しい 友だちを 紹介します。\nめがねを かけている 人は ポールさんです。\nポールさんは せが 高くて、かみが 短いです。\n本屋で 働いています。とても まじめな 人です。\n青い シャツを 着ている 人は リンさんです。\nリンさんは 歌が 上手で、いつも 楽しそうに 歌っています。\n二人とも、やさしくて、おもしろい 人です。",
            vi: "Tôi xin giới thiệu bạn mới của tôi.\nNgười đang đeo kính là Paul.\nPaul cao và tóc ngắn.\nAnh ấy làm ở hiệu sách. Là người rất nghiêm túc.\nNgười mặc áo sơ mi xanh là Linh.\nLinh hát hay và lúc nào cũng hát rất vui vẻ.\nCả hai đều hiền lành và thú vị."
          },
          kanji: [
            { k: "兄", on: "ケイ", kun: "あに", vi: "anh trai", ex: "兄（あに）、お兄さん（おにいさん）" },
            { k: "姉", on: "シ", kun: "あね", vi: "chị gái", ex: "姉（あね）、お姉さん（おねえさん）" },
            { k: "弟", on: "ダイ", kun: "おとうと", vi: "em trai", ex: "弟（おとうと）: em trai" },
            { k: "妹", on: "マイ", kun: "いもうと", vi: "em gái", ex: "妹（いもうと）: em gái" },
            { k: "家", on: "カ", kun: "いえ", vi: "nhà", ex: "家族（かぞく）: gia đình" },
            { k: "族", on: "ゾク", kun: "", vi: "tộc, họ", ex: "家族（かぞく）: gia đình" },
            { k: "長", on: "チョウ", kun: "なが(い)", vi: "dài", ex: "長い（ながい）: dài" },
            { k: "短", on: "タン", kun: "みじか(い)", vi: "ngắn", ex: "短い（みじかい）: ngắn" },
            { k: "低", on: "テイ", kun: "ひく(い)", vi: "thấp", ex: "低い（ひくい）: thấp" },
            { k: "上", on: "ジョウ", kun: "うえ", vi: "trên; giỏi", ex: "上手（じょうず）: giỏi" },
            { k: "手", on: "シュ", kun: "て", vi: "tay", ex: "上手（じょうず）: giỏi" },
            { k: "歌", on: "カ", kun: "うた、うた(う)", vi: "bài hát, hát", ex: "歌（うた）、歌います（うたいます）" }
          ],
          quiz: [
            { q: "めがねを（　）人は 兄です。", options: ["かけている", "きている", "はいている", "かぶっている"], answer: 0, explain: "Đeo kính dùng động từ かけます." },
            { q: "「người tóc dài」 nói thế nào?", options: ["かみが 長い 人", "かみは 長い 人", "かみを 長い 人", "長い かみ 人"], answer: 0, explain: "Mệnh đề bổ nghĩa dùng が: かみが 長い 人." },
            { q: "「やさしい」+ そう →", options: ["やさしそう", "やさしいそう", "やさしくそう", "やさしなそう"], answer: 0, explain: "Tính từ い bỏ い rồi thêm そう." },
            { q: "子どもが（　）食べています。", options: ["おいしそうに", "おいしそうな", "おいしく", "おいしい"], answer: 0, explain: "そう + に bổ nghĩa cho động từ." },
            { q: "「弟」 đọc là gì?", options: ["おとうと", "いもうと", "あに", "あね"], answer: 0, explain: "弟（おとうと）= em trai." },
            { q: "かみを（　）切ります。", options: ["短く", "短い", "短に", "短"], answer: 0, explain: "Tính từ い → く + động từ." },
            { q: "「上手に 歌います」 nghĩa là?", options: ["Hát hay", "Hát to", "Hát vui", "Hát nhỏ"], answer: 0, explain: "上手に = một cách giỏi/khéo." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 2 ===================== */
    {
      num: 2,
      title: { jp: "店で 食べる", vi: "Ăn ở nhà hàng", en: "Eating out" },
      culture: { title: "レストランで 店の 人を よぶとき", vi: "Ở nhà hàng Nhật, muốn gọi nhân viên bạn nói 「すみません」 và giơ tay nhẹ. Nhiều quán có nút bấm gọi nhân viên trên bàn. Không nên vẫy tay to hoặc gọi lớn tiếng; ở quán bình dân gọi 「すみませーん」 kéo dài một chút là bình thường." },
      lessons: [
        {
          num: 3,
          title: { jp: "おすすめは 何ですか", romaji: "Osusume wa nan desu ka", vi: "Món gợi ý là gì?" },
          cando: [
            "Hỏi nhân viên về món ăn và nguyên liệu, gọi món ở nhà hàng.",
            "Nói lý do thích một nhà hàng, giới thiệu nhà hàng mình thích.",
            "Đọc hiểu thực đơn và đoạn hội thoại gọi món."
          ],
          vocab: [
            { jp: "客", kana: "きゃく", romaji: "kyaku", vi: "khách", type: "n" },
            { jp: "注文", kana: "ちゅうもん", romaji: "chuumon", vi: "gọi món, đặt hàng", type: "n" },
            { jp: "洋食", kana: "ようしょく", romaji: "yooshoku", vi: "món Âu", type: "n" },
            { jp: "和食", kana: "わしょく", romaji: "washoku", vi: "món Nhật", type: "n" },
            { jp: "牛肉", kana: "ぎゅうにく", romaji: "gyuuniku", vi: "thịt bò", type: "n" },
            { jp: "ぶた肉", kana: "ぶたにく", romaji: "butaniku", vi: "thịt lợn", type: "n" },
            { jp: "とり肉", kana: "とりにく", romaji: "toriniku", vi: "thịt gà", type: "n" },
            { jp: "地方", kana: "ちほう", romaji: "chihoo", vi: "địa phương, vùng", type: "n" },
            { jp: "有名", kana: "ゆうめい", romaji: "yuumee", vi: "nổi tiếng", type: "adj-na" },
            { jp: "生", kana: "なま", romaji: "nama", vi: "sống, tươi", type: "n" },
            { jp: "冷たい", kana: "つめたい", romaji: "tsumetai", vi: "lạnh (đồ vật)", type: "adj-i" },
            { jp: "おすすめ", kana: "おすすめ", romaji: "osusume", vi: "món/điều gợi ý", type: "n" },
            { jp: "ステーキ", kana: "ステーキ", romaji: "suteeki", vi: "bít tết", type: "n" },
            { jp: "サラダ", kana: "サラダ", romaji: "sarada", vi: "salad", type: "n" },
            { jp: "スープ", kana: "スープ", romaji: "suupu", vi: "súp", type: "n" },
            { jp: "ざいりょう", kana: "ざいりょう", romaji: "zairyoo", vi: "nguyên liệu", type: "n" },
            { jp: "メニュー", kana: "メニュー", romaji: "menyuu", vi: "thực đơn", type: "n" },
            { jp: "店員", kana: "てんいん", romaji: "ten'in", vi: "nhân viên cửa hàng", type: "n" },
            { jp: "野菜", kana: "やさい", romaji: "yasai", vi: "rau", type: "n" },
            { jp: "魚", kana: "さかな", romaji: "sakana", vi: "cá", type: "n" },
            { jp: "さしみ", kana: "さしみ", romaji: "sashimi", vi: "sashimi", type: "n" },
            { jp: "てんぷら", kana: "てんぷら", romaji: "tenpura", vi: "tempura", type: "n" },
            { jp: "とんかつ", kana: "とんかつ", romaji: "tonkatsu", vi: "thịt lợn chiên xù", type: "n" },
            { jp: "～ずつ", kana: "～ずつ", romaji: "-zutsu", vi: "mỗi ~ (một)", type: "other" },
            { jp: "入っています", kana: "はいっています", romaji: "haitte imasu", vi: "có chứa, có trong", type: "v" },
            { jp: "よく", kana: "よく", romaji: "yoku", vi: "thường xuyên", type: "adv" },
            { jp: "決めます", kana: "きめます", romaji: "kimemasu", vi: "quyết định", type: "v" },
            { jp: "ください", kana: "ください", romaji: "kudasai", vi: "cho tôi…", type: "expr" }
          ],
          grammar: [
            {
              pattern: "S1 ので、S2",
              meaning: "Vì S1 nên S2",
              explain: "「ので」 nêu lý do, nhẹ nhàng và lịch sự hơn 「から」. Trước ので dùng thể thường (おいしいので, 有名なので, 学生なので, 食べるので). Với tính từ な và danh từ dùng 「なので」.",
              examples: [
                { jp: "この 店は おいしいので、よく 来ます。", vi: "Vì quán này ngon nên tôi hay đến." },
                { jp: "この 地方の 牛肉は 有名なので、ぜひ 食べてください。", vi: "Thịt bò vùng này nổi tiếng nên hãy ăn thử nhé." },
                { jp: "今日は 暑いので、冷たい ものが 食べたいです。", vi: "Hôm nay nóng nên tôi muốn ăn gì đó lạnh." }
              ]
            },
            {
              pattern: "私が 好きなのは N です",
              meaning: "Thứ tôi thích là N",
              explain: "「の」 thay thế cho danh từ (もの/こと) để biến cụm 「私が 好きな」 thành chủ ngữ. Dùng khi muốn nhấn mạnh phần thông tin đứng sau は.",
              examples: [
                { jp: "私が 好きなのは、ステーキです。", vi: "Món tôi thích là bít tết." },
                { jp: "この 店で いちばん 有名なのは、さしみです。", vi: "Món nổi tiếng nhất ở quán này là sashimi." },
                { jp: "私が よく 食べるのは、和食です。", vi: "Thứ tôi hay ăn là món Nhật." }
              ]
            },
            {
              pattern: "N なら、〜",
              meaning: "Nếu là N thì…",
              explain: "Đưa ra gợi ý dựa trên chủ đề mà người kia nhắc đến. 「野菜なら、このサラダがいいですよ」 = Nếu (muốn) rau thì salad này ngon đấy. Rất hay dùng khi giới thiệu, tư vấn.",
              examples: [
                { jp: "野菜なら、この サラダが いいですよ。", vi: "Nếu là rau thì salad này ngon đấy." },
                { jp: "和食なら、駅前の 店が おすすめです。", vi: "Nếu là món Nhật thì quán trước ga là gợi ý của tôi." },
                { jp: "魚なら、さしみが いちばんです。", vi: "Nếu là cá thì sashimi là số một." }
              ]
            },
            {
              pattern: "Số + ずつ",
              meaning: "mỗi (người/loại) … một",
              explain: "「ずつ」 diễn tả chia đều hoặc lặp lại cùng số lượng. 1つずつ = mỗi thứ một cái; 2本ずつ = mỗi loại hai chai; 3人ずつ = mỗi nhóm ba người.",
              examples: [
                { jp: "サラダと スープを 1つずつ ください。", vi: "Cho tôi mỗi loại một phần salad và súp." },
                { jp: "ビールを 2本ずつ 注文しました。", vi: "Mỗi người gọi hai chai bia." },
                { jp: "3人ずつ テーブルに すわってください。", vi: "Mỗi bàn ngồi ba người." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "レストランで", vi: "Ở nhà hàng" },
            lines: [
              { s: "リン", jp: "すみません。おすすめは 何ですか。", vi: "Xin lỗi. Món gợi ý là gì ạ?" },
              { s: "店員", jp: "この 地方の 牛肉の ステーキが 有名なので、おすすめです。", vi: "Bít tết bò của vùng này nổi tiếng nên tôi gợi ý món đó." },
              { s: "リン", jp: "そうですか。魚なら 何が いいですか。", vi: "Vậy à. Nếu là cá thì món nào ngon?" },
              { s: "店員", jp: "魚なら、さしみが いいですよ。今日の 魚は とても 新しいです。", vi: "Nếu là cá thì sashimi ngon ạ. Cá hôm nay rất tươi." },
              { s: "リン", jp: "この スープには 何が 入っていますか。", vi: "Trong súp này có gì?" },
              { s: "店員", jp: "野菜と とり肉が 入っています。", vi: "Có rau và thịt gà ạ." },
              { s: "リン", jp: "じゃ、ステーキと さしみを 1つずつ、スープを 2つ ください。", vi: "Vậy cho tôi bít tết và sashimi mỗi loại một phần, súp hai phần." },
              { s: "店員", jp: "はい、かしこまりました。", vi: "Vâng, tôi đã rõ ạ." }
            ]
          },
          reading: {
            title: { jp: "レストランの 注文", vi: "Gọi món ở nhà hàng" },
            jp: "私が よく 行く 店は、駅の 近くの 「さくら」と いう レストランです。\n和食も 洋食も ありますが、私が 好きなのは 和食です。\nこの 店の 魚は とても 新しいので、さしみが おいしいです。\n肉なら、とんかつが おすすめです。ぶた肉が やわらかいです。\n友だちと 行くとき、いろいろな りょうりを 1つずつ 注文して、みんなで 食べます。\nねだんも 安いので、ぜひ 行ってみてください。",
            vi: "Quán tôi hay đến là nhà hàng tên 「Sakura」 gần ga.\nCó cả món Nhật và món Âu, nhưng tôi thích món Nhật.\nCá ở quán này rất tươi nên sashimi ngon.\nNếu là thịt thì tonkatsu là món gợi ý. Thịt lợn mềm.\nKhi đi với bạn, chúng tôi gọi mỗi món một phần rồi cùng ăn.\nGiá cũng rẻ nên hãy thử đến nhé."
          },
          kanji: [
            { k: "客", on: "キャク", kun: "", vi: "khách", ex: "客（きゃく）、お客さん（おきゃくさん）" },
            { k: "注", on: "チュウ", kun: "そそ(ぐ)", vi: "chú (ý), rót", ex: "注文（ちゅうもん）: gọi món" },
            { k: "文", on: "ブン、モン", kun: "", vi: "văn", ex: "注文（ちゅうもん）: gọi món" },
            { k: "洋", on: "ヨウ", kun: "", vi: "Tây, dương", ex: "洋食（ようしょく）: món Âu" },
            { k: "和", on: "ワ", kun: "", vi: "Nhật, hoà", ex: "和食（わしょく）: món Nhật" },
            { k: "食", on: "ショク", kun: "た(べる)", vi: "ăn", ex: "和食（わしょく）、食べます" },
            { k: "牛", on: "ギュウ", kun: "うし", vi: "bò", ex: "牛肉（ぎゅうにく）: thịt bò" },
            { k: "肉", on: "ニク", kun: "", vi: "thịt", ex: "牛肉（ぎゅうにく）: thịt bò" },
            { k: "地", on: "チ", kun: "", vi: "đất, địa", ex: "地方（ちほう）: địa phương" },
            { k: "方", on: "ホウ", kun: "かた", vi: "phương, cách", ex: "地方（ちほう）、食べ方（たべかた）" },
            { k: "有", on: "ユウ", kun: "あ(る)", vi: "có", ex: "有名（ゆうめい）: nổi tiếng" },
            { k: "名", on: "メイ", kun: "な", vi: "tên", ex: "有名（ゆうめい）: nổi tiếng" },
            { k: "生", on: "セイ", kun: "なま、う(まれる)", vi: "sống, tươi; sinh", ex: "生（なま）: sống、生まれます" },
            { k: "冷", on: "レイ", kun: "つめ(たい)", vi: "lạnh", ex: "冷たい（つめたい）: lạnh" }
          ],
          quiz: [
            { q: "この 店は おいしい（　）、よく 来ます。", options: ["ので", "のに", "でも", "なら"], answer: 0, explain: "〜ので = vì… nên…" },
            { q: "有名 + ので →", options: ["有名なので", "有名ので", "有名いので", "有名だので"], answer: 0, explain: "Tính từ な + なので." },
            { q: "野菜（　）、この サラダが いいですよ。", options: ["なら", "ので", "でも", "から"], answer: 0, explain: "N なら = nếu là N thì…" },
            { q: "「私が 好きなのは、ステーキです」 nghĩa là?", options: ["Món tôi thích là bít tết.", "Tôi không thích bít tết.", "Bít tết là món nổi tiếng.", "Tôi gọi bít tết."], answer: 0, explain: "〜のは N です: thứ … là N." },
            { q: "サラダと スープを 1つ（　）ください。", options: ["ずつ", "だけ", "しか", "も"], answer: 0, explain: "1つずつ = mỗi loại một." },
            { q: "「和食」 nghĩa là?", options: ["món Nhật", "món Âu", "món Trung", "món Hàn"], answer: 0, explain: "和 = Nhật, 食 = ăn." },
            { q: "「冷たい」 đọc là?", options: ["つめたい", "さむい", "あつい", "つよい"], answer: 0, explain: "冷たい（つめたい）= lạnh (đồ vật)." }
          ]
        },
        {
          num: 4,
          title: { jp: "どうやって 食べますか", romaji: "Dooyatte tabemasu ka", vi: "Ăn như thế nào?" },
          cando: [
            "Hỏi và giải thích cách ăn một món ăn, dùng gia vị gì.",
            "Nói những điều không được làm (quy tắc) khi ăn.",
            "Đọc hiểu đoạn giới thiệu một món/gia vị và viết về món ăn nước mình."
          ],
          vocab: [
            { jp: "ご飯", kana: "ごはん", romaji: "gohan", vi: "cơm", type: "n" },
            { jp: "塩", kana: "しお", romaji: "shio", vi: "muối", type: "n" },
            { jp: "しょうゆ", kana: "しょうゆ", romaji: "shooyu", vi: "xì dầu", type: "n" },
            { jp: "さとう", kana: "さとう", romaji: "satoo", vi: "đường", type: "n" },
            { jp: "マヨネーズ", kana: "マヨネーズ", romaji: "mayoneezu", vi: "mayonnaise", type: "n" },
            { jp: "ソース", kana: "ソース", romaji: "soosu", vi: "nước sốt", type: "n" },
            { jp: "こしょう", kana: "こしょう", romaji: "koshoo", vi: "hạt tiêu", type: "n" },
            { jp: "わさび", kana: "わさび", romaji: "wasabi", vi: "wasabi", type: "n" },
            { jp: "ちょうみりょう", kana: "ちょうみりょう", romaji: "choomiryoo", vi: "gia vị", type: "n" },
            { jp: "全部", kana: "ぜんぶ", romaji: "zenbu", vi: "tất cả", type: "n" },
            { jp: "食べ方", kana: "たべかた", romaji: "tabekata", vi: "cách ăn", type: "n" },
            { jp: "作り方", kana: "つくりかた", romaji: "tsukurikata", vi: "cách làm", type: "n" },
            { jp: "熱い", kana: "あつい", romaji: "atsui", vi: "nóng (đồ vật)", type: "adj-i" },
            { jp: "苦手", kana: "にがて", romaji: "nigate", vi: "không giỏi, không ưa", type: "adj-na" },
            { jp: "入れます", kana: "いれます", romaji: "iremasu", vi: "cho vào", type: "v" },
            { jp: "かけます", kana: "かけます", romaji: "kakemasu", vi: "rưới, rắc lên", type: "v" },
            { jp: "つけます", kana: "つけます", romaji: "tsukemasu", vi: "chấm", type: "v" },
            { jp: "まぜます", kana: "まぜます", romaji: "mazemasu", vi: "trộn", type: "v" },
            { jp: "とうふ", kana: "とうふ", romaji: "toofu", vi: "đậu phụ", type: "n" },
            { jp: "かんぱいします", kana: "かんぱいします", romaji: "kanpai-shimasu", vi: "nâng ly, cạn ly", type: "v" },
            { jp: "はし", kana: "はし", romaji: "hashi", vi: "đũa", type: "n" },
            { jp: "スプーン", kana: "スプーン", romaji: "supuun", vi: "thìa", type: "n" },
            { jp: "からい", kana: "からい", romaji: "karai", vi: "cay", type: "adj-i" },
            { jp: "あまい", kana: "あまい", romaji: "amai", vi: "ngọt", type: "adj-i" },
            { jp: "すっぱい", kana: "すっぱい", romaji: "suppai", vi: "chua", type: "adj-i" },
            { jp: "だめ", kana: "だめ", romaji: "dame", vi: "không được", type: "adj-na" },
            { jp: "たまご", kana: "たまご", romaji: "tamago", vi: "trứng", type: "n" },
            { jp: "いけません", kana: "いけません", romaji: "ikemasen", vi: "không được (cấm)", type: "expr" }
          ],
          grammar: [
            {
              pattern: "V-ては いけません / V-ては だめです",
              meaning: "Không được làm…",
              explain: "Diễn tả điều cấm, quy tắc. Thể て + は + いけません (lịch sự) hoặc だめです (thân mật hơn). Trong hội thoại thường rút gọn 「ては」→「ちゃ」, 「では」→「じゃ」: 食べちゃだめ, 飲んじゃいけません.",
              examples: [
                { jp: "ここで 食べては いけません。", vi: "Không được ăn ở đây." },
                { jp: "この 水は 飲んじゃ だめです。", vi: "Nước này không uống được đâu." },
                { jp: "さしみは 熱く しては いけません。", vi: "Sashimi không được làm nóng." }
              ]
            },
            {
              pattern: "V1-て から、V2",
              meaning: "Sau khi V1 thì V2",
              explain: "Nhấn mạnh thứ tự: làm V1 xong rồi mới V2. Khác với 「V1-て、V2」 chỉ liệt kê, 「てから」 nhấn mạnh V2 phải sau V1.",
              examples: [
                { jp: "飲み物は、かんぱいしてから、飲みましょう。", vi: "Đồ uống thì hãy nâng ly rồi mới uống nhé." },
                { jp: "手を あらってから、食べてください。", vi: "Rửa tay xong rồi hãy ăn." },
                { jp: "ソースを かけてから、まぜます。", vi: "Rưới sốt lên rồi trộn." }
              ]
            },
            {
              pattern: "N に N を かけて / つけて 食べます ・ 何も つけないで 食べます",
              meaning: "ăn kèm với… / ăn không kèm gì",
              explain: "Thể て nối cách ăn: かけて (rưới lên), つけて (chấm), 入れて (cho vào). Phủ định cách thức dùng 「V-ないで」: 何も つけないで 食べます = ăn mà không chấm gì.",
              examples: [
                { jp: "とうふステーキに 塩を かけて 食べます。", vi: "Ăn bít tết đậu phụ rắc muối." },
                { jp: "さしみは しょうゆに つけて 食べます。", vi: "Sashimi thì chấm xì dầu ăn." },
                { jp: "私は 何も つけないで 食べます。", vi: "Tôi ăn mà không chấm gì cả." }
              ]
            },
            {
              pattern: "V-る と、〜",
              meaning: "Hễ/khi làm V thì… (kết quả tự nhiên)",
              explain: "「と」 nối hai vế: vế sau là kết quả tất yếu, tự nhiên xảy ra khi vế trước xảy ra. Trước と dùng thể từ điển. Vế sau không dùng ý chí, mệnh lệnh.",
              examples: [
                { jp: "とうふステーキに マヨネーズを つけて 食べると、おいしいです。", vi: "Ăn bít tết đậu phụ chấm mayonnaise thì ngon." },
                { jp: "わさびを たくさん 入れると、からいです。", vi: "Cho nhiều wasabi vào thì cay." },
                { jp: "さとうを 入れると、あまく なります。", vi: "Cho đường vào thì sẽ ngọt." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "とうふステーキの 食べ方", vi: "Cách ăn bít tết đậu phụ" },
            lines: [
              { s: "ポール", jp: "これは どうやって 食べますか。", vi: "Món này ăn thế nào?" },
              { s: "あべ", jp: "とうふステーキに 塩を かけて 食べます。しょうゆでも いいですよ。", vi: "Rắc muối lên bít tết đậu phụ rồi ăn. Xì dầu cũng được." },
              { s: "ポール", jp: "マヨネーズを つけても いいですか。", vi: "Chấm mayonnaise có được không?" },
              { s: "あべ", jp: "ええ。マヨネーズを つけて 食べると、おいしいですよ。", vi: "Được. Chấm mayonnaise ăn thì ngon đấy." },
              { s: "ポール", jp: "じゃ、ビールを…", vi: "Vậy thì bia…" },
              { s: "あべ", jp: "あ、まだ 飲んじゃ だめですよ。かんぱいしてから 飲みましょう。", vi: "À, chưa uống được đâu. Nâng ly rồi hãy uống." },
              { s: "ポール", jp: "すみません。わさびは 苦手なので、入れないで 食べても いいですか。", vi: "Xin lỗi. Tôi không ăn được wasabi nên ăn không cho wasabi được không?" },
              { s: "あべ", jp: "もちろん。何も つけないで 食べても おいしいですよ。", vi: "Tất nhiên. Ăn không chấm gì cũng ngon mà." }
            ]
          },
          reading: {
            title: { jp: "日本の マヨネーズ", vi: "Mayonnaise Nhật Bản" },
            jp: "日本の マヨネーズは たまごと 油と すで 作ります。\n少し すっぱくて、あまいです。\n日本人は サラダだけじゃなくて、いろいろな りょうりに マヨネーズを かけて 食べます。\nたとえば、おこのみやきや たこやきに かけると、とても おいしいです。\nご飯に マヨネーズを まぜて 食べる 人も います。\n外国の 人は 「え？」と 言いますが、一度 食べてみてください。",
            vi: "Mayonnaise Nhật làm từ trứng, dầu và giấm.\nHơi chua và ngọt.\nNgười Nhật không chỉ ăn với salad mà còn rưới mayonnaise lên nhiều món khác.\nVí dụ, rưới lên okonomiyaki hay takoyaki thì rất ngon.\nCũng có người trộn mayonnaise với cơm để ăn.\nNgười nước ngoài hay nói 「Hả?」, nhưng hãy thử ăn một lần xem."
          },
          kanji: [
            { k: "飯", on: "ハン", kun: "めし", vi: "cơm", ex: "ご飯（ごはん）: cơm" },
            { k: "塩", on: "エン", kun: "しお", vi: "muối", ex: "塩（しお）: muối" },
            { k: "全", on: "ゼン", kun: "まった(く)", vi: "toàn bộ", ex: "全部（ぜんぶ）: tất cả" },
            { k: "部", on: "ブ", kun: "", vi: "bộ, phần", ex: "全部（ぜんぶ）: tất cả" },
            { k: "方", on: "ホウ", kun: "かた", vi: "cách", ex: "食べ方（たべかた）: cách ăn" },
            { k: "熱", on: "ネツ", kun: "あつ(い)", vi: "nóng", ex: "熱い（あつい）: nóng" },
            { k: "苦", on: "ク", kun: "にが(い)", vi: "khổ, đắng", ex: "苦手（にがて）: không giỏi" },
            { k: "手", on: "シュ", kun: "て", vi: "tay", ex: "苦手（にがて）: không ưa" },
            { k: "入", on: "ニュウ", kun: "い(れる)、はい(る)", vi: "vào", ex: "入れます（いれます）: cho vào" }
          ],
          quiz: [
            { q: "ここで 食べ（　）いけません。", options: ["ては", "ても", "てから", "ると"], answer: 0, explain: "V-ては いけません = không được làm." },
            { q: "「飲んじゃ だめです」 là dạng rút gọn của?", options: ["飲んでは だめです", "飲んで だめです", "飲んだ だめです", "飲むは だめです"], answer: 0, explain: "では → じゃ trong văn nói." },
            { q: "かんぱいして（　）、飲みましょう。", options: ["から", "まで", "と", "ので"], answer: 0, explain: "V-てから = sau khi…" },
            { q: "何も（　）食べます。", options: ["つけないで", "つけなくて", "つけない", "つけて"], answer: 0, explain: "V-ないで = mà không làm…" },
            { q: "マヨネーズを つけて 食べる（　）、おいしいです。", options: ["と", "が", "ので", "ては"], answer: 0, explain: "V-ると = hễ… thì…" },
            { q: "「苦手」 nghĩa là?", options: ["không giỏi, không ưa", "tất cả", "nóng", "cách ăn"], answer: 0, explain: "苦手（にがて）= không giỏi/không thích." },
            { q: "「全部」 đọc là?", options: ["ぜんぶ", "ぜんぷ", "せんぶ", "ぜんふ"], answer: 0, explain: "全部（ぜんぶ）= tất cả." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 3 ===================== */
    {
      num: 3,
      title: { jp: "沖縄旅行", vi: "Du lịch Okinawa", en: "Okinawa trip" },
      culture: { title: "旅行の 話を するとき", vi: "Okinawa là quần đảo cực nam Nhật Bản, nổi tiếng với biển xanh, san hô và văn hoá Ryukyu riêng biệt. Khi kể về chuyến đi, người Nhật hay nhắc đến 「おみやげ」 (quà lưu niệm) và cảm nhận về thiên nhiên, ẩm thực địa phương như ゴーヤーチャンプルー." },
      lessons: [
        {
          num: 5,
          title: { jp: "ぼうしを 持っていった ほうが いいですよ", romaji: "Booshi o motte itta hoo ga ii desu yo", vi: "Nên mang theo mũ đấy" },
          cando: [
            "Xin và đưa ra lời khuyên cho chuyến du lịch (nên/không nên làm gì).",
            "Nói mình đã làm gì khi đi du lịch.",
            "Đọc hiểu lời khuyên du lịch và viết câu hỏi về chuyến đi."
          ],
          vocab: [
            { jp: "木", kana: "き", romaji: "ki", vi: "cây", type: "n" },
            { jp: "森", kana: "もり", romaji: "mori", vi: "rừng", type: "n" },
            { jp: "島", kana: "しま", romaji: "shima", vi: "đảo", type: "n" },
            { jp: "自然", kana: "しぜん", romaji: "shizen", vi: "thiên nhiên", type: "n" },
            { jp: "船", kana: "ふね", romaji: "fune", vi: "tàu, thuyền", type: "n" },
            { jp: "海", kana: "うみ", romaji: "umi", vi: "biển", type: "n" },
            { jp: "暑い", kana: "あつい", romaji: "atsui", vi: "nóng (thời tiết)", type: "adj-i" },
            { jp: "帰ります", kana: "かえります", romaji: "kaerimasu", vi: "về", type: "v" },
            { jp: "予約します", kana: "よやくします", romaji: "yoyaku-shimasu", vi: "đặt trước", type: "v" },
            { jp: "運転します", kana: "うんてんします", romaji: "unten-shimasu", vi: "lái xe", type: "v" },
            { jp: "旅行中", kana: "りょこうちゅう", romaji: "ryokoo-chuu", vi: "trong lúc du lịch", type: "n" },
            { jp: "沖縄", kana: "おきなわ", romaji: "Okinawa", vi: "Okinawa", type: "n" },
            { jp: "ぼうし", kana: "ぼうし", romaji: "booshi", vi: "mũ", type: "n" },
            { jp: "持っていきます", kana: "もっていきます", romaji: "motte ikimasu", vi: "mang đi", type: "v" },
            { jp: "日やけどめ", kana: "ひやけどめ", romaji: "hiyakedome", vi: "kem chống nắng", type: "n" },
            { jp: "たいふう", kana: "たいふう", romaji: "taifuu", vi: "bão", type: "n" },
            { jp: "ひこうき", kana: "ひこうき", romaji: "hikooki", vi: "máy bay", type: "n" },
            { jp: "レンタカー", kana: "レンタカー", romaji: "rentakaa", vi: "xe thuê", type: "n" },
            { jp: "ホテル", kana: "ホテル", romaji: "hoteru", vi: "khách sạn", type: "n" },
            { jp: "アドバイス", kana: "アドバイス", romaji: "adobaisu", vi: "lời khuyên", type: "n" },
            { jp: "およぎます", kana: "およぎます", romaji: "oyogimasu", vi: "bơi", type: "v" },
            { jp: "早く", kana: "はやく", romaji: "hayaku", vi: "sớm, nhanh", type: "adv" },
            { jp: "ビーチ", kana: "ビーチ", romaji: "biichi", vi: "bãi biển", type: "n" },
            { jp: "さんご", kana: "さんご", romaji: "sango", vi: "san hô", type: "n" },
            { jp: "〜と 思います", kana: "〜と おもいます", romaji: "to omoimasu", vi: "tôi nghĩ rằng…", type: "expr" },
            { jp: "ぜったいに", kana: "ぜったいに", romaji: "zettai ni", vi: "nhất định, tuyệt đối", type: "adv" }
          ],
          grammar: [
            {
              pattern: "V-た ほうが いいです",
              meaning: "Nên làm V",
              explain: "Đưa ra lời khuyên. Dùng thể た + ほうがいいです (dù là việc chưa xảy ra). Thêm 「と思います」 để nhẹ nhàng hơn, thêm 「よ」 để nhấn mạnh khuyên bảo.",
              examples: [
                { jp: "ぼうしを 持っていった ほうが いいですよ。", vi: "Nên mang mũ theo đấy." },
                { jp: "ホテルは 早く 予約した ほうが いいと 思います。", vi: "Tôi nghĩ nên đặt khách sạn sớm." },
                { jp: "日やけどめを つけた ほうが いいです。", vi: "Nên bôi kem chống nắng." }
              ]
            },
            {
              pattern: "V-ない ほうが いいです",
              meaning: "Không nên làm V",
              explain: "Khuyên không nên làm gì. Thể ない + ほうがいいです. Thường dùng kèm lý do với 「から」 hoặc 「ので」.",
              examples: [
                { jp: "9月は たいふうが 多いので、行かない ほうが いいですよ。", vi: "Tháng 9 nhiều bão nên không nên đi đâu." },
                { jp: "夜は 海で およがない ほうが いいです。", vi: "Ban đêm không nên bơi ở biển." },
                { jp: "つかれているとき、運転しない ほうが いいです。", vi: "Khi mệt không nên lái xe." }
              ]
            },
            {
              pattern: "V-る とき / V-た とき、〜",
              meaning: "Khi (sắp) làm V / Khi đã làm V",
              explain: "「V-る とき」: hành động chính xảy ra trước hoặc trong lúc V (chưa hoàn thành). 「V-た とき」: hành động chính xảy ra sau khi V đã hoàn thành. Ví dụ 「沖縄に 行くとき、船で 行きました」 = trên đường đi Okinawa, đi bằng tàu; 「沖縄に 行ったとき、海で およぎました」 = khi đã đến Okinawa, bơi ở biển.",
              examples: [
                { jp: "沖縄に 行くとき、船で 行きました。", vi: "Khi đi Okinawa, tôi đi bằng tàu." },
                { jp: "沖縄に 行ったとき、レンタカーを 運転しました。", vi: "Khi (đã) đến Okinawa, tôi lái xe thuê." },
                { jp: "日本に 帰るとき、おみやげを 買います。", vi: "Khi về Nhật tôi sẽ mua quà." }
              ]
            },
            {
              pattern: "N 中（ちゅう）",
              meaning: "trong lúc N, đang N",
              explain: "Gắn 「中」 sau danh từ chỉ hoạt động để nói 「đang trong lúc…」: 旅行中 (đang du lịch), 仕事中 (đang làm việc), 食事中 (đang ăn). Đọc là ちゅう.",
              examples: [
                { jp: "旅行中、毎日 海で およぎました。", vi: "Trong chuyến đi, ngày nào tôi cũng bơi ở biển." },
                { jp: "今 仕事中なので、後で 電話します。", vi: "Giờ tôi đang làm việc nên lát nữa gọi lại." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "沖縄旅行の アドバイス", vi: "Lời khuyên cho chuyến đi Okinawa" },
            lines: [
              { s: "リン", jp: "来月、沖縄に 行くんですが、何か アドバイスが ありますか。", vi: "Tháng sau tôi đi Okinawa, chị có lời khuyên gì không?" },
              { s: "あべ", jp: "沖縄は 暑いので、ぼうしを 持っていった ほうが いいですよ。", vi: "Okinawa nóng nên nên mang theo mũ đấy." },
              { s: "リン", jp: "そうですね。日やけどめも 持っていきます。", vi: "Đúng rồi. Tôi cũng sẽ mang kem chống nắng." },
              { s: "あべ", jp: "それから、ホテルは 早く 予約した ほうが いいと 思います。", vi: "Với lại, tôi nghĩ nên đặt khách sạn sớm." },
              { s: "リン", jp: "はい。あべさんは 沖縄に 行ったとき、何で 行きましたか。", vi: "Vâng. Khi chị đi Okinawa thì đi bằng gì?" },
              { s: "あべ", jp: "ひこうきです。島に 行くとき、船で 行きました。", vi: "Máy bay. Lúc ra đảo thì đi bằng tàu." },
              { s: "リン", jp: "レンタカーは どうですか。", vi: "Thuê xe thì sao?" },
              { s: "あべ", jp: "いいですよ。でも、夜は 運転しない ほうが いいです。道が くらいですから。", vi: "Tốt đấy. Nhưng ban đêm không nên lái. Vì đường tối." }
            ]
          },
          reading: {
            title: { jp: "旅行の アドバイス", vi: "Lời khuyên du lịch" },
            jp: "沖縄に 行く 人への アドバイスです。\n沖縄は 一年中 暑いので、ぼうしと 日やけどめを 持っていった ほうが いいです。\n9月は たいふうが 多いので、行かない ほうが いいと 思います。\n海は とても きれいです。さんごの 海で およぐとき、海の 中の 木や 魚を さわっては いけません。\n小さい 島に 行くとき、船で 行きます。船は 早く 予約した ほうが いいです。\n旅行中、沖縄の りょうりを ぜひ 食べてみてください。",
            vi: "Lời khuyên cho người đi Okinawa.\nOkinawa nóng quanh năm nên nên mang mũ và kem chống nắng.\nTháng 9 nhiều bão nên tôi nghĩ không nên đi.\nBiển rất đẹp. Khi bơi ở biển san hô, không được chạm vào cây hay cá dưới biển.\nKhi ra đảo nhỏ thì đi bằng tàu. Nên đặt vé tàu sớm.\nTrong chuyến đi, hãy thử món ăn Okinawa nhé."
          },
          kanji: [
            { k: "木", on: "モク", kun: "き", vi: "cây", ex: "木（き）: cây" },
            { k: "森", on: "シン", kun: "もり", vi: "rừng", ex: "森（もり）: rừng" },
            { k: "島", on: "トウ", kun: "しま", vi: "đảo", ex: "島（しま）: đảo" },
            { k: "自", on: "シ、ジ", kun: "", vi: "tự", ex: "自然（しぜん）: thiên nhiên" },
            { k: "然", on: "ゼン、ネン", kun: "", vi: "nhiên", ex: "自然（しぜん）: thiên nhiên" },
            { k: "船", on: "セン", kun: "ふね", vi: "tàu thuyền", ex: "船（ふね）: tàu" },
            { k: "暑", on: "ショ", kun: "あつ(い)", vi: "nóng (thời tiết)", ex: "暑い（あつい）: nóng" },
            { k: "帰", on: "キ", kun: "かえ(る)", vi: "về", ex: "帰ります（かえります）: về" },
            { k: "予", on: "ヨ", kun: "", vi: "dự, trước", ex: "予約（よやく）: đặt trước" },
            { k: "約", on: "ヤク", kun: "", vi: "ước, hẹn", ex: "予約（よやく）: đặt trước" },
            { k: "運", on: "ウン", kun: "はこ(ぶ)", vi: "vận", ex: "運転（うんてん）: lái xe" },
            { k: "転", on: "テン", kun: "", vi: "chuyển, quay", ex: "運転（うんてん）: lái xe" },
            { k: "中", on: "チュウ", kun: "なか", vi: "trong, giữa", ex: "旅行中（りょこうちゅう）: đang du lịch" }
          ],
          quiz: [
            { q: "ぼうしを（　）ほうが いいですよ。", options: ["持っていった", "持っていく", "持っていって", "持っていき"], answer: 0, explain: "Lời khuyên: V-た ほうが いい." },
            { q: "9月は 行か（　）ほうが いいです。", options: ["ない", "なかった", "なくて", "ないで"], answer: 0, explain: "V-ない ほうが いい = không nên." },
            { q: "沖縄に（　）とき、船で 行きました。", options: ["行く", "行った", "行って", "行き"], answer: 0, explain: "Đi bằng tàu trên đường đi → V-る とき." },
            { q: "「予約します」 nghĩa là?", options: ["đặt trước", "lái xe", "về nhà", "bơi"], answer: 0, explain: "予約（よやく）= đặt trước." },
            { q: "「旅行中」 đọc là?", options: ["りょこうちゅう", "りょこうなか", "りょこうじゅう", "りょこうちゅ"], answer: 0, explain: "〜中 đọc là ちゅう: đang trong lúc…" },
            { q: "「島」 nghĩa là?", options: ["đảo", "rừng", "biển", "cây"], answer: 0, explain: "島（しま）= đảo." },
            { q: "Câu nào là lời khuyên nhẹ nhàng nhất?", options: ["早く 予約した ほうが いいと 思います。", "早く 予約してください。", "早く 予約しなさい。", "早く 予約します。"], answer: 0, explain: "〜ほうがいいと思います làm mềm lời khuyên." }
          ]
        },
        {
          num: 6,
          title: { jp: "イルカの ショーが 見られます", romaji: "Iruka no shoo ga miraremasu", vi: "Có thể xem show cá heo" },
          cando: [
            "Hỏi và nói về những gì có thể làm/xem ở một điểm du lịch.",
            "Nêu nhiều lý do để nói cảm tưởng về một tour.",
            "Đọc hiểu cảm nhận về tour và viết email cảm ơn."
          ],
          vocab: [
            { jp: "観光地", kana: "かんこうち", romaji: "kankoochi", vi: "điểm du lịch", type: "n" },
            { jp: "観光", kana: "かんこう", romaji: "kankoo", vi: "tham quan", type: "n" },
            { jp: "女性", kana: "じょせい", romaji: "josee", vi: "nữ giới", type: "n" },
            { jp: "男性", kana: "だんせい", romaji: "dansee", vi: "nam giới", type: "n" },
            { jp: "動物", kana: "どうぶつ", romaji: "doobutsu", vi: "động vật", type: "n" },
            { jp: "空気", kana: "くうき", romaji: "kuuki", vi: "không khí", type: "n" },
            { jp: "料金", kana: "りょうきん", romaji: "ryookin", vi: "phí, giá", type: "n" },
            { jp: "無料", kana: "むりょう", romaji: "muryoo", vi: "miễn phí", type: "n" },
            { jp: "明るい", kana: "あかるい", romaji: "akarui", vi: "sáng", type: "adj-i" },
            { jp: "便利", kana: "べんり", romaji: "benri", vi: "tiện lợi", type: "adj-na" },
            { jp: "一年中", kana: "いちねんじゅう", romaji: "ichinen-juu", vi: "quanh năm", type: "n" },
            { jp: "イルカ", kana: "イルカ", romaji: "iruka", vi: "cá heo", type: "n" },
            { jp: "ショー", kana: "ショー", romaji: "shoo", vi: "show, buổi biểu diễn", type: "n" },
            { jp: "おしろ", kana: "おしろ", romaji: "oshiro", vi: "lâu đài", type: "n" },
            { jp: "ツアー", kana: "ツアー", romaji: "tsuaa", vi: "tour", type: "n" },
            { jp: "おどり", kana: "おどり", romaji: "odori", vi: "điệu múa", type: "n" },
            { jp: "音楽", kana: "おんがく", romaji: "ongaku", vi: "âm nhạc", type: "n" },
            { jp: "楽しめます", kana: "たのしめます", romaji: "tanoshimemasu", vi: "có thể tận hưởng", type: "v" },
            { jp: "水族館", kana: "すいぞくかん", romaji: "suizokukan", vi: "thuỷ cung", type: "n" },
            { jp: "ガイド", kana: "ガイド", romaji: "gaido", vi: "hướng dẫn viên", type: "n" },
            { jp: "せつめい", kana: "せつめい", romaji: "setsumee", vi: "giải thích", type: "n" },
            { jp: "さわります", kana: "さわります", romaji: "sawarimasu", vi: "chạm, sờ", type: "v" },
            { jp: "かんそう", kana: "かんそう", romaji: "kansoo", vi: "cảm tưởng", type: "n" },
            { jp: "大人", kana: "おとな", romaji: "otona", vi: "người lớn", type: "n" },
            { jp: "子ども", kana: "こども", romaji: "kodomo", vi: "trẻ em", type: "n" },
            { jp: "お礼", kana: "おれい", romaji: "oree", vi: "lời cảm ơn", type: "n" }
          ],
          grammar: [
            {
              pattern: "Thể khả năng: V-られます / V-えます",
              meaning: "có thể làm V",
              explain: "Nhóm I: đổi âm cuối hàng い → hàng え + ます (読みます→読めます, 泳ぎます→泳げます). Nhóm II: bỏ ます + られます (見ます→見られます, 食べます→食べられます). Nhóm III: します→できます, 来ます→来られます. Tân ngữ của động từ khả năng thường đổi を→が: イルカのショーが 見られます.",
              examples: [
                { jp: "おしろの 中が 見られます。", vi: "Có thể xem bên trong lâu đài." },
                { jp: "ここでは 一年中 およげます。", vi: "Ở đây có thể bơi quanh năm." },
                { jp: "動物に さわれますか。", vi: "Có thể chạm vào động vật không?" }
              ]
            },
            {
              pattern: "S1 し、S2 し、〜",
              meaning: "Vừa… vừa…, lại còn… (liệt kê lý do)",
              explain: "「し」 liệt kê nhiều lý do/đặc điểm cùng hướng (tốt hoặc xấu). Trước し dùng thể thường. Vế cuối thường là kết luận: 〜し、〜し、楽しめました.",
              examples: [
                { jp: "今日の ツアーは おどりも 見たし、音楽も 聞いたし、楽しめました。", vi: "Tour hôm nay vừa xem múa, vừa nghe nhạc, rất vui." },
                { jp: "この ホテルは 安いし、駅から 近いし、便利です。", vi: "Khách sạn này vừa rẻ vừa gần ga nên tiện." },
                { jp: "料金は 無料だし、空気も きれいだし、いい ところですね。", vi: "Phí thì miễn phí, không khí lại trong lành, nơi tốt nhỉ." }
              ]
            },
            {
              pattern: "N も V-し、N も V-し",
              meaning: "cả N cũng…, cả N cũng…",
              explain: "Khi liệt kê bằng し, trợ từ も thường thay cho を/が để nhấn mạnh 「cả cái này lẫn cái kia」.",
              examples: [
                { jp: "イルカも 見られたし、魚にも さわれたし、よかったです。", vi: "Vừa xem được cá heo, vừa chạm được cá, thật tuyệt." },
                { jp: "ガイドさんは 親切だったし、せつめいも おもしろかったし、楽しかったです。", vi: "Hướng dẫn viên tử tế, giải thích lại thú vị, rất vui." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "水族館の ツアー", vi: "Tour thuỷ cung" },
            lines: [
              { s: "リン", jp: "すみません、この ツアーでは 何が 見られますか。", vi: "Xin lỗi, tour này xem được gì ạ?" },
              { s: "ガイド", jp: "水族館で イルカの ショーが 見られます。それから、魚に さわれます。", vi: "Có thể xem show cá heo ở thuỷ cung. Sau đó có thể chạm vào cá." },
              { s: "リン", jp: "料金は いくらですか。", vi: "Phí bao nhiêu ạ?" },
              { s: "ガイド", jp: "大人は 2000円です。子どもは 無料です。", vi: "Người lớn 2000 yên. Trẻ em miễn phí." },
              { s: "リン", jp: "ショーは 一年中 見られますか。", vi: "Show xem được quanh năm không?" },
              { s: "ガイド", jp: "はい、一年中 見られます。", vi: "Vâng, quanh năm ạ." },
              { s: "リン", jp: "（ツアーの 後で）今日は イルカも 見たし、魚にも さわったし、とても 楽しめました。", vi: "(Sau tour) Hôm nay vừa xem cá heo, vừa chạm cá, rất vui." },
              { s: "ガイド", jp: "ありがとうございます。また 来てください。", vi: "Cảm ơn. Hãy đến lần nữa nhé." }
            ]
          },
          reading: {
            title: { jp: "ツアーの かんそう", vi: "Cảm tưởng về tour" },
            jp: "きのう、沖縄の 観光ツアーに 行きました。\n午前中は 古い おしろに 行きました。おしろの 中が 見られて、おもしろかったです。\n午後は 水族館で イルカの ショーを 見ました。イルカに さわることも できました。\n夜は 沖縄の おどりを 見たし、音楽も 聞いたし、とても 楽しめました。\nガイドさんは 明るくて、せつめいも わかりやすかったです。\n料金は 少し 高かったですが、また 行きたいです。",
            vi: "Hôm qua tôi đi tour tham quan Okinawa.\nBuổi sáng đi lâu đài cổ. Xem được bên trong lâu đài, rất thú vị.\nBuổi chiều xem show cá heo ở thuỷ cung. Còn chạm được cá heo nữa.\nBuổi tối vừa xem múa Okinawa, vừa nghe nhạc, rất vui.\nHướng dẫn viên vui vẻ, giải thích cũng dễ hiểu.\nPhí hơi đắt nhưng tôi muốn đi lần nữa."
          },
          kanji: [
            { k: "観", on: "カン", kun: "", vi: "quan (sát)", ex: "観光（かんこう）: tham quan" },
            { k: "光", on: "コウ", kun: "ひかり", vi: "ánh sáng", ex: "観光地（かんこうち）: điểm du lịch" },
            { k: "女", on: "ジョ", kun: "おんな", vi: "nữ", ex: "女性（じょせい）: nữ giới" },
            { k: "性", on: "セイ", kun: "", vi: "tính, giới", ex: "男性（だんせい）: nam giới" },
            { k: "男", on: "ダン", kun: "おとこ", vi: "nam", ex: "男性（だんせい）: nam giới" },
            { k: "動", on: "ドウ", kun: "うご(く)", vi: "động", ex: "動物（どうぶつ）: động vật" },
            { k: "物", on: "ブツ、モツ", kun: "もの", vi: "vật", ex: "動物（どうぶつ）: động vật" },
            { k: "空", on: "クウ", kun: "そら", vi: "trời, không", ex: "空気（くうき）: không khí" },
            { k: "気", on: "キ", kun: "", vi: "khí", ex: "空気（くうき）: không khí" },
            { k: "料", on: "リョウ", kun: "", vi: "liệu, phí", ex: "料金（りょうきん）: phí" },
            { k: "金", on: "キン", kun: "かね", vi: "tiền, kim", ex: "料金（りょうきん）: phí" },
            { k: "無", on: "ム", kun: "な(い)", vi: "không", ex: "無料（むりょう）: miễn phí" },
            { k: "明", on: "メイ", kun: "あか(るい)", vi: "sáng", ex: "明るい（あかるい）: sáng" },
            { k: "便", on: "ベン", kun: "", vi: "tiện", ex: "便利（べんり）: tiện lợi" },
            { k: "利", on: "リ", kun: "", vi: "lợi", ex: "便利（べんり）: tiện lợi" }
          ],
          quiz: [
            { q: "Thể khả năng của 「見ます」 là?", options: ["見られます", "見れます", "見えます", "見ります"], answer: 0, explain: "Nhóm II: bỏ ます + られます." },
            { q: "Thể khả năng của 「およぎます」 là?", options: ["およげます", "およがれます", "およぎられます", "およけます"], answer: 0, explain: "Nhóm I: ぎ→げ + ます." },
            { q: "イルカの ショー（　）見られます。", options: ["が", "を", "に", "で"], answer: 0, explain: "Tân ngữ của động từ khả năng dùng が." },
            { q: "おどりも 見た（　）、音楽も 聞いた（　）、楽しめました。", options: ["し／し", "て／て", "から／から", "と／と"], answer: 0, explain: "〜し、〜し liệt kê lý do." },
            { q: "「無料」 nghĩa là?", options: ["miễn phí", "đắt", "phí", "rẻ"], answer: 0, explain: "無料（むりょう）= miễn phí." },
            { q: "「一年中」 đọc là?", options: ["いちねんじゅう", "いちねんちゅう", "いちねんなか", "ひとねんじゅう"], answer: 0, explain: "一年中（いちねんじゅう）= quanh năm." },
            { q: "「観光地」 nghĩa là?", options: ["điểm du lịch", "thuỷ cung", "lâu đài", "động vật"], answer: 0, explain: "観光地（かんこうち）= điểm tham quan." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 4 ===================== */
    {
      num: 4,
      title: { jp: "日本祭", vi: "Lễ hội Nhật Bản", en: "Japan Festival" },
      culture: { title: "ボランティアと イベント", vi: "Ở nhiều nước có 「日本祭」 (Japan Festival) do cộng đồng tổ chức, với 盆踊り (múa Bon), gian hàng ẩm thực, biểu diễn. Người tham gia tình nguyện (ボランティア) thường được phân công rõ ràng: tiếp tân, hướng dẫn, phiên dịch. Khi trời mưa, chương trình thường chuyển vào hội trường thay vì huỷ." },
      lessons: [
        {
          num: 7,
          title: { jp: "雨が ふったら、どう しますか", romaji: "Ame ga futtara, doo shimasu ka", vi: "Nếu trời mưa thì làm sao?" },
          cando: [
            "Nói về khả năng của mình (nói được tiếng gì, làm được gì) khi đăng ký tình nguyện.",
            "Hỏi và trả lời về kế hoạch trong tình huống giả định (nếu… thì…).",
            "Đọc hiểu thông báo tuyển tình nguyện viên."
          ],
          vocab: [
            { jp: "受付", kana: "うけつけ", romaji: "uketsuke", vi: "quầy tiếp tân", type: "n" },
            { jp: "広場", kana: "ひろば", romaji: "hiroba", vi: "quảng trường", type: "n" },
            { jp: "問題", kana: "もんだい", romaji: "mondai", vi: "vấn đề", type: "n" },
            { jp: "同じ", kana: "おなじ", romaji: "onaji", vi: "giống nhau", type: "adj-na" },
            { jp: "集まります", kana: "あつまります", romaji: "atsumarimasu", vi: "tập trung, tụ họp", type: "v" },
            { jp: "始まります", kana: "はじまります", romaji: "hajimarimasu", vi: "bắt đầu (tự động từ)", type: "v" },
            { jp: "終わります", kana: "おわります", romaji: "owarimasu", vi: "kết thúc", type: "v" },
            { jp: "中止します", kana: "ちゅうしします", romaji: "chuushi-shimasu", vi: "huỷ, dừng", type: "v" },
            { jp: "教えます", kana: "おしえます", romaji: "oshiemasu", vi: "dạy, chỉ", type: "v" },
            { jp: "ボランティア", kana: "ボランティア", romaji: "borantia", vi: "tình nguyện viên", type: "n" },
            { jp: "ホール", kana: "ホール", romaji: "hooru", vi: "hội trường", type: "n" },
            { jp: "ぼんおどり", kana: "ぼんおどり", romaji: "bon-odori", vi: "múa Bon", type: "n" },
            { jp: "案内します", kana: "あんないします", romaji: "annai-shimasu", vi: "hướng dẫn", type: "v" },
            { jp: "通訳", kana: "つうやく", romaji: "tsuuyaku", vi: "phiên dịch", type: "n" },
            { jp: "話せます", kana: "はなせます", romaji: "hanasemasu", vi: "nói được", type: "v" },
            { jp: "手伝います", kana: "てつだいます", romaji: "tetsudaimasu", vi: "giúp đỡ", type: "v" },
            { jp: "もうしこみ", kana: "もうしこみ", romaji: "mooshikomi", vi: "đăng ký", type: "n" },
            { jp: "ステージ", kana: "ステージ", romaji: "suteeji", vi: "sân khấu", type: "n" },
            { jp: "テント", kana: "テント", romaji: "tento", vi: "lều", type: "n" },
            { jp: "雨", kana: "あめ", romaji: "ame", vi: "mưa", type: "n" },
            { jp: "ふります", kana: "ふります", romaji: "furimasu", vi: "rơi (mưa, tuyết)", type: "v" },
            { jp: "ひま", kana: "ひま", romaji: "hima", vi: "rảnh", type: "adj-na" },
            { jp: "参加します", kana: "さんかします", romaji: "sanka-shimasu", vi: "tham gia", type: "v" },
            { jp: "外国人", kana: "がいこくじん", romaji: "gaikokujin", vi: "người nước ngoài", type: "n" },
            { jp: "英語", kana: "えいご", romaji: "eego", vi: "tiếng Anh", type: "n" },
            { jp: "おりがみ", kana: "おりがみ", romaji: "origami", vi: "gấp giấy origami", type: "n" }
          ],
          grammar: [
            {
              pattern: "N が V-khả năng",
              meaning: "có thể làm N (năng lực)",
              explain: "Thể khả năng dùng để nói năng lực: 日本語が 話せます (nói được tiếng Nhật), ピアノが ひけます. Ôn lại cách chia: nhóm I hàng い→え, nhóm II +られます, します→できます.",
              examples: [
                { jp: "パウロさんは 日本語が 話せます。", vi: "Paulo nói được tiếng Nhật." },
                { jp: "私は おりがみが 教えられます。", vi: "Tôi có thể dạy origami." },
                { jp: "英語で 案内できますか。", vi: "Bạn hướng dẫn bằng tiếng Anh được không?" }
              ]
            },
            {
              pattern: "V-khả năng + N",
              meaning: "N (người) có thể làm…",
              explain: "Động từ khả năng cũng dùng để bổ nghĩa danh từ: 日本語が 話せる 人 = người nói được tiếng Nhật. Dùng thể từ điển của động từ khả năng (話せる, 教えられる, できる).",
              examples: [
                { jp: "日本語が 話せる 人を さがしています。", vi: "Chúng tôi đang tìm người nói được tiếng Nhật." },
                { jp: "通訳が できる ボランティアは いますか。", vi: "Có tình nguyện viên nào phiên dịch được không?" }
              ]
            },
            {
              pattern: "S1-たら、S2",
              meaning: "Nếu/khi S1 thì S2",
              explain: "Thể た + ら. Diễn tả điều kiện giả định hoặc thời điểm: 雨が ふったら = nếu trời mưa. Dùng được với cả động từ, tính từ, danh từ (安かったら, ひまだったら, 雨だったら). Vế sau có thể là ý chí, mệnh lệnh, rủ rê — linh hoạt hơn 「と」.",
              examples: [
                { jp: "雨が ふったら、ホールで ぼんおどりを します。", vi: "Nếu trời mưa thì múa Bon trong hội trường." },
                { jp: "ひまだったら、手伝ってください。", vi: "Nếu rảnh thì giúp tôi với." },
                { jp: "問題が あったら、受付に 言ってください。", vi: "Nếu có vấn đề thì nói với quầy tiếp tân." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "ボランティアの もうしこみ", vi: "Đăng ký tình nguyện" },
            lines: [
              { s: "リン", jp: "日本祭の ボランティアを したいんですが。", vi: "Tôi muốn làm tình nguyện cho lễ hội Nhật Bản." },
              { s: "受付", jp: "ありがとうございます。リンさんは 日本語が 話せますか。", vi: "Cảm ơn bạn. Bạn Linh nói được tiếng Nhật không?" },
              { s: "リン", jp: "はい、少し 話せます。英語も できます。", vi: "Vâng, nói được một chút. Tiếng Anh cũng được." },
              { s: "受付", jp: "じゃ、受付で 外国人の お客さんを 案内してください。", vi: "Vậy hãy hướng dẫn khách nước ngoài ở quầy tiếp tân nhé." },
              { s: "リン", jp: "はい。あのう、雨が ふったら、どう しますか。", vi: "Vâng. À, nếu trời mưa thì làm sao ạ?" },
              { s: "受付", jp: "雨が ふったら、ホールで ぼんおどりを します。中止しません。", vi: "Nếu mưa thì múa Bon trong hội trường. Không huỷ." },
              { s: "リン", jp: "わかりました。何時に 集まりますか。", vi: "Tôi hiểu rồi. Mấy giờ tập trung ạ?" },
              { s: "受付", jp: "9時に 広場に 集まってください。問題が あったら、電話してください。", vi: "Hãy tập trung ở quảng trường lúc 9 giờ. Có vấn đề gì thì gọi điện nhé." }
            ]
          },
          reading: {
            title: { jp: "日本まつりの ボランティア", vi: "Tình nguyện viên lễ hội Nhật Bản" },
            jp: "日本祭の ボランティアを ぼしゅうします。\n日にち：8月10日（土）9時から 5時まで\nばしょ：中央広場\nしごと：（1）受付（2）外国人の 案内（3）おりがみを 教える\n日本語が 話せる 人、英語が できる 人、来てください。\n雨が ふったら、市民ホールで します。中止しません。\n参加したい 人は、受付の 田中まで メールしてください。",
            vi: "Tuyển tình nguyện viên cho lễ hội Nhật Bản.\nNgày: thứ Bảy 10/8, từ 9 giờ đến 5 giờ\nĐịa điểm: Quảng trường trung tâm\nCông việc: (1) tiếp tân (2) hướng dẫn người nước ngoài (3) dạy origami\nNgười nói được tiếng Nhật, người biết tiếng Anh, hãy đến nhé.\nNếu trời mưa thì tổ chức ở hội trường thành phố. Không huỷ.\nAi muốn tham gia hãy gửi email cho Tanaka ở quầy tiếp tân."
          },
          kanji: [
            { k: "受", on: "ジュ", kun: "う(ける)", vi: "nhận", ex: "受付（うけつけ）: tiếp tân" },
            { k: "付", on: "フ", kun: "つ(ける)", vi: "gắn, đính", ex: "受付（うけつけ）: tiếp tân" },
            { k: "広", on: "コウ", kun: "ひろ(い)", vi: "rộng", ex: "広場（ひろば）: quảng trường" },
            { k: "場", on: "ジョウ", kun: "ば", vi: "nơi, trường", ex: "広場（ひろば）: quảng trường" },
            { k: "問", on: "モン", kun: "と(う)", vi: "hỏi", ex: "問題（もんだい）: vấn đề" },
            { k: "題", on: "ダイ", kun: "", vi: "đề", ex: "問題（もんだい）: vấn đề" },
            { k: "同", on: "ドウ", kun: "おな(じ)", vi: "giống", ex: "同じ（おなじ）: giống nhau" },
            { k: "集", on: "シュウ", kun: "あつ(まる)", vi: "tập hợp", ex: "集まります（あつまります）: tập trung" },
            { k: "始", on: "シ", kun: "はじ(まる)", vi: "bắt đầu", ex: "始まります（はじまります）: bắt đầu" },
            { k: "終", on: "シュウ", kun: "お(わる)", vi: "kết thúc", ex: "終わります（おわります）: kết thúc" },
            { k: "止", on: "シ", kun: "と(まる)", vi: "dừng", ex: "中止（ちゅうし）: huỷ" },
            { k: "教", on: "キョウ", kun: "おし(える)", vi: "dạy", ex: "教えます（おしえます）: dạy" }
          ],
          quiz: [
            { q: "パウロさんは 日本語（　）話せます。", options: ["が", "を", "に", "で"], answer: 0, explain: "Năng lực dùng が + động từ khả năng." },
            { q: "雨が（　）、ホールで します。", options: ["ふったら", "ふるたら", "ふってたら", "ふりたら"], answer: 0, explain: "Thể た + ら: ふった + ら." },
            { q: "ひま + たら →", options: ["ひまだったら", "ひまたら", "ひまなら たら", "ひまかったら"], answer: 0, explain: "Danh từ/tính từ な: だったら." },
            { q: "「người nói được tiếng Nhật」 là?", options: ["日本語が 話せる 人", "日本語を 話します 人", "日本語が 話せます 人", "日本語の 話す 人"], answer: 0, explain: "Động từ khả năng thể từ điển + 人." },
            { q: "「中止します」 nghĩa là?", options: ["huỷ, dừng", "bắt đầu", "tập trung", "kết thúc"], answer: 0, explain: "中止（ちゅうし）= huỷ bỏ." },
            { q: "「受付」 đọc là?", options: ["うけつけ", "じゅふ", "うけづけ", "うつけ"], answer: 0, explain: "受付（うけつけ）= quầy tiếp tân." },
            { q: "「集まります」 nghĩa là?", options: ["tập trung", "bắt đầu", "dạy", "giúp"], answer: 0, explain: "集まります（あつまります）= tụ họp, tập trung." }
          ]
        },
        {
          num: 8,
          title: { jp: "コンサートは もう 始まりましたか", romaji: "Konsaato wa moo hajimarimashita ka", vi: "Buổi hoà nhạc đã bắt đầu chưa?" },
          cando: [
            "Hỏi và trả lời xem việc gì đã xong chưa, còn hay hết.",
            "Hỏi người khác có biết thông tin về sự kiện không.",
            "Đọc hiểu bảng khảo sát về lễ hội và viết cảm nghĩ sau khi làm tình nguyện."
          ],
          vocab: [
            { jp: "祭り", kana: "まつり", romaji: "matsuri", vi: "lễ hội", type: "n" },
            { jp: "会場", kana: "かいじょう", romaji: "kaijoo", vi: "địa điểm tổ chức", type: "n" },
            { jp: "入場料", kana: "にゅうじょうりょう", romaji: "nyuujooryoo", vi: "phí vào cửa", type: "n" },
            { jp: "参加者", kana: "さんかしゃ", romaji: "sankasha", vi: "người tham gia", type: "n" },
            { jp: "急ぎます", kana: "いそぎます", romaji: "isogimasu", vi: "vội, gấp", type: "v" },
            { jp: "決めます", kana: "きめます", romaji: "kimemasu", vi: "quyết định", type: "v" },
            { jp: "知ります", kana: "しります", romaji: "shirimasu", vi: "biết", type: "v" },
            { jp: "じゅんび", kana: "じゅんび", romaji: "junbi", vi: "chuẩn bị", type: "n" },
            { jp: "コンサート", kana: "コンサート", romaji: "konsaato", vi: "buổi hoà nhạc", type: "n" },
            { jp: "イベント", kana: "イベント", romaji: "ibento", vi: "sự kiện", type: "n" },
            { jp: "ペン", kana: "ペン", romaji: "pen", vi: "bút", type: "n" },
            { jp: "お客さん", kana: "おきゃくさん", romaji: "okyakusan", vi: "khách", type: "n" },
            { jp: "あげます", kana: "あげます", romaji: "agemasu", vi: "cho, tặng", type: "v" },
            { jp: "もう", kana: "もう", romaji: "moo", vi: "đã, rồi", type: "adv" },
            { jp: "まだ", kana: "まだ", romaji: "mada", vi: "chưa, vẫn còn", type: "adv" },
            { jp: "アンケート", kana: "アンケート", romaji: "ankeeto", vi: "khảo sát", type: "n" },
            { jp: "たいこ", kana: "たいこ", romaji: "taiko", vi: "trống Nhật", type: "n" },
            { jp: "やたい", kana: "やたい", romaji: "yatai", vi: "gian hàng ăn", type: "n" },
            { jp: "やきそば", kana: "やきそば", romaji: "yakisoba", vi: "mì xào", type: "n" },
            { jp: "うりきれ", kana: "うりきれ", romaji: "urikire", vi: "bán hết", type: "n" },
            { jp: "ちらし", kana: "ちらし", romaji: "chirashi", vi: "tờ rơi", type: "n" },
            { jp: "はいふします", kana: "はいふします", romaji: "haifu-shimasu", vi: "phát (tài liệu)", type: "v" },
            { jp: "よかった", kana: "よかった", romaji: "yokatta", vi: "tốt, may quá", type: "expr" },
            { jp: "つかれます", kana: "つかれます", romaji: "tsukaremasu", vi: "mệt", type: "v" },
            { jp: "何時", kana: "なんじ", romaji: "nanji", vi: "mấy giờ", type: "n" }
          ],
          grammar: [
            {
              pattern: "もう V-ましたか。／ いいえ、まだ V-ていません。",
              meaning: "Đã… chưa? / Chưa, vẫn chưa…",
              explain: "「もう + thể quá khứ」 hỏi việc đã hoàn thành chưa. Trả lời phủ định phải dùng 「まだ V-ていません」 (vẫn chưa), KHÔNG dùng 「V-ませんでした」 (vì câu đó nghĩa là 「đã không làm」).",
              examples: [
                { jp: "じゅんびは もう 終わりましたか。…いいえ、まだ 終わっていません。", vi: "Chuẩn bị xong chưa? …Chưa, vẫn chưa xong." },
                { jp: "コンサートは もう 始まりましたか。…はい、もう 始まりました。", vi: "Hoà nhạc bắt đầu chưa? …Rồi, bắt đầu rồi." }
              ]
            },
            {
              pattern: "まだ あります／まだ V-ています ・ もう ありません／もう V-ました",
              meaning: "vẫn còn… / đã hết, đã… xong",
              explain: "「まだ」 + khẳng định = vẫn còn (trạng thái tiếp diễn). 「もう」 + phủ định = không còn nữa; 「もう」 + quá khứ = đã xong. Dùng để hỏi vật còn hay hết, việc còn đang làm hay xong.",
              examples: [
                { jp: "ペンは まだ ありますか。…いいえ、もう ありません。", vi: "Bút còn không? …Không, hết rồi." },
                { jp: "まだ じゅんびを していますか。", vi: "Vẫn đang chuẩn bị à?" },
                { jp: "ペンは もう 全部 お客さんに あげました。", vi: "Bút đã đưa hết cho khách rồi." }
              ]
            },
            {
              pattern: "Từ để hỏi + S (thể thường) か、知っていますか",
              meaning: "Bạn có biết… (khi nào/ở đâu/mấy giờ…) không?",
              explain: "Nhúng câu hỏi vào câu lớn. Câu hỏi con dùng thể thường + か, sau đó nối với 知っていますか / わかりますか / 教えてください. Danh từ/tính từ な trong câu hỏi con bỏ だ: 会場は どこか 知っていますか.",
              examples: [
                { jp: "コンサートが 何時に 始まるか、知っていますか。", vi: "Bạn có biết hoà nhạc bắt đầu lúc mấy giờ không?" },
                { jp: "会場が どこか、教えてください。", vi: "Hãy cho tôi biết địa điểm ở đâu." },
                { jp: "参加者が 何人 来るか、わかりますか。", vi: "Bạn có biết bao nhiêu người tham gia sẽ đến không?" }
              ]
            }
          ],
          dialogue: {
            title: { jp: "祭りの 会場で", vi: "Tại nơi tổ chức lễ hội" },
            lines: [
              { s: "田中", jp: "リンさん、受付の じゅんびは もう 終わりましたか。", vi: "Linh, chuẩn bị quầy tiếp tân xong chưa?" },
              { s: "リン", jp: "いいえ、まだ 終わっていません。ちらしが まだ 来ていないんです。", vi: "Chưa, vẫn chưa xong. Tờ rơi vẫn chưa đến." },
              { s: "田中", jp: "そうですか。ペンは まだ ありますか。", vi: "Vậy à. Bút còn không?" },
              { s: "リン", jp: "いいえ、もう ありません。全部 お客さんに あげました。", vi: "Không, hết rồi. Đã đưa hết cho khách." },
              { s: "田中", jp: "じゃ、急いで 持ってきます。", vi: "Vậy tôi mang gấp đến." },
              { s: "リン", jp: "あのう、コンサートが 何時に 始まるか、知っていますか。", vi: "À, anh có biết hoà nhạc bắt đầu lúc mấy giờ không?" },
              { s: "田中", jp: "ええと、まだ 決めていません。雨が やんだら、始めます。", vi: "Ừm, vẫn chưa quyết. Nếu tạnh mưa thì bắt đầu." },
              { s: "リン", jp: "わかりました。お客さんに そう 言います。", vi: "Tôi hiểu rồi. Tôi sẽ nói với khách như vậy." }
            ]
          },
          reading: {
            title: { jp: "日本祭の アンケート", vi: "Khảo sát về lễ hội Nhật Bản" },
            jp: "日本祭に 来てくださって、ありがとうございます。アンケートに 答えてください。\n1. 日本祭を 何で 知りましたか。（ちらし／インターネット／友だち）\n2. 入場料は どうでしたか。（高い／ちょうどいい／安い）\n3. 何が いちばん よかったですか。（たいこ／ぼんおどり／やたい）\n4. 会場は わかりやすかったですか。\n参加者の 声：「やきそばが おいしかったですが、3時には もう うりきれでした。」\n「ぼんおどりが 何時に 始まるか、わかりませんでした。」\nご意見、ありがとうございました。",
            vi: "Cảm ơn quý vị đã đến lễ hội Nhật Bản. Xin hãy trả lời khảo sát.\n1. Bạn biết đến lễ hội qua đâu? (tờ rơi / internet / bạn bè)\n2. Phí vào cửa thế nào? (đắt / vừa / rẻ)\n3. Điều gì hay nhất? (trống / múa Bon / gian hàng ăn)\n4. Địa điểm có dễ tìm không?\nÝ kiến người tham gia: 「Mì xào ngon, nhưng đến 3 giờ đã bán hết.」\n「Tôi không biết múa Bon bắt đầu lúc mấy giờ.」\nXin cảm ơn ý kiến của quý vị."
          },
          kanji: [
            { k: "祭", on: "サイ", kun: "まつ(り)", vi: "lễ hội", ex: "祭り（まつり）、日本祭（にほんさい）" },
            { k: "会", on: "カイ", kun: "あ(う)", vi: "hội, gặp", ex: "会場（かいじょう）: địa điểm" },
            { k: "場", on: "ジョウ", kun: "ば", vi: "nơi", ex: "会場（かいじょう）: địa điểm" },
            { k: "入", on: "ニュウ", kun: "はい(る)", vi: "vào", ex: "入場料（にゅうじょうりょう）: phí vào cửa" },
            { k: "料", on: "リョウ", kun: "", vi: "phí", ex: "入場料（にゅうじょうりょう）" },
            { k: "参", on: "サン", kun: "", vi: "tham", ex: "参加者（さんかしゃ）: người tham gia" },
            { k: "加", on: "カ", kun: "くわ(える)", vi: "gia, thêm", ex: "参加（さんか）: tham gia" },
            { k: "者", on: "シャ", kun: "もの", vi: "người", ex: "参加者（さんかしゃ）: người tham gia" },
            { k: "急", on: "キュウ", kun: "いそ(ぐ)", vi: "gấp", ex: "急ぎます（いそぎます）: vội" },
            { k: "決", on: "ケツ", kun: "き(める)", vi: "quyết", ex: "決めます（きめます）: quyết định" },
            { k: "知", on: "チ", kun: "し(る)", vi: "biết", ex: "知ります（しります）: biết" }
          ],
          quiz: [
            { q: "じゅんびは もう 終わりましたか。…いいえ、（　）。", options: ["まだ 終わっていません", "まだ 終わりませんでした", "もう 終わりません", "まだ 終わります"], answer: 0, explain: "Phủ định của もう〜ました là まだ〜ていません." },
            { q: "ペンは（　）ありますか。…いいえ、（　）ありません。", options: ["まだ／もう", "もう／まだ", "まだ／まだ", "もう／もう"], answer: 0, explain: "まだあります = vẫn còn; もうありません = hết rồi." },
            { q: "コンサートが 何時に 始まる（　）、知っていますか。", options: ["か", "と", "の", "が"], answer: 0, explain: "Câu hỏi nhúng: thể thường + か." },
            { q: "「入場料」 nghĩa là?", options: ["phí vào cửa", "địa điểm", "người tham gia", "lễ hội"], answer: 0, explain: "入場料（にゅうじょうりょう）= phí vào cửa." },
            { q: "「急ぎます」 đọc là?", options: ["いそぎます", "きゅうぎます", "いぞぎます", "いそきます"], answer: 0, explain: "急ぎます（いそぎます）= vội." },
            { q: "「もう 全部 あげました」 nghĩa là?", options: ["Đã cho hết rồi.", "Vẫn chưa cho.", "Sẽ cho tất cả.", "Chưa cho hết."], answer: 0, explain: "もう + quá khứ = đã… rồi." },
            { q: "「参加者」 đọc là?", options: ["さんかしゃ", "さんかもの", "さんがしゃ", "しんかしゃ"], answer: 0, explain: "参加者（さんかしゃ）= người tham gia." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 5 ===================== */
    {
      num: 5,
      title: { jp: "特別な 日", vi: "Ngày đặc biệt", en: "Special days" },
      culture: { title: "12月31日の あいさつ", vi: "Ngày cuối năm, người Nhật chào nhau 「よいお年を（お迎えください）」 = Chúc đón năm mới tốt lành. Sang năm mới thì nói 「あけましておめでとうございます。今年もよろしくお願いします」. Lưu ý không dùng 「あけましておめでとう」 trước ngày 1/1." },
      lessons: [
        {
          num: 9,
          title: { jp: "お正月は どう していましたか", romaji: "Oshoogatsu wa doo shite imashita ka", vi: "Tết bạn đã làm gì?" },
          cando: [
            "Hỏi và kể về kỳ nghỉ Tết/năm mới đã trải qua thế nào.",
            "Bày tỏ cảm xúc vui/tiếc về điều đã xảy ra.",
            "Đọc hiểu lời chúc năm mới và viết thiệp chúc mừng theo mùa."
          ],
          vocab: [
            { jp: "正月", kana: "しょうがつ", romaji: "shoogatsu", vi: "Tết, năm mới", type: "n" },
            { jp: "年末", kana: "ねんまつ", romaji: "nenmatsu", vi: "cuối năm", type: "n" },
            { jp: "年始", kana: "ねんし", romaji: "nenshi", vi: "đầu năm", type: "n" },
            { jp: "親", kana: "おや", romaji: "oya", vi: "bố mẹ", type: "n" },
            { jp: "忙しい", kana: "いそがしい", romaji: "isogashii", vi: "bận", type: "adj-i" },
            { jp: "特別", kana: "とくべつ", romaji: "tokubetsu", vi: "đặc biệt", type: "adj-na" },
            { jp: "帰国", kana: "きこく", romaji: "kikoku", vi: "về nước", type: "n" },
            { jp: "喜びます", kana: "よろこびます", romaji: "yorokobimasu", vi: "vui mừng", type: "v" },
            { jp: "休み", kana: "やすみ", romaji: "yasumi", vi: "kỳ nghỉ", type: "n" },
            { jp: "メキシコ", kana: "メキシコ", romaji: "Mekishiko", vi: "Mexico", type: "n" },
            { jp: "会えます", kana: "あえます", romaji: "aemasu", vi: "gặp được", type: "v" },
            { jp: "ざんねん", kana: "ざんねん", romaji: "zannen", vi: "tiếc", type: "adj-na" },
            { jp: "～しか", kana: "～しか", romaji: "shika", vi: "chỉ (… không)", type: "other" },
            { jp: "～だけ", kana: "～だけ", romaji: "dake", vi: "chỉ", type: "other" },
            { jp: "～日間", kana: "～にちかん", romaji: "-nichikan", vi: "trong ~ ngày", type: "counter" },
            { jp: "おせち", kana: "おせち", romaji: "osechi", vi: "cỗ Tết Nhật", type: "n" },
            { jp: "はつもうで", kana: "はつもうで", romaji: "hatsumoode", vi: "đi lễ đầu năm", type: "n" },
            { jp: "神社", kana: "じんじゃ", romaji: "jinja", vi: "đền Thần đạo", type: "n" },
            { jp: "年賀状", kana: "ねんがじょう", romaji: "nengajoo", vi: "thiệp năm mới", type: "n" },
            { jp: "大そうじ", kana: "おおそうじ", romaji: "oosooji", vi: "tổng vệ sinh cuối năm", type: "n" },
            { jp: "しんせき", kana: "しんせき", romaji: "shinseki", vi: "họ hàng", type: "n" },
            { jp: "ゆっくり", kana: "ゆっくり", romaji: "yukkuri", vi: "thong thả", type: "adv" },
            { jp: "きもち", kana: "きもち", romaji: "kimochi", vi: "cảm xúc, tâm trạng", type: "n" },
            { jp: "おめでとうございます", kana: "おめでとうございます", romaji: "omedetoo gozaimasu", vi: "chúc mừng", type: "expr" },
            { jp: "よい お年を", kana: "よい おとしを", romaji: "yoi otoshi o", vi: "chúc năm mới tốt lành (nói cuối năm)", type: "expr" },
            { jp: "あけまして おめでとうございます", kana: "あけまして おめでとうございます", romaji: "akemashite omedetoo gozaimasu", vi: "chúc mừng năm mới", type: "expr" }
          ],
          grammar: [
            {
              pattern: "V-ていました",
              meaning: "đã (ở trong trạng thái / đang) làm gì suốt thời gian đó",
              explain: "Quá khứ của 「V-ています」. Dùng để kể mình đã ở đâu, làm gì trong suốt một khoảng thời gian (kỳ nghỉ, Tết…). 休みは メキシコに 帰っていました = suốt kỳ nghỉ tôi về Mexico.",
              examples: [
                { jp: "お正月は どう していましたか。…メキシコに 帰っていました。", vi: "Tết bạn làm gì? …Tôi về Mexico." },
                { jp: "年末は ずっと 家で 大そうじを していました。", vi: "Cuối năm tôi tổng vệ sinh nhà suốt." },
                { jp: "休みは 毎日 ゆっくり 休んでいました。", vi: "Kỳ nghỉ ngày nào tôi cũng nghỉ ngơi thong thả." }
              ]
            },
            {
              pattern: "V-て、よかったです ／ V-なくて、ざんねんでした",
              meaning: "… nên thật tốt / không… nên thật tiếc",
              explain: "Thể て (hoặc thể なくて) nêu nguyên nhân cho cảm xúc phía sau: よかった (may quá), ざんねんでした (tiếc quá), うれしかった (vui), こまりました (khó xử). Thường đi với động từ khả năng: 会えて (gặp được).",
              examples: [
                { jp: "親に 会えて、よかったです。", vi: "Gặp được bố mẹ, thật tốt." },
                { jp: "友だちに 会えなくて、ざんねんでした。", vi: "Không gặp được bạn, thật tiếc." },
                { jp: "おせちが 食べられて、うれしかったです。", vi: "Được ăn osechi, tôi rất vui." }
              ]
            },
            {
              pattern: "N しか 〜ません",
              meaning: "chỉ có N (không hơn)",
              explain: "「しか」 luôn đi với phủ định và mang sắc thái 「ít, không đủ」. 3日しか ありませんでした = chỉ có 3 ngày (ít quá). Thay thế が/を; với các trợ từ khác thì đứng sau: 家族としか / 日本でしか.",
              examples: [
                { jp: "今年は 休みが 3日しか ありませんでした。", vi: "Năm nay chỉ được nghỉ có 3 ngày." },
                { jp: "お正月は 家族としか 会いませんでした。", vi: "Tết tôi chỉ gặp mỗi gia đình." }
              ]
            },
            {
              pattern: "N だけ",
              meaning: "chỉ N",
              explain: "「だけ」 đi với khẳng định, nêu giới hạn một cách trung lập (không mang cảm giác ít như しか). 3日間だけでした = chỉ 3 ngày thôi.",
              examples: [
                { jp: "私の 休みは 3日間だけでした。", vi: "Kỳ nghỉ của tôi chỉ có 3 ngày." },
                { jp: "年賀状は 親に だけ 書きました。", vi: "Thiệp năm mới tôi chỉ viết cho bố mẹ." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "お正月の 話", vi: "Chuyện ngày Tết" },
            lines: [
              { s: "あべ", jp: "ポールさん、あけまして おめでとうございます。", vi: "Paul, chúc mừng năm mới." },
              { s: "ポール", jp: "おめでとうございます。今年も よろしく お願いします。", vi: "Chúc mừng năm mới. Năm nay cũng mong được giúp đỡ." },
              { s: "あべ", jp: "お正月は どう していましたか。", vi: "Tết anh làm gì?" },
              { s: "ポール", jp: "メキシコに 帰っていました。親に 会えて、よかったです。", vi: "Tôi về Mexico. Gặp được bố mẹ, thật tốt." },
              { s: "あべ", jp: "いいですね。ゆっくり できましたか。", vi: "Thích nhỉ. Được nghỉ thong thả không?" },
              { s: "ポール", jp: "いいえ、休みが 5日しか なかったので、忙しかったです。友だちに 会えなくて、ざんねんでした。", vi: "Không, chỉ được nghỉ 5 ngày nên bận lắm. Không gặp được bạn, tiếc quá." },
              { s: "あべ", jp: "そうですか。私は 家族と 神社に はつもうでに 行きました。", vi: "Vậy à. Tôi đi lễ đầu năm ở đền cùng gia đình." },
              { s: "ポール", jp: "いいですね。来年は 日本で お正月を すごしたいです。", vi: "Hay quá. Năm sau tôi muốn đón Tết ở Nhật." }
            ]
          },
          reading: {
            title: { jp: "新年の あいさつ", vi: "Lời chào năm mới" },
            jp: "あけまして おめでとうございます。\n去年は いろいろ お世話に なりました。\n私は 年末年始、国に 帰っていました。\n休みは 1週間だけでしたが、親や しんせきに 会えて、よかったです。\n毎日 おいしい りょうりを 食べて、ゆっくり 休みました。\n日本の お正月の りょうり、おせちも 食べてみたいです。\n今年も どうぞ よろしく お願いします。",
            vi: "Chúc mừng năm mới.\nNăm ngoái cảm ơn mọi người đã giúp đỡ nhiều.\nDịp cuối năm đầu năm tôi về nước.\nKỳ nghỉ chỉ có một tuần, nhưng gặp được bố mẹ và họ hàng, thật tốt.\nNgày nào tôi cũng ăn món ngon và nghỉ ngơi thong thả.\nTôi cũng muốn thử ăn osechi, món ăn Tết của Nhật.\nNăm nay cũng mong được mọi người giúp đỡ."
          },
          kanji: [
            { k: "正", on: "ショウ、セイ", kun: "ただ(しい)", vi: "chính, đúng", ex: "正月（しょうがつ）: Tết" },
            { k: "月", on: "ガツ、ゲツ", kun: "つき", vi: "tháng, trăng", ex: "正月（しょうがつ）: Tết" },
            { k: "年", on: "ネン", kun: "とし", vi: "năm", ex: "年末（ねんまつ）: cuối năm" },
            { k: "末", on: "マツ", kun: "すえ", vi: "cuối", ex: "年末（ねんまつ）: cuối năm" },
            { k: "始", on: "シ", kun: "はじ(め)", vi: "đầu, bắt đầu", ex: "年始（ねんし）: đầu năm" },
            { k: "親", on: "シン", kun: "おや", vi: "bố mẹ, thân", ex: "親（おや）: bố mẹ" },
            { k: "忙", on: "ボウ", kun: "いそが(しい)", vi: "bận", ex: "忙しい（いそがしい）: bận" },
            { k: "特", on: "トク", kun: "", vi: "đặc", ex: "特別（とくべつ）: đặc biệt" },
            { k: "別", on: "ベツ", kun: "わか(れる)", vi: "biệt, khác", ex: "特別（とくべつ）: đặc biệt" },
            { k: "帰", on: "キ", kun: "かえ(る)", vi: "về", ex: "帰国（きこく）: về nước" },
            { k: "国", on: "コク", kun: "くに", vi: "nước", ex: "帰国（きこく）: về nước" },
            { k: "喜", on: "キ", kun: "よろこ(ぶ)", vi: "vui mừng", ex: "喜びます（よろこびます）: vui mừng" }
          ],
          quiz: [
            { q: "お正月は どう していましたか。…メキシコに（　）。", options: ["帰っていました", "帰ります", "帰っています", "帰りたいです"], answer: 0, explain: "Kể trạng thái trong quá khứ: V-ていました." },
            { q: "親に（　）、よかったです。", options: ["会えて", "会って", "会えなくて", "会います"], answer: 0, explain: "Gặp được → 会えて + よかった." },
            { q: "休みが 3日（　）ありませんでした。", options: ["しか", "だけ", "も", "ぐらい"], answer: 0, explain: "しか đi với phủ định." },
            { q: "私の 休みは 3日間（　）でした。", options: ["だけ", "しか", "ずつ", "も"], answer: 0, explain: "だけ đi với khẳng định." },
            { q: "「忙しい」 đọc là?", options: ["いそがしい", "いそぎしい", "ぼうしい", "いしがしい"], answer: 0, explain: "忙しい（いそがしい）= bận." },
            { q: "Câu chào nói vào ngày 31/12 là?", options: ["よい お年を。", "あけまして おめでとうございます。", "おはようございます。", "おめでとう、今年も よろしく。"], answer: 0, explain: "Cuối năm: よいお年を; đầu năm: あけましておめでとう." },
            { q: "「帰国」 nghĩa là?", options: ["về nước", "đi lễ", "cuối năm", "họ hàng"], answer: 0, explain: "帰国（きこく）= về nước." }
          ]
        },
        {
          num: 10,
          title: { jp: "いい ことが ありますように", romaji: "Ii koto ga arimasu yooni", vi: "Mong những điều tốt lành sẽ đến" },
          cando: [
            "Nói mục đích của một sự kiện/hành động (để… , để không…).",
            "Nói về điều ước, lời cầu nguyện trong các dịp đặc biệt.",
            "Đọc hiểu bài viết về điều ước và viết về ước mơ của mình."
          ],
          vocab: [
            { jp: "幸せ", kana: "しあわせ", romaji: "shiawase", vi: "hạnh phúc", type: "adj-na" },
            { jp: "成長", kana: "せいちょう", romaji: "seechoo", vi: "sự trưởng thành", type: "n" },
            { jp: "長生き", kana: "ながいき", romaji: "nagaiki", vi: "sống lâu", type: "n" },
            { jp: "願い事", kana: "ねがいごと", romaji: "negaigoto", vi: "điều ước", type: "n" },
            { jp: "合格", kana: "ごうかく", romaji: "gookaku", vi: "đỗ, đậu", type: "n" },
            { jp: "試験", kana: "しけん", romaji: "shiken", vi: "kỳ thi", type: "n" },
            { jp: "大人", kana: "おとな", romaji: "otona", vi: "người lớn", type: "n" },
            { jp: "成人式", kana: "せいじんしき", romaji: "seejin-shiki", vi: "lễ thành nhân", type: "n" },
            { jp: "～市", kana: "～し", romaji: "-shi", vi: "thành phố ~", type: "other" },
            { jp: "たなばた", kana: "たなばた", romaji: "tanabata", vi: "lễ Thất Tịch (7/7)", type: "n" },
            { jp: "たんざく", kana: "たんざく", romaji: "tanzaku", vi: "mảnh giấy ghi điều ước", type: "n" },
            { jp: "ささ", kana: "ささ", romaji: "sasa", vi: "cành trúc", type: "n" },
            { jp: "願います", kana: "ねがいます", romaji: "negaimasu", vi: "cầu mong", type: "v" },
            { jp: "いのります", kana: "いのります", romaji: "inorimasu", vi: "cầu nguyện", type: "v" },
            { jp: "かみさま", kana: "かみさま", romaji: "kamisama", vi: "thần linh", type: "n" },
            { jp: "おこります", kana: "おこります", romaji: "okorimasu", vi: "xảy ra", type: "v" },
            { jp: "わるい", kana: "わるい", romaji: "warui", vi: "xấu", type: "adj-i" },
            { jp: "若い", kana: "わかい", romaji: "wakai", vi: "trẻ", type: "adj-i" },
            { jp: "楽しめます", kana: "たのしめます", romaji: "tanoshimemasu", vi: "có thể vui chơi", type: "v" },
            { jp: "おくれます", kana: "おくれます", romaji: "okuremasu", vi: "muộn, trễ", type: "v" },
            { jp: "健康", kana: "けんこう", romaji: "kenkoo", vi: "sức khoẻ", type: "n" },
            { jp: "ゆめ", kana: "ゆめ", romaji: "yume", vi: "ước mơ", type: "n" },
            { jp: "かないます", kana: "かないます", romaji: "kanaimasu", vi: "(ước) thành sự thật", type: "v" },
            { jp: "ひこうし", kana: "ひこうし", romaji: "hikooshi", vi: "phi công", type: "n" },
            { jp: "パーティー", kana: "パーティー", romaji: "paatii", vi: "tiệc", type: "n" },
            { jp: "書きます", kana: "かきます", romaji: "kakimasu", vi: "viết", type: "v" }
          ],
          grammar: [
            {
              pattern: "V-る ように、〜",
              meaning: "Để (có thể) V, …",
              explain: "Diễn tả mục đích, thường dùng với động từ không ý chí (động từ khả năng, わかる, なる, ある…). Vế sau là hành động để đạt mục đích đó. 楽しめるように = để có thể vui chơi.",
              examples: [
                { jp: "若い 人が 楽しめるように、いろいろな イベントが あります。", vi: "Để người trẻ có thể vui chơi, có nhiều sự kiện." },
                { jp: "みんなが わかるように、大きい 字で 書きました。", vi: "Để mọi người hiểu, tôi viết chữ to." }
              ]
            },
            {
              pattern: "V-ない ように、〜",
              meaning: "Để không V, …",
              explain: "Dạng phủ định: thể ない + ように. おくれないように = để không bị muộn. Vế sau thường là lời rủ/mệnh lệnh/ý định.",
              examples: [
                { jp: "パーティーの 時間に おくれないように、早く 行きましょう。", vi: "Để không muộn giờ tiệc, đi sớm thôi." },
                { jp: "わすれないように、メモを 書きます。", vi: "Để không quên, tôi ghi chú lại." }
              ]
            },
            {
              pattern: "V-たり して、〜",
              meaning: "làm những việc như V…, (rồi)…",
              explain: "「V-たり する」 liệt kê hành động tiêu biểu. Dạng て 「たりして」 nối với vế sau: 願い事を 書いたりして、楽しみます = làm những việc như viết điều ước… để vui chơi.",
              examples: [
                { jp: "たなばたの とき、願い事を 書いたりして、楽しみます。", vi: "Dịp Tanabata, mọi người viết điều ước… và vui chơi." },
                { jp: "お正月は おせちを 食べたり、神社に 行ったりして、すごします。", vi: "Tết thì ăn osechi, đi đền… như vậy mà trôi qua." }
              ]
            },
            {
              pattern: "〜ように 願います／いのります ・ 〜ますように",
              meaning: "cầu mong cho… / mong rằng…",
              explain: "「S ように 願います」 = cầu mong S xảy ra (S ở thể thường: ある, おこらない). Khi viết điều ước, người Nhật dùng dạng ngắn 「〜ますように」: 試験に 合格しますように.",
              examples: [
                { jp: "たなばたの とき、いい ことが あるように 願います。", vi: "Dịp Tanabata, tôi cầu mong điều tốt lành." },
                { jp: "わるい ことが おこらないように かみさまに いのりました。", vi: "Tôi cầu thần linh cho điều xấu không xảy ra." },
                { jp: "試験に 合格しますように。", vi: "Mong sao thi đỗ." },
                { jp: "家族が 健康で 長生きしますように。", vi: "Mong gia đình khoẻ mạnh, sống lâu." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "たなばたの 願い事", vi: "Điều ước Tanabata" },
            lines: [
              { s: "リン", jp: "あべさん、これは 何ですか。", vi: "Chị Abe, cái này là gì?" },
              { s: "あべ", jp: "たんざくです。たなばたの とき、願い事を 書いて、ささに つけます。", vi: "Là tanzaku. Dịp Tanabata người ta viết điều ước rồi treo lên cành trúc." },
              { s: "リン", jp: "へえ。どんな ことを 書きますか。", vi: "Ồ. Viết những gì ạ?" },
              { s: "あべ", jp: "「試験に 合格しますように」とか、「家族が 健康で いますように」とか。", vi: "Ví dụ 「Mong thi đỗ」, 「Mong gia đình khoẻ mạnh」." },
              { s: "リン", jp: "じゃ、私は 「日本語が 上手に なりますように」と 書きます。", vi: "Vậy tôi viết 「Mong tiếng Nhật giỏi lên」." },
              { s: "あべ", jp: "いいですね。ところで、今日は 市の たなばた祭りが ありますよ。", vi: "Hay đấy. À, hôm nay có lễ hội Tanabata của thành phố đấy." },
              { s: "リン", jp: "本当ですか。", vi: "Thật ạ?" },
              { s: "あべ", jp: "ええ。子どもも 大人も 楽しめるように、いろいろな イベントが あります。おくれないように、早く 行きましょう。", vi: "Ừ. Để cả trẻ em lẫn người lớn đều vui được, có nhiều sự kiện. Đi sớm để không bị muộn nhé." }
            ]
          },
          reading: {
            title: { jp: "私の 願い事", vi: "Điều ước của tôi" },
            jp: "7月7日は たなばたです。\n日本では、たなばたの とき、たんざくに 願い事を 書いたりして、楽しみます。\n私も 願い事を 書きました。「日本語の 試験に 合格しますように。」\n国の 家族の ことも 書きました。「父と 母が 健康で 長生きしますように。」\n妹は 来年 大人に なります。成人式が あります。\n妹が 幸せに なるように、かみさまに いのりました。\nみなさんの 願い事は 何ですか。",
            vi: "Ngày 7/7 là Tanabata.\nỞ Nhật, dịp Tanabata mọi người viết điều ước lên tanzaku… và vui chơi.\nTôi cũng viết điều ước: 「Mong thi đỗ kỳ thi tiếng Nhật.」\nTôi cũng viết về gia đình ở quê: 「Mong bố mẹ khoẻ mạnh, sống lâu.」\nEm gái tôi năm sau thành người lớn. Sẽ có lễ thành nhân.\nTôi cầu thần linh cho em gái được hạnh phúc.\nĐiều ước của các bạn là gì?"
          },
          kanji: [
            { k: "幸", on: "コウ", kun: "しあわ(せ)", vi: "hạnh phúc", ex: "幸せ（しあわせ）: hạnh phúc" },
            { k: "成", on: "セイ", kun: "な(る)", vi: "thành", ex: "成長（せいちょう）、成人式（せいじんしき）" },
            { k: "長", on: "チョウ", kun: "なが(い)", vi: "dài, trưởng", ex: "成長（せいちょう）、長生き（ながいき）" },
            { k: "生", on: "セイ", kun: "い(きる)", vi: "sống", ex: "長生き（ながいき）: sống lâu" },
            { k: "願", on: "ガン", kun: "ねが(う)", vi: "nguyện, ước", ex: "願い事（ねがいごと）: điều ước" },
            { k: "事", on: "ジ", kun: "こと", vi: "việc", ex: "願い事（ねがいごと）: điều ước" },
            { k: "合", on: "ゴウ", kun: "あ(う)", vi: "hợp", ex: "合格（ごうかく）: đỗ" },
            { k: "格", on: "カク", kun: "", vi: "cách", ex: "合格（ごうかく）: đỗ" },
            { k: "試", on: "シ", kun: "ため(す)", vi: "thử, thi", ex: "試験（しけん）: kỳ thi" },
            { k: "験", on: "ケン", kun: "", vi: "nghiệm", ex: "試験（しけん）: kỳ thi" },
            { k: "大", on: "ダイ", kun: "おお(きい)", vi: "lớn", ex: "大人（おとな）: người lớn" },
            { k: "人", on: "ジン、ニン", kun: "ひと", vi: "người", ex: "大人（おとな）、成人（せいじん）" },
            { k: "式", on: "シキ", kun: "", vi: "lễ, thức", ex: "成人式（せいじんしき）: lễ thành nhân" },
            { k: "市", on: "シ", kun: "いち", vi: "thành phố, chợ", ex: "さいたま市（さいたまし）" }
          ],
          quiz: [
            { q: "若い 人が（　）ように、イベントが あります。", options: ["楽しめる", "楽しむ", "楽しんで", "楽しみ"], answer: 0, explain: "Trước ように thường dùng động từ khả năng thể từ điển." },
            { q: "時間に（　）ように、早く 行きましょう。", options: ["おくれない", "おくれる", "おくれなくて", "おくれません"], answer: 0, explain: "V-ない + ように = để không…" },
            { q: "願い事を（　）して、楽しみます。", options: ["書いたり", "書いて", "書きたり", "書くたり"], answer: 0, explain: "V-たり して liệt kê hành động." },
            { q: "Cách viết điều ước đúng?", options: ["試験に 合格しますように。", "試験に 合格するように します。", "試験に 合格したいように。", "試験に 合格してように。"], answer: 0, explain: "Điều ước: 〜ますように." },
            { q: "「願い事」 đọc là?", options: ["ねがいごと", "がんじ", "ねがいこと", "のぞみごと"], answer: 0, explain: "願い事（ねがいごと）= điều ước." },
            { q: "「長生き」 nghĩa là?", options: ["sống lâu", "trưởng thành", "hạnh phúc", "thi đỗ"], answer: 0, explain: "長生き（ながいき）= sống lâu." },
            { q: "「成人式」 là gì?", options: ["lễ thành nhân (tuổi 20)", "lễ cưới", "lễ tốt nghiệp", "lễ Thất Tịch"], answer: 0, explain: "成人式（せいじんしき）= lễ đánh dấu trưởng thành." }
          ]
        }
      ]
    }
  ]
});
