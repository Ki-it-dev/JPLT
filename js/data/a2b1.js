/* Marugoto Sơ trung cấp (Pre-Intermediate, A2/B1) — Topic 1-5 */
MARUGOTO.addLevel({
  id: "a2b1",
  order: 4,
  code: "A2/B1",
  name: "Sơ trung cấp",
  nameJp: "初中級",
  nameEn: "Pre-Intermediate",
  color: "#6b4fa0",
  description: "Cầu nối từ A2 lên B1: luyện nghe-nói theo tình huống thực tế (mời, từ chối, kể chuyện, nhờ vả) và đọc hiểu bài viết, email dài hơn; làm quen thể lịch sự và thể thường.",
  topics: [
    /* ===================== TOPIC 1 ===================== */
    {
      num: 1,
      title: { jp: "スポーツの試合", vi: "Trận đấu thể thao", en: "Sports games" },
      culture: {
        title: "友だちを外出にさそってことわられたとき",
        vi: "Khi mời bạn đi chơi mà bị từ chối, người Nhật thường không hỏi dồn lý do mà đáp nhẹ nhàng như 「そうですか、ざんねんですね。じゃあ、また今度。」. Người từ chối cũng thường nói lý do ngắn gọn kèm 「すみません」 và gợi ý dịp khác để giữ quan hệ."
      },
      lessons: [
        {
          num: 1,
          title: { jp: "スポーツの試合", romaji: "Supootsu no shiai", vi: "Trận đấu thể thao" },
          cando: [
            "Mời bạn đi chơi / nhận lời mời. (B1)",
            "Nói lý do và từ chối lời mời. (A2)",
            "Nói lý do và huỷ một cuộc hẹn. (B1)",
            "Cổ vũ đội mình thích trong một trận đấu. (A2)",
            "Kể về trận đấu thể thao mình đã xem. (A2)",
            "Đọc email xin lỗi và email trả lời, hiểu sự việc và cảm xúc người viết. (B1)",
            "Đọc email kể về buổi đi chơi, hiểu sự việc và cảm xúc người viết. (B1)"
          ],
          vocab: [
            { jp: "試合", kana: "しあい", romaji: "shiai", vi: "trận đấu", type: "n" },
            { jp: "サッカー場", kana: "サッカーじょう", romaji: "sakkaajoo", vi: "sân bóng đá", type: "n" },
            { jp: "野球", kana: "やきゅう", romaji: "yakyuu", vi: "bóng chày", type: "n" },
            { jp: "バスケットボール", kana: "バスケットボール", romaji: "basukettobooru", vi: "bóng rổ", type: "n" },
            { jp: "バレーボール", kana: "バレーボール", romaji: "bareebooru", vi: "bóng chuyền", type: "n" },
            { jp: "テニス", kana: "テニス", romaji: "tenisu", vi: "quần vợt", type: "n" },
            { jp: "ラグビー", kana: "ラグビー", romaji: "ragubii", vi: "bóng bầu dục", type: "n" },
            { jp: "チーム", kana: "チーム", romaji: "chiimu", vi: "đội", type: "n" },
            { jp: "選手", kana: "せんしゅ", romaji: "senshu", vi: "cầu thủ, vận động viên", type: "n" },
            { jp: "おうえんする", kana: "おうえんする", romaji: "ooen-suru", vi: "cổ vũ", type: "v" },
            { jp: "勝つ", kana: "かつ", romaji: "katsu", vi: "thắng", type: "v" },
            { jp: "負ける", kana: "まける", romaji: "makeru", vi: "thua", type: "v" },
            { jp: "強い", kana: "つよい", romaji: "tsuyoi", vi: "mạnh", type: "adj-i" },
            { jp: "弱い", kana: "よわい", romaji: "yowai", vi: "yếu", type: "adj-i" },
            { jp: "2対1", kana: "にたいいち", romaji: "ni tai ichi", vi: "2 - 1 (tỉ số)", type: "other" },
            { jp: "点", kana: "てん", romaji: "ten", vi: "điểm", type: "counter" },
            { jp: "ゴール", kana: "ゴール", romaji: "gooru", vi: "bàn thắng, khung thành", type: "n" },
            { jp: "プレー", kana: "プレー", romaji: "puree", vi: "pha bóng, lối chơi", type: "n" },
            { jp: "すばらしい", kana: "すばらしい", romaji: "subarashii", vi: "tuyệt vời", type: "adj-i" },
            { jp: "かんどうする", kana: "かんどうする", romaji: "kandoo-suru", vi: "xúc động", type: "v" },
            { jp: "日曜日", kana: "にちようび", romaji: "nichiyoobi", vi: "chủ nhật", type: "n" },
            { jp: "チケット", kana: "チケット", romaji: "chiketto", vi: "vé", type: "n" },
            { jp: "さそう", kana: "さそう", romaji: "sasou", vi: "mời, rủ", type: "v" },
            { jp: "ことわる", kana: "ことわる", romaji: "kotowaru", vi: "từ chối", type: "v" },
            { jp: "キャンセルする", kana: "キャンセルする", romaji: "kyanseru-suru", vi: "huỷ", type: "v" },
            { jp: "やくそく", kana: "やくそく", romaji: "yakusoku", vi: "lời hẹn, cuộc hẹn", type: "n" },
            { jp: "むかえに行く", kana: "むかえにいく", romaji: "mukae ni iku", vi: "đi đón", type: "expr" },
            { jp: "知りあい", kana: "しりあい", romaji: "shiriai", vi: "người quen", type: "n" },
            { jp: "じつは", kana: "じつは", romaji: "jitsu wa", vi: "thật ra thì", type: "adv" },
            { jp: "ざんねん", kana: "ざんねん", romaji: "zannen", vi: "tiếc", type: "adj-na" },
            { jp: "がんばれ", kana: "がんばれ", romaji: "ganbare", vi: "Cố lên!", type: "expr" },
            { jp: "負けるな", kana: "まけるな", romaji: "makeru na", vi: "Đừng thua!", type: "expr" },
            { jp: "おわび", kana: "おわび", romaji: "owabi", vi: "lời xin lỗi", type: "n" },
            { jp: "報告", kana: "ほうこく", romaji: "hookoku", vi: "báo cáo, kể lại", type: "n" }
          ],
          grammar: [
            {
              pattern: "V-なければなりません / V-なきゃいけません",
              meaning: "Phải làm V",
              explain: "Diễn tả nghĩa vụ, việc bắt buộc phải làm. Cách chia: thể ない bỏ い + ければなりません. 「なきゃいけません」 là dạng nói ngắn, thân mật hơn, hay dùng trong hội thoại. Thường dùng khi giải thích lý do không đi được.",
              examples: [
                { jp: "土曜日に父の知りあいをむかえに行かなければなりません。", vi: "Thứ bảy tôi phải đi đón người quen của bố." },
                { jp: "明日は早く起きなきゃいけません。", vi: "Ngày mai tôi phải dậy sớm." },
                { jp: "レポートを今日中に出さなければなりません。", vi: "Tôi phải nộp báo cáo trong hôm nay." }
              ]
            },
            {
              pattern: "イA-さ / ナA-さ",
              meaning: "Danh từ hoá tính từ (độ..., sự...)",
              explain: "Bỏ い của tính từ い (hoặc な của tính từ な) rồi thêm さ để tạo danh từ chỉ mức độ, tính chất: 高い → 高さ (chiều cao), すばらしい → すばらしさ (sự tuyệt vời), しずか → しずかさ (sự yên tĩnh).",
              examples: [
                { jp: "選手のプレーのすばらしさにかんどうしました。", vi: "Tôi xúc động trước sự tuyệt vời trong lối chơi của cầu thủ." },
                { jp: "この山の高さは3776メートルです。", vi: "Độ cao của ngọn núi này là 3776 mét." },
                { jp: "日本の夏の暑さにはびっくりしました。", vi: "Tôi ngạc nhiên vì cái nóng mùa hè Nhật Bản." }
              ]
            },
            {
              pattern: "N と／で／へ／から／まで + の + N",
              meaning: "Cụm trợ từ bổ nghĩa cho danh từ",
              explain: "Khi muốn dùng cụm 「N + trợ từ」 để bổ nghĩa cho một danh từ khác, thêm の sau trợ từ: マリナーズとの試合 (trận đấu với Mariners), 東京からの友だち (bạn từ Tokyo), 駅までの道 (đường đến ga). Lưu ý: không dùng với は, が, を.",
              examples: [
                { jp: "来月のマリナーズとの試合、いっしょに行きましょう。", vi: "Trận đấu với Mariners tháng sau, cùng đi nhé." },
                { jp: "友だちからのメールを読みました。", vi: "Tôi đã đọc email từ bạn." },
                { jp: "サッカー場までのバスは30分に1本です。", vi: "Xe buýt đến sân bóng 30 phút có một chuyến." }
              ]
            },
            {
              pattern: "〜なら だいじょうぶなんですが",
              meaning: "Nếu là ... thì được (đề xuất điều kiện khác)",
              explain: "Khi từ chối lời mời nhưng muốn đưa ra phương án thay thế, dùng 「N なら だいじょうぶなんですが」. 「んですが」 ở cuối câu làm câu mềm hơn, để người nghe tự tiếp lời.",
              examples: [
                { jp: "試合が日曜日ならだいじょうぶなんですが。", vi: "Nếu trận đấu vào chủ nhật thì tôi đi được..." },
                { jp: "午後ならだいじょうぶなんですが。", vi: "Nếu buổi chiều thì được ạ..." }
              ]
            },
            {
              pattern: "〜って言って(い)ましたよ",
              meaning: "Nghe nói là..., (ai đó) đã nói rằng...",
              explain: "「って」 là dạng nói thân mật của 「と」 dùng để dẫn lời. Khi kể lại điều người khác (hoặc TV) đã nói, dùng 「〜って言っていました」. Trong hội thoại い thường bị lược: 言ってました.",
              examples: [
                { jp: "テレビで、おもしろい試合になるって言ってましたよ。", vi: "Trên TV người ta nói trận này sẽ hay lắm đấy." },
                { jp: "田中さんは来られないって言っていました。", vi: "Anh Tanaka nói là không đến được." }
              ]
            },
            {
              pattern: "Thể mệnh lệnh: V-え / V-ろ / V-な (cổ vũ)",
              meaning: "Cố lên! Đừng thua!",
              explain: "Thể mệnh lệnh rất mạnh, thường chỉ dùng khi cổ vũ, trong biển báo hoặc giữa bạn thân nam giới. Nhóm 1: đổi âm cuối sang hàng え (がんばる→がんばれ, 走る→走れ). Nhóm 2: bỏ る thêm ろ (負ける→負けろ). Cấm: V-る + な (負けるな = đừng thua).",
              examples: [
                { jp: "がんばれ！", vi: "Cố lên!" },
                { jp: "負けるな！", vi: "Đừng thua!" },
                { jp: "走れ！シュート！", vi: "Chạy đi! Sút!" }
              ]
            }
          ],
          dialogue: {
            title: { jp: "試合に行きませんか", vi: "Đi xem trận đấu không?" },
            lines: [
              { s: "山田", jp: "ホセさん、土曜日、サッカーの試合を見に行きませんか。チケットが2枚あるんです。", vi: "Jose này, thứ bảy đi xem bóng đá không? Mình có 2 vé." },
              { s: "ホセ", jp: "土曜日ですか。じつは、土曜日は父の知りあいをむかえに行かなければならないんです。", vi: "Thứ bảy à? Thật ra thứ bảy mình phải đi đón người quen của bố." },
              { s: "山田", jp: "そうですか。ざんねんですね。", vi: "Vậy à. Tiếc nhỉ." },
              { s: "ホセ", jp: "すみません。試合が日曜日ならだいじょうぶなんですが。", vi: "Xin lỗi nhé. Nếu trận đấu vào chủ nhật thì mình đi được..." },
              { s: "山田", jp: "じゃあ、来月のマリナーズとの試合はどうですか。日曜日ですよ。", vi: "Vậy trận với Mariners tháng sau thì sao? Chủ nhật đấy." },
              { s: "ホセ", jp: "いいですね。ぜひ行きたいです。", vi: "Hay quá. Mình rất muốn đi." },
              { s: "山田", jp: "テレビで、おもしろい試合になるって言ってましたよ。", vi: "Trên TV nói trận đó sẽ hay lắm." },
              { s: "ホセ", jp: "楽しみですね。どっちのチームをおうえんしますか。", vi: "Háo hức quá. Cậu cổ vũ đội nào?" },
              { s: "山田", jp: "もちろんマリナーズです。今年は強いですから。", vi: "Tất nhiên là Mariners. Năm nay họ mạnh lắm." },
              { s: "ホセ", jp: "じゃあ、いっしょに「がんばれ！」って言いましょう。", vi: "Vậy cùng hô 「Cố lên!」 nhé." }
            ]
          },
          reading: {
            title: { jp: "おわびのメールとへんじ", vi: "Email xin lỗi và email trả lời" },
            jp: "山田さん\n\n明日の試合のことですが、じつは、行けなくなってしまいました。\n会社で急な仕事が入って、明日は午後も働かなければなりません。\nせっかくさそってもらったのに、本当にすみません。\n来月の試合には、ぜひ行きたいと思っています。\n\nホセ\n\n――――――――――\n\nホセさん\n\nメール、ありがとうございます。仕事なら、しかたがないですね。\n気にしないでください。チケットは、ほかの友だちにあげます。\n来月のマリナーズとの試合、いっしょに行きましょう。\n仕事、がんばってください。\n\n山田",
            vi: "Anh Yamada,\n\nVề trận đấu ngày mai, thật ra tôi không đi được nữa rồi.\nỞ công ty có việc gấp, mai tôi phải làm cả buổi chiều.\nAnh đã có lòng rủ mà tôi lại như vậy, thật sự xin lỗi.\nTrận tháng sau tôi nhất định muốn đi.\n\nJose\n\n――――――――――\n\nJose,\n\nCảm ơn email của cậu. Nếu là việc công ty thì đành chịu thôi.\nĐừng bận tâm nhé. Vé mình sẽ đưa cho bạn khác.\nTrận với Mariners tháng sau, cùng đi nhé.\nCố lên với công việc nhé.\n\nYamada"
          },
          kanji: [
            { k: "場", on: "ジョウ", kun: "ば", vi: "nơi, sân, bãi", ex: "サッカー場（サッカーじょう）: sân bóng đá" },
            { k: "試", on: "シ", kun: "ため-す", vi: "thử, thi", ex: "試合（しあい）: trận đấu" },
            { k: "合", on: "ゴウ", kun: "あ-う", vi: "hợp, gặp", ex: "試合（しあい）: trận đấu" },
            { k: "曜", on: "ヨウ", kun: "", vi: "ngày trong tuần", ex: "日曜日（にちようび）: chủ nhật" },
            { k: "強", on: "キョウ", kun: "つよ-い", vi: "mạnh", ex: "強い（つよい）: mạnh" },
            { k: "弱", on: "ジャク", kun: "よわ-い", vi: "yếu", ex: "弱い（よわい）: yếu" },
            { k: "勝", on: "ショウ", kun: "か-つ", vi: "thắng", ex: "勝つ（かつ）: thắng" },
            { k: "負", on: "フ", kun: "ま-ける", vi: "thua, gánh", ex: "負ける（まける）: thua" },
            { k: "対", on: "タイ", kun: "", vi: "đối, tỉ số", ex: "2対1（にたいいち）: 2 - 1" }
          ],
          quiz: [
            { q: "「負ける」 có nghĩa là gì?", options: ["thua", "thắng", "cổ vũ", "huỷ"], answer: 0, explain: "負ける (まける) = thua; 勝つ (かつ) = thắng." },
            { q: "Chọn cách nói đúng: 「明日は早く起き______。」 (phải dậy sớm)", options: ["なければなりません", "てもいいです", "ないでください", "たいです"], answer: 0, explain: "V-なければなりません diễn tả nghĩa vụ 「phải làm」." },
            { q: "「すばらしい」 → danh từ hoá thành:", options: ["すばらしさ", "すばらしいさ", "すばらしみ", "すばらしく"], answer: 0, explain: "Bỏ い rồi thêm さ: すばらしい → すばらしさ." },
            { q: "Điền trợ từ: 「来月のマリナーズ___試合に行きます。」", options: ["との", "とで", "のと", "では"], answer: 0, explain: "N との N: trận đấu với Mariners. Trợ từ と + の bổ nghĩa cho danh từ." },
            { q: "Câu nào dùng khi cổ vũ đội mình thích?", options: ["負けるな！", "負けてください。", "負けましょう。", "負けませんか。"], answer: 0, explain: "V-る + な là dạng cấm thân mật: 負けるな = Đừng thua!" },
            { q: "「試合が日曜日ならだいじょうぶなんですが。」 người nói muốn nói gì?", options: ["Nếu là chủ nhật thì đi được", "Chủ nhật không đi được", "Trận đấu là chủ nhật", "Chủ nhật có việc"], answer: 0, explain: "N なら だいじょうぶ = nếu là N thì ổn; 「んですが」 để ngỏ lời đề nghị." },
            { q: "「テレビで、おもしろい試合になる___言ってましたよ。」", options: ["って", "で", "に", "が"], answer: 0, explain: "「って」 (= と) dẫn lời nói gián tiếp." },
            { q: "「じつは」 nghĩa là:", options: ["thật ra thì", "chắc chắn", "tất nhiên", "thỉnh thoảng"], answer: 0, explain: "じつは = thật ra là, dùng để mở đầu khi nói lý do thật." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 2 ===================== */
    {
      num: 2,
      title: { jp: "家をさがす", vi: "Tìm nhà", en: "Looking for a house" },
      culture: {
        title: "知りあったばかりの人に家族やお金のことなどを聞くとき",
        vi: "Ở Nhật, với người mới quen, hỏi thẳng về tiền lương, tiền thuê nhà, tình trạng hôn nhân bị coi là thiếu tế nhị. Nếu cần hỏi, người Nhật thường rào trước bằng 「しつれいですが」 hoặc 「聞いてもいいですか」 và chấp nhận câu trả lời mơ hồ."
      },
      lessons: [
        {
          num: 2,
          title: { jp: "家をさがす", romaji: "Ie o sagasu", vi: "Tìm nhà" },
          cando: [
            "Nói về những điểm quan trọng khi tìm chỗ ở và lý do. (A2)",
            "Nói về nơi mình đang sống. (B1)",
            "Đọc bài viết trên web, hiểu người viết sống ở ngôi nhà thế nào và vì sao. (A2)",
            "Đọc bài viết trên web, hiểu suy nghĩ của người viết về công việc và nơi ở. (B1)"
          ],
          vocab: [
            { jp: "家", kana: "いえ", romaji: "ie", vi: "nhà", type: "n" },
            { jp: "さがす", kana: "さがす", romaji: "sagasu", vi: "tìm kiếm", type: "v" },
            { jp: "ひっこす", kana: "ひっこす", romaji: "hikkosu", vi: "chuyển nhà", type: "v" },
            { jp: "アパート", kana: "アパート", romaji: "apaato", vi: "căn hộ (nhà trọ thấp tầng)", type: "n" },
            { jp: "マンション", kana: "マンション", romaji: "manshon", vi: "chung cư", type: "n" },
            { jp: "一戸建て", kana: "いっこだて", romaji: "ikkodate", vi: "nhà riêng (nhà đất)", type: "n" },
            { jp: "庭", kana: "にわ", romaji: "niwa", vi: "sân vườn", type: "n" },
            { jp: "公園", kana: "こうえん", romaji: "kooen", vi: "công viên", type: "n" },
            { jp: "病院", kana: "びょういん", romaji: "byooin", vi: "bệnh viện", type: "n" },
            { jp: "スーパー", kana: "スーパー", romaji: "suupaa", vi: "siêu thị", type: "n" },
            { jp: "コンビニ", kana: "コンビニ", romaji: "konbini", vi: "cửa hàng tiện lợi", type: "n" },
            { jp: "交通", kana: "こうつう", romaji: "kootsuu", vi: "giao thông", type: "n" },
            { jp: "通勤", kana: "つうきん", romaji: "tsuukin", vi: "đi làm (di chuyển đến chỗ làm)", type: "n" },
            { jp: "勤める", kana: "つとめる", romaji: "tsutomeru", vi: "làm việc (cho công ty)", type: "v" },
            { jp: "安全", kana: "あんぜん", romaji: "anzen", vi: "an toàn", type: "adj-na" },
            { jp: "危ない", kana: "あぶない", romaji: "abunai", vi: "nguy hiểm", type: "adj-i" },
            { jp: "遠い", kana: "とおい", romaji: "tooi", vi: "xa", type: "adj-i" },
            { jp: "近い", kana: "ちかい", romaji: "chikai", vi: "gần", type: "adj-i" },
            { jp: "家賃", kana: "やちん", romaji: "yachin", vi: "tiền thuê nhà", type: "n" },
            { jp: "〜以上", kana: "〜いじょう", romaji: "~ijoo", vi: "từ ... trở lên", type: "other" },
            { jp: "〜以下", kana: "〜いか", romaji: "~ika", vi: "từ ... trở xuống", type: "other" },
            { jp: "じょうけん", kana: "じょうけん", romaji: "jooken", vi: "điều kiện", type: "n" },
            { jp: "だいじ", kana: "だいじ", romaji: "daiji", vi: "quan trọng", type: "adj-na" },
            { jp: "ポイント", kana: "ポイント", romaji: "pointo", vi: "điểm (mấu chốt)", type: "n" },
            { jp: "広い", kana: "ひろい", romaji: "hiroi", vi: "rộng", type: "adj-i" },
            { jp: "せまい", kana: "せまい", romaji: "semai", vi: "chật, hẹp", type: "adj-i" },
            { jp: "不便", kana: "ふべん", romaji: "fuben", vi: "bất tiện", type: "adj-na" },
            { jp: "便利", kana: "べんり", romaji: "benri", vi: "tiện lợi", type: "adj-na" },
            { jp: "がまんする", kana: "がまんする", romaji: "gaman-suru", vi: "chịu đựng, nhịn", type: "v" },
            { jp: "決める", kana: "きめる", romaji: "kimeru", vi: "quyết định", type: "v" },
            { jp: "駅", kana: "えき", romaji: "eki", vi: "nhà ga", type: "n" },
            { jp: "徒歩", kana: "とほ", romaji: "toho", vi: "đi bộ", type: "n" },
            { jp: "しずか", kana: "しずか", romaji: "shizuka", vi: "yên tĩnh", type: "adj-na" },
            { jp: "日当たり", kana: "ひあたり", romaji: "hiatari", vi: "ánh nắng chiếu vào nhà", type: "n" },
            { jp: "ペット", kana: "ペット", romaji: "petto", vi: "thú cưng", type: "n" }
          ],
          grammar: [
            {
              pattern: "イA-くても / イA-くなくても 〜",
              meaning: "Dù ... (tính từ い) cũng ...",
              explain: "Diễn tả điều kiện nhượng bộ: dù thế nào đi nữa thì vẫn... Tính từ い bỏ い + くても; phủ định: bỏ い + くなくても. Dùng để nói về điều mình có thể chấp nhận khi tìm nhà.",
              examples: [
                { jp: "せまくてもがまんしています。", vi: "Dù chật tôi vẫn chịu được." },
                { jp: "家賃が高くても、駅に近い家がいいです。", vi: "Dù tiền nhà đắt, tôi vẫn thích nhà gần ga." },
                { jp: "新しくなくても、きれいならだいじょうぶです。", vi: "Dù không mới, chỉ cần sạch là được." }
              ]
            },
            {
              pattern: "ナA / N でも、ナA / N じゃなくても 〜",
              meaning: "Dù là ... (tính từ な / danh từ) cũng ...",
              explain: "Tương tự mẫu trên nhưng dùng cho tính từ な và danh từ: không bỏ gì, thêm でも; phủ định: じゃなくても.",
              examples: [
                { jp: "不便でもここに住みたいです。", vi: "Dù bất tiện tôi vẫn muốn sống ở đây." },
                { jp: "マンションじゃなくても、庭があればいいです。", vi: "Không phải chung cư cũng được, miễn là có sân vườn." },
                { jp: "しずかじゃなくても、安い家をさがしています。", vi: "Dù không yên tĩnh, tôi đang tìm nhà rẻ." }
              ]
            },
            {
              pattern: "S1 ば / なければ、S2",
              meaning: "Nếu S1 thì S2",
              explain: "Thể điều kiện ば: Động từ nhóm 1 đổi âm cuối sang hàng え + ば (ある→あれば); nhóm 2 bỏ る + れば; する→すれば, 来る→来れば. Tính từ い: bỏ い + ければ (広い→広ければ). Phủ định: ない→なければ. Dùng để nói giả định, điều kiện cần.",
              examples: [
                { jp: "もっと広いへやがあれば、ひっこしたいです。", vi: "Nếu có phòng rộng hơn, tôi muốn chuyển nhà." },
                { jp: "駅に近ければ、少し高くてもいいです。", vi: "Nếu gần ga, đắt một chút cũng được." },
                { jp: "日当たりがよくなければ、その家は借りません。", vi: "Nếu không có nắng, tôi không thuê nhà đó." }
              ]
            },
            {
              pattern: "〜んですけど / 〜くて。(bỏ lửng cuối câu)",
              meaning: "Cách kết câu bỏ lửng để người nghe tiếp lời",
              explain: "Trong hội thoại, người Nhật hay dừng câu ở 「〜んですけど」 hoặc 「〜くて」 mà không nói hết, để ngụ ý khó khăn hoặc chờ người nghe phản hồi. Ví dụ 「いいところがあまりなくて。」 ngụ ý 「nên tôi đang khổ sở」.",
              examples: [
                { jp: "いろいろさがしてるんですけど。", vi: "Tôi đang tìm nhiều nơi rồi nhưng mà..." },
                { jp: "いいところがあまりなくて。", vi: "Chẳng có chỗ nào tốt cả nên..." }
              ]
            },
            {
              pattern: "〜から、決めました / 〜けど、〜から、決めました",
              meaning: "Vì ... nên đã quyết định",
              explain: "Khi giải thích lý do chọn nhà, dùng から (vì). Có thể kết hợp けど (nhưng) để nêu điểm chưa hài lòng trước rồi nêu lý do quyết định.",
              examples: [
                { jp: "広くていい家があったから、決めました。", vi: "Vì có căn nhà rộng và tốt nên tôi quyết định." },
                { jp: "会社まで少し遠いけど、いい家があったから、決めました。", vi: "Hơi xa công ty nhưng vì có nhà tốt nên tôi quyết định." }
              ]
            },
            {
              pattern: "〜以上 / 〜以下",
              meaning: "Từ ... trở lên / trở xuống",
              explain: "Gắn sau số lượng: 2時間以上 (từ 2 tiếng trở lên), 6万円以下 (từ 6 vạn yên trở xuống). Số đi kèm được bao gồm trong khoảng.",
              examples: [
                { jp: "家賃は6万円以下がいいです。", vi: "Tiền nhà từ 6 vạn yên trở xuống thì tốt." },
                { jp: "通勤に2時間以上かかります。", vi: "Đi làm mất hơn 2 tiếng." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "どんな家をさがしていますか", vi: "Bạn đang tìm nhà thế nào?" },
            lines: [
              { s: "リン", jp: "今、家をさがしているんです。いろいろさがしてるんですけど。", vi: "Mình đang tìm nhà. Tìm nhiều chỗ rồi nhưng mà..." },
              { s: "田中", jp: "なかなか見つかりませんか。", vi: "Vẫn chưa tìm được à?" },
              { s: "リン", jp: "ええ。いいところがあまりなくて。", vi: "Ừ. Chẳng có chỗ nào tốt cả..." },
              { s: "田中", jp: "リンさんにとって、だいじなポイントは何ですか。", vi: "Với Lin, điểm quan trọng nhất là gì?" },
              { s: "リン", jp: "通勤時間ですね。会社まで30分以下がいいです。せまくてもがまんします。", vi: "Thời gian đi làm. Đến công ty dưới 30 phút thì tốt. Chật cũng chịu được." },
              { s: "田中", jp: "家賃は？", vi: "Tiền nhà thì sao?" },
              { s: "リン", jp: "8万円以下なら、だいじょうぶです。古くても、きれいならいいです。", vi: "Dưới 8 vạn yên thì được. Cũ cũng được, miễn là sạch." },
              { s: "田中", jp: "じゃあ、駅の近くのマンションはどうですか。私の友だちが住んでいます。", vi: "Vậy chung cư gần ga thì sao? Bạn mình đang sống ở đó." },
              { s: "リン", jp: "いいですね。もしそこに空いているへやがあれば、見に行きたいです。", vi: "Hay đấy. Nếu ở đó có phòng trống, mình muốn đi xem." },
              { s: "田中", jp: "わかりました。友だちに聞いてみますね。", vi: "Được rồi. Mình sẽ hỏi bạn thử." }
            ]
          },
          reading: {
            title: { jp: "私の住んでいるところ", vi: "Nơi tôi đang sống" },
            jp: "私は今、東京の西のほうに住んでいます。駅から徒歩15分のアパートです。\n会社まで電車で1時間ぐらいかかります。少し遠いけど、家賃が安くて、近くに大きい公園があるから、ここに決めました。\n週末は公園を走ったり、本を読んだりします。\n前は会社の近くのマンションに住んでいました。便利でしたが、家賃が高くて、へやもせまかったです。\n今の家は古いですが、日当たりがよくて、静かです。\n通勤時間が長くても、休みの日にゆっくりできる家のほうが、私にはだいじです。\nもっと広いへやがあれば、ペットをかいたいと思っています。",
            vi: "Tôi hiện sống ở phía tây Tokyo. Căn hộ cách ga 15 phút đi bộ.\nĐến công ty mất khoảng 1 tiếng tàu điện. Hơi xa nhưng tiền nhà rẻ và gần đó có công viên lớn nên tôi quyết định ở đây.\nCuối tuần tôi chạy bộ trong công viên hoặc đọc sách.\nTrước đây tôi sống ở chung cư gần công ty. Tiện nhưng tiền nhà đắt và phòng chật.\nNhà hiện tại cũ nhưng nắng tốt và yên tĩnh.\nDù thời gian đi làm dài, nhà mà ngày nghỉ có thể thư giãn quan trọng hơn với tôi.\nNếu có phòng rộng hơn, tôi muốn nuôi thú cưng."
          },
          kanji: [
            { k: "庭", on: "テイ", kun: "にわ", vi: "sân vườn", ex: "庭（にわ）: sân vườn" },
            { k: "公", on: "コウ", kun: "", vi: "công cộng", ex: "公園（こうえん）: công viên" },
            { k: "園", on: "エン", kun: "", vi: "vườn", ex: "公園（こうえん）: công viên" },
            { k: "病", on: "ビョウ", kun: "やまい", vi: "bệnh", ex: "病院（びょういん）: bệnh viện" },
            { k: "院", on: "イン", kun: "", vi: "viện", ex: "病院（びょういん）: bệnh viện" },
            { k: "交", on: "コウ", kun: "まじ-わる", vi: "giao", ex: "交通（こうつう）: giao thông" },
            { k: "通", on: "ツウ", kun: "とお-る", vi: "thông, đi qua", ex: "通勤（つうきん）: đi làm" },
            { k: "勤", on: "キン", kun: "つと-める", vi: "làm việc, cần mẫn", ex: "勤める（つとめる）: làm việc" },
            { k: "安", on: "アン", kun: "やす-い", vi: "an, rẻ", ex: "安全（あんぜん）: an toàn" },
            { k: "全", on: "ゼン", kun: "まった-く", vi: "toàn bộ", ex: "安全（あんぜん）: an toàn" },
            { k: "危", on: "キ", kun: "あぶ-ない", vi: "nguy hiểm", ex: "危ない（あぶない）: nguy hiểm" },
            { k: "遠", on: "エン", kun: "とお-い", vi: "xa", ex: "遠い（とおい）: xa" },
            { k: "以", on: "イ", kun: "", vi: "lấy, từ", ex: "以上（いじょう）: trở lên、以下（いか）: trở xuống" }
          ],
          quiz: [
            { q: "「通勤」 có nghĩa là gì?", options: ["đi làm (di chuyển đến chỗ làm)", "đi học", "đi mua sắm", "đi dạo"], answer: 0, explain: "通勤 (つうきん) = việc đi lại đến nơi làm việc." },
            { q: "Chọn dạng đúng: 「せま___がまんします。」 (dù chật cũng chịu)", options: ["くても", "ても", "でも", "いでも"], answer: 0, explain: "Tính từ い: bỏ い + くても → せまくても." },
            { q: "Chọn dạng đúng: 「不便___ここに住みたいです。」", options: ["でも", "くても", "なくても", "ば"], answer: 0, explain: "Tính từ な: 不便 + でも." },
            { q: "Thể điều kiện ば của 「広い」 là:", options: ["広ければ", "広いば", "広くば", "広ならば"], answer: 0, explain: "Tính từ い bỏ い + ければ." },
            { q: "「家賃は6万円以下がいいです。」 nghĩa là:", options: ["Tiền nhà từ 6 vạn yên trở xuống thì tốt", "Tiền nhà trên 6 vạn yên thì tốt", "Tiền nhà đúng 6 vạn yên", "Tiền nhà không được 6 vạn yên"], answer: 0, explain: "以下 = từ ... trở xuống." },
            { q: "「いいところがあまりなくて。」 người nói ngụ ý gì?", options: ["Đang gặp khó khăn vì không có chỗ tốt", "Đã tìm được chỗ tốt", "Không muốn tìm nữa", "Chỗ nào cũng tốt"], answer: 0, explain: "Câu bỏ lửng 「〜なくて。」 ngụ ý khó khăn, chờ người nghe phản hồi." },
            { q: "「危ない」 đọc là:", options: ["あぶない", "きけん", "あやない", "あぶらない"], answer: 0, explain: "危ない = あぶない: nguy hiểm." },
            { q: "「会社まで少し遠い___、いい家があったから、決めました。」", options: ["けど", "から", "ので", "ば"], answer: 0, explain: "けど (nhưng) nêu điểm chưa hài lòng trước khi đưa lý do quyết định." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 3 ===================== */
    {
      num: 3,
      title: { jp: "ほっとする食べ物", vi: "Món ăn khiến ta thấy yên lòng", en: "My comfort food" },
      culture: {
        title: "苦手な食べ物について話すとき",
        vi: "Khi nói về món mình không thích, người Nhật tránh nói thẳng 「きらいです」 mà dùng 「ちょっと苦手です」 (hơi không hợp). Nói xấu món ăn của nước khác bị xem là thiếu lịch sự, nên thường thêm nhận xét tích cực trước khi nêu điểm chưa quen."
      },
      lessons: [
        {
          num: 3,
          title: { jp: "ほっとする食べ物", romaji: "Hotto suru tabemono", vi: "Món ăn khiến ta thấy yên lòng" },
          cando: [
            "Nói suy nghĩ của mình về món ăn nước ngoài. (B1)",
            "Nói về thói quen ăn uống của bản thân. (B1)",
            "Đọc bài viết trên web, hiểu món ăn không thể thiếu đối với người viết là gì. (A2)",
            "Đọc bài viết trên web, hiểu cách nghĩ của người viết về thói quen ăn uống. (B1)"
          ],
          vocab: [
            { jp: "ほっとする", kana: "ほっとする", romaji: "hotto suru", vi: "thấy yên lòng, nhẹ nhõm", type: "v" },
            { jp: "海外", kana: "かいがい", romaji: "kaigai", vi: "nước ngoài, hải ngoại", type: "n" },
            { jp: "食生活", kana: "しょくせいかつ", romaji: "shokuseekatsu", vi: "thói quen/đời sống ăn uống", type: "n" },
            { jp: "健康", kana: "けんこう", romaji: "kenkoo", vi: "sức khoẻ", type: "n" },
            { jp: "家庭料理", kana: "かていりょうり", romaji: "katee-ryoori", vi: "món ăn gia đình", type: "n" },
            { jp: "材料", kana: "ざいりょう", romaji: "zairyoo", vi: "nguyên liệu", type: "n" },
            { jp: "量", kana: "りょう", romaji: "ryoo", vi: "lượng", type: "n" },
            { jp: "米", kana: "こめ", romaji: "kome", vi: "gạo", type: "n" },
            { jp: "ご飯", kana: "ごはん", romaji: "gohan", vi: "cơm", type: "n" },
            { jp: "みそしる", kana: "みそしる", romaji: "misoshiru", vi: "canh miso", type: "n" },
            { jp: "朝食", kana: "ちょうしょく", romaji: "chooshoku", vi: "bữa sáng", type: "n" },
            { jp: "昼食", kana: "ちゅうしょく", romaji: "chuushoku", vi: "bữa trưa", type: "n" },
            { jp: "夕食", kana: "ゆうしょく", romaji: "yuushoku", vi: "bữa tối", type: "n" },
            { jp: "外食", kana: "がいしょく", romaji: "gaishoku", vi: "ăn ngoài", type: "n" },
            { jp: "定食", kana: "ていしょく", romaji: "teeshoku", vi: "suất ăn (cơm phần)", type: "n" },
            { jp: "うどん", kana: "うどん", romaji: "udon", vi: "mì udon", type: "n" },
            { jp: "ラーメン", kana: "ラーメン", romaji: "raamen", vi: "mì ramen", type: "n" },
            { jp: "味", kana: "あじ", romaji: "aji", vi: "vị", type: "n" },
            { jp: "うすい", kana: "うすい", romaji: "usui", vi: "nhạt, loãng", type: "adj-i" },
            { jp: "こい", kana: "こい", romaji: "koi", vi: "đậm", type: "adj-i" },
            { jp: "あまい", kana: "あまい", romaji: "amai", vi: "ngọt", type: "adj-i" },
            { jp: "からい", kana: "からい", romaji: "karai", vi: "cay", type: "adj-i" },
            { jp: "しょっぱい", kana: "しょっぱい", romaji: "shoppai", vi: "mặn", type: "adj-i" },
            { jp: "苦手", kana: "にがて", romaji: "nigate", vi: "không hợp, không giỏi", type: "adj-na" },
            { jp: "あきる", kana: "あきる", romaji: "akiru", vi: "chán, ngán", type: "v" },
            { jp: "近所", kana: "きんじょ", romaji: "kinjo", vi: "hàng xóm, gần nhà", type: "n" },
            { jp: "問題ない", kana: "もんだいない", romaji: "mondai nai", vi: "không vấn đề gì", type: "expr" },
            { jp: "みたい", kana: "みたい", romaji: "mitai", vi: "giống như", type: "other" },
            { jp: "見た目", kana: "みため", romaji: "mitame", vi: "vẻ ngoài", type: "n" },
            { jp: "ジャム", kana: "ジャム", romaji: "jamu", vi: "mứt", type: "n" },
            { jp: "パン", kana: "パン", romaji: "pan", vi: "bánh mì", type: "n" },
            { jp: "なつかしい", kana: "なつかしい", romaji: "natsukashii", vi: "gợi nhớ, hoài niệm", type: "adj-i" },
            { jp: "自分で作る", kana: "じぶんでつくる", romaji: "jibun de tsukuru", vi: "tự nấu", type: "expr" },
            { jp: "バランス", kana: "バランス", romaji: "baransu", vi: "cân bằng", type: "n" },
            { jp: "野菜", kana: "やさい", romaji: "yasai", vi: "rau", type: "n" }
          ],
          grammar: [
            {
              pattern: "N2 みたいな N1 / N1 は N2 みたいです",
              meaning: "N1 giống như N2",
              explain: "「みたい」 diễn tả sự giống nhau theo cảm nhận (giống, trông như). Trước danh từ dùng 「みたいな」; cuối câu dùng 「みたいです」. Thân mật hơn 「〜のようです」. Hay dùng để giải thích món ăn lạ bằng cách so sánh với món quen.",
              examples: [
                { jp: "ラーメンみたいな食べ物です。", vi: "Là món ăn giống như ramen." },
                { jp: "ベジマイトは見た目がジャムみたいです。", vi: "Vegemite trông giống như mứt." },
                { jp: "この料理はベトナムのフォーみたいですね。", vi: "Món này giống phở Việt Nam nhỉ." }
              ]
            },
            {
              pattern: "〜ないです / 〜ありません",
              meaning: "Phủ định (của tính từ い, động từ)",
              explain: "Tính từ い phủ định lịch sự có hai dạng: 「〜くないです」 (hội thoại, thông dụng) và 「〜くありません」 (trang trọng hơn). Với động từ: 「〜ません」; dạng 「〜ないです」 cũng dùng trong hội thoại. Ví dụ 「あきないです」 = không chán.",
              examples: [
                { jp: "ラーメンは毎日食べてもあきないです。", vi: "Ramen ăn hằng ngày cũng không chán." },
                { jp: "ベジマイトはあまりありません。", vi: "Vegemite không có nhiều lắm." },
                { jp: "うどんの味はうすくないです。", vi: "Vị udon không nhạt." }
              ]
            },
            {
              pattern: "〜くないですか / 〜すぎませんか",
              meaning: "Chẳng phải ... sao? / Có quá ... không?",
              explain: "Câu hỏi phủ định dùng để nêu ý kiến một cách nhẹ nhàng, tìm sự đồng tình. 「〜すぎる」 = quá mức; 「〜すぎませんか」 = có quá ... không? Dùng khi nhận xét về món ăn nước khác một cách lịch sự.",
              examples: [
                { jp: "うどんは、外国の人には、味がうすくないですか。", vi: "Với người nước ngoài, udon chẳng phải hơi nhạt sao?" },
                { jp: "定食は量が少なすぎませんか。", vi: "Suất ăn có ít quá không?" },
                { jp: "このカレー、からすぎませんか。", vi: "Cà ri này có cay quá không?" }
              ]
            },
            {
              pattern: "〜から、問題ないです / 〜ので、〜んですよ",
              meaning: "Vì ... nên không vấn đề gì / Vì ... nên ... đấy",
              explain: "から và ので đều chỉ lý do; ので mềm và khách quan hơn, hay dùng với 「んです」 khi giải thích về bản thân. Trước ので, danh từ và tính từ な thêm な: 日本人なので.",
              examples: [
                { jp: "近所のスーパーに何でもあるから、問題ないです。", vi: "Siêu thị gần nhà có đủ mọi thứ nên không vấn đề gì." },
                { jp: "私、日本人なので、白いご飯とみそしるが一番ほっとするんですよ。", vi: "Tôi là người Nhật nên cơm trắng và canh miso làm tôi thấy yên lòng nhất." }
              ]
            },
            {
              pattern: "N にとって",
              meaning: "Đối với N",
              explain: "Diễn tả quan điểm, lập trường của ai đó: 「私にとって」 = đối với tôi. Hay đi với các nhận xét như だいじ, ひつよう, むずかしい.",
              examples: [
                { jp: "私にとって、ないとこまる食べ物はご飯です。", vi: "Đối với tôi, món không có là khổ chính là cơm." },
                { jp: "子どもにとって、朝食はだいじです。", vi: "Đối với trẻ em, bữa sáng rất quan trọng." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "日本の食べ物、どうですか", vi: "Đồ ăn Nhật thế nào?" },
            lines: [
              { s: "鈴木", jp: "アニスさん、日本の食生活にはもうなれましたか。", vi: "Anis, cậu quen với ăn uống ở Nhật chưa?" },
              { s: "アニス", jp: "はい、だいたい。でも、うどんは、外国の人には、味がうすくないですか。", vi: "Ừ, gần như rồi. Nhưng với người nước ngoài, udon chẳng phải hơi nhạt sao?" },
              { s: "鈴木", jp: "そうかもしれませんね。私はうどんの味がすきですけど。", vi: "Có lẽ vậy. Mình thì thích vị udon." },
              { s: "アニス", jp: "それから、定食は量が少なすぎませんか。", vi: "Với lại, suất ăn có ít quá không?" },
              { s: "鈴木", jp: "ははは。ご飯はおかわりできますよ。アニスさんの国の料理は作りますか。", vi: "Haha. Cơm có thể gọi thêm mà. Cậu có nấu món nước cậu không?" },
              { s: "アニス", jp: "ときどき。近所のスーパーに何でもあるから、問題ないです。", vi: "Thỉnh thoảng. Siêu thị gần nhà có đủ mọi thứ nên không vấn đề gì." },
              { s: "鈴木", jp: "どんな料理ですか。", vi: "Món gì vậy?" },
              { s: "アニス", jp: "ナシゴレンです。チャーハンみたいな食べ物ですよ。鈴木さんは、ほっとする食べ物がありますか。", vi: "Nasi goreng. Món giống như cơm rang ấy. Suzuki có món nào khiến cậu thấy yên lòng không?" },
              { s: "鈴木", jp: "私、日本人なので、白いご飯とみそしるが一番ほっとするんですよ。", vi: "Mình là người Nhật nên cơm trắng và canh miso làm mình thấy yên lòng nhất." },
              { s: "アニス", jp: "毎日食べてもあきないですか。", vi: "Ăn mỗi ngày không chán à?" },
              { s: "鈴木", jp: "ぜんぜん。海外に行くと、すぐ食べたくなります。", vi: "Không hề. Đi nước ngoài là muốn ăn ngay." }
            ]
          },
          reading: {
            title: { jp: "ないとこまる食べ物", vi: "Món ăn không có là khổ" },
            jp: "私はオーストラリアから来ました。日本に住んで3年になります。\n私にとって、ないとこまる食べ物は「ベジマイト」です。\nベジマイトは見た目がジャムみたいですが、味はしょっぱくて、少しにがいです。\n朝、パンにうすくぬって食べます。これを食べると、ほっとします。\n日本のスーパーにはあまりありません。だから、国から送ってもらっています。\n日本の食べ物も好きです。とくに、みそしるは毎日飲んでもあきないです。\nでも、日本の朝食は私には量が多すぎます。朝はパンとコーヒーだけでじゅうぶんです。\n食生活は国によってちがいますが、健康のために、野菜をたくさん食べるようにしています。\nいつか、日本の友だちにベジマイトをしょうかいしたいと思っています。",
            vi: "Tôi đến từ Úc. Tôi sống ở Nhật được 3 năm rồi.\nĐối với tôi, món không có là khổ chính là 「Vegemite」.\nVegemite trông giống như mứt nhưng vị mặn và hơi đắng.\nBuổi sáng tôi phết mỏng lên bánh mì rồi ăn. Ăn món này tôi thấy yên lòng.\nSiêu thị ở Nhật không có nhiều lắm. Vì thế tôi nhờ người nhà gửi từ nước mình sang.\nTôi cũng thích đồ ăn Nhật. Đặc biệt canh miso uống mỗi ngày cũng không chán.\nNhưng bữa sáng kiểu Nhật với tôi thì lượng quá nhiều. Buổi sáng chỉ bánh mì và cà phê là đủ.\nThói quen ăn uống khác nhau tuỳ nước, nhưng vì sức khoẻ tôi cố gắng ăn nhiều rau.\nMột ngày nào đó tôi muốn giới thiệu Vegemite cho bạn Nhật."
          },
          kanji: [
            { k: "海", on: "カイ", kun: "うみ", vi: "biển", ex: "海外（かいがい）: nước ngoài" },
            { k: "外", on: "ガイ", kun: "そと", vi: "ngoài", ex: "外食（がいしょく）: ăn ngoài" },
            { k: "食", on: "ショク", kun: "た-べる", vi: "ăn", ex: "食生活（しょくせいかつ）: thói quen ăn uống" },
            { k: "生", on: "セイ", kun: "い-きる、なま", vi: "sống, sinh", ex: "食生活（しょくせいかつ）" },
            { k: "活", on: "カツ", kun: "", vi: "hoạt động, sống", ex: "生活（せいかつ）: đời sống" },
            { k: "健", on: "ケン", kun: "すこ-やか", vi: "khoẻ", ex: "健康（けんこう）: sức khoẻ" },
            { k: "康", on: "コウ", kun: "", vi: "khang, khoẻ", ex: "健康（けんこう）: sức khoẻ" },
            { k: "家", on: "カ", kun: "いえ", vi: "nhà", ex: "家庭料理（かていりょうり）: món ăn gia đình" },
            { k: "庭", on: "テイ", kun: "にわ", vi: "sân, gia đình", ex: "家庭（かてい）: gia đình" },
            { k: "料", on: "リョウ", kun: "", vi: "liệu, món", ex: "料理（りょうり）: món ăn" },
            { k: "理", on: "リ", kun: "", vi: "lý", ex: "料理（りょうり）: món ăn" },
            { k: "材", on: "ザイ", kun: "", vi: "vật liệu", ex: "材料（ざいりょう）: nguyên liệu" },
            { k: "量", on: "リョウ", kun: "はか-る", vi: "lượng", ex: "量（りょう）: lượng" },
            { k: "米", on: "ベイ、マイ", kun: "こめ", vi: "gạo", ex: "米（こめ）: gạo" },
            { k: "朝", on: "チョウ", kun: "あさ", vi: "sáng", ex: "朝食（ちょうしょく）: bữa sáng" },
            { k: "昼", on: "チュウ", kun: "ひる", vi: "trưa", ex: "昼食（ちゅうしょく）: bữa trưa" },
            { k: "夕", on: "セキ", kun: "ゆう", vi: "chiều tối", ex: "夕食（ゆうしょく）: bữa tối" },
            { k: "定", on: "テイ", kun: "さだ-める", vi: "định", ex: "定食（ていしょく）: suất ăn" }
          ],
          quiz: [
            { q: "「ほっとする」 nghĩa là:", options: ["thấy yên lòng, nhẹ nhõm", "thấy nóng", "thấy đói", "thấy mệt"], answer: 0, explain: "ほっとする = thở phào, thấy yên lòng." },
            { q: "「ベジマイトは見た目がジャム___です。」", options: ["みたい", "みたいな", "のような", "そう"], answer: 0, explain: "Cuối câu: N みたいです. 「みたいな」 chỉ dùng trước danh từ." },
            { q: "「定食は量が少な___ませんか。」 (có ít quá không?)", options: ["すぎ", "すぎる", "く", "ない"], answer: 0, explain: "Tính từ い bỏ い + すぎます → 少なすぎます; dạng hỏi: 少なすぎませんか." },
            { q: "「朝食」 đọc là:", options: ["ちょうしょく", "あさしょく", "あさごはん", "ちょうたべ"], answer: 0, explain: "朝食 = ちょうしょく: bữa sáng." },
            { q: "「私、日本人___、白いご飯が一番ほっとするんですよ。」", options: ["なので", "ので", "だから", "なから"], answer: 0, explain: "Danh từ + なので: 日本人なので." },
            { q: "「あきないです」 nghĩa là:", options: ["không chán", "không mở", "không hiểu", "không ăn"], answer: 0, explain: "あきる = chán; あきないです = không chán." },
            { q: "「苦手」 đọc và nghĩa là:", options: ["にがて – không hợp, không giỏi", "くて – khổ", "にがい – đắng", "くしゅ – tay khổ"], answer: 0, explain: "苦手 (にがて) = không giỏi / không hợp, dùng để nói lịch sự về món không thích." },
            { q: "「私___、ないとこまる食べ物はご飯です。」", options: ["にとって", "について", "によって", "にして"], answer: 0, explain: "N にとって = đối với N." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 4 ===================== */
    {
      num: 4,
      title: { jp: "訪問", vi: "Đến thăm nhà", en: "Visiting someone" },
      culture: {
        title: "家族をよぶとき",
        vi: "Cách gọi người trong gia đình thay đổi theo người nghe: nói với người ngoài về gia đình mình dùng 父・母・むすこ・むすめ; gọi trực tiếp hoặc nói về gia đình người khác dùng お父さん・お母さん・お兄さん・おねえちゃん. Trong nhà, người lớn thường gọi nhau theo vai của con (ví dụ bố gọi mẹ là 「お母さん」)."
      },
      lessons: [
        {
          num: 4,
          title: { jp: "訪問", romaji: "Hoomon", vi: "Đến thăm nhà" },
          cando: [
            "Hướng dẫn khách vào trong nhà. (A2)",
            "Giới thiệu người trong gia đình với khách. (A2)",
            "Kể về kinh nghiệm và kỷ niệm khi sống ở nước ngoài. (B1)",
            "Đọc bài viết trên web, hiểu ngày người viết đến thăm nhà bạn và cảm xúc lúc đó. (B1)",
            "Đọc email cảm ơn gửi cho khách đến thăm, hiểu cảm xúc của người viết. (B1)"
          ],
          vocab: [
            { jp: "訪問", kana: "ほうもん", romaji: "hoomon", vi: "thăm viếng", type: "n" },
            { jp: "住所", kana: "じゅうしょ", romaji: "juusho", vi: "địa chỉ", type: "n" },
            { jp: "経験", kana: "けいけん", romaji: "keeken", vi: "kinh nghiệm, trải nghiệm", type: "n" },
            { jp: "親切", kana: "しんせつ", romaji: "shinsetsu", vi: "tử tế, tốt bụng", type: "adj-na" },
            { jp: "座る", kana: "すわる", romaji: "suwaru", vi: "ngồi", type: "v" },
            { jp: "立つ", kana: "たつ", romaji: "tatsu", vi: "đứng", type: "v" },
            { jp: "人生観", kana: "じんせいかん", romaji: "jinseekan", vi: "nhân sinh quan", type: "n" },
            { jp: "約〜", kana: "やく", romaji: "yaku~", vi: "khoảng ...", type: "other" },
            { jp: "いらっしゃい", kana: "いらっしゃい", romaji: "irasshai", vi: "Mời vào / chào mừng", type: "expr" },
            { jp: "おじゃまします", kana: "おじゃまします", romaji: "ojama shimasu", vi: "Xin phép làm phiền (khi vào nhà)", type: "expr" },
            { jp: "どうぞおあがりください", kana: "どうぞおあがりください", romaji: "doozo oagari kudasai", vi: "Mời anh/chị vào", type: "expr" },
            { jp: "おかけください", kana: "おかけください", romaji: "okake kudasai", vi: "Mời ngồi", type: "expr" },
            { jp: "つまらないものですが", kana: "つまらないものですが", romaji: "tsumaranai mono desu ga", vi: "Có chút quà mọn...", type: "expr" },
            { jp: "おみやげ", kana: "おみやげ", romaji: "omiyage", vi: "quà (mang đến)", type: "n" },
            { jp: "リビング", kana: "リビング", romaji: "ribingu", vi: "phòng khách", type: "n" },
            { jp: "むすこ", kana: "むすこ", romaji: "musuko", vi: "con trai (của mình)", type: "n" },
            { jp: "むすめ", kana: "むすめ", romaji: "musume", vi: "con gái (của mình)", type: "n" },
            { jp: "おねえちゃん", kana: "おねえちゃん", romaji: "oneechan", vi: "chị (gọi thân mật)", type: "n" },
            { jp: "おにいちゃん", kana: "おにいちゃん", romaji: "oniichan", vi: "anh (gọi thân mật)", type: "n" },
            { jp: "しゅじん", kana: "しゅじん", romaji: "shujin", vi: "chồng (của mình)", type: "n" },
            { jp: "家内", kana: "かない", romaji: "kanai", vi: "vợ (của mình)", type: "n" },
            { jp: "ご主人", kana: "ごしゅじん", romaji: "goshujin", vi: "chồng (của người khác)", type: "n" },
            { jp: "おくさん", kana: "おくさん", romaji: "okusan", vi: "vợ (của người khác)", type: "n" },
            { jp: "よぶ", kana: "よぶ", romaji: "yobu", vi: "gọi, mời", type: "v" },
            { jp: "つうやく", kana: "つうやく", romaji: "tsuuyaku", vi: "phiên dịch", type: "n" },
            { jp: "たすかる", kana: "たすかる", romaji: "tasukaru", vi: "được giúp, đỡ khổ", type: "v" },
            { jp: "思い出", kana: "おもいで", romaji: "omoide", vi: "kỷ niệm", type: "n" },
            { jp: "ごちそうになる", kana: "ごちそうになる", romaji: "gochisoo ni naru", vi: "được mời ăn", type: "expr" },
            { jp: "ごちそうさまでした", kana: "ごちそうさまでした", romaji: "gochisoosama deshita", vi: "Cảm ơn vì bữa ăn", type: "expr" },
            { jp: "おれい", kana: "おれい", romaji: "oree", vi: "lời cảm ơn", type: "n" },
            { jp: "なつかしい", kana: "なつかしい", romaji: "natsukashii", vi: "gợi nhớ, hoài niệm", type: "adj-i" },
            { jp: "ホームステイ", kana: "ホームステイ", romaji: "hoomusutei", vi: "ở nhà dân (homestay)", type: "n" },
            { jp: "ふつうたい", kana: "ふつうたい", romaji: "futsuutai", vi: "thể thường", type: "n" },
            { jp: "ていねいたい", kana: "ていねいたい", romaji: "teeneetai", vi: "thể lịch sự", type: "n" }
          ],
          grammar: [
            {
              pattern: "N (người) は／が V-てくれます",
              meaning: "N làm V cho tôi (ơn)",
              explain: "Dùng khi người khác làm gì đó cho mình (hoặc người thân của mình) và mình biết ơn. Chủ thể hành động là người khác (が), người nhận là 「私」 thường được lược. Quá khứ: 〜てくれました.",
              examples: [
                { jp: "アニスさんが家によんでくれました。", vi: "Anis đã mời tôi đến nhà." },
                { jp: "母が料理を作ってくれました。", vi: "Mẹ đã nấu ăn cho tôi." },
                { jp: "友だちが駅まで送ってくれました。", vi: "Bạn đã đưa tôi ra ga." }
              ]
            },
            {
              pattern: "N (người) に V-てもらいます",
              meaning: "Tôi được N làm V cho / nhờ N làm V",
              explain: "Chủ ngữ là người nhận ơn (私, thường lược), người làm hành động đứng trước に. Nghĩa gần với 〜てくれます nhưng nhấn mạnh phía người nhận 「được/nhờ ai làm」.",
              examples: [
                { jp: "アニスさんにつうやくをしてもらいました。", vi: "Tôi được Anis phiên dịch cho." },
                { jp: "ホストファミリーに町をあんないしてもらいました。", vi: "Tôi được gia đình chủ nhà dẫn đi thăm thành phố." },
                { jp: "先生に作文をなおしてもらいました。", vi: "Tôi nhờ thầy sửa bài văn." }
              ]
            },
            {
              pattern: "Thể lịch sự / thể thường (1)",
              meaning: "ていねいたい／ふつうたい",
              explain: "Cùng một nội dung có thể nói ở thể lịch sự (〜ます／〜です, với người chưa thân, lớn tuổi) hoặc thể thường (dạng từ điển, た形, với bạn bè, gia đình). Thể thường ở cuối câu hay đi với ね, よ. Ví dụ: たすかりました ↔ たすかった; 旅行しましたね ↔ 旅行したね.",
              examples: [
                { jp: "親切な人が多くてたすかりました。", vi: "Nhiều người tốt bụng nên tôi đỡ khổ lắm. (lịch sự)" },
                { jp: "家族でよく旅行したね。", vi: "Cả nhà hay đi du lịch nhỉ. (thường)" },
                { jp: "日本の家はせまかった。でも、楽しかったよ。", vi: "Nhà ở Nhật chật. Nhưng vui lắm đấy. (thường)" }
              ]
            },
            {
              pattern: "むすこの〜です / 〜、おねえちゃんは？",
              meaning: "Giới thiệu gia đình với khách & gọi người nhà",
              explain: "Giới thiệu con với khách: 「むすこのしょうです」 (con trai tôi, Sho). Khi gọi người trong nhà, dùng cách gọi theo vai: con gái lớn gọi là おねえちゃん, chồng gọi vợ là お母さん khi có con... Với khách, nói về chồng/vợ mình dùng しゅじん／家内 (hoặc 夫／妻), về chồng/vợ người khác dùng ご主人／おくさん.",
              examples: [
                { jp: "むすこのしょうです。しょう、おねえちゃんは？", vi: "Đây là con trai tôi, Sho. Sho, chị đâu rồi?" },
                { jp: "こちらは家内のゆきです。", vi: "Đây là vợ tôi, Yuki." },
                { jp: "おくさんはお元気ですか。", vi: "Vợ anh có khoẻ không?" }
              ]
            },
            {
              pattern: "約〜 / 〜観",
              meaning: "Khoảng ... / ...quan (cách nhìn)",
              explain: "「約」 đặt trước số lượng = khoảng (約6年間 = khoảng 6 năm). 「〜観」 gắn sau danh từ tạo nghĩa quan điểm: 人生観 (nhân sinh quan), 結婚観 (quan niệm về hôn nhân).",
              examples: [
                { jp: "私は約6年間、日本に住んでいました。", vi: "Tôi đã sống ở Nhật khoảng 6 năm." },
                { jp: "海外の生活で、人生観がかわりました。", vi: "Cuộc sống ở nước ngoài đã thay đổi nhân sinh quan của tôi." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "どうぞおあがりください", vi: "Mời anh vào nhà" },
            lines: [
              { s: "山本", jp: "いらっしゃい。どうぞおあがりください。", vi: "Chào mừng. Mời anh vào." },
              { s: "ホセ", jp: "おじゃまします。これ、つまらないものですが。", vi: "Xin phép làm phiền. Đây là chút quà mọn." },
              { s: "山本", jp: "ありがとうございます。こちらへどうぞ。リビングです。おかけください。", vi: "Cảm ơn anh. Mời đi lối này. Đây là phòng khách. Mời ngồi." },
              { s: "ホセ", jp: "広くて明るいへやですね。", vi: "Phòng rộng và sáng quá." },
              { s: "山本", jp: "しょう、ちょっと来て。むすこのしょうです。しょう、おねえちゃんは？", vi: "Sho, lại đây chút. Đây là con trai tôi, Sho. Sho, chị đâu?" },
              { s: "しょう", jp: "へやで勉強してる。こんにちは。", vi: "Chị đang học trong phòng. Cháu chào chú." },
              { s: "ホセ", jp: "こんにちは。ホセです。よろしくね。", vi: "Chào cháu. Chú là Jose. Rất vui được gặp." },
              { s: "山本", jp: "ホセさんは、日本に来る前、どこに住んでいましたか。", vi: "Trước khi đến Nhật, anh Jose sống ở đâu?" },
              { s: "ホセ", jp: "約3年間、オーストラリアに住んでいました。親切な人が多くてたすかりました。", vi: "Tôi sống ở Úc khoảng 3 năm. Nhiều người tốt bụng nên tôi đỡ vất vả lắm." },
              { s: "山本", jp: "そうですか。今日はゆっくりしていってくださいね。家内が料理を作ってくれましたから。", vi: "Vậy à. Hôm nay anh cứ thong thả nhé. Vợ tôi đã nấu đồ ăn rồi." },
              { s: "ホセ", jp: "ありがとうございます。楽しみです。", vi: "Cảm ơn. Tôi rất mong chờ." }
            ]
          },
          reading: {
            title: { jp: "友だちの家を訪問した日", vi: "Ngày tôi đến thăm nhà bạn" },
            jp: "先週の土曜日、日本人の友だちのアニスさんが、家によんでくれました。\n日本の家を訪問するのははじめてだったので、少しきんちょうしました。\n住所がわからなくて、アニスさんに駅までむかえに来てもらいました。\n玄関で「おじゃまします」と言って、くつをぬぎました。\nアニスさんのお母さんが、おすしとてんぷらを作ってくれました。とてもおいしかったです。\nアニスさんのおばあさんは私の日本語がわからないとき、アニスさんにつうやくをしてもらいました。\nみんなとても親切で、家族のように話してくれました。\n私は約2年前に国を出て、日本に来ました。さびしいときもありましたが、この日はなつかしい家族の時間を思い出しました。\n帰るとき、お母さんがおかしをたくさんくれました。本当に楽しい一日でした。\n今度は、私の国の料理を作って、アニスさんの家族をしょうたいしたいと思います。",
            vi: "Thứ bảy tuần trước, Anis, người bạn Nhật, đã mời tôi đến nhà.\nĐây là lần đầu tôi đến thăm nhà người Nhật nên hơi hồi hộp.\nTôi không biết địa chỉ nên nhờ Anis ra ga đón.\nỞ cửa tôi nói 「Ojama shimasu」 rồi cởi giày.\nMẹ của Anis đã làm sushi và tempura cho tôi. Rất ngon.\nKhi bà của Anis không hiểu tiếng Nhật của tôi, tôi nhờ Anis phiên dịch.\nMọi người đều rất tử tế, trò chuyện với tôi như người nhà.\nTôi rời nước mình khoảng 2 năm trước để đến Nhật. Có lúc cũng buồn, nhưng ngày hôm đó tôi nhớ lại những khoảnh khắc ấm áp bên gia đình.\nLúc về, mẹ Anis cho tôi rất nhiều bánh kẹo. Thật là một ngày vui.\nLần tới tôi muốn nấu món nước mình và mời gia đình Anis."
          },
          kanji: [
            { k: "住", on: "ジュウ", kun: "す-む", vi: "ở, sống", ex: "住所（じゅうしょ）: địa chỉ" },
            { k: "所", on: "ショ", kun: "ところ", vi: "nơi", ex: "住所（じゅうしょ）: địa chỉ" },
            { k: "訪", on: "ホウ", kun: "たず-ねる、おとず-れる", vi: "thăm", ex: "訪問（ほうもん）: thăm viếng" },
            { k: "問", on: "モン", kun: "と-う", vi: "hỏi", ex: "訪問（ほうもん）、問題（もんだい）" },
            { k: "経", on: "ケイ", kun: "へ-る", vi: "kinh, trải qua", ex: "経験（けいけん）: kinh nghiệm" },
            { k: "験", on: "ケン", kun: "", vi: "nghiệm, thử", ex: "経験（けいけん）: kinh nghiệm" },
            { k: "親", on: "シン", kun: "おや、した-しい", vi: "thân, cha mẹ", ex: "親切（しんせつ）: tử tế" },
            { k: "切", on: "セツ", kun: "き-る", vi: "cắt, thiết", ex: "親切（しんせつ）: tử tế" },
            { k: "座", on: "ザ", kun: "すわ-る", vi: "ngồi", ex: "座る（すわる）: ngồi" },
            { k: "立", on: "リツ", kun: "た-つ", vi: "đứng", ex: "立つ（たつ）: đứng" },
            { k: "観", on: "カン", kun: "", vi: "quan, nhìn", ex: "人生観（じんせいかん）: nhân sinh quan" },
            { k: "約", on: "ヤク", kun: "", vi: "khoảng, ước", ex: "約6年間（やくろくねんかん）: khoảng 6 năm" }
          ],
          quiz: [
            { q: "Khi bước vào nhà người khác, bạn nói:", options: ["おじゃまします", "いらっしゃい", "おかけください", "ごちそうさま"], answer: 0, explain: "おじゃまします = xin phép làm phiền (khách nói khi vào nhà)." },
            { q: "「アニスさん___家によんでくれました。」", options: ["が", "に", "を", "で"], answer: 0, explain: "N が V-てくれます: người làm ơn đứng với が." },
            { q: "「アニスさん___つうやくをしてもらいました。」", options: ["に", "が", "は", "を"], answer: 0, explain: "N に V-てもらいます: người mình nhờ đứng với に." },
            { q: "Khi nói với khách về chồng mình, dùng từ nào?", options: ["しゅじん", "ご主人", "お父さん", "おくさん"], answer: 0, explain: "しゅじん (hoặc 夫) = chồng của mình; ご主人 = chồng của người khác." },
            { q: "Câu 「家族でよく旅行したね。」 là thể gì?", options: ["Thể thường", "Thể lịch sự", "Thể kính ngữ", "Thể mệnh lệnh"], answer: 0, explain: "した (thay vì しました) + ね là thể thường, nói với người thân." },
            { q: "「約6年間」 nghĩa là:", options: ["khoảng 6 năm", "đúng 6 năm", "hơn 6 năm", "6 năm trước"], answer: 0, explain: "約 = khoảng, xấp xỉ." },
            { q: "「経験」 đọc là:", options: ["けいけん", "けいげん", "きょうけん", "けんけい"], answer: 0, explain: "経験 = けいけん: kinh nghiệm." },
            { q: "「親切な人が多くてたすかりました。」 nghĩa là:", options: ["Nhiều người tốt bụng nên tôi đỡ khổ", "Người thân giúp tôi nhiều", "Tôi đã giúp nhiều người tốt", "Nhiều người cần giúp"], answer: 0, explain: "たすかる = được giúp, đỡ vất vả." }
          ]
        }
      ]
    },

    /* ===================== TOPIC 5 ===================== */
    {
      num: 5,
      title: { jp: "ことばを学ぶ楽しみ", vi: "Niềm vui học ngôn ngữ", en: "The pleasure of learning other languages" },
      culture: {
        title: "外国人の友だちがことばの使い方をまちがえたとき",
        vi: "Khi bạn nước ngoài dùng sai từ, người Nhật thường không sửa thẳng giữa câu chuyện mà nhắc lại cách nói đúng một cách tự nhiên trong câu trả lời, hoặc chỉ sửa khi được hỏi. Nếu muốn sửa, nên nói nhẹ 「〜のほうが自然ですよ」."
      },
      lessons: [
        {
          num: 5,
          title: { jp: "ことばを学ぶ楽しみ", romaji: "Kotoba o manabu tanoshimi", vi: "Niềm vui học ngôn ngữ" },
          cando: [
            "Nói về cách học ngoại ngữ. (A2)",
            "Nói về niềm vui khi học ngoại ngữ trong lớp. (B1)",
            "Đọc bài viết trên web, hiểu cách học tiếng Nhật ở nước ngoài. (A2)",
            "Đọc email của bạn, hiểu kinh nghiệm học ngoại ngữ và cảm xúc hiện tại của người đó. (B1)"
          ],
          vocab: [
            { jp: "学ぶ", kana: "まなぶ", romaji: "manabu", vi: "học (tiếp thu)", type: "v" },
            { jp: "習う", kana: "ならう", romaji: "narau", vi: "học (có người dạy)", type: "v" },
            { jp: "計画", kana: "けいかく", romaji: "keekaku", vi: "kế hoạch", type: "n" },
            { jp: "自信", kana: "じしん", romaji: "jishin", vi: "tự tin", type: "n" },
            { jp: "方法", kana: "ほうほう", romaji: "hoohoo", vi: "phương pháp", type: "n" },
            { jp: "目的", kana: "もくてき", romaji: "mokuteki", vi: "mục đích", type: "n" },
            { jp: "難しい", kana: "むずかしい", romaji: "muzukashii", vi: "khó", type: "adj-i" },
            { jp: "通じる", kana: "つうじる", romaji: "tsuujiru", vi: "truyền đạt được, hiểu nhau", type: "v" },
            { jp: "初級", kana: "しょきゅう", romaji: "shokyuu", vi: "sơ cấp", type: "n" },
            { jp: "中級", kana: "ちゅうきゅう", romaji: "chuukyuu", vi: "trung cấp", type: "n" },
            { jp: "上級", kana: "じょうきゅう", romaji: "jookyuu", vi: "cao cấp", type: "n" },
            { jp: "せっきょくてき", kana: "せっきょくてき", romaji: "sekkyokuteki", vi: "tích cực, chủ động", type: "adj-na" },
            { jp: "会話", kana: "かいわ", romaji: "kaiwa", vi: "hội thoại", type: "n" },
            { jp: "聞きとる", kana: "ききとる", romaji: "kikitoru", vi: "nghe hiểu, nghe bắt được", type: "v" },
            { jp: "ニュース", kana: "ニュース", romaji: "nyuusu", vi: "tin tức", type: "n" },
            { jp: "チャット", kana: "チャット", romaji: "chatto", vi: "chat", type: "n" },
            { jp: "試験", kana: "しけん", romaji: "shiken", vi: "kỳ thi", type: "n" },
            { jp: "せいせき", kana: "せいせき", romaji: "seeseki", vi: "thành tích, điểm", type: "n" },
            { jp: "卒業する", kana: "そつぎょうする", romaji: "sotsugyoo-suru", vi: "tốt nghiệp", type: "v" },
            { jp: "留学する", kana: "りゅうがくする", romaji: "ryuugaku-suru", vi: "du học", type: "v" },
            { jp: "つづける", kana: "つづける", romaji: "tsuzukeru", vi: "tiếp tục", type: "v" },
            { jp: "つづく", kana: "つづく", romaji: "tsuzuku", vi: "kéo dài, duy trì", type: "v" },
            { jp: "単語", kana: "たんご", romaji: "tango", vi: "từ vựng", type: "n" },
            { jp: "発音", kana: "はつおん", romaji: "hatsuon", vi: "phát âm", type: "n" },
            { jp: "文法", kana: "ぶんぽう", romaji: "bunpoo", vi: "ngữ pháp", type: "n" },
            { jp: "アプリ", kana: "アプリ", romaji: "apuri", vi: "ứng dụng", type: "n" },
            { jp: "クラスメート", kana: "クラスメート", romaji: "kurasumeeto", vi: "bạn cùng lớp", type: "n" },
            { jp: "まちがえる", kana: "まちがえる", romaji: "machigaeru", vi: "nhầm, sai", type: "v" },
            { jp: "なおす", kana: "なおす", romaji: "naosu", vi: "sửa", type: "v" },
            { jp: "はずかしい", kana: "はずかしい", romaji: "hazukashii", vi: "xấu hổ", type: "adj-i" },
            { jp: "うれしい", kana: "うれしい", romaji: "ureshii", vi: "vui", type: "adj-i" },
            { jp: "楽しみ", kana: "たのしみ", romaji: "tanoshimi", vi: "niềm vui, điều mong đợi", type: "n" },
            { jp: "ドラマ", kana: "ドラマ", romaji: "dorama", vi: "phim truyền hình", type: "n" },
            { jp: "字幕", kana: "じまく", romaji: "jimaku", vi: "phụ đề", type: "n" },
            { jp: "何時間も", kana: "なんじかんも", romaji: "nanjikan mo", vi: "nhiều tiếng đồng hồ", type: "expr" }
          ],
          grammar: [
            {
              pattern: "V-(よ)うと思っています",
              meaning: "Tôi định sẽ V (ý định)",
              explain: "Thể ý chí (意向形): nhóm 1 đổi âm cuối sang hàng お + う (行く→行こう); nhóm 2 bỏ る + よう (食べる→食べよう); する→しよう, 来る→来よう. 「〜と思っています」 diễn tả ý định đã có từ trước và đang giữ; 「〜と思います」 là quyết định ngay lúc nói.",
              examples: [
                { jp: "大学を卒業したら、日本に留学しようと思っています。", vi: "Sau khi tốt nghiệp đại học, tôi định đi du học Nhật." },
                { jp: "来年、日本語能力試験を受けようと思っています。", vi: "Năm sau tôi định thi năng lực tiếng Nhật." },
                { jp: "毎日30分、単語を覚えようと思います。", vi: "Tôi sẽ học từ vựng 30 phút mỗi ngày." }
              ]
            },
            {
              pattern: "V-そうです / V-そうな N (khả năng, dự đoán)",
              meaning: "Có vẻ sẽ V / có vẻ V được",
              explain: "Gắn vào thể ます bỏ ます: とれる→とれそうです (có vẻ lấy được), 読める→読めそうな本 (quyển sách có vẻ đọc được). Diễn tả dự đoán dựa trên tình hình hiện tại. Khác với 「〜そうです」 nghe nói (gắn vào thể thường).",
              examples: [
                { jp: "つぎの試験は、いいせいせきがとれそうです。", vi: "Kỳ thi tới có vẻ sẽ đạt điểm tốt." },
                { jp: "私にも読めそうな本をさがしています。", vi: "Tôi đang tìm cuốn sách mà tôi cũng có vẻ đọc được." },
                { jp: "この文法は、すぐ使えそうです。", vi: "Ngữ pháp này có vẻ dùng được ngay." }
              ]
            },
            {
              pattern: "(số lượng) + も",
              meaning: "Những ... (nhấn mạnh nhiều)",
              explain: "Thêm も sau số lượng để nhấn mạnh rằng lượng đó là nhiều: 3時間も (những 3 tiếng), 何時間も (nhiều tiếng đồng hồ). Với từ nghi vấn + も (何時間も, 何回も) nghĩa là 「rất nhiều ...」.",
              examples: [
                { jp: "きのうは3時間もチャットをしました。", vi: "Hôm qua tôi chat những 3 tiếng." },
                { jp: "チャットは楽しいので、何時間もやります。", vi: "Chat vui nên tôi làm nhiều tiếng liền." },
                { jp: "この単語は何回も書いて覚えました。", vi: "Từ này tôi viết nhiều lần để nhớ." }
              ]
            },
            {
              pattern: "V-るようにしています / V-るようになりました / V-るように、〜",
              meaning: "Cố gắng V (thói quen) / Đã trở nên V được / Để có thể V",
              explain: "「〜ようにしています」: cố gắng duy trì thói quen. 「〜ようになりました」: thay đổi từ không làm được → làm được (dùng với thể khả năng). 「〜ように、〜」: mục đích (để có thể...).",
              examples: [
                { jp: "せっきょくてきに英語を話すようにしています。", vi: "Tôi cố gắng chủ động nói tiếng Anh." },
                { jp: "はやい会話も聞きとれるようになりました。", vi: "Tôi đã nghe được cả hội thoại nhanh." },
                { jp: "上手になれるように、毎日英語のニュースを見ています。", vi: "Để giỏi lên, tôi xem tin tức tiếng Anh mỗi ngày." }
              ]
            },
            {
              pattern: "Thể lịch sự / thể thường (2): 〜ています ↔ 〜てる",
              meaning: "つづいてますね ↔ つづいてるね",
              explain: "Trong hội thoại, 「〜ている」 thường rút gọn thành 「〜てる」. Thể lịch sự: つづいて(い)ますね; thể thường: つづいてるね. Khi nói với bạn thân chuyển cả câu sang thể thường, kèm ね／よ để giữ giọng thân thiện.",
              examples: [
                { jp: "日本語の学校、つづいてますね。", vi: "Anh vẫn đi học tiếng Nhật đều nhỉ. (lịch sự)" },
                { jp: "英語の学校、つづいてるね。", vi: "Cậu vẫn đi học tiếng Anh đều nhỉ. (thường)" },
                { jp: "今、何してる？――単語を覚えてるよ。", vi: "Đang làm gì đấy? ― Đang học từ vựng." }
              ]
            }
          ],
          dialogue: {
            title: { jp: "どうやって勉強していますか", vi: "Bạn học như thế nào?" },
            lines: [
              { s: "中村", jp: "ジョイさん、日本語の学校、つづいてますね。", vi: "Joy, cậu vẫn đi học tiếng Nhật đều nhỉ." },
              { s: "ジョイ", jp: "はい、もう2年になります。中村さんは英語、どうですか。", vi: "Vâng, được 2 năm rồi. Tiếng Anh của Nakamura thế nào?" },
              { s: "中村", jp: "まだまだです。何かいい方法がありますか。", vi: "Vẫn còn kém lắm. Có phương pháp nào hay không?" },
              { s: "ジョイ", jp: "私は、せっきょくてきに日本語を話すようにしています。まちがえてもだいじょうぶです。", vi: "Mình cố gắng chủ động nói tiếng Nhật. Sai cũng không sao." },
              { s: "中村", jp: "なるほど。ほかには？", vi: "Ra vậy. Còn gì nữa không?" },
              { s: "ジョイ", jp: "毎日ニュースを見ています。最近、はやい会話も聞きとれるようになりました。", vi: "Mình xem tin tức mỗi ngày. Gần đây mình nghe được cả hội thoại nhanh rồi." },
              { s: "中村", jp: "すごいですね。私は英語で友だちとチャットしています。きのうは3時間もしました。", vi: "Giỏi quá. Mình thì chat với bạn bằng tiếng Anh. Hôm qua chat những 3 tiếng." },
              { s: "ジョイ", jp: "3時間も！楽しいから、つづけられますね。", vi: "Những 3 tiếng! Vì vui nên mới duy trì được nhỉ." },
              { s: "中村", jp: "ええ。来年、イギリスに留学しようと思っているんです。", vi: "Ừ. Năm sau mình định đi du học Anh." },
              { s: "ジョイ", jp: "いいですね。中村さんなら、いいせいせきがとれそうです。", vi: "Hay quá. Nakamura thì chắc sẽ đạt điểm tốt." },
              { s: "中村", jp: "ありがとう。おたがい、がんばりましょう。", vi: "Cảm ơn. Cùng cố gắng nhé." }
            ]
          },
          reading: {
            title: { jp: "友だちからのメール", vi: "Email từ bạn" },
            jp: "ジョイさん、お元気ですか。\n日本語の勉強はつづいていますか。私は今も毎週、フランス語のクラスに行っています。\nはじめたとき、発音が難しくて、ぜんぜん通じませんでした。はずかしくて、話すのがこわかったです。\nでも、先生が「まちがえてもいいから、せっきょくてきに話してください」と言ってくれました。\nそれから、クラスメートとフランス語でチャットをするようにしました。楽しいので、何時間もやってしまいます。\n今は、フランス語のドラマが字幕なしで少しわかるようになりました。\nつぎの試験は、いいせいせきがとれそうです。初級はもう終わって、来月から中級に入ります。\n卒業したら、フランスに留学しようと思っています。\nことばを学ぶのは大変ですが、通じたときのうれしさは最高です。\nジョイさんも、がんばってください。またメールしますね。\n\nまい",
            vi: "Joy, bạn khoẻ không?\nViệc học tiếng Nhật vẫn tiếp tục chứ? Mình vẫn đi lớp tiếng Pháp mỗi tuần.\nLúc mới bắt đầu, phát âm khó nên chẳng ai hiểu mình. Xấu hổ, sợ nói lắm.\nNhưng cô giáo nói 「Sai cũng được, hãy chủ động nói」.\nTừ đó mình cố gắng chat tiếng Pháp với bạn cùng lớp. Vui nên làm cả mấy tiếng liền.\nGiờ mình đã hiểu được chút ít phim Pháp không phụ đề.\nKỳ thi tới có vẻ sẽ đạt điểm tốt. Sơ cấp đã xong, tháng sau vào trung cấp.\nTốt nghiệp xong mình định đi du học Pháp.\nHọc ngôn ngữ vất vả nhưng niềm vui khi được hiểu là tuyệt nhất.\nJoy cũng cố lên nhé. Mình sẽ gửi email lại.\n\nMai"
          },
          kanji: [
            { k: "計", on: "ケイ", kun: "はか-る", vi: "tính, kế", ex: "計画（けいかく）: kế hoạch" },
            { k: "画", on: "カク、ガ", kun: "", vi: "hoạch, vẽ", ex: "計画（けいかく）: kế hoạch" },
            { k: "自", on: "ジ", kun: "みずか-ら", vi: "tự", ex: "自信（じしん）: tự tin" },
            { k: "信", on: "シン", kun: "", vi: "tin", ex: "自信（じしん）: tự tin" },
            { k: "方", on: "ホウ", kun: "かた", vi: "phương, cách", ex: "方法（ほうほう）: phương pháp" },
            { k: "法", on: "ホウ", kun: "", vi: "pháp", ex: "方法（ほうほう）、文法（ぶんぽう）" },
            { k: "目", on: "モク", kun: "め", vi: "mắt, mục", ex: "目的（もくてき）: mục đích" },
            { k: "的", on: "テキ", kun: "", vi: "đích, mang tính", ex: "目的（もくてき）: mục đích" },
            { k: "難", on: "ナン", kun: "むずか-しい", vi: "khó", ex: "難しい（むずかしい）: khó" },
            { k: "通", on: "ツウ", kun: "つう-じる、とお-る", vi: "thông", ex: "通じる（つうじる）: truyền đạt được" },
            { k: "習", on: "シュウ", kun: "なら-う", vi: "học, tập", ex: "習う（ならう）: học" },
            { k: "学", on: "ガク", kun: "まな-ぶ", vi: "học", ex: "学ぶ（まなぶ）: học" },
            { k: "級", on: "キュウ", kun: "", vi: "cấp", ex: "初級（しょきゅう）、中級（ちゅうきゅう）、上級（じょうきゅう）" }
          ],
          quiz: [
            { q: "Thể ý chí của 「留学する」 là:", options: ["留学しよう", "留学すろう", "留学しろう", "留学せよう"], answer: 0, explain: "する → しよう." },
            { q: "「大学を卒業したら、日本に留学しよう___。」 (định làm, ý định sẵn có)", options: ["と思っています", "と言います", "そうです", "ようにします"], answer: 0, explain: "V-(よ)うと思っています = có ý định từ trước." },
            { q: "「いいせいせきがとれ___です。」 (có vẻ sẽ đạt được)", options: ["そう", "よう", "らしい", "みたい"], answer: 0, explain: "Thể ます bỏ ます + そうです: とれそうです." },
            { q: "「きのうは3時間___チャットをしました。」 (những 3 tiếng)", options: ["も", "で", "に", "だけ"], answer: 0, explain: "Số lượng + も nhấn mạnh nhiều." },
            { q: "「通じる」 nghĩa là:", options: ["truyền đạt được, hiểu nhau", "đi qua", "thông báo", "học"], answer: 0, explain: "通じる (つうじる) = lời nói truyền đạt được đến người nghe." },
            { q: "「はやい会話も聞きとれる___なりました。」", options: ["ように", "ために", "そうに", "ことに"], answer: 0, explain: "V (khả năng) + ようになりました: đã trở nên làm được." },
            { q: "Dạng thể thường của 「つづいてますね」 là:", options: ["つづいてるね", "つづいたね", "つづくね", "つづきますね"], answer: 0, explain: "〜て(い)ます → 〜てる + ね." },
            { q: "「初級」 đọc là:", options: ["しょきゅう", "はつきゅう", "しょうきゅう", "しょくきゅう"], answer: 0, explain: "初級 = しょきゅう: sơ cấp." }
          ]
        }
      ]
    }
  ]
});
