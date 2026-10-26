/* Marugoto Trung cấp 2 (Intermediate 2, B1) — Topic 1-5 */
MARUGOTO.addLevel({
  id: "b1-2",
  order: 6,
  code: "B1",
  name: "Trung cấp 2",
  nameJp: "中級2",
  nameEn: "Intermediate 2",
  color: "#8a2f4f",
  description: "Cấp cuối của bộ Marugoto. Người học nói được về tính cách con người, kế hoạch du lịch, sức khoẻ, sân khấu, tin tức, mua sắm, phim ảnh, giao thông và lịch sử Nhật Bản với mức độ chi tiết; đọc hiểu bài báo, bài review, tiểu luận ngắn và viết email, bài đăng mạng xã hội.",
  topics: [
    /* ===================== TOPIC 1 ===================== */
    {
      num: 1,
      title: { jp: "どんな人？", vi: "Người như thế nào?", en: "What kind of person are they?" },
      culture: { title: "ストラテジー・発音：具体的な説明を求める／形容詞のアクセント", vi: "Khi nghe kể về một người, hãy chủ động hỏi ví dụ cụ thể (「たとえば、どんなところが？」). Khi nói, có thể bỏ lửng câu (「厳しいっていうか…」) để chờ phản ứng của người nghe. Về phát âm, chú ý trọng âm của tính từ: 「やさしい」 đọc cao ở giữa, 「きびしい」 cũng vậy, còn 「あかるい」 hạ giọng sau 「か」." },
      lessons: [
        {
          num: 1,
          title: { jp: "どんな人？", romaji: "Donna hito?", vi: "Người như thế nào?" },
          cando: [
            "Nghe người khác kể về một người vắng mặt và hiểu tính cách người đó cũng như cách người nói đánh giá họ.",
            "Trao đổi nhận xét từ nhiều góc nhìn về một người quen chung, kèm giai thoại cụ thể.",
            "Kể giai thoại và miêu tả khá chi tiết tính cách một người mình biết rõ.",
            "Đọc bài phỏng vấn và hiểu đại khái nhân vật là người thế nào.",
            "Viết email giới thiệu tính cách, sở thích của bạn mình cho người quen."
          ],
          parts: [
            { num: 1, title: { jp: "結婚することになりました", vi: "Tôi sắp kết hôn" }, cando: "Nghe kể về một người vắng mặt, hiểu tính cách và cách người nói nghĩ về người đó." },
            { num: 2, title: { jp: "厳しいけど学生思いなんですね", vi: "Nghiêm khắc nhưng rất thương học sinh nhỉ" }, cando: "Cùng người khác nhận xét về một người quen chung, xen kẽ giai thoại cụ thể." },
            { num: 3, title: { jp: "すごくおもしろい人ですよ", vi: "Là người rất thú vị đấy" }, cando: "Kể giai thoại cụ thể và giải thích khá chi tiết tính cách một người mình biết rõ." },
            { num: 4, title: { jp: "書道でコミュニケーションを", vi: "Giao tiếp bằng thư pháp" }, cando: "Đọc bài phỏng vấn và hiểu khá chi tiết nhân vật là người thế nào." },
            { num: 5, title: { jp: "友達紹介のメール", vi: "Email giới thiệu bạn" }, cando: "Viết email giới thiệu khá chi tiết tính cách và sở thích của bạn mình cho người quen." }
          ],
          vocab: [
            { jp: "性格", kana: "せいかく", romaji: "seekaku", vi: "tính cách", type: "n" },
            { jp: "人柄", kana: "ひとがら", romaji: "hitogara", vi: "nhân cách, con người (của ai đó)", type: "n" },
            { jp: "厳しい", kana: "きびしい", romaji: "kibishii", vi: "nghiêm khắc", type: "adj-i" },
            { jp: "優しい", kana: "やさしい", romaji: "yasashii", vi: "hiền, dịu dàng", type: "adj-i" },
            { jp: "真面目", kana: "まじめ", romaji: "majime", vi: "nghiêm túc, chăm chỉ", type: "adj-na" },
            { jp: "明るい", kana: "あかるい", romaji: "akarui", vi: "vui vẻ, cởi mở", type: "adj-i" },
            { jp: "おとなしい", kana: "おとなしい", romaji: "otonashii", vi: "trầm tính, hiền lành", type: "adj-i" },
            { jp: "頑固", kana: "がんこ", romaji: "ganko", vi: "cố chấp, bướng", type: "adj-na" },
            { jp: "素直", kana: "すなお", romaji: "sunao", vi: "thật thà, dễ bảo", type: "adj-na" },
            { jp: "積極的", kana: "せっきょくてき", romaji: "sekkyokuteki", vi: "tích cực, chủ động", type: "adj-na" },
            { jp: "意欲的", kana: "いよくてき", romaji: "iyokuteki", vi: "đầy nhiệt huyết, có ý chí", type: "adj-na" },
            { jp: "印象的", kana: "いんしょうてき", romaji: "inshooteki", vi: "ấn tượng", type: "adj-na" },
            { jp: "面倒見がいい", kana: "めんどうみがいい", romaji: "mendoomi ga ii", vi: "chu đáo, hay chăm lo cho người khác", type: "expr" },
            { jp: "学生思い", kana: "がくせいおもい", romaji: "gakusee-omoi", vi: "thương học sinh, nghĩ cho học sinh", type: "n" },
            { jp: "エピソード", kana: "エピソード", romaji: "episoodo", vi: "giai thoại, câu chuyện nhỏ", type: "n" },
            { jp: "知り合い", kana: "しりあい", romaji: "shiriai", vi: "người quen", type: "n" },
            { jp: "結婚する", kana: "けっこんする", romaji: "kekkon suru", vi: "kết hôn", type: "v" },
            { jp: "担当する", kana: "たんとうする", romaji: "tantoo suru", vi: "phụ trách", type: "v" },
            { jp: "たしかに", kana: "たしかに", romaji: "tashika ni", vi: "quả thật, đúng là", type: "adv" },
            { jp: "冗談", kana: "じょうだん", romaji: "joodan", vi: "chuyện đùa", type: "n" },
            { jp: "面", kana: "めん", romaji: "men", vi: "mặt, khía cạnh", type: "n" },
            { jp: "書道", kana: "しょどう", romaji: "shodoo", vi: "thư pháp", type: "n" },
            { jp: "教室", kana: "きょうしつ", romaji: "kyooshitsu", vi: "lớp học", type: "n" },
            { jp: "生徒", kana: "せいと", romaji: "seeto", vi: "học sinh, học viên", type: "n" },
            { jp: "自宅", kana: "じたく", romaji: "jitaku", vi: "nhà riêng", type: "n" },
            { jp: "短期", kana: "たんき", romaji: "tanki", vi: "ngắn hạn", type: "n" },
            { jp: "経験", kana: "けいけん", romaji: "keeken", vi: "kinh nghiệm, trải nghiệm", type: "n" },
            { jp: "資格を取得する", kana: "しかくをしゅとくする", romaji: "shikaku o shutoku suru", vi: "lấy chứng chỉ, bằng cấp", type: "expr" },
            { jp: "交流", kana: "こうりゅう", romaji: "kooryuu", vi: "giao lưu", type: "n" },
            { jp: "見直す", kana: "みなおす", romaji: "minaosu", vi: "xem lại, nhìn nhận lại", type: "v" },
            { jp: "並ぶ", kana: "ならぶ", romaji: "narabu", vi: "xếp hàng, đứng cạnh nhau", type: "v" },
            { jp: "魅力", kana: "みりょく", romaji: "miryoku", vi: "sức hấp dẫn", type: "n" },
            { jp: "伝える", kana: "つたえる", romaji: "tsutaeru", vi: "truyền đạt", type: "v" },
            { jp: "出張授業", kana: "しゅっちょうじゅぎょう", romaji: "shucchoo-jugyoo", vi: "buổi dạy lưu động (đến tận nơi)", type: "n" },
            { jp: "作品", kana: "さくひん", romaji: "sakuhin", vi: "tác phẩm", type: "n" },
            { jp: "筆", kana: "ふで", romaji: "fude", vi: "bút lông", type: "n" },
            { jp: "怖い", kana: "こわい", romaji: "kowai", vi: "đáng sợ", type: "adj-i" },
            { jp: "許す", kana: "ゆるす", romaji: "yurusu", vi: "tha thứ, cho phép", type: "v" },
            { jp: "安心する", kana: "あんしんする", romaji: "anshin suru", vi: "yên tâm", type: "v" }
          ],
          grammar: [
            {
              pattern: "N って",
              meaning: "Nói về N thì… (nêu chủ đề, văn nói)",
              explain: "「って」 là cách nói thân mật thay cho 「は」 hoặc 「というのは」 để nêu chủ đề câu chuyện, thường dùng khi hỏi hoặc nhận xét về một người, một vật. Chỉ dùng trong hội thoại, không dùng trong văn viết trang trọng.",
              examples: [
                { jp: "飯塚先生って、よく知ってますか？", vi: "Thầy Iizuka ấy, bạn có biết rõ không?" },
                { jp: "田中さんって、どんな人？", vi: "Anh Tanaka là người thế nào?" },
                { jp: "この店って、日曜日も開いてる？", vi: "Quán này chủ nhật có mở không?" }
              ]
            },
            {
              pattern: "～っていうか／～っていうより（は）",
              meaning: "Nói đúng hơn là… / hơn là nói…",
              explain: "Dùng khi muốn sửa hoặc chỉnh lại cách diễn đạt vừa nói cho chính xác hơn. 「AっていうかB」: không hẳn là A, mà đúng hơn là B. 「AっていうよりはB」: so với A thì B đúng hơn. Hay đi kèm việc nói lửng câu để người nghe đoán ý.",
              examples: [
                { jp: "怖いっていうか、厳しいっていうか…。", vi: "Không hẳn là đáng sợ, mà là nghiêm khắc thì đúng hơn…" },
                { jp: "先生っていうよりは、親切な先輩みたいなところがあるんですよね。", vi: "Hơn là một người thầy, thầy ấy giống như một đàn anh tốt bụng vậy." },
                { jp: "彼は頭がいいっていうか、努力家なんです。", vi: "Anh ấy, nói là thông minh thì đúng hơn là người chăm chỉ." }
              ]
            },
            {
              pattern: "～ところ（がある）",
              meaning: "Có mặt/khía cạnh… (trong tính cách)",
              explain: "Dùng 「tính từ／動詞 + ところがある」 để nói về một khía cạnh trong tính cách hoặc cách ứng xử của một người. Ngụ ý người đó có nhiều mặt, và đây chỉ là một mặt trong đó.",
              examples: [
                { jp: "親切な先輩みたいなところがあるんです。", vi: "Thầy có nét giống như một đàn anh tốt bụng." },
                { jp: "彼女は頑固なところがある。", vi: "Cô ấy có mặt hơi cố chấp." },
                { jp: "父は厳しいけど、子どもっぽいところもある。", vi: "Bố nghiêm khắc nhưng cũng có nét trẻ con." }
              ]
            },
            {
              pattern: "～ってことだ",
              meaning: "Nghĩa là…, tức là…",
              explain: "Cách nói thân mật của 「ということだ」. Dùng để tóm tắt, kết luận lại ý vừa nghe hoặc xác nhận cách hiểu của mình. Khi hỏi lại: 「～ってことですか？」.",
              examples: [
                { jp: "いろいろな面があるってことですよね。", vi: "Tức là thầy có nhiều mặt khác nhau nhỉ." },
                { jp: "じゃあ、ちゃんと宿題をやっていけば大丈夫ってことですね。", vi: "Vậy tức là chỉ cần làm bài tập đầy đủ là ổn nhỉ." },
                { jp: "来ないってことは、忙しいってことだよ。", vi: "Không đến tức là bận đấy." }
              ]
            },
            {
              pattern: "～と、～（V-たいと／V-ようと、～）",
              meaning: "Với mong muốn…, (đã làm gì) — văn viết",
              explain: "Trong bài báo, phỏng vấn, 「V-たいと」「V-ようと」 đứng trước mệnh đề sau để nêu ý định, nguyện vọng dẫn đến hành động. Là dạng rút gọn của 「～と思って」. Mang sắc thái trang trọng, hay gặp trong văn tường thuật.",
              examples: [
                { jp: "書道の魅力を伝えたいと、4年前に自宅で書道教室を開いた。", vi: "Với mong muốn truyền tải sức hấp dẫn của thư pháp, 4 năm trước cô mở lớp thư pháp tại nhà." },
                { jp: "日本で働きたいと、彼は毎日日本語を勉強した。", vi: "Muốn làm việc ở Nhật, anh ấy học tiếng Nhật mỗi ngày." }
              ]
            },
            {
              pattern: "～という",
              meaning: "Nghe nói…, được biết… (văn viết)",
              explain: "Đặt cuối câu trong bài báo, bài phỏng vấn để dẫn lại thông tin do người khác nói (tương đương 「～そうだ」 trong văn nói). Thường ở dạng thường: 「～ようになったという」.",
              examples: [
                { jp: "最近は、地元の小中学校から出張授業を頼まれるようになったという。", vi: "Được biết gần đây cô còn được các trường tiểu học, trung học địa phương mời đến dạy." },
                { jp: "この寺は8世紀に建てられたという。", vi: "Ngôi chùa này được cho là xây vào thế kỷ 8." }
              ]
            },
            {
              pattern: "V-たばかりだ",
              meaning: "Vừa mới…",
              explain: "Diễn tả hành động vừa mới xảy ra, theo cảm nhận chủ quan của người nói (có thể là vài phút hay vài tháng). Khác với 「V-たところだ」 chỉ dùng ngay sau khi hành động kết thúc.",
              examples: [
                { jp: "教室を始めたばかりのころは、生徒は数人だけだった。", vi: "Hồi mới mở lớp, chỉ có vài học viên." },
                { jp: "日本に来たばかりで、まだ道がわかりません。", vi: "Tôi vừa mới đến Nhật nên chưa rõ đường." }
              ]
            },
            {
              pattern: "V-（ら）れる（受身・自発）",
              meaning: "Bị động / tự phát: cảm nhận được…",
              explain: "Ngoài nghĩa bị động, 「感じられる」「思われる」「見られる」 còn diễn tả cảm xúc tự nhiên nảy sinh (tự phát) khi người viết quan sát sự việc. Hay dùng kết thúc bài phỏng vấn, tường thuật.",
              examples: [
                { jp: "生徒たちの作品をうれしそうに紹介してくれる姿からは、優しくあたたかい人柄が感じられた。", vi: "Từ hình ảnh cô vui vẻ giới thiệu tác phẩm của học viên, ta cảm nhận được một con người hiền hậu, ấm áp." },
                { jp: "彼の話からは、仕事への強い意欲が感じられる。", vi: "Từ câu chuyện của anh ấy, có thể cảm nhận được ý chí mạnh mẽ với công việc." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "厳しいけど学生思いなんですね", vi: "Nghiêm khắc nhưng rất thương học sinh nhỉ" },
            lines: [
              { s: "ケン", jp: "飯塚先生って、よく知ってますか？", vi: "Thầy Iizuka ấy, chị biết rõ không?" },
              { s: "マイ", jp: "ええ、1年生のとき、クラスを担当してもらいました。", vi: "Ừ, năm nhất thầy phụ trách lớp chị." },
              { s: "ケン", jp: "どんな先生なんですか？来週から先生の授業が始まるんですけど、怖いっていううわさを聞いて…。", vi: "Thầy là người thế nào ạ? Tuần sau em bắt đầu học thầy, mà nghe đồn thầy đáng sợ lắm…" },
              { s: "マイ", jp: "怖いっていうか、厳しいっていうか…。宿題を忘れると、絶対に許してくれないんです。", vi: "Đáng sợ thì không hẳn, nghiêm khắc thì đúng hơn… Quên bài tập là thầy tuyệt đối không bỏ qua." },
              { s: "ケン", jp: "そうなんですか。", vi: "Vậy ạ." },
              { s: "マイ", jp: "でも、授業のあと、わからないところを聞きに行くと、何時間でも教えてくれるんですよ。", vi: "Nhưng sau giờ học, đến hỏi chỗ chưa hiểu thì thầy giảng mấy tiếng cũng được." },
              { s: "ケン", jp: "へえ。厳しいけど学生思いなんですね。", vi: "Ồ. Nghiêm khắc nhưng rất thương học sinh nhỉ." },
              { s: "マイ", jp: "そうなんです。先生っていうよりは、親切な先輩みたいなところがあるんですよね。", vi: "Đúng vậy. Hơn là một người thầy, thầy giống như một đàn anh tốt bụng." },
              { s: "ケン", jp: "じゃあ、ちゃんと宿題をやっていけば大丈夫ってことですね。", vi: "Vậy tức là cứ làm bài tập đầy đủ là ổn nhỉ." },
              { s: "マイ", jp: "ええ。それに、たまにすごい冗談を言うんですよ。たしかにいろいろな面がある先生です。", vi: "Ừ. Với lại thỉnh thoảng thầy đùa rất dữ. Đúng là một người thầy nhiều mặt." },
              { s: "ケン", jp: "聞いて安心しました。ありがとうございます。", vi: "Nghe xong em yên tâm rồi. Cảm ơn chị." }
            ]
          },
          reading: {
            title: { jp: "書道でコミュニケーションを", vi: "Giao tiếp bằng thư pháp" },
            jp: "書道でコミュニケーションを ―― 書道教室「墨の会」 田中明子さん\n田中さんは、大学で書道を学び、卒業後、短期の留学でアメリカへ行った。そこで日本の文化を知らない人々に書道の魅力を伝えたいと思うようになり、帰国後、書道教師の資格を取得した。\n「書道の魅力を伝えたいと、4年前に自宅で書道教室を開きました」と田中さんは話す。\n教室を始めたばかりのころは、生徒は近所の子ども数人だけだった。しかし今では、子どもから70代まで、約50人の生徒が並んで筆を持つ。\n最近は、地元の小中学校から出張授業を頼まれるようになったという。外国人との交流会も年に数回開いている。\n「書道は、言葉が通じなくても心が伝わるコミュニケーションだと思います。字が上手かどうかより、楽しんで書くことが大切なんです」\nこの教室では、生徒たちが自分の作品を見直し、お互いにコメントし合う時間がある。それが一番印象的な時間だと田中さんは言う。\n生徒たちの作品をうれしそうに紹介してくれる姿からは、優しくあたたかい人柄が感じられた。",
            vi: "Giao tiếp bằng thư pháp — Lớp thư pháp 「Sumi no Kai」, cô Tanaka Akiko\nCô Tanaka học thư pháp ở đại học, sau khi tốt nghiệp đi du học ngắn hạn ở Mỹ. Ở đó cô nảy ra mong muốn truyền tải sức hấp dẫn của thư pháp đến những người chưa biết văn hoá Nhật, nên sau khi về nước cô lấy chứng chỉ giáo viên thư pháp.\n「Với mong muốn truyền tải sức hấp dẫn của thư pháp, 4 năm trước tôi mở lớp tại nhà」, cô Tanaka kể.\nHồi mới mở lớp, học viên chỉ có vài em nhỏ hàng xóm. Nhưng giờ đây có khoảng 50 học viên từ trẻ em đến người ngoài 70 tuổi cùng ngồi cầm bút.\nĐược biết gần đây cô còn được các trường tiểu học, trung học địa phương mời đến dạy. Mỗi năm cô cũng tổ chức vài buổi giao lưu với người nước ngoài.\n「Tôi nghĩ thư pháp là cách giao tiếp truyền được tấm lòng dù không chung ngôn ngữ. Viết đẹp hay không không quan trọng bằng viết một cách vui vẻ.」\nỞ lớp này có giờ để học viên xem lại tác phẩm của mình và nhận xét cho nhau. Cô Tanaka nói đó là khoảng thời gian ấn tượng nhất.\nTừ hình ảnh cô vui vẻ giới thiệu tác phẩm của học viên, ta cảm nhận được một con người hiền hậu, ấm áp."
          },
          kanji: [
            { k: "取", on: "シュ", kun: "と-る", vi: "lấy, nhận", ex: "取得（しゅとく）: lấy được (bằng cấp)" },
            { k: "得", on: "トク", kun: "え-る", vi: "đạt được", ex: "資格を取得する: lấy chứng chỉ" },
            { k: "宅", on: "タク", kun: "—", vi: "nhà", ex: "自宅（じたく）: nhà riêng" },
            { k: "短", on: "タン", kun: "みじか-い", vi: "ngắn", ex: "短期（たんき）: ngắn hạn" },
            { k: "経", on: "ケイ", kun: "へ-る", vi: "trải qua", ex: "経験（けいけん）: kinh nghiệm" },
            { k: "験", on: "ケン", kun: "—", vi: "thử nghiệm", ex: "試験（しけん）: kỳ thi" },
            { k: "印", on: "イン", kun: "しるし", vi: "dấu ấn", ex: "印象的（いんしょうてき）: ấn tượng" },
            { k: "象", on: "ショウ・ゾウ", kun: "—", vi: "hình tượng; con voi", ex: "印象（いんしょう）: ấn tượng" },
            { k: "交", on: "コウ", kun: "まじ-わる", vi: "giao, trao đổi", ex: "交流（こうりゅう）: giao lưu" },
            { k: "流", on: "リュウ", kun: "なが-れる", vi: "chảy, dòng", ex: "交流会（こうりゅうかい）: buổi giao lưu" },
            { k: "並", on: "ヘイ", kun: "なら-ぶ", vi: "xếp hàng", ex: "並ぶ（ならぶ）: xếp hàng" },
            { k: "優", on: "ユウ", kun: "やさ-しい", vi: "hiền; ưu tú", ex: "優しい（やさしい）: hiền" },
            { k: "欲", on: "ヨク", kun: "ほ-しい", vi: "muốn, dục", ex: "意欲的（いよくてき）: nhiệt huyết" }
          ],
          quiz: [
            { q: "「怖いっていうか、厳しいっていうか」 có ý gì?", options: ["Vừa đáng sợ vừa nghiêm khắc", "Không hẳn đáng sợ, đúng hơn là nghiêm khắc", "Đáng sợ hơn là nghiêm khắc", "Không đáng sợ cũng không nghiêm khắc"], answer: 1, explain: "「AっていうかB」 dùng để chỉnh lại cách nói: không hẳn A, mà B thì đúng hơn." },
            { q: "Chọn từ đúng: 彼女は＿＿なところがあって、一度決めたら変えない。", options: ["素直", "頑固", "明るい", "おとなしい"], answer: 1, explain: "頑固 = cố chấp, quyết rồi không đổi." },
            { q: "「学生思い」 nghĩa là gì?", options: ["Học sinh suy nghĩ nhiều", "Nhớ về thời học sinh", "Luôn nghĩ cho học sinh", "Học sinh thích suy nghĩ"], answer: 2, explain: "N思い = luôn nghĩ cho N (家族思い, 親思い…)." },
            { q: "Điền: 来ないって＿＿は、忙しいってことだよ。", options: ["もの", "こと", "ところ", "わけ"], answer: 1, explain: "「～ってことは、～ってことだ」: tức là… nghĩa là…" },
            { q: "「教室を始めた＿＿のころは、生徒が少なかった。」", options: ["ところ", "ばかり", "まま", "とおり"], answer: 1, explain: "V-たばかりのころ = hồi mới vừa… (khoảng thời gian đầu)." },
            { q: "「資格を取得する」 nghĩa là gì?", options: ["Bỏ chứng chỉ", "Lấy chứng chỉ", "Thi rớt chứng chỉ", "Dạy lấy chứng chỉ"], answer: 1, explain: "取得 = lấy được, đạt được (bằng cấp, chứng chỉ)." },
            { q: "Trong bài đọc, câu 「～ようになったという」 cuối câu biểu thị gì?", options: ["Mệnh lệnh", "Dẫn lại thông tin người khác nói", "Ý định của người viết", "Câu hỏi"], answer: 1, explain: "「～という」 cuối câu trong văn viết = nghe nói, được biết (dẫn thông tin)." },
            { q: "「優しくあたたかい人柄が感じられた」: 「感じられた」 ở đây là dạng gì?", options: ["Khả năng", "Kính ngữ", "Tự phát (cảm nhận tự nhiên nảy sinh)", "Mệnh lệnh"], answer: 2, explain: "感じられる ở đây diễn tả cảm xúc tự nhiên nảy sinh ở người quan sát (自発)." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 2 ===================== */
    {
      num: 2,
      title: { jp: "富士登山", vi: "Leo núi Phú Sĩ", en: "Climbing Mount Fuji" },
      culture: { title: "ストラテジー・発音：賛成か反対かを示す／「ない」のアクセント", vi: "Khi lên kế hoạch với bạn, hãy tỏ rõ mình tán thành hay phản đối (「賛成」「それはちょっと…」) rồi mới đề xuất phương án khác. Khi đọc, hãy đoán nghĩa từ qua kanji. Phát âm: 「ない」 trong 「登れない」「行かない」 có trọng âm khác với 「ない」 độc lập; 「行かないこともない」 cần hạ giọng đúng chỗ để không bị hiểu nhầm." },
      lessons: [
        {
          num: 2,
          title: { jp: "富士登山", romaji: "Fuji tozan", vi: "Leo núi Phú Sĩ" },
          cando: [
            "Nghe kể về chuyến đi và hiểu đặc điểm vùng đất cũng như lời khuyên du lịch.",
            "Nêu nguyện vọng, nghe ý kiến bạn và điều chỉnh kế hoạch chuyến đi.",
            "Giới thiệu khá chi tiết điểm du lịch nước mình: đặc sắc, điểm đáng xem, điều cần lưu ý.",
            "Đọc sách hướng dẫn du lịch và hiểu đặc điểm, hoạt động có thể làm ở một vùng.",
            "Viết email giới thiệu điểm du lịch nước mình cho bạn."
          ],
          parts: [
            { num: 1, title: { jp: "富士山に勝る山はない", vi: "Không núi nào hơn được Phú Sĩ" }, cando: "Nghe kể chuyện đi du lịch, hiểu đặc sắc của điểm đến và lời khuyên." },
            { num: 2, title: { jp: "ご来光はやっぱり見たいしね", vi: "Vẫn muốn ngắm mặt trời mọc trên đỉnh mà" }, cando: "Nói nguyện vọng, nghe ý kiến bạn và điều chỉnh để lập kế hoạch chuyến đi." },
            { num: 3, title: { jp: "誰でも楽しめるんじゃないかと思います", vi: "Tôi nghĩ ai cũng có thể vui chơi được" }, cando: "Giải thích khá chi tiết điểm du lịch nước mình: đặc điểm, điểm đáng xem, lưu ý." },
            { num: 4, title: { jp: "四季折々に楽しめる富士五湖", vi: "Ngũ hồ Phú Sĩ, bốn mùa đều thú vị" }, cando: "Đọc hướng dẫn du lịch, hiểu đặc điểm điểm đến và những việc có thể làm ở đó." },
            { num: 5, title: { jp: "おすすめスポットは…", vi: "Điểm tôi gợi ý là…" }, cando: "Viết email giới thiệu khá chi tiết điểm du lịch nước mình cho bạn." }
          ],
          vocab: [
            { jp: "登山", kana: "とざん", romaji: "tozan", vi: "leo núi", type: "n" },
            { jp: "登る", kana: "のぼる", romaji: "noboru", vi: "leo, trèo", type: "v" },
            { jp: "山頂", kana: "さんちょう", romaji: "sanchoo", vi: "đỉnh núi", type: "n" },
            { jp: "ご来光", kana: "ごらいこう", romaji: "goraikoo", vi: "mặt trời mọc ngắm từ đỉnh núi", type: "n" },
            { jp: "日の出", kana: "ひので", romaji: "hinode", vi: "bình minh", type: "n" },
            { jp: "山小屋", kana: "やまごや", romaji: "yamagoya", vi: "nhà nghỉ trên núi", type: "n" },
            { jp: "標高", kana: "ひょうこう", romaji: "hyookoo", vi: "độ cao so với mực nước biển", type: "n" },
            { jp: "高山病", kana: "こうざんびょう", romaji: "koozanbyoo", vi: "say độ cao", type: "n" },
            { jp: "装備", kana: "そうび", romaji: "soobi", vi: "trang bị", type: "n" },
            { jp: "麓", kana: "ふもと", romaji: "fumoto", vi: "chân núi", type: "n" },
            { jp: "レンタカー", kana: "レンタカー", romaji: "rentakaa", vi: "xe thuê", type: "n" },
            { jp: "勝る", kana: "まさる", romaji: "masaru", vi: "hơn, vượt trội", type: "v" },
            { jp: "計画を立てる", kana: "けいかくをたてる", romaji: "keekaku o tateru", vi: "lập kế hoạch", type: "expr" },
            { jp: "調整する", kana: "ちょうせいする", romaji: "choosee suru", vi: "điều chỉnh", type: "v" },
            { jp: "賛成", kana: "さんせい", romaji: "sansee", vi: "tán thành", type: "n" },
            { jp: "反対", kana: "はんたい", romaji: "hantai", vi: "phản đối", type: "n" },
            { jp: "観光地", kana: "かんこうち", romaji: "kankoochi", vi: "điểm du lịch", type: "n" },
            { jp: "特色", kana: "とくしょく", romaji: "tokushoku", vi: "nét đặc sắc", type: "n" },
            { jp: "見どころ", kana: "みどころ", romaji: "midokoro", vi: "điểm đáng xem", type: "n" },
            { jp: "四季折々", kana: "しきおりおり", romaji: "shiki oriori", vi: "theo từng mùa, bốn mùa", type: "adv" },
            { jp: "湖", kana: "みずうみ", romaji: "mizuumi", vi: "hồ", type: "n" },
            { jp: "富士五湖", kana: "ふじごこ", romaji: "Fuji-goko", vi: "Ngũ hồ Phú Sĩ", type: "n" },
            { jp: "新鮮", kana: "しんせん", romaji: "shinsen", vi: "tươi, trong lành", type: "adj-na" },
            { jp: "吸い込む", kana: "すいこむ", romaji: "suikomu", vi: "hít vào", type: "v" },
            { jp: "紅葉", kana: "こうよう", romaji: "kooyoo", vi: "lá đỏ mùa thu", type: "n" },
            { jp: "可能", kana: "かのう", romaji: "kanoo", vi: "có thể, khả thi", type: "adj-na" },
            { jp: "花畑", kana: "はなばたけ", romaji: "hanabatake", vi: "cánh đồng hoa", type: "n" },
            { jp: "背景", kana: "はいけい", romaji: "haikee", vi: "bối cảnh, phông nền", type: "n" },
            { jp: "熱帯", kana: "ねったい", romaji: "nettai", vi: "nhiệt đới", type: "n" },
            { jp: "植物", kana: "しょくぶつ", romaji: "shokubutsu", vi: "thực vật", type: "n" },
            { jp: "避暑地", kana: "ひしょち", romaji: "hishochi", vi: "nơi nghỉ mát tránh nóng", type: "n" },
            { jp: "氷柱", kana: "つらら", romaji: "tsurara", vi: "cột băng, nhũ băng", type: "n" },
            { jp: "洞窟", kana: "どうくつ", romaji: "dookutsu", vi: "hang động", type: "n" },
            { jp: "冷蔵庫", kana: "れいぞうこ", romaji: "reezooko", vi: "tủ lạnh", type: "n" },
            { jp: "保つ", kana: "たもつ", romaji: "tamotsu", vi: "giữ, duy trì", type: "v" },
            { jp: "夏季", kana: "かき", romaji: "kaki", vi: "mùa hè (văn viết)", type: "n" },
            { jp: "噴火", kana: "ふんか", romaji: "funka", vi: "núi lửa phun", type: "n" },
            { jp: "訪れる", kana: "おとずれる", romaji: "otozureru", vi: "ghé thăm", type: "v" },
            { jp: "体力", kana: "たいりょく", romaji: "tairyoku", vi: "thể lực", type: "n" },
            { jp: "映る", kana: "うつる", romaji: "utsuru", vi: "phản chiếu, in bóng", type: "v" }
          ],
          grammar: [
            {
              pattern: "V-ないこともない",
              meaning: "Không phải là không… (có thể nhưng miễn cưỡng)",
              explain: "Phủ định kép, diễn tả khả năng có thể xảy ra nhưng không khẳng định mạnh, thường kèm điều kiện hoặc sự miễn cưỡng. Nhẹ hơn hẳn 「できる」.",
              examples: [
                { jp: "1日で登れないこともないみたいだけど。", vi: "Hình như một ngày cũng không phải là không leo được." },
                { jp: "行かないこともないけど、ちょっと遠いなあ。", vi: "Không phải là không đi, nhưng hơi xa." }
              ]
            },
            {
              pattern: "V-ないわけにはいかない",
              meaning: "Không thể không… (vì lý do xã hội, tình cảm)",
              explain: "Diễn tả nghĩa vụ hoặc tình thế bắt buộc phải làm, dù có thể không muốn. Lý do thường là trách nhiệm, phép lịch sự hoặc hoàn cảnh.",
              examples: [
                { jp: "富士山に登ったら、日本最高点まで行かないわけにはいかないですよね？", vi: "Đã leo Phú Sĩ thì không thể không lên tới điểm cao nhất nước Nhật nhỉ?" },
                { jp: "部長に誘われたから、行かないわけにはいかない。", vi: "Trưởng phòng mời nên không thể không đi." }
              ]
            },
            {
              pattern: "V-しかない",
              meaning: "Chỉ còn cách…",
              explain: "Diễn tả không còn lựa chọn nào khác ngoài hành động đó. Hay dùng khi quyết tâm hoặc chấp nhận tình thế.",
              examples: [
                { jp: "それは、行くしかないよね。", vi: "Vậy thì chỉ còn cách đi thôi." },
                { jp: "バスがないから、歩くしかない。", vi: "Không có xe buýt nên chỉ còn cách đi bộ." }
              ]
            },
            {
              pattern: "V-るのはどう（ですか）？",
              meaning: "…thì sao? (đề xuất)",
              explain: "Cách đề xuất mềm mại một ý tưởng, kế hoạch cho người khác cân nhắc. Trả lời: 「いいね」「それはちょっと…」.",
              examples: [
                { jp: "レンタカーを借りて、麓の観光地を回るのはどう？", vi: "Thuê xe rồi đi vòng quanh các điểm du lịch dưới chân núi thì sao?" },
                { jp: "午前中に湖に行くのはどうですか。", vi: "Buổi sáng đi hồ thì sao ạ?" }
              ]
            },
            {
              pattern: "～に違いない",
              meaning: "Chắc chắn là…",
              explain: "Phán đoán chắc chắn dựa trên căn cứ nào đó. Mang tính văn viết; trong văn nói thường dùng 「きっと～だろう」. Đi sau danh từ, tính từ na (bỏ だ), tính từ i, động từ thể thường.",
              examples: [
                { jp: "新鮮な空気を吸い込めば、身も心もリフレッシュできるに違いない。", vi: "Hít thở không khí trong lành thì chắc chắn cả thân lẫn tâm đều được làm mới." },
                { jp: "あの人は日本人に違いない。", vi: "Người đó chắc chắn là người Nhật." }
              ]
            },
            {
              pattern: "V-るほか（に）",
              meaning: "Ngoài việc… còn…",
              explain: "Nêu thêm việc khác bên cạnh việc đã nói, văn viết. Vế sau thường có 「～も」.",
              examples: [
                { jp: "夏季は、サマーゲレンデでスキーができるほか、マウンテンバイクなども楽しめる。", vi: "Mùa hè, ngoài trượt tuyết ở bãi trượt mùa hè, còn có thể chơi xe đạp địa hình." },
                { jp: "この店は食事のほか、お土産も買える。", vi: "Quán này ngoài ăn uống còn mua được quà lưu niệm." }
              ]
            },
            {
              pattern: "～ことに",
              meaning: "Thật … là… (cảm xúc của người nói)",
              explain: "「意外なことに」「残念なことに」「うれしいことに」: đặt đầu câu để nêu cảm xúc, đánh giá của người viết về sự việc sắp nói. Chủ yếu văn viết.",
              examples: [
                { jp: "最も大きくなるのは、意外なことに、冬ではなく春の終わりから夏にかけてである。", vi: "Thật bất ngờ, thời điểm (cột băng) lớn nhất không phải mùa đông mà là từ cuối xuân đến hè." },
                { jp: "残念なことに、その日は雨だった。", vi: "Đáng tiếc là hôm đó trời mưa." }
              ]
            },
            {
              pattern: "～ため（に）",
              meaning: "Vì… (nguyên nhân) — văn viết",
              explain: "「普通形 + ため」 nêu nguyên nhân khách quan, trang trọng hơn 「から」「ので」. Phân biệt với 「V-るために」 (mục đích).",
              examples: [
                { jp: "洞窟内は一年中0～3度に保たれているため、冷蔵庫代わりに使われていた時代もある。", vi: "Vì trong hang quanh năm giữ ở 0 đến 3 độ nên từng có thời được dùng thay tủ lạnh." },
                { jp: "強風のため、登山道は閉鎖された。", vi: "Vì gió mạnh, đường leo núi bị đóng." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "ご来光はやっぱり見たいしね", vi: "Vẫn muốn ngắm mặt trời mọc trên đỉnh mà" },
            lines: [
              { s: "リサ", jp: "来月の富士山、どうやって登る？1日で登れないこともないみたいだけど。", vi: "Phú Sĩ tháng sau, mình leo kiểu gì? Hình như một ngày cũng không phải là không leo được." },
              { s: "たけし", jp: "うーん、1日で登るのはちょっと大変じゃない？山小屋に泊まって、ご来光はやっぱり見たいしね。", vi: "Ừm, leo trong một ngày hơi vất vả nhỉ? Ngủ ở nhà nghỉ trên núi, vẫn muốn ngắm mặt trời mọc mà." },
              { s: "リサ", jp: "そうだね。富士山に登ったら、日本最高点まで行かないわけにはいかないよね？", vi: "Đúng rồi. Đã leo Phú Sĩ thì không thể không lên đến điểm cao nhất nước Nhật nhỉ?" },
              { s: "たけし", jp: "もちろん。山頂まで行くしかないよ。ただ、高山病にならないように、ゆっくり登ろう。", vi: "Tất nhiên. Chỉ có cách lên tới đỉnh thôi. Nhưng để không bị say độ cao, mình leo chậm nhé." },
              { s: "リサ", jp: "賛成。それで、下りてきた次の日はどうする？", vi: "Tán thành. Thế hôm sau xuống núi làm gì?" },
              { s: "たけし", jp: "レンタカーを借りて、麓の観光地を回るのはどう？富士五湖とか。", vi: "Thuê xe rồi đi vòng các điểm du lịch dưới chân núi thì sao? Ngũ hồ Phú Sĩ chẳng hạn." },
              { s: "リサ", jp: "いいね。わたし、洞窟も見てみたい。", vi: "Hay đấy. Mình cũng muốn xem hang động." },
              { s: "たけし", jp: "じゃあ、午前中に湖、午後に洞窟に行くっていうのはどう？", vi: "Vậy sáng đi hồ, chiều đi hang thì sao?" },
              { s: "リサ", jp: "うん、それで決まり。装備はわたしが調べておくね。", vi: "Ừ, quyết vậy. Trang bị để mình tìm hiểu." },
              { s: "たけし", jp: "助かる。じゃあ、山小屋の予約はぼくがしておくよ。", vi: "Cảm ơn nhé. Vậy nhà nghỉ trên núi để mình đặt." }
            ]
          },
          reading: {
            title: { jp: "四季折々に楽しめる富士五湖", vi: "Ngũ hồ Phú Sĩ, bốn mùa đều thú vị" },
            jp: "富士山の北側に並ぶ五つの湖、富士五湖。富士山を背景にした美しい景色は、季節によってまったく違う顔を見せてくれる。\n春には湖のまわりに花畑が広がり、ピンクや黄色の花と富士山を同時に楽しむことができる。新鮮な空気を吸い込めば、身も心もリフレッシュできるに違いない。\n夏は避暑地として人気で、サマーゲレンデでスキーやスノーボードができるほか、カヌーやマウンテンバイクなどのアウトドアアクティビティも楽しめる。\n秋は紅葉の季節。湖に映る赤や黄色の山と富士山は、一年で最も人気の高い景色だ。\n冬は雪をかぶった富士山がいちばんきれいに見える時期で、写真を撮るために世界中から観光客が訪れる。\nまた、湖の近くには富士山の噴火でできた洞窟がいくつもある。洞窟の中には氷柱が見られるところもあり、最も大きくなるのは、意外なことに、冬ではなく春の終わりから夏にかけてである。\n洞窟内は一年中0～3度に保たれているため、冷蔵庫代わりに使われていた時代もある。\nどの季節に訪れても楽しめる富士五湖。ぜひ一度、足を運んでみてほしい。",
            vi: "Ngũ hồ Phú Sĩ là năm hồ nằm cạnh nhau ở phía bắc núi Phú Sĩ. Cảnh đẹp lấy Phú Sĩ làm nền cho ta thấy những gương mặt hoàn toàn khác nhau theo mùa.\nMùa xuân, cánh đồng hoa trải rộng quanh hồ, có thể cùng lúc ngắm hoa hồng, hoa vàng và núi Phú Sĩ. Hít thở không khí trong lành thì chắc chắn cả thân lẫn tâm đều được làm mới.\nMùa hè, nơi đây được ưa chuộng làm điểm nghỉ mát. Ngoài trượt tuyết, trượt ván ở bãi trượt mùa hè, còn có thể chơi ca nô, xe đạp địa hình và các hoạt động ngoài trời khác.\nMùa thu là mùa lá đỏ. Núi đỏ vàng in bóng xuống hồ cùng Phú Sĩ là cảnh được yêu thích nhất trong năm.\nMùa đông là lúc Phú Sĩ phủ tuyết trông đẹp nhất, du khách khắp thế giới đến để chụp ảnh.\nGần hồ còn có nhiều hang động hình thành từ núi lửa Phú Sĩ phun. Có hang nhìn thấy cột băng, và thật bất ngờ, băng lớn nhất không phải mùa đông mà từ cuối xuân đến hè.\nVì trong hang quanh năm giữ ở 0 đến 3 độ nên từng có thời được dùng thay tủ lạnh.\nNgũ hồ Phú Sĩ, đến mùa nào cũng thú vị. Hãy thử ghé một lần."
          },
          kanji: [
            { k: "吸", on: "キュウ", kun: "す-う", vi: "hút, hít", ex: "吸い込む（すいこむ）: hít vào" },
            { k: "込", on: "—", kun: "こ-む", vi: "vào, dồn", ex: "吸い込む: hít vào" },
            { k: "紅", on: "コウ", kun: "べに", vi: "đỏ thắm", ex: "紅葉（こうよう）: lá đỏ" },
            { k: "葉", on: "ヨウ", kun: "は", vi: "lá", ex: "葉（は）: lá cây" },
            { k: "可", on: "カ", kun: "—", vi: "khả", ex: "可能（かのう）: có thể" },
            { k: "能", on: "ノウ", kun: "—", vi: "năng lực", ex: "能力（のうりょく）: năng lực" },
            { k: "畑", on: "—", kun: "はたけ", vi: "ruộng cạn", ex: "花畑（はなばたけ）: đồng hoa" },
            { k: "背", on: "ハイ", kun: "せ", vi: "lưng, nền", ex: "背景（はいけい）: bối cảnh" },
            { k: "景", on: "ケイ", kun: "—", vi: "cảnh", ex: "景色（けしき）: phong cảnh" },
            { k: "熱", on: "ネツ", kun: "あつ-い", vi: "nhiệt", ex: "熱帯（ねったい）: nhiệt đới" },
            { k: "植", on: "ショク", kun: "う-える", vi: "trồng", ex: "植物（しょくぶつ）: thực vật" },
            { k: "避", on: "ヒ", kun: "さ-ける", vi: "tránh", ex: "避暑（ひしょ）: tránh nóng" },
            { k: "氷", on: "ヒョウ", kun: "こおり", vi: "băng", ex: "氷柱（つらら）: cột băng" },
            { k: "蔵", on: "ゾウ", kun: "くら", vi: "kho, cất", ex: "冷蔵庫（れいぞうこ）: tủ lạnh" }
          ],
          quiz: [
            { q: "「1日で登れないこともない」 nghĩa là gì?", options: ["Chắc chắn không leo được trong một ngày", "Không phải là không leo được trong một ngày", "Nhất định phải leo trong một ngày", "Chỉ leo được trong một ngày"], answer: 1, explain: "V-ないこともない = không phải là không (có thể, nhưng miễn cưỡng)." },
            { q: "Điền: 部長に誘われたから、行かない＿＿。", options: ["しかない", "こともない", "わけにはいかない", "に違いない"], answer: 2, explain: "V-ないわけにはいかない = không thể không (vì lý do xã hội)." },
            { q: "「ご来光」 là gì?", options: ["Đèn trên đỉnh núi", "Mặt trời mọc ngắm từ đỉnh núi", "Cổng vào núi", "Khách du lịch đến"], answer: 1, explain: "ご来光 = mặt trời mọc nhìn từ trên núi cao." },
            { q: "「あの人は日本人＿＿違いない。」", options: ["に", "が", "を", "で"], answer: 0, explain: "N + に違いない: chắc chắn là N." },
            { q: "Chọn câu đúng nghĩa 「Vì gió mạnh, đường leo núi bị đóng」:", options: ["強風のために、登山道を閉鎖した。", "強風のため、登山道は閉鎖された。", "強風のほか、登山道は閉鎖された。", "強風なことに、登山道は閉鎖された。"], answer: 1, explain: "普通形 + ため = vì (nguyên nhân); 閉鎖された = bị đóng." },
            { q: "「意外なことに」 biểu thị gì?", options: ["Lý do", "Cảm xúc bất ngờ của người viết", "Mục đích", "Điều kiện"], answer: 1, explain: "～ことに nêu cảm xúc của người nói về việc sắp nói: thật bất ngờ là…" },
            { q: "Từ nào chỉ 「nơi nghỉ mát tránh nóng」?", options: ["観光地", "避暑地", "花畑", "山小屋"], answer: 1, explain: "避暑地 = nơi tránh nóng, nghỉ mát." },
            { q: "「スキーができるほか、カヌーも楽しめる」: 「ほか」 nghĩa là?", options: ["Thay vì", "Ngoài ra", "Chỉ có", "Nhưng"], answer: 1, explain: "V-るほか = ngoài việc… còn…" }
          ]
        }
      ]
    },

    /* ===================== TOPIC 3 ===================== */
    {
      num: 3,
      title: { jp: "健康的な生活", vi: "Cuộc sống lành mạnh", en: "Healthy living" },
      culture: { title: "ストラテジー・発音：相手の話にコメントしながら聞く／母音の無声化", vi: "Khi nghe bạn kể về cách giữ sức khoẻ, hãy chen vào nhận xét ngắn (「へえ、いいね」「それはちょっと…」) để cuộc trò chuyện tự nhiên. Khi đọc diễn đàn, hãy bỏ qua các bình luận không quan trọng để nắm ý chính. Phát âm: nguyên âm い, う giữa các phụ âm vô thanh bị lược (無声化): 「きく」「すき」「ひと」「つかれ」 nghe gần như không có nguyên âm." },
      lessons: [
        {
          num: 3,
          title: { jp: "健康的な生活", romaji: "Kenkootekina seekatsu", vi: "Cuộc sống lành mạnh" },
          cando: [
            "Nghe nói về các môn vận động giữ sức khoẻ và hiểu đặc điểm, ưu điểm của chúng.",
            "Nêu ý kiến và đưa lời khuyên về cách giữ sức khoẻ.",
            "Giải thích cụ thể một phương pháp giữ sức khoẻ: cách làm, hiệu quả, trải nghiệm bản thân.",
            "Đọc bình luận trên diễn đàn về thực phẩm chức năng và hiểu đại ý ý kiến người viết.",
            "Viết bài giới thiệu cụ thể một phương pháp giữ sức khoẻ lên diễn đàn."
          ],
          parts: [
            { num: 1, title: { jp: "ウォーキングがいいんじゃないですか", vi: "Đi bộ là tốt nhất chăng?" }, cando: "Nghe về môn vận động giữ sức khoẻ, hiểu đặc điểm và điểm tốt." },
            { num: 2, title: { jp: "どんなダイエットしてるの？", vi: "Cậu đang ăn kiêng kiểu gì?" }, cando: "Nêu ý kiến và khuyên bạn về cách giữ sức khoẻ, giảm cân." },
            { num: 3, title: { jp: "病気の原因を消してくれるんです", vi: "Nó xoá đi nguyên nhân gây bệnh" }, cando: "Giải thích cụ thể cách làm, hiệu quả và trải nghiệm về một phương pháp giữ sức khoẻ." },
            { num: 4, title: { jp: "本当に効くのかな？", vi: "Có thực sự hiệu quả không nhỉ?" }, cando: "Đọc bình luận về thực phẩm chức năng trên diễn đàn và hiểu ý kiến người viết." },
            { num: 5, title: { jp: "世界の健康法", vi: "Phương pháp giữ sức khoẻ trên thế giới" }, cando: "Viết bài giới thiệu cụ thể một phương pháp giữ sức khoẻ lên diễn đàn." }
          ],
          vocab: [
            { jp: "健康法", kana: "けんこうほう", romaji: "kenkoohoo", vi: "phương pháp giữ sức khoẻ", type: "n" },
            { jp: "健康食品", kana: "けんこうしょくひん", romaji: "kenkoo-shokuhin", vi: "thực phẩm chức năng", type: "n" },
            { jp: "サプリメント", kana: "サプリメント", romaji: "sapurimento", vi: "thực phẩm bổ sung", type: "n" },
            { jp: "ウォーキング", kana: "ウォーキング", romaji: "wookingu", vi: "đi bộ thể dục", type: "n" },
            { jp: "ダイエット", kana: "ダイエット", romaji: "daietto", vi: "ăn kiêng, giảm cân", type: "n" },
            { jp: "運動", kana: "うんどう", romaji: "undoo", vi: "vận động", type: "n" },
            { jp: "効く", kana: "きく", romaji: "kiku", vi: "có hiệu quả (thuốc)", type: "v" },
            { jp: "効き目", kana: "ききめ", romaji: "kikime", vi: "hiệu quả, công hiệu", type: "n" },
            { jp: "効果", kana: "こうか", romaji: "kooka", vi: "hiệu quả", type: "n" },
            { jp: "疲れ", kana: "つかれ", romaji: "tsukare", vi: "sự mệt mỏi", type: "n" },
            { jp: "研究所", kana: "けんきゅうじょ", romaji: "kenkyuujo", vi: "viện nghiên cứu", type: "n" },
            { jp: "本当", kana: "ほんとう", romaji: "hontoo", vi: "thật, sự thật", type: "n" },
            { jp: "迷う", kana: "まよう", romaji: "mayou", vi: "phân vân, lạc", type: "v" },
            { jp: "治る", kana: "なおる", romaji: "naoru", vi: "khỏi (bệnh)", type: "v" },
            { jp: "頼る", kana: "たよる", romaji: "tayoru", vi: "dựa vào", type: "v" },
            { jp: "成分", kana: "せいぶん", romaji: "seebun", vi: "thành phần", type: "n" },
            { jp: "原因", kana: "げんいん", romaji: "gen'in", vi: "nguyên nhân", type: "n" },
            { jp: "医者", kana: "いしゃ", romaji: "isha", vi: "bác sĩ", type: "n" },
            { jp: "栄養", kana: "えいよう", romaji: "eeyoo", vi: "dinh dưỡng", type: "n" },
            { jp: "バランス", kana: "バランス", romaji: "baransu", vi: "cân bằng", type: "n" },
            { jp: "カロリー", kana: "カロリー", romaji: "karorii", vi: "calo", type: "n" },
            { jp: "減らす", kana: "へらす", romaji: "herasu", vi: "giảm", type: "v" },
            { jp: "体重", kana: "たいじゅう", romaji: "taijuu", vi: "cân nặng", type: "n" },
            { jp: "体を壊す", kana: "からだをこわす", romaji: "karada o kowasu", vi: "làm hỏng sức khoẻ", type: "expr" },
            { jp: "抜く", kana: "ぬく", romaji: "nuku", vi: "bỏ (bữa), rút", type: "v" },
            { jp: "体調", kana: "たいちょう", romaji: "taichoo", vi: "tình trạng sức khoẻ", type: "n" },
            { jp: "掲示板", kana: "けいじばん", romaji: "keejiban", vi: "diễn đàn, bảng tin", type: "n" },
            { jp: "口コミ", kana: "くちこみ", romaji: "kuchikomi", vi: "truyền miệng, review", type: "n" },
            { jp: "マルチ商法", kana: "マルチしょうほう", romaji: "maruchi-shoohoo", vi: "bán hàng đa cấp", type: "n" },
            { jp: "怪しい", kana: "あやしい", romaji: "ayashii", vi: "đáng ngờ", type: "adj-i" },
            { jp: "勧める", kana: "すすめる", romaji: "susumeru", vi: "khuyên, gợi ý", type: "v" },
            { jp: "試す", kana: "ためす", romaji: "tamesu", vi: "thử", type: "v" },
            { jp: "睡眠", kana: "すいみん", romaji: "suimin", vi: "giấc ngủ", type: "n" },
            { jp: "ストレス", kana: "ストレス", romaji: "sutoresu", vi: "căng thẳng", type: "n" },
            { jp: "血圧", kana: "けつあつ", romaji: "ketsuatsu", vi: "huyết áp", type: "n" },
            { jp: "無理をする", kana: "むりをする", romaji: "muri o suru", vi: "cố quá sức", type: "expr" },
            { jp: "ビタミン剤", kana: "ビタミンざい", romaji: "bitamin-zai", vi: "thuốc vitamin", type: "n" },
            { jp: "やせる", kana: "やせる", romaji: "yaseru", vi: "gầy đi", type: "v" },
            { jp: "続ける", kana: "つづける", romaji: "tsuzukeru", vi: "tiếp tục, duy trì", type: "v" }
          ],
          grammar: [
            {
              pattern: "V-るなんて",
              meaning: "Cái việc như… (ngạc nhiên, chê trách)",
              explain: "「なんて」 nêu việc gì đó kèm thái độ ngạc nhiên, coi thường hoặc không tán thành của người nói. Vế sau thường là nhận xét tiêu cực hoặc cảm thán.",
              examples: [
                { jp: "朝ご飯を食べないなんて、ダメ。", vi: "Không ăn sáng ấy à, không được đâu." },
                { jp: "一人で富士山に登るなんて、すごいね。", vi: "Leo Phú Sĩ một mình, giỏi thật đấy." }
              ]
            },
            {
              pattern: "～どころか",
              meaning: "Chứ đừng nói là…, không những không… mà còn…",
              explain: "Phủ định mạnh vế trước và đưa ra thực tế ngược lại hoặc tệ hơn ở vế sau. 「AどころかB」: A thì không, B mới đúng.",
              examples: [
                { jp: "健康になるどころか、体を壊しちゃうよ。", vi: "Khoẻ lên đâu chẳng thấy, còn hỏng cả người ấy chứ." },
                { jp: "やせるどころか、太ってしまった。", vi: "Gầy đâu chẳng thấy, lại béo lên." }
              ]
            },
            {
              pattern: "～（の）は、～ことだ",
              meaning: "Điều (quan trọng) là…",
              explain: "「大切なのは」「一番いいのは」 + 「V-ることだ」: nhấn mạnh nội dung lời khuyên hoặc điều cốt yếu. Vế sau phải kết thúc bằng 「ことだ」.",
              examples: [
                { jp: "大切なのは、栄養のバランスを考えながら、少しずつカロリーを減らすことだよ。", vi: "Điều quan trọng là vừa nghĩ đến cân bằng dinh dưỡng vừa giảm dần calo." },
                { jp: "健康に一番いいのは、よく寝ることだ。", vi: "Điều tốt nhất cho sức khoẻ là ngủ đủ." }
              ]
            },
            {
              pattern: "N なんか（～ない）",
              meaning: "N thì (không cần)… (coi nhẹ)",
              explain: "「なんか」 sau danh từ để nói nhẹ, coi thường hoặc phủ định sự cần thiết của N. Thân mật, thường đi với phủ định.",
              examples: [
                { jp: "ダイエットなんか必要ないんじゃない？", vi: "Ăn kiêng gì chứ, đâu cần đâu?" },
                { jp: "ジムに行く時間なんてないし。", vi: "Thời gian đi gym gì chứ, làm gì có." }
              ]
            },
            {
              pattern: "V-たところ",
              meaning: "Khi làm… thì (phát hiện/kết quả)",
              explain: "Nêu hành động đã làm và kết quả thu được sau đó, văn viết. Vế sau là sự việc ngoài dự kiến hoặc phát hiện mới.",
              examples: [
                { jp: "体調がよくないと友人に話したところ、健康食品をすすめられた。", vi: "Khi kể với bạn là sức khoẻ không tốt, tôi được gợi ý một thực phẩm chức năng." },
                { jp: "成分を調べたところ、普通のビタミン剤と同じだった。", vi: "Khi tra thành phần thì thấy giống vitamin thường." }
              ]
            },
            {
              pattern: "～っぽい",
              meaning: "Có vẻ…, hơi giống…",
              explain: "Gắn vào danh từ, gốc tính từ hoặc động từ để nói có khuynh hướng hoặc cảm giác giống như thế. Thân mật. 「子どもっぽい」「忘れっぽい」「安っぽい」.",
              examples: [
                { jp: "それ、マルチ商法っぽいね。", vi: "Cái đó có vẻ như bán đa cấp nhỉ." },
                { jp: "最近、忘れっぽくなった。", vi: "Dạo này tôi hay quên." }
              ]
            },
            {
              pattern: "～わけじゃない",
              meaning: "Không phải là…",
              explain: "Phủ định một phần, tránh kết luận tuyệt đối: không phải hoàn toàn như thế, nhưng… Thường đi kèm 「けど」 để nói tiếp.",
              examples: [
                { jp: "効き目がないわけじゃないけど、値段が高すぎる。", vi: "Không phải là không hiệu quả, nhưng giá quá đắt." },
                { jp: "嫌いなわけじゃない。ただ、時間がないだけだ。", vi: "Không phải ghét. Chỉ là không có thời gian thôi." }
              ]
            },
            {
              pattern: "V-るくらいなら、～",
              meaning: "Thà… còn hơn… / Nếu phải… thì…",
              explain: "So sánh hai lựa chọn đều không hay, chọn vế sau vì vế trước tệ hơn. Vế sau thường có 「～ほうがいい」「～ほうがましだ」 hoặc mệnh lệnh.",
              examples: [
                { jp: "そんな高いのを飲むくらいなら、その分いいメシを食え。", vi: "Thà uống thứ đắt thế thì dùng tiền đó ăn ngon còn hơn." },
                { jp: "満員電車に乗るくらいなら、歩いたほうがいい。", vi: "Thà đi bộ còn hơn lên tàu chật ních." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "どんなダイエットしてるの？", vi: "Cậu đang ăn kiêng kiểu gì?" },
            lines: [
              { s: "ゆき", jp: "最近、ちょっとやせた？", vi: "Dạo này cậu gầy đi à?" },
              { s: "まり", jp: "うん、ダイエットしてるんだ。朝ご飯を抜いて、夜はサラダだけ。", vi: "Ừ, mình đang ăn kiêng. Bỏ bữa sáng, tối chỉ ăn salad." },
              { s: "ゆき", jp: "えっ、朝ご飯を食べないなんて、ダメだよ。", vi: "Hả, không ăn sáng ấy à, không được đâu." },
              { s: "まり", jp: "でも、カロリーを減らさないとやせないでしょ？", vi: "Nhưng không giảm calo thì làm sao gầy được?" },
              { s: "ゆき", jp: "そんなやり方だと、健康になるどころか、体壊しちゃうよ。", vi: "Làm kiểu đó thì khoẻ đâu chẳng thấy, còn hỏng người đấy." },
              { s: "まり", jp: "じゃあ、どうすればいいの？", vi: "Vậy phải làm sao?" },
              { s: "ゆき", jp: "大切なのは、栄養のバランスを考えながら、少しずつカロリーを減らすことだよ。それに、運動も。", vi: "Quan trọng là vừa cân bằng dinh dưỡng vừa giảm calo từ từ. Với lại phải vận động nữa." },
              { s: "まり", jp: "運動かあ。ジムに行く時間なんてないし…。", vi: "Vận động à. Thời gian đi gym thì làm gì có…" },
              { s: "ゆき", jp: "ウォーキングがいいんじゃない？毎日駅まで歩くだけでも違うよ。", vi: "Đi bộ là được mà? Chỉ cần ngày nào cũng đi bộ ra ga là đã khác rồi." },
              { s: "まり", jp: "そっか。やってみる。", vi: "Ừ nhỉ. Để mình thử." },
              { s: "ゆき", jp: "っていうか、まりはやせてるんだから、ダイエットなんか必要ないんじゃない？", vi: "Mà nói thật, cậu gầy rồi, ăn kiêng làm gì chứ?" },
              { s: "まり", jp: "ありがとう。でも、健康のためにちょっと続けてみるね。", vi: "Cảm ơn. Nhưng vì sức khoẻ mình vẫn thử duy trì một chút." }
            ]
          },
          reading: {
            title: { jp: "本当に効くのかな？", vi: "Có thực sự hiệu quả không nhỉ?" },
            jp: "【質問】なんだか体調がよくないと友人に話したところ、「ゲンキニール」という健康食品をすすめられました。1か月分で2万円です。本当に効くのかな？飲んだことがある人、教えてください。\n【回答1】友だちにすすめられたって書いてあるけど、それ、マルチ商法っぽいね。買う前に、ちゃんと会社のことを調べたほうがいいよ。\n【回答2】私は半年飲みました。ゲンキニールは効き目がないわけじゃないけど、疲れがすぐ取れるというほどではなかったです。値段を考えると、続けるのは迷いますね。\n【回答3】成分を見ると、普通のビタミン剤と変わらないみたいですよ。研究所のデータも本当かどうか分からないし。\n【回答4】そんな高いのを飲むくらいなら、その分いいメシを食え。それと早く寝ろ。それがいちばんの健康法。\n【回答5】体調が悪い原因が分からないなら、サプリに頼る前に医者に行ったほうがいいと思います。病気なら薬で治りますから。",
            vi: "【Câu hỏi】Khi kể với bạn là dạo này sức khoẻ không tốt, tôi được gợi ý thực phẩm chức năng tên 「Genkiniiru」. Một tháng dùng hết 20.000 yên. Có thực sự hiệu quả không nhỉ? Ai từng uống cho tôi biết với.\n【Trả lời 1】Bạn viết là bạn bè giới thiệu, cái đó có vẻ như bán đa cấp đấy. Trước khi mua nên tìm hiểu kỹ về công ty.\n【Trả lời 2】Tôi uống nửa năm. Genkiniiru không phải là không hiệu quả, nhưng không đến mức hết mệt ngay. Nghĩ đến giá thì tôi phân vân có nên tiếp tục không.\n【Trả lời 3】Nhìn thành phần thì hình như không khác vitamin thường. Dữ liệu của viện nghiên cứu cũng không biết thật hay không.\n【Trả lời 4】Thà uống thứ đắt thế thì dùng tiền đó ăn ngon còn hơn. Với lại ngủ sớm đi. Đó mới là cách giữ sức khoẻ tốt nhất.\n【Trả lời 5】Nếu không rõ nguyên nhân sức khoẻ kém thì trước khi dựa vào thực phẩm bổ sung nên đi bác sĩ. Nếu là bệnh thì thuốc sẽ chữa khỏi."
          },
          kanji: [
            { k: "効", on: "コウ", kun: "き-く", vi: "hiệu quả", ex: "効く（きく）: có hiệu quả" },
            { k: "疲", on: "ヒ", kun: "つか-れる", vi: "mệt", ex: "疲れ（つかれ）: mệt mỏi" },
            { k: "研", on: "ケン", kun: "と-ぐ", vi: "nghiên", ex: "研究（けんきゅう）: nghiên cứu" },
            { k: "究", on: "キュウ", kun: "きわ-める", vi: "cứu, tìm tòi", ex: "研究所（けんきゅうじょ）: viện nghiên cứu" },
            { k: "所", on: "ショ", kun: "ところ", vi: "nơi", ex: "研究所: viện nghiên cứu" },
            { k: "迷", on: "メイ", kun: "まよ-う", vi: "mê, lạc", ex: "迷う（まよう）: phân vân" },
            { k: "治", on: "ジ・チ", kun: "なお-る", vi: "chữa, trị", ex: "治る（なおる）: khỏi bệnh" },
            { k: "頼", on: "ライ", kun: "たよ-る", vi: "dựa, nhờ", ex: "頼る（たよる）: dựa vào" },
            { k: "成", on: "セイ", kun: "な-る", vi: "thành", ex: "成分（せいぶん）: thành phần" },
            { k: "因", on: "イン", kun: "—", vi: "nguyên nhân", ex: "原因（げんいん）: nguyên nhân" },
            { k: "医", on: "イ", kun: "—", vi: "y", ex: "医者（いしゃ）: bác sĩ" },
            { k: "者", on: "シャ", kun: "もの", vi: "người", ex: "医者、研究者（けんきゅうしゃ）: nhà nghiên cứu" }
          ],
          quiz: [
            { q: "「健康になるどころか、体を壊す」 nghĩa là?", options: ["Vừa khoẻ vừa hỏng người", "Khoẻ đâu chẳng thấy, còn hỏng người", "Khoẻ rồi mới hỏng người", "Nếu khoẻ thì hỏng người"], answer: 1, explain: "AどころかB = A thì không, ngược lại là B (tệ hơn)." },
            { q: "Điền: 大切なのは、毎日続ける＿＿だ。", options: ["こと", "もの", "ところ", "わけ"], answer: 0, explain: "「～のは、V-ることだ」: điều quan trọng là…" },
            { q: "「効く」 dùng với gì?", options: ["Cơm", "Thuốc", "Xe", "Sách"], answer: 1, explain: "薬が効く = thuốc có hiệu quả." },
            { q: "「それ、マルチ商法っぽいね」: 「っぽい」 nghĩa là?", options: ["Chắc chắn là", "Có vẻ như", "Không phải là", "Hơn cả"], answer: 1, explain: "～っぽい = có vẻ, có khuynh hướng giống." },
            { q: "「効き目がないわけじゃない」 nghĩa là?", options: ["Hoàn toàn không hiệu quả", "Không phải là không hiệu quả", "Rất hiệu quả", "Không biết có hiệu quả không"], answer: 1, explain: "～わけじゃない = không phải là (phủ định một phần)." },
            { q: "「満員電車に乗る＿＿なら、歩いたほうがいい。」", options: ["ところ", "くらい", "ばかり", "なんか"], answer: 1, explain: "V-るくらいなら = thà… còn hơn." },
            { q: "「サプリに頼る」 nghĩa là?", options: ["Bán thực phẩm bổ sung", "Dựa vào thực phẩm bổ sung", "Bỏ thực phẩm bổ sung", "Nghiên cứu thực phẩm bổ sung"], answer: 1, explain: "頼る = dựa vào." },
            { q: "「成分を調べたところ、同じだった」: 「たところ」 biểu thị?", options: ["Vừa mới làm", "Khi làm thì phát hiện ra", "Đang làm", "Sắp làm"], answer: 1, explain: "V-たところ (văn viết) = khi làm… thì (kết quả/phát hiện)." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 4 ===================== */
    {
      num: 4,
      title: { jp: "舞台を見るなら", vi: "Nếu đi xem sân khấu…", en: "If you're going to see a play…" },
      culture: { title: "ストラテジー・発音：相手の話に興味があるかないかを示す／イントネーションの働き", vi: "Khi nghe kể về kịch, hãy tỏ rõ mình quan tâm (「へえ、おもしろそう」) hay không (「ちょっと苦手で…」) để người nói điều chỉnh. Khi trả lời câu hỏi, hãy xác nhận lại (「チケットの買い方ですか？」). Ngữ điệu: cùng một câu 「いいですね」 lên giọng cuối là thật lòng khen, xuống giọng kéo dài 「いいですねえ」 lại mang sắc thái ghen tị hoặc thờ ơ." },
      lessons: [
        {
          num: 4,
          title: { jp: "舞台を見るなら", romaji: "Butai o miru nara", vi: "Nếu đi xem sân khấu…" },
          cando: [
            "Nghe trải nghiệm, nhận xét về kabuki và nghệ thuật sân khấu, hiểu sự khác biệt ý kiến và lý do.",
            "Cung cấp thông tin chi tiết về vở diễn, cách đặt vé, phép lịch sự khi xem và cách thưởng thức.",
            "Giới thiệu khá chi tiết nghệ thuật truyền thống, kịch, show ở nước mình.",
            "Đọc văn bản khá dài về thế giới nghệ thuật biểu diễn và hiểu nội dung.",
            "Viết bài hướng dẫn giải thích nội dung và điểm nổi bật của một sự kiện địa phương."
          ],
          parts: [
            { num: 1, title: { jp: "歌舞伎、いいですねえ", vi: "Kabuki, hay nhỉ" }, cando: "Nghe trải nghiệm xem kabuki, hiểu ý kiến khác nhau và lý do." },
            { num: 2, title: { jp: "楽しめると思いますよ", vi: "Tôi nghĩ bạn sẽ thấy thú vị" }, cando: "Trả lời câu hỏi, cung cấp thông tin chi tiết về vở diễn, đặt vé, phép lịch sự khi xem." },
            { num: 3, title: { jp: "市内の劇場で見ることができます", vi: "Có thể xem ở nhà hát trong thành phố" }, cando: "Giới thiệu khá chi tiết nghệ thuật truyền thống, sân khấu ở nước mình." },
            { num: 4, title: { jp: "とっても厳しい世界なんですよ", vi: "Là một thế giới rất khắc nghiệt" }, cando: "Đọc văn bản khá dài về giới nghệ thuật biểu diễn và hiểu nội dung." },
            { num: 5, title: { jp: "ぜひご参加ください！", vi: "Hãy tham gia nhé!" }, cando: "Viết bài hướng dẫn giới thiệu nội dung, điểm nổi bật của sự kiện địa phương." }
          ],
          vocab: [
            { jp: "舞台", kana: "ぶたい", romaji: "butai", vi: "sân khấu", type: "n" },
            { jp: "歌舞伎", kana: "かぶき", romaji: "kabuki", vi: "kịch kabuki", type: "n" },
            { jp: "芝居", kana: "しばい", romaji: "shibai", vi: "kịch, vở diễn", type: "n" },
            { jp: "演目", kana: "えんもく", romaji: "enmoku", vi: "vở diễn, tiết mục", type: "n" },
            { jp: "劇場", kana: "げきじょう", romaji: "gekijoo", vi: "nhà hát", type: "n" },
            { jp: "劇団", kana: "げきだん", romaji: "gekidan", vi: "đoàn kịch", type: "n" },
            { jp: "観劇", kana: "かんげき", romaji: "kangeki", vi: "việc xem kịch", type: "n" },
            { jp: "観客", kana: "かんきゃく", romaji: "kankyaku", vi: "khán giả", type: "n" },
            { jp: "主役", kana: "しゅやく", romaji: "shuyaku", vi: "vai chính", type: "n" },
            { jp: "役者", kana: "やくしゃ", romaji: "yakusha", vi: "diễn viên (sân khấu)", type: "n" },
            { jp: "応募する", kana: "おうぼする", romaji: "oobo suru", vi: "ứng tuyển, đăng ký dự tuyển", type: "v" },
            { jp: "無理", kana: "むり", romaji: "muri", vi: "vô lý, không thể", type: "adj-na" },
            { jp: "呼ぶ", kana: "よぶ", romaji: "yobu", vi: "gọi, mời", type: "v" },
            { jp: "各～", kana: "かく", romaji: "kaku-", vi: "mỗi, các (各組: mỗi đoàn)", type: "other" },
            { jp: "普通", kana: "ふつう", romaji: "futsuu", vi: "bình thường", type: "adj-na" },
            { jp: "努力する", kana: "どりょくする", romaji: "doryoku suru", vi: "nỗ lực", type: "v" },
            { jp: "合格する", kana: "ごうかくする", romaji: "gookaku suru", vi: "thi đỗ", type: "v" },
            { jp: "専門", kana: "せんもん", romaji: "senmon", vi: "chuyên môn", type: "n" },
            { jp: "本気", kana: "ほんき", romaji: "honki", vi: "nghiêm túc, thật lòng", type: "n" },
            { jp: "稽古", kana: "けいこ", romaji: "keeko", vi: "tập luyện (nghệ thuật)", type: "n" },
            { jp: "予約する", kana: "よやくする", romaji: "yoyaku suru", vi: "đặt trước", type: "v" },
            { jp: "受け取る", kana: "うけとる", romaji: "uketoru", vi: "nhận", type: "v" },
            { jp: "印刷する", kana: "いんさつする", romaji: "insatsu suru", vi: "in", type: "v" },
            { jp: "幕", kana: "まく", romaji: "maku", vi: "màn (kịch)", type: "n" },
            { jp: "一幕見席", kana: "ひとまくみせき", romaji: "hitomakumi-seki", vi: "ghế xem một màn (kabuki)", type: "n" },
            { jp: "上演", kana: "じょうえん", romaji: "jooen", vi: "biểu diễn, công diễn", type: "n" },
            { jp: "マナー", kana: "マナー", romaji: "manaa", vi: "phép lịch sự", type: "n" },
            { jp: "拍手", kana: "はくしゅ", romaji: "hakushu", vi: "vỗ tay", type: "n" },
            { jp: "伝統芸能", kana: "でんとうげいのう", romaji: "dentoo-geenoo", vi: "nghệ thuật truyền thống", type: "n" },
            { jp: "衣装", kana: "いしょう", romaji: "ishoo", vi: "trang phục diễn", type: "n" },
            { jp: "化粧", kana: "けしょう", romaji: "keshoo", vi: "trang điểm", type: "n" },
            { jp: "イヤホンガイド", kana: "イヤホンガイド", romaji: "iyahon-gaido", vi: "tai nghe thuyết minh", type: "n" },
            { jp: "服装", kana: "ふくそう", romaji: "fukusoo", vi: "trang phục (người mặc)", type: "n" },
            { jp: "ラフな格好", kana: "ラフなかっこう", romaji: "rafuna kakkoo", vi: "ăn mặc thoải mái", type: "expr" },
            { jp: "本場", kana: "ほんば", romaji: "honba", vi: "nơi chính gốc", type: "n" },
            { jp: "将来有望", kana: "しょうらいゆうぼう", romaji: "shoorai-yuuboo", vi: "triển vọng trong tương lai", type: "adj-na" },
            { jp: "注目する", kana: "ちゅうもくする", romaji: "chuumoku suru", vi: "chú ý, để mắt", type: "v" },
            { jp: "めざす", kana: "めざす", romaji: "mezasu", vi: "nhắm tới, hướng tới", type: "v" },
            { jp: "間に合う", kana: "まにあう", romaji: "maniau", vi: "kịp", type: "v" }
          ],
          grammar: [
            {
              pattern: "せっかく（～ん）だから",
              meaning: "Đã mất công…, nên…",
              explain: "「せっかく」 nêu một cơ hội hiếm có hoặc công sức đã bỏ ra, vế sau là hành động nên làm để không phí. Dạng 「せっかく～んだから」 dùng trong văn nói để thuyết phục.",
              examples: [
                { jp: "せっかく日本に行くんだから、ぜひ歌舞伎を見てみます。", vi: "Đã mất công đến Nhật nên nhất định tôi sẽ xem kabuki." },
                { jp: "せっかく作ったんだから、食べてよ。", vi: "Mất công nấu rồi, ăn đi mà." }
              ]
            },
            {
              pattern: "V-るにかぎる",
              meaning: "Tốt nhất là…, không gì bằng…",
              explain: "Khẳng định đây là lựa chọn tốt nhất theo quan điểm người nói. Thường dùng cho kinh nghiệm cá nhân.",
              examples: [
                { jp: "こういうのはやっぱり本場で見るにかぎりますよ。", vi: "Thứ như thế này thì xem ở nơi chính gốc là nhất." },
                { jp: "疲れたときは寝るにかぎる。", vi: "Lúc mệt thì ngủ là nhất." }
              ]
            },
            {
              pattern: "～（の）かわりに",
              meaning: "Thay vì…, thay cho…",
              explain: "「N のかわりに」「V-るかわりに」: dùng cái này thay cho cái kia, hoặc bù lại. Hay gặp trong giải thích cách làm thủ tục.",
              examples: [
                { jp: "紙のチケットを受け取るかわりに、画面を印刷して持って行けば、そのまま使えるんです。", vi: "Thay vì nhận vé giấy, chỉ cần in màn hình mang đi là dùng được luôn." },
                { jp: "父のかわりに、私が行きます。", vi: "Tôi đi thay bố." }
              ]
            },
            {
              pattern: "N なんか（例）",
              meaning: "Chẳng hạn như N…",
              explain: "Khác với cách dùng coi nhẹ, 「なんか」 ở đây đưa ra ví dụ tiêu biểu một cách thân mật, tương đương 「など」「たとえば」.",
              examples: [
                { jp: "若い人なんか、けっこうラフな格好の人もいますよ。", vi: "Người trẻ chẳng hạn, khá nhiều người ăn mặc thoải mái." },
                { jp: "週末なんか、どこも混んでいますよ。", vi: "Cuối tuần chẳng hạn, đâu cũng đông." }
              ]
            },
            {
              pattern: "V-るには",
              meaning: "Để mà… thì (cần)…",
              explain: "Nêu mục đích, vế sau là điều kiện, phương pháp cần thiết. Trang trọng hơn 「V-るためには」 một chút, hay gặp trong lời khuyên.",
              examples: [
                { jp: "合格するには、専門のスクールに通わないと、まず無理ですね。", vi: "Để thi đỗ thì không học trường chuyên là gần như không thể." },
                { jp: "歌舞伎を楽しむには、少し歴史を知っておくといい。", vi: "Để thưởng thức kabuki, nên biết chút lịch sử." }
              ]
            },
            {
              pattern: "～うちに",
              meaning: "Trong khi còn…, nhân lúc…",
              explain: "Làm việc gì trong khoảng thời gian trạng thái vế trước còn tồn tại, trước khi nó thay đổi. 「若いうちに」「元気なうちに」「熱いうちに」.",
              examples: [
                { jp: "若いうちに将来有望と注目された人が、長い時間努力してやっとなれるのがトップスターなんです。", vi: "Ngôi sao hàng đầu là người được chú ý là triển vọng từ khi còn trẻ, rồi nỗ lực rất lâu mới thành." },
                { jp: "明るいうちに帰りましょう。", vi: "Về trước khi trời tối nhé." }
              ]
            },
            {
              pattern: "～かどうか",
              meaning: "Có… hay không",
              explain: "Câu hỏi gián tiếp dạng có/không, gắn sau thể thường. Vế sau là 「わからない」「確かめる」「教えてください」…",
              examples: [
                { jp: "あなたがトップスターになれるかどうかなんて、誰にもわかりません。", vi: "Bạn có thành ngôi sao hàng đầu được hay không, chẳng ai biết." },
                { jp: "チケットがまだあるかどうか、電話で聞いてみます。", vi: "Tôi sẽ gọi hỏi xem còn vé hay không." }
              ]
            },
            {
              pattern: "V-て（い）る場合じゃない",
              meaning: "Không phải lúc để…",
              explain: "Nhắc nhở, thúc giục: tình hình gấp, không được phép lãng phí thời gian vào việc đó. Thân mật, mạnh.",
              examples: [
                { jp: "本気でなりたいんだったら、こんなところで質問している場合じゃないと思います。", vi: "Nếu thật sự muốn, thì đây không phải lúc ngồi hỏi ở chỗ này." },
                { jp: "試験は明日だよ。テレビを見てる場合じゃない。", vi: "Mai thi rồi. Không phải lúc xem tivi." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "楽しめると思いますよ", vi: "Tôi nghĩ bạn sẽ thấy thú vị" },
            lines: [
              { s: "ハンス", jp: "来月日本に行くんですが、歌舞伎を見てみたいんです。日本語がわからなくても楽しめますか？", vi: "Tháng sau tôi đi Nhật, muốn thử xem kabuki. Không hiểu tiếng Nhật có thấy hay không?" },
              { s: "山田", jp: "ええ、楽しめると思いますよ。イヤホンガイドを借りれば、英語で説明が聞けますから。", vi: "Có, tôi nghĩ bạn sẽ thấy hay. Thuê tai nghe thuyết minh là nghe được giải thích bằng tiếng Anh." },
              { s: "ハンス", jp: "そうなんですか。チケットはどうやって予約すればいいですか？", vi: "Vậy à. Đặt vé thế nào thì được?" },
              { s: "山田", jp: "インターネットで予約できますよ。紙のチケットを受け取るかわりに、画面を印刷して持って行けば、そのまま使えるんです。", vi: "Đặt trên mạng được. Thay vì nhận vé giấy, in màn hình mang đi là dùng được luôn." },
              { s: "ハンス", jp: "便利ですね。服装は、何か決まりがありますか？", vi: "Tiện nhỉ. Trang phục có quy định gì không?" },
              { s: "山田", jp: "特にないですよ。若い人なんか、けっこうラフな格好の人もいます。", vi: "Không có gì đặc biệt. Người trẻ chẳng hạn, nhiều người ăn mặc khá thoải mái." },
              { s: "ハンス", jp: "見るときのマナーは？", vi: "Còn phép lịch sự khi xem?" },
              { s: "山田", jp: "上演中は写真を撮らないこと、それから携帯の電源を切ることぐらいですね。", vi: "Chỉ là không chụp ảnh trong lúc diễn, và tắt nguồn điện thoại thôi." },
              { s: "ハンス", jp: "一幕だけ見られるチケットもあると聞きましたが。", vi: "Nghe nói có cả vé chỉ xem một màn?" },
              { s: "山田", jp: "ええ、「一幕見席」といって、安くて短いので、初めての人にはおすすめです。", vi: "Đúng, gọi là 「hitomakumi-seki」, rẻ và ngắn nên hợp với người xem lần đầu." },
              { s: "ハンス", jp: "せっかく日本に行くんだから、ぜひ見てみます。", vi: "Đã mất công đến Nhật, nhất định tôi sẽ xem." },
              { s: "山田", jp: "こういうのはやっぱり本場で見るにかぎりますよ。", vi: "Thứ này thì xem ở nơi chính gốc là nhất." }
            ]
          },
          reading: {
            title: { jp: "とっても厳しい世界なんですよ", vi: "Là một thế giới rất khắc nghiệt" },
            jp: "【質問】私は16歳の高校生です。「月組」のミュージカルを見てから、トップスターになりたいと思うようになりました。普通の高校に通っているのですが、今からでも間に合いますか？\n【回答】元劇団員です。はっきり言いますが、とっても厳しい世界なんですよ。\n劇団の学校に合格するには、専門のスクールに通って、バレエとか歌とかやらないと、まず無理ですね。毎年、何千人もの応募があって、合格するのは40人ぐらいです。\n合格しても、それはスタートにすぎません。各組に100人近い生徒がいて、全員が主役をめざしています。\n若いうちに将来有望と注目された人が、長い時間努力してやっとなれるのがトップスターなんです。\nあなたがトップスターになれるかどうかなんて、誰にもわかりません。でも、本気でなりたいんだったら、こんなところで質問している場合じゃないと思います。\n今すぐ、近くのバレエ教室に申し込んでください。舞台の世界は、待っている人を呼んではくれませんから。",
            vi: "【Câu hỏi】Em là học sinh cấp ba 16 tuổi. Từ khi xem vở nhạc kịch của 「Tsukigumi」, em muốn trở thành ngôi sao hàng đầu. Em đang học trường cấp ba bình thường, bây giờ bắt đầu còn kịp không ạ?\n【Trả lời】Tôi từng là thành viên đoàn kịch. Nói thẳng nhé, đó là một thế giới rất khắc nghiệt.\nĐể đỗ vào trường của đoàn kịch, nếu không học trường chuyên, tập ballet, hát… thì gần như không thể. Mỗi năm có hàng nghìn người ứng tuyển, đỗ chỉ khoảng 40 người.\nĐỗ rồi cũng chỉ là điểm bắt đầu. Mỗi đoàn có gần 100 học viên, ai cũng nhắm vai chính.\nNgôi sao hàng đầu là người được chú ý là triển vọng từ khi còn trẻ, rồi nỗ lực rất lâu mới thành.\nEm có thành ngôi sao hàng đầu được hay không, chẳng ai biết. Nhưng nếu thật sự muốn, thì đây không phải lúc ngồi hỏi ở chỗ này.\nHãy đăng ký ngay lớp ballet gần nhà. Thế giới sân khấu không gọi những người chỉ ngồi chờ."
          },
          kanji: [
            { k: "主", on: "シュ", kun: "ぬし・おも", vi: "chủ, chính", ex: "主役（しゅやく）: vai chính" },
            { k: "役", on: "ヤク", kun: "—", vi: "vai, vai trò", ex: "役者（やくしゃ）: diễn viên" },
            { k: "応", on: "オウ", kun: "—", vi: "ứng, đáp", ex: "応募（おうぼ）: ứng tuyển" },
            { k: "募", on: "ボ", kun: "つの-る", vi: "mộ, tuyển", ex: "募集（ぼしゅう）: tuyển" },
            { k: "舞", on: "ブ", kun: "ま-う", vi: "múa", ex: "舞台（ぶたい）: sân khấu" },
            { k: "台", on: "ダイ・タイ", kun: "—", vi: "đài, bệ", ex: "舞台: sân khấu" },
            { k: "呼", on: "コ", kun: "よ-ぶ", vi: "gọi", ex: "呼ぶ（よぶ）: gọi" },
            { k: "観", on: "カン", kun: "—", vi: "quan, xem", ex: "観客（かんきゃく）: khán giả" },
            { k: "客", on: "キャク", kun: "—", vi: "khách", ex: "観客: khán giả" },
            { k: "各", on: "カク", kun: "おのおの", vi: "mỗi", ex: "各組（かくくみ）: mỗi đoàn" },
            { k: "普", on: "フ", kun: "—", vi: "phổ", ex: "普通（ふつう）: bình thường" },
            { k: "努", on: "ド", kun: "つと-める", vi: "nỗ", ex: "努力（どりょく）: nỗ lực" }
          ],
          quiz: [
            { q: "「せっかく日本に来たんだから」 tiếp theo hợp lý nhất là:", options: ["すぐ帰ります。", "歌舞伎を見てみたいです。", "何もしません。", "日本は遠いです。"], answer: 1, explain: "せっかく～んだから: đã mất công… nên hãy tận dụng." },
            { q: "「疲れたときは寝る＿＿かぎる。」", options: ["が", "に", "を", "で"], answer: 1, explain: "V-るにかぎる = tốt nhất là…" },
            { q: "「紙のチケットを受け取るかわりに、画面を印刷する」 nghĩa là?", options: ["Nhận vé giấy rồi in màn hình", "Thay vì nhận vé giấy thì in màn hình", "Không in gì cả", "In vé giấy"], answer: 1, explain: "V-るかわりに = thay vì…" },
            { q: "「若いうちに」 nghĩa là?", options: ["Sau khi già", "Khi còn trẻ", "Ở nhà người trẻ", "Vì trẻ"], answer: 1, explain: "～うちに = trong khi còn…" },
            { q: "「合格するには、専門のスクールに通わないと無理だ」: 「には」 biểu thị?", options: ["Địa điểm", "Mục đích (để mà…)", "Thời gian", "Đối tượng"], answer: 1, explain: "V-るには = để mà… thì cần…" },
            { q: "「テレビを見てる場合じゃない」 nghĩa là?", options: ["Không có tivi để xem", "Không phải lúc xem tivi", "Đang xem tivi", "Tivi không có chương trình"], answer: 1, explain: "V-ている場合じゃない = không phải lúc để…" },
            { q: "「観客」 là gì?", options: ["Diễn viên", "Khán giả", "Nhà hát", "Vở diễn"], answer: 1, explain: "観客 = khán giả." },
            { q: "Điền: チケットがまだある＿＿、電話で聞いてみます。", options: ["かどうか", "かわりに", "うちに", "には"], answer: 0, explain: "～かどうか = có… hay không." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 5 ===================== */
    {
      num: 5,
      title: { jp: "身近なニュース", vi: "Tin tức quanh ta", en: "Local news" },
      culture: { title: "ストラテジー・発音：質問を考えながら聞く／文のフォーカスとイントネーションのヤマ（2）", vi: "Khi nghe tin tức, hãy vừa nghe vừa nghĩ câu hỏi (ai, ở đâu, nguyên nhân?) để nắm điểm chính. Khi không chắc từ nào, cứ nói thử với ngữ điệu hỏi (「ぜんしょう…ですか？」) để người nghe sửa giúp. Khi đọc báo, hãy đoán nội dung từ tiêu đề. Ngữ điệu: phần thông tin mới trong câu (フォーカス) được đọc cao hơn, các phần sau đó hạ thấp dần." },
      lessons: [
        {
          num: 5,
          title: { jp: "身近なニュース", romaji: "Mijikana nyuusu", vi: "Tin tức quanh ta" },
          cando: [
            "Nghe bản tin ngắn về chủ đề quen thuộc và hiểu điểm chính.",
            "Giải thích khá chi tiết tình huống, nguyên nhân của sự việc biết qua tin tức hoặc tai nạn chứng kiến, và trả lời câu hỏi.",
            "Kể khá chi tiết nội dung và bối cảnh một tin tức ở nước mình hoặc địa phương.",
            "Đọc bài báo và hiểu điểm chính, bối cảnh sự việc.",
            "Giới thiệu kèm bình luận một tin tức mình quan tâm lên mạng xã hội."
          ],
          parts: [
            { num: 1, title: { jp: "逮捕されました", vi: "Đã bị bắt" }, cando: "Nghe bản tin ngắn về chủ đề quen thuộc, hiểu điểm chính." },
            { num: 2, title: { jp: "火事だそうですよ", vi: "Nghe nói là cháy đấy" }, cando: "Giải thích tình huống, nguyên nhân vụ việc biết qua tin tức và trả lời câu hỏi." },
            { num: 3, title: { jp: "市のホームページで見たんですけど…", vi: "Tôi xem trên trang web thành phố…" }, cando: "Kể khá chi tiết nội dung và bối cảnh tin tức ở nước mình." },
            { num: 4, title: { jp: "外国人観光客向けアプリが話題に", vi: "Ứng dụng cho du khách nước ngoài gây chú ý" }, cando: "Đọc bài báo, hiểu điểm chính và bối cảnh sự việc." },
            { num: 5, title: { jp: "ニュースをシェア", vi: "Chia sẻ tin tức" }, cando: "Giới thiệu tin tức mình quan tâm kèm bình luận lên mạng xã hội." }
          ],
          vocab: [
            { jp: "逮捕する", kana: "たいほする", romaji: "taiho suru", vi: "bắt giữ", type: "v" },
            { jp: "事件", kana: "じけん", romaji: "jiken", vi: "vụ việc, vụ án", type: "n" },
            { jp: "事故", kana: "じこ", romaji: "jiko", vi: "tai nạn", type: "n" },
            { jp: "火事", kana: "かじ", romaji: "kaji", vi: "hoả hoạn", type: "n" },
            { jp: "消防車", kana: "しょうぼうしゃ", romaji: "shooboosha", vi: "xe cứu hoả", type: "n" },
            { jp: "警察", kana: "けいさつ", romaji: "keesatsu", vi: "cảnh sát", type: "n" },
            { jp: "犯人", kana: "はんにん", romaji: "hannin", vi: "thủ phạm", type: "n" },
            { jp: "被害", kana: "ひがい", romaji: "higai", vi: "thiệt hại", type: "n" },
            { jp: "けが人", kana: "けがにん", romaji: "keganin", vi: "người bị thương", type: "n" },
            { jp: "全焼する", kana: "ぜんしょうする", romaji: "zenshoo suru", vi: "cháy rụi hoàn toàn", type: "v" },
            { jp: "煙", kana: "けむり", romaji: "kemuri", vi: "khói", type: "n" },
            { jp: "工場", kana: "こうじょう", romaji: "koojoo", vi: "nhà máy", type: "n" },
            { jp: "状況", kana: "じょうきょう", romaji: "jookyoo", vi: "tình hình", type: "n" },
            { jp: "目撃する", kana: "もくげきする", romaji: "mokugeki suru", vi: "chứng kiến", type: "v" },
            { jp: "通行止め", kana: "つうこうどめ", romaji: "tsuukoo-dome", vi: "cấm đường", type: "n" },
            { jp: "工事", kana: "こうじ", romaji: "kooji", vi: "công trình, thi công", type: "n" },
            { jp: "解消する", kana: "かいしょうする", romaji: "kaishoo suru", vi: "giải toả, chấm dứt", type: "v" },
            { jp: "見込み", kana: "みこみ", romaji: "mikomi", vi: "dự kiến, triển vọng", type: "n" },
            { jp: "市役所", kana: "しやくしょ", romaji: "shiyakusho", vi: "uỷ ban thành phố", type: "n" },
            { jp: "観光客", kana: "かんこうきゃく", romaji: "kankoo-kyaku", vi: "du khách", type: "n" },
            { jp: "～向け", kana: "むけ", romaji: "-muke", vi: "dành cho…", type: "other" },
            { jp: "話題", kana: "わだい", romaji: "wadai", vi: "đề tài, chủ đề nóng", type: "n" },
            { jp: "配信する", kana: "はいしんする", romaji: "haishin suru", vi: "phát hành, phân phối (nội dung số)", type: "v" },
            { jp: "穴場", kana: "あなば", romaji: "anaba", vi: "địa điểm ít người biết", type: "n" },
            { jp: "数", kana: "かず", romaji: "kazu", vi: "số lượng", type: "n" },
            { jp: "増加する", kana: "ぞうかする", romaji: "zooka suru", vi: "tăng lên", type: "v" },
            { jp: "対応する", kana: "たいおうする", romaji: "taioo suru", vi: "hỗ trợ, tương thích, ứng phó", type: "v" },
            { jp: "分析する", kana: "ぶんせきする", romaji: "bunseki suru", vi: "phân tích", type: "v" },
            { jp: "一般", kana: "いっぱん", romaji: "ippan", vi: "thông thường, phổ thông", type: "n" },
            { jp: "種類", kana: "しゅるい", romaji: "shurui", vi: "loại", type: "n" },
            { jp: "届く", kana: "とどく", romaji: "todoku", vi: "đến nơi, được gửi tới", type: "v" },
            { jp: "～区", kana: "く", romaji: "-ku", vi: "quận", type: "counter" },
            { jp: "拡大する", kana: "かくだいする", romaji: "kakudai suru", vi: "mở rộng", type: "v" },
            { jp: "記事", kana: "きじ", romaji: "kiji", vi: "bài báo", type: "n" },
            { jp: "見出し", kana: "みだし", romaji: "midashi", vi: "tiêu đề báo", type: "n" },
            { jp: "要点", kana: "ようてん", romaji: "yooten", vi: "điểm chính", type: "n" },
            { jp: "担当者", kana: "たんとうしゃ", romaji: "tantoosha", vi: "người phụ trách", type: "n" },
            { jp: "定番", kana: "ていばん", romaji: "teeban", vi: "thứ kinh điển, quen thuộc", type: "n" },
            { jp: "遠回り", kana: "とおまわり", romaji: "toomawari", vi: "đi đường vòng", type: "n" },
            { jp: "焦げる", kana: "こげる", romaji: "kogeru", vi: "cháy xém", type: "v" }
          ],
          grammar: [
            {
              pattern: "～せいで",
              meaning: "Tại vì… (kết quả xấu)",
              explain: "Nêu nguyên nhân dẫn đến kết quả không mong muốn, hàm ý đổ lỗi. Đi sau danh từ + の, tính từ na + な, thể thường. Trái nghĩa với 「おかげで」 (nhờ vào).",
              examples: [
                { jp: "風が強かったせいで、火が大きくなった。", vi: "Tại gió mạnh nên lửa bùng to." },
                { jp: "事故のせいで、電車が1時間止まった。", vi: "Tại tai nạn, tàu dừng một tiếng." }
              ]
            },
            {
              pattern: "N によると",
              meaning: "Theo N (nguồn tin)",
              explain: "Nêu nguồn thông tin, vế sau thường kết thúc bằng 「～そうだ」「～ということだ」「～らしい」.",
              examples: [
                { jp: "ニュースによると、けが人も10人以上出たそうですよ。", vi: "Theo tin tức, có hơn 10 người bị thương." },
                { jp: "天気予報によると、明日は雪だということです。", vi: "Theo dự báo thời tiết, mai có tuyết." }
              ]
            },
            {
              pattern: "V-る見込みだ",
              meaning: "Dự kiến sẽ…",
              explain: "Nêu dự đoán có căn cứ về tương lai, phong cách tin tức, báo cáo. Dạng bị động hay gặp: 「解消される見込み」.",
              examples: [
                { jp: "通行止めは3週間ぐらいで解消される見込みだ。", vi: "Dự kiến lệnh cấm đường được dỡ bỏ sau khoảng 3 tuần." },
                { jp: "来年、利用者は10万人を超える見込みです。", vi: "Dự kiến năm sau số người dùng vượt 100.000." }
              ]
            },
            {
              pattern: "N に関する N",
              meaning: "N liên quan đến N",
              explain: "Cách nói trang trọng của 「N についての N」. Dạng vị ngữ: 「N に関して」.",
              examples: [
                { jp: "日本に関するコラムなどを配信している。", vi: "Phát hành các chuyên mục liên quan đến Nhật Bản." },
                { jp: "観光に関する情報はここで見られます。", vi: "Thông tin liên quan du lịch xem được ở đây." }
              ]
            },
            {
              pattern: "N といえば、～",
              meaning: "Nói đến N thì…",
              explain: "Nêu chủ đề để nói về điều tiêu biểu, liên tưởng đầu tiên khi nhắc tới N.",
              examples: [
                { jp: "外国人の日本旅行といえば、有名観光地や日本料理が定番だった。", vi: "Nói đến du lịch Nhật của người nước ngoài thì điểm nổi tiếng, ẩm thực Nhật là lựa chọn quen thuộc." },
                { jp: "京都といえば、お寺ですね。", vi: "Nói đến Kyoto là nói đến chùa chiền." }
              ]
            },
            {
              pattern: "N に対して",
              meaning: "Đối với N",
              explain: "Nêu đối tượng mà hành động, thái độ hướng tới. Trang trọng. Dạng định ngữ: 「N に対する N」.",
              examples: [
                { jp: "外国人観光客に対して、新たな日本の魅力を伝えていきたい。", vi: "Muốn truyền tải sức hấp dẫn mới của Nhật Bản đến du khách nước ngoài." },
                { jp: "質問に対して、丁寧に答えた。", vi: "Trả lời câu hỏi một cách lịch sự." }
              ]
            },
            {
              pattern: "N はもちろん、N も",
              meaning: "N thì đương nhiên, cả N cũng…",
              explain: "Nhấn mạnh: không chỉ N1 là hiển nhiên, mà N2 (ít được mong đợi hơn) cũng vậy.",
              examples: [
                { jp: "有名観光地の情報はもちろん、穴場スポットの情報も配信される。", vi: "Thông tin điểm nổi tiếng thì đương nhiên, cả những điểm ít người biết cũng được cung cấp." },
                { jp: "この店は味はもちろん、サービスもいい。", vi: "Quán này đồ ăn ngon là đương nhiên, dịch vụ cũng tốt." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "火事だそうですよ", vi: "Nghe nói là cháy đấy" },
            lines: [
              { s: "佐藤", jp: "昨日の夜、駅の近くで何かあったみたいですね。消防車の音がすごかったですけど。", vi: "Tối qua hình như gần ga có chuyện gì. Tiếng xe cứu hoả ầm ĩ lắm." },
              { s: "田中", jp: "ああ、火事だそうですよ。川のそばの工場が燃えたって。", vi: "À, nghe nói cháy đấy. Nhà máy cạnh sông bị cháy." },
              { s: "佐藤", jp: "えっ、あの大きい工場ですか？", vi: "Hả, cái nhà máy to đó à?" },
              { s: "田中", jp: "ええ。風が強かったせいで、火が大きくなって、煙が遠くまで広がったらしいです。", vi: "Ừ. Tại gió mạnh nên lửa bùng to, khói lan đi rất xa." },
              { s: "佐藤", jp: "原因は何だったんでしょう。", vi: "Nguyên nhân là gì nhỉ?" },
              { s: "田中", jp: "ニュースによると、工場の機械から火が出たということでした。けが人も10人以上出たそうですよ。", vi: "Theo tin tức thì lửa phát ra từ máy móc trong nhà máy. Nghe nói hơn 10 người bị thương." },
              { s: "佐藤", jp: "それは大変ですね。周りの家は大丈夫だったんですか？", vi: "Nghiêm trọng thật. Nhà xung quanh có sao không?" },
              { s: "田中", jp: "近くの家は数軒、壁が焦げたぐらいで、幸い燃えなかったそうです。", vi: "Vài nhà gần đó chỉ xém tường, may là không cháy." },
              { s: "佐藤", jp: "今朝、川沿いの道が通れなかったのはそのせいですか。", vi: "Sáng nay đường ven sông không đi được là vì thế à?" },
              { s: "田中", jp: "そうなんです。通行止めは3週間ぐらいで解消される見込みだって言ってました。", vi: "Đúng rồi. Người ta nói dự kiến khoảng 3 tuần mới bỏ cấm đường." },
              { s: "佐藤", jp: "3週間か。しばらく遠回りですね。", vi: "3 tuần à. Phải đi vòng một thời gian rồi." }
            ]
          },
          reading: {
            title: { jp: "外国人観光客向けアプリが話題に", vi: "Ứng dụng cho du khách nước ngoài gây chú ý" },
            jp: "外国人観光客向けアプリが話題に\n市内の観光案内所が今年4月に配信を始めた外国人観光客向けのアプリ「まるごとガイド」が、話題を集めている。\nこのアプリは、英語、中国語、韓国語、ベトナム語の4種類の言語に対応し、観光スポットの情報や、日本に関するコラムなどを配信している。\n外国人の日本旅行といえば、有名観光地、伝統文化、日本料理やショッピングなどが定番だった。しかしこのアプリでは、有名観光地の情報はもちろん、地元の人しか知らない穴場スポットの情報も配信される。\n利用者の数は半年で5万人を超え、現在も増加している。観光案内所がアプリの利用データを分析したところ、特に人気があるのは、市内の小さな食堂や、一般の家庭で料理を習える体験ツアーだったという。\n観光案内所の担当者は「外国人観光客に対して、新たな日本の魅力を伝えていきたい。今後は対応する言語を増やし、サービスを市の全区に拡大したい」と話している。\nアプリは、スマートフォンの画面に地図と一緒に情報が届く仕組みになっており、ダウンロードは無料。",
            vi: "Ứng dụng cho du khách nước ngoài gây chú ý\nỨng dụng 「Marugoto Guide」 dành cho du khách nước ngoài, do trung tâm hướng dẫn du lịch thành phố phát hành từ tháng 4 năm nay, đang thu hút sự chú ý.\nỨng dụng hỗ trợ 4 ngôn ngữ: Anh, Trung, Hàn, Việt, cung cấp thông tin điểm tham quan và các chuyên mục liên quan đến Nhật Bản.\nNói đến du lịch Nhật của người nước ngoài thì điểm nổi tiếng, văn hoá truyền thống, ẩm thực và mua sắm là lựa chọn quen thuộc. Nhưng ở ứng dụng này, thông tin điểm nổi tiếng thì đương nhiên, cả những địa điểm ít người biết chỉ dân địa phương mới rõ cũng được cung cấp.\nSố người dùng vượt 50.000 sau nửa năm và hiện vẫn tăng. Khi trung tâm phân tích dữ liệu sử dụng, được biết thứ được ưa thích nhất là các quán ăn nhỏ trong thành phố và tour trải nghiệm học nấu ăn tại gia đình bình thường.\nNgười phụ trách trung tâm cho biết: 「Chúng tôi muốn truyền tải sức hấp dẫn mới của Nhật đến du khách nước ngoài. Sắp tới sẽ tăng số ngôn ngữ hỗ trợ và mở rộng dịch vụ ra toàn bộ các quận.」\nỨng dụng gửi thông tin kèm bản đồ tới màn hình điện thoại, tải về miễn phí."
          },
          kanji: [
            { k: "穴", on: "ケツ", kun: "あな", vi: "lỗ, hang", ex: "穴場（あなば）: điểm ít người biết" },
            { k: "数", on: "スウ", kun: "かず・かぞ-える", vi: "số", ex: "数（かず）: số lượng" },
            { k: "増", on: "ゾウ", kun: "ふ-える", vi: "tăng", ex: "増加（ぞうか）: tăng" },
            { k: "加", on: "カ", kun: "くわ-える", vi: "thêm", ex: "参加（さんか）: tham gia" },
            { k: "対", on: "タイ", kun: "—", vi: "đối", ex: "対応（たいおう）: ứng phó, hỗ trợ" },
            { k: "応", on: "オウ", kun: "—", vi: "ứng", ex: "対応: hỗ trợ" },
            { k: "析", on: "セキ", kun: "—", vi: "phân tích", ex: "分析（ぶんせき）: phân tích" },
            { k: "般", on: "ハン", kun: "—", vi: "ban, loại", ex: "一般（いっぱん）: thông thường" },
            { k: "種", on: "シュ", kun: "たね", vi: "loại, hạt", ex: "種類（しゅるい）: loại" },
            { k: "類", on: "ルイ", kun: "—", vi: "loại", ex: "種類: loại" },
            { k: "届", on: "—", kun: "とど-く", vi: "đến nơi", ex: "届く（とどく）: được gửi tới" },
            { k: "区", on: "ク", kun: "—", vi: "quận", ex: "23区（にじゅうさんく）: 23 quận Tokyo" },
            { k: "拡", on: "カク", kun: "—", vi: "mở rộng", ex: "拡大（かくだい）: mở rộng" }
          ],
          quiz: [
            { q: "「風が強かったせいで、火が大きくなった」: 「せいで」 biểu thị?", options: ["Nguyên nhân (kết quả tốt)", "Nguyên nhân (kết quả xấu)", "Mục đích", "Điều kiện"], answer: 1, explain: "～せいで = tại vì… (kết quả xấu). Trái với おかげで." },
            { q: "Điền: ニュース＿＿、工場は全焼したそうだ。", options: ["によって", "によると", "に対して", "に関して"], answer: 1, explain: "N によると = theo nguồn N." },
            { q: "「解消される見込みだ」 nghĩa là?", options: ["Đã được giải quyết", "Dự kiến sẽ được giải quyết", "Không thể giải quyết", "Đang giải quyết"], answer: 1, explain: "V-る見込みだ = dự kiến sẽ…" },
            { q: "「穴場」 là gì?", options: ["Nơi có nhiều hố", "Điểm ít người biết nhưng hay", "Bãi đỗ xe", "Nơi nguy hiểm"], answer: 1, explain: "穴場 = địa điểm hay mà ít người biết." },
            { q: "「外国人観光客向けアプリ」: 「向け」 nghĩa là?", options: ["Hướng về phía", "Dành cho", "Chống lại", "Do… làm"], answer: 1, explain: "N向け = dành cho N." },
            { q: "「京都＿＿、お寺ですね。」", options: ["といえば", "に対して", "によると", "はもちろん"], answer: 0, explain: "N といえば = nói đến N thì…" },
            { q: "「味はもちろん、サービスもいい」 nghĩa là?", options: ["Vị ngon nhưng dịch vụ kém", "Vị ngon là đương nhiên, dịch vụ cũng tốt", "Chỉ dịch vụ tốt", "Không ngon cũng không tốt"], answer: 1, explain: "N はもちろん、N も = N1 đương nhiên, cả N2 cũng…" },
            { q: "「日本に関するコラム」 có nghĩa gần nhất với?", options: ["日本についてのコラム", "日本に対するコラム", "日本によるコラム", "日本向けのコラム"], answer: 0, explain: "N に関する N = N についての N." }
          ]
        }
      ]
    }
  ]
});
