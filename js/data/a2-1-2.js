/* Marugoto Sơ cấp 1 (Elementary 1, A2) — Topic 6-9 */
MARUGOTO.addTopics("a2-1", [
  /* ================= TOPIC 6 ================= */
  {
    num: 6,
    title: { jp: "そとで 食べる", vi: "Ăn ngoài trời", en: "Eating outdoors" },
    culture: {
      title: "きらいな 食べものを すすめられた とき",
      vi: "Khi được mời món mình không thích, người Nhật hiếm khi nói thẳng きらいです. Cách từ chối nhẹ nhàng là すみません、ちょっと にがてなんです (tôi hơi không hợp món này) hoặc ありがとうございます、でも もう おなかが いっぱいです. Nếu dị ứng thì nói rõ アレルギーが あります. Khi ăn ngoài trời (お花見, バーベキュー) mọi người thường mang món tự làm để chia sẻ."
    },
    lessons: [
      {
        num: 11,
        title: { jp: "何を 持っていきますか", romaji: "Nani o motte ikimasu ka", vi: "Bạn sẽ mang gì đi?" },
        cando: [
          "Bàn bạc mang gì đi picnic/tiệc nướng.",
          "Nói sẽ làm món gì mang đi (〜て いきます / 〜て きました).",
          "Hỏi và trả lời chọn một trong hai thứ.",
          "Viết email thông báo về buổi tiệc nướng."
        ],
        vocab: [
          { jp: "ピクニック", kana: "ピクニック", romaji: "pikunikku", vi: "picnic, dã ngoại", type: "n" },
          { jp: "バーベキュー", kana: "バーベキュー", romaji: "baabekyuu", vi: "tiệc nướng ngoài trời", type: "n" },
          { jp: "お花見", kana: "おはなみ", romaji: "o-hanami", vi: "ngắm hoa anh đào", type: "n" },
          { jp: "食べ物", kana: "たべもの", romaji: "tabemono", vi: "đồ ăn", type: "n" },
          { jp: "飲み物", kana: "のみもの", romaji: "nomimono", vi: "đồ uống", type: "n" },
          { jp: "お茶", kana: "おちゃ", romaji: "ocha", vi: "trà", type: "n" },
          { jp: "お酒", kana: "おさけ", romaji: "osake", vi: "rượu", type: "n" },
          { jp: "ジュース", kana: "ジュース", romaji: "juusu", vi: "nước ép", type: "n" },
          { jp: "ビール", kana: "ビール", romaji: "biiru", vi: "bia", type: "n" },
          { jp: "おすし", kana: "おすし", romaji: "osushi", vi: "sushi", type: "n" },
          { jp: "おにぎり", kana: "おにぎり", romaji: "onigiri", vi: "cơm nắm", type: "n" },
          { jp: "サンドイッチ", kana: "サンドイッチ", romaji: "sandoitchi", vi: "bánh mì kẹp", type: "n" },
          { jp: "サラダ", kana: "サラダ", romaji: "sarada", vi: "salad", type: "n" },
          { jp: "くだもの", kana: "くだもの", romaji: "kudamono", vi: "trái cây", type: "n" },
          { jp: "おかし", kana: "おかし", romaji: "okashi", vi: "bánh kẹo", type: "n" },
          { jp: "肉", kana: "にく", romaji: "niku", vi: "thịt", type: "n" },
          { jp: "野菜", kana: "やさい", romaji: "yasai", vi: "rau", type: "n" },
          { jp: "しょっき", kana: "しょっき", romaji: "shokki", vi: "bát đĩa", type: "n" },
          { jp: "おさら", kana: "おさら", romaji: "osara", vi: "đĩa", type: "n" },
          { jp: "コップ", kana: "コップ", romaji: "koppu", vi: "cốc", type: "n" },
          { jp: "はし", kana: "はし", romaji: "hashi", vi: "đũa", type: "n" },
          { jp: "ナイフ", kana: "ナイフ", romaji: "naifu", vi: "dao", type: "n" },
          { jp: "作ります", kana: "つくります", romaji: "tsukurimasu", vi: "làm, nấu", type: "v" },
          { jp: "持っていきます", kana: "もっていきます", romaji: "motte ikimasu", vi: "mang đi", type: "v" },
          { jp: "持ってきます", kana: "もってきます", romaji: "motte kimasu", vi: "mang đến", type: "v" },
          { jp: "買います", kana: "かいます", romaji: "kaimasu", vi: "mua", type: "v" },
          { jp: "何でも", kana: "なんでも", romaji: "nan demo", vi: "cái gì cũng", type: "expr" },
          { jp: "どちら", kana: "どちら", romaji: "dochira", vi: "cái nào (trong hai)", type: "other" },
          { jp: "お願いします", kana: "おねがいします", romaji: "onegai shimasu", vi: "nhờ bạn, xin vui lòng", type: "expr" },
          { jp: "れんらく", kana: "れんらく", romaji: "renraku", vi: "liên lạc, thông báo", type: "n" }
        ],
        grammar: [
          {
            pattern: "V-て いきます / V-て きます",
            meaning: "V rồi đi / V rồi đến",
            explain: "Dạng て + いきます: làm việc gì đó rồi mang đi (作って いきます = làm rồi mang đi). Dạng て + きます: làm rồi mang đến (作って きました = đã làm và mang đến). 持って いきます = mang đi; 持って きます = mang đến.",
            examples: [
              { jp: "私は おすしを 作って いきます。", vi: "Tôi sẽ làm sushi mang đi." },
              { jp: "私は おすしを 作って きました。", vi: "Tôi đã làm sushi mang đến." },
              { jp: "飲み物を 買って いきます。", vi: "Tôi sẽ mua đồ uống mang đi." }
            ]
          },
          {
            pattern: "Từ để hỏi + でも",
            meaning: "Cái gì cũng / ai cũng / đâu cũng",
            explain: "何でも (cái gì cũng), だれでも (ai cũng), どこでも (ở đâu cũng), いつでも (lúc nào cũng). Dùng để nói không có yêu cầu đặc biệt.",
            examples: [
              { jp: "くだものは 何でも 好きです。", vi: "Trái cây thì loại nào tôi cũng thích." },
              { jp: "飲み物は 何でも いいです。", vi: "Đồ uống gì cũng được." },
              { jp: "場所は どこでも いいです。", vi: "Địa điểm ở đâu cũng được." }
            ]
          },
          {
            pattern: "N1 と N2 と どちらが いいですか / N が いいです",
            meaning: "N1 và N2 cái nào tốt hơn? / N thì tốt hơn",
            explain: "Hỏi chọn một trong hai. Trả lời dùng N が いいです (chọn) hoặc どちらも いいです (cả hai đều được). Có thể thay いい bằng 好き: どちらが 好きですか.",
            examples: [
              { jp: "飲み物は お茶と ジュースと どちらが いいですか。…私は お茶が いいです。", vi: "Đồ uống, trà hay nước ép cái nào được? ... Tôi chọn trà." },
              { jp: "おにぎりと サンドイッチと どちらが 好きですか。", vi: "Cơm nắm và bánh mì kẹp, bạn thích cái nào hơn?" }
            ]
          }
        ],
        dialogue: {
          title: { jp: "ピクニックの じゅんび", vi: "Chuẩn bị picnic" },
          lines: [
            { s: "さとう", jp: "日曜日の ピクニック、何を 持っていきますか。", vi: "Picnic chủ nhật, mọi người mang gì đi?" },
            { s: "ホセ", jp: "私は サンドイッチを 作って いきます。", vi: "Tôi sẽ làm bánh mì kẹp mang đi." },
            { s: "カーラ", jp: "じゃ、私は くだものを 買って いきます。何が いいですか。", vi: "Vậy tôi mua trái cây mang đi. Loại nào được?" },
            { s: "さとう", jp: "くだものは 何でも 好きです。", vi: "Trái cây gì tôi cũng thích." },
            { s: "ホセ", jp: "飲み物は お茶と ジュースと どちらが いいですか。", vi: "Đồ uống, trà hay nước ép thì được?" },
            { s: "さとう", jp: "私は お茶が いいです。", vi: "Tôi chọn trà." },
            { s: "カーラ", jp: "私は どちらも いいです。", vi: "Tôi cái nào cũng được." },
            { s: "ホセ", jp: "わかりました。じゃ、お茶と ジュースを 買って いきます。", vi: "Rồi. Vậy tôi mua cả trà và nước ép." },
            { s: "さとう", jp: "しょっきは 私が 持って いきます。", vi: "Bát đĩa thì tôi mang." }
          ]
        },
        reading: {
          title: { jp: "ピクニックの れんらく", vi: "Thông báo picnic" },
          jp: "みなさん\n日曜日の ピクニックの れんらくです。\n10時に 駅の 東口で 会いましょう。\n食べ物は 私が おにぎりを 作って いきます。\n田中さんは サラダを 持って きて ください。\n飲み物は お茶と ジュースを 買って いきます。お酒は ちょっと…\nおさらと コップは カーラさんが 持って きます。\nよろしく お願いします。\nさとう",
          vi: "Mọi người,\nĐây là thông báo về buổi picnic chủ nhật.\n10 giờ gặp nhau ở cửa đông ga nhé.\nĐồ ăn thì tôi làm cơm nắm mang đi.\nAnh Tanaka hãy mang salad đến nhé.\nĐồ uống tôi sẽ mua trà và nước ép. Rượu thì thôi...\nĐĩa và cốc thì Carla mang đến.\nNhờ mọi người.\nSato"
        },
        kanji: [
          { k: "食", on: "ショク", kun: "た-べる", vi: "ăn", ex: "食べ物（たべもの）: đồ ăn" },
          { k: "物", on: "ブツ", kun: "もの", vi: "vật, đồ", ex: "食べ物（たべもの）、飲み物（のみもの）" },
          { k: "飲", on: "イン", kun: "の-む", vi: "uống", ex: "飲み物（のみもの）: đồ uống" },
          { k: "茶", on: "チャ", kun: "", vi: "trà", ex: "お茶（おちゃ）: trà" },
          { k: "酒", on: "シュ", kun: "さけ", vi: "rượu", ex: "お酒（おさけ）: rượu" },
          { k: "作", on: "サク", kun: "つく-る", vi: "làm, tạo", ex: "作ります（つくります）: làm" },
          { k: "持", on: "ジ", kun: "も-つ", vi: "cầm, mang", ex: "持っていきます（もっていきます）: mang đi" },
          { k: "願", on: "ガン", kun: "ねが-う", vi: "nguyện, mong", ex: "お願いします（おねがいします）" }
        ],
        quiz: [
          { q: "私は おすしを（　）いきます。", options: ["作って", "作り", "作る", "作った"], answer: 0, explain: "V-て いきます: 作って いきます = làm rồi mang đi." },
          { q: "くだものは（　）好きです。", options: ["何でも", "何も", "何が", "何か"], answer: 0, explain: "何でも = cái gì cũng." },
          { q: "お茶と ジュースと（　）が いいですか。", options: ["どちら", "どれ", "どこ", "どの"], answer: 0, explain: "Chọn một trong hai: どちら." },
          { q: "「持ってきます」 nghĩa là gì?", options: ["mang đến", "mang đi", "mua về", "làm xong"], answer: 0, explain: "持って きます = mang đến (đây); 持って いきます = mang đi." },
          { q: "「飲み物」 đọc là gì?", options: ["のみもの", "いんもの", "のむもの", "のみぶつ"], answer: 0, explain: "飲み物（のみもの）= đồ uống." },
          { q: "Trả lời 「どちらが いいですか」 khi cả hai đều được:", options: ["どちらも いいです。", "どちらが いいです。", "何でも いいですか。", "どちらは いいです。"], answer: 0, explain: "どちらも = cả hai." },
          { q: "「しょっき」 là gì?", options: ["bát đĩa", "đồ ăn", "đồ uống", "bánh kẹo"], answer: 0, explain: "しょっき = bát đĩa, đồ dùng ăn uống." }
        ]
      },
      {
        num: 12,
        title: { jp: "おいしそうですね", romaji: "Oishisoo desu ne", vi: "Trông ngon quá nhỉ" },
        cando: [
          "Nhận xét món ăn trông thế nào bằng 〜そうです.",
          "Nói về vị và nguyên liệu món ăn.",
          "Giới thiệu món ăn mình muốn gợi ý."
        ],
        vocab: [
          { jp: "料理", kana: "りょうり", romaji: "ryoori", vi: "món ăn", type: "n" },
          { jp: "味", kana: "あじ", romaji: "aji", vi: "vị", type: "n" },
          { jp: "色", kana: "いろ", romaji: "iro", vi: "màu sắc", type: "n" },
          { jp: "ざいりょう", kana: "ざいりょう", romaji: "zairyoo", vi: "nguyên liệu", type: "n" },
          { jp: "あまい", kana: "あまい", romaji: "amai", vi: "ngọt", type: "adj-i" },
          { jp: "からい", kana: "からい", romaji: "karai", vi: "cay", type: "adj-i" },
          { jp: "しょっぱい", kana: "しょっぱい", romaji: "shoppai", vi: "mặn", type: "adj-i" },
          { jp: "すっぱい", kana: "すっぱい", romaji: "suppai", vi: "chua", type: "adj-i" },
          { jp: "にがい", kana: "にがい", romaji: "nigai", vi: "đắng", type: "adj-i" },
          { jp: "おいしい", kana: "おいしい", romaji: "oishii", vi: "ngon", type: "adj-i" },
          { jp: "まずい", kana: "まずい", romaji: "mazui", vi: "dở", type: "adj-i" },
          { jp: "あたたかい", kana: "あたたかい", romaji: "atatakai", vi: "ấm", type: "adj-i" },
          { jp: "つめたい", kana: "つめたい", romaji: "tsumetai", vi: "lạnh (đồ ăn)", type: "adj-i" },
          { jp: "かたい", kana: "かたい", romaji: "katai", vi: "cứng", type: "adj-i" },
          { jp: "やわらかい", kana: "やわらかい", romaji: "yawarakai", vi: "mềm", type: "adj-i" },
          { jp: "しんせん", kana: "しんせん", romaji: "shinsen", vi: "tươi", type: "adj-na" },
          { jp: "にがて", kana: "にがて", romaji: "nigate", vi: "không hợp, không giỏi", type: "adj-na" },
          { jp: "べんり", kana: "べんり", romaji: "benri", vi: "tiện", type: "adj-na" },
          { jp: "野菜", kana: "やさい", romaji: "yasai", vi: "rau", type: "n" },
          { jp: "魚", kana: "さかな", romaji: "sakana", vi: "cá", type: "n" },
          { jp: "とうふ", kana: "とうふ", romaji: "toofu", vi: "đậu phụ", type: "n" },
          { jp: "たまご", kana: "たまご", romaji: "tamago", vi: "trứng", type: "n" },
          { jp: "チーズ", kana: "チーズ", romaji: "chiizu", vi: "phô mai", type: "n" },
          { jp: "とうがらし", kana: "とうがらし", romaji: "toogarashi", vi: "ớt", type: "n" },
          { jp: "さとう", kana: "さとう", romaji: "satoo", vi: "đường", type: "n" },
          { jp: "少し", kana: "すこし", romaji: "sukoshi", vi: "một chút", type: "adv" },
          { jp: "中", kana: "なか", romaji: "naka", vi: "bên trong", type: "n" },
          { jp: "入っています", kana: "はいっています", romaji: "haitte imasu", vi: "có (nguyên liệu) bên trong", type: "v" },
          { jp: "おすすめ", kana: "おすすめ", romaji: "osusume", vi: "món gợi ý", type: "n" },
          { jp: "クイズ", kana: "クイズ", romaji: "kuizu", vi: "câu đố", type: "n" }
        ],
        grammar: [
          {
            pattern: "い-adj（bỏ い）そうです / な-adj そうです",
            meaning: "Trông có vẻ (tính từ)",
            explain: "そうです diễn tả phán đoán qua vẻ bề ngoài, chưa trải nghiệm thật. Tính từ đuôi い bỏ い + そう (おいしい → おいしそう); tính từ đuôi な bỏ な + そう (べんり → べんりそう). Ngoại lệ: いい → よさそう. Không dùng với màu sắc, hình dáng thấy rõ.",
            examples: [
              { jp: "その おすし、おいしそうですね。", vi: "Sushi đó trông ngon quá nhỉ." },
              { jp: "この スープは からそうです。", vi: "Súp này trông có vẻ cay." },
              { jp: "それ、べんりそうですね。", vi: "Cái đó trông tiện nhỉ." }
            ]
          },
          {
            pattern: "〜そうな N",
            meaning: "N trông có vẻ ...",
            explain: "Khi bổ nghĩa cho danh từ, そう hoạt động như tính từ đuôi な: おいしそうな りょうり (món trông ngon), べんりそうな ナイフ (con dao trông tiện).",
            examples: [
              { jp: "それ、べんりそうな ナイフですね。", vi: "Đó là con dao trông có vẻ tiện nhỉ." },
              { jp: "おいしそうな ケーキですね。", vi: "Cái bánh trông ngon nhỉ." }
            ]
          },
          {
            pattern: "い-adj くて、おいしいです / な-adj で、おいしいです",
            meaning: "Vừa ... vừa ngon",
            explain: "Ôn lại cách nối tính từ (bài 5) để miêu tả món ăn: あたたかくて、おいしいです (ấm và ngon); しんせんで、おいしいです (tươi và ngon).",
            examples: [
              { jp: "あたたかくて、おいしいです。", vi: "Ấm và ngon." },
              { jp: "しんせんで、おいしいです。", vi: "Tươi và ngon." }
            ]
          },
          {
            pattern: "い-adj くなくて、〜 / な-adj じゃなくて、〜",
            meaning: "Không ... nên/và ...",
            explain: "Dạng nối của phủ định: tính từ đuôi い → くなくて (からい → からくなくて); tính từ đuôi な → じゃなくて (にがて → にがてじゃなくて). Thường diễn tả lý do khiến vế sau tốt: からくなくて、おいしいです (không cay nên ngon).",
            examples: [
              { jp: "からくなくて、おいしいです。", vi: "Không cay nên ngon." },
              { jp: "にがてじゃなくて、よかったです。", vi: "May là không phải món tôi kỵ." },
              { jp: "あまくなくて、いいですね。", vi: "Không ngọt, tốt nhỉ." }
            ]
          }
        ],
        dialogue: {
          title: { jp: "おいしそうですね", vi: "Trông ngon nhỉ" },
          lines: [
            { s: "たなか", jp: "カーラさん、その 料理、おいしそうですね。何ですか。", vi: "Carla, món đó trông ngon nhỉ. Món gì vậy?" },
            { s: "カーラ", jp: "ブラジルの 料理です。肉と 野菜が 入っています。", vi: "Món Brazil. Có thịt và rau bên trong." },
            { s: "たなか", jp: "からいですか。", vi: "Có cay không?" },
            { s: "カーラ", jp: "少し からいです。でも、とうがらしは 少しだけです。食べて みますか。", vi: "Hơi cay. Nhưng ớt chỉ một chút thôi. Anh ăn thử không?" },
            { s: "たなか", jp: "はい。…うーん、からくなくて、おいしいです。", vi: "Vâng. ... Ừm, không cay, ngon lắm." },
            { s: "カーラ", jp: "よかった。たなかさんの おべんとうも おいしそうですね。", vi: "May quá. Hộp cơm của anh Tanaka trông cũng ngon nhỉ." },
            { s: "たなか", jp: "魚と たまごです。魚は しんせんで、おいしいですよ。どうぞ。", vi: "Cá và trứng. Cá tươi và ngon lắm. Mời chị." },
            { s: "カーラ", jp: "ありがとうございます。あ、やわらかくて、おいしいです。", vi: "Cảm ơn anh. A, mềm và ngon." }
          ]
        },
        reading: {
          title: { jp: "せかいの 食べ物クイズ", vi: "Đố vui đồ ăn thế giới" },
          jp: "クイズ1：これは ベトナムの 料理です。白くて、やわらかいです。中に 肉と 野菜が 入っています。あたたかくて、おいしいです。朝ごはんに よく 食べます。何でしょうか。\n…こたえは「フォー」です。\nクイズ2：これは 日本の 食べ物です。白くて、やわらかいです。ざいりょうは 大豆です。あまくなくて、からくないです。しょうゆを かけて 食べます。何でしょうか。\n…こたえは「とうふ」です。",
          vi: "Câu đố 1: Đây là món ăn Việt Nam. Màu trắng và mềm. Bên trong có thịt và rau. Ấm và ngon. Thường ăn vào bữa sáng. Là món gì?\n... Đáp án là 「phở」.\nCâu đố 2: Đây là món ăn Nhật. Màu trắng và mềm. Nguyên liệu là đậu nành. Không ngọt, không cay. Ăn với nước tương. Là món gì?\n... Đáp án là 「đậu phụ」."
        },
        kanji: [
          { k: "料", on: "リョウ", kun: "", vi: "liệu", ex: "料理（りょうり）: món ăn" },
          { k: "理", on: "リ", kun: "", vi: "lý", ex: "料理（りょうり）: món ăn" },
          { k: "味", on: "ミ", kun: "あじ", vi: "vị", ex: "味（あじ）: vị" },
          { k: "色", on: "ショク", kun: "いろ", vi: "màu", ex: "色（いろ）: màu sắc" },
          { k: "野", on: "ヤ", kun: "の", vi: "đồng, dã", ex: "野菜（やさい）: rau" },
          { k: "菜", on: "サイ", kun: "な", vi: "rau", ex: "野菜（やさい）: rau" },
          { k: "少", on: "ショウ", kun: "すこ-し", vi: "ít", ex: "少し（すこし）: một chút" },
          { k: "中", on: "チュウ", kun: "なか", vi: "trong", ex: "中（なか）: bên trong" },
          { k: "入", on: "ニュウ", kun: "はい-る、い-れる", vi: "vào", ex: "入っています（はいっています）: có ở trong" }
        ],
        quiz: [
          { q: "その おすし、（　）ですね。", options: ["おいしそう", "おいしいそう", "おいしくそう", "おいしそうな"], answer: 0, explain: "Tính từ đuôi い bỏ い + そう." },
          { q: "それ、（　）ナイフですね。", options: ["べんりそうな", "べんりそう", "べんりな そう", "べんりそうの"], answer: 0, explain: "Trước danh từ: そうな N." },
          { q: "（　）、おいしいです。", options: ["からくなくて", "からいなくて", "からくないで", "からじゃなくて"], answer: 0, explain: "Tính từ đuôi い phủ định nối: くなくて." },
          { q: "にがて（　）、よかったです。", options: ["じゃなくて", "くなくて", "じゃないで", "ないで"], answer: 0, explain: "Tính từ đuôi な phủ định nối: じゃなくて." },
          { q: "「しんせん」 nghĩa là gì?", options: ["tươi", "cay", "ngọt", "mềm"], answer: 0, explain: "しんせん（な）= tươi." },
          { q: "「味」 đọc là gì?", options: ["あじ", "み", "いろ", "あま"], answer: 0, explain: "味（あじ）= vị." },
          { q: "Dạng そう của 「いい」 là?", options: ["よさそう", "いそう", "いいそう", "よそう"], answer: 0, explain: "Ngoại lệ: いい → よさそう." }
        ]
      }
    ]
  },
  /* ================= TOPIC 7 ================= */
  {
    num: 7,
    title: { jp: "出張", vi: "Đi công tác", en: "Business trips" },
    culture: {
      title: "日本語を ほめられた とき",
      vi: "Khi người Nhật khen 日本語が お上手ですね, cách đáp khiêm tốn thường thấy là いいえ、まだまだです hoặc いいえ、そんなことないです. Trả lời はい、そうです sẽ bị coi là thiếu khiêm nhường. Trong môi trường công sở, khi gặp đối tác lần đầu người Nhật trao danh thiếp (めいし) bằng hai tay và cúi chào."
    },
    lessons: [
      {
        num: 13,
        title: { jp: "たなかさんに 会ったことが あります", romaji: "Tanaka-san ni atta koto ga arimasu", vi: "Tôi đã từng gặp anh Tanaka" },
        cando: [
          "Nói về kinh nghiệm đã từng làm gì (〜たことが あります).",
          "Phàn nàn nhẹ về phòng, thời tiết (〜すぎます).",
          "Nói ưu và nhược điểm bằng 〜ですが、〜.",
          "Đọc hiểu email liên lạc về chuyến công tác."
        ],
        vocab: [
          { jp: "出張", kana: "しゅっちょう", romaji: "shucchoo", vi: "đi công tác", type: "n" },
          { jp: "会社", kana: "かいしゃ", romaji: "kaisha", vi: "công ty", type: "n" },
          { jp: "本社", kana: "ほんしゃ", romaji: "honsha", vi: "trụ sở chính", type: "n" },
          { jp: "支社", kana: "ししゃ", romaji: "shisha", vi: "chi nhánh", type: "n" },
          { jp: "空港", kana: "くうこう", romaji: "kuukoo", vi: "sân bay", type: "n" },
          { jp: "出発", kana: "しゅっぱつ", romaji: "shuppatsu", vi: "khởi hành", type: "n" },
          { jp: "到着", kana: "とうちゃく", romaji: "toochaku", vi: "đến nơi", type: "n" },
          { jp: "午前", kana: "ごぜん", romaji: "gozen", vi: "buổi sáng (AM)", type: "n" },
          { jp: "午後", kana: "ごご", romaji: "gogo", vi: "buổi chiều (PM)", type: "n" },
          { jp: "ひこうき", kana: "ひこうき", romaji: "hikooki", vi: "máy bay", type: "n" },
          { jp: "しんかんせん", kana: "しんかんせん", romaji: "shinkansen", vi: "tàu cao tốc", type: "n" },
          { jp: "ホテル", kana: "ホテル", romaji: "hoteru", vi: "khách sạn", type: "n" },
          { jp: "へや", kana: "へや", romaji: "heya", vi: "phòng", type: "n" },
          { jp: "かいぎ", kana: "かいぎ", romaji: "kaigi", vi: "cuộc họp", type: "n" },
          { jp: "めいし", kana: "めいし", romaji: "meeshi", vi: "danh thiếp", type: "n" },
          { jp: "外国", kana: "がいこく", romaji: "gaikoku", vi: "nước ngoài", type: "n" },
          { jp: "会います", kana: "あいます", romaji: "aimasu", vi: "gặp", type: "v" },
          { jp: "むかえます", kana: "むかえます", romaji: "mukaemasu", vi: "đón", type: "v" },
          { jp: "とまります", kana: "とまります", romaji: "tomarimasu", vi: "trọ, nghỉ lại", type: "v" },
          { jp: "飲みます", kana: "のみます", romaji: "nomimasu", vi: "uống", type: "v" },
          { jp: "さむい", kana: "さむい", romaji: "samui", vi: "lạnh", type: "adj-i" },
          { jp: "あつい", kana: "あつい", romaji: "atsui", vi: "nóng", type: "adj-i" },
          { jp: "しずか", kana: "しずか", romaji: "shizuka", vi: "yên tĩnh", type: "adj-na" },
          { jp: "うるさい", kana: "うるさい", romaji: "urusai", vi: "ồn", type: "adj-i" },
          { jp: "古い", kana: "ふるい", romaji: "furui", vi: "cũ", type: "adj-i" },
          { jp: "きれい", kana: "きれい", romaji: "kiree", vi: "sạch, đẹp", type: "adj-na" },
          { jp: "〜すぎます", kana: "〜すぎます", romaji: "-sugimasu", vi: "quá 〜", type: "other" },
          { jp: "きのうの 夜", kana: "きのうのよる", romaji: "kinoo no yoru", vi: "tối qua", type: "expr" },
          { jp: "はじめまして", kana: "はじめまして", romaji: "hajimemashite", vi: "rất hân hạnh (lần đầu gặp)", type: "expr" },
          { jp: "お世話に なります", kana: "おせわになります", romaji: "osewa ni narimasu", vi: "mong được giúp đỡ", type: "expr" }
        ],
        grammar: [
          {
            pattern: "V-た ことが あります",
            meaning: "Đã từng V",
            explain: "Dạng た (quá khứ thường) + ことが あります diễn tả kinh nghiệm. Dạng た chia giống dạng て, chỉ đổi て→た, で→だ (行って→行った, 飲んで→飲んだ, 会って→会った). Phủ định: V-た ことが ありません (chưa từng).",
            examples: [
              { jp: "外国に 行った ことが あります。", vi: "Tôi đã từng đi nước ngoài." },
              { jp: "たなかさんに 会った ことが あります。", vi: "Tôi đã từng gặp anh Tanaka." },
              { jp: "しんかんせんに 乗った ことが ありません。", vi: "Tôi chưa từng đi tàu cao tốc." }
            ]
          },
          {
            pattern: "い-adj（bỏ い）すぎます / な-adj すぎます / V-ます（bỏ ます）すぎます",
            meaning: "Quá ... (mức độ vượt mức, thường mang nghĩa tiêu cực)",
            explain: "さむい → さむすぎます (quá lạnh); しずか → しずかすぎます (quá yên tĩnh); 飲みます → 飲みすぎます (uống quá nhiều). Quá khứ: 飲みすぎました.",
            examples: [
              { jp: "この へやは さむすぎます。", vi: "Phòng này quá lạnh." },
              { jp: "この へやは しずかすぎます。", vi: "Phòng này quá yên tĩnh." },
              { jp: "きのうの 夜 飲みすぎました。", vi: "Tối qua tôi uống quá nhiều." }
            ]
          },
          {
            pattern: "S1 ですが、S2",
            meaning: "S1 nhưng S2",
            explain: "が nối hai mệnh đề trái ngược, lịch sự hơn けど (bài 5). Dùng dạng lịch sự ở cả hai vế: 古いですが、きれいです.",
            examples: [
              { jp: "この ホテルは 古いですが、きれいです。", vi: "Khách sạn này cũ nhưng sạch." },
              { jp: "出張は たいへんですが、おもしろいです。", vi: "Công tác vất vả nhưng thú vị." }
            ]
          }
        ],
        dialogue: {
          title: { jp: "はじめまして", vi: "Rất hân hạnh" },
          lines: [
            { s: "たなか", jp: "はじめまして。本社の たなかです。", vi: "Rất hân hạnh. Tôi là Tanaka ở trụ sở chính." },
            { s: "ホセ", jp: "はじめまして。ホセです。お世話に なります。", vi: "Rất hân hạnh. Tôi là José. Mong anh giúp đỡ." },
            { s: "たなか", jp: "ホセさんは 日本に 来た ことが ありますか。", vi: "José đã từng đến Nhật chưa?" },
            { s: "ホセ", jp: "はい、2回 あります。でも、東京は はじめてです。", vi: "Rồi, 2 lần. Nhưng Tokyo là lần đầu." },
            { s: "たなか", jp: "そうですか。ホテルは どうですか。", vi: "Vậy à. Khách sạn thế nào?" },
            { s: "ホセ", jp: "古いですが、きれいです。でも、へやが ちょっと さむすぎます。", vi: "Cũ nhưng sạch. Nhưng phòng hơi quá lạnh." },
            { s: "たなか", jp: "それは たいへんですね。ホテルの 人に 言いましょうか。", vi: "Vậy thì khổ nhỉ. Để tôi nói với khách sạn nhé?" },
            { s: "ホセ", jp: "お願いします。", vi: "Nhờ anh." }
          ]
        },
        reading: {
          title: { jp: "出張の れんらく", vi: "Liên lạc về chuyến công tác" },
          jp: "ホセさん\n東京支社の やまだです。\n来週の 出張の れんらくです。\n月曜日の 午前 10時に 空港に 到着ですね。私が 空港に むかえに 行きます。\n午後 2時から 本社で かいぎが あります。\nホテルは 本社の 近くです。古いですが、しずかで、きれいです。\n火曜日の 午後 5時に 空港を 出発ですね。\n私は ブラジルに 行った ことが ありません。ブラジルの 話を 聞きたいです。\nやまだ",
          vi: "Anh José,\nTôi là Yamada ở chi nhánh Tokyo.\nĐây là thông tin về chuyến công tác tuần sau.\nAnh đến sân bay lúc 10 giờ sáng thứ hai phải không? Tôi sẽ ra sân bay đón.\nTừ 2 giờ chiều có họp ở trụ sở chính.\nKhách sạn ở gần trụ sở. Cũ nhưng yên tĩnh và sạch.\nThứ ba anh rời sân bay lúc 5 giờ chiều nhỉ.\nTôi chưa từng đi Brazil. Tôi muốn nghe chuyện về Brazil.\nYamada"
        },
        kanji: [
          { k: "会", on: "カイ", kun: "あ-う", vi: "gặp, hội", ex: "会社（かいしゃ）、会います（あいます）" },
          { k: "社", on: "シャ", kun: "", vi: "công ty, xã", ex: "会社（かいしゃ）、本社（ほんしゃ）、支社（ししゃ）" },
          { k: "本", on: "ホン", kun: "もと", vi: "gốc", ex: "本社（ほんしゃ）: trụ sở chính" },
          { k: "支", on: "シ", kun: "ささ-える", vi: "chi nhánh", ex: "支社（ししゃ）: chi nhánh" },
          { k: "出", on: "シュツ", kun: "で-る", vi: "ra", ex: "出張（しゅっちょう）、出発（しゅっぱつ）" },
          { k: "張", on: "チョウ", kun: "は-る", vi: "trương", ex: "出張（しゅっちょう）: công tác" },
          { k: "空", on: "クウ", kun: "そら", vi: "không, trời", ex: "空港（くうこう）: sân bay" },
          { k: "港", on: "コウ", kun: "みなと", vi: "cảng", ex: "空港（くうこう）: sân bay" },
          { k: "発", on: "ハツ", kun: "", vi: "phát", ex: "出発（しゅっぱつ）: khởi hành" },
          { k: "到", on: "トウ", kun: "", vi: "đến", ex: "到着（とうちゃく）: đến nơi" },
          { k: "着", on: "チャク", kun: "き-る、つ-く", vi: "đến, mặc", ex: "到着（とうちゃく）" },
          { k: "午", on: "ゴ", kun: "", vi: "ngọ, trưa", ex: "午前（ごぜん）、午後（ごご）" },
          { k: "前", on: "ゼン", kun: "まえ", vi: "trước", ex: "午前（ごぜん）: buổi sáng" },
          { k: "後", on: "ゴ", kun: "あと", vi: "sau", ex: "午後（ごご）: buổi chiều" }
        ],
        quiz: [
          { q: "外国に（　）ことが あります。", options: ["行った", "行って", "行く", "行きます"], answer: 0, explain: "V-た ことが あります: dạng た." },
          { q: "Dạng た của 「飲みます」 là?", options: ["飲んだ", "飲みた", "飲った", "飲んで"], answer: 0, explain: "み → んだ: 飲んだ." },
          { q: "この へやは（　）。", options: ["さむすぎます", "さむいすぎます", "さむくすぎます", "さむすぎです"], answer: 0, explain: "Tính từ đuôi い bỏ い + すぎます." },
          { q: "きのうの 夜（　）。", options: ["飲みすぎました", "飲むすぎました", "飲んですぎました", "飲みすぎでした"], answer: 0, explain: "Gốc ます + すぎました." },
          { q: "この ホテルは 古い（　）、きれいです。", options: ["ですが", "でも", "けど", "から"], answer: 0, explain: "Dạng lịch sự: 古いですが." },
          { q: "「出張」 đọc là gì?", options: ["しゅっちょう", "でちょう", "しゅつはり", "しゅっぱつ"], answer: 0, explain: "出張（しゅっちょう）= công tác." },
          { q: "「午後」 nghĩa là gì?", options: ["buổi chiều", "buổi sáng", "buổi tối", "giữa trưa"], answer: 0, explain: "午後（ごご）= PM; 午前（ごぜん）= AM." }
        ]
      },
      {
        num: 14,
        title: { jp: "これ、使っても いいですか", romaji: "Kore, tsukattemo ii desu ka", vi: "Tôi dùng cái này được không?" },
        cando: [
          "Xin phép làm gì đó ở văn phòng (〜ても いいですか).",
          "Nói đã vào công ty được bao lâu.",
          "Hiểu ghi chú về cuộc gọi nhỡ và viết email cảm ơn."
        ],
        vocab: [
          { jp: "オフィス", kana: "オフィス", romaji: "ofisu", vi: "văn phòng", type: "n" },
          { jp: "つくえ", kana: "つくえ", romaji: "tsukue", vi: "bàn làm việc", type: "n" },
          { jp: "いす", kana: "いす", romaji: "isu", vi: "ghế", type: "n" },
          { jp: "コピーき", kana: "コピーき", romaji: "kopii-ki", vi: "máy photocopy", type: "n" },
          { jp: "プリンター", kana: "プリンター", romaji: "purintaa", vi: "máy in", type: "n" },
          { jp: "パソコン", kana: "パソコン", romaji: "pasokon", vi: "máy tính", type: "n" },
          { jp: "電話", kana: "でんわ", romaji: "denwa", vi: "điện thoại", type: "n" },
          { jp: "電気", kana: "でんき", romaji: "denki", vi: "điện, đèn", type: "n" },
          { jp: "電車", kana: "でんしゃ", romaji: "densha", vi: "tàu điện", type: "n" },
          { jp: "車", kana: "くるま", romaji: "kuruma", vi: "ô tô", type: "n" },
          { jp: "ペン", kana: "ペン", romaji: "pen", vi: "bút", type: "n" },
          { jp: "はさみ", kana: "はさみ", romaji: "hasami", vi: "kéo", type: "n" },
          { jp: "しりょう", kana: "しりょう", romaji: "shiryoo", vi: "tài liệu", type: "n" },
          { jp: "スタッフ", kana: "スタッフ", romaji: "sutaffu", vi: "nhân viên", type: "n" },
          { jp: "しゃちょう", kana: "しゃちょう", romaji: "shachoo", vi: "giám đốc", type: "n" },
          { jp: "ぶちょう", kana: "ぶちょう", romaji: "buchoo", vi: "trưởng phòng", type: "n" },
          { jp: "かちょう", kana: "かちょう", romaji: "kachoo", vi: "trưởng nhóm", type: "n" },
          { jp: "どうりょう", kana: "どうりょう", romaji: "dooryoo", vi: "đồng nghiệp", type: "n" },
          { jp: "自分", kana: "じぶん", romaji: "jibun", vi: "bản thân", type: "n" },
          { jp: "使います", kana: "つかいます", romaji: "tsukaimasu", vi: "dùng", type: "v" },
          { jp: "借ります", kana: "かります", romaji: "karimasu", vi: "mượn", type: "v" },
          { jp: "かします", kana: "かします", romaji: "kashimasu", vi: "cho mượn", type: "v" },
          { jp: "送ります", kana: "おくります", romaji: "okurimasu", vi: "gửi", type: "v" },
          { jp: "入ります", kana: "はいります", romaji: "hairimasu", vi: "vào", type: "v" },
          { jp: "コピーします", kana: "コピーします", romaji: "kopii-shimasu", vi: "photocopy", type: "v" },
          { jp: "電話が あります", kana: "でんわがあります", romaji: "denwa ga arimasu", vi: "có điện thoại gọi đến", type: "expr" },
          { jp: "〜年に なります", kana: "〜ねんになります", romaji: "-nen ni narimasu", vi: "được 〜 năm", type: "expr" },
          { jp: "もちろん", kana: "もちろん", romaji: "mochiron", vi: "tất nhiên", type: "adv" },
          { jp: "おれい", kana: "おれい", romaji: "oree", vi: "lời cảm ơn", type: "n" }
        ],
        grammar: [
          {
            pattern: "V-て 10年に なります",
            meaning: "Kể từ khi V đã được 10 năm",
            explain: "Dạng て + khoảng thời gian + に なります diễn tả thời gian trôi qua kể từ một sự kiện. この 会社に 入って 10年に なります = vào công ty này đã 10 năm. Cũng dùng 日本に 来て 3年に なります.",
            examples: [
              { jp: "この 会社に 入って 10年に なります。", vi: "Tôi vào công ty này đã được 10 năm." },
              { jp: "日本に 来て 半年に なります。", vi: "Tôi đến Nhật đã được nửa năm." }
            ]
          },
          {
            pattern: "V-ても いいですか",
            meaning: "Tôi V có được không? (xin phép)",
            explain: "Dạng て + も いいですか dùng để xin phép. Đồng ý: はい、どうぞ / ええ、いいですよ / もちろん. Từ chối lịch sự: すみません、ちょっと… Có thể lược も trong hội thoại: 使って いいですか.",
            examples: [
              { jp: "ペンを 借りても いいですか。", vi: "Tôi mượn bút được không?" },
              { jp: "これ、使っても いいですか。…ええ、どうぞ。", vi: "Tôi dùng cái này được không? ... Vâng, mời." },
              { jp: "ここで 電話しても いいですか。", vi: "Tôi gọi điện ở đây được không?" }
            ]
          },
          {
            pattern: "N に 電話が ありました",
            meaning: "Có điện thoại gọi cho N",
            explain: "Thông báo có người gọi đến. Người gọi: N から 電話が ありました. Dùng khi để lại tin nhắn ở văn phòng.",
            examples: [
              { jp: "ホセさんに 電話が ありました。", vi: "Có điện thoại gọi cho anh José." },
              { jp: "本社の たなかさんから 電話が ありました。", vi: "Anh Tanaka ở trụ sở chính đã gọi điện." }
            ]
          }
        ],
        dialogue: {
          title: { jp: "使っても いいですか", vi: "Dùng được không?" },
          lines: [
            { s: "ホセ", jp: "すみません、やまださん。この パソコン、使っても いいですか。", vi: "Xin lỗi chị Yamada. Tôi dùng máy tính này được không?" },
            { s: "やまだ", jp: "ええ、どうぞ。", vi: "Vâng, mời anh." },
            { s: "ホセ", jp: "それから、しりょうを コピーしても いいですか。", vi: "Với lại, tôi photocopy tài liệu được không?" },
            { s: "やまだ", jp: "もちろん。コピーきは あそこです。", vi: "Tất nhiên. Máy photocopy ở đằng kia." },
            { s: "ホセ", jp: "ありがとうございます。あのう、ペンを 借りても いいですか。", vi: "Cảm ơn chị. À, tôi mượn bút được không?" },
            { s: "やまだ", jp: "はい、どうぞ。ホセさんは この 会社に 入って 何年に なりますか。", vi: "Vâng, đây. Anh José vào công ty này được mấy năm rồi?" },
            { s: "ホセ", jp: "5年に なります。やまださんは？", vi: "Được 5 năm. Còn chị?" },
            { s: "やまだ", jp: "私は 入って 10年に なります。", vi: "Tôi vào được 10 năm rồi." }
          ]
        },
        reading: {
          title: { jp: "電話が ありました", vi: "Đã có điện thoại gọi đến" },
          jp: "ホセさんへ\n午前 11時に 本社の たなかさんから 電話が ありました。\n「あしたの かいぎは 午後 3時からです。しりょうを 送って ください。」\nそれから、空港の ホテルからも 電話が ありました。\nへやの 電気が つかないそうです。すみません。\n私は 午後 出かけます。私の つくえの パソコンを 使っても いいです。\nやまだ",
          vi: "Gửi anh José,\nLúc 11 giờ sáng anh Tanaka ở trụ sở chính đã gọi điện.\n「Cuộc họp ngày mai từ 3 giờ chiều. Hãy gửi tài liệu.」\nSau đó khách sạn ở sân bay cũng gọi.\nHình như đèn phòng không sáng. Xin lỗi anh.\nChiều tôi ra ngoài. Anh có thể dùng máy tính trên bàn tôi.\nYamada"
        },
        kanji: [
          { k: "自", on: "ジ", kun: "みずか-ら", vi: "tự", ex: "自分（じぶん）: bản thân" },
          { k: "分", on: "ブン、フン", kun: "わ-ける", vi: "phần, phút", ex: "自分（じぶん）、10分（じゅっぷん）" },
          { k: "電", on: "デン", kun: "", vi: "điện", ex: "電話（でんわ）、電気（でんき）、電車（でんしゃ）" },
          { k: "話", on: "ワ", kun: "はな-す", vi: "nói, chuyện", ex: "電話（でんわ）、話します（はなします）" },
          { k: "気", on: "キ", kun: "", vi: "khí", ex: "電気（でんき）: điện" },
          { k: "車", on: "シャ", kun: "くるま", vi: "xe", ex: "車（くるま）: ô tô、電車（でんしゃ）" },
          { k: "送", on: "ソウ", kun: "おく-る", vi: "gửi", ex: "送ります（おくります）: gửi" },
          { k: "使", on: "シ", kun: "つか-う", vi: "dùng", ex: "使います（つかいます）: dùng" },
          { k: "借", on: "シャク", kun: "か-りる", vi: "mượn", ex: "借ります（かります）: mượn" }
        ],
        quiz: [
          { q: "ペンを（　）いいですか。", options: ["借りても", "借りて", "借りるも", "借りますも"], answer: 0, explain: "V-ても いいですか = xin phép." },
          { q: "この 会社に（　）10年に なります。", options: ["入って", "入った", "入る", "入り"], answer: 0, explain: "V-て + thời gian + に なります." },
          { q: "Dạng て của 「使います」 là?", options: ["使って", "使いて", "使んで", "使して"], answer: 0, explain: "使います (đuôi い) → 使って." },
          { q: "「借ります」 nghĩa là gì?", options: ["mượn", "cho mượn", "gửi", "dùng"], answer: 0, explain: "借ります = mượn; かします = cho mượn." },
          { q: "「電車」 đọc là gì?", options: ["でんしゃ", "でんくるま", "でんき", "でんわ"], answer: 0, explain: "電車（でんしゃ）= tàu điện." },
          { q: "Câu trả lời đồng ý cho 「使っても いいですか」:", options: ["ええ、どうぞ。", "いいえ、どうぞ。", "はい、だめです。", "すみません、ちょっと…"], answer: 0, explain: "ええ、どうぞ = vâng, mời." },
          { q: "たなかさん（　）電話が ありました。", options: ["から", "で", "を", "へ"], answer: 0, explain: "Người gọi + から 電話が ありました." }
        ]
      }
    ]
  },
  /* ================= TOPIC 8 ================= */
  {
    num: 8,
    title: { jp: "けんこう", vi: "Sức khoẻ", en: "Staying healthy" },
    culture: {
      title: "けんこうの ための しゅうかん",
      vi: "Người Nhật có thói quen tắm bồn (おふろに 入る) trước khi ngủ để thư giãn. Nhiều người tập ラジオたいそう (thể dục theo đài) buổi sáng, đi bộ hoặc chạy bộ. Công ty thường tổ chức khám sức khoẻ định kỳ (けんこうしんだん) hằng năm. Khi bị ốm nhẹ, người ta đến hiệu thuốc (やっきょく) trước khi đi bệnh viện."
    },
    lessons: [
      {
        num: 15,
        title: { jp: "たいそうすると いいですよ", romaji: "Taisoo suru to ii desu yo", vi: "Tập thể dục thì tốt đấy" },
        cando: [
          "Nói về các bộ phận cơ thể và tình trạng sức khoẻ.",
          "Nói việc làm trước khi ngủ (V-る 前に).",
          "Khuyên ai đó nên làm gì (〜と いいですよ) và không nên làm gì (〜ないで ください)."
        ],
        vocab: [
          { jp: "体", kana: "からだ", romaji: "karada", vi: "cơ thể", type: "n" },
          { jp: "頭", kana: "あたま", romaji: "atama", vi: "đầu", type: "n" },
          { jp: "目", kana: "め", romaji: "me", vi: "mắt", type: "n" },
          { jp: "口", kana: "くち", romaji: "kuchi", vi: "miệng", type: "n" },
          { jp: "耳", kana: "みみ", romaji: "mimi", vi: "tai", type: "n" },
          { jp: "手", kana: "て", romaji: "te", vi: "tay", type: "n" },
          { jp: "足", kana: "あし", romaji: "ashi", vi: "chân", type: "n" },
          { jp: "くび", kana: "くび", romaji: "kubi", vi: "cổ", type: "n" },
          { jp: "かた", kana: "かた", romaji: "kata", vi: "vai", type: "n" },
          { jp: "こし", kana: "こし", romaji: "koshi", vi: "lưng, hông", type: "n" },
          { jp: "おなか", kana: "おなか", romaji: "onaka", vi: "bụng", type: "n" },
          { jp: "は", kana: "は", romaji: "ha", vi: "răng", type: "n" },
          { jp: "いたい", kana: "いたい", romaji: "itai", vi: "đau", type: "adj-i" },
          { jp: "つかれます", kana: "つかれます", romaji: "tsukaremasu", vi: "mệt", type: "v" },
          { jp: "ねむい", kana: "ねむい", romaji: "nemui", vi: "buồn ngủ", type: "adj-i" },
          { jp: "ストレス", kana: "ストレス", romaji: "sutoresu", vi: "căng thẳng", type: "n" },
          { jp: "かぜ", kana: "かぜ", romaji: "kaze", vi: "cảm", type: "n" },
          { jp: "ねつ", kana: "ねつ", romaji: "netsu", vi: "sốt", type: "n" },
          { jp: "ねます", kana: "ねます", romaji: "nemasu", vi: "ngủ", type: "v" },
          { jp: "おふろに 入ります", kana: "おふろにはいります", romaji: "ofuro ni hairimasu", vi: "tắm bồn", type: "v" },
          { jp: "たいそうします", kana: "たいそうします", romaji: "taisoo-shimasu", vi: "tập thể dục", type: "v" },
          { jp: "まわします", kana: "まわします", romaji: "mawashimasu", vi: "xoay", type: "v" },
          { jp: "のばします", kana: "のばします", romaji: "nobashimasu", vi: "duỗi, kéo giãn", type: "v" },
          { jp: "休みます", kana: "やすみます", romaji: "yasumimasu", vi: "nghỉ", type: "v" },
          { jp: "きゅうに", kana: "きゅうに", romaji: "kyuu ni", vi: "đột ngột", type: "adv" },
          { jp: "ゆっくり", kana: "ゆっくり", romaji: "yukkuri", vi: "từ từ", type: "adv" },
          { jp: "上", kana: "うえ", romaji: "ue", vi: "trên", type: "n" },
            { jp: "下", kana: "した", romaji: "shita", vi: "dưới", type: "n" },
          { jp: "ちょうし", kana: "ちょうし", romaji: "chooshi", vi: "tình trạng (cơ thể)", type: "n" },
          { jp: "そうだん", kana: "そうだん", romaji: "soodan", vi: "tư vấn, hỏi ý kiến", type: "n" }
        ],
        grammar: [
          {
            pattern: "V-る 前に、〜",
            meaning: "Trước khi V, ...",
            explain: "Động từ dạng từ điển + 前に (so sánh với N の 前に ở bài 8). Vế trước luôn dùng dạng từ điển dù vế sau ở quá khứ. ねる 前に = trước khi ngủ.",
            examples: [
              { jp: "ねる 前に、おふろに 入ります。", vi: "Trước khi ngủ tôi tắm bồn." },
              { jp: "食べる 前に、手を あらいます。", vi: "Trước khi ăn tôi rửa tay." }
            ]
          },
          {
            pattern: "V-る と いいですよ",
            meaning: "Nên V thì tốt đấy (lời khuyên)",
            explain: "Dạng từ điển + と いいですよ đưa ra lời khuyên nhẹ nhàng: nếu làm V thì tốt. たいそうすると いいですよ = tập thể dục thì tốt đấy. Tránh dùng với người trên khi chưa được hỏi.",
            examples: [
              { jp: "ねる 前に、おふろに 入ると いいですよ。", vi: "Trước khi ngủ tắm bồn thì tốt đấy." },
              { jp: "つかれた とき、少し 休むと いいですよ。", vi: "Khi mệt thì nghỉ một chút sẽ tốt đấy." },
              { jp: "毎朝 たいそうすると いいですよ。", vi: "Mỗi sáng tập thể dục thì tốt đấy." }
            ]
          },
          {
            pattern: "V-ないで ください",
            meaning: "Xin đừng V",
            explain: "Dạng ない (phủ định thường) + で ください. Cách chia dạng ない: nhóm 1 đổi âm い→あ + ない (まわします→まわさない, 飲みます→飲まない; 〜います→〜わない); nhóm 2 bỏ ます + ない (ねます→ねない); します→しない, きます→こない.",
            examples: [
              { jp: "きゅうに くびを まわさないで ください。", vi: "Xin đừng xoay cổ đột ngột." },
              { jp: "お酒を 飲みすぎないで ください。", vi: "Xin đừng uống rượu quá nhiều." },
              { jp: "むりを しないで ください。", vi: "Đừng cố quá sức." }
            ]
          }
        ],
        dialogue: {
          title: { jp: "体の ちょうしは どうですか", vi: "Tình trạng cơ thể thế nào?" },
          lines: [
            { s: "やまだ", jp: "カーラさん、だいじょうぶですか。", vi: "Carla, bạn ổn không?" },
            { s: "カーラ", jp: "ちょっと かたと くびが いたいです。仕事で パソコンを 使いすぎました。", vi: "Vai và cổ tôi hơi đau. Tôi dùng máy tính quá nhiều trong công việc." },
            { s: "やまだ", jp: "そうですか。ねる 前に、おふろに 入ると いいですよ。", vi: "Vậy à. Trước khi ngủ tắm bồn thì tốt đấy." },
            { s: "カーラ", jp: "おふろですか。", vi: "Tắm bồn ạ?" },
            { s: "やまだ", jp: "ええ。それから、かたと くびの たいそうを すると いいですよ。", vi: "Vâng. Với lại, tập động tác vai và cổ thì tốt đấy." },
            { s: "カーラ", jp: "どんな たいそうですか。", vi: "Động tác thế nào?" },
            { s: "やまだ", jp: "くびを ゆっくり まわします。でも、きゅうに まわさないで ください。", vi: "Xoay cổ từ từ. Nhưng đừng xoay đột ngột nhé." },
            { s: "カーラ", jp: "わかりました。やって みます。", vi: "Tôi hiểu rồi. Tôi sẽ thử." }
          ]
        },
        reading: {
          title: { jp: "けんこうの ために", vi: "Vì sức khoẻ" },
          jp: "けんこうの ための 5つの ポイント\n1. 朝 おきた 後で、水を 1ぱい 飲むと いいですよ。\n2. 仕事の 前に、少し あるくと いいですよ。\n3. パソコンを 使う とき、1時間に 1回 目を 休めて ください。\n4. ねる 前に、おふろに 入ると いいですよ。体が あたたかく なります。\n5. ねる 前に、スマホを 見ないで ください。\nむりを しないで ください。つかれた とき、ゆっくり 休みましょう。",
          vi: "5 điểm để giữ sức khoẻ\n1. Sau khi thức dậy, uống 1 cốc nước thì tốt.\n2. Trước giờ làm, đi bộ một chút thì tốt.\n3. Khi dùng máy tính, mỗi tiếng hãy cho mắt nghỉ 1 lần.\n4. Trước khi ngủ, tắm bồn thì tốt. Cơ thể sẽ ấm lên.\n5. Trước khi ngủ, đừng xem điện thoại.\nĐừng cố quá sức. Khi mệt hãy nghỉ ngơi thong thả."
        },
        kanji: [
          { k: "体", on: "タイ", kun: "からだ", vi: "cơ thể", ex: "体（からだ）: cơ thể" },
          { k: "頭", on: "トウ", kun: "あたま", vi: "đầu", ex: "頭（あたま）: đầu" },
          { k: "目", on: "モク", kun: "め", vi: "mắt", ex: "目（め）: mắt" },
          { k: "口", on: "コウ", kun: "くち", vi: "miệng", ex: "口（くち）: miệng" },
          { k: "耳", on: "ジ", kun: "みみ", vi: "tai", ex: "耳（みみ）: tai" },
          { k: "手", on: "シュ", kun: "て", vi: "tay", ex: "手（て）: tay" },
          { k: "足", on: "ソク", kun: "あし", vi: "chân", ex: "足（あし）: chân" },
          { k: "上", on: "ジョウ", kun: "うえ", vi: "trên", ex: "上（うえ）: trên" },
          { k: "下", on: "カ", kun: "した", vi: "dưới", ex: "下（した）: dưới" }
        ],
        quiz: [
          { q: "（　）前に、おふろに 入ります。", options: ["ねる", "ねます", "ねて", "ねた"], answer: 0, explain: "V-る 前に: dạng từ điển." },
          { q: "毎朝 たいそう（　）いいですよ。", options: ["すると", "して", "したら", "します"], answer: 0, explain: "V-る と いいですよ." },
          { q: "きゅうに くびを（　）ください。", options: ["まわさないで", "まわしないで", "まわらないで", "まわさなくて"], answer: 0, explain: "まわします (nhóm 1) → まわさない → まわさないで ください." },
          { q: "Dạng ない của 「飲みます」 là?", options: ["飲まない", "飲みない", "飲むない", "飲めない"], answer: 0, explain: "み → ま + ない: 飲まない." },
          { q: "「耳」 đọc là gì?", options: ["みみ", "め", "くち", "て"], answer: 0, explain: "耳（みみ）= tai." },
          { q: "「かた」 là bộ phận nào?", options: ["vai", "cổ", "lưng", "bụng"], answer: 0, explain: "かた = vai; くび = cổ; こし = lưng/hông." },
          { q: "「ゆっくり」 nghĩa là gì?", options: ["từ từ", "đột ngột", "nhanh", "nhiều"], answer: 0, explain: "ゆっくり = từ từ, thong thả; きゅうに = đột ngột." }
        ]
      },
      {
        num: 16,
        title: { jp: "走ったり、泳いだり しています", romaji: "Hashittari, oyoidari shite imasu", vi: "Tôi chạy bộ, bơi lội..." },
        cando: [
          "Nói về các hoạt động giữ sức khoẻ đang làm (〜たり 〜たり).",
          "Nói mục đích (N の ために).",
          "Đọc hiểu hướng dẫn sử dụng phòng gym và kết quả khảo sát đơn giản."
        ],
        vocab: [
          { jp: "けんこう", kana: "けんこう", romaji: "kenkoo", vi: "sức khoẻ", type: "n" },
          { jp: "元気", kana: "げんき", romaji: "genki", vi: "khoẻ mạnh", type: "adj-na" },
          { jp: "うんどう", kana: "うんどう", romaji: "undoo", vi: "vận động", type: "n" },
          { jp: "ヨガ", kana: "ヨガ", romaji: "yoga", vi: "yoga", type: "n" },
          { jp: "ジム", kana: "ジム", romaji: "jimu", vi: "phòng gym", type: "n" },
          { jp: "プール", kana: "プール", romaji: "puuru", vi: "bể bơi", type: "n" },
          { jp: "走ります", kana: "はしります", romaji: "hashirimasu", vi: "chạy", type: "v" },
          { jp: "泳ぎます", kana: "およぎます", romaji: "oyogimasu", vi: "bơi", type: "v" },
          { jp: "歩きます", kana: "あるきます", romaji: "arukimasu", vi: "đi bộ", type: "v" },
          { jp: "起きます", kana: "おきます", romaji: "okimasu", vi: "thức dậy", type: "v" },
          { jp: "ねます", kana: "ねます", romaji: "nemasu", vi: "ngủ", type: "v" },
          { jp: "おどります", kana: "おどります", romaji: "odorimasu", vi: "nhảy múa", type: "v" },
          { jp: "山に のぼります", kana: "やまにのぼります", romaji: "yama ni noborimasu", vi: "leo núi", type: "v" },
          { jp: "毎日", kana: "まいにち", romaji: "mainichi", vi: "mỗi ngày", type: "n" },
          { jp: "毎朝", kana: "まいあさ", romaji: "maiasa", vi: "mỗi sáng", type: "n" },
          { jp: "毎晩", kana: "まいばん", romaji: "maiban", vi: "mỗi tối", type: "n" },
          { jp: "毎週", kana: "まいしゅう", romaji: "maishuu", vi: "mỗi tuần", type: "n" },
          { jp: "週末", kana: "しゅうまつ", romaji: "shuumatsu", vi: "cuối tuần", type: "n" },
          { jp: "外", kana: "そと", romaji: "soto", vi: "bên ngoài", type: "n" },
          { jp: "ぜんぜん", kana: "ぜんぜん", romaji: "zenzen", vi: "hoàn toàn (không)", type: "adv" },
          { jp: "あまり", kana: "あまり", romaji: "amari", vi: "không mấy", type: "adv" },
          { jp: "たくさん", kana: "たくさん", romaji: "takusan", vi: "nhiều", type: "adv" },
          { jp: "少し", kana: "すこし", romaji: "sukoshi", vi: "một chút", type: "adv" },
          { jp: "いつも", kana: "いつも", romaji: "itsumo", vi: "luôn luôn", type: "adv" },
          { jp: "〜人", kana: "〜にん", romaji: "-nin", vi: "〜 người", type: "counter" },
          { jp: "アンケート", kana: "アンケート", romaji: "ankeeto", vi: "khảo sát", type: "n" },
          { jp: "使いかた", kana: "つかいかた", romaji: "tsukaikata", vi: "cách dùng", type: "n" },
          { jp: "シャワー", kana: "シャワー", romaji: "shawaa", vi: "vòi sen", type: "n" },
          { jp: "ロッカー", kana: "ロッカー", romaji: "rokkaa", vi: "tủ khoá", type: "n" }
        ],
        grammar: [
          {
            pattern: "V-たり、V-たり します",
            meaning: "Làm V này, V kia (liệt kê vài hoạt động tiêu biểu)",
            explain: "Dạng た + り, liệt kê 2-3 hành động tiêu biểu trong số nhiều việc, không theo thứ tự. Câu kết thúc bằng します (hoặc しています cho thói quen, しました cho quá khứ). 走ったり、泳いだり して います = chạy, bơi...",
            examples: [
              { jp: "けんこうの ために ヨガを したり、走ったり して います。", vi: "Vì sức khoẻ tôi tập yoga, chạy bộ..." },
              { jp: "週末は 山に のぼったり、泳いだり します。", vi: "Cuối tuần tôi leo núi, bơi lội..." },
              { jp: "きのうは 本を 読んだり、音楽を 聞いたり しました。", vi: "Hôm qua tôi đọc sách, nghe nhạc..." }
            ]
          },
          {
            pattern: "N の ために",
            meaning: "Vì N / để cho N (mục đích)",
            explain: "Danh từ + の ために diễn tả mục đích hoặc lợi ích. けんこうの ために (vì sức khoẻ), かぞくの ために (vì gia đình).",
            examples: [
              { jp: "けんこうの ために 毎朝 歩いています。", vi: "Vì sức khoẻ tôi đi bộ mỗi sáng." },
              { jp: "しけんの ために 毎日 勉強しています。", vi: "Vì kỳ thi tôi học mỗi ngày." }
            ]
          },
          {
            pattern: "V-る N / V-ない N",
            meaning: "N (mà) V / N (mà) không V (bổ nghĩa danh từ bằng động từ)",
            explain: "Động từ dạng thường (từ điển hoặc ない) đứng trước danh từ để bổ nghĩa. 朝ごはんを 食べる 人 = người ăn sáng; 食べない 人 = người không ăn sáng. Dùng nhiều khi báo cáo kết quả khảo sát.",
            examples: [
              { jp: "朝ごはんを 食べる 人は 20人です。", vi: "Người ăn sáng là 20 người." },
              { jp: "朝ごはんを 食べない 人は 30人です。", vi: "Người không ăn sáng là 30 người." },
              { jp: "毎日 うんどうする 人は 少ないです。", vi: "Người vận động mỗi ngày thì ít." }
            ]
          }
        ],
        dialogue: {
          title: { jp: "けんこうの ために 何を していますか", vi: "Bạn làm gì vì sức khoẻ?" },
          lines: [
            { s: "ホセ", jp: "さとうさんは いつも 元気ですね。けんこうの ために 何か していますか。", vi: "Chị Sato lúc nào cũng khoẻ nhỉ. Chị có làm gì vì sức khoẻ không?" },
            { s: "さとう", jp: "ええ。走ったり、泳いだり しています。", vi: "Có. Tôi chạy bộ, bơi lội..." },
            { s: "ホセ", jp: "へえ。毎日ですか。", vi: "Ồ. Mỗi ngày à?" },
            { s: "さとう", jp: "いいえ、週に 2回ぐらいです。週末は ジムの プールで 泳ぎます。ホセさんは？", vi: "Không, khoảng tuần 2 lần. Cuối tuần tôi bơi ở bể bơi phòng gym. Còn José?" },
            { s: "ホセ", jp: "私は ぜんぜん うんどうしません。でも、毎日 歩いて 会社に 行きます。", vi: "Tôi hoàn toàn không vận động. Nhưng mỗi ngày tôi đi bộ đến công ty." },
            { s: "さとう", jp: "それは いいですね。朝ごはんは 食べますか。", vi: "Thế thì tốt. Anh có ăn sáng không?" },
            { s: "ホセ", jp: "あまり 食べません。", vi: "Không mấy khi." },
            { s: "さとう", jp: "けんこうの ために、朝ごはんを 食べると いいですよ。", vi: "Vì sức khoẻ, ăn sáng thì tốt đấy." }
          ]
        },
        reading: {
          title: { jp: "ジムの 使いかた", vi: "Cách sử dụng phòng gym" },
          jp: "さくらジムの 使いかた\n・ジムは 毎日 午前 6時から 午後 11時までです。\n・入る 前に、受付で カードを 見せて ください。\n・くつは ロッカーに 入れて ください。外の くつで 入らないで ください。\n・プールで 泳ぐ 前に、シャワーを あびて ください。\n・ジムの 中で 食べたり、飲んだり しないで ください。水は いいです。\n・つかれた とき、休む へやが あります。使っても いいです。\nけんこうの ために、毎日 少し うんどうしましょう。",
          vi: "Cách sử dụng phòng gym Sakura\n・Gym mở cửa mỗi ngày từ 6 giờ sáng đến 11 giờ tối.\n・Trước khi vào, hãy xuất trình thẻ ở quầy lễ tân.\n・Hãy để giày vào tủ khoá. Đừng đi giày ngoài vào.\n・Trước khi bơi ở bể, hãy tắm vòi sen.\n・Đừng ăn uống trong gym. Nước thì được.\n・Khi mệt có phòng nghỉ. Bạn có thể sử dụng.\nVì sức khoẻ, mỗi ngày hãy vận động một chút."
        },
        kanji: [
          { k: "毎", on: "マイ", kun: "", vi: "mỗi", ex: "毎朝（まいあさ）、毎日（まいにち）" },
          { k: "週", on: "シュウ", kun: "", vi: "tuần", ex: "週末（しゅうまつ）: cuối tuần" },
          { k: "末", on: "マツ", kun: "すえ", vi: "cuối", ex: "週末（しゅうまつ）: cuối tuần" },
          { k: "元", on: "ゲン", kun: "もと", vi: "gốc, nguyên", ex: "元気（げんき）: khoẻ" },
          { k: "気", on: "キ", kun: "", vi: "khí", ex: "元気（げんき）" },
          { k: "外", on: "ガイ", kun: "そと", vi: "ngoài", ex: "外（そと）: bên ngoài" },
          { k: "起", on: "キ", kun: "お-きる", vi: "dậy", ex: "起きます（おきます）: thức dậy" },
          { k: "歩", on: "ホ", kun: "ある-く", vi: "đi bộ", ex: "歩きます（あるきます）: đi bộ" },
          { k: "走", on: "ソウ", kun: "はし-る", vi: "chạy", ex: "走ります（はしります）: chạy" },
          { k: "泳", on: "エイ", kun: "およ-ぐ", vi: "bơi", ex: "泳ぎます（およぎます）: bơi" }
        ],
        quiz: [
          { q: "けんこうの ために ヨガを（　）、走ったり しています。", options: ["したり", "して", "しり", "したら"], answer: 0, explain: "V-たり: します → した → したり." },
          { q: "Dạng たり của 「泳ぎます」 là?", options: ["泳いだり", "泳ぎたり", "泳いたり", "泳んだり"], answer: 0, explain: "ぎ → いだ: 泳いだ → 泳いだり." },
          { q: "けんこう（　）ために 歩いています。", options: ["の", "に", "を", "が"], answer: 0, explain: "N の ために." },
          { q: "朝ごはんを（　）人は 30人です。", options: ["食べない", "食べません", "食べなくて", "食べないで"], answer: 0, explain: "Động từ dạng thường (ない) bổ nghĩa danh từ." },
          { q: "「週末」 đọc là gì?", options: ["しゅうまつ", "しゅうすえ", "まいしゅう", "しゅまつ"], answer: 0, explain: "週末（しゅうまつ）= cuối tuần." },
          { q: "「ぜんぜん うんどうしません」 nghĩa là gì?", options: ["Hoàn toàn không vận động.", "Vận động rất nhiều.", "Thỉnh thoảng vận động.", "Không mấy khi vận động."], answer: 0, explain: "ぜんぜん + phủ định = hoàn toàn không; あまり + phủ định = không mấy." },
          { q: "「歩きます」 đọc là gì?", options: ["あるきます", "はしります", "およぎます", "おきます"], answer: 0, explain: "歩きます（あるきます）= đi bộ." }
        ]
      }
    ]
  },
  /* ================= TOPIC 9 ================= */
  {
    num: 9,
    title: { jp: "お祝い", vi: "Chúc mừng", en: "Celebrations" },
    culture: {
      title: "プレゼントを もらった とき",
      vi: "Khi nhận quà, người Nhật nói ありがとうございます và thường không mở quà ngay trước mặt người tặng trừ khi được mời 開けて みて ください. Khi tặng quà hay nói つまらない ものですが (món quà nhỏ thôi) để tỏ sự khiêm tốn. Các dịp お祝い: sinh nhật (誕生日), kết hôn (結婚), sinh con (出産), vào trường (入学), tốt nghiệp (卒業). Tiền mừng được bỏ trong phong bì đặc biệt gọi là ご祝儀袋."
    },
    lessons: [
      {
        num: 17,
        title: { jp: "誕生日に もらったんです", romaji: "Tanjoobi ni morattan desu", vi: "Tôi được tặng vào sinh nhật đấy" },
        cando: [
          "Giải thích về món đồ mình có (〜んです).",
          "Nói ai tặng ai cái gì (あげます / もらいます).",
          "Nói về các dịp chúc mừng và quà tặng phù hợp."
        ],
        vocab: [
          { jp: "お祝い", kana: "おいわい", romaji: "oiwai", vi: "chúc mừng, quà mừng", type: "n" },
          { jp: "誕生日", kana: "たんじょうび", romaji: "tanjoobi", vi: "sinh nhật", type: "n" },
          { jp: "結婚", kana: "けっこん", romaji: "kekkon", vi: "kết hôn", type: "n" },
          { jp: "出産", kana: "しゅっさん", romaji: "shussan", vi: "sinh con", type: "n" },
          { jp: "入学", kana: "にゅうがく", romaji: "nyuugaku", vi: "nhập học", type: "n" },
          { jp: "卒業", kana: "そつぎょう", romaji: "sotsugyoo", vi: "tốt nghiệp", type: "n" },
          { jp: "しゅうしょく", kana: "しゅうしょく", romaji: "shuushoku", vi: "đi làm, có việc", type: "n" },
          { jp: "プレゼント", kana: "プレゼント", romaji: "purezento", vi: "quà", type: "n" },
          { jp: "花", kana: "はな", romaji: "hana", vi: "hoa", type: "n" },
          { jp: "絵", kana: "え", romaji: "e", vi: "tranh", type: "n" },
          { jp: "写真", kana: "しゃしん", romaji: "shashin", vi: "ảnh", type: "n" },
          { jp: "時計", kana: "とけい", romaji: "tokee", vi: "đồng hồ", type: "n" },
          { jp: "かばん", kana: "かばん", romaji: "kaban", vi: "túi, cặp", type: "n" },
          { jp: "ネクタイ", kana: "ネクタイ", romaji: "nekutai", vi: "cà vạt", type: "n" },
          { jp: "アクセサリー", kana: "アクセサリー", romaji: "akusesarii", vi: "trang sức", type: "n" },
          { jp: "ワイン", kana: "ワイン", romaji: "wain", vi: "rượu vang", type: "n" },
          { jp: "おもちゃ", kana: "おもちゃ", romaji: "omocha", vi: "đồ chơi", type: "n" },
          { jp: "ふく", kana: "ふく", romaji: "fuku", vi: "quần áo", type: "n" },
          { jp: "あかちゃん", kana: "あかちゃん", romaji: "akachan", vi: "em bé", type: "n" },
          { jp: "あげます", kana: "あげます", romaji: "agemasu", vi: "tặng, cho", type: "v" },
          { jp: "もらいます", kana: "もらいます", romaji: "moraimasu", vi: "nhận", type: "v" },
          { jp: "くれます", kana: "くれます", romaji: "kuremasu", vi: "(ai đó) cho tôi", type: "v" },
          { jp: "着ます", kana: "きます", romaji: "kimasu", vi: "mặc", type: "v" },
          { jp: "おくります", kana: "おくります", romaji: "okurimasu", vi: "tặng, gửi", type: "v" },
          { jp: "すてき", kana: "すてき", romaji: "suteki", vi: "tuyệt, đẹp", type: "adj-na" },
          { jp: "しゅうかん", kana: "しゅうかん", romaji: "shuukan", vi: "phong tục, thói quen", type: "n" },
          { jp: "おもいで", kana: "おもいで", romaji: "omoide", vi: "kỷ niệm", type: "n" },
          { jp: "あね", kana: "あね", romaji: "ane", vi: "chị gái (của tôi)", type: "n" },
          { jp: "おめでとうございます", kana: "おめでとうございます", romaji: "omedetoo gozaimasu", vi: "chúc mừng", type: "expr" }
        ],
        grammar: [
          {
            pattern: "V-た んです / い-adj んです / な-adj・N なんです",
            meaning: "(Là vì / thực ra) ... đấy (giải thích)",
            explain: "〜んです (dạng nói của のです) dùng để giải thích hoàn cảnh, lý do, hoặc hỏi với sự quan tâm. Động từ và tính từ đuôi い ở dạng thường + んです (もらった んです); tính từ đuôi な và danh từ + なんです (誕生日なんです). Hỏi: どうしたんですか (sao thế?).",
            examples: [
              { jp: "この かばんは あねに もらったんです。", vi: "Cái túi này là chị tôi tặng đấy." },
              { jp: "きょうは 誕生日なんです。", vi: "Hôm nay là sinh nhật tôi đấy." },
              { jp: "すてきな 時計ですね。…誕生日に もらったんです。", vi: "Đồng hồ đẹp nhỉ. ... Tôi được tặng vào sinh nhật đấy." }
            ]
          },
          {
            pattern: "N1 は N2 に N を あげます",
            meaning: "N1 tặng N cho N2",
            explain: "あげます = cho/tặng (từ người nói hoặc người thứ ba sang người khác). Người nhận + に. Không dùng khi người nhận là chính mình (khi đó dùng くれます).",
            examples: [
              { jp: "ジョイさんは さとうさんに 花を あげます。", vi: "Joy tặng hoa cho Sato." },
              { jp: "私は 父に ネクタイを あげました。", vi: "Tôi tặng bố cà vạt." }
            ]
          },
          {
            pattern: "N1 は N2 に／から N を もらいます",
            meaning: "N1 nhận N từ N2",
            explain: "もらいます = nhận. Người cho + に hoặc から (から dùng nhiều khi người cho là tổ chức, hoặc muốn nhấn mạnh nguồn). Cùng một sự việc có thể nói theo hai hướng: A は B に あげます = B は A に もらいます.",
            examples: [
              { jp: "さとうさんは ジョイさんに 花を もらいます。", vi: "Sato nhận hoa từ Joy." },
              { jp: "私は 会社から お祝いを もらいました。", vi: "Tôi nhận quà mừng từ công ty." }
            ]
          },
          {
            pattern: "V-る N（あかちゃんが 着る もの）",
            meaning: "Đồ mà em bé mặc (động từ bổ nghĩa danh từ, có chủ ngữ)",
            explain: "Mệnh đề bổ nghĩa đứng trước danh từ; chủ ngữ bên trong mệnh đề dùng が (không dùng は). あかちゃんが 着る もの = đồ em bé mặc; 友だちが くれた 時計 = đồng hồ bạn tặng.",
            examples: [
              { jp: "あかちゃんが 着る ものを あげました。", vi: "Tôi tặng đồ cho em bé mặc." },
              { jp: "これは 母が 作った かばんです。", vi: "Đây là cái túi mẹ tôi làm." }
            ]
          }
        ],
        dialogue: {
          title: { jp: "すてきな かばんですね", vi: "Cái túi đẹp nhỉ" },
          lines: [
            { s: "やまだ", jp: "カーラさん、すてきな かばんですね。", vi: "Carla, cái túi đẹp nhỉ." },
            { s: "カーラ", jp: "ありがとうございます。誕生日に あねに もらったんです。", vi: "Cảm ơn. Tôi được chị tặng vào sinh nhật đấy." },
            { s: "やまだ", jp: "そうですか。いつが 誕生日だったんですか。", vi: "Vậy à. Sinh nhật bạn là hôm nào?" },
            { s: "カーラ", jp: "先週の 土曜日です。友だちにも 花を もらいました。", vi: "Thứ bảy tuần trước. Tôi cũng được bạn tặng hoa." },
            { s: "やまだ", jp: "おめでとうございます。", vi: "Chúc mừng bạn." },
            { s: "カーラ", jp: "やまださんは 来月 あかちゃんが 生まれますね。", vi: "Tháng sau chị Yamada sinh em bé nhỉ." },
            { s: "やまだ", jp: "ええ。母が あかちゃんが 着る ものを たくさん 作ったんです。", vi: "Vâng. Mẹ tôi đã làm nhiều đồ cho em bé mặc." },
            { s: "カーラ", jp: "いいですね。私も おもちゃを あげます。", vi: "Tuyệt nhỉ. Tôi cũng sẽ tặng đồ chơi." }
          ]
        },
        reading: {
          title: { jp: "プレゼントの しゅうかん", vi: "Phong tục tặng quà" },
          jp: "日本では いろいろな お祝いに プレゼントを あげます。\n誕生日には 友だちや かぞくに プレゼントを あげます。花や アクセサリーが 人気が あります。\n結婚の お祝いには お金を あげる 人が 多いです。\nあかちゃんが 生まれた とき、あかちゃんが 着る ものや おもちゃを あげます。\n入学や 卒業の とき、子どもは かぞくから 時計や かばんを もらいます。\nプレゼントを もらった とき、「ありがとうございます」と 言います。",
          vi: "Ở Nhật, người ta tặng quà vào nhiều dịp chúc mừng.\nSinh nhật thì tặng quà cho bạn bè, gia đình. Hoa và trang sức được ưa chuộng.\nMừng cưới thì nhiều người tặng tiền.\nKhi em bé ra đời, người ta tặng đồ cho bé mặc hoặc đồ chơi.\nKhi nhập học hay tốt nghiệp, trẻ em nhận đồng hồ hay cặp từ gia đình.\nKhi nhận quà, người ta nói 「ありがとうございます」."
        },
        kanji: [
          { k: "祝", on: "シュク", kun: "いわ-う", vi: "chúc mừng", ex: "お祝い（おいわい）: chúc mừng" },
          { k: "誕", on: "タン", kun: "", vi: "sinh ra", ex: "誕生日（たんじょうび）: sinh nhật" },
          { k: "生", on: "セイ、ショウ", kun: "う-まれる", vi: "sinh", ex: "誕生日（たんじょうび）、生まれます" },
          { k: "結", on: "ケツ", kun: "むす-ぶ", vi: "kết", ex: "結婚（けっこん）: kết hôn" },
          { k: "婚", on: "コン", kun: "", vi: "hôn", ex: "結婚（けっこん）: kết hôn" },
          { k: "絵", on: "カイ", kun: "え", vi: "tranh", ex: "絵（え）: tranh" },
          { k: "写", on: "シャ", kun: "うつ-す", vi: "chụp, sao", ex: "写真（しゃしん）: ảnh" },
          { k: "真", on: "シン", kun: "ま", vi: "thật", ex: "写真（しゃしん）: ảnh" },
          { k: "時", on: "ジ", kun: "とき", vi: "giờ", ex: "時計（とけい）: đồng hồ" },
          { k: "計", on: "ケイ", kun: "はか-る", vi: "đo, tính", ex: "時計（とけい）: đồng hồ" },
          { k: "着", on: "チャク", kun: "き-る", vi: "mặc", ex: "着ます（きます）: mặc" }
        ],
        quiz: [
          { q: "この かばんは あねに（　）んです。", options: ["もらった", "もらいました", "もらう", "もらって"], answer: 0, explain: "Trước んです dùng dạng thường: もらった." },
          { q: "きょうは 誕生日（　）です。", options: ["なん", "ん", "だん", "のん"], answer: 0, explain: "Danh từ + なんです." },
          { q: "さとうさんは ジョイさん（　）花を もらいました。", options: ["に", "を", "が", "は"], answer: 0, explain: "Người cho + に (hoặc から) với もらいます." },
          { q: "私は 父（　）ネクタイを あげました。", options: ["に", "から", "を", "で"], answer: 0, explain: "Người nhận + に với あげます." },
          { q: "あかちゃん（　）着る もの", options: ["が", "は", "を", "に"], answer: 0, explain: "Chủ ngữ trong mệnh đề bổ nghĩa dùng が." },
          { q: "「誕生日」 đọc là gì?", options: ["たんじょうび", "たんせいび", "たんしょうにち", "だんじょうび"], answer: 0, explain: "誕生日（たんじょうび）= sinh nhật." },
          { q: "「卒業」 nghĩa là gì?", options: ["tốt nghiệp", "nhập học", "kết hôn", "sinh con"], answer: 0, explain: "卒業（そつぎょう）= tốt nghiệp; 入学 = nhập học." }
        ]
      },
      {
        num: 18,
        title: { jp: "パーティーが いいと 思います", romaji: "Paathii ga ii to omoimasu", vi: "Tôi nghĩ tổ chức tiệc thì hay" },
        cando: [
          "Nêu ý kiến của mình (〜と 思います).",
          "Truyền đạt lời người khác nói (〜と 言っていました).",
          "Nói về cảm xúc trong dịp chúc mừng.",
          "Viết nhật ký ngắn về một ngày đáng nhớ."
        ],
        vocab: [
          { jp: "思います", kana: "おもいます", romaji: "omoimasu", vi: "nghĩ", type: "v" },
          { jp: "言います", kana: "いいます", romaji: "iimasu", vi: "nói", type: "v" },
          { jp: "パーティー", kana: "パーティー", romaji: "paathii", vi: "tiệc", type: "n" },
          { jp: "きもち", kana: "きもち", romaji: "kimochi", vi: "cảm xúc", type: "n" },
          { jp: "うれしい", kana: "うれしい", romaji: "ureshii", vi: "vui mừng", type: "adj-i" },
          { jp: "かなしい", kana: "かなしい", romaji: "kanashii", vi: "buồn", type: "adj-i" },
          { jp: "さびしい", kana: "さびしい", romaji: "sabishii", vi: "cô đơn, trống vắng", type: "adj-i" },
          { jp: "はずかしい", kana: "はずかしい", romaji: "hazukashii", vi: "xấu hổ", type: "adj-i" },
          { jp: "びっくりします", kana: "びっくりします", romaji: "bikkuri-shimasu", vi: "ngạc nhiên", type: "v" },
          { jp: "かんどうします", kana: "かんどうします", romaji: "kandoo-shimasu", vi: "cảm động", type: "v" },
          { jp: "楽しい", kana: "たのしい", romaji: "tanoshii", vi: "vui", type: "adj-i" },
          { jp: "ざんねん", kana: "ざんねん", romaji: "zannen", vi: "tiếc", type: "adj-na" },
          { jp: "しあわせ", kana: "しあわせ", romaji: "shiawase", vi: "hạnh phúc", type: "adj-na" },
          { jp: "先週", kana: "せんしゅう", romaji: "senshuu", vi: "tuần trước", type: "n" },
          { jp: "今週", kana: "こんしゅう", romaji: "konshuu", vi: "tuần này", type: "n" },
          { jp: "来週", kana: "らいしゅう", romaji: "raishuu", vi: "tuần sau", type: "n" },
          { jp: "先月", kana: "せんげつ", romaji: "sengetsu", vi: "tháng trước", type: "n" },
          { jp: "今月", kana: "こんげつ", romaji: "kongetsu", vi: "tháng này", type: "n" },
          { jp: "来月", kana: "らいげつ", romaji: "raigetsu", vi: "tháng sau", type: "n" },
          { jp: "去年", kana: "きょねん", romaji: "kyonen", vi: "năm ngoái", type: "n" },
          { jp: "今年", kana: "ことし", romaji: "kotoshi", vi: "năm nay", type: "n" },
          { jp: "来年", kana: "らいねん", romaji: "rainen", vi: "năm sau", type: "n" },
          { jp: "家", kana: "いえ", romaji: "ie", vi: "nhà", type: "n" },
          { jp: "にっき", kana: "にっき", romaji: "nikki", vi: "nhật ký", type: "n" },
          { jp: "ケーキ", kana: "ケーキ", romaji: "keeki", vi: "bánh kem", type: "n" },
          { jp: "カード", kana: "カード", romaji: "kaado", vi: "thiệp", type: "n" },
          { jp: "みんな", kana: "みんな", romaji: "minna", vi: "mọi người", type: "n" },
          { jp: "じゅんびします", kana: "じゅんびします", romaji: "junbi-shimasu", vi: "chuẩn bị", type: "v" },
          { jp: "おめでとう", kana: "おめでとう", romaji: "omedetoo", vi: "chúc mừng (thân mật)", type: "expr" }
        ],
        grammar: [
          {
            pattern: "〜と 思います",
            meaning: "Tôi nghĩ rằng ...",
            explain: "Mệnh đề ở dạng thường + と 思います để nêu ý kiến, phán đoán. Danh từ và tính từ đuôi な thêm だ: パーティーが いいと 思います (いい là tính từ い nên giữ nguyên); べんりだと 思います; 日本人だと 思います. Hỏi ý kiến: どう 思いますか.",
            examples: [
              { jp: "お祝いは パーティーが いいと 思います。", vi: "Tôi nghĩ mừng bằng một bữa tiệc thì hay." },
              { jp: "プレゼントは 花が いいと 思います。", vi: "Tôi nghĩ quà là hoa thì hay." },
              { jp: "たなかさんは 来ないと 思います。", vi: "Tôi nghĩ anh Tanaka sẽ không đến." }
            ]
          },
          {
            pattern: "〜と 言っていました",
            meaning: "(Ai đó) đã nói rằng ...",
            explain: "Truyền đạt lại lời người khác: mệnh đề dạng thường + と 言っていました. Dùng 言っていました (không phải 言いました) khi kể lại cho người thứ ba. Dạng thường quá khứ của tính từ い: 楽しかった; của động từ: 行った.",
            examples: [
              { jp: "たなかさんは 楽しかったと 言っていました。", vi: "Anh Tanaka nói là đã rất vui." },
              { jp: "さとうさんは 来週 結婚すると 言っていました。", vi: "Chị Sato nói tuần sau sẽ kết hôn." },
              { jp: "母は 元気だと 言っていました。", vi: "Mẹ tôi nói là bà khoẻ." }
            ]
          },
          {
            pattern: "先〜 / 今〜 / 来〜",
            meaning: "〜 trước / 〜 này / 〜 sau",
            explain: "先週・今週・来週 (tuần), 先月・今月・来月 (tháng). Năm thì đặc biệt: 去年・今年・来年. Các từ này không cần trợ từ に khi chỉ thời gian.",
            examples: [
              { jp: "先週 誕生日パーティーを しました。", vi: "Tuần trước tôi tổ chức tiệc sinh nhật." },
              { jp: "来年 日本に 行きたいです。", vi: "Năm sau tôi muốn đi Nhật." }
            ]
          }
        ],
        dialogue: {
          title: { jp: "お祝いは 何が いいですか", vi: "Mừng bằng gì thì hay?" },
          lines: [
            { s: "ホセ", jp: "来月、やまださんの あかちゃんが 生まれますね。お祝いは 何が いいと 思いますか。", vi: "Tháng sau chị Yamada sinh em bé nhỉ. Anh nghĩ mừng bằng gì thì hay?" },
            { s: "たなか", jp: "そうですね。みんなで パーティーが いいと 思います。", vi: "Ừm. Tôi nghĩ mọi người cùng tổ chức tiệc thì hay." },
            { s: "ホセ", jp: "いいですね。プレゼントは？", vi: "Hay đấy. Còn quà?" },
            { s: "たなか", jp: "あかちゃんの ふくが いいと 思います。", vi: "Tôi nghĩ quần áo em bé thì hay." },
            { s: "ホセ", jp: "さとうさんは おもちゃが いいと 言っていましたよ。", vi: "Chị Sato nói đồ chơi thì hay đấy." },
            { s: "たなか", jp: "じゃ、ふくと おもちゃを あげましょう。", vi: "Vậy mình tặng cả quần áo và đồ chơi." },
            { s: "ホセ", jp: "やまださんは「みんなに 会いたい」と 言っていました。", vi: "Chị Yamada nói 「muốn gặp mọi người」." },
            { s: "たなか", jp: "じゃ、来月 みんなで やまださんの 家に 行きましょう。", vi: "Vậy tháng sau mọi người cùng đến nhà chị Yamada nhé." }
          ]
        },
        reading: {
          title: { jp: "おめでとう！", vi: "Chúc mừng!" },
          jp: "4月20日（土）\n今日は 私の 誕生日だった。\n会社の 友だちが 私の 家に 来た。みんなで パーティーを した。\nさとうさんは ケーキを 作って きた。たなかさんは ワインを 持って きた。\nみんなに「おめでとう」と 言ってもらって、とても うれしかった。\nカーラさんは「来年も パーティーを しましょう」と 言っていた。\n今年は いい 年に なると 思う。\nとても しあわせな 一日だった。",
          vi: "Ngày 20 tháng 4 (thứ bảy)\nHôm nay là sinh nhật mình.\nBạn bè ở công ty đến nhà mình. Mọi người cùng tổ chức tiệc.\nSato làm bánh kem mang đến. Tanaka mang rượu vang.\nĐược mọi người nói 「chúc mừng」, mình rất vui.\nCarla nói 「năm sau cũng tổ chức tiệc nhé」.\nMình nghĩ năm nay sẽ là một năm tốt lành.\nMột ngày thật hạnh phúc."
        },
        kanji: [
          { k: "先", on: "セン", kun: "さき", vi: "trước", ex: "先週（せんしゅう）、先月（せんげつ）" },
          { k: "今", on: "コン", kun: "いま", vi: "nay", ex: "今週（こんしゅう）、今月（こんげつ）、今年（ことし）" },
          { k: "来", on: "ライ", kun: "く-る", vi: "đến, sau", ex: "来週（らいしゅう）、来年（らいねん）" },
          { k: "年", on: "ネン", kun: "とし", vi: "năm", ex: "今年（ことし）、去年（きょねん）、来年（らいねん）" },
          { k: "去", on: "キョ", kun: "さ-る", vi: "qua, đi", ex: "去年（きょねん）: năm ngoái" },
          { k: "月", on: "ゲツ", kun: "つき", vi: "tháng", ex: "今月（こんげつ）、来月（らいげつ）" },
          { k: "家", on: "カ", kun: "いえ", vi: "nhà", ex: "家（いえ）: nhà" },
          { k: "思", on: "シ", kun: "おも-う", vi: "nghĩ", ex: "思います（おもいます）: nghĩ" }
        ],
        quiz: [
          { q: "お祝いは パーティーが いい（　）思います。", options: ["と", "を", "に", "は"], answer: 0, explain: "Mệnh đề + と 思います." },
          { q: "この 店は べんり（　）と 思います。", options: ["だ", "な", "で", "の"], answer: 0, explain: "Tính từ đuôi な + だ + と 思います." },
          { q: "たなかさんは（　）と 言っていました。", options: ["楽しかった", "楽しかったです", "楽しいでした", "楽しくて"], answer: 0, explain: "Trước と 言っていました dùng dạng thường: 楽しかった." },
          { q: "「去年」 đọc là gì?", options: ["きょねん", "さくねん", "きょとし", "こねん"], answer: 0, explain: "去年（きょねん）= năm ngoái." },
          { q: "「うれしい」 nghĩa là gì?", options: ["vui mừng", "buồn", "xấu hổ", "tiếc"], answer: 0, explain: "うれしい = vui mừng; かなしい = buồn." },
          { q: "Tháng sau tiếng Nhật là?", options: ["来月", "先月", "今月", "来年"], answer: 0, explain: "来月（らいげつ）= tháng sau." },
          { q: "さとうさんは 来週 結婚する（　）言っていました。", options: ["と", "を", "が", "に"], answer: 0, explain: "〜と 言っていました." }
        ]
      }
    ]
  }
]);
