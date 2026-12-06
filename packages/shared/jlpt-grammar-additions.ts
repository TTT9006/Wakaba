import type { Exercise, LessonContent } from './content';

export type AdditionalGrammarSpec = {
  id: string;
  pattern: string;
  title: string;
  level: 'N5' | 'N4' | 'N3' | 'N2';
  position: number;
  meaning: string;
  formation: string;
  explanation: string;
  notes: string;
  mistake: string;
  related: string[];
  examples: {
    ja: string;
    kana: string;
    vi: string;
    readings?: Record<string, string>;
  }[];
  exercises: Exercise[];
};

export const additionalGrammarSpecs: AdditionalGrammarSpec[] = [
  {
    "id": "jlpt-n5-tekara",
    "pattern": "〜てから",
    "title": "Sau khi làm gì đó",
    "level": "N5",
    "position": 37,
    "meaning": "【Dạng 1】Kể trình tự bắt buộc phải làm xong hẳn việc trước rồi mới chuyển sang việc tiếp theo\n【Dạng 2】Đánh dấu cột mốc thay đổi hẳn cuộc sống kể từ sau khi một biến cố xảy ra",
    "formation": "【Dạng 1】Động từ thể て + から、Hành động tiếp theo\n【Dạng 2】Vて + からというもの (Mở rộng nâng cao)",
    "explanation": "Khác với việc chỉ kể bâng quơ chuyện này xảy ra sau chuyện kia, mẫu này nhấn mạnh bước trước là điều kiện mở đường cho bước sau — xong xuôi hẳn A rồi mới bắt tay vào làm B. Ngoài ra trong thực tế, người Nhật còn dùng nó để kể lại một bước ngoặt làm thay đổi hẳn thói quen hay hoàn cảnh sau đó.",
    "notes": "Chú thích phân biệt: Khác với 〜たあとで (chỉ đơn thuần nói việc A xong rồi đến việc B bất kể thời gian xa hay gần), 〜てから nhấn mạnh tính liên tục và điều kiện tiên quyết: phải làm xong A rồi mới làm B.",
    "mistake": "Không chia động từ trước から ở thể quá khứ (sai: 食べたから寝ます với nghĩa sau khi ăn; phải dùng 食べてから寝ます).",
    "related": [
      "mnn-14",
      "mnn-16",
      "jlpt-n5-maeni"
    ],
    "examples": [
      {
        "ja": "電源コードを抜いてから、扇風機の羽根を掃除します。",
        "kana": "でんげんこーどをぬいてから、せんぷうきのはねをそうじします。",
        "vi": "Rút phích cắm điện ra hẳn rồi tôi mới vệ sinh cánh quạt.",
        "readings": {
          "電源": "でんげん",
          "抜いて": "ぬいて",
          "扇風機": "せんぷうき",
          "羽根": "はね",
          "掃除": "そうじ"
        }
      },
      {
        "ja": "メールの内容を二回読み返してから送信ボタンを押しました。",
        "kana": "めーるのないようをにかいよみかえしてからそうしんぼたんをおしました。",
        "vi": "Đọc kỹ nội dung email lại hai lượt rồi tôi mới bấm nút gửi.",
        "readings": {
          "内容": "ないよう",
          "二回": "にかい",
          "読み返して": "よみかえして",
          "送信": "そうしん",
          "押しました": "おしました"
        }
      },
      {
        "ja": "子どもが生まれてからというもの、毎週末は家族で公園へ出かけるようになりました。",
        "kana": "こどもがうまれてからというもの、まいしゅうまつはかぞくでこうえんへでかけるようになりました。",
        "vi": "Kể từ khi sinh con tới giờ, cuối tuần nào cả nhà cũng ra công viên dạo chơi.",
        "readings": {
          "子ども": "こども",
          "生まれて": "うまれて",
          "毎週末": "まいしゅうまつ",
          "家族": "かぞく",
          "公園": "こうえん",
          "出かける": "でかける"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-tekara-1",
        "type": "choice",
        "prompt": "薬を ___ から寝てください。",
        "options": [
          "飲んで",
          "飲む",
          "飲んだ",
          "飲み"
        ],
        "answer": "飲んで",
        "explanation": "Mẫu câu \"sau khi\": Động từ thể て + から."
      },
      {
        "id": "jlpt-n5-tekara-2",
        "type": "fill",
        "prompt": "Điền từ nối: ご飯を食べて ___ 、歯を磨きます。",
        "answer": "から",
        "explanation": "Ăn cơm xong rồi đánh răng: Vて + から."
      },
      {
        "id": "jlpt-n5-tekara-3",
        "type": "order",
        "prompt": "Sắp xếp: Sau khi làm việc xong thì về nhà.",
        "options": [
          "仕事を",
          "終えてから",
          "家に",
          "帰ります"
        ],
        "answer": "仕事を終えてから家に帰ります",
        "explanation": "Thứ tự: Vてから + vế câu tiếp theo."
      },
      {
        "id": "jlpt-n5-tekara-4",
        "type": "choice",
        "prompt": "Chọn câu diễn đạt đúng: \"Sau khi tắm xong thì tôi uống sữa.\"",
        "options": [
          "シャワーを浴びてから牛乳を飲みます",
          "シャワーを浴びるから牛乳を飲みます",
          "シャワーを浴びたから牛乳を飲みます",
          "シャワーを浴びから牛乳を飲みます"
        ],
        "answer": "シャワーを浴びてから牛乳を飲みます",
        "explanation": "Động từ 浴びます chuyển sang thể て là 浴びて + から."
      },
      {
        "id": "jlpt-n5-tekara-5",
        "type": "fill",
        "prompt": "Chia động từ「見ます」sang thể thích hợp: 説明書を ___ から使ってください。",
        "answer": "見て",
        "explanation": "見ます thể て là 見て + から (Sau khi xem sách hướng dẫn)."
      },
      {
        "id": "jlpt-n5-tekara-6",
        "type": "order",
        "prompt": "Sắp xếp: Sau khi tốt nghiệp đại học, tôi sẽ đi làm.",
        "options": [
          "大学を",
          "卒業してから",
          "会社で",
          "働きます"
        ],
        "answer": "大学を卒業してから会社で働きます",
        "explanation": "Trật tự: 大学を卒業してから + 会社で働きます."
      },
      {
        "id": "jlpt-n5-tekara-7",
        "type": "choice",
        "prompt": "Câu nào sau đây dùng SAI thể trước「から」?",
        "options": [
          "靴を脱いだからのぼってください",
          "靴を脱いでからのぼってください",
          "手を洗ってから入ってください",
          "よく考えてから決めてください"
        ],
        "answer": "靴を脱いだからのぼってください",
        "explanation": "Trước から mang nghĩa sau khi phải là thể て, không được dùng thể quá khứ 脱いだ."
      },
      {
        "id": "jlpt-n5-tekara-8",
        "type": "fill",
        "prompt": "Điền từ vào chỗ trống: 日本へ来て ___ 、三年が経ちました。",
        "answer": "から",
        "explanation": "Kể từ khi đến Nhật: 来てから."
      },
      {
        "id": "jlpt-n5-tekara-9",
        "type": "choice",
        "prompt": "「先生に聞いてから答えます」nghĩa là gì?",
        "options": [
          "Sau khi hỏi thầy giáo tôi sẽ trả lời",
          "Vì thầy giáo hỏi nên tôi trả lời",
          "Tôi trả lời trước khi thầy giáo hỏi",
          "Tôi không trả lời thầy giáo"
        ],
        "answer": "Sau khi hỏi thầy giáo tôi sẽ trả lời",
        "explanation": "聞いてから: Sau khi hỏi."
      },
      {
        "id": "jlpt-n5-tekara-10",
        "type": "order",
        "prompt": "Sắp xếp: Hãy đọc kỹ rồi ký tên.",
        "options": [
          "サインしてください",
          "よく読んでから"
        ],
        "answer": "よく読んでからサインしてください",
        "explanation": "Trật tự: よく読んでから + サインしてください."
      }
    ]
  },
  {
    "id": "jlpt-n5-maeni",
    "pattern": "〜前に",
    "title": "Trước khi làm gì đó",
    "level": "N5",
    "position": 38,
    "meaning": "【Dạng 1】Nhắc việc cần tranh thủ làm xong trước khi bước vào một hoạt động khác\n【Dạng 2】Chốt mốc thời gian chuẩn bị trước một sự kiện hoặc lùi về một khoảng thời gian trước đây",
    "formation": "【Dạng 1】Động từ thể từ điển (Vる) + 前に\n【Dạng 2】Danh từ + の + 前に\n【Dạng 3】Khoảng thời gian + 前に (Ví dụ: 3年前に)",
    "explanation": "Rất tiện mỗi khi bạn muốn dặn dò ai đó hay tự nhắc mình chuẩn bị sẵn sàng một việc gì đó trước lúc hành động chính diễn ra, hoặc lùi ngược dòng thời gian kể lại chuyện xảy ra cách đây vài ngày, vài năm.",
    "notes": "Chú thích phân biệt: Động từ đứng trước 前に LUÔN LUÔN ở thể từ điển (thể nguyên dạng), bất kể câu ở quá khứ, hiện tại hay tương lai. Không chia thể quá khứ trước 前に.",
    "mistake": "Không dùng Vた + 前に (sai: 行った前に; đúng: 行く前に). Với danh từ phải có の (sai: 食事前に; đúng: 食事の前に).",
    "related": [
      "jlpt-n5-tekara",
      "mnn-18"
    ],
    "examples": [
      {
        "ja": "飛行機に乗る前に、水筒の中身を空にしておきます。",
        "kana": "ひこうきにのるまえに、すいとうのなかみをからにしておきます。",
        "vi": "Trước khi lên máy bay, tôi đổ hết nước trong bình giữ nhiệt đi đã.",
        "readings": {
          "飛行機": "ひこうき",
          "乗る": "のる",
          "前": "まえ",
          "水筒": "すいとう",
          "中身": "なかみ",
          "空": "から"
        }
      },
      {
        "ja": "結婚式の前に、両家の親族がレストランで顔を合わせました。",
        "kana": "けっこんしきのまえに、りょうけのしんぞくがれすとらんでかおをあわせました。",
        "vi": "Trước ngày cưới, họ hàng hai bên gia đình đã gặp mặt nhau tại nhà hàng.",
        "readings": {
          "結婚式": "けっこんしき",
          "前": "まえ",
          "両家": "りょうけ",
          "親族": "しんぞく",
          "顔": "かお",
          "合わせました": "あわせました"
        }
      },
      {
        "ja": "五年前に買った古い自転車が、まだ問題なく走ります。",
        "kana": "ごねんまえにかったふるいじてんしゃが、まだもんだいなくはしります。",
        "vi": "Chiếc xe đạp cũ mua từ năm năm trước tới giờ vẫn chạy ngon lành.",
        "readings": {
          "五年前": "ごねんまえ",
          "買った": "かった",
          "古い": "ふるい",
          "自転車": "じてんしゃ",
          "問題": "もんだい",
          "走ります": "はしります"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-maeni-1",
        "type": "choice",
        "prompt": "寝る ___ 日記を書きます。",
        "options": [
          "前に",
          "から",
          "あとで",
          "ときに"
        ],
        "answer": "前に",
        "explanation": "Trước khi đi ngủ: V từ điển + 前に."
      },
      {
        "id": "jlpt-n5-maeni-2",
        "type": "fill",
        "prompt": "Điền trợ từ nối với danh từ: 食事 ___ 前に手を洗います。",
        "answer": "の",
        "explanation": "Danh từ nối với 前に bằng trợ từ の: 食事の前に."
      },
      {
        "id": "jlpt-n5-maeni-3",
        "type": "order",
        "prompt": "Sắp xếp: Trước khi đi du lịch, tôi đổi tiền.",
        "options": [
          "旅行の前に",
          "お金を",
          "両替します"
        ],
        "answer": "旅行の前にお金を両替します",
        "explanation": "Trật tự: Danh từ + の前に + vế câu tiếp theo."
      },
      {
        "id": "jlpt-n5-maeni-4",
        "type": "choice",
        "prompt": "Chọn thể đúng của động từ: ご飯を ___ 前に、「いただきます」と言います。",
        "options": [
          "食べる",
          "食べた",
          "食べて",
          "食べ"
        ],
        "answer": "食べる",
        "explanation": "Trước 前に luôn là động từ thể từ điển (nguyên dạng): 食べる前に."
      },
      {
        "id": "jlpt-n5-maeni-5",
        "type": "fill",
        "prompt": "Điền từ thích hợp: 家を出る ___ 、鍵を確認してください。",
        "answer": "前に",
        "explanation": "Trước khi ra khỏi nhà: 出る前に."
      },
      {
        "id": "jlpt-n5-maeni-6",
        "type": "order",
        "prompt": "Sắp xếp: Hãy uống thuốc trước bữa ăn.",
        "options": [
          "薬を飲んでください",
          "食事の前に"
        ],
        "answer": "食事の前に薬を飲んでください",
        "explanation": "Trật tự: 食事の前に + 薬を飲んでください."
      },
      {
        "id": "jlpt-n5-maeni-7",
        "type": "choice",
        "prompt": "Câu nào sau đây chia động từ SAI trước「前に」?",
        "options": [
          "泳いだ前に準備運動をします",
          "泳ぐ前に準備運動をします",
          "運動の前に水を飲みます",
          "寝る前に歯を磨きます"
        ],
        "answer": "泳いだ前に準備運動をします",
        "explanation": "Sai vì dùng 泳いだ (thể quá khứ) trước 前に. Đúng phải là 泳ぐ前に."
      },
      {
        "id": "jlpt-n5-maeni-8",
        "type": "fill",
        "prompt": "Điền từ chỉ mốc thời gian: 彼は一時間 ___ に帰りました。",
        "answer": "前",
        "explanation": "Khoảng thời gian + 前に: Cách đây 1 tiếng."
      },
      {
        "id": "jlpt-n5-maeni-9",
        "type": "choice",
        "prompt": "「会議の前に資料をコピーしておきます」nghĩa là gì?",
        "options": [
          "Trước cuộc họp tôi sẽ photo sẵn tài liệu",
          "Sau cuộc họp tôi mới photo tài liệu",
          "Trong cuộc họp tôi photo tài liệu",
          "Vì có cuộc họp nên không photo tài liệu"
        ],
        "answer": "Trước cuộc họp tôi sẽ photo sẵn tài liệu",
        "explanation": "会議の前に: Trước cuộc họp."
      },
      {
        "id": "jlpt-n5-maeni-10",
        "type": "order",
        "prompt": "Sắp xếp: Hãy tắt đèn trước khi đi ngủ.",
        "options": [
          "電気を消してください",
          "寝る前に"
        ],
        "answer": "寝る前に電気を消してください",
        "explanation": "Trật tự: 寝る前に + 電気を消してください."
      }
    ]
  },
  {
    "id": "jlpt-n5-nagara",
    "pattern": "〜ながら",
    "title": "Vừa làm A vừa làm B",
    "level": "N5",
    "position": 43,
    "meaning": "【Dạng 1】Kể việc tranh thủ làm hai hành động song song cùng một lúc (việc chính nằm ở vế sau, việc phụ đi kèm ở vế trước)",
    "formation": "Động từ thể ます (bỏ ます) + ながら + Vế câu chính B",
    "explanation": "Khi muốn tả cảnh mình vừa nhâm nhi một thứ gì đó vừa làm việc chính, hoặc cảnh báo người khác đừng mải làm việc phụ mà mất tập trung vào việc chính đang làm, bạn ghép hai động tác lại bằng ながら.",
    "notes": "Chú thích phân biệt: Hai hành động phải do CÙNG MỘT NGƯỜI thực hiện. Vế sau ながら mang trọng tâm chính của câu nói.",
    "mistake": "Không dùng thể từ điển trước ながら (sai: 食べるながら; đúng: 食べながら).",
    "related": [
      "mnn-28"
    ],
    "examples": [
      {
        "ja": "ラジオの天気予報を聴きながら、朝の弁当を詰めています。",
        "kana": "らじおのてんきよほうをききながら、あさのべんとうをつめています。",
        "vi": "Tôi vừa nghe dự báo thời tiết trên đài vừa xếp đồ ăn vào hộp cơm sáng.",
        "readings": {
          "天気予報": "てんきよほう",
          "聴き": "きき",
          "朝": "あさ",
          "弁当": "べんとう",
          "詰めて": "つめて"
        }
      },
      {
        "ja": "景色の良い遊覧船から、海を眺めながら海鮮丼を味わいました。",
        "kana": "けしきのよいゆうらんせんから、うみをながめながらかいせんどんをあじわいました。",
        "vi": "Trên chiếc tàu ngắm cảnh, tôi vừa nhìn ra biển vừa thưởng thức tô cơm hải sản.",
        "readings": {
          "景色": "けしき",
          "良い": "よい",
          "遊覧船": "ゆうらんせん",
          "海": "うみ",
          "眺め": "ながめ",
          "海鮮丼": "かいせんどん",
          "味わいました": "あじわいました"
        }
      },
      {
        "ja": "自転車を運転しながら傘を差すのは危険なので禁止されています。",
        "kana": "じてんしゃをうんてんしながらかさをさすのはきけんなのできんしされています。",
        "vi": "Vừa đạp xe vừa bung ô rất nguy hiểm nên bị cấm đấy.",
        "readings": {
          "自転車": "じてんしゃ",
          "運転": "うんてん",
          "傘": "かさ",
          "差す": "さす",
          "危険": "きけん",
          "禁止": "きんし"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-nagara-1",
        "type": "choice",
        "prompt": "テレビを ___ ご飯を食べます。",
        "options": [
          "見ながら",
          "見るながら",
          "見てながら",
          "見ながらで"
        ],
        "answer": "見ながら",
        "explanation": "Bỏ ます rồi thêm ながら: 見ます → 見ながら."
      },
      {
        "id": "jlpt-n5-nagara-2",
        "type": "fill",
        "prompt": "Điền từ nối: 音楽を聞き ___ 散歩するのが好きです。",
        "answer": "ながら",
        "explanation": "Vừa nghe nhạc vừa đi dạo: 聞きながら."
      },
      {
        "id": "jlpt-n5-nagara-3",
        "type": "order",
        "prompt": "Sắp xếp: Hãy vừa uống cà phê vừa nói chuyện.",
        "options": [
          "話しましょう",
          "コーヒーを飲みながら"
        ],
        "answer": "コーヒーを飲みながら話しましょう",
        "explanation": "Trật tự: Vます(bỏ ます)ながら + vế chính."
      },
      {
        "id": "jlpt-n5-nagara-4",
        "type": "choice",
        "prompt": "Động từ「話します」khi kết hợp với ながら sẽ trở thành dạng nào?",
        "options": [
          "話しながら",
          "話すながら",
          "話してながら",
          "話しながらに"
        ],
        "answer": "話しながら",
        "explanation": "Bỏ đuôi ます: 話します → 話しながら."
      },
      {
        "id": "jlpt-n5-nagara-5",
        "type": "fill",
        "prompt": "Chia động từ「運転します」: 運転 ___ 電話をしてはいけません (vừa lái xe vừa...).",
        "answer": "しながら",
        "explanation": "運転します bỏ ます thành 運転し + ながら."
      },
      {
        "id": "jlpt-n5-nagara-6",
        "type": "order",
        "prompt": "Sắp xếp: Anh ấy vừa đi làm vừa theo học đại học.",
        "options": [
          "大学に通っています",
          "働きながら",
          "彼は"
        ],
        "answer": "彼は働きながら大学に通っています",
        "explanation": "Trật tự: 彼は + 働きながら + 大学に通っています."
      },
      {
        "id": "jlpt-n5-nagara-7",
        "type": "choice",
        "prompt": "Trong câu「歌を歌いながら料理を作ります」, hành động nào là hành động chính?",
        "options": [
          "Nấu ăn (料理を作る)",
          "Hát (歌を歌う)",
          "Cả hai đều là hành động phụ",
          "Không có hành động nào"
        ],
        "answer": "Nấu ăn (料理を作る)",
        "explanation": "Hành động ở vế sau ながら là hành động trọng tâm chính."
      },
      {
        "id": "jlpt-n5-nagara-8",
        "type": "fill",
        "prompt": "Điền đuôi liên kết: 景色を見 ___ 電車に乗る。",
        "answer": "ながら",
        "explanation": "見ます bỏ ます + ながら = 見ながら."
      },
      {
        "id": "jlpt-n5-nagara-9",
        "type": "choice",
        "prompt": "Câu nào chia dạng SAI ngữ pháp với「ながら」?",
        "options": [
          "食べながら本を読みます",
          "歩きながら話します",
          "読むながら食べます",
          "聞きながら書きます"
        ],
        "answer": "読むながら食べます",
        "explanation": "Sai ở \"読むながら\", dạng đúng phải là 読みながら (bỏ ます)."
      },
      {
        "id": "jlpt-n5-nagara-10",
        "type": "order",
        "prompt": "Sắp xếp: Tôi vừa nghĩ ngợi vừa viết báo cáo.",
        "options": [
          "レポートを書きました",
          "考えながら"
        ],
        "answer": "考えながらレポートを書きました",
        "explanation": "Trật tự: 考えながら (vừa suy nghĩ) + レポートを書きました (vừa viết báo cáo)."
      }
    ]
  },
  {
    "id": "jlpt-n5-hougaii",
    "pattern": "〜ほうがいい",
    "title": "Khuyên nên / không nên làm gì",
    "level": "N5",
    "position": 45,
    "meaning": "【Dạng 1】Khuyên đối phương nên chọn làm một việc có lợi hơn cho tình huống hiện tại (Vたほうがいい)\n【Dạng 2】Can ngăn đừng làm việc gì kẻo gặp rắc rối, bất lợi về sau (Vないほうがいい)",
    "formation": "【Dạng 1】Động từ thể quá khứ (Vた) + ほうがいいです\n【Dạng 2】Động từ thể phủ định (Vない) + ほうがいいです",
    "explanation": "Dùng khi bạn muốn góp ý thẳng thắn nhưng mang thiện chí giúp người nghe chọn giải pháp tối ưu hơn — chẳng hạn khuyên bạn mình đặt vé sớm kẻo hết chỗ, hoặc nhắc đồng nghiệp đừng thức khuya quá hại sức khỏe.",
    "notes": "Chú thích phân biệt: Khi khuyên nên làm gì, dùng thể quá khứ Vた (ngụ ý đã cân nhắc so sánh xong xuôi). Khi khuyên không nên làm gì, dùng thể Vない.",
    "mistake": "Khuyên nên làm gì tránh dùng Vるほうがいい (sai: 行くほうがいい; chuẩn mực là 行ったほうがいい).",
    "related": [
      "mnn-32",
      "jlpt-n5-kamoshirenai"
    ],
    "examples": [
      {
        "ja": "週末は混雑するので、入場券をネットで事前予約したほうがいいですよ。",
        "kana": "しゅうまつはこんざつするので、にゅうじょうけんをねっとでじぜんよやくしたほうがいいですよ。",
        "vi": "Cuối tuần đông lắm, bạn nên đặt vé vào cửa trước trên mạng thì hơn đấy.",
        "readings": {
          "週末": "しゅうまつ",
          "混雑": "こんざつ",
          "入場券": "にゅうじょうけん",
          "事前予約": "じぜんよやく"
        }
      },
      {
        "ja": "胃が弱っているときは、脂っこい揚げ物を食べないほうがいいです。",
        "kana": "いがよわっているときは、あぶらっこいあげものをたべないほうがいいです。",
        "vi": "Lúc dạ dày đang yếu thì bạn đừng nên ăn mấy món chiên rán nhiều dầu mỡ.",
        "readings": {
          "胃": "い",
          "弱って": "よわって",
          "脂っこい": "あぶらっこい",
          "揚げ物": "あげもの",
          "食べない": "たべない"
        }
      },
      {
        "ja": "大切なデータは外付けドライブにもバックアップを取っておいたほうがいいです。",
        "kana": "たいせつなでーたはそとづけどらいぶにもばっくあっぷをとっておいたほうがいいです。",
        "vi": "Dữ liệu quan trọng thì bạn nên sao lưu thêm vào ổ cứng rời cho chắc ăn.",
        "readings": {
          "大切": "たいせつ",
          "外付け": "そとづけ",
          "取って": "とって"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-hougaii-1",
        "type": "choice",
        "prompt": "熱があるから、病院へ ___ ほうがいいです。",
        "options": [
          "行った",
          "行く",
          "行って",
          "行かない"
        ],
        "answer": "行った",
        "explanation": "Khuyên nên làm: Động từ chia thể Vた + ほうがいい."
      },
      {
        "id": "jlpt-n5-hougaii-2",
        "type": "fill",
        "prompt": "Điền thể phủ định: 夜遅く甘いものを ___ ほうがいいです (không nên ăn)。",
        "answer": "食べない",
        "explanation": "Khuyên không nên làm: Vない + ほうがいい."
      },
      {
        "id": "jlpt-n5-hougaii-3",
        "type": "order",
        "prompt": "Sắp xếp: Bạn nên uống nhiều nước vào.",
        "options": [
          "たくさん水を",
          "飲んだほうがいいです"
        ],
        "answer": "たくさん水を飲んだほうがいいです",
        "explanation": "Trật tự: Tân ngữ + Vたほうがいいです."
      },
      {
        "id": "jlpt-n5-hougaii-4",
        "type": "choice",
        "prompt": "Khuyên bạn bè: \"Mệt rồi thì nên nghỉ ngơi đi\":",
        "options": [
          "休んだほうがいいよ",
          "休むほうがいいよ",
          "休んでほうがいいよ",
          "休みほうがいいよ"
        ],
        "answer": "休んだほうがいいよ",
        "explanation": "休みます chuyển sang thể た là 休んだ + ほうがいい."
      },
      {
        "id": "jlpt-n5-hougaii-5",
        "type": "fill",
        "prompt": "Điền từ còn thiếu vào mẫu khuyên răn: 傘を持っていった ___ がいいです。",
        "answer": "ほう",
        "explanation": "Cụm từ cố định: 〜ほうがいい (nở dạng kanji hoặc hiragana: ほう/方)."
      },
      {
        "id": "jlpt-n5-hougaii-6",
        "type": "order",
        "prompt": "Sắp xếp: Không nên nói chuyện lớn tiếng ở đây.",
        "options": [
          "話さないほうがいいです",
          "ここでは大声で"
        ],
        "answer": "ここでは大声で話さないほうがいいです",
        "explanation": "Trật tự: Ở đây + Vないほうがいいです."
      },
      {
        "id": "jlpt-n5-hougaii-7",
        "type": "choice",
        "prompt": "Câu nào sau đây đưa ra lời khuyên KHÔNG NÊN làm gì đúng cấu trúc?",
        "options": [
          "無理をしないほうがいいです",
          "無理をしたほうがいいです",
          "無理をしてほうがいいです",
          "無理をするでないほうがいいです"
        ],
        "answer": "無理をしないほうがいいです",
        "explanation": "無理をしない (không gượng ép quá sức) + ほうがいいです."
      },
      {
        "id": "jlpt-n5-hougaii-8",
        "type": "fill",
        "prompt": "Chia động từ「聞きます」: 分からないときは先生に ___ ほうがいいです。",
        "answer": "聞いた",
        "explanation": "Khuyên nên hỏi thầy giáo: 聞いたほうがいい."
      },
      {
        "id": "jlpt-n5-hougaii-9",
        "type": "choice",
        "prompt": "「明日は早く起きたほうがいいですか」— Câu hỏi này có nghĩa là gì?",
        "options": [
          "Ngày mai tôi có nên dậy sớm không?",
          "Ngày mai tôi đã dậy sớm chưa?",
          "Ngày mai bạn có muốn dậy sớm không?",
          "Tại sao ngày mai phải dậy sớm?"
        ],
        "answer": "Ngày mai tôi có nên dậy sớm không?",
        "explanation": "Hỏi xin lời khuyên: Có nên làm V không?"
      },
      {
        "id": "jlpt-n5-hougaii-10",
        "type": "order",
        "prompt": "Sắp xếp: Vì trời sắp mưa nên bạn nên về sớm.",
        "options": [
          "帰ったほうがいいです",
          "雨が降りそうだから",
          "早く"
        ],
        "answer": "雨が降りそうだから早く帰ったほうがいいです",
        "explanation": "Trật tự: Lý do + 早く + 帰ったほうがいいです."
      }
    ]
  },
  {
    "id": "jlpt-n5-kamoshirenai",
    "pattern": "〜かもしれない",
    "title": "Có lẽ, có thể là",
    "level": "N5",
    "position": 46,
    "meaning": "【Dạng 1】Đoán chừng một khả năng có thể xảy ra (khoảng 50-50, chưa chắc chắn nên chừa đường lui)",
    "formation": "Động từ/Tính từ thể thông thường (bỏ だ sau N và tính từ な) + かもしれません / かもしれない",
    "explanation": "Mỗi khi bạn không dám khẳng định chắc nịch 100% mà chỉ muốn dự báo trước một khả năng ('khéo mà trễ chuyến mất', 'có khi anh ấy quên rồi cũng nên'), dùng かもしれない để giữ thái độ dè dặt, thận trọng.",
    "notes": "Chú thích phân biệt: Sắc thái chắc chắn thấp hơn でしょう (khoảng 70-80%). Sau danh từ và tính từ đuôi な, bỏ だ đi trực tiếp với かもしれない (ví dụ: 雨かもしれない, không dùng 雨だかもしれない).",
    "mistake": "Không thêm だ trước かもしれません sau danh từ (sai: 病気だかもしれません; đúng: 病気かもしれません).",
    "related": [
      "mnn-32",
      "jlpt-n5-hougaii"
    ],
    "examples": [
      {
        "ja": "道がかなり混んでいるから、開会式に少し遅れるかもしれません。",
        "kana": "みちがかなりこんでいるから、かいかいしきにすこしおくれるかもしれません。",
        "vi": "Đường đang kẹt cứng thế này, khéo mình tới lễ khai mạc trễ một chút mất.",
        "readings": {
          "道": "みち",
          "混んで": "こんで",
          "開会式": "かいかいしき",
          "少し": "すこし",
          "遅れる": "おくれる"
        }
      },
      {
        "ja": "この古い切手は、骨董市に持っていけば意外と高値が付くかもしれません。",
        "kana": "このふるいきっては、こっとういちにもっていけばいがいとたかねがつくかもしれません。",
        "vi": "Con tem cổ này biết đâu mang ra chợ đồ cũ bán lại được giá cao bất ngờ đấy.",
        "readings": {
          "古い": "ふるい",
          "切手": "きって",
          "骨董市": "こっとういち",
          "持って": "もって",
          "意外と": "いがいと",
          "高値": "たかね",
          "付く": "つく"
        }
      },
      {
        "ja": "パソコンが急に重くなったのは、裏で更新プログラムが動いているからかもしれません。",
        "kana": "ぱそこんがきゅうにおもくなったのは、うらでこうしんぷろぐらむがうごいているからかもしれません。",
        "vi": "Máy tính tự dưng chậm rì thế này có lẽ là do bản cập nhật đang chạy ngầm đấy.",
        "readings": {
          "急に": "きゅうに",
          "重く": "おもく",
          "裏": "うら",
          "更新": "こうしん",
          "動いて": "うごいて"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-kamoshirenai-1",
        "type": "choice",
        "prompt": "午後は雨が ___ かもしれません。",
        "options": [
          "降る",
          "降ります",
          "降って",
          "降り"
        ],
        "answer": "降る",
        "explanation": "Đi cùng thể thông thường của động từ: 降る + かもしれません."
      },
      {
        "id": "jlpt-n5-kamoshirenai-2",
        "type": "fill",
        "prompt": "Điền từ phỏng đoán: 電車に遅れる ___ しれません。",
        "answer": "かも",
        "explanation": "Mẫu câu: 〜かもしれません."
      },
      {
        "id": "jlpt-n5-kamoshirenai-3",
        "type": "order",
        "prompt": "Sắp xếp: Cuộc họp ngày mai có lẽ sẽ bị hoãn.",
        "options": [
          "明日の会議は",
          "中止になる",
          "かもしれません"
        ],
        "answer": "明日の会議は中止になるかもしれません",
        "explanation": "Trật tự: Chủ ngữ + Động từ thể từ điển + かもしれません."
      },
      {
        "id": "jlpt-n5-kamoshirenai-4",
        "type": "choice",
        "prompt": "Cách kết hợp nào sau đây với danh từ「休み」là ĐÚNG?",
        "options": [
          "休みかもしれません",
          "休みだかもしれません",
          "休みの宿かもしれません",
          "休みにかもしれません"
        ],
        "answer": "休みかもしれません",
        "explanation": "Danh từ đi trực tiếp không có だ: 休みかもしれません."
      },
      {
        "id": "jlpt-n5-kamoshirenai-5",
        "type": "fill",
        "prompt": "Hoàn thiện đuôi câu lịch sự: 彼はもう帰ったかも ___。",
        "answer": "しれません",
        "explanation": "Đuôi lịch sự: かもしれません."
      },
      {
        "id": "jlpt-n5-kamoshirenai-6",
        "type": "order",
        "prompt": "Sắp xếp: Chiếc cặp này có thể đắt tiền đấy.",
        "options": [
          "高いかもしれません",
          "この鞄は"
        ],
        "answer": "この鞄は高いかもしれません",
        "explanation": "Tính từ đuôi い giữ nguyên: 高いかもしれません."
      },
      {
        "id": "jlpt-n5-kamoshirenai-7",
        "type": "choice",
        "prompt": "So với「〜でしょう」, mức độ chắc chắn của「〜かもしれません」như thế nào?",
        "options": [
          "Thấp hơn (khoảng 50% hoặc thấp hơn)",
          "Cao hơn (khoảng 90%)",
          "Chắc chắn 100%",
          "Hoàn toàn phủ định"
        ],
        "answer": "Thấp hơn (khoảng 50% hoặc thấp hơn)",
        "explanation": "かもしれません biểu thị phán đoán không chắc chắn, chỉ khoảng 50%."
      },
      {
        "id": "jlpt-n5-kamoshirenai-8",
        "type": "fill",
        "prompt": "Điền tính từ な「暇」: 明日は ___ かもしれません (rảnh rỗi)。",
        "answer": "暇",
        "explanation": "Tính từ đuôi な bỏ な và bỏ だ: 暇かもしれません."
      },
      {
        "id": "jlpt-n5-kamoshirenai-9",
        "type": "choice",
        "prompt": "「約束の時間に間に合わないかもしれない」nghĩa là gì?",
        "options": [
          "Có thể tôi sẽ không kịp giờ hẹn",
          "Chắc chắn tôi kịp giờ hẹn",
          "Tôi không muốn đến giờ hẹn",
          "Tôi đã đến trước giờ hẹn"
        ],
        "answer": "Có thể tôi sẽ không kịp giờ hẹn",
        "explanation": "間に合わないかもしれない: Có thể không kịp."
      },
      {
        "id": "jlpt-n5-kamoshirenai-10",
        "type": "order",
        "prompt": "Sắp xếp: Có lẽ câu trả lời đó bị sai.",
        "options": [
          "間違っているかもしれません",
          "その答えは"
        ],
        "answer": "その答えは間違っているかもしれません",
        "explanation": "Trật tự: その答えは + 間違っているかもしれません."
      }
    ]
  },
  {
    "id": "jlpt-n5-karamade",
    "pattern": "〜から〜まで",
    "title": "Từ... đến...",
    "level": "N5",
    "position": 34,
    "meaning": "【Dạng 1】Báo khung giờ hoạt động hay khoảng thời gian bắt đầu – kết thúc một sự kiện\n【Dạng 2】Chỉ rõ điểm xuất phát và điểm đích của một hành trình hay phạm vi trên bản đồ",
    "formation": "Điểm khởi đầu (thời gian / địa điểm) + から + Điểm kết thúc + まで",
    "explanation": "Giúp bạn đóng khung rành mạch hai đầu của một quãng thời gian hoặc quãng đường để người nghe nắm được ngay thời lượng hay lộ trình — rất hay dùng khi báo giờ mở cửa, lịch thi hay hướng dẫn đường đi.",
    "notes": "Chú thích phân biệt: Có thể dùng riêng lẻ chỉ mỗi から (từ...) hoặc chỉ mỗi まで (đến...). Khi đi kèm động từ di chuyển, までに khác với まで (までに là hạn chót phải hoàn tất).",
    "mistake": "Tránh đảo lộn trật tự から và まで.",
    "related": [
      "mnn-04",
      "mnn-05"
    ],
    "examples": [
      {
        "ja": "夏期講習は来週の木曜日から八月の終わりまで続きます。",
        "kana": "かきこうしゅうはらいしゅうのもくようびからはちがつのおわりまでつづきます。",
        "vi": "Khóa bồi dưỡng mùa hè sẽ kéo dài từ thứ Năm tuần sau cho tới hết tháng Tám.",
        "readings": {
          "夏期講習": "かきこうしゅう",
          "来週": "らいしゅう",
          "木曜日": "もくようび",
          "八月": "はちがつ",
          "終わり": "おわり",
          "続きます": "つづきます"
        }
      },
      {
        "ja": "札幌から函館までは特急列車でも四時間近くかかります。",
        "kana": "さっぽろからはこだてまではとっきゅうれっしゃでもよじかんちかくかかります。",
        "vi": "Đi từ Sapporo tới Hakodate ngay cả bằng tàu tốc hành cũng mất gần bốn tiếng.",
        "readings": {
          "札幌": "さっぽろ",
          "函館": "はこだて",
          "特急列車": "とっきゅうれっしゃ",
          "四時間": "よじかん",
          "近く": "ちかく"
        }
      },
      {
        "ja": "今朝はテキストの十ページから二十五ページまで一気に予習しました。",
        "kana": "けさはてきすとのじゅっぺーじからにじゅうごぺーじまでいっきによしゅうしました。",
        "vi": "Sáng nay tôi đọc trước một mạch từ trang mười đến trang hai mươi lăm của giáo trình.",
        "readings": {
          "今朝": "けさ",
          "十": "じゅっ",
          "二十五": "にじゅうご",
          "一気に": "いっきに",
          "予習": "よしゅう"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-karamade-1",
        "type": "choice",
        "prompt": "九時 ___ 五時 ___ 働きます。",
        "options": [
          "から／まで",
          "まで／から",
          "に／で",
          "を／に"
        ],
        "answer": "から／まで",
        "explanation": "Từ 9 giờ đến 5 giờ: 九時から五時まで."
      },
      {
        "id": "jlpt-n5-karamade-2",
        "type": "fill",
        "prompt": "Điền trợ từ điểm xuất phát: 家 ___ 駅まで歩いて十分です。",
        "answer": "から",
        "explanation": "Từ nhà: 家から."
      },
      {
        "id": "jlpt-n5-karamade-3",
        "type": "fill",
        "prompt": "Điền trợ từ điểm kết thúc: 昼休みは十二時から一時 ___ です。",
        "answer": "まで",
        "explanation": "Đến 1 giờ: 一時まで."
      },
      {
        "id": "jlpt-n5-karamade-4",
        "type": "order",
        "prompt": "Sắp xếp: Tôi học từ thứ Hai đến thứ Sáu.",
        "options": [
          "勉強します",
          "金曜日まで",
          "月曜日から"
        ],
        "answer": "月曜日から金曜日まで勉強します",
        "explanation": "Trật tự: Thời gian bắt đầu から + Thời gian kết thúc まで + Động từ."
      },
      {
        "id": "jlpt-n5-karamade-5",
        "type": "choice",
        "prompt": "「ここから空港までどのくらいかかりますか」hỏi về điều gì?",
        "options": [
          "Thời gian/chi phí đi từ đây đến sân bay",
          "Sân bay mở cửa lúc mấy giờ",
          "Có bao nhiêu chuyến bay từ đây",
          "Sân bay nằm ở hướng nào"
        ],
        "answer": "Thời gian/chi phí đi từ đây đến sân bay",
        "explanation": "Hỏi mất bao lâu từ đây đến sân bay."
      },
      {
        "id": "jlpt-n5-karamade-6",
        "type": "fill",
        "prompt": "Hoàn thành câu: ハノイ ___ ホーチミンまで飛行機で行きます。",
        "answer": "から",
        "explanation": "Từ Hà Nội: ハノイから."
      },
      {
        "id": "jlpt-n5-karamade-7",
        "type": "order",
        "prompt": "Sắp xếp: Thư viện mở cửa từ 8 giờ sáng.",
        "options": [
          "開いています",
          "朝八時から",
          "図書館は"
        ],
        "answer": "図書館は朝八時から開いています",
        "explanation": "Trật tự: 図書館は + 朝八時から + 開いています."
      },
      {
        "id": "jlpt-n5-karamade-8",
        "type": "choice",
        "prompt": "Điền cặp trợ từ đúng: 大阪 ___ 名古屋 ___ 電車で行きます。",
        "options": [
          "から／まで",
          "で／に",
          "を／へ",
          "より／ほど"
        ],
        "answer": "から／まで",
        "explanation": "Từ Osaka đến Nagoya: 大阪から名古屋まで."
      },
      {
        "id": "jlpt-n5-karamade-9",
        "type": "fill",
        "prompt": "Điền trợ từ: 昨日は夜遅く ___ 残業しました (đến tận khuya)。",
        "answer": "まで",
        "explanation": "Đến khuya: 夜遅くまで."
      },
      {
        "id": "jlpt-n5-karamade-10",
        "type": "order",
        "prompt": "Sắp xếp: Cuộc họp kéo dài từ 2 giờ đến 4 giờ chiều.",
        "options": [
          "会議がありました",
          "四時まで",
          "二時から"
        ],
        "answer": "二時から四時まで会議がありました",
        "explanation": "Trật tự: 二時から四時まで + 会議がありました."
      }
    ]
  },
  {
    "id": "jlpt-n5-teikemasen",
    "pattern": "〜てもいい・〜てはいけない",
    "title": "Được phép & Cấm đoán",
    "level": "N5",
    "position": 36,
    "meaning": "【Dạng 1】Xin phép lịch sự trước khi làm hay xác nhận điều đối phương được phép làm (〜てもいい)\n【Dạng 2】Nhắc nhở dứt khoát hành vi bị cấm theo nội quy hoặc phép lịch sự (〜てはいけない)",
    "formation": "【Dạng 1】Động từ thể て + もいいです (か)\n【Dạng 2】Động từ thể て + はいけません",
    "explanation": "Dùng để hỏi thăm cho chắc trước khi đụng vào đồ đạc hay chụp hình ở nơi lạ, đồng thời giúp bạn phổ biến nội quy cấm đoán rõ ràng tại nơi công cộng, phòng thi hay xưởng làm việc.",
    "notes": "Chú thích phân biệt: Câu hỏi xin phép「〜てもいいですか」(Tôi làm... có được không?) thường được trả lời là「ええ、いいですよ」hoặc nếu từ chối khéo thì nói「すみません、ちょっと...」thay vì nói thẳng「いけません」(quá nặng nề).",
    "mistake": "Trợ từ は trong てはいけません phát âm là /wa/. Không dùng thể nguyên dạng trước もいい (sai: 飲むもいい; đúng: 飲んでもいい).",
    "related": [
      "mnn-15",
      "jlpt-n5-kudasai"
    ],
    "examples": [
      {
        "ja": "寒いので、エアコンの温度を二度上げてもいいですか。",
        "kana": "さむいので、えあこんのおんどをにどあげてもいいですか。",
        "vi": "Lạnh quá, tôi bật điều hòa tăng thêm hai độ được không?",
        "readings": {
          "寒い": "さむい",
          "温度": "おんど",
          "二度": "にど",
          "上げて": "あげて"
        }
      },
      {
        "ja": "試験会場では、腕時計以外の電子機器を机に出してはいけません。",
        "kana": "しけんかいじょうでは、うでどけいいがいのでんしききをつくえにだしてはいけません。",
        "vi": "Trong phòng thi không được phép để thiết bị điện tử nào lên bàn ngoài đồng hồ đeo tay.",
        "readings": {
          "試験会場": "しけんかいじょう",
          "腕時計以外": "うでどけいいがい",
          "電子機器": "でんしきき",
          "机": "つくえ",
          "出して": "だして"
        }
      },
      {
        "ja": "下書きが終わった人から、先に昼休みに入ってもいいですよ。",
        "kana": "したがきがおわったひとから、さきにひるやすみにはいってもいいですよ。",
        "vi": "Ai làm xong bản nháp rồi thì cứ nghỉ trưa trước đi nhé.",
        "readings": {
          "下書き": "したがき",
          "終わった": "おわった",
          "人": "ひと",
          "先": "さき",
          "昼休み": "ひるやすみ",
          "入って": "はいって"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-teikemasen-1",
        "type": "choice",
        "prompt": "ここで写真を ___ もいいですか。",
        "options": [
          "撮って",
          "撮る",
          "撮った",
          "撮り"
        ],
        "answer": "撮って",
        "explanation": "Cấu trúc xin phép: Động từ thể て + もいいですか."
      },
      {
        "id": "jlpt-n5-teikemasen-2",
        "type": "fill",
        "prompt": "Điền từ cấm đoán: 教室で大声で話しては ___。",
        "answer": "いけません",
        "explanation": "Mẫu câu cấm đoán quy tắc: 〜てはいけません."
      },
      {
        "id": "jlpt-n5-teikemasen-3",
        "type": "order",
        "prompt": "Sắp xếp: Bạn có thể vào phòng được rồi.",
        "options": [
          "入ってもいいですよ",
          "部屋に"
        ],
        "answer": "部屋に入ってもいいですよ",
        "explanation": "Trật tự: 部屋に入ってもいいですよ."
      },
      {
        "id": "jlpt-n5-teikemasen-4",
        "type": "choice",
        "prompt": "Khi muốn từ chối khéo léo một câu hỏi xin phép「座ってもいいですか」, người Nhật thường đáp:",
        "options": [
          "すみません、ここは席が決まっています",
          "絶対に座ってはいけません",
          "座るな",
          "だめです"
        ],
        "answer": "すみません、ここは席が決まっています",
        "explanation": "Trong văn hóa Nhật, người ta từ chối khéo léo bằng cách xin lỗi và đưa ra lý do khách quan."
      },
      {
        "id": "jlpt-n5-teikemasen-5",
        "type": "fill",
        "prompt": "Chia động từ「使います」: このペンを ___ もいいですか (tôi dùng có được không)。",
        "answer": "使って",
        "explanation": "使います thể て là 使って."
      },
      {
        "id": "jlpt-n5-teikemasen-6",
        "type": "order",
        "prompt": "Sắp xếp: Không được đỗ xe ở chỗ này.",
        "options": [
          "車を止めてはいけません",
          "ここに"
        ],
        "answer": "ここに車を止めてはいけません",
        "explanation": "Trật tự: ここに + 車を止めてはいけません."
      },
      {
        "id": "jlpt-n5-teikemasen-7",
        "type": "choice",
        "prompt": "Điền liên từ thích hợp: お酒を飲んで運転し ___ はいけません。",
        "options": [
          "て",
          "た",
          "る",
          "ない"
        ],
        "answer": "て",
        "explanation": "Động từ thể て: 運転して + はいけません."
      },
      {
        "id": "jlpt-n5-teikemasen-8",
        "type": "fill",
        "prompt": "Điền từ cho phép: もう帰っ ___ もいいですか (Tôi về được chưa ạ)。",
        "answer": "て",
        "explanation": "帰って + もいいですか."
      },
      {
        "id": "jlpt-n5-teikemasen-9",
        "type": "choice",
        "prompt": "Biển báo mang ý nghĩa「入ってはいけません」thường thấy ở đâu?",
        "options": [
          "Khu vực cấm vào (Không phận sự miễn vào)",
          "Lối vào công cộng",
          "Phòng chờ xe buýt",
          "Cửa hàng tiện lợi"
        ],
        "answer": "Khu vực cấm vào (Không phận sự miễn vào)",
        "explanation": "入ってはいけません: Cấm vào."
      },
      {
        "id": "jlpt-n5-teikemasen-10",
        "type": "order",
        "prompt": "Sắp xếp: Tôi có thể mượn cuốn sách này một chút được không?",
        "options": [
          "この本を借りてもいいですか",
          "ちょっと"
        ],
        "answer": "ちょっとこの本を借りてもいいですか",
        "explanation": "Trật tự: ちょっと + この本を借りてもいいですか."
      }
    ]
  },
  {
    "id": "jlpt-n5-kudasai",
    "pattern": "〜てください・〜ないでください",
    "title": "Yêu cầu làm & Xin đừng làm",
    "level": "N5",
    "position": 35,
    "meaning": "【Dạng 1】Nhờ vả, hướng dẫn người đối diện thực hiện đúng một bước cần thiết (〜てください)\n【Dạng 2】Nhắc khéo đối phương tránh làm việc gây phiền hoặc mất an toàn (〜ないでください)",
    "formation": "【Dạng 1】Động từ thể て + ください\n【Dạng 2】Động từ thể ない + でください",
    "explanation": "Là mẫu câu chuẩn mực để đưa ra hướng dẫn sử dụng, nhờ đồng nghiệp xử lý một việc hay nhắc nhở khách lưu ý nội quy tại cửa hàng, văn phòng một cách nhã nhặn, dễ nghe.",
    "notes": "Chú thích phân biệt: Không dùng 〜てください khi nói với cấp trên, sếp hoặc khách hàng nếu mang tính mệnh lệnh cá nhân; khi đó trong kinh doanh cần dùng cách nói tôn kính hơn như 〜ていただけますか hoặc 〜てくださいませ.",
    "mistake": "Tránh nhầm giữa Vないでください (xin đừng làm) với Vなくてはいけません (phải làm).",
    "related": [
      "mnn-14",
      "mnn-17"
    ],
    "examples": [
      {
        "ja": "荷物が届いたら、受領書にサインをして配達員に渡してください。",
        "kana": "にもつがとどいたら、じゅりょうしょにさいんをしてはいたついんにわたしてください。",
        "vi": "Khi nhận hàng xong, bạn nhớ ký vào biên nhận rồi đưa lại cho nhân viên giao hàng nhé.",
        "readings": {
          "荷物": "にもつ",
          "届いたら": "とどいたら",
          "受領書": "じゅりょうしょ",
          "配達員": "はいたついん",
          "渡して": "わたして"
        }
      },
      {
        "ja": "洗濯機が動いている途中で、無理に蓋を開けないでください。",
        "kana": "せんたくきがうごいているとちゅうで、むりにふたをあけないでください。",
        "vi": "Lúc máy giặt đang chạy, xin đừng cố cạy mở nắp ra.",
        "readings": {
          "洗濯機": "せんたくき",
          "動いて": "うごいて",
          "途中": "とちゅう",
          "無理": "むり",
          "蓋": "ふた",
          "開けないで": "あけないで"
        }
      },
      {
        "ja": "改札機の前に立ち止まらず、奥へ進んでからお話しください。",
        "kana": "かいさつきのまえにたちどまらず、おくへすすんでからおはなしください。",
        "vi": "Xin vui lòng đừng đứng chặn ngay trước cổng soát vé, hãy đi sâu vào trong rồi hẳn nói chuyện.",
        "readings": {
          "改札機": "かいさつき",
          "前": "まえ",
          "立ち止まらず": "たちどまらず",
          "奥": "おく",
          "進んで": "すすんで",
          "話し": "はなし"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-kudasai-1",
        "type": "choice",
        "prompt": "ここに名前を ___ ください。",
        "options": [
          "書いて",
          "書く",
          "書いた",
          "書き"
        ],
        "answer": "書いて",
        "explanation": "Yêu cầu làm việc gì: Động từ thể て + ください."
      },
      {
        "id": "jlpt-n5-kudasai-2",
        "type": "fill",
        "prompt": "Điền dạng phủ định: 心配し ___ でください (Xin đừng lo lắng)。",
        "answer": "ない",
        "explanation": "Mẫu câu xin đừng làm: Vない + でください (心配しないでください)."
      },
      {
        "id": "jlpt-n5-kudasai-3",
        "type": "order",
        "prompt": "Sắp xếp: Hãy mở cửa sổ ra.",
        "options": [
          "開けてください",
          "窓を"
        ],
        "answer": "窓を開けてください",
        "explanation": "Trật tự: 窓を + 開けてください."
      },
      {
        "id": "jlpt-n5-kudasai-4",
        "type": "choice",
        "prompt": "Chia động từ「忘れます」thành câu xin đừng quên:",
        "options": [
          "忘れないでください",
          "忘れてください",
          "忘れなくてください",
          "忘れないてください"
        ],
        "answer": "忘れないでください",
        "explanation": "忘れます thể ない là 忘れない + でください."
      },
      {
        "id": "jlpt-n5-kudasai-5",
        "type": "fill",
        "prompt": "Điền từ cầu khiến lịch sự: もう一度言って ___ (xin hãy nói lại)。",
        "answer": "ください",
        "explanation": "Nói xin hãy làm: 〜てください."
      },
      {
        "id": "jlpt-n5-kudasai-6",
        "type": "order",
        "prompt": "Sắp xếp: Xin đừng chụp ảnh ở đây.",
        "options": [
          "写真を撮らないでください",
          "ここで"
        ],
        "answer": "ここで写真を撮らないでください",
        "explanation": "Trật tự: ここで + 写真を撮らないでください."
      },
      {
        "id": "jlpt-n5-kudasai-7",
        "type": "choice",
        "prompt": "Chọn câu chỉ dẫn dùng thể「〜てください」chính xác:",
        "options": [
          "ゆっくり話してください",
          "ゆっくり話すてください",
          "ゆっくり話したください",
          "ゆっくり話しでください"
        ],
        "answer": "ゆっくり話してください",
        "explanation": "話します thể て là 話して + ください."
      },
      {
        "id": "jlpt-n5-kudasai-8",
        "type": "fill",
        "prompt": "Chia động từ「入ります」: 危ないですから、___ でください (đừng vào)。",
        "answer": "入らない",
        "explanation": "入ります thể ない là 入らない."
      },
      {
        "id": "jlpt-n5-kudasai-9",
        "type": "choice",
        "prompt": "「パスポートを見せてください」nghĩa là gì?",
        "options": [
          "Xin vui lòng cho tôi xem hộ chiếu",
          "Tôi đã xem hộ chiếu của bạn",
          "Xin đừng làm mất hộ chiếu",
          "Bạn có mang theo hộ chiếu không?"
        ],
        "answer": "Xin vui lòng cho tôi xem hộ chiếu",
        "explanation": "見せてください: Xin vui lòng cho tôi xem."
      },
      {
        "id": "jlpt-n5-kudasai-10",
        "type": "order",
        "prompt": "Sắp xếp: Hãy lắng nghe thật kỹ.",
        "options": [
          "聞いてください",
          "よく"
        ],
        "answer": "よく聞いてください",
        "explanation": "Trật tự: よく + 聞いてください."
      }
    ]
  },
  {
    "id": "jlpt-n5-taritari",
    "pattern": "〜たり〜たりする",
    "title": "Liệt kê hành động/trạng thái tiêu biểu",
    "level": "N5",
    "position": 40,
    "meaning": "【Dạng 1】Kể sương sương vài hoạt động tiêu biểu trong ngày nghỉ mà không cần theo thứ tự cứng nhắc\n【Dạng 2】Miêu tả sự lên xuống thất thường, lúc thế này lúc thế khác của trạng thái",
    "formation": "Động từ thể た + り、Động từ thể た + り + します / しています",
    "explanation": "Thay vì kể hết danh sách dài dòng, bạn nhặt ra hai ba việc nổi bật để người nghe hình dung không khí chung (như cuối tuần ở nhà lúc đọc truyện, lúc pha cà phê), hoặc tả cảm giác thất thường lúc tăng lúc giảm.",
    "notes": "Chú thích phân biệt: Khác với thể て nối tiếp (Vて、Vて chỉ tuần tự trước sau nghiêm ngặt), 〜たり〜たり chỉ nêu ví dụ tượng trưng. Luôn kết thúc bằng động từ する.",
    "mistake": "Quên chia động từ cuối câu sang する (sai: 本を読んだり、映画を見たり; đúng: 本を読んだり、映画を見たりします).",
    "related": [
      "mnn-19"
    ],
    "examples": [
      {
        "ja": "学園祭の準備で、看板を作ったり衣装を縫ったりして大忙しでした。",
        "kana": "がくえんさいのじゅんびで、かんばんをつくったりいしょうをぬったりしておおいそがしでした。",
        "vi": "Chuẩn bị lễ hội trường nên cả nhóm bận rộn hết làm bảng hiệu lại may trang phục.",
        "readings": {
          "学園祭": "がくえんさい",
          "準備": "じゅんび",
          "看板": "かんばん",
          "作った": "つくった",
          "衣装": "いしょう",
          "縫った": "ぬった",
          "大忙し": "おおいそがし"
        }
      },
      {
        "ja": "最近の為替相場は、急激に上がったり下がったりして予測しづらいです。",
        "kana": "さいきんのかわせそうばは、きゅうげきにあがったりさがったりしてよそくしづらいです。",
        "vi": "Tỷ giá gần đây cứ trồi sụt thất thường nên khó đoán trước lắm.",
        "readings": {
          "最近": "さいきん",
          "為替相場": "かわせそうば",
          "急激": "きゅうげき",
          "上がった": "あがった",
          "下がった": "さがった",
          "予測": "よそく"
        }
      },
      {
        "ja": "京都旅行では古いお寺を巡ったり、抹茶スイーツを食べ歩いたりしました。",
        "kana": "きょうとりょこうではふるいおてらをめぐったり、まっちゃすいーつをたべあるいたりしました。",
        "vi": "Chuyến đi Kyoto tôi vừa ghé thăm mấy ngôi chùa cổ vừa đi ăn vặt đủ món trà xanh.",
        "readings": {
          "京都旅行": "きょうとりょこう",
          "古い": "ふるい",
          "お寺": "おてら",
          "巡った": "めぐった",
          "抹茶": "まっちゃ",
          "食べ歩いた": "たべあるいた"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-taritari-1",
        "type": "choice",
        "prompt": "日曜日は本を ___ 、テレビを見たりします。",
        "options": [
          "読んだり",
          "読むたり",
          "読んで",
          "読んだ"
        ],
        "answer": "読んだり",
        "explanation": "Động từ chia thể た + り: 読んだ → 読んだり."
      },
      {
        "id": "jlpt-n5-taritari-2",
        "type": "fill",
        "prompt": "Điền trợ từ liệt kê: 歌を歌ったり、踊っ ___ します。",
        "answer": "たり",
        "explanation": "踊った + り = 踊ったり."
      },
      {
        "id": "jlpt-n5-taritari-3",
        "type": "order",
        "prompt": "Sắp xếp: Ngày nghỉ tôi lúc thì mua sắm, lúc thì xem phim.",
        "options": [
          "映画を見たりします",
          "買い物したり、",
          "休みの日は"
        ],
        "answer": "休みの日は買い物したり、映画を見たりします",
        "explanation": "Trật tự: 休みの日は + 買い物したり、映画を見たりします."
      },
      {
        "id": "jlpt-n5-taritari-4",
        "type": "choice",
        "prompt": "Động từ cuối cùng trong cấu trúc〜たり〜たり luôn là động từ nào?",
        "options": [
          "します",
          "あります",
          "います",
          "なります"
        ],
        "answer": "します",
        "explanation": "Mẫu câu luôn kết thúc bằng động từ する (します/しました)."
      },
      {
        "id": "jlpt-n5-taritari-5",
        "type": "fill",
        "prompt": "Điền động từ kết câu: 昨日は散歩したり本を読んだり ___。",
        "answer": "しました",
        "explanation": "Quá khứ hôm qua kết thúc bằng しました."
      },
      {
        "id": "jlpt-n5-taritari-6",
        "type": "order",
        "prompt": "Sắp xếp: Giá cả lúc thì tăng lúc thì giảm.",
        "options": [
          "下がったりします",
          "値段が上がったり、"
        ],
        "answer": "値段が上がったり、下がったりします",
        "explanation": "Trật tự: 値段が上がったり、下がったりします."
      },
      {
        "id": "jlpt-n5-taritari-7",
        "type": "choice",
        "prompt": "Chia tính từ đuôi い「寒い」sang dạng 〜たり:",
        "options": [
          "寒かったり",
          "寒いたり",
          "寒いだったり",
          "寒くたり"
        ],
        "answer": "寒かったり",
        "explanation": "Tính từ đuôi い: Đổi い thành かったり (寒かったり)."
      },
      {
        "id": "jlpt-n5-taritari-8",
        "type": "fill",
        "prompt": "Chia động từ「行きます」: 旅行では山へ ___ 海へ行ったりした。",
        "answer": "行ったり",
        "explanation": "行った + り = 行ったり."
      },
      {
        "id": "jlpt-n5-taritari-9",
        "type": "choice",
        "prompt": "Ý nghĩa chính của cấu trúc「〜たり〜たりする」là gì?",
        "options": [
          "Liệt kê một vài hành động tiêu biểu đại diện",
          "Bắt buộc hành động phải theo đúng tuần tự",
          "Chỉ được làm duy nhất 2 hành động đó",
          "Hành động xảy ra đồng thời cùng lúc"
        ],
        "answer": "Liệt kê một vài hành động tiêu biểu đại diện",
        "explanation": "Mẫu câu dùng để liệt kê hành động tiêu biểu, không gò bó thứ tự."
      },
      {
        "id": "jlpt-n5-taritari-10",
        "type": "order",
        "prompt": "Sắp xếp: Buổi tối tôi lúc thì nghe nhạc lúc thì đọc sách.",
        "options": [
          "本を読んだりします",
          "音楽を聞いたり、",
          "夜は"
        ],
        "answer": "夜は音楽を聞いたり、本を読んだりします",
        "explanation": "Trật tự: 夜は + 音楽を聞いたり、本を読んだりします."
      }
    ]
  },
  {
    "id": "jlpt-n5-takotogaaru",
    "pattern": "〜たことがある",
    "title": "Kinh nghiệm đã từng làm gì",
    "level": "N5",
    "position": 41,
    "meaning": "【Dạng 1】Chia sẻ một trải nghiệm đáng nhớ từng thử qua ít nhất một lần trong đời (〜たことがある)\n【Dạng 2】Xác nhận mình chưa từng trải qua việc gì từ trước tới nay (〜たことがない)",
    "formation": "【Dạng 1】Động từ thể quá khứ (Vた) + ことがある / あります\n【Dạng 2】Vた + ことがない / ありません\n【Dạng 3】Vた + ことがありますか (Hỏi kinh nghiệm)",
    "explanation": "Dùng khi nói chuyện giao lưu làm quen để kể xem mình từng đặt chân tới đâu, từng nếm thử món gì lạ hay chưa từng gặp sự cố nào tương tự bao giờ.",
    "notes": "Chú thích phân biệt: Không dùng mẫu này cho những việc diễn ra hiển nhiên hàng ngày (như \"hôm nay tôi đã ăn sáng\"). Khi trả lời câu hỏi「〜たことがありますか」, nếu chưa từng ta đáp「いいえ、一度もありません」.",
    "mistake": "Trước ことがある luôn là động từ thể Vた (sai: 行くことがある; đúng: 行ったことがある).",
    "related": [
      "mnn-19",
      "jlpt-n5-taritari"
    ],
    "examples": [
      {
        "ja": "北海道で流氷を間近に見たことがありますか。",
        "kana": "ほっかいどうでりゅうひょうをまぢかにみたことがありますか。",
        "vi": "Bạn đã từng tận mắt ngắm băng trôi ở Hokkaido bao giờ chưa?",
        "readings": {
          "北海道": "ほっかいどう",
          "流氷": "りゅうひょう",
          "間近": "まぢか",
          "見た": "みた"
        }
      },
      {
        "ja": "これまで一度も舞台の上でスピーチをしたことがありません。",
        "kana": "これまでいちどもぶたいのうえですぴーちをしたことがありません。",
        "vi": "Từ trước tới nay tôi chưa từng phát biểu trên sân khấu lần nào cả.",
        "readings": {
          "一度": "いちど",
          "舞台": "ぶたい",
          "上": "うえ"
        }
      },
      {
        "ja": "大学生のとき、夏休みに一か月だけ牧場でアルバイトをしたことがあります。",
        "kana": "だいがくせいのとき、なつやすみにいっかげつだけぼくじょうであるばいとをしたことがあります。",
        "vi": "Hồi sinh viên, tôi từng làm thêm ở trang trại bò sữa đúng một tháng dịp nghỉ hè.",
        "readings": {
          "大学生": "だいがくせい",
          "夏休み": "なつやすみ",
          "一": "いっ",
          "月": "げつ",
          "牧場": "ぼくじょう"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-takotogaaru-1",
        "type": "choice",
        "prompt": "寿司を ___ ことがありますか。",
        "options": [
          "食べた",
          "食べる",
          "食べて",
          "食べ"
        ],
        "answer": "食べた",
        "explanation": "Kinh nghiệm trải nghiệm: Động từ thể Vた + ことがある."
      },
      {
        "id": "jlpt-n5-takotogaaru-2",
        "type": "fill",
        "prompt": "Điền từ chỉ trải nghiệm: 歌舞伎を見た ___ があります。",
        "answer": "こと",
        "explanation": "Mẫu câu: 〜たことがある."
      },
      {
        "id": "jlpt-n5-takotogaaru-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi chưa từng cưỡi ngựa bao giờ.",
        "options": [
          "馬に乗ったことがありません",
          "一度も"
        ],
        "answer": "一度も馬に乗ったことがありません",
        "explanation": "Trật tự: 一度も (chưa từng một lần) + 馬に乗ったことがありません."
      },
      {
        "id": "jlpt-n5-takotogaaru-4",
        "type": "choice",
        "prompt": "Hỏi ai đó đã từng ăn món ăn Nhật chưa:",
        "options": [
          "日本料理を食べたことがありますか",
          "日本料理を食べることがありますか",
          "日本料理を食べてことがありますか",
          "日本料理を食べましたことがありますか"
        ],
        "answer": "日本料理を食べたことがありますか",
        "explanation": "Động từ chia thể た: 食べたことがありますか."
      },
      {
        "id": "jlpt-n5-takotogaaru-5",
        "type": "fill",
        "prompt": "Chia động từ「会います」: 有名人に ___ ことがあります (từng gặp người nổi tiếng)。",
        "answer": "会った",
        "explanation": "会います thể た là 会った."
      },
      {
        "id": "jlpt-n5-takotogaaru-6",
        "type": "order",
        "prompt": "Sắp xếp: Bạn đã từng đi trượt tuyết chưa?",
        "options": [
          "スキーに行ったことがありますか",
          "北海道へ"
        ],
        "answer": "北海道へスキーに行ったことがありますか",
        "explanation": "Trật tự: 北海道へ + スキーに行ったことがありますか."
      },
      {
        "id": "jlpt-n5-takotogaaru-7",
        "type": "choice",
        "prompt": "Câu nào sau đây dùng SAI mẫu câu「〜たことがある」?",
        "options": [
          "今朝朝ご飯を食べたことがあります",
          "フランスへ行ったことがあります",
          "納豆を食べたことがあります",
          "新幹線に乗ったことがあります"
        ],
        "answer": "今朝朝ご飯を食べたことがあります",
        "explanation": "Không dùng 〜たことがある cho những việc sinh hoạt bình thường hàng ngày như ăn sáng sáng nay."
      },
      {
        "id": "jlpt-n5-takotogaaru-8",
        "type": "fill",
        "prompt": "Điền phủ định: 私は一度もお酒を飲んだことが ___。",
        "answer": "ありません",
        "explanation": "Chưa từng uống rượu: 飲んだことがありません."
      },
      {
        "id": "jlpt-n5-takotogaaru-9",
        "type": "choice",
        "prompt": "「富士山を見たことがありますか」— Trả lời chưa từng:",
        "options": [
          "いいえ、一度もありません",
          "はい、ありません",
          "いいえ、あります",
          "はい、一度もありません"
        ],
        "answer": "いいえ、一度もありません",
        "explanation": "Trả lời phủ định trải nghiệm: いいえ、一度もありません."
      },
      {
        "id": "jlpt-n5-takotogaaru-10",
        "type": "order",
        "prompt": "Sắp xếp: Tôi đã từng sống ở Tokyo 2 năm.",
        "options": [
          "住んだことがあります",
          "東京に二年",
          "私は"
        ],
        "answer": "私は東京に二年住んだことがあります",
        "explanation": "Trật tự: 私は + 東京に二年 + 住んだことがあります."
      }
    ]
  },
  {
    "id": "jlpt-n5-hikaku",
    "pattern": "〜より〜のほうが",
    "title": "So sánh hơn & So sánh nhất",
    "level": "N5",
    "position": 39,
    "meaning": "【Dạng 1】Nêu rõ lựa chọn nào nhỉnh hơn khi đặt hai món lên bàn cân (A のほうが B より...)\n【Dạng 2】Hỏi ý kiến đối phương nghiêng về phương án nào giữa hai cái (どちらが〜ですか)\n【Dạng 3】Chốt ra cái nổi trội nhất trong cả một tập thể hay danh sách dài (〜の中で一番〜)",
    "formation": "【Dạng 1】A のほうが + B より + Tính từ + です\n【Dạng 2】A と B と どちらが + Tính từ + ですか\n【Dạng 3】Nhóm N + の中で + [Từ để hỏi] が 一番 + Tính từ + ですか",
    "explanation": "Cực kỳ hữu ích mỗi khi cần cân nhắc mua sắm, chọn phương tiện di chuyển hay hỏi sở thích cá nhân — giúp bạn chỉ thẳng món nào tiện hơn, rẻ hơn hoặc ứng cử viên số một trong cả nhóm.",
    "notes": "Chú thích phân biệt: Khi so sánh 2 vật dùng どちら (không dùng どれ). Đối tượng đứng trước のほうが là đối tượng có tính chất vượt trội hơn.",
    "mistake": "Không nhầm lẫn vị trí của より và のほうが (A のほうが B より... nghĩa là A hơn B).",
    "related": [
      "mnn-12"
    ],
    "examples": [
      {
        "ja": "一人暮らしなら、大きな冷蔵庫よりコンパクトなもののほうが使いやすいです。",
        "kana": "ひとりぐらしなら、おおきなれいぞうこよりこんぱくとなもののほうがつかいやすいです。",
        "vi": "Nếu sống một mình thì tủ lạnh loại nhỏ gọn dễ dùng hơn loại cỡ lớn nhiều.",
        "readings": {
          "一人暮らし": "ひとりぐらし",
          "大きな": "おおきな",
          "冷蔵庫": "れいぞうこ",
          "使いやすい": "つかいやすい"
        }
      },
      {
        "ja": "和食とイタリアンと、今夜の送別会はどちらがいいと思いますか。",
        "kana": "わしょくといたりあんと、こんやのそうべつかいはどちらがいいとおもいますか。",
        "vi": "Tiệc chia tay tối nay bạn thấy chọn món Nhật hay món Ý thì ổn hơn?",
        "readings": {
          "和食": "わしょく",
          "今夜": "こんや",
          "送別会": "そうべつかい",
          "思い": "おもい"
        }
      },
      {
        "ja": "これまで読んだビジネス書の中で、この一冊が一番実践的でした。",
        "kana": "これまでよんだびじねすしょのなかで、このいっさつがいちばんじっせんてきでした。",
        "vi": "Trong số sách kinh doanh từng đọc tới giờ, cuốn này có tính thực tiễn cao nhất.",
        "readings": {
          "読んだ": "よんだ",
          "書": "しょ",
          "中": "なか",
          "一冊": "いっさつ",
          "一番": "いちばん",
          "実践的": "じっせんてき"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-hikaku-1",
        "type": "choice",
        "prompt": "バス ___ 電車のほうが速いです。",
        "options": [
          "より",
          "ほど",
          "から",
          "まで"
        ],
        "answer": "より",
        "explanation": "Đối tượng bị so sánh đứng trước より: バスより (hơn xe buýt)."
      },
      {
        "id": "jlpt-n5-hikaku-2",
        "type": "fill",
        "prompt": "Điền từ so sánh nhất: クラスの中で誰が ___ 背が高いですか。",
        "answer": "一番",
        "explanation": "So sánh nhất dùng 一番 (nhất)."
      },
      {
        "id": "jlpt-n5-hikaku-3",
        "type": "order",
        "prompt": "Sắp xếp: Tiếng Nhật thì khó hơn tiếng Anh.",
        "options": [
          "英語より難しいです",
          "日本語のほうが"
        ],
        "answer": "日本語のほうが英語より難しいです",
        "explanation": "Trật tự: A のほうが + B より + Tính từ です."
      },
      {
        "id": "jlpt-n5-hikaku-4",
        "type": "choice",
        "prompt": "Hỏi so sánh giữa 2 đối tượng「りんごとみかんと（　）が好きですか」:",
        "options": [
          "どちら",
          "どれ",
          "どこ",
          "だれ"
        ],
        "answer": "どちら",
        "explanation": "So sánh giữa 2 đối tượng dùng từ để hỏi どちら."
      },
      {
        "id": "jlpt-n5-hikaku-5",
        "type": "fill",
        "prompt": "Điền trợ từ: このリンゴの ___ が甘いです。",
        "answer": "ほう",
        "explanation": "Cụm từ chỉ bên vượt trội: 〜のほうが."
      },
      {
        "id": "jlpt-n5-hikaku-6",
        "type": "order",
        "prompt": "Sắp xếp: Giữa thịt và cá bạn thích cái nào hơn?",
        "options": [
          "どちらが好きですか",
          "肉と魚と"
        ],
        "answer": "肉と魚とどちらが好きですか",
        "explanation": "Trật tự: A と B と どちらが好きですか."
      },
      {
        "id": "jlpt-n5-hikaku-7",
        "type": "choice",
        "prompt": "Trong câu「夏より冬のほうが好きです」, người nói thích mùa nào hơn?",
        "options": [
          "Thích mùa đông hơn (冬)",
          "Thích mùa hè hơn (夏)",
          "Thích cả hai mùa bằng nhau",
          "Không thích mùa nào"
        ],
        "answer": "Thích mùa đông hơn (冬)",
        "explanation": "冬のほうが: Bên mùa đông thì thích hơn."
      },
      {
        "id": "jlpt-n5-hikaku-8",
        "type": "fill",
        "prompt": "Điền trợ từ: スポーツの中でサッカー ___ 一番面白いです。",
        "answer": "が",
        "explanation": "Chủ ngữ mang tính chất nhất đi với trợ từ が: サッカーが一番面白い."
      },
      {
        "id": "jlpt-n5-hikaku-9",
        "type": "choice",
        "prompt": "Câu nào diễn đạt đúng \"Hôm nay lạnh hơn hôm qua\"?",
        "options": [
          "今日のほうが昨日より寒いです",
          "昨日のほうが今日より寒いです",
          "今日は昨日より寒いのほうがです",
          "昨日より今日のほうが寒いでした"
        ],
        "answer": "今日のほうが昨日より寒いです",
        "explanation": "Hôm nay hơn hôm qua: 今日のほうが昨日より寒いです."
      },
      {
        "id": "jlpt-n5-hikaku-10",
        "type": "order",
        "prompt": "Sắp xếp: Trong tất cả các món ăn, tôi thích ramen nhất.",
        "options": [
          "ラーメンが一番好きです",
          "料理の中で"
        ],
        "answer": "料理の中でラーメンが一番好きです",
        "explanation": "Trật tự: 料理の中で + ラーメンが一番好きです."
      }
    ]
  },
  {
    "id": "jlpt-n5-tsumori",
    "pattern": "〜つもりだ",
    "title": "Dự định chắc chắn",
    "level": "N5",
    "position": 44,
    "meaning": "【Dạng 1】Khẳng định một kế hoạch cá nhân đã quyết tâm làm cho bằng được (Vるつもりだ)\n【Dạng 2】Bày tỏ ý định dứt khoát sẽ tránh, không làm một việc gì đó nữa (Vないつもりだ)",
    "formation": "【Dạng 1】Động từ thể từ điển (Vる) + つもりです\n【Dạng 2】Động từ thể ない (Vない) + つもりです",
    "explanation": "Dùng khi bạn đã suy tính kỹ lưỡng và chốt hạ mục tiêu hành động của riêng mình cho tương lai gần — nghe chắc nịch và dứt khoát hơn hẳn kiểu mới thoáng nghĩ trong đầu.",
    "notes": "Chú thích phân biệt: つもりだ thể hiện ý định chắc chắn hơn 〜ようと思っている. Không dùng để hỏi ý định của người bề trên hay người lớn tuổi.",
    "mistake": "Không dùng thể quá khứ trước つもり để nói dự định tương lai (sai: 行ったつもりです với nghĩa dự định đi).",
    "related": [
      "mnn-31"
    ],
    "examples": [
      {
        "ja": "次の長期休暇には、地元の友人たちと同窓会を開くつもりです。",
        "kana": "つぎのちょうききゅうかには、じもとのゆうじんたちとどうそうかいをひらくつもりです。",
        "vi": "Kỳ nghỉ dài tới tôi dự định tụ tập bạn bè dưới quê tổ chức họp lớp.",
        "readings": {
          "次": "つぎ",
          "長期休暇": "ちょうききゅうか",
          "地元": "じもと",
          "友人": "ゆうじん",
          "同窓会": "どうそうかい",
          "開く": "ひらく"
        }
      },
      {
        "ja": "夜遅い時間のオンラインショッピングは、今後控えるつもりです。",
        "kana": "よるおそいじかんのおんらいんしょっぴんぐは、こんごひかえるつもりです。",
        "vi": "Từ nay về sau tôi định bỏ hẳn thói quen mua sắm online lúc khuya khoắt.",
        "readings": {
          "夜遅い": "よるおそい",
          "時間": "じかん",
          "今後": "こんご",
          "控える": "ひかえる"
        }
      },
      {
        "ja": "どんなに忙しい日でも、週末の朝だけは無理に早起きしないつもりです。",
        "kana": "どんなにいそがしいひでも、しゅうまつのあさだけはむりにはやおきしないつもりです。",
        "vi": "Dù tuần có bận cỡ nào, riêng sáng cuối tuần tôi quyết không ép mình dậy sớm.",
        "readings": {
          "忙しい": "いそがしい",
          "日": "ひ",
          "週末": "しゅうまつ",
          "朝": "あさ",
          "無理": "むり",
          "早起き": "はやおき"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-tsumori-1",
        "type": "choice",
        "prompt": "大学を卒業したら、国へ ___ つもりです。",
        "options": [
          "帰る",
          "帰った",
          "帰って",
          "帰り"
        ],
        "answer": "帰る",
        "explanation": "Dự định làm gì: V từ điển + つもりです (帰るつもりです)."
      },
      {
        "id": "jlpt-n5-tsumori-2",
        "type": "fill",
        "prompt": "Điền từ chỉ dự định: 今週末は家で休む ___ です。",
        "answer": "つもり",
        "explanation": "Mẫu câu dự định: 〜つもりです."
      },
      {
        "id": "jlpt-n5-tsumori-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi dự định mua một chiếc ô tô mới.",
        "options": [
          "新しい車を買うつもりです",
          "来月"
        ],
        "answer": "来月新しい車を買うつもりです",
        "explanation": "Trật tự: Thời gian + 新しい車を買うつもりです."
      },
      {
        "id": "jlpt-n5-tsumori-4",
        "type": "choice",
        "prompt": "Dự định \"không tham gia bữa tiệc\" nói thế nào?",
        "options": [
          "パーティーに参加しないつもりです",
          "パーティーに参加するつもりではありません",
          "パーティーに参加しなかったつもりです",
          "パーティーに参加しないでしたつもりです"
        ],
        "answer": "パーティーに参加しないつもりです",
        "explanation": "Dự định không làm gì: Vない + つもりです."
      },
      {
        "id": "jlpt-n5-tsumori-5",
        "type": "fill",
        "prompt": "Chia động từ「買います」: 何も ___ つもりです (dự định không mua gì)。",
        "answer": "買わない",
        "explanation": "買います thể ない là 買わない."
      },
      {
        "id": "jlpt-n5-tsumori-6",
        "type": "order",
        "prompt": "Sắp xếp: Bạn dự định học tiếng Nhật bao lâu?",
        "options": [
          "日本語を勉強するつもりですか",
          "どのくらい"
        ],
        "answer": "どのくらい日本語を勉強するつもりですか",
        "explanation": "Trật tự: どのくらい + 日本語を勉強するつもりですか."
      },
      {
        "id": "jlpt-n5-tsumori-7",
        "type": "choice",
        "prompt": "Tại sao không nên hỏi sếp「先生は何を食べるつもりですか」?",
        "options": [
          "Vì hỏi trực tiếp ý định đối phương nghe không lịch sự đối với người bề trên",
          "Vì ngữ pháp sai",
          "Vì sếp không ăn uống",
          "Vì từ つもり chỉ dùng cho trẻ em"
        ],
        "answer": "Vì hỏi trực tiếp ý định đối phương nghe không lịch sự đối với người bề trên",
        "explanation": "つもりだ mang tính hỏi thẳng ý định cá nhân nên tránh dùng với cấp trên."
      },
      {
        "id": "jlpt-n5-tsumori-8",
        "type": "fill",
        "prompt": "Hoàn thiện câu: 明日友達に ___ つもりです (dự định gặp: 会います → ___ )。",
        "answer": "会う",
        "explanation": "会います thể từ điển là 会う + つもりです."
      },
      {
        "id": "jlpt-n5-tsumori-9",
        "type": "choice",
        "prompt": "「仕事を辞めるつもりはありません」thể hiện thái độ gì?",
        "options": [
          "Quyết tâm tuyệt đối không có ý định nghỉ việc",
          "Chắc chắn sẽ nghỉ việc",
          "Đã nghỉ việc rồi",
          "Đang phân vân có nên nghỉ không"
        ],
        "answer": "Quyết tâm tuyệt đối không có ý định nghỉ việc",
        "explanation": "〜つもりはない: Hoàn toàn không có ý định làm gì."
      },
      {
        "id": "jlpt-n5-tsumori-10",
        "type": "order",
        "prompt": "Sắp xếp: Nghỉ hè tôi dự định về quê thăm gia đình.",
        "options": [
          "実家へ帰るつもりです",
          "夏休みに"
        ],
        "answer": "夏休みに実家へ帰るつもりです",
        "explanation": "Trật tự: 夏休みに + 実家へ帰るつもりです."
      }
    ]
  },
  {
    "id": "jlpt-n5-sugiru",
    "pattern": "〜すぎる",
    "title": "Quá mức chịu đựng / Vượt ngưỡng",
    "level": "N5",
    "position": 47,
    "meaning": "【Dạng 1】Than thở vì lỡ làm việc gì quá trớn gây hậu quả không hay (Vます + すぎる)\n【Dạng 2】Chê bai hay nhận xét một đặc điểm nào đó vượt quá ngưỡng dễ chịu (A + すぎる)",
    "formation": "【Dạng 1】Động từ thể ます (bỏ ます) + すぎる / すぎます\n【Dạng 2】Tính từ đuôi い (bỏ い) + すぎる\n【Dạng 3】Tính từ đuôi な (bỏ な) + すぎる",
    "explanation": "Rất tự nhiên mỗi khi bạn muốn phàn nàn đồ ăn quá mặn, phòng quá chật, hay tự trách mình lỡ tiêu tiền quá tay, ngủ quá giờ khiến cơ thể mệt mỏi hay công việc trễ nải.",
    "notes": "Chú thích phân biệt: 〜すぎる chia như một động từ nhóm 2 (すぎます, すぎた, すぎて). Ngoại lệ: いい (tốt) → よさすぎる.",
    "mistake": "Không giữ lại đuôi い hay ます trước すぎる (sai: 辛いすぎる; đúng: 辛すぎる).",
    "related": [
      "mnn-44"
    ],
    "examples": [
      {
        "ja": "セールの勢いに乗って服を買いすぎてしまい、今月の家計がピンチです。",
        "kana": "せーるのいきおいにのってふくをかいすぎてしまい、こんげつのかけいがぴんちです。",
        "vi": "Cuốn theo đợt giảm giá nên lỡ tay sắm nhiều quần áo quá, tháng này ngân sách nhà tôi báo động đỏ rồi.",
        "readings": {
          "勢い": "いきおい",
          "乗って": "のって",
          "服": "ふく",
          "買いすぎて": "かいすぎて",
          "今月": "こんげつ",
          "家計": "かけい"
        }
      },
      {
        "ja": "このスープは塩気が強すぎて、一口飲んだだけで喉が渇きます。",
        "kana": "このすーぷはしおけがつよすぎて、ひとくちのんだだけでのどがかわきます。",
        "vi": "Món súp này nêm mặn gắt quá, mới húp có một ngụm mà đã khát khô cổ rồi.",
        "readings": {
          "塩気": "しおけ",
          "強すぎて": "つよすぎて",
          "一口": "ひとくち",
          "飲んだ": "のんだ",
          "喉": "のど",
          "渇きます": "かわきます"
        }
      },
      {
        "ja": "駅前の交差点にしては、夜の街灯が暗すぎる気がします。",
        "kana": "えきまえのこうさてんにしては、よるのがいとうがくらすぎるきがします。",
        "vi": "So với một ngã tư ngay trước ga thì đèn đường buổi tối ở đây hơi bị tối quá mức.",
        "readings": {
          "駅前": "えきまえ",
          "交差点": "こうさてん",
          "夜": "よる",
          "街灯": "がいとう",
          "暗すぎる": "くらすぎる",
          "気": "き"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-sugiru-1",
        "type": "choice",
        "prompt": "ご飯を ___ すぎて、お腹が痛いです。",
        "options": [
          "食べ",
          "食べる",
          "食べた",
          "食べて"
        ],
        "answer": "食べ",
        "explanation": "Động từ bỏ ます: 食べます → 食べ + すぎて."
      },
      {
        "id": "jlpt-n5-sugiru-2",
        "type": "fill",
        "prompt": "Chia tính từ「高い」với すぎる: この時計は ___ すぎます (đắt quá)。",
        "answer": "高",
        "explanation": "Tính từ đuôi い bỏ い: 高い → 高すぎる."
      },
      {
        "id": "jlpt-n5-sugiru-3",
        "type": "order",
        "prompt": "Sắp xếp: Hôm qua tôi đã làm việc quá sức.",
        "options": [
          "働きすぎました",
          "昨日は"
        ],
        "answer": "昨日は働きすぎました",
        "explanation": "Trật tự: 昨日は + 働きすぎました."
      },
      {
        "id": "jlpt-n5-sugiru-4",
        "type": "choice",
        "prompt": "Tính từ「いい」(tốt) khi chia với すぎる sẽ thành dạng nào?",
        "options": [
          "よさすぎる",
          "いいすぎる",
          "よすぎる",
          "いくすぎる"
        ],
        "answer": "よさすぎる",
        "explanation": "Ngoại lệ đặc biệt của いい là よさすぎる (tốt quá mức)."
      },
      {
        "id": "jlpt-n5-sugiru-5",
        "type": "fill",
        "prompt": "Chia động từ「寝ます」: 朝 ___ すぎて遅刻しました (ngủ quên quá giờ)。",
        "answer": "寝",
        "explanation": "寝ます bỏ ます là 寝 + すぎて."
      },
      {
        "id": "jlpt-n5-sugiru-6",
        "type": "order",
        "prompt": "Sắp xếp: Căn phòng này yên tĩnh quá mức.",
        "options": [
          "静かすぎます",
          "この部屋は"
        ],
        "answer": "この部屋は静かすぎます",
        "explanation": "Tính từ đuôi な bỏ な: 静かすぎます."
      },
      {
        "id": "jlpt-n5-sugiru-7",
        "type": "choice",
        "prompt": "Câu nào sau đây chia SAI khi kết hợp với「すぎる」?",
        "options": [
          "甘いすぎる",
          "甘すぎる",
          "飲みすぎる",
          "難しすぎる"
        ],
        "answer": "甘いすぎる",
        "explanation": "Sai vì chưa bỏ đuôi い (phải là 甘すぎる)."
      },
      {
        "id": "jlpt-n5-sugiru-8",
        "type": "fill",
        "prompt": "Điền dạng chia của「買います」: 服を買い ___ てお金がなくなった。",
        "answer": "すぎ",
        "explanation": "Mua sắm quá nhiều: 買いすぎて."
      },
      {
        "id": "jlpt-n5-sugiru-9",
        "type": "choice",
        "prompt": "Sắc thái chung của mẫu câu「〜すぎる」thường là:",
        "options": [
          "Không tốt, vượt quá mức chịu đựng hoặc bình thường",
          "Rất tích cực và đáng khen ngợi",
          "Chỉ dùng để khen ngợi người khác",
          "Không có cảm xúc gì"
        ],
        "answer": "Không tốt, vượt quá mức chịu đựng hoặc bình thường",
        "explanation": "すぎる thường chỉ việc quá mức dẫn đến hệ quả không mong muốn."
      },
      {
        "id": "jlpt-n5-sugiru-10",
        "type": "order",
        "prompt": "Sắp xếp: Cái áo này quá to đối với tôi.",
        "options": [
          "大きすぎます",
          "私には",
          "このシャツは"
        ],
        "answer": "このシャツは私には大きすぎます",
        "explanation": "Trật tự: このシャツは + 私には + 大きすぎます."
      }
    ]
  },
  {
    "id": "jlpt-n5-yasuikui",
    "pattern": "〜やすい・〜にくい",
    "title": "Dễ làm & Khó làm",
    "level": "N5",
    "position": 48,
    "meaning": "【Dạng 1】Khen món đồ thuận tiện, dễ thao tác hay chỉ ra xu hướng dễ phát sinh (〜やすい)\n【Dạng 2】Chê thứ gì đó bất tiện, khó thực hiện hay ít khi xảy ra (〜にくい)",
    "formation": "Động từ thể ます (bỏ ます) + やすい / にくい (chia như tính từ đuôi い)",
    "explanation": "Dùng khi đánh giá trải nghiệm thực tế lúc cầm nắm hay sử dụng một vật dụng (dễ lau chùi, khó mở nắp) hoặc nhận xét một thói quen, thời tiết hay khiến việc gì đó dễ hỏng, dễ hiểu nhầm.",
    "notes": "Chú thích phân biệt: 〜やすい và 〜にくい chia giống hệt tính từ đuôi い (〜やすかった, 〜やすくない, 〜にくかった...).",
    "mistake": "Không gắn trực tiếp vào thể từ điển (sai: 使うやすい; đúng: 使いやすい).",
    "related": [
      "mnn-44",
      "jlpt-n5-sugiru"
    ],
    "examples": [
      {
        "ja": "このフライパンは焦げ付きにくくて、後片付けも本当に楽です。",
        "kana": "このふらいぱんはこげつきにくくて、あとかたづけもほんとうにらくです。",
        "vi": "Chiếc chảo này chống dính tốt nên khó bị cháy khét, lúc rửa dọn cũng nhàn tênh.",
        "readings": {
          "焦げ付き": "こげつき",
          "後片付け": "あとかたづけ",
          "本当": "ほんとう",
          "楽": "らく"
        }
      },
      {
        "ja": "梅雨の時期は洗濯物が乾きにくいので、浴室乾燥機に頼っています。",
        "kana": "つゆのじきはせんたくものがかわきにくいので、よくしつかんそうきにたよっています。",
        "vi": "Mùa mưa quần áo lâu khô lắm nên nhà tôi toàn phải cậy nhờ máy sấy phòng tắm.",
        "readings": {
          "梅雨": "つゆ",
          "時期": "じき",
          "洗濯物": "せんたくもの",
          "乾き": "かわき",
          "浴室乾燥機": "よくしつかんそうき",
          "頼って": "たよって"
        }
      },
      {
        "ja": "図解が多いマニュアルは、新入社員でも流れを頭に入れやすいですね。",
        "kana": "ずかいがおおいまにゅあるは、しんにゅうしゃいんでもながれをあたまにいれやすいですね。",
        "vi": "Sách hướng dẫn nhiều hình minh họa thế này thì nhân viên mới cũng rất dễ nắm bắt quy trình nhỉ.",
        "readings": {
          "図解": "ずかい",
          "多い": "おおい",
          "新入社員": "しんにゅうしゃいん",
          "流れ": "ながれ",
          "頭": "あたま",
          "入れ": "いれ"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-yasuikui-1",
        "type": "choice",
        "prompt": "この薬は甘くて ___ やすいです。",
        "options": [
          "飲み",
          "飲む",
          "飲んだ",
          "飲んで"
        ],
        "answer": "飲み",
        "explanation": "Động từ bỏ ます: 飲みます → 飲みやすい."
      },
      {
        "id": "jlpt-n5-yasuikui-2",
        "type": "fill",
        "prompt": "Điền từ đối nghĩa: 魚は骨が多くて食べ ___ です (khó ăn)。",
        "answer": "にくい",
        "explanation": "Khó ăn: 食べにくい."
      },
      {
        "id": "jlpt-n5-yasuikui-3",
        "type": "order",
        "prompt": "Sắp xếp: Từ điển này rất dễ sử dụng.",
        "options": [
          "使いやすいです",
          "この辞書は",
          "とても"
        ],
        "answer": "この辞書はとても使いやすいです",
        "explanation": "Trật tự: この辞書は + とても + 使いやすいです."
      },
      {
        "id": "jlpt-n5-yasuikui-4",
        "type": "choice",
        "prompt": "Câu nào nói về đường xá khó đi lại vào mùa mưa?",
        "options": [
          "道が歩きにくいです",
          "道が歩くやすいです",
          "道が歩いてにくいです",
          "道が歩かないやすいです"
        ],
        "answer": "道が歩きにくいです",
        "explanation": "歩きます bỏ ます + にくい = 歩きにくい."
      },
      {
        "id": "jlpt-n5-yasuikui-5",
        "type": "fill",
        "prompt": "Chia động từ「分かります」: この説明は分かり ___ (rất dễ hiểu)。",
        "answer": "やすい",
        "explanation": "分かりやすい: Dễ hiểu."
      },
      {
        "id": "jlpt-n5-yasuikui-6",
        "type": "order",
        "prompt": "Sắp xếp: Giày này vừa vặn và rất dễ đi lại.",
        "options": [
          "歩きやすいです",
          "この靴は"
        ],
        "answer": "この靴は歩きやすいです",
        "explanation": "Trật tự: この靴は + 歩きやすいです."
      },
      {
        "id": "jlpt-n5-yasuikui-7",
        "type": "choice",
        "prompt": "Dạng phủ định của「分かりやすいです」(không dễ hiểu) là gì?",
        "options": [
          "分かりやすくないです",
          "分かりやすいではないです",
          "分かりやすかったないです",
          "分かりやすくないでした"
        ],
        "answer": "分かりやすくないです",
        "explanation": "〜やすい chia như tính từ đuôi い: 〜やすくない."
      },
      {
        "id": "jlpt-n5-yasuikui-8",
        "type": "fill",
        "prompt": "Điền đuôi từ: 東京は交通が便利で住み ___ です (dễ sống/tiện sống)。",
        "answer": "やすい",
        "explanation": "住みやすい: Dễ sống, đáng sống."
      },
      {
        "id": "jlpt-n5-yasuikui-9",
        "type": "choice",
        "prompt": "「雨の日は滑りやすいですから気をつけてください」nghĩa là gì?",
        "options": [
          "Ngày mưa đường dễ trượt ngã nên hãy chú ý",
          "Ngày mưa đường không trượt ngã",
          "Trời sắp mưa nên hãy về nhà",
          "Mưa to quá không thể đi được"
        ],
        "answer": "Ngày mưa đường dễ trượt ngã nên hãy chú ý",
        "explanation": "滑りやすい: Dễ trơn trượt."
      },
      {
        "id": "jlpt-n5-yasuikui-10",
        "type": "order",
        "prompt": "Sắp xếp: Giọng nói của thầy giáo rất dễ nghe.",
        "options": [
          "聞きやすかったです",
          "先生の声は"
        ],
        "answer": "先生の声は聞きやすかったです",
        "explanation": "Trật tự: 先生の声は + 聞きやすかったです."
      }
    ]
  },
  {
    "id": "jlpt-n5-ndesu",
    "pattern": "〜んです・〜のです",
    "title": "Giải thích hoàn cảnh và lý do",
    "level": "N5",
    "position": 42,
    "meaning": "【Dạng 1】Giải thích lý do hoặc hoàn cảnh đằng sau để người nghe hiểu câu chuyện (〜んです)\n【Dạng 2】Hỏi thăm tinh tế khi thấy đối phương có biểu hiện khác lạ hay băn khoăn\n【Dạng 3】Rào trước mở đầu câu chuyện một cách tự nhiên trước khi nhờ vả hay xin phép",
    "formation": "Thể thông thường + んです (Tính từ na / Danh từ + なんです)",
    "explanation": "Đây là chất bôi trơn tự nhiên nhất trong giao tiếp tiếng Nhật: thay vì nói cộc lốc, bạn dùng んです để gắn lời nói vào bối cảnh chung hai người đang thấy — vừa giải thích nguyên nhân, vừa tạo giọng điệu thân thiện, chia sẻ.",
    "notes": "Chú thích phân biệt: 〜んです dùng trong văn nói khẩu ngữ; 〜のです dùng trong văn viết trang trọng. Sau danh từ và tính từ đuôi な, dùng なんです (ví dụ: 休みなんです, không dùng 休みんです).",
    "mistake": "Không thêm だ trước んです (sai: 雨だんです; đúng: 雨なんです).",
    "related": [
      "mnn-26"
    ],
    "examples": [
      {
        "ja": "朝からくしゃみが止まらないんですが、近くに薬局はありますか。",
        "kana": "あさからくしゃみがとまらないんですが、ちかくにやっきょくはありますか。",
        "vi": "Từ sáng giờ tôi hắt hơi không dứt được, quanh đây có hiệu thuốc nào không bạn?",
        "readings": {
          "朝": "あさ",
          "止まらない": "とまらない",
          "近く": "ちかく",
          "薬局": "やっきょく"
        }
      },
      {
        "ja": "随分と大きな荷物ですね。これからどこかへ引っ越すんですか。",
        "kana": "ずいぶんとおおきなにもつですね。これからどこかへひっこすんですか。",
        "vi": "Đồ đạc nhiều thế này cơ à. Bạn sắp chuyển nhà đi đâu đấy?",
        "readings": {
          "随分": "ずいぶん",
          "大きな": "おおきな",
          "荷物": "にもつ",
          "引っ越す": "ひっこす"
        }
      },
      {
        "ja": "実は今週末に祖父の米寿のお祝いがあるので、実家へ戻るんです。",
        "kana": "じつはこんしゅうまつにそふのべいじゅのおいわいがあるので、じっかへもどるんです。",
        "vi": "Thật ra cuối tuần này nhà tôi có lễ mừng thọ ông ngoại nên tôi về quê một chuyến.",
        "readings": {
          "実は": "じつは",
          "今週末": "こんしゅうまつ",
          "祖父": "そふ",
          "米寿": "べいじゅ",
          "お祝い": "おいわい",
          "実家": "じっか",
          "戻る": "もどる"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n5-ndesu-1",
        "type": "choice",
        "prompt": "「どうしたんですか。」—「お腹が ___ んです。」",
        "options": [
          "痛い",
          "痛いだ",
          "痛くて",
          "痛く"
        ],
        "answer": "痛い",
        "explanation": "Tính từ đuôi い đi trực tiếp với んです: 痛いんです."
      },
      {
        "id": "jlpt-n5-ndesu-2",
        "type": "fill",
        "prompt": "Điền dạng nối với danh từ: 今日は休み ___ んです。",
        "answer": "な",
        "explanation": "Danh từ đi với んです phải có な: 休みなんです."
      },
      {
        "id": "jlpt-n5-ndesu-3",
        "type": "order",
        "prompt": "Sắp xếp: Tại sao hôm qua bạn lại không đến?",
        "options": [
          "来なかったんですか",
          "どうして昨日は"
        ],
        "answer": "どうして昨日は来なかったんですか",
        "explanation": "Trật tự: どうして昨日は + 来なかったんですか."
      },
      {
        "id": "jlpt-n5-ndesu-4",
        "type": "choice",
        "prompt": "Động từ「行きます」khi chia với んです dạng quá khứ phủ định:",
        "options": [
          "行かなかったんです",
          "行かないんです",
          "行きますんです",
          "行ったではないんです"
        ],
        "answer": "行かなかったんです",
        "explanation": "Thể thông thường quá khứ phủ định: 行かなかった + んです."
      },
      {
        "id": "jlpt-n5-ndesu-5",
        "type": "fill",
        "prompt": "Điền từ giải thích hoàn cảnh: バスが来なかった ___。",
        "answer": "んです",
        "explanation": "Đuôi giải thích hoàn cảnh là んです."
      },
      {
        "id": "jlpt-n5-ndesu-6",
        "type": "order",
        "prompt": "Sắp xếp: Tôi muốn học tiếng Nhật, bạn chỉ giúp tôi được không?",
        "options": [
          "教えていただけませんか",
          "日本語を勉強したいんですが、"
        ],
        "answer": "日本語を勉強したいんですが、教えていただけませんか",
        "explanation": "Trật tự mở đầu nhờ vả: 〜んですが、+ nhờ vả."
      },
      {
        "id": "jlpt-n5-ndesu-7",
        "type": "choice",
        "prompt": "Khi thấy bạn ôm bụng nhăn nhó, câu hỏi thăm tự nhiên nhất là:",
        "options": [
          "どうしたんですか",
          "どうですか",
          "何をしますか",
          "だれですか"
        ],
        "answer": "どうしたんですか",
        "explanation": "Hỏi han tình huống khác thường: どうしたんですか (Bạn bị làm sao thế?)."
      },
      {
        "id": "jlpt-n5-ndesu-8",
        "type": "fill",
        "prompt": "Chia tính từ な「暇」: 今はあまり ___ なんです (không bận/rảnh)。",
        "answer": "暇",
        "explanation": "Tính từ な + なんです: 暇なんです."
      },
      {
        "id": "jlpt-n5-ndesu-9",
        "type": "choice",
        "prompt": "Dạng trang trọng trong văn viết của「〜んです」là gì?",
        "options": [
          "〜のです",
          "〜んです",
          "〜からだ",
          "〜わけだ"
        ],
        "answer": "〜のです",
        "explanation": "Văn viết trang trọng của んです là のです."
      },
      {
        "id": "jlpt-n5-ndesu-10",
        "type": "order",
        "prompt": "Sắp xếp: Vì tôi bị sốt nên xin phép về sớm.",
        "options": [
          "早く帰ってもいいですか",
          "熱があるんです。"
        ],
        "answer": "熱があるんです。早く帰ってもいいですか",
        "explanation": "Trật tự: Đưa lý do んです + Xin phép."
      }
    ]
  },
  {
    "id": "jlpt-n4-hazu",
    "pattern": "〜はずだ・はずがない",
    "title": "Chắc chắn là / Chắc chắn không thể",
    "level": "N4",
    "position": 136,
    "meaning": "【Dạng 1】Khẳng định suy luận chắc chắn dựa trên lịch trình hay căn cứ rành rành (〜はずだ)\n【Dạng 2】Bác bỏ thẳng thừng vì thấy chuyện đó phi lý, không đời nào xảy ra được (〜はずがない)",
    "formation": "【Dạng 1】Thể thường (V/A/N) + はずだ (Aな + な / N + の)\n【Dạng 2】Thể thường (V/A/N) + はずがない / はずはない",
    "explanation": "Dùng khi bạn không đoán mò theo cảm tính mà có cơ sở hẳn hoi để kết luận: chẳng hạn nhớ rõ mình đã gửi thư từ hôm qua thì hôm nay họ phải nhận được rồi, hoặc tin chắc một người cẩn thận sẽ không bao giờ làm ra chuyện bất cẩn như thế.",
    "notes": "Chú thích phân biệt:\n- はずだ: Dự đoán khách quan dựa trên dữ liệu/lý lẽ (anh ấy học giỏi thì chắc chắn đỗ).\n- にちがいない: Suy đoán chủ quan dựa trên linh tính/trực giác mạnh mẽ của bản thân.",
    "mistake": "Cảnh báo lỗi: Danh từ tuyệt đối phải thêm trợ từ の (VD: 日本人のはずだ, không nói 日本人はずだ). Tính từ đuôi な phải giữ な (VD: 暇なはずだ).",
    "related": [
      "mnn-46",
      "jlpt-n5-kamoshirenai"
    ],
    "examples": [
      {
        "ja": "昨日宅配便を出したばかりだから、今日の午後には実家に届くはずです。",
        "kana": "きのうたくはいびんをだしたばかりだから、きょうのごごにはじっかにとどくはずです。",
        "vi": "Hôm qua mới gửi chuyển phát xong nên chiều nay chắc chắn hàng sẽ tới nhà ở quê thôi.",
        "readings": {
          "昨日": "きのう",
          "宅配便": "たくはいびん",
          "出した": "だした",
          "今日": "きょう",
          "午後": "ごご",
          "実家": "じっか",
          "届く": "とどく"
        }
      },
      {
        "ja": "電源コンセントを抜いてあるのに、エアコンが勝手に動くはずがありません。",
        "kana": "でんげんこんせんとをぬいてあるのに、えあこんがかってにうごくはずがありません。",
        "vi": "Rõ ràng đã rút phích điện ra rồi thì làm sao điều hòa tự dưng chạy được.",
        "readings": {
          "電源": "でんげん",
          "抜いて": "ぬいて",
          "勝手": "かって",
          "動く": "うごく"
        }
      },
      {
        "ja": "これだけ丁寧に下見をしたんですから、明日のイベントは成功するはずです。",
        "kana": "これだけていねいにしたみをしたんですから、あしたのいべんとはせいこうするはずです。",
        "vi": "Mình đã đi tiền trạm kỹ lưỡng tới mức này rồi thì sự kiện ngày mai kiểu gì cũng thành công thôi.",
        "readings": {
          "丁寧": "ていねい",
          "下見": "したみ",
          "明日": "あした",
          "成功": "せいこう"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-hazu-1",
        "type": "choice",
        "prompt": "田中さんは英語が得意だから、読める ___ です。",
        "options": [
          "はず",
          "つもり",
          "わけ",
          "そう"
        ],
        "answer": "はず",
        "explanation": "Dựa trên căn cứ chắc chắn: V thể thường + はずです."
      },
      {
        "id": "jlpt-n4-hazu-2",
        "type": "fill",
        "prompt": "Điền trợ từ nối danh từ với はず: 彼は日本人 ___ はずです。",
        "answer": "の",
        "explanation": "Danh từ + の + はずだ: 日本人のはずです."
      },
      {
        "id": "jlpt-n4-hazu-3",
        "type": "order",
        "prompt": "Sắp xếp: Chuyến tàu chắc chắn sẽ đến đúng giờ.",
        "options": [
          "電車は",
          "時間通りに",
          "来る",
          "はずです"
        ],
        "answer": "電車は時間通りに来るはずです",
        "explanation": "Cấu trúc phán đoán: V từ điển + はずです."
      },
      {
        "id": "jlpt-n4-hazu-4",
        "type": "choice",
        "prompt": "彼が犯人の ___ がありません。アリバイがあります。",
        "options": [
          "はず",
          "わけ",
          "こと",
          "もの"
        ],
        "answer": "はず",
        "explanation": "Phủ định chắc chắn không thể: はずがない."
      },
      {
        "id": "jlpt-n4-hazu-5",
        "type": "fill",
        "prompt": "Điền đuôi liên kết tính từ な: この機械の使い方は簡単 ___ はずです。",
        "answer": "な",
        "explanation": "Tính từ な + な + はず: 簡単なはずです."
      },
      {
        "id": "jlpt-n4-hazu-6",
        "type": "choice",
        "prompt": "鍵をポケットに入れた ___ なのに、見つかりません。",
        "options": [
          "はず",
          "よう",
          "そう",
          "ため"
        ],
        "answer": "はず",
        "explanation": "〜はずなのに: đinh ninh chắc chắn đã làm vậy mà thực tế lại khác."
      },
      {
        "id": "jlpt-n4-hazu-7",
        "type": "order",
        "prompt": "Sắp xếp: Hôm nay là chủ nhật nên bưu điện chắc chắn nghỉ.",
        "options": [
          "今日は",
          "日曜日だから",
          "郵便局は",
          "休みなはずです"
        ],
        "answer": "今日は日曜日だから郵便局は休みなはずです",
        "explanation": "Trật tự: Lý do logic + Chủ ngữ + Danh từ tính thái + なはずです."
      },
      {
        "id": "jlpt-n4-hazu-8",
        "type": "choice",
        "prompt": "子供にそんな難しいことが ___ はずがない。",
        "options": [
          "分かる",
          "分かり",
          "分かって",
          "分かろう"
        ],
        "answer": "分かる",
        "explanation": "V thể thường (khẳng định) + はずがない: 分かるはずがない."
      },
      {
        "id": "jlpt-n4-hazu-9",
        "type": "fill",
        "prompt": "Điền dạng phủ định: 来週は試験がない ___ です。（ありません）",
        "answer": "ないはず",
        "explanation": "Không có: ない + はずです = ないはずです."
      },
      {
        "id": "jlpt-n4-hazu-10",
        "type": "order",
        "prompt": "Sắp xếp: Anh ấy nhất định không thể nói dối.",
        "options": [
          "彼が",
          "嘘を",
          "つくはずが",
          "ありません"
        ],
        "answer": "彼が嘘をつくはずがありません",
        "explanation": "Trật tự: Chủ ngữ が + Tân ngữ + V + はずがありません."
      }
    ]
  },
  {
    "id": "jlpt-n4-youkamoshirenai",
    "pattern": "〜ようだ・ように",
    "title": "Hình như là / Có vẻ như (trực giác)",
    "level": "N4",
    "position": 142,
    "meaning": "【Dạng 1】Rút ra suy đoán có vẻ đúng dựa vào dấu hiệu nghe thấy, ngửi thấy hoặc nhìn thấy (〜ようだ)\n【Dạng 2】Ví von một hành động hay tính chất giống hệt một hình ảnh gợi cảm (〜ように)",
    "formation": "【Dạng 1】Thể thường (V/A/N) + ようだ (Aな + な / N + の)\n【Dạng 2】N + のように / V thể thường + ように (hành động như)",
    "explanation": "Giúp bạn diễn đạt trực giác sau khi trực tiếp cảm nhận qua giác quan — chẳng hạn ngửi thấy mùi khét đoán nhà hàng xóm nấu khê, hoặc miêu tả sinh động cảnh tuyết rơi dày tựa như cánh hoa bay.",
    "notes": "Chú thích phân biệt:\n- ようだ: Suy đoán dựa trên cảm giác trực giác, âm thanh hoặc mùi (VD: Có mùi khét, hình như cháy).\n- そうだ: Nhìn diện mạo tức thời trước mắt (VD: Quả táo trông có vẻ ngọt).\n- らしい: Nghe nguồn tin đồn hoặc bằng chứng khách quan từ bên ngoài.",
    "mistake": "Cảnh báo lỗi: Trước ようだ, danh từ phải thêm の (VD: 雨のようだ, sai: 雨ようだ).",
    "related": [
      "mnn-47",
      "bridge-n3-09"
    ],
    "examples": [
      {
        "ja": "台所から香ばしい匂いがしてくるので、パンが焼き上がったようです。",
        "kana": "だいどころからこうばしいにおいがしてくるので、ぱんがやきあがったようです。",
        "vi": "Thấy mùi thơm nức bay từ bếp ra, hình như bánh mì nướng chín rồi đấy.",
        "readings": {
          "台所": "だいどころ",
          "香ばしい": "こうばしい",
          "匂い": "におい",
          "焼き上がった": "やきあがった"
        }
      },
      {
        "ja": "隣の部屋は電気が消えているし、もうみんな寝たようですね。",
        "kana": "となりのへやはでんきがきえているし、もうみんなねたようですね。",
        "vi": "Phòng bên cạnh tắt đèn tối om rồi, coi bộ mọi người đi ngủ hết cả rồi nhỉ.",
        "readings": {
          "隣": "となり",
          "部屋": "へや",
          "電気": "でんき",
          "消えて": "きえて",
          "寝た": "ねた"
        }
      },
      {
        "ja": "夜空に浮かぶ満月が、まるで大きな銀の皿のように輝いています。",
        "kana": "よぞらにうかぶまんげつが、まるでおおきなぎんのさらのようにかがやいています。",
        "vi": "Vầng trăng tròn lơ lửng trên bầu trời đêm sáng rực hệt như một chiếc đĩa bạc khổng lồ.",
        "readings": {
          "夜空": "よぞら",
          "浮かぶ": "うかぶ",
          "満月": "まんげつ",
          "大きな": "おおきな",
          "銀": "ぎん",
          "皿": "さら",
          "輝いて": "かがやいて"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-youkamoshirenai-1",
        "type": "choice",
        "prompt": "隣の部屋から声がします。誰か ___ ようです。",
        "options": [
          "いる",
          "いて",
          "いた",
          "います"
        ],
        "answer": "いる",
        "explanation": "Thể thường + ようだ: いるようです."
      },
      {
        "id": "jlpt-n4-youkamoshirenai-2",
        "type": "fill",
        "prompt": "Điền từ nối: 静かですから、彼は親切 ___ ようです。",
        "answer": "な",
        "explanation": "Tính từ đuôi な đi với な trước ようだ: 親切なようです."
      },
      {
        "id": "jlpt-n4-youkamoshirenai-3",
        "type": "order",
        "prompt": "Sắp xếp: Hình như cơn mưa sắp tạnh.",
        "options": [
          "雨が",
          "止む",
          "よう",
          "です"
        ],
        "answer": "雨が止むようです",
        "explanation": "Trật tự suy đoán: V(thể thường) + ようです."
      },
      {
        "id": "jlpt-n4-youkamoshirenai-4",
        "type": "choice",
        "prompt": "外が暗くなってきました。雨が ___ ようです。",
        "options": [
          "降る",
          "降って",
          "降り",
          "降ろう"
        ],
        "answer": "降る",
        "explanation": "V thể từ điển + ようです: 降るようです."
      },
      {
        "id": "jlpt-n4-youkamoshirenai-5",
        "type": "fill",
        "prompt": "Điền từ nối danh từ ví von: 鳥 ___ 自由に空を飛びたい。",
        "answer": "のように",
        "explanation": "So sánh ví von: Danh từ + のように (tựa như cánh chim)."
      },
      {
        "id": "jlpt-n4-youkamoshirenai-6",
        "type": "choice",
        "prompt": "このスープは変な味がします。牛乳が腐って ___ ようです。",
        "options": [
          "いる",
          "ある",
          "みる",
          "おく"
        ],
        "answer": "いる",
        "explanation": "Trạng thái ôi thiu tiếp diễn: 腐っているようです."
      },
      {
        "id": "jlpt-n4-youkamoshirenai-7",
        "type": "order",
        "prompt": "Sắp xếp: Anh ấy chạy nhanh tựa như gió vậy.",
        "options": [
          "彼は",
          "風のように",
          "速く",
          "走ります"
        ],
        "answer": "彼は風のように速く走ります",
        "explanation": "Trật tự so sánh: Chủ ngữ + Nのように + Phó từ + V."
      },
      {
        "id": "jlpt-n4-youkamoshirenai-8",
        "type": "choice",
        "prompt": "先生は今日、とてもお忙しい ___ です。",
        "options": [
          "よう",
          "そう",
          "らしい",
          "はず"
        ],
        "answer": "よう",
        "explanation": "Tính từ い + ようです: お忙しいようです."
      },
      {
        "id": "jlpt-n4-youkamoshirenai-9",
        "type": "fill",
        "prompt": "Điền trợ từ danh từ suy đoán: 救急車の音が聞こえます。事故 ___ ようです。",
        "answer": "の",
        "explanation": "N + の + ようだ: 事故のようです (hình như có vụ tai nạn)."
      },
      {
        "id": "jlpt-n4-youkamoshirenai-10",
        "type": "order",
        "prompt": "Sắp xếp: Hình như cuộc họp đã kết thúc rồi.",
        "options": [
          "会議は",
          "もう",
          "終わった",
          "ようです"
        ],
        "answer": "会議はもう終わったようです",
        "explanation": "Trật tự: Chủ ngữ + Đã xong + Quá khứ Vた + ようです."
      }
    ]
  },
  {
    "id": "jlpt-n4-bakari",
    "pattern": "〜たばかり・ばかり",
    "title": "Vừa mới làm xong (cảm giác chủ quan) / Toàn là",
    "level": "N4",
    "position": 138,
    "meaning": "【Dạng 1】Kể cảm giác một việc chỉ vừa mới xảy ra gần đây thôi (Vたばかり)\n【Dạng 2】Than phiền ai đó cứ làm lặp đi lặp lại mãi một chuyện hoặc toàn một loại đồ đạc gây ngán ngẩm (Nばかり・Vてばかり)",
    "formation": "【Dạng 1】Vた + ばかりだ\n【Dạng 2】N + ばかり / Vて + ばかりいる",
    "explanation": "Dù hai dạng viết giống hệt nhau nhưng mục đích dùng khác hẳn: Vたばかり nói về cảm nhận mới mẻ trong tâm trí (kể cả chuyện cưới vài tháng trước vẫn thấy như mới hôm qua), còn Vてばかり lại để cằn nhằn khi thấy ai đó cứ sa đà vào một việc không chịu đổi.",
    "notes": "Chú thích phân biệt:\n- Vたばかり: Cảm giác chủ quan (dù mua xe 3 tháng trước, vẫn nói 買ったばかり).\n- Vたところ: Khoảnh khắc khách quan vừa kết thúc ngay tức thì chỉ vài giây/vài phút trước.",
    "mistake": "Cảnh báo lỗi: Vたばかり đi với động từ thể た. Nばかり đi thẳng với danh từ chỉ số lượng hoặc danh từ đối tượng.",
    "related": [
      "mnn-46",
      "jlpt-n4-tokoro"
    ],
    "examples": [
      {
        "ja": "先ほどランチを食べたばかりなのに、甘いケーキの匂いにつられてしまいました。",
        "kana": "さきほどらんちをたべたばかりなのに、あまいけーきのにおいにつられてしまいました。",
        "vi": "Vừa mới ăn trưa cách đây không lâu thế mà tôi lại bị mùi bánh ngọt quyến rũ rồi.",
        "readings": {
          "先ほど": "さきほど",
          "食べた": "たべた",
          "甘い": "あまい",
          "匂い": "におい"
        }
      },
      {
        "ja": "最近、野菜をとらずにコンビニの弁当ばかり食べているので栄養が偏りそうです。",
        "kana": "さいきん、やさいをとらずにこんびにのべんとうばかりたべているのでえいようがかたよりそうです。",
        "vi": "Dạo này chẳng chịu ăn rau mà toàn ăn cơm hộp cửa hàng tiện lợi nên dễ thiếu chất mất.",
        "readings": {
          "最近": "さいきん",
          "野菜": "やさい",
          "弁当": "べんとう",
          "食べて": "たべて",
          "栄養": "えいよう",
          "偏り": "かたより"
        }
      },
      {
        "ja": "去年の春に就職したばかりですが、おかげで一人でも業務を回せるようになりました。",
        "kana": "きょねんのはるにしゅうしょくしたばかりですが、おかげでひとりでもぎょうむをまわせるようになりました。",
        "vi": "Mới đi làm chính thức từ mùa xuân năm ngoái thôi nhưng nhờ vậy mà tôi đã tự xoay xở được công việc một mình.",
        "readings": {
          "去年": "きょねん",
          "春": "はる",
          "就職": "しゅうしょく",
          "一人": "ひとり",
          "業務": "ぎょうむ",
          "回せる": "まわせる"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-bakari-1",
        "type": "choice",
        "prompt": "このパソコンは先週 ___ ばかりです。",
        "options": [
          "買った",
          "買う",
          "買っている",
          "買おう"
        ],
        "answer": "買った",
        "explanation": "Vừa mới làm: Vた + ばかり: 買ったばかり."
      },
      {
        "id": "jlpt-n4-bakari-2",
        "type": "fill",
        "prompt": "Điền từ chỉ thói quen tiêu cực: テレビを見て ___ いないで宿題をしなさい。",
        "answer": "ばかり",
        "explanation": "Vて + ばかりいる: Toàn là xem tivi."
      },
      {
        "id": "jlpt-n4-bakari-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi vừa ăn trưa xong nên vẫn còn no.",
        "options": [
          "昼ご飯を",
          "食べた",
          "ばかりなので",
          "お腹がいっぱいです"
        ],
        "answer": "昼ご飯を食べたばかりなのでお腹がいっぱいです",
        "explanation": "Trật tự: Vたばかり + なので + Kết quả."
      },
      {
        "id": "jlpt-n4-bakari-4",
        "type": "choice",
        "prompt": "肉 ___ 食べないで、野菜も食べなさい。",
        "options": [
          "ばかり",
          "ところ",
          "ほど",
          "わけ"
        ],
        "answer": "ばかり",
        "explanation": "N + ばかり: Chỉ toàn ăn thịt."
      },
      {
        "id": "jlpt-n4-bakari-5",
        "type": "fill",
        "prompt": "Điền thể đúng của động từ 入る: 会社に ___ ばかりの新人です。",
        "answer": "入った",
        "explanation": "Vた + ばかり: 入ったばかり (vừa mới vào công ty)."
      },
      {
        "id": "jlpt-n4-bakari-6",
        "type": "choice",
        "prompt": "さっき ___ ばかりなのに、もうお腹が空きました。",
        "options": [
          "食べた",
          "食べる",
          "食べて",
          "食べよう"
        ],
        "answer": "食べた",
        "explanation": "さっき + Vたばかり: vừa mới ăn lúc nãy."
      },
      {
        "id": "jlpt-n4-bakari-7",
        "type": "order",
        "prompt": "Sắp xếp: Em gái suốt ngày chỉ chơi điện tử.",
        "options": [
          "妹は",
          "ゲームをして",
          "ばかり",
          "います"
        ],
        "answer": "妹はゲームをしてばかりいます",
        "explanation": "Trật tự: Chủ ngữ + Tân ngữ + Vて + ばかりいます."
      },
      {
        "id": "jlpt-n4-bakari-8",
        "type": "choice",
        "prompt": "日本に ___ ばかりの時は、日本語が話せませんでした。",
        "options": [
          "来た",
          "来る",
          "来て",
          "来よう"
        ],
        "answer": "来た",
        "explanation": "Vた + ばかりの時: Khi vừa mới tới."
      },
      {
        "id": "jlpt-n4-bakari-9",
        "type": "fill",
        "prompt": "Điền từ còn thiếu: 文句 ___ 言っていないで手伝ってください。",
        "answer": "ばかり",
        "explanation": "N + ばかり: 文句ばかり (toàn là phàn nàn cằn nhằn)."
      },
      {
        "id": "jlpt-n4-bakari-10",
        "type": "order",
        "prompt": "Sắp xếp: Cuốn sách này tôi vừa mới mua ban sáng.",
        "options": [
          "この本は",
          "今朝",
          "買った",
          "ばかりです"
        ],
        "answer": "この本は今朝買ったばかりです",
        "explanation": "Trật tự: Chủ ngữ + Thời gian + Vた + ばかりです."
      }
    ]
  },
  {
    "id": "jlpt-n4-tokoro",
    "pattern": "〜ところだ（Vる・Vている・Vた）",
    "title": "Đúng vào thời điểm (sắp làm / đang làm / vừa làm xong)",
    "level": "N4",
    "position": 137,
    "meaning": "【Dạng 1】Báo cho người khác biết mình chuẩn bị bắt tay làm ngay tức thì (Vる + ところだ)\n【Dạng 2】Báo mình đang giữa lúc thực hiện công đoạn đó (Vている + ところだ)\n【Dạng 3】Báo vừa dứt tay xong xuôi ngay trước lúc nói chuyện (Vた + ところだ)",
    "formation": "【Dạng 1】V từ điển + ところだ (thường đi với これから, 今から)\n【Dạng 2】Vている + ところだ (thường đi với 今, ちょうど)\n【Dạng 3】Vた + ところだ (thường đi với たった今)",
    "explanation": "Giống như một thước đo tiến độ trực tiếp từng giây từng phút trong công việc hay hẹn hò: khi đồng nghiệp gọi hỏi xong chưa hay đang đâu rồi, bạn dùng ところだ để trả lời chính xác mình đang ở đúng khâu nào.",
    "notes": "Chú thích phân biệt:\n- Vたところだ: Đi kèm たった今 (vừa kết thúc trong nháy mắt vài giây/vài phút).\n- Vたばかりだ: Cảm giác tâm lý của người nói, có thể dùng cho sự việc đã qua một tuần, một tháng.",
    "mistake": "Cảnh báo lỗi: Không dùng Vたところ cho việc đã diễn ra cách đây nhiều ngày.",
    "related": [
      "mnn-46",
      "jlpt-n4-bakari"
    ],
    "examples": [
      {
        "ja": "ちょうどこれから夕飯の支度を始めるところなので、後で折り返しますね。",
        "kana": "ちょうどこれからゆうはんのしたくをはじめるところなので、あとでおりかえしますね。",
        "vi": "Đúng lúc tôi chuẩn bị bắt tay nấu bữa tối đây, lát nữa tôi gọi lại cho bạn nhé.",
        "readings": {
          "夕飯": "ゆうはん",
          "支度": "したく",
          "始める": "はじめる",
          "後": "あと",
          "折り返します": "おりかえします"
        }
      },
      {
        "ja": "すみません、今は設計図の細かい数値をチェックしているところです。",
        "kana": "すみません、いまはせっけいずのこまかいすうちをちぇっくしているところです。",
        "vi": "Xin lỗi chờ chút nhé, giờ tôi đang rà từng con số chi tiết trên bản vẽ thiết kế đây.",
        "readings": {
          "今": "いま",
          "設計図": "せっけいず",
          "細かい": "こまかい",
          "数値": "すうち"
        }
      },
      {
        "ja": "たった今、荷物の発送手続きを済ませて郵便局から出たところです。",
        "kana": "たったいま、にもつのはっそうてつづきをすませてゆうびんきょくからでたところです。",
        "vi": "Tôi vừa mới làm xong thủ tục gửi hàng và bước chân ra khỏi bưu điện tức thì luôn.",
        "readings": {
          "今": "いま",
          "荷物": "にもつ",
          "発送手続き": "はっそうてつづき",
          "済ませて": "すませて",
          "郵便局": "ゆうびんきょく",
          "出た": "でた"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-tokoro-1",
        "type": "choice",
        "prompt": "これからお風呂に ___ ところです。",
        "options": [
          "入る",
          "入った",
          "入っている",
          "入り"
        ],
        "answer": "入る",
        "explanation": "これから (chuẩn bị làm): V từ điển + ところ: 入るところ."
      },
      {
        "id": "jlpt-n4-tokoro-2",
        "type": "fill",
        "prompt": "Điền từ: たった今、荷物が届い ___ ところです。",
        "answer": "た",
        "explanation": "たった今 (vừa mới xong): Vた + ところ: 届いたところ."
      },
      {
        "id": "jlpt-n4-tokoro-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi hiện đang kiểm tra tài liệu.",
        "options": [
          "今、書類を",
          "調べている",
          "ところ",
          "です"
        ],
        "answer": "今、書類を調べているところです",
        "explanation": "Trật tự: Đang làm gì: Vている + ところです."
      },
      {
        "id": "jlpt-n4-tokoro-4",
        "type": "choice",
        "prompt": "今からご飯を ___ ところですから、一緒に食べませんか。",
        "options": [
          "食べる",
          "食べた",
          "食べている",
          "食べ"
        ],
        "answer": "食べる",
        "explanation": "今から: sắp sửa ăn: 食べる + ところ."
      },
      {
        "id": "jlpt-n4-tokoro-5",
        "type": "fill",
        "prompt": "Điền thể đúng của động từ 帰る: たった今、家に ___ ところです。",
        "answer": "帰った",
        "explanation": "たった今: vừa mới về đến nơi: 帰ったところ."
      },
      {
        "id": "jlpt-n4-tokoro-6",
        "type": "choice",
        "prompt": "ちょうど今、彼と電話で ___ ところです。",
        "options": [
          "話している",
          "話す",
          "話した",
          "話そう"
        ],
        "answer": "話している",
        "explanation": "ちょうど今: đang trong lúc nói chuyện: 話しているところ."
      },
      {
        "id": "jlpt-n4-tokoro-7",
        "type": "order",
        "prompt": "Sắp xếp: Tàu điện bây giờ chuẩn bị chuyển bánh.",
        "options": [
          "電車が",
          "今にも",
          "発車する",
          "ところです"
        ],
        "answer": "電車が今にも発車するところです",
        "explanation": "Trật tự: Chủ ngữ + Phó từ sắp sửa + V từ điển + ところです."
      },
      {
        "id": "jlpt-n4-tokoro-8",
        "type": "choice",
        "prompt": "宿題はもう終わりましたか。— いえ、今 ___ ところです。",
        "options": [
          "やっている",
          "やった",
          "やる",
          "やろう"
        ],
        "answer": "やっている",
        "explanation": "Đang làm: 今やっているところです."
      },
      {
        "id": "jlpt-n4-tokoro-9",
        "type": "fill",
        "prompt": "Điền từ: 電車を降り ___ ところで財布がないことに気づいた。",
        "answer": "た",
        "explanation": "Vたところで: đúng khoảnh khắc vừa bước xuống tàu."
      },
      {
        "id": "jlpt-n4-tokoro-10",
        "type": "order",
        "prompt": "Sắp xếp: Tôi chuẩn bị gọi điện cho bạn đây.",
        "options": [
          "今からあなたに",
          "電話を",
          "かけようと",
          "していたところです"
        ],
        "answer": "今からあなたに電話をかけようとしていたところです",
        "explanation": "Trật tự: Đang đúng lúc định gọi điện thoại."
      }
    ]
  },
  {
    "id": "jlpt-n4-saseteitadaku",
    "pattern": "〜させていただけませんか",
    "title": "Xin phép đối phương cho mình làm gì (kính ngữ cao)",
    "level": "N4",
    "position": 143,
    "meaning": "【Dạng 1】Xin phép lịch sự để mình tự đứng ra làm một việc (〜させてください)\n【Dạng 2】Ngỏ lời xin phép thật khiêm nhường và tế nhị trong môi trường công sở, đối ngoại (〜させていただけませんか)",
    "formation": "V sai khiến (使役) thể て + ください / いただけませんか / もらえませんか\n- Nhóm 1: 書く → 書かせて\n- Nhóm 2: 食べる → 食べさせて\n- Nhóm 3: する → させて / 来る → 来させて",
    "explanation": "Thay vì tự ý quyết định hoặc nói thẳng làm người khác thấy đường đột, bạn dùng mẫu này để xin được bật đèn xanh từ sếp, khách hàng hoặc người có thẩm quyền — thể hiện thái độ tôn trọng và chuyên nghiệp.",
    "notes": "Chú thích phân biệt:\n- 〜ていただけませんか: Nhờ đối phương làm (VD: Bạn mở cửa giúp tôi được không?).\n- 〜させていただけませんか: Xin phép cho chính bản thân mình làm (VD: Xin phép cho tôi về sớm có được không?).",
    "mistake": "Cảnh báo lỗi: Tuyệt đối tránh nhầm giữa thể て (nhờ người khác làm) và thể sai khiến て (xin phép mình làm).",
    "related": [
      "mnn-48",
      "mnn-50"
    ],
    "examples": [
      {
        "ja": "来週の月曜日に銀行の手続きがあるので、午前中はお休みをいただけないでしょうか。",
        "kana": "らいしゅうのげつようびにぎんこうのてつづきがあるので、ごぜんちゅうはおやすみをいただけないでしょうか。",
        "vi": "Thứ Hai tuần sau tôi có việc làm thủ tục ngân hàng nên xin phép được nghỉ buổi sáng có được không ạ?",
        "readings": {
          "来週": "らいしゅう",
          "月曜日": "げつようび",
          "銀行": "ぎんこう",
          "手続き": "てつづき",
          "午前中": "ごぜんちゅう",
          "休み": "やすみ"
        }
      },
      {
        "ja": "内容に誤りがないか、今一度私の方で確認させてください。",
        "kana": "ないようにあやまりがないか、いまいちどわたしのほうでかくにんさせてください。",
        "vi": "Để tránh sai sót nội dung, xin cho phép phía tôi được kiểm tra lại thêm một lượt nữa ạ.",
        "readings": {
          "内容": "ないよう",
          "誤り": "あやまり",
          "今一度": "いまいちど",
          "私": "わたし",
          "方": "ほう",
          "確認": "かくにん"
        }
      },
      {
        "ja": "今回のシステム移行作業は、ぜひ私にも一部参加させていただけませんか。",
        "kana": "こんかいのしすてむいこうさぎょうは、ぜひわたしにもいちぶさんかさせていただけませんか。",
        "vi": "Đợt chuyển đổi hệ thống lần này, rất mong anh cho phép tôi được tham gia phụ trách một phần công việc với ạ?",
        "readings": {
          "今回": "こんかい",
          "移行作業": "いこうさぎょう",
          "私": "わたし",
          "一部": "いちぶ",
          "参加": "さんか"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-saseteitadaku-1",
        "type": "choice",
        "prompt": "この仕事は私に ___ いただけませんか。",
        "options": [
          "やらせて",
          "やって",
          "やられて",
          "やりまして"
        ],
        "answer": "やらせて",
        "explanation": "Xin phép cho tôi làm: やる → やらせて (sai khiến thể て) + いただけませんか."
      },
      {
        "id": "jlpt-n4-saseteitadaku-2",
        "type": "fill",
        "prompt": "Điền từ sai khiến: 少し休ま ___ いただけませんか。",
        "answer": "せて",
        "explanation": "休む → 休ませる → 休ませて いただけませんか."
      },
      {
        "id": "jlpt-n4-saseteitadaku-3",
        "type": "order",
        "prompt": "Sắp xếp: Xin phép cho tôi chụp một bức ảnh.",
        "options": [
          "写真を",
          "一枚",
          "撮らせて",
          "いただけますか"
        ],
        "answer": "写真を一枚撮らせていただけますか",
        "explanation": "Trật tự kính ngữ xin phép: Tân ngữ + Số lượng + V sai khiến thể て + いただけますか."
      },
      {
        "id": "jlpt-n4-saseteitadaku-4",
        "type": "choice",
        "prompt": "明日の午前中、病院へ行きたいので休 ___ ください。",
        "options": [
          "ませて",
          "んで",
          "まれて",
          "みまして"
        ],
        "answer": "ませて",
        "explanation": "Xin phép nghỉ: 休む → 休ませてください."
      },
      {
        "id": "jlpt-n4-saseteitadaku-5",
        "type": "fill",
        "prompt": "Điền thể sai khiến của する: 質問を ___ いただけませんか。",
        "answer": "させて",
        "explanation": "する → させて: 質問をさせていただけませんか."
      },
      {
        "id": "jlpt-n4-saseteitadaku-6",
        "type": "choice",
        "prompt": "すみません、この電話を ___ もらえませんか。",
        "options": [
          "使わせて",
          "使って",
          "使われて",
          "使いまして"
        ],
        "answer": "使わせて",
        "explanation": "Xin phép sử dụng: 使う → 使わせて + もらえませんか."
      },
      {
        "id": "jlpt-n4-saseteitadaku-7",
        "type": "order",
        "prompt": "Sắp xếp: Xin phép cho tôi được suy nghĩ một chút.",
        "options": [
          "少し",
          "考えさせて",
          "いただけ",
          "ないでしょうか"
        ],
        "answer": "少し考えさせていただけないでしょうか",
        "explanation": "Trật tự: Phó từ + V sai khiến thể て + いただけないでしょうか."
      },
      {
        "id": "jlpt-n4-saseteitadaku-8",
        "type": "choice",
        "prompt": "本日は私がご案内 ___ いただきます。",
        "options": [
          "させて",
          "して",
          "されて",
          "やりまして"
        ],
        "answer": "させて",
        "explanation": "Khiêm nhường ngữ thông báo bản thân đảm nhiệm: ご案内させていただきます."
      },
      {
        "id": "jlpt-n4-saseteitadaku-9",
        "type": "fill",
        "prompt": "Điền thể sai khiến của 読む: その資料を私にも ___ てください。",
        "answer": "読ませ",
        "explanation": "読む → 読ませる → 読ませてください (hãy cho tôi đọc với)."
      },
      {
        "id": "jlpt-n4-saseteitadaku-10",
        "type": "order",
        "prompt": "Sắp xếp: Xin phép cho tôi được nói lời cảm ơn.",
        "options": [
          "一言",
          "お礼を",
          "言わせて",
          "ください"
        ],
        "answer": "一言お礼を言わせてください",
        "explanation": "Trật tự: Phó từ + Tân ngữ + V sai khiến thể て + ください."
      }
    ]
  },
  {
    "id": "jlpt-n4-ba",
    "pattern": "〜ば",
    "title": "Điều kiện giả định mang tính quy luật",
    "level": "N4",
    "position": 130,
    "meaning": "【Dạng 1】Đặt điều kiện cần thiết để dẫn tới kết quả tất yếu hoặc tự nhiên (〜ば)\n【Dạng 2】Diễn tả mức độ tăng tiến song hành theo kiểu làm càng nhiều thì kết quả càng rõ (〜ば〜ほど)\n【Dạng 3】Hỏi thăm cách xử lý hoặc gợi ý hướng giải quyết nhẹ nhàng (〜ばいい)",
    "formation": "【Dạng 1】Động từ thể điều kiện (Vば)\n・Nhóm 1: Đổi đuôi [u] thành [eba] (行けば、話せば)\n・Nhóm 2: Bỏ る thêm れば (食べれば、見れば)\n・Nhóm 3: すれば、くれば\n【Dạng 2】Tính từ đuôi い: Bỏ い thêm ければ (安ければ)\n【Dạng 3】Tính từ な / Danh từ: なら / であれば",
    "explanation": "Dùng khi bạn muốn nêu điều kiện cốt lõi để vấn đề được giải quyết ('chỉ cần làm thế này là ổn'), nói về một quy luật tự nhiên hoặc nhờ người khác chỉ cho nên làm thế nào thì hợp lý.",
    "notes": "Chú thích phân biệt: Vế sau của 〜ば thường KHÔNG dùng câu mệnh lệnh hay ý chí của người nói (trừ khi động từ ở vế trước là trạng thái hoặc tính từ). Muốn dùng mệnh lệnh, ý chí thì dùng 〜たら.",
    "mistake": "Tránh dùng 〜ば khi vế sau là hành vi ý chí nếu vế trước là hành động có chủ ý (ví dụ: 日本へ行けば買い物しよう là không tự nhiên, nên dùng 日本へ行ったら買い物しよう).",
    "related": [
      "mnn-35",
      "jlpt-n4-tara"
    ],
    "examples": [
      {
        "ja": "窓を少し開けて空気を入れ替えれば、部屋の湿気もすぐ下がります。",
        "kana": "まどをすこしあけてくうきをいれかえれば、へやのしっけもすぐさがります。",
        "vi": "Chỉ cần mở hé cửa sổ cho thoáng khí là độ ẩm trong phòng sẽ giảm xuống ngay.",
        "readings": {
          "窓": "まど",
          "少し": "すこし",
          "開けて": "あけて",
          "空気": "くうき",
          "入れ替えれば": "いれかえれば",
          "部屋": "へや",
          "湿気": "しっけ",
          "下がります": "さがります"
        }
      },
      {
        "ja": "この和食のスープは、弱火でじっくり煮込めば煮込むほど深い味わいになります。",
        "kana": "このわしょくのすーぷは、よわびでじっくりにこめばにこむほどふかいあじわいになります。",
        "vi": "Nước dùng món Nhật này càng ninh nhỏ lửa liu riu thì vị lại càng ngọt thanh đậm đà.",
        "readings": {
          "和食": "わしょく",
          "弱火": "よわび",
          "煮込めば": "にこめば",
          "煮込む": "にこむ",
          "深い": "ふかい",
          "味わい": "あじわい"
        }
      },
      {
        "ja": "忘れ物をしたときは、どこの窓口へ届け出ればいいのでしょうか。",
        "kana": "わすれものをしたときは、どこのまどぐちへとどけでればいいのでしょうか。",
        "vi": "Khi đánh rơi đồ thì tôi nên tới quầy nào để trình báo vậy ạ?",
        "readings": {
          "忘れ物": "わすれもの",
          "窓口": "まどぐち",
          "届け出れば": "とどけでれば"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-ba-1",
        "type": "choice",
        "prompt": "薬を ___ 熱が下がります。",
        "options": [
          "飲めば",
          "飲むば",
          "飲んだらば",
          "飲め"
        ],
        "answer": "飲めば",
        "explanation": "Nhóm 1: 飲みます → 飲めば."
      },
      {
        "id": "jlpt-n4-ba-2",
        "type": "fill",
        "prompt": "Chia tính từ「高い」sang thể điều kiện: ___ 買いません (nếu đắt thì không mua)。",
        "answer": "高ければ",
        "explanation": "Tính từ đuôi い: Bỏ い + ければ → 高ければ."
      },
      {
        "id": "jlpt-n4-ba-3",
        "type": "order",
        "prompt": "Sắp xếp: Nếu chăm chỉ luyện tập thì sẽ trở nên giỏi giang.",
        "options": [
          "上手になります",
          "練習すれば"
        ],
        "answer": "練習すれば上手になります",
        "explanation": "Trật tự: 練習すれば + 上手になります."
      },
      {
        "id": "jlpt-n4-ba-4",
        "type": "choice",
        "prompt": "Động từ「来ます」(đến) chia sang thể ば là gì?",
        "options": [
          "くれば",
          "きれば",
          "こ入れば",
          "くるば"
        ],
        "answer": "くれば",
        "explanation": "Động từ bất quy tắc 来ます chia thành くれば."
      },
      {
        "id": "jlpt-n4-ba-5",
        "type": "fill",
        "prompt": "Chia động từ「急ぎます」: ___ 終電に間に合います (nếu vội thì sẽ kịp)。",
        "answer": "急げば",
        "explanation": "急ぎます → 急げば."
      },
      {
        "id": "jlpt-n4-ba-6",
        "type": "order",
        "prompt": "Sắp xếp: Nếu không hiểu thì bạn nên hỏi giáo viên.",
        "options": [
          "先生に聞いたほうがいいです",
          "分からなければ"
        ],
        "answer": "分からなければ先生に聞いたほうがいいです",
        "explanation": "Trật tự: 分からなければ + 先生に聞いたほうがいいです."
      },
      {
        "id": "jlpt-n4-ba-7",
        "type": "choice",
        "prompt": "Thể điều kiện phủ định của「行きます」là gì?",
        "options": [
          "行かなければ",
          "行けばない",
          "行かなくば",
          "行かないれば"
        ],
        "answer": "行かなければ",
        "explanation": "Phủ định: 行かない → 行かなければ."
      },
      {
        "id": "jlpt-n4-ba-8",
        "type": "fill",
        "prompt": "Điền từ khuyên răn: どう ___ いいですか (Tôi nên làm thế nào bây giờ?)。",
        "answer": "すれば",
        "explanation": "Cụm từ hỏi xin lời khuyên: どうすればいいですか."
      },
      {
        "id": "jlpt-n4-ba-9",
        "type": "choice",
        "prompt": "Mẫu câu「読めば読むほど面白い」mang ý nghĩa gì?",
        "options": [
          "Càng đọc thì lại càng thấy thú vị",
          "Nếu đọc một lần thì thấy thú vị",
          "Đọc xong rồi mới thấy thú vị",
          "Dù không đọc cũng thấy thú vị"
        ],
        "answer": "Càng đọc thì lại càng thấy thú vị",
        "explanation": "Cấu trúc 〜ば〜ほど: Càng... càng..."
      },
      {
        "id": "jlpt-n4-ba-10",
        "type": "order",
        "prompt": "Sắp xếp: Nếu thời tiết đẹp thì chúng ta đi dạo nhé.",
        "options": [
          "散歩しましょう",
          "天気がよければ"
        ],
        "answer": "天気がよければ散歩しましょう",
        "explanation": "Trật tự: 天気がよければ + 散歩しましょう."
      }
    ]
  },
  {
    "id": "jlpt-n4-tara",
    "pattern": "〜たら",
    "title": "Điều kiện giả định & Trình tự hành động",
    "level": "N4",
    "position": 131,
    "meaning": "【Dạng 1】Đặt giả thuyết tình huống bất kỳ để tính trước phương án (Nếu như...)\n【Dạng 2】Hẹn hành động tiếp nối ngay sau khi xong việc trước (Khi nào xong thì...)\n【Dạng 3】Kể lại phát hiện bất ngờ ngay sau khi mình vừa làm một động tác nào đó",
    "formation": "Động từ/Tính từ thể quá khứ ngắn (thể た) + ら\n・Vた + ら\n・Vなかった + ら\n・Aかった + ら / Aじゃなかった + ら\n・N / Aな だった + ら",
    "explanation": "Đây là mẫu điều kiện đa năng và dễ dùng nhất trong giao tiếp thực tế: từ việc hẹn bạn lúc nào xong việc thì đi ăn, đặt giả sử trời đổi thời tiết thì tính sao, cho tới việc kể lại cảnh vừa mở cửa ra thì bất ngờ thấy món quà để sẵn.",
    "notes": "Chú thích phân biệt: Khi vế sau là câu rủ rê, mệnh lệnh, xin phép (〜てください, 〜ましょう, 〜たい), bắt buộc dùng 〜たら chứ KHÔNG dùng 〜と hay 〜ば.",
    "mistake": "Tránh nhầm giữa 〜たら mang nghĩa sau khi với 〜たら mang nghĩa giả định nếu. Ngữ cảnh câu quyết định ý nghĩa.",
    "related": [
      "mnn-25",
      "jlpt-n4-ba"
    ],
    "examples": [
      {
        "ja": "もし来月のボーナスが出たら、両親を温泉旅行に招待したいです。",
        "kana": "もしらいげつのぼーなすがでたら、りょうしんをおんせんりょこうにしょうたいしたいです。",
        "vi": "Nếu tháng sau có tiền thưởng, tôi muốn mời bố mẹ đi nghỉ dưỡng suối khoáng một chuyến.",
        "readings": {
          "来月": "らいげつ",
          "出たら": "でたら",
          "両親": "りょうしん",
          "温泉旅行": "おんせんりょこう",
          "招待": "しょうたい"
        }
      },
      {
        "ja": "空港のロビーに着いたら、そのまま手荷物受取所の前で待っていてください。",
        "kana": "くうこうのろびーについたら、そのままてにもつうけとりじょのまえでまっていてください。",
        "vi": "Khi nào tới sảnh sân bay thì bạn cứ đứng đợi sẵn ngay trước quầy lấy hành lý nhé.",
        "readings": {
          "空港": "くうこう",
          "着いたら": "ついたら",
          "手荷物受取所": "てにもつうけとりじょ",
          "前": "まえ",
          "待って": "まって"
        }
      },
      {
        "ja": "古い段ボールを開けてみたら、中学時代のアルバムがまるごと出てきました。",
        "kana": "ふるいだんぼーるをあけてみたら、ちゅうがくじだいのあるばむがまるごとでてきました。",
        "vi": "Thử khui thùng các-tông cũ ra thì bất ngờ thấy nguyên cuốn album thời cấp hai nằm gọn trong đó.",
        "readings": {
          "古い": "ふるい",
          "段": "だん",
          "開けて": "あけて",
          "中学時代": "ちゅうがくじだい",
          "出てきました": "でてきました"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-tara-1",
        "type": "choice",
        "prompt": "家に ___ 、すぐお風呂に入ります。",
        "options": [
          "帰ったら",
          "帰れば",
          "帰ると",
          "帰り"
        ],
        "answer": "帰ったら",
        "explanation": "Sau khi về nhà thì làm B: Vたら."
      },
      {
        "id": "jlpt-n4-tara-2",
        "type": "fill",
        "prompt": "Chia động từ「安いです」với たら: ___ 買いたいです (nếu rẻ)。",
        "answer": "安かったら",
        "explanation": "Tính từ đuôi い thể quá khứ: 安かった + ら."
      },
      {
        "id": "jlpt-n4-tara-3",
        "type": "order",
        "prompt": "Sắp xếp: Nếu có thời gian thì hãy đến chơi nhé.",
        "options": [
          "遊びに来てください",
          "時間があったら"
        ],
        "answer": "時間があったら遊びに来てください",
        "explanation": "Trật tự: 時間があったら + 遊びに来てください."
      },
      {
        "id": "jlpt-n4-tara-4",
        "type": "choice",
        "prompt": "Vế sau có「〜てください」thì mẫu câu điều kiện nào thích hợp nhất?",
        "options": [
          "〜たら",
          "〜と",
          "〜ば",
          "〜なら (cho danh từ)"
        ],
        "answer": "〜たら",
        "explanation": "〜たら kết hợp tự nhiên nhất với câu nhờ vả, mệnh lệnh ở vế sau."
      },
      {
        "id": "jlpt-n4-tara-5",
        "type": "fill",
        "prompt": "Chia động từ「読みます」: この本を ___ 感想を教えてください (đọc xong thì)。",
        "answer": "読んだら",
        "explanation": "読んだ + ら = 読んだら."
      },
      {
        "id": "jlpt-n4-tara-6",
        "type": "order",
        "prompt": "Sắp xếp: Sau khi công việc kết thúc, chúng ta đi uống nhé.",
        "options": [
          "飲みに行きましょう",
          "仕事が終わったら"
        ],
        "answer": "仕事が終わったら飲みに行きましょう",
        "explanation": "Trật tự: 仕事が終わったら + 飲みに行きましょう."
      },
      {
        "id": "jlpt-n4-tara-7",
        "type": "choice",
        "prompt": "Dạng điều kiện quá khứ phủ định của「行きます」là gì?",
        "options": [
          "行かなかったら",
          "行かないたら",
          "行かなかったれば",
          "行かなら"
        ],
        "answer": "行かなかったら",
        "explanation": "Thể quá khứ phủ định: 行かなかった + ら."
      },
      {
        "id": "jlpt-n4-tara-8",
        "type": "fill",
        "prompt": "Chia danh từ「暇」với たら: 明日 ___ 映画を見に行きませんか。",
        "answer": "暇だったら",
        "explanation": "Danh từ/tính từ な + だったら."
      },
      {
        "id": "jlpt-n4-tara-9",
        "type": "choice",
        "prompt": "「窓を開けたら、雪が降っていた」thể hiện ý nghĩa gì?",
        "options": [
          "Khi mở cửa sổ ra thì bất ngờ thấy tuyết đang rơi",
          "Nếu mở cửa sổ thì tuyết sẽ rơi",
          "Hãy mở cửa sổ ra để xem tuyết",
          "Trước khi tuyết rơi tôi đã mở cửa sổ"
        ],
        "answer": "Khi mở cửa sổ ra thì bất ngờ thấy tuyết đang rơi",
        "explanation": "Vたら diễn tả phát hiện bất ngờ sau khi làm một hành động."
      },
      {
        "id": "jlpt-n4-tara-10",
        "type": "order",
        "prompt": "Sắp xếp: Nếu ngày mai trời nắng thì chúng ta đi biển nhé.",
        "options": [
          "海へ行きましょう",
          "明日晴れたら"
        ],
        "answer": "明日晴れたら海へ行きましょう",
        "explanation": "Trật tự: 明日晴れたら + 海へ行きましょう."
      }
    ]
  },
  {
    "id": "jlpt-n4-youda",
    "pattern": "〜ようだ",
    "title": "Dường như / Giống như là",
    "level": "N4",
    "position": 140,
    "meaning": "【Dạng 1】Đưa ra phán đoán thận trọng dựa trên những dấu hiệu quan sát trực tiếp được\n【Dạng 2】Dùng hình ảnh ví von sinh động để người nghe dễ hình dung ra sự vật đang kể",
    "formation": "【Dạng 1】Thể thông thường + ようだ / ように / ような N\n・Tính từ な + なようだ\n・Danh từ + のようだ",
    "explanation": "Thay vì khẳng định chắc nịch điều mình chưa tận tay kiểm chứng, bạn dùng ようだ để nêu nhận định dè dặt từ những manh mối mình vừa nhìn thấy hay nghe được; hoặc mượn hình ảnh quen thuộc để tả người, tả cảnh cho sinh động.",
    "notes": "Chú thích phân biệt: So với そうだ (nhìn bề ngoài trực quan tức thì), ようだ dựa trên sự tổng hợp nhiều giác quan hoặc suy ngẫm logic hơn. Danh từ phải có の (子供のようだ).",
    "mistake": "Quên trợ từ の khi đi kèm danh từ (sai: 子供ようだ; đúng: 子供のようだ).",
    "related": [
      "mnn-43",
      "jlpt-n4-souda-kigou",
      "jlpt-n4-rashii"
    ],
    "examples": [
      {
        "ja": "玄関の靴が一足増えているので、誰かお客さんが来ているようです。",
        "kana": "げんかんのくつがいっそくふえているので、だれかおきゃくさんがきているようです。",
        "vi": "Thấy ngoài cửa thêm một đôi giày nữa nên hình như nhà đang có khách tới chơi đấy.",
        "readings": {
          "玄関": "げんかん",
          "靴": "くつ",
          "一足": "いっそく",
          "増えて": "ふえて",
          "誰": "だれ",
          "お客": "おきゃく",
          "来て": "きて"
        }
      },
      {
        "ja": "この機械、さっきから変な振動がしていて、どこか故障しているようです。",
        "kana": "このきかい、さっきからへんなしんどうがしていて、どこかこしょうしているようです。",
        "vi": "Cái máy này từ nãy cứ rung lắc lạ lắm, dường như bị trục trặc ở đâu rồi.",
        "readings": {
          "機械": "きかい",
          "変": "へん",
          "振動": "しんどう",
          "故障": "こしょう"
        }
      },
      {
        "ja": "霧に包まれた朝の湖は、まるで一枚の水墨画のような静けさでした。",
        "kana": "きりにつつまれたあさのみずうみは、まるでいちまいのすいぼくがのようなしずけさでした。",
        "vi": "Mặt hồ buổi sáng phủ sương mù mang vẻ tĩnh lặng cứ như một bức tranh thủy mặc vậy.",
        "readings": {
          "霧": "きり",
          "包まれた": "つつまれた",
          "朝": "あさ",
          "湖": "みずうみ",
          "一枚": "いちまい",
          "水墨画": "すいぼくが",
          "静けさ": "しずけさ"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-youda-1",
        "type": "choice",
        "prompt": "彼は疲れている ___ です。",
        "options": [
          "よう",
          "そう",
          "らしい",
          "みたい"
        ],
        "answer": "よう",
        "explanation": "Phán đoán dựa trên quan sát: 〜ようです."
      },
      {
        "id": "jlpt-n4-youda-2",
        "type": "fill",
        "prompt": "Điền trợ từ nối với danh từ: 彼女は天使 ___ 優しいです (như thiên thần)。",
        "answer": "のよう",
        "explanation": "Danh từ + のようだ/のように."
      },
      {
        "id": "jlpt-n4-youda-3",
        "type": "order",
        "prompt": "Sắp xếp: Dường như kế hoạch đã bị thay đổi.",
        "options": [
          "計画が変更されたようです",
          "どうやら"
        ],
        "answer": "どうやら計画が変更されたようです",
        "explanation": "Trật tự: どうやら + 計画が変更されたようです."
      },
      {
        "id": "jlpt-n4-youda-4",
        "type": "choice",
        "prompt": "Từ nào sau đây thường đi kèm ở đầu câu để bổ trợ cho so sánh ví von「〜ようだ」?",
        "options": [
          "まるで",
          "けっして",
          "ぜんぜん",
          "おそらく"
        ],
        "answer": "まるで",
        "explanation": "Phó từ まるで đi với 〜ようだ nghĩa là \"cứ như thể là\"."
      },
      {
        "id": "jlpt-n4-youda-5",
        "type": "fill",
        "prompt": "Chia tính từ な「元気」khi bổ nghĩa cho ようだ: 田中さんは ___ なようです。",
        "answer": "元気",
        "explanation": "Tính từ na + な + ようだ: 元気なようです."
      },
      {
        "id": "jlpt-n4-youda-6",
        "type": "order",
        "prompt": "Sắp xếp: Dường như hôm nay anh ấy không đến công ty.",
        "options": [
          "会社に来ないようです",
          "今日は"
        ],
        "answer": "今日は会社に来ないようです",
        "explanation": "Trật tự: 今日は + 会社に来ないようです."
      },
      {
        "id": "jlpt-n4-youda-7",
        "type": "choice",
        "prompt": "Khi「〜ようだ」đứng trước một danh từ để bổ nghĩa, nó biến đổi thành gì?",
        "options": [
          "〜ような N",
          "〜ように N",
          "〜ようなの N",
          "〜ようの N"
        ],
        "answer": "〜ような N",
        "explanation": "Bổ nghĩa cho danh từ: 〜ような + N (ví dụ: 夢のような話)."
      },
      {
        "id": "jlpt-n4-youda-8",
        "type": "fill",
        "prompt": "Điền trợ từ: 氷 ___ 冷たい手 (bàn tay lạnh ngắt như băng)。",
        "answer": "のように",
        "explanation": "Bổ nghĩa cho tính từ/động từ: N + のように."
      },
      {
        "id": "jlpt-n4-youda-9",
        "type": "choice",
        "prompt": "「部屋の電気が消えている。誰もいないようだ」thể hiện căn cứ gì?",
        "options": [
          "Quan sát thấy đèn tắt nên suy đoán không có ai ở nhà",
          "Nghe người khác kể lại",
          "Chắc chắn 100% bằng chứng",
          "Mong muốn không ai ở nhà"
        ],
        "answer": "Quan sát thấy đèn tắt nên suy đoán không có ai ở nhà",
        "explanation": "Căn cứ trực quan dẫn đến phán đoán."
      },
      {
        "id": "jlpt-n4-youda-10",
        "type": "order",
        "prompt": "Sắp xếp: Cuộc đời cứ như một bộ phim truyền hình vậy.",
        "options": [
          "人生はドラマのようです",
          "まるで"
        ],
        "answer": "まるで人生はドラマのようです",
        "explanation": "Trật tự: まるで + 人生はドラマのようです."
      }
    ]
  },
  {
    "id": "jlpt-n4-souda-kigou",
    "pattern": "〜そうだ",
    "title": "Phỏng đoán & Truyền văn",
    "level": "N4",
    "position": 139,
    "meaning": "【Dạng 1】Nhận xét trực giác ngay lúc nhìn dáng vẻ bên ngoài sắp sửa xảy ra hoặc có vẻ ngon, vui, khó (Vます／A bỏ đuôi + そうだ)\n【Dạng 2】Thuật lại nguyên văn thông tin đọc được trên báo hoặc nghe ai đó kể lại (Thể thông thường + そうだ)",
    "formation": "【Dạng 1: Phỏng đoán】\n・V thân ます + そうだ (降る → 降りそうだ)\n・Aい (bỏ い) + そうだ (おいしい → おいしそうだ)\n・Aな (bỏ な) + そうだ\n【Dạng 2: Truyền văn】\n・Thể thông thường (V/A/N) + そうだ",
    "explanation": "Dù dùng chung chữ そうだ nhưng mục đích chia làm hai ngả rõ rệt: dạng rút đuôi dùng để buột miệng nhận xét những gì đập ngay vào mắt mình lúc đó (trông ngon ghê, sắp rơi đến nơi rồi), còn dạng giữ nguyên câu thể thường dùng để thuật lại tin tức nghe từ người khác mà không tự nhận là ý kiến của mình.",
    "notes": "Chú thích phân biệt: Dạng 1 phủ định là 〜そうにない hoặc 〜そうではない; Dạng 2 không có dạng phủ định của そうだ mà phủ định ở vế trước (〜ないそうだ). Ngoại lệ Dạng 1: いい → よさそうだ; ない → なさそうだ.",
    "mistake": "Tránh nhầm lẫn cách nối: おいしそうだ (Trông ngon mắt - Dạng 1) vs おいしいそうだ (Nghe nói ngon lắm - Dạng 2).",
    "related": [
      "mnn-43",
      "mnn-47",
      "jlpt-n4-youda"
    ],
    "examples": [
      {
        "ja": "紙袋の持ち手がちぎれそうなので、両手で抱えて運んだほうがいいですよ。",
        "kana": "かみぶくろのもちてがちぎれそうなので、りょうてでかかえてはこんだほうがいいですよ。",
        "vi": "Quai túi giấy trông sắp đứt đến nơi rồi đấy, bạn ôm bằng hai tay bê cho chắc nhé.",
        "readings": {
          "紙袋": "かみぶくろ",
          "持ち手": "もちて",
          "両手": "りょうて",
          "抱えて": "かかえて",
          "運んだ": "はこんだ"
        }
      },
      {
        "ja": "この和菓子は色合いが鮮やかで、見た目からしてとても甘そうですね。",
        "kana": "このわがしはいろあいがあざやかで、みためからしてとてもあまそうですね。",
        "vi": "Món bánh ngọt Nhật này màu sắc tươi tắn ghê, mới nhìn thôi đã thấy có vẻ ngọt lịm rồi nhỉ.",
        "readings": {
          "和菓子": "わがし",
          "色合い": "いろあい",
          "鮮やか": "あざやか",
          "見た目": "みため",
          "甘そう": "あまそう"
        }
      },
      {
        "ja": "不動産屋の話によると、駅南口の再開発は来秋に完了するそうです。",
        "kana": "ふどうさんやのはなしによると、えきみなみぐちのさいかいはつはらいしゅうにかんりょうするそうです。",
        "vi": "Theo lời nhân viên bất động sản thì nghe nói dự án quy hoạch cửa nam nhà ga sẽ xong vào mùa thu năm sau.",
        "readings": {
          "不動産屋": "ふどうさんや",
          "話": "はなし",
          "駅南口": "えきみなみぐち",
          "再開発": "さいかいはつ",
          "来秋": "らいしゅう",
          "完了": "かんりょう"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-souda-kigou-1",
        "type": "choice",
        "prompt": "今にも雨が ___ そうです。",
        "options": [
          "降り",
          "降る",
          "降って",
          "降った"
        ],
        "answer": "降り",
        "explanation": "Phỏng đoán thị giác: Động từ bỏ ます → 降りそうだ."
      },
      {
        "id": "jlpt-n4-souda-kigou-2",
        "type": "fill",
        "prompt": "Điền thể đúng của「おいしい」với nghĩa \"Trông có vẻ ngon\": このケーキはとても ___ そうです。",
        "answer": "おいし",
        "explanation": "Tính từ đuôi い bỏ い: おいし + そうです."
      },
      {
        "id": "jlpt-n4-souda-kigou-3",
        "type": "order",
        "prompt": "Sắp xếp: Nghe nói ngày mai tuyết sẽ rơi.",
        "options": [
          "雪が降るそうです",
          "明日は"
        ],
        "answer": "明日は雪が降るそうです",
        "explanation": "Truyền văn: Thể từ điển + そうです."
      },
      {
        "id": "jlpt-n4-souda-kigou-4",
        "type": "choice",
        "prompt": "Tính từ「いい」khi chuyển sang dạng phỏng đoán \"Trông có vẻ tốt\" sẽ là:",
        "options": [
          "よさそうだ",
          "いいそうだ",
          "いさそうだ",
          "よいそうだ"
        ],
        "answer": "よさそうだ",
        "explanation": "Ngoại lệ đặc biệt của いい là よさそうだ."
      },
      {
        "id": "jlpt-n4-souda-kigou-5",
        "type": "fill",
        "prompt": "Điền từ chỉ nguồn tin truyền văn: ニュースに ___ 、大きな地震があったそうです。",
        "answer": "よると",
        "explanation": "〜によると: Theo nguồn tin..."
      },
      {
        "id": "jlpt-n4-souda-kigou-6",
        "type": "order",
        "prompt": "Sắp xếp: Cái nút áo này trông như sắp đứt rơi ra.",
        "options": [
          "ボタンが落ちそうです",
          "この"
        ],
        "answer": "このボタンが落ちそうです",
        "explanation": "Trật tự: このボタンが落ちそうです."
      },
      {
        "id": "jlpt-n4-souda-kigou-7",
        "type": "choice",
        "prompt": "Phân biệt:「田中さんは結婚するそうです」có nghĩa là gì?",
        "options": [
          "Nghe nói anh Tanaka sắp kết hôn",
          "Nhìn bề ngoài anh Tanaka giống như sắp cưới",
          "Anh Tanaka muốn kết hôn",
          "Tôi khuyên anh Tanaka kết hôn"
        ],
        "answer": "Nghe nói anh Tanaka sắp kết hôn",
        "explanation": "Thể thông thường + そうです = Nghe nói là (truyền văn)."
      },
      {
        "id": "jlpt-n4-souda-kigou-8",
        "type": "fill",
        "prompt": "Điền thể phủ định của phỏng đoán: 雨は降り ___ にない (khó có vẻ mưa)。",
        "answer": "そう",
        "explanation": "Phủ định phỏng đoán: Vます(bỏ ます) + そうにない."
      },
      {
        "id": "jlpt-n4-souda-kigou-9",
        "type": "choice",
        "prompt": "Câu nào sau đây là câu truyền văn (nghe nói lại)?",
        "options": [
          "先生は明日休みだそうです",
          "先生は忙しそうです",
          "荷物が落ちそうです",
          "寒そうな顔をしている"
        ],
        "answer": "先生は明日休みだそうです",
        "explanation": "Danh từ + だそうです là truyền văn."
      },
      {
        "id": "jlpt-n4-souda-kigou-10",
        "type": "order",
        "prompt": "Sắp xếp: Nghe nói giá vé máy bay sắp tăng.",
        "options": [
          "航空券が高くなるそうです",
          "来月から"
        ],
        "answer": "来月から航空券が高くなるそうです",
        "explanation": "Trật tự: 来月から + 航空券が高くなるそうです."
      }
    ]
  },
  {
    "id": "jlpt-n4-tameni",
    "pattern": "〜ために",
    "title": "Vì mục đích / Vì nguyên nhân",
    "level": "N4",
    "position": 134,
    "meaning": "【Dạng 1】Nêu rõ mục tiêu chủ động phấn đấu hoặc lợi ích hướng tới của hành động (〜ために)\n【Dạng 2】Giải thích nguyên nhân khách quan gây ra sự cố hay kết quả ngoài ý muốn (〜ために)",
    "formation": "【Dạng 1: Mục đích】V thể từ điển (Vる) / N の + ために (Vế sau có ý chí)\n【Dạng 2: Nguyên nhân】V thể thông thường / Tính từ / N の + ために (Vế sau thường là kết quả)",
    "explanation": "Dùng khi bạn muốn giải thích động lực rõ ràng đằng sau sự cố gắng của mình ('học chăm để thi chứng chỉ', 'dành tiền vì con cái'), hoặc báo cáo trang trọng lý do bất khả kháng khiến kế hoạch bị gián đoạn như thiên tai, mất điện.",
    "notes": "Chú thích phân biệt: Khi chỉ mục đích, cả hai vế của 〜ために đều phải cùng một chủ thể và động từ trước ために là ĐỘNG TỪ CÓ Ý CHÍ. Khác với 〜ように (trước ように là động từ không có ý chí hoặc thể khả năng).",
    "mistake": "Không dùng động từ thể khả năng trước ために để chỉ mục đích (sai: 見えるために; đúng: 見えるように; hoặc 見るために).",
    "related": [
      "mnn-42",
      "jlpt-n4-younisuru"
    ],
    "examples": [
      {
        "ja": "フルマラソンを完走するために、毎週末二十キロ走るトレーニングを続けています。",
        "kana": "ふるまらそんをかんそうするために、まいしゅうまつにじっきろはしるとれーにんぐをつづけています。",
        "vi": "Để chạy trọn vẹn cự ly marathon, cuối tuần nào tôi cũng duy trì tập chạy hai mươi cây số.",
        "readings": {
          "完走": "かんそう",
          "毎週末": "まいしゅうまつ",
          "二十": "にじっ",
          "走る": "はしる",
          "続けて": "つづけて"
        }
      },
      {
        "ja": "離れて暮らす両親の健康のために、毎月旬の野菜セットを送っています。",
        "kana": "はなれてくらすりょうしんのけんこうのために、まいつきしゅんのやさいせっとをおくっています。",
        "vi": "Vì sức khỏe của bố mẹ sống xa nhà, tháng nào tôi cũng đặt gửi một giỏ rau củ tươi theo mùa.",
        "readings": {
          "離れて": "はなれて",
          "暮らす": "くらす",
          "両親": "りょうしん",
          "健康": "けんこう",
          "毎月": "まいつき",
          "旬": "しゅん",
          "野菜": "やさい",
          "送って": "おくって"
        }
      },
      {
        "ja": "昨夜の落雷による停電のために、工場の生産ラインが一時停止しました。",
        "kana": "さくやのらくらいによるていでんのために、こうじょうのせいさんらいんがいちじていししました。",
        "vi": "Do sự cố mất điện vì sét đánh đêm qua nên dây chuyền sản xuất của nhà máy đã phải tạm ngưng.",
        "readings": {
          "昨夜": "さくや",
          "落雷": "らくらい",
          "停電": "ていでん",
          "工場": "こうじょう",
          "生産": "せいさん",
          "一時停止": "いちじていし"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-tameni-1",
        "type": "choice",
        "prompt": "家を ___ ために、一生懸命働きます。",
        "options": [
          "買う",
          "買った",
          "買わない",
          "買い"
        ],
        "answer": "買う",
        "explanation": "Chỉ mục đích hành động: Động từ thể từ điển (Vる) + ために."
      },
      {
        "id": "jlpt-n4-tameni-2",
        "type": "fill",
        "prompt": "Điền trợ từ nối với danh từ: 健康 ___ ために毎朝ジョギングをしています。",
        "answer": "の",
        "explanation": "Danh từ + のために: Vì sức khỏe."
      },
      {
        "id": "jlpt-n4-tameni-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi học tiếng Nhật để sang Nhật Bản du học.",
        "options": [
          "日本語を勉強しています",
          "留学するために",
          "日本へ"
        ],
        "answer": "日本へ留学するために日本語を勉強しています",
        "explanation": "Trật tự: Mục đích + ために + Hành động."
      },
      {
        "id": "jlpt-n4-tameni-4",
        "type": "choice",
        "prompt": "Phân biệt: Câu nào sau đây dùng ĐÚNG cấu trúc chỉ mục đích「ために」?",
        "options": [
          "日本へ行くためにビザを取った",
          "日本語が話せるために練習する",
          "試験に合格できるために勉強する",
          "早く治るために薬を飲む"
        ],
        "answer": "日本へ行くためにビザを取った",
        "explanation": "Đi trước ために phải là động từ ý chí (行く). Động từ khả năng (話せる, できる) phải đi với ように."
      },
      {
        "id": "jlpt-n4-tameni-5",
        "type": "fill",
        "prompt": "Điền từ chỉ nguyên nhân: 事故の ___ 道が渋滞しています。",
        "answer": "ため",
        "explanation": "N のため(に): Vì tai nạn giao thông."
      },
      {
        "id": "jlpt-n4-tameni-6",
        "type": "order",
        "prompt": "Sắp xếp: Vì bão lớn nên tất cả các chuyến bay đều bị hủy.",
        "options": [
          "全便が欠航になった",
          "台風のために"
        ],
        "answer": "台風のために全便が欠航になった",
        "explanation": "Trật tự: Nguyên nhân + ために + Hậu quả."
      },
      {
        "id": "jlpt-n4-tameni-7",
        "type": "choice",
        "prompt": "「家族のために毎日頑張って働いています」nghĩa là gì?",
        "options": [
          "Tôi cố gắng làm việc mỗi ngày vì gia đình",
          "Gia đình bảo tôi làm việc",
          "Tôi không muốn làm việc cho gia đình",
          "Gia đình làm việc giúp tôi"
        ],
        "answer": "Tôi cố gắng làm việc mỗi ngày vì gia đình",
        "explanation": "家族のために: Vì gia đình thân yêu."
      },
      {
        "id": "jlpt-n4-tameni-8",
        "type": "fill",
        "prompt": "Chia động từ「買います」: 車を ___ ためにお金を貯めている。",
        "answer": "買う",
        "explanation": "買う + ために: Để mua xe."
      },
      {
        "id": "jlpt-n4-tameni-9",
        "type": "choice",
        "prompt": "Vế trước「〜ために」chỉ mục đích KHÔNG ĐƯỢC LÀ dạng động từ nào?",
        "options": [
          "Động từ thể khả năng (話せる, 見える)",
          "Động từ hành động ý chí (行く, 買う)",
          "Danh từ chỉ người/vật (家族の)",
          "Động từ nhóm 3 (勉強する)"
        ],
        "answer": "Động từ thể khả năng (話せる, 見える)",
        "explanation": "Động từ thể khả năng không đi với ために."
      },
      {
        "id": "jlpt-n4-tameni-10",
        "type": "order",
        "prompt": "Sắp xếp: Tôi mua máy tính xách tay để dùng cho công việc.",
        "options": [
          "パソコンを買いました",
          "仕事のために"
        ],
        "answer": "仕事のためにパソコンを買いました",
        "explanation": "Trật tự: 仕事のために + パソコンを買いました."
      }
    ]
  },
  {
    "id": "jlpt-n4-shishi",
    "pattern": "〜し、〜し",
    "title": "Liệt kê nhiều lý do",
    "level": "N4",
    "position": 126,
    "meaning": "【Dạng 1】Gộp nhiều lý do cộng dồn để giải thích cho một quyết định hoặc nhận xét ở cuối câu\n【Dạng 2】Khen hoặc chê hàng loạt ưu nhược điểm song song để người nghe thấy sức thuyết phục",
    "formation": "Thể thông thường (V/A/N) + し、〜 (Tính từ na / Danh từ + だし)",
    "explanation": "Khi một lý do thôi chưa đủ diễn đạt hết ý, bạn xếp liên tiếp các gạch đầu dòng bằng 〜し để thuyết phục người nghe: vừa có điểm cộng này, lại thêm điểm cộng kia nên chọn phương án đó là quá hợp lý.",
    "notes": "Chú thích phân biệt: So với から (chỉ 1 lý do cụ thể duy nhất), 〜し hàm ý không chỉ có lý do này mà còn có những lý do khác nữa.",
    "mistake": "Quên thêm だ sau danh từ và tính từ な (sai: 親切し; đúng: 親切だし).",
    "related": [
      "mnn-28"
    ],
    "examples": [
      {
        "ja": "この団地はスーパーも近いし、緑も多いし、子育てには理想的な環境です。",
        "kana": "このだんちはすーぱーもちかいし、みどりもおおいし、こそだてにはりそうてきなかんきょうです。",
        "vi": "Khu chung cư này siêu thị vừa gần, cây xanh lại nhiều, môi trường quá lý tưởng để nuôi dạy con cái.",
        "readings": {
          "団地": "だんち",
          "近い": "ちかい",
          "緑": "みどり",
          "多い": "おおい",
          "子育て": "こそだて",
          "理想的": "りそうてき",
          "環境": "かんきょう"
        }
      },
      {
        "ja": "天気も怪しいし、荷物もかさばるし、今日のピクニックは来週に延期しませんか。",
        "kana": "てんきもあやしいし、にもつもかさばるし、きょうのぴくにっくはらいしゅうにえんきしませんか。",
        "vi": "Trời thì âm u chực mưa, đồ đạc lại lỉnh kỉnh thế này, hay mình dời buổi dã ngoại sang tuần sau đi?",
        "readings": {
          "天気": "てんき",
          "怪しい": "あやしい",
          "荷物": "にもつ",
          "今日": "きょう",
          "来週": "らいしゅう",
          "延期": "えんき"
        }
      },
      {
        "ja": "先輩は仕事も正確だし、後輩の面倒見もいいし、部署のみんなから頼られています。",
        "kana": "せんぱいはしごともせいかくだし、こうはいのめんどうみもいいし、ぶしょのみんなからたよられています。",
        "vi": "Tiền bối làm việc vừa chuẩn xác lại vừa hay quan tâm đàn em nên ai trong phòng cũng tin cậy.",
        "readings": {
          "先輩": "せんぱい",
          "仕事": "しごと",
          "正確": "せいかく",
          "後輩": "こうはい",
          "面倒見": "めんどうみ",
          "部署": "ぶしょ",
          "頼られて": "たよられて"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-shishi-1",
        "type": "choice",
        "prompt": "駅からも ___ 、家賃も安いし、このアパートに決めました。",
        "options": [
          "近いし",
          "近くだし",
          "近くてし",
          "近いに"
        ],
        "answer": "近いし",
        "explanation": "Tính từ đuôi い đi trực tiếp với し: 近いし."
      },
      {
        "id": "jlpt-n4-shishi-2",
        "type": "fill",
        "prompt": "Chia tính từ な「親切」với し: 先生は優しいし、___ だし、大人気です。",
        "answer": "親切",
        "explanation": "Tính từ đuôi な + だし: 親切だし."
      },
      {
        "id": "jlpt-n4-shishi-3",
        "type": "order",
        "prompt": "Sắp xếp: Trời vừa mưa gió lại vừa lạnh nên tôi không ra ngoài.",
        "options": [
          "出かけません",
          "寒いし、",
          "雨も降っているし、"
        ],
        "answer": "雨も降っているし、寒いし、出かけません",
        "explanation": "Trật tự: Lý do 1 し + Lý do 2 し + Kết luận."
      },
      {
        "id": "jlpt-n4-shishi-4",
        "type": "choice",
        "prompt": "Sau danh từ「日曜日」kết hợp với「し」như thế nào?",
        "options": [
          "日曜日だし",
          "日曜日し",
          "日曜日なし",
          "日曜日のし"
        ],
        "answer": "日曜日だし",
        "explanation": "Danh từ + だし: 日曜日だし."
      },
      {
        "id": "jlpt-n4-shishi-5",
        "type": "fill",
        "prompt": "Điền từ nối: 荷物も多い ___ 、タクシーで行きましょう。",
        "answer": "し",
        "explanation": "Nêu lý do gợi ý: 多いし."
      },
      {
        "id": "jlpt-n4-shishi-6",
        "type": "order",
        "prompt": "Sắp xếp: Anh ấy vừa thông minh lại vừa hát hay.",
        "options": [
          "歌もうまいです",
          "頭もいいし、",
          "彼は"
        ],
        "answer": "彼は頭もいいし、歌もうまいです",
        "explanation": "Trật tự: 彼は + 頭もいいし、+ 歌もうまいです."
      },
      {
        "id": "jlpt-n4-shishi-7",
        "type": "choice",
        "prompt": "Điểm khác biệt chính giữa「〜し」và「〜から」là gì?",
        "options": [
          "〜し ngụ ý ngoài lý do này còn có nhiều lý do khác",
          "〜し chỉ dùng cho 1 lý do duy nhất",
          "〜し chỉ dùng trong văn viết",
          "〜し luôn đi kèm xin lỗi"
        ],
        "answer": "〜し ngụ ý ngoài lý do này còn có nhiều lý do khác",
        "explanation": "〜し mang tính liệt kê song song nhiều lý do."
      },
      {
        "id": "jlpt-n4-shishi-8",
        "type": "fill",
        "prompt": "Chia động từ「疲れます」với し: 今日は ___ し、早く寝よう (hôm nay mệt quá)。",
        "answer": "疲れた",
        "explanation": "Thể quá khứ: 疲れたし."
      },
      {
        "id": "jlpt-n4-shishi-9",
        "type": "choice",
        "prompt": "「お腹もすいたし、何か食べよう」thể hiện điều gì?",
        "options": [
          "Bụng thì đói nên rủ đi ăn gì đó",
          "Không đói bụng nhưng vẫn ăn",
          "Đã ăn no rồi",
          "Không muốn ăn gì cả"
        ],
        "answer": "Bụng thì đói nên rủ đi ăn gì đó",
        "explanation": "Đưa ra lý do bụng đói rồi rủ rê."
      },
      {
        "id": "jlpt-n4-shishi-10",
        "type": "order",
        "prompt": "Sắp xếp: Thiết kế đẹp, lại nhẹ nên chiếc máy tính này bán rất chạy.",
        "options": [
          "よく売れています",
          "デザインもいいし、軽いし、"
        ],
        "answer": "デザインもいいし、軽いし、よく売れています",
        "explanation": "Trật tự: Liệt kê ưu điểm + Kết quả tiêu thụ tốt."
      }
    ]
  },
  {
    "id": "jlpt-n4-rashii",
    "pattern": "〜らしい",
    "title": "Dường như / Đậm chất",
    "level": "N4",
    "position": 141,
    "meaning": "【Dạng 1】Kể lại phỏng đoán dựa trên tin đồn hay nguồn tin nghe ngóng bên ngoài (Nghe nói hình như là...)\n【Dạng 2】Khen hoặc nhận xét đối tượng bộc lộ đúng nét đặc trưng vốn có của nó (Ra dáng..., đậm chất...)",
    "formation": "【Dạng 1】Thể thông thường (V/A/N bỏ だ) + らしい\n【Dạng 2】Danh từ + らしい / らしく",
    "explanation": "Có hai công dụng thực tế: một là chia sẻ chuyện bạn mới hóng được từ đồng nghiệp hay tin tức nhưng giữ sự dè dặt không khẳng định chắc; hai là khen ai đó hay thời tiết hôm nay thể hiện đúng bản sắc vốn có (như một ngày đông đúng điệu, một câu trả lời rất ra dáng đàn anh).",
    "notes": "Chú thích phân biệt: Ở Dạng 2 (Nらしい), chỉ dùng khi đối tượng THỰC SỰ là danh từ đó (ví dụ 男らしい: người đàn ông thực sự mang nét nam tính; khác với 男のよう: cô gái trông giống đàn ông).",
    "mistake": "Không thêm だ sau danh từ hay tính từ な trước らしい (sai: 雨だらしい; đúng: 雨らしい).",
    "related": [
      "jlpt-n4-youda",
      "jlpt-n4-souda-kigou"
    ],
    "examples": [
      {
        "ja": "同僚の話によると、来月から駅前のビルに新しい本屋が入るらしいです。",
        "kana": "どうりょうのはなしによると、らいげつからえきまえのびるにあたらしいほんやがはいるらしいです。",
        "vi": "Nghe đồng nghiệp bảo thì hình như từ tháng sau tòa nhà trước ga có hiệu sách mới mở đấy.",
        "readings": {
          "同僚": "どうりょう",
          "話": "はなし",
          "来月": "らいげつ",
          "駅前": "えきまえ",
          "新しい": "あたらしい",
          "本屋": "ほんや",
          "入る": "はいる"
        }
      },
      {
        "ja": "今朝は気温が一気に下がって、ようやく真冬らしい冷え込みになりましたね。",
        "kana": "けさはきおんがいっきにさがって、ようやくまふゆらしいひえこみになりましたね。",
        "vi": "Sáng nay nhiệt độ tụt hẳn xuống, cuối cùng cũng có cái rét đậm chất giữa đông rồi nhỉ.",
        "readings": {
          "今朝": "けさ",
          "気温": "きおん",
          "一気に": "いっきに",
          "下がって": "さがって",
          "真冬": "まふゆ",
          "冷え込み": "ひえこみ"
        }
      },
      {
        "ja": "細かいところまで気を配るその姿勢は、いかにもプロらしい仕事ぶりです。",
        "kana": "こまかいところまできをくばるそのしせいは、いかにもぷろらしいしごとぶりです。",
        "vi": "Thái độ để tâm tới từng chi tiết nhỏ nhặt như thế đúng chuẩn tác phong làm việc chuyên nghiệp.",
        "readings": {
          "細かい": "こまかい",
          "気": "き",
          "配る": "くばる",
          "姿勢": "しせい",
          "仕事": "しごと"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-rashii-1",
        "type": "choice",
        "prompt": "ニュースによると、明日は台風が ___ らしいです。",
        "options": [
          "来る",
          "来ます",
          "来て",
          "来"
        ],
        "answer": "来る",
        "explanation": "Thể thông thường + らしい: 来るらしい."
      },
      {
        "id": "jlpt-n4-rashii-2",
        "type": "fill",
        "prompt": "Điền từ chỉ bản chất: 男なら、男 ___ 堂々と話しなさい (đậm chất đàn ông)。",
        "answer": "らしく",
        "explanation": "Bổ nghĩa cho động từ: N + らしく (男らしく)."
      },
      {
        "id": "jlpt-n4-rashii-3",
        "type": "order",
        "prompt": "Sắp xếp: Nghe đâu kỳ thi lần này khá khó.",
        "options": [
          "今度の試験は",
          "かなり難しいらしいです"
        ],
        "answer": "今度の試験はかなり難しいらしいです",
        "explanation": "Trật tự: 今度の試験は + かなり難しいらしいです."
      },
      {
        "id": "jlpt-n4-rashii-4",
        "type": "choice",
        "prompt": "Khác biệt giữa「子供のようだ」và「子供らしい」là gì?",
        "options": [
          "子供らしい dùng cho chính đứa trẻ cư xử đúng lứa tuổi, còn 子供のようだ ví von người lớn như trẻ con",
          "Cả hai hoàn toàn giống nhau",
          "子供らしい dùng cho người già",
          "子供のようだ mang nghĩa xấu"
        ],
        "answer": "子供らしい dùng cho chính đứa trẻ cư xử đúng lứa tuổi, còn 子供のようだ ví von người lớn như trẻ con",
        "explanation": "Nらしい: Đúng chất bản chất vốn có của đối tượng."
      },
      {
        "id": "jlpt-n4-rashii-5",
        "type": "fill",
        "prompt": "Kết hợp danh từ「雨」với らしい: 午後は ___ らしいよ (nghe đâu trời mưa đấy)。",
        "answer": "雨",
        "explanation": "Danh từ đi trực tiếp không có だ: 雨らしい."
      },
      {
        "id": "jlpt-n4-rashii-6",
        "type": "order",
        "prompt": "Sắp xếp: Nghe đâu cửa hàng mới kia rất đông khách.",
        "options": [
          "とても人気があるらしいです",
          "あの新しい店は"
        ],
        "answer": "あの新しい店はとても人気があるらしいです",
        "explanation": "Trật tự: あの新しい店は + とても人気があるらしいです."
      },
      {
        "id": "jlpt-n4-rashii-7",
        "type": "choice",
        "prompt": "Dạng phủ định của らしい chia như thế nào?",
        "options": [
          "〜らしくない",
          "〜らしいではない",
          "〜らしいくない",
          "〜らしかったない"
        ],
        "answer": "〜らしくない",
        "explanation": "らしい chia như tính từ đuôi い: 〜らしくない."
      },
      {
        "id": "jlpt-n4-rashii-8",
        "type": "fill",
        "prompt": "Điền đuôi: 学生なら、学生 ___ 勉強しなさい (ra dáng học sinh)。",
        "answer": "らしく",
        "explanation": "学生らしく: Đúng phong cách học sinh."
      },
      {
        "id": "jlpt-n4-rashii-9",
        "type": "choice",
        "prompt": "「先生は明日出張らしいです」dựa trên căn cứ nào?",
        "options": [
          "Nghe thông tin truyền tai/lịch công tác",
          "Trực tiếp nhìn thấy thầy đang trên máy bay",
          "Phỏng đoán vô căn cứ",
          "Mong muốn thầy đi công tác"
        ],
        "answer": "Nghe thông tin truyền tai/lịch công tác",
        "explanation": "らしい dựa trên thông tin gián tiếp đáng tin cậy."
      },
      {
        "id": "jlpt-n4-rashii-10",
        "type": "order",
        "prompt": "Sắp xếp: Bạn ấy cư xử không đúng chất của bản thân chút nào.",
        "options": [
          "らしくない態度です",
          "彼"
        ],
        "answer": "彼らしくない態度です",
        "explanation": "Trật tự: 彼らしくない態度です."
      }
    ]
  },
  {
    "id": "jlpt-n4-teshimau",
    "pattern": "〜てしまう",
    "title": "Lỡ làm việc gì & Hoàn tất toàn bộ",
    "level": "N4",
    "position": 127,
    "meaning": "【Dạng 1】Thú nhận hay than thở mình lỡ tay gây ra chuyện không mong muốn, khó cứu vãn\n【Dạng 2】Báo tin đã giải quyết xong xuôi, dứt điểm hoàn toàn một công việc từ đầu đến cuối",
    "formation": "Động từ thể て + しまう / しまいました (Trong văn nói: 〜ちゃう / 〜じゃう)",
    "explanation": "Trong đời sống hàng ngày, người Nhật dùng đuôi câu này cực kỳ thường xuyên với hai cảm xúc trái ngược nhau: hoặc là tiếc hùi hụi khi lỡ làm vỡ bát, bấm nhầm nút xóa mất file; hoặc là thở phào nhẹ nhõm khoe rằng mình vừa dọn sạch sẽ xong hết việc rồi.",
    "notes": "Chú thích phân biệt: Trong hội thoại thân mật hàng ngày, 〜てしまう biến thành 〜ちゃう (ví dụ: 食べちゃう), còn 〜でしまう biến thành 〜じゃう (ví dụ: 飲んじゃう).",
    "mistake": "Tránh dùng 〜てしまう với những việc vui vẻ may mắn trừ phi muốn nhấn mạnh tính hoàn thành triệt để.",
    "related": [
      "mnn-29"
    ],
    "examples": [
      {
        "ja": "うっかり送信先を間違えて、別の上司にメールを送ってしまいました。",
        "kana": "うっかりそうしんさきをまちがえて、べつのじょうしにめーるをおくってしまいました。",
        "vi": "Lỡ tay chọn nhầm người nhận, tôi gửi email cho nhầm sếp khác mất tiêu rồi.",
        "readings": {
          "送信先": "そうしんさき",
          "間違えて": "まちがえて",
          "別": "べつ",
          "上司": "じょうし",
          "送って": "おくって"
        }
      },
      {
        "ja": "図書館で借りてきた小説が面白すぎて、一晩で最後まで読み切ってしまいました。",
        "kana": "としょかんでかりてきたしょうせつがおもしろすぎて、ひとばんでさいごまでよみきってしまいました。",
        "vi": "Cuốn tiểu thuyết mượn từ thư viện cuốn quá mức, tôi đọc một lèo hết sạch chỉ trong một đêm.",
        "readings": {
          "図書館": "としょかん",
          "借りて": "かりて",
          "小説": "しょうせつ",
          "面白すぎて": "おもしろすぎて",
          "一晩": "ひとばん",
          "最後": "さいご",
          "読み切って": "よみきって"
        }
      },
      {
        "ja": "冷蔵庫に残っていたリンゴが傷む前に、全部ジャムにしてしまいました。",
        "kana": "れいぞうこにのこっていたりんごがいたむまえに、ぜんぶじゃむにしてしまいました。",
        "vi": "Trước khi mấy quả táo còn thừa trong tủ lạnh bị héo, tôi đem nấu thành mứt hết sạch rồi.",
        "readings": {
          "冷蔵庫": "れいぞうこ",
          "残って": "のこって",
          "傷む": "いたむ",
          "前": "まえ",
          "全部": "ぜんぶ"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-teshimau-1",
        "type": "choice",
        "prompt": "大事な書類を失くして ___。",
        "options": [
          "しまいました",
          "ありました",
          "おきました",
          "みました"
        ],
        "answer": "しまいました",
        "explanation": "Lỡ làm mất tài liệu quan trọng: 失くしてしまいました."
      },
      {
        "id": "jlpt-n4-teshimau-2",
        "type": "fill",
        "prompt": "Điền từ tiếc nuối: 道で転んで ___ (lỡ ngã nhào trên đường)。",
        "answer": "しまった",
        "explanation": "転んで + しまった."
      },
      {
        "id": "jlpt-n4-teshimau-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi đã lỡ uống hết cốc nước ép của em gái.",
        "options": [
          "飲んでしまいました",
          "妹のジュースを"
        ],
        "answer": "妹のジュースを飲んでしまいました",
        "explanation": "Trật tự: 妹のジュースを + 飲んでしまいました."
      },
      {
        "id": "jlpt-n4-teshimau-4",
        "type": "choice",
        "prompt": "Dạng văn nói thân mật của「食べてしまいました」là gì?",
        "options": [
          "食べちゃった",
          "食べじゃった",
          "食べちゃいました",
          "食べちゃったです"
        ],
        "answer": "食べちゃった",
        "explanation": "〜てしまった chuyển thành 〜ちゃった trong khẩu ngữ."
      },
      {
        "id": "jlpt-n4-teshimau-5",
        "type": "fill",
        "prompt": "Dạng văn nói của「飲んでしまった」: 全部飲ん ___ (uống sạch mất rồi)。",
        "answer": "じゃった",
        "explanation": "〜でしまった chuyển thành 〜じゃった."
      },
      {
        "id": "jlpt-n4-teshimau-6",
        "type": "order",
        "prompt": "Sắp xếp: Cuốn sách này hay quá nên tôi đã đọc xong sạch trong một ngày.",
        "options": [
          "一日で読んでしまいました",
          "この本は"
        ],
        "answer": "この本は一日で読んでしまいました",
        "explanation": "Trật tự: この本は + 一日で読んでしまいました."
      },
      {
        "id": "jlpt-n4-teshimau-7",
        "type": "choice",
        "prompt": "Câu「鍵を落としてしまいました」thể hiện cảm xúc gì của người nói?",
        "options": [
          "Hối tiếc, lo lắng vì lỡ đánh rơi chìa khóa",
          "Vui mừng vì mất chìa khóa",
          "Chủ ý vứt chìa khóa",
          "Nhờ ai đó tìm chìa khóa"
        ],
        "answer": "Hối tiếc, lo lắng vì lỡ đánh rơi chìa khóa",
        "explanation": "Hối tiếc về một sự việc không may."
      },
      {
        "id": "jlpt-n4-teshimau-8",
        "type": "fill",
        "prompt": "Hoàn thành câu hoàn tất: 今日の仕事は午前中に終えて ___ (hoàn thành dứt điểm)。",
        "answer": "しまおう",
        "explanation": "Thể ý chí: 終えてしまおう."
      },
      {
        "id": "jlpt-n4-teshimau-9",
        "type": "choice",
        "prompt": "Điền từ thích hợp: 遅刻しそうだから、走って ___ (chạy luôn cho rồi):",
        "options": [
          "しまおう",
          "おこう",
          "みよう",
          "あろう"
        ],
        "answer": "しまおう",
        "explanation": "Chạy luôn đi: 走ってしまおう."
      },
      {
        "id": "jlpt-n4-teshimau-10",
        "type": "order",
        "prompt": "Sắp xếp: Tôi lỡ ngủ quên mất nên đã muộn cuộc hẹn.",
        "options": [
          "約束に遅れました",
          "寝坊してしまって、"
        ],
        "answer": "寝坊してしまって、約束に遅れました",
        "explanation": "Trật tự: 寝坊してしまって、+ 約束に遅れました."
      }
    ]
  },
  {
    "id": "jlpt-n4-teoku",
    "pattern": "〜ておく",
    "title": "Làm sẵn chuẩn bị trước",
    "level": "N4",
    "position": 128,
    "meaning": "【Dạng 1】Chủ động làm sẵn một việc để chuẩn bị trước cho kế hoạch sắp tới đỡ cập rập\n【Dạng 2】Xử lý gọn rồi giữ nguyên hiện trạng hoặc tạm để yên như vậy chưa dọn vội",
    "formation": "Động từ thể て + おく / おきます (Trong văn nói rút gọn thành 〜とく)",
    "explanation": "Dùng khi bạn muốn thể hiện sự chu đáo lo xa — như cài báo thức trước giờ đi sân bay, ướp thịt sẵn cho bữa tối, hay dặn đồng nghiệp cứ giữ nguyên đèn bật thế để người sau vào họp dùng tiếp.",
    "notes": "Chú thích phân biệt: Phân biệt 〜ておく (hành động chuẩn bị trước) với 〜てある (kết quả của sự chuẩn bị đang tồn tại). Trong hội thoại: 〜ておく nói gọn là 〜とく (ví dụ: 見ておく → 見とく).",
    "mistake": "Tránh dùng thể phủ định nhầm lẫn với ないでおく (quyết định không làm gì).",
    "related": [
      "mnn-30",
      "jlpt-n4-tearu"
    ],
    "examples": [
      {
        "ja": "お客さんが来る三十分前に、冷たいお茶とグラスを用意しておきます。",
        "kana": "おきゃくさんがくるさんじゅっぷんまえに、つめたいおちゃとぐらすをよういしておきます。",
        "vi": "Trước lúc khách tới nửa tiếng, tôi chuẩn bị sẵn trà lạnh với cốc chén ra bàn.",
        "readings": {
          "お客": "おきゃく",
          "来る": "くる",
          "三十分前": "さんじゅっぷんまえ",
          "冷たい": "つめたい",
          "お茶": "おちゃ",
          "用意": "ようい"
        }
      },
      {
        "ja": "明日の朝すぐ出発できるように、寝る前にガソリンを満タンにしておきました。",
        "kana": "あしたのあさすぐしゅっぱつできるように、ねるまえにがそりんをまんたんにしておきました。",
        "vi": "Để sáng mai lên đường được ngay, tối trước khi ngủ tôi đã đổ đầy bình xăng sẵn rồi.",
        "readings": {
          "明日": "あした",
          "朝": "あさ",
          "出発": "しゅっぱつ",
          "寝る": "ねる",
          "前": "まえ",
          "満タン": "まんたん"
        }
      },
      {
        "ja": "後で続きを書き直すので、下書きのメモは机に出したままにしておいてください。",
        "kana": "あとでつづきをかきなおすので、したがきのめもはつくえにだしたままにしておいてください。",
        "vi": "Lát nữa tôi viết tiếp đoạn sau nên tờ giấy nháp cứ để nguyên trên bàn giúp tôi nhé.",
        "readings": {
          "後": "あと",
          "続き": "つづき",
          "書き直す": "かきなおす",
          "下書き": "したがき",
          "机": "つくえ",
          "出した": "だした"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-teoku-1",
        "type": "choice",
        "prompt": "友達が来る前に部屋を掃除して ___。",
        "options": [
          "おきます",
          "あります",
          "しまいます",
          "みます"
        ],
        "answer": "おきます",
        "explanation": "Dọn dẹp sẵn để đón bạn: 掃除しておきます."
      },
      {
        "id": "jlpt-n4-teoku-2",
        "type": "fill",
        "prompt": "Dạng nói tắt của「買っておきます」trong khẩu ngữ là: 買っ ___。",
        "answer": "とく",
        "explanation": "〜ておく rút gọn thành 〜とく (買っとく)."
      },
      {
        "id": "jlpt-n4-teoku-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi sẽ xem trước tài liệu cuộc họp.",
        "options": [
          "資料を読んでおきます",
          "会議の"
        ],
        "answer": "会議の資料を読んでおきます",
        "explanation": "Trật tự: 会議の資料を + 読んでおきます."
      },
      {
        "id": "jlpt-n4-teoku-4",
        "type": "choice",
        "prompt": "「窓を開けておいてください」nghĩa là gì?",
        "options": [
          "Xin hãy cứ để cửa sổ mở như vậy",
          "Xin hãy đóng cửa sổ lại",
          "Đừng mở cửa sổ",
          "Cửa sổ đã mở từ bao giờ"
        ],
        "answer": "Xin hãy cứ để cửa sổ mở như vậy",
        "explanation": "Giữ nguyên trạng thái mở cửa: 開けておいてください."
      },
      {
        "id": "jlpt-n4-teoku-5",
        "type": "fill",
        "prompt": "Chia động từ「調べます」với おく: 電車の時間を ___ おこう (tra sẵn)。",
        "answer": "調べて",
        "explanation": "調べます thể て là 調べて + おく."
      },
      {
        "id": "jlpt-n4-teoku-6",
        "type": "order",
        "prompt": "Sắp xếp: Hãy viết sẵn ghi chú vào đây.",
        "options": [
          "メモしておいてください",
          "ここに"
        ],
        "answer": "ここにメモしておいてください",
        "explanation": "Trật tự: ここに + メモしておいてください."
      },
      {
        "id": "jlpt-n4-teoku-7",
        "type": "choice",
        "prompt": "Khác biệt chính giữa「予約してあります」và「予約しておきます」là gì?",
        "options": [
          "予約してあります là trạng thái đã được đặt sẵn rồi; 予約しておきます là hành động sẽ đặt sẵn",
          "Hai câu hoàn toàn giống nhau",
          "予約しておきます là do người khác làm",
          "予約してあります là cấm đặt"
        ],
        "answer": "予約してあります là trạng thái đã được đặt sẵn rồi; 予約しておきます là hành động sẽ đặt sẵn",
        "explanation": "〜てある là kết quả hiện hữu; 〜ておく là hành động chuẩn bị."
      },
      {
        "id": "jlpt-n4-teoku-8",
        "type": "fill",
        "prompt": "Điền từ giữ nguyên: そのままにして ___ ください (cứ để nguyên thế nhé)。",
        "answer": "おいて",
        "explanation": "そのままにしておいてください."
      },
      {
        "id": "jlpt-n4-teoku-9",
        "type": "choice",
        "prompt": "Điền thể thích hợp: パーティーの料理を準備し ___ ました。",
        "options": [
          "ておき",
          "てあり",
          "てしまい",
          "てみ"
        ],
        "answer": "ておき",
        "explanation": "Chuẩn bị sẵn: 準備しておきました."
      },
      {
        "id": "jlpt-n4-teoku-10",
        "type": "order",
        "prompt": "Sắp xếp: Tôi sẽ mua vé trước chuyến đi.",
        "options": [
          "切符を買っておきます",
          "出発の前に"
        ],
        "answer": "出発の前に切符を買っておきます",
        "explanation": "Trật tự: 出発の前に + 切符を買っておきます."
      }
    ]
  },
  {
    "id": "jlpt-n4-tearu",
    "pattern": "〜てある",
    "title": "Trạng thái có chủ ý",
    "level": "N4",
    "position": 129,
    "meaning": "【Dạng 1】Miêu tả tình trạng hiện hữu trước mắt là thành quả do ai đó chủ động sắp xếp sẵn từ trước (〜てある)",
    "formation": "Danh từ + が + Ngoại động từ thể て + ある / あります",
    "explanation": "Khác với việc thấy cửa tự mở toang do gió, khi bước vào phòng bạn thấy bình hoa đã được cắm gọn gàng, điều hòa đã được bật mát rượi sẵn cho mình — đó chính là lúc dùng 〜てある để ghi nhận sự chuẩn bị có chủ ý của ai đó.",
    "notes": "Chú thích phân biệt: Phân biệt 〜てある (đi với ngoại động từ, nhấn mạnh có bàn tay con người chủ ý làm, ví dụ ドアが開けてある) với 〜ている (đi với nội động từ, chỉ trạng thái tự nhiên, ví dụ ドアが開いている).",
    "mistake": "Không dùng nội động từ với 〜てある (sai: ドアが開いてある; đúng: ドアが開けてある).",
    "related": [
      "mnn-30",
      "jlpt-n4-teoku"
    ],
    "examples": [
      {
        "ja": "会議室に入ると、参加者全員分の資料とペットボトルの水が並べてありました。",
        "kana": "かいぎしつにはいると、さんかしゃぜんいんぶんのしりょうとぺっとぼとるのみずがならべてありました。",
        "vi": "Vừa bước vào phòng họp đã thấy tài liệu và chai nước cho đủ mọi người được xếp sẵn ngay ngắn.",
        "readings": {
          "会議室": "かいぎしつ",
          "入る": "はいる",
          "参加者全員分": "さんかしゃぜんいんぶん",
          "資料": "しりょう",
          "水": "みず",
          "並べて": "ならべて"
        }
      },
      {
        "ja": "この冷凍食品の袋の裏には、電子レンジでの温め方が詳しく書いてあります。",
        "kana": "このれいとうしょくひんのふくろのうらには、でんしれんじでのあたためかたがくわしくかいてあります。",
        "vi": "Mặt sau gói đồ ăn đông lạnh này có ghi sẵn hướng dẫn hâm nóng bằng lò vi sóng rất chi tiết.",
        "readings": {
          "冷凍食品": "れいとうしょくひん",
          "袋": "ふくろ",
          "裏": "うら",
          "電子": "でんし",
          "温め方": "あたためかた",
          "詳しく": "くわしく",
          "書いて": "かいて"
        }
      },
      {
        "ja": "夏休みの帰省に向けて、新幹線の指定席はもう先月中に取ってあります。",
        "kana": "なつやすみのきせいにむけて、しんかんせんのしていせきはもうせんげつちゅうにとってあります。",
        "vi": "Cho kỳ nghỉ hè về quê sắp tới, vé ghế đặt trước trên tàu Shinkansen tôi đã đặt sẵn từ trong tháng trước rồi.",
        "readings": {
          "夏休み": "なつやすみ",
          "帰省": "きせい",
          "向けて": "むけて",
          "新幹線": "しんかんせん",
          "指定席": "していせき",
          "先月中": "せんげつちゅう",
          "取って": "とって"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-tearu-1",
        "type": "choice",
        "prompt": "黒板に連絡事項が ___ あります。",
        "options": [
          "書いて",
          "書く",
          "書いた",
          "書き"
        ],
        "answer": "書いて",
        "explanation": "Ngoại động từ thể て + ある: 書いてあります."
      },
      {
        "id": "jlpt-n4-tearu-2",
        "type": "fill",
        "prompt": "Điền trợ từ đi với đồ vật: 机の上に花 ___ 飾ってあります。",
        "answer": "が",
        "explanation": "Đối tượng trong cấu trúc 〜てある đi với trợ từ が: 花が飾ってあります."
      },
      {
        "id": "jlpt-n4-tearu-3",
        "type": "order",
        "prompt": "Sắp xếp: Khách sạn đã được đặt sẵn từ trước rồi.",
        "options": [
          "予約してあります",
          "ホテルはもう"
        ],
        "answer": "ホテルはもう予約してあります",
        "explanation": "Trật tự: ホテルはもう + 予約してあります."
      },
      {
        "id": "jlpt-n4-tearu-4",
        "type": "choice",
        "prompt": "Cặp câu nào sau đây phân biệt ĐÚNG giữa tự động từ và tha động từ?",
        "options": [
          "窓が開けてある (chủ ý)／窓が開いている (tự nhiên)",
          "窓が開いてある／窓が開けている",
          "窓が閉まってある／窓を閉めてある",
          "窓が開くある／窓を開けるある"
        ],
        "answer": "窓が開けてある (chủ ý)／窓が開いている (tự nhiên)",
        "explanation": "〜てある đi với tha động từ (開ける → 開けてある)."
      },
      {
        "id": "jlpt-n4-tearu-5",
        "type": "fill",
        "prompt": "Chia ngoại động từ「並べます」(sắp xếp): 椅子が綺麗に ___ あります。",
        "answer": "並べて",
        "explanation": "並べます thể て là 並べて + あります."
      },
      {
        "id": "jlpt-n4-tearu-6",
        "type": "order",
        "prompt": "Sắp xếp: Tên đã được viết sẵn trên chiếc túi.",
        "options": [
          "名前が書いてあります",
          "鞄に"
        ],
        "answer": "鞄に名前が書いてあります",
        "explanation": "Trật tự: 鞄に + 名前が書いてあります."
      },
      {
        "id": "jlpt-n4-tearu-7",
        "type": "choice",
        "prompt": "Động từ nào sau đây KHÔNG THỂ kết hợp với「〜てある」?",
        "options": [
          "落ちる (tự động từ: rơi)",
          "置く (tha động từ: đặt)",
          "貼る (tha động từ: dán)",
          "準備する (tha động từ: chuẩn bị)"
        ],
        "answer": "落ちる (tự động từ: rơi)",
        "explanation": "落ちる là tự động từ, không kết hợp với 〜てある."
      },
      {
        "id": "jlpt-n4-tearu-8",
        "type": "fill",
        "prompt": "Điền từ hoàn tất: 冷蔵庫にビールが冷やして ___。",
        "answer": "あります",
        "explanation": "Bia đã được ướp lạnh sẵn trong tủ lạnh: 冷やしてあります."
      },
      {
        "id": "jlpt-n4-tearu-9",
        "type": "choice",
        "prompt": "「パスポートは鞄の中にしまってあります」nghĩa là gì?",
        "options": [
          "Hộ chiếu đã được cất cẩn thận trong túi xách rồi",
          "Hộ chiếu bị rơi mất",
          "Hãy cất hộ chiếu vào túi đi",
          "Tôi không biết hộ chiếu ở đâu"
        ],
        "answer": "Hộ chiếu đã được cất cẩn thận trong túi xách rồi",
        "explanation": "Trạng thái đã được cất giữ cẩn thận."
      },
      {
        "id": "jlpt-n4-tearu-10",
        "type": "order",
        "prompt": "Sắp xếp: Bản đồ đã được dán sẵn trên tường.",
        "options": [
          "地図が貼ってあります",
          "壁に"
        ],
        "answer": "壁に地図が貼ってあります",
        "explanation": "Trật tự: 壁に + 地図が貼ってあります."
      }
    ]
  },
  {
    "id": "jlpt-n4-temiru",
    "pattern": "〜てみる",
    "title": "Thử làm việc gì đó",
    "level": "N4",
    "position": 133,
    "meaning": "【Dạng 1】Bắt tay vào làm thử một việc để xem cảm giác thực tế hay kết quả ra sao (〜てみる)",
    "formation": "Động từ thể て + みる / みます",
    "explanation": "Dùng khi bạn chưa dám chắc kết quả nên muốn trải nghiệm thử xem sao — từ việc thử đôi giày xem có vừa chân không, nếm thử món đặc sản lạ, cho tới việc khuyên đồng nghiệp thử liên hệ hỏi thẳng đối tác xem họ trả lời thế nào.",
    "notes": "Chú thích phân biệt: Chữ みる trong ngữ pháp này luôn viết bằng hiragana (〜てみる), không viết bằng kanji 見る.",
    "mistake": "Không dùng cho những hành động nguy hiểm hiển nhiên trừ phi có ngữ cảnh cảnh báo.",
    "related": [
      "mnn-40"
    ],
    "examples": [
      {
        "ja": "電源を入れ直してみたら、さっきまでフリーズしていた画面が直りました。",
        "kana": "でんげんをいれなおしてみたら、さっきまでふりーずしていたがめんがなおりました。",
        "vi": "Thử tắt bật nguồn lại một cái thì màn hình đang đứng im từ nãy chạy lại bình thường luôn.",
        "readings": {
          "電源": "でんげん",
          "入れ直して": "いれなおして",
          "画面": "がめん",
          "直りました": "なおりました"
        }
      },
      {
        "ja": "少し味が薄い気がするので、最後に塩をひとつまみ足してみてください。",
        "kana": "すこしあじがうすいきがするので、さいごにしおをひとつまみたしてみてください。",
        "vi": "Thấy vị hơi nhạt một chút, bạn thử rắc thêm một nhúm muối vào cuối xem sao nhé.",
        "readings": {
          "少し": "すこし",
          "味": "あじ",
          "薄い": "うすい",
          "気": "き",
          "最後": "さいご",
          "塩": "しお",
          "足して": "たして"
        }
      },
      {
        "ja": "迷っているくらいなら、まずは体験レッスンに申し込んでみましょうよ。",
        "kana": "まよっているくらいなら、まずはたいけんれっすんにもうしこんでみましょうよ。",
        "vi": "Cứ ngồi phân vân mãi thế chi bằng đăng ký học thử một buổi trước đi!",
        "readings": {
          "迷って": "まよって",
          "体験": "たいけん",
          "申し込んで": "もうしこんで"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-temiru-1",
        "type": "choice",
        "prompt": "新しい靴を履いて ___ ました。",
        "options": [
          "み",
          "おき",
          "あり",
          "しまい"
        ],
        "answer": "み",
        "explanation": "Thử xỏ giày: 履いてみました."
      },
      {
        "id": "jlpt-n4-temiru-2",
        "type": "fill",
        "prompt": "Điền từ thử nghiệm: 一度日本へ行っ ___ たいです (muốn đi thử)。",
        "answer": "てみ",
        "explanation": "Vて + みたい: Muốn đi thử."
      },
      {
        "id": "jlpt-n4-temiru-3",
        "type": "order",
        "prompt": "Sắp xếp: Hãy làm thử một lần xem sao.",
        "options": [
          "やってみてください",
          "一度"
        ],
        "answer": "一度やってみてください",
        "explanation": "Trật tự: 一度 + やってみてください."
      },
      {
        "id": "jlpt-n4-temiru-4",
        "type": "choice",
        "prompt": "Khi muốn nói \"Hãy thử hỏi ý kiến của anh Tanaka xem sao\":",
        "options": [
          "田中さんに聞いてみてください",
          "田中さんに聞くみてください",
          "田中さんに聞いたみてください",
          "田中さんに聞きてみてください"
        ],
        "answer": "田中さんに聞いてみてください",
        "explanation": "聞きます thể て là 聞いて + みてください."
      },
      {
        "id": "jlpt-n4-temiru-5",
        "type": "fill",
        "prompt": "Chia động từ「作ります」với みる: 自分でケーキを ___ みました (tự làm thử)。",
        "answer": "作って",
        "explanation": "作って + みました."
      },
      {
        "id": "jlpt-n4-temiru-6",
        "type": "order",
        "prompt": "Sắp xếp: Tôi muốn thử nói chuyện bằng tiếng Nhật.",
        "options": [
          "話してみたいです",
          "日本語で"
        ],
        "answer": "日本語で話してみたいです",
        "explanation": "Trật tự: 日本語で + 話してみたいです."
      },
      {
        "id": "jlpt-n4-temiru-7",
        "type": "choice",
        "prompt": "Tại sao chữ「みる」trong cấu trúc này không viết bằng chữ Hán「見る」?",
        "options": [
          "Vì nó là trợ động từ ngữ pháp chỉ sự thử nghiệm chứ không phải hành động nhìn bằng mắt",
          "Vì chữ 見る khó viết",
          "Vì không có chữ Hán tương ứng",
          "Vì viết chữ Hán bị phạt"
        ],
        "answer": "Vì nó là trợ động từ ngữ pháp chỉ sự thử nghiệm chứ không phải hành động nhìn bằng mắt",
        "explanation": "Quy ước viết hiragana cho các trợ động từ bổ trợ."
      },
      {
        "id": "jlpt-n4-temiru-8",
        "type": "fill",
        "prompt": "Hoàn thành câu: 美味しいかどうか、食べて ___ (ăn thử xem sao)。",
        "answer": "みる",
        "explanation": "食べてみる: Ăn thử."
      },
      {
        "id": "jlpt-n4-temiru-9",
        "type": "choice",
        "prompt": "「先生に相談してみます」nghĩa là gì?",
        "options": [
          "Tôi sẽ thử bàn bạc trao đổi với thầy giáo xem sao",
          "Tôi đã từ chối thầy giáo",
          "Thầy giáo yêu cầu tôi gặp",
          "Tôi không dám hỏi thầy giáo"
        ],
        "answer": "Tôi sẽ thử bàn bạc trao đổi với thầy giáo xem sao",
        "explanation": "Thử tham khảo ý kiến: 相談してみます."
      },
      {
        "id": "jlpt-n4-temiru-10",
        "type": "order",
        "prompt": "Sắp xếp: Tôi sẽ suy nghĩ thử xem sao.",
        "options": [
          "考えてみます",
          "もう一度"
        ],
        "answer": "もう一度考えてみます",
        "explanation": "Trật tự: もう一度 + 考えてみます."
      }
    ]
  },
  {
    "id": "jlpt-n4-younisuru",
    "pattern": "〜ようにする・〜ようになる",
    "title": "Tập thói quen & Biến đổi năng lực",
    "level": "N4",
    "position": 132,
    "meaning": "【Dạng 1】Chủ động rèn giũa hay tự nhắc mình giữ một thói quen tốt mỗi ngày (〜ようにする)\n【Dạng 2】Ghi nhận sự tiến bộ tự nhiên theo thời gian từ chưa làm được thành làm được (〜ようになる)",
    "formation": "【Dạng 1】Động từ V thể từ điển / Vない + ようにする / ようにしてください\n【Dạng 2】Động từ V thể khả năng / V thể từ điển + ようになる / ようになりました",
    "explanation": "Hai mẫu này thường đi cùng nhau như nguyên nhân và kết quả trong đời sống: nhờ bản thân kiên trì ép mình rèn thói quen mỗi ngày (ようにする) mà sau một thời gian tự nhiên tay nghề cứng cáp hẳn lên (ようになる).",
    "notes": "Chú thích phân biệt: ようにする mang tính nỗ lực bản thân (hôm nay tôi cố gắng dậy sớm); ようになる là kết quả tự nhiên (tôi đã có thể nói được tiếng Nhật).",
    "mistake": "Tránh dùng 〜ようにする khi nói về những thay đổi tự nhiên ngoài tầm kiểm soát như thời tiết.",
    "related": [
      "mnn-36"
    ],
    "examples": [
      {
        "ja": "運動不足を解消するため、一駅分だけは歩いて帰るようにしています。",
        "kana": "うんどうぶそくをかいしょうするため、ひとえきぶんだけはあるいてかえるようにしています。",
        "vi": "Để đỡ bị thiếu vận động, ngày nào tôi cũng rèn thói quen đi bộ một chặng ga lúc tan làm.",
        "readings": {
          "運動不足": "うんどうぶそく",
          "解消": "かいしょう",
          "一駅分": "ひとえきぶん",
          "歩いて": "あるいて",
          "帰る": "かえる"
        }
      },
      {
        "ja": "電子書籍の画面に目が慣れたら、移動中でも疲れずに長文が読めるようになりました。",
        "kana": "でんししょせきのがめんにめがなれたら、いどうちゅうでもつかれずにちょうぶんがよめるようになりました。",
        "vi": "Từ lúc mắt quen màn hình sách điện tử, giờ đi trên xe tôi cũng đọc được bài dài mà không bị mỏi nữa.",
        "readings": {
          "電子書籍": "でんししょせき",
          "画面": "がめん",
          "目": "め",
          "慣れたら": "なれたら",
          "移動中": "いどうちゅう",
          "疲れずに": "つかれずに",
          "長文": "ちょうぶん",
          "読める": "よめる"
        }
      },
      {
        "ja": "夜更かしを減らしてからは、休日の午前中を有意義に使えるようになりました。",
        "kana": "よふかしをへらしてからは、きゅうじつのごぜんちゅうをゆういぎにつかえるようになりました。",
        "vi": "Từ khi bớt thức khuya, buổi sáng ngày nghỉ cuối tuần tôi tận dụng được thời gian hẳn ra.",
        "readings": {
          "夜更かし": "よふかし",
          "減らして": "へらして",
          "休日": "きゅうじつ",
          "午前中": "ごぜんちゅう",
          "有意義": "ゆういぎ",
          "使える": "つかえる"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-younisuru-1",
        "type": "choice",
        "prompt": "健康のために、毎朝走る ___ しています。",
        "options": [
          "ように",
          "ことに",
          "そうに",
          "ために"
        ],
        "answer": "ように",
        "explanation": "Cố gắng tạo thói quen: Vる + ようにしている."
      },
      {
        "id": "jlpt-n4-younisuru-2",
        "type": "fill",
        "prompt": "Chia động từ「泳ぎます」với ようになる: 練習して、泳げる ___ ました (đã biết bơi)。",
        "answer": "ように",
        "explanation": "Biến đổi khả năng: Thể khả năng + ようになる."
      },
      {
        "id": "jlpt-n4-younisuru-3",
        "type": "order",
        "prompt": "Sắp xếp: Hãy cố gắng đừng quên chìa khóa nhé.",
        "options": [
          "忘れないようにしてください",
          "鍵を"
        ],
        "answer": "鍵を忘れないようにしてください",
        "explanation": "Trật tự: 鍵を + 忘れないようにしてください."
      },
      {
        "id": "jlpt-n4-younisuru-4",
        "type": "choice",
        "prompt": "Khác biệt chính giữa「ようにする」và「ようになる」là gì?",
        "options": [
          "ようにする là nỗ lực tạo thói quen; ようになる là thay đổi khả năng theo thời gian",
          "Cả hai giống nhau",
          "ようになる là ép buộc người khác",
          "ようにする chỉ dùng cho quá khứ"
        ],
        "answer": "ようにする là nỗ lực tạo thói quen; ようになる là thay đổi khả năng theo thời gian",
        "explanation": "Phân biệt ý chí nỗ lực vs biến đổi năng lực."
      },
      {
        "id": "jlpt-n4-younisuru-5",
        "type": "fill",
        "prompt": "Điền từ khuyên răn: 夜遅く甘いものを食べない ___ しましょう。",
        "answer": "ように",
        "explanation": "Cố gắng kiêng tránh: Vない + ようにする."
      },
      {
        "id": "jlpt-n4-younisuru-6",
        "type": "order",
        "prompt": "Sắp xếp: Tôi đã dần hiểu được các bộ phim hoạt hình Nhật Bản.",
        "options": [
          "分かるようになりました",
          "日本のアニメが"
        ],
        "answer": "日本のアニメが分かるようになりました",
        "explanation": "Trật tự: 日本のアニメが + 分かるようになりました."
      },
      {
        "id": "jlpt-n4-younisuru-7",
        "type": "choice",
        "prompt": "Điền thể thích hợp: 漢字が書ける ___ ました。",
        "options": [
          "ように",
          "ために",
          "ことに",
          "そうに"
        ],
        "answer": "ように",
        "explanation": "Thay đổi khả năng viết Hán tự: 書けるようになりました."
      },
      {
        "id": "jlpt-n4-younisuru-8",
        "type": "fill",
        "prompt": "Chia động từ「寝ます」: 早く ___ ようにしています (luôn cố gắng ngủ sớm)。",
        "answer": "寝る",
        "explanation": "Động từ thể từ điển: 寝る + ようにしている."
      },
      {
        "id": "jlpt-n4-younisuru-9",
        "type": "choice",
        "prompt": "「最近眼鏡をかけなくても字が見えるようになりました」nghĩa là gì?",
        "options": [
          "Gần đây dù không đeo kính tôi cũng đã nhìn thấy rõ chữ",
          "Tôi phải đeo kính mới đọc được",
          "Kính bị hỏng không nhìn thấy",
          "Tôi không muốn đeo kính nữa"
        ],
        "answer": "Gần đây dù không đeo kính tôi cũng đã nhìn thấy rõ chữ",
        "explanation": "Biến đổi thị lực đã nhìn thấy được."
      },
      {
        "id": "jlpt-n4-younisuru-10",
        "type": "order",
        "prompt": "Sắp xếp: Hãy cố gắng vận động ít nhất 30 phút mỗi ngày.",
        "options": [
          "運動するようにしてください",
          "毎日三十分"
        ],
        "answer": "毎日三十分運動するようにしてください",
        "explanation": "Trật tự: 毎日三十分 + 運動するようにしてください."
      }
    ]
  },
  {
    "id": "jlpt-n4-noni",
    "pattern": "〜のに",
    "title": "Thế mà / Dùng để vào việc",
    "level": "N4",
    "position": 135,
    "meaning": "【Dạng 1】Than thở sự hụt hẫng, bất ngờ khi kết quả xảy ra ngược hẳn với công sức hay dự tính ban đầu (Thế mà...)\n【Dạng 2】Nêu công dụng thiết thực, điều kiện cần có hay chi phí bỏ ra để làm một việc gì (Dùng để...)",
    "formation": "【Dạng 1: Trái ngược】Thể thông thường + のに (Tính từ な / Danh từ + なのに)\n【Dạng 2: Mục đích công dụng】V thể từ điển (Vる) + のに + 使います / 便利です / 時間がかかります",
    "explanation": "Tùy vị ngữ đứng cuối câu mà mục đích của のに khác hẳn: khi bực dọc hoặc tiếc nuối chuyện trái khoáy ('đặt đồng hồ rồi thế mà vẫn ngủ quên'), ta dùng dạng nhượng bộ; còn khi đánh giá một công cụ rất tiện hay tốn nhiều công sức để làm việc gì đó thì dùng dạng công dụng.",
    "notes": "Chú thích phân biệt: Dạng 1 (trái ngược) không dùng câu mệnh lệnh ở vế sau. Dạng 2 thường đi với các vị ngữ như: 時間がかかる, お金がかかる, 役に立つ, 使う.",
    "mistake": "Sau danh từ ở Dạng 1 phải dùng なのに (sai: 雨だのに; đúng: 雨なのに).",
    "related": [
      "mnn-45",
      "jlpt-n4-tameni"
    ],
    "examples": [
      {
        "ja": "前日にしっかり天気予報を確認したのに、出先で急な通り雨に降られました。",
        "kana": "ぜんじつにしっかりてんきよほうをかくにんしたのに、でさきできゅうなとおりあめにふられました。",
        "vi": "Hôm trước đã cẩn thận xem dự báo thời tiết rồi, thế mà lúc ra đường vẫn dính trận mưa rào bất chợt.",
        "readings": {
          "前日": "ぜんじつ",
          "天気予報": "てんきよほう",
          "確認": "かくにん",
          "出先": "でさき",
          "急": "きゅう",
          "通り雨": "とおりあめ",
          "降られました": "ふられました"
        }
      },
      {
        "ja": "こんなに駅から近くて便利な立地なのに、意外と家賃が手頃ですね。",
        "kana": "こんなにえきからちかくてべんりなりっちなのに、いがいとやちんがてごろですね。",
        "vi": "Vị trí gần ga tiện lợi thế này mà tiền thuê nhà lại phải chăng đến bất ngờ nhỉ.",
        "readings": {
          "駅": "えき",
          "近くて": "ちかくて",
          "便利": "べんり",
          "立地": "りっち",
          "意外": "いがい",
          "家賃": "やちん",
          "手頃": "てごろ"
        }
      },
      {
        "ja": "この折りたたみ式の台車は、重いペットボトルの箱を運ぶのに重宝しています。",
        "kana": "このおりたたみしきのだいしゃは、おもいぺっとぼとるのはこをはこぶのにちょうほうしています。",
        "vi": "Chiếc xe đẩy gấp gọn này dùng để chở mấy thùng nước nặng cực kỳ hữu ích luôn.",
        "readings": {
          "折りたたみ式": "おりたたみしき",
          "台車": "だいしゃ",
          "重い": "おもい",
          "箱": "はこ",
          "運ぶ": "はこぶ",
          "重宝": "ちょうほう"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-noni-1",
        "type": "choice",
        "prompt": "約束した ___ 、彼は来ませんでした。",
        "options": [
          "のに",
          "ので",
          "から",
          "ため"
        ],
        "answer": "のに",
        "explanation": "Đã hẹn thế mà lại không đến: 約束したのに."
      },
      {
        "id": "jlpt-n4-noni-2",
        "type": "fill",
        "prompt": "Chia tính từ な「好き」với のに: 彼女のことが ___ なのに、告白できません。",
        "answer": "好き",
        "explanation": "Tính từ đuôi な + なのに: 好きなのに."
      },
      {
        "id": "jlpt-n4-noni-3",
        "type": "order",
        "prompt": "Sắp xếp: Mặc dù đã uống thuốc rồi thế mà cơn sốt vẫn chưa hạ.",
        "options": [
          "熱が下がりません",
          "薬を飲んだのに、"
        ],
        "answer": "薬を飲んだのに、熱が下がりません",
        "explanation": "Trật tự: 薬を飲んだのに、+ 熱が下がりません."
      },
      {
        "id": "jlpt-n4-noni-4",
        "type": "choice",
        "prompt": "Trong câu「このカバンは旅行に行くのに便利です」,「のに」mang nghĩa gì?",
        "options": [
          "Dùng vào việc / mục đích tiện lợi cho du lịch",
          "Trái ngược tiếc nuối",
          "Vì đi du lịch",
          "Nếu đi du lịch"
        ],
        "answer": "Dùng vào việc / mục đích tiện lợi cho du lịch",
        "explanation": "Vるのに便利です: Tiện cho mục đích du lịch."
      },
      {
        "id": "jlpt-n4-noni-5",
        "type": "fill",
        "prompt": "Điền từ nối: 日曜日 ___ 、仕事に行かなければならない (chủ nhật thế mà vẫn phải đi làm)。",
        "answer": "なのに",
        "explanation": "Danh từ + なのに: 日曜日なのに."
      },
      {
        "id": "jlpt-n4-noni-6",
        "type": "order",
        "prompt": "Sắp xếp: Mất những 3 tiếng đồng hồ để đến nhà ga.",
        "options": [
          "三時間もかかりました",
          "駅へ行くのに"
        ],
        "answer": "駅へ行くのに三時間もかかりました",
        "explanation": "Trật tự: Điểm đến/Hành động のに + Chi phí/Thời gian."
      },
      {
        "id": "jlpt-n4-noni-7",
        "type": "choice",
        "prompt": "Sắc thái cảm xúc nổi bật nhất của「〜のに」ở Dạng 1 là:",
        "options": [
          "Bất ngờ, tiếc nuối hoặc trách móc",
          "Rất vui vẻ và phấn khởi",
          "Tự hào khen ngợi",
          "Bình thản vô cảm"
        ],
        "answer": "Bất ngờ, tiếc nuối hoặc trách móc",
        "explanation": "Thể hiện sự bất mãn hoặc tiếc nuối trái kỳ vọng."
      },
      {
        "id": "jlpt-n4-noni-8",
        "type": "fill",
        "prompt": "Chia tính từ đuôi い「高い」: こんなに ___ のに、すぐ壊れました (đắt thế mà lại hỏng)。",
        "answer": "高い",
        "explanation": "Tính từ đuôi い giữ nguyên + のに: 高いのに."
      },
      {
        "id": "jlpt-n4-noni-9",
        "type": "choice",
        "prompt": "Câu nào dùng SAI ngữ pháp với「のに」ở dạng chỉ nguyên nhân trái ngược?",
        "options": [
          "雨なのに傘を持っていきなさい",
          "雨なのに出かけました",
          "一生懸命やったのに負けました",
          "寝たのにまだ眠いです"
        ],
        "answer": "雨なのに傘を持っていきなさい",
        "explanation": "Vế sau của のに không được là câu mệnh lệnh như 持っていきなさい."
      },
      {
        "id": "jlpt-n4-noni-10",
        "type": "order",
        "prompt": "Sắp xếp: Trời đã khuya rồi thế mà đứa trẻ vẫn chưa chịu ngủ.",
        "options": [
          "子供がまだ寝ません",
          "夜遅いのに、"
        ],
        "answer": "夜遅いのに、子供がまだ寝ません",
        "explanation": "Trật tự: 夜遅いのに、+ 子供がまだ寝ません."
      }
    ]
  },
  {
    "id": "jlpt-n4-koto-ni-suru",
    "pattern": "〜ことにする・〜ことになる",
    "title": "Quyết định chủ quan & Khách quan",
    "level": "N4",
    "position": 144,
    "meaning": "【Dạng 1】Chốt một quyết định xuất phát từ ý chí lựa chọn của bản thân (〜ことにする)\n【Dạng 2】Thông báo một quy định hay lịch trình đã được tập thể, hoàn cảnh an bài (〜ことになる)",
    "formation": "【Dạng 1】Động từ V thể từ điển / V thể ない + ことにする / ことにしました\n【Dạng 2】Động từ V thể từ điển / V thể ない + ことになる / ことになりました",
    "explanation": "Giúp bạn phân biệt rạch ròi giữa chuyện mình tự chọn làm và chuyện do công ty, gia đình hay hoàn cảnh quyết định mà mình cứ thế theo. Người Nhật dùng ことになる rất nhiều để thông báo tin vui hay kế hoạch nhóm một cách khiêm tốn, nhẹ nhàng.",
    "notes": "Chú thích phân biệt: Khi muốn nói thói quen tự mình đặt ra và tuân theo, ta dùng 〜ことにしている (ví dụ: 毎朝走ることにしている: Tôi tự đặt ra nguyên tắc mỗi sáng đi chạy).",
    "mistake": "Tránh dùng 〜ことにする khi thông báo quyết định chuyển công tác của công ty (phải dùng ことになりました).",
    "related": [
      "bridge-n3-01"
    ],
    "examples": [
      {
        "ja": "出費を抑えるため、平日のランチはお弁当を持参することにしました。",
        "kana": "しゅっぴをおさえるため、へいじつのらんちはおべんとうをじさんすることにしました。",
        "vi": "Để tiết kiệm chi tiêu, tôi tự quyết định từ giờ các ngày trong tuần sẽ mang cơm hộp đi ăn trưa.",
        "readings": {
          "出費": "しゅっぴ",
          "抑える": "おさえる",
          "平日": "へいじつ",
          "弁当": "べんとう",
          "持参": "じさん"
        }
      },
      {
        "ja": "会議での話し合いの結果、今年の社員旅行は沖縄へ行くことになりました。",
        "kana": "かいぎでのはなしあいのけっか、ことしのしゃいんりょこうはおきなわへいくことになりました。",
        "vi": "Sau khi bàn bạc trong cuộc họp, công ty đã chốt chuyến du lịch năm nay sẽ đi Okinawa.",
        "readings": {
          "会議": "かいぎ",
          "話し合い": "はなしあい",
          "結果": "けっか",
          "今年": "ことし",
          "社員旅行": "しゃいんりょこう",
          "沖縄": "おきなわ",
          "行く": "いく"
        }
      },
      {
        "ja": "来月から新しいシステムが導入されるため、勤務表の出し方も変わることになります。",
        "kana": "らいげつからあたらしいしすてむがどうにゅうされるため、きんむひょうのだしかたもかわることになります。",
        "vi": "Từ tháng sau áp dụng hệ thống mới nên cách nộp bảng chấm công cũng sẽ đổi theo luôn đấy.",
        "readings": {
          "来月": "らいげつ",
          "新しい": "あたらしい",
          "導入": "どうにゅう",
          "勤務表": "きんむひょう",
          "出し方": "だしかた",
          "変わる": "かわる"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-koto-ni-suru-1",
        "type": "choice",
        "prompt": "健康のために、タバコをやめる ___ しました。",
        "options": [
          "ことに",
          "ように",
          "そうに",
          "ために"
        ],
        "answer": "ことに",
        "explanation": "Bản thân tự quyết định: Vる + ことにする."
      },
      {
        "id": "jlpt-n4-koto-ni-suru-2",
        "type": "fill",
        "prompt": "Điền từ chỉ quyết định của tổ chức: 来月出張する ___ になりました。",
        "answer": "こと",
        "explanation": "Quyết định từ bên ngoài: 〜ことになる."
      },
      {
        "id": "jlpt-n4-koto-ni-suru-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi quyết định không uống rượu nữa.",
        "options": [
          "お酒を飲まないことにしました",
          "今日から"
        ],
        "answer": "今日からお酒を飲まないことにしました",
        "explanation": "Trật tự: 今日から + お酒を飲まないことにしました."
      },
      {
        "id": "jlpt-n4-koto-ni-suru-4",
        "type": "choice",
        "prompt": "Khi công ty quyết định cử bạn đi Nhật, bạn nên thông báo với bạn bè bằng câu nào?",
        "options": [
          "日本へ行くことになりました",
          "日本へ行くことにしました",
          "日本へ行くようにしました",
          "日本へ行くそうにしました"
        ],
        "answer": "日本へ行くことになりました",
        "explanation": "Quyết định của cơ quan/tổ chức dùng 〜ことになりました."
      },
      {
        "id": "jlpt-n4-koto-ni-suru-5",
        "type": "fill",
        "prompt": "Chia động từ「買います」: 新しいパソコンを ___ ことにしました (quyết định mua)。",
        "answer": "買う",
        "explanation": "買う + ことにしました."
      },
      {
        "id": "jlpt-n4-koto-ni-suru-6",
        "type": "order",
        "prompt": "Sắp xếp: Đã có quyết định rằng cuộc thi sẽ bị hủy bỏ.",
        "options": [
          "中止になることになりました",
          "試合が"
        ],
        "answer": "試合が中止になることになりました",
        "explanation": "Trật tự: 試合が + 中止になることになりました."
      },
      {
        "id": "jlpt-n4-koto-ni-suru-7",
        "type": "choice",
        "prompt": "Cấu trúc「〜ことにしている」mang ý nghĩa gì?",
        "options": [
          "Quy tắc, thói quen bản thân tự đặt ra và duy trì đều đặn",
          "Quyết định của người khác ép buộc",
          "Đã bỏ cuộc không làm nữa",
          "Chưa bao giờ làm"
        ],
        "answer": "Quy tắc, thói quen bản thân tự đặt ra và duy trì đều đặn",
        "explanation": "〜ことにしている: Tự duy trì thói quen."
      },
      {
        "id": "jlpt-n4-koto-ni-suru-8",
        "type": "fill",
        "prompt": "Điền thể phủ định: 二度と嘘を ___ ことにした (quyết định không nói dối nữa)。",
        "answer": "つかない",
        "explanation": "嘘をつかない + ことにした."
      },
      {
        "id": "jlpt-n4-koto-ni-suru-9",
        "type": "choice",
        "prompt": "「結婚することになりました」thể hiện sự tế nhị gì trong văn hóa Nhật?",
        "options": [
          "Nói một cách khiêm nhường rằng việc kết hôn đã được hai bên gia đình thống nhất sắp xếp",
          "Khoe khoang tự quyết",
          "Bị ép cưới",
          "Không muốn kết hôn"
        ],
        "answer": "Nói một cách khiêm nhường rằng việc kết hôn đã được hai bên gia đình thống nhất sắp xếp",
        "explanation": "Cách thông báo lịch sự, khiêm nhường."
      },
      {
        "id": "jlpt-n4-koto-ni-suru-10",
        "type": "order",
        "prompt": "Sắp xếp: Tôi quyết định hè này sẽ đi leo núi Phú Sĩ.",
        "options": [
          "富士山に登ることにしました",
          "今年の夏は"
        ],
        "answer": "今年の夏は富士山に登ることにしました",
        "explanation": "Trật tự: 今年の夏は + 富士山に登ることにしました."
      }
    ]
  },
  {
    "id": "jlpt-n4-youni-iu",
    "pattern": "〜ように言う・〜ように頼む",
    "title": "Truyền đạt mệnh lệnh gián tiếp",
    "level": "N4",
    "position": 145,
    "meaning": "【Dạng 1】Truyền đạt lại lời dặn dò hay yêu cầu gián tiếp khuyên ai đó nên làm gì (Vる + ように言う／伝える)\n【Dạng 2】Nhắc nhở lại lời dặn tránh đừng làm việc gì gây hại hay sai sót (Vない + ように言う／注意する)",
    "formation": "Động từ thể từ điển (Vる) / V thể ない + ように + 言う / 頼む / 伝える",
    "explanation": "Dùng khi bạn đóng vai người truyền tin, nhắc lại lời bác sĩ dặn, lời sếp giao hay nhờ đồng nghiệp chuyển lời dặn ai đó làm hoặc kiêng một việc gì đó — nghe mềm mại và khách quan hơn hẳn việc quát lại nguyên văn câu mệnh lệnh.",
    "notes": "Chú thích phân biệt: So với thể mệnh lệnh trực tiếp (〜と命令した / と言った), 〜ように言う mang sắc thái mềm mỏng và tế nhị hơn rất nhiều.",
    "mistake": "Tránh dùng thể mệnh lệnh trước ように (sai: 行けように言う; đúng: 行くように言う).",
    "related": [
      "mnn-33",
      "mnn-36"
    ],
    "examples": [
      {
        "ja": "医師から、今後一週間は重い荷物を持ち上げないように注意されました。",
        "kana": "いしから、こんごいっしゅうかんはおもいにもつをもちあげないようにちゅういされました。",
        "vi": "Bác sĩ dặn kỹ rằng trong một tuần tới tuyệt đối đừng nhấc vật nặng.",
        "readings": {
          "医師": "いし",
          "今後": "こんご",
          "一週間": "いっしゅうかん",
          "重い": "おもい",
          "荷物": "にもつ",
          "持ち上げない": "もちあげない",
          "注意": "ちゅうい"
        }
      },
      {
        "ja": "受付のスタッフに、来客が来たらすぐ内線で知らせるように頼んでおきました。",
        "kana": "うけつけのすたっふに、らいきゃくがきたらすぐないせんでしらせるようにたのんでおきました。",
        "vi": "Tôi đã dặn trước bạn lễ tân là hễ có khách tới thì gọi máy nội bộ báo ngay.",
        "readings": {
          "受付": "うけつけ",
          "来客": "らいきゃく",
          "来たら": "きたら",
          "内線": "ないせん",
          "知らせる": "しらせる",
          "頼んで": "たのんで"
        }
      },
      {
        "ja": "後輩には、データを消す前に必ず二重確認をするように伝えています。",
        "kana": "こうはいには、でーたをけすまえにかならずにじゅうかくにんをするようにつたえています。",
        "vi": "Tôi luôn dặn các bạn nhân viên mới là trước khi xóa dữ liệu nào đều phải kiểm tra lại hai lần.",
        "readings": {
          "後輩": "こうはい",
          "消す": "けす",
          "前": "まえ",
          "必ず": "かならず",
          "二重確認": "にじゅうかくにん",
          "伝えて": "つたえて"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n4-youni-iu-1",
        "type": "choice",
        "prompt": "医者にタバコを吸わない ___ 言われました。",
        "options": [
          "ように",
          "ために",
          "ことに",
          "そうに"
        ],
        "answer": "ように",
        "explanation": "Truyền đạt lời dặn dò gián tiếp: Vない + ように言われる."
      },
      {
        "id": "jlpt-n4-youni-iu-2",
        "type": "fill",
        "prompt": "Điền động từ liên kết: 明日九時に来る ___ 伝えてください。",
        "answer": "ように",
        "explanation": "Nhắn ai đó làm gì: Vる + ように伝える."
      },
      {
        "id": "jlpt-n4-youni-iu-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi đã nhờ anh ấy gửi tài liệu giúp.",
        "options": [
          "資料を送るように頼みました",
          "彼に"
        ],
        "answer": "彼に資料を送るように頼みました",
        "explanation": "Trật tự: 彼に + 資料を送るように頼みました."
      },
      {
        "id": "jlpt-n4-youni-iu-4",
        "type": "choice",
        "prompt": "Mẹ bảo em trai: \"Hãy dọn dẹp phòng đi\". Em trai kể lại:",
        "options": [
          "母に部屋を掃除するように言われた",
          "母に部屋を掃除するように言った",
          "母に部屋を掃除することにした",
          "母に部屋を掃除するようになった"
        ],
        "answer": "母に部屋を掃除するように言われた",
        "explanation": "Được/bị mẹ nhắc nhở: 〜ように言われた."
      },
      {
        "id": "jlpt-n4-youni-iu-5",
        "type": "fill",
        "prompt": "Chia động từ「静かにします」: 教室では静かに ___ ように注意された。",
        "answer": "する",
        "explanation": "Động từ thể từ điển: 静かにする + ように."
      },
      {
        "id": "jlpt-n4-youni-iu-6",
        "type": "order",
        "prompt": "Sắp xếp: Hãy nhắc nhở mọi người đừng đi muộn.",
        "options": [
          "遅刻しないように伝えてください",
          "みんなに"
        ],
        "answer": "みんなに遅刻しないように伝えてください",
        "explanation": "Trật tự: みんなに + 遅刻しないように伝えてください."
      },
      {
        "id": "jlpt-n4-youni-iu-7",
        "type": "choice",
        "prompt": "Sắc thái của「〜ように言う」so với「〜と言った」(trích nguyên văn mệnh lệnh) là:",
        "options": [
          "Mềm mỏng, lịch sự và mang tính dặn dò nhẹ nhàng hơn",
          "Gay gắt hơn",
          "Tức giận hơn",
          "Không có sắc thái nào"
        ],
        "answer": "Mềm mỏng, lịch sự và mang tính dặn dò nhẹ nhàng hơn",
        "explanation": "Truyền đạt gián tiếp luôn mềm mại hơn trích dẫn nguyên văn mệnh lệnh."
      },
      {
        "id": "jlpt-n4-youni-iu-8",
        "type": "fill",
        "prompt": "Điền động từ: 先生にすぐ職員室に来るように ___ ました (bị bảo)。",
        "answer": "言われ",
        "explanation": "Thể bị động: 言われました."
      },
      {
        "id": "jlpt-n4-youni-iu-9",
        "type": "choice",
        "prompt": "「部長が書類を今日中に提出するようにとおっしゃっていました」nghĩa là:",
        "options": [
          "Trưởng phòng đã dặn là hãy nộp tài liệu trong ngày hôm nay",
          "Trưởng phòng đã nộp tài liệu rồi",
          "Tôi đã bảo trưởng phòng nộp tài liệu",
          "Không cần nộp tài liệu hôm nay"
        ],
        "answer": "Trưởng phòng đã dặn là hãy nộp tài liệu trong ngày hôm nay",
        "explanation": "Truyền đạt lại lời dặn của cấp trên một cách kính cẩn."
      },
      {
        "id": "jlpt-n4-youni-iu-10",
        "type": "order",
        "prompt": "Sắp xếp: Bác sĩ bảo tôi hãy uống nhiều nước ấm.",
        "options": [
          "白湯をたくさん飲むように言われました",
          "医者に"
        ],
        "answer": "医者に白湯をたくさん飲むように言われました",
        "explanation": "Trật tự: 医者に + 白湯をたくさん飲むように言われました."
      }
    ]
  },
  {
    "id": "jlpt-n3-wakehanai",
    "pattern": "〜わけではない・わけがない",
    "title": "Phủ định từng phần & Tuyệt đối không thể",
    "level": "N3",
    "position": 225,
    "meaning": "【Dạng 1】Đính chính nhẹ nhàng để tránh người nghe hiểu lầm theo kiểu quy chụp hoàn toàn (Không hẳn là...)\n【Dạng 2】Bác bỏ gay gắt một nghi ngờ hay giả thuyết vì thấy quá vô lý (Làm gì có chuyện...)",
    "formation": "【Dạng 1】Thể thông thường + わけではない (Aな + なわけではない, N + というわけではない)\n【Dạng 2】Thể thông thường + わけがない (Aな + なわけがない, N + の／である わけがない)",
    "explanation": "Dùng để giữ sự chừng mực hoặc bác bỏ thẳng thừng tùy tình huống: khi muốn giải thích rằng vấn đề không cực đoan như người đối diện đang nghĩ (như không phải ghét bỏ gì, chỉ là hơi ngại thôi), bạn dùng わけではない; còn khi muốn khẳng định chắc nịch không đời nào có chuyện đó, dùng わけがない.",
    "notes": "Chú thích phân biệt: So sánh: 嫌いなわけではない (không hẳn là ghét) vs 嫌いなわけがない (lẽ nào lại ghét/tuyệt đối không ghét). 〜わけがない tương đương với 〜はずがない.",
    "mistake": "Tránh nhầm giữa わけではない (không hẳn là) và わけにはいかない (không thể làm vì lý do đạo đức/xã hội).",
    "related": [
      "bridge-n3-10",
      "bridge-n3-14"
    ],
    "examples": [
      {
        "ja": "残業がまったく苦にならないわけではありませんが、今の仕事にはやりがいを感じています。",
        "kana": "ざんぎょうがまったくくにならないわけではありませんが、いまのしごとにはやりがいをかんじています。",
        "vi": "Không hẳn là tôi chẳng thấy ngại chuyện tăng ca chút nào, nhưng công việc hiện tại mang lại rất nhiều hứng khởi.",
        "readings": {
          "残業": "ざんぎょう",
          "苦": "く",
          "今": "いま",
          "仕事": "しごと",
          "感じて": "かんじて"
        }
      },
      {
        "ja": "節約しているだけで、外食そのものに興味がないわけではないのです。",
        "kana": "せつやくしているだけで、がいしょくそのものにきょうみがないわけではないのです。",
        "vi": "Chỉ là tôi đang thắt chặt chi tiêu thôi chứ không phải không thích đi ăn hàng đâu.",
        "readings": {
          "節約": "せつやく",
          "外食": "がいしょく",
          "興味": "きょうみ"
        }
      },
      {
        "ja": "鍵を二重にかけて出かけたのに、空き巣に入られるわけがありません。",
        "kana": "かぎをにじゅうにかけてでかけたのに、あきすにはいられるわけがありません。",
        "vi": "Tôi khóa tận hai lớp cửa rồi mới ra ngoài, làm sao có chuyện trộm lẻn vào dễ thế được.",
        "readings": {
          "鍵": "かぎ",
          "二重": "にじゅう",
          "出かけた": "でかけた",
          "空き巣": "あきす",
          "入られる": "はいられる"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-wakehanai-1",
        "type": "choice",
        "prompt": "生活に困っている ___ ではないが、贅沢はできない。",
        "options": [
          "わけ",
          "はず",
          "もの",
          "こと"
        ],
        "answer": "わけ",
        "explanation": "Không hẳn là khó khăn: 困っているわけではない."
      },
      {
        "id": "jlpt-n3-wakehanai-2",
        "type": "fill",
        "prompt": "Điền dạng phủ định tuyệt đối: そんな嘘を信じるわけが ___ (không đời nào tin)。",
        "answer": "ない",
        "explanation": "Tuyệt đối không có chuyện đó: わけがない."
      },
      {
        "id": "jlpt-n3-wakehanai-3",
        "type": "order",
        "prompt": "Sắp xếp: Không phải là tôi không muốn đi, chỉ là tôi quá bận rộn.",
        "options": [
          "行きたくないわけではないですが、",
          "忙しいんです"
        ],
        "answer": "行きたくないわけではないですが、忙しいんです",
        "explanation": "Trật tự: Phủ định một phần + Đưa lý do thực tế."
      },
      {
        "id": "jlpt-n3-wakehanai-4",
        "type": "choice",
        "prompt": "Cụm từ「走れるわけがない」thể hiện thái độ gì?",
        "options": [
          "Tin chắc chắn 100% là không thể chạy được",
          "Có thể chạy được",
          "Hy vọng sẽ chạy được",
          "Khuyên người khác nên chạy"
        ],
        "answer": "Tin chắc chắn 100% là không thể chạy được",
        "explanation": "〜わけがない: Tuyệt đối không thể."
      },
      {
        "id": "jlpt-n3-wakehanai-5",
        "type": "fill",
        "prompt": "Chia tính từ な「暇」với わけではない: 毎日 ___ なわけではない (không hẳn là rảnh)。",
        "answer": "暇",
        "explanation": "Tính từ đuôi な + なわけではない: 暇なわけではない."
      },
      {
        "id": "jlpt-n3-wakehanai-6",
        "type": "order",
        "prompt": "Sắp xếp: Một đứa trẻ làm sao có thể làm được việc khó khăn như thế này.",
        "options": [
          "子供にできるわけがありません",
          "そんな難しいこと、"
        ],
        "answer": "そんな難しいこと、子供にできるわけがありません",
        "explanation": "Trật tự: そんな難しいこと、+ 子供にできるわけがありません."
      },
      {
        "id": "jlpt-n3-wakehanai-7",
        "type": "choice",
        "prompt": "Phân biệt:「全部知っているわけではない」nghĩa là gì?",
        "options": [
          "Không phải là tôi biết hết tất cả (chỉ biết một phần)",
          "Tôi biết tất cả mọi chuyện",
          "Tôi hoàn toàn không biết gì",
          "Tôi không muốn biết"
        ],
        "answer": "Không phải là tôi biết hết tất cả (chỉ biết một phần)",
        "explanation": "Phủ định từng phần."
      },
      {
        "id": "jlpt-n3-wakehanai-8",
        "type": "fill",
        "prompt": "Điền từ nối: 努力したからといって、必ず成功する ___ ではない。",
        "answer": "わけ",
        "explanation": "Không hẳn là: わけではない."
      },
      {
        "id": "jlpt-n3-wakehanai-9",
        "type": "choice",
        "prompt": "Điền thể thích hợp: 一人で全部食べられる ___ がない。",
        "options": [
          "わけ",
          "こと",
          "もの",
          "ところ"
        ],
        "answer": "わけ",
        "explanation": "Lẽ nào lại ăn hết một mình: 食べられるわけがない."
      },
      {
        "id": "jlpt-n3-wakehanai-10",
        "type": "order",
        "prompt": "Sắp xếp: Giá đắt không có nghĩa là chất lượng lúc nào cũng tốt.",
        "options": [
          "高いものが必ずしもいいわけではない",
          "値段が"
        ],
        "answer": "値段が高いものが必ずしもいいわけではない",
        "explanation": "Trật tự: 値段が高いものが必ずしもいいわけではない."
      }
    ]
  },
  {
    "id": "jlpt-n3-kotoitadaku",
    "pattern": "〜ことにしている・ことになる",
    "title": "Duy trì thói quen & Quy định sẵn",
    "level": "N3",
    "position": 226,
    "meaning": "【Dạng 1】Chia sẻ một nguyên tắc sống hoặc thói quen kỷ luật do bản thân tự đặt ra và giữ đều đặn (〜ことにしている)\n【Dạng 2】Thông báo một nội quy, lịch trình hay thông lệ chung bắt buộc phải theo (〜ことになっている)",
    "formation": "【Dạng 1】Động từ thể từ điển (Vる) / V thể ない + ことにしている\n【Dạng 2】Động từ thể từ điển (Vる) / V thể ない + ことになっている",
    "explanation": "Giúp bạn kể lại nề nếp sinh hoạt riêng mình tự cam kết duy trì (như tối nào cũng tắt điện thoại trước 11 giờ), đồng thời giải thích cho người mới hiểu những quy tắc chung đã được chốt sẵn ở trường lớp, công sở hay ngoài xã hội.",
    "notes": "Chú thích phân biệt: 法律で決まっていること (quy định pháp luật) dùng ことになっている; 自分の習慣 (thói quen cá nhân) dùng ことにしている.",
    "mistake": "Không dùng ことにしている cho quy định của trường học hay công ty.",
    "related": [
      "bridge-n3-01"
    ],
    "examples": [
      {
        "ja": "家計を見直してからは、衝動買いを防ぐためネット通販の履歴を毎週見直すことにしています。",
        "kana": "かけいをみなおしてからは、しょうどうがいをふせぐためねっとつうはんのりれきをまいしゅうみなおすことにしています。",
        "vi": "Từ lúc rà soát lại chi tiêu, tuần nào tôi cũng tự đặt lệ kiểm tra lịch sử mua hàng online để khỏi vung tay quá trán.",
        "readings": {
          "家計": "かけい",
          "見直して": "みなおして",
          "衝動買い": "しょうどうがい",
          "防ぐ": "ふせぐ",
          "通販": "つうはん",
          "履歴": "りれき",
          "毎週": "まいしゅう",
          "見直す": "みなおす"
        }
      },
      {
        "ja": "このマンションでは、粗大ゴミを出すときは前日までに管理室へ申し込むことになっています。",
        "kana": "このまんしょんでは、そだいごみをだすときはぜんじつまでにかんりしつへもうしこむことになっています。",
        "vi": "Ở chung cư này có quy định hễ bỏ rác cồng kềnh thì chậm nhất hôm trước phải đăng ký với phòng quản lý.",
        "readings": {
          "粗大": "そだい",
          "出す": "だす",
          "前日": "ぜんじつ",
          "管理室": "かんりしつ",
          "申し込む": "もうしこむ"
        }
      },
      {
        "ja": "年に一度の防災訓練には、原則として全社員が参加することになっています。",
        "kana": "ねんにいちどのぼうさいくんれんには、げんそくとしてぜんしゃいんがさんかすることになっています。",
        "vi": "Theo quy định chung thì đợt diễn tập phòng chống thiên tai mỗi năm một lần toàn bộ nhân viên đều phải tham gia.",
        "readings": {
          "年": "ねん",
          "一度": "いちど",
          "防災訓練": "ぼうさいくんれん",
          "原則": "げんそく",
          "全社員": "ぜんしゃいん",
          "参加": "さんか"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-kotoitadaku-1",
        "type": "choice",
        "prompt": "毎朝六時に起きる ___ しています。",
        "options": [
          "ことに",
          "ように",
          "そうに",
          "ために"
        ],
        "answer": "ことに",
        "explanation": "Duy trì thói quen tự đặt ra: Vる + ことにしている."
      },
      {
        "id": "jlpt-n3-kotoitadaku-2",
        "type": "fill",
        "prompt": "Điền từ quy định tập thể: この寮では十時以降は静かにする ___ になっている。",
        "answer": "こと",
        "explanation": "Quy định nội quy tập thể: 〜ことになっている."
      },
      {
        "id": "jlpt-n3-kotoitadaku-3",
        "type": "order",
        "prompt": "Sắp xếp: Ở đây có quy định không được hút thuốc.",
        "options": [
          "タバコを吸ってはいけないことになっています",
          "法律で"
        ],
        "answer": "法律でタバコを吸ってはいけないことになっています",
        "explanation": "Trật tự: 法律で + タバコを吸ってはいけないことになっています."
      },
      {
        "id": "jlpt-n3-kotoitadaku-4",
        "type": "choice",
        "prompt": "Câu nào nói về thói quen cá nhân tự kỷ luật?",
        "options": [
          "休みの日は自炊することにしている",
          "休みの日は自炊することになっている",
          "休みの日は自炊するそうだ",
          "休みの日は自炊するらしい"
        ],
        "answer": "休みの日は自炊することにしている",
        "explanation": "ことにしている là thói quen do bản thân tự giác duy trì."
      },
      {
        "id": "jlpt-n3-kotoitadaku-5",
        "type": "fill",
        "prompt": "Chia thể phủ định: 甘い飲み物は ___ ことにしている (thói quen không uống)。",
        "answer": "飲まない",
        "explanation": "Vない + ことにしている: 飲まないことにしている."
      },
      {
        "id": "jlpt-n3-kotoitadaku-6",
        "type": "order",
        "prompt": "Sắp xếp: Theo lịch trình tuần tới tôi sẽ đi công tác Osaka.",
        "options": [
          "出張することになっています",
          "来週大阪へ"
        ],
        "answer": "来週大阪へ出張することになっています",
        "explanation": "Trật tự: 来週大阪へ + 出張することになっています."
      },
      {
        "id": "jlpt-n3-kotoitadaku-7",
        "type": "choice",
        "prompt": "「契約書では、家賃は毎月25日までに支払うことになっている」thể hiện điều gì?",
        "options": [
          "Điều khoản hợp đồng đã quy định bắt buộc phải đóng tiền nhà trước ngày 25",
          "Tôi tự nguyện trả tiền ngày 25",
          "Chủ nhà nhờ tôi trả tiền ngày 25",
          "Không ai biết ngày trả tiền"
        ],
        "answer": "Điều khoản hợp đồng đã quy định bắt buộc phải đóng tiền nhà trước ngày 25",
        "explanation": "ことになっている: Quy định trong hợp đồng."
      },
      {
        "id": "jlpt-n3-kotoitadaku-8",
        "type": "fill",
        "prompt": "Hoàn thành câu: どんなに忙しくても、朝食は ___ ことにしている (ăn sáng)。",
        "answer": "食べる",
        "explanation": "食べることにしている: Duy trì thói quen ăn sáng."
      },
      {
        "id": "jlpt-n3-kotoitadaku-9",
        "type": "choice",
        "prompt": "Điền từ thích hợp: 授業中は携帯電話の電源を切る ___ になっている。",
        "options": [
          "こと",
          "もの",
          "わけ",
          "ところ"
        ],
        "answer": "こと",
        "explanation": "Quy định trong lớp học: 切ることになっている."
      },
      {
        "id": "jlpt-n3-kotoitadaku-10",
        "type": "order",
        "prompt": "Sắp xếp: Tôi luôn duy trì thói quen đọc sách 30 phút trước khi đi ngủ.",
        "options": [
          "読書することにしています",
          "寝る前に三十分"
        ],
        "answer": "寝る前に三十分読書することにしています",
        "explanation": "Trật tự: 寝る前に三十分 + 読書することにしています."
      }
    ]
  },
  {
    "id": "jlpt-n3-hodo-kurai",
    "pattern": "〜ほど・〜くらい（ぐらい）",
    "title": "Đến mức / Cỡ như là",
    "level": "N3",
    "position": 227,
    "meaning": "【Dạng 1】Mượn hình ảnh cụ thể để diễn tả mức độ dữ dội khiến người nghe hình dung ngay được (Mệt đến mức..., ngon đến mức...)\n【Dạng 2】Ước lượng khoảng chừng thời gian, số lượng hoặc chốt mức tối thiểu (Khoảng..., ít nhất là...)\n【Dạng 3】Diễn tả sự biến chuyển tỷ lệ thuận tăng tiến theo thời gian hoặc công sức (Càng... càng...)",
    "formation": "【Dạng 1: Mức độ】V thể thông thường / Tính từ / N + ほど / くらい\n【Dạng 2: Ước lượng】Số từ + くらい / ぐらい / ほど\n【Dạng 3: Càng... càng】Vば + Vるほど / Aければ + Aいほど",
    "explanation": "Thay vì chỉ nói chung chung là rất mệt hay rất ngon, bạn dùng ほど để đưa thêm chi tiết ví von cho sinh động (mệt đến mức chân không nhấc nổi), hoặc dùng để ước lượng nhanh thời gian và diễn tả quy luật càng làm càng thấy hay.",
    "notes": "Chú thích phân biệt: So với くらい, ほど mang sắc thái trang trọng hơn và thường dùng trong các câu miêu tả mức độ cực độ hoặc cấu trúc tỷ lệ thuận 〜ば〜ほど. くらい gần gũi hơn trong văn nói.",
    "mistake": "Trong so sánh nhất (A là nhất, không ai bằng A), dùng: B ほど〜はない (không ai bằng B).",
    "related": [
      "bridge-n3-15"
    ],
    "examples": [
      {
        "ja": "引っ越しの荷造りで腕が上がらないほど筋肉痛になってしまいました。",
        "kana": "ひっこしのにづくりでうでがあがらないほどきんにくつうになってしまいました。",
        "vi": "Đóng gói đồ chuyển nhà xong mà cơ bắp nhức đến mức giơ tay lên cũng không nổi.",
        "readings": {
          "引っ越し": "ひっこし",
          "荷造り": "にづくり",
          "腕": "うで",
          "上がらない": "あがらない",
          "筋肉痛": "きんにくつう"
        }
      },
      {
        "ja": "駅の改修工事が終わるまで、あと二週間ほどかかる見込みです。",
        "kana": "えきのかいしゅうこうじがおわるまで、あとにしゅうかんほどかかるみこみです。",
        "vi": "Dự kiến phải mất khoảng hai tuần nữa thì công trình sửa chữa nhà ga mới xong hẳn.",
        "readings": {
          "駅": "えき",
          "改修工事": "かいしゅうこうじ",
          "終わる": "おわる",
          "二週間": "にしゅうかん",
          "見込み": "みこみ"
        }
      },
      {
        "ja": "この楽器は弾き慣れれば弾き慣れるほど、音色に深みが出て愛着が湧きます。",
        "kana": "このがっきはひきなれればひきなれるほど、ねいろにふかみがでてあいちゃくがわきます。",
        "vi": "Cây đàn này càng chơi quen tay thì âm sắc lại càng có chiều sâu và khiến mình càng gắn bó hơn.",
        "readings": {
          "楽器": "がっき",
          "弾き慣れれば": "ひきなれれば",
          "弾き慣れる": "ひきなれる",
          "音色": "ねいろ",
          "深み": "ふかみ",
          "出て": "でて",
          "愛着": "あいちゃく",
          "湧きます": "わきます"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-hodo-kurai-1",
        "type": "choice",
        "prompt": "死ぬ ___ 忙しい毎日を送っています。",
        "options": [
          "ほど",
          "ばかり",
          "さえ",
          "こそ"
        ],
        "answer": "ほど",
        "explanation": "Bận đến mức chết đi được (ví von phóng đại): 死ぬほど."
      },
      {
        "id": "jlpt-n3-hodo-kurai-2",
        "type": "fill",
        "prompt": "Điền từ so sánh tương quan: 日本語は勉強すればする ___ 面白くなります。",
        "answer": "ほど",
        "explanation": "Cấu trúc 〜ば〜ほど: Càng... càng..."
      },
      {
        "id": "jlpt-n3-hodo-kurai-3",
        "type": "order",
        "prompt": "Sắp xếp: Mệt đến mức không thể đứng dậy nổi.",
        "options": [
          "立てないくらい",
          "疲れました"
        ],
        "answer": "立てないくらい疲れました",
        "explanation": "Trật tự: 立てないくらい + 疲れました."
      },
      {
        "id": "jlpt-n3-hodo-kurai-4",
        "type": "choice",
        "prompt": "「彼ほど優しい人はいない」có nghĩa là gì?",
        "options": [
          "Không có ai tốt bụng bằng anh ấy (anh ấy là người tốt bụng nhất)",
          "Anh ấy không tốt bụng",
          "Ai cũng tốt bụng như anh ấy",
          "Anh ấy ngày càng tốt bụng"
        ],
        "answer": "Không có ai tốt bụng bằng anh ấy (anh ấy là người tốt bụng nhất)",
        "explanation": "N ほど〜はない: Không gì/ai bằng N."
      },
      {
        "id": "jlpt-n3-hodo-kurai-5",
        "type": "fill",
        "prompt": "Chia tính từ「高い」trong cấu trúc càng... càng: 高ければ高い ___ 質がいい。",
        "answer": "ほど",
        "explanation": "Càng đắt thì chất lượng càng tốt: 高ければ高いほど."
      },
      {
        "id": "jlpt-n3-hodo-kurai-6",
        "type": "order",
        "prompt": "Sắp xếp: Đau đến mức không ngủ nổi.",
        "options": [
          "眠れないほど痛いです",
          "お腹が"
        ],
        "answer": "お腹が眠れないほど痛いです",
        "explanation": "Trật tự: お腹が + 眠れないほど痛いです."
      },
      {
        "id": "jlpt-n3-hodo-kurai-7",
        "type": "choice",
        "prompt": "So sánh giữa「ほど」và「くらい」:",
        "options": [
          "ほど mang tính trang trọng và mức độ nhấn mạnh cao hơn くらい",
          "くらい trang trọng hơn ほど",
          "Cả hai không bao giờ thay thế được cho nhau",
          "ほど chỉ dùng cho đồ ăn"
        ],
        "answer": "ほど mang tính trang trọng và mức độ nhấn mạnh cao hơn くらい",
        "explanation": "ほど trang trọng và mức độ mạnh hơn."
      },
      {
        "id": "jlpt-n3-hodo-kurai-8",
        "type": "fill",
        "prompt": "Điền từ chỉ mức độ: 声が出ない ___ 喉が痛い (đau họng đến mức không ra tiếng)。",
        "answer": "くらい",
        "explanation": "声が出ないくらい."
      },
      {
        "id": "jlpt-n3-hodo-kurai-9",
        "type": "choice",
        "prompt": "「息が止まるほど美しい景色」nghĩa là gì?",
        "options": [
          "Khung cảnh đẹp đến mức nghẹt thở (ngưng thở)",
          "Khung cảnh khiến người ta khó thở",
          "Khung cảnh bình thường",
          "Cảnh vật xấu xí"
        ],
        "answer": "Khung cảnh đẹp đến mức nghẹt thở (ngưng thở)",
        "explanation": "Đẹp đến mức nín thở: 息が止まるほど美しい."
      },
      {
        "id": "jlpt-n3-hodo-kurai-10",
        "type": "order",
        "prompt": "Sắp xếp: Dễ đến mức đứa trẻ con cũng có thể làm được.",
        "options": [
          "子供でもできるくらい簡単です",
          "この問題は"
        ],
        "answer": "この問題は子供でもできるくらい簡単です",
        "explanation": "Trật tự: この問題は + 子供でもできるくらい簡単です."
      }
    ]
  },
  {
    "id": "jlpt-n3-dokoroka",
    "pattern": "〜どころか",
    "title": "Không những không... mà trái lại",
    "level": "N3",
    "position": 228,
    "meaning": "【Dạng 1】Nhấn mạnh thực tế rơi xuống mức tệ hơn hoặc đảo ngược hoàn toàn so với kỳ vọng ban đầu (Đừng nói tới A, đến mức... còn chẳng có)\n【Dạng 2】Bất ngờ vì sự việc không chỉ dừng ở mức A mà còn vượt xa sang hướng khác hẳn",
    "formation": "Danh từ / Động từ / Tính từ thể thông thường (Tính từ na bỏ だ) + どころか",
    "explanation": "Dùng khi bạn muốn bộc lộ sự ngỡ ngàng trước độ chênh lệch một trời một vực giữa kỳ vọng và thực tế — như tưởng được nghỉ sớm ai dè phải làm thêm tới khuya, hoặc mới học vài buổi mà không chỉ đọc được chữ còn nói chuyện trôi chảy luôn.",
    "notes": "Chú thích phân biệt: Vế sau của 〜どころか luôn mang kết quả trái ngược bất ngờ hoặc tiêu cực hơn rất nhiều so với vế trước.",
    "mistake": "Tránh dùng 〜どころか cho những sự việc song song cùng chiều hướng nhẹ nhàng (trường hợp đó dùng ばかりか).",
    "related": [
      "bridge-n3-14",
      "bridge-n2-44"
    ],
    "examples": [
      {
        "ja": "定時に帰れるどころか、急なシステム障害で終電まで残る羽目になりました。",
        "kana": "ていじにかえれるどころか、きゅうなしすてむしょうがいでしゅうでんまでのこるはめになりました。",
        "vi": "Đừng nói chuyện tan làm đúng giờ, sự cố hệ thống bất ngờ làm tôi phải kẹt lại tới tận chuyến tàu cuối.",
        "readings": {
          "定時": "ていじ",
          "帰れる": "かえれる",
          "急": "きゅう",
          "障害": "しょうがい",
          "終電": "しゅうでん",
          "残る": "のこる",
          "羽目": "はめ"
        }
      },
      {
        "ja": "この暖房器具は部屋が暖まるどころか、乾燥して喉が痛くなるばかりです。",
        "kana": "このだんぼうきぐはへやがあたたまるどころか、かんそうしてのどがいたくなるばかりです。",
        "vi": "Cái máy sưởi này chẳng thấy làm ấm phòng lên chút nào, trái lại chỉ làm khô không khí đến đau cả họng.",
        "readings": {
          "暖房器具": "だんぼうきぐ",
          "部屋": "へや",
          "暖まる": "あたたまる",
          "乾燥": "かんそう",
          "喉": "のど",
          "痛く": "いたく"
        }
      },
      {
        "ja": "彼は日本語が片言どころか、地元の人顔負けの関西弁で冗談を言います。",
        "kana": "かれはにほんごがかたことどころか、じもとのひとかおまけのかんさいべんでじょうだんをいいます。",
        "vi": "Anh ấy đâu có nói tiếng Nhật bập bẹ gì đâu, thậm chí còn pha trò bằng giọng Kansai chuẩn không thua gì người bản xứ.",
        "readings": {
          "彼": "かれ",
          "日本語": "にほんご",
          "片言": "かたこと",
          "地元": "じもと",
          "人": "ひと",
          "顔負け": "かおまけ",
          "関西弁": "かんさいべん",
          "冗談": "じょうだん",
          "言います": "いいます"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-dokoroka-1",
        "type": "choice",
        "prompt": "忙しくて、海外旅行 ___ 国内旅行にも行けない。",
        "options": [
          "どころか",
          "ばかりか",
          "わりに",
          "反面"
        ],
        "answer": "どころか",
        "explanation": "Nói gì đến du lịch nước ngoài, ngay cả trong nước cũng không đi được: どころか."
      },
      {
        "id": "jlpt-n3-dokoroka-2",
        "type": "fill",
        "prompt": "Điền từ trái ngược cực độ: 感謝される ___ 、逆に怒られた。",
        "answer": "どころか",
        "explanation": "Chẳng những không được cảm ơn mà trái lại còn bị mắng: どころか."
      },
      {
        "id": "jlpt-n3-dokoroka-3",
        "type": "order",
        "prompt": "Sắp xếp: Bệnh chẳng thuyên giảm chút nào mà trái lại ngày càng nặng thêm.",
        "options": [
          "悪化してしまった",
          "病気は良くなるどころか、"
        ],
        "answer": "病気は良くなるどころか、悪化してしまった",
        "explanation": "Trật tự: 良くなるどころか、+ 悪化してしまった."
      },
      {
        "id": "jlpt-n3-dokoroka-4",
        "type": "choice",
        "prompt": "「漢字どころか平仮名も読めない」nghĩa là gì?",
        "options": [
          "Nói gì đến chữ Hán, ngay cả bảng chữ cái Hiragana còn chưa đọc nổi",
          "Chữ Hán đọc tốt nhưng chữ Hiragana thì kém",
          "Đọc được cả chữ Hán lẫn Hiragana",
          "Đang học chữ Hán"
        ],
        "answer": "Nói gì đến chữ Hán, ngay cả bảng chữ cái Hiragana còn chưa đọc nổi",
        "explanation": "Nhấn mạnh thực tế trái ngược từ mức cơ bản."
      },
      {
        "id": "jlpt-n3-dokoroka-5",
        "type": "fill",
        "prompt": "Điền từ: 痩せる ___ 太ってしまいました (chẳng những không gầy mà còn béo lên)。",
        "answer": "どころか",
        "explanation": "痩せるどころか: Chẳng những không gầy."
      },
      {
        "id": "jlpt-n3-dokoroka-6",
        "type": "order",
        "prompt": "Sắp xếp: Tôi chưa từng đi Nhật chứ nói gì đến chuyện sống ở đó.",
        "options": [
          "行ったこともありません",
          "日本に住むどころか、"
        ],
        "answer": "日本に住むどころか、行ったこともありません",
        "explanation": "Trật tự: 日本に住むどころか、+ 行ったこともありません."
      },
      {
        "id": "jlpt-n3-dokoroka-7",
        "type": "choice",
        "prompt": "Sắc thái của「AどころかB」thường là:",
        "options": [
          "A còn chưa đạt được, B tệ hơn nhiều / hoàn toàn trái ngược",
          "A và B tương đương nhau",
          "A và B đều rất tốt",
          "A nguyên nhân của B"
        ],
        "answer": "A còn chưa đạt được, B tệ hơn nhiều / hoàn toàn trái ngược",
        "explanation": "Trái ngược cách biệt lớn."
      },
      {
        "id": "jlpt-n3-dokoroka-8",
        "type": "fill",
        "prompt": "Điền từ: 独身 ___ 、子供が三人います (độc thân đâu mà độc thân, có 3 con rồi)。",
        "answer": "どころか",
        "explanation": "独身どころか."
      },
      {
        "id": "jlpt-n3-dokoroka-9",
        "type": "choice",
        "prompt": "「静かになるどころかますます騒がしくなった」thể hiện thực tế gì?",
        "options": [
          "Chẳng những không yên tĩnh mà trái lại càng lúc càng ồn ào hơn",
          "Phòng rất yên tĩnh",
          "Mọi người đã đi ngủ",
          "Yên tĩnh hơn lúc trước"
        ],
        "answer": "Chẳng những không yên tĩnh mà trái lại càng lúc càng ồn ào hơn",
        "explanation": "ますます騒がしくなった: Càng lúc càng ồn ào."
      },
      {
        "id": "jlpt-n3-dokoroka-10",
        "type": "order",
        "prompt": "Sắp xếp: Trúng xổ số đâu chẳng thấy, toàn tiêu tốn mất tiền.",
        "options": [
          "損ばかりしている",
          "宝くじに当たるどころか、"
        ],
        "answer": "宝くじに当たるどころか、損ばかりしている",
        "explanation": "Trật tự: 宝くじに当たるどころか、+ 損ばかりしている."
      }
    ]
  },
  {
    "id": "jlpt-n3-nioujite",
    "pattern": "〜に応じて・に応じた",
    "title": "Tùy theo / Tương ứng với",
    "level": "N3",
    "position": 229,
    "meaning": "【Dạng 1】Điều chỉnh cách làm, mức giá hay phương án cho khớp với từng tình huống thực tế (Tùy theo...)\n【Dạng 2】Thiết kế gói giải pháp hay hành động để đáp lại đúng nhu cầu của đối phương (Đáp ứng theo...)",
    "formation": "Danh từ + に応じて (phó từ hóa bổ nghĩa động từ)\nDanh từ + に応じた + Danh từ (bổ nghĩa danh từ)",
    "explanation": "Dùng nhiều khi giải thích chính sách linh hoạt trong dịch vụ, công việc hay cuộc sống: không áp dụng một khuôn mẫu cứng nhắc cho tất cả, mà tùy theo độ tuổi, ngân sách hay điều kiện thời tiết mà điều chỉnh cho phù hợp.",
    "notes": "Chú thích phân biệt: So với によって (nhấn mạnh sự khác nhau hoặc tùy theo đối tượng), に応じて nhấn mạnh sự điều chỉnh linh hoạt cho phù hợp, tương xứng (ví dụ: 給料は能力に応じて決まる: Lương được quyết định tương xứng với năng lực).",
    "mistake": "Tránh dùng に応じて cho những mối quan hệ nguyên nhân kết quả ép buộc không có sự tương ứng linh hoạt.",
    "related": [
      "bridge-n3-17",
      "bridge-n2-34"
    ],
    "examples": [
      {
        "ja": "季節の気温変化に応じて、オフィスの空調設定をこまめに切り替えています。",
        "kana": "きせつのきおんへんかにおうじて、おふぃすのくうちょうせっていをこまめにきりかえています。",
        "vi": "Tùy theo biến động nhiệt độ theo mùa mà văn phòng thường xuyên điều chỉnh lại chế độ điều hòa.",
        "readings": {
          "季節": "きせつ",
          "気温変化": "きおんへんか",
          "応じて": "おうじて",
          "空調設定": "くうちょうせってい",
          "切り替えて": "きりかえて"
        }
      },
      {
        "ja": "参加人数に応じて会議室の広さを選べるので、無駄なコストがかかりません。",
        "kana": "さんかにんずうにおうじてかいぎしつのひろさをえらべるので、むだなこすとがかかりません。",
        "vi": "Có thể chọn kích cỡ phòng họp tùy theo số lượng người tham gia nên không bị tốn chi phí dư thừa.",
        "readings": {
          "参加人数": "さんかにんずう",
          "応じて": "おうじて",
          "会議室": "かいぎしつ",
          "広さ": "ひろさ",
          "選べる": "えらべる",
          "無駄": "むだ"
        }
      },
      {
        "ja": "一人ひとりのアレルギーの有無に応じた特別メニューを事前にお作りします。",
        "kana": "ひとりひとりのあれるぎーのうむにおうじたとくべつめにゅーをじぜんにおつくりします。",
        "vi": "Chúng tôi sẽ chuẩn bị trước thực đơn riêng tùy theo tình trạng dị ứng của từng vị khách.",
        "readings": {
          "一人": "ひとり",
          "有無": "うむ",
          "応じた": "おうじた",
          "特別": "とくべつ",
          "事前": "じぜん",
          "作り": "つくり"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-nioujite-1",
        "type": "choice",
        "prompt": "体力に ___ 、無理のない運動をしましょう。",
        "options": [
          "応じて",
          "反して",
          "向かって",
          "つれて"
        ],
        "answer": "応じて",
        "explanation": "Tương ứng phù hợp với thể lực: 体力に応じて."
      },
      {
        "id": "jlpt-n3-nioujite-2",
        "type": "fill",
        "prompt": "Điền dạng bổ nghĩa danh từ: 予算に ___ 部屋を選びます (căn phòng tương ứng với ngân sách)。",
        "answer": "応じた",
        "explanation": "Bổ nghĩa cho danh từ 部屋: に応じた + N."
      },
      {
        "id": "jlpt-n3-nioujite-3",
        "type": "order",
        "prompt": "Sắp xếp: Tùy theo thời tiết mà thay đổi trang phục cho phù hợp.",
        "options": [
          "服装を変えます",
          "天候に応じて"
        ],
        "answer": "天候に応じて服装を変えます",
        "explanation": "Trật tự: 天候に応じて + 服装を変えます."
      },
      {
        "id": "jlpt-n3-nioujite-4",
        "type": "choice",
        "prompt": "Khi muốn nói \"Học phí thay đổi tùy theo độ tuổi\", câu nào chính xác?",
        "options": [
          "年齢に応じて授業料が異なります",
          "年齢に反して授業料が異なります",
          "年齢にとって授業料が異なります",
          "年齢に際して授業料が異なります"
        ],
        "answer": "年齢に応じて授業料が異なります",
        "explanation": "Tùy theo độ tuổi: 年齢に応じて."
      },
      {
        "id": "jlpt-n3-nioujite-5",
        "type": "fill",
        "prompt": "Hoàn thiện cụm từ: 必要に ___ 書類を提出してください (tùy theo nhu cầu)。",
        "answer": "応じて",
        "explanation": "必要に応じて: Tùy theo nhu cầu cần thiết."
      },
      {
        "id": "jlpt-n3-nioujite-6",
        "type": "order",
        "prompt": "Sắp xếp: Chúng tôi sẽ hướng dẫn phù hợp với trình độ của từng học viên.",
        "options": [
          "指導を行います",
          "レベルに応じて"
        ],
        "answer": "レベルに応じて指導を行います",
        "explanation": "Trật tự: レベルに応じて + 指導を行います."
      },
      {
        "id": "jlpt-n3-nioujite-7",
        "type": "choice",
        "prompt": "Sau「〜に応じて」thường là các danh từ mang tính chất gì?",
        "options": [
          "Khả năng, mức độ, yêu cầu, biến đổi (năng lực, tuổi tác, thời tiết, ngân sách)",
          "Tên riêng địa danh",
          "Thời gian quá khứ cố định",
          "Số đếm đồ vật đơn thuần"
        ],
        "answer": "Khả năng, mức độ, yêu cầu, biến đổi (năng lực, tuổi tác, thời tiết, ngân sách)",
        "explanation": "Các danh từ chỉ tiêu chí, điều kiện có thể co giãn thay đổi."
      },
      {
        "id": "jlpt-n3-nioujite-8",
        "type": "fill",
        "prompt": "Điền từ: 状況に ___ 臨機応変に対応する (tùy cơ ứng biến theo tình hình)。",
        "answer": "応じて",
        "explanation": "状況に応じて."
      },
      {
        "id": "jlpt-n3-nioujite-9",
        "type": "choice",
        "prompt": "「ご要望に応じたサービス」nghĩa là gì?",
        "options": [
          "Dịch vụ đáp ứng tương ứng theo nguyện vọng của quý khách",
          "Dịch vụ chống lại nguyện vọng",
          "Dịch vụ bắt buộc",
          "Không có dịch vụ"
        ],
        "answer": "Dịch vụ đáp ứng tương ứng theo nguyện vọng của quý khách",
        "explanation": "Đáp ứng nguyện vọng của khách."
      },
      {
        "id": "jlpt-n3-nioujite-10",
        "type": "order",
        "prompt": "Sắp xếp: Tùy theo sở thích mà thêm lượng gia vị vừa ăn.",
        "options": [
          "味を調節してください",
          "お好みに応じて"
        ],
        "answer": "お好みに応じて味を調節してください",
        "explanation": "Trật tự: お好みに応じて + 味を調節してください."
      }
    ]
  },
  {
    "id": "jlpt-n3-wake-niwa-ikanai",
    "pattern": "〜わけにはいかない",
    "title": "Không thể làm vì đạo đức / quy tắc",
    "level": "N3",
    "position": 230,
    "meaning": "【Dạng 1】Từ chối hoặc kiềm chế không làm vì vướng trách nhiệm, chữ tín hay phép lịch sự (〜わけにはいかない)\n【Dạng 2】Buộc phải cắn răng thực hiện vì hoàn cảnh hay bổn phận không cho phép né tránh (〜ないわけにはいかない)",
    "formation": "【Dạng 1】Động từ thể từ điển (Vる) + わけにはいかない\n【Dạng 2】Động từ thể ない (Vない) + わけにはいかない",
    "explanation": "Khác với chuyện thiếu kỹ năng nên không làm nổi, mẫu này diễn tả sự khó xử về mặt tâm lý và xã hội: tay chân bạn làm thừa sức nhưng lương tâm, lời hứa hay vị trí công việc không cho phép bạn làm ngơ hay bỏ cuộc.",
    "notes": "Chú thích phân biệt: Khác với thể khả năng (〜できない là không thể về năng lực thể chất), 〜わけにはいかない là bản thân có đủ năng lực làm nhưng lương tâm hoặc quy tắc đạo đức không cho phép làm.",
    "mistake": "Tránh dùng 〜わけにはいかない khi nói về sự bất khả kháng thuần túy về vật lý hay năng lực.",
    "related": [
      "bridge-n3-10",
      "jlpt-n3-wakehanai"
    ],
    "examples": [
      {
        "ja": "顧客と交わした守秘義務契約があるので、中身を他言するわけにはいきません。",
        "kana": "こきゃくとかわしたしゅひぎむけいやくがあるので、なかみをたごんするわけにはいきません。",
        "vi": "Đã ký thỏa thuận bảo mật với khách hàng rồi nên tôi không thể tiết lộ nội dung ra ngoài được.",
        "readings": {
          "顧客": "こきゃく",
          "交わした": "かわした",
          "守秘義務契約": "しゅひぎむけいやく",
          "中身": "なかみ",
          "他言": "たごん"
        }
      },
      {
        "ja": "せっかく遠くから手土産を持ってきてくれたのに、受け取らないわけにはいきません。",
        "kana": "せっかくとおくからてみやげをもってきてくれたのに、うけとらないわけにはいきません。",
        "vi": "Người ta mất công từ xa mang quà tới biếu tận tay thế này thì mình không thể nào từ chối không nhận được.",
        "readings": {
          "遠く": "とおく",
          "手土産": "てみやげ",
          "持って": "もって",
          "受け取らない": "うけとらない"
        }
      },
      {
        "ja": "ここまでみんなで準備を進めてきた以上、私だけ途中で抜けるわけにはいかないのです。",
        "kana": "ここまでみんなでじゅんびをすすめてきたいじょう、わたしだけとちゅうでぬけるわけにはいかないのです。",
        "vi": "Cả nhóm đã cùng nhau chuẩn bị tới tận bước này rồi thì một mình tôi không thể rút lui giữa chừng được.",
        "readings": {
          "準備": "じゅんび",
          "進めて": "すすめて",
          "以上": "いじょう",
          "私": "わたし",
          "途中": "とちゅう",
          "抜ける": "ぬける"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-wake-niwa-ikanai-1",
        "type": "choice",
        "prompt": "明日試験があるから、遊んでいる ___ にはいかない。",
        "options": [
          "わけ",
          "はず",
          "もの",
          "こと"
        ],
        "answer": "わけ",
        "explanation": "Không thể thong dong chơi bời: わけにはいかない."
      },
      {
        "id": "jlpt-n3-wake-niwa-ikanai-2",
        "type": "fill",
        "prompt": "Điền dạng buộc phải làm (không thể không đi): 社長の命令だから、行か ___ わけにはいかない。",
        "answer": "ない",
        "explanation": "Buộc phải làm: Vない + わけにはいかない."
      },
      {
        "id": "jlpt-n3-wake-niwa-ikanai-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi không thể tiết lộ bí mật này cho bất cứ ai.",
        "options": [
          "話すわけにはいきません",
          "この秘密を誰にも"
        ],
        "answer": "この秘密を誰にも話すわけにはいきません",
        "explanation": "Trật tự: この秘密を誰にも + 話すわけにはいきません."
      },
      {
        "id": "jlpt-n3-wake-niwa-ikanai-4",
        "type": "choice",
        "prompt": "Khác biệt giữa「運転できない」và「運転するわけにはいかない」là:",
        "options": [
          "運転できない là không biết lái xe; 運転するわけにはいかない là biết lái nhưng uống rượu rồi nên đạo đức/luật cấm lái",
          "Hai câu giống nhau",
          "運転するわけにはいかない là xe bị hỏng",
          "運転できない là không thích lái"
        ],
        "answer": "運転できない là không biết lái xe; 運転するわけにはいかない là biết lái nhưng uống rượu rồi nên đạo đức/luật cấm lái",
        "explanation": "Phân biệt giữa năng lực thuần túy và rào cản đạo đức/luật pháp."
      },
      {
        "id": "jlpt-n3-wake-niwa-ikanai-5",
        "type": "fill",
        "prompt": "Chia động từ「あきらめます」: 途中で ___ わけにはいかない (không thể bỏ cuộc giữa chừng)。",
        "answer": "あきらめる",
        "explanation": "Động từ thể từ điển: あきらめる + わけにはいかない."
      },
      {
        "id": "jlpt-n3-wake-niwa-ikanai-6",
        "type": "order",
        "prompt": "Sắp xếp: Đã mượn tiền của bạn thì không thể không trả.",
        "options": [
          "返さないわけにはいかない",
          "お金を借りた以上、"
        ],
        "answer": "お金を借りた以上、返さないわけにはいかない",
        "explanation": "Trật tự: お金を借りた以上、+ 返さないわけにはいかない."
      },
      {
        "id": "jlpt-n3-wake-niwa-ikanai-7",
        "type": "choice",
        "prompt": "Câu「いくら嫌いでも、挨拶しないわけにはいかない」nghĩa là gì?",
        "options": [
          "Dù ghét đến mấy thì phép lịch sự tối thiểu vẫn buộc phải chào hỏi",
          "Vì ghét nên không chào",
          "Tôi không biết chào ai",
          "Chào hỏi là không cần thiết"
        ],
        "answer": "Dù ghét đến mấy thì phép lịch sự tối thiểu vẫn buộc phải chào hỏi",
        "explanation": "Phép lịch sự tối thiểu buộc phải làm: 〜ないわけにはいかない."
      },
      {
        "id": "jlpt-n3-wake-niwa-ikanai-8",
        "type": "fill",
        "prompt": "Điền từ hoàn thành mẫu câu: 車を運転するから、お酒を飲む ___ にはいきません。",
        "answer": "わけ",
        "explanation": "Mẫu câu: わけにはいかない."
      },
      {
        "id": "jlpt-n3-wake-niwa-ikanai-9",
        "type": "choice",
        "prompt": "Điền thể thích hợp: 迷惑をかける ___ にはいかない。",
        "options": [
          "わけ",
          "はず",
          "もの",
          "ところ"
        ],
        "answer": "わけ",
        "explanation": "Không thể làm phiền người khác: 迷惑をかけるわけにはいかない."
      },
      {
        "id": "jlpt-n3-wake-niwa-ikanai-10",
        "type": "order",
        "prompt": "Sắp xếp: Vì mọi người đang đợi nên tôi không thể về sớm được.",
        "options": [
          "先に帰るわけにはいきません",
          "みんなが待っているから、"
        ],
        "answer": "みんなが待っているから、先に帰るわけにはいきません",
        "explanation": "Trật tự: みんなが待っているから、+ 先に帰るわけにはいきません."
      }
    ]
  },
  {
    "id": "jlpt-n3-kkonai",
    "pattern": "〜っこない",
    "title": "Tuyệt đối không thể / Không đời nào",
    "level": "N3",
    "position": 231,
    "meaning": "【Dạng 1】Gạt phắt đi một khả năng quá viển vông trong lời ăn tiếng nói hàng ngày (Đời nào mà làm nổi!)",
    "formation": "Động từ thể ます (bỏ ます) + っこない",
    "explanation": "Đây là câu cảm thán rất đời thường khi bạn nghe một đề xuất bất khả thi hay một lời đồn vô căn cứ và muốn phủ nhận ngay lập tức theo kiểu chắc nịch: làm gì có cửa xảy ra chuyện ấy được!",
    "notes": "Chú thích phân biệt: Mang tính văn nói khẩu ngữ tương đương với 絶対に〜できない hoặc 〜わけがない. Thường dùng khi bác bỏ một ý tưởng phi thực tế.",
    "mistake": "Không gắn vào thể từ điển (sai: 行くっこない; đúng: 行きっこない).",
    "related": [
      "jlpt-n3-wakehanai",
      "bridge-n3-10"
    ],
    "examples": [
      {
        "ja": "こんな狭い路地に大型トラックが入ってこられっこないよ。",
        "kana": "こんなせまいろじにおおがたとらっくがはいってこられっこないよ。",
        "vi": "Ngõ hẹp tí tẹo thế này thì xe tải cỡ lớn làm sao mà chui lọt vào đây được cơ chứ!",
        "readings": {
          "狭い": "せまい",
          "路地": "ろじ",
          "大型": "おおがた",
          "入って": "はいって"
        }
      },
      {
        "ja": "前日に三十分見ただけで、百問もある単語テストに受かりっこない。",
        "kana": "ぜんじつにさんじゅっぷんみただけで、ひゃくもんもあるたんごてすとにうかりっこない。",
        "vi": "Hôm trước mới liếc qua có ba chục phút mà đòi qua bài kiểm tra một trăm câu từ vựng thì đời nào đỗ nổi.",
        "readings": {
          "前日": "ぜんじつ",
          "三十分": "さんじゅっぷん",
          "見た": "みた",
          "百問": "ひゃくもん",
          "単語": "たんご",
          "受かりっこない": "うかりっこない"
        }
      },
      {
        "ja": "あの几帳面な兄に限って、約束の時間に遅れっこないと思います。",
        "kana": "あのきちょうめんなあににかぎって、やくそくのじかんにおくれっこないとおもいます。",
        "vi": "Riêng anh trai tôi vốn tính cẩn thận tỉ mỉ như thế thì chắc chắn chẳng đời nào đến trễ giờ hẹn đâu.",
        "readings": {
          "几帳面": "きちょうめん",
          "兄": "あに",
          "限って": "かぎって",
          "約束": "やくそく",
          "時間": "じかん",
          "遅れっこない": "おくれっこない",
          "思い": "おもい"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-kkonai-1",
        "type": "choice",
        "prompt": "そんな難しいこと、でき ___ よ。",
        "options": [
          "っこない",
          "わけない",
          "はずない",
          "ものない"
        ],
        "answer": "っこない",
        "explanation": "Động từ bỏ ます: できます → できっこない."
      },
      {
        "id": "jlpt-n3-kkonai-2",
        "type": "fill",
        "prompt": "Chia động từ「勝ちます」: こんな強い相手に ___ っこないよ (đời nào thắng nổi)。",
        "answer": "勝ち",
        "explanation": "勝ちます bỏ ます là 勝ち + っこない."
      },
      {
        "id": "jlpt-n3-kkonai-3",
        "type": "order",
        "prompt": "Sắp xếp: Làm sao tôi hiểu được cảm xúc của người đó chứ!",
        "options": [
          "分かりっこないよ",
          "あの人の気持ちなんて"
        ],
        "answer": "あの人の気持ちなんて分かりっこないよ",
        "explanation": "Trật tự: あの人の気持ちなんて + 分かりっこないよ."
      },
      {
        "id": "jlpt-n3-kkonai-4",
        "type": "choice",
        "prompt": "Sắc thái của「〜っこない」thường được dùng trong ngữ cảnh nào?",
        "options": [
          "Hội thoại thân mật khẩu ngữ hàng ngày để phủ định mạnh",
          "Báo cáo trang trọng trước hội nghị",
          "Văn bản pháp luật",
          "Thư từ kinh doanh đối tác"
        ],
        "answer": "Hội thoại thân mật khẩu ngữ hàng ngày để phủ định mạnh",
        "explanation": "Là lối nói khẩu ngữ thân mật."
      },
      {
        "id": "jlpt-n3-kkonai-5",
        "type": "fill",
        "prompt": "Chia động từ「走ります」: 今から走ったって間に合い ___ よ (không đời nào kịp)。",
        "answer": "っこない",
        "explanation": "間に合います bỏ ます là 間に合い + っこない."
      },
      {
        "id": "jlpt-n3-kkonai-6",
        "type": "order",
        "prompt": "Sắp xếp: Không đời nào anh ấy lại nói dối đâu.",
        "options": [
          "嘘をつきっこないよ",
          "彼が"
        ],
        "answer": "彼が嘘をつきっこないよ",
        "explanation": "Trật tự: 彼が + 嘘をつきっこないよ."
      },
      {
        "id": "jlpt-n3-kkonai-7",
        "type": "choice",
        "prompt": "Động từ「話します」kết hợp với「っこない」sẽ thành dạng nào?",
        "options": [
          "話しっこない",
          "話すっこない",
          "話したっこない",
          "話してっこない"
        ],
        "answer": "話しっこない",
        "explanation": "話します bỏ ます là 話し + っこない."
      },
      {
        "id": "jlpt-n3-kkonai-8",
        "type": "fill",
        "prompt": "Điền từ: 宝くじなんて当たり ___ よ (trúng thế nào được mà trúng)。",
        "answer": "っこない",
        "explanation": "当たりっこない: Đời nào trúng."
      },
      {
        "id": "jlpt-n3-kkonai-9",
        "type": "choice",
        "prompt": "「一人で全部食べきれっこない」nghĩa là gì?",
        "options": [
          "Một mình thì tuyệt đối không thể nào ăn hết sạch được",
          "Tôi sẽ ăn hết một mình",
          "Ai cũng ăn được hết",
          "Món ăn rất ngon"
        ],
        "answer": "Một mình thì tuyệt đối không thể nào ăn hết sạch được",
        "explanation": "Phủ định hoàn toàn khả năng ăn hết."
      },
      {
        "id": "jlpt-n3-kkonai-10",
        "type": "order",
        "prompt": "Sắp xếp: Không bao giờ tin được những lời đồn như thế đâu.",
        "options": [
          "信じっこないよ",
          "そんな噂"
        ],
        "answer": "そんな噂信じっこないよ",
        "explanation": "Trật tự: そんな噂 + 信じっこないよ."
      }
    ]
  },
  {
    "id": "jlpt-n3-saichuuni",
    "pattern": "〜最中に",
    "title": "Đang đúng lúc cao trào",
    "level": "N3",
    "position": 232,
    "meaning": "【Dạng 1】Chụp lại khoảnh khắc một sự việc đang vào guồng cao trào nhất thì bị tình huống bất ngờ cắt ngang (Đang giữa lúc...)",
    "formation": "Động từ thể Vている / Danh từ + の + 最中だ / 最中に",
    "explanation": "Dùng khi bạn muốn nhấn mạnh độ trớ trêu hay đúng lúc: không phải lúc rảnh rỗi mà ngay giữa lúc đang họp căng thẳng, đang nấu dở nồi canh hay đang biểu diễn trên sân khấu thì sự cố bất ngờ ập tới làm gián đoạn.",
    "notes": "Chú thích phân biệt: Thường mang sắc thái phiền toái hoặc bất ngờ vì bị gián đoạn. Vế sau là hành động bất ngờ xen vào.",
    "mistake": "Không dùng cho những hành động kéo dài mang tính trạng thái tĩnh (sai: 日本に住んでいる最中に; đúng: 日本に住んでいる間に).",
    "related": [
      "bridge-n3-06",
      "jlpt-n3-uchini"
    ],
    "examples": [
      {
        "ja": "大切なオンライン面談を受けている最中に、自宅の回線が切れてしまいました。",
        "kana": "たいせつなおんらいんめんだんをうけているさいちゅうに、じたくのかいせんがきれてしまいました。",
        "vi": "Đang giữa buổi phỏng vấn trực tuyến quan trọng thì mạng internet ở nhà bị rớt mất tiêu.",
        "readings": {
          "大切": "たいせつ",
          "面談": "めんだん",
          "受けて": "うけて",
          "最中": "さいちゅう",
          "自宅": "じたく",
          "回線": "かいせん",
          "切れて": "きれて"
        }
      },
      {
        "ja": "オーケストラの演奏の最中に、客席の奥で赤ちゃんの泣き声が響きました。",
        "kana": "おーけすとらのえんそうのさいちゅうに、きゃくせきのおくであかちゃんのなきごえがひびきました。",
        "vi": "Đang giữa lúc dàn nhạc biểu diễn say sưa thì từ cuối khán phòng vang lên tiếng trẻ con khóc.",
        "readings": {
          "演奏": "えんそう",
          "最中": "さいちゅう",
          "客席": "きゃくせき",
          "奥": "おく",
          "赤ちゃん": "あかちゃん",
          "泣き声": "なきごえ",
          "響きました": "ひびきました"
        }
      },
      {
        "ja": "ちょうど引っ越し作業の真っ最中なので、部屋の中が段ボールだらけです。",
        "kana": "ちょうどひっこしさぎょうのまっさいちゅうなので、へやのなかがだんぼーるだらけです。",
        "vi": "Hiện tại đúng giữa lúc cao điểm dọn chuyển nhà nên trong phòng ngổn ngang toàn thùng các-tông.",
        "readings": {
          "引っ越し作業": "ひっこしさぎょう",
          "真っ最中": "まっさいちゅう",
          "部屋": "へや",
          "中": "なか",
          "段": "だん"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-saichuuni-1",
        "type": "choice",
        "prompt": "会議の ___ に地震が起きました。",
        "options": [
          "最中",
          "うち",
          "間",
          "ところ"
        ],
        "answer": "最中",
        "explanation": "Đúng lúc cuộc họp đang diễn ra: 会議の最中に."
      },
      {
        "id": "jlpt-n3-saichuuni-2",
        "type": "fill",
        "prompt": "Chia động từ「シャワーを浴びます」với 最中に: シャワーを浴びて ___ 最中に電話が鳴った。",
        "answer": "いる",
        "explanation": "Vている + 最中に."
      },
      {
        "id": "jlpt-n3-saichuuni-3",
        "type": "order",
        "prompt": "Sắp xếp: Đúng lúc đang suy nghĩ thì bị bạn cất tiếng gọi.",
        "options": [
          "声をかけられた",
          "考えている最中に"
        ],
        "answer": "考えている最中に声をかけられた",
        "explanation": "Trật tự: 考えている最中に + 声をかけられた."
      },
      {
        "id": "jlpt-n3-saichuuni-4",
        "type": "choice",
        "prompt": "Kết hợp danh từ「スピーチ」với 最中に như thế nào?",
        "options": [
          "スピーチの最中に",
          "スピーチ最中に",
          "スピーチな最中に",
          "スピーチで最中に"
        ],
        "answer": "スピーチの最中に",
        "explanation": "Danh từ + の最中に."
      },
      {
        "id": "jlpt-n3-saichuuni-5",
        "type": "fill",
        "prompt": "Điền từ: 試合の ___ に雨が降ってきた (đang đúng lúc trận đấu diễn ra)。",
        "answer": "最中",
        "explanation": "Mẫu câu: 〜最中に."
      },
      {
        "id": "jlpt-n3-saichuuni-6",
        "type": "order",
        "prompt": "Sắp xếp: Đúng lúc đang phát biểu thì chuông báo cháy reo.",
        "options": [
          "ベルが鳴った",
          "発表している最中に"
        ],
        "answer": "発表している最中にベルが鳴った",
        "explanation": "Trật tự: 発表している最中に + ベルが鳴った."
      },
      {
        "id": "jlpt-n3-saichuuni-7",
        "type": "choice",
        "prompt": "Vế sau của「〜最中に」thường là sự việc có tính chất gì?",
        "options": [
          "Sự việc bất ngờ, thường gây phiền toái hoặc làm gián đoạn",
          "Hành động kéo dài đều đặn",
          "Kế hoạch đã định sẵn từ trước",
          "Lời chúc mừng"
        ],
        "answer": "Sự việc bất ngờ, thường gây phiền toái hoặc làm gián đoạn",
        "explanation": "Biến cố bất ngờ xen vào làm gián đoạn hành động."
      },
      {
        "id": "jlpt-n3-saichuuni-8",
        "type": "fill",
        "prompt": "Chia động từ「話します」: 熱心に ___ いる最中だ (đang say sưa nói chuyện)。",
        "answer": "話して",
        "explanation": "話している + 最中だ."
      },
      {
        "id": "jlpt-n3-saichuuni-9",
        "type": "choice",
        "prompt": "「お取り込み中のところ恐れ入ります」chứa ý nghĩa tương tự như từ nào?",
        "options": [
          "最中 (Đúng lúc đang bận rộn)",
          "後 (Sau khi)",
          "前 (Trước khi)",
          "初め (Mới bắt đầu)"
        ],
        "answer": "最中 (Đúng lúc đang bận rộn)",
        "explanation": "Đúng lúc đang có việc bận rộn."
      },
      {
        "id": "jlpt-n3-saichuuni-10",
        "type": "order",
        "prompt": "Sắp xếp: Đúng lúc đang nấu cơm thì bị cúp điện.",
        "options": [
          "停電になった",
          "料理を作っている最中に"
        ],
        "answer": "料理を作っている最中に停電になった",
        "explanation": "Trật tự: 料理を作っている最中に + 停電になった."
      }
    ]
  },
  {
    "id": "jlpt-n3-uchini",
    "pattern": "〜うちに",
    "title": "Tranh thủ lúc còn / Trong lúc đang",
    "level": "N3",
    "position": 233,
    "meaning": "【Dạng 1】Giục nhau tranh thủ làm ngay lúc điều kiện thuận lợi chưa trôi mất hay trước khi rủi ro ập tới\n【Dạng 2】Kể lại một biến chuyển tự nhiên diễn ra âm thầm trong lúc mình đang làm việc khác",
    "formation": "【Dạng 1】V thể từ điển / V thể ない / Tính từ / Danh từ + の + うちに\n【Dạng 2】Vている / V thể từ điển + うちに",
    "explanation": "Dùng khi có cảm giác cơ hội hay thời tiết tốt sẽ không giữ lâu được — như giục bạn ăn kẻo nguội, cất đồ kẻo mưa — hoặc khi hồi tưởng lại một thay đổi cứ thấm dần trong quá trình bạn làm đều đặn một việc gì đó.",
    "notes": "Chú thích phân biệt: So với 間に (chỉ đơn thuần nói mốc thời gian khách quan), うちに ở Dạng 1 mang ý thức khẩn trương nếu không làm ngay thì điều kiện sẽ biến mất, sau này muốn làm cũng không kịp.",
    "mistake": "Trước うちに nếu dùng Vない mang nghĩa trước khi điều kiện xấu xảy ra (ví dụ: 忘れないうちに: tranh thủ lúc chưa quên).",
    "related": [
      "bridge-n3-05",
      "jlpt-n3-saichuuni"
    ],
    "examples": [
      {
        "ja": "記憶が新しいうちに、今日の打ち合わせの要点をメモに残しておきます。",
        "kana": "きおくがあたらしいうちに、きょうのうちあわせのようてんをめもにのこしておきます。",
        "vi": "Tranh thủ lúc trí nhớ còn mới, tôi ghi lại ngay các ý chính buổi trao đổi hôm nay vào sổ tay.",
        "readings": {
          "記憶": "きおく",
          "新しい": "あたらしい",
          "今日": "きょう",
          "打ち合わせ": "うちあわせ",
          "要点": "ようてん",
          "残して": "のこして"
        }
      },
      {
        "ja": "雨が降り出さないうちに、洗濯物を室内に取り込んでおきましょう。",
        "kana": "あめがふりださないうちに、せんたくものをしつないにとりこんでおきましょう。",
        "vi": "Tranh thủ lúc trời chưa kịp đổ mưa, mình thu quần áo đem vào trong nhà đi nhé.",
        "readings": {
          "雨": "あめ",
          "降り出さない": "ふりださない",
          "洗濯物": "せんたくもの",
          "室内": "しつない",
          "取り込んで": "とりこんで"
        }
      },
      {
        "ja": "毎日日記を書き続けているうちに、自然と漢字を思い出すのが速くなりました。",
        "kana": "まいにちにっきをかきつづけているうちに、しぜんとかんじをおもいだすのがはやくなりました。",
        "vi": "Trong lúc kiên trì viết nhật ký mỗi ngày, tự nhiên tôi nhớ mặt chữ Kanji nhanh hơn hẳn lúc nào không hay.",
        "readings": {
          "毎日": "まいにち",
          "日記": "にっき",
          "書き続けて": "かきつづけて",
          "自然": "しぜん",
          "漢字": "かんじ",
          "思い出す": "おもいだす",
          "速く": "はやく"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-uchini-1",
        "type": "choice",
        "prompt": "冷めない ___ スープを飲んでください。",
        "options": [
          "うちに",
          "あいだに",
          "までに",
          "まえに"
        ],
        "answer": "うちに",
        "explanation": "Tranh thủ lúc chưa nguội: 冷めないうちに."
      },
      {
        "id": "jlpt-n3-uchini-2",
        "type": "fill",
        "prompt": "Điền trợ từ nối với tính từ な: 元気 ___ うちにいろいろな国へ旅行したい。",
        "answer": "な",
        "explanation": "Tính từ đuôi な + なうちに: 元気なうちに."
      },
      {
        "id": "jlpt-n3-uchini-3",
        "type": "order",
        "prompt": "Sắp xếp: Tranh thủ lúc trời chưa mưa hãy về nhà thôi.",
        "options": [
          "家に帰りましょう",
          "雨が降らないうちに"
        ],
        "answer": "雨が降らないうちに家に帰りましょう",
        "explanation": "Trật tự: 雨が降らないうちに + 家に帰りましょう."
      },
      {
        "id": "jlpt-n3-uchini-4",
        "type": "choice",
        "prompt": "Ý nghĩa của「若いうちに勉強しておきなさい」là gì?",
        "options": [
          "Tranh thủ lúc còn trẻ thì hãy nỗ lực học tập đi",
          "Khi già rồi mới học",
          "Học hành khiến người ta trẻ lại",
          "Người trẻ không cần học"
        ],
        "answer": "Tranh thủ lúc còn trẻ thì hãy nỗ lực học tập đi",
        "explanation": "若いうちに: Khi còn trẻ."
      },
      {
        "id": "jlpt-n3-uchini-5",
        "type": "fill",
        "prompt": "Chia động từ「忘れます」: 記憶が新しい ___ メモを取る (khi chưa quên: 忘れ___)。",
        "answer": "ないうちに",
        "explanation": "忘れないうちに: Tranh thủ lúc chưa quên."
      },
      {
        "id": "jlpt-n3-uchini-6",
        "type": "order",
        "prompt": "Sắp xếp: Trong lúc luyện tập hàng ngày, tôi đã bơi giỏi lúc nào không hay.",
        "options": [
          "上手に泳げるようになった",
          "毎日練習しているうちに"
        ],
        "answer": "毎日練習しているうちに上手に泳げるようになった",
        "explanation": "Trật tự: 毎日練習しているうちに + 上手に泳げるようになった."
      },
      {
        "id": "jlpt-n3-uchini-7",
        "type": "choice",
        "prompt": "Điền trợ từ kết hợp danh từ: 日本にいる ___ 富士山に登りたい。",
        "options": [
          "うちに",
          "までに",
          "からに",
          "とともに"
        ],
        "answer": "うちに",
        "explanation": "Tranh thủ lúc còn ở Nhật: 日本にいるうちに."
      },
      {
        "id": "jlpt-n3-uchini-8",
        "type": "fill",
        "prompt": "Điền dạng nối danh từ: 独身 ___ うちにたくさん遊んでおこう。",
        "answer": "の",
        "explanation": "Danh từ + のうちに: 独身のうちに."
      },
      {
        "id": "jlpt-n3-uchini-9",
        "type": "choice",
        "prompt": "Khác biệt giữa「明るいうちに」và「明るい間に」là:",
        "options": [
          "明るいうちに có sắc thái giục giã khẩn trương kẻo trời tối mất; 明るい間に chỉ là khoảng thời gian thuần túy",
          "Hai câu y hệt nhau",
          "明るい間に là cấm làm",
          "明るいうちに chỉ dùng cho ban đêm"
        ],
        "answer": "明るいうちに có sắc thái giục giã khẩn trương kẻo trời tối mất; 明るい間に chỉ là khoảng thời gian thuần túy",
        "explanation": "うちに nhấn mạnh tính cấp bách tranh thủ."
      },
      {
        "id": "jlpt-n3-uchini-10",
        "type": "order",
        "prompt": "Sắp xếp: Tranh thủ lúc hoa còn chưa tàn, chúng ta đi ngắm hoa nhé.",
        "options": [
          "お花見に行きましょう",
          "桜が散らないうちに"
        ],
        "answer": "桜が散らないうちにお花見に行きましょう",
        "explanation": "Trật tự: 桜が散らないうちに + お花見に行きましょう."
      }
    ]
  },
  {
    "id": "jlpt-n3-tsuujite",
    "pattern": "〜を通じて・〜を通して",
    "title": "Thông qua / Suốt khoảng thời gian",
    "level": "N3",
    "position": 234,
    "meaning": "【Dạng 1】Kể về cầu nối trung gian (một người, một trải nghiệm hay mạng lưới) giúp mình đạt được kết quả (Thông qua...)\n【Dạng 2】Mô tả tính chất ổn định kéo dài không đổi xuyên suốt cả một chu kỳ thời gian (Suốt cả...)",
    "formation": "Danh từ + を通じて (つうじて) / を通して (とおして)\nDanh từ + を通じた / を通した + Danh từ",
    "explanation": "Dùng khi bạn muốn tri ân một cầu nối đã đưa mình đến cơ hội mới — như quen bạn mới thông qua câu lạc bộ thể thao, hiểu văn hóa qua món ăn — hoặc giới thiệu đặc điểm giữ nguyên suốt bốn mùa quanh năm.",
    "notes": "Chú thích phân biệt: Hai từ hầu như có thể thay thế cho nhau. Khi bổ nghĩa cho danh từ phía sau, dùng dạng 〜を通じた N hoặc 〜を通した N.",
    "mistake": "Không dùng を通して cho những công cụ trực tiếp cầm tay như dùng dao cắt (sai: ナイフを通して; đúng: ナイフで).",
    "related": [
      "bridge-n3-24",
      "bridge-n2-36"
    ],
    "examples": [
      {
        "ja": "地域の料理教室に通ったことを通して、世代を超えた仲間ができました。",
        "kana": "ちいきのりょうりきょうしつにかよったことをとおして、せだいをこえたなかまができました。",
        "vi": "Thông qua việc tham gia lớp nấu ăn ở khu phố, tôi đã kết thân được với nhiều bạn bè ở đủ mọi lứa tuổi.",
        "readings": {
          "地域": "ちいき",
          "料理教室": "りょうりきょうしつ",
          "通った": "かよった",
          "通して": "とおして",
          "世代": "せだい",
          "超えた": "こえた",
          "仲間": "なかま"
        }
      },
      {
        "ja": "この温室植物園は、一年を通じて色とりどりの熱帯の花が楽しめます。",
        "kana": "このおんしつしょくぶつえんは、いちねんをつうじていろとりどりのねったいのはながたのしめます。",
        "vi": "Vườn thực vật nhà kính này mở cửa quanh năm suốt tháng cho khách ngắm đủ loại hoa nhiệt đới rực rỡ.",
        "readings": {
          "温室植物園": "おんしつしょくぶつえん",
          "一年": "いちねん",
          "通じて": "つうじて",
          "色": "いろ",
          "熱帯": "ねったい",
          "花": "はな",
          "楽しめます": "たのしめます"
        }
      },
      {
        "ja": "オンライン署名を通じた市民の声が、ついに市議会を動かしました。",
        "kana": "おんらいんしょめいをつうじたしみんのこえが、ついにしぎかいをうごかしました。",
        "vi": "Tiếng nói của người dân thông qua chiến dịch ký tên trực tuyến cuối cùng đã tác động được tới hội đồng thành phố.",
        "readings": {
          "署名": "しょめい",
          "通じた": "つうじた",
          "市民": "しみん",
          "声": "こえ",
          "市議会": "しぎかい",
          "動かしました": "うごかしました"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-tsuujite-1",
        "type": "choice",
        "prompt": "インターネットを ___ 世界中の情報が手に入る。",
        "options": [
          "通じて",
          "めぐって",
          "対して",
          "沿って"
        ],
        "answer": "通じて",
        "explanation": "Thông qua mạng Internet: インターネットを通じて."
      },
      {
        "id": "jlpt-n3-tsuujite-2",
        "type": "fill",
        "prompt": "Điền từ chỉ sự xuyên suốt thời gian: この島は四季を ___ 花が咲いている。",
        "answer": "通して",
        "explanation": "Suốt bốn mùa: 四季を通して."
      },
      {
        "id": "jlpt-n3-tsuujite-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi biết được tin tức đó thông qua truyền hình.",
        "options": [
          "ニュースを知りました",
          "テレビの報道を通じて"
        ],
        "answer": "テレビの報道を通じてニュースを知りました",
        "explanation": "Trật tự: テレビの報道を通じて + ニュースを知りました."
      },
      {
        "id": "jlpt-n3-tsuujite-4",
        "type": "choice",
        "prompt": "Dạng bổ nghĩa cho danh từ của「〜を通して」là:",
        "options": [
          "〜を通した N",
          "〜を通したの N",
          "〜を通しに N",
          "〜を通しての N"
        ],
        "answer": "〜を通した N",
        "explanation": "Bổ nghĩa danh từ: 〜を通した N (hoặc 〜を通しての N)."
      },
      {
        "id": "jlpt-n3-tsuujite-5",
        "type": "fill",
        "prompt": "Hoàn thiện câu: スポーツを ___ 健康な体を作る (thông qua thể thao)。",
        "answer": "通じて",
        "explanation": "スポーツを通じて."
      },
      {
        "id": "jlpt-n3-tsuujite-6",
        "type": "order",
        "prompt": "Sắp xếp: Anh ấy đã làm việc cống hiến suốt cả cuộc đời mình.",
        "options": [
          "研究を続けました",
          "生涯を通じて"
        ],
        "answer": "生涯を通じて研究を続けました",
        "explanation": "Trật tự: 生涯を通じて + 研究を続けました."
      },
      {
        "id": "jlpt-n3-tsuujite-7",
        "type": "choice",
        "prompt": "Câu nào dùng SAI ngữ pháp với「〜を通じて」?",
        "options": [
          "ハサミを通じて紙を切る",
          "ボランティア活動を通じて多くのことを学んだ",
          "知人を通じて仕事を探す",
          "一年を通じて観光客が訪れる"
        ],
        "answer": "ハサミを通じて紙を切る",
        "explanation": "Dụng cụ cầm tay trực tiếp như kéo cắt giấy dùng trợ từ で (ハサミで), không dùng を通じて."
      },
      {
        "id": "jlpt-n3-tsuujite-8",
        "type": "fill",
        "prompt": "Điền trợ từ: 読書 ___ 豊かな教養を身につける。",
        "answer": "を通して",
        "explanation": "読書を通して: Thông qua việc đọc sách."
      },
      {
        "id": "jlpt-n3-tsuujite-9",
        "type": "choice",
        "prompt": "「一年を通じて」nghĩa là gì?",
        "options": [
          "Xuyên suốt từ đầu năm đến cuối năm",
          "Chỉ một tháng trong năm",
          "Vào mùa hè",
          "Không bao giờ trong năm"
        ],
        "answer": "Xuyên suốt từ đầu năm đến cuối năm",
        "explanation": "Suốt cả năm trời."
      },
      {
        "id": "jlpt-n3-tsuujite-10",
        "type": "order",
        "prompt": "Sắp xếp: Thông qua kỳ thực tập, tôi đã học hỏi được nhiều kinh nghiệm quý báu.",
        "options": [
          "貴重な体験ができました",
          "インターンシップを通じて"
        ],
        "answer": "インターンシップを通じて貴重な体験ができました",
        "explanation": "Trật tự: インターンシップを通じて + 貴重な体験ができました."
      }
    ]
  },
  {
    "id": "jlpt-n3-nichigainai",
    "pattern": "〜に違いない",
    "title": "Chắc chắn là",
    "level": "N3",
    "position": 235,
    "meaning": "【Dạng 1】Chốt suy đoán chắc nịch theo trực giác hay dấu hiệu rõ mành mành trước mắt (Chắc chắn không sai được)",
    "formation": "Thể thông thường (Tính từ na / Danh từ bỏ だ) + に違いない / に違いありません",
    "explanation": "Dùng khi bạn tự tin tới gần như tuyệt đối vào phán đoán của bản thân — dù chưa tận mắt kiểm chứng nhưng nhìn vào manh mối vừa thấy, bạn buột miệng khẳng định ngay: kiểu gì cũng đúng là như thế!",
    "notes": "Chú thích phân biệt: So với 〜はずだ (dựa trên lý lẽ khách quan, lịch trình tất yếu), 〜に違いない mang sắc thái phán đoán chủ quan, quyết đoán và cảm tính mạnh mẽ hơn.",
    "mistake": "Không thêm だ sau danh từ và tính từ đuôi な (sai: 犯人だに違いない; đúng: 犯人に違いない).",
    "related": [
      "bridge-n3-09",
      "bridge-n2-43"
    ],
    "examples": [
      {
        "ja": "商店街の角に行列ができているから、あの新しいパン屋は相当美味しいに違いない。",
        "kana": "しょうてんがいのかどにぎょうれつができているから、あのあたらしいぱんやはそうとうおいしいにちがいない。",
        "vi": "Đầu góc phố mua sắm xếp hàng dài dằng dặc thế kia thì tiệm bánh mới mở đó chắc chắn ngon lắm đây.",
        "readings": {
          "商店街": "しょうてんがい",
          "角": "かど",
          "行列": "ぎょうれつ",
          "新しい": "あたらしい",
          "屋": "や",
          "相当": "そうとう",
          "美味しい": "おいしい",
          "違い": "ちがい"
        }
      },
      {
        "ja": "いつも明るい鈴木さんがあんなに黙り込んでいるなんて、何か悩んでいるに違いありません。",
        "kana": "いつもあかるいすずきさんがあんなにだまりこんでいるなんて、なにかなやんでいるにちがいありません。",
        "vi": "Anh Suzuki bình thường hay cười nói mà hôm nay im re thế kia thì chắc hẳn đang phiền muộn chuyện gì rồi.",
        "readings": {
          "明るい": "あかるい",
          "鈴木": "すずき",
          "黙り込んで": "だまりこんで",
          "何": "なに",
          "悩んで": "なやんで",
          "違い": "ちがい"
        }
      },
      {
        "ja": "パスワードを三回連続で弾かれたのは、大文字のキーが押されたままになっているに違いない。",
        "kana": "ぱすわーどをさんかいれんぞくではじかれたのは、おおもじのきーがおされたままになっているにちがいない。",
        "vi": "Bị báo sai mật khẩu ba lần liền thế này thì chắc chắn là đang bật nhầm phím viết hoa rồi.",
        "readings": {
          "三回連続": "さんかいれんぞく",
          "弾かれた": "はじかれた",
          "大文字": "おおもじ",
          "押された": "おされた",
          "違い": "ちがい"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-nichigainai-1",
        "type": "choice",
        "prompt": "あれだけ勉強したのだから、合格する ___。",
        "options": [
          "に違いない",
          "に決まった",
          "はずがない",
          "わけがない"
        ],
        "answer": "に違いない",
        "explanation": "Khẳng định chắc chắn: 合格するに違いない."
      },
      {
        "id": "jlpt-n3-nichigainai-2",
        "type": "fill",
        "prompt": "Điền từ chắc chắn: 鍵がない。どこかに落としたに ___ ない。",
        "answer": "違い",
        "explanation": "〜に違いない: Chắc chắn là đã làm rơi."
      },
      {
        "id": "jlpt-n3-nichigainai-3",
        "type": "order",
        "prompt": "Sắp xếp: Chắc chắn anh ấy đang rất buồn bã.",
        "options": [
          "悲しんでいるに違いありません",
          "彼は今頃"
        ],
        "answer": "彼は今頃悲しんでいるに違いありません",
        "explanation": "Trật tự: 彼は今頃 + 悲しんでいるに違いありません."
      },
      {
        "id": "jlpt-n3-nichigainai-4",
        "type": "choice",
        "prompt": "Cách kết hợp của danh từ「本物」(đồ thật) với「に違いない」:",
        "options": [
          "本物に違いない",
          "本物だに違いない",
          "本物の違いない",
          "本物でに違いない"
        ],
        "answer": "本物に違いない",
        "explanation": "Danh từ bỏ だ đi trực tiếp: 本物に違いない."
      },
      {
        "id": "jlpt-n3-nichigainai-5",
        "type": "fill",
        "prompt": "Điền đuôi lịch sự: これが一番いい方法に違い ___。",
        "answer": "ありません",
        "explanation": "Dạng lịch sự: に違いありません."
      },
      {
        "id": "jlpt-n3-nichigainai-6",
        "type": "order",
        "prompt": "Sắp xếp: Món ăn này trông ngon thế kia thì chắc chắn là đắt tiền rồi.",
        "options": [
          "高いに違いない",
          "この料理は"
        ],
        "answer": "この料理は高いに違いない",
        "explanation": "Trật tự: この料理は + 高いに違いない."
      },
      {
        "id": "jlpt-n3-nichigainai-7",
        "type": "choice",
        "prompt": "Mức độ chắc chắn của「〜に違いない」so với「〜かもしれない」:",
        "options": [
          "Cao hơn rất nhiều (gần như chắc chắn 100% so với 50%)",
          "Thấp hơn",
          "Bằng nhau",
          "Đều là phủ định"
        ],
        "answer": "Cao hơn rất nhiều (gần như chắc chắn 100% so với 50%)",
        "explanation": "に違いない khẳng định chắc nịch không còn nghi ngờ."
      },
      {
        "id": "jlpt-n3-nichigainai-8",
        "type": "fill",
        "prompt": "Chia tính từ な「便利」: 新幹線はとても ___ に違いない。",
        "answer": "便利",
        "explanation": "Tính từ na bỏ な/だ: 便利に違いない."
      },
      {
        "id": "jlpt-n3-nichigainai-9",
        "type": "choice",
        "prompt": "「誰も知らないに違いない」nghĩa là gì?",
        "options": [
          "Chắc chắn không có một ai biết chuyện này",
          "Có lẽ có người biết",
          "Ai cũng biết hết",
          "Tôi không biết"
        ],
        "answer": "Chắc chắn không có một ai biết chuyện này",
        "explanation": "Chắc chắn không ai biết."
      },
      {
        "id": "jlpt-n3-nichigainai-10",
        "type": "order",
        "prompt": "Sắp xếp: Tin đồn đó chắc chắn là sai sự thật.",
        "options": [
          "嘘に違いない",
          "その噂は"
        ],
        "answer": "その噂は嘘に違いない",
        "explanation": "Trật tự: その噂は + 嘘に違いない."
      }
    ]
  },
  {
    "id": "jlpt-n3-hanmen",
    "pattern": "〜反面",
    "title": "Một mặt... nhưng mặt khác",
    "level": "N3",
    "position": 236,
    "meaning": "【Dạng 1】Phân tích công bằng hai khía cạnh đối lập cùng tồn tại ngay trong một sự vật hay quyết định (Được cái này thì mất cái kia)",
    "formation": "Thể thông thường (Tính từ na + な / である, Danh từ + である) + 反面",
    "explanation": "Giúp bài nhận xét hay phân tích của bạn nghe khách quan, chín chắn hơn hẳn: thay vì chỉ khen một chiều hoặc chê bai sạch trơn, bạn đặt ưu điểm và mặt hạn chế của cùng một đối tượng ngay cạnh nhau để cân nhắc.",
    "notes": "Chú thích phân biệt: Đối tượng được miêu tả ở hai vế phải là CÙNG MỘT SỰ VẬT/NGƯỜI (mặt tốt đi cùng mặt xấu).",
    "mistake": "Không dùng cho 2 người khác nhau ở 2 vế (trường hợp so sánh 2 người dùng 一方で).",
    "related": [
      "bridge-n3-18",
      "bridge-n2-25"
    ],
    "examples": [
      {
        "ja": "オンライン授業は通学時間が省ける反面、自分で集中力を保つ難しさがあります。",
        "kana": "おんらいんじゅぎょうはつうがくじかんがはぶけるはんめん、じぶんでしゅうちゅうりょくをたもつむずかしさがあります。",
        "vi": "Học trực tuyến đỡ hẳn thời gian đi lại thật, nhưng mặt khác lại đòi hỏi khả năng tự giữ tập trung rất cao.",
        "readings": {
          "授業": "じゅぎょう",
          "通学時間": "つうがくじかん",
          "省ける": "はぶける",
          "反面": "はんめん",
          "自分": "じぶん",
          "集中力": "しゅうちゅうりょく",
          "保つ": "たもつ",
          "難しさ": "むずかしさ"
        }
      },
      {
        "ja": "古い木造住宅は趣があって落ち着く反面、冬の断熱対策に手間がかかります。",
        "kana": "ふるいもくぞうじゅうたくはおもむきがあっておちつくはんめん、ふゆのだんねつたいさくにてまがかかります。",
        "vi": "Nhà gỗ cổ mang nét hoài niệm ấm cúng thật đấy, nhưng bù lại khâu giữ ấm vào mùa đông khá tốn công.",
        "readings": {
          "古い": "ふるい",
          "木造住宅": "もくぞうじゅうたく",
          "趣": "おもむき",
          "落ち着く": "おちつく",
          "反面": "はんめん",
          "冬": "ふゆ",
          "断熱対策": "だんねつたいさく",
          "手間": "てま"
        }
      },
      {
        "ja": "新しい配送システムは処理速度が格段に上がった反面、初期設定が複雑になりました。",
        "kana": "あたらしいはいそうしすてむはしょりそくどがかくだんにあがったはんめん、しょきせっていがふくざつになりました。",
        "vi": "Hệ thống giao vận mới tăng tốc độ xử lý vượt bậc, nhưng mặt trái là khâu cài đặt ban đầu lại rắc rối hơn.",
        "readings": {
          "新しい": "あたらしい",
          "配送": "はいそう",
          "処理速度": "しょりそくど",
          "格段": "かくだん",
          "上がった": "あがった",
          "反面": "はんめん",
          "初期設定": "しょきせってい",
          "複雑": "ふくざつ"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-hanmen-1",
        "type": "choice",
        "prompt": "一人暮らしは自由な ___ 、寂しいこともある。",
        "options": [
          "反面",
          "ため",
          "おかげ",
          "せい"
        ],
        "answer": "反面",
        "explanation": "Tự do nhưng mặt khác cô đơn: 自由な反面."
      },
      {
        "id": "jlpt-n3-hanmen-2",
        "type": "fill",
        "prompt": "Điền từ chỉ tính 2 mặt: 給料が高い ___ 、残業が多くて大変だ。",
        "answer": "反面",
        "explanation": "〜反面: Mặt khác."
      },
      {
        "id": "jlpt-n3-hanmen-3",
        "type": "order",
        "prompt": "Sắp xếp: Công việc này trách nhiệm nặng nề nhưng đổi lại rất có ý nghĩa.",
        "options": [
          "やりがいもある",
          "責任が重い反面、"
        ],
        "answer": "責任が重い反面、やりがいもある",
        "explanation": "Trật tự: 責任が重い反面、+ やりがいもある."
      },
      {
        "id": "jlpt-n3-hanmen-4",
        "type": "choice",
        "prompt": "Tính từ な「便利」khi kết hợp với「反面」chia như thế nào?",
        "options": [
          "便利な反面",
          "便利反面",
          "便利の反面",
          "便利に反面"
        ],
        "answer": "便利な反面",
        "explanation": "Tính từ na + な反面: 便利な反面."
      },
      {
        "id": "jlpt-n3-hanmen-5",
        "type": "fill",
        "prompt": "Chia động từ「使います」: この車は便利な ___ 、維持費がかかる。",
        "answer": "反面",
        "explanation": "Mẫu câu: 〜反面."
      },
      {
        "id": "jlpt-n3-hanmen-6",
        "type": "order",
        "prompt": "Sắp xếp: Anh ấy nghiêm khắc nhưng mặt khác lại rất chu đáo.",
        "options": [
          "とても優しいところもある",
          "厳しい反面、",
          "彼は"
        ],
        "answer": "彼は厳しい反面、とても優しいところもある",
        "explanation": "Trật tự: 彼は + 厳しい反面、+ とても優しいところもある."
      },
      {
        "id": "jlpt-n3-hanmen-7",
        "type": "choice",
        "prompt": "Đặc trưng cơ bản của mẫu câu「〜反面」là:",
        "options": [
          "Nêu 2 mặt đối lập của cùng 1 đối tượng",
          "Chỉ nói về mặt tích cực",
          "Chỉ nói về mặt tiêu cực",
          "So sánh 2 đất nước với nhau"
        ],
        "answer": "Nêu 2 mặt đối lập của cùng 1 đối tượng",
        "explanation": "Nêu tính chất 2 mặt của cùng 1 sự vật."
      },
      {
        "id": "jlpt-n3-hanmen-8",
        "type": "fill",
        "prompt": "Điền dạng kết hợp danh từ: 彼は学者である ___ 、優れた実業家でもある。",
        "answer": "反面",
        "explanation": "Danh từ + である反面."
      },
      {
        "id": "jlpt-n3-hanmen-9",
        "type": "choice",
        "prompt": "「パソコンは便利な反面、目が疲れやすい」nghĩa là:",
        "options": [
          "Máy tính một mặt rất tiện lợi nhưng mặt khác lại dễ gây mỏi mắt",
          "Máy tính không tiện",
          "Máy tính làm mắt sáng hơn",
          "Không nên dùng máy tính"
        ],
        "answer": "Máy tính một mặt rất tiện lợi nhưng mặt khác lại dễ gây mỏi mắt",
        "explanation": "Hai mặt tiện lợi và mỏi mắt."
      },
      {
        "id": "jlpt-n3-hanmen-10",
        "type": "order",
        "prompt": "Sắp xếp: Du lịch một mình tự do nhưng mặt khác cũng có lúc bất an.",
        "options": [
          "不安なこともある",
          "一人旅は気楽な反面、"
        ],
        "answer": "一人旅は気楽な反面、不安なこともある",
        "explanation": "Trật tự: 一人旅は気楽な反面、+ 不安なこともある."
      }
    ]
  },
  {
    "id": "jlpt-n3-totomoni",
    "pattern": "〜とともに",
    "title": "Cùng với / Đồng thời kéo theo",
    "level": "N3",
    "position": 237,
    "meaning": "【Dạng 1】Trang trọng nhắc tới người hay tập thể đồng hành cùng mình trong một dịp lớn (Cùng với...)\n【Dạng 2】Mô tả hai sự biến đổi lớn diễn ra song hành cùng nhịp độ (Cùng với việc A thì B cũng...)\n【Dạng 3】Gộp hai vai trò hay cảm xúc xuất hiện cùng một lúc (Vừa là A đồng thời cũng là B)",
    "formation": "【Dạng 1】Danh từ + とともに\n【Dạng 2】Động từ thể từ điển (Vる) + とともに\n【Dạng 3】Thể thông thường + とともに",
    "explanation": "Là mẫu câu mang hơi thở trang trọng, hay dùng trong diễn văn khai mạc, báo cáo tổng kết hay bài viết nghị luận để diễn đạt sự gắn kết song hành — cùng chia sẻ niềm vui, cùng biến đổi theo thời cuộc hay vừa mang trọng trách này vừa giữ vai trò kia.",
    "notes": "Chú thích phân biệt: So với 〜と一緒に (văn nói thân mật), 〜とともに mang sắc thái trang trọng, văn viết hơn.",
    "mistake": "Tránh dùng 〜とともに cho những việc vặt khẩu ngữ suồng sã.",
    "related": [
      "bridge-n3-13",
      "jlpt-n3-nitsurete"
    ],
    "examples": [
      {
        "ja": "創立五十周年を迎えるにあたり、これまで支えてくださった地域の皆様とともに歩み続けたいと思います。",
        "kana": "そうりつごじゅっしゅうねんをむかえるにあたり、これまでささえてくださったちいきのみなさまとともにあゆみつづけたいとおもいます。",
        "vi": "Nhân dịp kỷ niệm 50 năm thành lập, chúng tôi mong muốn tiếp tục đồng hành cùng bà con địa phương đã luôn ủng hộ bấy lâu.",
        "readings": {
          "創立五十周年": "そうりつごじゅっしゅうねん",
          "迎える": "むかえる",
          "支えて": "ささえて",
          "地域": "ちいき",
          "皆様": "みなさま",
          "歩み続けたい": "あゆみつづけたい",
          "思い": "おもい"
        }
      },
      {
        "ja": "高齢化が進むとともに、買い物や通院を支援する地域サービスの需要が伸びています。",
        "kana": "こうれいかがすすむとともに、かいものやつういんをしえんするちいきさーびすのじゅようがのびています。",
        "vi": "Cùng với đà già hóa dân số, nhu cầu đối với các dịch vụ hỗ trợ đi chợ và đi khám bệnh tại địa phương ngày càng tăng.",
        "readings": {
          "高齢化": "こうれいか",
          "進む": "すすむ",
          "買い物": "かいもの",
          "通院": "つういん",
          "支援": "しえん",
          "地域": "ちいき",
          "需要": "じゅよう",
          "伸びて": "のびて"
        }
      },
      {
        "ja": "長年の努力が実り、大きな達成感を得るとともに肩の荷が下りた気がしました。",
        "kana": "ながねんのどりょくがみのり、おおきなたっせいかんをえるとともにかたのにがおりたきがしました。",
        "vi": "Nỗ lực bao năm đơm hoa kết trái, tôi vừa có được cảm giác thành tựu lớn lao đồng thời như trút được gánh nặng trên vai.",
        "readings": {
          "長年": "ながねん",
          "努力": "どりょく",
          "実り": "みのり",
          "大きな": "おおきな",
          "達成感": "たっせいかん",
          "得る": "える",
          "肩": "かた",
          "荷": "に",
          "下りた": "おりた",
          "気": "き"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-totomoni-1",
        "type": "choice",
        "prompt": "経済の発展と ___ 、環境破壊が進んだ。",
        "options": [
          "ともに",
          "つれて",
          "したがって",
          "よって"
        ],
        "answer": "ともに",
        "explanation": "Cùng với sự phát triển kinh tế: 経済の発展とともに."
      },
      {
        "id": "jlpt-n3-totomoni-2",
        "type": "fill",
        "prompt": "Điền từ đồng hành trang trọng: 恩師と ___ 記念写真を撮った。",
        "answer": "ともに",
        "explanation": "Cùng với ân sư: 恩師とともに."
      },
      {
        "id": "jlpt-n3-totomoni-3",
        "type": "order",
        "prompt": "Sắp xếp: Cùng với việc dân số già hóa, chi phí y tế đang tăng lên.",
        "options": [
          "医療費が増加している",
          "高齢化が進むとともに、"
        ],
        "answer": "高齢化が進むとともに、医療費が増加している",
        "explanation": "Trật tự: 高齢化が進むとともに、+ 医療費が増加している."
      },
      {
        "id": "jlpt-n3-totomoni-4",
        "type": "choice",
        "prompt": "Trong văn phong trang trọng, cụm từ nào tương đương với「家族と一緒に」?",
        "options": [
          "家族とともに",
          "家族につれて",
          "家族にとって",
          "家族において"
        ],
        "answer": "家族とともに",
        "explanation": "家族とともに là cách nói trang trọng của 家族と一緒に."
      },
      {
        "id": "jlpt-n3-totomoni-5",
        "type": "fill",
        "prompt": "Điền động từ thể từ điển: 年をとる ___ 体力が衰えてくる。",
        "answer": "とともに",
        "explanation": "Cùng với tuổi tác: 年をとるとともに."
      },
      {
        "id": "jlpt-n3-totomoni-6",
        "type": "order",
        "prompt": "Sắp xếp: Chiến thắng này đem lại niềm vui và đồng thời là trách nhiệm lớn.",
        "options": [
          "重い責任も感じている",
          "優勝の喜びとともに、"
        ],
        "answer": "優勝の喜びとともに、重い責任も感じている",
        "explanation": "Trật tự: 優勝の喜びとともに、+ 重い責任も感じている."
      },
      {
        "id": "jlpt-n3-totomoni-7",
        "type": "choice",
        "prompt": "Vế trước「〜とともに」ở Dạng 2 (biến đổi) thường là các từ chỉ gì?",
        "options": [
          "Sự thay đổi tiến triển (phát triển, biến đổi, già đi, tăng trưởng)",
          "Đồ vật tĩnh tại",
          "Tên màu sắc",
          "Đồ ăn uống"
        ],
        "answer": "Sự thay đổi tiến triển (phát triển, biến đổi, già đi, tăng trưởng)",
        "explanation": "Chỉ các quá trình biến đổi đồng thời."
      },
      {
        "id": "jlpt-n3-totomoni-8",
        "type": "fill",
        "prompt": "Điền từ: インターネットの普及と ___ 、生活が便利になった。",
        "answer": "ともに",
        "explanation": "インターネットの普及とともに."
      },
      {
        "id": "jlpt-n3-totomoni-9",
        "type": "choice",
        "prompt": "「夜明けとともに鳥たちが鳴き始めた」nghĩa là:",
        "options": [
          "Cùng với lúc bình minh vừa hé rạng thì bầy chim cất tiếng hót",
          "Sau khi trời sáng chim mới hót",
          "Trước khi bình minh chim đã hót",
          "Chim không hót"
        ],
        "answer": "Cùng với lúc bình minh vừa hé rạng thì bầy chim cất tiếng hót",
        "explanation": "Cùng lúc bình minh vừa ló dạng."
      },
      {
        "id": "jlpt-n3-totomoni-10",
        "type": "order",
        "prompt": "Sắp xếp: Cùng với sự hồi phục kinh tế, thị trường việc làm cũng khởi sắc.",
        "options": [
          "雇用情勢も改善してきた",
          "景気の回復とともに、"
        ],
        "answer": "景気の回復とともに、雇用情勢も改善してきた",
        "explanation": "Trật tự: 景気の回復とともに、+ 雇用情勢も改善してきた."
      }
    ]
  },
  {
    "id": "jlpt-n3-nitsurete",
    "pattern": "〜につれて・〜にしたがって",
    "title": "Càng... càng / Tuân theo",
    "level": "N3",
    "position": 238,
    "meaning": "【Dạng 1】Diễn tả sự biến đổi một chiều diễn ra tự nhiên kéo theo sự thay đổi tất yếu ở vế sau (〜につれて・〜にしたがって)\n【Dạng 2】Nêu thái độ hay hành động làm đúng theo quy định, bản vẽ hay chỉ dẫn có sẵn (〜にしたがって)",
    "formation": "【Dạng 1】Động từ thể từ điển (Vる) / Danh từ chỉ biến đổi + につれて / に従って\n【Dạng 2】Danh từ chỉ luật lệ / chỉ thị + に従って (ルールに従って)",
    "explanation": "Giúp bạn miêu tả những chuyển biến tự nhiên không cưỡng lại được khi thời gian hay hoàn cảnh thay đổi (càng lớn lên càng ít thời gian rảnh), và phân biệt rõ khi nói tới việc tuân thủ nghiêm túc nội quy hay lời chỉ đạo.",
    "notes": "Chú thích phân biệt: につれて chỉ dùng cho biến đổi một chiều tự nhiên, KHÔNG dùng nghĩa tuân theo người khác; に従って có thể dùng cả nghĩa biến đổi và nghĩa tuân thủ mệnh lệnh, luật lệ.",
    "mistake": "Không dùng 〜につれて khi vế sau là hành động cố ý hay mệnh lệnh (sai: 台風が近づくにつれて家にいなさい).",
    "related": [
      "bridge-n3-13",
      "jlpt-n3-totomoni"
    ],
    "examples": [
      {
        "ja": "日暮れが近づくにつれて海岸の風が冷たくなり、上着を羽織る人が増えてきました。",
        "kana": "ひぐれがちかづくにつれてかいがんのかぜがつめたくなり、うわぎをはおるひとがふえてきました。",
        "vi": "Trời càng ngả chiều gió biển càng se lạnh, mọi người bắt đầu khoác thêm áo vào nhiều hơn.",
        "readings": {
          "日暮れ": "ひぐれ",
          "近づく": "ちかづく",
          "海岸": "かいがん",
          "風": "かぜ",
          "冷たく": "つめたく",
          "上着": "うわぎ",
          "羽織る": "はおる",
          "人": "ひと",
          "増えて": "ふえて"
        }
      },
      {
        "ja": "都市部から郊外へ離れるに従って、家賃の相場が少しずつ下がっていきます。",
        "kana": "としぶからこうがいへはなれるにしたがって、やちんのそうばがすこしずつさがっていきます。",
        "vi": "Càng đi xa khỏi khu trung tâm ra vùng ngoại ô thì mặt bằng giá thuê nhà càng giảm dần.",
        "readings": {
          "都市部": "としぶ",
          "郊外": "こうがい",
          "離れる": "はなれる",
          "従って": "したがって",
          "家賃": "やちん",
          "相場": "そうば",
          "少し": "すこし",
          "下がって": "さがって"
        }
      },
      {
        "ja": "避難訓練では誘導員の合図に従って、慌てずに非常階段から降りてください。",
        "kana": "ひなんくんれんではゆうどういんのあいずにしたがって、あわてずにひじょうかいだんからおりてください。",
        "vi": "Trong buổi diễn tập sơ tán, mọi người nhớ làm theo hiệu lệnh của người hướng dẫn, bình tĩnh đi xuống bằng cầu thang thoát hiểm.",
        "readings": {
          "避難訓練": "ひなんくんれん",
          "誘導員": "ゆうどういん",
          "合図": "あいず",
          "従って": "したがって",
          "慌てずに": "あわてずに",
          "非常階段": "ひじょうかいだん",
          "降りて": "おりて"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-nitsurete-1",
        "type": "choice",
        "prompt": "山を高く登るに ___ 、気温が下がっていきます。",
        "options": [
          "つれて",
          "反して",
          "向かって",
          "対して"
        ],
        "answer": "つれて",
        "explanation": "Càng leo lên cao thì nhiệt độ càng hạ: 登るにつれて."
      },
      {
        "id": "jlpt-n3-nitsurete-2",
        "type": "fill",
        "prompt": "Điền từ tuân theo chỉ thị: 係員の案内に ___ お進みください。",
        "answer": "従って",
        "explanation": "Tuân theo hướng dẫn: 案内に従って."
      },
      {
        "id": "jlpt-n3-nitsurete-3",
        "type": "order",
        "prompt": "Sắp xếp: Càng trưởng thành thì bạn bè lại càng ít dần đi.",
        "options": [
          "友達が少なくなってきた",
          "大人になるにつれて、"
        ],
        "answer": "大人になるにつれて、友達が少なくなってきた",
        "explanation": "Trật tự: 大人になるにつれて、+ 友達が少なくなってきた."
      },
      {
        "id": "jlpt-n3-nitsurete-4",
        "type": "choice",
        "prompt": "Điểm khác biệt quan trọng giữa「〜にしたがって」và「〜につれて」là:",
        "options": [
          "にしたがって có thể mang nghĩa tuân theo luật lệ/chỉ thị của người khác, còn につれて thì không",
          "につれて chỉ dùng cho quá khứ",
          "Hai từ không bao giờ thay thế được",
          "にしたがって chỉ dùng trong hội thoại thân mật"
        ],
        "answer": "にしたがって có thể mang nghĩa tuân theo luật lệ/chỉ thị của người khác, còn につれて thì không",
        "explanation": "〜に従って có thêm nét nghĩa tuân thủ quy tắc."
      },
      {
        "id": "jlpt-n3-nitsurete-5",
        "type": "fill",
        "prompt": "Chia động từ「年をとります」: 年をとるに ___ 、物忘れが多くなる。",
        "answer": "つれて",
        "explanation": "年をとるにつれて: Càng có tuổi."
      },
      {
        "id": "jlpt-n3-nitsurete-6",
        "type": "order",
        "prompt": "Sắp xếp: Hãy tuân thủ đúng nội quy của ký túc xá.",
        "options": [
          "生活してください",
          "寮の規則に従って"
        ],
        "answer": "寮の規則に従って生活してください",
        "explanation": "Trật tự: 寮の規則に従って + 生活してください."
      },
      {
        "id": "jlpt-n3-nitsurete-7",
        "type": "choice",
        "prompt": "Động từ trước「〜につれて」phải là dạng nào?",
        "options": [
          "Động từ thể từ điển biểu thị sự biến đổi",
          "Động từ thể quá khứ",
          "Động từ thể ý chí",
          "Động từ thể mệnh lệnh"
        ],
        "answer": "Động từ thể từ điển biểu thị sự biến đổi",
        "explanation": "Động từ thể từ điển chỉ quá trình biến đổi."
      },
      {
        "id": "jlpt-n3-nitsurete-8",
        "type": "fill",
        "prompt": "Điền từ: 時間の経過に ___ 、悲しみも薄れていった。",
        "answer": "つれて",
        "explanation": "時間の経過につれて: Cùng với thời gian trôi qua."
      },
      {
        "id": "jlpt-n3-nitsurete-9",
        "type": "choice",
        "prompt": "「法律に従って処罰される」nghĩa là gì?",
        "options": [
          "Bị xử phạt đúng theo quy định của pháp luật",
          "Pháp luật bị thay đổi",
          "Trừng phạt pháp luật",
          "Không theo pháp luật"
        ],
        "answer": "Bị xử phạt đúng theo quy định của pháp luật",
        "explanation": "Tuân thủ đúng pháp luật."
      },
      {
        "id": "jlpt-n3-nitsurete-10",
        "type": "order",
        "prompt": "Sắp xếp: Càng về chiều muộn thì nhiệt độ càng hạ thấp.",
        "options": [
          "寒くなってきた",
          "日が暮れるにつれて、"
        ],
        "answer": "日が暮れるにつれて、寒くなってきた",
        "explanation": "Trật tự: 日が暮れるにつれて、+ 寒くなってきた."
      }
    ]
  },
  {
    "id": "jlpt-n3-sai-ni",
    "pattern": "〜際(に)・〜際の",
    "title": "Khi / Vào thời điểm trọng đại",
    "level": "N3",
    "position": 239,
    "meaning": "【Dạng 1】Đặt mốc thời gian trang trọng khi thông báo quy trình giao dịch, thủ tục hành chính hay dịp đặc biệt (Khi..., nhân dịp...)",
    "formation": "Động từ thể từ điển (Vる) / V thể た / Danh từ + の + 際(に)",
    "explanation": "Là phiên bản lịch sự và trang trọng hơn của とき — rất hay gặp trên bảng hướng dẫn ở sân bay, ngân hàng, bệnh viện hoặc trong email công việc để dặn khách cần lưu ý gì vào đúng lúc làm thủ tục.",
    "notes": "Chú thích phân biệt: Khác với とき (dùng tự do trong giao tiếp hàng ngày), 際 mang tính nghi thức và trang trọng, không dùng cho những việc vặt vãnh thông thường.",
    "mistake": "Tránh dùng 際 khi nói về các thói quen hàng ngày với bạn bè (ví dụ: 朝起きた際 là gượng gạo, nên dùng 朝起きたとき).",
    "related": [
      "bridge-n3-06",
      "mnn-23"
    ],
    "examples": [
      {
        "ja": "ご来店の際は、店舗の裏手にある専用駐車場をご利用ください。",
        "kana": "ごらいてんのさいは、てんぽのうらてにあるせんようちゅうしゃじょうをごりようください。",
        "vi": "Khi ghé cửa hàng, quý khách vui lòng sử dụng bãi đỗ xe riêng nằm ở phía sau tiệm ạ.",
        "readings": {
          "来店": "らいてん",
          "際": "さい",
          "店舗": "てんぽ",
          "裏手": "うらて",
          "専用駐車場": "せんようちゅうしゃじょう",
          "利用": "りよう"
        }
      },
      {
        "ja": "引っ越しの転出届を提出する際には、印鑑と本人確認書類が必要です。",
        "kana": "ひっこしのてんしゅつとどけをていしゅつするさいには、いんかんとほんにんかくにんしょるいがひつようです。",
        "vi": "Khi nộp giấy báo chuyển đi, bạn cần mang theo con dấu và giấy tờ tùy thân.",
        "readings": {
          "引っ越し": "ひっこし",
          "転出届": "てんしゅつとどけ",
          "提出": "ていしゅつ",
          "際": "さい",
          "印鑑": "いんかん",
          "本人確認書類": "ほんにんかくにんしょるい",
          "必要": "ひつよう"
        }
      },
      {
        "ja": "お帰りの際の忘れ物が増えていますので、座席周りをお確かめください。",
        "kana": "おかえりのさいのわすれものがふえていますので、ざせきまわりをおたしかめください。",
        "vi": "Dạo này tình trạng bỏ quên đồ lúc ra về tăng lên nhiều, quý khách vui lòng kiểm tra lại quanh chỗ ngồi.",
        "readings": {
          "帰り": "かえり",
          "際": "さい",
          "忘れ物": "わすれもの",
          "増えて": "ふえて",
          "座席": "ざせき",
          "周り": "まわり",
          "確かめ": "たしかめ"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-sai-ni-1",
        "type": "choice",
        "prompt": "帰国の ___ 、先生にお世話になったお礼を言いました。",
        "options": [
          "際",
          "うち",
          "間",
          "最中"
        ],
        "answer": "際",
        "explanation": "Vào thời điểm về nước: 帰国の際."
      },
      {
        "id": "jlpt-n3-sai-ni-2",
        "type": "fill",
        "prompt": "Điền trợ từ nối danh từ với 際: 会員登録 ___ 際はメールアドレスが必要です。",
        "answer": "の",
        "explanation": "Danh từ + の際(に)."
      },
      {
        "id": "jlpt-n3-sai-ni-3",
        "type": "order",
        "prompt": "Sắp xếp: Khi sử dụng dịch vụ, xin hãy đọc kỹ điều khoản.",
        "options": [
          "利用規約をお読みください",
          "ご利用の際は、"
        ],
        "answer": "ご利用の際は、利用規約をお読みください",
        "explanation": "Trật tự: ご利用の際は、+ 利用規約をお読みください."
      },
      {
        "id": "jlpt-n3-sai-ni-4",
        "type": "choice",
        "prompt": "So với「〜とき」,「〜際」có đặc điểm văn phong gì?",
        "options": [
          "Trang trọng, mang tính nghi thức và thường dùng trong văn bản thông báo",
          "Là tiếng lóng của giới trẻ",
          "Chỉ dùng cho trẻ em",
          "Thô lỗ hơn"
        ],
        "answer": "Trang trọng, mang tính nghi thức và thường dùng trong văn bản thông báo",
        "explanation": "Đặc trưng trang trọng, nghi thức."
      },
      {
        "id": "jlpt-n3-sai-ni-5",
        "type": "fill",
        "prompt": "Chia động từ「支払います」: お支払いの ___ はクレジットカードがご利用いただけます。",
        "answer": "際",
        "explanation": "お支払いの際は: Khi thanh toán."
      },
      {
        "id": "jlpt-n3-sai-ni-6",
        "type": "order",
        "prompt": "Sắp xếp: Khi bạn đến thăm Nhật Bản lần tới, nhất định hãy liên lạc với tôi nhé.",
        "options": [
          "ぜひ連絡してください",
          "今度来日された際には、"
        ],
        "answer": "今度来日された際には、ぜひ連絡してください",
        "explanation": "Trật tự: 今度来日された際には、+ ぜひ連絡してください."
      },
      {
        "id": "jlpt-n3-sai-ni-7",
        "type": "choice",
        "prompt": "Khi bổ nghĩa trực tiếp cho danh từ,「際」biến đổi thành dạng nào?",
        "options": [
          "〜の際の N",
          "〜の際な N",
          "〜の際に N",
          "〜の際で N"
        ],
        "answer": "〜の際の N",
        "explanation": "Bổ nghĩa danh từ: 〜の際の N (ví dụ: 非常の際の避難経路)."
      },
      {
        "id": "jlpt-n3-sai-ni-8",
        "type": "fill",
        "prompt": "Điền thể từ điển của「質問します」: ご質問が ___ 際はお気軽にお尋ねください (khi có câu hỏi: ご質問がある___)。",
        "answer": "ある際",
        "explanation": "ある際: Khi có câu hỏi."
      },
      {
        "id": "jlpt-n3-sai-ni-9",
        "type": "choice",
        "prompt": "「お降りの際は、足元にご注意ください」thường được phát ở đâu?",
        "options": [
          "Trên tàu điện hoặc xe buýt công cộng",
          "Ở bãi biển",
          "Trong phòng ngủ",
          "Ở rạp chiếu phim lúc đang chiếu"
        ],
        "answer": "Trên tàu điện hoặc xe buýt công cộng",
        "explanation": "Thông báo trên tàu xe công cộng."
      },
      {
        "id": "jlpt-n3-sai-ni-10",
        "type": "order",
        "prompt": "Sắp xếp: Khi mở nắp chai, xin hãy chú ý để nước không bắn ra ngoài.",
        "options": [
          "ご注意ください",
          "蓋を開ける際は、"
        ],
        "answer": "蓋を開ける際は、ご注意ください",
        "explanation": "Trật tự: 蓋を開ける際は、+ ご注意ください."
      }
    ]
  },
  {
    "id": "jlpt-n3-totan",
    "pattern": "〜たとたん(に)",
    "title": "Vừa mới dứt thì ngay lập tức",
    "level": "N3",
    "position": 240,
    "meaning": "【Dạng 1】Kể lại khoảnh khắc vừa dứt xong một hành động thì chuyện bất ngờ ập tới ngay tích tắc đó",
    "formation": "Động từ thể quá khứ (Vた) + とたん(に)",
    "explanation": "Dùng khi bạn muốn mô tả phản ứng dây chuyền xảy ra tức thì, nhanh như chớp và ngoài tầm kiểm soát của người làm — vừa đứng dậy thì hoa mắt, vừa bước chân ra khỏi mái hiên thì mưa như trút.",
    "notes": "Chú thích phân biệt: Vế sau KHÔNG ĐƯỢC dùng hành động ý chí, nguyện vọng, rủ rê hay mệnh lệnh (ví dụ: không dùng たとたん đi với 〜たい hay 〜てください). Vế sau luôn là sự việc xảy ra khách quan bất ngờ.",
    "mistake": "Trước とたん luôn là động từ thể quá khứ Vた (sai: 開けるとたん; đúng: 開けたとたん).",
    "related": [
      "bridge-n3-06",
      "bridge-n2-38"
    ],
    "examples": [
      {
        "ja": "暖かい部屋から寒い廊下に出たとたん、大きくくしゃみが出ました。",
        "kana": "あたたかいへやからさむいろうかにでたとたん、おおきくくしゃみがでました。",
        "vi": "Vừa bước từ phòng ấm ra hành lang lạnh một cái là tôi hắt hơi một tràng rõ to.",
        "readings": {
          "暖かい": "あたたかい",
          "部屋": "へや",
          "寒い": "さむい",
          "廊下": "ろうか",
          "出た": "でた",
          "大きく": "おおきく",
          "出ました": "でました"
        }
      },
      {
        "ja": "電車の座席に腰を下ろしたとたんに、安心したのか猛烈な眠気が襲ってきました。",
        "kana": "でんしゃのざせきにこしをおろしたとたんに、あんしんしたのかもうれつなねむけがおそってきました。",
        "vi": "Vừa đặt mông ngồi xuống ghế tàu điện, chẳng hiểu có phải do thở phào không mà cơn buồn ngủ kéo ập tới ngay lập tức.",
        "readings": {
          "電車": "でんしゃ",
          "座席": "ざせき",
          "腰": "こし",
          "下ろした": "おろした",
          "安心": "あんしん",
          "猛烈": "もうれつ",
          "眠気": "ねむけ",
          "襲って": "おそって"
        }
      },
      {
        "ja": "古い蛇口を強くひねったとたん、パッキンが外れて水が吹き出してしまいました。",
        "kana": "ふるいじゃぐちをつよくひねったとたん、ぱっきんがはずれてみずがふきだしてしまいました。",
        "vi": "Vừa vặn mạnh cái vòi nước cũ một cái thì gioăng cao su bung ra, nước phun xối xả.",
        "readings": {
          "古い": "ふるい",
          "蛇口": "じゃぐち",
          "強く": "つよく",
          "ひねった": "ひねった",
          "外れて": "はずれて",
          "水": "みず",
          "吹き出して": "ふきだして"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-totan-1",
        "type": "choice",
        "prompt": "疲れていたので、ベッドに入った ___ 眠ってしまった。",
        "options": [
          "とたん",
          "うちに",
          "最中",
          "ところ"
        ],
        "answer": "とたん",
        "explanation": "Vừa ngả lưng xuống giường là ngủ thiếp đi ngay: 入ったとたん."
      },
      {
        "id": "jlpt-n3-totan-2",
        "type": "fill",
        "prompt": "Chia động từ「立ち上がります」với とたん: 立ち上がっ ___ めまいがした (vừa đứng dậy thì hoa mắt)。",
        "answer": "たとたん",
        "explanation": "Vた + とたん: 立ち上がったとたん."
      },
      {
        "id": "jlpt-n3-totan-3",
        "type": "order",
        "prompt": "Sắp xếp: Vừa nhìn thấy mặt mẹ là đứa bé òa khóc.",
        "options": [
          "泣き出しました",
          "母親の顔を見たとたんに、"
        ],
        "answer": "母親の顔を見たとたんに、泣き出しました",
        "explanation": "Trật tự: 母親の顔を見たとたんに、+ 泣き出しました."
      },
      {
        "id": "jlpt-n3-totan-4",
        "type": "choice",
        "prompt": "Vế sau của「〜たとたん」có được dùng câu mệnh lệnh như「〜てください」không?",
        "options": [
          "Không, tuyệt đối không được dùng câu mệnh lệnh/ý chí",
          "Có, rất hay dùng",
          "Bắt buộc phải dùng",
          "Chỉ dùng trong câu hỏi"
        ],
        "answer": "Không, tuyệt đối không được dùng câu mệnh lệnh/ý chí",
        "explanation": "Vế sau phải là sự việc bất ngờ xảy ra khách quan."
      },
      {
        "id": "jlpt-n3-totan-5",
        "type": "fill",
        "prompt": "Điền từ nối: 家を出た ___ に大雨が降り始めた。",
        "answer": "とたん",
        "explanation": "出たとたんに: Vừa ra khỏi nhà."
      },
      {
        "id": "jlpt-n3-totan-6",
        "type": "order",
        "prompt": "Sắp xếp: Vừa nghe tin đó xong thì cô ấy tái mét mặt mày.",
        "options": [
          "顔色が青くなった",
          "その知らせを聞いたとたん、"
        ],
        "answer": "その知らせを聞いたとたん、顔色が青くなった",
        "explanation": "Trật tự: その知らせを聞いたとたん、+ 顔色が青くなった."
      },
      {
        "id": "jlpt-n3-totan-7",
        "type": "choice",
        "prompt": "Trước「とたん」phải là dạng chia nào của động từ?",
        "options": [
          "Thể quá khứ (Vた)",
          "Thể từ điển (Vる)",
          "Thể ない",
          "Thể ます"
        ],
        "answer": "Thể quá khứ (Vた)",
        "explanation": "Bắt buộc chia thể Vた."
      },
      {
        "id": "jlpt-n3-totan-8",
        "type": "fill",
        "prompt": "Chia động từ「押します」: ボタンを ___ とたん、警報が鳴った (vừa ấn nút)。",
        "answer": "押した",
        "explanation": "押した + とたん."
      },
      {
        "id": "jlpt-n3-totan-9",
        "type": "choice",
        "prompt": "「七月に入ったとたん、急に暑くなった」thể hiện cảm giác gì?",
        "options": [
          "Bất ngờ trước việc vừa bước sang tháng 7 trời đã nóng bức ngay",
          "Trời không nóng",
          "Tháng 7 trời lạnh",
          "Mong chờ tháng 7"
        ],
        "answer": "Bất ngờ trước việc vừa bước sang tháng 7 trời đã nóng bức ngay",
        "explanation": "Sự thay đổi thời tiết diễn ra tức thì."
      },
      {
        "id": "jlpt-n3-totan-10",
        "type": "order",
        "prompt": "Sắp xếp: Vừa mới bước lên tàu điện thì cánh cửa lập tức đóng sầm lại.",
        "options": [
          "ドアが閉まった",
          "電車に乗ったとたん、"
        ],
        "answer": "電車に乗ったとたん、ドアが閉まった",
        "explanation": "Trật tự: 電車に乗ったとたん、+ ドアが閉まった."
      }
    ]
  },
  {
    "id": "jlpt-n3-wohajime",
    "pattern": "〜をはじめ・〜をはじめとする",
    "title": "Trước tiên phải kể đến",
    "level": "N3",
    "position": 241,
    "meaning": "【Dạng 1】Mở lời bằng gương mặt hay ví dụ tiêu biểu nhất rồi mở rộng sang nhiều đối tượng khác cùng nhóm (Trước tiên phải kể đến...)",
    "formation": "Danh từ + をはじめ / をはじめとして\nDanh từ + をはじめとする + Danh từ",
    "explanation": "Dùng trong bài giới thiệu, diễn văn cảm ơn hoặc bài viết tổng quan: thay vì liệt kê lan man hàng chục cái tên, bạn nhấc lên một đại diện nổi trội nhất ở vị trí đầu tàu để dẫn dắt cả tập thể.",
    "notes": "Chú thích phân biệt: Mang tính văn viết trang trọng. Khi bổ nghĩa cho danh từ phía sau, bắt buộc dùng 〜をはじめとする N.",
    "mistake": "Ví dụ đưa ra trước をはじめ phải là ví dụ tiêu biểu hàng đầu, không đưa ví dụ mờ nhạt.",
    "related": [
      "bridge-n3-15"
    ],
    "examples": [
      {
        "ja": "今回のボランティア活動には、学生をはじめ地域の会社員や主婦の方々も参加しました。",
        "kana": "こんかいのぼらんてぃあかつどうには、がくせいをはじめちいきのかいしゃいんやしゅふのかたがたもさんかしました。",
        "vi": "Hoạt động tình nguyện đợt này có đông đảo mọi người tham gia, đầu tiên phải kể đến sinh viên rồi tới nhân viên văn phòng và các cô bác nội trợ quanh vùng.",
        "readings": {
          "今回": "こんかい",
          "活動": "かつどう",
          "学生": "がくせい",
          "地域": "ちいき",
          "会社員": "かいしゃいん",
          "主婦": "しゅふ",
          "方々": "かたがた",
          "参加": "さんか"
        }
      },
      {
        "ja": "この地域の伝統工芸には、陶磁器をはじめとして織物や漆器など多彩な技が息づいています。",
        "kana": "このちいきのでんとうこうげいには、とうじきをはじめとしておりものやしっきなどたさいなわざがいきづいています。",
        "vi": "Nghề thủ công truyền thống vùng này vẫn lưu giữ bao tay nghề tinh xảo, tiêu biểu là đồ gốm sứ rồi đến dệt vải hay đồ sơn mài.",
        "readings": {
          "地域": "ちいき",
          "伝統工芸": "でんとうこうげい",
          "陶磁器": "とうじき",
          "織物": "おりもの",
          "漆器": "しっき",
          "多彩": "たさい",
          "技": "わざ",
          "息づいて": "いきづいて"
        }
      },
      {
        "ja": "ヨーロッパをはじめとする海外市場に向けて、この商品のオンライン販売を開始しました。",
        "kana": "よーろっぱをはじめとするかいがいしじょうにむけて、このしょうひんのおんらいんはんばいをかいししました。",
        "vi": "Chúng tôi đã mở bán trực tuyến sản phẩm này hướng tới các thị trường nước ngoài, dẫn đầu là khu vực châu Âu.",
        "readings": {
          "海外市場": "かいがいしじょう",
          "向けて": "むけて",
          "商品": "しょうひん",
          "販売": "はんばい",
          "開始": "かいし"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-wohajime-1",
        "type": "choice",
        "prompt": "日本のアニメは、ドラえもんを ___ 世界中で愛されている。",
        "options": [
          "はじめ",
          "めぐって",
          "通して",
          "対して"
        ],
        "answer": "はじめ",
        "explanation": "Tiêu biểu là Doraemon: ドラえもんをはじめ."
      },
      {
        "id": "jlpt-n3-wohajime-2",
        "type": "fill",
        "prompt": "Điền dạng bổ nghĩa danh từ: 会長をはじめ ___ 役員の方々が出席した。",
        "answer": "とする",
        "explanation": "Bổ nghĩa danh từ: 〜をはじめとする N."
      },
      {
        "id": "jlpt-n3-wohajime-3",
        "type": "order",
        "prompt": "Sắp xếp: Tiêu biểu là phở, món ăn Việt Nam được người Nhật rất yêu thích.",
        "options": [
          "ベトナム料理は日本人に大人気です",
          "フォーをはじめ、"
        ],
        "answer": "フォーをはじめ、ベトナム料理は日本人に大人気です",
        "explanation": "Trật tự: フォーをはじめ、+ ベトナム料理は日本人に大人気です."
      },
      {
        "id": "jlpt-n3-wohajime-4",
        "type": "choice",
        "prompt": "Từ đứng trước「〜をはじめ」thường đóng vai trò gì?",
        "options": [
          "Ví dụ tiêu biểu, nổi bật và quan trọng nhất",
          "Ví dụ kém cỏi nhất",
          "Từ chỉ thời gian",
          "Từ phủ định"
        ],
        "answer": "Ví dụ tiêu biểu, nổi bật và quan trọng nhất",
        "explanation": "Đại diện tiêu biểu nhất trong nhóm."
      },
      {
        "id": "jlpt-n3-wohajime-5",
        "type": "fill",
        "prompt": "Điền trợ từ: 東京 ___ 各地で桜が開花した。",
        "answer": "をはじめ",
        "explanation": "東京をはじめ: Đi đầu là Tokyo."
      },
      {
        "id": "jlpt-n3-wohajime-6",
        "type": "order",
        "prompt": "Sắp xếp: Cảm ơn sự hỗ trợ của gia đình và nhiều người khác.",
        "options": [
          "多くの人に支えられました",
          "両親をはじめ、"
        ],
        "answer": "両親をはじめ、多くの人に支えられました",
        "explanation": "Trật tự: 両親をはじめ、+ 多くの人に支えられました."
      },
      {
        "id": "jlpt-n3-wohajime-7",
        "type": "choice",
        "prompt": "Câu nào dùng ĐÚNG ngữ pháp bổ nghĩa danh từ với「〜をはじめ」?",
        "options": [
          "アジア諸国をはじめとする国々",
          "アジア諸国をはじめの国々",
          "アジア諸国をはじめになる国々",
          "アジア諸国をはじめにした国々"
        ],
        "answer": "アジア諸国をはじめとする国々",
        "explanation": "Mẫu chuẩn: N1 をはじめとする N2."
      },
      {
        "id": "jlpt-n3-wohajime-8",
        "type": "fill",
        "prompt": "Điền từ: 新宿や渋谷を ___ 各駅周辺は賑やかです。",
        "answer": "はじめとして",
        "explanation": "〜をはじめとして."
      },
      {
        "id": "jlpt-n3-wohajime-9",
        "type": "choice",
        "prompt": "「家族をはじめ周りの方々に感謝します」thể hiện điều gì?",
        "options": [
          "Cảm ơn mọi người xung quanh, mà trước hết là gia đình thân yêu",
          "Chỉ cảm ơn gia đình, không cảm ơn người ngoài",
          "Không muốn cảm ơn ai",
          "Gia đình cảm ơn tôi"
        ],
        "answer": "Cảm ơn mọi người xung quanh, mà trước hết là gia đình thân yêu",
        "explanation": "Nêu gia đình là đối tượng đại diện cảm ơn đầu tiên."
      },
      {
        "id": "jlpt-n3-wohajime-10",
        "type": "order",
        "prompt": "Sắp xếp: Hội nghị có sự tham gia của các nhà khoa học hàng đầu thế giới.",
        "options": [
          "著名な学者たちが集まった",
          "ノーベル賞受賞者をはじめとする"
        ],
        "answer": "ノーベル賞受賞者をはじめとする著名な学者たちが集まった",
        "explanation": "Trật tự: ノーベル賞受賞者をはじめとする + 著名な学者たちが集まった."
      }
    ]
  },
  {
    "id": "jlpt-n3-wokansuru",
    "pattern": "〜に関して・〜に関する",
    "title": "Liên quan đến vấn đề",
    "level": "N3",
    "position": 242,
    "meaning": "【Dạng 1】Khoanh vùng trang trọng chủ đề, phạm vi tài liệu hay nội dung đang trao đổi (Liên quan tới...)",
    "formation": "Danh từ + に関して (phó từ bổ nghĩa vị ngữ)\nDanh từ + に関する + Danh từ (bổ nghĩa danh từ)",
    "explanation": "Thường dùng trong email công việc, thông báo chính thức hoặc văn bản học thuật để đặt đầu đề cho mạch trao đổi — giúp người đọc biết ngay nội dung sắp bàn xoay quanh mảng chủ đề rộng nào.",
    "notes": "Chú thích phân biệt: So với 〜について (nói về một đối tượng cụ thể), 〜に関して thường dùng cho các chủ đề rộng, mang tính học thuật, pháp lý, chính trị hoặc điều tra xã hội.",
    "mistake": "Khi đứng trước danh từ để bổ nghĩa, bắt buộc dùng 〜に関する N (không dùng に関して N).",
    "related": [
      "bridge-n3-16"
    ],
    "examples": [
      {
        "ja": "来年度の補助金制度に関して、自治体の窓口で新しい資料が配布されています。",
        "kana": "らいねんどのほじょきんせいどにかんして、じちたいのまどぐちであたらしいしりょうがはいふされています。",
        "vi": "Liên quan đến chính sách trợ cấp năm tài khóa tới, quầy tiếp dân của chính quyền địa phương đang phát tài liệu mới.",
        "readings": {
          "来年度": "らいねんど",
          "補助金制度": "ほじょきんせいど",
          "関して": "かんして",
          "自治体": "じちたい",
          "窓口": "まどぐち",
          "新しい": "あたらしい",
          "資料": "しりょう",
          "配布": "はいふ"
        }
      },
      {
        "ja": "個人情報の取り扱いに関する社内規定を、今年度から大幅に改定しました。",
        "kana": "こじんじょうほうのとりあつかいにかんするしゃないきていを、こんねんどからおおはばにかいていしました。",
        "vi": "Từ năm nay chúng tôi đã chỉnh sửa đáng kể bộ quy tắc nội bộ liên quan đến việc xử lý thông tin cá nhân.",
        "readings": {
          "個人情報": "こじんじょうほう",
          "取り扱い": "とりあつかい",
          "関する": "かんする",
          "社内規定": "しゃないきてい",
          "今年度": "こんねんど",
          "大幅": "おおはば",
          "改定": "かいてい"
        }
      },
      {
        "ja": "今朝の列車遅延に関しまして、振替輸送のご案内が駅構内に掲示されています。",
        "kana": "けさのれっしゃちえんにかんしまして、ふりかえゆそうのごあんないがえきこうないにけいじされています。",
        "vi": "Về sự cố tàu chạy chậm sáng nay, bảng hướng dẫn đi tuyến thay thế đã được dán ngay trong sân ga.",
        "readings": {
          "今朝": "けさ",
          "列車遅延": "れっしゃちえん",
          "関しまして": "かんしまして",
          "振替輸送": "ふりかえゆそう",
          "案内": "あんない",
          "駅構内": "えきこうない",
          "掲示": "けいじ"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-wokansuru-1",
        "type": "choice",
        "prompt": "日本の歴史に ___ 本を読んでいます。",
        "options": [
          "関する",
          "対する",
          "よる",
          "おける"
        ],
        "answer": "関する",
        "explanation": "Bổ nghĩa danh từ 本: 日本の歴史に関する本."
      },
      {
        "id": "jlpt-n3-wokansuru-2",
        "type": "fill",
        "prompt": "Điền từ liên quan: その質問に ___ お答えいたします。",
        "answer": "関して",
        "explanation": "Bổ nghĩa động từ: 〜に関して."
      },
      {
        "id": "jlpt-n3-wokansuru-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi muốn tìm hiểu các thông tin liên quan đến kỳ thi tuyển sinh.",
        "options": [
          "情報を集めています",
          "入学試験に関する"
        ],
        "answer": "入学試験に関する情報を集めています",
        "explanation": "Trật tự: 入学試験に関する + 情報を集めています."
      },
      {
        "id": "jlpt-n3-wokansuru-4",
        "type": "choice",
        "prompt": "Khác biệt chính giữa「〜に関して」và「〜について」là:",
        "options": [
          "に関して trang trọng hơn và phạm vi bao quát rộng hơn について",
          "について trang trọng hơn",
          "に関して chỉ dùng cho thể thao",
          "Cả hai không có gì khác"
        ],
        "answer": "に関して trang trọng hơn và phạm vi bao quát rộng hơn について",
        "explanation": "に関して trang trọng và bao quát rộng hơn."
      },
      {
        "id": "jlpt-n3-wokansuru-5",
        "type": "fill",
        "prompt": "Hoàn thành câu: 政治に ___ 議論が交わされた (liên quan đến chính trị)。",
        "answer": "関する",
        "explanation": "政治に関する議論."
      },
      {
        "id": "jlpt-n3-wokansuru-6",
        "type": "order",
        "prompt": "Sắp xếp: Về vấn đề này, xin quý vị hãy hỏi người phụ trách.",
        "options": [
          "担当者にお尋ねください",
          "この件に関しましては、"
        ],
        "answer": "この件に関しましては、担当者にお尋ねください",
        "explanation": "Trật tự: この件に関しましては、+ 担当者にお尋ねください."
      },
      {
        "id": "jlpt-n3-wokansuru-7",
        "type": "choice",
        "prompt": "Câu nào sau đây dùng SAI dạng bổ nghĩa danh từ?",
        "options": [
          "経済に関して本",
          "経済に関する本",
          "経済に関する研究",
          "経済に関する調査"
        ],
        "answer": "経済に関して本",
        "explanation": "Sai vì bổ nghĩa danh từ phải dùng に関する chứ không phải に関して."
      },
      {
        "id": "jlpt-n3-wokansuru-8",
        "type": "fill",
        "prompt": "Điền dạng lịch sự: 今回の事故に ___ お詫び申し上げます。",
        "answer": "関しまして",
        "explanation": "Lịch sự: に関しまして."
      },
      {
        "id": "jlpt-n3-wokansuru-9",
        "type": "choice",
        "prompt": "「AIに関する最新の技術」nghĩa là gì?",
        "options": [
          "Công nghệ mới nhất liên quan đến trí tuệ nhân tạo (AI)",
          "Công nghệ cổ điển",
          "Không dùng AI",
          "AI bị lỗi"
        ],
        "answer": "Công nghệ mới nhất liên quan đến trí tuệ nhân tạo (AI)",
        "explanation": "Liên quan đến lĩnh vực AI."
      },
      {
        "id": "jlpt-n3-wokansuru-10",
        "type": "order",
        "prompt": "Sắp xếp: Báo cáo kết quả khảo sát liên quan đến việc bảo vệ môi trường.",
        "options": [
          "調査結果を報告します",
          "環境保護に関する"
        ],
        "answer": "環境保護に関する調査結果を報告します",
        "explanation": "Trật tự: 環境保護に関する + 調査結果を報告します."
      }
    ]
  },
  {
    "id": "jlpt-n3-wotaishite",
    "pattern": "〜に対して・〜に対する",
    "title": "Đối với đối tượng / Trái ngược so sánh",
    "level": "N3",
    "position": 243,
    "meaning": "【Dạng 1】Nêu rõ thái độ ứng xử hay phản ứng nhắm thẳng tới một đối tượng cụ thể (Đối với...)\n【Dạng 2】Đặt hai nhóm, hai thời điểm hay hai tính cách đối lập lên bàn cân so sánh trực diện (Trái ngược với...)",
    "formation": "【Dạng 1】Danh từ + に対して / に対する + Danh từ\n【Dạng 2】V/A/N (thể thông thường) + のに対して (Tính từ na / N + な／であるのに対して)",
    "explanation": "Dùng cho hai mục đích rõ rệt: khi muốn nhấn mạnh cảm xúc hay hành động của mình hướng thẳng về phía ai đó (như phản hồi ý kiến của khách hàng, tỏ thái độ với đối tác), hoặc khi đặt hai dữ liệu/hai phe trái ngược nhau cạnh nhau để làm bật sự khác biệt.",
    "notes": "Chú thích phân biệt: So với にとって (xét từ lập trường góc nhìn: đối với tôi tiền không quan trọng), に対して ở Dạng 1 là hướng hành động/thái độ tới đối tượng (tôn trọng đối với người già).",
    "mistake": "Tránh nhầm giữa にとって (đánh giá từ góc nhìn cá nhân) và に対して (thái độ tác động lên đối tượng).",
    "related": [
      "bridge-n3-16"
    ],
    "examples": [
      {
        "ja": "市民から寄せられた要望に対して、市役所は一週間以内に回答を公表しました。",
        "kana": "しみんからよせられたようぼうにたいして、しやくしょはいっしゅうかんいないにかいとうをこうひょうしました。",
        "vi": "Đối với những kiến nghị do người dân gửi lên, tòa thị chính đã công khai câu trả lời trong vòng một tuần.",
        "readings": {
          "市民": "しみん",
          "寄せられた": "よせられた",
          "要望": "ようぼう",
          "対して": "たいして",
          "市役所": "しやくしょ",
          "一週間以内": "いっしゅうかんいない",
          "回答": "かいとう",
          "公表": "こうひょう"
        }
      },
      {
        "ja": "前作が重厚なミステリーだったのに対して、今度の新作は軽快なコメディに仕上がっています。",
        "kana": "ぜんさくがじゅうこうなみすてりーだったのにたいして、こんどのしんさくはけいかいなこめでぃにしあがっています。",
        "vi": "Trái ngược hẳn với phần trước mang màu sắc trinh thám nặng đô, tác phẩm mới kỳ này lại nhẹ nhàng hài hước.",
        "readings": {
          "前作": "ぜんさく",
          "重厚": "じゅうこう",
          "対して": "たいして",
          "今度": "こんど",
          "新作": "しんさく",
          "軽快": "けいかい",
          "仕上がって": "しあがって"
        }
      },
      {
        "ja": "地域の防犯対策に対する住民の関心が、近年ますます高まっています。",
        "kana": "ちいきのぼうはんたいさくにたいするじゅうみんのかんしんが、きんねんますますたかまっています。",
        "vi": "Sự quan tâm của cư dân đối với các biện pháp phòng chống tội phạm khu vực những năm gần đây ngày càng tăng cao.",
        "readings": {
          "地域": "ちいき",
          "防犯対策": "ぼうはんたいさく",
          "対する": "たいする",
          "住民": "じゅうみん",
          "関心": "かんしん",
          "近年": "きんねん",
          "高まって": "たかまって"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-wotaishite-1",
        "type": "choice",
        "prompt": "目上の人に ___ 、敬語を使わなければなりません。",
        "options": [
          "対して",
          "関して",
          "おいて",
          "沿って"
        ],
        "answer": "対して",
        "explanation": "Thái độ đối với người bề trên: 目上の人に対して."
      },
      {
        "id": "jlpt-n3-wotaishite-2",
        "type": "fill",
        "prompt": "Điền dạng bổ nghĩa danh từ: 住民の不満に ___ 対策を講じる (đối với sự bất mãn)。",
        "answer": "対する",
        "explanation": "Bổ nghĩa danh từ 対策: に対する + N."
      },
      {
        "id": "jlpt-n3-wotaishite-3",
        "type": "order",
        "prompt": "Sắp xếp: Trái ngược với hôm qua rất nóng thì hôm nay lại rất mát mẻ.",
        "options": [
          "今日はとても涼しいです",
          "昨日は暑かったのに対して、"
        ],
        "answer": "昨日は暑かったのに対して、今日はとても涼しいです",
        "explanation": "Trật tự: So sánh vế 1 のに対して、+ vế 2."
      },
      {
        "id": "jlpt-n3-wotaishite-4",
        "type": "choice",
        "prompt": "Khác biệt giữa「私にとって」và「私に対して」là:",
        "options": [
          "私にとって là \"xét theo quan điểm/đánh giá của tôi\"; 私に対して là \"hành động/thái độ hướng vào tôi\"",
          "Hai cụm từ giống nhau",
          "私にとって mang nghĩa cấm đoán",
          "私に対して chỉ dùng cho động vật"
        ],
        "answer": "私にとって là \"xét theo quan điểm/đánh giá của tôi\"; 私に対して là \"hành động/thái độ hướng vào tôi\"",
        "explanation": "Phân biệt góc nhìn đánh giá vs hướng tác động thái độ."
      },
      {
        "id": "jlpt-n3-wotaishite-5",
        "type": "fill",
        "prompt": "Chia tính từ な「真面目」với のに対して: 兄が ___ なのに対して、弟は怠け者だ。",
        "answer": "真面目",
        "explanation": "Tính từ na + なのに対して."
      },
      {
        "id": "jlpt-n3-wotaishite-6",
        "type": "order",
        "prompt": "Sắp xếp: Thái độ lạnh lùng đối với mọi người là không tốt.",
        "options": [
          "冷たい態度はよくありません",
          "人に対して"
        ],
        "answer": "人に対して冷たい態度はよくありません",
        "explanation": "Trật tự: 人に対して + 冷たい態度はよくありません."
      },
      {
        "id": "jlpt-n3-wotaishite-7",
        "type": "choice",
        "prompt": "Câu nào sau đây dùng「〜に対して」với nghĩa so sánh hai đối tượng trái ngược?",
        "options": [
          "都市部は人口が増加しているのに対して、農村部は減少している",
          "先生に対して礼儀正しくする",
          "質問に対して答える",
          "親に対して感謝する"
        ],
        "answer": "都市部は人口が増加しているのに対して、農村部は減少している",
        "explanation": "So sánh tương phản giữa đô thị tăng dân số và nông thôn giảm."
      },
      {
        "id": "jlpt-n3-wotaishite-8",
        "type": "fill",
        "prompt": "Điền từ: 批判に ___ 真摯に受け止める (đối với những lời chỉ trích)。",
        "answer": "対して",
        "explanation": "批判に対して."
      },
      {
        "id": "jlpt-n3-wotaishite-9",
        "type": "choice",
        "prompt": "「先生に対する質問」nghĩa là gì?",
        "options": [
          "Câu hỏi gửi tới thầy giáo",
          "Câu hỏi của thầy giáo",
          "Thầy giáo không biết câu hỏi",
          "Hỏi về đời tư thầy giáo"
        ],
        "answer": "Câu hỏi gửi tới thầy giáo",
        "explanation": "Hướng đối tượng tiếp nhận câu hỏi là thầy giáo."
      },
      {
        "id": "jlpt-n3-wotaishite-10",
        "type": "order",
        "prompt": "Sắp xếp: Trái ngược với việc anh thích đồ ngọt thì em lại thích đồ cay.",
        "options": [
          "弟は辛いものが好きだ",
          "兄は甘いものが好きなのに対して、"
        ],
        "answer": "兄は甘いものが好きなのに対して、弟は辛いものが好きだ",
        "explanation": "Trật tự: 兄は甘いものが好きなのに対して、+ 弟は辛いものが好きだ."
      }
    ]
  },
  {
    "id": "jlpt-n3-niokite",
    "pattern": "〜において・〜における",
    "title": "Ở / Tại / Trong bối cảnh",
    "level": "N3",
    "position": 244,
    "meaning": "【Dạng 1】Xác định trang trọng bối cảnh thời gian, địa điểm hoặc lĩnh vực chuyên môn diễn ra sự việc (Tại..., trong lĩnh vực...)",
    "formation": "Danh từ + において (bổ nghĩa vị ngữ)\nDanh từ + における + Danh từ (bổ nghĩa danh từ)",
    "explanation": "Là cách nâng cấp trang trọng cho trợ từ で, hay dùng trên báo chí, luận văn hay thông cáo báo chí để đặt bối cảnh cho một sự kiện lớn (tại hội nghị thượng đỉnh), một giai đoạn lịch sử hoặc một lĩnh vực chuyên ngành.",
    "notes": "Chú thích phân biệt: Mang tính văn viết, báo chí, diễn thuyết. Khi bổ nghĩa trực tiếp cho danh từ đi sau, bắt buộc dùng 〜における N.",
    "mistake": "Không dùng cho những hành động sinh hoạt đời thường lặt vặt (sai: 台所において料理を作る; đúng: 台所で料理を作る).",
    "related": [
      "bridge-n3-24"
    ],
    "examples": [
      {
        "ja": "来月の科学技術シンポジウムは、京都の国際会議場において開かれます。",
        "kana": "らいげつのかがくぎじゅつしんぽじうむは、きょうとのこくさいかいぎじょうにおいてひらかれます。",
        "vi": "Hội thảo khoa học công nghệ tháng sau sẽ được tổ chức tại Trung tâm Hội nghị Quốc tế Kyoto.",
        "readings": {
          "来月": "らいげつ",
          "科学技術": "かがくぎじゅつ",
          "京都": "きょうと",
          "国際会議場": "こくさいかいぎじょう",
          "開かれます": "ひらかれます"
        }
      },
      {
        "ja": "医療現場における人手不足の解消が、いま緊急の課題となっています。",
        "kana": "いりょうげんばにおけるひとでぶそくのかいしょうが、いまきんきゅうのかだいとなっています。",
        "vi": "Giải quyết tình trạng thiếu nhân lực trong ngành y tế hiện đang trở thành bài toán cấp bách.",
        "readings": {
          "医療現場": "いりょうげんば",
          "人手不足": "ひとでぶそく",
          "解消": "かいしょう",
          "緊急": "きんきゅう",
          "課題": "かだい"
        }
      },
      {
        "ja": "江戸時代後期における庶民の娯楽文化は、浮世絵や歌舞伎など実に多彩でした。",
        "kana": "えどじだいこうきにおけるしょみんのごらくぶんかは、うきよえやかぶきなどじつにたさいでした。",
        "vi": "Văn hóa giải trí của tầng lớp bình dân vào hậu kỳ thời Edo quả thực rất phong phú từ tranh khắc gỗ Ukiyo-e tới kịch Kabuki.",
        "readings": {
          "江戸時代後期": "えどじだいこうき",
          "庶民": "しょみん",
          "娯楽文化": "ごらくぶんか",
          "浮世絵": "うきよえ",
          "歌舞伎": "かぶき",
          "実": "じつ",
          "多彩": "たさい"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-niokite-1",
        "type": "choice",
        "prompt": "式典は第一ホールに ___ 行われます。",
        "options": [
          "おいて",
          "つれて",
          "対して",
          "沿って"
        ],
        "answer": "おいて",
        "explanation": "Địa điểm tổ chức trang trọng: 第一ホールにおいて."
      },
      {
        "id": "jlpt-n3-niokite-2",
        "type": "fill",
        "prompt": "Điền dạng bổ nghĩa danh từ: 医療の分野に ___ 最新の技術 (công nghệ trong lĩnh vực y tế)。",
        "answer": "おける",
        "explanation": "Bổ nghĩa cho danh từ: における + N."
      },
      {
        "id": "jlpt-n3-niokite-3",
        "type": "order",
        "prompt": "Sắp xếp: Lễ tốt nghiệp đã được tổ chức trang trọng tại hội trường lớn.",
        "options": [
          "卒業式が挙行されました",
          "大講堂において"
        ],
        "answer": "大講堂において卒業式が挙行されました",
        "explanation": "Trật tự: 大講堂において + 卒業式が挙行されました."
      },
      {
        "id": "jlpt-n3-niokite-4",
        "type": "choice",
        "prompt": "So với trợ từ「で」,「〜において」có tính chất gì?",
        "options": [
          "Rất trang trọng, lịch sự và mang tính văn viết/thông báo nghi thức",
          "Chỉ dùng cho trẻ em",
          "Là khẩu ngữ thân mật",
          "Chỉ dùng để hỏi đường"
        ],
        "answer": "Rất trang trọng, lịch sự và mang tính văn viết/thông báo nghi thức",
        "explanation": "Văn phong nghi thức trang trọng."
      },
      {
        "id": "jlpt-n3-niokite-5",
        "type": "fill",
        "prompt": "Hoàn thiện câu: 人生に ___ 最も大切なことは何ですか (trong cuộc đời: 人生に___)。",
        "answer": "おいて",
        "explanation": "人生において: Trong cuộc đời."
      },
      {
        "id": "jlpt-n3-niokite-6",
        "type": "order",
        "prompt": "Sắp xếp: Tầm quan trọng của tiếng Anh trong thế giới ngày nay.",
        "options": [
          "英語の重要性",
          "国際社会における"
        ],
        "answer": "国際社会における英語の重要性",
        "explanation": "Trật tự: 国際社会における + 英語の重要性."
      },
      {
        "id": "jlpt-n3-niokite-7",
        "type": "choice",
        "prompt": "Câu nào sau đây dùng SAI ngữ cảnh của「〜において」?",
        "options": [
          "台所において朝ご飯を食べた",
          "国際会議において共同宣言が採択された",
          "教育の現場において様々な問題が生じている",
          "歴史上において画期的な出来事だ"
        ],
        "answer": "台所において朝ご飯を食べた",
        "explanation": "Ăn sáng trong bếp là sinh hoạt thông thường, dùng 台所で chứ không dùng において."
      },
      {
        "id": "jlpt-n3-niokite-8",
        "type": "fill",
        "prompt": "Điền từ: 本社ビル大会議室に ___ 会議を開催いたします。",
        "answer": "おいて",
        "explanation": "Địa điểm tổ chức họp trang trọng: において."
      },
      {
        "id": "jlpt-n3-niokite-9",
        "type": "choice",
        "prompt": "「日本における外国人労働者の現状」nghĩa là gì?",
        "options": [
          "Thực trạng người lao động nước ngoài tại Nhật Bản",
          "Người Nhật lao động ở nước ngoài",
          "Không có lao động nước ngoài",
          "Quy tắc xuất cảnh"
        ],
        "answer": "Thực trạng người lao động nước ngoài tại Nhật Bản",
        "explanation": "Thực trạng tại Nhật Bản."
      },
      {
        "id": "jlpt-n3-niokite-10",
        "type": "order",
        "prompt": "Sắp xếp: Vấn đề cấp bách cần giải quyết trong nền kinh tế hiện nay.",
        "options": [
          "緊急の課題です",
          "現在の経済における"
        ],
        "answer": "現在の経済における緊急の課題です",
        "explanation": "Trật tự: 現在の経済における + 緊急の課題です."
      }
    ]
  },
  {
    "id": "jlpt-n3-niwatatte",
    "pattern": "〜にわたって・〜にわたる",
    "title": "Suốt khoảng thời gian / Khắp phạm vi",
    "level": "N3",
    "position": 245,
    "meaning": "【Dạng 1】Nhấn mạnh độ dài đằng đẵng liên tục không ngớt của một quãng thời gian (Suốt cả... năm/tháng)\n【Dạng 2】Mô tả tầm ảnh hưởng rộng khắp trên nhiều khu vực, số lần hay phạm vi quy mô lớn",
    "formation": "Danh từ (khoảng thời gian / phạm vi / số lượng) + にわたって / にわたり\nDanh từ + にわたる + Danh từ",
    "explanation": "Giúp bạn tạo sức nặng về mặt quy mô trong câu văn hoặc báo cáo: không phải làm qua loa trong chốc lát mà là một cuộc điều tra kéo dài ròng rã nhiều năm trời, hay cơn bão càn quét khắp cả một vùng rộng lớn.",
    "notes": "Chú thích phân biệt: So với 〜を通じて (thông qua hoặc suốt), 〜にわたって nhấn mạnh vào độ rộng của quy mô hoặc độ dài đằng đẵng của thời gian (ví dụ: 10 năm ròng rã, trên toàn quốc).",
    "mistake": "Trước にわたって phải là từ chỉ quy mô hoặc khoảng thời gian (khoảng, số lượng), không dùng mốc điểm thời gian đơn lẻ.",
    "related": [
      "bridge-n3-24",
      "bridge-n2-36"
    ],
    "examples": [
      {
        "ja": "二十年以上にわたる地道な調査が実り、ついに絶滅危惧種の生態が解明されました。",
        "kana": "にじゅうねんいじょうにわたるじみちなちょうさがみのり、ついにぜつめつきぐしゅのせいたいがかいめいされました。",
        "vi": "Công trình khảo sát bền bỉ ròng rã hơn hai mươi năm cuối cùng đã đơm hoa kết trái, giải mã được tập tính loài quý hiếm.",
        "readings": {
          "二十年以上": "にじゅうねんいじょう",
          "地道": "じみち",
          "調査": "ちょうさ",
          "実り": "みのり",
          "絶滅危惧種": "ぜつめつきぐしゅ",
          "生態": "せいたい",
          "解明": "かいめい"
        }
      },
      {
        "ja": "沿岸部から山間部まで広い範囲にわたって、桜の開花観測が行われています。",
        "kana": "えんがんぶからさんかんぶまでひろいはんいにわたって、さくらのかいかかんそくがおこなわれています。",
        "vi": "Công tác quan trắc hoa anh đào nở đang được tiến hành trên một dải địa bàn rộng lớn từ ven biển tới vùng núi.",
        "readings": {
          "沿岸部": "えんがんぶ",
          "山間部": "さんかんぶ",
          "広い": "ひろい",
          "範囲": "はんい",
          "桜": "さくら",
          "開花観測": "かいかかんそく",
          "行われて": "おこなわれて"
        }
      },
      {
        "ja": "五回にわたる住民説明会を経て、ようやく新しい公園の設計案が承認されました。",
        "kana": "ごかいにわたるじゅうみんせつめいかいをへて、ようやくあたらしいこうえんのせっけいあんがしょうにんされました。",
        "vi": "Trải qua năm đợt họp lấy ý kiến cư dân liên tiếp, bản thiết kế công viên mới cuối cùng cũng được thông qua.",
        "readings": {
          "五回": "ごかい",
          "住民説明会": "じゅうみんせつめいかい",
          "経て": "へて",
          "新しい": "あたらしい",
          "公園": "こうえん",
          "設計案": "せっけいあん",
          "承認": "しょうにん"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n3-niwatatte-1",
        "type": "choice",
        "prompt": "十時間 ___ 会議が続いた。",
        "options": [
          "にわたって",
          "について",
          "に対して",
          "にそって"
        ],
        "answer": "にわたって",
        "explanation": "Kéo dài suốt 10 tiếng đồng hồ: 十時間にわたって."
      },
      {
        "id": "jlpt-n3-niwatatte-2",
        "type": "fill",
        "prompt": "Điền dạng bổ nghĩa danh từ: 二十年間 ___ 研究生活 (cuộc đời nghiên cứu suốt 20 năm)。",
        "answer": "にわたる",
        "explanation": "Bổ nghĩa danh từ: にわたる + N."
      },
      {
        "id": "jlpt-n3-niwatatte-3",
        "type": "order",
        "prompt": "Sắp xếp: Tuyết rơi dày đặc khắp khu vực toàn vùng Tohoku.",
        "options": [
          "大雪が降りました",
          "東北地方全域にわたって"
        ],
        "answer": "東北地方全域にわたって大雪が降りました",
        "explanation": "Trật tự: 東北地方全域にわたって + 大雪が降りました."
      },
      {
        "id": "jlpt-n3-niwatatte-4",
        "type": "choice",
        "prompt": "Từ nào sau đây KHÔNG THỂ đứng trước「〜にわたって」?",
        "options": [
          "昨日 (mốc thời gian đơn lẻ)",
          "三日間 (khoảng thời gian)",
          "全国 (phạm vi không gian)",
          "数百キロ (độ dài khoảng cách)"
        ],
        "answer": "昨日 (mốc thời gian đơn lẻ)",
        "explanation": "Phải là khoảng thời gian hoặc phạm vi quy mô, không dùng mốc điểm đơn lẻ như 昨日."
      },
      {
        "id": "jlpt-n3-niwatatte-5",
        "type": "fill",
        "prompt": "Hoàn thiện câu: 五回 ___ 交渉が行われた (đàm phán qua 5 đợt)。",
        "answer": "にわたり",
        "explanation": "Thể liên từ: にわたり / にわたって."
      },
      {
        "id": "jlpt-n3-niwatatte-6",
        "type": "order",
        "prompt": "Sắp xếp: Cuộc điều tra quy mô lớn đã được tiến hành suốt một năm ròng.",
        "options": [
          "大規模な調査が行われました",
          "一年にわたって"
        ],
        "answer": "一年にわたって大規模な調査が行われました",
        "explanation": "Trật tự: 一年にわたって + 大規模な調査が行われました."
      },
      {
        "id": "jlpt-n3-niwatatte-7",
        "type": "choice",
        "prompt": "Cấu trúc「〜にわたって」nhấn mạnh vào sắc thái gì?",
        "options": [
          "Quy mô lớn của không gian hoặc độ dài kéo dài của thời gian",
          "Hành động nhanh chóng chớp nhoáng",
          "Lời xin lỗi lịch sự",
          "Chỉ mục đích cá nhân"
        ],
        "answer": "Quy mô lớn của không gian hoặc độ dài kéo dài của thời gian",
        "explanation": "Nhấn mạnh quy mô và độ dài kéo dài."
      },
      {
        "id": "jlpt-n3-niwatatte-8",
        "type": "fill",
        "prompt": "Điền từ: 多方面 ___ 支援活動が続けられている (trên nhiều phương diện)。",
        "answer": "にわたり",
        "explanation": "多方面にわたり."
      },
      {
        "id": "jlpt-n3-niwatatte-9",
        "type": "choice",
        "prompt": "「数十キロにわたる渋滞」nghĩa là gì?",
        "options": [
          "Ùn tắc giao thông kéo dài suốt hàng chục cây số",
          "Đường rất vắng xe",
          "Chạy xe tốc độ cao",
          "Đường bị cấm"
        ],
        "answer": "Ùn tắc giao thông kéo dài suốt hàng chục cây số",
        "explanation": "Ùn tắc trên quy mô hàng chục km."
      },
      {
        "id": "jlpt-n3-niwatatte-10",
        "type": "order",
        "prompt": "Sắp xếp: Suốt một tuần lễ vừa qua, ngày nào trời cũng nắng gắt.",
        "options": [
          "真夏日が続きました",
          "一週間にわたって"
        ],
        "answer": "一週間にわたって真夏日が続きました",
        "explanation": "Trật tự: 一週間にわたって + 真夏日が続きました."
      }
    ]
  },
  {
    "id": "jlpt-n2-mononara",
    "pattern": "〜ものなら・ようものなら",
    "title": "Nếu như có thể làm được / Nếu lỡ làm điều đó thì hậu quả khôn lường",
    "level": "N2",
    "position": 325,
    "meaning": "【Dạng 1】Bày tỏ ước ao cháy bỏng về một điều biết rõ là rất khó hoặc không thể làm được (Giá như làm nổi thì...)\n【Dạng 2】Cảnh báo rùng mình về hậu quả nghiêm trọng chắc chắn ập xuống nếu lỡ phạm phải (Hễ mà dại dột làm thế thì...)",
    "formation": "【Dạng 1】V khả năng (可能形) + ものなら\n【Dạng 2】V ý chí (意向形) + ものなら",
    "explanation": "Cùng đuôi ものなら nhưng chia theo hai hướng cảm xúc khác hẳn nhau: đi với thể khả năng là lời ước tha thiết cho một chuyện gần như bất khả thi (như ước quay ngược thời gian hay ước đổi giọng hát); còn đi với thể ý chí là lời răn đe dứt khoát trước một sai lầm không được phép mắc phải.",
    "notes": "Chú thích phân biệt:\n- V khả năng + ものなら: Thường kết thúc bằng 〜たい, 〜てほしい (nguyện vọng mãnh liệt).\n- Vようものなら: Thường đi kèm các từ cảnh báo rủi ro: 大変なことになる, 怒られる, クビになる.",
    "mistake": "Cảnh báo lỗi: Không dùng Dạng 1 cho những việc hiển nhiên hằng ngày (sai: 明日晴れるものなら, đúng: 明日晴れたら).",
    "related": [
      "bridge-n2-28",
      "jlpt-n4-tara"
    ],
    "examples": [
      {
        "ja": "もう一度やり直せるものなら、高校時代にもっと英語を本気で学んでおきたかった。",
        "kana": "もういちどやりなおせるものなら、こうこうじだいにもっとえいごをほんきでまなんでおきたかった。",
        "vi": "Giá như có thể làm lại được một lần nữa, tôi ước hồi cấp ba mình đã học tiếng Anh nghiêm túc hơn.",
        "readings": {
          "一度": "いちど",
          "やり直せる": "やりなおせる",
          "高校時代": "こうこうじだい",
          "英語": "えいご",
          "本気": "ほんき",
          "学んで": "まなんで"
        }
      },
      {
        "ja": "深夜の住宅街で楽器を鳴らそうものなら、翌朝には管理会社から厳重注意が来る。",
        "kana": "しんやのじゅうたくがいでがっきをならそうものなら、よくあさにはかんりがいしゃからげんじゅうちゅういがくる。",
        "vi": "Trong khu dân cư đêm khuya mà dại dột thổi kèn đánh đàn thì sáng hôm sau công ty quản lý gọi nhắc ngay lập tức.",
        "readings": {
          "深夜": "しんや",
          "住宅街": "じゅうたくがい",
          "楽器": "がっき",
          "鳴らそう": "ならそう",
          "翌朝": "よくあさ",
          "管理会社": "かんりがいしゃ",
          "厳重注意": "げんじゅうちゅうい",
          "来る": "くる"
        }
      },
      {
        "ja": "この精密機器の保管温度を一度でも間違えようものなら、部品が全部使い物にならなくなる。",
        "kana": "このせいみつききのほかんおんどをいちどでもまちがえようものなら、ぶひんがぜんぶつかいものにならなくなる。",
        "vi": "Nhiệt độ bảo quản thiết bị chính xác này mà lỡ chỉnh sai dù chỉ một độ thôi thì toàn bộ linh kiện coi như vứt đi.",
        "readings": {
          "精密機器": "せいみつきき",
          "保管温度": "ほかんおんど",
          "一度": "いちど",
          "間違えよう": "まちがえよう",
          "部品": "ぶひん",
          "全部": "ぜんぶ",
          "使い物": "つかいもの"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-mononara-1",
        "type": "choice",
        "prompt": "できる ___ 、今すぐ仕事を辞めて世界一周旅行に行きたい。",
        "options": [
          "ものなら",
          "ことなら",
          "わけなら",
          "はずなら"
        ],
        "answer": "ものなら",
        "explanation": "Giả định điều khó xảy ra: V khả năng + ものなら (できるものなら)."
      },
      {
        "id": "jlpt-n2-mononara-2",
        "type": "fill",
        "prompt": "Điền từ cảnh báo hậu quả: 一言でも文句を言おう ___ なら、怒鳴られる。",
        "answer": "もの",
        "explanation": "V ý chí + ものなら: 言おうものなら (nếu lỡ hé nửa lời phàn nàn)."
      },
      {
        "id": "jlpt-n2-mononara-3",
        "type": "order",
        "prompt": "Sắp xếp: Nếu chữa được bệnh này thì tôi muốn làm bất cứ điều gì.",
        "options": [
          "治せる",
          "ものなら",
          "何でも",
          "したいです"
        ],
        "answer": "治せるものなら何でもしたいです",
        "explanation": "Trật tự: V khả năng + ものなら + Vế ước muốn."
      },
      {
        "id": "jlpt-n2-mononara-4",
        "type": "choice",
        "prompt": "あの厳しい教授の授業を ___ ものなら、単位はもらえない。",
        "options": [
          "サボろう",
          "サボる",
          "サボれば",
          "サボった"
        ],
        "answer": "サボろう",
        "explanation": "V ý chí + ものなら: サボろうものなら (nếu lỡ cúp học)."
      },
      {
        "id": "jlpt-n2-mononara-5",
        "type": "fill",
        "prompt": "Điền thể khả năng của 行く: ___ ものなら、宇宙旅行に行ってみたい。",
        "answer": "行ける",
        "explanation": "V khả năng + ものなら: 行けるものなら (nếu có thể đi được)."
      },
      {
        "id": "jlpt-n2-mononara-6",
        "type": "choice",
        "prompt": "生まれ変われる ___ 、鳥になって空を飛びたい。",
        "options": [
          "ものなら",
          "ことなら",
          "ところなら",
          "わけなら"
        ],
        "answer": "ものなら",
        "explanation": "Ước nguyện luân hồi bất khả thi: 生まれ変われるものなら."
      },
      {
        "id": "jlpt-n2-mononara-7",
        "type": "order",
        "prompt": "Sắp xếp: Nếu lỡ đánh rơi cái bình hoa quý này thì đền không nổi đâu.",
        "options": [
          "この花瓶を",
          "落とそう",
          "ものなら",
          "弁償できない"
        ],
        "answer": "この花瓶を落とそうものなら弁償できない",
        "explanation": "Trật tự: Tân ngữ + V ý chí + ものなら + Hậu quả xấu."
      },
      {
        "id": "jlpt-n2-mononara-8",
        "type": "choice",
        "prompt": "時間を巻き戻せる ___ 、あの失敗をやり直したい。",
        "options": [
          "ものなら",
          "はずなら",
          "つもりなら",
          "とおりなら"
        ],
        "answer": "ものなら",
        "explanation": "V khả năng + ものなら: 巻き戻せるものなら (nếu quay ngược được thời gian)."
      },
      {
        "id": "jlpt-n2-mononara-9",
        "type": "fill",
        "prompt": "Điền từ ý chí của 見つかる: 親に ___ ものなら、携帯を没収されてしまう。",
        "answer": "見つかろう",
        "explanation": "V ý chí + ものなら: 見つかろうものなら (nếu lỡ bị bố mẹ phát hiện)."
      },
      {
        "id": "jlpt-n2-mononara-10",
        "type": "order",
        "prompt": "Sắp xếp: Nếu tự mình làm được thì đã tự làm từ lâu rồi.",
        "options": [
          "自分で",
          "やれるものなら",
          "とっくに",
          "やっています"
        ],
        "answer": "自分でやれるものならとっくにやっています",
        "explanation": "Trật tự: Chủ thể + V khả năng + ものなら + Đã làm từ lâu."
      }
    ]
  },
  {
    "id": "jlpt-n2-kanenai",
    "pattern": "〜かねない・かねる",
    "title": "Có nguy cơ dẫn đến hậu quả xấu / Khó lòng có thể làm được",
    "level": "N2",
    "position": 326,
    "meaning": "【Dạng 1】Cảnh báo nguy cơ tiềm ẩn rất dễ dẫn tới sự cố đáng tiếc nếu cứ kéo dài (〜かねない)\n【Dạng 2】Từ chối khéo léo, giữ thể diện cho đối phương khi không thể nhận lời hay đáp ứng (〜かねる)",
    "formation": "【Dạng 1】V thân ます + かねない\n【Dạng 2】V thân ます + かねる (dạng lịch sự: かねます)",
    "explanation": "Hai hình thức chỉ lệch nhau một chữ nhưng mang mục đích hoàn toàn trái ngược: khi lo ngại một sơ suất nhỏ có thể gây ra tai nạn hay hiểu nhầm lớn, bạn dùng かねない để nhắc nhở; còn khi buộc phải khước từ yêu cầu của khách hay đối tác thật nhã nhặn trong công việc, bạn dùng かねる.",
    "notes": "Chú thích phân biệt:\n- かねない: Hình thức có ない nhưng mang ý nghĩa KHẲNG ĐỊNH (rất có thể sẽ...).\n- かねる: Mang ý nghĩa PHỦ ĐỊNH (không thể làm được...). Tránh hiểu lầm ngược nghĩa!",
    "mistake": "Cảnh báo lỗi: Tuyệt đối không dùng かねない cho kết quả tốt đẹp (sai: 合格しかねない, đúng: 合格するかもしれない).",
    "related": [
      "bridge-n2-40",
      "bridge-n2-41",
      "jlpt-n5-kamoshirenai"
    ],
    "examples": [
      {
        "ja": "曖昧な表現のまま契約書を出せば、後で大きな誤解を招きかねません。",
        "kana": "あいまいなひょうげんのままけいやくしょをだせば、あとでおおきなごかいをまねきかねません。",
        "vi": "Cứ để câu chữ mập mờ như vậy mà gửi hợp đồng đi thì về sau rất dễ gây hiểu lầm lớn đấy.",
        "readings": {
          "曖昧": "あいまい",
          "表現": "ひょうげん",
          "契約書": "けいやくしょ",
          "出せば": "だせば",
          "後": "あと",
          "大きな": "おおきな",
          "誤解": "ごかい",
          "招き": "まねき"
        }
      },
      {
        "ja": "申し訳ございませんが、割引券の併用はお受けいたしかねます。",
        "kana": "もうしわけございませんが、わりびきけんのへいようはおうけいたしかねます。",
        "vi": "Thành thật xin lỗi quý khách, chúng tôi không thể áp dụng gộp nhiều phiếu giảm giá cùng lúc ạ.",
        "readings": {
          "申し訳": "もうしわけ",
          "割引券": "わりびきけん",
          "併用": "へいよう",
          "受け": "うけ"
        }
      },
      {
        "ja": "個人の連絡先については、担当外の私からはお答えしかねます。",
        "kana": "こじんのれんらくさきについては、たんとうがいのわたしからはおこたえしかねます。",
        "vi": "Về thông tin liên hệ cá nhân, ở vị trí không phụ trách mảng này tôi xin phép khó lòng cung cấp được.",
        "readings": {
          "個人": "こじん",
          "連絡先": "れんらくさき",
          "担当外": "たんとうがい",
          "私": "わたし",
          "答え": "こたえ"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-kanenai-1",
        "type": "choice",
        "prompt": "スピードを出しすぎると、大事故になり ___ 。",
        "options": [
          "かねない",
          "かねる",
          "得ない",
          "すぎない"
        ],
        "answer": "かねない",
        "explanation": "Nguy cơ xấu xảy ra: V thân ます + かねない: なりかねない."
      },
      {
        "id": "jlpt-n2-kanenai-2",
        "type": "fill",
        "prompt": "Điền đuôi từ chối khéo: 個人情報はお教えし ___ ます。",
        "answer": "かね",
        "explanation": "Khó lòng có thể tiết lộ: お教えしかねます."
      },
      {
        "id": "jlpt-n2-kanenai-3",
        "type": "order",
        "prompt": "Sắp xếp: Thức khuya liên tục có thể gây hại cho sức khỏe.",
        "options": [
          "無理を続けると",
          "体を",
          "壊しかね",
          "ません"
        ],
        "answer": "無理を続けると体を壊しかねません",
        "explanation": "Trật tự: Điều kiện + Tân ngữ + V thân ます + かねません."
      },
      {
        "id": "jlpt-n2-kanenai-4",
        "type": "choice",
        "prompt": "その件につきましては、私の一存では決め ___ ます。",
        "options": [
          "かね",
          "かねない",
          "得",
          "すぎ"
        ],
        "answer": "かね",
        "explanation": "Không thể tự quyết định được: 決めかねます."
      },
      {
        "id": "jlpt-n2-kanenai-5",
        "type": "fill",
        "prompt": "Điền từ cảnh báo nguy cơ: 休まず働くと倒れ ___ ない。",
        "answer": "かね",
        "explanation": "Vます + かねない: 倒れかねない (có nguy cơ ngất xỉu/gục ngã)."
      },
      {
        "id": "jlpt-n2-kanenai-6",
        "type": "choice",
        "prompt": "あんな無責任な人なら、約束を ___ かねない。",
        "options": [
          "破り",
          "破る",
          "破って",
          "破った"
        ],
        "answer": "破り",
        "explanation": "V thân ます + かねない: 破りかねない."
      },
      {
        "id": "jlpt-n2-kanenai-7",
        "type": "order",
        "prompt": "Sắp xếp: Tôi khó lòng có thể tán thành đề xuất đó.",
        "options": [
          "そのご提案には",
          "賛成",
          "しかね",
          "ます"
        ],
        "answer": "そのご提案には賛成しかねます",
        "explanation": "Trật tự: Đối tượng + Danh từ する dạng ます + かねます."
      },
      {
        "id": "jlpt-n2-kanenai-8",
        "type": "choice",
        "prompt": "ちょっとした油断が、取り返しのつかない事態を ___ かねない。",
        "options": [
          "招き",
          "招く",
          "招いて",
          "招いた"
        ],
        "answer": "招き",
        "explanation": "V thân ます + かねない: 招きかねない (rất dễ rước lấy hậu quả)."
      },
      {
        "id": "jlpt-n2-kanenai-9",
        "type": "fill",
        "prompt": "Điền từ: 彼の秘密をばらしかね ___ 。（có nguy cơ）",
        "answer": "ない",
        "explanation": "Đuôi phủ định biểu thị khẳng định nguy cơ: かねない."
      },
      {
        "id": "jlpt-n2-kanenai-10",
        "type": "order",
        "prompt": "Sắp xếp: Trực giác mách bảo việc này rất dễ bị phát hiện.",
        "options": [
          "この秘密は",
          "誰かに",
          "知られ",
          "かねない"
        ],
        "answer": "この秘密は誰かに知られかねない",
        "explanation": "Trật tự: Chủ ngữ + Ai đó + Bị động Vます + かねない."
      }
    ]
  },
  {
    "id": "jlpt-n2-zarwoenai",
    "pattern": "〜ざるを得ない",
    "title": "Buộc lòng phải làm (dù không muốn)",
    "level": "N2",
    "position": 327,
    "meaning": "【Dạng 1】Thừa nhận tình thế ép buộc khiến bản thân hay tổ chức đành phải chọn giải pháp chẳng đặng đừng dù không hề muốn",
    "formation": "V thể ない bỏ ない + ざるを得ない\n* Ngoại lệ đặc biệt: する → せざるを得ない",
    "explanation": "Dùng khi báo cáo hay giải thích một quyết định khó khăn: không phải bạn thích thú gì chuyện hủy hẹn, tăng giá hay đóng cửa sớm, nhưng vì hoàn cảnh khách quan ép sát đường cùng nên không thể không làm vậy.",
    "notes": "Chú thích phân biệt:\n- 〜ざるを得ない: Văn viết trang trọng, thể hiện sự miễn cưỡng nội tâm trước tình thế khách quan.\n- 〜なければならない: Nghĩa vụ, bổn phận thông thường cần làm.",
    "mistake": "Cảnh báo lỗi: Động từ nhóm 3 する bắt buộc chuyển thành せざるを得ない (tuyệt đối không nói しざるを得ない).",
    "related": [
      "bridge-n2-41",
      "bridge-n3-23"
    ],
    "examples": [
      {
        "ja": "人件費と輸送コストの急騰により、来月から配達料を値上げせざるを得なくなりました。",
        "kana": "じんけんひとゆそうこすとのきゅうとうにより、らいげつからはいたつりょうをねあげせざるをえなくなりました。",
        "vi": "Do chi phí nhân công và vận chuyển tăng vọt, từ tháng sau chúng tôi đành phải tăng phí giao hàng.",
        "readings": {
          "人件費": "じんけんひ",
          "輸送": "ゆそう",
          "急騰": "きゅうとう",
          "来月": "らいげつ",
          "配達料": "はいたつりょう",
          "値上げ": "ねあげ",
          "得なく": "えなく"
        }
      },
      {
        "ja": "ここまで深刻な不具合が見つかった以上、製品の出荷を一時停止せざるを得ない。",
        "kana": "ここまでしんこくなふぐあいがみつかったいじょう、せいひんのしゅっかをいちじていしせざるをえない。",
        "vi": "Một khi đã phát hiện lỗi nghiêm trọng tới mức này, chúng tôi buộc phải tạm ngưng xuất xưởng sản phẩm.",
        "readings": {
          "深刻": "しんこく",
          "不具合": "ふぐあい",
          "見つかった": "みつかった",
          "以上": "いじょう",
          "製品": "せいひん",
          "出荷": "しゅっか",
          "一時停止": "いちじていし",
          "得ない": "えない"
        }
      },
      {
        "ja": "長らく親しまれてきた駅前の書店も、建物の老朽化で閉店せざるを得なくなったそうです。",
        "kana": "ながらくしたしまれてきたえきまえのしょてんも、たてもののろうきゅうかでへいてんせざるをえなくなったそうです。",
        "vi": "Nghe đâu hiệu sách trước ga gắn bó với bao người bấy lâu nay cũng đành phải đóng cửa vì tòa nhà xuống cấp quá rồi.",
        "readings": {
          "長らく": "ながらく",
          "親しまれて": "したしまれて",
          "駅前": "えきまえ",
          "書店": "しょてん",
          "建物": "たてもの",
          "老朽化": "ろうきゅうか",
          "閉店": "へいてん",
          "得なく": "えなく"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-zarwoenai-1",
        "type": "choice",
        "prompt": "上司の命令なので、残業 ___ を得ない。",
        "options": [
          "せざる",
          "しざる",
          "させざる",
          "されざる"
        ],
        "answer": "せざる",
        "explanation": "Động từ する biến đổi đặc biệt: せざるを得ない."
      },
      {
        "id": "jlpt-n2-zarwoenai-2",
        "type": "fill",
        "prompt": "Điền phần cấu trúc còn thiếu: 事情を説明して謝罪せざるを ___ 。",
        "answer": "得ない",
        "explanation": "Cấu trúc đành phải: せざるを + 得ない."
      },
      {
        "id": "jlpt-n2-zarwoenai-3",
        "type": "order",
        "prompt": "Sắp xếp: Đành phải đồng ý với ý kiến của họ.",
        "options": [
          "彼らの提案に",
          "賛成せざる",
          "を",
          "得ませんでした"
        ],
        "answer": "彼らの提案に賛成せざるを得ませんでした",
        "explanation": "Trật tự: Đối tượng + Vせざる + を + 得ませんでした."
      },
      {
        "id": "jlpt-n2-zarwoenai-4",
        "type": "choice",
        "prompt": "これだけ反対意見が多いなら、計画を変更せざるを ___ 。",
        "options": [
          "得ない",
          "かねない",
          "たまらない",
          "ならない"
        ],
        "answer": "得ない",
        "explanation": "Buộc phải thay đổi: 変更せざるを得ない."
      },
      {
        "id": "jlpt-n2-zarwoenai-5",
        "type": "fill",
        "prompt": "Điền thể chia của 言う: 真実を ___ ざるを得なかった。",
        "answer": "言わ",
        "explanation": "言う → 言わない → 言わざるを得ない."
      },
      {
        "id": "jlpt-n2-zarwoenai-6",
        "type": "choice",
        "prompt": "資金不足のため、事業を ___ せざるを得ない。",
        "options": [
          "縮小",
          "縮小し",
          "縮小する",
          "縮小して"
        ],
        "answer": "縮小",
        "explanation": "Danh từ Hán tự ghép trực tiếp với せざるを得ない: 縮小せざるを得ない."
      },
      {
        "id": "jlpt-n2-zarwoenai-7",
        "type": "order",
        "prompt": "Sắp xếp: Trước tình hình này, tôi buộc lòng phải nhận lỗi.",
        "options": [
          "自分の責任を",
          "認めざる",
          "を",
          "得ない"
        ],
        "answer": "自分の責任を認めざるを得ない",
        "explanation": "Trật tự: Trách nhiệm + 認めざる + を + 得ない."
      },
      {
        "id": "jlpt-n2-zarwoenai-8",
        "type": "choice",
        "prompt": "雨が激しくなったので、試合は ___ せざるを得ない。",
        "options": [
          "延期",
          "延期し",
          "延期する",
          "延期して"
        ],
        "answer": "延期",
        "explanation": "延期せざるを得ない: Buộc lòng phải hoãn."
      },
      {
        "id": "jlpt-n2-zarwoenai-9",
        "type": "fill",
        "prompt": "Điền thể chia của 行く: 代表として私が ___ ざるを得ない。",
        "answer": "行か",
        "explanation": "行く → 行かない → 行かざるを得ない."
      },
      {
        "id": "jlpt-n2-zarwoenai-10",
        "type": "order",
        "prompt": "Sắp xếp: Chúng tôi đành phải rút lui khỏi dự án.",
        "options": [
          "プロジェクトから",
          "撤退せざる",
          "を",
          "得なくなった"
        ],
        "answer": "プロジェクトから撤退せざるを得なくなった",
        "explanation": "Trật tự: Dự án + 撤退せざる + を + 得なくなった."
      }
    ]
  },
  {
    "id": "jlpt-n2-nitomonatte",
    "pattern": "〜に伴って・とともに",
    "title": "Kéo theo sự biến đổi / Cùng với sự thay đổi của",
    "level": "N2",
    "position": 328,
    "meaning": "【Dạng 1】Giải thích một biến chuyển quy mô lớn hay sự kiện mới đã kéo theo hệ quả tất yếu đi kèm phía sau (〜に伴って)\n【Dạng 2】Gọi tên các chi phí, rủi ro hay thay đổi phát sinh đính kèm theo một hoạt động (〜に伴う + N)",
    "formation": "【Dạng 1】V từ điển / N + に伴って / に伴い (văn viết)\n【Dạng 2】V từ điển / N + に伴う + Danh từ",
    "explanation": "Thường gặp trong báo chí, thông báo công ty hoặc bài viết phân tích xu hướng: giúp người đọc thấy rõ mối dây liên hệ kéo theo giữa một sự kiện lớn (mở rộng chi nhánh, nâng cấp phần mềm, biến đổi khí hậu) với những hệ lụy hay thay đổi đi kèm.",
    "notes": "Chú thích phân biệt:\n- 〜に伴って: Biến đổi xã hội, quy mô lớn, tính nhân quả và hệ quả hệ thống sâu rộng.\n- 〜につれて: Sự biến đổi tỉ lệ thuận hai chiều mang tính tự nhiên thường ngày (VD: Trời càng tối thì càng lạnh).",
    "mistake": "Cảnh báo lỗi: Bổ nghĩa cho danh từ bắt buộc chia thành に伴う (VD: 開発に伴う環境破壊, sai: 開発に伴って環境破壊).",
    "related": [
      "bridge-n2-35",
      "jlpt-n3-totomoni",
      "jlpt-n3-nitsurete"
    ],
    "examples": [
      {
        "ja": "スマートフォンの普及に伴って、街角の公衆電話は急速に姿を消しました。",
        "kana": "すまーとふぉんのふきゅうにともなって、まちかどのこうしゅうでんわはきゅうそくにすがたをけしました。",
        "vi": "Cùng với sự phổ cập của điện thoại thông minh, các bốt điện thoại công cộng góc phố biến mất nhanh chóng.",
        "readings": {
          "普及": "ふきゅう",
          "伴って": "ともなって",
          "街角": "まちかど",
          "公衆電話": "こうしゅうでんわ",
          "急速": "きゅうそく",
          "姿": "すがた",
          "消しました": "けしました"
        }
      },
      {
        "ja": "新幹線の延伸に伴い、これまで行きにくかった観光地へのアクセスが劇的に改善されました。",
        "kana": "しんかんせんのえんしんにともない、これまでいきにくかったかんこうちへのあくせすがげきてきにかいぜんされました。",
        "vi": "Đi kèm với việc kéo dài tuyến tàu cao tốc, đường đi tới các điểm du lịch từng khó tiếp cận đã thuận tiện hơn hẳn.",
        "readings": {
          "新幹線": "しんかんせん",
          "延伸": "えんしん",
          "伴い": "ともない",
          "行きにくかった": "いきにくかった",
          "観光地": "かんこうち",
          "劇的": "げきてき",
          "改善": "かいぜん"
        }
      },
      {
        "ja": "システムの仕様変更に伴う追加作業は、来週の金曜日までに完了する予定です。",
        "kana": "しすてむのしようへんこうにともなうついかさぎょうは、らいしゅうのきんようびまでにかんりょうするよていです。",
        "vi": "Các phần việc phát sinh đi kèm đợt chỉnh sửa thông số hệ thống dự kiến sẽ hoàn tất vào thứ Sáu tuần tới.",
        "readings": {
          "仕様変更": "しようへんこう",
          "伴う": "ともなう",
          "追加作業": "ついかさぎょう",
          "来週": "らいしゅう",
          "金曜日": "きんようび",
          "完了": "かんりょう",
          "予定": "よてい"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-nitomonatte-1",
        "type": "choice",
        "prompt": "都市の開発に ___ 、緑地が減少している。",
        "options": [
          "伴って",
          "向かって",
          "反して",
          "限って"
        ],
        "answer": "伴って",
        "explanation": "Cùng với sự phát triển đô thị: 開発に伴って."
      },
      {
        "id": "jlpt-n2-nitomonatte-2",
        "type": "fill",
        "prompt": "Điền từ bổ nghĩa danh từ: 地球温暖化に伴 ___ 異常気象が増加している。",
        "answer": "う",
        "explanation": "Bổ nghĩa cho 異常気象 (danh từ): に伴う + N."
      },
      {
        "id": "jlpt-n2-nitomonatte-3",
        "type": "order",
        "prompt": "Sắp xếp: Cùng với sự thay đổi thời đại, lối sống cũng thay đổi.",
        "options": [
          "時代の変化に",
          "伴って",
          "生活様式も",
          "変わってきた"
        ],
        "answer": "時代の変化に伴って生活様式も変わってきた",
        "explanation": "Trật tự: Biến đổi vĩ mô + に伴って + Hệ quả thay đổi theo."
      },
      {
        "id": "jlpt-n2-nitomonatte-4",
        "type": "choice",
        "prompt": "円高に ___ 、輸出産業は大打撃を受けた。",
        "options": [
          "伴い",
          "際し",
          "応じ",
          "対し"
        ],
        "answer": "伴い",
        "explanation": "Dạng văn viết báo chí: N + に伴い."
      },
      {
        "id": "jlpt-n2-nitomonatte-5",
        "type": "fill",
        "prompt": "Điền từ còn thiếu: 法律の改正 ___ 伴って、手続きが変わりました。",
        "answer": "に",
        "explanation": "Trợ từ đi với 伴って là に: 改正に伴って."
      },
      {
        "id": "jlpt-n2-nitomonatte-6",
        "type": "choice",
        "prompt": "人口の増加に ___ リスクも増えている。",
        "options": [
          "伴う",
          "伴って",
          "伴い",
          "伴えば"
        ],
        "answer": "伴う",
        "explanation": "Bổ nghĩa cho danh từ リスク: に伴う + N."
      },
      {
        "id": "jlpt-n2-nitomonatte-7",
        "type": "order",
        "prompt": "Sắp xếp: Đi kèm với sự cải cách kỹ thuật là nhiều ngành nghề mới ra đời.",
        "options": [
          "技術革新に",
          "伴い",
          "新しい職業が",
          "生まれた"
        ],
        "answer": "技術革新に伴い新しい職業が生まれた",
        "explanation": "Trật tự: Đột phá công nghệ + に伴い + Nghề nghiệp mới ra đời."
      },
      {
        "id": "jlpt-n2-nitomonatte-8",
        "type": "choice",
        "prompt": "年齢を ___ に伴って、体力が衰えてくる。",
        "options": [
          "重ねる",
          "重ねた",
          "重ねて",
          "重ね"
        ],
        "answer": "重ねる",
        "explanation": "V thể từ điển + に伴って: 重ねるに伴って."
      },
      {
        "id": "jlpt-n2-nitomonatte-9",
        "type": "fill",
        "prompt": "Điền trợ từ: グローバル化 ___ 伴い、英語教育が見直されている。",
        "answer": "に",
        "explanation": "Danh từ + に伴い: グローバル化に伴い."
      },
      {
        "id": "jlpt-n2-nitomonatte-10",
        "type": "order",
        "prompt": "Sắp xếp: Kéo theo sự sụt giảm doanh thu, nhân sự đã bị cắt giảm.",
        "options": [
          "売上の減少に",
          "伴って",
          "人員削減が",
          "行われた"
        ],
        "answer": "売上の減少に伴って人員削減が行われた",
        "explanation": "Trật tự: Giảm doanh số + に伴って + Cắt giảm nhân sự."
      }
    ]
  },
  {
    "id": "jlpt-n2-shidaida",
    "pattern": "〜次第だ・次第で",
    "title": "Tùy thuộc vào / Nguồn cơn sự việc / Ngay sau khi",
    "level": "N2",
    "position": 329,
    "meaning": "【Dạng 1】Chốt rằng kết quả hay đổi mới đều phụ thuộc hoàn toàn vào một yếu tố then chốt (N + 次第だ／次第で)\n【Dạng 2】Hứa hẹn trang trọng trong công việc rằng hễ xong bước trước sẽ làm ngay bước tiếp theo (Vます + 次第)\n【Dạng 3】Chốt câu trình bày đầu đuôi ngọn ngành lý do trong văn bản hay thư từ trang trọng (〜次第です)",
    "formation": "【Dạng 1】N + 次第だ / 次第では\n【Dạng 2】V thân ます + 次第 (vế sau là hành động ý chí của người nói)\n【Dạng 3】Thể thường + 次第です (kết thúc câu trần thuật trang trọng)",
    "explanation": "Mẫu này có ba cách dùng cực kỳ thực tế: khẳng định mọi thứ thành bại nằm ở thái độ hay yếu tố quyết định nào; hẹn đối tác ngay khi hàng về hay có kết quả sẽ báo liền; và kết lại một đoạn giải thích ngọn ngành nguyên nhân trong email công sở cho thật chỉn chu.",
    "notes": "Chú thích phân biệt:\n- N次第: Đi trực tiếp với danh từ, KHÔNG có trợ từ の (nói 努力次第, không nói 努力の次第).\n- Vます次第: Vế sau luôn mang tính ý chí quyết định của người nói (〜します, 〜ご連絡します).",
    "mistake": "Cảnh báo lỗi: Trong Dạng 2 (Vます次第), vế sau không dùng thì quá khứ (không nói 届き次第連絡した, mà phải dùng たら hoặc と).",
    "related": [
      "bridge-n2-38",
      "bridge-n3-17",
      "jlpt-n3-totan"
    ],
    "examples": [
      {
        "ja": "同じ食材を使っていても、火加減と塩の振り方次第で仕上がりがまるで変わります。",
        "kana": "おなじしょくざいをつかっていても、ひかげんとしおのふりかたしだいでしあがりがまるでかわります。",
        "vi": "Cùng một nguyên liệu nhưng tùy vào cách canh lửa và nêm muối mà món ăn ra lò khác hẳn một trời một vực.",
        "readings": {
          "同じ": "おなじ",
          "食材": "しょくざい",
          "使って": "つかって",
          "火加減": "ひかげん",
          "塩": "しお",
          "振り方": "ふりかた",
          "次第": "しだい",
          "仕上がり": "しあがり",
          "変わります": "かわります"
        }
      },
      {
        "ja": "取り寄せ中の部品が倉庫に届き次第、すぐにお客様の修理を再開いたします。",
        "kana": "とりよせちゅうのぶひんがそうこにとどきしだい、すぐにおきゃくさまのしゅうりをさいかいいたします。",
        "vi": "Ngay khi linh kiện đang đặt chuyển về tới kho, chúng tôi sẽ tiến hành sửa chữa tiếp cho quý khách ngay lập tức.",
        "readings": {
          "取り寄せ中": "とりよせちゅう",
          "部品": "ぶひん",
          "倉庫": "そうこ",
          "届き": "とどき",
          "次第": "しだい",
          "お客様": "おきゃくさま",
          "修理": "しゅうり",
          "再開": "さいかい"
        }
      },
      {
        "ja": "この度の納期延期につきまして、現場の事情をご理解いただきたくご連絡した次第です。",
        "kana": "このたびののうきえんきにつきまして、げんばのじじょうをごりかいいただきたくごれんらくしたしだいです。",
        "vi": "Tôi xin phép liên hệ giải thích để quý vị thấu hiểu tình hình thực tế đằng sau việc dời hạn giao hàng đợt này.",
        "readings": {
          "度": "たび",
          "納期延期": "のうきえんき",
          "現場": "げんば",
          "事情": "じじょう",
          "理解": "りかい",
          "連絡": "れんらく",
          "次第": "しだい"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-shidaida-1",
        "type": "choice",
        "prompt": "結果はあなたのやり方 ___ です。",
        "options": [
          "次第",
          "とおり",
          "はず",
          "わけ"
        ],
        "answer": "次第",
        "explanation": "Tùy thuộc vào: N + 次第です: やり方次第です."
      },
      {
        "id": "jlpt-n2-shidaida-2",
        "type": "fill",
        "prompt": "Điền thể đúng của động từ 届く: 荷物が ___ 次第、確認します。",
        "answer": "届き",
        "explanation": "V thân ます + 次第 (ngay sau khi): 届き次第."
      },
      {
        "id": "jlpt-n2-shidaida-3",
        "type": "order",
        "prompt": "Sắp xếp: Tùy theo thời tiết ngày mai mà chuyến đi có thể bị hủy.",
        "options": [
          "明日の天気",
          "次第では",
          "旅行を",
          "中止します"
        ],
        "answer": "明日の天気次第では旅行を中止します",
        "explanation": "Trật tự: N + 次第では + Tân ngữ + V."
      },
      {
        "id": "jlpt-n2-shidaida-4",
        "type": "choice",
        "prompt": "準備が ___ 次第、出発いたします。",
        "options": [
          "でき",
          "できる",
          "できた",
          "できよう"
        ],
        "answer": "でき",
        "explanation": "V thân ます + 次第: でき次第 (ngay sau khi chuẩn bị xong)."
      },
      {
        "id": "jlpt-n2-shidaida-5",
        "type": "fill",
        "prompt": "Điền từ giải thích nguồn cơn: このような事情で遅れた ___ です。",
        "answer": "次第",
        "explanation": "〜次第です: đó là toàn bộ lý do nguồn cơn sự việc."
      },
      {
        "id": "jlpt-n2-shidaida-6",
        "type": "choice",
        "prompt": "考え方 ___ で、人生は楽しくも辛くもなる。",
        "options": [
          "ひとつ",
          "ひとつ次第",
          "ひとり",
          "そのもの"
        ],
        "answer": "ひとつ次第",
        "explanation": "N + ひとつ次第で: chỉ tùy thuộc vào một góc nhìn suy nghĩ."
      },
      {
        "id": "jlpt-n2-shidaida-7",
        "type": "order",
        "prompt": "Sắp xếp: Ngay sau khi họp xong tôi sẽ gọi lại cho anh.",
        "options": [
          "会議が",
          "終わり次第",
          "折り返し",
          "お電話します"
        ],
        "answer": "会議が終わり次第折り返しお電話します",
        "explanation": "Trật tự: Chủ ngữ cuộc họp + Vます次第 + Gọi lại ngay."
      },
      {
        "id": "jlpt-n2-shidaida-8",
        "type": "choice",
        "prompt": "検査の結果 ___ では、入院が必要になるかもしれません。",
        "options": [
          "次第",
          "きり",
          "ばかり",
          "ほど"
        ],
        "answer": "次第",
        "explanation": "N + 次第では: Tùy vào kết quả xét nghiệm."
      },
      {
        "id": "jlpt-n2-shidaida-9",
        "type": "fill",
        "prompt": "Điền thể đúng của 分かる: 状況が ___ 次第、お知らせします。",
        "answer": "分かり",
        "explanation": "V thân ます + 次第: 分かり次第."
      },
      {
        "id": "jlpt-n2-shidaida-10",
        "type": "order",
        "prompt": "Sắp xếp: Thành bại tùy thuộc vào sự cố gắng của bạn.",
        "options": [
          "成功するかどうかは",
          "君の頑張り",
          "次第",
          "だ"
        ],
        "answer": "成功するかどうかは君の頑張り次第だ",
        "explanation": "Trật tự: Thành công hay không + N + 次第だ."
      }
    ]
  },
  {
    "id": "jlpt-n2-amari",
    "pattern": "〜あまり",
    "title": "Vì quá... nên dẫn đến kết quả ngoài ý muốn",
    "level": "N2",
    "position": 330,
    "meaning": "【Dạng 1】Lý giải hành động mất kiểm soát hay sự cố bất ngờ nảy sinh do cảm xúc hay sự nhiệt tâm dâng lên quá mức (Vì quá... nên đâm ra...)",
    "formation": "V thể thường (thường là V thể từ điển hoặc Vた) + あまり\nTính từ い (dạng い hoặc さ) + あまり\nTính từ な + な + あまり\nN + の + あまり",
    "explanation": "Dùng khi bạn muốn kể lại tình huống cảm xúc lấn át lý trí — vì quá xúc động, quá lo lắng hay quá sốt sắng muốn làm cho tốt mà vô tình buột miệng nói hớ, khóc òa lên hay làm hỏng mất việc.",
    "notes": "Chú thích phân biệt:\n- 〜あまり: Đi với các từ chỉ cảm xúc nội tâm sâu sắc (心配, 悲しみ, 緊張, 喜び).\n- 〜すぎて: Khách quan hơn, có thể dùng cho số lượng, độ lớn vật lý (食べすぎた, 飲みすぎた).",
    "mistake": "Cảnh báo lỗi: Danh từ đi trước あまり phải thêm の (VD: 心配のあまり, sai: 心配あまり).",
    "related": [
      "bridge-n2-36",
      "jlpt-n5-sugiru"
    ],
    "examples": [
      {
        "ja": "舞台挨拶で感極まったあまり、用意していた原稿の半分を飛ばしてしまいました。",
        "kana": "ぶたいあいさつでかんきわまったあまり、よういしていたげんこうのはんぶんをとばしてしまいました。",
        "vi": "Lúc chào khán giả trên sân khấu xúc động dâng trào quá mức nên tôi lỡ bỏ sót hẳn nửa bài phát biểu đã chuẩn bị.",
        "readings": {
          "舞台挨拶": "ぶたいあいさつ",
          "感極まった": "かんきわまった",
          "用意": "ようい",
          "原稿": "げんこう",
          "半分": "はんぶん",
          "飛ばして": "とばして"
        }
      },
      {
        "ja": "早く仕上げたいと焦るあまり、大切なデータの保存ボタンを押さずに閉じてしまった。",
        "kana": "はやくしあげたいとあせるあまり、たいせつなでーたのほぞんぼたんをおさずにとじてしまった。",
        "vi": "Vì nóng lòng muốn làm cho xong nhanh quá nên tôi lỡ tắt phứt cửa sổ mà chưa kịp bấm lưu dữ liệu quan trọng.",
        "readings": {
          "早く": "はやく",
          "仕上げたい": "しあげたい",
          "焦る": "あせる",
          "大切": "たいせつ",
          "保存": "ほぞん",
          "押さずに": "おさずに",
          "閉じて": "とじて"
        }
      },
      {
        "ja": "勝利の喜びのあまり、監督も選手たちもコートの上で抱き合って跳びはねた。",
        "kana": "しょうりのよろこびのあまり、かんとくもせんしゅたちもこーとのうえでだきあってとびはねた。",
        "vi": "Vỡ òa trong niềm vui chiến thắng quá độ, cả huấn luyện viên lẫn các cầu thủ đều ôm chầm lấy nhau nhảy cẫng trên sân.",
        "readings": {
          "勝利": "しょうり",
          "喜び": "よろこび",
          "監督": "かんとく",
          "選手": "せんしゅ",
          "上": "うえ",
          "抱き合って": "だきあって",
          "跳びはねた": "とびはねた"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-amari-1",
        "type": "choice",
        "prompt": "緊張の ___ 、面接で声が震えてしまった。",
        "options": [
          "あまり",
          "おかげ",
          "せいで",
          "とおり"
        ],
        "answer": "あまり",
        "explanation": "Cảm xúc cực độ dẫn đến mất tự chủ: N + のあまり: 緊張のあまり."
      },
      {
        "id": "jlpt-n2-amari-2",
        "type": "fill",
        "prompt": "Điền trợ từ liên kết danh từ: 怒り ___ あまり、我を忘れて怒鳴ってしまった。",
        "answer": "の",
        "explanation": "N + の + あまり: 怒りのあまり (vì quá giận dữ)."
      },
      {
        "id": "jlpt-n2-amari-3",
        "type": "order",
        "prompt": "Sắp xếp: Vì quá vội vàng nên tôi đã bỏ quên ví tiền.",
        "options": [
          "急ぐ",
          "あまり",
          "財布を忘れて",
          "出かけてしまった"
        ],
        "answer": "急ぐあまり財布を忘れて出かけてしまった",
        "explanation": "Trật tự: V từ điển + あまり + Hệ quả sơ suất."
      },
      {
        "id": "jlpt-n2-amari-4",
        "type": "choice",
        "prompt": "驚きのあまり、言葉が ___ 。",
        "options": [
          "出なかった",
          "出た",
          "出そうだった",
          "出ている"
        ],
        "answer": "出なかった",
        "explanation": "Vì quá kinh ngạc nên không thốt nên lời: 言葉が出なかった."
      },
      {
        "id": "jlpt-n2-amari-5",
        "type": "fill",
        "prompt": "Điền từ nối tính từ đuôi な: 彼女は熱心 ___ あまり、周りが見えなくなっている。",
        "answer": "な",
        "explanation": "Tính từ な + な + あまり: 熱心なあまり."
      },
      {
        "id": "jlpt-n2-amari-6",
        "type": "choice",
        "prompt": "子供を愛する ___ 、厳しくしすぎてしまった。",
        "options": [
          "あまり",
          "ゆえに",
          "せいで",
          "わりに"
        ],
        "answer": "あまり",
        "explanation": "V từ điển + あまり: 愛するあまり (vì quá thương yêu con)."
      },
      {
        "id": "jlpt-n2-amari-7",
        "type": "order",
        "prompt": "Sắp xếp: Vì quá đau đớn tôi đã không thể đứng dậy được.",
        "options": [
          "痛みのあまり",
          "その場に",
          "倒れ込んで",
          "しまった"
        ],
        "answer": "痛みのあまりその場に倒れ込んでしまった",
        "explanation": "Trật tự: Cảm xúc thể xác + のあまり + Gục ngã tại chỗ."
      },
      {
        "id": "jlpt-n2-amari-8",
        "type": "choice",
        "prompt": "悲しみの ___ 、食事も喉を通らない。",
        "options": [
          "あまり",
          "かぎり",
          "ところ",
          "しだい"
        ],
        "answer": "あまり",
        "explanation": "悲しみのあまり: vì quá đau buồn nuốt cơm không trôi."
      },
      {
        "id": "jlpt-n2-amari-9",
        "type": "fill",
        "prompt": "Điền từ: 働きすぎた ___ 、体を壊して入院した。",
        "answer": "あまり",
        "explanation": "Vた + あまり: 働きすぎたあまり (vì làm việc quá kiệt sức)."
      },
      {
        "id": "jlpt-n2-amari-10",
        "type": "order",
        "prompt": "Sắp xếp: Vì quá sốc tôi không nói được lời nào.",
        "options": [
          "ショックの",
          "あまり",
          "一言も",
          "話せなかった"
        ],
        "answer": "ショックのあまり一言も話せなかった",
        "explanation": "Trật tự: N + のあまり + Không nói được lời nào."
      }
    ]
  },
  {
    "id": "jlpt-n2-ijuuwa",
    "pattern": "〜以上・以上は",
    "title": "Một khi đã... thì đương nhiên phải",
    "level": "N2",
    "position": 331,
    "meaning": "【Dạng 1】Khẳng định trách nhiệm, kỷ luật hay quyết tâm không lùi bước một khi đã nhận lời hay giữ cương vị đó (Một khi đã... thì phải...)",
    "formation": "V thể thường (thường là V từ điển hoặc Vた) + 以上(は)\nN + である + 以上(は)",
    "explanation": "Dùng để tự lên dây cót tinh thần hoặc nhắc nhở nghiêm túc người trong cuộc: khi tiền đề đã chốt rồi (đã đăng ký thi, đã nhận tiền cọc, đã làm trưởng nhóm) thì tự khắc phải gánh lấy trách nhiệm tương xứng chứ không thể làm qua loa.",
    "notes": "Chú thích phân biệt:\n- 〜以上: Vế sau luôn đi kèm các dạng mệnh lệnh, nghĩa vụ, khuyên bảo: 〜べきだ, 〜なければならない, 〜つもりだ, 〜てください.\n- 〜からには: Đồng nghĩa nhưng mang sắc thái ý chí cá nhân quyết liệt hơn.",
    "mistake": "Cảnh báo lỗi: Vế sau không dùng câu chỉ khả năng thông thường hoặc quá khứ trần thuật không có ý chí.",
    "related": [
      "bridge-n2-32",
      "jlpt-n2-bekida"
    ],
    "examples": [
      {
        "ja": "お金をいただいてプロとして舞台に立つ以上は、体調管理も仕事のうちです。",
        "kana": "おかねをいただいてぷろとしてぶたいにたついじょうは、たいちょうかんりもしごとのうちです。",
        "vi": "Một khi đã nhận thù lao bước lên sân khấu với tư cách chuyên nghiệp thì việc giữ gìn sức khỏe cũng là một phần trách nhiệm.",
        "readings": {
          "金": "かね",
          "舞台": "ぶたい",
          "立つ": "たつ",
          "以上": "いじょう",
          "体調管理": "たいちょうかんり",
          "仕事": "しごと"
        }
      },
      {
        "ja": "公道で車を運転する以上、交通ルールとマナーを徹底して守る義務があります。",
        "kana": "こうどうでくるまをうんてんするいじょう、こうつうるーるとまなーをてっていしてまもるぎむがあります。",
        "vi": "Một khi đã cầm lái ra đường công cộng thì ai cũng có nghĩa vụ tuân thủ nghiêm ngặt luật và văn hóa giao thông.",
        "readings": {
          "公道": "こうどう",
          "車": "くるま",
          "運転": "うんてん",
          "以上": "いじょう",
          "交通": "こうつう",
          "徹底": "てってい",
          "守る": "まもる",
          "義務": "ぎむ"
        }
      },
      {
        "ja": "このプロジェクトに参加すると決めた以上は、最後まで知恵を出し合おう。",
        "kana": "このぷろじぇくとにさんかするときめたいじょうは、さいごまでちえをだしあおう。",
        "vi": "Đã xác định tham gia dự án này rồi thì anh em mình cùng dốc sức hiến kế tới phút chót đi!",
        "readings": {
          "参加": "さんか",
          "決めた": "きめた",
          "以上": "いじょう",
          "最後": "さいご",
          "知恵": "ちえ",
          "出し合おう": "だしあおう"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-ijuuwa-1",
        "type": "choice",
        "prompt": "自分で決めた ___ 、途中で諦めるわけにはいかない。",
        "options": [
          "以上は",
          "あまりは",
          "くせには",
          "わりに"
        ],
        "answer": "以上は",
        "explanation": "Một khi đã tự quyết định: Vた + 以上は."
      },
      {
        "id": "jlpt-n2-ijuuwa-2",
        "type": "fill",
        "prompt": "Điền dạng liên kết danh từ: プロ ___ ある以上、最高のパフォーマンスを見せるべきだ。",
        "answer": "で",
        "explanation": "N + である + 以上: プロである以上."
      },
      {
        "id": "jlpt-n2-ijuuwa-3",
        "type": "order",
        "prompt": "Sắp xếp: Một khi đã tham gia trận đấu thì tôi muốn giành chiến thắng.",
        "options": [
          "試合に出る",
          "以上は",
          "絶対に",
          "勝ちたいです"
        ],
        "answer": "試合に出る以上は絶対に勝ちたいです",
        "explanation": "Trật tự: Tiền đề quyết tâm + 以上は + Ý chí mãnh liệt."
      },
      {
        "id": "jlpt-n2-ijuuwa-4",
        "type": "choice",
        "prompt": "契約を結んだ ___ 、条件を守る義務がある。",
        "options": [
          "以上",
          "ばかり",
          "ところ",
          "ほど"
        ],
        "answer": "以上",
        "explanation": "Một khi đã ký kết hợp đồng: 結んだ以上."
      },
      {
        "id": "jlpt-n2-ijuuwa-5",
        "type": "fill",
        "prompt": "Điền từ: 日本に住んでいる ___ は、日本の法律を守るべきだ。",
        "answer": "以上",
        "explanation": "V thể thường + 以上は: 住んでいる以上は."
      },
      {
        "id": "jlpt-n2-ijuuwa-6",
        "type": "choice",
        "prompt": "お金を払った以上、___ サービスを受ける権利がある。",
        "options": [
          "きちんとした",
          "きちんとして",
          "きちんと",
          "きちんとな"
        ],
        "answer": "きちんとした",
        "explanation": "Một khi đã trả tiền thì có quyền nhận dịch vụ đàng hoàng."
      },
      {
        "id": "jlpt-n2-ijuuwa-7",
        "type": "order",
        "prompt": "Sắp xếp: Một khi đã nhận tiền lương thì hãy làm việc nghiêm túc.",
        "options": [
          "給料をもらっている",
          "以上は",
          "真面目に",
          "働いてください"
        ],
        "answer": "給料をもらっている以上は真面目に働いてください",
        "explanation": "Trật tự: Tiền đề nhận lương + 以上は + Yêu cầu nghiêm túc."
      },
      {
        "id": "jlpt-n2-ijuuwa-8",
        "type": "choice",
        "prompt": "リーダーに選ばれた以上、全力を ___ つもりです。",
        "options": [
          "尽くす",
          "尽くした",
          "尽くして",
          "尽くそう"
        ],
        "answer": "尽くす",
        "explanation": "V từ điển + つもり: 全力を尽くすつもりです."
      },
      {
        "id": "jlpt-n2-ijuuwa-9",
        "type": "fill",
        "prompt": "Điền thể chia của 始める: ___ 以上は、最後まで続けなさい。",
        "answer": "始めた",
        "explanation": "Vた + 以上は: 始めた以上は (một khi đã bắt đầu làm)."
      },
      {
        "id": "jlpt-n2-ijuuwa-10",
        "type": "order",
        "prompt": "Sắp xếp: Một khi đã biết rõ thì không thể vờ như không biết.",
        "options": [
          "真相を知った",
          "以上",
          "黙っている",
          "わけにはいかない"
        ],
        "answer": "真相を知った以上黙っているわけにはいかない",
        "explanation": "Trật tự: Biết chân tướng + 以上 + Không thể im lặng."
      }
    ]
  },
  {
    "id": "jlpt-n2-kawari-ni",
    "pattern": "〜代わりに",
    "title": "Thay vì / Đổi lại, bù lại",
    "level": "N2",
    "position": 332,
    "meaning": "【Dạng 1】Chọn phương án khác thế chỗ hay đứng ra làm thay cho một người đang vắng mặt (Thay vì..., thay cho...)\n【Dạng 2】Cân bằng bù trừ có qua có lại giữa cái được và cái phải đánh đổi (Đổi lại..., bù lại...)",
    "formation": "【Dạng 1】V từ điển + 代わりに / N + の代わりに\n【Dạng 2】Thể thường (V/A/N) + 代わりに (Aな + な / N + の)",
    "explanation": "Giúp bạn diễn đạt trọn vẹn chuyện thế chỗ hoặc đánh đổi công bằng trong cuộc sống: khi muốn đổi cách làm (đi tàu thay vì lái xe), làm giúp người ốm một ca trực, hay trao đổi lợi thế với nhau (giá rẻ nhưng bù lại ít tính năng).",
    "notes": "Chú thích phân biệt:\n- Nの代わりに: Thay cho người đó (người khác làm đại diện).\n- 〜にかわって: Mang tính chính thức, văn phong trang trọng hơn trong thông báo công ty.",
    "mistake": "Cảnh báo lỗi: Trong Dạng 2 (bù trừ), hai vế phải có tính chất tương phản hai mặt (được mặt này mất mặt kia).",
    "related": [
      "bridge-n2-31",
      "mnn-40"
    ],
    "examples": [
      {
        "ja": "急に出張が入った同僚の代わりに、今夜の夜勤シフトに入ることにしました。",
        "kana": "きゅうにしゅっちょうがはいったどうりょうのかわりに、こんやのやきんしふとにはいることにしました。",
        "vi": "Tôi nhận trực ca đêm nay thay cho đồng nghiệp vừa bị điều đi công tác đột xuất.",
        "readings": {
          "急": "きゅう",
          "出張": "しゅっちょう",
          "入った": "はいった",
          "同僚": "どうりょう",
          "代わり": "かわり",
          "今夜": "こんや",
          "夜勤": "やきん",
          "入る": "はいる"
        }
      },
      {
        "ja": "日曜日に出勤した代わりに、来週の水曜日は丸一日休ませてもらいます。",
        "kana": "にちようびにしゅっきんしたかわりに、らいしゅうのみずようびはまるいちにちやすませてもらいます。",
        "vi": "Đổi lại việc đi làm ngày Chủ nhật, thứ Tư tuần sau tôi xin phép nghỉ trọn một ngày.",
        "readings": {
          "日曜日": "にちようび",
          "出勤": "しゅっきん",
          "代わり": "かわり",
          "来週": "らいしゅう",
          "水曜日": "みずようび",
          "丸一日": "まるいちにち",
          "休ませて": "やすませて"
        }
      },
      {
        "ja": "このノートパソコンは本体がずっしり重い代わりに、作業処理が驚くほど高速です。",
        "kana": "こののーとぱそこんはほんたいがずっしりおもいかわりに、さぎょうしょりがおどろくほどこうそくです。",
        "vi": "Chiếc laptop này thân máy hơi nặng tay thật, nhưng bù lại tốc độ xử lý công việc nhanh đến kinh ngạc.",
        "readings": {
          "本体": "ほんたい",
          "重い": "おもい",
          "代わり": "かわり",
          "作業処理": "さぎょうしょり",
          "驚く": "おどろく",
          "高速": "こうそく"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-kawari-ni-1",
        "type": "choice",
        "prompt": "私が出席できないので、田中さんに ___ 出席してもらいます。",
        "options": [
          "代わりに",
          "あまりに",
          "くせに",
          "とおりに"
        ],
        "answer": "代わりに",
        "explanation": "Thay thế người đại diện: 代わりに出席してもらいます."
      },
      {
        "id": "jlpt-n2-kawari-ni-2",
        "type": "fill",
        "prompt": "Điền trợ từ nối danh từ: 車 ___ 代わりに自転車で通勤しています。",
        "answer": "の",
        "explanation": "N + の + 代わりに: 車の代わりに (thay vì đi ô tô)."
      },
      {
        "id": "jlpt-n2-kawari-ni-3",
        "type": "order",
        "prompt": "Sắp xếp: Công việc này tự do nhưng đổi lại thu nhập không ổn định.",
        "options": [
          "自由な",
          "代わりに",
          "収入が",
          "不安定です"
        ],
        "answer": "自由な代わりに収入が不安定です",
        "explanation": "Trật tự: Tính từ な + 代わりに + Hệ quả bù trừ."
      },
      {
        "id": "jlpt-n2-kawari-ni-4",
        "type": "choice",
        "prompt": "映画を見に行く代わりに、家で本を ___ ことにした。",
        "options": [
          "読む",
          "読んで",
          "読んだ",
          "読もう"
        ],
        "answer": "読む",
        "explanation": "V từ điển + ことにした: 読むことにした."
      },
      {
        "id": "jlpt-n2-kawari-ni-5",
        "type": "fill",
        "prompt": "Điền từ nối tính từ: この仕事は給料が高い ___ 、とても忙しい。",
        "answer": "代わりに",
        "explanation": "Tính từ い + 代わりに: 高い代わりに (lương cao bù lại cực bận)."
      },
      {
        "id": "jlpt-n2-kawari-ni-6",
        "type": "choice",
        "prompt": "食事をおごる ___ 、荷物の運搬を手伝ってくれない？",
        "options": [
          "代わりに",
          "わりに",
          "くせに",
          "あまり"
        ],
        "answer": "代わりに",
        "explanation": "Trao đổi có qua có lại: V từ điển + 代わりに."
      },
      {
        "id": "jlpt-n2-kawari-ni-7",
        "type": "order",
        "prompt": "Sắp xếp: Thay vì mua mới, tôi quyết định đem đi sửa chữa.",
        "options": [
          "新しく買う",
          "代わりに",
          "修理して",
          "使うことにした"
        ],
        "answer": "新しく買う代わりに修理して使うことにした",
        "explanation": "Trật tự: Thay vì mua mới + Sửa chữa để dùng tiếp."
      },
      {
        "id": "jlpt-n2-kawari-ni-8",
        "type": "choice",
        "prompt": "日曜日に出勤した ___ 、月曜日に休みを取った。",
        "options": [
          "代わりに",
          "くせに",
          "あまり",
          "とおり"
        ],
        "answer": "代わりに",
        "explanation": "Nghỉ bù lại ngày đi làm: Vた + 代わりに."
      },
      {
        "id": "jlpt-n2-kawari-ni-9",
        "type": "fill",
        "prompt": "Điền từ: バターの ___ にマーガリンを使う。",
        "answer": "代わり",
        "explanation": "Nの代わりに: thay thế bơ bằng magarine."
      },
      {
        "id": "jlpt-n2-kawari-ni-10",
        "type": "order",
        "prompt": "Sắp xếp: Điện thoại này nhỏ gọn nhưng bù lại màn hình hơi khó nhìn.",
        "options": [
          "コンパクトな",
          "代わりに",
          "画面が",
          "少し見づらい"
        ],
        "answer": "コンパクトな代わりに画面が少し見づらい",
        "explanation": "Trật tự: Ưu điểm + 代わりに + Nhược điểm đánh đổi."
      }
    ]
  },
  {
    "id": "jlpt-n2-kuseni",
    "pattern": "〜くせに",
    "title": "Mặc dù... vậy mà (chỉ trích, mỉa mai, bất mãn)",
    "level": "N2",
    "position": 333,
    "meaning": "【Dạng 1】Châm biếm hoặc trách móc gay gắt khi thấy ai đó nói một đằng làm một nẻo, hay cư xử không xứng với năng lực, thân phận của họ",
    "formation": "Thể thường (V/A/N) + くせに\n- Aな + な + くせに\n- N + の + くせに",
    "explanation": "Khác với のに chỉ mang tâm trạng tiếc nuối trung tính, くせに mang đậm thái độ khó chịu, mỉa mai người trong cuộc — chẳng hạn thấy ai đó lười biếng nhưng lại hay phán xét người khác, hay sợ ma mà cứ ra vẻ gan dạ.",
    "notes": "Chú thích phân biệt:\n- 〜くせに: Luôn chứa hàm ý chỉ trích, coi thường tiêu cực (tuyệt đối không dùng cho lời khen ngợi).\n- 〜のに: Thất vọng, ngạc nhiên trung tính.\n- Chủ ngữ của hai vế trong 〜くせに bắt buộc phải là cùng một người (hoặc cùng một nhóm đối tượng).",
    "mistake": "Cảnh báo lỗi: Không dùng 〜くせに cho chính bản thân mình (sai: 私は知っているくせに言わなかった), trừ trường hợp tự mỉa mai tự ti.",
    "related": [
      "jlpt-n4-noni",
      "bridge-n2-30"
    ],
    "examples": [
      {
        "ja": "一度も料理を作ったことがないくせに、人の味付けにばかりケチをつけます。",
        "kana": "いちどもりょうりをつくったことがないくせに、ひとのあじつけにばかりけちをつけます。",
        "vi": "Chưa tự tay vào bếp nấu nổi một bữa mà lúc nào cũng chê bai cách nêm nếm của người khác.",
        "readings": {
          "一度": "いちど",
          "料理": "りょうり",
          "作った": "つくった",
          "人": "ひと",
          "味付け": "あじつけ"
        }
      },
      {
        "ja": "本当はホラー映画が怖くて見られないくせに、友達の前では平気なふりをしている。",
        "kana": "ほんとうはほらーえいががこわくてみられないくせに、ともだちのまえではへいきなふりをしている。",
        "vi": "Thật ra sợ phim kinh dị đến mức chẳng dám xem đâu, vậy mà trước mặt bạn bè cứ làm bộ tỉnh bơ.",
        "readings": {
          "本当": "ほんとう",
          "映画": "えいが",
          "怖くて": "こわくて",
          "見られない": "みられない",
          "友達": "ともだち",
          "前": "まえ",
          "平気": "へいき"
        }
      },
      {
        "ja": "自分だって締め切りを守れないことが多いくせに、後輩には妙に厳しいんです。",
        "kana": "じぶんだってしめきりをまもれないことがおおいくせに、こうはいにはみょうにきびしいんです。",
        "vi": "Chính bản thân cũng hay trễ hạn suốt vậy mà với đàn em lại khắt khe đến lạ.",
        "readings": {
          "自分": "じぶん",
          "締め切り": "しめきり",
          "守れない": "まもれない",
          "多い": "おおい",
          "後輩": "こうはい",
          "妙": "みょう",
          "厳しい": "きびしい"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-kuseni-1",
        "type": "choice",
        "prompt": "お金がない ___ 、高いブランド品ばかり買っている。",
        "options": [
          "くせに",
          "あまりに",
          "かぎりに",
          "とおりに"
        ],
        "answer": "くせに",
        "explanation": "Trách móc thói tiêu hoang: ない + くせに."
      },
      {
        "id": "jlpt-n2-kuseni-2",
        "type": "fill",
        "prompt": "Điền trợ từ nối danh từ: 男 ___ くせに、そんな些細なことで泣くな。",
        "answer": "の",
        "explanation": "N + の + くせに: 男のくせに (đàn ông con trai mà lại...)."
      },
      {
        "id": "jlpt-n2-kuseni-3",
        "type": "order",
        "prompt": "Sắp xếp: Thừa biết rồi vậy mà cứ giả vờ không biết.",
        "options": [
          "知っている",
          "くせに",
          "知らない",
          "ふりをしている"
        ],
        "answer": "知っているくせに知らないふりをしている",
        "explanation": "Trật tự: Vế thực tế + くせに + Vế giả vờ mỉa mai."
      },
      {
        "id": "jlpt-n2-kuseni-4",
        "type": "choice",
        "prompt": "下手な ___ 、プロぶるなよ。",
        "options": [
          "くせに",
          "わりに",
          "ために",
          "ように"
        ],
        "answer": "くせに",
        "explanation": "Tính từ な + な + くせに: 下手なくせに (dở mà làm vẻ chuyên nghiệp)."
      },
      {
        "id": "jlpt-n2-kuseni-5",
        "type": "fill",
        "prompt": "Điền từ chỉ trích: できると言った ___ 、全然進んでいない。",
        "answer": "くせに",
        "explanation": "Vた + くせに: đã nói là làm được vậy mà."
      },
      {
        "id": "jlpt-n2-kuseni-6",
        "type": "choice",
        "prompt": "若いの ___ 、少し歩いただけで疲れたと言っている。",
        "options": [
          "くせに",
          "あまり",
          "おかげ",
          "とおり"
        ],
        "answer": "くせに",
        "explanation": "Tính từ い + くせに: 若いくせに."
      },
      {
        "id": "jlpt-n2-kuseni-7",
        "type": "order",
        "prompt": "Sắp xếp: Chẳng bao giờ tập luyện vậy mà lúc nào cũng mong thắng.",
        "options": [
          "練習もしない",
          "くせに",
          "勝ちたいだなんて",
          "甘いよ"
        ],
        "answer": "練習もしないくせに勝ちたいだなんて甘いよ",
        "explanation": "Trật tự: Không tập luyện + くせに + Đòi thắng là quá viển vông."
      },
      {
        "id": "jlpt-n2-kuseni-8",
        "type": "choice",
        "prompt": "約束した ___ 、すっぽかすなんてひどい。",
        "options": [
          "くせに",
          "わりに",
          "ために",
          "しだいに"
        ],
        "answer": "くせに",
        "explanation": "Đã hứa thế mà lại cho leo cây: 約束したくせに."
      },
      {
        "id": "jlpt-n2-kuseni-9",
        "type": "fill",
        "prompt": "Điền từ nối: 元気 ___ くせに、病気のふりをして会社を休んだ。",
        "answer": "な",
        "explanation": "Tính từ な + な + くせに: 元気なくせに."
      },
      {
        "id": "jlpt-n2-kuseni-10",
        "type": "order",
        "prompt": "Sắp xếp: Đã không giúp đỡ mà còn đứng cười cợt.",
        "options": [
          "手伝いも",
          "しないくせに",
          "笑って",
          "見ているだけだ"
        ],
        "answer": "手伝いもしないくせに笑って見ているだけだ",
        "explanation": "Trật tự: Không chịu giúp + しないくせに + Đứng cười."
      }
    ]
  },
  {
    "id": "jlpt-n2-kotoni-wa",
    "pattern": "〜ないことには（〜ない）",
    "title": "Nếu không làm... thì không thể",
    "level": "N2",
    "position": 334,
    "meaning": "【Dạng 1】Chốt thẳng điều kiện tiên quyết không thể thiếu: chừng nào bước đầu chưa xong thì đừng hòng làm nổi bước sau",
    "formation": "V1 thể ない + ことには + V2 thể phủ định (〜ない / 〜できない)",
    "explanation": "Dùng để gạt bỏ những tính toán viển vông khi cái gốc còn chưa giải quyết xong — như bảo nhau phải xem tận mắt hợp đồng hay nghe cả hai phía rồi mới kết luận được, nếu chưa có bước đó thì bó tay chịu thua.",
    "notes": "Chú thích phân biệt:\n- 〜ないことには: Vế sau luôn luôn là PHỦ ĐỊNH (〜ない, 〜わからない, 〜始まらない).\n- 〜なければ: Câu điều kiện giả định thông thường, vế sau có thể khẳng định hoặc phủ định.",
    "mistake": "Cảnh báo lỗi: Vế sau không bao giờ dùng câu khẳng định tích cực (sai: 行かないことには分かる, đúng: 行かないことには分からない).",
    "related": [
      "bridge-n2-29",
      "jlpt-n4-ba"
    ],
    "examples": [
      {
        "ja": "双方の言い分をきちんと聞かないことには、どちらに非があるのか判断できません。",
        "kana": "そうほうのいいぶんをきちんときかないことには、どちらにひがあるのかはんだんできません。",
        "vi": "Nếu chưa nghe rõ lý lẽ của cả hai bên thì không thể nào phân định xem lỗi thuộc về phía nào được.",
        "readings": {
          "双方": "そうほう",
          "言い分": "いいぶん",
          "聞かない": "きかない",
          "非": "ひ",
          "判断": "はんだん"
        }
      },
      {
        "ja": "まずは壊れた原因を突き止めないことには、いくら部品を替えてもまた止まりますよ。",
        "kana": "まずはこわれたげんいんをつきとめないことには、いくらぶひんをかえてもまたとまりますよ。",
        "vi": "Trước tiên mà không tìm ra gốc rễ nguyên nhân hỏng hóc thì có thay bao nhiêu linh kiện rồi máy cũng lại tắt ngấm tiếp thôi.",
        "readings": {
          "壊れた": "こわれた",
          "原因": "げんいん",
          "突き止めない": "つきとめない",
          "部品": "ぶひん",
          "替えても": "かえても",
          "止まります": "とまります"
        }
      },
      {
        "ja": "実際に現地へ足を運んでみないことには、職場の本当の雰囲気は掴めないものです。",
        "kana": "じっさいにげんちへあしをはこんでみないことには、しょくばのほんとうのふんいきはつかめないものです。",
        "vi": "Nếu chưa tự mình đặt chân tới tận nơi thì khó lòng cảm nhận được bầu không khí thực sự của nơi làm việc lắm.",
        "readings": {
          "実際": "じっさい",
          "現地": "げんち",
          "足": "あし",
          "運んで": "はこんで",
          "職場": "しょくば",
          "本当": "ほんとう",
          "雰囲気": "ふんいき",
          "掴めない": "つかめない"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-kotoni-wa-1",
        "type": "choice",
        "prompt": "話を聞いて ___ ことには、どちらが正しいか判断できない。",
        "options": [
          "みない",
          "みる",
          "みたら",
          "みれば"
        ],
        "answer": "みない",
        "explanation": "Vない + ことには: みないことには (nếu chưa thử lắng nghe)."
      },
      {
        "id": "jlpt-n2-kotoni-wa-2",
        "type": "fill",
        "prompt": "Điền phần còn thiếu của cấu trúc điều kiện tiên quyết: 書類を提出し ___ ことには、審査は始まりません。",
        "answer": "ない",
        "explanation": "Vない + ことには: 提出しないことには."
      },
      {
        "id": "jlpt-n2-kotoni-wa-3",
        "type": "order",
        "prompt": "Sắp xếp: Nếu chưa ăn thử thì không biết vị ngon hay dở.",
        "options": [
          "食べてみない",
          "ことには",
          "美味しいかどうか",
          "分からない"
        ],
        "answer": "食べてみないことには美味しいかどうか分からない",
        "explanation": "Trật tự: Vない + ことには + Phủ định không biết."
      },
      {
        "id": "jlpt-n2-kotoni-wa-4",
        "type": "choice",
        "prompt": "全員が揃わないことには、会議を ___ 。",
        "options": [
          "始められない",
          "始められる",
          "始める",
          "始めよう"
        ],
        "answer": "始められない",
        "explanation": "Vế sau luôn mang nghĩa phủ định: 始められない."
      },
      {
        "id": "jlpt-n2-kotoni-wa-5",
        "type": "fill",
        "prompt": "Điền từ: 本人に確かめない ___ には、事実が分からない。",
        "answer": "こと",
        "explanation": "Cấu trúc 〜ないことには: 確かめないことには."
      },
      {
        "id": "jlpt-n2-kotoni-wa-6",
        "type": "choice",
        "prompt": "やって ___ ことには、うまくいくかどうか分からないよ。",
        "options": [
          "みない",
          "みる",
          "みて",
          "みた"
        ],
        "answer": "みない",
        "explanation": "やってみないことには: nếu không làm thử thì không biết."
      },
      {
        "id": "jlpt-n2-kotoni-wa-7",
        "type": "order",
        "prompt": "Sắp xếp: Nếu đôi bên chưa đồng ý thì không thể ký kết hợp đồng.",
        "options": [
          "双方が合意しない",
          "ことには",
          "契約を",
          "結べません"
        ],
        "answer": "双方が合意しないことには契約を結べません",
        "explanation": "Trật tự: Điều kiện tiên quyết + ことには + Không thể ký."
      },
      {
        "id": "jlpt-n2-kotoni-wa-8",
        "type": "choice",
        "prompt": "値段を ___ ことには、予算が足りるか判断できない。",
        "options": [
          "聞かない",
          "聞く",
          "聞いて",
          "聞いた"
        ],
        "answer": "聞かない",
        "explanation": "Vない + ことには: 聞かないことには."
      },
      {
        "id": "jlpt-n2-kotoni-wa-9",
        "type": "fill",
        "prompt": "Điền thể đúng của 行く: 現地へ ___ ことには、被害の規模が分からない。",
        "answer": "行かない",
        "explanation": "Vない + ことには: 行かないことには (nếu không đến tận nơi)."
      },
      {
        "id": "jlpt-n2-kotoni-wa-10",
        "type": "order",
        "prompt": "Sắp xếp: Nếu phụ huynh chưa đồng ý thì không thể xuất cảnh.",
        "options": [
          "親の許可を",
          "得ないことには",
          "留学することは",
          "できない"
        ],
        "answer": "親の許可を得ないことには留学することはできない",
        "explanation": "Trật tự: Chưa có phép + 得ないことには + Không thể du học."
      }
    ]
  },
  {
    "id": "jlpt-n2-tamaranai",
    "pattern": "〜てたまらない・てならない",
    "title": "Không chịu nổi / Vô cùng... khôn nguôi",
    "level": "N2",
    "position": 335,
    "meaning": "【Dạng 1】Than thở hay bộc bạch một cảm giác thể xác hoặc ham muốn bức bối đến mức không chịu thấu (〜てたまらない)\n【Dạng 2】Thổ lộ nỗi niềm, suy tư hay dự cảm tự nhiên cứ trỗi dậy dai dẳng trong lòng không dứt được (〜てならない)",
    "formation": "【Dạng 1】Vて / Aくて / Aで + たまらない (たまらなく...)\n【Dạng 2】Vて / Aくて / Aで + ならない (thường đi với động từ cảm xúc, giác quan tự phát: 気になる, 思える, 心配だ)",
    "explanation": "Giúp bạn nhấn mạnh độ mãnh liệt của cảm xúc mà chỉ dùng mỗi từ rất nghe vẫn còn nhạt: chuyện bức bối chân tay như ngứa ngáy, thèm ngủ, sốt ruột muốn mở quà thì dùng てたまらない; còn chuyện băn khoăn lo nghĩ, thấy thương cảm hay linh tính cứ lởn vởn trong đầu thì dùng てならない.",
    "notes": "Chú thích phân biệt:\n- てたまらない: Chứa đựng nhu cầu giải tỏa hành vi tức khắc (đói không chịu nổi, muốn gặp người yêu không chịu nổi).\n- てならない: Tâm trạng tự phát, linh cảm sâu xa (lo lắng cho tương lai của con cái khôn nguôi).",
    "mistake": "Cảnh báo lỗi: Không dùng てならない cho các cảm giác sinh lý vật lý đơn thuần như ngứa hay đói bụng (sai: 痒くてならない, đúng: 痒くてたまらない).",
    "related": [
      "bridge-n2-37",
      "tai"
    ],
    "examples": [
      {
        "ja": "花粉症で目がかゆくてたまらず、一日中目薬が手放せません。",
        "kana": "かふんしょうでめがかゆくてたまらず、いちにちじゅうめぐすりがてばなせません。",
        "vi": "Dị ứng phấn hoa làm mắt ngứa đến phát điên không chịu nổi, suốt cả ngày tôi không rời lọ thuốc nhỏ mắt nửa bước.",
        "readings": {
          "花粉症": "かふんしょう",
          "目": "め",
          "一日中": "いちにちじゅう",
          "目薬": "めぐすり",
          "手放せません": "てばなせません"
        }
      },
      {
        "ja": "古いアルバムから出てきた祖父の笑顔を見ていると、懐かしくてなりません。",
        "kana": "ふるいあるばむからでてきたそふのえがおをみていると、なつかしくてなりません。",
        "vi": "Ngắm nụ cười của ông ngoại trong cuốn album cũ, lòng tôi cứ dâng lên nỗi nhớ thương da diết khôn nguôi.",
        "readings": {
          "古い": "ふるい",
          "出てきた": "でてきた",
          "祖父": "そふ",
          "笑顔": "えがお",
          "見て": "みて",
          "懐かしくて": "なつかしくて"
        }
      },
      {
        "ja": "夜行バスでほとんど眠れなかったので、今すぐ横になって眠りたくてたまらない。",
        "kana": "やこうばすでほとんどねむれなかったので、いますぐよこになってねむりたくてたまらない。",
        "vi": "Trên xe buýt đêm gần như không chợp mắt được chút nào, giờ tôi chỉ thèm ngả lưng ngủ một giấc ngay lập tức thôi.",
        "readings": {
          "夜行": "やこう",
          "眠れなかった": "ねむれなかった",
          "今": "いま",
          "横": "よこ",
          "眠りたくて": "ねむりたくて"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-tamaranai-1",
        "type": "choice",
        "prompt": "虫に刺されたところが痒くて ___ 。",
        "options": [
          "たまらない",
          "ならない",
          "いけない",
          "すぎない"
        ],
        "answer": "たまらない",
        "explanation": "Cảm giác sinh lý thể xác: 痒くてたまらない (ngứa không chịu nổi)."
      },
      {
        "id": "jlpt-n2-tamaranai-2",
        "type": "fill",
        "prompt": "Điền dạng て của 心配だ: 一人暮らしの祖母のことが ___ ならない。",
        "answer": "心配で",
        "explanation": "Tính từ な thể て: 心配で + ならない (lo lắng khôn nguôi)."
      },
      {
        "id": "jlpt-n2-tamaranai-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi muốn biết kết quả thi đến mức không chịu nổi.",
        "options": [
          "試験の合否が",
          "知りたくて",
          "たまり",
          "ません"
        ],
        "answer": "試験の合否が知りたくてたまりません",
        "explanation": "Trật tự: Tân ngữ + Vたい chia て + たまりません."
      },
      {
        "id": "jlpt-n2-tamaranai-4",
        "type": "choice",
        "prompt": "故郷の母の健康が案じられて ___ 。",
        "options": [
          "ならない",
          "たまらない",
          "かねない",
          "得ない"
        ],
        "answer": "ならない",
        "explanation": "Động từ tự phát 案じられる (lo âu): 案じられてならない."
      },
      {
        "id": "jlpt-n2-tamaranai-5",
        "type": "fill",
        "prompt": "Điền dạng て của 寂しい: 一人きりの夜は ___ てたまらない。",
        "answer": "寂しく",
        "explanation": "Tính từ い chia くて: 寂しくてたまらない."
      },
      {
        "id": "jlpt-n2-tamaranai-6",
        "type": "choice",
        "prompt": "喉が渇いて ___ から、自販機で水を買いましょう。",
        "options": [
          "たまらない",
          "ならない",
          "おかない",
          "やまない"
        ],
        "answer": "たまらない",
        "explanation": "Cơn khát thể xác: 渇いてたまらない."
      },
      {
        "id": "jlpt-n2-tamaranai-7",
        "type": "order",
        "prompt": "Sắp xếp: Tôi cứ cảm thấy dường như có điều gì đó chẳng lành sắp xảy ra.",
        "options": [
          "何か悪いことが",
          "起こりそうで",
          "なって",
          "ならない"
        ],
        "answer": "何か悪いことが起こりそうでなってならない",
        "explanation": "Trật tự: Điềm báo + そうで + なってならない."
      },
      {
        "id": "jlpt-n2-tamaranai-8",
        "type": "choice",
        "prompt": "あの映画の結末が残念で ___ 。",
        "options": [
          "ならない",
          "かねる",
          "すぎる",
          "おかない"
        ],
        "answer": "ならない",
        "explanation": "Tâm trạng tiếc nuối tự phát: 残念でならない."
      },
      {
        "id": "jlpt-n2-tamaranai-9",
        "type": "fill",
        "prompt": "Điền thể て của 眠い: 昨夜徹夜したから ___ てたまらない。",
        "answer": "眠く",
        "explanation": "眠い → 眠くてたまらない (buồn ngủ không thể cưỡng lại)."
      },
      {
        "id": "jlpt-n2-tamaranai-10",
        "type": "order",
        "prompt": "Sắp xếp: Thất bại lần này khiến tôi vô cùng hối tiếc.",
        "options": [
          "今回の失敗は",
          "悔しくて",
          "たまり",
          "ません"
        ],
        "answer": "今回の失敗は悔しくてたまりません",
        "explanation": "Trật tự: Chủ đề thất bại + 悔しくて + たまりません."
      }
    ]
  },
  {
    "id": "jlpt-n2-dokorodehanai",
    "pattern": "〜どころではない・どころか",
    "title": "Không phải lúc / Không thể nào / Đâu chỉ có thế",
    "level": "N2",
    "position": 336,
    "meaning": "【Dạng 1】Gạt phắt một đề nghị xa xỉ vì hoàn cảnh hiện tại đang rối bời không cho phép (Đâu phải lúc để...)\n【Dạng 2】Làm nổi bật sự chênh lệch trái khoáy vượt xa hẳn mức vừa nêu (Đừng nói tới A, đến mức... còn...)",
    "formation": "【Dạng 1】V từ điển / N + どころではない\n【Dạng 2】Thể thường (V/A/N) + どころか",
    "explanation": "Dùng để phản ứng tức thì trước hai tình huống trớ trêu: hoặc là khi ai đó rủ rê đi chơi đúng lúc bạn đang bù đầu với rắc rối ('nhà đang ngập nước thì ngủ nghê cái nỗi gì!'), hoặc là khi muốn cho thấy thực tế tệ hại hay đáng kinh ngạc hơn lời đồn gấp bội.",
    "notes": "Chú thích phân biệt:\n- どころではない: Nhấn mạnh sự cản trở của hoàn cảnh khách quan (đang ôn thi sấp mặt, không rảnh đi chơi).\n- どころか: Đòn bẩy so sánh độ lệch (nói gì đến tiếng Nhật thông thạo, bảng chữ cái còn chưa thuộc).",
    "mistake": "Cảnh báo lỗi: Trong Dạng 1, danh từ đi trực tiếp không có trợ từ (VD: 旅行どころではない, sai: 旅行のどころではない).",
    "related": [
      "jlpt-n3-dokoroka",
      "bridge-n2-34"
    ],
    "examples": [
      {
        "ja": "停電でエアコンも冷蔵庫も止まってしまい、今は読書どころではありません。",
        "kana": "ていでんでえあこんもれいぞうこもとまってしまい、いまはどくしょどころではありません。",
        "vi": "Mất điện làm điều hòa lẫn tủ lạnh tắt hết cả rồi, giờ chẳng còn đầu óc đâu mà đọc sách nữa.",
        "readings": {
          "停電": "ていでん",
          "冷蔵庫": "れいぞうこ",
          "止まって": "とまって",
          "今": "いま",
          "読書": "どくしょ"
        }
      },
      {
        "ja": "腰を痛めて動けないので、来週の登山に参加するどころじゃないんです。",
        "kana": "こしをいためてうごけないので、らいしゅうのとざんにさんかするどころじゃないんです。",
        "vi": "Tôi đang đau lưng đến mức chẳng nhúc nhích nổi, còn tâm trí đâu mà leo núi vào tuần sau nữa.",
        "readings": {
          "腰": "こし",
          "痛めて": "いためて",
          "動けない": "うごけない",
          "来週": "らいしゅう",
          "登山": "とざん",
          "参加": "さんか"
        }
      },
      {
        "ja": "この新型バッテリーは値段が安くなったどころか、持ち時間も二倍に延びました。",
        "kana": "このしんがたばってりーはねだんがやすくなったどころか、もちじかんもにばいにのびました。",
        "vi": "Loại pin thế hệ mới này chẳng những hạ giá bán mà thời lượng sử dụng còn tăng gấp đôi nữa cơ.",
        "readings": {
          "新型": "しんがた",
          "値段": "ねだん",
          "安く": "やすく",
          "持ち時間": "もちじかん",
          "二倍": "にばい",
          "延びました": "のびました"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-dokorodehanai-1",
        "type": "choice",
        "prompt": "台風で電車が止まって、出社 ___ ではない。",
        "options": [
          "どころ",
          "ばかり",
          "あまり",
          "とおり"
        ],
        "answer": "どころ",
        "explanation": "Hoàn cảnh cản trở: N + どころではない: 出社どころではない."
      },
      {
        "id": "jlpt-n2-dokorodehanai-2",
        "type": "fill",
        "prompt": "Điền từ tương phản: 独身どころ ___ 、子供が3人もいますよ。",
        "answer": "か",
        "explanation": "〜どころか: Đâu chỉ độc thân, đã có 3 đứa con rồi."
      },
      {
        "id": "jlpt-n2-dokorodehanai-3",
        "type": "order",
        "prompt": "Sắp xếp: Bận rộn đến mức không có thời gian ăn trưa.",
        "options": [
          "忙しくて",
          "昼ご飯を",
          "食べるどころでは",
          "ありません"
        ],
        "answer": "忙しくて昼ご飯を食べるどころではありません",
        "explanation": "Trật tự: Nguyên nhân bận + V từ điển + どころではありません."
      },
      {
        "id": "jlpt-n2-dokorodehanai-4",
        "type": "choice",
        "prompt": "静かになるどころか、ますます ___ なった。",
        "options": [
          "うるさく",
          "うるさい",
          "うるさくて",
          "うるさかった"
        ],
        "answer": "うるさく",
        "explanation": "Tính từ い chia く + なった: ますますうるさくなった."
      },
      {
        "id": "jlpt-n2-dokorodehanai-5",
        "type": "fill",
        "prompt": "Điền từ: この騒音の中では、勉強 ___ ではない。",
        "answer": "どころ",
        "explanation": "N + どころではない: 勉強どころではない (không thể nào học nổi)."
      },
      {
        "id": "jlpt-n2-dokorodehanai-6",
        "type": "choice",
        "prompt": "景気は回復するどころか、さらに ___ している。",
        "options": [
          "悪化",
          "悪化し",
          "悪化する",
          "悪化して"
        ],
        "answer": "悪化",
        "explanation": "Nghịch lý đi xuống: さらに悪化している."
      },
      {
        "id": "jlpt-n2-dokorodehanai-7",
        "type": "order",
        "prompt": "Sắp xếp: Đang ốm nằm liệt giường, đâu phải lúc đi dự tiệc.",
        "options": [
          "高熱が出ているので",
          "パーティーに行く",
          "どころでは",
          "ない"
        ],
        "answer": "高熱が出ているのでパーティーに行くどころではない",
        "explanation": "Trật tự: Sốt cao + Đi dự tiệc + どころではない."
      },
      {
        "id": "jlpt-n2-dokorodehanai-8",
        "type": "choice",
        "prompt": "感謝されるどころか、逆に ___ を言われた。",
        "options": [
          "文句",
          "お礼",
          "褒め言葉",
          "挨拶"
        ],
        "answer": "文句",
        "explanation": "Chẳng những không được cảm ơn mà ngược lại còn bị trách móc."
      },
      {
        "id": "jlpt-n2-dokorodehanai-9",
        "type": "fill",
        "prompt": "Điền thể đúng của động từ 休む: 締め切り直前で、___ どころではない。",
        "answer": "休む",
        "explanation": "V từ điển + どころではない: 休むどころではない."
      },
      {
        "id": "jlpt-n2-dokorodehanai-10",
        "type": "order",
        "prompt": "Sắp xếp: Lương chẳng những không tăng mà còn bị giảm.",
        "options": [
          "給料は",
          "上がるどころか",
          "減らされて",
          "しまった"
        ],
        "answer": "給料は上がるどころか減らされてしまった",
        "explanation": "Trật tự: Lương + 上がるどころか + Bị cắt giảm mất."
      }
    ]
  },
  {
    "id": "jlpt-n2-bekida",
    "pattern": "〜べきだ・べきではない",
    "title": "Nên / Phải / Không được (bổn phận, đạo đức)",
    "level": "N2",
    "position": 337,
    "meaning": "【Dạng 1】Khẳng định trách nhiệm, lẽ phải hay hành động đúng đắn theo chuẩn mực đạo đức và nghề nghiệp (Nên làm..., đáng phải làm...)\n【Dạng 2】Phê phán, can ngăn một việc làm sai trái thiếu công bằng không nên xảy ra (Không nên..., không được phép làm...)",
    "formation": "V từ điển + べきだ / べきではない (Đặc biệt: する → すべきだ hoặc するべきだ)\nBổ nghĩa cho danh từ: V từ điển + べき + N",
    "explanation": "Khác với lời khuyên cá nhân nhẹ nhàng, khi bạn muốn đứng trên góc độ công bằng, đạo lý chung hoặc lương tâm nghề nghiệp để lên tiếng cái gì đáng làm và cái gì tuyệt đối không nên làm (như không nên giấu lỗi hay cần công khai minh bạch), bạn dùng べきだ.",
    "notes": "Chú thích phân biệt:\n- 〜べきだ: Đạo lý làm người hiển nhiên (người trẻ nên nhường ghế cho người già).\n- 〜なければならない: Mệnh lệnh, quy định hành chính bắt buộc (phải nộp thuế trước ngày 30).\n- 〜たほうがいい: Lời khuyên cá nhân mang tính đem lại lợi ích tốt hơn.",
    "mistake": "Cảnh báo lỗi: Không dùng 〜べきだ khi đưa ra chỉ thị trực tiếp cho cấp trên hoặc người bề trên trong giao tiếp hàng ngày.",
    "related": [
      "bridge-n2-39",
      "jlpt-n5-hougaii"
    ],
    "examples": [
      {
        "ja": "公の場で発言する以上、正確なデータを確認した上で述べるべきです。",
        "kana": "おおやけのばではつげんするいじょう、せいかくなでーたをかくにんしたうえでのべるべきです。",
        "vi": "Đã phát ngôn trước công chúng thì cần kiểm chứng số liệu chính xác rồi mới nên trình bày.",
        "readings": {
          "公": "おおやけ",
          "場": "ば",
          "発言": "はつげん",
          "以上": "いじょう",
          "正確": "せいかく",
          "確認": "かくにん",
          "上": "うえ",
          "述べる": "のべる"
        }
      },
      {
        "ja": "個人の失敗をチーム全体の責任にすり替えて言い逃れをすべきではない。",
        "kana": "こじんのしっぱいをちーむぜんたいのせきにんにすりかえていいのがれをすべきではない。",
        "vi": "Không nên đánh tráo sai sót cá nhân thành trách nhiệm chung của cả nhóm để thoái thác lỗi lầm.",
        "readings": {
          "個人": "こじん",
          "失敗": "しっぱい",
          "全体": "ぜんたい",
          "責任": "せきにん",
          "替えて": "かえて",
          "言い逃れ": "いいのがれ"
        }
      },
      {
        "ja": "災害に備えて、まず各家庭で備蓄すべき最低限のリストをまとめました。",
        "kana": "さいがいにそなえて、まずかくかていでびちくすべきさいていげんのりすとをまとめました。",
        "vi": "Để phòng ngừa thiên tai, tôi đã tổng hợp trước danh sách những vật dụng tối thiểu mỗi gia đình nên dự trữ sẵn.",
        "readings": {
          "災害": "さいがい",
          "備えて": "そなえて",
          "各家庭": "かくかてい",
          "備蓄": "びちく",
          "最低限": "さいていげん"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-bekida-1",
        "type": "choice",
        "prompt": "困っている人を見たら、助ける ___ だ。",
        "options": [
          "べき",
          "はず",
          "わけ",
          "こと"
        ],
        "answer": "べき",
        "explanation": "Đạo lý xã hội: V từ điển + べきだ: 助けるべきだ."
      },
      {
        "id": "jlpt-n2-bekida-2",
        "type": "fill",
        "prompt": "Điền dạng phủ định đạo đức: 嘘をつく ___ ではない。",
        "answer": "べき",
        "explanation": "Không nên làm trái đạo đức: つくべきではない."
      },
      {
        "id": "jlpt-n2-bekida-3",
        "type": "order",
        "prompt": "Sắp xếp: Trẻ em nên đi ngủ sớm.",
        "options": [
          "子供は",
          "早く",
          "寝る",
          "べきです"
        ],
        "answer": "子供は早く寝るべきです",
        "explanation": "Trật tự: Chủ ngữ + Phó từ + V từ điển + べきです."
      },
      {
        "id": "jlpt-n2-bekida-4",
        "type": "choice",
        "prompt": "分からないことがあれば、すぐに質問 ___ だ。",
        "options": [
          "すべき",
          "しべき",
          "されるべき",
          "させべき"
        ],
        "answer": "すべき",
        "explanation": "Động từ する biến đổi: すべきだ (hoặc するべきだ)."
      },
      {
        "id": "jlpt-n2-bekida-5",
        "type": "fill",
        "prompt": "Điền thể đúng của 言う: 自分の意見ははっきりと ___ べきだ。",
        "answer": "言う",
        "explanation": "V từ điển + べきだ: 言うべきだ."
      },
      {
        "id": "jlpt-n2-bekida-6",
        "type": "choice",
        "prompt": "上司にそんな失礼な態度を ___ ではない。",
        "options": [
          "取るべき",
          "取ったべき",
          "取ろうべき",
          "取ればべき"
        ],
        "answer": "取るべき",
        "explanation": "V từ điển + べきではない: 取るべきではない."
      },
      {
        "id": "jlpt-n2-bekida-7",
        "type": "order",
        "prompt": "Sắp xếp: Hãy chịu trách nhiệm về lời nói của bản thân.",
        "options": [
          "自分の発言には",
          "責任を",
          "持つ",
          "べきだ"
        ],
        "answer": "自分の発言には責任を持つべきだ",
        "explanation": "Trật tự: Lời nói + Trách nhiệm + 持つべきだ."
      },
      {
        "id": "jlpt-n2-bekida-8",
        "type": "choice",
        "prompt": "これは我々が真剣に考える ___ 問題である。",
        "options": [
          "べき",
          "はず",
          "もの",
          "こと"
        ],
        "answer": "べき",
        "explanation": "Bổ nghĩa cho danh từ: 考えるべき問題 (vấn đề cần phải suy ngẫm)."
      },
      {
        "id": "jlpt-n2-bekida-9",
        "type": "fill",
        "prompt": "Điền từ: 若いうちに多くの経験を積む ___ だ。",
        "answer": "べき",
        "explanation": "V từ điển + べきだ: 積むべきだ (nên tích lũy nhiều trải nghiệm)."
      },
      {
        "id": "jlpt-n2-bekida-10",
        "type": "order",
        "prompt": "Sắp xếp: Bạn nên xin lỗi anh ấy càng sớm càng tốt.",
        "options": [
          "彼に",
          "できるだけ早く",
          "謝る",
          "べきですよ"
        ],
        "answer": "彼にできるだけ早く謝るべきですよ",
        "explanation": "Trật tự: Đối tượng + Càng sớm càng tốt + 謝るべきですよ."
      }
    ]
  },
  {
    "id": "jlpt-n2-monoda",
    "pattern": "〜ものだ・ものではない",
    "title": "Bản chất sự việc / Thói quen quá khứ / Lời khuyên nhẹ / Cảm thán",
    "level": "N2",
    "position": 338,
    "meaning": "【Dạng 1】Đúc kết chân lý tự nhiên hay quy luật tâm lý hiển nhiên của con người (Vốn dĩ là thế)\n【Dạng 2】Bùi ngùi hồi tưởng lại những thói quen đẹp ngày xưa hay làm (Thuở trước thường hay...)\n【Dạng 3】Thốt lên lời cảm thán sâu lắng hoặc khuyên răn nhẹ nhàng về cách ứng xử (Thật là... biết bao / Không nên làm thế đâu)",
    "formation": "【Dạng 1】V từ điển / Aい / Aな + ものだ\n【Dạng 2】Vた + ものだ (thường đi với よく, 子供の頃, 昔)\n【Dạng 3】Vたい / Aい + ものだ (cảm thán mong mỏi: たいものだ)\n【Dạng 4】V từ điển + ものではない (không nên)",
    "explanation": "Đây là mẫu câu cực giàu chất người trong tiếng Nhật: lúc thì giúp bạn nhẹ nhàng chiêm nghiệm lẽ đời (ai mới vào nghề mà chẳng lúng túng), lúc lại ngồi ôn kỷ niệm thời thơ ấu hay thở dài cảm thán trước sự đổi thay nhanh chóng của cuộc sống.",
    "notes": "Chú thích phân biệt:\n- Vたものだ: Hoài niệm quá khứ xa xôi (昔はよく川で泳いだものだ).\n- Vるものだ: Chân lý cuộc đời (人は誰でも失敗するものだ - con người ai cũng có lúc sai lầm).\n- たいものだ: Khát khao tha thiết sâu xa từ tâm hồn.",
    "mistake": "Cảnh báo lỗi: Không dùng Vたものだ cho sự việc đơn lẻ chỉ diễn ra một lần trong quá khứ (không nói 昨日映画を見たものだ).",
    "related": [
      "bridge-n2-42",
      "bridge-n3-14"
    ],
    "examples": [
      {
        "ja": "新しい環境に移ったばかりの頃は、誰だって心細くて緊張するものだよ。",
        "kana": "あたらしいかんきょうにうつったばかりのころは、だれだってこころぼそくてきんちょうするものだよ。",
        "vi": "Hồi mới chuyển sang môi trường mới thì ai mà chẳng thấy trống trải và căng thẳng là chuyện thường tình thôi.",
        "readings": {
          "新しい": "あたらしい",
          "環境": "かんきょう",
          "移った": "うつった",
          "頃": "ころ",
          "誰": "だれ",
          "心細くて": "こころぼそくて",
          "緊張": "きんちょう"
        }
      },
      {
        "ja": "大学の下宿時代は、月末になるとみんなで鍋を囲んで節約料理を食べたものだ。",
        "kana": "だいがくのげしゅくじだいは、げつまつになるとみんなでなべをかこんでせつやくりょうりをたべたものだ。",
        "vi": "Hồi ở trọ thời đại học, cứ cuối tháng là cả đám lại xúm quanh nồi lẩu ăn món bình dân tiết kiệm.",
        "readings": {
          "大学": "だいがく",
          "下宿時代": "げしゅくじだい",
          "月末": "げつまつ",
          "鍋": "なべ",
          "囲んで": "かこんで",
          "節約料理": "せつやくりょうり",
          "食べた": "たべた"
        }
      },
      {
        "ja": "せっかく相手の好意でいただいた贈り物に、値段の文句をつけるものではない。",
        "kana": "せっかくあいてのこういでいただいたおくりものに、ねだんのもんくをつけるものではない。",
        "vi": "Quà người ta có lòng quý mến mang biếu mà lại đi chê bai đắt rẻ thì không nên chút nào.",
        "readings": {
          "相手": "あいて",
          "好意": "こうい",
          "贈り物": "おくりもの",
          "値段": "ねだん",
          "文句": "もんく"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-monoda-1",
        "type": "choice",
        "prompt": "昔はこの辺りも静かだった ___ だ。",
        "options": [
          "もの",
          "こと",
          "わけ",
          "はず"
        ],
        "answer": "もの",
        "explanation": "Hoài niệm quá khứ: 昔は〜だったものだ."
      },
      {
        "id": "jlpt-n2-monoda-2",
        "type": "fill",
        "prompt": "Điền từ quy luật tự nhiên: 人間は誰でも年を取る ___ だ。",
        "answer": "もの",
        "explanation": "Bản chất sinh lão bệnh tử: 取るものだ."
      },
      {
        "id": "jlpt-n2-monoda-3",
        "type": "order",
        "prompt": "Sắp xếp: Thuở nhỏ tôi hay đánh nhau với anh trai.",
        "options": [
          "小さい頃は",
          "よく兄と",
          "喧嘩をした",
          "ものだ"
        ],
        "answer": "小さい頃はよく兄と喧嘩をしたものだ",
        "explanation": "Trật tự: Thời ấu thơ + Vた + ものだ."
      },
      {
        "id": "jlpt-n2-monoda-4",
        "type": "choice",
        "prompt": "目上の人にそんな態度は取る ___ ではない。",
        "options": [
          "もの",
          "こと",
          "わけ",
          "ところ"
        ],
        "answer": "もの",
        "explanation": "Lời khuyên đạo đức: 取るものではない."
      },
      {
        "id": "jlpt-n2-monoda-5",
        "type": "fill",
        "prompt": "Điền thể chia của 食べる: 若い頃はラーメンを3杯も ___ ものだ。",
        "answer": "食べた",
        "explanation": "Thói quen quá khứ: Vた + ものだ: 食べたものだ."
      },
      {
        "id": "jlpt-n2-monoda-6",
        "type": "choice",
        "prompt": "一度でいいから、あんな豪邸に住んでみたい ___ ですね。",
        "options": [
          "もの",
          "こと",
          "わけ",
          "はず"
        ],
        "answer": "もの",
        "explanation": "Nguyện vọng cảm thán tha thiết: 住んでみたいものですね."
      },
      {
        "id": "jlpt-n2-monoda-7",
        "type": "order",
        "prompt": "Sắp xếp: Không nên dễ dàng bỏ cuộc giữa chừng như thế.",
        "options": [
          "途中で",
          "簡単に",
          "諦める",
          "ものではない"
        ],
        "answer": "途中で簡単に諦めるものではない",
        "explanation": "Trật tự: Giữa chừng + Dễ dàng + 諦めるものではない."
      },
      {
        "id": "jlpt-n2-monoda-8",
        "type": "choice",
        "prompt": "親のありがたさは、自分が親になってみて初めて分かる ___ だ。",
        "options": [
          "もの",
          "こと",
          "わけ",
          "ところ"
        ],
        "answer": "もの",
        "explanation": "Chân lý cuộc đời: 分かるものだ."
      },
      {
        "id": "jlpt-n2-monoda-9",
        "type": "fill",
        "prompt": "Điền từ: 月日の経つのは本当に早い ___ ですね。",
        "answer": "もの",
        "explanation": "Cảm thán dòng đời: 早いものですね."
      },
      {
        "id": "jlpt-n2-monoda-10",
        "type": "order",
        "prompt": "Sắp xếp: Hồi còn là sinh viên tôi thường hay thức trắng đêm đọc sách.",
        "options": [
          "学生時代は",
          "よく徹夜で",
          "本を読んだ",
          "ものだ"
        ],
        "answer": "学生時代はよく徹夜で本を読んだものだ",
        "explanation": "Trật tự: Thời sinh viên + Vた + ものだ."
      }
    ]
  },
  {
    "id": "jlpt-n2-hokananai",
    "pattern": "〜ほかない・よりほかない",
    "title": "Không còn cách nào khác ngoài việc",
    "level": "N2",
    "position": 339,
    "meaning": "【Dạng 1】Chấp nhận lựa chọn duy nhất còn sót lại sau khi mọi phương án khác đều đã bế tắc (Đành phải làm thế này thôi...)",
    "formation": "V từ điển + (より) ほかない / ほかはない",
    "explanation": "Dùng khi đã thử hết cách xoay xở mà chẳng còn đường nào khác để chọn — bạn nói câu này như một lời thở dài chấp nhận thực tế hoặc hạ quyết tâm dứt khoát đi theo con đường cuối cùng đó.",
    "notes": "Chú thích phân biệt:\n- 〜ほかない: Văn phong bình dị, dùng linh hoạt trong cả văn nói và viết.\n- 〜ざるを得ない: Nhấn mạnh sự miễn cưỡng gượng ép của tâm lý trước áp lực bên ngoài.",
    "mistake": "Cảnh báo lỗi: Trước ほかない luôn là động từ thể từ điển khẳng định (không dùng thể quá khứ hoặc phủ định).",
    "related": [
      "jlpt-n2-zarwoenai",
      "bridge-n2-41"
    ],
    "examples": [
      {
        "ja": "バックアップも残っていない以上、最初からデータを作り直すほかありません。",
        "kana": "ばっくあっぷものこっていないいじょう、さいしょからでーたをつくりなおすほかありません。",
        "vi": "Bản sao lưu cũng chẳng còn thì đành phải ngồi làm lại dữ liệu từ con số không chứ biết làm sao.",
        "readings": {
          "残って": "のこって",
          "以上": "いじょう",
          "最初": "さいしょ",
          "作り直す": "つくりなおす"
        }
      },
      {
        "ja": "交渉が平行線のままでは、専門の第三者に仲介を頼むよりほかはない。",
        "kana": "こうしょうがへいこうせんのままでは、せんもんのだいさんしゃにちゅうかいをたのむよりほかはない。",
        "vi": "Đàm phán cứ giậm chân tại chỗ thế này thì chẳng còn nước nào khác ngoài nhờ bên thứ ba có chuyên môn đứng ra hòa giải.",
        "readings": {
          "交渉": "こうしょう",
          "平行線": "へいこうせん",
          "専門": "せんもん",
          "第三者": "だいさんしゃ",
          "仲介": "ちゅうかい",
          "頼む": "たのむ"
        }
      },
      {
        "ja": "駅前の駐車場がどこも満車なので、少し離れたコインパーキングに停めるほかないですね。",
        "kana": "えきまえのちゅうしゃじょうがどこもまんしゃなので、すこしはなれたこいんぱーきんぐにとめるほかないですね。",
        "vi": "Mấy bãi xe trước ga kín chỗ hết rồi, đành phải chạy xa ra một đoạn gửi tạm ở bãi tự động vậy.",
        "readings": {
          "駅前": "えきまえ",
          "駐車場": "ちゅうしゃじょう",
          "満車": "まんしゃ",
          "少し": "すこし",
          "離れた": "はなれた",
          "停める": "とめる"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-hokananai-1",
        "type": "choice",
        "prompt": "バスもタクシーもないので、歩く ___ ない。",
        "options": [
          "ほか",
          "わけ",
          "はず",
          "もの"
        ],
        "answer": "ほか",
        "explanation": "Không còn cách nào khác: V từ điển + ほかない: 歩くほかない."
      },
      {
        "id": "jlpt-n2-hokananai-2",
        "type": "fill",
        "prompt": "Điền từ nhấn mạnh con đường duy nhất: 成功するまで諦めずに続けるより ___ はない。",
        "answer": "ほか",
        "explanation": "〜よりほかはない: chỉ còn cách duy nhất."
      },
      {
        "id": "jlpt-n2-hokananai-3",
        "type": "order",
        "prompt": "Sắp xếp: Đã hứa rồi thì chỉ còn cách làm cho xong.",
        "options": [
          "約束したからには",
          "最後まで",
          "やり遂げる",
          "ほかない"
        ],
        "answer": "約束したからには最後までやり遂げるほかない",
        "explanation": "Trật tự: Tiền đề hứa + Đến cùng + V từ điển + ほかない."
      },
      {
        "id": "jlpt-n2-hokananai-4",
        "type": "choice",
        "prompt": "天候が悪化した場合、計画を中止する ___ ありません。",
        "options": [
          "よりほかに",
          "わけには",
          "はずには",
          "あまりに"
        ],
        "answer": "よりほかに",
        "explanation": "Chỉ còn cách hủy bỏ: 中止するよりほかにありません."
      },
      {
        "id": "jlpt-n2-hokananai-5",
        "type": "fill",
        "prompt": "Điền thể đúng của 待つ: 連絡が来るのを ___ ほかない。",
        "answer": "待つ",
        "explanation": "V từ điển + ほかない: 待つほかない (chỉ còn nước đợi)."
      },
      {
        "id": "jlpt-n2-hokananai-6",
        "type": "choice",
        "prompt": "パソコンが壊れたので、手書きでレポートを ___ ほかなかった。",
        "options": [
          "書く",
          "書いて",
          "書いた",
          "書こう"
        ],
        "answer": "書く",
        "explanation": "V từ điển + ほかなかった: 書くほかなかった."
      },
      {
        "id": "jlpt-n2-hokananai-7",
        "type": "order",
        "prompt": "Sắp xếp: Tôi chỉ còn cách chân thành nhận lỗi với cấp trên.",
        "options": [
          "上司に素直に",
          "謝罪する",
          "よりほか",
          "ないだろう"
        ],
        "answer": "上司に素直に謝罪するよりほかないだろう",
        "explanation": "Trật tự: Đối tượng + V từ điển + よりほかないだろう."
      },
      {
        "id": "jlpt-n2-hokananai-8",
        "type": "choice",
        "prompt": "いくら頼んでも断られたので、自分で ___ ほかない。",
        "options": [
          "やる",
          "やって",
          "やった",
          "やろう"
        ],
        "answer": "やる",
        "explanation": "V từ điển + ほかない: 自分でやるほかない."
      },
      {
        "id": "jlpt-n2-hokananai-9",
        "type": "fill",
        "prompt": "Điền từ: この難局を乗り越えるには耐える ___ ない。",
        "answer": "ほか",
        "explanation": "V từ điển + ほかない: 耐えるほかない (chỉ còn cách cắn răng chịu đựng)."
      },
      {
        "id": "jlpt-n2-hokananai-10",
        "type": "order",
        "prompt": "Sắp xếp: Chúng ta chỉ còn cách tin tưởng vào quyết định của anh ấy.",
        "options": [
          "彼の判断を",
          "信じる",
          "ほかないと",
          "思います"
        ],
        "answer": "彼の判断を信じるほかないと思います",
        "explanation": "Trật tự: Tân ngữ + V từ điển + ほかないと思います."
      }
    ]
  },
  {
    "id": "jlpt-n2-kikkake",
    "pattern": "〜をきっかけに・を契機に",
    "title": "Nhân dịp / Bước ngoặt / Khởi đầu từ",
    "level": "N2",
    "position": 340,
    "meaning": "【Dạng 1】Kể lại cơ duyên hay biến cố ban đầu đã châm ngòi cho một sự thay đổi lớn trong thói quen hay cuộc đời (Từ cơ duyên đó mà...)\n【Dạng 2】Trang trọng đánh dấu cột mốc khởi phát công cuộc cải cách hay chuyển mình lớn của xã hội, doanh nghiệp (〜を契機に)",
    "formation": "N + をきっかけに(して) / をきっかけとして\nV từ điển + の / ことをきっかけに\n* Văn viết trang trọng: N + を契機に(して)",
    "explanation": "Rất hay dùng khi kể chuyện đổi đời hay giải thích ngọn nguồn một thói quen mới: ban đầu chỉ là một tình huống tình cờ (một lần đi tình nguyện, một chuyến đi xa, một biến cố lớn), nhưng chính từ khoảnh khắc đó mọi thứ sau này rẽ sang hẳn hướng khác.",
    "notes": "Chú thích phân biệt:\n- をきっかけに: Rất phổ biến, dùng cả đời thường lẫn văn viết (duyên cớ quen nhau, bắt đầu học tiếng Nhật).\n- を契機に: Mang tính chính luận, văn viết trang trọng cho sự kiện lịch sử, chính sách hoặc phát triển xã hội vĩ mô.",
    "mistake": "Cảnh báo lỗi: Vế sau phải là sự thay đổi trạng thái hoặc bắt đầu một thói quen/hành vi mới tiếp diễn (không dùng cho hành động đơn lẻ chớp nhoáng).",
    "related": [
      "bridge-n2-33",
      "jlpt-n5-tekara"
    ],
    "examples": [
      {
        "ja": "旅行先で美しい陶器に出会ったのをきっかけに、自分で陶芸教室に通い始めました。",
        "kana": "りょこうさきでうつくしいとうきにであったのをきっかけに、じぶんでとうげいきょうしつにかよいはじめました。",
        "vi": "Cơ duyên bắt gặp những món đồ gốm tuyệt đẹp trong chuyến du lịch đã khiến tôi đăng ký đi học làm gốm luôn.",
        "readings": {
          "旅行先": "りょこうさき",
          "美しい": "うつくしい",
          "陶器": "とうき",
          "出会った": "であった",
          "自分": "じぶん",
          "陶芸教室": "とうげいきょうしつ",
          "通い": "かよい",
          "始めました": "はじめました"
        }
      },
      {
        "ja": "在宅勤務が増えたことを契機にして、地方への移住を決断する若い世代が増えています。",
        "kana": "ざいたくきんむがふえたことをけいきにして、ちほうへのいじゅうをけつだんするわかいせだいがふえています。",
        "vi": "Lấy cột mốc làm việc từ xa trở nên phổ biến, ngày càng nhiều người trẻ quyết định chuyển về vùng quê sinh sống.",
        "readings": {
          "在宅勤務": "ざいたくきんむ",
          "増えた": "ふえた",
          "契機": "けいき",
          "地方": "ちほう",
          "移住": "いじゅう",
          "決断": "けつだん",
          "若い世代": "わかいせだい",
          "増えて": "ふえて"
        }
      },
      {
        "ja": "創立百周年を契機に、社名ロゴと企業理念を全面的に刷新いたしました。",
        "kana": "そうりつひゃくしゅうねんをけいきに、しゃめいろごときぎょうりねんをぜんめんてきにさっしんいたしました。",
        "vi": "Nhân dấu mốc kỷ niệm một trăm năm thành lập, chúng tôi đã làm mới toàn bộ biểu trưng công ty và triết lý doanh nghiệp.",
        "readings": {
          "創立百周年": "そうりつひゃくしゅうねん",
          "契機": "けいき",
          "社名": "しゃめい",
          "企業理念": "きぎょうりねん",
          "全体的": "ぜんたいてき",
          "全面的": "ぜんめんてき",
          "刷新": "さっしん"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-kikkake-1",
        "type": "choice",
        "prompt": "友人の結婚式を ___ して、久しぶりに同窓生が集まった。",
        "options": [
          "きっかけに",
          "あまりに",
          "かぎりに",
          "とおりに"
        ],
        "answer": "きっかけに",
        "explanation": "Nhân cơ hội sự kiện: N + をきっかけにして."
      },
      {
        "id": "jlpt-n2-kikkake-2",
        "type": "fill",
        "prompt": "Điền trợ từ: 卒業 ___ きっかけに、髪を短く切りました。",
        "answer": "を",
        "explanation": "Trợ từ đi trước きっかけ là を: 卒業をきっかけに."
      },
      {
        "id": "jlpt-n2-kikkake-3",
        "type": "order",
        "prompt": "Sắp xếp: Nhân dịp chuyển nhà, tôi đã thanh lý hết đồ đạc cũ.",
        "options": [
          "引っ越しを",
          "きっかけとして",
          "不用品を",
          "処分した"
        ],
        "answer": "引っ越しをきっかけとして不用品を処分した",
        "explanation": "Trật tự: Bước ngoặt chuyển nhà + をきっかけとして + Xử lý đồ cũ."
      },
      {
        "id": "jlpt-n2-kikkake-4",
        "type": "choice",
        "prompt": "オリンピック開催を ___ に、外国人観光客が急増した。",
        "options": [
          "契機",
          "あまり",
          "くせ",
          "わり"
        ],
        "answer": "契機",
        "explanation": "Sự kiện vĩ mô mang tính bước ngoặt: を契機に."
      },
      {
        "id": "jlpt-n2-kikkake-5",
        "type": "fill",
        "prompt": "Điền từ hóa danh từ: 日本へ旅行した ___ をきっかけに、文化に興味を持った。",
        "answer": "の",
        "explanation": "Vた + のをきっかけに: 旅行したのをきっかけに."
      },
      {
        "id": "jlpt-n2-kikkake-6",
        "type": "choice",
        "prompt": "些細な喧嘩をきっかけに、彼とは口を ___ なった。",
        "options": [
          "利かなく",
          "利いて",
          "利き",
          "利こう"
        ],
        "answer": "利かなく",
        "explanation": "Hệ quả không thèm nhìn mặt nói chuyện: 口を利かなくなった."
      },
      {
        "id": "jlpt-n2-kikkake-7",
        "type": "order",
        "prompt": "Sắp xếp: Lấy sự cố lần này làm bài học bước ngoặt, hệ thống bảo mật đã được nâng cấp.",
        "options": [
          "今回の事故を",
          "契機として",
          "安全管理が",
          "強化された"
        ],
        "answer": "今回の事故を契機として安全管理が強化された",
        "explanation": "Trật tự: Biến cố + 契機として + Tăng cường quản lý an toàn."
      },
      {
        "id": "jlpt-n2-kikkake-8",
        "type": "choice",
        "prompt": "定年退職をきっかけに、新しい趣味を ___ 人が多い。",
        "options": [
          "始める",
          "始めた",
          "始めて",
          "始めよう"
        ],
        "answer": "始める",
        "explanation": "Định ngữ danh từ: 新しい趣味を始める人が多い."
      },
      {
        "id": "jlpt-n2-kikkake-9",
        "type": "fill",
        "prompt": "Điền từ: ボランティア活動に参加した ___ をきっかけに、価値観が変わった。",
        "answer": "こと",
        "explanation": "Vた + ことをきっかけに: việc tham gia tình nguyện đã làm thay đổi giá trị quan."
      },
      {
        "id": "jlpt-n2-kikkake-10",
        "type": "order",
        "prompt": "Sắp xếp: Khởi đầu từ một lời khuyên của giáo viên, tôi đã quyết chí du học.",
        "options": [
          "先生の助言を",
          "きっかけに",
          "留学を",
          "決意しました"
        ],
        "answer": "先生の助言をきっかけに留学を決意しました",
        "explanation": "Trật tự: Lời khuyên + をきっかけに + Quyết định du học."
      }
    ]
  },
  {
    "id": "jlpt-n2-megutte",
    "pattern": "〜をめぐって・をめぐる",
    "title": "Xoay quanh vấn đề / Tranh cãi quanh",
    "level": "N2",
    "position": 341,
    "meaning": "【Dạng 1】Chỉ thẳng tâm điểm gây tranh cãi, đàm phán hay giằng co ý kiến giữa nhiều phe liên quan (Xoay quanh vấn đề...)",
    "formation": "N + をめぐって / をめぐり (văn viết)\nBổ nghĩa cho danh từ: N1 + をめぐる + N2",
    "explanation": "Khác với について chỉ việc bàn bạc nhẹ nhàng về một đề tài, をめぐって luôn gợi lên không khí tranh luận sôi nổi, thậm chí căng thẳng khi nhiều bên có góc nhìn hay quyền lợi trái ngược nhau cùng xúm lại bàn về một tâm điểm chung.",
    "notes": "Chú thích phân biệt:\n- 〜をめぐって: Luôn có nhiều bên tranh luận, bất đồng ý kiến (tranh luận, kiện tụng, đối đầu).\n- 〜について: Đơn giản chỉ là chủ đề nói chuyện hoặc nghiên cứu khách quan của một cá nhân.",
    "mistake": "Cảnh báo lỗi: Vế sau phải là các động từ tranh cãi, tranh chấp, đối đầu (議論する, 争う, 対立する, 対談する), không đi với hành động đơn độc cá nhân.",
    "related": [
      "bridge-n2-26",
      "jlpt-n3-wokansuru"
    ],
    "examples": [
      {
        "ja": "駅前ロータリーの再開発計画をめぐって、商店街と市の間で意見が対立している。",
        "kana": "えきまえろーたりーのさいかいはつけいかくをめぐって、しょうてんがいとしのあいだでいけんがたいりつしている。",
        "vi": "Xoay quanh kế hoạch quy hoạch lại vòng xoay trước ga, các hộ kinh doanh và chính quyền thành phố đang bất đồng quan điểm.",
        "readings": {
          "駅前": "えきまえ",
          "再開発計画": "さいかいはつけいかく",
          "商店街": "しょうてんがい",
          "市": "し",
          "間": "あいだ",
          "意見": "いけん",
          "対立": "たいりつ"
        }
      },
      {
        "ja": "生成AIの著作権をめぐる議論は、世界中のクリエイターたちの間で活発に行われている。",
        "kana": "せいせいえーあいのちょさくけんをめぐるぎろんは、せかいじゅうのくりえいたーたちのあいだでかっぱつにおこなわれている。",
        "vi": "Các cuộc tranh luận xoay quanh vấn đề bản quyền của AI tạo sinh đang diễn ra sôi nổi trong giới sáng tạo toàn cầu.",
        "readings": {
          "生成": "せいせい",
          "著作権": "ちょさくけん",
          "議論": "ぎろん",
          "世界中": "せかいじゅう",
          "間": "あいだ",
          "活発": "かっぱつ",
          "行われて": "おこなわれて"
        }
      },
      {
        "ja": "新工場の建設予定地をめぐり、周辺自治体との協議が半年以上続いています。",
        "kana": "しんこうじょうのけんせつよていちをめぐり、しゅうへんじちたいとのきょうぎがはんとしいじょうつづいています。",
        "vi": "Xoay quanh địa điểm dự kiến xây nhà máy mới, các cuộc đàm phán với địa phương lân cận đã kéo dài hơn nửa năm nay.",
        "readings": {
          "新工場": "しんこうじょう",
          "建設予定地": "けんせつよていち",
          "周辺自治体": "しゅうへんじちたい",
          "協議": "きょうぎ",
          "半年以上": "はんとしいじょう",
          "続いて": "つづいて"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-megutte-1",
        "type": "choice",
        "prompt": "土地の所有権を ___ 、裁判が行われている。",
        "options": [
          "めぐって",
          "とおして",
          "こめて",
          "かねて"
        ],
        "answer": "めぐって",
        "explanation": "Tranh chấp quanh quyền sở hữu: をめぐって."
      },
      {
        "id": "jlpt-n2-megutte-2",
        "type": "fill",
        "prompt": "Điền từ bổ nghĩa danh từ: 憲法改正を ___ 激しい議論が交わされた。",
        "answer": "めぐる",
        "explanation": "Bổ nghĩa cho danh từ 議論: をめぐる + N."
      },
      {
        "id": "jlpt-n2-megutte-3",
        "type": "order",
        "prompt": "Sắp xếp: Cuộc tranh luận nổ ra xoay quanh việc xây dựng sân bay mới.",
        "options": [
          "新空港の建設を",
          "めぐって",
          "住民の対立が",
          "深まっている"
        ],
        "answer": "新空港の建設をめぐって住民の対立が深まっている",
        "explanation": "Trật tự: Chủ đề tranh cãi + をめぐって + Xung đột dâng cao."
      },
      {
        "id": "jlpt-n2-megutte-4",
        "type": "choice",
        "prompt": "教育改革を ___ 、有識者による会議が開かれた。",
        "options": [
          "めぐり",
          "すぎ",
          "あまり",
          "かぎり"
        ],
        "answer": "めぐり",
        "explanation": "Dạng liên từ văn viết: N + をめぐり."
      },
      {
        "id": "jlpt-n2-megutte-5",
        "type": "fill",
        "prompt": "Điền trợ từ: その事件 ___ めぐって、様々な噂が飛び交っている。",
        "answer": "を",
        "explanation": "Trợ từ cố định: をめぐって."
      },
      {
        "id": "jlpt-n2-megutte-6",
        "type": "choice",
        "prompt": "次期社長の座をめぐる ___ が激化している。",
        "options": [
          "争い",
          "協力",
          "感謝",
          "お礼"
        ],
        "answer": "争い",
        "explanation": "Xoay quanh chiếc ghế giám đốc tiếp theo: cuộc tranh giành (争い)."
      },
      {
        "id": "jlpt-n2-megutte-7",
        "type": "order",
        "prompt": "Sắp xếp: Các bên thảo luận xoay quanh các điều khoản trong bản hợp đồng.",
        "options": [
          "契約書の条件を",
          "めぐって",
          "双方が",
          "話し合っている"
        ],
        "answer": "契約書の条件をめぐって双方が話し合っている",
        "explanation": "Trật tự: Điều khoản hợp đồng + をめぐって + Đôi bên đàm phán."
      },
      {
        "id": "jlpt-n2-megutte-8",
        "type": "choice",
        "prompt": "原子力をめぐる安全性について、国民の間で ___ が分かれている。",
        "options": [
          "意見",
          "挨拶",
          "感謝",
          "趣味"
        ],
        "answer": "意見",
        "explanation": "Ý kiến bất đồng chia rẽ: 意見が分かれている."
      },
      {
        "id": "jlpt-n2-megutte-9",
        "type": "fill",
        "prompt": "Điền từ: 政策の優先順位を ___ 対立が続いている。",
        "answer": "めぐる",
        "explanation": "Bổ nghĩa cho 対立 (xung đột): をめぐる + N."
      },
      {
        "id": "jlpt-n2-megutte-10",
        "type": "order",
        "prompt": "Sắp xếp: Tranh luận sôi nổi nổ ra xoay quanh dự thảo ngân sách năm nay.",
        "options": [
          "今年度の予算案を",
          "めぐって",
          "熱心な議論が",
          "行われた"
        ],
        "answer": "今年度の予算案をめぐって熱心な議論が行われた",
        "explanation": "Trật tự: Dự thảo ngân sách + をめぐって + Tranh luận sôi nổi diễn ra."
      }
    ]
  },
  {
    "id": "jlpt-n2-komete",
    "pattern": "〜をこめて",
    "title": "Gửi gắm tất cả tâm tư, tình cảm",
    "level": "N2",
    "position": 342,
    "meaning": "【Dạng 1】Nhấn mạnh hành động hay món quà được thực hiện bằng trọn vẹn tấm lòng, cảm xúc dạt dào từ bên trong (Gửi gắm tất cả...)",
    "formation": "N (chỉ cảm xúc, tâm tư) + をこめて\nBổ nghĩa danh từ: N1 + をこめた + N2",
    "explanation": "Dùng khi bạn muốn người nhận cảm thấy giá trị tinh thần đằng sau một món quà, lá thư hay lời chúc — không phải làm cho có lệ mà đặt trọn tâm huyết, lòng biết ơn hoặc sự kính trọng vào từng chi tiết.",
    "notes": "Chú thích phân biệt: Danh từ trước をこめて chỉ đi với các từ tâm trạng, cảm xúc tinh thần (愛, 心, 感謝, 祈り, 願い, 怒り). Tuyệt đối không đi với đồ vật cụ thể.",
    "mistake": "Cảnh báo lỗi: Bổ nghĩa cho danh từ bắt buộc dùng をこめた (VD: 愛をこめた手紙, sai: 愛をこめて手紙).",
    "related": [
      "bridge-n2-27",
      "jlpt-n4-tameni"
    ],
    "examples": [
      {
        "ja": "定年退職を迎えた恩師へ、卒業生一同から感謝の思いをこめて花束を贈りました。",
        "kana": "ていねんたいしょくをむかえたおんしへ、そつぎょうせいいちどうからかんしゃのおもいをこめてはなたばをおくりました。",
        "vi": "Tập thể cựu học sinh đã gửi gắm trọn vẹn lòng tri ân qua bó hoa trao tặng thầy giáo nhân ngày thầy nghỉ hưu.",
        "readings": {
          "定年退職": "ていねんたいしょく",
          "迎えた": "むかえた",
          "恩師": "おんし",
          "卒業生一同": "そつぎょうせいいちどう",
          "感謝": "かんしゃ",
          "思い": "おもい",
          "花束": "はなたば",
          "贈りました": "おくりました"
        }
      },
      {
        "ja": "職人が一つひとつ魂をこめて彫り上げた木製のお椀は、手になじむ温もりがある。",
        "kana": "しょくにんがひとつひとつたましいをこめてほりあげたもくせいのおわんは、てになじむぬくもりがある。",
        "vi": "Chiếc bát gỗ người thợ thủ công dồn cả tâm huyết chạm khắc từng cái một mang lại cảm giác ấm áp vừa vặn trong lòng bàn tay.",
        "readings": {
          "職人": "しょくにん",
          "一": "ひと",
          "魂": "たましい",
          "彫り上げた": "ほりあげた",
          "木製": "もくせい",
          "お椀": "おわん",
          "手": "て",
          "温もり": "ぬくもり"
        }
      },
      {
        "ja": "被災地の一日も早い復興への願いをこめたチャリティーコンサートが開かれました。",
        "kana": "ひさいちのいちにちもはやいふっこうへのねがいをこめたちゃりてぃーこんさーとがひらかれました。",
        "vi": "Buổi hòa nhạc từ thiện gửi gắm ước nguyện mong vùng thiên tai sớm ngày hồi sinh đã được tổ chức.",
        "readings": {
          "被災地": "ひさいち",
          "一日": "いちにち",
          "早い": "はやい",
          "復興": "ふっこう",
          "願い": "ねがい",
          "開かれました": "ひらかれました"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-komete-1",
        "type": "choice",
        "prompt": "愛を ___ 編んだセーターを彼に贈った。",
        "options": [
          "こめて",
          "とおして",
          "めぐって",
          "かねて"
        ],
        "answer": "こめて",
        "explanation": "Gửi gắm trọn tình yêu thương: 愛をこめて."
      },
      {
        "id": "jlpt-n2-komete-2",
        "type": "fill",
        "prompt": "Điền từ bổ nghĩa danh từ: 感謝の気持ちを ___ 手紙を書きました。",
        "answer": "こめた",
        "explanation": "Bổ nghĩa cho 手紙 (bức thư): をこめた + N."
      },
      {
        "id": "jlpt-n2-komete-3",
        "type": "order",
        "prompt": "Sắp xếp: Tôi cầu nguyện bình an cho người dân vùng chịu thiên tai.",
        "options": [
          "被災地の人々のために",
          "祈りを",
          "こめて",
          "歌いました"
        ],
        "answer": "被災地の人々のために祈りをこめて歌いました",
        "explanation": "Trật tự: Đối tượng + 祈りを + こめて + Cất tiếng hát."
      },
      {
        "id": "jlpt-n2-komete-4",
        "type": "choice",
        "prompt": "心を ___ 歌う歌は、聴く人の胸を打つ。",
        "options": [
          "こめて",
          "めぐり",
          "あまり",
          "すぎて"
        ],
        "answer": "こめて",
        "explanation": "心をこめて: hát bằng cả con tim."
      },
      {
        "id": "jlpt-n2-komete-5",
        "type": "fill",
        "prompt": "Điền trợ từ: 怒り ___ こめて犯人を睨みつけた。",
        "answer": "を",
        "explanation": "怒りをこめて: dồn hết cơn thịnh nộ."
      },
      {
        "id": "jlpt-n2-komete-6",
        "type": "choice",
        "prompt": "合格の願いを ___ 、神社でお参りをした。",
        "options": [
          "こめて",
          "かぎり",
          "とおして",
          "わりに"
        ],
        "answer": "こめて",
        "explanation": "Gửi gắm ước nguyện đỗ đạt: 願いをこめて."
      },
      {
        "id": "jlpt-n2-komete-7",
        "type": "order",
        "prompt": "Sắp xếp: Đây là món quà tôi chọn bằng tất cả sự chân thành.",
        "options": [
          "真心",
          "をこめて",
          "選んだ",
          "品物です"
        ],
        "answer": "真心をこめて選んだ品物です",
        "explanation": "Trật tự: Chân thành + をこめて + Món đồ đã chọn."
      },
      {
        "id": "jlpt-n2-komete-8",
        "type": "choice",
        "prompt": "先生への敬意を ___ 、花束を贈呈した。",
        "options": [
          "こめて",
          "めぐって",
          "あまり",
          "とおり"
        ],
        "answer": "こめて",
        "explanation": "敬意をこめて: với trọn lòng tôn kính."
      },
      {
        "id": "jlpt-n2-komete-9",
        "type": "fill",
        "prompt": "Điền từ: 丹精を ___ 育てた花が綺麗に咲いた。",
        "answer": "こめて",
        "explanation": "丹精をこめて: dồn trọn tâm huyết chăm bẵm."
      },
      {
        "id": "jlpt-n2-komete-10",
        "type": "order",
        "prompt": "Sắp xếp: Anh ấy đã gửi cho cô ấy bức thư chứa chan tình cảm.",
        "options": [
          "彼は思いを",
          "こめた手紙を",
          "彼女に",
          "送った"
        ],
        "answer": "彼は思いをこめた手紙を彼女に送った",
        "explanation": "Trật tự: Chủ ngữ + Bức thư chứa chan tình cảm + Gửi người thương."
      }
    ]
  },
  {
    "id": "jlpt-n2-toshitemo",
    "pattern": "〜としても・にしても",
    "title": "Dẫu cho / Cho dù giả sử có... đi chăng nữa",
    "level": "N2",
    "position": 343,
    "meaning": "【Dạng 1】Giả định tạm thời một kịch bản dù xấu hay khó tới đâu để khẳng định lập trường không đổi (Giả sử có... đi nữa thì vẫn...)\n【Dạng 2】Tạm công nhận lý do người kia đưa ra là đúng đi, nhưng vẫn nhắc họ giữ chuẩn mực tối thiểu (Dẫu là... đi chăng nữa)",
    "formation": "Thể thường (V/A/N) + としても / にしても\n* Lưu ý: N/Aな có thể đi thẳng với としても hoặc であるとしても",
    "explanation": "Dùng trong tranh luận hoặc lên kế hoạch dự phòng: thay vì bác bỏ ngay giả thuyết của người khác, bạn tạm gật đầu cho qua ('cứ cho là bận thật đi...') rồi chốt ngay yêu cầu hay đánh giá của mình ở vế sau.",
    "notes": "Chú thích phân biệt:\n- 〜としても: Giả định thuần túy (dẫu cho ngày mai có tuyết rơi đi nữa thì tôi vẫn đi).\n- 〜にしても: Thường mang sắc thái nhượng bộ có phần bất mãn hoặc chấp nhận thực tại (dẫu là bận rộn đến mấy cũng phải gọi một cú điện thoại chứ).",
    "mistake": "Cảnh báo lỗi: Không dùng 〜としても cho các điều kiện kéo theo tự nhiên không có ý chí của con người.",
    "related": [
      "bridge-n2-43",
      "jlpt-n4-tara"
    ],
    "examples": [
      {
        "ja": "たとえ予算が半分に削られたとしても、展示会の質だけは絶対に落としません。",
        "kana": "たとえよさんがはんぶんにけずられたとしても、てんじかいのしつだけはぜったいにおとしません。",
        "vi": "Dẫu ngân sách có bị cắt giảm một nửa đi nữa thì riêng chất lượng buổi triển lãm tuyệt đối không hạ thấp.",
        "readings": {
          "予算": "よさん",
          "半分": "はんぶん",
          "削られた": "けずられた",
          "展示会": "てんじかい",
          "質": "しつ",
          "絶対": "ぜったい",
          "落としません": "おとしません"
        }
      },
      {
        "ja": "いくら疲れていたにしても、連絡もせず約束をすっぽかすのはよくありません。",
        "kana": "いくらつかれていたにしても、れんらくもせずやくそくをすっぽかすのはよくありません。",
        "vi": "Dù có mệt mỏi tới đâu đi chăng nữa, việc không báo lấy một câu mà bỏ bom cuộc hẹn là không được rồi.",
        "readings": {
          "疲れて": "つかれて",
          "連絡": "れんらく",
          "約束": "やくそく"
        }
      },
      {
        "ja": "仮に明日から新しい部署へ移るとしても、引き継ぎ資料だけは今日中にまとめます。",
        "kana": "かりにあしたからあたらしいぶしょへうつるとしても、ひきつぎしりょうだけはきょうじゅうにまとめます。",
        "vi": "Giả sử ngày mai có phải chuyển sang phòng ban mới ngay thì ít nhất tài liệu bàn giao tôi cũng làm xong trong hôm nay.",
        "readings": {
          "仮": "かり",
          "明日": "あした",
          "新しい": "あたらしい",
          "部署": "ぶしょ",
          "移る": "うつる",
          "引き継ぎ資料": "ひきつぎしりょう",
          "今日中": "きょうじゅう"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-toshitemo-1",
        "type": "choice",
        "prompt": "たとえ大雪が降った ___ 、試合は予定通り行われます。",
        "options": [
          "としても",
          "あまりに",
          "かぎりに",
          "とおりに"
        ],
        "answer": "としても",
        "explanation": "Giả định nhượng bộ: たとえ〜としても: 降ったとしても."
      },
      {
        "id": "jlpt-n2-toshitemo-2",
        "type": "fill",
        "prompt": "Điền từ đi kèm với たとえ: たとえ反対された ___ 、自分の夢を諦めない。",
        "answer": "としても",
        "explanation": "Cặp phó từ liên kết: たとえ〜としても."
      },
      {
        "id": "jlpt-n2-toshitemo-3",
        "type": "order",
        "prompt": "Sắp xếp: Cho dù có mua được đi nữa thì cũng không có chỗ để đặt.",
        "options": [
          "買える",
          "としても",
          "置く場所が",
          "ありません"
        ],
        "answer": "買えるとしても置く場所がありません",
        "explanation": "Trật tự: V khả năng + として + Vế phủ định điều kiện."
      },
      {
        "id": "jlpt-n2-toshitemo-4",
        "type": "choice",
        "prompt": "冗談 ___ 、言っていいことと悪いことがある。",
        "options": [
          "にしても",
          "あまりに",
          "かぎりに",
          "とおりに"
        ],
        "answer": "にしても",
        "explanation": "Nhượng bộ thực tế: N + にしても (dẫu chỉ là đùa)."
      },
      {
        "id": "jlpt-n2-toshitemo-5",
        "type": "fill",
        "prompt": "Điền từ nhượng bộ: いくら安かった ___ 、必要のないものは買わない。",
        "answer": "にしても",
        "explanation": "いくら〜にしても: dẫu cho có rẻ đến mấy."
      },
      {
        "id": "jlpt-n2-toshitemo-6",
        "type": "choice",
        "prompt": "全員が賛成したとしても、私は反対 ___ 。",
        "options": [
          "します",
          "しました",
          "するだろう",
          "した"
        ],
        "answer": "します",
        "explanation": "Ý chí kiên định không đổi: 反対します."
      },
      {
        "id": "jlpt-n2-toshitemo-7",
        "type": "order",
        "prompt": "Sắp xếp: Dẫu có trúng tuyển đi nữa thì học phí cũng quá đắt đỏ.",
        "options": [
          "合格したとしても",
          "学費が",
          "高すぎて",
          "通えない"
        ],
        "answer": "合格したとしても学費が高すぎて通えない",
        "explanation": "Trật tự: Thi đỗ chăng nữa + Học phí quá đắt + Không thể đi học."
      },
      {
        "id": "jlpt-n2-toshitemo-8",
        "type": "choice",
        "prompt": "引き受ける ___ 、締め切りは守ってください。",
        "options": [
          "にしても",
          "あまり",
          "くせに",
          "とおり"
        ],
        "answer": "にしても",
        "explanation": "V từ điển + にしても (dẫu có nhận lời làm)."
      },
      {
        "id": "jlpt-n2-toshitemo-9",
        "type": "fill",
        "prompt": "Điền thể chia của なる: プロに ___ としても、毎日の練習は欠かせない。",
        "answer": "なる",
        "explanation": "V từ điển + としても: プロになるとしても."
      },
      {
        "id": "jlpt-n2-toshitemo-10",
        "type": "order",
        "prompt": "Sắp xếp: Dù lý do là gì đi nữa thì bạo lực là điều không thể tha thứ.",
        "options": [
          "どんな理由が",
          "あるにしても",
          "暴力は",
          "許されない"
        ],
        "answer": "どんな理由があるにしても暴力は許されない",
        "explanation": "Trật tự: Dù bất kể lý do gì + あるにしても + Bạo lực không thể dung thứ."
      }
    ]
  },
  {
    "id": "jlpt-n2-kagiri",
    "pattern": "〜限り・限らない",
    "title": "Chừng nào còn... thì / Trong phạm vi giới hạn",
    "level": "N2",
    "position": 344,
    "meaning": "【Dạng 1】Nêu điều kiện duy trì trạng thái: chừng nào hoàn cảnh trước còn giữ nguyên thì vế sau vẫn tiếp diễn (〜限り)\n【Dạng 2】Chốt phạm vi trách nhiệm của lời nói dựa trên thông tin mình nắm được (Trong phạm vi tôi biết/xem)\n【Dạng 3】Nhắc nhở thận trọng đừng vơ đũa cả nắm từ một dấu hiệu đơn lẻ (Không hẳn cứ... là...)",
    "formation": "【Dạng 1】V thể thường / Aい / Aな + な / N + である + 限り(は)\n【Dạng 2】V từ điển (知る, 見る, 聞く, 調べる) + 限りでは\n【Dạng 3】Thể thường + とは限らない",
    "explanation": "Dùng để đặt ranh giới an toàn cho phát ngôn của bạn: lúc khẳng định lòng kiên trì chừng nào còn sức thì vẫn cố; lúc khoanh vùng thông tin chính xác trong phạm vi mình đã tra cứu để khỏi nói quá; hay khi nhắc người khác đừng vội tin tuyệt đối vào một khuôn mẫu.",
    "notes": "Chú thích phân biệt:\n- 〜限り: Giới hạn biên độ (chừng nào còn sống, tôi còn yêu em).\n- 〜だけに: Vì có lý do đặc biệt nên mức độ càng sâu đậm hơn.",
    "mistake": "Cảnh báo lỗi: Trong Dạng 2, động từ thường hạn chế ở nhóm tri giác: 私が知っている限り (trong phạm vi tôi biết), 調べた限り (theo những gì tra cứu).",
    "related": [
      "bridge-n2-44",
      "bridge-n3-12"
    ],
    "examples": [
      {
        "ja": "この商店街に常連のお客さんが来てくれる限りは、店を閉めるつもりはありません。",
        "kana": "このしょうてんがいにじょうれんのおきゃくさんがきてくれるかぎりは、みせをしめるつもりはありません。",
        "vi": "Chừng nào vẫn còn khách quen ghé qua dãy phố này thì tôi chưa có ý định đóng cửa tiệm đâu.",
        "readings": {
          "商店街": "しょうてんがい",
          "常連": "じょうれん",
          "お客": "おきゃく",
          "来て": "きて",
          "限り": "かぎり",
          "店": "みせ",
          "閉める": "しめる"
        }
      },
      {
        "ja": "過去の議事録を調べた限りでは、そのような規則が可決された記録は見当たりません。",
        "kana": "かこのぎじろくをしらべたかぎりでは、そのようなきそくがかけつされたきろくはみあたりません。",
        "vi": "Theo như những gì tôi rà lại trong biên bản các cuộc họp trước thì không thấy ghi nhận quy định nào như vậy được thông qua cả.",
        "readings": {
          "過去": "かこ",
          "議事録": "ぎじろく",
          "調べた": "しらべた",
          "限り": "かぎり",
          "規則": "きそく",
          "可決": "かけつ",
          "記録": "きろく",
          "見当たりません": "みあたりません"
        }
      },
      {
        "ja": "口コミの件数が多いお店だからといって、自分の好みに合うとは限りません。",
        "kana": "くちこみのけんすうがおおいおみせだからといって、じぶんのこのみにあうとはかぎりません。",
        "vi": "Một quán có nhiều lượt đánh giá trên mạng đi nữa cũng chưa chắc đã hợp khẩu vị của riêng mình.",
        "readings": {
          "口コミ": "くちこみ",
          "件数": "けんすう",
          "多い": "おおい",
          "店": "みせ",
          "自分": "じぶん",
          "好み": "このみ",
          "合う": "あう",
          "限らない": "かぎらない",
          "限りません": "かぎりません"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-kagiri-1",
        "type": "choice",
        "prompt": "体が健康で ___ 、いくらでも働ける。",
        "options": [
          "ある限り",
          "あるあまり",
          "あるわりに",
          "あるとおり"
        ],
        "answer": "ある限り",
        "explanation": "Chừng nào còn điều kiện: N + である限り."
      },
      {
        "id": "jlpt-n2-kagiri-2",
        "type": "fill",
        "prompt": "Điền từ giới hạn nhận thức: 私が調べた ___ では、異常は見つかりませんでした。",
        "answer": "限り",
        "explanation": "Trong phạm vi đã điều tra: 調べた限りでは."
      },
      {
        "id": "jlpt-n2-kagiri-3",
        "type": "order",
        "prompt": "Sắp xếp: Giàu có chưa hẳn đã là hạnh phúc.",
        "options": [
          "お金持ちだからといって",
          "幸せだとは",
          "限らない",
          "ですよ"
        ],
        "answer": "お金持ちだからといって幸せだとは限らないですよ",
        "explanation": "Trật tự: Tiền đề giàu có + Phủ định chưa chắc hạnh phúc + とは限らない."
      },
      {
        "id": "jlpt-n2-kagiri-4",
        "type": "choice",
        "prompt": "生きている ___ 、希望を捨ててはいけない。",
        "options": [
          "限り",
          "あまり",
          "くせに",
          "わりに"
        ],
        "answer": "限り",
        "explanation": "Chừng nào còn sống: 生きている限り."
      },
      {
        "id": "jlpt-n2-kagiri-5",
        "type": "fill",
        "prompt": "Điền từ phủ định: 日本人だからといって、全員が敬語を正しく使えるとは ___ 。",
        "answer": "限らない",
        "explanation": "Chưa chắc đã: とは限らない."
      },
      {
        "id": "jlpt-n2-kagiri-6",
        "type": "choice",
        "prompt": "私の記憶にある ___ 、そんな約束はしていません。",
        "options": [
          "限り",
          "ところ",
          "とおり",
          "わけ"
        ],
        "answer": "限り",
        "explanation": "Trong phạm vi ký ức của tôi: 記憶にある限り."
      },
      {
        "id": "jlpt-n2-kagiri-7",
        "type": "order",
        "prompt": "Sắp xếp: Chừng nào chưa giải quyết được vấn đề này thì không thể yên tâm.",
        "options": [
          "この問題が",
          "解決しない限り",
          "安心することは",
          "できない"
        ],
        "answer": "この問題が解決しない限り安心することはできない",
        "explanation": "Trật tự: Vない + 限り + Không thể an lòng."
      },
      {
        "id": "jlpt-n2-kagiri-8",
        "type": "choice",
        "prompt": "時間の許す ___ 、観光地を巡りたい。",
        "options": [
          "限り",
          "あまり",
          "せいで",
          "おかげ"
        ],
        "answer": "限り",
        "explanation": "Trong giới hạn thời gian cho phép: 時間の許す限り."
      },
      {
        "id": "jlpt-n2-kagiri-9",
        "type": "fill",
        "prompt": "Điền thể chia của 続ける: 諦めずに ___ 限り、可能性はゼロではない。",
        "answer": "続ける",
        "explanation": "V từ điển + 限り: 続ける限り (chừng nào còn kiên trì tiếp tục)."
      },
      {
        "id": "jlpt-n2-kagiri-10",
        "type": "order",
        "prompt": "Sắp xếp: Lực lượng cảnh sát đã nỗ lực hết sức mình.",
        "options": [
          "警察は",
          "力の限りを",
          "尽くして",
          "捜査を続けた"
        ],
        "answer": "警察は力の限りを尽くして捜査を続けた",
        "explanation": "Trật tự: Chủ ngữ + Dốc hết sức mình (力の限りを尽くして) + Điều tra."
      }
    ]
  },
  {
    "id": "jlpt-n2-ue-de",
    "pattern": "〜上で・上の",
    "title": "Sau khi làm A thì làm B / Về mặt",
    "level": "N2",
    "position": 345,
    "meaning": "【Dạng 1】Nhấn mạnh đã chuẩn bị kỹ càng bước tiền đề rồi mới chốt quyết định hay bắt tay làm bước sau (Vた + 上で)\n【Dạng 2】Chỉ rõ phạm vi hay góc độ khi bàn bạc, thực hiện một việc chuyên môn (Vる／Nの + 上で)",
    "formation": "【Dạng 1】Vた + 上で / N + の上で\n【Dạng 2】V từ điển + 上で(は) / N + の上で(は) (bổ nghĩa danh từ: 上の + N)",
    "explanation": "Khác với てから chỉ kể thứ tự trước sau đơn thuần, Vた上で tạo cảm giác cân nhắc chín chắn — như đọc kỹ điều khoản rồi mới ký tên, khảo sát xong xuôi mới triển khai dự án. Còn Vる上で giúp bạn nêu điều cần lưu ý trong quá trình thực hiện công việc đó.",
    "notes": "Chú thích phân biệt:\n- Vた上で: Nhấn mạnh tính suy xét, bàn bạc kĩ lưỡng (sau khi thảo luận mới ký hợp đồng).\n- Vてから: Thứ tự thời gian thuần túy (rửa tay xong ăn cơm).",
    "mistake": "Cảnh báo lỗi: Nhầm lẫn giữa Vた上で (sau khi làm) và Vる上で (trong quá trình / để làm được việc đó).",
    "related": [
      "bridge-n2-32",
      "jlpt-n5-tekara"
    ],
    "examples": [
      {
        "ja": "利用規約の細部まで目を通した上で、同意ボタンをクリックしてください。",
        "kana": "りようきやくのさいぶまでめをとおしたうえで、どういぼたんをくりっくしてください。",
        "vi": "Hãy đọc kỹ từng chi tiết trong điều khoản sử dụng rồi mới nhấn nút đồng ý nhé.",
        "readings": {
          "利用規約": "りようきやく",
          "細部": "さいぶ",
          "目": "め",
          "通した": "とおした",
          "上": "うえ",
          "同意": "どうい"
        }
      },
      {
        "ja": "長期の海外赴任を続ける上で、現地の医療事情を把握しておくことは欠かせません。",
        "kana": "ちょうきのかいがいふにんをつづけるうえで、げんちのいりょうじじょうをはあくしておくことはかかせません。",
        "vi": "Trong quá trình công tác dài hạn ở nước ngoài, việc nắm rõ tình hình y tế sở tại là điều không thể thiếu.",
        "readings": {
          "長期": "ちょうき",
          "海外赴任": "かいがいふにん",
          "続ける": "つづける",
          "上": "うえ",
          "現地": "げんち",
          "医療事情": "いりょうじじょう",
          "把握": "はあく",
          "欠かせません": "かかせません"
        }
      },
      {
        "ja": "データ上の数値は順調ですが、現場の肌感覚も大切にして判断したい。",
        "kana": "でーたじょうのすうちはじゅんちょうですが、げんばのはだかんかくもたいせつにしてはんだんしたい。",
        "vi": "Số liệu trên báo cáo trông rất khả quan đấy, nhưng tôi vẫn muốn coi trọng cả cảm nhận thực tế tại hiện trường để quyết định.",
        "readings": {
          "上": "じょう",
          "数値": "すうち",
          "順調": "じゅんちょう",
          "現場": "げんば",
          "肌感覚": "はだかんかく",
          "大切": "たいせつ",
          "判断": "はんだん"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-ue-de-1",
        "type": "choice",
        "prompt": "内容をよく確認した ___ 、サインをしてください。",
        "options": [
          "上で",
          "あまり",
          "くせに",
          "かぎり"
        ],
        "answer": "上で",
        "explanation": "Sau khi kiểm tra kỹ lưỡng: Vた + 上で: 確認した上で."
      },
      {
        "id": "jlpt-n2-ue-de-2",
        "type": "fill",
        "prompt": "Điền trợ từ nối danh từ: 契約書は双方合意 ___ 上で取り交わされた。",
        "answer": "の",
        "explanation": "N + の + 上で: 合意の上で (trên cơ sở đôi bên đồng thuận)."
      },
      {
        "id": "jlpt-n2-ue-de-3",
        "type": "order",
        "prompt": "Sắp xếp: Trong quá trình làm việc, sự giao tiếp là không thể thiếu.",
        "options": [
          "仕事をする",
          "上で",
          "コミュニケーションは",
          "欠かせない"
        ],
        "answer": "仕事をする上でコミュニケーションは欠かせない",
        "explanation": "Trật tự: V từ điển + 上で + Giao tiếp là không thể thiếu."
      },
      {
        "id": "jlpt-n2-ue-de-4",
        "type": "choice",
        "prompt": "健康 ___ の理由により、退職することにいたしました。",
        "options": [
          "上",
          "中",
          "下",
          "外"
        ],
        "answer": "上",
        "explanation": "Bổ nghĩa danh từ lý do sức khỏe: 健康上の理由."
      },
      {
        "id": "jlpt-n2-ue-de-5",
        "type": "fill",
        "prompt": "Điền thể chia của 検討する: 社内で十分に ___ 上で、お返事いたします。",
        "answer": "検討した",
        "explanation": "Vた + 上で: 検討した上で (sau khi cân nhắc kỹ)."
      },
      {
        "id": "jlpt-n2-ue-de-6",
        "type": "choice",
        "prompt": "アパートを借りる ___ 、連帯保証人が必要になる。",
        "options": [
          "上で",
          "あまり",
          "くせに",
          "わりに"
        ],
        "answer": "上で",
        "explanation": "Trong quá trình thuê nhà: 借りる上で."
      },
      {
        "id": "jlpt-n2-ue-de-7",
        "type": "order",
        "prompt": "Sắp xếp: Xét về mặt pháp lý thì hành động này không có bất kỳ vấn đề gì.",
        "options": [
          "法律の",
          "上では",
          "何の問題も",
          "ありません"
        ],
        "answer": "法律の上では何の問題もありません",
        "explanation": "Trật tự: N + の上では + Hoàn toàn không có vấn đề gì."
      },
      {
        "id": "jlpt-n2-ue-de-8",
        "type": "choice",
        "prompt": "実物を見た ___ ないと、購入は決められません。",
        "options": [
          "上で",
          "あまり",
          "くせに",
          "かぎり"
        ],
        "answer": "上で",
        "explanation": "Vた上でないと: nếu không sau khi xem tận mắt."
      },
      {
        "id": "jlpt-n2-ue-de-9",
        "type": "fill",
        "prompt": "Điền từ: 計画を立てる ___ で、予算の把握が不可欠だ。",
        "answer": "上",
        "explanation": "V từ điển + 上で: 立てる上で (trong quá trình lập kế hoạch)."
      },
      {
        "id": "jlpt-n2-ue-de-10",
        "type": "order",
        "prompt": "Sắp xếp: Sau khi đã suy nghĩ thấu đáo, tôi quyết định nhận công việc này.",
        "options": [
          "熟慮した",
          "上で",
          "この仕事を",
          "引き受けることにした"
        ],
        "answer": "熟慮した上でこの仕事を引き受けることにした",
        "explanation": "Trật tự: Vた + 上で + Quyết định nhận lời."
      }
    ]
  },
  {
    "id": "jlpt-n2-wari-ni",
    "pattern": "〜割に・割には",
    "title": "So với mức độ... thì kết quả ngoài dự kiến",
    "level": "N2",
    "position": 346,
    "meaning": "【Dạng 1】Nhận xét độ vênh bất ngờ giữa thực tế nhận được với cái giá, thời gian hay tuổi tác bỏ ra (So với mức đó thì...)",
    "formation": "Thể thường (V/A/N) + 割に(は)\n- Aな + な + 割に\n- N + の + 割に",
    "explanation": "Dùng khi bạn thấy kết quả thực tế lời hơn hoặc lỗ hơn so với tương quan bình thường — ví dụ khen quán ăn tiền ít mà phần ăn đầy đặn bất ngờ, hoặc thở dài sao tốn bao công sức mà thu lại chẳng bõ.",
    "notes": "Chú thích phân biệt:\n- 〜割には: Có thể đi với các từ có giá trị đo lường, giá tiền, độ tuổi cụ thể (70 tuổi, 1000 yên).\n- 〜にしては: Không đi trực tiếp với con số chỉ lượng đo lường chung chung mà đi với một sự kiện mốc cụ thể.",
    "mistake": "Cảnh báo lỗi: Danh từ đi với 割に bắt buộc phải có trợ từ の (VD: 年齢の割に, sai: 年齢割に).",
    "related": [
      "bridge-n2-30",
      "jlpt-n4-noni"
    ],
    "examples": [
      {
        "ja": "駅前の定食屋はワンコインという安さの割に、小鉢までついて大満足のボリュームです。",
        "kana": "えきまえのていしょくやはわんこいんというやすさのわりに、こばちまでついてだいまんぞくのぼりゅーむです。",
        "vi": "Quán cơm trước ga so với mức giá rẻ bèo chỉ một đồng xu mà có đủ cả món phụ đi kèm, ăn no căng bụng luôn.",
        "readings": {
          "駅前": "えきまえ",
          "定食屋": "ていしょくや",
          "安さ": "やすさ",
          "割": "わり",
          "小鉢": "こばち",
          "大満足": "だいまんぞく"
        }
      },
      {
        "ja": "これだけ宣伝費をかけた割には、イベント当日の来場者数が思ったほど伸びませんでした。",
        "kana": "これだけせんでんひをかけたわりには、いべんととうじつのらいじょうしゃすうがおもったほどのびませんでした。",
        "vi": "So với số tiền quảng cáo đổ vào nhiều như thế thì lượng khách tới dự ngày diễn ra sự kiện lại không tăng được như kỳ vọng.",
        "readings": {
          "宣伝費": "せんでんひ",
          "割": "わり",
          "当日": "とうじつ",
          "来場者数": "らいじょうしゃすう",
          "思った": "おもった",
          "伸びませんでした": "のびませんでした"
        }
      },
      {
        "ja": "見た目はずいぶん頑丈そうな割に、このプラスチック製の棚は重い本を載せるとたわみます。",
        "kana": "みためはずいぶんがんじょうそうなわりに、このぷらすちっくせいのたなはおもいほんをのせるとたわみます。",
        "vi": "Trông bề ngoài có vẻ cứng cáp lắm vậy mà cái kệ nhựa này hễ chất sách nặng lên là hơi bị võng xuống.",
        "readings": {
          "見た目": "みため",
          "頑丈そう": "がんじょうそう",
          "割": "わり",
          "製": "せい",
          "棚": "たな",
          "重い": "おもい",
          "本": "ほん",
          "載せる": "のせる"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-wari-ni-1",
        "type": "choice",
        "prompt": "この服は安かった ___ 、生地がしっかりしていて長持ちする。",
        "options": [
          "割に",
          "あまり",
          "くせに",
          "かぎり"
        ],
        "answer": "割に",
        "explanation": "So với mức giá rẻ: 安かった割に."
      },
      {
        "id": "jlpt-n2-wari-ni-2",
        "type": "fill",
        "prompt": "Điền trợ từ liên kết danh từ: 年齢 ___ 割には若く見えますね。",
        "answer": "の",
        "explanation": "N + の + 割に: 年齢の割には."
      },
      {
        "id": "jlpt-n2-wari-ni-3",
        "type": "order",
        "prompt": "Sắp xếp: Căn phòng này so với độ rộng thì tiền thuê rất hời.",
        "options": [
          "広い",
          "割には",
          "家賃が",
          "安いです"
        ],
        "answer": "広い割には家賃が安いです",
        "explanation": "Trật tự: Tính từ い + 割には + Tiền thuê rẻ."
      },
      {
        "id": "jlpt-n2-wari-ni-4",
        "type": "choice",
        "prompt": "彼女はよく食べる ___ 、ちっとも太らない。",
        "options": [
          "割に",
          "あまり",
          "ために",
          "とおり"
        ],
        "answer": "割に",
        "explanation": "V từ điển + 割に: 食べる割に (ăn nhiều thế mà không mập)."
      },
      {
        "id": "jlpt-n2-wari-ni-5",
        "type": "fill",
        "prompt": "Điền từ nối tính từ đuôi な: 静か ___ 割に、便利な場所にあります。",
        "answer": "な",
        "explanation": "Tính từ な + な + 割に: 静かな割に."
      },
      {
        "id": "jlpt-n2-wari-ni-6",
        "type": "choice",
        "prompt": "練習をあまりしなかった ___ 、いい結果が出せた。",
        "options": [
          "割に",
          "くせに",
          "あまり",
          "ために"
        ],
        "answer": "割に",
        "explanation": "Ít tập vậy mà kết quả tốt ngoài mong đợi: しなかった割に."
      },
      {
        "id": "jlpt-n2-wari-ni-7",
        "type": "order",
        "prompt": "Sắp xếp: Đồ đạc này kích cỡ nhỏ vậy mà chứa được nhiều thứ.",
        "options": [
          "小さい",
          "割に",
          "荷物が",
          "たくさん入る"
        ],
        "answer": "小さい割に荷物がたくさん入る",
        "explanation": "Trật tự: Nhỏ gọn + 割に + Chứa được nhiều."
      },
      {
        "id": "jlpt-n2-wari-ni-8",
        "type": "choice",
        "prompt": "初心者 ___ は、とても上手に弾けていますね。",
        "options": [
          "の割に",
          "のあまり",
          "のくせに",
          "のとおり"
        ],
        "answer": "の割に",
        "explanation": "So với người mới bắt đầu: 初心者の割には."
      },
      {
        "id": "jlpt-n2-wari-ni-9",
        "type": "fill",
        "prompt": "Điền thể đúng của 働く: 毎日一生懸命 ___ 割には、給料が上がらない。",
        "answer": "働いている",
        "explanation": "Vている + 割には: Cày cuốc thế mà lương không tăng."
      },
      {
        "id": "jlpt-n2-wari-ni-10",
        "type": "order",
        "prompt": "Sắp xếp: Món đồ này rẻ vậy mà tính năng lại đa dạng bất ngờ.",
        "options": [
          "低価格の",
          "割に",
          "機能が",
          "充実している"
        ],
        "answer": "低価格の割に機能が充実している",
        "explanation": "Trật tự: Giá thấp + 割に + Tính năng đầy đủ."
      }
    ]
  },
  {
    "id": "jlpt-n2-ni-sakadatte",
    "pattern": "〜に先立って・に先立ち",
    "title": "Trước khi tiến hành sự kiện lớn quan trọng",
    "level": "N2",
    "position": 347,
    "meaning": "【Dạng 1】Trang trọng thông báo bước chuẩn bị, lễ mở màn hay cuộc họp diễn ra ngay trước thềm một sự kiện quy mô lớn (Trước thềm..., mở đường cho...)",
    "formation": "N + に先立って / に先立ち (văn viết trang trọng)\nV từ điển + の / ことに先立って\nBổ nghĩa cho danh từ: N1 + に先立つ + N2",
    "explanation": "Khác với 前に dùng trong chuyện vặt hàng ngày, に先立って mang nhịp trang trọng của tin tức, thông cáo báo chí hay lễ khởi công — nêu rõ một khâu tiền đề được thực hiện chỉnh chu ngay trước giờ G của dự án hoặc sự kiện chính.",
    "notes": "Chú thích phân biệt:\n- 〜に先立って: Sự kiện có tính công cộng, tập thể, quy mô lớn (khai mạc hội nghị, bấm máy bộ phim, mở cửa nhà ga).\n- 〜まえに: Dùng cho mọi việc sinh hoạt cá nhân đời thường (trước khi ăn cơm, trước khi ngủ).",
    "mistake": "Cảnh báo lỗi: Tuyệt đối không dùng に先立って cho việc cá nhân vụn vặt (sai: 寝るに先立って歯を磨く, đúng: 寝る前に).",
    "related": [
      "bridge-n2-25",
      "jlpt-n5-maeni"
    ],
    "examples": [
      {
        "ja": "新しい商業施設のグランドオープンに先立って、近隣住民向けのプレオープンが実施された。",
        "kana": "あたらしいしょうぎょうしせつのぐらんどおーぷんにさきだって、きんりんじゅうみんむけのぷれおーぷんがじっしされた。",
        "vi": "Trước thềm ngày khai trương chính thức trung tâm thương mại mới, buổi mở cửa thử nghiệm dành riêng cho cư dân lân cận đã được tổ chức.",
        "readings": {
          "新しい": "あたらしい",
          "商業施設": "しょうぎょうしせつ",
          "先立って": "さきだって",
          "近隣住民向": "きんりんじゅうみんむ",
          "実施": "じっし"
        }
      },
      {
        "ja": "全国ツアーの開幕に先立ち、メンバーが公式サイトで意気込みを語る動画を公開した。",
        "kana": "ぜんこくつあーのかいまくにさきだち、めんばーがこうしきさいとでいきごみをかたるどうがをこうかいした。",
        "vi": "Ngay trước ngày mở màn chuyến lưu diễn toàn quốc, các thành viên đã đăng tải video chia sẻ quyết tâm trên trang chủ.",
        "readings": {
          "全国": "ぜんこく",
          "開幕": "かいまく",
          "先立ち": "さきだち",
          "公式サイト": "こうしきさいと",
          "意気込み": "いきごみ",
          "語る": "かたる",
          "動画": "どうが",
          "公開": "こうかい"
        }
      },
      {
        "ja": "新制度を全社へ導入するに先立つ試験運用が、来月から営業部で始まります。",
        "kana": "しんせいどをぜんしゃへどうにゅうするにさきだつしけんうんようが、らいげつからえいぎょうぶではじまります。",
        "vi": "Đợt vận hành thử nghiệm mở đường trước khi áp dụng chế độ mới cho toàn công ty sẽ bắt đầu từ tháng sau tại phòng Kinh doanh.",
        "readings": {
          "新制度": "しんせいど",
          "全社": "ぜんしゃ",
          "導入": "どうにゅう",
          "先立つ": "さきだつ",
          "試験運用": "しけんうんよう",
          "来月": "らいげつ",
          "営業部": "えいぎょうぶ",
          "始まります": "はじまります"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-ni-sakadatte-1",
        "type": "choice",
        "prompt": "試合の開始に ___ 、国家斉唱が行われた。",
        "options": [
          "先立って",
          "伴って",
          "応じて",
          "向かって"
        ],
        "answer": "先立って",
        "explanation": "Trước khi bắt đầu trận đấu long trọng: 開始に先立って."
      },
      {
        "id": "jlpt-n2-ni-sakadatte-2",
        "type": "fill",
        "prompt": "Điền trợ từ: 会議の開催 ___ 先立ち、資料を配布いたします。",
        "answer": "に",
        "explanation": "Cấu trúc trang trọng: N + に先立ち."
      },
      {
        "id": "jlpt-n2-ni-sakadatte-3",
        "type": "order",
        "prompt": "Sắp xếp: Trước khi mở cửa triển lãm, buổi chiếu thử đã được tổ chức.",
        "options": [
          "展覧会のオープンに",
          "先立って",
          "内覧会が",
          "催された"
        ],
        "answer": "展覧会のオープンに先立って内覧会が催された",
        "explanation": "Trật tự: Sự kiện + に先立って + Buổi xem thử được tổ chức."
      },
      {
        "id": "jlpt-n2-ni-sakadatte-4",
        "type": "choice",
        "prompt": "総選挙に ___ 演説会が開かれた。",
        "options": [
          "先立つ",
          "先立って",
          "先立ち",
          "先立てば"
        ],
        "answer": "先立つ",
        "explanation": "Bổ nghĩa cho danh từ 演説会: に先立つ + N."
      },
      {
        "id": "jlpt-n2-ni-sakadatte-5",
        "type": "fill",
        "prompt": "Điền từ hóa danh từ: 出発 ___ に先立って荷物の点検を行う。",
        "answer": "するの",
        "explanation": "V từ điển + のに先立って: 出発するのに先立って."
      },
      {
        "id": "jlpt-n2-ni-sakadatte-6",
        "type": "choice",
        "prompt": "新しい事業を始めるに ___ 、綿密な市場調査を行った。",
        "options": [
          "先立ち",
          "かぎり",
          "あまり",
          "とおり"
        ],
        "answer": "先立ち",
        "explanation": "Trước khi bắt đầu dự án mới: 始めるに先立ち."
      },
      {
        "id": "jlpt-n2-ni-sakadatte-7",
        "type": "order",
        "prompt": "Sắp xếp: Trước giờ ký hiệp ước, các bên đã chụp ảnh lưu niệm.",
        "options": [
          "調印式に",
          "先立って",
          "記念撮影が",
          "行われた"
        ],
        "answer": "調印式に先立って記念撮影が行われた",
        "explanation": "Trật tự: Lễ ký kết + に先立って + Chụp ảnh lưu niệm."
      },
      {
        "id": "jlpt-n2-ni-sakadatte-8",
        "type": "choice",
        "prompt": "本公演に先立って、無料の ___ 公演が開催された。",
        "options": [
          "プレ",
          "アフター",
          "ポスト",
          "ラスト"
        ],
        "answer": "プレ",
        "explanation": "プレ公演: buổi diễn tiền sự kiện (pre-performance)."
      },
      {
        "id": "jlpt-n2-ni-sakadatte-9",
        "type": "fill",
        "prompt": "Điền từ: 実験を ___ に先立って、安全確認を徹底する。",
        "answer": "行うの",
        "explanation": "V từ điển + のに先立って: 行うのに先立って."
      },
      {
        "id": "jlpt-n2-ni-sakadatte-10",
        "type": "order",
        "prompt": "Sắp xếp: Trước thềm đàm phán chính thức, hai nhà lãnh đạo đã bắt tay thân mật.",
        "options": [
          "首脳会談に",
          "先立ち",
          "両首脳が",
          "固い握手を交わした"
        ],
        "answer": "首脳会談に先立ち両首脳が固い握手を交わした",
        "explanation": "Trật tự: Hội đàm thượng đỉnh + に先立ち + Bắt tay thân mật."
      }
    ]
  },
  {
    "id": "jlpt-n2-te-hajimete",
    "pattern": "〜てはじめて",
    "title": "Chỉ sau khi... mới nhận ra / mới hiểu được",
    "level": "N2",
    "position": 348,
    "meaning": "【Dạng 1】Đánh dấu bước ngoặt nhận thức: chỉ sau khi đích thân nếm trải biến cố hay bước vào hoàn cảnh đó mới vỡ lẽ ra bài học trước kia chưa từng biết",
    "formation": "V thể て + はじめて\n* Thường kết thúc bằng: 〜と分かった, 〜に気づいた, 〜を知った",
    "explanation": "Dùng khi bạn muốn chia sẻ một bài học thấm thía rút ra từ trải nghiệm xương máu — những thứ dù người ngoài nói rát cổ bỏng họng trước đó mình cũng chẳng hiểu hết, chỉ tới lúc tự mình bước vào mới ngộ ra sâu sắc.",
    "notes": "Chú thích phân biệt:\n- 〜てはじめて: Nhấn mạnh sự giác ngộ, nhận ra chân lý sau trải nghiệm.\n- 〜てから: Chỉ thuần túy là mốc thời gian (kể từ khi... thì tiếp diễn mãi).",
    "mistake": "Cảnh báo lỗi: Vế sau thường là nhận thức mới xuất hiện trong đầu (thấu hiểu, nhận ra), không dùng cho những hành động thông thường vô cảm.",
    "related": [
      "bridge-n2-25",
      "jlpt-n5-tekara"
    ],
    "examples": [
      {
        "ja": "自分が部下を持つ立場になってはじめて、かつての上司の悩みが理解できるようになった。",
        "kana": "じぶんがぶかをもつたちばになってはじめて、かつてのじょうしのなやみがりかいできるようになった。",
        "vi": "Phải tới khi tự mình đứng vào vị trí quản lý cấp dưới rồi tôi mới hiểu thấu nỗi trăn trở của sếp cũ ngày trước.",
        "readings": {
          "自分": "じぶん",
          "部下": "ぶか",
          "持つ": "もつ",
          "立場": "たちば",
          "上司": "じょうし",
          "悩み": "なやみ",
          "理解": "りかい"
        }
      },
      {
        "ja": "海外で言葉の通じない経験をしてはじめて、笑顔や身振りの大切さを実感した。",
        "kana": "かいがいでことばのつうじないけいけんをしてはじめて、えがおやみぶりのたいせつさをじっかんした。",
        "vi": "Chỉ sau khi trải qua cảnh bất đồng ngôn ngữ ở xứ người, tôi mới thấm thía giá trị của nụ cười và cử chỉ giao tiếp.",
        "readings": {
          "海外": "かいがい",
          "言葉": "ことば",
          "通じない": "つうじない",
          "経験": "けいけん",
          "笑顔": "えがお",
          "身振り": "みぶり",
          "大切さ": "たいせつさ",
          "実感": "じっかん"
        }
      },
      {
        "ja": "防災グッズの袋を点検してみてはじめて、保存水の使用期限が切れていることに気づいた。",
        "kana": "ぼうさいぐっずのふくろをてんけんしてみてはじめて、ほぞんすいのしようきげんがきれていることにきづいた。",
        "vi": "Lúc mở túi đồ phòng hộ ra kiểm tra thử mới giật mình phát hiện nước dự trữ đã hết hạn sử dụng từ bao giờ.",
        "readings": {
          "防災": "ぼうさい",
          "袋": "ふくろ",
          "点検": "てんけん",
          "保存水": "ほぞんすい",
          "使用期限": "しようきげん",
          "切れて": "きれて",
          "気づいた": "きづいた"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-te-hajimete-1",
        "type": "choice",
        "prompt": "海外に住んで ___ 、日本の良さを再発見した。",
        "options": [
          "はじめて",
          "あまり",
          "くせに",
          "かぎり"
        ],
        "answer": "はじめて",
        "explanation": "Nhận ra chân lý sau khi trải nghiệm: Vて + はじめて: 住んではじめて."
      },
      {
        "id": "jlpt-n2-te-hajimete-2",
        "type": "fill",
        "prompt": "Điền thể て của 失う: 大切なものを ___ はじめてその価値に気づく。",
        "answer": "失って",
        "explanation": "失う → 失ってはじめて (chỉ khi đánh mất mới nhận ra giá trị)."
      },
      {
        "id": "jlpt-n2-te-hajimete-3",
        "type": "order",
        "prompt": "Sắp xếp: Chỉ sau khi làm cha mẹ người ta mới hiểu được lòng đấng sinh thành.",
        "options": [
          "親になって",
          "はじめて",
          "親の恩が",
          "分かるものだ"
        ],
        "answer": "親になってはじめて親の恩が分かるものだ",
        "explanation": "Trật tự: Vて + はじめて + Nhận ra công ơn."
      },
      {
        "id": "jlpt-n2-te-hajimete-4",
        "type": "choice",
        "prompt": "事故に遭ってはじめて、安全運転の ___ を痛感した。",
        "options": [
          "大切さ",
          "危険さ",
          "簡単さ",
          "退屈さ"
        ],
        "answer": "大切さ",
        "explanation": "Thấm thía tầm quan trọng của việc lái xe an toàn: 大切さ."
      },
      {
        "id": "jlpt-n2-te-hajimete-5",
        "type": "fill",
        "prompt": "Điền từ giác ngộ: 失敗し ___ はじめて、自分の甘さに気づいた。",
        "answer": "て",
        "explanation": "Vて + はじめて: 失敗してはじめて."
      },
      {
        "id": "jlpt-n2-te-hajimete-6",
        "type": "choice",
        "prompt": "先生に指摘されて ___ 、自分のミスに気づきました。",
        "options": [
          "はじめて",
          "あまり",
          "とおり",
          "しだい"
        ],
        "answer": "はじめて",
        "explanation": "Chỉ khi được nhắc nhở mới nhận ra: 指摘されてはじめて."
      },
      {
        "id": "jlpt-n2-te-hajimete-7",
        "type": "order",
        "prompt": "Sắp xếp: Chỉ khi trò chuyện trực tiếp tôi mới hiểu được con người thật của anh ấy.",
        "options": [
          "直接話してみて",
          "はじめて",
          "彼の優しさが",
          "分かった"
        ],
        "answer": "直接話してみてはじめて彼の優しさが分かった",
        "explanation": "Trật tự: Nói chuyện trực tiếp + はじめて + Hiểu được sự dịu dàng."
      },
      {
        "id": "jlpt-n2-te-hajimete-8",
        "type": "choice",
        "prompt": "就職して ___ 、社会の厳しさを知った。",
        "options": [
          "はじめて",
          "かぎり",
          "くせに",
          "わりに"
        ],
        "answer": "はじめて",
        "explanation": "Chỉ sau khi đi làm mới biết sự khắc nghiệt: 就職してはじめて."
      },
      {
        "id": "jlpt-n2-te-hajimete-9",
        "type": "fill",
        "prompt": "Điền thể chia của 読む: 原作を ___ はじめて、物語の本当の面白さが理解できた。",
        "answer": "読んで",
        "explanation": "V thể て: 読んで + はじめて."
      },
      {
        "id": "jlpt-n2-te-hajimete-10",
        "type": "order",
        "prompt": "Sắp xếp: Chỉ khi đứng trên sân khấu tôi mới thấu hiểu cảm giác căng thẳng tột cùng.",
        "options": [
          "舞台に立って",
          "はじめて",
          "本当の緊張感を",
          "味わった"
        ],
        "answer": "舞台に立ってはじめて本当の緊張感を味わった",
        "explanation": "Trật tự: Đứng trên sân khấu + はじめて + Nếm trải sự căng thẳng thực sự."
      }
    ]
  },
  {
    "id": "jlpt-n2-kara-toitte",
    "pattern": "〜からといって",
    "title": "Chỉ vì lý do là... mà bảo rằng thì cũng không hẳn",
    "level": "N2",
    "position": 349,
    "meaning": "【Dạng 1】Chặn lại kiểu suy diễn quy chụp hay lời biện minh thiếu thuyết phục dựa trên một cái cớ đơn lẻ (Không phải cứ vì... mà bảo là được đâu)",
    "formation": "Thể thường (V/A/N) + からといって\n* Vế sau gần như luôn đi kèm các dạng phủ định bộ phận: 〜とは限らない, 〜わけではない, 〜べきではない, 〜ないでください",
    "explanation": "Dùng trong tranh luận hoặc góp ý để bác bỏ lối nghĩ phiến diện hay thói quen viện cớ: nhắc đối phương rằng đừng thấy một yếu tố nhỏ thuận lợi hoặc bất lợi mà vội vàng kết luận cứng nhắc hoặc tự cho phép mình làm ẩu.",
    "notes": "Chú thích phân biệt:\n- 〜からといって: Nhấn mạnh sự bác bỏ suy luận hoặc phê bình hành vi (không thể vì giàu mà coi thường người khác).\n- 〜のに: Bày tỏ sự tiếc nuối, ấm ức cá nhân đơn thuần.",
    "mistake": "Cảnh báo lỗi: Vế sau bắt buộc phải có tính chất phủ định hoặc khuyên can, không kết thúc bằng câu trần thuật khẳng định tuyệt đối.",
    "related": [
      "bridge-n2-44",
      "jlpt-n4-noni"
    ],
    "examples": [
      {
        "ja": "一流大学を卒業したからといって、社会人としてすぐに活躍できるとは限らない。",
        "kana": "いちりゅうだいがくをそつぎょうしたからといって、しゃかいじんとしてすぐにかつやくできるとはかぎらない。",
        "vi": "Đừng nghĩ cứ tốt nghiệp đại học danh tiếng là ra đời đi làm chắc chắn tỏa sáng ngay được đâu.",
        "readings": {
          "一流大学": "いちりゅうだいがく",
          "卒業": "そつぎょう",
          "社会人": "しゃかいじん",
          "活躍": "かつやく",
          "限らない": "かぎらない"
        }
      },
      {
        "ja": "期限に少し余裕があるからといって、先延ばしにしてばかりいると後で慌てることになる。",
        "kana": "きげんにすこしよゆうがあるからといって、さきのばしにしてばかりいるとあとであわてることになる。",
        "vi": "Chỉ vì thấy hạn chót còn dư chút thời gian mà cứ lần lữa trì hoãn mãi thì về sau lại cuống cuồng lên đấy.",
        "readings": {
          "期限": "きげん",
          "少し": "すこし",
          "余裕": "よゆう",
          "先延ばし": "さきのばし",
          "後": "あと",
          "慌てる": "あわてる"
        }
      },
      {
        "ja": "何度も経験した仕事だからといって、安全確認の手順を省いてはいけません。",
        "kana": "なんどもけいけんしたしごとだからといって、あんぜんかくにんのてじゅんをはぶいてはいけません。",
        "vi": "Dù là công việc đã làm quen tay bao nhiêu lần đi nữa, tuyệt đối không được cắt bỏ khâu kiểm tra an toàn.",
        "readings": {
          "何度も": "なんども",
          "経験": "けいけん",
          "仕事": "しごと",
          "安全確認": "あんぜんかくにん",
          "手順": "てじゅん",
          "省いて": "はぶいて"
        }
      }
    ],
    "exercises": [
      {
        "id": "jlpt-n2-kara-toitte-1",
        "type": "choice",
        "prompt": "好きだから ___ 、そればかり食べるのは良くない。",
        "options": [
          "といって",
          "あまりに",
          "かぎりに",
          "とおりに"
        ],
        "answer": "といって",
        "explanation": "Chỉ vì thích mà toàn ăn món đó: 好きだからといって."
      },
      {
        "id": "jlpt-n2-kara-toitte-2",
        "type": "fill",
        "prompt": "Điền từ bác bỏ suy đoán: 日本人だから ___ 、全員が納豆を食べられるわけではない。",
        "answer": "といって",
        "explanation": "〜だからといって: chỉ vì là người Nhật không hẳn ai cũng ăn được natto."
      },
      {
        "id": "jlpt-n2-kara-toitte-3",
        "type": "order",
        "prompt": "Sắp xếp: Không thể vì mệt mỏi mà thất hứa được.",
        "options": [
          "疲れているから",
          "といって",
          "約束を破って",
          "はいけない"
        ],
        "answer": "疲れているからといって約束を破ってはいけない",
        "explanation": "Trật tự: Biện minh mệt + といって + Thất hứa là không được."
      },
      {
        "id": "jlpt-n2-kara-toitte-4",
        "type": "choice",
        "prompt": "値段が高いからといって、必ずしも質が良い ___ 。",
        "options": [
          "とは限らない",
          "はずだ",
          "にちがいない",
          "べきだ"
        ],
        "answer": "とは限らない",
        "explanation": "Chưa chắc đã: とは限らない."
      },
      {
        "id": "jlpt-n2-kara-toitte-5",
        "type": "fill",
        "prompt": "Điền từ phủ định bộ phận: 暇だからといって、遊んでばかりいる ___ ではない。",
        "answer": "わけ",
        "explanation": "Không hẳn là: わけではない."
      },
      {
        "id": "jlpt-n2-kara-toitte-6",
        "type": "choice",
        "prompt": "若いからといって、無理をして ___ 。体を大切にしなさい。",
        "options": [
          "はいけない",
          "もいい",
          "べきだ",
          "はずだ"
        ],
        "answer": "はいけない",
        "explanation": "Khuyên can không được quá sức: 無理をしてはいけない."
      },
      {
        "id": "jlpt-n2-kara-toitte-7",
        "type": "order",
        "prompt": "Sắp xếp: Chỉ vì chưa hiểu mà bỏ cuộc ngay là quá sớm.",
        "options": [
          "一度失敗したから",
          "といって",
          "諦めるのは",
          "まだ早い"
        ],
        "answer": "一度失敗したからといって諦めるのはまだ早い",
        "explanation": "Trật tự: Mới thất bại một lần + といって + Bỏ cuộc là quá sớm."
      },
      {
        "id": "jlpt-n2-kara-toitte-8",
        "type": "choice",
        "prompt": "英語が話せるからといって、通訳が ___ わけではない。",
        "options": [
          "できる",
          "できない",
          "できよう",
          "できた"
        ],
        "answer": "できる",
        "explanation": "Không hẳn là làm thông dịch viên được: できるわけではない."
      },
      {
        "id": "jlpt-n2-kara-toitte-9",
        "type": "fill",
        "prompt": "Điền thể chia của 欲しい: ___ からといって、何でも買ってあげるのは甘やかしすぎだ。",
        "answer": "欲しい",
        "explanation": "Tính từ い: 欲しいからといって (chỉ vì con muốn mà mua hết)."
      },
      {
        "id": "jlpt-n2-kara-toitte-10",
        "type": "order",
        "prompt": "Sắp xếp: Không thể vì người khác làm mà mình cũng làm theo điều xấu được.",
        "options": [
          "他人がやっているから",
          "といって",
          "真似をして",
          "いい理由にはならない"
        ],
        "answer": "他人がやっているからといって真似をしていい理由にはならない",
        "explanation": "Trật tự: Người khác làm + といって + Bắt chước không phải lý do chính đáng."
      }
    ]
  }
];

export const jlptGrammarLessons = additionalGrammarSpecs.map((spec) => {
  const content: LessonContent = {
    meaning: spec.meaning,
    formation: spec.formation,
    explanation: spec.explanation,
    notes: spec.notes,
    mistake: spec.mistake,
    related: spec.related,
    examples: spec.examples,
    curriculum: {
      track: `Ngữ pháp trọng điểm JLPT ${spec.level}`,
      topic: spec.title,
      sourceUrl: `https://www.vnjpclub.com/ngu-phap-${spec.level.toLowerCase()}/`,
      sourceLabel: 'Tổng hợp đề thi chứng chỉ tiếng Nhật thực tế',
      original: true,
    },
  };

  return {
    id: spec.id,
    pattern: spec.pattern,
    title: spec.title,
    level: spec.level,
    position: spec.position,
    content,
    exercises: spec.exercises,
  };
});
