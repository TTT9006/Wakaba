import type { Exercise } from './content';

export const curriculumExtraExercises: Record<string, Exercise[]> = {
  "mnn-01": [
    {
      "id": "mnn-01-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Tôi là nhân viên ngân hàng ở Việt Nam.): 私はベトナムの銀行員(___ )。",
      "options": [
        "が好き",
        "です",
        "いくら",
        "ませんか"
      ],
      "answer": "です",
      "explanation": "Đây là bộ khung cơ bản nhất để mở lời giới thiệu bản thân, xác nhận tên tuổi nghề nghiệp của đối phương, đính chính khi người ta đoán nhầm hoặc nhắc thêm một người nữa cũng có điểm giống mình."
    },
    {
      "id": "mnn-01-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Anh Takahashi không thuộc phòng kinh doanh đâu.\"?",
      "options": [
        "営業部では高橋さんはありません。",
        "ありません。高橋さんは営業部では",
        "ありません。営業部では高橋さんは",
        "高橋さんは営業部ではありません。"
      ],
      "answer": "高橋さんは営業部ではありません。",
      "explanation": "Trật tự tự nhiên là「高橋さんは営業部ではありません。」(たかはしさんはえいぎょうぶではありません。)."
    },
    {
      "id": "mnn-01-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Chị Linh cũng bắt đầu làm thiết kế từ tháng sau phải không?): リンさんも来月からデザイナー[___]か。",
      "answer": "です",
      "acceptedAnswers": [
        "です"
      ],
      "explanation": "Đáp án là「です」— Đây là bộ khung cơ bản nhất để mở lời giới thiệu bản thân, xác nhận tên tuổi nghề nghiệp của đối phương, đính chính khi người ta đoán nhầm hoặc nhắc thêm một người nữa cũng có điểm giống mình."
    },
    {
      "id": "mnn-01-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Tôi là nhân viên ngân hàng ở Việt Nam.):",
      "options": [
        "私は",
        "銀行員",
        "です。",
        "ベトナムの"
      ],
      "answer": "私はベトナムの銀行員です。",
      "explanation": "Câu hoàn chỉnh:「私はベトナムの銀行員です。」(わたしはべとなむのぎんこういんです。)."
    },
    {
      "id": "mnn-01-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「は・です・ではありません・か・も」chủ yếu dùng để làm gì?",
      "options": [
        "Kể việc mình tự nguyện làm giúp ai đó (〜てあげる)",
        "Khẳng định hoặc phủ nhận danh tính, nghề nghiệp của ai đó (は〜です／ではありません)",
        "Nhận xét xu hướng dễ mắc lỗi hoặc dấu hiệu chớm xuất hiện (〜がち・〜気味)",
        "Thuật lại tin tức nghe ngóng từ nguồn khác một cách khách quan (〜そうだ)"
      ],
      "answer": "Khẳng định hoặc phủ nhận danh tính, nghề nghiệp của ai đó (は〜です／ではありません)",
      "explanation": "Đây là bộ khung cơ bản nhất để mở lời giới thiệu bản thân, xác nhận tên tuổi nghề nghiệp của đối phương, đính chính khi người ta đoán nhầm hoặc nhắc thêm một người nữa cũng có điểm giống mình."
    },
    {
      "id": "mnn-01-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Anh Takahashi không thuộc phòng kinh doanh đâu.): 高橋さんは営業部[___]。",
      "answer": "ではありません",
      "acceptedAnswers": [
        "ではありません"
      ],
      "explanation": "Cụm cần điền là「ではありません」. は đọc là wa khi làm trợ từ; không thêm ます vào danh từ."
    },
    {
      "id": "mnn-01-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Chị Linh cũng bắt đầu làm thiết kế từ tháng sau phải không?):",
      "options": [
        "デザイナーですか。",
        "来月から",
        "リンさんも"
      ],
      "answer": "リンさんも来月からデザイナーですか。",
      "explanation": "Câu hoàn chỉnh:「リンさんも来月からデザイナーですか。」(りんさんもらいげつからでざいなーですか。)."
    }
  ],
  "mnn-02": [
    {
      "id": "mnn-02-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Đây là bánh kẹo do một tiệm lâu đời ở Osaka làm.): (___ )は大阪の老舗が作ったお菓子です。",
      "options": [
        "ほしい",
        "とても",
        "います",
        "これ"
      ],
      "answer": "これ",
      "explanation": "Khi đứng trước một món đồ chưa biết tên hoặc muốn chỉ cho người đối diện thấy vật đó nằm gần ai và thuộc về ai, bạn dùng nhóm đại từ này để trỏ đúng vật đang nói và gắn nhãn chủ sở hữu cho nó."
    },
    {
      "id": "mnn-02-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Cuốn sổ tay màu nâu trên tay bạn là của ai vậy?\"?",
      "options": [
        "誰のですか。茶色い手帳はその",
        "その誰のですか。茶色い手帳は",
        "その茶色い手帳は誰のですか。",
        "茶色い手帳はその誰のですか。"
      ],
      "answer": "その茶色い手帳は誰のですか。",
      "explanation": "Trật tự tự nhiên là「その茶色い手帳は誰のですか。」(そのちゃいろいてちょうはだれのですか。)."
    },
    {
      "id": "mnn-02-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Tòa nhà màu trắng nhìn thấy đằng kia chính là thư viện mới.): [___]に見える白い建物が新しい図書館です。",
      "answer": "あそこ",
      "acceptedAnswers": [
        "あそこ"
      ],
      "explanation": "Đáp án là「あそこ」— Khi đứng trước một món đồ chưa biết tên hoặc muốn chỉ cho người đối diện thấy vật đó nằm gần ai và thuộc về ai, bạn dùng nhóm đại từ này để trỏ đúng vật đang nói và gắn nhãn chủ sở hữu cho nó."
    },
    {
      "id": "mnn-02-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Đây là bánh kẹo do một tiệm lâu đời ở Osaka làm.):",
      "options": [
        "これは",
        "老舗が",
        "作ったお菓子",
        "大阪の",
        "です。"
      ],
      "answer": "これは大阪の老舗が作ったお菓子です。",
      "explanation": "Câu hoàn chỉnh:「これは大阪の老舗が作ったお菓子です。」(これはおおさかのしにせがつくったおかしです。)."
    },
    {
      "id": "mnn-02-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「これ・それ・あれ・この・の」chủ yếu dùng để làm gì?",
      "options": [
        "Trỏ trực tiếp món đồ theo khoảng cách xa gần với người nghe (これ・それ・あれ)",
        "Yêu cầu, giao nhiệm vụ hoặc cho phép người khác thực hiện hành động (Thể sai khiến)",
        "Đặt giả định \"nếu...\" hoặc hẹn sẽ làm việc tiếp theo ngay sau khi xong việc trước (〜たら)",
        "Định nghĩa khái niệm hay chốt lại ý nghĩa thực sự của sự việc (〜というのは・〜ということだ)"
      ],
      "answer": "Trỏ trực tiếp món đồ theo khoảng cách xa gần với người nghe (これ・それ・あれ)",
      "explanation": "Khi đứng trước một món đồ chưa biết tên hoặc muốn chỉ cho người đối diện thấy vật đó nằm gần ai và thuộc về ai, bạn dùng nhóm đại từ này để trỏ đúng vật đang nói và gắn nhãn chủ sở hữu cho nó."
    },
    {
      "id": "mnn-02-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Cuốn sổ tay màu nâu trên tay bạn là của ai vậy?): [___]茶色い手帳は誰のですか。",
      "answer": "その",
      "acceptedAnswers": [
        "その"
      ],
      "explanation": "Cụm cần điền là「その」. この phải có danh từ phía sau; これ không đứng trực tiếp trước danh từ."
    },
    {
      "id": "mnn-02-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Tòa nhà màu trắng nhìn thấy đằng kia chính là thư viện mới.):",
      "options": [
        "です。",
        "見える白い建物が",
        "新しい図書館",
        "あそこに"
      ],
      "answer": "あそこに見える白い建物が新しい図書館です。",
      "explanation": "Câu hoàn chỉnh:「あそこに見える白い建物が新しい図書館です。」(あそこにみえるしろいたてものがあたらしいとしょかんです。)."
    }
  ],
  "mnn-03": [
    {
      "id": "mnn-03-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Nhà vệ sinh ở ngay bên cạnh thang máy ạ.): (___ )はエレベーターのすぐ横です。",
      "options": [
        "かった",
        "ています",
        "ないで",
        "お手洗い"
      ],
      "answer": "お手洗い",
      "explanation": "Dùng để chỉ đường cho người khác tìm đúng quầy, phòng ban hay vị trí đang đứng, đồng thời hỏi xuất xứ sản phẩm và chốt giá tiền khi đi mua sắm."
    },
    {
      "id": "mnn-03-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Quý anh/chị đang công tác ở công ty nào thế ạ?\"?",
      "options": [
        "お勤めの会社はどちらですか。",
        "お勤めのどちらですか。会社は",
        "会社はどちらですか。お勤めの",
        "会社はお勤めのどちらですか。"
      ],
      "answer": "お勤めの会社はどちらですか。",
      "explanation": "Trật tự tự nhiên là「お勤めの会社はどちらですか。」(おつとめのかいしゃはどちらですか。)."
    },
    {
      "id": "mnn-03-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Bánh daifuku dâu phiên bản theo mùa này một cái giá bao nhiêu?): この季節限定のいちご大福は一つ[___]ですか。",
      "answer": "いくら",
      "acceptedAnswers": [
        "いくら"
      ],
      "explanation": "Đáp án là「いくら」— Dùng để chỉ đường cho người khác tìm đúng quầy, phòng ban hay vị trí đang đứng, đồng thời hỏi xuất xứ sản phẩm và chốt giá tiền khi đi mua sắm."
    },
    {
      "id": "mnn-03-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Nhà vệ sinh ở ngay bên cạnh thang máy ạ.):",
      "options": [
        "です。",
        "お手洗いは",
        "エレベーターのすぐ横"
      ],
      "answer": "お手洗いはエレベーターのすぐ横です。",
      "explanation": "Câu hoàn chỉnh:「お手洗いはエレベーターのすぐ横です。」(おてあらいはえれべーたーのすぐよこです。)."
    },
    {
      "id": "mnn-03-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ここ・そこ・あそこ・どこ・いくら」chủ yếu dùng để làm gì?",
      "options": [
        "Giải thích lý do, hoàn cảnh đằng sau câu nói hoặc hỏi thăm khi thấy biểu hiện khác lạ (〜んです)",
        "Nói về hành động của cấp trên, khách hàng hay người bề trên bằng động từ đặc biệt (いらっしゃいます・召し上がります)",
        "Nối ý kiên trì bất chấp khó khăn hoặc bổ sung thêm ưu/nhược điểm cùng chiều (それでも・その上)",
        "Chỉ hướng, xác định vị trí phòng ban hoặc địa điểm trên đường (ここ・そこ・あそこ・こちら)"
      ],
      "answer": "Chỉ hướng, xác định vị trí phòng ban hoặc địa điểm trên đường (ここ・そこ・あそこ・こちら)",
      "explanation": "Dùng để chỉ đường cho người khác tìm đúng quầy, phòng ban hay vị trí đang đứng, đồng thời hỏi xuất xứ sản phẩm và chốt giá tiền khi đi mua sắm."
    },
    {
      "id": "mnn-03-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Quý anh/chị đang công tác ở công ty nào thế ạ?): お勤めの会社は[___]ですか。",
      "answer": "どちら",
      "acceptedAnswers": [
        "どちら"
      ],
      "explanation": "Cụm cần điền là「どちら」. どちら có thể hỏi hướng, nơi hoặc lựa chọn; xác định bằng ngữ cảnh."
    },
    {
      "id": "mnn-03-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Bánh daifuku dâu phiên bản theo mùa này một cái giá bao nhiêu?):",
      "options": [
        "一ついくらですか。",
        "季節限定のいちご大福は",
        "この"
      ],
      "answer": "この季節限定のいちご大福は一ついくらですか。",
      "explanation": "Câu hoàn chỉnh:「この季節限定のいちご大福は一ついくらですか。」(このきせつげんていのいちごだいふくはひとついくらですか。)."
    }
  ],
  "mnn-04": [
    {
      "id": "mnn-04-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Sáng thứ Hai hàng tuần lúc 8 giờ chúng tôi bắt đầu họp giao ban.): 毎週月曜日の朝八時にミーティングを始め(___ )。",
      "options": [
        "ます",
        "趣味",
        "てあげました",
        "して"
      ],
      "answer": "ます",
      "explanation": "Giúp bạn kể lại lịch sinh hoạt hằng ngày, chốt xem việc gì đã làm xong hay chưa làm trong quá khứ, và báo khung giờ mở cửa hoặc thời gian làm việc từ mấy giờ tới mấy giờ."
    },
    {
      "id": "mnn-04-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tối hôm kia mệt quá nên tôi chẳng ăn gì cả.\"?",
      "options": [
        "夜はいの食べませんでした。疲れて何もおとと",
        "食べませんでした。夜は疲れて何もいのおとと",
        "いの疲れて何も夜は食べませんでした。おとと",
        "おとといの夜は疲れて何も食べませんでした。"
      ],
      "answer": "おとといの夜は疲れて何も食べませんでした。",
      "explanation": "Trật tự tự nhiên là「おとといの夜は疲れて何も食べませんでした。」(おとといのよるはつかれてなにもたべませんでした。)."
    },
    {
      "id": "mnn-04-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Ủy ban thành phố mở cửa từ 8 giờ rưỡi sáng đến 5 giờ chiều.): 市役所は午前八時半から午後五時まで開いてい[___]。",
      "answer": "ます",
      "acceptedAnswers": [
        "ます"
      ],
      "explanation": "Đáp án là「ます」— Giúp bạn kể lại lịch sinh hoạt hằng ngày, chốt xem việc gì đã làm xong hay chưa làm trong quá khứ, và báo khung giờ mở cửa hoặc thời gian làm việc từ mấy giờ tới mấy giờ."
    },
    {
      "id": "mnn-04-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Sáng thứ Hai hàng tuần lúc 8 giờ chúng tôi bắt đầu họp giao ban.):",
      "options": [
        "始めます。",
        "毎週月曜日の",
        "朝八時に",
        "ミーティングを"
      ],
      "answer": "毎週月曜日の朝八時にミーティングを始めます。",
      "explanation": "Câu hoàn chỉnh:「毎週月曜日の朝八時にミーティングを始めます。」(まいしゅうげつようびのあさはちじにみーてぃんぐをはじめます。)."
    },
    {
      "id": "mnn-04-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ます・ません・ました・ませんでした・から・まで」chủ yếu dùng để làm gì?",
      "options": [
        "Chia động từ theo lịch trình hiện tại, tương lai hay việc đã qua (〜ます／〜ました)",
        "Kể chuyện bị ép buộc làm trái ý muốn hoặc tự nhiên dâng trào cảm xúc (〜させられる)",
        "Chủ động đề nghị phục vụ hay làm giúp khách hàng một cách khiêm tốn (お／ご〜する・いたす)",
        "Nêu năng lực thực hiện việc gì hoặc sự vật tự hiện ra trước mắt, vang vào tai (thể khả năng・見える・聞こえる)"
      ],
      "answer": "Chia động từ theo lịch trình hiện tại, tương lai hay việc đã qua (〜ます／〜ました)",
      "explanation": "Giúp bạn kể lại lịch sinh hoạt hằng ngày, chốt xem việc gì đã làm xong hay chưa làm trong quá khứ, và báo khung giờ mở cửa hoặc thời gian làm việc từ mấy giờ tới mấy giờ."
    },
    {
      "id": "mnn-04-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tối hôm kia mệt quá nên tôi chẳng ăn gì cả.): おとといの夜は疲れて何も食べ[___]。",
      "answer": "ませんでした",
      "acceptedAnswers": [
        "ませんでした"
      ],
      "explanation": "Cụm cần điền là「ませんでした」. Những từ tương đối như きのう và 毎日 thường không đi với に."
    },
    {
      "id": "mnn-04-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Ủy ban thành phố mở cửa từ 8 giờ rưỡi sáng đến 5 giờ chiều.):",
      "options": [
        "市役所は",
        "午後五時まで",
        "開いています。",
        "午前八時半から"
      ],
      "answer": "市役所は午前八時半から午後五時まで開いています。",
      "explanation": "Câu hoàn chỉnh:「市役所は午前八時半から午後五時まで開いています。」(しやくしょはごぜんはちじはんからごごごじまであいています。)."
    }
  ],
  "mnn-05": [
    {
      "id": "mnn-05-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Kỳ nghỉ dài tháng sau tôi đi du lịch Hokkaido cùng gia đình.): 来月の連休に家族と北海道(___ )旅行します。",
      "options": [
        "なります",
        "へ",
        "ても",
        "広げている"
      ],
      "answer": "へ",
      "explanation": "Dùng khi muốn kể trọn vẹn một chuyến đi: bạn đi đâu, đi bằng phương tiện gì, rủ ai đi cùng và dự định khởi hành vào lúc nào."
    },
    {
      "id": "mnn-05-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Đi tàu tốc hành tới sân bay mất khoảng bốn mươi phút.\"?",
      "options": [
        "特急電車で四十分ほどかかります。は空港まで",
        "は特急電車で四十分ほどかかります。空港まで",
        "空港までは特急電車で四十分ほどかかります。",
        "特急電車で四十分ほどかかります。空港までは"
      ],
      "answer": "空港までは特急電車で四十分ほどかかります。",
      "explanation": "Trật tự tự nhiên là「空港までは特急電車で四十分ほどかかります。」(くうこうまではとっきゅうでんしゃでよんじゅっぷんほどかかります。)."
    },
    {
      "id": "mnn-05-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Khi nào bạn dự định về nước vậy?): お国へは[___]帰る予定ですか。",
      "answer": "いつ",
      "acceptedAnswers": [
        "いつ"
      ],
      "explanation": "Đáp án là「いつ」— Dùng khi muốn kể trọn vẹn một chuyến đi: bạn đi đâu, đi bằng phương tiện gì, rủ ai đi cùng và dự định khởi hành vào lúc nào."
    },
    {
      "id": "mnn-05-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Kỳ nghỉ dài tháng sau tôi đi du lịch Hokkaido cùng gia đình.):",
      "options": [
        "旅行します。",
        "来月の",
        "連休に",
        "家族と",
        "北海道へ"
      ],
      "answer": "来月の連休に家族と北海道へ旅行します。",
      "explanation": "Câu hoàn chỉnh:「来月の連休に家族と北海道へ旅行します。」(らいげつのれんきゅうにかぞくとほっかいどうへりょこうします。)."
    },
    {
      "id": "mnn-05-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「へ・で・と・いつ」chủ yếu dùng để làm gì?",
      "options": [
        "Chốt rõ khoảng kéo dài liên tục hoặc hạn chót phải xong trước mốc giờ (〜まで・〜までに)",
        "Nêu hướng di chuyển tới địa điểm và phương tiện sử dụng (〜へ・〜で)",
        "Diễn tả việc làm song song hai hành động cùng lúc (〜ながら)",
        "Chốt quyết định cá nhân hoặc thông báo quy định do tổ chức, hoàn cảnh sắp xếp (〜ことにする・〜ことになる)"
      ],
      "answer": "Nêu hướng di chuyển tới địa điểm và phương tiện sử dụng (〜へ・〜で)",
      "explanation": "Dùng khi muốn kể trọn vẹn một chuyến đi: bạn đi đâu, đi bằng phương tiện gì, rủ ai đi cùng và dự định khởi hành vào lúc nào."
    },
    {
      "id": "mnn-05-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Đi tàu tốc hành tới sân bay mất khoảng bốn mươi phút.): 空港までは特急電車[___]四十分ほどかかります。",
      "answer": "で",
      "acceptedAnswers": [
        "で"
      ],
      "explanation": "Cụm cần điền là「で」. へ đọc là e; 歩いて diễn tả đi bộ, không dùng 歩いてで."
    },
    {
      "id": "mnn-05-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Khi nào bạn dự định về nước vậy?):",
      "options": [
        "お国へは",
        "ですか。",
        "いつ帰る予定"
      ],
      "answer": "お国へはいつ帰る予定ですか。",
      "explanation": "Câu hoàn chỉnh:「お国へはいつ帰る予定ですか。」(おくにへはいつかえるよていですか。)."
    }
  ],
  "mnn-06": [
    {
      "id": "mnn-06-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Sáng thứ Bảy tôi hay mua bữa sáng ở tiệm bánh trong khu phố mua sắm.): 土曜日の朝、商店街のパン屋で朝食(___ )買います。",
      "options": [
        "ません",
        "てくれました",
        "を",
        "その"
      ],
      "answer": "を",
      "explanation": "Dùng để kể mình làm việc gì ở đâu trong sinh hoạt thường ngày, và khéo léo mở lời rủ người đối diện cùng tham gia một hoạt động hoặc hưởng ứng ngay lời đề nghị đó."
    },
    {
      "id": "mnn-06-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tan làm ghé quán cà phê trước ga uống trà cùng tôi không?\"?",
      "options": [
        "飲みませんか。仕事帰りに駅前のカフェでお茶を",
        "仕事帰りに駅前のカフェでお茶を飲みませんか。",
        "駅前のカフェでお茶を飲みませんか。仕事帰りに",
        "仕事帰りに飲みませんか。カフェでお茶を駅前の"
      ],
      "answer": "仕事帰りに駅前のカフェでお茶を飲みませんか。",
      "explanation": "Trật tự tự nhiên là「仕事帰りに駅前のカフェでお茶を飲みませんか。」(しごとがえりにえきまえのかふぇでおちゃをのみませんか。)."
    },
    {
      "id": "mnn-06-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Trời đẹp thế này, buổi chiều mình ra bờ sông đi dạo đi!): 天気がいいから、昼からは川辺を散歩し[___]。",
      "answer": "ましょう",
      "acceptedAnswers": [
        "ましょう"
      ],
      "explanation": "Đáp án là「ましょう」— Dùng để kể mình làm việc gì ở đâu trong sinh hoạt thường ngày, và khéo léo mở lời rủ người đối diện cùng tham gia một hoạt động hoặc hưởng ứng ngay lời đề nghị đó."
    },
    {
      "id": "mnn-06-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Sáng thứ Bảy tôi hay mua bữa sáng ở tiệm bánh trong khu phố mua sắm.):",
      "options": [
        "商店街の",
        "パン屋で朝食を",
        "土曜日の",
        "買います。",
        "朝、"
      ],
      "answer": "土曜日の朝、商店街のパン屋で朝食を買います。",
      "explanation": "Câu hoàn chỉnh:「土曜日の朝、商店街のパン屋で朝食を買います。」(どようびのあさ、しょうてんがいのぱんやでちょうしょくをかいます。)."
    },
    {
      "id": "mnn-06-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「を・で・ませんか・ましょう」chủ yếu dùng để làm gì?",
      "options": [
        "Diễn tả sự biến đổi tích lũy từ quá khứ tới hiện tại hoặc kéo tiếp về tương lai (〜てくる・〜ていく)",
        "Mô tả trạng thái tự nhiên hay tình trạng hiện tại của sự vật (Tự động từ + ている)",
        "Kể hành động tác động lên sự vật và địa điểm diễn ra (N を V・địa điểm で V)",
        "Thừa nhận nỗ lực hoặc thực tế ban đầu nhưng kết quả không được như kỳ vọng (〜ものの・〜ながらも)"
      ],
      "answer": "Kể hành động tác động lên sự vật và địa điểm diễn ra (N を V・địa điểm で V)",
      "explanation": "Dùng để kể mình làm việc gì ở đâu trong sinh hoạt thường ngày, và khéo léo mở lời rủ người đối diện cùng tham gia một hoạt động hoặc hưởng ứng ngay lời đề nghị đó."
    },
    {
      "id": "mnn-06-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tan làm ghé quán cà phê trước ga uống trà cùng tôi không?): 仕事帰りに駅前のカフェでお茶を飲み[___]。",
      "answer": "ませんか",
      "acceptedAnswers": [
        "ませんか"
      ],
      "explanation": "Cụm cần điền là「ませんか」. Nơi có người/vật dùng に với います／あります, không dùng で chỉ địa điểm hành động."
    },
    {
      "id": "mnn-06-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Trời đẹp thế này, buổi chiều mình ra bờ sông đi dạo đi!):",
      "options": [
        "昼からは",
        "川辺を",
        "いいから、",
        "天気が",
        "散歩しましょう。"
      ],
      "answer": "天気がいいから、昼からは川辺を散歩しましょう。",
      "explanation": "Câu hoàn chỉnh:「天気がいいから、昼からは川辺を散歩しましょう。」(てんきがいいから、ひるからはかわべをさんぽしましょう。)."
    }
  ],
  "mnn-07": [
    {
      "id": "mnn-07-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Tôi ghi chú bằng điện thoại chứ không dùng sổ tay.): メモ帳ではなくスマートフォンでメモ(___ )取ります。",
      "options": [
        "いくら",
        "ませんか",
        "です",
        "を"
      ],
      "answer": "を",
      "explanation": "Giúp bạn nói rõ mình dùng dụng cụ hay ngôn ngữ nào để làm việc, đồng thời kể lại chuyện tặng quà cho ai hoặc nhận được món đồ gì từ người khác, và xác nhận xem việc đó xong chưa."
    },
    {
      "id": "mnn-07-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Sinh nhật vừa rồi tôi được tiền bối tặng cho cây bút máy rất đẹp.\"?",
      "options": [
        "誕生日に先輩からきれいな万年筆をもらいました。",
        "きれいな万年筆をも先輩から誕生日にらいました。",
        "らいました。誕生日に先輩からきれいな万年筆をも",
        "誕生日にらいました。きれいな万年筆をも先輩から"
      ],
      "answer": "誕生日に先輩からきれいな万年筆をもらいました。",
      "explanation": "Trật tự tự nhiên là「誕生日に先輩からきれいな万年筆をもらいました。」(たんじょうびにせんぱいからきれいなまんねんひつをもらいました。)."
    },
    {
      "id": "mnn-07-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Thiệp báo chuyển nhà bạn đã gửi cho họ hàng hết chưa?): 引っ越しの挨拶状は[___]親戚に送りましたか。",
      "answer": "もう",
      "acceptedAnswers": [
        "もう"
      ],
      "explanation": "Đáp án là「もう」— Giúp bạn nói rõ mình dùng dụng cụ hay ngôn ngữ nào để làm việc, đồng thời kể lại chuyện tặng quà cho ai hoặc nhận được món đồ gì từ người khác, và xác nhận xem việc đó xong chưa."
    },
    {
      "id": "mnn-07-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Tôi ghi chú bằng điện thoại chứ không dùng sổ tay.):",
      "options": [
        "スマートフォンでメモを",
        "取ります。",
        "メモ帳ではなく"
      ],
      "answer": "メモ帳ではなくスマートフォンでメモを取ります。",
      "explanation": "Câu hoàn chỉnh:「メモ帳ではなくスマートフォンでメモを取ります。」(めもちょうではなくすまーとふぉんでめもをとります。)."
    },
    {
      "id": "mnn-07-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「で・あげます・もらいます・もう」chủ yếu dùng để làm gì?",
      "options": [
        "Nhận xét kết quả có sẵn do ai đó chủ động sắp đặt từ trước (〜てある)",
        "Nhấn mạnh sự việc vẫn diễn ra bất chấp điều kiện bất lợi sờ sờ trước mắt (〜にもかかわらず)",
        "Kể tình huống định bắt tay làm hoặc ai đó nhất quyết không chịu thử (〜ようとする・〜ようとしない)",
        "Nêu công cụ, ngôn ngữ hỗ trợ hành động (〜で)"
      ],
      "answer": "Nêu công cụ, ngôn ngữ hỗ trợ hành động (〜で)",
      "explanation": "Giúp bạn nói rõ mình dùng dụng cụ hay ngôn ngữ nào để làm việc, đồng thời kể lại chuyện tặng quà cho ai hoặc nhận được món đồ gì từ người khác, và xác nhận xem việc đó xong chưa."
    },
    {
      "id": "mnn-07-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Sinh nhật vừa rồi tôi được tiền bối tặng cho cây bút máy rất đẹp.): 誕生日に先輩からきれいな万年筆を[___]。",
      "answer": "もらいました",
      "acceptedAnswers": [
        "もらいました"
      ],
      "explanation": "Cụm cần điền là「もらいました」. Người nhận dùng に với あげる; người cho dùng に／から với もらう."
    },
    {
      "id": "mnn-07-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Thiệp báo chuyển nhà bạn đã gửi cho họ hàng hết chưa?):",
      "options": [
        "送りましたか。",
        "引っ越しの",
        "挨拶状はも",
        "う親戚に"
      ],
      "answer": "引っ越しの挨拶状はもう親戚に送りましたか。",
      "explanation": "Câu hoàn chỉnh:「引っ越しの挨拶状はもう親戚に送りましたか。」(ひっこしのあいさつじょうはもうしんせきにおくりましたか。)."
    }
  ],
  "mnn-08": [
    {
      "id": "mnn-08-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Đoạn đường quanh đây hễ tối xuống là tối om à.): このあたりの道は夜になると(___ )暗くなります。",
      "options": [
        "とても",
        "ほしい",
        "います",
        "で"
      ],
      "answer": "とても",
      "explanation": "Dùng khi bạn muốn miêu tả cảm nhận về món ăn, thời tiết, căn phòng hay tính cách người khác, kèm theo mức độ đậm nhạt như \"rất thích\" hay \"cũng không hẳn lắm\"."
    },
    {
      "id": "mnn-08-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tôi tìm thấy một quán cơm mới trên con phố nhộn nhịp trước nhà ga.\"?",
      "options": [
        "見つけました。ぎやかな通りで新しい定食屋を駅前のに",
        "ぎやかな通りで新しい定食屋を駅前のに見つけました。",
        "駅前のに見つけました。ぎやかな通りで新しい定食屋を",
        "駅前のにぎやかな通りで新しい定食屋を見つけました。"
      ],
      "answer": "駅前のにぎやかな通りで新しい定食屋を見つけました。",
      "explanation": "Trật tự tự nhiên là「駅前のにぎやかな通りで新しい定食屋を見つけました。」(えきまえのにぎやかなとおりであたらしいていしょくやをみつけました。)."
    },
    {
      "id": "mnn-08-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Máy tính này nhẹ thật nhưng pin không trụ được lâu lắm.): このパソコンは軽いですが、バッテリーは[___]持ちません。",
      "answer": "あまり",
      "acceptedAnswers": [
        "あまり"
      ],
      "explanation": "Đáp án là「あまり」— Dùng khi bạn muốn miêu tả cảm nhận về món ăn, thời tiết, căn phòng hay tính cách người khác, kèm theo mức độ đậm nhạt như \"rất thích\" hay \"cũng không hẳn lắm\"."
    },
    {
      "id": "mnn-08-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Đoạn đường quanh đây hễ tối xuống là tối om à.):",
      "options": [
        "このあたりの",
        "暗くなります。",
        "道は",
        "なるととても",
        "夜に"
      ],
      "answer": "このあたりの道は夜になるととても暗くなります。",
      "explanation": "Câu hoàn chỉnh:「このあたりの道は夜になるととても暗くなります。」(このあたりのみちはよるになるととてもくらくなります。)."
    },
    {
      "id": "mnn-08-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「い形容詞・な形容詞・とても・あまり」chủ yếu dùng để làm gì?",
      "options": [
        "Nhận xét tính chất của sự vật theo mức độ đậm nhạt (とても・あまり)",
        "Nêu thời điểm khởi phát từ tốn hoặc bùng phát bất ngờ (〜始める・〜出す)",
        "Khẳng định quyết tâm theo đuổi tới cùng một khi đã tự chọn dấn thân (〜からには)",
        "Rủ rê thân mật hoặc nói về ý định đang cân nhắc trong đầu (Thể ý chí・〜と思っている)"
      ],
      "answer": "Nhận xét tính chất của sự vật theo mức độ đậm nhạt (とても・あまり)",
      "explanation": "Dùng khi bạn muốn miêu tả cảm nhận về món ăn, thời tiết, căn phòng hay tính cách người khác, kèm theo mức độ đậm nhạt như \"rất thích\" hay \"cũng không hẳn lắm\"."
    },
    {
      "id": "mnn-08-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tôi tìm thấy một quán cơm mới trên con phố nhộn nhịp trước nhà ga.): 駅前のにぎやか[___]通りで新しい定食屋を見つけました。",
      "answer": "な",
      "acceptedAnswers": [
        "な"
      ],
      "explanation": "Cụm cần điền là「な」. きれい là tính từ な dù kết thúc bằng い. いい đổi thành よくない khi phủ định."
    },
    {
      "id": "mnn-08-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Máy tính này nhẹ thật nhưng pin không trụ được lâu lắm.):",
      "options": [
        "あまり持ちません。",
        "バッテリーは",
        "この",
        "軽いですが、",
        "パソコンは"
      ],
      "answer": "このパソコンは軽いですが、バッテリーはあまり持ちません。",
      "explanation": "Câu hoàn chỉnh:「このパソコンは軽いですが、バッテリーはあまり持ちません。」(このぱそこんはかるいですが、ばってりーはあまりもちません。)."
    }
  ],
  "mnn-09": [
    {
      "id": "mnn-09-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Sếp tôi mê nhạc jazz lắm, hay đi xem biểu diễn trực tiếp.): うちの上司はジャズ(___ )で、よくライブに行きます。",
      "options": [
        "かった",
        "ないで",
        "が好き",
        "ています"
      ],
      "answer": "が好き",
      "explanation": "Dùng để chia sẻ gu sở thích cá nhân, khả năng chuyên môn hoặc mức độ hiểu biết về một lĩnh vực, và giải thích nhẹ nhàng lý do vì sao mình chọn làm hoặc từ chối một việc."
    },
    {
      "id": "mnn-09-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Vì nhiều thuật ngữ chuyên ngành nên bản hợp đồng này tôi chưa hiểu rõ lắm.\"?",
      "options": [
        "専門用語が多いので、この契約書はよくわかりません。",
        "この契約書はよくわかりません。多いので、専門用語が",
        "この契約書は多いので、よくわかりません。専門用語が",
        "多いので、よくわかりません。契約書はこの専門用語が"
      ],
      "answer": "専門用語が多いので、この契約書はよくわかりません。",
      "explanation": "Trật tự tự nhiên là「専門用語が多いので、この契約書はよくわかりません。」(せんもんようごがおおいので、このけいやくしょはよくわかりません。)."
    },
    {
      "id": "mnn-09-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Sáng mai phải di chuyển từ sớm nên giờ tôi xếp hành lý trước đây.): 明日は早朝[___]移動ですから、早めに荷物をまとめます。",
      "answer": "から",
      "acceptedAnswers": [
        "から"
      ],
      "explanation": "Đáp án là「から」— Dùng để chia sẻ gu sở thích cá nhân, khả năng chuyên môn hoặc mức độ hiểu biết về một lĩnh vực, và giải thích nhẹ nhàng lý do vì sao mình chọn làm hoặc từ chối một việc."
    },
    {
      "id": "mnn-09-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Sếp tôi mê nhạc jazz lắm, hay đi xem biểu diễn trực tiếp.):",
      "options": [
        "ジャズが",
        "よくライブに",
        "行きます。",
        "好きで、",
        "うちの上司は"
      ],
      "answer": "うちの上司はジャズが好きで、よくライブに行きます。",
      "explanation": "Câu hoàn chỉnh:「うちの上司はジャズが好きで、よくライブに行きます。」(うちのじょうしはじゃずがすきで、よくらいぶにいきます。)."
    },
    {
      "id": "mnn-09-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「が好き・が上手・わかる・から」chủ yếu dùng để làm gì?",
      "options": [
        "Đưa ra lời khuyên nên làm hoặc không nên làm để tránh rắc rối (〜ほうがいい)",
        "Chốt một điều kiện tối thiểu duy nhất để mọi việc suôn sẻ (〜さえ〜ば)",
        "Bày tỏ sở thích, năng khiếu hay mức độ nắm bắt vấn đề (〜が好き・上手・わかる)",
        "Phân biệt sự việc diễn ra suốt khoảng thời gian với sự kiện xen vào giữa lúc đó (〜間・〜間に)"
      ],
      "answer": "Bày tỏ sở thích, năng khiếu hay mức độ nắm bắt vấn đề (〜が好き・上手・わかる)",
      "explanation": "Dùng để chia sẻ gu sở thích cá nhân, khả năng chuyên môn hoặc mức độ hiểu biết về một lĩnh vực, và giải thích nhẹ nhàng lý do vì sao mình chọn làm hoặc từ chối một việc."
    },
    {
      "id": "mnn-09-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Vì nhiều thuật ngữ chuyên ngành nên bản hợp đồng này tôi chưa hiểu rõ lắm.): 専門用語[___]多いので、この契約書はよくわかりません。",
      "answer": "が",
      "acceptedAnswers": [
        "が"
      ],
      "explanation": "Cụm cần điền là「が」. 好き là tính từ な, không phải động từ; trước から giữ dạng vị ngữ phù hợp."
    },
    {
      "id": "mnn-09-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Sáng mai phải di chuyển từ sớm nên giờ tôi xếp hành lý trước đây.):",
      "options": [
        "明日は早朝から",
        "めます。",
        "荷物をまと",
        "移動ですから、",
        "早めに"
      ],
      "answer": "明日は早朝から移動ですから、早めに荷物をまとめます。",
      "explanation": "Câu hoàn chỉnh:「明日は早朝から移動ですから、早めに荷物をまとめます。」(あしたはそうちょうからいどうですから、はやめにもつをまとめます。)."
    }
  ],
  "mnn-10": [
    {
      "id": "mnn-10-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Hộp sơ cứu nằm ở phía sau gương trong phòng rửa mặt đấy.): 救急箱は洗面所の鏡の裏に(___ )よ。",
      "options": [
        "あります",
        "して",
        "たい",
        "趣味"
      ],
      "answer": "あります",
      "explanation": "Giúp bạn chỉ chính xác vị trí của một đồ vật, cửa hàng hay con người đang ở đâu so với vật mốc xung quanh, và liệt kê vài thứ tiêu biểu có ở nơi đó."
    },
    {
      "id": "mnn-10-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Phía trước quầy tiếp tân đang có hai nhân viên hướng dẫn.\"?",
      "options": [
        "二人います。スタッフが受付の前に案内係の",
        "受付の前に案内係のスタッフが二人います。",
        "受付の二人います。前にスタッフが案内係の",
        "前に受付のスタッフが二人います。案内係の"
      ],
      "answer": "受付の前に案内係のスタッフが二人います。",
      "explanation": "Trật tự tự nhiên là「受付の前に案内係のスタッフが二人います。」(うけつけのまえにあんないがかりのすたっふがふたりいます。)."
    },
    {
      "id": "mnn-10-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Trong ngăn kéo có để bút, giấy ghi chú và kẹp giấy các thứ.): 引き出しの中にはペンや付箋やクリップが入って[___]。",
      "answer": "います",
      "acceptedAnswers": [
        "います"
      ],
      "explanation": "Đáp án là「います」— Giúp bạn chỉ chính xác vị trí của một đồ vật, cửa hàng hay con người đang ở đâu so với vật mốc xung quanh, và liệt kê vài thứ tiêu biểu có ở nơi đó."
    },
    {
      "id": "mnn-10-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Hộp sơ cứu nằm ở phía sau gương trong phòng rửa mặt đấy.):",
      "options": [
        "救急箱は",
        "ありますよ。",
        "鏡の",
        "洗面所の",
        "裏に"
      ],
      "answer": "救急箱は洗面所の鏡の裏にありますよ。",
      "explanation": "Câu hoàn chỉnh:「救急箱は洗面所の鏡の裏にありますよ。」(きゅうきゅうばこはせんめんじょのかがみのうらにありますよ。)."
    },
    {
      "id": "mnn-10-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「あります・います・上・下・隣・や」chủ yếu dùng để làm gì?",
      "options": [
        "Giải thích nguồn gốc hay căn cứ khách quan dẫn tới kết quả (〜ことから)",
        "Ra lệnh dứt khoát hoặc cấm đoán ngắn gọn trong tình huống cấp bách (Thể mệnh lệnh・〜な)",
        "Nêu phản ứng hay thói quen cứ lặp đi lặp lại mỗi khi gặp cùng hoàn cảnh (〜たびに)",
        "Chỉ vị trí đồ vật, tòa nhà hoặc người đang có mặt (〜に〜があります／います)"
      ],
      "answer": "Chỉ vị trí đồ vật, tòa nhà hoặc người đang có mặt (〜に〜があります／います)",
      "explanation": "Giúp bạn chỉ chính xác vị trí của một đồ vật, cửa hàng hay con người đang ở đâu so với vật mốc xung quanh, và liệt kê vài thứ tiêu biểu có ở nơi đó."
    },
    {
      "id": "mnn-10-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Phía trước quầy tiếp tân đang có hai nhân viên hướng dẫn.): 受付の前に案内係のスタッフが二人[___]。",
      "answer": "います",
      "acceptedAnswers": [
        "います"
      ],
      "explanation": "Cụm cần điền là「います」. Phân biệt nơi tồn tại に với nơi thực hiện hành động で."
    },
    {
      "id": "mnn-10-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Trong ngăn kéo có để bút, giấy ghi chú và kẹp giấy các thứ.):",
      "options": [
        "引き出しの",
        "ペンや付箋やクリップが",
        "中には",
        "入っています。"
      ],
      "answer": "引き出しの中にはペンや付箋やクリップが入っています。",
      "explanation": "Câu hoàn chỉnh:「引き出しの中にはペンや付箋やクリップが入っています。」(ひきだしのなかにはぺんやふせんやくりっぷがはいっています。)."
    }
  ],
  "mnn-11": [
    {
      "id": "mnn-11-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Nhờ bạn in giúp hai mươi bản tài liệu dùng cho cuộc họp.): 会議用の資料を(___ )印刷してください。",
      "options": [
        "なります",
        "ても",
        "広げている",
        "二十枚"
      ],
      "answer": "二十枚",
      "explanation": "Dùng khi cần gọi món, mua sắm đúng số lượng đồ vật theo từng hình dáng, ước lượng khoảng thời gian thực hiện hoặc nói rõ mình làm việc đó đều đặn mấy lần trong tuần."
    },
    {
      "id": "mnn-11-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Mỗi tháng ít nhất một lần tôi đều đi khám răng định kỳ ở nha khoa.\"?",
      "options": [
        "一度は受けます。月に必ず歯医者で定期検診を",
        "受けます。一度は必ず歯医者で定期検診を月に",
        "月に一度は必ず歯医者で定期検診を受けます。",
        "月に必ず歯医者で定期検診を受けます。一度は"
      ],
      "answer": "月に一度は必ず歯医者で定期検診を受けます。",
      "explanation": "Trật tự tự nhiên là「月に一度は必ず歯医者で定期検診を受けます。」(つきにいちどはかならずはいしゃでていきけんしんをうけます。)."
    },
    {
      "id": "mnn-11-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Nghỉ trưa chỉ cần chợp mắt ba mươi phút thôi là đầu óc tỉnh táo hẳn.): 昼休みは三十分[___]昼寝をすると頭がすっきりします。",
      "answer": "だけ",
      "acceptedAnswers": [
        "だけ"
      ],
      "explanation": "Đáp án là「だけ」— Dùng khi cần gọi món, mua sắm đúng số lượng đồ vật theo từng hình dáng, ước lượng khoảng thời gian thực hiện hoặc nói rõ mình làm việc đó đều đặn mấy lần trong tuần."
    },
    {
      "id": "mnn-11-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Nhờ bạn in giúp hai mươi bản tài liệu dùng cho cuộc họp.):",
      "options": [
        "資料を",
        "会議用の",
        "二十枚印刷してください。"
      ],
      "answer": "会議用の資料を二十枚印刷してください。",
      "explanation": "Câu hoàn chỉnh:「会議用の資料を二十枚印刷してください。」(かいぎようのしりょうをにじゅうまいいんさつしてください。)."
    },
    {
      "id": "mnn-11-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「つ・人・枚・回・ぐらい・だけ」chủ yếu dùng để làm gì?",
      "options": [
        "Giữ nguyên tư thế, hiện trạng không thay đổi hoặc làm việc gì mà bỏ qua bước đầu (〜まま・〜ずに)",
        "Bác bỏ kết luận vội vàng chỉ dựa vào một lý do đơn lẻ (〜からといって)",
        "Thực hiện chính xác theo hướng dẫn, bản vẽ hay lời dặn (〜とおりに)",
        "Chốt chính xác số lượng đồ vật, con người khi mua bán hoặc báo cáo (つ・人・枚)"
      ],
      "answer": "Chốt chính xác số lượng đồ vật, con người khi mua bán hoặc báo cáo (つ・人・枚)",
      "explanation": "Dùng khi cần gọi món, mua sắm đúng số lượng đồ vật theo từng hình dáng, ước lượng khoảng thời gian thực hiện hoặc nói rõ mình làm việc đó đều đặn mấy lần trong tuần."
    },
    {
      "id": "mnn-11-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Mỗi tháng ít nhất một lần tôi đều đi khám răng định kỳ ở nha khoa.): 月に[___]は必ず歯医者で定期検診を受けます。",
      "answer": "一度",
      "acceptedAnswers": [
        "一度"
      ],
      "explanation": "Cụm cần điền là「一度」. 一人 và 二人 đọc là ひとり, ふたり; không dùng に sau khoảng thời gian chỉ độ dài."
    },
    {
      "id": "mnn-11-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Nghỉ trưa chỉ cần chợp mắt ba mươi phút thôi là đầu óc tỉnh táo hẳn.):",
      "options": [
        "昼休みは",
        "頭がすっきりします。",
        "三十分だけ昼寝をすると"
      ],
      "answer": "昼休みは三十分だけ昼寝をすると頭がすっきりします。",
      "explanation": "Câu hoàn chỉnh:「昼休みは三十分だけ昼寝をすると頭がすっきりします。」(ひるやすみはさんじゅっぷんだけひるねをするとあたまがすっきりします。)."
    }
  ],
  "mnn-12": [
    {
      "id": "mnn-12-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Món ăn ở khu suối nước nóng cuối tuần trước thật sự rất ngon.): 先週末に行った温泉旅館の料理は本当においし(___ )です。",
      "options": [
        "てくれました",
        "ません",
        "かった",
        "と言っていました"
      ],
      "answer": "かった",
      "explanation": "Dùng để kể lại cảm nhận về một trải nghiệm đã qua (hôm qua trời thế nào, món ăn ra sao), và đặt hai hay nhiều lựa chọn lên bàn cân xem cái nào hơn hoặc cái nào đáng chọn nhất."
    },
    {
      "id": "mnn-12-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tàu Shinkansen rẻ hơn máy bay mà số chuyến trong ngày cũng nhiều hơn nữa.\"?",
      "options": [
        "多いです。料金が安くて本数も新幹線は飛行機より",
        "新幹線は安くて本数も料金が多いです。飛行機より",
        "新幹線は料金が多いです。安くて本数も飛行機より",
        "新幹線は飛行機より料金が安くて本数も多いです。"
      ],
      "answer": "新幹線は飛行機より料金が安くて本数も多いです。",
      "explanation": "Trật tự tự nhiên là「新幹線は飛行機より料金が安くて本数も多いです。」(しんかんせんはひこうきよりりょうきんがやすくてほんすうもおおいです。)."
    },
    {
      "id": "mnn-12-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Trong bốn mùa ở Nhật, tôi thích nhất mùa thu lá đỏ tuyệt đẹp.): 日本の四季の中で、私は紅葉が美しい秋が[___]好きです。",
      "answer": "一番",
      "acceptedAnswers": [
        "一番"
      ],
      "explanation": "Đáp án là「一番」— Dùng để kể lại cảm nhận về một trải nghiệm đã qua (hôm qua trời thế nào, món ăn ra sao), và đặt hai hay nhiều lựa chọn lên bàn cân xem cái nào hơn hoặc cái nào đáng chọn nhất."
    },
    {
      "id": "mnn-12-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Món ăn ở khu suối nước nóng cuối tuần trước thật sự rất ngon.):",
      "options": [
        "料理は",
        "行った温泉旅館の",
        "先週末に",
        "本当に",
        "おいしかったです。"
      ],
      "answer": "先週末に行った温泉旅館の料理は本当においしかったです。",
      "explanation": "Câu hoàn chỉnh:「先週末に行った温泉旅館の料理は本当においしかったです。」(せんしゅうまつにいったおんせんりょかんのりょうりはほんとうにおいしかったです。)."
    },
    {
      "id": "mnn-12-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「かった・でした・より・一番」chủ yếu dùng để làm gì?",
      "options": [
        "Tri ân hay ghi nhận nguyên nhân mang lại kết quả tích cực, thuận lợi (〜おかげで)",
        "Mở rộng phạm vi tác động vượt ra ngoài đối tượng ban đầu một cách trang trọng (〜のみならず・〜ばかりか)",
        "Kể lại tính chất, cảm nhận của sự việc đã qua (〜かった・〜でした)",
        "Nêu điều kiện cần thiết để dẫn đến kết quả mong muốn hoặc gợi ý hướng giải quyết (〜ば・〜ばいい)"
      ],
      "answer": "Kể lại tính chất, cảm nhận của sự việc đã qua (〜かった・〜でした)",
      "explanation": "Dùng để kể lại cảm nhận về một trải nghiệm đã qua (hôm qua trời thế nào, món ăn ra sao), và đặt hai hay nhiều lựa chọn lên bàn cân xem cái nào hơn hoặc cái nào đáng chọn nhất."
    },
    {
      "id": "mnn-12-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tàu Shinkansen rẻ hơn máy bay mà số chuyến trong ngày cũng nhiều hơn nữa.): 新幹線は飛行機[___]料金が安くて本数も多いです。",
      "answer": "より",
      "acceptedAnswers": [
        "より"
      ],
      "explanation": "Cụm cần điền là「より」. Quá khứ phủ định của 寒い là 寒くなかった; いい đổi thành よかった."
    },
    {
      "id": "mnn-12-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Trong bốn mùa ở Nhật, tôi thích nhất mùa thu lá đỏ tuyệt đẹp.):",
      "options": [
        "美しい秋が",
        "一番好きです。",
        "中で、私は",
        "紅葉が",
        "日本の四季の"
      ],
      "answer": "日本の四季の中で、私は紅葉が美しい秋が一番好きです。",
      "explanation": "Câu hoàn chỉnh:「日本の四季の中で、私は紅葉が美しい秋が一番好きです。」(にほんのしきのなかで、わたしはこうようがうつくしいあきがいちばんすきです。)."
    }
  ],
  "mnn-13": [
    {
      "id": "mnn-13-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Quà mừng nhà mới thì tôi muốn một chiếc máy hút bụi bền bỉ dùng hằng ngày.): 引っ越し祝いには、毎日使える丈夫な掃除機が(___ )です。",
      "options": [
        "いくら",
        "ほしい",
        "は",
        "です"
      ],
      "answer": "ほしい",
      "explanation": "Giúp bạn nói thẳng món đồ mình đang muốn có, việc mình đang thèm làm, hoặc giải thích lý do \"tôi đi ra chỗ kia để làm việc này\" khi chuẩn bị ra khỏi nhà hay cơ quan."
    },
    {
      "id": "mnn-13-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Một ngày nào đó tôi muốn thử lặn biển thư giãn ở một hòn đảo phía nam.\"?",
      "options": [
        "島でのんびりダイビングにいつか南の挑戦したいです。",
        "挑戦したいです。いつか南の島でのんびりダイビングに",
        "挑戦したいです。島でのんびりダイビングにいつか南の",
        "いつか南の島でのんびりダイビングに挑戦したいです。"
      ],
      "answer": "いつか南の島でのんびりダイビングに挑戦したいです。",
      "explanation": "Trật tự tự nhiên là「いつか南の島でのんびりダイビングに挑戦したいです。」(いつかみなみのしまでのんびりだいびんぐにちょうせんしたいです。)."
    },
    {
      "id": "mnn-13-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Giờ tôi chạy ra bưu điện gửi thư bảo đảm một lát rồi về.): これから郵便局へ書留を出し[___]行ってきます。",
      "answer": "に",
      "acceptedAnswers": [
        "に"
      ],
      "explanation": "Đáp án là「に」— Giúp bạn nói thẳng món đồ mình đang muốn có, việc mình đang thèm làm, hoặc giải thích lý do \"tôi đi ra chỗ kia để làm việc này\" khi chuẩn bị ra khỏi nhà hay cơ quan."
    },
    {
      "id": "mnn-13-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Quà mừng nhà mới thì tôi muốn một chiếc máy hút bụi bền bỉ dùng hằng ngày.):",
      "options": [
        "毎日使える丈夫な掃除機が",
        "ほしいです。",
        "引っ越し祝いには、"
      ],
      "answer": "引っ越し祝いには、毎日使える丈夫な掃除機がほしいです。",
      "explanation": "Câu hoàn chỉnh:「引っ越し祝いには、毎日使える丈夫な掃除機がほしいです。」(ひっこしいわいには、まいにちつかえるじょうぶなそうじきがほしいです。)."
    },
    {
      "id": "mnn-13-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ほしい・たい・に行く」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu mục tiêu trạng thái hoặc sự phòng ngừa muốn đạt được (〜ように)",
        "Nêu mong muốn sở hữu đồ vật hoặc muốn tự mình làm điều gì (〜がほしい・〜たい)",
        "Khoanh vùng ưu đãi đặc biệt hoặc mở rộng cho toàn thể (〜に限り・〜に限らず)",
        "Kể phỏng đoán theo thông tin nghe ngóng được hoặc ví von trực quan trong giao tiếp (〜らしい・〜みたい)"
      ],
      "answer": "Nêu mong muốn sở hữu đồ vật hoặc muốn tự mình làm điều gì (〜がほしい・〜たい)",
      "explanation": "Giúp bạn nói thẳng món đồ mình đang muốn có, việc mình đang thèm làm, hoặc giải thích lý do \"tôi đi ra chỗ kia để làm việc này\" khi chuẩn bị ra khỏi nhà hay cơ quan."
    },
    {
      "id": "mnn-13-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Một ngày nào đó tôi muốn thử lặn biển thư giãn ở một hòn đảo phía nam.): いつか南の島でのんびりダイビングに挑戦し[___]です。",
      "answer": "たい",
      "acceptedAnswers": [
        "たい"
      ],
      "explanation": "Cụm cần điền là「たい」. Không khẳng định trực tiếp mong muốn nội tâm của người thứ ba bằng たい nếu thiếu căn cứ."
    },
    {
      "id": "mnn-13-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Giờ tôi chạy ra bưu điện gửi thư bảo đảm một lát rồi về.):",
      "options": [
        "これから",
        "出しに",
        "書留を",
        "行ってきます。",
        "郵便局へ"
      ],
      "answer": "これから郵便局へ書留を出しに行ってきます。",
      "explanation": "Câu hoàn chỉnh:「これから郵便局へ書留を出しに行ってきます。」(これからゆうびんきょくへかきとめをだしにいってきます。)."
    }
  ],
  "mnn-14": [
    {
      "id": "mnn-14-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Xin lỗi, anh phô-tô giúp tôi một bản sao tờ hồ sơ này nhé.): すみません、この書類の控えを一部コピーし(___ )。",
      "options": [
        "とても",
        "あそこ",
        "で",
        "てください"
      ],
      "answer": "てください",
      "explanation": "Bộ mẫu giao tiếp sống còn khi nhờ người khác giúp một tay, báo cho đồng nghiệp biết mình đang dở tay làm gì, hoặc chủ động đề nghị làm giúp khi thấy người đối diện đang lúng túng."
    },
    {
      "id": "mnn-14-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Anh Tanaka hiện đang trao đổi với khách ở phòng họp bên cạnh.\"?",
      "options": [
        "しています。打ち合わせを会議室で来客と今、隣の田中さんは",
        "会議室で来客と今、隣のしています。打ち合わせを田中さんは",
        "田中さんは今、隣の会議室で来客と打ち合わせをしています。",
        "打ち合わせをしています。今、隣の会議室で来客と田中さんは"
      ],
      "answer": "田中さんは今、隣の会議室で来客と打ち合わせをしています。",
      "explanation": "Trật tự tự nhiên là「田中さんは今、隣の会議室で来客と打ち合わせをしています。」(たなかさんはいま、となりのかいぎしつでらいきゃくとうちあわせをしています。)."
    },
    {
      "id": "mnn-14-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Hành lý có vẻ nặng đấy, để tôi xách đỡ một nửa ra ga cho bạn nhé?): 荷物が重そうですね。駅まで半分持ち[___]。",
      "answer": "ましょうか",
      "acceptedAnswers": [
        "ましょうか"
      ],
      "explanation": "Đáp án là「ましょうか」— Bộ mẫu giao tiếp sống còn khi nhờ người khác giúp một tay, báo cho đồng nghiệp biết mình đang dở tay làm gì, hoặc chủ động đề nghị làm giúp khi thấy người đối diện đang lúng túng."
    },
    {
      "id": "mnn-14-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Xin lỗi, anh phô-tô giúp tôi một bản sao tờ hồ sơ này nhé.):",
      "options": [
        "一部コピーしてください。",
        "書類の",
        "控えを",
        "この",
        "すみません、"
      ],
      "answer": "すみません、この書類の控えを一部コピーしてください。",
      "explanation": "Câu hoàn chỉnh:「すみません、この書類の控えを一部コピーしてください。」(すみません、このしょるいのひかえをいちぶこぴーしてください。)."
    },
    {
      "id": "mnn-14-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「て形・てください・ています・ましょうか」chủ yếu dùng để làm gì?",
      "options": [
        "Nhờ vả, chỉ dẫn người khác làm một việc lịch sự (〜てください)",
        "Chốt lại kết luận hợp lý sau khi nắm đủ dữ kiện (〜わけだ)",
        "Kể chuyện bản thân chịu tác động hay gặp phiền toái từ người khác (N に Vられる)",
        "Đưa ra phán đoán dựa trên một dữ kiện hoặc chi tiết ban đầu (〜からすると・〜からして)"
      ],
      "answer": "Nhờ vả, chỉ dẫn người khác làm một việc lịch sự (〜てください)",
      "explanation": "Bộ mẫu giao tiếp sống còn khi nhờ người khác giúp một tay, báo cho đồng nghiệp biết mình đang dở tay làm gì, hoặc chủ động đề nghị làm giúp khi thấy người đối diện đang lúng túng."
    },
    {
      "id": "mnn-14-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Anh Tanaka hiện đang trao đổi với khách ở phòng họp bên cạnh.): 田中さんは今、隣の会議室で来客と打ち合わせをし[___]。",
      "answer": "ています",
      "acceptedAnswers": [
        "ています"
      ],
      "explanation": "Cụm cần điền là「ています」. 行く→行って là ngoại lệ; する→して, 来る→来て."
    },
    {
      "id": "mnn-14-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Hành lý có vẻ nặng đấy, để tôi xách đỡ một nửa ra ga cho bạn nhé?):",
      "options": [
        "半分持ちましょうか。",
        "重そうですね。",
        "駅まで",
        "荷物が"
      ],
      "answer": "荷物が重そうですね。駅まで半分持ちましょうか。",
      "explanation": "Câu hoàn chỉnh:「荷物が重そうですね。駅まで半分持ちましょうか。」(にもつがおもそうですね。えきまではんぶんもちましょうか。)."
    }
  ],
  "mnn-15": [
    {
      "id": "mnn-15-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Trong phòng hơi nóng nên tôi mở hé cửa sổ một chút được không?): 室内が暑いので、少しだけ窓を開け(___ )ですか。",
      "options": [
        "ましょう",
        "が",
        "かった",
        "てもいい"
      ],
      "answer": "てもいい",
      "explanation": "Dùng để xin phép lịch sự trước khi động vào đồ của người khác, nhắc nhở nội quy chỗ đông người những việc bị cấm, và giới thiệu nơi mình đang sinh sống hay công việc đang theo đuổi."
    },
    {
      "id": "mnn-15-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Ở sảnh bệnh viện phải hạn chế nghe gọi và không được nói chuyện lớn tiếng.\"?",
      "options": [
        "病院のロビーでは通話を控え、大きな声で話してはいけません。",
        "いけません。ロビーでは病院の大きな声で話しては通話を控え、",
        "ロビーでは大きな声で話してはいけません。病院の通話を控え、",
        "大きな声で話しては病院のロビーではいけません。通話を控え、"
      ],
      "answer": "病院のロビーでは通話を控え、大きな声で話してはいけません。",
      "explanation": "Trật tự tự nhiên là「病院のロビーでは通話を控え、大きな声で話してはいけません。」(びょういんのろびーではつうわをひかえ、おおきなこえではなしてはいけません。)."
    },
    {
      "id": "mnn-15-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Chị gái tôi từ khi lập gia đình tới giờ vẫn làm nghề dịch thuật ở Nagoya.): 姉は結婚してからずっと名古屋で翻訳の仕事をし[___]。",
      "answer": "ています",
      "acceptedAnswers": [
        "ています"
      ],
      "explanation": "Đáp án là「ています」— Dùng để xin phép lịch sự trước khi động vào đồ của người khác, nhắc nhở nội quy chỗ đông người những việc bị cấm, và giới thiệu nơi mình đang sinh sống hay công việc đang theo đuổi."
    },
    {
      "id": "mnn-15-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Trong phòng hơi nóng nên tôi mở hé cửa sổ một chút được không?):",
      "options": [
        "暑いので、",
        "少しだけ窓を",
        "いいですか。",
        "室内が",
        "開けても"
      ],
      "answer": "室内が暑いので、少しだけ窓を開けてもいいですか。",
      "explanation": "Câu hoàn chỉnh:「室内が暑いので、少しだけ窓を開けてもいいですか。」(しつないがあついので、すこしだけまどをあけてもいいですか。)."
    },
    {
      "id": "mnn-15-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「てもいい・てはいけない・ている」chủ yếu dùng để làm gì?",
      "options": [
        "Biến hành động thành đối tượng để đánh giá, kể sở thích hay sự đãng trí (〜のは・〜のが・〜のを)",
        "Phủ nhận thẳng thừng một điều vô lý chắc chắn không thể xảy ra (〜わけがない)",
        "Xây dựng phương án dựa trên nền tảng dữ liệu hay quy định gốc (〜に基づいて)",
        "Xin phép thực hiện hoặc nhắc nhở quy định cấm đoán (〜てもいい・〜てはいけない)"
      ],
      "answer": "Xin phép thực hiện hoặc nhắc nhở quy định cấm đoán (〜てもいい・〜てはいけない)",
      "explanation": "Dùng để xin phép lịch sự trước khi động vào đồ của người khác, nhắc nhở nội quy chỗ đông người những việc bị cấm, và giới thiệu nơi mình đang sinh sống hay công việc đang theo đuổi."
    },
    {
      "id": "mnn-15-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Ở sảnh bệnh viện phải hạn chế nghe gọi và không được nói chuyện lớn tiếng.): 病院のロビーでは通話を控え、大きな声で話し[___]。",
      "answer": "てはいけません",
      "acceptedAnswers": [
        "てはいけません"
      ],
      "explanation": "Cụm cần điền là「てはいけません」. 知っています phủ định thành 知りません trong cách nói thông thường."
    },
    {
      "id": "mnn-15-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Chị gái tôi từ khi lập gia đình tới giờ vẫn làm nghề dịch thuật ở Nagoya.):",
      "options": [
        "姉は結婚してから",
        "名古屋で翻訳の",
        "ずっと",
        "しています。",
        "仕事を"
      ],
      "answer": "姉は結婚してからずっと名古屋で翻訳の仕事をしています。",
      "explanation": "Câu hoàn chỉnh:「姉は結婚してからずっと名古屋で翻訳の仕事をしています。」(あねはけっこんしてからずっとなごやでほんやくのしごとをしています。)."
    }
  ],
  "mnn-16": [
    {
      "id": "mnn-16-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Buổi sáng tôi chạy bộ, tắm rửa xong xuôi rồi mới lên đường đi làm.): 朝はジョギングを(___ )、シャワーを浴びて、会社へ向かいます。",
      "options": [
        "して",
        "たい",
        "趣味",
        "二十枚"
      ],
      "answer": "して",
      "explanation": "Giúp bạn ghép nhiều bước hành động thành một mạch kể trôi chảy từ sáng đến tối, nhấn rõ phải làm xong bước trước rồi mới làm bước sau, hoặc gộp nhiều nhận xét cùng chiều về một nơi."
    },
    {
      "id": "mnn-16-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Nhớ kiểm tra kỹ nội dung hợp đồng rồi hãy ký tên nhé.\"?",
      "options": [
        "内容を契約書のサインしてください。よく確認してから",
        "内容をよく確認してからサインしてください。契約書の",
        "契約書のよく確認してから内容をサインしてください。",
        "契約書の内容をよく確認してからサインしてください。"
      ],
      "answer": "契約書の内容をよく確認してからサインしてください。",
      "explanation": "Trật tự tự nhiên là「契約書の内容をよく確認してからサインしてください。」(けいやくしょのないようをよくかくにんしてからさいんしてください。)."
    },
    {
      "id": "mnn-16-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Căn hộ mới vừa đón nắng tốt lại vừa gần ga nên ở rất thoải mái.): 新しいアパートは日当たりが良[___]、駅からも近くて快適です。",
      "answer": "くて",
      "acceptedAnswers": [
        "くて"
      ],
      "explanation": "Đáp án là「くて」— Giúp bạn ghép nhiều bước hành động thành một mạch kể trôi chảy từ sáng đến tối, nhấn rõ phải làm xong bước trước rồi mới làm bước sau, hoặc gộp nhiều nhận xét cùng chiều về một nơi."
    },
    {
      "id": "mnn-16-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Buổi sáng tôi chạy bộ, tắm rửa xong xuôi rồi mới lên đường đi làm.):",
      "options": [
        "朝はジョギングを",
        "向かいます。",
        "シャワーを",
        "浴びて、会社へ",
        "して、"
      ],
      "answer": "朝はジョギングをして、シャワーを浴びて、会社へ向かいます。",
      "explanation": "Câu hoàn chỉnh:「朝はジョギングをして、シャワーを浴びて、会社へ向かいます。」(あさはじょぎんぐをして、しゃわーをあびて、かいしゃへむかいます。)."
    },
    {
      "id": "mnn-16-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「て、て・てから・くて・で」chủ yếu dùng để làm gì?",
      "options": [
        "Kể chuỗi hành động nối tiếp hoặc nhấn mạnh thứ tự trước–sau (〜て・〜てから)",
        "Diễn tả biến đổi tự nhiên kéo theo sự thay đổi tất yếu ở vế sau (〜につれて・〜に従って)",
        "Chặn trước để người nghe không kỳ vọng quá cao so với thực tế (〜といっても)",
        "Bộc lộ cảm xúc, trạng thái nảy sinh tự nhiên từ một sự việc vừa nghe hoặc vừa gặp (〜て・〜で)"
      ],
      "answer": "Kể chuỗi hành động nối tiếp hoặc nhấn mạnh thứ tự trước–sau (〜て・〜てから)",
      "explanation": "Giúp bạn ghép nhiều bước hành động thành một mạch kể trôi chảy từ sáng đến tối, nhấn rõ phải làm xong bước trước rồi mới làm bước sau, hoặc gộp nhiều nhận xét cùng chiều về một nơi."
    },
    {
      "id": "mnn-16-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Nhớ kiểm tra kỹ nội dung hợp đồng rồi hãy ký tên nhé.): 契約書の内容をよく確認し[___]サインしてください。",
      "answer": "てから",
      "acceptedAnswers": [
        "てから"
      ],
      "explanation": "Cụm cần điền là「てから」. Không dùng dạng て để nối trực tiếp hai nhận xét đối lập; có thể dùng が."
    },
    {
      "id": "mnn-16-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Căn hộ mới vừa đón nắng tốt lại vừa gần ga nên ở rất thoải mái.):",
      "options": [
        "日当たりが",
        "新しいアパートは",
        "近くて快適",
        "良くて、駅からも",
        "です。"
      ],
      "answer": "新しいアパートは日当たりが良くて、駅からも近くて快適です。",
      "explanation": "Câu hoàn chỉnh:「新しいアパートは日当たりが良くて、駅からも近くて快適です。」(あたらしいあぱーとはひあたりがよくて、えきからもちかくてかいてきです。)."
    }
  ],
  "mnn-17": [
    {
      "id": "mnn-17-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Xin vui lòng không chạm tay vào các tác phẩm đang trưng bày.): 展示されている作品には手を触れ(___ )ください。",
      "options": [
        "ましょうか",
        "ないで",
        "広げている",
        "なります"
      ],
      "answer": "ないで",
      "explanation": "Dùng khi nhắc người khác đừng làm việc gì gây bất tiện, nói rõ trách nhiệm bắt buộc phải hoàn thành đúng hạn, hoặc trấn an đối phương rằng họ được miễn, không cần làm bước đó nữa."
    },
    {
      "id": "mnn-17-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Trước cuối tháng này tôi bắt buộc phải nộp hồ sơ quyết toán thuế.\"?",
      "options": [
        "今月末まで確定申告の書類を提出しなければなりません。に",
        "提出しなければなりません。書類を確定申告の今月末までに",
        "今月末までに確定申告の書類を提出しなければなりません。",
        "提出しなければなりません。書類を今月末まで確定申告のに"
      ],
      "answer": "今月末までに確定申告の書類を提出しなければなりません。",
      "explanation": "Trật tự tự nhiên là「今月末までに確定申告の書類を提出しなければなりません。」(こんげつまつまでにかくていしんこくのしょるいをていしゅつしなければなりません。)."
    },
    {
      "id": "mnn-17-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Hóa đơn tôi gửi bản mềm rồi nên bạn không cần in ra giấy đâu nhé.): 領収書はデータで送るので、紙に印刷し[___]ですよ。",
      "answer": "なくてもいい",
      "acceptedAnswers": [
        "なくてもいい"
      ],
      "explanation": "Đáp án là「なくてもいい」— Dùng khi nhắc người khác đừng làm việc gì gây bất tiện, nói rõ trách nhiệm bắt buộc phải hoàn thành đúng hạn, hoặc trấn an đối phương rằng họ được miễn, không cần làm bước đó nữa."
    },
    {
      "id": "mnn-17-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Xin vui lòng không chạm tay vào các tác phẩm đang trưng bày.):",
      "options": [
        "手を",
        "展示されている作品には",
        "触れないでください。"
      ],
      "answer": "展示されている作品には手を触れないでください。",
      "explanation": "Câu hoàn chỉnh:「展示されている作品には手を触れないでください。」(てんじされているさくひんにはてをふれないでください。)."
    },
    {
      "id": "mnn-17-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ない形・ないで・なければならない・なくてもいい」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu phương tiện, cầu nối trung gian hay khoảng thời gian xuyên suốt bốn mùa (〜を通して・〜を通じて)",
        "Khuyên can đừng làm việc gì (〜ないでください)",
        "Lồng câu hỏi thắc mắc hay phân vân có–không vào giữa câu trần thuật (〜か・〜かどうか)",
        "Đặt giả thiết bàn tính trước hoặc khẳng định lập trường không đổi dù gặp trở ngại (〜としたら・たとえ〜ても)"
      ],
      "answer": "Khuyên can đừng làm việc gì (〜ないでください)",
      "explanation": "Dùng khi nhắc người khác đừng làm việc gì gây bất tiện, nói rõ trách nhiệm bắt buộc phải hoàn thành đúng hạn, hoặc trấn an đối phương rằng họ được miễn, không cần làm bước đó nữa."
    },
    {
      "id": "mnn-17-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Trước cuối tháng này tôi bắt buộc phải nộp hồ sơ quyết toán thuế.): 今月末までに確定申告の書類を提出[___]。",
      "answer": "しなければなりません",
      "acceptedAnswers": [
        "しなければなりません"
      ],
      "explanation": "Cụm cần điền là「しなければなりません」. する→しない, 来る→こない, ある→ない; không nhầm không cần với không được."
    },
    {
      "id": "mnn-17-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Hóa đơn tôi gửi bản mềm rồi nên bạn không cần in ra giấy đâu nhé.):",
      "options": [
        "紙に",
        "印刷しなくても",
        "いいですよ。",
        "データで送るので、",
        "領収書は"
      ],
      "answer": "領収書はデータで送るので、紙に印刷しなくてもいいですよ。",
      "explanation": "Câu hoàn chỉnh:「領収書はデータで送るので、紙に印刷しなくてもいいですよ。」(りょうしゅうしょはでーたでおくるので、かみにいんさつしなくてもいいですよ。)."
    }
  ],
  "mnn-18": [
    {
      "id": "mnn-18-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Robot hút bụi nhà tôi có thể tự leo qua được các gờ thấp.): うちのロボット掃除機は段差を乗り越える(___ )。",
      "options": [
        "と言っていました",
        "前に",
        "ことができます",
        "てくれました"
      ],
      "answer": "ことができます",
      "explanation": "Giúp bạn giới thiệu kỹ năng mình làm được, kể về thú vui giải trí lúc rảnh rỗi, và nhắc một việc cần làm trước một mốc thời gian hoặc trước khi bước vào hành động khác."
    },
    {
      "id": "mnn-18-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Sở thích của tôi là cuối tuần sưu tầm và nghe lại các đĩa than cũ.\"?",
      "options": [
        "私の趣味は週末に古いレコードをです。集めて聴くこと",
        "私の趣味は週末に古いレコードを集めて聴くことです。",
        "私の趣味は古いレコードをです。週末に集めて聴くこと",
        "週末にです。私の趣味は古いレコードを集めて聴くこと"
      ],
      "answer": "私の趣味は週末に古いレコードを集めて聴くことです。",
      "explanation": "Trật tự tự nhiên là「私の趣味は週末に古いレコードを集めて聴くことです。」(わたしのしゅみはしゅうまつにふるいれこーどをあつめてきくことです。)."
    },
    {
      "id": "mnn-18-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Trước khi tắt máy tính, nhớ lưu lại các tệp đang làm dở nhé.): パソコンの電源を切る[___]、作業中のファイルを保存してください。",
      "answer": "前に",
      "acceptedAnswers": [
        "前に"
      ],
      "explanation": "Đáp án là「前に」— Giúp bạn giới thiệu kỹ năng mình làm được, kể về thú vui giải trí lúc rảnh rỗi, và nhắc một việc cần làm trước một mốc thời gian hoặc trước khi bước vào hành động khác."
    },
    {
      "id": "mnn-18-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Robot hút bụi nhà tôi có thể tự leo qua được các gờ thấp.):",
      "options": [
        "ができます。",
        "乗り越えること",
        "うちの",
        "ロボット掃除機は",
        "段差を"
      ],
      "answer": "うちのロボット掃除機は段差を乗り越えることができます。",
      "explanation": "Câu hoàn chỉnh:「うちのロボット掃除機は段差を乗り越えることができます。」(うちのろぼっとそうじきはだんさをのりこえることができます。)."
    },
    {
      "id": "mnn-18-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「辞書形・ことができる・趣味・前に」chủ yếu dùng để làm gì?",
      "options": [
        "Ví von cường độ mạnh mẽ của cảm xúc hay trạng thái (〜ほど・〜くらい)",
        "Thể hiện sự trân trọng, biết ơn khi nhận được sự chỉ bảo hay giúp đỡ từ bề trên (〜ていただく・〜てくださる)",
        "Nói về kỹ năng có thể làm và sở thích cá nhân (〜ことができる・趣味は〜ことです)",
        "Đặt bối cảnh nhân dịp bước vào sự kiện, cột mốc trọng đại (〜に際して・〜にあたって)"
      ],
      "answer": "Nói về kỹ năng có thể làm và sở thích cá nhân (〜ことができる・趣味は〜ことです)",
      "explanation": "Giúp bạn giới thiệu kỹ năng mình làm được, kể về thú vui giải trí lúc rảnh rỗi, và nhắc một việc cần làm trước một mốc thời gian hoặc trước khi bước vào hành động khác."
    },
    {
      "id": "mnn-18-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Sở thích của tôi là cuối tuần sưu tầm và nghe lại các đĩa than cũ.): 私の[___]は週末に古いレコードを集めて聴くことです。",
      "answer": "趣味",
      "acceptedAnswers": [
        "趣味"
      ],
      "explanation": "Cụm cần điền là「趣味」. Trước 前に dùng thể từ điển dù toàn câu nói về quá khứ."
    },
    {
      "id": "mnn-18-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Trước khi tắt máy tính, nhớ lưu lại các tệp đang làm dở nhé.):",
      "options": [
        "作業中の",
        "ファイルを",
        "保存してください。",
        "パソコンの電源を",
        "切る前に、"
      ],
      "answer": "パソコンの電源を切る前に、作業中のファイルを保存してください。",
      "explanation": "Câu hoàn chỉnh:「パソコンの電源を切る前に、作業中のファイルを保存してください。」(ぱそこんのでんげんをきるまえに、さぎょうちゅうのふぁいるをほぞんしてください。)."
    }
  ],
  "mnn-19": [
    {
      "id": "mnn-19-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Bạn đã từng ngắm bình minh trên đỉnh núi Phú Sĩ bao giờ chưa?): 富士山の頂上でご来光を見(___ )か。",
      "options": [
        "です",
        "いくら",
        "とき",
        "たことがあります"
      ],
      "answer": "たことがあります",
      "explanation": "Dùng khi kể về một trải nghiệm đáng nhớ từng làm trong đời, liệt kê vài hoạt động tiêu biểu trong ngày nghỉ mà không cần theo thứ tự, và mô tả sự đổi thay của thời tiết, giá cả hay con người."
    },
    {
      "id": "mnn-19-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Suốt kỳ nghỉ tôi ở nhà trồng cây ngoài ban công rồi nướng bánh các kiểu.\"?",
      "options": [
        "連休中はベランダで植物を育てたり、パンを焼いたりして過ごしました。",
        "育てたり、パンをベランダで植物を焼いたりして過ごしました。連休中は",
        "焼いたりして過ごしました。ベランダで植物を育てたり、パンを連休中は",
        "ベランダで植物をパンを焼いたりして過ごしました。育てたり、連休中は"
      ],
      "answer": "連休中はベランダで植物を育てたり、パンを焼いたりして過ごしました。",
      "explanation": "Trật tự tự nhiên là「連休中はベランダで植物を育てたり、パンを焼いたりして過ごしました。」(れんきゅうちゅうはべらんだでしょくぶつをそだてたり、ぱんをやいたりしてすごしました。)."
    },
    {
      "id": "mnn-19-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Bước sang tháng Mười tự dưng trời tối nhanh hẳn mà gió cũng mát dịu đi nhỉ.): 十月に入ると急に日が短くなり、風も涼しく[___]ね。",
      "answer": "なります",
      "acceptedAnswers": [
        "なります"
      ],
      "explanation": "Đáp án là「なります」— Dùng khi kể về một trải nghiệm đáng nhớ từng làm trong đời, liệt kê vài hoạt động tiêu biểu trong ngày nghỉ mà không cần theo thứ tự, và mô tả sự đổi thay của thời tiết, giá cả hay con người."
    },
    {
      "id": "mnn-19-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Bạn đã từng ngắm bình minh trên đỉnh núi Phú Sĩ bao giờ chưa?):",
      "options": [
        "頂上でご来光を",
        "が",
        "見たこと",
        "ありますか。",
        "富士山の"
      ],
      "answer": "富士山の頂上でご来光を見たことがありますか。",
      "explanation": "Câu hoàn chỉnh:「富士山の頂上でご来光を見たことがありますか。」(ふじさんのちょうじょうでごらいこうをみたことがありますか。)."
    },
    {
      "id": "mnn-19-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「た形・たことがある・たり・なる」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu mục tiêu rõ ràng thúc đẩy hành động hoặc mục đích vì lợi ích của ai (〜ために)",
        "Mô tả phản ứng bất ngờ ập tới ngay tích tắc sau hành động trước (〜たとたん・〜かと思うと)",
        "Mở rộng thêm ưu điểm hoặc chỉ trích thói quen làm mãi một thứ (〜だけでなく・〜ばかり)",
        "Kể kinh nghiệm từng trải và liệt kê vài hoạt động tiêu biểu (〜たことがある・〜たり〜たりする)"
      ],
      "answer": "Kể kinh nghiệm từng trải và liệt kê vài hoạt động tiêu biểu (〜たことがある・〜たり〜たりする)",
      "explanation": "Dùng khi kể về một trải nghiệm đáng nhớ từng làm trong đời, liệt kê vài hoạt động tiêu biểu trong ngày nghỉ mà không cần theo thứ tự, và mô tả sự đổi thay của thời tiết, giá cả hay con người."
    },
    {
      "id": "mnn-19-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Suốt kỳ nghỉ tôi ở nhà trồng cây ngoài ban công rồi nướng bánh các kiểu.): 連休中はベランダで植物を育て[___]、パンを焼いたりして過ごしました。",
      "answer": "たり",
      "acceptedAnswers": [
        "たり"
      ],
      "explanation": "Cụm cần điền là「たり」. たり không mô tả thứ tự chặt chẽ; kết thúc chuỗi bằng する hoặc dạng chia phù hợp."
    },
    {
      "id": "mnn-19-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Bước sang tháng Mười tự dưng trời tối nhanh hẳn mà gió cũng mát dịu đi nhỉ.):",
      "options": [
        "十月に入ると",
        "急に日が",
        "涼しくなりますね。",
        "風も",
        "短くなり、"
      ],
      "answer": "十月に入ると急に日が短くなり、風も涼しくなりますね。",
      "explanation": "Câu hoàn chỉnh:「十月に入ると急に日が短くなり、風も涼しくなりますね。」(じゅうがつにはいるときゅうにひがみじかくなり、かぜもすずしくなりますね。)."
    }
  ],
  "mnn-20": [
    {
      "id": "mnn-20-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Buổi diễn hôm qua âm thanh đỉnh lắm luôn, quá tuyệt vời!): 昨日のライブ、音響がすごく良くて最高(___ )よ。",
      "options": [
        "だった",
        "で",
        "あそこ",
        "ました"
      ],
      "answer": "だった",
      "explanation": "Là cách nói tự nhiên, thân mật không rào đón khi trò chuyện với bạn bè thân thiết, người nhà, đồng thời là \"dạng gốc\" bắt buộc phải dùng để lắp vào các cấu trúc câu ghép dài hơn ở các bài sau."
    },
    {
      "id": "mnn-20-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Xin lỗi nha, tháng này tăng ca nhiều quá nên tôi không đi nhậu được rồi.\"?",
      "options": [
        "ごめん、今月は行けない。多くて飲み会には残業が",
        "行けない。多くて飲み会には今月はごめん、残業が",
        "行けない。多くて飲み会にはごめん、今月は残業が",
        "ごめん、今月は残業が多くて飲み会には行けない。"
      ],
      "answer": "ごめん、今月は残業が多くて飲み会には行けない。",
      "explanation": "Trật tự tự nhiên là「ごめん、今月は残業が多くて飲み会には行けない。」(ごめん、こんげつはざんぎょうがおおくてのみかいにはいけない。)."
    },
    {
      "id": "mnn-20-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Quán mì ramen mới mở trước ga ăn hóa ra không cay như tưởng tượng đâu.): 駅前の新しいラーメン屋、意外と辛くな[___]よ。",
      "answer": "かった",
      "acceptedAnswers": [
        "かった"
      ],
      "explanation": "Đáp án là「かった」— Là cách nói tự nhiên, thân mật không rào đón khi trò chuyện với bạn bè thân thiết, người nhà, đồng thời là \"dạng gốc\" bắt buộc phải dùng để lắp vào các cấu trúc câu ghép dài hơn ở các bài sau."
    },
    {
      "id": "mnn-20-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Buổi diễn hôm qua âm thanh đỉnh lắm luôn, quá tuyệt vời!):",
      "options": [
        "音響がすごく良くて最高だったよ。",
        "ライブ、",
        "昨日の"
      ],
      "answer": "昨日のライブ、音響がすごく良くて最高だったよ。",
      "explanation": "Câu hoàn chỉnh:「昨日のライブ、音響がすごく良くて最高だったよ。」(きのうのらいぶ、おんきょうがすごくよくてさいこうだったよ。)."
    },
    {
      "id": "mnn-20-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「普通形・だ・じゃない・だった」chủ yếu dùng để làm gì?",
      "options": [
        "Trò chuyện gần gũi, suồng sã với bạn bè và người thân trong gia đình",
        "Khoanh vùng chủ đề bàn luận hay nghiên cứu (〜について・〜に関して)",
        "Tổng kết kết cục đáng tiếc sau chuỗi dài trăn trở hoặc thành quả sau quá trình cân nhắc (〜あげく・〜末に)",
        "Đoán nhanh qua dáng vẻ, biểu hiện nhìn thấy trước mắt (〜そうだ)"
      ],
      "answer": "Trò chuyện gần gũi, suồng sã với bạn bè và người thân trong gia đình",
      "explanation": "Là cách nói tự nhiên, thân mật không rào đón khi trò chuyện với bạn bè thân thiết, người nhà, đồng thời là \"dạng gốc\" bắt buộc phải dùng để lắp vào các cấu trúc câu ghép dài hơn ở các bài sau."
    },
    {
      "id": "mnn-20-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Xin lỗi nha, tháng này tăng ca nhiều quá nên tôi không đi nhậu được rồi.): ごめん、今月は残業が[___]飲み会には行けない。",
      "answer": "多くて",
      "acceptedAnswers": [
        "多くて"
      ],
      "explanation": "Cụm cần điền là「多くて」. Tính từ い không thêm だ: 高い, không phải 高いだ."
    },
    {
      "id": "mnn-20-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Quán mì ramen mới mở trước ga ăn hóa ra không cay như tưởng tượng đâu.):",
      "options": [
        "駅前の",
        "辛くなかったよ。",
        "意外と",
        "新しいラーメン屋、"
      ],
      "answer": "駅前の新しいラーメン屋、意外と辛くなかったよ。",
      "explanation": "Câu hoàn chỉnh:「駅前の新しいラーメン屋、意外と辛くなかったよ。」(えきまえのあたらしいらーめんや、いがいとからくなかったよ。)."
    }
  ],
  "mnn-21": [
    {
      "id": "mnn-21-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Tôi nghĩ nếu tự động hóa bước này thì sai sót sẽ giảm đi đáng kể đấy.): この手順を自動化すれば、ミスはかなり減る(___ )。",
      "options": [
        "ましょう",
        "かった",
        "と思います",
        "が"
      ],
      "answer": "と思います",
      "explanation": "Giúp bạn nêu quan điểm cá nhân một cách mềm mỏng không áp đặt, thuật lại đúng lời người khác vừa nhắn nhủ, và hỏi xác nhận lại xem người đối diện có đồng tình hay nhớ đúng như mình không."
    },
    {
      "id": "mnn-21-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Anh giao hàng nói là đã bỏ kiện hàng vào tủ nhận bưu phẩm rồi.\"?",
      "options": [
        "配達員さんは荷物を宅配ボックスに入れたと言っていました。",
        "宅配ボックスに入れたと配達員さんは荷物を言っていました。",
        "宅配ボックスに入れたと荷物を配達員さんは言っていました。",
        "荷物を配達員さんは入れたと宅配ボックスに言っていました。"
      ],
      "answer": "配達員さんは荷物を宅配ボックスに入れたと言っていました。",
      "explanation": "Trật tự tự nhiên là「配達員さんは荷物を宅配ボックスに入れたと言っていました。」(はいたついんさんはにもつをたくはいぼっくすにいれたといっていました。)."
    },
    {
      "id": "mnn-21-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Lịch trình tôi vừa trình bày lúc nãy nghe ra khá dễ hiểu đúng không?): さっき説明したスケジュール、意外と分かりやすかった[___]？",
      "answer": "でしょう",
      "acceptedAnswers": [
        "でしょう"
      ],
      "explanation": "Đáp án là「でしょう」— Giúp bạn nêu quan điểm cá nhân một cách mềm mỏng không áp đặt, thuật lại đúng lời người khác vừa nhắn nhủ, và hỏi xác nhận lại xem người đối diện có đồng tình hay nhớ đúng như mình không."
    },
    {
      "id": "mnn-21-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Tôi nghĩ nếu tự động hóa bước này thì sai sót sẽ giảm đi đáng kể đấy.):",
      "options": [
        "思います。",
        "かなり減ると",
        "この手順を",
        "ミスは",
        "自動化すれば、"
      ],
      "answer": "この手順を自動化すれば、ミスはかなり減ると思います。",
      "explanation": "Câu hoàn chỉnh:「この手順を自動化すれば、ミスはかなり減ると思います。」(このてじゅんをじどうかすれば、みすはかなりへるとおもいます。)."
    },
    {
      "id": "mnn-21-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「と思う・と言う・でしょう」chủ yếu dùng để làm gì?",
      "options": [
        "Chê việc gì quá mức cho phép hoặc đánh giá độ dễ/khó thao tác (〜すぎる・〜やすい／にくい)",
        "Cảnh báo nguy cơ, rủi ro xấu có khả năng xảy ra nếu không ngăn chặn (〜おそれがある・〜かねない)",
        "Bày tỏ nhận định chủ quan một cách khéo léo hoặc thuật lại lời người khác (〜と思う・〜と言う)",
        "Nêu sự biến thiên tùy điều kiện hoặc dẫn nguồn thông tin tin cậy (〜によって・〜によると)"
      ],
      "answer": "Bày tỏ nhận định chủ quan một cách khéo léo hoặc thuật lại lời người khác (〜と思う・〜と言う)",
      "explanation": "Giúp bạn nêu quan điểm cá nhân một cách mềm mỏng không áp đặt, thuật lại đúng lời người khác vừa nhắn nhủ, và hỏi xác nhận lại xem người đối diện có đồng tình hay nhớ đúng như mình không."
    },
    {
      "id": "mnn-21-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Anh giao hàng nói là đã bỏ kiện hàng vào tủ nhận bưu phẩm rồi.): 配達員さんは荷物を宅配ボックスに入れた[___]。",
      "answer": "と言っていました",
      "acceptedAnswers": [
        "と言っていました"
      ],
      "explanation": "Cụm cần điền là「と言っていました」. Trước と giữ だ của danh từ và tính từ な khi cần: 便利だと思う."
    },
    {
      "id": "mnn-21-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Lịch trình tôi vừa trình bày lúc nãy nghe ra khá dễ hiểu đúng không?):",
      "options": [
        "分かりやすかったでしょう？",
        "意外と",
        "さっき説明したスケジュール、"
      ],
      "answer": "さっき説明したスケジュール、意外と分かりやすかったでしょう？",
      "explanation": "Câu hoàn chỉnh:「さっき説明したスケジュール、意外と分かりやすかったでしょう？」(さっきせつめいしたすけじゅーる、いがいとわかりやすかったでしょう？)."
    }
  ],
  "mnn-22": [
    {
      "id": "mnn-22-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Tôi sẽ chia sẻ ngay phương án đã được chốt trong cuộc họp tuần trước.): 先週の会議で決まっ(___ )方針を今すぐ共有します。",
      "options": [
        "た",
        "二十枚",
        "な",
        "して"
      ],
      "answer": "た",
      "explanation": "Khi muốn mô tả chi tiết một người, một món đồ hay một địa điểm để người nghe nhận ra ngay bạn đang nói tới cái nào — thay vì chỉ nói \"cái áo\" mà nói rõ \"cái áo hôm qua tôi mua ở Shibuya\"."
    },
    {
      "id": "mnn-22-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Cô gái đang mở sổ tay ngồi phía cửa sổ là quản lý mới đấy.\"?",
      "options": [
        "窓側でノートを新しいマネージャーです。広げている女性が",
        "窓側でノートを広げている女性が新しいマネージャーです。",
        "新しいマネージャーです。広げている女性が窓側でノートを",
        "広げている女性が新しいマネージャーです。窓側でノートを"
      ],
      "answer": "窓側でノートを広げている女性が新しいマネージャーです。",
      "explanation": "Trật tự tự nhiên là「窓側でノートを広げている女性が新しいマネージャーです。」(まどがわでのーとをひろげているじょせいがあたらしいまねーじゃーです。)."
    },
    {
      "id": "mnn-22-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Mỗi sáng tôi đều mong chờ được ăn món mơ muối mẹ tự tay làm gửi lên.): 母が送ってくれ[___]手作りの梅干しが毎朝の楽しみです。",
      "answer": "た",
      "acceptedAnswers": [
        "た"
      ],
      "explanation": "Đáp án là「た」— Khi muốn mô tả chi tiết một người, một món đồ hay một địa điểm để người nghe nhận ra ngay bạn đang nói tới cái nào — thay vì chỉ nói \"cái áo\" mà nói rõ \"cái áo hôm qua tôi mua ở Shibuya\"."
    },
    {
      "id": "mnn-22-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Tôi sẽ chia sẻ ngay phương án đã được chốt trong cuộc họp tuần trước.):",
      "options": [
        "今すぐ共有します。",
        "会議で決まった方針を",
        "先週の"
      ],
      "answer": "先週の会議で決まった方針を今すぐ共有します。",
      "explanation": "Câu hoàn chỉnh:「先週の会議で決まった方針を今すぐ共有します。」(せんしゅうのかいぎできまったほうしんをいますぐきょうゆうします。)."
    },
    {
      "id": "mnn-22-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「普通形＋名詞」chủ yếu dùng để làm gì?",
      "options": [
        "Từ chối khéo léo, nhã nhặn vì vượt quá thẩm quyền hoặc không thể đáp ứng (〜かねる)",
        "Đặt trước kịch bản xử lý cho một tình huống giả định cụ thể (〜場合)",
        "Đối chiếu với mốc so sánh hoặc thay thế, bù đắp qua lại giữa hai việc (〜に比べて・〜代わりに)",
        "Gắn cả một cụm mô tả hành động/trạng thái vào trước danh từ để khoanh vùng chính xác đối tượng đang nhắc tới"
      ],
      "answer": "Gắn cả một cụm mô tả hành động/trạng thái vào trước danh từ để khoanh vùng chính xác đối tượng đang nhắc tới",
      "explanation": "Khi muốn mô tả chi tiết một người, một món đồ hay một địa điểm để người nghe nhận ra ngay bạn đang nói tới cái nào — thay vì chỉ nói \"cái áo\" mà nói rõ \"cái áo hôm qua tôi mua ở Shibuya\"."
    },
    {
      "id": "mnn-22-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Cô gái đang mở sổ tay ngồi phía cửa sổ là quản lý mới đấy.): 窓側でノートを[___]女性が新しいマネージャーです。",
      "answer": "広げている",
      "acceptedAnswers": [
        "広げている"
      ],
      "explanation": "Cụm cần điền là「広げている」. Thời của động từ bổ nghĩa mô tả quan hệ thời gian, không nhất thiết giống vị ngữ cuối câu."
    },
    {
      "id": "mnn-22-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Mỗi sáng tôi đều mong chờ được ăn món mơ muối mẹ tự tay làm gửi lên.):",
      "options": [
        "送ってくれた手作りの",
        "毎朝の",
        "梅干しが",
        "楽しみです。",
        "母が"
      ],
      "answer": "母が送ってくれた手作りの梅干しが毎朝の楽しみです。",
      "explanation": "Câu hoàn chỉnh:「母が送ってくれた手作りの梅干しが毎朝の楽しみです。」(ははがおくってくれたてづくりのうめぼしがまいあさのたのしみです。)."
    }
  ],
  "mnn-23": [
    {
      "id": "mnn-23-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Mỗi khi đi công tác nước ngoài, lúc nào tôi cũng bỏ thuốc dự phòng vào túi nhỏ.): 海外へ出張する(___ )は、必ず常備薬をポーチに入れます。",
      "options": [
        "より",
        "なります",
        "ましょうか",
        "とき"
      ],
      "answer": "とき",
      "explanation": "Dùng để kể lại một thói quen diễn ra trong hoàn cảnh cụ thể (\"mỗi khi mệt thì...\"), hoặc giải thích nguyên lý máy móc, chỉ đường theo kiểu hễ làm bước A thì kết quả B chắc chắn bật ra."
    },
    {
      "id": "mnn-23-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Rẽ trái ngay ngã tư này là bạn sẽ thấy bưu điện hiện ra ngay trước mặt.\"?",
      "options": [
        "この交差点を正面に左へ曲がると、見えてきます。郵便局が",
        "左へ曲がると、正面に見えてきます。この交差点を郵便局が",
        "この交差点を左へ曲がると、正面に郵便局が見えてきます。",
        "左へ曲がると、この交差点を見えてきます。正面に郵便局が"
      ],
      "answer": "この交差点を左へ曲がると、正面に郵便局が見えてきます。",
      "explanation": "Trật tự tự nhiên là「この交差点を左へ曲がると、正面に郵便局が見えてきます。」(このこうさてんをひだりへまがると、しょうめんにゆうびんきょくがみえてきます。)."
    },
    {
      "id": "mnn-23-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Hồi con còn nhỏ xíu, tôi hay ra công viên này chơi ném bắt bóng với bé.): 子どもがまだ小さかった[___]、よくこの公園でキャッチボールをしました。",
      "answer": "とき",
      "acceptedAnswers": [
        "とき"
      ],
      "explanation": "Đáp án là「とき」— Dùng để kể lại một thói quen diễn ra trong hoàn cảnh cụ thể (\"mỗi khi mệt thì...\"), hoặc giải thích nguyên lý máy móc, chỉ đường theo kiểu hễ làm bước A thì kết quả B chắc chắn bật ra."
    },
    {
      "id": "mnn-23-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Mỗi khi đi công tác nước ngoài, lúc nào tôi cũng bỏ thuốc dự phòng vào túi nhỏ.):",
      "options": [
        "入れます。",
        "ポーチに",
        "出張するときは、",
        "海外へ",
        "必ず常備薬を"
      ],
      "answer": "海外へ出張するときは、必ず常備薬をポーチに入れます。",
      "explanation": "Câu hoàn chỉnh:「海外へ出張するときは、必ず常備薬をポーチに入れます。」(かいがいへしゅっちょうするときは、かならずじょうびやくをぽーちにいれます。)."
    },
    {
      "id": "mnn-23-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「とき・と」chủ yếu dùng để làm gì?",
      "options": [
        "Khuyên kinh nghiệm thiết thực hoặc nhắc chuẩn mực đạo lý đáng phải làm (〜ことだ・〜べきだ)",
        "Diễn tả cảm giác thể chất hay tâm trạng dâng trào đến mức không chịu nổi (〜てたまらない・〜てしょうがない)",
        "Báo đúng khoảnh khắc hành động sắp diễn ra, đang dở tay hoặc vừa dứt (〜ところ)",
        "Xác định hoàn cảnh, thời điểm xảy ra sự việc (〜とき)"
      ],
      "answer": "Xác định hoàn cảnh, thời điểm xảy ra sự việc (〜とき)",
      "explanation": "Dùng để kể lại một thói quen diễn ra trong hoàn cảnh cụ thể (\"mỗi khi mệt thì...\"), hoặc giải thích nguyên lý máy móc, chỉ đường theo kiểu hễ làm bước A thì kết quả B chắc chắn bật ra."
    },
    {
      "id": "mnn-23-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Rẽ trái ngay ngã tư này là bạn sẽ thấy bưu điện hiện ra ngay trước mặt.): この交差点を左へ曲がる[___]、正面に郵便局が見えてきます。",
      "answer": "と",
      "acceptedAnswers": [
        "と"
      ],
      "explanation": "Cụm cần điền là「と」. Sau と mang nghĩa điều kiện tự nhiên thường không dùng lời mời, ý chí hoặc mệnh lệnh."
    },
    {
      "id": "mnn-23-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Hồi con còn nhỏ xíu, tôi hay ra công viên này chơi ném bắt bóng với bé.):",
      "options": [
        "よくこの",
        "しました。",
        "子どもが",
        "公園でキャッチボールを",
        "まだ小さかったとき、"
      ],
      "answer": "子どもがまだ小さかったとき、よくこの公園でキャッチボールをしました。",
      "explanation": "Câu hoàn chỉnh:「子どもがまだ小さかったとき、よくこの公園でキャッチボールをしました。」(こどもがまだちいさかったとき、よくこのこうえんできゃっちぼーるをしました。)."
    }
  ],
  "mnn-24": [
    {
      "id": "mnn-24-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Tôi đã chỉ đường ra ga gần nhất cho vị khách du lịch bị lạc.): 道に迷っていた観光客に、最寄り駅までの行き方を教え(___ )。",
      "options": [
        "前に",
        "と言っていました",
        "てあげました",
        "てから"
      ],
      "answer": "てあげました",
      "explanation": "Không chỉ là cho nhận đồ vật, nhóm mẫu này giúp bạn kể rõ ai đã ra tay làm giúp ai việc gì — nói lời cảm ơn khi người khác giúp mình, hoặc kể lại việc mình giúp hay nhờ vả ai đó với đầy đủ sắc thái biết ơn."
    },
    {
      "id": "mnn-24-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Đúng ngày chuyển nhà, đồng nghiệp ở công ty đã xắn tay khuân đồ giúp tôi.\"?",
      "options": [
        "当日は、職場の同僚が家具を運ぶのを手伝ってくれました。引っ越しの",
        "手伝ってくれました。家具を運ぶのを職場の同僚が当日は、引っ越しの",
        "手伝ってくれました。職場の同僚が当日は、家具を運ぶのを引っ越しの",
        "引っ越しの当日は、職場の同僚が家具を運ぶのを手伝ってくれました。"
      ],
      "answer": "引っ越しの当日は、職場の同僚が家具を運ぶのを手伝ってくれました。",
      "explanation": "Trật tự tự nhiên là「引っ越しの当日は、職場の同僚が家具を運ぶのを手伝ってくれました。」(ひっこしのとうじつは、しょくばのどうりょうがかぐをはこぶのをてつだってくれました。)."
    },
    {
      "id": "mnn-24-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Tôi nhờ tiệm điện gần nhà sửa chiếc quạt hỏng với giá rất rẻ.): 壊れた扇風機を近所の電気屋さんに安く直し[___]。",
      "answer": "てもらいました",
      "acceptedAnswers": [
        "てもらいました"
      ],
      "explanation": "Đáp án là「てもらいました」— Không chỉ là cho nhận đồ vật, nhóm mẫu này giúp bạn kể rõ ai đã ra tay làm giúp ai việc gì — nói lời cảm ơn khi người khác giúp mình, hoặc kể lại việc mình giúp hay nhờ vả ai đó với đầy đủ sắc thái biết ơn."
    },
    {
      "id": "mnn-24-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Tôi đã chỉ đường ra ga gần nhất cho vị khách du lịch bị lạc.):",
      "options": [
        "最寄り駅まで",
        "迷っていた観光客に、",
        "教えてあげました。",
        "の行き方を",
        "道に"
      ],
      "answer": "道に迷っていた観光客に、最寄り駅までの行き方を教えてあげました。",
      "explanation": "Câu hoàn chỉnh:「道に迷っていた観光客に、最寄り駅までの行き方を教えてあげました。」(みちにまよっていたかんこうきゃくに、もよりえきまでのいきかたをおしえてあげました。)."
    },
    {
      "id": "mnn-24-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「くれる・てあげる・てもらう・てくれる」chủ yếu dùng để làm gì?",
      "options": [
        "Nhận xét xu hướng dễ mắc lỗi hoặc dấu hiệu chớm xuất hiện (〜がち・〜気味)",
        "Khẳng định suy luận chắc chắn gần như tuyệt đối (〜に違いない・〜に決まっている)",
        "Kể việc mình tự nguyện làm giúp ai đó (〜てあげる)",
        "Thuật lại tin tức nghe ngóng từ nguồn khác một cách khách quan (〜そうだ)"
      ],
      "answer": "Kể việc mình tự nguyện làm giúp ai đó (〜てあげる)",
      "explanation": "Không chỉ là cho nhận đồ vật, nhóm mẫu này giúp bạn kể rõ ai đã ra tay làm giúp ai việc gì — nói lời cảm ơn khi người khác giúp mình, hoặc kể lại việc mình giúp hay nhờ vả ai đó với đầy đủ sắc thái biết ơn."
    },
    {
      "id": "mnn-24-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Đúng ngày chuyển nhà, đồng nghiệp ở công ty đã xắn tay khuân đồ giúp tôi.): 引っ越しの当日は、職場の同僚が家具を運ぶのを手伝っ[___]。",
      "answer": "てくれました",
      "acceptedAnswers": [
        "てくれました"
      ],
      "explanation": "Cụm cần điền là「てくれました」. Cần xác định người làm và người hưởng lợi; tránh てあげる trực tiếp với cấp trên vì có thể tỏ vẻ ban ơn."
    },
    {
      "id": "mnn-24-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Tôi nhờ tiệm điện gần nhà sửa chiếc quạt hỏng với giá rất rẻ.):",
      "options": [
        "安く直しても",
        "壊れた扇風機を",
        "近所の",
        "らいました。",
        "電気屋さんに"
      ],
      "answer": "壊れた扇風機を近所の電気屋さんに安く直してもらいました。",
      "explanation": "Câu hoàn chỉnh:「壊れた扇風機を近所の電気屋さんに安く直してもらいました。」(こわれたせんぷうきをきんじょのでんきやさんにやすくなおしてもらいました。)."
    }
  ],
  "mnn-25": [
    {
      "id": "mnn-25-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Nếu mà trúng số độc đắc, việc đầu tiên tôi muốn làm là xây lại căn nhà cũ ở quê.): もし宝くじが当たっ(___ )、まず古い実家を建て直したいです。",
      "options": [
        "は",
        "たら",
        "だった",
        "とき"
      ],
      "answer": "たら",
      "explanation": "Giúp bạn đặt giả thuyết cho tương lai (\"nếu xong việc sớm thì...\"), hẹn mốc thời gian thực hiện sau khi xong bước trước, và khẳng định quyết tâm không thay đổi kế hoạch dù gặp điều kiện bất lợi."
    },
    {
      "id": "mnn-25-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Khi nào tới ga thì trước lúc ra khỏi cửa soát vé nhớ nhắn cho tôi một tin nhé.\"?",
      "options": [
        "一度メッセージを駅に着いたら、改札を送ってください。出る前に",
        "改札を送ってください。一度メッセージを駅に着いたら、出る前に",
        "駅に着いたら、一度メッセージを送ってください。改札を出る前に",
        "駅に着いたら、改札を出る前に一度メッセージを送ってください。"
      ],
      "answer": "駅に着いたら、改札を出る前に一度メッセージを送ってください。",
      "explanation": "Trật tự tự nhiên là「駅に着いたら、改札を出る前に一度メッセージを送ってください。」(えきについたら、かいさつをでるまえにいちどめっせーじをおくってください。)."
    },
    {
      "id": "mnn-25-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Dù có nghe giải thích lại bao nhiêu lần đi nữa, riêng cơ chế công thức này tôi vẫn chịu thua.): 何度説明を聞き直し[___]、この数式の仕組みだけは理解できません。",
      "answer": "ても",
      "acceptedAnswers": [
        "ても"
      ],
      "explanation": "Đáp án là「ても」— Giúp bạn đặt giả thuyết cho tương lai (\"nếu xong việc sớm thì...\"), hẹn mốc thời gian thực hiện sau khi xong bước trước, và khẳng định quyết tâm không thay đổi kế hoạch dù gặp điều kiện bất lợi."
    },
    {
      "id": "mnn-25-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Nếu mà trúng số độc đắc, việc đầu tiên tôi muốn làm là xây lại căn nhà cũ ở quê.):",
      "options": [
        "し宝くじが",
        "も",
        "建て直したいです。",
        "当たったら、",
        "まず古い実家を"
      ],
      "answer": "もし宝くじが当たったら、まず古い実家を建て直したいです。",
      "explanation": "Câu hoàn chỉnh:「もし宝くじが当たったら、まず古い実家を建て直したいです。」(もしたからくじがあたったら、まずふるいじっかをたてなおしたいです。)."
    },
    {
      "id": "mnn-25-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「たら・ても」chủ yếu dùng để làm gì?",
      "options": [
        "Yêu cầu, giao nhiệm vụ hoặc cho phép người khác thực hiện hành động (Thể sai khiến)",
        "Đặt giả định \"nếu...\" hoặc hẹn sẽ làm việc tiếp theo ngay sau khi xong việc trước (〜たら)",
        "Gạt đi vì hoàn cảnh không cho phép hoặc nhấn mạnh sự chênh lệch trái hẳn mức tưởng tượng (〜どころではない・〜どころか)",
        "Định nghĩa khái niệm hay chốt lại ý nghĩa thực sự của sự việc (〜というのは・〜ということだ)"
      ],
      "answer": "Đặt giả định \"nếu...\" hoặc hẹn sẽ làm việc tiếp theo ngay sau khi xong việc trước (〜たら)",
      "explanation": "Giúp bạn đặt giả thuyết cho tương lai (\"nếu xong việc sớm thì...\"), hẹn mốc thời gian thực hiện sau khi xong bước trước, và khẳng định quyết tâm không thay đổi kế hoạch dù gặp điều kiện bất lợi."
    },
    {
      "id": "mnn-25-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Khi nào tới ga thì trước lúc ra khỏi cửa soát vé nhớ nhắn cho tôi một tin nhé.): 駅に着い[___]、改札を出る前に一度メッセージを送ってください。",
      "answer": "たら",
      "acceptedAnswers": [
        "たら"
      ],
      "explanation": "Cụm cần điền là「たら」. N／Aな dùng だったら và でも; không ghép danh từ trực tiếp với たら."
    },
    {
      "id": "mnn-25-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Dù có nghe giải thích lại bao nhiêu lần đi nữa, riêng cơ chế công thức này tôi vẫn chịu thua.):",
      "options": [
        "何度説明を",
        "理解できません。",
        "この数式の",
        "聞き直しても、",
        "仕組みだけは"
      ],
      "answer": "何度説明を聞き直しても、この数式の仕組みだけは理解できません。",
      "explanation": "Câu hoàn chỉnh:「何度説明を聞き直しても、この数式の仕組みだけは理解できません。」(なんどせつめいをききなおしても、このすうしきのしくみだけはりかいできません。)."
    }
  ],
  "mnn-26": [
    {
      "id": "mnn-26-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Tự dưng họng tôi đau quá. Anh có biết phòng khám nào gần đây không?): 急に喉が痛くなった(___ )。どこか近くの病院をご存じですか。",
      "options": [
        "ています",
        "てみます",
        "ていただけませんか",
        "んです"
      ],
      "answer": "んです",
      "explanation": "Đây là bộ mẫu giúp câu chuyện bớt khô cứng: bạn dùng んです để giải thích hoàn cảnh phía sau hành động của mình hoặc dò hỏi lý do khi thấy điều gì lạ, còn ていただけませんか và たらいい dùng để nhờ vả khéo léo hay xin lời khuyên xử lý tình huống."
    },
    {
      "id": "mnn-26-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Xin lỗi, anh có thể chỉ giúp tôi cách điền tờ đơn đăng ký này được không ạ?\"?",
      "options": [
        "すみません、書き方を申請書のこの教えていただけませんか。",
        "申請書のこのすみません、書き方を教えていただけませんか。",
        "すみません、この申請書の書き方を教えていただけませんか。",
        "書き方をすみません、この申請書の教えていただけませんか。"
      ],
      "answer": "すみません、この申請書の書き方を教えていただけませんか。",
      "explanation": "Trật tự tự nhiên là「すみません、この申請書の書き方を教えていただけませんか。」(すみません、このしんせいしょのかきかたをおしえていただけませんか。)."
    },
    {
      "id": "mnn-26-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Vali của tôi bị hỏng mất rồi, giờ nên liên hệ chỗ nào để xử lý ạ?): スーツケースが壊れてしまったんですが、どこへ相談し[___]ですか。",
      "answer": "たらいい",
      "acceptedAnswers": [
        "たらいい"
      ],
      "explanation": "Đáp án là「たらいい」— Đây là bộ mẫu giúp câu chuyện bớt khô cứng: bạn dùng んです để giải thích hoàn cảnh phía sau hành động của mình hoặc dò hỏi lý do khi thấy điều gì lạ, còn ていただけませんか và たらいい dùng để nhờ vả khéo léo hay xin lời khuyên xử lý tình huống."
    },
    {
      "id": "mnn-26-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Tự dưng họng tôi đau quá. Anh có biết phòng khám nào gần đây không?):",
      "options": [
        "急に喉が",
        "どこか近くの",
        "病院を",
        "ご存じですか。",
        "痛くなったんです。"
      ],
      "answer": "急に喉が痛くなったんです。どこか近くの病院をご存じですか。",
      "explanation": "Câu hoàn chỉnh:「急に喉が痛くなったんです。どこか近くの病院をご存じですか。」(きゅうにのどがいたくなったんです。どこかちかくのびょういんをごぞんじですか。)."
    },
    {
      "id": "mnn-26-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「んです・ていただけませんか・たらいい」chủ yếu dùng để làm gì?",
      "options": [
        "Giải thích lý do, hoàn cảnh đằng sau câu nói hoặc hỏi thăm khi thấy biểu hiện khác lạ (〜んです)",
        "Nối ý kiên trì bất chấp khó khăn hoặc bổ sung thêm ưu/nhược điểm cùng chiều (それでも・その上)",
        "Nói về hành động của cấp trên, khách hàng hay người bề trên bằng động từ đặc biệt (いらっしゃいます・召し上がります)",
        "Tạm gác một yếu tố sang bên để tập trung bàn trọng tâm chính hoặc tách ngoại lệ (〜はともかく・〜は別として)"
      ],
      "answer": "Giải thích lý do, hoàn cảnh đằng sau câu nói hoặc hỏi thăm khi thấy biểu hiện khác lạ (〜んです)",
      "explanation": "Đây là bộ mẫu giúp câu chuyện bớt khô cứng: bạn dùng んです để giải thích hoàn cảnh phía sau hành động của mình hoặc dò hỏi lý do khi thấy điều gì lạ, còn ていただけませんか và たらいい dùng để nhờ vả khéo léo hay xin lời khuyên xử lý tình huống."
    },
    {
      "id": "mnn-26-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Xin lỗi, anh có thể chỉ giúp tôi cách điền tờ đơn đăng ký này được không ạ?): すみません、この申請書の書き方を教え[___]。",
      "answer": "ていただけませんか",
      "acceptedAnswers": [
        "ていただけませんか"
      ],
      "explanation": "Cụm cần điền là「ていただけませんか」. Không dùng んです như phần đuôi bắt buộc của mọi câu; mẫu này hàm ý có bối cảnh."
    },
    {
      "id": "mnn-26-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Vali của tôi bị hỏng mất rồi, giờ nên liên hệ chỗ nào để xử lý ạ?):",
      "options": [
        "相談したらいいですか。",
        "壊れてしまったんですが、",
        "どこへ",
        "スーツケースが"
      ],
      "answer": "スーツケースが壊れてしまったんですが、どこへ相談したらいいですか。",
      "explanation": "Câu hoàn chỉnh:「スーツケースが壊れてしまったんですが、どこへ相談したらいいですか。」(すーつけーすがこわれてしまったんですが、どこへそうだんしたらいいですか。)."
    }
  ],
  "mnn-27": [
    {
      "id": "mnn-27-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Luyện suốt nửa năm nên cuối cùng tôi cũng đánh được piano mà không cần nhìn bản nhạc.): 半年練習したので、ようやく楽譜を見ずにピアノが(___ )ようになりました。",
      "options": [
        "しか",
        "おいてください",
        "な",
        "弾ける"
      ],
      "answer": "弾ける",
      "explanation": "Dùng khi khoe hoặc báo xem mình có khả năng làm được việc gì, miêu tả âm thanh hay khung cảnh tự nhiên lọt vào mắt/tai mình dù không cố ý tìm, và nhấn mạnh sự ít ỏi theo kiểu \"chỉ có chừng này thôi, chẳng hơn được\"."
    },
    {
      "id": "mnn-27-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Mỗi lần gió thổi qua lại nghe thấy tiếng suối róc rách vọng về từ cuối vườn.\"?",
      "options": [
        "風が吹くたびに、庭の奥から小川のせせらぎが聞こえてきます。",
        "庭の奥から聞こえてきます。風が小川のせせらぎが吹くたびに、",
        "聞こえてきます。小川のせせらぎが庭の奥から風が吹くたびに、",
        "小川のせせらぎが風が聞こえてきます。庭の奥から吹くたびに、"
      ],
      "answer": "風が吹くたびに、庭の奥から小川のせせらぎが聞こえてきます。",
      "explanation": "Trật tự tự nhiên là「風が吹くたびに、庭の奥から小川のせせらぎが聞こえてきます。」(かぜがふくたびに、にわのおくからおがわのせせらぎがきこえてきます。)."
    },
    {
      "id": "mnn-27-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Trong ví chỉ còn vỏn vẹn hai trăm yên tiền lẻ nên tôi không đủ tiền đi tàu điện.): 財布に小銭が二百円[___]残っていないので、電車に乗れません。",
      "answer": "しか",
      "acceptedAnswers": [
        "しか"
      ],
      "explanation": "Đáp án là「しか」— Dùng khi khoe hoặc báo xem mình có khả năng làm được việc gì, miêu tả âm thanh hay khung cảnh tự nhiên lọt vào mắt/tai mình dù không cố ý tìm, và nhấn mạnh sự ít ỏi theo kiểu \"chỉ có chừng này thôi, chẳng hơn được\"."
    },
    {
      "id": "mnn-27-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Luyện suốt nửa năm nên cuối cùng tôi cũng đánh được piano mà không cần nhìn bản nhạc.):",
      "options": [
        "ようやく楽譜を",
        "見ずにピアノが",
        "弾けるように",
        "半年練習したので、",
        "なりました。"
      ],
      "answer": "半年練習したので、ようやく楽譜を見ずにピアノが弾けるようになりました。",
      "explanation": "Câu hoàn chỉnh:「半年練習したので、ようやく楽譜を見ずにピアノが弾けるようになりました。」(はんとしれんしゅうしたので、ようやくがくふをみずにぴあのがひけるようになりました。)."
    },
    {
      "id": "mnn-27-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「可能形・見える・聞こえる・しか」chủ yếu dùng để làm gì?",
      "options": [
        "Chủ động đề nghị phục vụ hay làm giúp khách hàng một cách khiêm tốn (お／ご〜する・いたす)",
        "Kể chuyện bị ép buộc làm trái ý muốn hoặc tự nhiên dâng trào cảm xúc (〜させられる)",
        "Liệt kê dồn dập những việc ngổn ngang hoặc gộp hai khía cạnh song hành (〜やら〜やら・〜も〜ば〜も)",
        "Nêu năng lực thực hiện việc gì hoặc sự vật tự hiện ra trước mắt, vang vào tai (thể khả năng・見える・聞こえる)"
      ],
      "answer": "Nêu năng lực thực hiện việc gì hoặc sự vật tự hiện ra trước mắt, vang vào tai (thể khả năng・見える・聞こえる)",
      "explanation": "Dùng khi khoe hoặc báo xem mình có khả năng làm được việc gì, miêu tả âm thanh hay khung cảnh tự nhiên lọt vào mắt/tai mình dù không cố ý tìm, và nhấn mạnh sự ít ỏi theo kiểu \"chỉ có chừng này thôi, chẳng hơn được\"."
    },
    {
      "id": "mnn-27-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Mỗi lần gió thổi qua lại nghe thấy tiếng suối róc rách vọng về từ cuối vườn.): 風が吹くたびに、庭の奥から小川のせせらぎが[___]きます。",
      "answer": "聞こえて",
      "acceptedAnswers": [
        "聞こえて"
      ],
      "explanation": "Cụm cần điền là「聞こえて」. 見られる là có thể xem, khác 見える là tự lọt vào tầm mắt. 来る→こられる."
    },
    {
      "id": "mnn-27-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Trong ví chỉ còn vỏn vẹn hai trăm yên tiền lẻ nên tôi không đủ tiền đi tàu điện.):",
      "options": [
        "乗れません。",
        "二百円しか残っていないので、",
        "小銭が",
        "電車に",
        "財布に"
      ],
      "answer": "財布に小銭が二百円しか残っていないので、電車に乗れません。",
      "explanation": "Câu hoàn chỉnh:「財布に小銭が二百円しか残っていないので、電車に乗れません。」(さいふにこぜにがにひゃくえんしかのこっていないので、でんしゃにのれません。)."
    }
  ],
  "mnn-28": [
    {
      "id": "mnn-28-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Thói quen mỗi sáng của tôi là vừa nhâm nhi cà phê ngoài ban công vừa lướt tin tức.): ベランダでコーヒーを飲み(___ )、朝のニュースをチェックするのが日課です。",
      "options": [
        "ながら",
        "あとで",
        "に",
        "ほうがいい"
      ],
      "answer": "ながら",
      "explanation": "Giúp bạn kể việc mình tranh thủ làm hai chuyện cùng một lúc, liệt kê nhiều ưu nhược điểm hoặc nhiều lý do dồn vào để bảo vệ quan điểm, và chia sẻ thói quen sinh hoạt đều đặn hàng ngày."
    },
    {
      "id": "mnn-28-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Quyển sổ này giấy vừa đẹp, dòng kẻ lại rõ ràng, quá hợp để dùng làm việc.\"?",
      "options": [
        "罫線も見やすいし、紙質もいいし、このノートはぴったりです。仕事に",
        "このノートは罫線も見やすいし、ぴったりです。紙質もいいし、仕事に",
        "紙質もいいし、ぴったりです。罫線も見やすいし、このノートは仕事に",
        "このノートは紙質もいいし、罫線も見やすいし、仕事にぴったりです。"
      ],
      "answer": "このノートは紙質もいいし、罫線も見やすいし、仕事にぴったりです。",
      "explanation": "Trật tự tự nhiên là「このノートは紙質もいいし、罫線も見やすいし、仕事にぴったりです。」(こののーとはかみしつもいいし、けいせんもみやすいし、しごとにぴったりです。)."
    },
    {
      "id": "mnn-28-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Sau khi nghỉ hưu, bố tôi vẫn dậy lúc sáu giờ sáng đi tập thể dục cùng khu phố.): 父は定年後も毎朝六時に起きて、近所のラジオ体操に通っ[___]。",
      "answer": "ています",
      "acceptedAnswers": [
        "ています"
      ],
      "explanation": "Đáp án là「ています」— Giúp bạn kể việc mình tranh thủ làm hai chuyện cùng một lúc, liệt kê nhiều ưu nhược điểm hoặc nhiều lý do dồn vào để bảo vệ quan điểm, và chia sẻ thói quen sinh hoạt đều đặn hàng ngày."
    },
    {
      "id": "mnn-28-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Thói quen mỗi sáng của tôi là vừa nhâm nhi cà phê ngoài ban công vừa lướt tin tức.):",
      "options": [
        "ベランダでコーヒーを",
        "飲みながら、朝の",
        "日課です。",
        "チェックするのが",
        "ニュースを"
      ],
      "answer": "ベランダでコーヒーを飲みながら、朝のニュースをチェックするのが日課です。",
      "explanation": "Câu hoàn chỉnh:「ベランダでコーヒーを飲みながら、朝のニュースをチェックするのが日課です。」(べらんだでこーひーをのみながら、あさのにゅーすをちぇっくするのがにっかです。)."
    },
    {
      "id": "mnn-28-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ながら・し・ています」chủ yếu dùng để làm gì?",
      "options": [
        "Diễn tả việc làm song song hai hành động cùng lúc (〜ながら)",
        "Dẫn dắt kết luận logic hoặc diễn giải lại khái niệm cho rõ nghĩa (したがって・すなわち)",
        "Chốt rõ khoảng kéo dài liên tục hoặc hạn chót phải xong trước mốc giờ (〜まで・〜までに)",
        "Chốt quyết định cá nhân hoặc thông báo quy định do tổ chức, hoàn cảnh sắp xếp (〜ことにする・〜ことになる)"
      ],
      "answer": "Diễn tả việc làm song song hai hành động cùng lúc (〜ながら)",
      "explanation": "Giúp bạn kể việc mình tranh thủ làm hai chuyện cùng một lúc, liệt kê nhiều ưu nhược điểm hoặc nhiều lý do dồn vào để bảo vệ quan điểm, và chia sẻ thói quen sinh hoạt đều đặn hàng ngày."
    },
    {
      "id": "mnn-28-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Quyển sổ này giấy vừa đẹp, dòng kẻ lại rõ ràng, quá hợp để dùng làm việc.): このノートは紙質もいい[___]、罫線も見やすいし、仕事にぴったりです。",
      "answer": "し",
      "acceptedAnswers": [
        "し"
      ],
      "explanation": "Cụm cần điền là「し」. Không dùng ながら cho hai hành động do hai người khác nhau thực hiện."
    },
    {
      "id": "mnn-28-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Sau khi nghỉ hưu, bố tôi vẫn dậy lúc sáu giờ sáng đi tập thể dục cùng khu phố.):",
      "options": [
        "通っています。",
        "父は定年後も",
        "ラジオ体操に",
        "起きて、近所の",
        "毎朝六時に"
      ],
      "answer": "父は定年後も毎朝六時に起きて、近所のラジオ体操に通っています。",
      "explanation": "Câu hoàn chỉnh:「父は定年後も毎朝六時に起きて、近所のラジオ体操に通っています。」(ちちはていねんごもまいあさろくじにおきて、きんじょのらじおたいそうにかよっています。)."
    }
  ],
  "mnn-29": [
    {
      "id": "mnn-29-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chắc do bão sắp vào nên đèn đường tắt ngấm từ nãy tới giờ.): 台風が近づいているせいか、さっきから街灯が消え(___ )。",
      "options": [
        "ばいい",
        "ています",
        "くださいました",
        "のを"
      ],
      "answer": "ています",
      "explanation": "Dùng khi mô tả tình trạng sự vật đang bày ra trước mắt (đèn đang bật, đường đang tắc) mà không cần nói ai làm, và dùng để than thở vì lỡ tay làm hỏng việc gì hoặc báo tin mình đã xử lý xong xuôi mọi thứ."
    },
    {
      "id": "mnn-29-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tôi lỡ tay làm rơi chiếc cốc yêu thích xuống sàn vỡ mất rồi.\"?",
      "options": [
        "して割ってしまいました。マグカップを床に落と入りのうっかりお気に",
        "入りの床に落とマグカップをして割ってしまいました。うっかりお気に",
        "うっかりお気に入りのマグカップを床に落として割ってしまいました。",
        "入りの床に落として割ってしまいました。マグカップをうっかりお気に"
      ],
      "answer": "うっかりお気に入りのマグカップを床に落として割ってしまいました。",
      "explanation": "Trật tự tự nhiên là「うっかりお気に入りのマグカップを床に落として割ってしまいました。」(うっかりおきにいりのまぐかっぷをゆかにおとしてわってしまいました。)."
    },
    {
      "id": "mnn-29-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đống chứng từ thanh toán chất như núi tôi đã giải quyết sạch sẽ ngay trong buổi sáng rồi.): 山積みだった経費精算の書類を、午前中に全部片付け[___]。",
      "answer": "てしまいました",
      "acceptedAnswers": [
        "てしまいました"
      ],
      "explanation": "Đáp án là「てしまいました」— Dùng khi mô tả tình trạng sự vật đang bày ra trước mắt (đèn đang bật, đường đang tắc) mà không cần nói ai làm, và dùng để than thở vì lỡ tay làm hỏng việc gì hoặc báo tin mình đã xử lý xong xuôi mọi thứ."
    },
    {
      "id": "mnn-29-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chắc do bão sắp vào nên đèn đường tắt ngấm từ nãy tới giờ.):",
      "options": [
        "街灯が",
        "消えています。",
        "近づいているせいか、",
        "さっきから",
        "台風が"
      ],
      "answer": "台風が近づいているせいか、さっきから街灯が消えています。",
      "explanation": "Câu hoàn chỉnh:「台風が近づいているせいか、さっきから街灯が消えています。」(たいふうがちかづいているせいか、さっきからがいとうがきえています。)."
    },
    {
      "id": "mnn-29-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「自動詞・ています・てしまう」chủ yếu dùng để làm gì?",
      "options": [
        "Thể hiện quyết tâm thầm kín không bao giờ làm lại hoặc cân nhắc phân vân (〜まい・〜ようか〜まいか)",
        "Mô tả trạng thái tự nhiên hay tình trạng hiện tại của sự vật (Tự động từ + ている)",
        "Diễn tả sự biến đổi tích lũy từ quá khứ tới hiện tại hoặc kéo tiếp về tương lai (〜てくる・〜ていく)",
        "Thừa nhận nỗ lực hoặc thực tế ban đầu nhưng kết quả không được như kỳ vọng (〜ものの・〜ながらも)"
      ],
      "answer": "Mô tả trạng thái tự nhiên hay tình trạng hiện tại của sự vật (Tự động từ + ている)",
      "explanation": "Dùng khi mô tả tình trạng sự vật đang bày ra trước mắt (đèn đang bật, đường đang tắc) mà không cần nói ai làm, và dùng để than thở vì lỡ tay làm hỏng việc gì hoặc báo tin mình đã xử lý xong xuôi mọi thứ."
    },
    {
      "id": "mnn-29-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tôi lỡ tay làm rơi chiếc cốc yêu thích xuống sàn vỡ mất rồi.): うっかりお気に入りのマグカップを床に落として割っ[___]。",
      "answer": "てしまいました",
      "acceptedAnswers": [
        "てしまいました"
      ],
      "explanation": "Cụm cần điền là「てしまいました」. 開く và 開ける khác nhau về vai của chủ thể; てしまう không phải lúc nào cũng mang nghĩa hối tiếc."
    },
    {
      "id": "mnn-29-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đống chứng từ thanh toán chất như núi tôi đã giải quyết sạch sẽ ngay trong buổi sáng rồi.):",
      "options": [
        "書類を、",
        "全部片付けてしまいました。",
        "午前中に",
        "山積みだった経費精算の"
      ],
      "answer": "山積みだった経費精算の書類を、午前中に全部片付けてしまいました。",
      "explanation": "Câu hoàn chỉnh:「山積みだった経費精算の書類を、午前中に全部片付けてしまいました。」(やまづみだったけいひせいさんのしょるいを、ごぜんちゅうにぜんぶかたづけてしまいました。)."
    }
  ],
  "mnn-30": [
    {
      "id": "mnn-30-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Dép đi trong nhà cho khách đã được xếp gọn gàng bên phải cửa ra vào rồi.): 来客用のスリッパが玄関の右側にきちんと並べ(___ )。",
      "options": [
        "そうです",
        "かどうか",
        "てあります",
        "ばかり"
      ],
      "answer": "てあります",
      "explanation": "Giúp bạn nhận xét những thứ đã được ai đó chuẩn bị sẵn sàng đâu vào đấy (bàn ghế đã kê, cơm đã nấu), nói rõ việc mình tranh thủ làm trước để đón đầu sự kiện sắp tới, hoặc nhắc việc gì đó cứ giữ nguyên hiện trạng."
    },
    {
      "id": "mnn-30-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Để lúc thuyết trình khỏi run, tối hôm trước tôi đọc nhẩm bài diễn văn thành tiếng nhiều lần cho quen.\"?",
      "options": [
        "発表で緊張しないように、前日の夜に出して読んでおきます。何度も声に原稿を",
        "発表で緊張しないように、前日の夜に原稿を何度も声に出して読んでおきます。",
        "発表で緊張しないように、出して読んでおきます。何度も声に前日の夜に原稿を",
        "前日の夜に何度も声に発表で緊張しないように、出して読んでおきます。原稿を"
      ],
      "answer": "発表で緊張しないように、前日の夜に原稿を何度も声に出して読んでおきます。",
      "explanation": "Trật tự tự nhiên là「発表で緊張しないように、前日の夜に原稿を何度も声に出して読んでおきます。」(はっぴょうできんちょうしないように、ぜんじつのよるにげんこうをなんどもこえにだしてよんでおきます。)."
    },
    {
      "id": "mnn-30-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Cuộc họp sau vẫn cần dùng tới nên anh cứ giữ nguyên sơ đồ trên bảng trắng đừng xóa nhé.): 次の会議でも使うので、ホワイトボードの図は消さずにそのままにして[___]。",
      "answer": "おいてください",
      "acceptedAnswers": [
        "おいてください"
      ],
      "explanation": "Đáp án là「おいてください」— Giúp bạn nhận xét những thứ đã được ai đó chuẩn bị sẵn sàng đâu vào đấy (bàn ghế đã kê, cơm đã nấu), nói rõ việc mình tranh thủ làm trước để đón đầu sự kiện sắp tới, hoặc nhắc việc gì đó cứ giữ nguyên hiện trạng."
    },
    {
      "id": "mnn-30-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Dép đi trong nhà cho khách đã được xếp gọn gàng bên phải cửa ra vào rồi.):",
      "options": [
        "玄関の",
        "並べてあります。",
        "来客用の",
        "スリッパが",
        "右側にきちんと"
      ],
      "answer": "来客用のスリッパが玄関の右側にきちんと並べてあります。",
      "explanation": "Câu hoàn chỉnh:「来客用のスリッパが玄関の右側にきちんと並べてあります。」(らいきゃくようのすりっぱがげんかんのみぎがわにきちんとならべてあります。)."
    },
    {
      "id": "mnn-30-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「てある・ておく・まだ」chủ yếu dùng để làm gì?",
      "options": [
        "Nhấn mạnh sự việc vẫn diễn ra bất chấp điều kiện bất lợi sờ sờ trước mắt (〜にもかかわらず)",
        "Kể tình huống định bắt tay làm hoặc ai đó nhất quyết không chịu thử (〜ようとする・〜ようとしない)",
        "Nhận xét kết quả có sẵn do ai đó chủ động sắp đặt từ trước (〜てある)",
        "Khẳng định hoặc phủ nhận danh tính, nghề nghiệp của ai đó (は〜です／ではありません)"
      ],
      "answer": "Nhận xét kết quả có sẵn do ai đó chủ động sắp đặt từ trước (〜てある)",
      "explanation": "Giúp bạn nhận xét những thứ đã được ai đó chuẩn bị sẵn sàng đâu vào đấy (bàn ghế đã kê, cơm đã nấu), nói rõ việc mình tranh thủ làm trước để đón đầu sự kiện sắp tới, hoặc nhắc việc gì đó cứ giữ nguyên hiện trạng."
    },
    {
      "id": "mnn-30-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Để lúc thuyết trình khỏi run, tối hôm trước tôi đọc nhẩm bài diễn văn thành tiếng nhiều lần cho quen.): 発表で緊張しないように、前日の夜に原稿を何度も声に出して読んで[___]。",
      "answer": "おきます",
      "acceptedAnswers": [
        "おきます"
      ],
      "explanation": "Cụm cần điền là「おきます」. ている thường chỉ trạng thái quan sát; てある nhấn mạnh có hành động chuẩn bị tạo ra trạng thái đó."
    },
    {
      "id": "mnn-30-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Cuộc họp sau vẫn cần dùng tới nên anh cứ giữ nguyên sơ đồ trên bảng trắng đừng xóa nhé.):",
      "options": [
        "図は消さずに",
        "しておいてください。",
        "ホワイトボードの",
        "次の会議でも使うので、",
        "そのままに"
      ],
      "answer": "次の会議でも使うので、ホワイトボードの図は消さずにそのままにしておいてください。",
      "explanation": "Câu hoàn chỉnh:「次の会議でも使うので、ホワイトボードの図は消さずにそのままにしておいてください。」(つぎのかいぎでもつかうので、ほわいとぼーどのずはけさずにそのままにしておいてください。)."
    }
  ],
  "mnn-31": [
    {
      "id": "mnn-31-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Khi nào xong xuôi đợt việc này, cả nhóm kéo nhau đi tắm suối nước nóng đi!): 仕事がひと段落したら、みんなで温泉にでも(___ )よ。",
      "options": [
        "経験させます",
        "と思います",
        "くしました",
        "行こう"
      ],
      "answer": "行こう",
      "explanation": "Dùng khi muốn rủ rê thân mật (\"hay là mình đi ăn nhé\"), chia sẻ một dự định cá nhân đang ấp ủ trong đầu, hay thông báo lịch trình chính thức đã được lên kế hoạch cụ thể."
    },
    {
      "id": "mnn-31-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Hè này tôi đang tính dùng tiền thưởng đưa bố mẹ đi du lịch một chuyến.\"?",
      "options": [
        "今年の夏はボーナスで両親を旅行に連れて行こうと思っています。",
        "旅行に連れて行こうとボーナスで両親を今年の夏は思っています。",
        "思っています。ボーナスで両親を旅行に連れて行こうと今年の夏は",
        "ボーナスで両親を連れて行こうと今年の夏は旅行に思っています。"
      ],
      "answer": "今年の夏はボーナスで両親を旅行に連れて行こうと思っています。",
      "explanation": "Trật tự tự nhiên là「今年の夏はボーナスで両親を旅行に連れて行こうと思っています。」(ことしのなつはぼーなすでりょうしんをりょこうにつれていこうとおもっています。)."
    },
    {
      "id": "mnn-31-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Chi nhánh mới dự kiến sẽ khai trương vào thứ Hai đầu tiên của tháng Mười.): 新しい支店は十月の第一月曜日にオープンする[___]です。",
      "answer": "予定",
      "acceptedAnswers": [
        "予定"
      ],
      "explanation": "Đáp án là「予定」— Dùng khi muốn rủ rê thân mật (\"hay là mình đi ăn nhé\"), chia sẻ một dự định cá nhân đang ấp ủ trong đầu, hay thông báo lịch trình chính thức đã được lên kế hoạch cụ thể."
    },
    {
      "id": "mnn-31-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Khi nào xong xuôi đợt việc này, cả nhóm kéo nhau đi tắm suối nước nóng đi!):",
      "options": [
        "行こうよ。",
        "でも",
        "みんなで温泉に",
        "仕事がひと",
        "段落したら、"
      ],
      "answer": "仕事がひと段落したら、みんなで温泉にでも行こうよ。",
      "explanation": "Câu hoàn chỉnh:「仕事がひと段落したら、みんなで温泉にでも行こうよ。」(しごとがひとだんらくしたら、みんなでおんせんにでもいこうよ。)."
    },
    {
      "id": "mnn-31-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「意向形・と思っている・つもり・予定」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu thời điểm khởi phát từ tốn hoặc bùng phát bất ngờ (〜始める・〜出す)",
        "Trỏ trực tiếp món đồ theo khoảng cách xa gần với người nghe (これ・それ・あれ)",
        "Khẳng định quyết tâm theo đuổi tới cùng một khi đã tự chọn dấn thân (〜からには)",
        "Rủ rê thân mật hoặc nói về ý định đang cân nhắc trong đầu (Thể ý chí・〜と思っている)"
      ],
      "answer": "Rủ rê thân mật hoặc nói về ý định đang cân nhắc trong đầu (Thể ý chí・〜と思っている)",
      "explanation": "Dùng khi muốn rủ rê thân mật (\"hay là mình đi ăn nhé\"), chia sẻ một dự định cá nhân đang ấp ủ trong đầu, hay thông báo lịch trình chính thức đã được lên kế hoạch cụ thể."
    },
    {
      "id": "mnn-31-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Hè này tôi đang tính dùng tiền thưởng đưa bố mẹ đi du lịch một chuyến.): 今年の夏はボーナスで両親を旅行に連れて行こう[___]。",
      "answer": "と思っています",
      "acceptedAnswers": [
        "と思っています"
      ],
      "explanation": "Cụm cần điền là「と思っています」. する→しよう, 来る→こよう. Danh từ trước 予定 cần の."
    },
    {
      "id": "mnn-31-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Chi nhánh mới dự kiến sẽ khai trương vào thứ Hai đầu tiên của tháng Mười.):",
      "options": [
        "です。",
        "十月の",
        "第一月曜日に",
        "オープンする予定",
        "新しい支店は"
      ],
      "answer": "新しい支店は十月の第一月曜日にオープンする予定です。",
      "explanation": "Câu hoàn chỉnh:「新しい支店は十月の第一月曜日にオープンする予定です。」(あたらしいしてんはじゅうがつのだいいちげつようびにおーぷんするよていです。)."
    }
  ],
  "mnn-32": [
    {
      "id": "mnn-32-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Khi cơn sốt chưa dứt hẳn thì bạn đừng cố gắng đi làm làm gì cho mệt thêm.): 熱が下がらないうちに、無理をして出社しない(___ )ですよ。",
      "options": [
        "ほうがいい",
        "たらいい",
        "ておきます",
        "お運び"
      ],
      "answer": "ほうがいい",
      "explanation": "Dùng để góp ý chân thành xem người nghe nên làm gì hay nên tránh điều gì để tốt cho họ, và đưa ra phỏng đoán về tình huống sắp tới tùy theo mức độ chắc chắn của bản thân."
    },
    {
      "id": "mnn-32-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Cứ tình hình thời tiết này thì chuyến bay buổi chiều chắc cũng trễ khoảng một tiếng đấy.\"?",
      "options": [
        "一時間ほど遅れるでしょう。このぶんでは、午後の便も",
        "便も午後のこのぶんでは、一時間ほど遅れるでしょう。",
        "午後の一時間ほど遅れるでしょう。便もこのぶんでは、",
        "このぶんでは、午後の便も一時間ほど遅れるでしょう。"
      ],
      "answer": "このぶんでは、午後の便も一時間ほど遅れるでしょう。",
      "explanation": "Trật tự tự nhiên là「このぶんでは、午後の便も一時間ほど遅れるでしょう。」(このぶんでは、ごごのびんもいちじかんほどおくれるでしょう。)."
    },
    {
      "id": "mnn-32-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Nếu dính kẹt xe thì khéo chúng ta không kịp giờ mở màn mất.): 渋滞に巻き込まれたら、開演時間に間に合わない[___]。",
      "answer": "かもしれません",
      "acceptedAnswers": [
        "かもしれません"
      ],
      "explanation": "Đáp án là「かもしれません」— Dùng để góp ý chân thành xem người nghe nên làm gì hay nên tránh điều gì để tốt cho họ, và đưa ra phỏng đoán về tình huống sắp tới tùy theo mức độ chắc chắn của bản thân."
    },
    {
      "id": "mnn-32-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Khi cơn sốt chưa dứt hẳn thì bạn đừng cố gắng đi làm làm gì cho mệt thêm.):",
      "options": [
        "熱が下が",
        "無理を",
        "らないうちに、",
        "して出社しないほうが",
        "いいですよ。"
      ],
      "answer": "熱が下がらないうちに、無理をして出社しないほうがいいですよ。",
      "explanation": "Câu hoàn chỉnh:「熱が下がらないうちに、無理をして出社しないほうがいいですよ。」(ねつがさがらないうちに、むりをしてしゅっしゃしないほうがいいですよ。)."
    },
    {
      "id": "mnn-32-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ほうがいい・でしょう・かもしれない」chủ yếu dùng để làm gì?",
      "options": [
        "Đưa ra lời khuyên nên làm hoặc không nên làm để tránh rắc rối (〜ほうがいい)",
        "Chốt một điều kiện tối thiểu duy nhất để mọi việc suôn sẻ (〜さえ〜ば)",
        "Chỉ hướng, xác định vị trí phòng ban hoặc địa điểm trên đường (ここ・そこ・あそこ・こちら)",
        "Phân biệt sự việc diễn ra suốt khoảng thời gian với sự kiện xen vào giữa lúc đó (〜間・〜間に)"
      ],
      "answer": "Đưa ra lời khuyên nên làm hoặc không nên làm để tránh rắc rối (〜ほうがいい)",
      "explanation": "Dùng để góp ý chân thành xem người nghe nên làm gì hay nên tránh điều gì để tốt cho họ, và đưa ra phỏng đoán về tình huống sắp tới tùy theo mức độ chắc chắn của bản thân."
    },
    {
      "id": "mnn-32-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Cứ tình hình thời tiết này thì chuyến bay buổi chiều chắc cũng trễ khoảng một tiếng đấy.): このぶんでは、午後の便も一時間ほど遅れる[___]。",
      "answer": "でしょう",
      "acceptedAnswers": [
        "でしょう"
      ],
      "explanation": "Cụm cần điền là「でしょう」. Bỏ だ sau N／Aな trước でしょう và かもしれない."
    },
    {
      "id": "mnn-32-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Nếu dính kẹt xe thì khéo chúng ta không kịp giờ mở màn mất.):",
      "options": [
        "巻き込まれたら、",
        "合わないかも",
        "しれません。",
        "開演時間に間に",
        "渋滞に"
      ],
      "answer": "渋滞に巻き込まれたら、開演時間に間に合わないかもしれません。",
      "explanation": "Câu hoàn chỉnh:「渋滞に巻き込まれたら、開演時間に間に合わないかもしれません。」(じゅうたいにまきこまれたら、かいえんじかんにまにあわないかもしれません。)."
    }
  ],
  "mnn-33": [
    {
      "id": "mnn-33-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chỉ còn mười phút nữa thôi đấy, gom hồ sơ lại nhanh lên!): あと十分しか(___ )いぞ、急いで書類をまとめろ。",
      "options": [
        "らしいです",
        "という意味",
        "な",
        "行こう"
      ],
      "answer": "な",
      "explanation": "Dùng để hô khẩu lệnh ngắn gọn trong tình huống khẩn cấp hay trên sân thể thao, giải thích nghĩa của biển báo hoặc ký hiệu tiếng Nhật cho người mới, và nhờ người nghe nhắn lại hộ một lời nhắn."
    },
    {
      "id": "mnn-33-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Ký hiệu giặt ủi này có nghĩa là không được bỏ vào máy sấy.\"?",
      "options": [
        "この洗濯表示のマークは、乾燥機を使うなという意味です。",
        "乾燥機をいう意味です。この洗濯表示のマークは、使うなと",
        "乾燥機をいう意味です。マークは、この洗濯表示の使うなと",
        "マークは、この洗濯表示のいう意味です。乾燥機を使うなと"
      ],
      "answer": "この洗濯表示のマークは、乾燥機を使うなという意味です。",
      "explanation": "Trật tự tự nhiên là「この洗濯表示のマークは、乾燥機を使うなという意味です。」(このせんたくひょうじのまーくは、かんそうきをつかうなといういみです。)."
    },
    {
      "id": "mnn-33-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Khi nào trưởng phòng Sato quay lại, nhờ anh nhắn giúp là tôi muốn xin gọi lại nhé.): 佐藤課長が戻られたら、折り返しお電話ほしい[___]いただけますか。",
      "answer": "とお伝え",
      "acceptedAnswers": [
        "とお伝え"
      ],
      "explanation": "Đáp án là「とお伝え」— Dùng để hô khẩu lệnh ngắn gọn trong tình huống khẩn cấp hay trên sân thể thao, giải thích nghĩa của biển báo hoặc ký hiệu tiếng Nhật cho người mới, và nhờ người nghe nhắn lại hộ một lời nhắn."
    },
    {
      "id": "mnn-33-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chỉ còn mười phút nữa thôi đấy, gom hồ sơ lại nhanh lên!):",
      "options": [
        "十分しかないぞ、",
        "まと",
        "あと",
        "めろ。",
        "急いで書類を"
      ],
      "answer": "あと十分しかないぞ、急いで書類をまとめろ。",
      "explanation": "Câu hoàn chỉnh:「あと十分しかないぞ、急いで書類をまとめろ。」(あとじゅっぷんしかないぞ、いそいでしょるいをまとめろ。)."
    },
    {
      "id": "mnn-33-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「命令形・な・という意味・と伝える」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu phản ứng hay thói quen cứ lặp đi lặp lại mỗi khi gặp cùng hoàn cảnh (〜たびに)",
        "Chia động từ theo lịch trình hiện tại, tương lai hay việc đã qua (〜ます／〜ました)",
        "Ra lệnh dứt khoát hoặc cấm đoán ngắn gọn trong tình huống cấp bách (Thể mệnh lệnh・〜な)",
        "Giải thích nguồn gốc hay căn cứ khách quan dẫn tới kết quả (〜ことから)"
      ],
      "answer": "Ra lệnh dứt khoát hoặc cấm đoán ngắn gọn trong tình huống cấp bách (Thể mệnh lệnh・〜な)",
      "explanation": "Dùng để hô khẩu lệnh ngắn gọn trong tình huống khẩn cấp hay trên sân thể thao, giải thích nghĩa của biển báo hoặc ký hiệu tiếng Nhật cho người mới, và nhờ người nghe nhắn lại hộ một lời nhắn."
    },
    {
      "id": "mnn-33-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Ký hiệu giặt ủi này có nghĩa là không được bỏ vào máy sấy.): この洗濯表示のマークは、乾燥機を使うな[___]です。",
      "answer": "という意味",
      "acceptedAnswers": [
        "という意味"
      ],
      "explanation": "Cụm cần điền là「という意味」. する→しろ, 来る→こい. Tránh dùng mệnh lệnh trực tiếp trong yêu cầu lịch sự."
    },
    {
      "id": "mnn-33-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Khi nào trưởng phòng Sato quay lại, nhờ anh nhắn giúp là tôi muốn xin gọi lại nhé.):",
      "options": [
        "戻られたら、",
        "折り返しお電話ほしいと",
        "お伝えいただけますか。",
        "佐藤課長が"
      ],
      "answer": "佐藤課長が戻られたら、折り返しお電話ほしいとお伝えいただけますか。",
      "explanation": "Câu hoàn chỉnh:「佐藤課長が戻られたら、折り返しお電話ほしいとお伝えいただけますか。」(さとうかちょうがもどられたら、おりかえしおでんわほしいとおつたえいただけますか。)."
    }
  ],
  "mnn-34": [
    {
      "id": "mnn-34-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chỉ cần đong đúng theo công thức ghi sẵn thì người mới nấu cũng không thể hỏng được.): レシピに書いてある(___ )計量すれば、初心者でも失敗しません。",
      "options": [
        "とおりに",
        "でしょう",
        "てあります",
        "ないで"
      ],
      "answer": "とおりに",
      "explanation": "Giúp bạn hướng dẫn người khác làm rập khuôn đúng theo mẫu hoặc chỉ dẫn sẵn có, sắp xếp thứ tự \"làm xong việc này rồi mới đến việc kia\", và kể chuyện mình làm việc B mà bỏ qua luôn bước A."
    },
    {
      "id": "mnn-34-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Sau khi ăn trưa xong, tôi sẽ ghé bưu điện gần đây gửi kiện hàng.\"?",
      "options": [
        "郵便局へ荷物を出しに行きます。で、近くの昼食をとったあと",
        "昼食をとったあとで、近くの郵便局へ荷物を出しに行きます。",
        "行きます。郵便局へで、近くの荷物を出しに昼食をとったあと",
        "で、近くの行きます。荷物を出しに郵便局へ昼食をとったあと"
      ],
      "answer": "昼食をとったあとで、近くの郵便局へ荷物を出しに行きます。",
      "explanation": "Trật tự tự nhiên là「昼食をとったあとで、近くの郵便局へ荷物を出しに行きます。」(ちゅうしょくをとったあとで、ちかくのゆうびんきょくへにもつをだしにいきます。)."
    },
    {
      "id": "mnn-34-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Hôm qua đi chạy bộ mà không mang theo ví, tới trước máy bán nước tự động mới đứng hình.): 昨日は財布を持た[___]ジョギングに出かけ、自動販売機の前で困りました。",
      "answer": "ないで",
      "acceptedAnswers": [
        "ないで"
      ],
      "explanation": "Đáp án là「ないで」— Giúp bạn hướng dẫn người khác làm rập khuôn đúng theo mẫu hoặc chỉ dẫn sẵn có, sắp xếp thứ tự \"làm xong việc này rồi mới đến việc kia\", và kể chuyện mình làm việc B mà bỏ qua luôn bước A."
    },
    {
      "id": "mnn-34-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chỉ cần đong đúng theo công thức ghi sẵn thì người mới nấu cũng không thể hỏng được.):",
      "options": [
        "失敗しません。",
        "初心者でも",
        "計量すれば、",
        "書いてあるとおりに",
        "レシピに"
      ],
      "answer": "レシピに書いてあるとおりに計量すれば、初心者でも失敗しません。",
      "explanation": "Câu hoàn chỉnh:「レシピに書いてあるとおりに計量すれば、初心者でも失敗しません。」(れしぴにかいてあるとおりにけいりょうすれば、しょしんしゃでもしっぱいしません。)."
    },
    {
      "id": "mnn-34-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「とおりに・あとで・ないで」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu hướng di chuyển tới địa điểm và phương tiện sử dụng (〜へ・〜で)",
        "Giữ nguyên tư thế, hiện trạng không thay đổi hoặc làm việc gì mà bỏ qua bước đầu (〜まま・〜ずに)",
        "Bác bỏ kết luận vội vàng chỉ dựa vào một lý do đơn lẻ (〜からといって)",
        "Thực hiện chính xác theo hướng dẫn, bản vẽ hay lời dặn (〜とおりに)"
      ],
      "answer": "Thực hiện chính xác theo hướng dẫn, bản vẽ hay lời dặn (〜とおりに)",
      "explanation": "Giúp bạn hướng dẫn người khác làm rập khuôn đúng theo mẫu hoặc chỉ dẫn sẵn có, sắp xếp thứ tự \"làm xong việc này rồi mới đến việc kia\", và kể chuyện mình làm việc B mà bỏ qua luôn bước A."
    },
    {
      "id": "mnn-34-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Sau khi ăn trưa xong, tôi sẽ ghé bưu điện gần đây gửi kiện hàng.): 昼食をとった[___]、近くの郵便局へ荷物を出しに行きます。",
      "answer": "あとで",
      "acceptedAnswers": [
        "あとで"
      ],
      "explanation": "Cụm cần điền là「あとで」. Trước あとで dùng た; trước 前に dùng thể từ điển."
    },
    {
      "id": "mnn-34-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Hôm qua đi chạy bộ mà không mang theo ví, tới trước máy bán nước tự động mới đứng hình.):",
      "options": [
        "持たないでジョギングに",
        "自動販売機の",
        "前で困りました。",
        "昨日は財布を",
        "出かけ、"
      ],
      "answer": "昨日は財布を持たないでジョギングに出かけ、自動販売機の前で困りました。",
      "explanation": "Câu hoàn chỉnh:「昨日は財布を持たないでジョギングに出かけ、自動販売機の前で困りました。」(きのうはさいふをもたないでじょぎんぐにでかけ、じどうはんばいきのまえでこまりました。)."
    }
  ],
  "mnn-35": [
    {
      "id": "mnn-35-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chỉ cần nhấn nút này bật nguồn lên là màn hình tự động chuyển đổi ngay.): このボタンを押して電源を入れれ(___ )、画面が自動的に切り替わります。",
      "options": [
        "とお伝え",
        "て",
        "ように",
        "ば"
      ],
      "answer": "ば",
      "explanation": "Dùng khi đặt điều kiện \"chỉ cần đáp ứng được điều này thì kết quả kia sẽ ổn thỏa\", hoặc bắt lấy chủ đề người đối diện vừa nhắc tới để tư vấn ngay một gợi ý hợp lý cho họ."
    },
    {
      "id": "mnn-35-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Nếu bạn muốn tìm chỗ yên tĩnh làm việc thì không gian chung ở tầng ba đang trống đấy.\"?",
      "options": [
        "三階の空いていますよ。静かな場所で作業したいなら、フリースペースが",
        "空いていますよ。三階のフリースペースが静かな場所で作業したいなら、",
        "静かな場所で作業したいなら、三階のフリースペースが空いていますよ。",
        "静かな場所で作業したいなら、フリースペースが空いていますよ。三階の"
      ],
      "answer": "静かな場所で作業したいなら、三階のフリースペースが空いていますよ。",
      "explanation": "Trật tự tự nhiên là「静かな場所で作業したいなら、三階のフリースペースが空いていますよ。」(しずかなばしょでさぎょうしたいなら、さんがいのふりーすぺーすがあいていますよ。)."
    },
    {
      "id": "mnn-35-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Nếu phân vân không biết nên chọn cỡ nào thì cứ gọi nhân viên hỏi thử xem.): どのサイズを選べ[___]か迷ったら、店員さんに声をかけてみてください。",
      "answer": "ばいい",
      "acceptedAnswers": [
        "ばいい"
      ],
      "explanation": "Đáp án là「ばいい」— Dùng khi đặt điều kiện \"chỉ cần đáp ứng được điều này thì kết quả kia sẽ ổn thỏa\", hoặc bắt lấy chủ đề người đối diện vừa nhắc tới để tư vấn ngay một gợi ý hợp lý cho họ."
    },
    {
      "id": "mnn-35-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chỉ cần nhấn nút này bật nguồn lên là màn hình tự động chuyển đổi ngay.):",
      "options": [
        "入れれば、",
        "切り替わります。",
        "押して電源を",
        "このボタンを",
        "画面が自動的に"
      ],
      "answer": "このボタンを押して電源を入れれば、画面が自動的に切り替わります。",
      "explanation": "Câu hoàn chỉnh:「このボタンを押して電源を入れれば、画面が自動的に切り替わります。」(このぼたんをおしてでんげんをいれれば、がめんがじどうてきにきりかわります。)."
    },
    {
      "id": "mnn-35-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ば・なら・ばいい」chủ yếu dùng để làm gì?",
      "options": [
        "Mở rộng phạm vi tác động vượt ra ngoài đối tượng ban đầu một cách trang trọng (〜のみならず・〜ばかりか)",
        "Kể hành động tác động lên sự vật và địa điểm diễn ra (N を V・địa điểm で V)",
        "Tri ân hay ghi nhận nguyên nhân mang lại kết quả tích cực, thuận lợi (〜おかげで)",
        "Nêu điều kiện cần thiết để dẫn đến kết quả mong muốn hoặc gợi ý hướng giải quyết (〜ば・〜ばいい)"
      ],
      "answer": "Nêu điều kiện cần thiết để dẫn đến kết quả mong muốn hoặc gợi ý hướng giải quyết (〜ば・〜ばいい)",
      "explanation": "Dùng khi đặt điều kiện \"chỉ cần đáp ứng được điều này thì kết quả kia sẽ ổn thỏa\", hoặc bắt lấy chủ đề người đối diện vừa nhắc tới để tư vấn ngay một gợi ý hợp lý cho họ."
    },
    {
      "id": "mnn-35-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Nếu bạn muốn tìm chỗ yên tĩnh làm việc thì không gian chung ở tầng ba đang trống đấy.): 静かな場所で作業したい[___]、三階のフリースペースが空いていますよ。",
      "answer": "なら",
      "acceptedAnswers": [
        "なら"
      ],
      "explanation": "Cụm cần điền là「なら」. ない→なければ; điều kiện cùng chủ thể với hành động có ý chí cần xét ngữ cảnh, không thay たら máy móc."
    },
    {
      "id": "mnn-35-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Nếu phân vân không biết nên chọn cỡ nào thì cứ gọi nhân viên hỏi thử xem.):",
      "options": [
        "店員さんに",
        "選べばいいか迷ったら、",
        "どのサイズを",
        "かけてみてください。",
        "声を"
      ],
      "answer": "どのサイズを選べばいいか迷ったら、店員さんに声をかけてみてください。",
      "explanation": "Câu hoàn chỉnh:「どのサイズを選べばいいか迷ったら、店員さんに声をかけてみてください。」(どのさいずをえらべばいいかまよったら、てんいんさんにこえをかけてみてください。)."
    }
  ],
  "mnn-36": [
    {
      "id": "mnn-36-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Để khỏi quên lịch hẹn quan trọng, tôi dán hẳn giấy nhớ lên cửa tủ lạnh.): 大事な予定を忘れない(___ )、冷蔵庫の扉にメモを貼っています。",
      "options": [
        "てみたら",
        "きますね",
        "ように",
        "によって"
      ],
      "answer": "ように",
      "explanation": "Giúp bạn nói rõ mục tiêu hướng tới đằng sau sự cố gắng (\"để khỏi quên...\", \"để có thể nói được...\"), khoe sự tiến bộ rõ rệt theo thời gian, hoặc tự đặt ra kỷ luật thói quen mới cho bản thân."
    },
    {
      "id": "mnn-36-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tự nấu ăn liên tục nửa năm xong, giờ tôi có thể tận dụng đồ thừa trong tủ lạnh làm nhanh một món ngon lành.\"?",
      "options": [
        "続けたら、冷蔵庫の余り物でさっと一品作れるように半年自炊をなりました。",
        "半年自炊を一品作れるように余り物でさっと続けたら、冷蔵庫のなりました。",
        "半年自炊を余り物でさっと続けたら、冷蔵庫の一品作れるようになりました。",
        "半年自炊を続けたら、冷蔵庫の余り物でさっと一品作れるようになりました。"
      ],
      "answer": "半年自炊を続けたら、冷蔵庫の余り物でさっと一品作れるようになりました。",
      "explanation": "Trật tự tự nhiên là「半年自炊を続けたら、冷蔵庫の余り物でさっと一品作れるようになりました。」(はんとしじすいをつづけたら、れいぞうこのあまりものでさっといっぴんつくれるようになりました。)."
    },
    {
      "id": "mnn-36-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Từ hồi xem kết quả khám sức khỏe, tôi rèn thói quen không ăn vặt sau chín giờ tối.): 健康診断の結果を見てから、夜九時以降は間食をしない[___]しています。",
      "answer": "ように",
      "acceptedAnswers": [
        "ように"
      ],
      "explanation": "Đáp án là「ように」— Giúp bạn nói rõ mục tiêu hướng tới đằng sau sự cố gắng (\"để khỏi quên...\", \"để có thể nói được...\"), khoe sự tiến bộ rõ rệt theo thời gian, hoặc tự đặt ra kỷ luật thói quen mới cho bản thân."
    },
    {
      "id": "mnn-36-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Để khỏi quên lịch hẹn quan trọng, tôi dán hẳn giấy nhớ lên cửa tủ lạnh.):",
      "options": [
        "冷蔵庫の",
        "貼っています。",
        "大事な予定を",
        "扉にメモを",
        "忘れないように、"
      ],
      "answer": "大事な予定を忘れないように、冷蔵庫の扉にメモを貼っています。",
      "explanation": "Câu hoàn chỉnh:「大事な予定を忘れないように、冷蔵庫の扉にメモを貼っています。」(だいじなよていをわすれないように、れいぞうこのとびらにめもをはっています。)."
    },
    {
      "id": "mnn-36-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ように・ようになる・ようにする」chủ yếu dùng để làm gì?",
      "options": [
        "Khoanh vùng ưu đãi đặc biệt hoặc mở rộng cho toàn thể (〜に限り・〜に限らず)",
        "Nêu công cụ, ngôn ngữ hỗ trợ hành động (〜で)",
        "Nêu mục tiêu trạng thái hoặc sự phòng ngừa muốn đạt được (〜ように)",
        "Kể phỏng đoán theo thông tin nghe ngóng được hoặc ví von trực quan trong giao tiếp (〜らしい・〜みたい)"
      ],
      "answer": "Nêu mục tiêu trạng thái hoặc sự phòng ngừa muốn đạt được (〜ように)",
      "explanation": "Giúp bạn nói rõ mục tiêu hướng tới đằng sau sự cố gắng (\"để khỏi quên...\", \"để có thể nói được...\"), khoe sự tiến bộ rõ rệt theo thời gian, hoặc tự đặt ra kỷ luật thói quen mới cho bản thân."
    },
    {
      "id": "mnn-36-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tự nấu ăn liên tục nửa năm xong, giờ tôi có thể tận dụng đồ thừa trong tủ lạnh làm nhanh một món ngon lành.): 半年自炊を続けたら、冷蔵庫の余り物でさっと一品作れる[___]。",
      "answer": "ようになりました",
      "acceptedAnswers": [
        "ようになりました"
      ],
      "explanation": "Cụm cần điền là「ようになりました」. ために thường nêu mục đích của hành động có ý chí; ように nhấn mạnh kết quả hoặc khả năng."
    },
    {
      "id": "mnn-36-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Từ hồi xem kết quả khám sức khỏe, tôi rèn thói quen không ăn vặt sau chín giờ tối.):",
      "options": [
        "しないように",
        "健康診断の結果を",
        "見てから、",
        "夜九時以降は間食を",
        "しています。"
      ],
      "answer": "健康診断の結果を見てから、夜九時以降は間食をしないようにしています。",
      "explanation": "Câu hoàn chỉnh:「健康診断の結果を見てから、夜九時以降は間食をしないようにしています。」(けんこうしんだんのけっかをみてから、よるくじいこうはかんしょくをしないようにしています。)."
    }
  ],
  "mnn-37": [
    {
      "id": "mnn-37-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Trên chuyến tàu đông nghịt, tôi bị bác đứng cạnh giẫm trúng chân đau điếng đến mức bật kêu thành tiếng.): 満員電車の中で隣のおじさん(___ )足を踏まれて、思わず声が出ました。",
      "options": [
        "らしいです",
        "に",
        "場合",
        "つもりです"
      ],
      "answer": "に",
      "explanation": "Dùng khi kể chuyện mình bị người khác làm phiền, khen ngợi hay rầy la; hoặc khi giới thiệu một công trình, phát minh hay sự kiện lớn dưới góc độ khách quan với tác nhân đứng sau によって."
    },
    {
      "id": "mnn-37-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Nhờ chuẩn bị tài liệu thuyết trình kỹ càng nên tôi được trưởng phòng khen ngợi.\"?",
      "options": [
        "部長にプレゼンの褒められました。よく準備していたので、資料を",
        "褒められました。よく準備していたので、部長にプレゼンの資料を",
        "プレゼンの部長によく準備していたので、褒められました。資料を",
        "プレゼンの資料をよく準備していたので、部長に褒められました。"
      ],
      "answer": "プレゼンの資料をよく準備していたので、部長に褒められました。",
      "explanation": "Trật tự tự nhiên là「プレゼンの資料をよく準備していたので、部長に褒められました。」(ぷれぜんのしりょうをよくじゅんびしていたので、ぶちょうにほめられました。)."
    },
    {
      "id": "mnn-37-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Bộ phim hoạt hình nổi tiếng này được thực hiện bởi một đạo diễn người Nhật được cả thế giới yêu mến.): この有名なアニメ映画は、世界中で愛された日本人監督[___]制作されました。",
      "answer": "によって",
      "acceptedAnswers": [
        "によって"
      ],
      "explanation": "Đáp án là「によって」— Dùng khi kể chuyện mình bị người khác làm phiền, khen ngợi hay rầy la; hoặc khi giới thiệu một công trình, phát minh hay sự kiện lớn dưới góc độ khách quan với tác nhân đứng sau によって."
    },
    {
      "id": "mnn-37-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Trên chuyến tàu đông nghịt, tôi bị bác đứng cạnh giẫm trúng chân đau điếng đến mức bật kêu thành tiếng.):",
      "options": [
        "中で隣のおじさんに",
        "満員電車の",
        "思わず声が",
        "足を踏まれて、",
        "出ました。"
      ],
      "answer": "満員電車の中で隣のおじさんに足を踏まれて、思わず声が出ました。",
      "explanation": "Câu hoàn chỉnh:「満員電車の中で隣のおじさんに足を踏まれて、思わず声が出ました。」(まんいんでんしゃのなかでとなりのおじさんにあしをふまれて、おもわずこえがでました。)."
    },
    {
      "id": "mnn-37-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「受身形・に・によって」chủ yếu dùng để làm gì?",
      "options": [
        "Chốt lại kết luận hợp lý sau khi nắm đủ dữ kiện (〜わけだ)",
        "Kể chuyện bản thân chịu tác động hay gặp phiền toái từ người khác (N に Vられる)",
        "Nhận xét tính chất của sự vật theo mức độ đậm nhạt (とても・あまり)",
        "Đưa ra phán đoán dựa trên một dữ kiện hoặc chi tiết ban đầu (〜からすると・〜からして)"
      ],
      "answer": "Kể chuyện bản thân chịu tác động hay gặp phiền toái từ người khác (N に Vられる)",
      "explanation": "Dùng khi kể chuyện mình bị người khác làm phiền, khen ngợi hay rầy la; hoặc khi giới thiệu một công trình, phát minh hay sự kiện lớn dưới góc độ khách quan với tác nhân đứng sau によって."
    },
    {
      "id": "mnn-37-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Nhờ chuẩn bị tài liệu thuyết trình kỹ càng nên tôi được trưởng phòng khen ngợi.): プレゼンの資料をよく準備していたので、部長に褒め[___]。",
      "answer": "られました",
      "acceptedAnswers": [
        "られました"
      ],
      "explanation": "Cụm cần điền là「られました」. Bị động gián tiếp có thể diễn tả phiền toái dù chủ thể không trực tiếp nhận hành động."
    },
    {
      "id": "mnn-37-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Bộ phim hoạt hình nổi tiếng này được thực hiện bởi một đạo diễn người Nhật được cả thế giới yêu mến.):",
      "options": [
        "世界中で愛された日本人監督に",
        "よって制作されました。",
        "有名なアニメ映画は、",
        "この"
      ],
      "answer": "この有名なアニメ映画は、世界中で愛された日本人監督によって制作されました。",
      "explanation": "Câu hoàn chỉnh:「この有名なアニメ映画は、世界中で愛された日本人監督によって制作されました。」(このゆうめいなあにめえいがは、せかいじゅうであいされたにほんじんかんとくによってせいさくされました。)."
    }
  ],
  "mnn-38": [
    {
      "id": "mnn-38-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Buổi sáng mùa đông lạnh giá mà phải chui ra khỏi chăn ấm thì ai cũng thấy khổ sở cả.): 寒い冬の朝に温かい布団から抜け出す(___ )、誰にとってもつらいものです。",
      "options": [
        "てしまいます",
        "ようです",
        "します",
        "のは"
      ],
      "answer": "のは",
      "explanation": "Giúp bạn biến cả một hành động thành cụm danh từ để đưa ra nhận xét, kể sở thích hay thừa nhận mình lỡ quên làm việc gì, và kéo trọng tâm thông tin muốn nhấn mạnh về cuối câu."
    },
    {
      "id": "mnn-38-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tại vội ra khỏi nhà quá nên tôi quên béng mất chuyện mang rác đi đổ.\"?",
      "options": [
        "ゴミを出すのをすっかり忘れてしまいました。出たせいで、急いで家を",
        "出たせいで、急いで家を出すのをすっかり忘れてしまいました。ゴミを",
        "急いで家を出たせいで、ゴミを出すのをすっかり忘れてしまいました。",
        "ゴミを出すのをすっかり忘れてしまいました。急いで家を出たせいで、"
      ],
      "answer": "急いで家を出たせいで、ゴミを出すのをすっかり忘れてしまいました。",
      "explanation": "Trật tự tự nhiên là「急いで家を出たせいで、ゴミを出すのをすっかり忘れてしまいました。」(いそいでいえをでたせいで、ごみをだすのをすっかりわすれてしまいました。)."
    },
    {
      "id": "mnn-38-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Khoảng thời gian hoa anh đào ở khu này nở đẹp nhất chính là tầm đầu tháng Tư.): この地域で一番桜がきれいに見える[___]、四月の初め頃です。",
      "answer": "のは",
      "acceptedAnswers": [
        "のは"
      ],
      "explanation": "Đáp án là「のは」— Giúp bạn biến cả một hành động thành cụm danh từ để đưa ra nhận xét, kể sở thích hay thừa nhận mình lỡ quên làm việc gì, và kéo trọng tâm thông tin muốn nhấn mạnh về cuối câu."
    },
    {
      "id": "mnn-38-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Buổi sáng mùa đông lạnh giá mà phải chui ra khỏi chăn ấm thì ai cũng thấy khổ sở cả.):",
      "options": [
        "寒い冬の朝に",
        "つらいものです。",
        "誰にとっても",
        "温かい布団から",
        "抜け出すのは、"
      ],
      "answer": "寒い冬の朝に温かい布団から抜け出すのは、誰にとってもつらいものです。",
      "explanation": "Câu hoàn chỉnh:「寒い冬の朝に温かい布団から抜け出すのは、誰にとってもつらいものです。」(さむいふゆのあさにあたたかいふとんからぬけだすのは、だれにとってもつらいものです。)."
    },
    {
      "id": "mnn-38-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「のは・のが・のを・のは〜だ」chủ yếu dùng để làm gì?",
      "options": [
        "Biến hành động thành đối tượng để đánh giá, kể sở thích hay sự đãng trí (〜のは・〜のが・〜のを)",
        "Xây dựng phương án dựa trên nền tảng dữ liệu hay quy định gốc (〜に基づいて)",
        "Phủ nhận thẳng thừng một điều vô lý chắc chắn không thể xảy ra (〜わけがない)",
        "Bày tỏ sở thích, năng khiếu hay mức độ nắm bắt vấn đề (〜が好き・上手・わかる)"
      ],
      "answer": "Biến hành động thành đối tượng để đánh giá, kể sở thích hay sự đãng trí (〜のは・〜のが・〜のを)",
      "explanation": "Giúp bạn biến cả một hành động thành cụm danh từ để đưa ra nhận xét, kể sở thích hay thừa nhận mình lỡ quên làm việc gì, và kéo trọng tâm thông tin muốn nhấn mạnh về cuối câu."
    },
    {
      "id": "mnn-38-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tại vội ra khỏi nhà quá nên tôi quên béng mất chuyện mang rác đi đổ.): 急いで家を出たせいで、ゴミを出す[___]すっかり忘れてしまいました。",
      "answer": "のを",
      "acceptedAnswers": [
        "のを"
      ],
      "explanation": "Cụm cần điền là「のを」. Không thể thay の và こと cho nhau ở mọi cấu trúc; tránh ghép trực tiếp ます với の."
    },
    {
      "id": "mnn-38-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Khoảng thời gian hoa anh đào ở khu này nở đẹp nhất chính là tầm đầu tháng Tư.):",
      "options": [
        "です。",
        "見えるのは、",
        "四月の初め頃",
        "この",
        "地域で一番桜がきれいに"
      ],
      "answer": "この地域で一番桜がきれいに見えるのは、四月の初め頃です。",
      "explanation": "Câu hoàn chỉnh:「この地域で一番桜がきれいに見えるのは、四月の初め頃です。」(このちいきでいちばんさくらがきれいにみえるのは、しがつのはじめごろです。)."
    }
  ],
  "mnn-39": [
    {
      "id": "mnn-39-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Lâu lắm rồi mới nhận được điện thoại của đứa bạn thân ngày xưa, tôi vui không tả nổi.): 久しぶりに昔の親友から電話がかかっ(___ )きて、本当にうれしかったです。",
      "options": [
        "予定です",
        "んです",
        "し",
        "て"
      ],
      "answer": "て",
      "explanation": "Dùng khi muốn trút bầu tâm sự về lý do khiến mình mừng rỡ, lo lắng hay bỡ ngỡ (nối bằng て／で), hoặc trình bày lý do một cách mềm mỏng, lịch sự để xin phép hay nhờ vả mà không nghe gay gắt."
    },
    {
      "id": "mnn-39-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Lần đầu sống tự lập ban đầu tôi cũng lo lắm, may mà hàng xóm tốt bụng nên đỡ vất vả.\"?",
      "options": [
        "初めての一人暮らしで最初は不安でしたが、近所の人が親切で助かりました。",
        "不安でしたが、一人暮らしで最初は親切で助かりました。近所の人が初めての",
        "一人暮らしで最初は近所の人が不安でしたが、親切で助かりました。初めての",
        "近所の人が親切で助かりました。一人暮らしで最初は不安でしたが、初めての"
      ],
      "answer": "初めての一人暮らしで最初は不安でしたが、近所の人が親切で助かりました。",
      "explanation": "Trật tự tự nhiên là「初めての一人暮らしで最初は不安でしたが、近所の人が親切で助かりました。」(はじめてのひとりぐらしでさいしょはふあんでしたが、きんじょのひとがしんせつでたすかりました。)."
    },
    {
      "id": "mnn-39-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Chiều nay tôi có hẹn khám răng nên xin phép được về lúc năm giờ ạ.): 今日は午後から歯医者の予約がある[___]、五時に失礼いたします。",
      "answer": "ので",
      "acceptedAnswers": [
        "ので"
      ],
      "explanation": "Đáp án là「ので」— Dùng khi muốn trút bầu tâm sự về lý do khiến mình mừng rỡ, lo lắng hay bỡ ngỡ (nối bằng て／で), hoặc trình bày lý do một cách mềm mỏng, lịch sự để xin phép hay nhờ vả mà không nghe gay gắt."
    },
    {
      "id": "mnn-39-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Lâu lắm rồi mới nhận được điện thoại của đứa bạn thân ngày xưa, tôi vui không tả nổi.):",
      "options": [
        "昔の親友から電話が",
        "かかってきて、",
        "本当に",
        "うれしかったです。",
        "久しぶりに"
      ],
      "answer": "久しぶりに昔の親友から電話がかかってきて、本当にうれしかったです。",
      "explanation": "Câu hoàn chỉnh:「久しぶりに昔の親友から電話がかかってきて、本当にうれしかったです。」(ひさしぶりにむかしのしんゆうからでんわがかかってきて、ほんとうにうれしかったです。)."
    },
    {
      "id": "mnn-39-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「て・で・ので」chủ yếu dùng để làm gì?",
      "options": [
        "Chặn trước để người nghe không kỳ vọng quá cao so với thực tế (〜といっても)",
        "Diễn tả biến đổi tự nhiên kéo theo sự thay đổi tất yếu ở vế sau (〜につれて・〜に従って)",
        "Chỉ vị trí đồ vật, tòa nhà hoặc người đang có mặt (〜に〜があります／います)",
        "Bộc lộ cảm xúc, trạng thái nảy sinh tự nhiên từ một sự việc vừa nghe hoặc vừa gặp (〜て・〜で)"
      ],
      "answer": "Bộc lộ cảm xúc, trạng thái nảy sinh tự nhiên từ một sự việc vừa nghe hoặc vừa gặp (〜て・〜で)",
      "explanation": "Dùng khi muốn trút bầu tâm sự về lý do khiến mình mừng rỡ, lo lắng hay bỡ ngỡ (nối bằng て／で), hoặc trình bày lý do một cách mềm mỏng, lịch sự để xin phép hay nhờ vả mà không nghe gay gắt."
    },
    {
      "id": "mnn-39-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Lần đầu sống tự lập ban đầu tôi cũng lo lắm, may mà hàng xóm tốt bụng nên đỡ vất vả.): 初め[___]の一人暮らしで最初は不安でしたが、近所の人が親切で助かりました。",
      "answer": "て",
      "acceptedAnswers": [
        "て"
      ],
      "explanation": "Cụm cần điền là「て」. Không dùng dạng て chỉ nguyên nhân để nối tùy tiện với mệnh lệnh; ので hoặc から phù hợp hơn tùy ngữ cảnh."
    },
    {
      "id": "mnn-39-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Chiều nay tôi có hẹn khám răng nên xin phép được về lúc năm giờ ạ.):",
      "options": [
        "今日は午後から",
        "失礼いたします。",
        "歯医者の予約が",
        "五時に",
        "あるので、"
      ],
      "answer": "今日は午後から歯医者の予約があるので、五時に失礼いたします。",
      "explanation": "Câu hoàn chỉnh:「今日は午後から歯医者の予約があるので、五時に失礼いたします。」(きょうはごごからはいしゃのよやくがあるので、ごじにしつれいいたします。)."
    }
  ],
  "mnn-40": [
    {
      "id": "mnn-40-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Để tôi hỏi bác trưởng tàu xem ở trạm nghỉ tới tàu dừng mấy phút nhé?): 次の休憩駅で何分停車する(___ )、車掌さんに聞いておきましょうか。",
      "options": [
        "か",
        "おきます",
        "ば",
        "聞こえて"
      ],
      "answer": "か",
      "explanation": "Giúp bạn lồng một câu hỏi thắc mắc vào trong câu nói (\"tôi không nhớ rõ là mấy giờ\", \"để kiểm tra xem có mở không\"), và diễn đạt tâm thế làm thử một lần cho biết cảm giác hoặc kết quả ra sao."
    },
    {
      "id": "mnn-40-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Bạn vào phòng thử đồ mặc thử xem kích cỡ này có vừa vặn không nhé.\"?",
      "options": [
        "この一度試着室で合わせてみてください。サイズでちょうどいいかどうか、",
        "一度試着室で合わせてみてください。サイズでちょうどいいかどうか、この",
        "サイズでちょうどいいかどうか、一度試着室で合わせてみてください。この",
        "このサイズでちょうどいいかどうか、一度試着室で合わせてみてください。"
      ],
      "answer": "このサイズでちょうどいいかどうか、一度試着室で合わせてみてください。",
      "explanation": "Trật tự tự nhiên là「このサイズでちょうどいいかどうか、一度試着室で合わせてみてください。」(このさいずでちょうどいいかどうか、いちどしちゃくしつであわせてみてください。)."
    },
    {
      "id": "mnn-40-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Lần đầu tự tay nấu thử món Thái, hóa ra dễ làm mà ngon ngoài sức tưởng tượng.): 初めてタイ料理を作っ[___]、思ったより簡単に美味しくできました。",
      "answer": "てみたら",
      "acceptedAnswers": [
        "てみたら"
      ],
      "explanation": "Đáp án là「てみたら」— Giúp bạn lồng một câu hỏi thắc mắc vào trong câu nói (\"tôi không nhớ rõ là mấy giờ\", \"để kiểm tra xem có mở không\"), và diễn đạt tâm thế làm thử một lần cho biết cảm giác hoặc kết quả ra sao."
    },
    {
      "id": "mnn-40-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Để tôi hỏi bác trưởng tàu xem ở trạm nghỉ tới tàu dừng mấy phút nhé?):",
      "options": [
        "聞いておきましょうか。",
        "次の",
        "休憩駅で何分停車するか、",
        "車掌さんに"
      ],
      "answer": "次の休憩駅で何分停車するか、車掌さんに聞いておきましょうか。",
      "explanation": "Câu hoàn chỉnh:「次の休憩駅で何分停車するか、車掌さんに聞いておきましょうか。」(つぎのきゅうけいえきでなんぷんていしゃするか、しゃしょうさんにきいておきましょうか。)."
    },
    {
      "id": "mnn-40-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「か・かどうか・てみる」chủ yếu dùng để làm gì?",
      "options": [
        "Lồng câu hỏi thắc mắc hay phân vân có–không vào giữa câu trần thuật (〜か・〜かどうか)",
        "Chốt chính xác số lượng đồ vật, con người khi mua bán hoặc báo cáo (つ・人・枚)",
        "Nêu phương tiện, cầu nối trung gian hay khoảng thời gian xuyên suốt bốn mùa (〜を通して・〜を通じて)",
        "Đặt giả thiết bàn tính trước hoặc khẳng định lập trường không đổi dù gặp trở ngại (〜としたら・たとえ〜ても)"
      ],
      "answer": "Lồng câu hỏi thắc mắc hay phân vân có–không vào giữa câu trần thuật (〜か・〜かどうか)",
      "explanation": "Giúp bạn lồng một câu hỏi thắc mắc vào trong câu nói (\"tôi không nhớ rõ là mấy giờ\", \"để kiểm tra xem có mở không\"), và diễn đạt tâm thế làm thử một lần cho biết cảm giác hoặc kết quả ra sao."
    },
    {
      "id": "mnn-40-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Bạn vào phòng thử đồ mặc thử xem kích cỡ này có vừa vặn không nhé.): このサイズでちょうどいい[___]、一度試着室で合わせてみてください。",
      "answer": "かどうか",
      "acceptedAnswers": [
        "かどうか"
      ],
      "explanation": "Cụm cần điền là「かどうか」. Trong câu hỏi nhúng thường bỏ だ sau danh từ/tính từ な trước か."
    },
    {
      "id": "mnn-40-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Lần đầu tự tay nấu thử món Thái, hóa ra dễ làm mà ngon ngoài sức tưởng tượng.):",
      "options": [
        "作ってみたら、",
        "初めてタイ料理を",
        "美味しくできました。",
        "思ったより",
        "簡単に"
      ],
      "answer": "初めてタイ料理を作ってみたら、思ったより簡単に美味しくできました。",
      "explanation": "Câu hoàn chỉnh:「初めてタイ料理を作ってみたら、思ったより簡単に美味しくできました。」(はじめてたいりょうりをつくってみたら、おもったよりかんたんにおいしくできました。)."
    }
  ],
  "mnn-41": [
    {
      "id": "mnn-41-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Trước buổi phỏng vấn xin việc, tôi được thầy ở trung tâm hướng nghiệp xem sửa giúp hồ sơ.): 就職活動の面接前に、キャリアセンターの先生に履歴書を見(___ )。",
      "options": [
        "予定",
        "ていただきました",
        "ようになりました",
        "とおりに"
      ],
      "answer": "ていただきました",
      "explanation": "Là phiên bản lịch sự và đúng lễ nghi hơn của việc trao nhận sự giúp đỡ: dùng để tỏ lòng biết ơn sâu sắc khi được cấp trên, thầy cô hay khách hàng giúp đỡ, hoặc nói khi mình làm gì chăm sóc cho em nhỏ, thú cưng hay cây cối."
    },
    {
      "id": "mnn-41-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Lúc trời bắt đầu đổ mưa, bác chủ nhà đứng cạnh đã cho tôi mượn chiếc ô.\"?",
      "options": [
        "雨が隣にいた大家さんが傘を降り出したとき、貸してくださいました。",
        "降り出したとき、傘を隣にいた大家さんが雨が貸してくださいました。",
        "雨が降り出したとき、隣にいた大家さんが傘を貸してくださいました。",
        "降り出したとき、傘を雨が隣にいた大家さんが貸してくださいました。"
      ],
      "answer": "雨が降り出したとき、隣にいた大家さんが傘を貸してくださいました。",
      "explanation": "Trật tự tự nhiên là「雨が降り出したとき、隣にいた大家さんが傘を貸してくださいました。」(あめがふりだしたとき、となりにいたおおやさんがかさをかしてくださいました。)."
    },
    {
      "id": "mnn-41-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Mỗi sáng bước ra ban công là tôi đều tưới đẫm nước cho chậu cà chua.): 毎朝ベランダに出るたびに、鉢植えのトマトに水をたっぷり[___]。",
      "answer": "やっておきます",
      "acceptedAnswers": [
        "やっておきます"
      ],
      "explanation": "Đáp án là「やっておきます」— Là phiên bản lịch sự và đúng lễ nghi hơn của việc trao nhận sự giúp đỡ: dùng để tỏ lòng biết ơn sâu sắc khi được cấp trên, thầy cô hay khách hàng giúp đỡ, hoặc nói khi mình làm gì chăm sóc cho em nhỏ, thú cưng hay cây cối."
    },
    {
      "id": "mnn-41-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Trước buổi phỏng vấn xin việc, tôi được thầy ở trung tâm hướng nghiệp xem sửa giúp hồ sơ.):",
      "options": [
        "先生に履歴書を",
        "就職活動の",
        "見ていただきました。",
        "キャリアセンターの",
        "面接前に、"
      ],
      "answer": "就職活動の面接前に、キャリアセンターの先生に履歴書を見ていただきました。",
      "explanation": "Câu hoàn chỉnh:「就職活動の面接前に、キャリアセンターの先生に履歴書を見ていただきました。」(しゅうしょくかつどうのめんせつまえに、きゃりあせんたーのせんせいにりれきしょをみていただきました。)."
    },
    {
      "id": "mnn-41-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「いただく・くださる・やる」chủ yếu dùng để làm gì?",
      "options": [
        "Kể lại tính chất, cảm nhận của sự việc đã qua (〜かった・〜でした)",
        "Thể hiện sự trân trọng, biết ơn khi nhận được sự chỉ bảo hay giúp đỡ từ bề trên (〜ていただく・〜てくださる)",
        "Ví von cường độ mạnh mẽ của cảm xúc hay trạng thái (〜ほど・〜くらい)",
        "Đặt bối cảnh nhân dịp bước vào sự kiện, cột mốc trọng đại (〜に際して・〜にあたって)"
      ],
      "answer": "Thể hiện sự trân trọng, biết ơn khi nhận được sự chỉ bảo hay giúp đỡ từ bề trên (〜ていただく・〜てくださる)",
      "explanation": "Là phiên bản lịch sự và đúng lễ nghi hơn của việc trao nhận sự giúp đỡ: dùng để tỏ lòng biết ơn sâu sắc khi được cấp trên, thầy cô hay khách hàng giúp đỡ, hoặc nói khi mình làm gì chăm sóc cho em nhỏ, thú cưng hay cây cối."
    },
    {
      "id": "mnn-41-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Lúc trời bắt đầu đổ mưa, bác chủ nhà đứng cạnh đã cho tôi mượn chiếc ô.): 雨が降り出したとき、隣にいた大家さんが傘を貸して[___]。",
      "answer": "くださいました",
      "acceptedAnswers": [
        "くださいました"
      ],
      "explanation": "Cụm cần điền là「くださいました」. Cần phân biệt phía mình và phía người nghe, không chỉ dựa vào tuổi."
    },
    {
      "id": "mnn-41-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Mỗi sáng bước ra ban công là tôi đều tưới đẫm nước cho chậu cà chua.):",
      "options": [
        "鉢植えの",
        "トマトに水を",
        "毎朝ベランダに",
        "出るたびに、",
        "たっぷりやっておきます。"
      ],
      "answer": "毎朝ベランダに出るたびに、鉢植えのトマトに水をたっぷりやっておきます。",
      "explanation": "Câu hoàn chỉnh:「毎朝ベランダに出るたびに、鉢植えのトマトに水をたっぷりやっておきます。」(まいあさべらんだにでるたびに、はちうえのとまとにみずをたっぷりやっておきます。)."
    }
  ],
  "mnn-42": [
    {
      "id": "mnn-42-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Để mai sau tự mở tiệm kinh doanh riêng, giờ tháng nào tôi cũng góp nhặt tiết kiệm một ít vốn.): 将来の独立開業の(___ )、今は毎月少しずつ資金を貯めています。",
      "options": [
        "のは",
        "なら",
        "ために",
        "ていただきました"
      ],
      "answer": "ために",
      "explanation": "Dùng để khẳng định mục tiêu rõ ràng cho mọi nỗ lực của mình (\"làm việc này là để hướng tới mục đích kia\"), hoặc đánh giá công dụng, mức độ tiện lợi hay chi phí tốn kém của một đồ vật/công việc."
    },
    {
      "id": "mnn-42-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Chiếc bàn ủi mini này rất tiện để là phẳng áo sơ mi khi đi công tác xa.\"?",
      "options": [
        "この便利です。出張先でシャツのしわを伸ばすのにとてもコンパクトなアイロンは、",
        "このコンパクトなアイロンは、出張先でシャツのしわを伸ばすのにとても便利です。",
        "この出張先でシャツのしわを伸ばすのにとても便利です。コンパクトなアイロンは、",
        "便利です。伸ばすのにとてもこの出張先でシャツのしわをコンパクトなアイロンは、"
      ],
      "answer": "このコンパクトなアイロンは、出張先でシャツのしわを伸ばすのにとても便利です。",
      "explanation": "Trật tự tự nhiên là「このコンパクトなアイロンは、出張先でシャツのしわを伸ばすのにとても便利です。」(このこんぱくとなあいろんは、しゅっちょうさきでしゃつのしわをのばすのにとてもべんりです。)."
    },
    {
      "id": "mnn-42-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đi tàu điện từ nhà tới chỗ làm mới mất hơn một tiếng đồng hồ mỗi lượt.): 自宅から新しい職場まで電車で通う[___]、片道一時間以上かかります。",
      "answer": "のに",
      "acceptedAnswers": [
        "のに"
      ],
      "explanation": "Đáp án là「のに」— Dùng để khẳng định mục tiêu rõ ràng cho mọi nỗ lực của mình (\"làm việc này là để hướng tới mục đích kia\"), hoặc đánh giá công dụng, mức độ tiện lợi hay chi phí tốn kém của một đồ vật/công việc."
    },
    {
      "id": "mnn-42-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Để mai sau tự mở tiệm kinh doanh riêng, giờ tháng nào tôi cũng góp nhặt tiết kiệm một ít vốn.):",
      "options": [
        "今は",
        "毎月少しずつ資金を",
        "将来の",
        "独立開業のために、",
        "貯めています。"
      ],
      "answer": "将来の独立開業のために、今は毎月少しずつ資金を貯めています。",
      "explanation": "Câu hoàn chỉnh:「将来の独立開業のために、今は毎月少しずつ資金を貯めています。」(しょうらいのどくりつかいぎょうのために、いまはまいつきすこしずつしきんをためています。)."
    },
    {
      "id": "mnn-42-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ために・のに」chủ yếu dùng để làm gì?",
      "options": [
        "Mô tả phản ứng bất ngờ ập tới ngay tích tắc sau hành động trước (〜たとたん・〜かと思うと)",
        "Mở rộng thêm ưu điểm hoặc chỉ trích thói quen làm mãi một thứ (〜だけでなく・〜ばかり)",
        "Nêu mục tiêu rõ ràng thúc đẩy hành động hoặc mục đích vì lợi ích của ai (〜ために)",
        "Nêu mong muốn sở hữu đồ vật hoặc muốn tự mình làm điều gì (〜がほしい・〜たい)"
      ],
      "answer": "Nêu mục tiêu rõ ràng thúc đẩy hành động hoặc mục đích vì lợi ích của ai (〜ために)",
      "explanation": "Dùng để khẳng định mục tiêu rõ ràng cho mọi nỗ lực của mình (\"làm việc này là để hướng tới mục đích kia\"), hoặc đánh giá công dụng, mức độ tiện lợi hay chi phí tốn kém của một đồ vật/công việc."
    },
    {
      "id": "mnn-42-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Chiếc bàn ủi mini này rất tiện để là phẳng áo sơ mi khi đi công tác xa.): このコンパクトなアイロンは、出張先でシャツのしわを伸ばす[___]とても便利です。",
      "answer": "のに",
      "acceptedAnswers": [
        "のに"
      ],
      "explanation": "Cụm cần điền là「のに」. のに chỉ công dụng khác のに nhượng bộ; nhận diện bằng vị ngữ như 便利、必要、かかる."
    },
    {
      "id": "mnn-42-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đi tàu điện từ nhà tới chỗ làm mới mất hơn một tiếng đồng hồ mỗi lượt.):",
      "options": [
        "電車で通うのに、",
        "新しい職場まで",
        "自宅から",
        "片道一時間以上かかります。"
      ],
      "answer": "自宅から新しい職場まで電車で通うのに、片道一時間以上かかります。",
      "explanation": "Câu hoàn chỉnh:「自宅から新しい職場まで電車で通うのに、片道一時間以上かかります。」(じたくからあたらしいしょくばまででんしゃでかようのに、かたみちいちじかんいじょうかかります。)."
    }
  ],
  "mnn-43": [
    {
      "id": "mnn-43-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Mấy chiếc bánh sừng bò mới nướng bày trong tủ kính cái nào trông cũng giòn rụm ngon mắt ghê.): ショーケースに並んだ焼きたてのクロワッサンが、どれもサクサクで美味し(___ )ね。",
      "options": [
        "のに",
        "ところ",
        "か",
        "そうです"
      ],
      "answer": "そうです",
      "explanation": "Giúp bạn buột miệng nhận xét trực giác ngay khi nhìn dáng vẻ bên ngoài (\"món này trông ngon thế\", \"trời sắp đổ mưa rồi\"), và báo nhanh cho người ở nhà biết mình chạy ra ngoài làm việc gì rồi quay lại ngay."
    },
    {
      "id": "mnn-43-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Dây buộc tuột ra rồi, đống đồ trông chừng sắp rơi tuột khỏi thùng đến nơi.\"?",
      "options": [
        "紐がほどけて、荷物が今にも箱から落ちてしまいそうです。",
        "荷物が今にも落ちてしまいそうです。ほどけて、紐が箱から",
        "紐がほどけて、荷物が今にも落ちてしまいそうです。箱から",
        "ほどけて、落ちてしまいそうです。紐が荷物が今にも箱から"
      ],
      "answer": "紐がほどけて、荷物が今にも箱から落ちてしまいそうです。",
      "explanation": "Trật tự tự nhiên là「紐がほどけて、荷物が今にも箱から落ちてしまいそうです。」(ひもがほどけて、にもつがいまにもはこからおちてしまいそうです。)."
    },
    {
      "id": "mnn-43-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Hết giấy in rồi, để tôi chạy xuống kho tầng một lấy một xấp mới lên ngay nhé.): コピー用紙が切れたので、一階の倉庫から新しい束を持って[___]。",
      "answer": "きますね",
      "acceptedAnswers": [
        "きますね"
      ],
      "explanation": "Đáp án là「きますね」— Giúp bạn buột miệng nhận xét trực giác ngay khi nhìn dáng vẻ bên ngoài (\"món này trông ngon thế\", \"trời sắp đổ mưa rồi\"), và báo nhanh cho người ở nhà biết mình chạy ra ngoài làm việc gì rồi quay lại ngay."
    },
    {
      "id": "mnn-43-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Mấy chiếc bánh sừng bò mới nướng bày trong tủ kính cái nào trông cũng giòn rụm ngon mắt ghê.):",
      "options": [
        "並んだ焼きたての",
        "どれも",
        "サクサクで美味しそうですね。",
        "ショーケースに",
        "クロワッサンが、"
      ],
      "answer": "ショーケースに並んだ焼きたてのクロワッサンが、どれもサクサクで美味しそうですね。",
      "explanation": "Câu hoàn chỉnh:「ショーケースに並んだ焼きたてのクロワッサンが、どれもサクサクで美味しそうですね。」(しょーけーすにならんだやきたてのくろわっさんが、どれもさくさくでおいしそうですね。)."
    },
    {
      "id": "mnn-43-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「そうだ（様態）・てくる」chủ yếu dùng để làm gì?",
      "options": [
        "Khoanh vùng chủ đề bàn luận hay nghiên cứu (〜について・〜に関して)",
        "Nhờ vả, chỉ dẫn người khác làm một việc lịch sự (〜てください)",
        "Tổng kết kết cục đáng tiếc sau chuỗi dài trăn trở hoặc thành quả sau quá trình cân nhắc (〜あげく・〜末に)",
        "Đoán nhanh qua dáng vẻ, biểu hiện nhìn thấy trước mắt (〜そうだ)"
      ],
      "answer": "Đoán nhanh qua dáng vẻ, biểu hiện nhìn thấy trước mắt (〜そうだ)",
      "explanation": "Giúp bạn buột miệng nhận xét trực giác ngay khi nhìn dáng vẻ bên ngoài (\"món này trông ngon thế\", \"trời sắp đổ mưa rồi\"), và báo nhanh cho người ở nhà biết mình chạy ra ngoài làm việc gì rồi quay lại ngay."
    },
    {
      "id": "mnn-43-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Dây buộc tuột ra rồi, đống đồ trông chừng sắp rơi tuột khỏi thùng đến nơi.): 紐がほどけて、荷物が今にも箱から落ちてしまい[___]。",
      "answer": "そうです",
      "acceptedAnswers": [
        "そうです"
      ],
      "explanation": "Cụm cần điền là「そうです」. いい→よさそう, ない→なさそう. Phân biệt với thể thường + そうだ để truyền tin nghe được."
    },
    {
      "id": "mnn-43-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Hết giấy in rồi, để tôi chạy xuống kho tầng một lấy một xấp mới lên ngay nhé.):",
      "options": [
        "コピー用紙が",
        "持ってきますね。",
        "一階の倉庫から",
        "新しい束を",
        "切れたので、"
      ],
      "answer": "コピー用紙が切れたので、一階の倉庫から新しい束を持ってきますね。",
      "explanation": "Câu hoàn chỉnh:「コピー用紙が切れたので、一階の倉庫から新しい束を持ってきますね。」(こぴーようしがきれたので、いっかいのそうこからあたらしいたばをもってきますね。)."
    }
  ],
  "mnn-44": [
    {
      "id": "mnn-44-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Tối qua mải chơi game quá khuya nên sáng nay tôi chẳng nghe thấy tiếng báo thức đâu.): 昨夜は深夜までゲームをやり(___ )、今朝は目覚ましが聞こえませんでした。",
      "options": [
        "すぎて",
        "いたします",
        "担当させて",
        "やすい"
      ],
      "answer": "すぎて",
      "explanation": "Dùng để than phiền khi làm việc gì đó hơi quá đà gây bất tiện, nhận xét một món đồ hay công việc dễ dùng hay khó dùng, nói mình chủ động điều chỉnh thứ gì đó, và chốt món khi gọi đồ ăn hay mua sắm."
    },
    {
      "id": "mnn-44-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Vỉa hè trước ga hễ trời mưa là rất dễ trơn trượt, bạn đi đứng cẩn thận nhé.\"?",
      "options": [
        "つけて歩いてください。歩道は雨の日になると滑りやすいので、気をこの駅前の",
        "滑りやすいので、気を歩道は雨の日になるとつけて歩いてください。この駅前の",
        "滑りやすいので、気をつけて歩いてください。歩道は雨の日になるとこの駅前の",
        "この駅前の歩道は雨の日になると滑りやすいので、気をつけて歩いてください。"
      ],
      "answer": "この駅前の歩道は雨の日になると滑りやすいので、気をつけて歩いてください。",
      "explanation": "Trật tự tự nhiên là「この駅前の歩道は雨の日になると滑りやすいので、気をつけて歩いてください。」(このえきまえのほどうはあめのひになるとすべりやすいので、きをつけてあるいてください。)."
    },
    {
      "id": "mnn-44-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Ngoài đường ồn quá khó nghe tiếng nên tôi đã vặn âm lượng tivi to lên một chút.): 外が騒がしくて声が聞き取りにくいので、テレビの音を少し大き[___]。",
      "answer": "くしました",
      "acceptedAnswers": [
        "くしました"
      ],
      "explanation": "Đáp án là「くしました」— Dùng để than phiền khi làm việc gì đó hơi quá đà gây bất tiện, nhận xét một món đồ hay công việc dễ dùng hay khó dùng, nói mình chủ động điều chỉnh thứ gì đó, và chốt món khi gọi đồ ăn hay mua sắm."
    },
    {
      "id": "mnn-44-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Tối qua mải chơi game quá khuya nên sáng nay tôi chẳng nghe thấy tiếng báo thức đâu.):",
      "options": [
        "聞こえませんでした。",
        "やりすぎて、",
        "ゲームを",
        "今朝は目覚ましが",
        "昨夜は深夜まで"
      ],
      "answer": "昨夜は深夜までゲームをやりすぎて、今朝は目覚ましが聞こえませんでした。",
      "explanation": "Câu hoàn chỉnh:「昨夜は深夜までゲームをやりすぎて、今朝は目覚ましが聞こえませんでした。」(さくやはしんやまでげーむをやりすぎて、けさはめざましがきこえませんでした。)."
    },
    {
      "id": "mnn-44-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「すぎる・やすい・にくい・くする・にする」chủ yếu dùng để làm gì?",
      "options": [
        "Chê việc gì quá mức cho phép hoặc đánh giá độ dễ/khó thao tác (〜すぎる・〜やすい／にくい)",
        "Cảnh báo nguy cơ, rủi ro xấu có khả năng xảy ra nếu không ngăn chặn (〜おそれがある・〜かねない)",
        "Xin phép thực hiện hoặc nhắc nhở quy định cấm đoán (〜てもいい・〜てはいけない)",
        "Nêu sự biến thiên tùy điều kiện hoặc dẫn nguồn thông tin tin cậy (〜によって・〜によると)"
      ],
      "answer": "Chê việc gì quá mức cho phép hoặc đánh giá độ dễ/khó thao tác (〜すぎる・〜やすい／にくい)",
      "explanation": "Dùng để than phiền khi làm việc gì đó hơi quá đà gây bất tiện, nhận xét một món đồ hay công việc dễ dùng hay khó dùng, nói mình chủ động điều chỉnh thứ gì đó, và chốt món khi gọi đồ ăn hay mua sắm."
    },
    {
      "id": "mnn-44-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Vỉa hè trước ga hễ trời mưa là rất dễ trơn trượt, bạn đi đứng cẩn thận nhé.): この駅前の歩道は雨の日になると滑り[___]ので、気をつけて歩いてください。",
      "answer": "やすい",
      "acceptedAnswers": [
        "やすい"
      ],
      "explanation": "Cụm cần điền là「やすい」. Tính từ い bỏ い trước すぎる; tính từ な bỏ な."
    },
    {
      "id": "mnn-44-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Ngoài đường ồn quá khó nghe tiếng nên tôi đã vặn âm lượng tivi to lên một chút.):",
      "options": [
        "聞き取りに",
        "テレビの音を",
        "外が騒がしくて声が",
        "少し大きくしました。",
        "くいので、"
      ],
      "answer": "外が騒がしくて声が聞き取りにくいので、テレビの音を少し大きくしました。",
      "explanation": "Câu hoàn chỉnh:「外が騒がしくて声が聞き取りにくいので、テレビの音を少し大きくしました。」(そとがさわがしくてこえがききとりにくいので、てれびのおとをすこしおおきくしました。)."
    }
  ],
  "mnn-45": [
    {
      "id": "mnn-45-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Trường hợp đến muộn quá mười lăm phút so với giờ hẹn, vui lòng gọi điện báo trước giúp chúng tôi.): 予約時間に十五分以上遅れる(___ )は、必ず事前にお電話でご連絡ください。",
      "options": [
        "てみます",
        "予定",
        "場合",
        "ています"
      ],
      "answer": "場合",
      "explanation": "Dùng khi đặt ra quy trình xử lý dự phòng cho từng tình huống bất trắc (\"trường hợp gặp sự cố thì làm thế này\"), và bộc lộ sự hụt hẫng, bất mãn khi mọi công sức bỏ ra lại cho kết quả ngược hẳn kỳ vọng."
    },
    {
      "id": "mnn-45-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Xếp hàng từ sáng mấy tiếng đồng hồ mới mua được vé, thế mà đùng cái có việc gấp chẳng đi xem nổi.\"?",
      "options": [
        "朝から何時間も並んでチケットを取ったのに、急な仕事で行けなくなりました。",
        "急な仕事で行けなくなりました。取ったのに、朝から何時間も並んでチケットを",
        "急な仕事で行けなくなりました。取ったのに、何時間も朝から並んでチケットを",
        "何時間も朝から取ったのに、急な仕事で行けなくなりました。並んでチケットを"
      ],
      "answer": "朝から何時間も並んでチケットを取ったのに、急な仕事で行けなくなりました。",
      "explanation": "Trật tự tự nhiên là「朝から何時間も並んでチケットを取ったのに、急な仕事で行けなくなりました。」(あさからなんじかんもならんでちけっとをとったのに、きゅうなしごとでいけなくなりました。)."
    },
    {
      "id": "mnn-45-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Hôm qua mới dọn dẹp kỹ càng đến thế, vậy mà lũ trẻ nghịch một lúc lại bày bừa ra hết cả.): 昨日はあんなに丁寧に掃除した[___]、子どもたちが遊んでまた散らかっています。",
      "answer": "のに",
      "acceptedAnswers": [
        "のに"
      ],
      "explanation": "Đáp án là「のに」— Dùng khi đặt ra quy trình xử lý dự phòng cho từng tình huống bất trắc (\"trường hợp gặp sự cố thì làm thế này\"), và bộc lộ sự hụt hẫng, bất mãn khi mọi công sức bỏ ra lại cho kết quả ngược hẳn kỳ vọng."
    },
    {
      "id": "mnn-45-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Trường hợp đến muộn quá mười lăm phút so với giờ hẹn, vui lòng gọi điện báo trước giúp chúng tôi.):",
      "options": [
        "予約時間に",
        "お電話でご連絡ください。",
        "必ず事前に",
        "十五分以上遅れる場合は、"
      ],
      "answer": "予約時間に十五分以上遅れる場合は、必ず事前にお電話でご連絡ください。",
      "explanation": "Câu hoàn chỉnh:「予約時間に十五分以上遅れる場合は、必ず事前にお電話でご連絡ください。」(よやくじかんにじゅうごふんいじょうおくれるばあいは、かならずじぜんにおでんわでごれんらくください。)."
    },
    {
      "id": "mnn-45-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「場合・のに」chủ yếu dùng để làm gì?",
      "options": [
        "Đối chiếu với mốc so sánh hoặc thay thế, bù đắp qua lại giữa hai việc (〜に比べて・〜代わりに)",
        "Kể chuỗi hành động nối tiếp hoặc nhấn mạnh thứ tự trước–sau (〜て・〜てから)",
        "Đặt trước kịch bản xử lý cho một tình huống giả định cụ thể (〜場合)",
        "Từ chối khéo léo, nhã nhặn vì vượt quá thẩm quyền hoặc không thể đáp ứng (〜かねる)"
      ],
      "answer": "Đặt trước kịch bản xử lý cho một tình huống giả định cụ thể (〜場合)",
      "explanation": "Dùng khi đặt ra quy trình xử lý dự phòng cho từng tình huống bất trắc (\"trường hợp gặp sự cố thì làm thế này\"), và bộc lộ sự hụt hẫng, bất mãn khi mọi công sức bỏ ra lại cho kết quả ngược hẳn kỳ vọng."
    },
    {
      "id": "mnn-45-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Xếp hàng từ sáng mấy tiếng đồng hồ mới mua được vé, thế mà đùng cái có việc gấp chẳng đi xem nổi.): 朝から何時間も並んでチケットを取った[___]、急な仕事で行けなくなりました。",
      "answer": "のに",
      "acceptedAnswers": [
        "のに"
      ],
      "explanation": "Cụm cần điền là「のに」. N／Aな trước のに dùng なのに; không nhầm với のに chỉ công dụng."
    },
    {
      "id": "mnn-45-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Hôm qua mới dọn dẹp kỹ càng đến thế, vậy mà lũ trẻ nghịch một lúc lại bày bừa ra hết cả.):",
      "options": [
        "昨日はあんなに",
        "掃除したのに、",
        "遊んでまた散らかっています。",
        "丁寧に",
        "子どもたちが"
      ],
      "answer": "昨日はあんなに丁寧に掃除したのに、子どもたちが遊んでまた散らかっています。",
      "explanation": "Câu hoàn chỉnh:「昨日はあんなに丁寧に掃除したのに、子どもたちが遊んでまた散らかっています。」(きのうはあんなにていねいにそうじしたのに、こどもたちがあそんでまたちらかっています。)."
    }
  ],
  "mnn-46": [
    {
      "id": "mnn-46-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Đúng lúc tôi vừa chuẩn bị bấm gửi bản báo cáo qua email đây.): ちょうどこれから報告書をメールで送る(___ )でした。",
      "options": [
        "ところ",
        "しか",
        "たら",
        "おいてください"
      ],
      "answer": "ところ",
      "explanation": "Giúp bạn báo chính xác tiến độ ngay tại thời điểm nói (sắp làm, đang làm hay vừa xong tức thì), chia sẻ cảm giác việc gì đó mới xảy ra gần đây thôi, và khẳng định suy luận hợp logic dựa trên lịch trình hay căn cứ rõ ràng."
    },
    {
      "id": "mnn-46-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Mới sang Nhật từ tháng trước thôi nên tôi vẫn chưa quen cách đổi tuyến tàu điện.\"?",
      "options": [
        "まだ電車の乗り換えに先月日本に来たばかりなので、慣れていません。",
        "先月日本に来たばかりなので、まだ電車の乗り換えに慣れていません。",
        "先月日本にまだ電車の来たばかりなので、乗り換えに慣れていません。",
        "来たばかりなので、先月日本に乗り換えにまだ電車の慣れていません。"
      ],
      "answer": "先月日本に来たばかりなので、まだ電車の乗り換えに慣れていません。",
      "explanation": "Trật tự tự nhiên là「先月日本に来たばかりなので、まだ電車の乗り換えに慣れていません。」(せんげつにほんにきたばかりなので、まだでんしゃののりかえになれていません。)."
    },
    {
      "id": "mnn-46-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Tối qua rõ ràng tôi nhớ đã đặt chìa khóa ngay trên bàn, vậy mà giờ tìm mãi chẳng thấy đâu.): 昨日の夜、机の上にしっかり鍵を置いた[___]なのに、見当たりません。",
      "answer": "はず",
      "acceptedAnswers": [
        "はず"
      ],
      "explanation": "Đáp án là「はず」— Giúp bạn báo chính xác tiến độ ngay tại thời điểm nói (sắp làm, đang làm hay vừa xong tức thì), chia sẻ cảm giác việc gì đó mới xảy ra gần đây thôi, và khẳng định suy luận hợp logic dựa trên lịch trình hay căn cứ rõ ràng."
    },
    {
      "id": "mnn-46-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Đúng lúc tôi vừa chuẩn bị bấm gửi bản báo cáo qua email đây.):",
      "options": [
        "メールで送ると",
        "ころでした。",
        "報告書を",
        "ちょうどこれから"
      ],
      "answer": "ちょうどこれから報告書をメールで送るところでした。",
      "explanation": "Câu hoàn chỉnh:「ちょうどこれから報告書をメールで送るところでした。」(ちょうどこれからほうこくしょをめーるでおくるところでした。)."
    },
    {
      "id": "mnn-46-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ところ・ばかり・はず」chủ yếu dùng để làm gì?",
      "options": [
        "Khuyên can đừng làm việc gì (〜ないでください)",
        "Khuyên kinh nghiệm thiết thực hoặc nhắc chuẩn mực đạo lý đáng phải làm (〜ことだ・〜べきだ)",
        "Diễn tả cảm giác thể chất hay tâm trạng dâng trào đến mức không chịu nổi (〜てたまらない・〜てしょうがない)",
        "Báo đúng khoảnh khắc hành động sắp diễn ra, đang dở tay hoặc vừa dứt (〜ところ)"
      ],
      "answer": "Báo đúng khoảnh khắc hành động sắp diễn ra, đang dở tay hoặc vừa dứt (〜ところ)",
      "explanation": "Giúp bạn báo chính xác tiến độ ngay tại thời điểm nói (sắp làm, đang làm hay vừa xong tức thì), chia sẻ cảm giác việc gì đó mới xảy ra gần đây thôi, và khẳng định suy luận hợp logic dựa trên lịch trình hay căn cứ rõ ràng."
    },
    {
      "id": "mnn-46-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Mới sang Nhật từ tháng trước thôi nên tôi vẫn chưa quen cách đổi tuyến tàu điện.): 先月日本に来た[___]なので、まだ電車の乗り換えに慣れていません。",
      "answer": "ばかり",
      "acceptedAnswers": [
        "ばかり"
      ],
      "explanation": "Cụm cần điền là「ばかり」. Nのはず／Aなはず; たばかり không bắt buộc chỉ sự việc vài giây trước."
    },
    {
      "id": "mnn-46-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Tối qua rõ ràng tôi nhớ đã đặt chìa khóa ngay trên bàn, vậy mà giờ tìm mãi chẳng thấy đâu.):",
      "options": [
        "しっかり鍵を",
        "ずなのに、",
        "置いたは",
        "昨日の夜、机の上に",
        "見当たりません。"
      ],
      "answer": "昨日の夜、机の上にしっかり鍵を置いたはずなのに、見当たりません。",
      "explanation": "Câu hoàn chỉnh:「昨日の夜、机の上にしっかり鍵を置いたはずなのに、見当たりません。」(きのうのよる、つくえのうえにしっかりかぎをおいたはずなのに、みあたりません。)."
    }
  ],
  "mnn-47": [
    {
      "id": "mnn-47-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Theo tin tức thời sự thì nghe nói từ tháng sau tiền điện sẽ tăng nhẹ đấy.): ニュースによると、来月から電気料金が少し値上がりする(___ )。",
      "options": [
        "てしまいました",
        "あとで",
        "ほうがいい",
        "そうです"
      ],
      "answer": "そうです",
      "explanation": "Dùng khi thuật lại thông tin bạn nghe ngóng, đọc được từ báo đài hay lời người khác mà không tự bịa ra, và đưa ra nhận định có cơ sở sau khi tự mình quan sát các dấu hiệu xung quanh."
    },
    {
      "id": "mnn-47-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Thấy ngoài cửa ra vào dựng mấy chiếc ô ướt sũng, có vẻ ngoài trời đang mưa rồi.\"?",
      "options": [
        "玄関に濡れた傘が置いてあるので、降っているようです。外は雨が何本も",
        "降っているようです。置いてあるので、外は雨が玄関に濡れた傘が何本も",
        "玄関に濡れた傘が何本も置いてあるので、外は雨が降っているようです。",
        "降っているようです。玄関に濡れた傘が外は雨が置いてあるので、何本も"
      ],
      "answer": "玄関に濡れた傘が何本も置いてあるので、外は雨が降っているようです。",
      "explanation": "Trật tự tự nhiên là「玄関に濡れた傘が何本も置いてあるので、外は雨が降っているようです。」(げんかんにぬれたかさがなんぼんもおいてあるので、そとはあめがふっているようです。)."
    },
    {
      "id": "mnn-47-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Anh Yamada từ nãy cứ liếc đồng hồ suốt, coi bộ anh ấy sắp có lịch hẹn tiếp theo rồi.): 山田さん、さっきから何度も腕時計を気にしているし、次の予定がある[___]ね。",
      "answer": "ようです",
      "acceptedAnswers": [
        "ようです"
      ],
      "explanation": "Đáp án là「ようです」— Dùng khi thuật lại thông tin bạn nghe ngóng, đọc được từ báo đài hay lời người khác mà không tự bịa ra, và đưa ra nhận định có cơ sở sau khi tự mình quan sát các dấu hiệu xung quanh."
    },
    {
      "id": "mnn-47-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Theo tin tức thời sự thì nghe nói từ tháng sau tiền điện sẽ tăng nhẹ đấy.):",
      "options": [
        "電気料金が",
        "少し値上が",
        "よると、来月から",
        "ニュースに",
        "りするそうです。"
      ],
      "answer": "ニュースによると、来月から電気料金が少し値上がりするそうです。",
      "explanation": "Câu hoàn chỉnh:「ニュースによると、来月から電気料金が少し値上がりするそうです。」(にゅーすによると、らいげつからでんきりょうきんがすこしねあがりするそうです。)."
    },
    {
      "id": "mnn-47-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「そうだ（伝聞）・ようだ」chủ yếu dùng để làm gì?",
      "options": [
        "Khẳng định suy luận chắc chắn gần như tuyệt đối (〜に違いない・〜に決まっている)",
        "Nói về kỹ năng có thể làm và sở thích cá nhân (〜ことができる・趣味は〜ことです)",
        "Nhận xét xu hướng dễ mắc lỗi hoặc dấu hiệu chớm xuất hiện (〜がち・〜気味)",
        "Thuật lại tin tức nghe ngóng từ nguồn khác một cách khách quan (〜そうだ)"
      ],
      "answer": "Thuật lại tin tức nghe ngóng từ nguồn khác một cách khách quan (〜そうだ)",
      "explanation": "Dùng khi thuật lại thông tin bạn nghe ngóng, đọc được từ báo đài hay lời người khác mà không tự bịa ra, và đưa ra nhận định có cơ sở sau khi tự mình quan sát các dấu hiệu xung quanh."
    },
    {
      "id": "mnn-47-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Thấy ngoài cửa ra vào dựng mấy chiếc ô ướt sũng, có vẻ ngoài trời đang mưa rồi.): 玄関に濡れた傘が何本も置いてあるので、外は雨が降っている[___]。",
      "answer": "ようです",
      "acceptedAnswers": [
        "ようです"
      ],
      "explanation": "Cụm cần điền là「ようです」. Truyền tin giữ だ sau danh từ: 休みだそうです; vẻ bề ngoài dùng dạng nối khác."
    },
    {
      "id": "mnn-47-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Anh Yamada từ nãy cứ liếc đồng hồ suốt, coi bộ anh ấy sắp có lịch hẹn tiếp theo rồi.):",
      "options": [
        "腕時計を気に",
        "さっきから何度も",
        "あるようですね。",
        "しているし、次の予定が",
        "山田さん、"
      ],
      "answer": "山田さん、さっきから何度も腕時計を気にしているし、次の予定があるようですね。",
      "explanation": "Câu hoàn chỉnh:「山田さん、さっきから何度も腕時計を気にしているし、次の予定があるようですね。」(やまださん、さっきからなんどもうでどけいをきにしているし、つぎのよていがあるようですね。)."
    }
  ],
  "mnn-48": [
    {
      "id": "mnn-48-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Để cậu nhân viên mới cứng cáp hơn, buổi thuyết trình tới tôi định giao cho cậu ấy tự đứng ra phụ trách thử.): 新人の成長のために、今度のプレゼンは彼に(___ )みようと思います。",
      "options": [
        "ばいい",
        "のを",
        "担当させて",
        "という意味"
      ],
      "answer": "担当させて",
      "explanation": "Dùng khi kể chuyện người lớn giao việc, ép buộc hay tạo điều kiện cho người dưới làm gì (cho con ăn rau, cho nhân viên nghỉ sớm), và dùng させていただく để xin phép lịch sự bậc cao khi muốn làm một việc cần sự đồng ý của cấp trên."
    },
    {
      "id": "mnn-48-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Con gái đang học tiểu học thích thử lắm, nên chuyến cắm trại cuối tuần này tôi sẽ cho bé tự nhóm lửa.\"?",
      "options": [
        "っているので、週末のキャンプでは経験させます。小学生の娘がやりたが火起こしを",
        "小学生の娘がやりたが経験させます。週末のキャンプではっているので、火起こしを",
        "小学生の娘がやりたが週末のキャンプではっているので、経験させます。火起こしを",
        "小学生の娘がやりたがっているので、週末のキャンプでは火起こしを経験させます。"
      ],
      "answer": "小学生の娘がやりたがっているので、週末のキャンプでは火起こしを経験させます。",
      "explanation": "Trật tự tự nhiên là「小学生の娘がやりたがっているので、週末のキャンプでは火起こしを経験させます。」(しょうがくせいのむすめがやりたがっているので、しゅうまつのきゃんぷではひおこしをけいけんさせます。)."
    },
    {
      "id": "mnn-48-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Vì sức khỏe không được tốt nên buổi tập huấn chiều nay xin phép cho tôi được vắng mặt có được không ạ?): 体調が優れないため、午後の研修は欠席[___]。",
      "answer": "させていただけないでしょうか",
      "acceptedAnswers": [
        "させていただけないでしょうか"
      ],
      "explanation": "Đáp án là「させていただけないでしょうか」— Dùng khi kể chuyện người lớn giao việc, ép buộc hay tạo điều kiện cho người dưới làm gì (cho con ăn rau, cho nhân viên nghỉ sớm), và dùng させていただく để xin phép lịch sự bậc cao khi muốn làm một việc cần sự đồng ý của cấp trên."
    },
    {
      "id": "mnn-48-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Để cậu nhân viên mới cứng cáp hơn, buổi thuyết trình tới tôi định giao cho cậu ấy tự đứng ra phụ trách thử.):",
      "options": [
        "思います。",
        "今度の",
        "新人の成長のために、",
        "担当させてみようと",
        "プレゼンは彼に"
      ],
      "answer": "新人の成長のために、今度のプレゼンは彼に担当させてみようと思います。",
      "explanation": "Câu hoàn chỉnh:「新人の成長のために、今度のプレゼンは彼に担当させてみようと思います。」(しんじんのせいちょうのために、こんどのぷれぜんはかれにたんとうさせてみようとおもいます。)."
    },
    {
      "id": "mnn-48-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「使役形・させていただく」chủ yếu dùng để làm gì?",
      "options": [
        "Gạt đi vì hoàn cảnh không cho phép hoặc nhấn mạnh sự chênh lệch trái hẳn mức tưởng tượng (〜どころではない・〜どころか)",
        "Kể kinh nghiệm từng trải và liệt kê vài hoạt động tiêu biểu (〜たことがある・〜たり〜たりする)",
        "Yêu cầu, giao nhiệm vụ hoặc cho phép người khác thực hiện hành động (Thể sai khiến)",
        "Định nghĩa khái niệm hay chốt lại ý nghĩa thực sự của sự việc (〜というのは・〜ということだ)"
      ],
      "answer": "Yêu cầu, giao nhiệm vụ hoặc cho phép người khác thực hiện hành động (Thể sai khiến)",
      "explanation": "Dùng khi kể chuyện người lớn giao việc, ép buộc hay tạo điều kiện cho người dưới làm gì (cho con ăn rau, cho nhân viên nghỉ sớm), và dùng させていただく để xin phép lịch sự bậc cao khi muốn làm một việc cần sự đồng ý của cấp trên."
    },
    {
      "id": "mnn-48-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Con gái đang học tiểu học thích thử lắm, nên chuyến cắm trại cuối tuần này tôi sẽ cho bé tự nhóm lửa.): 小学生の娘がやりたがっているので、週末のキャンプでは火起こしを[___]。",
      "answer": "経験させます",
      "acceptedAnswers": [
        "経験させます"
      ],
      "explanation": "Cụm cần điền là「経験させます」. Người bị sai khiến đi với に／を tùy động từ và cấu trúc; không mặc định luôn mang nghĩa ép buộc."
    },
    {
      "id": "mnn-48-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Vì sức khỏe không được tốt nên buổi tập huấn chiều nay xin phép cho tôi được vắng mặt có được không ạ?):",
      "options": [
        "研修は",
        "体調が",
        "欠席させていただけないでしょうか。",
        "午後の",
        "優れないため、"
      ],
      "answer": "体調が優れないため、午後の研修は欠席させていただけないでしょうか。",
      "explanation": "Câu hoàn chỉnh:「体調が優れないため、午後の研修は欠席させていただけないでしょうか。」(たいちょうがすぐれないため、ごごのけんしゅうはけっせきさせていただけないでしょうか。)."
    }
  ],
  "mnn-49": [
    {
      "id": "mnn-49-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Giám đốc hiện đang trò chuyện cùng khách quý ở phòng bên cạnh ạ.): 社長はただいま別室で来賓の方と(___ )。",
      "options": [
        "させていただけないでしょうか",
        "お話しになっていらっしゃいます",
        "お召し上がりになりますか",
        "ていただけませんか"
      ],
      "answer": "お話しになっていらっしゃいます",
      "explanation": "Dùng khi nói về hành động của khách hàng, sếp, thầy cô hay người lớn tuổi để bày tỏ sự kính trọng — thay vì dùng động từ thường thì nâng cấp cách diễn đạt lên trang nhã, giữ đúng khoảng cách lễ phép."
    },
    {
      "id": "mnn-49-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Chúng tôi có chuẩn bị sẵn cà phê nóng, quý khách có dùng thêm một tách không ạ?\"?",
      "options": [
        "りになりますか。ご用意いたしましたが、お召し上が温かいコーヒーを",
        "ご用意いたしましたが、お召し上がりになりますか。温かいコーヒーを",
        "なりますか。りにお召し上がご用意いたしましたが、温かいコーヒーを",
        "温かいコーヒーをご用意いたしましたが、お召し上がりになりますか。"
      ],
      "answer": "温かいコーヒーをご用意いたしましたが、お召し上がりになりますか。",
      "explanation": "Trật tự tự nhiên là「温かいコーヒーをご用意いたしましたが、お召し上がりになりますか。」(あたたかいこーひーをごよういいたしましたが、おめしあがりになりますか。)."
    },
    {
      "id": "mnn-49-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Hành lý có vẻ nặng, để nhân viên mang lên phòng hay quý khách muốn tự cầm ạ?): お荷物が重そうでしたら、係の者がお部屋まで[___]しますか、それともご自身で持たれますか。",
      "answer": "お運び",
      "acceptedAnswers": [
        "お運び"
      ],
      "explanation": "Đáp án là「お運び」— Dùng khi nói về hành động của khách hàng, sếp, thầy cô hay người lớn tuổi để bày tỏ sự kính trọng — thay vì dùng động từ thường thì nâng cấp cách diễn đạt lên trang nhã, giữ đúng khoảng cách lễ phép."
    },
    {
      "id": "mnn-49-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Giám đốc hiện đang trò chuyện cùng khách quý ở phòng bên cạnh ạ.):",
      "options": [
        "ただいま別室で来賓の",
        "なっていらっしゃいます。",
        "お話しに",
        "方と",
        "社長は"
      ],
      "answer": "社長はただいま別室で来賓の方とお話しになっていらっしゃいます。",
      "explanation": "Câu hoàn chỉnh:「社長はただいま別室で来賓の方とお話しになっていらっしゃいます。」(しゃちょうはただいまべっしつでらいひんのかたとおはなしになっていらっしゃいます。)."
    },
    {
      "id": "mnn-49-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「尊敬語・お〜になる・られる」chủ yếu dùng để làm gì?",
      "options": [
        "Nối ý kiên trì bất chấp khó khăn hoặc bổ sung thêm ưu/nhược điểm cùng chiều (それでも・その上)",
        "Nói về hành động của cấp trên, khách hàng hay người bề trên bằng động từ đặc biệt (いらっしゃいます・召し上がります)",
        "Trò chuyện gần gũi, suồng sã với bạn bè và người thân trong gia đình",
        "Tạm gác một yếu tố sang bên để tập trung bàn trọng tâm chính hoặc tách ngoại lệ (〜はともかく・〜は別として)"
      ],
      "answer": "Nói về hành động của cấp trên, khách hàng hay người bề trên bằng động từ đặc biệt (いらっしゃいます・召し上がります)",
      "explanation": "Dùng khi nói về hành động của khách hàng, sếp, thầy cô hay người lớn tuổi để bày tỏ sự kính trọng — thay vì dùng động từ thường thì nâng cấp cách diễn đạt lên trang nhã, giữ đúng khoảng cách lễ phép."
    },
    {
      "id": "mnn-49-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Chúng tôi có chuẩn bị sẵn cà phê nóng, quý khách có dùng thêm một tách không ạ?): 温かいコーヒーをご用意いたしましたが、[___]。",
      "answer": "お召し上がりになりますか",
      "acceptedAnswers": [
        "お召し上がりになりますか"
      ],
      "explanation": "Cụm cần điền là「お召し上がりになりますか」. Không dùng tôn kính ngữ để nâng hành động của chính mình khi nói với người ngoài."
    },
    {
      "id": "mnn-49-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Hành lý có vẻ nặng, để nhân viên mang lên phòng hay quý khách muốn tự cầm ạ?):",
      "options": [
        "お荷物が重そうでしたら、",
        "それとも",
        "ご自身で持たれますか。",
        "係の者がお部屋まで",
        "お運びしますか、"
      ],
      "answer": "お荷物が重そうでしたら、係の者がお部屋までお運びしますか、それともご自身で持たれますか。",
      "explanation": "Câu hoàn chỉnh:「お荷物が重そうでしたら、係の者がお部屋までお運びしますか、それともご自身で持たれますか。」(おにもつがおもそうでしたら、かかりのものがおへやまでおはこびしますか、それともごじしんでもたれますか。)."
    }
  ],
  "mnn-50": [
    {
      "id": "mnn-50-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Rất hân hạnh được gặp mặt lần đầu. Tôi tên là Yamamoto thuộc phòng Kinh doanh 2.): 初めてお目にかかります。営業二課の山本と申(___ )。",
      "options": [
        "経験させます",
        "やっておきます",
        "くしました",
        "します"
      ],
      "answer": "します",
      "explanation": "Là cách hạ thấp hành động của chính bản thân mình xuống một bậc khi thưa chuyện với khách hàng, đối tác hay cấp trên — giúp lời đề nghị giúp đỡ, lời giới thiệu hay câu trả lời nghe khiêm tốn, chuyên nghiệp và đáng tin cậy."
    },
    {
      "id": "mnn-50-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Về bản báo giá chi tiết, trong tuần này tôi xin phép ghé qua quý công ty để trình bày rõ hơn ạ.\"?",
      "options": [
        "詳しい見積書に御社へ伺ってご説明いたします。つきましては、今週中に",
        "伺ってご説明いたします。つきましては、詳しい見積書に御社へ今週中に",
        "詳しい見積書につきましては、今週中に御社へ伺ってご説明いたします。",
        "御社へ詳しい見積書につきましては、伺ってご説明いたします。今週中に"
      ],
      "answer": "詳しい見積書につきましては、今週中に御社へ伺ってご説明いたします。",
      "explanation": "Trật tự tự nhiên là「詳しい見積書につきましては、今週中に御社へ伺ってご説明いたします。」(くわしいみつもりしょにつきましては、こんしゅうじゅうにおんしゃへうかがってごせつめいいたします。)."
    },
    {
      "id": "mnn-50-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Chúng tôi xin phép gọi theo số thứ tự làm thủ tục tại quầy này, quý khách vui lòng chờ trong giây lát ạ.): こちらの窓口でお手続きの順番をお呼び[___]ので、少々お待ちくださいませ。",
      "answer": "いたします",
      "acceptedAnswers": [
        "いたします"
      ],
      "explanation": "Đáp án là「いたします」— Là cách hạ thấp hành động của chính bản thân mình xuống một bậc khi thưa chuyện với khách hàng, đối tác hay cấp trên — giúp lời đề nghị giúp đỡ, lời giới thiệu hay câu trả lời nghe khiêm tốn, chuyên nghiệp và đáng tin cậy."
    },
    {
      "id": "mnn-50-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Rất hân hạnh được gặp mặt lần đầu. Tôi tên là Yamamoto thuộc phòng Kinh doanh 2.):",
      "options": [
        "初めてお目に",
        "営業二課の",
        "申します。",
        "かかります。",
        "山本と"
      ],
      "answer": "初めてお目にかかります。営業二課の山本と申します。",
      "explanation": "Câu hoàn chỉnh:「初めてお目にかかります。営業二課の山本と申します。」(はじめておめにかかります。えいぎょうにかのやまもとともうします。)."
    },
    {
      "id": "mnn-50-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「謙譲語・お／ご〜する・ございます」chủ yếu dùng để làm gì?",
      "options": [
        "Chủ động đề nghị phục vụ hay làm giúp khách hàng một cách khiêm tốn (お／ご〜する・いたす)",
        "Liệt kê dồn dập những việc ngổn ngang hoặc gộp hai khía cạnh song hành (〜やら〜やら・〜も〜ば〜も)",
        "Kể chuyện bị ép buộc làm trái ý muốn hoặc tự nhiên dâng trào cảm xúc (〜させられる)",
        "Bày tỏ nhận định chủ quan một cách khéo léo hoặc thuật lại lời người khác (〜と思う・〜と言う)"
      ],
      "answer": "Chủ động đề nghị phục vụ hay làm giúp khách hàng một cách khiêm tốn (お／ご〜する・いたす)",
      "explanation": "Là cách hạ thấp hành động của chính bản thân mình xuống một bậc khi thưa chuyện với khách hàng, đối tác hay cấp trên — giúp lời đề nghị giúp đỡ, lời giới thiệu hay câu trả lời nghe khiêm tốn, chuyên nghiệp và đáng tin cậy."
    },
    {
      "id": "mnn-50-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Về bản báo giá chi tiết, trong tuần này tôi xin phép ghé qua quý công ty để trình bày rõ hơn ạ.): 詳しい見積書につきましては、今週中に御社へ伺ってご説明[___]。",
      "answer": "いたします",
      "acceptedAnswers": [
        "いたします"
      ],
      "explanation": "Cụm cần điền là「いたします」. Không hạ hành động của khách bằng khiêm nhường ngữ; dùng tôn kính ngữ cho phía khách."
    },
    {
      "id": "mnn-50-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Chúng tôi xin phép gọi theo số thứ tự làm thủ tục tại quầy này, quý khách vui lòng chờ trong giây lát ạ.):",
      "options": [
        "窓口でお手続きの",
        "順番を",
        "少々お待ちくださいませ。",
        "こちらの",
        "お呼びいたしますので、"
      ],
      "answer": "こちらの窓口でお手続きの順番をお呼びいたしますので、少々お待ちくださいませ。",
      "explanation": "Câu hoàn chỉnh:「こちらの窓口でお手続きの順番をお呼びいたしますので、少々お待ちくださいませ。」(こちらのまどぐちでおてつづきのじゅんばんをおよびいたしますので、しょうしょうおまちくださいませ。)."
    }
  ],
  "bridge-n3-01": [
    {
      "id": "bridge-n3-01-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Xem xong kết quả khám sức khỏe, tôi quyết định từ năm nay sẽ hạn chế rượu bia mỗi tối.): 健康診断の結果を見て、今年から毎晩お酒を控える(___ )。",
      "options": [
        "といっても",
        "だけでなく",
        "によると",
        "ことにしました"
      ],
      "answer": "ことにしました",
      "explanation": "Dùng khi bạn tự chốt một quyết định cho bản thân sau khi đắn đo, khi báo tin một sắp xếp từ công ty hay tập thể mà bạn phải theo, hoặc khi chia sẻ một nguyên tắc sống mình tự đặt ra và giữ đều đặn mỗi ngày."
    },
    {
      "id": "bridge-n3-01-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Theo điều động nhân sự, từ tháng sau tôi được chuyển sang làm ở chi nhánh Fukuoka.\"?",
      "options": [
        "人事異動により、来月から福岡支社へ転勤することになりました。",
        "福岡支社へより、来月から人事異動に転勤することになりました。",
        "より、来月から転勤することに福岡支社へ人事異動になりました。",
        "転勤することに人事異動により、来月から福岡支社へなりました。"
      ],
      "answer": "人事異動により、来月から福岡支社へ転勤することになりました。",
      "explanation": "Trật tự tự nhiên là「人事異動により、来月から福岡支社へ転勤することになりました。」(じんじいどうにより、らいげつからふくおかししゃへてんきんすることになりました。)."
    },
    {
      "id": "bridge-n3-01-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Để khỏi mỏi mắt, tôi tự đặt nguyên tắc hễ dùng máy tính một tiếng là nghỉ đúng năm phút.): 目が疲れないように、一時間パソコンを使ったら必ず五分休む[___]。",
      "answer": "ことにしています",
      "acceptedAnswers": [
        "ことにしています"
      ],
      "explanation": "Đáp án là「ことにしています」— Dùng khi bạn tự chốt một quyết định cho bản thân sau khi đắn đo, khi báo tin một sắp xếp từ công ty hay tập thể mà bạn phải theo, hoặc khi chia sẻ một nguyên tắc sống mình tự đặt ra và giữ đều đặn mỗi ngày."
    },
    {
      "id": "bridge-n3-01-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Xem xong kết quả khám sức khỏe, tôi quyết định từ năm nay sẽ hạn chế rượu bia mỗi tối.):",
      "options": [
        "しました。",
        "今年から毎晩お酒を",
        "控えることに",
        "健康診断の",
        "結果を見て、"
      ],
      "answer": "健康診断の結果を見て、今年から毎晩お酒を控えることにしました。",
      "explanation": "Câu hoàn chỉnh:「健康診断の結果を見て、今年から毎晩お酒を控えることにしました。」(けんこうしんだんのけっかをみて、ことしからまいばんおさけをひかえることにしました。)."
    },
    {
      "id": "bridge-n3-01-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ことにする・ことになる・ことにしている」chủ yếu dùng để làm gì?",
      "options": [
        "Chốt rõ khoảng kéo dài liên tục hoặc hạn chót phải xong trước mốc giờ (〜まで・〜までに)",
        "Dẫn dắt kết luận logic hoặc diễn giải lại khái niệm cho rõ nghĩa (したがって・すなわち)",
        "Gắn cả một cụm mô tả hành động/trạng thái vào trước danh từ để khoanh vùng chính xác đối tượng đang nhắc tới",
        "Chốt quyết định cá nhân hoặc thông báo quy định do tổ chức, hoàn cảnh sắp xếp (〜ことにする・〜ことになる)"
      ],
      "answer": "Chốt quyết định cá nhân hoặc thông báo quy định do tổ chức, hoàn cảnh sắp xếp (〜ことにする・〜ことになる)",
      "explanation": "Dùng khi bạn tự chốt một quyết định cho bản thân sau khi đắn đo, khi báo tin một sắp xếp từ công ty hay tập thể mà bạn phải theo, hoặc khi chia sẻ một nguyên tắc sống mình tự đặt ra và giữ đều đặn mỗi ngày."
    },
    {
      "id": "bridge-n3-01-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Theo điều động nhân sự, từ tháng sau tôi được chuyển sang làm ở chi nhánh Fukuoka.): 人事異動により、来月から福岡支社へ転勤する[___]。",
      "answer": "ことになりました",
      "acceptedAnswers": [
        "ことになりました"
      ],
      "explanation": "Cụm cần điền là「ことになりました」. Không dùng ことになる để khẳng định mọi quyết định là do người khác ép buộc."
    },
    {
      "id": "bridge-n3-01-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Để khỏi mỏi mắt, tôi tự đặt nguyên tắc hễ dùng máy tính một tiếng là nghỉ đúng năm phút.):",
      "options": [
        "目が",
        "一時間パソコンを",
        "疲れないように、",
        "使ったら必ず五分休むことに",
        "しています。"
      ],
      "answer": "目が疲れないように、一時間パソコンを使ったら必ず五分休むことにしています。",
      "explanation": "Câu hoàn chỉnh:「目が疲れないように、一時間パソコンを使ったら必ず五分休むことにしています。」(めがつかれないように、いちじかんぱそこんをつかったらかならずごふんやすむことにしています。)."
    }
  ],
  "bridge-n3-02": [
    {
      "id": "bridge-n3-02-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Gió sáng tối se lạnh hẳn rồi, không khí mùa thu cuối cùng cũng rõ nét dần lên.): 朝晩の風が冷たくなり、ようやく秋らしさが増し(___ )。",
      "options": [
        "てきました",
        "一方で",
        "ということ",
        "に対しても"
      ],
      "answer": "てきました",
      "explanation": "Giúp bạn kể lại một sự chuyển biến dài hơi theo dòng thời gian: những thay đổi dần dần xuất hiện từ trước cho tới lúc này, xu hướng sẽ còn tiếp diễn về sau, hoặc một khả năng/thói quen mới hình thành."
    },
    {
      "id": "bridge-n3-02-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Khi tỷ lệ sinh tiếp tục giảm, tình trạng thưa dân ở vùng quê từ nay chắc sẽ càng trầm trọng hơn.\"?",
      "options": [
        "過疎化はこれからなっていくでしょう。少子化が進むにさらに深刻につれて、地方の",
        "少子化が進むに過疎化はこれからさらに深刻になっていくでしょう。つれて、地方の",
        "なっていくでしょう。さらに深刻に過疎化はこれから少子化が進むにつれて、地方の",
        "少子化が進むにつれて、地方の過疎化はこれからさらに深刻になっていくでしょう。"
      ],
      "answer": "少子化が進むにつれて、地方の過疎化はこれからさらに深刻になっていくでしょう。",
      "explanation": "Trật tự tự nhiên là「少子化が進むにつれて、地方の過疎化はこれからさらに深刻になっていくでしょう。」(しょうしかがすすむにつれて、ちほうのかそかはこれからさらにしんこくになっていくでしょう。)."
    },
    {
      "id": "bridge-n3-02-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Nhờ chuyển sang đạp xe đi làm mà giờ leo dốc nhẹ tôi cũng không còn hụt hơi nữa.): 自転車通勤を始めたおかげで、少しの坂道でも息が切れない[___]。",
      "answer": "ようになりました",
      "acceptedAnswers": [
        "ようになりました"
      ],
      "explanation": "Đáp án là「ようになりました」— Giúp bạn kể lại một sự chuyển biến dài hơi theo dòng thời gian: những thay đổi dần dần xuất hiện từ trước cho tới lúc này, xu hướng sẽ còn tiếp diễn về sau, hoặc một khả năng/thói quen mới hình thành."
    },
    {
      "id": "bridge-n3-02-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Gió sáng tối se lạnh hẳn rồi, không khí mùa thu cuối cùng cũng rõ nét dần lên.):",
      "options": [
        "増してきました。",
        "風が",
        "冷たくなり、",
        "ようやく秋らしさが",
        "朝晩の"
      ],
      "answer": "朝晩の風が冷たくなり、ようやく秋らしさが増してきました。",
      "explanation": "Câu hoàn chỉnh:「朝晩の風が冷たくなり、ようやく秋らしさが増してきました。」(あさばんのかぜがつめたくなり、ようやくあきらしさがましてきました。)."
    },
    {
      "id": "bridge-n3-02-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「てくる・ていく・ようになる」chủ yếu dùng để làm gì?",
      "options": [
        "Diễn tả sự biến đổi tích lũy từ quá khứ tới hiện tại hoặc kéo tiếp về tương lai (〜てくる・〜ていく)",
        "Xác định hoàn cảnh, thời điểm xảy ra sự việc (〜とき)",
        "Thể hiện quyết tâm thầm kín không bao giờ làm lại hoặc cân nhắc phân vân (〜まい・〜ようか〜まいか)",
        "Thừa nhận nỗ lực hoặc thực tế ban đầu nhưng kết quả không được như kỳ vọng (〜ものの・〜ながらも)"
      ],
      "answer": "Diễn tả sự biến đổi tích lũy từ quá khứ tới hiện tại hoặc kéo tiếp về tương lai (〜てくる・〜ていく)",
      "explanation": "Giúp bạn kể lại một sự chuyển biến dài hơi theo dòng thời gian: những thay đổi dần dần xuất hiện từ trước cho tới lúc này, xu hướng sẽ còn tiếp diễn về sau, hoặc một khả năng/thói quen mới hình thành."
    },
    {
      "id": "bridge-n3-02-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Khi tỷ lệ sinh tiếp tục giảm, tình trạng thưa dân ở vùng quê từ nay chắc sẽ càng trầm trọng hơn.): 少子化が進むにつれて、地方の過疎化はこれからさらに深刻になっ[___]でしょう。",
      "answer": "ていく",
      "acceptedAnswers": [
        "ていく"
      ],
      "explanation": "Cụm cần điền là「ていく」. Phân biệt nghĩa thời gian với nghĩa di chuyển thực của くる／いく."
    },
    {
      "id": "bridge-n3-02-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Nhờ chuyển sang đạp xe đi làm mà giờ leo dốc nhẹ tôi cũng không còn hụt hơi nữa.):",
      "options": [
        "始めたおかげで、",
        "なりました。",
        "切れないように",
        "少しの坂道でも息が",
        "自転車通勤を"
      ],
      "answer": "自転車通勤を始めたおかげで、少しの坂道でも息が切れないようになりました。",
      "explanation": "Câu hoàn chỉnh:「自転車通勤を始めたおかげで、少しの坂道でも息が切れないようになりました。」(じてんしゃつうきんをはじめたおかげで、すこしのさかみちでもいきがきれないようになりました。)."
    }
  ],
  "bridge-n3-03": [
    {
      "id": "bridge-n3-03-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Đúng lúc định bước qua cửa soát vé thì tôi mới sực nhớ mình để quên thẻ tàu ở nhà.): 改札を(___ )瞬間に、定期券を家に忘れたことに気づきました。",
      "options": [
        "がち",
        "通ろうとした",
        "において",
        "その上"
      ],
      "answer": "通ろうとした",
      "explanation": "Dùng để kể khoảnh khắc \"vừa định làm thì chuyện kia ập tới\", phàn nàn ai đó cứng đầu không chịu nhúc nhích thử làm, hoặc chỉ thứ gì mới chớm bắt đầu hay đang làm dở dang."
    },
    {
      "id": "bridge-n3-03-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Dù có góp ý bao nhiêu lần đi nữa, anh ấy vẫn nhất quyết không chịu đổi cách làm của mình.\"?",
      "options": [
        "何度アドバイスを自分のやり方をしません。しても、彼は変えようと",
        "しても、彼はしません。自分のやり方を何度アドバイスを変えようと",
        "何度アドバイスをしても、彼は自分のやり方を変えようとしません。",
        "しても、彼はしません。何度アドバイスを自分のやり方を変えようと"
      ],
      "answer": "何度アドバイスをしても、彼は自分のやり方を変えようとしません。",
      "explanation": "Trật tự tự nhiên là「何度アドバイスをしても、彼は自分のやり方を変えようとしません。」(なんどあどばいすをしても、かれはじぶんのやりかたをかえようとしません。)."
    },
    {
      "id": "bridge-n3-03-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Trên bàn bếp vẫn còn nguyên tách hồng trà mới uống dở một nửa.): 台所のテーブルには、[___]の紅茶がそのまま置いてありました。",
      "answer": "飲みかけ",
      "acceptedAnswers": [
        "飲みかけ"
      ],
      "explanation": "Đáp án là「飲みかけ」— Dùng để kể khoảnh khắc \"vừa định làm thì chuyện kia ập tới\", phàn nàn ai đó cứng đầu không chịu nhúc nhích thử làm, hoặc chỉ thứ gì mới chớm bắt đầu hay đang làm dở dang."
    },
    {
      "id": "bridge-n3-03-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Đúng lúc định bước qua cửa soát vé thì tôi mới sực nhớ mình để quên thẻ tàu ở nhà.):",
      "options": [
        "忘れたことに",
        "改札を",
        "通ろうとした瞬間に、",
        "気づきました。",
        "定期券を家に"
      ],
      "answer": "改札を通ろうとした瞬間に、定期券を家に忘れたことに気づきました。",
      "explanation": "Câu hoàn chỉnh:「改札を通ろうとした瞬間に、定期券を家に忘れたことに気づきました。」(かいさつをとおろうとしたしゅんかんに、ていきけんをいえにわすれたことにきづきました。)."
    },
    {
      "id": "bridge-n3-03-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ようとする・ようとしない・かける」chủ yếu dùng để làm gì?",
      "options": [
        "Kể việc mình tự nguyện làm giúp ai đó (〜てあげる)",
        "Kể tình huống định bắt tay làm hoặc ai đó nhất quyết không chịu thử (〜ようとする・〜ようとしない)",
        "Nhấn mạnh sự việc vẫn diễn ra bất chấp điều kiện bất lợi sờ sờ trước mắt (〜にもかかわらず)",
        "Khẳng định hoặc phủ nhận danh tính, nghề nghiệp của ai đó (は〜です／ではありません)"
      ],
      "answer": "Kể tình huống định bắt tay làm hoặc ai đó nhất quyết không chịu thử (〜ようとする・〜ようとしない)",
      "explanation": "Dùng để kể khoảnh khắc \"vừa định làm thì chuyện kia ập tới\", phàn nàn ai đó cứng đầu không chịu nhúc nhích thử làm, hoặc chỉ thứ gì mới chớm bắt đầu hay đang làm dở dang."
    },
    {
      "id": "bridge-n3-03-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Dù có góp ý bao nhiêu lần đi nữa, anh ấy vẫn nhất quyết không chịu đổi cách làm của mình.): 何度アドバイスをしても、彼は自分のやり方を変え[___]。",
      "answer": "ようとしません",
      "acceptedAnswers": [
        "ようとしません"
      ],
      "explanation": "Cụm cần điền là「ようとしません」. かける không tự xác nhận hành động đã hoàn tất; dùng ngữ cảnh để phân biệt bắt đầu và bỏ dở."
    },
    {
      "id": "bridge-n3-03-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Trên bàn bếp vẫn còn nguyên tách hồng trà mới uống dở một nửa.):",
      "options": [
        "飲みかけの",
        "紅茶が",
        "台所の",
        "そのまま置いてありました。",
        "テーブルには、"
      ],
      "answer": "台所のテーブルには、飲みかけの紅茶がそのまま置いてありました。",
      "explanation": "Câu hoàn chỉnh:「台所のテーブルには、飲みかけの紅茶がそのまま置いてありました。」(だいどころのてーぶるには、のみかけのこうちゃがそのままおいてありました。)."
    }
  ],
  "bridge-n3-04": [
    {
      "id": "bridge-n3-04-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Từ tháng trước tôi bắt đầu tập giãn cơ và rèn thể lực nhẹ mười lăm phút mỗi sáng.): 先月から毎朝十五分だけ、ストレッチと軽い筋トレを(___ )。",
      "options": [
        "わけではない",
        "なくてはなりません",
        "やり始めました",
        "ていく"
      ],
      "answer": "やり始めました",
      "explanation": "Giúp bạn chia rõ từng chặng của một hành động: lúc mới khởi đầu từ tốn, lúc đột ngột bùng phát bất ngờ, quá trình kiên trì bám trụ và thời điểm dứt điểm hoàn toàn."
    },
    {
      "id": "bridge-n3-04-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Đúng lúc cả phòng họp đang im phăng phắc thì điện thoại ai đó tự dưng đổ chuông ầm lên.\"?",
      "options": [
        "鳴り出しました。静まり返ったところで、誰かのスマホが急に会議室が",
        "会議室が静まり返ったところで、誰かのスマホが急に鳴り出しました。",
        "鳴り出しました。ころで、誰かのスマホが急に静まり返ったと会議室が",
        "静まり返ったとスマホが急に鳴り出しました。ころで、誰かの会議室が"
      ],
      "answer": "会議室が静まり返ったところで、誰かのスマホが急に鳴り出しました。",
      "explanation": "Trật tự tự nhiên là「会議室が静まり返ったところで、誰かのスマホが急に鳴り出しました。」(かいぎしつがしずまりかえったところで、だれかのすまほがきゅうになりだしました。)."
    },
    {
      "id": "bridge-n3-04-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đọc cho hết cuốn tiểu thuyết dày cộp này ngốn của tôi tròn hai tuần lễ.): この分厚い小説を最後まで読み[___]のに、丸二週間かかりました。",
      "answer": "終わる",
      "acceptedAnswers": [
        "終わる"
      ],
      "explanation": "Đáp án là「終わる」— Giúp bạn chia rõ từng chặng của một hành động: lúc mới khởi đầu từ tốn, lúc đột ngột bùng phát bất ngờ, quá trình kiên trì bám trụ và thời điểm dứt điểm hoàn toàn."
    },
    {
      "id": "bridge-n3-04-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Từ tháng trước tôi bắt đầu tập giãn cơ và rèn thể lực nhẹ mười lăm phút mỗi sáng.):",
      "options": [
        "ストレッチと",
        "軽い筋トレを",
        "やり始めました。",
        "毎朝十五分だけ、",
        "先月から"
      ],
      "answer": "先月から毎朝十五分だけ、ストレッチと軽い筋トレをやり始めました。",
      "explanation": "Câu hoàn chỉnh:「先月から毎朝十五分だけ、ストレッチと軽い筋トレをやり始めました。」(せんげつからまいあさじゅうごふんだけ、すとれっちとかるいきんとれをやりはじめました。)."
    },
    {
      "id": "bridge-n3-04-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「始める・出す・続ける・終わる」chủ yếu dùng để làm gì?",
      "options": [
        "Trỏ trực tiếp món đồ theo khoảng cách xa gần với người nghe (これ・それ・あれ)",
        "Khẳng định quyết tâm theo đuổi tới cùng một khi đã tự chọn dấn thân (〜からには)",
        "Nêu thời điểm khởi phát từ tốn hoặc bùng phát bất ngờ (〜始める・〜出す)",
        "Đặt giả định \"nếu...\" hoặc hẹn sẽ làm việc tiếp theo ngay sau khi xong việc trước (〜たら)"
      ],
      "answer": "Nêu thời điểm khởi phát từ tốn hoặc bùng phát bất ngờ (〜始める・〜出す)",
      "explanation": "Giúp bạn chia rõ từng chặng của một hành động: lúc mới khởi đầu từ tốn, lúc đột ngột bùng phát bất ngờ, quá trình kiên trì bám trụ và thời điểm dứt điểm hoàn toàn."
    },
    {
      "id": "bridge-n3-04-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Đúng lúc cả phòng họp đang im phăng phắc thì điện thoại ai đó tự dưng đổ chuông ầm lên.): 会議室が静まり返ったところで、誰かのスマホが急に鳴り[___]。",
      "answer": "出しました",
      "acceptedAnswers": [
        "出しました"
      ],
      "explanation": "Cụm cần điền là「出しました」. Không phải mọi động từ đều kết hợp tự nhiên với cả bốn dạng; xét tính chất hành động."
    },
    {
      "id": "bridge-n3-04-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đọc cho hết cuốn tiểu thuyết dày cộp này ngốn của tôi tròn hai tuần lễ.):",
      "options": [
        "丸二週間かかりました。",
        "読み終わるのに、",
        "分厚い小説を",
        "この",
        "最後まで"
      ],
      "answer": "この分厚い小説を最後まで読み終わるのに、丸二週間かかりました。",
      "explanation": "Câu hoàn chỉnh:「この分厚い小説を最後まで読み終わるのに、丸二週間かかりました。」(このぶあついしょうせつをさいごまでよみおわるのに、まるにしゅうかんかかりました。)."
    }
  ],
  "bridge-n3-05": [
    {
      "id": "bridge-n3-05-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Tranh thủ lúc con đang ngủ trưa, tôi phơi luôn một lèo đống quần áo dồn từ sáng.): 子どもが昼寝をしている(___ )、溜まっていた洗濯物を一気に干しました。",
      "options": [
        "飲みかけ",
        "たびに",
        "ことになりました",
        "間に"
      ],
      "answer": "間に",
      "explanation": "Dùng khi phân biệt việc kéo dài suốt cả một khoảng thời gian với sự cố bất ngờ xen ngang vào giữa chừng, hoặc nhắc nhau tranh thủ làm ngay lúc điều kiện thuận lợi chưa trôi mất."
    },
    {
      "id": "bridge-n3-05-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Nhân lúc còn đang ở Nhật, tôi muốn đi trải nghiệm các suối nước nóng vùng Tohoku một chuyến.\"?",
      "options": [
        "日本に滞在しているうちに、一度は東北の温泉巡りをしてみたいです。",
        "してみたいです。温泉巡りを滞在しているうちに、日本に一度は東北の",
        "日本に滞在しているうちに、してみたいです。温泉巡りを一度は東北の",
        "滞在しているうちに、温泉巡りを日本にしてみたいです。一度は東北の"
      ],
      "answer": "日本に滞在しているうちに、一度は東北の温泉巡りをしてみたいです。",
      "explanation": "Trật tự tự nhiên là「日本に滞在しているうちに、一度は東北の温泉巡りをしてみたいです。」(にほんにたいざいしているうちに、いちどはとうほくのおんせんめぐりをしてみたいです。)."
    },
    {
      "id": "bridge-n3-05-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Tranh thủ lúc trời chưa kịp sập tối, mình dựng lều sớm cho xong đi nhé.): 外が暗くなら[___]、早めにテントを設営してしまいましょう。",
      "answer": "ないうちに",
      "acceptedAnswers": [
        "ないうちに"
      ],
      "explanation": "Đáp án là「ないうちに」— Dùng khi phân biệt việc kéo dài suốt cả một khoảng thời gian với sự cố bất ngờ xen ngang vào giữa chừng, hoặc nhắc nhau tranh thủ làm ngay lúc điều kiện thuận lợi chưa trôi mất."
    },
    {
      "id": "bridge-n3-05-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Tranh thủ lúc con đang ngủ trưa, tôi phơi luôn một lèo đống quần áo dồn từ sáng.):",
      "options": [
        "している間に、",
        "干しました。",
        "溜まっていた洗濯物を",
        "子どもが昼寝を",
        "一気に"
      ],
      "answer": "子どもが昼寝をしている間に、溜まっていた洗濯物を一気に干しました。",
      "explanation": "Câu hoàn chỉnh:「子どもが昼寝をしている間に、溜まっていた洗濯物を一気に干しました。」(こどもがひるねをしているあいだに、たまっていたせんたくものをいっきにほしました。)."
    },
    {
      "id": "bridge-n3-05-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「間・間に・うちに・ないうちに」chủ yếu dùng để làm gì?",
      "options": [
        "Chốt một điều kiện tối thiểu duy nhất để mọi việc suôn sẻ (〜さえ〜ば)",
        "Giải thích lý do, hoàn cảnh đằng sau câu nói hoặc hỏi thăm khi thấy biểu hiện khác lạ (〜んです)",
        "Chỉ hướng, xác định vị trí phòng ban hoặc địa điểm trên đường (ここ・そこ・あそこ・こちら)",
        "Phân biệt sự việc diễn ra suốt khoảng thời gian với sự kiện xen vào giữa lúc đó (〜間・〜間に)"
      ],
      "answer": "Phân biệt sự việc diễn ra suốt khoảng thời gian với sự kiện xen vào giữa lúc đó (〜間・〜間に)",
      "explanation": "Dùng khi phân biệt việc kéo dài suốt cả một khoảng thời gian với sự cố bất ngờ xen ngang vào giữa chừng, hoặc nhắc nhau tranh thủ làm ngay lúc điều kiện thuận lợi chưa trôi mất."
    },
    {
      "id": "bridge-n3-05-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Nhân lúc còn đang ở Nhật, tôi muốn đi trải nghiệm các suối nước nóng vùng Tohoku một chuyến.): 日本に滞在している[___]、一度は東北の温泉巡りをしてみたいです。",
      "answer": "うちに",
      "acceptedAnswers": [
        "うちに"
      ],
      "explanation": "Cụm cần điền là「うちに」. Nのうちに／Aなうちに; 間に không có nghĩa hành động kéo dài suốt cả khoảng."
    },
    {
      "id": "bridge-n3-05-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Tranh thủ lúc trời chưa kịp sập tối, mình dựng lều sớm cho xong đi nhé.):",
      "options": [
        "外が",
        "暗くならないうちに、",
        "早めに",
        "設営してしまいましょう。",
        "テントを"
      ],
      "answer": "外が暗くならないうちに、早めにテントを設営してしまいましょう。",
      "explanation": "Câu hoàn chỉnh:「外が暗くならないうちに、早めにテントを設営してしまいましょう。」(そとがくらくならないうちに、はやめにてんとをせつえいしてしまいましょう。)."
    }
  ],
  "bridge-n3-06": [
    {
      "id": "bridge-n3-06-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Cứ mỗi độ giao mùa là y như rằng tôi lại lôi chiếc máy ảnh số cũ ra đi dạo.): 季節の変わり目になる(___ )、決まって古いデジカメを引っ張り出して散歩します。",
      "options": [
        "たびに",
        "わけです",
        "っぱなし",
        "間に"
      ],
      "answer": "たびに",
      "explanation": "Dùng để kể một thói quen hay cảm xúc hễ lặp lại đúng tình huống đó là tự động trỗi dậy, hoặc tả đúng cảnh \"đang giữa lúc cao trào / đang đúng thời điểm nhạy cảm\" thì có chuyện bất ngờ xen ngang."
    },
    {
      "id": "bridge-n3-06-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Đang giữa phần thuyết trình quan trọng thì máy chiếu tắt phụt, làm tôi toát mồ hôi hột.\"?",
      "options": [
        "ました。最中にプロジェクターが切れて、冷や汗が出大事なプレゼンの",
        "プロジェクターが切れて、冷や汗が出最中に大事なプレゼンのました。",
        "プロジェクターが切れて、冷や汗が出大事なプレゼンの最中にました。",
        "大事なプレゼンの最中にプロジェクターが切れて、冷や汗が出ました。"
      ],
      "answer": "大事なプレゼンの最中にプロジェクターが切れて、冷や汗が出ました。",
      "explanation": "Trật tự tự nhiên là「大事なプレゼンの最中にプロジェクターが切れて、冷や汗が出ました。」(だいじなぷれぜんのさいちゅうにぷろじぇくたーがきれて、ひやあせがでました。)."
    },
    {
      "id": "bridge-n3-06-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đúng lúc tôi vừa chuẩn bị bước ra khỏi bồn tắm thì chuông cửa ngoài sảnh reo vang.): ちょうど風呂から上がろうとした[___]、玄関のチャイムが鳴りました。",
      "answer": "ところに",
      "acceptedAnswers": [
        "ところに"
      ],
      "explanation": "Đáp án là「ところに」— Dùng để kể một thói quen hay cảm xúc hễ lặp lại đúng tình huống đó là tự động trỗi dậy, hoặc tả đúng cảnh \"đang giữa lúc cao trào / đang đúng thời điểm nhạy cảm\" thì có chuyện bất ngờ xen ngang."
    },
    {
      "id": "bridge-n3-06-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Cứ mỗi độ giao mùa là y như rằng tôi lại lôi chiếc máy ảnh số cũ ra đi dạo.):",
      "options": [
        "季節の",
        "なるたびに、",
        "引っ張り出して散歩します。",
        "決まって古いデジカメを",
        "変わり目に"
      ],
      "answer": "季節の変わり目になるたびに、決まって古いデジカメを引っ張り出して散歩します。",
      "explanation": "Câu hoàn chỉnh:「季節の変わり目になるたびに、決まって古いデジカメを引っ張り出して散歩します。」(きせつのかわりめになるたびに、きまってふるいでじかめをひっぱりだしてさんぽします。)."
    },
    {
      "id": "bridge-n3-06-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「たびに・最中に・ところに・ところで」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu phản ứng hay thói quen cứ lặp đi lặp lại mỗi khi gặp cùng hoàn cảnh (〜たびに)",
        "Chia động từ theo lịch trình hiện tại, tương lai hay việc đã qua (〜ます／〜ました)",
        "Nêu năng lực thực hiện việc gì hoặc sự vật tự hiện ra trước mắt, vang vào tai (thể khả năng・見える・聞こえる)",
        "Giải thích nguồn gốc hay căn cứ khách quan dẫn tới kết quả (〜ことから)"
      ],
      "answer": "Nêu phản ứng hay thói quen cứ lặp đi lặp lại mỗi khi gặp cùng hoàn cảnh (〜たびに)",
      "explanation": "Dùng để kể một thói quen hay cảm xúc hễ lặp lại đúng tình huống đó là tự động trỗi dậy, hoặc tả đúng cảnh \"đang giữa lúc cao trào / đang đúng thời điểm nhạy cảm\" thì có chuyện bất ngờ xen ngang."
    },
    {
      "id": "bridge-n3-06-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Đang giữa phần thuyết trình quan trọng thì máy chiếu tắt phụt, làm tôi toát mồ hôi hột.): 大事なプレゼンの[___]プロジェクターが切れて、冷や汗が出ました。",
      "answer": "最中に",
      "acceptedAnswers": [
        "最中に"
      ],
      "explanation": "Cụm cần điền là「最中に」. ところで ở đầu câu có thể chuyển chủ đề, khác dạng chỉ thời điểm sau động từ."
    },
    {
      "id": "bridge-n3-06-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đúng lúc tôi vừa chuẩn bị bước ra khỏi bồn tắm thì chuông cửa ngoài sảnh reo vang.):",
      "options": [
        "上がろうとしたと",
        "チャイムが",
        "ちょうど風呂から",
        "ころに、玄関の",
        "鳴りました。"
      ],
      "answer": "ちょうど風呂から上がろうとしたところに、玄関のチャイムが鳴りました。",
      "explanation": "Câu hoàn chỉnh:「ちょうど風呂から上がろうとしたところに、玄関のチャイムが鳴りました。」(ちょうどふろからあがろうとしたところに、げんかんのちゃいむがなりました。)."
    }
  ],
  "bridge-n3-07": [
    {
      "id": "bridge-n3-07-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Đang vội nên tôi cứ mặc nguyên áo khoác ngồi phịch xuống ghế sofa phòng khách luôn.): 急いでいたので、コートを着た(___ )リビングのソファに座り込んでしまいました。",
      "options": [
        "ため",
        "にとって",
        "まま",
        "ばよかった"
      ],
      "answer": "まま",
      "explanation": "Giúp bạn tả tình trạng giữ nguyên hiện trạng không đổi (như giữ nguyên giày đi vào nhà), than phiền ai đó làm xong rồi vứt chỏng chơ không thu dọn, hoặc kể việc bỏ qua một bước đáng lẽ phải làm."
    },
    {
      "id": "bridge-n3-07-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Mở vòi nước chảy tràn lan như thế mà đi ra ngoài là tiền nước cuối tháng mệt mỏi đấy.\"?",
      "options": [
        "水道を出しっぱなしにして出かけると、水道代が大変なことになりますよ。",
        "水道代が大変なことに水道を出しっぱなしになりますよ。して出かけると、",
        "水道代が大変なことになりますよ。水道を出しっぱなしにして出かけると、",
        "なりますよ。水道を出しっぱなしに大変なことに水道代がして出かけると、"
      ],
      "answer": "水道を出しっぱなしにして出かけると、水道代が大変なことになりますよ。",
      "explanation": "Trật tự tự nhiên là「水道を出しっぱなしにして出かけると、水道代が大変なことになりますよ。」(すいどうをだしっぱなしにしてでかけると、すいどうだいがたいへんなことになりますよ。)."
    },
    {
      "id": "bridge-n3-07-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Hôm nay họp liên miên từ sáng, đến bữa trưa tôi cũng nhịn luôn làm một mạch tới chiều.): 今日は朝から会議続きで、昼ご飯も食べ[___]夕方まで働き通しました。",
      "answer": "ずに",
      "acceptedAnswers": [
        "ずに"
      ],
      "explanation": "Đáp án là「ずに」— Giúp bạn tả tình trạng giữ nguyên hiện trạng không đổi (như giữ nguyên giày đi vào nhà), than phiền ai đó làm xong rồi vứt chỏng chơ không thu dọn, hoặc kể việc bỏ qua một bước đáng lẽ phải làm."
    },
    {
      "id": "bridge-n3-07-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Đang vội nên tôi cứ mặc nguyên áo khoác ngồi phịch xuống ghế sofa phòng khách luôn.):",
      "options": [
        "コートを",
        "ソファに",
        "急いでいたので、",
        "着たままリビングの",
        "座り込んでしまいました。"
      ],
      "answer": "急いでいたので、コートを着たままリビングのソファに座り込んでしまいました。",
      "explanation": "Câu hoàn chỉnh:「急いでいたので、コートを着たままリビングのソファに座り込んでしまいました。」(いそいでいたので、こーとをきたままりびんぐのそふぁにすわりこんでしまいました。)."
    },
    {
      "id": "bridge-n3-07-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「まま・っぱなし・ずに」chủ yếu dùng để làm gì?",
      "options": [
        "Bác bỏ kết luận vội vàng chỉ dựa vào một lý do đơn lẻ (〜からといって)",
        "Diễn tả việc làm song song hai hành động cùng lúc (〜ながら)",
        "Giữ nguyên tư thế, hiện trạng không thay đổi hoặc làm việc gì mà bỏ qua bước đầu (〜まま・〜ずに)",
        "Nêu hướng di chuyển tới địa điểm và phương tiện sử dụng (〜へ・〜で)"
      ],
      "answer": "Giữ nguyên tư thế, hiện trạng không thay đổi hoặc làm việc gì mà bỏ qua bước đầu (〜まま・〜ずに)",
      "explanation": "Giúp bạn tả tình trạng giữ nguyên hiện trạng không đổi (như giữ nguyên giày đi vào nhà), than phiền ai đó làm xong rồi vứt chỏng chơ không thu dọn, hoặc kể việc bỏ qua một bước đáng lẽ phải làm."
    },
    {
      "id": "bridge-n3-07-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Mở vòi nước chảy tràn lan như thế mà đi ra ngoài là tiền nước cuối tháng mệt mỏi đấy.): 水道を出し[___]にして出かけると、水道代が大変なことになりますよ。",
      "answer": "っぱなし",
      "acceptedAnswers": [
        "っぱなし"
      ],
      "explanation": "Cụm cần điền là「っぱなし」. する→せずに; っぱなし có sắc thái thiếu chăm sóc trong nhiều ngữ cảnh."
    },
    {
      "id": "bridge-n3-07-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Hôm nay họp liên miên từ sáng, đến bữa trưa tôi cũng nhịn luôn làm một mạch tới chiều.):",
      "options": [
        "働き通しました。",
        "昼ご飯も食べずに",
        "夕方まで",
        "会議続きで、",
        "今日は朝から"
      ],
      "answer": "今日は朝から会議続きで、昼ご飯も食べずに夕方まで働き通しました。",
      "explanation": "Câu hoàn chỉnh:「今日は朝から会議続きで、昼ご飯も食べずに夕方まで働き通しました。」(きょうはあさからかいぎつづきで、ひるごはんもたべずにゆうがたまではたらきとおしました。)."
    }
  ],
  "bridge-n3-08": [
    {
      "id": "bridge-n3-08-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Nhờ người quen bản địa dẫn đường nên tôi ghé được bao nhiêu quán ngon ít người biết.): 地元の知り合いに案内してもらった(___ )、穴場の名店をいくつも回れました。",
      "options": [
        "おかげで",
        "さえ",
        "のに",
        "と比べて"
      ],
      "answer": "おかげで",
      "explanation": "Dùng khi muốn bày tỏ lòng biết ơn hay cảm giác may mắn vì kết quả tốt đạt được (nhờ bạn giúp, nhờ trời mát), hoặc ngược lại là đổ lỗi, than thở cho nguyên nhân gây ra rắc rối, hỏng việc."
    },
    {
      "id": "bridge-n3-08-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tại trận gió giật đêm qua mà mấy chiếc khăn phơi ngoài ban công bị thổi bay mất tiêu.\"?",
      "options": [
        "ベランダに飛ばされてしまいました。昨夜の強風のせいで、干していたタオルが",
        "昨夜の強風のせいで、ベランダに干していたタオルが飛ばされてしまいました。",
        "昨夜のベランダに強風のせいで、飛ばされてしまいました。干していたタオルが",
        "強風のせいで、昨夜の飛ばされてしまいました。ベランダに干していたタオルが"
      ],
      "answer": "昨夜の強風のせいで、ベランダに干していたタオルが飛ばされてしまいました。",
      "explanation": "Trật tự tự nhiên là「昨夜の強風のせいで、ベランダに干していたタオルが飛ばされてしまいました。」(さくやのきょうふうのせいで、べらんだにほしていたたおるがとばされてしまいました。)."
    },
    {
      "id": "bridge-n3-08-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Do cần kiểm tra an toàn đường ray nên tuyến tàu này hiện đang tạm dừng chạy.): 線路内の安全確認の[___]、現在この路線は運転を見合わせております。",
      "answer": "ため",
      "acceptedAnswers": [
        "ため"
      ],
      "explanation": "Đáp án là「ため」— Dùng khi muốn bày tỏ lòng biết ơn hay cảm giác may mắn vì kết quả tốt đạt được (nhờ bạn giúp, nhờ trời mát), hoặc ngược lại là đổ lỗi, than thở cho nguyên nhân gây ra rắc rối, hỏng việc."
    },
    {
      "id": "bridge-n3-08-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Nhờ người quen bản địa dẫn đường nên tôi ghé được bao nhiêu quán ngon ít người biết.):",
      "options": [
        "地元の知り合いに",
        "穴場の名店をいくつも",
        "回れました。",
        "案内しても",
        "らったおかげで、"
      ],
      "answer": "地元の知り合いに案内してもらったおかげで、穴場の名店をいくつも回れました。",
      "explanation": "Câu hoàn chỉnh:「地元の知り合いに案内してもらったおかげで、穴場の名店をいくつも回れました。」(じもとのしりあいにあんないしてもらったおかげで、あなばのめいてんをいくつもまわれました。)."
    },
    {
      "id": "bridge-n3-08-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「おかげで・せいで・ために」chủ yếu dùng để làm gì?",
      "options": [
        "Mô tả trạng thái tự nhiên hay tình trạng hiện tại của sự vật (Tự động từ + ている)",
        "Mở rộng phạm vi tác động vượt ra ngoài đối tượng ban đầu một cách trang trọng (〜のみならず・〜ばかりか)",
        "Kể hành động tác động lên sự vật và địa điểm diễn ra (N を V・địa điểm で V)",
        "Tri ân hay ghi nhận nguyên nhân mang lại kết quả tích cực, thuận lợi (〜おかげで)"
      ],
      "answer": "Tri ân hay ghi nhận nguyên nhân mang lại kết quả tích cực, thuận lợi (〜おかげで)",
      "explanation": "Dùng khi muốn bày tỏ lòng biết ơn hay cảm giác may mắn vì kết quả tốt đạt được (nhờ bạn giúp, nhờ trời mát), hoặc ngược lại là đổ lỗi, than thở cho nguyên nhân gây ra rắc rối, hỏng việc."
    },
    {
      "id": "bridge-n3-08-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tại trận gió giật đêm qua mà mấy chiếc khăn phơi ngoài ban công bị thổi bay mất tiêu.): 昨夜の強風の[___]、ベランダに干していたタオルが飛ばされてしまいました。",
      "answer": "せいで",
      "acceptedAnswers": [
        "せいで"
      ],
      "explanation": "Cụm cần điền là「せいで」. おかげで có thể mang ý mỉa mai, nhưng cần ngữ cảnh rõ; không dùng mặc định cho thất bại."
    },
    {
      "id": "bridge-n3-08-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Do cần kiểm tra an toàn đường ray nên tuyến tàu này hiện đang tạm dừng chạy.):",
      "options": [
        "見合わせております。",
        "路線は運転を",
        "現在この",
        "線路内の",
        "安全確認のため、"
      ],
      "answer": "線路内の安全確認のため、現在この路線は運転を見合わせております。",
      "explanation": "Câu hoàn chỉnh:「線路内の安全確認のため、現在この路線は運転を見合わせております。」(せんろないのあんぜんかくにんのため、げんざいこのろせんはうんてんをみあわせております。)."
    }
  ],
  "bridge-n3-09": [
    {
      "id": "bridge-n3-09-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Nghe đâu quán cà phê mới ở góc phố mua sắm tuần sau thứ Sáu sẽ khai trương đấy.): 商店街の角にできる新しいカフェは、来週の金曜日に開店する(___ )ですよ。",
      "options": [
        "によって",
        "というより",
        "べきだ",
        "らしい"
      ],
      "answer": "らしい",
      "explanation": "Giúp bạn truyền đạt lại lời đồn nghe phong thanh ngoài xã hội, ví von ngoại hình hay tính cách giống hệt một thứ gì đó trong giao tiếp hàng ngày, hoặc khen ai đó giữ đúng phong thái vốn có."
    },
    {
      "id": "bridge-n3-09-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Con mèo nhà tôi gọi mãi chẳng thèm ngó, trông cứ y như ông vua đỏng đảnh ấy.\"?",
      "options": [
        "まるで気まぐれな王様みたいです。呼んでも猫は知らん顔をするので、うちの",
        "猫は呼んでも知らん顔をするので、まるで気まぐれな王様みたいです。うちの",
        "うちの猫は呼んでも知らん顔をするので、まるで気まぐれな王様みたいです。",
        "猫はまるで気まぐれな王様みたいです。知らん顔をするので、呼んでもうちの"
      ],
      "answer": "うちの猫は呼んでも知らん顔をするので、まるで気まぐれな王様みたいです。",
      "explanation": "Trật tự tự nhiên là「うちの猫は呼んでも知らん顔をするので、まるで気まぐれな王様みたいです。」(うちのねこはよんでもしらんかおをするので、まるできまぐれなおうさまみたいです。)."
    },
    {
      "id": "bridge-n3-09-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Cách phục vụ chu đáo từng ly từng tí mà gọn gàng thế kia đúng chuẩn phong thái nhân viên lâu năm nhỉ.): 細かい気配りができて無駄のない対応は、いかにもベテランの店員[___]ですね。",
      "answer": "らしい",
      "acceptedAnswers": [
        "らしい"
      ],
      "explanation": "Đáp án là「らしい」— Giúp bạn truyền đạt lại lời đồn nghe phong thanh ngoài xã hội, ví von ngoại hình hay tính cách giống hệt một thứ gì đó trong giao tiếp hàng ngày, hoặc khen ai đó giữ đúng phong thái vốn có."
    },
    {
      "id": "bridge-n3-09-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Nghe đâu quán cà phê mới ở góc phố mua sắm tuần sau thứ Sáu sẽ khai trương đấy.):",
      "options": [
        "来週の",
        "金曜日に",
        "できる新しいカフェは、",
        "開店するらしいですよ。",
        "商店街の角に"
      ],
      "answer": "商店街の角にできる新しいカフェは、来週の金曜日に開店するらしいですよ。",
      "explanation": "Câu hoàn chỉnh:「商店街の角にできる新しいカフェは、来週の金曜日に開店するらしいですよ。」(しょうてんがいのかどにできるあたらしいかふぇは、らいしゅうのきんようびにかいてんするらしいですよ。)."
    },
    {
      "id": "bridge-n3-09-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「らしい・みたい・ようだ」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu công cụ, ngôn ngữ hỗ trợ hành động (〜で)",
        "Nhận xét kết quả có sẵn do ai đó chủ động sắp đặt từ trước (〜てある)",
        "Khoanh vùng ưu đãi đặc biệt hoặc mở rộng cho toàn thể (〜に限り・〜に限らず)",
        "Kể phỏng đoán theo thông tin nghe ngóng được hoặc ví von trực quan trong giao tiếp (〜らしい・〜みたい)"
      ],
      "answer": "Kể phỏng đoán theo thông tin nghe ngóng được hoặc ví von trực quan trong giao tiếp (〜らしい・〜みたい)",
      "explanation": "Giúp bạn truyền đạt lại lời đồn nghe phong thanh ngoài xã hội, ví von ngoại hình hay tính cách giống hệt một thứ gì đó trong giao tiếp hàng ngày, hoặc khen ai đó giữ đúng phong thái vốn có."
    },
    {
      "id": "bridge-n3-09-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Con mèo nhà tôi gọi mãi chẳng thèm ngó, trông cứ y như ông vua đỏng đảnh ấy.): うちの猫は呼んでも知らん顔をするので、まるで気まぐれな王様[___]です。",
      "answer": "みたい",
      "acceptedAnswers": [
        "みたい"
      ],
      "explanation": "Cụm cần điền là「みたい」. Nらしい có hai cách hiểu theo ngữ cảnh; 子供らしい có thể nghĩa là đúng chất trẻ con."
    },
    {
      "id": "bridge-n3-09-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Cách phục vụ chu đáo từng ly từng tí mà gọn gàng thế kia đúng chuẩn phong thái nhân viên lâu năm nhỉ.):",
      "options": [
        "店員らしいですね。",
        "できて無駄のない対応は、",
        "細かい気配りが",
        "ベテランの",
        "いかにも"
      ],
      "answer": "細かい気配りができて無駄のない対応は、いかにもベテランの店員らしいですね。",
      "explanation": "Câu hoàn chỉnh:「細かい気配りができて無駄のない対応は、いかにもベテランの店員らしいですね。」(こまかいきくばりができてむだのないたいおうは、いかにもべてらんのてんいんらしいですね。)."
    }
  ],
  "bridge-n3-10": [
    {
      "id": "bridge-n3-10-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (À ra thế, thức trắng đêm làm việc thì thảo nào trông anh buồn ngủ rũ rượi như vậy.): なるほど、徹夜で作業していたなら、こんなに眠そうなのも当然な(___ )ね。",
      "options": [
        "やらされました",
        "ことになる",
        "わけです",
        "怖がります"
      ],
      "answer": "わけです",
      "explanation": "Dùng khi bạn vỡ lẽ ra một kết luận hợp lý sau khi nghe giải thích (\"hèn chi mà...\"), hoặc muốn ngăn người đối diện hiểu lầm bằng cách bác bỏ một phần (\"không hẳn là tôi ghét đâu\", \"chưa chắc cứ thế là đúng\")."
    },
    {
      "id": "bridge-n3-10-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tôi chỉ đang kiêng đồ ngọt bớt thôi chứ không phải ghét bản thân sô-cô-la đâu.\"?",
      "options": [
        "控えているだけで、ありません。嫌いなわけでは甘い物をチョコレート自体が",
        "甘い物を嫌いなわけではありません。控えているだけで、チョコレート自体が",
        "甘い物をありません。控えているだけで、嫌いなわけではチョコレート自体が",
        "甘い物を控えているだけで、チョコレート自体が嫌いなわけではありません。"
      ],
      "answer": "甘い物を控えているだけで、チョコレート自体が嫌いなわけではありません。",
      "explanation": "Trật tự tự nhiên là「甘い物を控えているだけで、チョコレート自体が嫌いなわけではありません。」(あまいものをひかえているだけで、ちょこれーとじたいがきらいなわけではありません。)."
    },
    {
      "id": "bridge-n3-10-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đánh giá trên mạng có cao tới mấy thì cũng chưa chắc đã hợp khẩu vị của mình đâu nhé.): 口コミの評価が高いからといって、自分の口に合う[___]よ。",
      "answer": "とは限りません",
      "acceptedAnswers": [
        "とは限りません"
      ],
      "explanation": "Đáp án là「とは限りません」— Dùng khi bạn vỡ lẽ ra một kết luận hợp lý sau khi nghe giải thích (\"hèn chi mà...\"), hoặc muốn ngăn người đối diện hiểu lầm bằng cách bác bỏ một phần (\"không hẳn là tôi ghét đâu\", \"chưa chắc cứ thế là đúng\")."
    },
    {
      "id": "bridge-n3-10-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (À ra thế, thức trắng đêm làm việc thì thảo nào trông anh buồn ngủ rũ rượi như vậy.):",
      "options": [
        "こんなに",
        "徹夜で作業していたなら、",
        "なるほど、",
        "当然なわけですね。",
        "眠そうなのも"
      ],
      "answer": "なるほど、徹夜で作業していたなら、こんなに眠そうなのも当然なわけですね。",
      "explanation": "Câu hoàn chỉnh:「なるほど、徹夜で作業していたなら、こんなに眠そうなのも当然なわけですね。」(なるほど、てつやでさぎょうしていたなら、こんなにねむそうなのもとうぜんなわけですね。)."
    },
    {
      "id": "bridge-n3-10-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「わけだ・わけではない・とは限らない」chủ yếu dùng để làm gì?",
      "options": [
        "Nhận xét tính chất của sự vật theo mức độ đậm nhạt (とても・あまり)",
        "Rủ rê thân mật hoặc nói về ý định đang cân nhắc trong đầu (Thể ý chí・〜と思っている)",
        "Chốt lại kết luận hợp lý sau khi nắm đủ dữ kiện (〜わけだ)",
        "Đưa ra phán đoán dựa trên một dữ kiện hoặc chi tiết ban đầu (〜からすると・〜からして)"
      ],
      "answer": "Chốt lại kết luận hợp lý sau khi nắm đủ dữ kiện (〜わけだ)",
      "explanation": "Dùng khi bạn vỡ lẽ ra một kết luận hợp lý sau khi nghe giải thích (\"hèn chi mà...\"), hoặc muốn ngăn người đối diện hiểu lầm bằng cách bác bỏ một phần (\"không hẳn là tôi ghét đâu\", \"chưa chắc cứ thế là đúng\")."
    },
    {
      "id": "bridge-n3-10-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tôi chỉ đang kiêng đồ ngọt bớt thôi chứ không phải ghét bản thân sô-cô-la đâu.): 甘い物を控えているだけで、チョコレート自体が嫌いな[___]。",
      "answer": "わけではありません",
      "acceptedAnswers": [
        "わけではありません"
      ],
      "explanation": "Cụm cần điền là「わけではありません」. N／Aな trước わけ thường dùng な; phủ định từng phần không đồng nghĩa phủ định hoàn toàn."
    },
    {
      "id": "bridge-n3-10-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đánh giá trên mạng có cao tới mấy thì cũng chưa chắc đã hợp khẩu vị của mình đâu nhé.):",
      "options": [
        "限りませんよ。",
        "口コミの評価が",
        "高いからといって、",
        "自分の口に",
        "合うとは"
      ],
      "answer": "口コミの評価が高いからといって、自分の口に合うとは限りませんよ。",
      "explanation": "Câu hoàn chỉnh:「口コミの評価が高いからといって、自分の口に合うとは限りませんよ。」(くちこみのひょうかがたかいからといって、じぶんのくちにあうとはかぎりませんよ。)."
    }
  ],
  "bridge-n3-11": [
    {
      "id": "bridge-n3-11-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Mật khẩu từ tận mười năm trước mà không nhìn ghi chú thì làm sao nhớ chính xác nổi.): 十年も前のパスワードを、メモも見ずに正確に思い出せる(___ )。",
      "options": [
        "通ろうとした",
        "わけがありません",
        "て以来",
        "に対して"
      ],
      "answer": "わけがありません",
      "explanation": "Giúp bạn gạt phắt một khả năng vô lý không đời nào xảy ra, hoặc giải thích lý do khó xử khi buộc phải từ chối hay miễn cưỡng làm vì danh dự, lời hứa và phép tắc xã hội."
    },
    {
      "id": "bridge-n3-11-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Đây là bản kế hoạch bảo mật nội bộ công ty nên dù thân thiết đến mấy tôi cũng không thể cho bạn xem được.\"?",
      "options": [
        "見せるわけにはこれは社外秘の企画書なので、親しい友人にもいきません。",
        "企画書なので、親しい友人にも見せるわけにはこれは社外秘のいきません。",
        "これは社外秘の見せるわけには親しい友人にも企画書なので、いきません。",
        "これは社外秘の企画書なので、親しい友人にも見せるわけにはいきません。"
      ],
      "answer": "これは社外秘の企画書なので、親しい友人にも見せるわけにはいきません。",
      "explanation": "Trật tự tự nhiên là「これは社外秘の企画書なので、親しい友人にも見せるわけにはいきません。」(これはしゃがいひのきかくしょなので、したしいゆうじんにもみせるわけにはいきません。)."
    },
    {
      "id": "bridge-n3-11-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Thư mời đã phát đi hết rồi nên giờ phút này chẳng thể nào xoay đổi lịch trình được nữa.): すでに案内状を配ってしまった以上、今さら日程を変える[___]のです。",
      "answer": "わけにはいかない",
      "acceptedAnswers": [
        "わけにはいかない"
      ],
      "explanation": "Đáp án là「わけにはいかない」— Giúp bạn gạt phắt một khả năng vô lý không đời nào xảy ra, hoặc giải thích lý do khó xử khi buộc phải từ chối hay miễn cưỡng làm vì danh dự, lời hứa và phép tắc xã hội."
    },
    {
      "id": "bridge-n3-11-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Mật khẩu từ tận mười năm trước mà không nhìn ghi chú thì làm sao nhớ chính xác nổi.):",
      "options": [
        "ありません。",
        "十年も前の",
        "思い出せるわけが",
        "メモも見ずに正確に",
        "パスワードを、"
      ],
      "answer": "十年も前のパスワードを、メモも見ずに正確に思い出せるわけがありません。",
      "explanation": "Câu hoàn chỉnh:「十年も前のパスワードを、メモも見ずに正確に思い出せるわけがありません。」(じゅうねんもまえのぱすわーどを、めももみずにせいかくにおもいだせるわけがありません。)."
    },
    {
      "id": "bridge-n3-11-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「わけがない・わけにはいかない」chủ yếu dùng để làm gì?",
      "options": [
        "Xây dựng phương án dựa trên nền tảng dữ liệu hay quy định gốc (〜に基づいて)",
        "Phủ nhận thẳng thừng một điều vô lý chắc chắn không thể xảy ra (〜わけがない)",
        "Đưa ra lời khuyên nên làm hoặc không nên làm để tránh rắc rối (〜ほうがいい)",
        "Bày tỏ sở thích, năng khiếu hay mức độ nắm bắt vấn đề (〜が好き・上手・わかる)"
      ],
      "answer": "Phủ nhận thẳng thừng một điều vô lý chắc chắn không thể xảy ra (〜わけがない)",
      "explanation": "Giúp bạn gạt phắt một khả năng vô lý không đời nào xảy ra, hoặc giải thích lý do khó xử khi buộc phải từ chối hay miễn cưỡng làm vì danh dự, lời hứa và phép tắc xã hội."
    },
    {
      "id": "bridge-n3-11-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Đây là bản kế hoạch bảo mật nội bộ công ty nên dù thân thiết đến mấy tôi cũng không thể cho bạn xem được.): これは社外秘の企画書なので、親しい友人にも見せる[___]。",
      "answer": "わけにはいきません",
      "acceptedAnswers": [
        "わけにはいきません"
      ],
      "explanation": "Cụm cần điền là「わけにはいきません」. ないわけにはいかない mang nghĩa không thể không làm, tức là buộc phải làm."
    },
    {
      "id": "bridge-n3-11-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Thư mời đã phát đi hết rồi nên giờ phút này chẳng thể nào xoay đổi lịch trình được nữa.):",
      "options": [
        "すでに案内状を",
        "変えるわけには",
        "今さら日程を",
        "配ってしまった以上、",
        "いかないのです。"
      ],
      "answer": "すでに案内状を配ってしまった以上、今さら日程を変えるわけにはいかないのです。",
      "explanation": "Câu hoàn chỉnh:「すでに案内状を配ってしまった以上、今さら日程を変えるわけにはいかないのです。」(すでにあんないじょうをくばってしまったいじょう、いまさらにっていをかえるわけにはいかないのです。)."
    }
  ],
  "bridge-n3-12": [
    {
      "id": "bridge-n3-12-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Nói là mua biệt thự ở quê cho oai vậy thôi chứ thực chất chỉ là căn nhà gỗ nhỏ xây bốn chục năm rồi.): 田舎に別荘を買った(___ )、築四十年の小さな木造小屋にすぎません。",
      "options": [
        "ところに",
        "てきました",
        "出しました",
        "といっても"
      ],
      "answer": "といっても",
      "explanation": "Dùng khi muốn hạ thấp kỳ vọng của người nghe kẻo họ tưởng to tát lắm (\"nói là biết bơi chứ thực ra chỉ bơi được ếch\"), hoặc trách móc, bực bội ai đó biết thừa hay nói hay mà làm ngược lại."
    },
    {
      "id": "bridge-n3-12-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Em trai tôi bình thường chẳng thèm học hành gì, vậy mà hễ sát ngày thi là cuống cuồng cả lên.\"?",
      "options": [
        "弟はなると急にテスト前に焦りだします。普段まったく勉強しないくせに、",
        "テスト前に焦りだします。弟はなると急に普段まったく勉強しないくせに、",
        "弟は普段まったく勉強しないくせに、テスト前になると急に焦りだします。",
        "なると急に弟は焦りだします。テスト前に普段まったく勉強しないくせに、"
      ],
      "answer": "弟は普段まったく勉強しないくせに、テスト前になると急に焦りだします。",
      "explanation": "Trật tự tự nhiên là「弟は普段まったく勉強しないくせに、テスト前になると急に焦りだします。」(おとうとはふだんまったくべんきょうしないくせに、てすとまえになるときゅうにあせりだします。)."
    },
    {
      "id": "bridge-n3-12-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Mất công dậy sớm nấu cơm hộp mang đi, thế mà lại để quên ngay trên bàn mất tiêu.): せっかく早起きして弁当を作った[___]、テーブルに置いたまま出かけてしまいました。",
      "answer": "のに",
      "acceptedAnswers": [
        "のに"
      ],
      "explanation": "Đáp án là「のに」— Dùng khi muốn hạ thấp kỳ vọng của người nghe kẻo họ tưởng to tát lắm (\"nói là biết bơi chứ thực ra chỉ bơi được ếch\"), hoặc trách móc, bực bội ai đó biết thừa hay nói hay mà làm ngược lại."
    },
    {
      "id": "bridge-n3-12-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Nói là mua biệt thự ở quê cho oai vậy thôi chứ thực chất chỉ là căn nhà gỗ nhỏ xây bốn chục năm rồi.):",
      "options": [
        "田舎に別荘を",
        "いっても、",
        "築四十年の",
        "買ったと",
        "小さな木造小屋にすぎません。"
      ],
      "answer": "田舎に別荘を買ったといっても、築四十年の小さな木造小屋にすぎません。",
      "explanation": "Câu hoàn chỉnh:「田舎に別荘を買ったといっても、築四十年の小さな木造小屋にすぎません。」(いなかにべっそうをかったといっても、ちくよんじゅうねんのちいさなもくぞうごやにすぎません。)."
    },
    {
      "id": "bridge-n3-12-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ても・といっても・くせに・のに」chủ yếu dùng để làm gì?",
      "options": [
        "Chặn trước để người nghe không kỳ vọng quá cao so với thực tế (〜といっても)",
        "Chỉ vị trí đồ vật, tòa nhà hoặc người đang có mặt (〜に〜があります／います)",
        "Diễn tả biến đổi tự nhiên kéo theo sự thay đổi tất yếu ở vế sau (〜につれて・〜に従って)",
        "Ra lệnh dứt khoát hoặc cấm đoán ngắn gọn trong tình huống cấp bách (Thể mệnh lệnh・〜な)"
      ],
      "answer": "Chặn trước để người nghe không kỳ vọng quá cao so với thực tế (〜といっても)",
      "explanation": "Dùng khi muốn hạ thấp kỳ vọng của người nghe kẻo họ tưởng to tát lắm (\"nói là biết bơi chứ thực ra chỉ bơi được ếch\"), hoặc trách móc, bực bội ai đó biết thừa hay nói hay mà làm ngược lại."
    },
    {
      "id": "bridge-n3-12-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Em trai tôi bình thường chẳng thèm học hành gì, vậy mà hễ sát ngày thi là cuống cuồng cả lên.): 弟は普段まったく勉強しない[___]、テスト前になると急に焦りだします。",
      "answer": "くせに",
      "acceptedAnswers": [
        "くせに"
      ],
      "explanation": "Cụm cần điền là「くせに」. Tránh dùng くせに với người cần tôn trọng; mẫu này dễ gây khó chịu."
    },
    {
      "id": "bridge-n3-12-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Mất công dậy sớm nấu cơm hộp mang đi, thế mà lại để quên ngay trên bàn mất tiêu.):",
      "options": [
        "置いたまま出かけてしまいました。",
        "作ったのに、",
        "テーブルに",
        "せっかく早起きして弁当を"
      ],
      "answer": "せっかく早起きして弁当を作ったのに、テーブルに置いたまま出かけてしまいました。",
      "explanation": "Câu hoàn chỉnh:「せっかく早起きして弁当を作ったのに、テーブルに置いたまま出かけてしまいました。」(せっかくはやおきしてべんとうをつくったのに、てーぶるにおいたままでかけてしまいました。)."
    }
  ],
  "bridge-n3-13": [
    {
      "id": "bridge-n3-13-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Giả sử được nghỉ phép dài hạn nguyên một tháng thì bạn muốn đi đâu trải nghiệm?): もし一か月間の長期休暇がもらえる(___ )、あなたはどこで過ごしたいですか。",
      "options": [
        "ないうちに",
        "おかげで",
        "とは限りません",
        "としたら"
      ],
      "answer": "としたら",
      "explanation": "Giúp bạn thử đặt một tình huống giả tưởng để bàn phương án ứng phó, khẳng định quyết tâm không lay chuyển dù gặp kịch bản xấu nhất, hoặc buột miệng tiếc nuối một lựa chọn đã trôi qua."
    },
    {
      "id": "bridge-n3-13-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Cho dù xung quanh có phản đối thế nào đi nữa, đã là con đường tự chọn thì tôi sẽ đi tới cùng.\"?",
      "options": [
        "たとえ周囲から反対されたとしても、自分で選んだ道なら最後まで貫きます。",
        "しても、反対されたとたとえ周囲から貫きます。自分で選んだ道なら最後まで",
        "反対されたと貫きます。しても、たとえ周囲から自分で選んだ道なら最後まで",
        "貫きます。たとえ周囲から反対されたとしても、自分で選んだ道なら最後まで"
      ],
      "answer": "たとえ周囲から反対されたとしても、自分で選んだ道なら最後まで貫きます。",
      "explanation": "Trật tự tự nhiên là「たとえ周囲から反対されたとしても、自分で選んだ道なら最後まで貫きます。」(たとえしゅういからはんたいされたとしても、じぶんでえらんだみちならさいごまでつらぬきます。)."
    },
    {
      "id": "bridge-n3-13-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Biết trời mưa nặng hạt thế này thì sáng nay tôi đã mang đôi giày chống nước cho rồi.): こんなに雨が強くなるなら、朝のうちに防水の靴を履いてくれ[___]です。",
      "answer": "ばよかった",
      "acceptedAnswers": [
        "ばよかった"
      ],
      "explanation": "Đáp án là「ばよかった」— Giúp bạn thử đặt một tình huống giả tưởng để bàn phương án ứng phó, khẳng định quyết tâm không lay chuyển dù gặp kịch bản xấu nhất, hoặc buột miệng tiếc nuối một lựa chọn đã trôi qua."
    },
    {
      "id": "bridge-n3-13-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Giả sử được nghỉ phép dài hạn nguyên một tháng thì bạn muốn đi đâu trải nghiệm?):",
      "options": [
        "長期休暇がも",
        "どこで過ごしたいですか。",
        "あなたは",
        "もし一か月間の",
        "らえるとしたら、"
      ],
      "answer": "もし一か月間の長期休暇がもらえるとしたら、あなたはどこで過ごしたいですか。",
      "explanation": "Câu hoàn chỉnh:「もし一か月間の長期休暇がもらえるとしたら、あなたはどこで過ごしたいですか。」(もしいっかげつかんのちょうききゅうかがもらえるとしたら、あなたはどこですごしたいですか。)."
    },
    {
      "id": "bridge-n3-13-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「としたら・たとえ〜ても・ばよかった」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu phương tiện, cầu nối trung gian hay khoảng thời gian xuyên suốt bốn mùa (〜を通して・〜を通じて)",
        "Chốt chính xác số lượng đồ vật, con người khi mua bán hoặc báo cáo (つ・人・枚)",
        "Thực hiện chính xác theo hướng dẫn, bản vẽ hay lời dặn (〜とおりに)",
        "Đặt giả thiết bàn tính trước hoặc khẳng định lập trường không đổi dù gặp trở ngại (〜としたら・たとえ〜ても)"
      ],
      "answer": "Đặt giả thiết bàn tính trước hoặc khẳng định lập trường không đổi dù gặp trở ngại (〜としたら・たとえ〜ても)",
      "explanation": "Giúp bạn thử đặt một tình huống giả tưởng để bàn phương án ứng phó, khẳng định quyết tâm không lay chuyển dù gặp kịch bản xấu nhất, hoặc buột miệng tiếc nuối một lựa chọn đã trôi qua."
    },
    {
      "id": "bridge-n3-13-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Cho dù xung quanh có phản đối thế nào đi nữa, đã là con đường tự chọn thì tôi sẽ đi tới cùng.): [___]周囲から反対されたとしても、自分で選んだ道なら最後まで貫きます。",
      "answer": "たとえ",
      "acceptedAnswers": [
        "たとえ"
      ],
      "explanation": "Cụm cần điền là「たとえ」. Hối tiếc về việc đã làm thường dùng Vなければよかった."
    },
    {
      "id": "bridge-n3-13-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Biết trời mưa nặng hạt thế này thì sáng nay tôi đã mang đôi giày chống nước cho rồi.):",
      "options": [
        "こんなに雨が",
        "朝のうちに",
        "履いてくればよかったです。",
        "防水の靴を",
        "強くなるなら、"
      ],
      "answer": "こんなに雨が強くなるなら、朝のうちに防水の靴を履いてくればよかったです。",
      "explanation": "Câu hoàn chỉnh:「こんなに雨が強くなるなら、朝のうちに防水の靴を履いてくればよかったです。」(こんなにあめがつよくなるなら、あさのうちにぼうすいのくつをはいてくればよかったです。)."
    }
  ],
  "bridge-n3-14": [
    {
      "id": "bridge-n3-14-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chương trình hài đó duyên quá mức khiến tôi cười lăn cười bò đến đau cả bụng.): そのお笑い番組が面白すぎて、お腹が痛くなる(___ )笑い転げました。",
      "options": [
        "ほど",
        "といっても",
        "だけでなく",
        "みたい"
      ],
      "answer": "ほど",
      "explanation": "Dùng để nhấn mạnh mức độ dữ dội bằng hình ảnh ví von cụ thể (\"cười đến mức chảy nước mắt\"), so sánh kém hơn (\"không nóng bằng năm ngoái\"), hoặc tả quy luật tỷ lệ thuận \"càng làm thế này thì càng ra thế kia\"."
    },
    {
      "id": "bridge-n3-14-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Mùa đông vùng này tuy không buốt giá bằng Hokkaido nhưng tầm sáng sớm cũng lạnh thấu xương.\"?",
      "options": [
        "北海道ほどではないに冬は、かなり冷え込みます。せよ、朝方はこの地域の",
        "かなり冷え込みます。北海道ほどではないにせよ、朝方は冬は、この地域の",
        "冬は、せよ、朝方は北海道ほどではないにかなり冷え込みます。この地域の",
        "この地域の冬は、北海道ほどではないにせよ、朝方はかなり冷え込みます。"
      ],
      "answer": "この地域の冬は、北海道ほどではないにせよ、朝方はかなり冷え込みます。",
      "explanation": "Trật tự tự nhiên là「この地域の冬は、北海道ほどではないにせよ、朝方はかなり冷え込みます。」(このちいきのふゆは、ほっかいどうほどではないにせよ、あさがたはかなりひえこみます。)."
    },
    {
      "id": "bridge-n3-14-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Khu phố cổ này càng đi dạo sâu vào càng bắt gặp lắm điều thú vị chẳng thấy chán chút nào.): この古い街並みは、歩けば歩く[___]新しい発見があって飽きません。",
      "answer": "ほど",
      "acceptedAnswers": [
        "ほど"
      ],
      "explanation": "Đáp án là「ほど」— Dùng để nhấn mạnh mức độ dữ dội bằng hình ảnh ví von cụ thể (\"cười đến mức chảy nước mắt\"), so sánh kém hơn (\"không nóng bằng năm ngoái\"), hoặc tả quy luật tỷ lệ thuận \"càng làm thế này thì càng ra thế kia\"."
    },
    {
      "id": "bridge-n3-14-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chương trình hài đó duyên quá mức khiến tôi cười lăn cười bò đến đau cả bụng.):",
      "options": [
        "痛くなるほど笑い転げました。",
        "そのお笑い番組が",
        "面白すぎて、",
        "お腹が"
      ],
      "answer": "そのお笑い番組が面白すぎて、お腹が痛くなるほど笑い転げました。",
      "explanation": "Câu hoàn chỉnh:「そのお笑い番組が面白すぎて、お腹が痛くなるほど笑い転げました。」(そのおわらいばんぐみがおもしろすぎて、おなかがいたくなるほどわらいころげました。)."
    },
    {
      "id": "bridge-n3-14-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ほど・くらい・ば〜ほど」chủ yếu dùng để làm gì?",
      "options": [
        "Ví von cường độ mạnh mẽ của cảm xúc hay trạng thái (〜ほど・〜くらい)",
        "Nêu điều kiện cần thiết để dẫn đến kết quả mong muốn hoặc gợi ý hướng giải quyết (〜ば・〜ばいい)",
        "Kể lại tính chất, cảm nhận của sự việc đã qua (〜かった・〜でした)",
        "Đặt bối cảnh nhân dịp bước vào sự kiện, cột mốc trọng đại (〜に際して・〜にあたって)"
      ],
      "answer": "Ví von cường độ mạnh mẽ của cảm xúc hay trạng thái (〜ほど・〜くらい)",
      "explanation": "Dùng để nhấn mạnh mức độ dữ dội bằng hình ảnh ví von cụ thể (\"cười đến mức chảy nước mắt\"), so sánh kém hơn (\"không nóng bằng năm ngoái\"), hoặc tả quy luật tỷ lệ thuận \"càng làm thế này thì càng ra thế kia\"."
    },
    {
      "id": "bridge-n3-14-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Mùa đông vùng này tuy không buốt giá bằng Hokkaido nhưng tầm sáng sớm cũng lạnh thấu xương.): この地域の冬は、北海道[___]ではないにせよ、朝方はかなり冷え込みます。",
      "answer": "ほど",
      "acceptedAnswers": [
        "ほど"
      ],
      "explanation": "Cụm cần điền là「ほど」. Không dùng ほど để thay mọi chức năng くらい; nghĩa khoảng chừng và nhấn mạnh mức tối thiểu cần phân biệt."
    },
    {
      "id": "bridge-n3-14-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Khu phố cổ này càng đi dạo sâu vào càng bắt gặp lắm điều thú vị chẳng thấy chán chút nào.):",
      "options": [
        "この",
        "歩けば歩くほど新しい発見が",
        "あって飽きません。",
        "古い街並みは、"
      ],
      "answer": "この古い街並みは、歩けば歩くほど新しい発見があって飽きません。",
      "explanation": "Câu hoàn chỉnh:「この古い街並みは、歩けば歩くほど新しい発見があって飽きません。」(このふるいまちなみは、あるけばあるくほどあたらしいはっけんがあってあきません。)."
    }
  ],
  "bridge-n3-15": [
    {
      "id": "bridge-n3-15-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Ứng dụng này không chỉ dễ thao tác mà còn dùng được cả khi ngoại tuyến nữa.): このアプリは操作が簡単な(___ )、オフラインでも使えるのが魅力です。",
      "options": [
        "たとえ",
        "だけでなく",
        "一方で",
        "に対しても"
      ],
      "answer": "だけでなく",
      "explanation": "Giúp bạn mở rộng thêm điểm cộng cho đối tượng (\"không chỉ rẻ mà còn bền\"), than phiền việc lặp đi lặp lại một kiểu chán ngắt, nhấn mạnh đúng trọng tâm hoặc lấy ví dụ cực đoan để làm nổi bật ý."
    },
    {
      "id": "bridge-n3-15-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Trẻ con dạo này chẳng chịu ra ngoài chạy nhảy, cứ ru rú trong phòng xem video suốt.\"?",
      "options": [
        "最近の子ども見てばかりいます。部屋で動画をたちは外で遊ばず、",
        "たちは部屋で動画を見てばかりいます。最近の子ども外で遊ばず、",
        "最近の子どもたちは外で遊ばず、部屋で動画を見てばかりいます。",
        "たちは部屋で動画を最近の子ども見てばかりいます。外で遊ばず、"
      ],
      "answer": "最近の子どもたちは外で遊ばず、部屋で動画を見てばかりいます。",
      "explanation": "Trật tự tự nhiên là「最近の子どもたちは外で遊ばず、部屋で動画を見てばかりいます。」(さいきんのこどもたちはそとであそばず、へやでどうがをみてばかりいます。)."
    },
    {
      "id": "bridge-n3-15-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Cuối năm bận rộn túi bụi đến nỗi liên tiếp mấy ngày liền ngay cả thời gian ăn trưa tôi cũng không xoay ra nổi.): 慌ただしい年末で、昼食をとる時間[___]見つけられない日が続いています。",
      "answer": "さえ",
      "acceptedAnswers": [
        "さえ"
      ],
      "explanation": "Đáp án là「さえ」— Giúp bạn mở rộng thêm điểm cộng cho đối tượng (\"không chỉ rẻ mà còn bền\"), than phiền việc lặp đi lặp lại một kiểu chán ngắt, nhấn mạnh đúng trọng tâm hoặc lấy ví dụ cực đoan để làm nổi bật ý."
    },
    {
      "id": "bridge-n3-15-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Ứng dụng này không chỉ dễ thao tác mà còn dùng được cả khi ngoại tuyến nữa.):",
      "options": [
        "魅力です。",
        "このアプリは操作が",
        "簡単なだけでなく、",
        "オフラインでも",
        "使えるのが"
      ],
      "answer": "このアプリは操作が簡単なだけでなく、オフラインでも使えるのが魅力です。",
      "explanation": "Câu hoàn chỉnh:「このアプリは操作が簡単なだけでなく、オフラインでも使えるのが魅力です。」(このあぷりはそうさがかんたんなだけでなく、おふらいんでもつかえるのがみりょくです。)."
    },
    {
      "id": "bridge-n3-15-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「だけでなく・ばかり・こそ・さえ」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu mục tiêu trạng thái hoặc sự phòng ngừa muốn đạt được (〜ように)",
        "Mở rộng thêm ưu điểm hoặc chỉ trích thói quen làm mãi một thứ (〜だけでなく・〜ばかり)",
        "Mô tả phản ứng bất ngờ ập tới ngay tích tắc sau hành động trước (〜たとたん・〜かと思うと)",
        "Nêu mong muốn sở hữu đồ vật hoặc muốn tự mình làm điều gì (〜がほしい・〜たい)"
      ],
      "answer": "Mở rộng thêm ưu điểm hoặc chỉ trích thói quen làm mãi một thứ (〜だけでなく・〜ばかり)",
      "explanation": "Giúp bạn mở rộng thêm điểm cộng cho đối tượng (\"không chỉ rẻ mà còn bền\"), than phiền việc lặp đi lặp lại một kiểu chán ngắt, nhấn mạnh đúng trọng tâm hoặc lấy ví dụ cực đoan để làm nổi bật ý."
    },
    {
      "id": "bridge-n3-15-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Trẻ con dạo này chẳng chịu ra ngoài chạy nhảy, cứ ru rú trong phòng xem video suốt.): 最近の子どもたちは外で遊ばず、部屋で動画を見て[___]います。",
      "answer": "ばかり",
      "acceptedAnswers": [
        "ばかり"
      ],
      "explanation": "Cụm cần điền là「ばかり」. Không nhầm Vたばかり chỉ vừa mới với Vてばかり chỉ toàn làm một việc."
    },
    {
      "id": "bridge-n3-15-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Cuối năm bận rộn túi bụi đến nỗi liên tiếp mấy ngày liền ngay cả thời gian ăn trưa tôi cũng không xoay ra nổi.):",
      "options": [
        "慌ただしい年末で、",
        "続いています。",
        "昼食をとる時間さえ見つけられない日が"
      ],
      "answer": "慌ただしい年末で、昼食をとる時間さえ見つけられない日が続いています。",
      "explanation": "Câu hoàn chỉnh:「慌ただしい年末で、昼食をとる時間さえ見つけられない日が続いています。」(あわただしいねんまつで、ちゅうしょくをとるじかんさえみつけられないひがつづいています。)."
    }
  ],
  "bridge-n3-16": [
    {
      "id": "bridge-n3-16-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Trong buổi thảo luận tuần tới, tôi dự kiến sẽ thuyết trình về việc phổ cập năng lượng tái tạo.): 来週のゼミでは、再生可能エネルギーの普及(___ )発表する予定です。",
      "options": [
        "がち",
        "として",
        "について",
        "その上"
      ],
      "answer": "について",
      "explanation": "Dùng để khoanh vùng đề tài cuộc thảo luận (\"bàn về vấn đề môi trường\"), xác định đúng đối tượng tiếp nhận thái độ của bạn (\"lễ phép với khách\"), hay đặt ra góc nhìn đánh giá của riêng một ai đó."
    },
    {
      "id": "bridge-n3-16-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Ngay cả với câu hỏi ngô nghê của nhân viên mới, tiền bối lúc nào cũng tận tình giải đáp không một chút khó chịu.\"?",
      "options": [
        "答えてくれます。先輩はいつも嫌な顔ひとつせず丁寧に新人の質問に対しても、",
        "新人の質問に対しても、先輩はいつも嫌な顔ひとつせず丁寧に答えてくれます。",
        "新人の質問に対しても、嫌な顔ひとつせず丁寧に先輩はいつも答えてくれます。",
        "先輩はいつもつせず丁寧に新人の質問に対しても、嫌な顔ひと答えてくれます。"
      ],
      "answer": "新人の質問に対しても、先輩はいつも嫌な顔ひとつせず丁寧に答えてくれます。",
      "explanation": "Trật tự tự nhiên là「新人の質問に対しても、先輩はいつも嫌な顔ひとつせず丁寧に答えてくれます。」(しんじんのしつもんにたいしても、せんぱいはいつもいやなかおひとつせずていねいにこたえてくれます。)."
    },
    {
      "id": "bridge-n3-16-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đối với đứa cú đêm như tôi, cảnh chen chúc đi làm buổi sáng là thử thách cam go nhất mỗi ngày.): 夜型の私[___]、朝の通勤ラッシュは毎日の一番の試練です。",
      "answer": "にとって",
      "acceptedAnswers": [
        "にとって"
      ],
      "explanation": "Đáp án là「にとって」— Dùng để khoanh vùng đề tài cuộc thảo luận (\"bàn về vấn đề môi trường\"), xác định đúng đối tượng tiếp nhận thái độ của bạn (\"lễ phép với khách\"), hay đặt ra góc nhìn đánh giá của riêng một ai đó."
    },
    {
      "id": "bridge-n3-16-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Trong buổi thảo luận tuần tới, tôi dự kiến sẽ thuyết trình về việc phổ cập năng lượng tái tạo.):",
      "options": [
        "普及に",
        "ついて発表する予定",
        "来週のゼミでは、",
        "です。",
        "再生可能エネルギーの"
      ],
      "answer": "来週のゼミでは、再生可能エネルギーの普及について発表する予定です。",
      "explanation": "Câu hoàn chỉnh:「来週のゼミでは、再生可能エネルギーの普及について発表する予定です。」(らいしゅうのぜみでは、さいせいかのうえねるぎーのふきゅうについてはっぴょうするよていです。)."
    },
    {
      "id": "bridge-n3-16-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「について・に関して・に対して・にとって」chủ yếu dùng để làm gì?",
      "options": [
        "Nhờ vả, chỉ dẫn người khác làm một việc lịch sự (〜てください)",
        "Tổng kết kết cục đáng tiếc sau chuỗi dài trăn trở hoặc thành quả sau quá trình cân nhắc (〜あげく・〜末に)",
        "Khoanh vùng chủ đề bàn luận hay nghiên cứu (〜について・〜に関して)",
        "Kể chuyện bản thân chịu tác động hay gặp phiền toái từ người khác (N に Vられる)"
      ],
      "answer": "Khoanh vùng chủ đề bàn luận hay nghiên cứu (〜について・〜に関して)",
      "explanation": "Dùng để khoanh vùng đề tài cuộc thảo luận (\"bàn về vấn đề môi trường\"), xác định đúng đối tượng tiếp nhận thái độ của bạn (\"lễ phép với khách\"), hay đặt ra góc nhìn đánh giá của riêng một ai đó."
    },
    {
      "id": "bridge-n3-16-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Ngay cả với câu hỏi ngô nghê của nhân viên mới, tiền bối lúc nào cũng tận tình giải đáp không một chút khó chịu.): 新人の質問[___]、先輩はいつも嫌な顔ひとつせず丁寧に答えてくれます。",
      "answer": "に対しても",
      "acceptedAnswers": [
        "に対しても"
      ],
      "explanation": "Cụm cần điền là「に対しても」. にとって không dùng để đánh dấu người nhận một hành động trao tặng."
    },
    {
      "id": "bridge-n3-16-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đối với đứa cú đêm như tôi, cảnh chen chúc đi làm buổi sáng là thử thách cam go nhất mỗi ngày.):",
      "options": [
        "通勤ラッシュは",
        "毎日の一番の試練",
        "って、朝の",
        "夜型の私にと",
        "です。"
      ],
      "answer": "夜型の私にとって、朝の通勤ラッシュは毎日の一番の試練です。",
      "explanation": "Câu hoàn chỉnh:「夜型の私にとって、朝の通勤ラッシュは毎日の一番の試練です。」(よるがたのわたしにとって、あさのつうきんらっしゅはまいにちのいちばんのしれんです。)."
    }
  ],
  "bridge-n3-17": [
    {
      "id": "bridge-n3-17-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Cùng là một món mì thôi mà tùy từng vùng miền lại có cách nêm nếm và nguyên liệu khác hẳn nhau.): 同じ麺料理でも、地域(___ )味付けや具材がまったく異なります。",
      "options": [
        "なくてはなりません",
        "わけではない",
        "というのは",
        "によって"
      ],
      "answer": "によって",
      "explanation": "Giúp bạn giải thích sự đa dạng tùy từng trường hợp (\"tùy vùng miền mà khẩu vị khác nhau\"), trích dẫn nguồn tin đáng tin cậy trước khi báo cáo, hoặc giới thiệu vai trò, tư cách tham gia của mình."
    },
    {
      "id": "bridge-n3-17-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Theo thông báo của Cơ quan Khí tượng, mùa mưa năm nay đến sớm hơn mọi năm khoảng một tuần.\"?",
      "options": [
        "気象庁の発表によると、今年の梅雨入りは例年より一週間ほど早いそうです。",
        "梅雨入りは例年より一週間ほど早いそうです。気象庁の発表によると、今年の",
        "気象庁の発表に一週間ほど早いそうです。梅雨入りは例年よりよると、今年の",
        "一週間ほど早いそうです。例年より気象庁の発表に梅雨入りはよると、今年の"
      ],
      "answer": "気象庁の発表によると、今年の梅雨入りは例年より一週間ほど早いそうです。",
      "explanation": "Trật tự tự nhiên là「気象庁の発表によると、今年の梅雨入りは例年より一週間ほど早いそうです。」(きしょうちょうのはっぴょうによると、ことしのつゆいりはれいねんよりいっしゅうかんほどはやいそうです。)."
    },
    {
      "id": "bridge-n3-17-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Sau khi tốt nghiệp tôi muốn về quê làm đại sứ du lịch địa phương để quảng bá nét đẹp quê hương.): 卒業後は地元へ戻り、地域の観光大使[___]魅力を発信したいと考えています。",
      "answer": "として",
      "acceptedAnswers": [
        "として"
      ],
      "explanation": "Đáp án là「として」— Giúp bạn giải thích sự đa dạng tùy từng trường hợp (\"tùy vùng miền mà khẩu vị khác nhau\"), trích dẫn nguồn tin đáng tin cậy trước khi báo cáo, hoặc giới thiệu vai trò, tư cách tham gia của mình."
    },
    {
      "id": "bridge-n3-17-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Cùng là một món mì thôi mà tùy từng vùng miền lại có cách nêm nếm và nguyên liệu khác hẳn nhau.):",
      "options": [
        "同じ麺料理でも、",
        "よって味付けや具材が",
        "地域に",
        "まったく異なります。"
      ],
      "answer": "同じ麺料理でも、地域によって味付けや具材がまったく異なります。",
      "explanation": "Câu hoàn chỉnh:「同じ麺料理でも、地域によって味付けや具材がまったく異なります。」(おなじめんりょうりでも、ちいきによってあじつけやぐざいがまったくことなります。)."
    },
    {
      "id": "bridge-n3-17-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「によって・によると・として」chủ yếu dùng để làm gì?",
      "options": [
        "Cảnh báo nguy cơ, rủi ro xấu có khả năng xảy ra nếu không ngăn chặn (〜おそれがある・〜かねない)",
        "Biến hành động thành đối tượng để đánh giá, kể sở thích hay sự đãng trí (〜のは・〜のが・〜のを)",
        "Xin phép thực hiện hoặc nhắc nhở quy định cấm đoán (〜てもいい・〜てはいけない)",
        "Nêu sự biến thiên tùy điều kiện hoặc dẫn nguồn thông tin tin cậy (〜によって・〜によると)"
      ],
      "answer": "Nêu sự biến thiên tùy điều kiện hoặc dẫn nguồn thông tin tin cậy (〜によって・〜によると)",
      "explanation": "Giúp bạn giải thích sự đa dạng tùy từng trường hợp (\"tùy vùng miền mà khẩu vị khác nhau\"), trích dẫn nguồn tin đáng tin cậy trước khi báo cáo, hoặc giới thiệu vai trò, tư cách tham gia của mình."
    },
    {
      "id": "bridge-n3-17-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Theo thông báo của Cơ quan Khí tượng, mùa mưa năm nay đến sớm hơn mọi năm khoảng một tuần.): 気象庁の発表[___]、今年の梅雨入りは例年より一週間ほど早いそうです。",
      "answer": "によると",
      "acceptedAnswers": [
        "によると"
      ],
      "explanation": "Cụm cần điền là「によると」. Không dùng によると làm phương tiện; thường kết hợp đuôi truyền tin như そうだ."
    },
    {
      "id": "bridge-n3-17-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Sau khi tốt nghiệp tôi muốn về quê làm đại sứ du lịch địa phương để quảng bá nét đẹp quê hương.):",
      "options": [
        "考えています。",
        "地域の観光大使と",
        "して魅力を",
        "発信したいと",
        "卒業後は地元へ戻り、"
      ],
      "answer": "卒業後は地元へ戻り、地域の観光大使として魅力を発信したいと考えています。",
      "explanation": "Câu hoàn chỉnh:「卒業後は地元へ戻り、地域の観光大使として魅力を発信したいと考えています。」(そつぎょうごはじもとへもどり、ちいきのかんこうたいしとしてみりょくをはっしんしたいとかんがえています。)."
    }
  ],
  "bridge-n3-18": [
    {
      "id": "bridge-n3-18-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (So với vài năm trước thì số cửa hàng chấp nhận thanh toán không tiền mặt tăng vượt bậc hẳn.): 数年前(___ )みると、キャッシュレス決済が使える店が格段に増えました。",
      "options": [
        "と比べて",
        "飲みかけ",
        "ことになりました",
        "ことにする"
      ],
      "answer": "と比べて",
      "explanation": "Dùng để đặt mốc đối chiếu xem cái này thay đổi ra sao so với trước kia, đề xuất phương án thế chỗ hay bù trừ có qua có lại, và cân bằng hai mặt song song của cùng một vấn đề."
    },
    {
      "id": "bridge-n3-18-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Sáng nay tôi đã đứng ra chủ trì cuộc họp thay cho anh tiền bối bị ốm.\"?",
      "options": [
        "体調を崩した先輩の代わりに、今朝の務めました。会議は私が司会を",
        "代わりに、今朝の務めました。崩した先輩の体調を会議は私が司会を",
        "代わりに、今朝の務めました。体調を崩した先輩の会議は私が司会を",
        "体調を崩した先輩の代わりに、今朝の会議は私が司会を務めました。"
      ],
      "answer": "体調を崩した先輩の代わりに、今朝の会議は私が司会を務めました。",
      "explanation": "Trật tự tự nhiên là「体調を崩した先輩の代わりに、今朝の会議は私が司会を務めました。」(たいちょうをくずしたせんぱいのかわりに、けさのかいぎはわたしがしかいをつとめました。)."
    },
    {
      "id": "bridge-n3-18-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Làm việc tại nhà giúp giảm gánh nặng đi lại, nhưng mặt khác lại dễ khiến người ta lười vận động.): 在宅勤務は通勤の負担が減る[___]、運動不足になりやすいという課題もあります。",
      "answer": "一方で",
      "acceptedAnswers": [
        "一方で"
      ],
      "explanation": "Đáp án là「一方で」— Dùng để đặt mốc đối chiếu xem cái này thay đổi ra sao so với trước kia, đề xuất phương án thế chỗ hay bù trừ có qua có lại, và cân bằng hai mặt song song của cùng một vấn đề."
    },
    {
      "id": "bridge-n3-18-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (So với vài năm trước thì số cửa hàng chấp nhận thanh toán không tiền mặt tăng vượt bậc hẳn.):",
      "options": [
        "数年前と",
        "増えました。",
        "比べてみると、",
        "使える店が格段に",
        "キャッシュレス決済が"
      ],
      "answer": "数年前と比べてみると、キャッシュレス決済が使える店が格段に増えました。",
      "explanation": "Câu hoàn chỉnh:「数年前と比べてみると、キャッシュレス決済が使える店が格段に増えました。」(すうねんまえとくらべてみると、きゃっしゅれすけっさいがつかえるみせがかくだんにふえました。)."
    },
    {
      "id": "bridge-n3-18-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「に比べて・代わりに・一方で」chủ yếu dùng để làm gì?",
      "options": [
        "Đối chiếu với mốc so sánh hoặc thay thế, bù đắp qua lại giữa hai việc (〜に比べて・〜代わりに)",
        "Kể chuỗi hành động nối tiếp hoặc nhấn mạnh thứ tự trước–sau (〜て・〜てから)",
        "Bộc lộ cảm xúc, trạng thái nảy sinh tự nhiên từ một sự việc vừa nghe hoặc vừa gặp (〜て・〜で)",
        "Từ chối khéo léo, nhã nhặn vì vượt quá thẩm quyền hoặc không thể đáp ứng (〜かねる)"
      ],
      "answer": "Đối chiếu với mốc so sánh hoặc thay thế, bù đắp qua lại giữa hai việc (〜に比べて・〜代わりに)",
      "explanation": "Dùng để đặt mốc đối chiếu xem cái này thay đổi ra sao so với trước kia, đề xuất phương án thế chỗ hay bù trừ có qua có lại, và cân bằng hai mặt song song của cùng một vấn đề."
    },
    {
      "id": "bridge-n3-18-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Sáng nay tôi đã đứng ra chủ trì cuộc họp thay cho anh tiền bối bị ốm.): 体調を崩した先輩の[___]、今朝の会議は私が司会を務めました。",
      "answer": "代わりに",
      "acceptedAnswers": [
        "代わりに"
      ],
      "explanation": "Cụm cần điền là「代わりに」. 代わりに không luôn có nghĩa người thay người; có thể cân đối lợi ích và bất lợi."
    },
    {
      "id": "bridge-n3-18-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Làm việc tại nhà giúp giảm gánh nặng đi lại, nhưng mặt khác lại dễ khiến người ta lười vận động.):",
      "options": [
        "いう課題もあります。",
        "なりやすいと",
        "在宅勤務は通勤の負担が",
        "運動不足に",
        "減る一方で、"
      ],
      "answer": "在宅勤務は通勤の負担が減る一方で、運動不足になりやすいという課題もあります。",
      "explanation": "Câu hoàn chỉnh:「在宅勤務は通勤の負担が減る一方で、運動不足になりやすいという課題もあります。」(ざいたくきんむはつうきんのふたんがへるいっぽうで、うんどうぶそくになりやすいというかだいもあります。)."
    }
  ],
  "bridge-n3-19": [
    {
      "id": "bridge-n3-19-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Muốn giỏi ngoại ngữ thì bí quyết là đừng ngại, ngày nào cũng mở miệng nói thành tiếng đấy.): 語学を上達させたいなら、恥ずかしがらずに毎日声に出して話す(___ )よ。",
      "options": [
        "ようになりました",
        "っぱなし",
        "ことです",
        "間に"
      ],
      "answer": "ことです",
      "explanation": "Giúp bạn đưa ra lời khuyên chân thành từ kinh nghiệm thực tế, nhấn mạnh trách nhiệm đạo đức hiển nhiên ai cũng nên tuân theo, hoặc nói thẳng điều mình mong người đối diện làm giúp."
    },
    {
      "id": "bridge-n3-19-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Khi nhận ra mình sai, tôi nghĩ trước khi giải thích dài dòng thì điều đầu tiên nên làm là thẳng thắn xin lỗi.\"?",
      "options": [
        "間違いに気づいたときは、言い訳を並べる前にまず素直に謝るべきだと思います。",
        "言い訳を並べる前にまず素直に謝るべきだと思います。気づいたときは、間違いに",
        "言い訳を並べる前にまず素直に謝るべきだと気づいたときは、思います。間違いに",
        "気づいたときは、思います。まず素直に謝るべきだと言い訳を並べる前に間違いに"
      ],
      "answer": "間違いに気づいたときは、言い訳を並べる前にまず素直に謝るべきだと思います。",
      "explanation": "Trật tự tự nhiên là「間違いに気づいたときは、言い訳を並べる前にまず素直に謝るべきだと思います。」(まちがいにきづいたときは、いいわけをならべるまえにまずすなおにあやまるべきだとおもいます。)."
    },
    {
      "id": "bridge-n3-19-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Sắp tới anh có chuyện quan trọng muốn nói, em cố nghe hết đừng ngắt lời anh nhé.): これから大切な話をするから、最後まで遮らずに聞い[___]んだ。",
      "answer": "てほしい",
      "acceptedAnswers": [
        "てほしい"
      ],
      "explanation": "Đáp án là「てほしい」— Giúp bạn đưa ra lời khuyên chân thành từ kinh nghiệm thực tế, nhấn mạnh trách nhiệm đạo đức hiển nhiên ai cũng nên tuân theo, hoặc nói thẳng điều mình mong người đối diện làm giúp."
    },
    {
      "id": "bridge-n3-19-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Muốn giỏi ngoại ngữ thì bí quyết là đừng ngại, ngày nào cũng mở miệng nói thành tiếng đấy.):",
      "options": [
        "上達させたいなら、",
        "らずに毎日声に",
        "出して話すことですよ。",
        "恥ずかしが",
        "語学を"
      ],
      "answer": "語学を上達させたいなら、恥ずかしがらずに毎日声に出して話すことですよ。",
      "explanation": "Câu hoàn chỉnh:「語学を上達させたいなら、恥ずかしがらずに毎日声に出して話すことですよ。」(ごがくをじょうたつさせたいなら、はずかしがらずにまいにちこえにだしてはなすことですよ。)."
    },
    {
      "id": "bridge-n3-19-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ことだ・べきだ・てほしい・てもらいたい」chủ yếu dùng để làm gì?",
      "options": [
        "Diễn tả cảm giác thể chất hay tâm trạng dâng trào đến mức không chịu nổi (〜てたまらない・〜てしょうがない)",
        "Lồng câu hỏi thắc mắc hay phân vân có–không vào giữa câu trần thuật (〜か・〜かどうか)",
        "Khuyên kinh nghiệm thiết thực hoặc nhắc chuẩn mực đạo lý đáng phải làm (〜ことだ・〜べきだ)",
        "Khuyên can đừng làm việc gì (〜ないでください)"
      ],
      "answer": "Khuyên kinh nghiệm thiết thực hoặc nhắc chuẩn mực đạo lý đáng phải làm (〜ことだ・〜べきだ)",
      "explanation": "Giúp bạn đưa ra lời khuyên chân thành từ kinh nghiệm thực tế, nhấn mạnh trách nhiệm đạo đức hiển nhiên ai cũng nên tuân theo, hoặc nói thẳng điều mình mong người đối diện làm giúp."
    },
    {
      "id": "bridge-n3-19-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Khi nhận ra mình sai, tôi nghĩ trước khi giải thích dài dòng thì điều đầu tiên nên làm là thẳng thắn xin lỗi.): 間違いに気づいたときは、言い訳を並べる前にまず素直に謝る[___]と思います。",
      "answer": "べきだ",
      "acceptedAnswers": [
        "べきだ"
      ],
      "explanation": "Cụm cần điền là「べきだ」. するべき và すべき đều gặp; べき không phải mệnh lệnh nhẹ trong mọi tình huống."
    },
    {
      "id": "bridge-n3-19-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Sắp tới anh có chuyện quan trọng muốn nói, em cố nghe hết đừng ngắt lời anh nhé.):",
      "options": [
        "これから",
        "聞いてほしいんだ。",
        "遮らずに",
        "大切な話をするから、",
        "最後まで"
      ],
      "answer": "これから大切な話をするから、最後まで遮らずに聞いてほしいんだ。",
      "explanation": "Câu hoàn chỉnh:「これから大切な話をするから、最後まで遮らずに聞いてほしいんだ。」(これからたいせつなはなしをするから、さいごまでさえぎらずにきいてほしいんだ。)."
    }
  ],
  "bridge-n3-20": [
    {
      "id": "bridge-n3-20-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Mùa đông hanh khô dễ bị cảm cúm lắm nên tôi luôn đặt máy tạo ẩm trong phòng.): 冬場は乾燥して風邪をひき(___ )なので、部屋に加湿器を置くようにしています。",
      "options": [
        "がち",
        "ため",
        "最中に",
        "ばよかった"
      ],
      "answer": "がち",
      "explanation": "Dùng khi nhận ra một thói quen hay xu hướng xấu dễ lặp lại (\"dạo này hay bị ốm\"), cảm nhận cơ thể hay tình hình mới chớm có dấu hiệu nhẹ (\"hơi có vẻ trễ giờ\"), hoặc thuật lại cảm xúc lộ ra mặt của người khác."
    },
    {
      "id": "bridge-n3-20-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Chắc tại tuần này tăng ca liên tục mấy ngày liền nên tôi hơi thiếu ngủ, đầu óc cứ lơ mơ.\"?",
      "options": [
        "ぼんやりします。少し寝不足気味で頭が今週は連日残業が続いたせいか、",
        "今週は連日残業が続いたせいか、少し寝不足気味で頭がぼんやりします。",
        "今週はぼんやりします。連日残業が少し寝不足気味で頭が続いたせいか、",
        "連日残業が今週は少し寝不足気味で頭がぼんやりします。続いたせいか、"
      ],
      "answer": "今週は連日残業が続いたせいか、少し寝不足気味で頭がぼんやりします。",
      "explanation": "Trật tự tự nhiên là「今週は連日残業が続いたせいか、少し寝不足気味で頭がぼんやりします。」(こんしゅうはれんじつざんぎょうがつづいたせいか、すこしねぶそくぎみであたまがぼんやりします。)."
    },
    {
      "id": "bridge-n3-20-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Con chó nhà tôi hễ nghe tiếng sấm là lúc nào cũng chui tọt vào góc ghế sofa tỏ vẻ sợ hãi.): うちの犬は雷の音が鳴ると、いつもソファの隅に隠れて[___]。",
      "answer": "怖がります",
      "acceptedAnswers": [
        "怖がります"
      ],
      "explanation": "Đáp án là「怖がります」— Dùng khi nhận ra một thói quen hay xu hướng xấu dễ lặp lại (\"dạo này hay bị ốm\"), cảm nhận cơ thể hay tình hình mới chớm có dấu hiệu nhẹ (\"hơi có vẻ trễ giờ\"), hoặc thuật lại cảm xúc lộ ra mặt của người khác."
    },
    {
      "id": "bridge-n3-20-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Mùa đông hanh khô dễ bị cảm cúm lắm nên tôi luôn đặt máy tạo ẩm trong phòng.):",
      "options": [
        "冬場は乾燥して風邪を",
        "しています。",
        "部屋に加湿器を",
        "ひきがちなので、",
        "置くように"
      ],
      "answer": "冬場は乾燥して風邪をひきがちなので、部屋に加湿器を置くようにしています。",
      "explanation": "Câu hoàn chỉnh:「冬場は乾燥して風邪をひきがちなので、部屋に加湿器を置くようにしています。」(ふゆばはかんそうしてかぜをひきがちなので、へやにかしつきをおくようにしています。)."
    },
    {
      "id": "bridge-n3-20-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「がち・気味・がる」chủ yếu dùng để làm gì?",
      "options": [
        "Thể hiện sự trân trọng, biết ơn khi nhận được sự chỉ bảo hay giúp đỡ từ bề trên (〜ていただく・〜てくださる)",
        "Khẳng định suy luận chắc chắn gần như tuyệt đối (〜に違いない・〜に決まっている)",
        "Nói về kỹ năng có thể làm và sở thích cá nhân (〜ことができる・趣味は〜ことです)",
        "Nhận xét xu hướng dễ mắc lỗi hoặc dấu hiệu chớm xuất hiện (〜がち・〜気味)"
      ],
      "answer": "Nhận xét xu hướng dễ mắc lỗi hoặc dấu hiệu chớm xuất hiện (〜がち・〜気味)",
      "explanation": "Dùng khi nhận ra một thói quen hay xu hướng xấu dễ lặp lại (\"dạo này hay bị ốm\"), cảm nhận cơ thể hay tình hình mới chớm có dấu hiệu nhẹ (\"hơi có vẻ trễ giờ\"), hoặc thuật lại cảm xúc lộ ra mặt của người khác."
    },
    {
      "id": "bridge-n3-20-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Chắc tại tuần này tăng ca liên tục mấy ngày liền nên tôi hơi thiếu ngủ, đầu óc cứ lơ mơ.): 今週は連日残業が続いたせいか、少し寝不足[___]で頭がぼんやりします。",
      "answer": "気味",
      "acceptedAnswers": [
        "気味"
      ],
      "explanation": "Cụm cần điền là「気味」. Không dùng がる để tuyên bố trực tiếp cảm giác bên trong của chính mình trong câu thông thường."
    },
    {
      "id": "bridge-n3-20-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Con chó nhà tôi hễ nghe tiếng sấm là lúc nào cũng chui tọt vào góc ghế sofa tỏ vẻ sợ hãi.):",
      "options": [
        "鳴ると、いつも",
        "ります。",
        "ソファの隅に",
        "うちの犬は雷の音が",
        "隠れて怖が"
      ],
      "answer": "うちの犬は雷の音が鳴ると、いつもソファの隅に隠れて怖がります。",
      "explanation": "Câu hoàn chỉnh:「うちの犬は雷の音が鳴ると、いつもソファの隅に隠れて怖がります。」(うちのいぬはかみなりのおとがなると、いつもそふぁのすみにかくれてこわがります。)."
    }
  ],
  "bridge-n3-21": [
    {
      "id": "bridge-n3-21-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Nói tóm lại là từ tháng sau hình thức làm việc sẽ chuyển hẳn sang làm từ xa đúng không ạ?): 要するに、来月から勤務形態が完全リモートに変わる(___ )ですね。",
      "options": [
        "わけではありません",
        "さえ",
        "のに",
        "ということ"
      ],
      "answer": "ということ",
      "explanation": "Giúp bạn tóm tắt lại ý chính sau một hồi phân tích (\"nói tóm lại là thế này\"), giải thích rõ định nghĩa một từ lạ cho người chưa biết, hoặc chỉnh nhẹ cách gọi cho sát thực tế hơn."
    },
    {
      "id": "bridge-n3-21-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Chữ \"warikan\" dùng để chỉ việc mọi người chia đều tiền bữa ăn ra để cùng trả.\"?",
      "options": [
        "「割り勘」とみんなで均等にいうのは、食事代を分け合って払うことを指します。",
        "いうのは、食事代をみんなで均等に分け合って払うこと「割り勘」とを指します。",
        "「割り勘」というのは、食事代をみんなで均等に分け合って払うことを指します。",
        "いうのは、食事代を「割り勘」と分け合って払うことみんなで均等にを指します。"
      ],
      "answer": "「割り勘」というのは、食事代をみんなで均等に分け合って払うことを指します。",
      "explanation": "Trật tự tự nhiên là「「割り勘」というのは、食事代をみんなで均等に分け合って払うことを指します。」(「わりかん」というのは、しょくじだいをみんなできんとうにわけあってはらうことをさします。)."
    },
    {
      "id": "bridge-n3-21-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Thời tiết hôm nay nói là mát mẻ thì chưa tới, phải gọi là hơi se lạnh luôn mới đúng.): 今日の空模様は、涼しい[___]肌寒いくらいの気温ですね。",
      "answer": "というより",
      "acceptedAnswers": [
        "というより"
      ],
      "explanation": "Đáp án là「というより」— Giúp bạn tóm tắt lại ý chính sau một hồi phân tích (\"nói tóm lại là thế này\"), giải thích rõ định nghĩa một từ lạ cho người chưa biết, hoặc chỉnh nhẹ cách gọi cho sát thực tế hơn."
    },
    {
      "id": "bridge-n3-21-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Nói tóm lại là từ tháng sau hình thức làm việc sẽ chuyển hẳn sang làm từ xa đúng không ạ?):",
      "options": [
        "完全リモートに",
        "変わるということ",
        "ですね。",
        "要するに、来月から",
        "勤務形態が"
      ],
      "answer": "要するに、来月から勤務形態が完全リモートに変わるということですね。",
      "explanation": "Câu hoàn chỉnh:「要するに、来月から勤務形態が完全リモートに変わるということですね。」(ようするに、らいげつからきんむけいたいがかんぜんりもーとにかわるということですね。)."
    },
    {
      "id": "bridge-n3-21-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ということ・というのは・というより」chủ yếu dùng để làm gì?",
      "options": [
        "Kể kinh nghiệm từng trải và liệt kê vài hoạt động tiêu biểu (〜たことがある・〜たり〜たりする)",
        "Nêu mục tiêu rõ ràng thúc đẩy hành động hoặc mục đích vì lợi ích của ai (〜ために)",
        "Gạt đi vì hoàn cảnh không cho phép hoặc nhấn mạnh sự chênh lệch trái hẳn mức tưởng tượng (〜どころではない・〜どころか)",
        "Định nghĩa khái niệm hay chốt lại ý nghĩa thực sự của sự việc (〜というのは・〜ということだ)"
      ],
      "answer": "Định nghĩa khái niệm hay chốt lại ý nghĩa thực sự của sự việc (〜というのは・〜ということだ)",
      "explanation": "Giúp bạn tóm tắt lại ý chính sau một hồi phân tích (\"nói tóm lại là thế này\"), giải thích rõ định nghĩa một từ lạ cho người chưa biết, hoặc chỉnh nhẹ cách gọi cho sát thực tế hơn."
    },
    {
      "id": "bridge-n3-21-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Chữ \"warikan\" dùng để chỉ việc mọi người chia đều tiền bữa ăn ra để cùng trả.): 「割り勘」[___]、食事代をみんなで均等に分け合って払うことを指します。",
      "answer": "というのは",
      "acceptedAnswers": [
        "というのは"
      ],
      "explanation": "Cụm cần điền là「というのは」. Nguồn tin hay kết luận phải rõ trong ngữ cảnh; không chỉ nhìn riêng phần đuôi câu."
    },
    {
      "id": "bridge-n3-21-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Thời tiết hôm nay nói là mát mẻ thì chưa tới, phải gọi là hơi se lạnh luôn mới đúng.):",
      "options": [
        "いうより",
        "涼しいと",
        "今日の空模様は、",
        "肌寒いくらいの",
        "気温ですね。"
      ],
      "answer": "今日の空模様は、涼しいというより肌寒いくらいの気温ですね。",
      "explanation": "Câu hoàn chỉnh:「今日の空模様は、涼しいというより肌寒いくらいの気温ですね。」(きょうのそらもようは、すずしいというよりはだざむいくらいのきおんですね。)."
    }
  ],
  "bridge-n3-22": [
    {
      "id": "bridge-n3-22-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Đã vấp phải bao nhiêu trở ngại, ấy vậy mà nhờ không bỏ cuộc và làm mẫu thử liên tục, chúng tôi đã thương mại hóa thành công.): 何度も壁にぶつかりました。(___ )諦めずに試作を重ねた結果、製品化に成功しました。",
      "options": [
        "によって",
        "べきだ",
        "それでも",
        "ほど"
      ],
      "answer": "それでも",
      "explanation": "Là bộ từ nối giúp câu chuyện có nhịp chuyển mạch mượt mà: giữ vững lập trường dù gặp cản trở, bồi thêm lý do nặng ký hơn, kể cú ngoặt bất ngờ trớ trêu, hoặc khéo léo bẻ lái sang chuyện mới."
    },
    {
      "id": "bridge-n3-22-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Khách sạn trước ga có vị trí đắc địa lắm. Thêm nữa tiệc buffet sáng cũng được khen nức nở.\"?",
      "options": [
        "評判も上々です。です。その上、朝食ビュッフェの駅前のホテルは立地が抜群",
        "駅前のホテルは朝食ビュッフェのです。その上、評判も上々です。立地が抜群",
        "駅前のホテルはです。その上、評判も上々です。朝食ビュッフェの立地が抜群",
        "駅前のホテルは立地が抜群です。その上、朝食ビュッフェの評判も上々です。"
      ],
      "answer": "駅前のホテルは立地が抜群です。その上、朝食ビュッフェの評判も上々です。",
      "explanation": "Trật tự tự nhiên là「駅前のホテルは立地が抜群です。その上、朝食ビュッフェの評判も上々です。」(えきまえのほてるはりっちがばつぐんです。そのうえ、ちょうしょくびゅっふぇのひょうばんもじょうじょうです。)."
    },
    {
      "id": "bridge-n3-22-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Nghe bảo trời nắng nên tôi ra đường tay không. Nào ngờ quá trưa một cái là mưa trút như thác.): 晴れると聞いて傘を持たずに出ました。[___]、昼過ぎから土砂降りになってしまいました。",
      "answer": "ところが",
      "acceptedAnswers": [
        "ところが"
      ],
      "explanation": "Đáp án là「ところが」— Là bộ từ nối giúp câu chuyện có nhịp chuyển mạch mượt mà: giữ vững lập trường dù gặp cản trở, bồi thêm lý do nặng ký hơn, kể cú ngoặt bất ngờ trớ trêu, hoặc khéo léo bẻ lái sang chuyện mới."
    },
    {
      "id": "bridge-n3-22-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Đã vấp phải bao nhiêu trở ngại, ấy vậy mà nhờ không bỏ cuộc và làm mẫu thử liên tục, chúng tôi đã thương mại hóa thành công.):",
      "options": [
        "それでも諦めずに試作を",
        "ぶつかりました。",
        "何度も壁に",
        "重ねた結果、製品化に",
        "成功しました。"
      ],
      "answer": "何度も壁にぶつかりました。それでも諦めずに試作を重ねた結果、製品化に成功しました。",
      "explanation": "Câu hoàn chỉnh:「何度も壁にぶつかりました。それでも諦めずに試作を重ねた結果、製品化に成功しました。」(なんどもかべにぶつかりました。それでもあきらめずにしさくをかさねたけっか、せいひんかにせいこうしました。)."
    },
    {
      "id": "bridge-n3-22-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「それでも・その上・ところが・ところで」chủ yếu dùng để làm gì?",
      "options": [
        "Trò chuyện gần gũi, suồng sã với bạn bè và người thân trong gia đình",
        "Đoán nhanh qua dáng vẻ, biểu hiện nhìn thấy trước mắt (〜そうだ)",
        "Nối ý kiên trì bất chấp khó khăn hoặc bổ sung thêm ưu/nhược điểm cùng chiều (それでも・その上)",
        "Tạm gác một yếu tố sang bên để tập trung bàn trọng tâm chính hoặc tách ngoại lệ (〜はともかく・〜は別として)"
      ],
      "answer": "Nối ý kiên trì bất chấp khó khăn hoặc bổ sung thêm ưu/nhược điểm cùng chiều (それでも・その上)",
      "explanation": "Là bộ từ nối giúp câu chuyện có nhịp chuyển mạch mượt mà: giữ vững lập trường dù gặp cản trở, bồi thêm lý do nặng ký hơn, kể cú ngoặt bất ngờ trớ trêu, hoặc khéo léo bẻ lái sang chuyện mới."
    },
    {
      "id": "bridge-n3-22-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Khách sạn trước ga có vị trí đắc địa lắm. Thêm nữa tiệc buffet sáng cũng được khen nức nở.): 駅前のホテルは立地が抜群です。[___]、朝食ビュッフェの評判も上々です。",
      "answer": "その上",
      "acceptedAnswers": [
        "その上"
      ],
      "explanation": "Cụm cần điền là「その上」. Chọn liên từ theo quan hệ ý nghĩa, không chỉ dựa vào vị trí đứng đầu câu."
    },
    {
      "id": "bridge-n3-22-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Nghe bảo trời nắng nên tôi ra đường tay không. Nào ngờ quá trưa một cái là mưa trút như thác.):",
      "options": [
        "昼過ぎから土砂降りに",
        "なってしまいました。",
        "持たずに出",
        "ました。ところが、",
        "晴れると聞いて傘を"
      ],
      "answer": "晴れると聞いて傘を持たずに出ました。ところが、昼過ぎから土砂降りになってしまいました。",
      "explanation": "Câu hoàn chỉnh:「晴れると聞いて傘を持たずに出ました。ところが、昼過ぎから土砂降りになってしまいました。」(はれるときいてかさをもたずにでました。ところが、ひるすぎからどしゃぶりになってしまいました。)."
    }
  ],
  "bridge-n3-23": [
    {
      "id": "bridge-n3-23-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Hồi mới vào công ty, tôi bị bắt nghe điện thoại khách hàng thay tiền bối suốt dù vốn rất ngại chuyện đó.): 新入社員の頃は、先輩の代わりに苦手な電話応対を何度も(___ )。",
      "options": [
        "ことになる",
        "やらされました",
        "代わりに",
        "怖がります"
      ],
      "answer": "やらされました",
      "explanation": "Dùng khi than thở mình bị ép làm điều không muốn (\"bị bắt trực thêm\"), động viên người khác gạt bỏ nỗi lo thừa (\"chẳng việc gì phải cuống cả\"), hoặc nhấn mạnh trách nhiệm bắt buộc phải hoàn thành."
    },
    {
      "id": "bridge-n3-23-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Sai sót thì ai chẳng có lúc mắc phải, bạn không việc gì phải tự dằn vặt mình nặng nề đến vậy đâu.\"?",
      "options": [
        "ありませんよ。ミスは誰にでもあるものですから、そこまで自分を責めることは",
        "あるものですから、そこまで自分をありませんよ。ミスは誰にでも責めることは",
        "ミスは誰にでもありませんよ。そこまで自分をあるものですから、責めることは",
        "ミスは誰にでもあるものですから、そこまで自分を責めることはありませんよ。"
      ],
      "answer": "ミスは誰にでもあるものですから、そこまで自分を責めることはありませんよ。",
      "explanation": "Trật tự tự nhiên là「ミスは誰にでもあるものですから、そこまで自分を責めることはありませんよ。」(みすはだれにでもあるものですから、そこまでじぶんをせめることはありませんよ。)."
    },
    {
      "id": "bridge-n3-23-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Chỉ còn hai ngày nữa là hết hạn rồi, nội trong tối nay tôi bắt buộc phải hoàn thiện xong bản thiết kế.): 締め切りまであと二日しかないので、今夜中にデザイン案を仕上げ[___]。",
      "answer": "なくてはなりません",
      "acceptedAnswers": [
        "なくてはなりません"
      ],
      "explanation": "Đáp án là「なくてはなりません」— Dùng khi than thở mình bị ép làm điều không muốn (\"bị bắt trực thêm\"), động viên người khác gạt bỏ nỗi lo thừa (\"chẳng việc gì phải cuống cả\"), hoặc nhấn mạnh trách nhiệm bắt buộc phải hoàn thành."
    },
    {
      "id": "bridge-n3-23-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Hồi mới vào công ty, tôi bị bắt nghe điện thoại khách hàng thay tiền bối suốt dù vốn rất ngại chuyện đó.):",
      "options": [
        "頃は、先輩の代わりに",
        "新入社員の",
        "何度も",
        "やらされました。",
        "苦手な電話応対を"
      ],
      "answer": "新入社員の頃は、先輩の代わりに苦手な電話応対を何度もやらされました。",
      "explanation": "Câu hoàn chỉnh:「新入社員の頃は、先輩の代わりに苦手な電話応対を何度もやらされました。」(しんにゅうしゃいんのころは、せんぱいのかわりににがてなでんわおうたいをなんどもやらされました。)."
    },
    {
      "id": "bridge-n3-23-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「させられる・ことはない・なくてはならない」chủ yếu dùng để làm gì?",
      "options": [
        "Liệt kê dồn dập những việc ngổn ngang hoặc gộp hai khía cạnh song hành (〜やら〜やら・〜も〜ば〜も)",
        "Kể chuyện bị ép buộc làm trái ý muốn hoặc tự nhiên dâng trào cảm xúc (〜させられる)",
        "Chê việc gì quá mức cho phép hoặc đánh giá độ dễ/khó thao tác (〜すぎる・〜やすい／にくい)",
        "Bày tỏ nhận định chủ quan một cách khéo léo hoặc thuật lại lời người khác (〜と思う・〜と言う)"
      ],
      "answer": "Kể chuyện bị ép buộc làm trái ý muốn hoặc tự nhiên dâng trào cảm xúc (〜させられる)",
      "explanation": "Dùng khi than thở mình bị ép làm điều không muốn (\"bị bắt trực thêm\"), động viên người khác gạt bỏ nỗi lo thừa (\"chẳng việc gì phải cuống cả\"), hoặc nhấn mạnh trách nhiệm bắt buộc phải hoàn thành."
    },
    {
      "id": "bridge-n3-23-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Sai sót thì ai chẳng có lúc mắc phải, bạn không việc gì phải tự dằn vặt mình nặng nề đến vậy đâu.): ミスは誰にでもあるものですから、そこまで自分を責める[___]よ。",
      "answer": "ことはありません",
      "acceptedAnswers": [
        "ことはありません"
      ],
      "explanation": "Cụm cần điền là「ことはありません」. Nhóm II: 食べさせられる. Nhóm I thường rút gọn 読ませられる→読まされる; không rút gọn mọi động từ."
    },
    {
      "id": "bridge-n3-23-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Chỉ còn hai ngày nữa là hết hạn rồi, nội trong tối nay tôi bắt buộc phải hoàn thiện xong bản thiết kế.):",
      "options": [
        "締め切りまであと",
        "仕上げなくては",
        "今夜中にデザイン案を",
        "なりません。",
        "二日しかないので、"
      ],
      "answer": "締め切りまであと二日しかないので、今夜中にデザイン案を仕上げなくてはなりません。",
      "explanation": "Câu hoàn chỉnh:「締め切りまであと二日しかないので、今夜中にデザイン案を仕上げなくてはなりません。」(しめきりまであとふつかしかないので、こんやじゅうにでざいんあんをしあげなくてはなりません。)."
    }
  ],
  "bridge-n3-24": [
    {
      "id": "bridge-n3-24-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chậm nhất là thứ Ba tuần sau bạn điền xác nhận có tham gia hay không vào biểu mẫu giúp tôi nhé.): 来週の火曜日(___ )参加の有無をフォームから回答していただけますか。",
      "options": [
        "に対して",
        "それでも",
        "て以来",
        "までに"
      ],
      "answer": "までに",
      "explanation": "Giúp bạn phân biệt rạch ròi giữa việc làm xuyên suốt tới một mốc giờ với hạn chót bắt buộc phải nộp trước lúc đó, kể lại sự thay đổi kéo dài từ một cột mốc trong quá khứ đến nay, và nêu bối cảnh trang trọng trong thông báo."
    },
    {
      "id": "bridge-n3-24-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Kể từ sau trận đau lưng mùa thu năm ngoái tới nay, sáng nào tôi cũng tập giãn cơ không sót buổi nào.\"?",
      "options": [
        "続けています。毎朝欠かさずストレッチを経験して以来、腰痛を去年の秋に",
        "経験して以来、腰痛を続けています。毎朝欠かさずストレッチを去年の秋に",
        "去年の秋に腰痛を経験して以来、毎朝欠かさずストレッチを続けています。",
        "毎朝欠かさずストレッチを続けています。腰痛を経験して以来、去年の秋に"
      ],
      "answer": "去年の秋に腰痛を経験して以来、毎朝欠かさずストレッチを続けています。",
      "explanation": "Trật tự tự nhiên là「去年の秋に腰痛を経験して以来、毎朝欠かさずストレッチを続けています。」(きょねんのあきにようつうをけいけんしていらい、まいあさかかさずすとれっちをつづけています。)."
    },
    {
      "id": "bridge-n3-24-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Hội chợ triển lãm quốc tế tháng sau sẽ được tổ chức tại sảnh Đông của trung tâm Tokyo Big Sight.): 来月の国際見本市は、東京ビッグサイトの東ホール[___]開催されます。",
      "answer": "において",
      "acceptedAnswers": [
        "において"
      ],
      "explanation": "Đáp án là「において」— Giúp bạn phân biệt rạch ròi giữa việc làm xuyên suốt tới một mốc giờ với hạn chót bắt buộc phải nộp trước lúc đó, kể lại sự thay đổi kéo dài từ một cột mốc trong quá khứ đến nay, và nêu bối cảnh trang trọng trong thông báo."
    },
    {
      "id": "bridge-n3-24-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chậm nhất là thứ Ba tuần sau bạn điền xác nhận có tham gia hay không vào biểu mẫu giúp tôi nhé.):",
      "options": [
        "回答していただけますか。",
        "に参加の有無を",
        "フォームから",
        "火曜日まで",
        "来週の"
      ],
      "answer": "来週の火曜日までに参加の有無をフォームから回答していただけますか。",
      "explanation": "Câu hoàn chỉnh:「来週の火曜日までに参加の有無をフォームから回答していただけますか。」(らいしゅうのかようびまでにさんかのうむをふぉーむからかいとうしていただけますか。)."
    },
    {
      "id": "bridge-n3-24-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「まで・までに・て以来・において」chủ yếu dùng để làm gì?",
      "options": [
        "Chốt rõ khoảng kéo dài liên tục hoặc hạn chót phải xong trước mốc giờ (〜まで・〜までに)",
        "Gắn cả một cụm mô tả hành động/trạng thái vào trước danh từ để khoanh vùng chính xác đối tượng đang nhắc tới",
        "Dẫn dắt kết luận logic hoặc diễn giải lại khái niệm cho rõ nghĩa (したがって・すなわち)",
        "Đặt trước kịch bản xử lý cho một tình huống giả định cụ thể (〜場合)"
      ],
      "answer": "Chốt rõ khoảng kéo dài liên tục hoặc hạn chót phải xong trước mốc giờ (〜まで・〜までに)",
      "explanation": "Giúp bạn phân biệt rạch ròi giữa việc làm xuyên suốt tới một mốc giờ với hạn chót bắt buộc phải nộp trước lúc đó, kể lại sự thay đổi kéo dài từ một cột mốc trong quá khứ đến nay, và nêu bối cảnh trang trọng trong thông báo."
    },
    {
      "id": "bridge-n3-24-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Kể từ sau trận đau lưng mùa thu năm ngoái tới nay, sáng nào tôi cũng tập giãn cơ không sót buổi nào.): 去年の秋に腰痛を経験し[___]、毎朝欠かさずストレッチを続けています。",
      "answer": "て以来",
      "acceptedAnswers": [
        "て以来"
      ],
      "explanation": "Cụm cần điền là「て以来」. Một hành động hoàn tất trước hạn dùng までに, không tự thay bằng まで."
    },
    {
      "id": "bridge-n3-24-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Hội chợ triển lãm quốc tế tháng sau sẽ được tổ chức tại sảnh Đông của trung tâm Tokyo Big Sight.):",
      "options": [
        "国際見本市は、",
        "おいて開催されます。",
        "東ホールに",
        "来月の",
        "東京ビッグサイトの"
      ],
      "answer": "来月の国際見本市は、東京ビッグサイトの東ホールにおいて開催されます。",
      "explanation": "Câu hoàn chỉnh:「来月の国際見本市は、東京ビッグサイトの東ホールにおいて開催されます。」(らいげつのこくさいみほんいちは、とうきょうびっぐさいとのひがしほーるにおいてかいさいされます。)."
    }
  ],
  "bridge-n2-25": [
    {
      "id": "bridge-n2-25-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Mua đống sách tham khảo đắt đỏ về rồi đấy, vậy mà mới đọc được mười trang đầu đã bỏ xó trên kệ.): 高い参考書を買い込んだ(___ )、最初の十ページだけで棚に眠っています。",
      "options": [
        "抜きで",
        "まい",
        "にすぎない",
        "ものの"
      ],
      "answer": "ものの",
      "explanation": "Dùng khi muốn giữ cách đánh giá cân bằng, không phiến diện: thừa nhận một điều tích cực hay một nỗ lực đã làm nhưng chỉ ra kết quả chưa tới nơi, hoặc đặt lợi thế và mặt trái cạnh nhau để cân nhắc."
    },
    {
      "id": "bridge-n2-25-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Dù ngân sách eo hẹp, bà con địa phương vẫn tự tay dựng nên một lễ hội thật tuyệt vời.\"?",
      "options": [
        "予算が限られていながらも、地域の人々が手作りで素敵な祭りを実現しました。",
        "実現しました。限られていなが予算が手作りで素敵な祭りをらも、地域の人々が",
        "限られていなが手作りで素敵な祭りを実現しました。予算がらも、地域の人々が",
        "手作りで素敵な祭りを予算が限られていなが実現しました。らも、地域の人々が"
      ],
      "answer": "予算が限られていながらも、地域の人々が手作りで素敵な祭りを実現しました。",
      "explanation": "Trật tự tự nhiên là「予算が限られていながらも、地域の人々が手作りで素敵な祭りを実現しました。」(よさんがかぎられていながらも、ちいきのひとびとがてづくりですてきなまつりをじつげんしました。)."
    },
    {
      "id": "bridge-n2-25-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Điện thoại đời mới màn hình rõ đẹp thật, nhưng bù lại hơi khó thao tác bằng một tay.): 最新型のスマホは画面が見やすい[___]、片手では少し操作しにくいです。",
      "answer": "反面",
      "acceptedAnswers": [
        "反面"
      ],
      "explanation": "Đáp án là「反面」— Dùng khi muốn giữ cách đánh giá cân bằng, không phiến diện: thừa nhận một điều tích cực hay một nỗ lực đã làm nhưng chỉ ra kết quả chưa tới nơi, hoặc đặt lợi thế và mặt trái cạnh nhau để cân nhắc."
    },
    {
      "id": "bridge-n2-25-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Mua đống sách tham khảo đắt đỏ về rồi đấy, vậy mà mới đọc được mười trang đầu đã bỏ xó trên kệ.):",
      "options": [
        "買い込んだも",
        "のの、最初の",
        "眠っています。",
        "高い参考書を",
        "十ページだけで棚に"
      ],
      "answer": "高い参考書を買い込んだものの、最初の十ページだけで棚に眠っています。",
      "explanation": "Câu hoàn chỉnh:「高い参考書を買い込んだものの、最初の十ページだけで棚に眠っています。」(たかいさんこうしょをかいこんだものの、さいしょのじゅっぺーじだけでたなにねむっています。)."
    },
    {
      "id": "bridge-n2-25-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ものの・ながらも・反面・一方」chủ yếu dùng để làm gì?",
      "options": [
        "Thể hiện quyết tâm thầm kín không bao giờ làm lại hoặc cân nhắc phân vân (〜まい・〜ようか〜まいか)",
        "Xác định hoàn cảnh, thời điểm xảy ra sự việc (〜とき)",
        "Báo đúng khoảnh khắc hành động sắp diễn ra, đang dở tay hoặc vừa dứt (〜ところ)",
        "Thừa nhận nỗ lực hoặc thực tế ban đầu nhưng kết quả không được như kỳ vọng (〜ものの・〜ながらも)"
      ],
      "answer": "Thừa nhận nỗ lực hoặc thực tế ban đầu nhưng kết quả không được như kỳ vọng (〜ものの・〜ながらも)",
      "explanation": "Dùng khi muốn giữ cách đánh giá cân bằng, không phiến diện: thừa nhận một điều tích cực hay một nỗ lực đã làm nhưng chỉ ra kết quả chưa tới nơi, hoặc đặt lợi thế và mặt trái cạnh nhau để cân nhắc."
    },
    {
      "id": "bridge-n2-25-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Dù ngân sách eo hẹp, bà con địa phương vẫn tự tay dựng nên một lễ hội thật tuyệt vời.): 予算が限られてい[___]、地域の人々が手作りで素敵な祭りを実現しました。",
      "answer": "ながらも",
      "acceptedAnswers": [
        "ながらも"
      ],
      "explanation": "Cụm cần điền là「ながらも」. N／Aな trước ものの thường dùng である／な theo cấu trúc; ながらも khác ながら chỉ đồng thời."
    },
    {
      "id": "bridge-n2-25-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Điện thoại đời mới màn hình rõ đẹp thật, nhưng bù lại hơi khó thao tác bằng một tay.):",
      "options": [
        "最新型の",
        "見やすい反面、",
        "スマホは画面が",
        "くいです。",
        "片手では少し操作しに"
      ],
      "answer": "最新型のスマホは画面が見やすい反面、片手では少し操作しにくいです。",
      "explanation": "Câu hoàn chỉnh:「最新型のスマホは画面が見やすい反面、片手では少し操作しにくいです。」(さいしんがたのすまほはがめんがみやすいはんめん、かたてではすこしそうさしにくいです。)."
    }
  ],
  "bridge-n2-26": [
    {
      "id": "bridge-n2-26-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Dù đã nhắc nhở bao nhiêu lần rồi, cậu ấy vẫn lặp lại đúng lỗi nhập liệu cũ rích đó.): 何度注意した(___ )、彼はまた同じ入力ミスを繰り返しました。",
      "options": [
        "にもかかわらず",
        "ものなら",
        "にしては",
        "に違いない"
      ],
      "answer": "にもかかわらず",
      "explanation": "Giúp bạn nhấn mạnh hai trường hợp dễ nhầm: một là chuyện vẫn xảy ra ngang ngược bất chấp trở ngại rõ mành mành; hai là tuyên bố một quy định áp dụng công bằng cho tất cả mọi người không phân biệt điều kiện."
    },
    {
      "id": "bridge-n2-26-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Bất kể thời tiết thế nào, buổi dọn dẹp tình nguyện ngày mai vẫn tiến hành đúng kế hoạch.\"?",
      "options": [
        "明日のかかわらず、天候のいかんにボランティア清掃は予定どおり実施します。",
        "天候のいかんに明日のボランティア清掃はかかわらず、予定どおり実施します。",
        "かかわらず、ボランティア清掃は明日の天候のいかんに予定どおり実施します。",
        "天候のいかんにかかわらず、明日のボランティア清掃は予定どおり実施します。"
      ],
      "answer": "天候のいかんにかかわらず、明日のボランティア清掃は予定どおり実施します。",
      "explanation": "Trật tự tự nhiên là「天候のいかんにかかわらず、明日のボランティア清掃は予定どおり実施します。」(てんこうのいかんにかかわらず、あしたのぼらんてぃあせいそうはよていどおりじっしします。)."
    },
    {
      "id": "bridge-n2-26-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Thư viện khu vực này không phân biệt nơi ở, ai cũng có thể làm thẻ đọc miễn phí.): この地域図書館は居住地[___]、誰でも無料で利用カードを作れます。",
      "answer": "を問わず",
      "acceptedAnswers": [
        "を問わず"
      ],
      "explanation": "Đáp án là「を問わず」— Giúp bạn nhấn mạnh hai trường hợp dễ nhầm: một là chuyện vẫn xảy ra ngang ngược bất chấp trở ngại rõ mành mành; hai là tuyên bố một quy định áp dụng công bằng cho tất cả mọi người không phân biệt điều kiện."
    },
    {
      "id": "bridge-n2-26-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Dù đã nhắc nhở bao nhiêu lần rồi, cậu ấy vẫn lặp lại đúng lỗi nhập liệu cũ rích đó.):",
      "options": [
        "何度注意したにも",
        "繰り返しました。",
        "彼は",
        "また同じ入力ミスを",
        "かかわらず、"
      ],
      "answer": "何度注意したにもかかわらず、彼はまた同じ入力ミスを繰り返しました。",
      "explanation": "Câu hoàn chỉnh:「何度注意したにもかかわらず、彼はまた同じ入力ミスを繰り返しました。」(なんどちゅういしたにもかかわらず、かれはまたおなじにゅうりょくみすをくりかえしました。)."
    },
    {
      "id": "bridge-n2-26-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「にもかかわらず・にかかわらず・を問わず」chủ yếu dùng để làm gì?",
      "options": [
        "Nhấn mạnh sự việc vẫn diễn ra bất chấp điều kiện bất lợi sờ sờ trước mắt (〜にもかかわらず)",
        "Thuật lại tin tức nghe ngóng từ nguồn khác một cách khách quan (〜そうだ)",
        "Kể việc mình tự nguyện làm giúp ai đó (〜てあげる)",
        "Khẳng định hoặc phủ nhận danh tính, nghề nghiệp của ai đó (は〜です／ではありません)"
      ],
      "answer": "Nhấn mạnh sự việc vẫn diễn ra bất chấp điều kiện bất lợi sờ sờ trước mắt (〜にもかかわらず)",
      "explanation": "Giúp bạn nhấn mạnh hai trường hợp dễ nhầm: một là chuyện vẫn xảy ra ngang ngược bất chấp trở ngại rõ mành mành; hai là tuyên bố một quy định áp dụng công bằng cho tất cả mọi người không phân biệt điều kiện."
    },
    {
      "id": "bridge-n2-26-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Bất kể thời tiết thế nào, buổi dọn dẹp tình nguyện ngày mai vẫn tiến hành đúng kế hoạch.): 天候のいかん[___]、明日のボランティア清掃は予定どおり実施します。",
      "answer": "にかかわらず",
      "acceptedAnswers": [
        "にかかわらず"
      ],
      "explanation": "Cụm cần điền là「にかかわらず」. Chữ も làm thay đổi nghĩa: không phụ thuộc khác với mặc dù."
    },
    {
      "id": "bridge-n2-26-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Thư viện khu vực này không phân biệt nơi ở, ai cũng có thể làm thẻ đọc miễn phí.):",
      "options": [
        "居住地を",
        "この地域図書館は",
        "無料で利用カードを",
        "問わず、誰でも",
        "作れます。"
      ],
      "answer": "この地域図書館は居住地を問わず、誰でも無料で利用カードを作れます。",
      "explanation": "Câu hoàn chỉnh:「この地域図書館は居住地を問わず、誰でも無料で利用カードを作れます。」(このちいきとしょかんはきょじゅうちをとわず、だれでもむりょうでりようかーどをつくれます。)."
    }
  ],
  "bridge-n2-27": [
    {
      "id": "bridge-n2-27-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Một khi đã bỏ tiền học phí đắt đỏ đăng ký thì tôi quyết không vắng buổi nào để nắm chắc kiến thức.): 高い受講料を払って申し込んだ(___ )、全回欠席せず身につけたいです。",
      "options": [
        "以上は",
        "からには",
        "に限り",
        "からこそ"
      ],
      "answer": "からには",
      "explanation": "Dùng khi chốt tinh thần trách nhiệm hoặc quyết tâm sắt đá: đã đứng ra nhận lời, đã đặt chân vào cuộc chơi thì tự khắc phải làm cho trót, không thể bỏ ngang giữa chừng."
    },
    {
      "id": "bridge-n2-27-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Đã nhận vai trò trưởng nhóm rồi thì phải tạo điều kiện thuận lợi cho các thành viên làm việc.\"?",
      "options": [
        "チームのリーダーをメンバーが動きやすい環境を整えるべきだ。引き受けた以上は、",
        "整えるべきだ。動きやすい環境をメンバーがチームのリーダーを引き受けた以上は、",
        "チームのリーダーを引き受けた以上は、メンバーが動きやすい環境を整えるべきだ。",
        "整えるべきだ。動きやすい環境をチームのリーダーをメンバーが引き受けた以上は、"
      ],
      "answer": "チームのリーダーを引き受けた以上は、メンバーが動きやすい環境を整えるべきだ。",
      "explanation": "Trật tự tự nhiên là「チームのリーダーを引き受けた以上は、メンバーが動きやすい環境を整えるべきだ。」(ちーむのりーだーをひきうけたいじょうは、めんばーがうごきやすいかんきょうをととのえるべきだ。)."
    },
    {
      "id": "bridge-n2-27-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đã đổ ngân sách tới mức này để khởi động dự án thì không được phép thỏa hiệp nửa vời.): ここまで予算を投じて開発を始めた[___]、中途半端な妥協は許されません。",
      "answer": "上は",
      "acceptedAnswers": [
        "上は"
      ],
      "explanation": "Đáp án là「上は」— Dùng khi chốt tinh thần trách nhiệm hoặc quyết tâm sắt đá: đã đứng ra nhận lời, đã đặt chân vào cuộc chơi thì tự khắc phải làm cho trót, không thể bỏ ngang giữa chừng."
    },
    {
      "id": "bridge-n2-27-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Một khi đã bỏ tiền học phí đắt đỏ đăng ký thì tôi quyết không vắng buổi nào để nắm chắc kiến thức.):",
      "options": [
        "全回欠席せず身に",
        "高い受講料を",
        "払って申し込んだから",
        "には、",
        "つけたいです。"
      ],
      "answer": "高い受講料を払って申し込んだからには、全回欠席せず身につけたいです。",
      "explanation": "Câu hoàn chỉnh:「高い受講料を払って申し込んだからには、全回欠席せず身につけたいです。」(たかいじゅこうりょうをはらってもうしこんだからには、ぜんかいけっせきせずみにつけたいです。)."
    },
    {
      "id": "bridge-n2-27-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「からには・以上は・上は」chủ yếu dùng để làm gì?",
      "options": [
        "Yêu cầu, giao nhiệm vụ hoặc cho phép người khác thực hiện hành động (Thể sai khiến)",
        "Khẳng định quyết tâm theo đuổi tới cùng một khi đã tự chọn dấn thân (〜からには)",
        "Trỏ trực tiếp món đồ theo khoảng cách xa gần với người nghe (これ・それ・あれ)",
        "Đặt giả định \"nếu...\" hoặc hẹn sẽ làm việc tiếp theo ngay sau khi xong việc trước (〜たら)"
      ],
      "answer": "Khẳng định quyết tâm theo đuổi tới cùng một khi đã tự chọn dấn thân (〜からには)",
      "explanation": "Dùng khi chốt tinh thần trách nhiệm hoặc quyết tâm sắt đá: đã đứng ra nhận lời, đã đặt chân vào cuộc chơi thì tự khắc phải làm cho trót, không thể bỏ ngang giữa chừng."
    },
    {
      "id": "bridge-n2-27-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Đã nhận vai trò trưởng nhóm rồi thì phải tạo điều kiện thuận lợi cho các thành viên làm việc.): チームのリーダーを引き受けた[___]、メンバーが動きやすい環境を整えるべきだ。",
      "answer": "以上は",
      "acceptedAnswers": [
        "以上は"
      ],
      "explanation": "Cụm cần điền là「以上は」. Vế sau thường là ý chí, nghĩa vụ hoặc đánh giá, không chỉ một sự kiện ngẫu nhiên không liên quan."
    },
    {
      "id": "bridge-n2-27-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đã đổ ngân sách tới mức này để khởi động dự án thì không được phép thỏa hiệp nửa vời.):",
      "options": [
        "始めた上は、",
        "中途半端な妥協は",
        "許されません。",
        "投じて開発を",
        "ここまで予算を"
      ],
      "answer": "ここまで予算を投じて開発を始めた上は、中途半端な妥協は許されません。",
      "explanation": "Câu hoàn chỉnh:「ここまで予算を投じて開発を始めた上は、中途半端な妥協は許されません。」(ここまでよさんをとうじてかいはつをはじめたうえは、ちゅうとはんぱなだきょうはゆるされません。)."
    }
  ],
  "bridge-n2-28": [
    {
      "id": "bridge-n2-28-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chỉ cần mạng internet ổn định thôi là từ nhà ở vùng núi tôi vẫn làm việc ngon lành.): インターネット環境(___ )整っていれば、山間部の自宅からでも問題なく勤務できます。",
      "options": [
        "からして",
        "のみならず",
        "さえ",
        "に伴って"
      ],
      "answer": "さえ",
      "explanation": "Giúp bạn rút gọn vấn đề xuống một điều kiện duy nhất (\"chỉ cần có cái này thôi là ổn hết\"), bày tỏ ước ao về một chuyện khó thành sự thật, hoặc đặt giả thuyết logic để suy luận bước tiếp theo."
    },
    {
      "id": "bridge-n2-28-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Nếu mà được quay lại làm lại từ đầu, trước khi chốt hướng đi tôi ước gì mình đã đi du học thử một chuyến.\"?",
      "options": [
        "もう一度やり直せるものなら、進路を決める前に経験してみたかったです。海外留学を",
        "もう一度やり直せるものなら、進路を決める前に海外留学を経験してみたかったです。",
        "もう一度やり直せるも決める前に経験してみたかったです。のなら、進路を海外留学を",
        "のなら、進路を経験してみたかったです。もう一度やり直せるも決める前に海外留学を"
      ],
      "answer": "もう一度やり直せるものなら、進路を決める前に海外留学を経験してみたかったです。",
      "explanation": "Trật tự tự nhiên là「もう一度やり直せるものなら、進路を決める前に海外留学を経験してみたかったです。」(もういちどやりなおせるものなら、しんろをきめるまえにかいがいりゅうがくをけいけんしてみたかったです。)."
    },
    {
      "id": "bridge-n2-28-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Nếu thứ Ba tuần sau rơi đúng vào ngày lễ thì mình cần đẩy lịch giao hàng lên thứ Hai rồi nhỉ.): 来週の火曜日が祝日にあたる[___]、納品は月曜日に前倒しする必要がありますね。",
      "answer": "とすれば",
      "acceptedAnswers": [
        "とすれば"
      ],
      "explanation": "Đáp án là「とすれば」— Giúp bạn rút gọn vấn đề xuống một điều kiện duy nhất (\"chỉ cần có cái này thôi là ổn hết\"), bày tỏ ước ao về một chuyện khó thành sự thật, hoặc đặt giả thuyết logic để suy luận bước tiếp theo."
    },
    {
      "id": "bridge-n2-28-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chỉ cần mạng internet ổn định thôi là từ nhà ở vùng núi tôi vẫn làm việc ngon lành.):",
      "options": [
        "問題なく勤務できます。",
        "でも",
        "インターネット環境さえ整っていれば、",
        "山間部の",
        "自宅から"
      ],
      "answer": "インターネット環境さえ整っていれば、山間部の自宅からでも問題なく勤務できます。",
      "explanation": "Câu hoàn chỉnh:「インターネット環境さえ整っていれば、山間部の自宅からでも問題なく勤務できます。」(いんたーねっとかんきょうさえととのっていれば、さんかんぶのじたくからでももんだいなくきんむできます。)."
    },
    {
      "id": "bridge-n2-28-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「さえ〜ば・ものなら・とすれば」chủ yếu dùng để làm gì?",
      "options": [
        "Giải thích lý do, hoàn cảnh đằng sau câu nói hoặc hỏi thăm khi thấy biểu hiện khác lạ (〜んです)",
        "Chỉ hướng, xác định vị trí phòng ban hoặc địa điểm trên đường (ここ・そこ・あそこ・こちら)",
        "Chốt một điều kiện tối thiểu duy nhất để mọi việc suôn sẻ (〜さえ〜ば)",
        "Nói về hành động của cấp trên, khách hàng hay người bề trên bằng động từ đặc biệt (いらっしゃいます・召し上がります)"
      ],
      "answer": "Chốt một điều kiện tối thiểu duy nhất để mọi việc suôn sẻ (〜さえ〜ば)",
      "explanation": "Giúp bạn rút gọn vấn đề xuống một điều kiện duy nhất (\"chỉ cần có cái này thôi là ổn hết\"), bày tỏ ước ao về một chuyện khó thành sự thật, hoặc đặt giả thuyết logic để suy luận bước tiếp theo."
    },
    {
      "id": "bridge-n2-28-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Nếu mà được quay lại làm lại từ đầu, trước khi chốt hướng đi tôi ước gì mình đã đi du học thử một chuyến.): もう一度やり直せる[___]、進路を決める前に海外留学を経験してみたかったです。",
      "answer": "ものなら",
      "acceptedAnswers": [
        "ものなら"
      ],
      "explanation": "Cụm cần điền là「ものなら」. V từ điển + ものなら có thể cảnh báo hậu quả; khác với khả năng + ものなら thể hiện mong muốn."
    },
    {
      "id": "bridge-n2-28-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Nếu thứ Ba tuần sau rơi đúng vào ngày lễ thì mình cần đẩy lịch giao hàng lên thứ Hai rồi nhỉ.):",
      "options": [
        "納品は月曜日に",
        "前倒しする必要が",
        "ありますね。",
        "来週の火曜日が祝日に",
        "あたるとすれば、"
      ],
      "answer": "来週の火曜日が祝日にあたるとすれば、納品は月曜日に前倒しする必要がありますね。",
      "explanation": "Câu hoàn chỉnh:「来週の火曜日が祝日にあたるとすれば、納品は月曜日に前倒しする必要がありますね。」(らいしゅうのかようびがしゅくじつにあたるとすれば、のうひんはげつようびにまえだおしするひつようがありますね。)."
    }
  ],
  "bridge-n2-29": [
    {
      "id": "bridge-n2-29-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chính vì từ cửa sổ ngắm trọn được núi Phú Sĩ nên quán cà phê này cực kỳ hút khách du lịch.): 窓から富士山が一望できる(___ )、このカフェは観光客に大人気です。",
      "options": [
        "に際して",
        "末に",
        "に沿って",
        "ことから"
      ],
      "answer": "ことから",
      "explanation": "Dùng khi lý giải nguồn gốc tên gọi hay nguyên nhân khách quan từ một dấu hiệu dễ thấy, khi phân trần thanh minh khéo léo cho sai sót của mình, hoặc khi nhấn mạnh chính nhờ lý do đó mới có kết quả như hôm nay."
    },
    {
      "id": "bridge-n2-29-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tại giữa đường tôi lỡ xuống nhầm ga chuyển tuyến nên thành ra đến trễ tận hai mươi phút.\"?",
      "options": [
        "途中で乗換駅を間違えてしまったものだから、到着が二十分も遅れてしまいました。",
        "のだから、到着が二十分も間違えてしまったも遅れてしまいました。途中で乗換駅を",
        "遅れてしまいました。間違えてしまったものだから、到着が二十分も途中で乗換駅を",
        "間違えてしまったも到着が二十分も遅れてしまいました。のだから、途中で乗換駅を"
      ],
      "answer": "途中で乗換駅を間違えてしまったものだから、到着が二十分も遅れてしまいました。",
      "explanation": "Trật tự tự nhiên là「途中で乗換駅を間違えてしまったものだから、到着が二十分も遅れてしまいました。」(とちゅうでのりかええきをまちがえてしまったものだから、とうちゃくがにじゅっぷんもおくれてしまいました。)."
    },
    {
      "id": "bridge-n2-29-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Chính nhờ từng trải qua bao lần vấp ngã mới có thể thấu hiểu và đồng cảm với nỗi đau của người khác.): 何度も失敗を重ねた経験がある[___]、人の痛みに寄り添えるのだと思います。",
      "answer": "からこそ",
      "acceptedAnswers": [
        "からこそ"
      ],
      "explanation": "Đáp án là「からこそ」— Dùng khi lý giải nguồn gốc tên gọi hay nguyên nhân khách quan từ một dấu hiệu dễ thấy, khi phân trần thanh minh khéo léo cho sai sót của mình, hoặc khi nhấn mạnh chính nhờ lý do đó mới có kết quả như hôm nay."
    },
    {
      "id": "bridge-n2-29-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chính vì từ cửa sổ ngắm trọn được núi Phú Sĩ nên quán cà phê này cực kỳ hút khách du lịch.):",
      "options": [
        "一望できること",
        "カフェは観光客に",
        "から、この",
        "大人気です。",
        "窓から富士山が"
      ],
      "answer": "窓から富士山が一望できることから、このカフェは観光客に大人気です。",
      "explanation": "Câu hoàn chỉnh:「窓から富士山が一望できることから、このカフェは観光客に大人気です。」(まどからふじさんがいちぼうできることから、このかふぇはかんこうきゃくにだいにんきです。)."
    },
    {
      "id": "bridge-n2-29-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「ことから・ものだから・からこそ」chủ yếu dùng để làm gì?",
      "options": [
        "Chia động từ theo lịch trình hiện tại, tương lai hay việc đã qua (〜ます／〜ました)",
        "Chủ động đề nghị phục vụ hay làm giúp khách hàng một cách khiêm tốn (お／ご〜する・いたす)",
        "Nêu năng lực thực hiện việc gì hoặc sự vật tự hiện ra trước mắt, vang vào tai (thể khả năng・見える・聞こえる)",
        "Giải thích nguồn gốc hay căn cứ khách quan dẫn tới kết quả (〜ことから)"
      ],
      "answer": "Giải thích nguồn gốc hay căn cứ khách quan dẫn tới kết quả (〜ことから)",
      "explanation": "Dùng khi lý giải nguồn gốc tên gọi hay nguyên nhân khách quan từ một dấu hiệu dễ thấy, khi phân trần thanh minh khéo léo cho sai sót của mình, hoặc khi nhấn mạnh chính nhờ lý do đó mới có kết quả như hôm nay."
    },
    {
      "id": "bridge-n2-29-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tại giữa đường tôi lỡ xuống nhầm ga chuyển tuyến nên thành ra đến trễ tận hai mươi phút.): 途中で乗換駅を間違えてしまった[___]、到着が二十分も遅れてしまいました。",
      "answer": "ものだから",
      "acceptedAnswers": [
        "ものだから"
      ],
      "explanation": "Cụm cần điền là「ものだから」. ものだから thường không dùng làm lý do cho mệnh lệnh; sắc thái có thể nghe như thanh minh."
    },
    {
      "id": "bridge-n2-29-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Chính nhờ từng trải qua bao lần vấp ngã mới có thể thấu hiểu và đồng cảm với nỗi đau của người khác.):",
      "options": [
        "何度も失敗を",
        "重ねた経験があるから",
        "思います。",
        "寄り添えるのだと",
        "こそ、人の痛みに"
      ],
      "answer": "何度も失敗を重ねた経験があるからこそ、人の痛みに寄り添えるのだと思います。",
      "explanation": "Câu hoàn chỉnh:「何度も失敗を重ねた経験があるからこそ、人の痛みに寄り添えるのだと思います。」(なんどもしっぱいをかさねたけいけんがあるからこそ、ひとのいたみによりそえるのだとおもいます。)."
    }
  ],
  "bridge-n2-30": [
    {
      "id": "bridge-n2-30-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Đừng nghĩ cứ làm y chang sách hướng dẫn là chắc chắn sẽ cho ra kết quả tốt đâu.): マニュアル通りに作業した(___ )、必ずしも良い成果が出るとは限りません。",
      "options": [
        "からといって",
        "に違いありません",
        "つつあります",
        "かと思うと"
      ],
      "answer": "からといって",
      "explanation": "Giúp bạn phản biện lại lối suy nghĩ vội vàng (\"đừng tưởng cứ giàu là hạnh phúc\"), hoặc đưa ra lời nhận xét bất ngờ so với mức mặt bằng chung (\"giá rẻ mà chất lượng vượt mong đợi\", \"mới học vài tháng mà nói trôi chảy ghê\")."
    },
    {
      "id": "bridge-n2-30-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Khách sạn trước ga tuổi đời cũ vậy mà khu vệ sinh lại sạch sẽ bất ngờ, ở rất dễ chịu.\"?",
      "options": [
        "駅前のホテルは築年数が古いわりに、過ごせました。清潔で快適に水回りが",
        "過ごせました。清潔で快適に築年数が古いわりに、駅前のホテルは水回りが",
        "過ごせました。清潔で快適に駅前のホテルは築年数が古いわりに、水回りが",
        "駅前のホテルは築年数が古いわりに、水回りが清潔で快適に過ごせました。"
      ],
      "answer": "駅前のホテルは築年数が古いわりに、水回りが清潔で快適に過ごせました。",
      "explanation": "Trật tự tự nhiên là「駅前のホテルは築年数が古いわりに、水回りが清潔で快適に過ごせました。」(えきまえのほてるはちくねんすうがふるいわりに、みずまわりがせいけつでかいてきにすごせました。)."
    },
    {
      "id": "bridge-n2-30-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (So với việc mới tự học có nửa năm thôi thì phát âm lẫn ngữ điệu của bạn tự nhiên đến kinh ngạc.): 独学で半年しか勉強していない[___]、発音もイントネーションも驚くほど自然です。",
      "answer": "にしては",
      "acceptedAnswers": [
        "にしては"
      ],
      "explanation": "Đáp án là「にしては」— Giúp bạn phản biện lại lối suy nghĩ vội vàng (\"đừng tưởng cứ giàu là hạnh phúc\"), hoặc đưa ra lời nhận xét bất ngờ so với mức mặt bằng chung (\"giá rẻ mà chất lượng vượt mong đợi\", \"mới học vài tháng mà nói trôi chảy ghê\")."
    },
    {
      "id": "bridge-n2-30-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Đừng nghĩ cứ làm y chang sách hướng dẫn là chắc chắn sẽ cho ra kết quả tốt đâu.):",
      "options": [
        "マニュアル通りに",
        "といって、必ずしも",
        "作業したから",
        "限りません。",
        "良い成果が出るとは"
      ],
      "answer": "マニュアル通りに作業したからといって、必ずしも良い成果が出るとは限りません。",
      "explanation": "Câu hoàn chỉnh:「マニュアル通りに作業したからといって、必ずしも良い成果が出るとは限りません。」(まにゅあるどおりにさぎょうしたからといって、かならずしもよいせいかがでるとはかぎりません。)."
    },
    {
      "id": "bridge-n2-30-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「からといって・わりに・にしては」chủ yếu dùng để làm gì?",
      "options": [
        "Bác bỏ kết luận vội vàng chỉ dựa vào một lý do đơn lẻ (〜からといって)",
        "Diễn tả việc làm song song hai hành động cùng lúc (〜ながら)",
        "Chốt quyết định cá nhân hoặc thông báo quy định do tổ chức, hoàn cảnh sắp xếp (〜ことにする・〜ことになる)",
        "Nêu hướng di chuyển tới địa điểm và phương tiện sử dụng (〜へ・〜で)"
      ],
      "answer": "Bác bỏ kết luận vội vàng chỉ dựa vào một lý do đơn lẻ (〜からといって)",
      "explanation": "Giúp bạn phản biện lại lối suy nghĩ vội vàng (\"đừng tưởng cứ giàu là hạnh phúc\"), hoặc đưa ra lời nhận xét bất ngờ so với mức mặt bằng chung (\"giá rẻ mà chất lượng vượt mong đợi\", \"mới học vài tháng mà nói trôi chảy ghê\")."
    },
    {
      "id": "bridge-n2-30-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Khách sạn trước ga tuổi đời cũ vậy mà khu vệ sinh lại sạch sẽ bất ngờ, ở rất dễ chịu.): 駅前のホテルは築年数が古い[___]、水回りが清潔で快適に過ごせました。",
      "answer": "わりに",
      "acceptedAnswers": [
        "わりに"
      ],
      "explanation": "Cụm cần điền là「わりに」. にしては thường cần mốc cụ thể để hình thành kỳ vọng; không thay thế mọi trường hợp わりに."
    },
    {
      "id": "bridge-n2-30-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (So với việc mới tự học có nửa năm thôi thì phát âm lẫn ngữ điệu của bạn tự nhiên đến kinh ngạc.):",
      "options": [
        "しては、発音も",
        "です。",
        "独学で半年しか勉強していないに",
        "イントネーションも",
        "驚くほど自然"
      ],
      "answer": "独学で半年しか勉強していないにしては、発音もイントネーションも驚くほど自然です。",
      "explanation": "Câu hoàn chỉnh:「独学で半年しか勉強していないにしては、発音もイントネーションも驚くほど自然です。」(どくがくではんとししかべんきょうしていないにしては、はつおんもいんとねーしょんもおどろくほどしぜんです。)."
    }
  ],
  "bridge-n2-31": [
    {
      "id": "bridge-n2-31-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Đợt sửa đổi luật lần này không chỉ tác động tới doanh nghiệp trong nước mà còn ảnh hưởng sâu rộng tới cả đối tác nước ngoài.): 今回の法改正は国内企業(___ )、海外の取引先にも大きな影響を及ぼします。",
      "options": [
        "てたまりません",
        "したがって",
        "のみならず",
        "にすぎず"
      ],
      "answer": "のみならず",
      "explanation": "Dùng khi muốn nâng tầm quy mô ảnh hưởng trong bài viết hoặc bài phát biểu: không dừng ở phạm vi hẹp này mà còn lan rộng sang cả lĩnh vực hay đối tượng lớn hơn nữa."
    },
    {
      "id": "bridge-n2-31-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Mưa lớn kéo dài làm ngập lụt đường sá, chẳng riêng gì ô tô mà đến cả xe đạp cũng khó đi lại nổi.\"?",
      "options": [
        "長引く大雨で道路が冠水し、車ばかりか自転車の通行まで難しくなっています。",
        "車ばかりか自転車の通行まで長引く大雨で道路が冠水し、難しくなっています。",
        "車ばかりか自転車の通行まで冠水し、長引く大雨で道路が難しくなっています。",
        "冠水し、長引く大雨で道路が通行まで車ばかりか自転車の難しくなっています。"
      ],
      "answer": "長引く大雨で道路が冠水し、車ばかりか自転車の通行まで難しくなっています。",
      "explanation": "Trật tự tự nhiên là「長引く大雨で道路が冠水し、車ばかりか自転車の通行まで難しくなっています。」(ながびくおおあめでどうろがかんすいし、くるまばかりかじてんしゃのつうこうまでむずかしくなっています。)."
    },
    {
      "id": "bridge-n2-31-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Khu trọ suối khoáng này món ăn theo mùa vốn dĩ đã ngon nức tiếng, mà cung cách đón tiếp tận tâm của nhân viên còn được khen hơn nữa.): この温泉宿は季節の懐石料理[___]、スタッフの細やかなおもてなしでも評判です。",
      "answer": "はもとより",
      "acceptedAnswers": [
        "はもとより"
      ],
      "explanation": "Đáp án là「はもとより」— Dùng khi muốn nâng tầm quy mô ảnh hưởng trong bài viết hoặc bài phát biểu: không dừng ở phạm vi hẹp này mà còn lan rộng sang cả lĩnh vực hay đối tượng lớn hơn nữa."
    },
    {
      "id": "bridge-n2-31-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Đợt sửa đổi luật lần này không chỉ tác động tới doanh nghiệp trong nước mà còn ảnh hưởng sâu rộng tới cả đối tác nước ngoài.):",
      "options": [
        "及ぼします。",
        "大きな影響を",
        "今回の法改正は",
        "海外の取引先にも",
        "国内企業のみならず、"
      ],
      "answer": "今回の法改正は国内企業のみならず、海外の取引先にも大きな影響を及ぼします。",
      "explanation": "Câu hoàn chỉnh:「今回の法改正は国内企業のみならず、海外の取引先にも大きな影響を及ぼします。」(こんかいのほうかいせいはこくないきぎょうのみならず、かいがいのとりひきさきにもおおきなえいきょうをおよぼします。)."
    },
    {
      "id": "bridge-n2-31-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「のみならず・ばかりか・はもとより」chủ yếu dùng để làm gì?",
      "options": [
        "Kể hành động tác động lên sự vật và địa điểm diễn ra (N を V・địa điểm で V)",
        "Diễn tả sự biến đổi tích lũy từ quá khứ tới hiện tại hoặc kéo tiếp về tương lai (〜てくる・〜ていく)",
        "Mở rộng phạm vi tác động vượt ra ngoài đối tượng ban đầu một cách trang trọng (〜のみならず・〜ばかりか)",
        "Mô tả trạng thái tự nhiên hay tình trạng hiện tại của sự vật (Tự động từ + ている)"
      ],
      "answer": "Mở rộng phạm vi tác động vượt ra ngoài đối tượng ban đầu một cách trang trọng (〜のみならず・〜ばかりか)",
      "explanation": "Dùng khi muốn nâng tầm quy mô ảnh hưởng trong bài viết hoặc bài phát biểu: không dừng ở phạm vi hẹp này mà còn lan rộng sang cả lĩnh vực hay đối tượng lớn hơn nữa."
    },
    {
      "id": "bridge-n2-31-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Mưa lớn kéo dài làm ngập lụt đường sá, chẳng riêng gì ô tô mà đến cả xe đạp cũng khó đi lại nổi.): 長引く大雨で道路が冠水し、車[___]自転車の通行まで難しくなっています。",
      "answer": "ばかりか",
      "acceptedAnswers": [
        "ばかりか"
      ],
      "explanation": "Cụm cần điền là「ばかりか」. Các vế cần quan hệ cùng chiều rõ ràng; thường phối hợp も／まで／さえ ở vế sau."
    },
    {
      "id": "bridge-n2-31-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Khu trọ suối khoáng này món ăn theo mùa vốn dĩ đã ngon nức tiếng, mà cung cách đón tiếp tận tâm của nhân viên còn được khen hơn nữa.):",
      "options": [
        "この温泉宿は季節の",
        "より、スタッフの",
        "細やかなおもてなしでも",
        "懐石料理はもと",
        "評判です。"
      ],
      "answer": "この温泉宿は季節の懐石料理はもとより、スタッフの細やかなおもてなしでも評判です。",
      "explanation": "Câu hoàn chỉnh:「この温泉宿は季節の懐石料理はもとより、スタッフの細やかなおもてなしでも評判です。」(このおんせんやどはきせつのかいせきりょうりはもとより、すたっふのこまやかなおもてなしでもひょうばんです。)."
    }
  ],
  "bridge-n2-32": [
    {
      "id": "bridge-n2-32-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chỉ riêng khách hàng đã đăng ký thành viên mới được mua bộ sưu tập mới sớm hơn ngày mở bán đại trà ba ngày.): 会員登録された方(___ )、新作コレクションを一般発売より三日早くご購入いただけます。",
      "options": [
        "に限り",
        "ようか",
        "やら",
        "ものの"
      ],
      "answer": "に限り",
      "explanation": "Giúp bạn thông báo các chương trình ưu đãi áp dụng riêng cho một nhóm đối tượng, nêu quy tắc mở rộng cho mọi người, đặt giới hạn điều kiện (\"trừ phi có báo mới...\") hoặc tách riêng một trường hợp ngoại lệ."
    },
    {
      "id": "bridge-n2-32-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Trừ phi phát sinh sự cố lớn, còn không thì công việc bảo trì dự kiến sẽ xong ngay trong đêm nay.\"?",
      "options": [
        "改修作業は今夜中に大きなトラブルが完了する見込みです。起きない限り、",
        "大きなトラブルが起きない限り、改修作業は今夜中に完了する見込みです。",
        "大きなトラブルが改修作業は完了する見込みです。今夜中に起きない限り、",
        "完了する見込みです。大きなトラブルが今夜中に改修作業は起きない限り、"
      ],
      "answer": "大きなトラブルが起きない限り、改修作業は今夜中に完了する見込みです。",
      "explanation": "Trật tự tự nhiên là「大きなトラブルが起きない限り、改修作業は今夜中に完了する見込みです。」(おおきなとらぶるがおきないかぎり、かいしゅうさぎょうはこんやじゅうにかんりょうするみこみです。)."
    },
    {
      "id": "bridge-n2-32-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Ngoại trừ ba ngày nghỉ Tết dương lịch ra, hiệu thuốc này nhận đơn thuốc tất cả các ngày trong năm.): 年末年始の三日間[___]、この薬局は年中無休で処方箋を受け付けています。",
      "answer": "を除いて",
      "acceptedAnswers": [
        "を除いて"
      ],
      "explanation": "Đáp án là「を除いて」— Giúp bạn thông báo các chương trình ưu đãi áp dụng riêng cho một nhóm đối tượng, nêu quy tắc mở rộng cho mọi người, đặt giới hạn điều kiện (\"trừ phi có báo mới...\") hoặc tách riêng một trường hợp ngoại lệ."
    },
    {
      "id": "bridge-n2-32-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chỉ riêng khách hàng đã đăng ký thành viên mới được mua bộ sưu tập mới sớm hơn ngày mở bán đại trà ba ngày.):",
      "options": [
        "会員登録された方に",
        "一般発売より",
        "新作コレクションを",
        "限り、",
        "三日早くご購入いただけます。"
      ],
      "answer": "会員登録された方に限り、新作コレクションを一般発売より三日早くご購入いただけます。",
      "explanation": "Câu hoàn chỉnh:「会員登録された方に限り、新作コレクションを一般発売より三日早くご購入いただけます。」(かいいんとうろくされたかたにかぎり、しんさくこれくしょんをいっぱんはつばいよりみっかはやくごこうにゅういただけます。)."
    },
    {
      "id": "bridge-n2-32-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「に限り・に限らず・限り・を除いて」chủ yếu dùng để làm gì?",
      "options": [
        "Kể tình huống định bắt tay làm hoặc ai đó nhất quyết không chịu thử (〜ようとする・〜ようとしない)",
        "Nêu công cụ, ngôn ngữ hỗ trợ hành động (〜で)",
        "Nhận xét kết quả có sẵn do ai đó chủ động sắp đặt từ trước (〜てある)",
        "Khoanh vùng ưu đãi đặc biệt hoặc mở rộng cho toàn thể (〜に限り・〜に限らず)"
      ],
      "answer": "Khoanh vùng ưu đãi đặc biệt hoặc mở rộng cho toàn thể (〜に限り・〜に限らず)",
      "explanation": "Giúp bạn thông báo các chương trình ưu đãi áp dụng riêng cho một nhóm đối tượng, nêu quy tắc mở rộng cho mọi người, đặt giới hạn điều kiện (\"trừ phi có báo mới...\") hoặc tách riêng một trường hợp ngoại lệ."
    },
    {
      "id": "bridge-n2-32-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Trừ phi phát sinh sự cố lớn, còn không thì công việc bảo trì dự kiến sẽ xong ngay trong đêm nay.): 大きなトラブルが起きない[___]、改修作業は今夜中に完了する見込みです。",
      "answer": "限り",
      "acceptedAnswers": [
        "限り"
      ],
      "explanation": "Cụm cần điền là「限り」. Vない限り nghĩa là trừ khi; V biết + 限り nghĩa là trong phạm vi mình biết."
    },
    {
      "id": "bridge-n2-32-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Ngoại trừ ba ngày nghỉ Tết dương lịch ra, hiệu thuốc này nhận đơn thuốc tất cả các ngày trong năm.):",
      "options": [
        "三日間を除いて、",
        "年中無休で処方箋を",
        "この薬局は",
        "受け付けています。",
        "年末年始の"
      ],
      "answer": "年末年始の三日間を除いて、この薬局は年中無休で処方箋を受け付けています。",
      "explanation": "Câu hoàn chỉnh:「年末年始の三日間を除いて、この薬局は年中無休で処方箋を受け付けています。」(ねんまつねんしのみっかかんをのぞいて、このやっきょくはねんじゅうむきゅうでしょほうせんをうけつけています。)."
    }
  ],
  "bridge-n2-33": [
    {
      "id": "bridge-n2-33-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Nghe tiếng còi hụ vang dội ngoài đường kia thì có vẻ là một vụ cháy khá lớn đấy.): 外で鳴り響いているサイレンの音(___ )、かなり大きな火事のようです。",
      "options": [
        "ざるを得ない",
        "とすれば",
        "にかかわらず",
        "からすると"
      ],
      "answer": "からすると",
      "explanation": "Dùng khi bạn muốn lý giải một đánh giá theo góc nhìn của một đối tượng cụ thể (như đứng ở vị trí khách hàng, nhìn từ số liệu báo cáo, hay chỉ mới nghe cái tên thôi đã thấy nghi ngờ rồi)."
    },
    {
      "id": "bridge-n2-33-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Nhà hàng này chỉ nhìn cái mặt tiền bên ngoài thôi đã thấy hợp để tổ chức ngày kỷ niệm đặc biệt rồi.\"?",
      "options": [
        "このレストランは雰囲気からして、店構えのぴったりですね。特別な記念日に",
        "店構えの雰囲気からして、ぴったりですね。このレストランは特別な記念日に",
        "このレストランは店構えの雰囲気からして、特別な記念日にぴったりですね。",
        "店構えのこのレストランはぴったりですね。雰囲気からして、特別な記念日に"
      ],
      "answer": "このレストランは店構えの雰囲気からして、特別な記念日にぴったりですね。",
      "explanation": "Trật tự tự nhiên là「このレストランは店構えの雰囲気からして、特別な記念日にぴったりですね。」(このれすとらんはみせがまえのふんいきからして、とくべつなきねんびにぴったりですね。)."
    },
    {
      "id": "bridge-n2-33-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đứng ở góc độ cha mẹ thì chỉ là câu nói muốn tốt cho con, nhưng với chính người trong cuộc đôi khi lại thành áp lực.): 親[___]良かれと思って言った一言でも、本人には重荷になることがあります。",
      "answer": "にしたら",
      "acceptedAnswers": [
        "にしたら"
      ],
      "explanation": "Đáp án là「にしたら」— Dùng khi bạn muốn lý giải một đánh giá theo góc nhìn của một đối tượng cụ thể (như đứng ở vị trí khách hàng, nhìn từ số liệu báo cáo, hay chỉ mới nghe cái tên thôi đã thấy nghi ngờ rồi)."
    },
    {
      "id": "bridge-n2-33-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Nghe tiếng còi hụ vang dội ngoài đường kia thì có vẻ là một vụ cháy khá lớn đấy.):",
      "options": [
        "音からすると、",
        "外で鳴り響いているサイレンの",
        "かなり大きな火事のようです。"
      ],
      "answer": "外で鳴り響いているサイレンの音からすると、かなり大きな火事のようです。",
      "explanation": "Câu hoàn chỉnh:「外で鳴り響いているサイレンの音からすると、かなり大きな火事のようです。」(そとでなりひびいているさいれんのおとからすると、かなりおおきなかじのようです。)."
    },
    {
      "id": "bridge-n2-33-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「からすると・から見ると・からして・にしたら」chủ yếu dùng để làm gì?",
      "options": [
        "Rủ rê thân mật hoặc nói về ý định đang cân nhắc trong đầu (Thể ý chí・〜と思っている)",
        "Nêu thời điểm khởi phát từ tốn hoặc bùng phát bất ngờ (〜始める・〜出す)",
        "Nhận xét tính chất của sự vật theo mức độ đậm nhạt (とても・あまり)",
        "Đưa ra phán đoán dựa trên một dữ kiện hoặc chi tiết ban đầu (〜からすると・〜からして)"
      ],
      "answer": "Đưa ra phán đoán dựa trên một dữ kiện hoặc chi tiết ban đầu (〜からすると・〜からして)",
      "explanation": "Dùng khi bạn muốn lý giải một đánh giá theo góc nhìn của một đối tượng cụ thể (như đứng ở vị trí khách hàng, nhìn từ số liệu báo cáo, hay chỉ mới nghe cái tên thôi đã thấy nghi ngờ rồi)."
    },
    {
      "id": "bridge-n2-33-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Nhà hàng này chỉ nhìn cái mặt tiền bên ngoài thôi đã thấy hợp để tổ chức ngày kỷ niệm đặc biệt rồi.): このレストランは店構えの雰囲気[___]、特別な記念日にぴったりですね。",
      "answer": "からして",
      "acceptedAnswers": [
        "からして"
      ],
      "explanation": "Cụm cần điền là「からして」. にしたら cần đối tượng có quan điểm, không dùng như một trợ từ chung cho mọi tiêu chí."
    },
    {
      "id": "bridge-n2-33-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đứng ở góc độ cha mẹ thì chỉ là câu nói muốn tốt cho con, nhưng với chính người trong cuộc đôi khi lại thành áp lực.):",
      "options": [
        "本人には重荷に",
        "あります。",
        "親にしたら良かれと",
        "なることが",
        "思って言った一言でも、"
      ],
      "answer": "親にしたら良かれと思って言った一言でも、本人には重荷になることがあります。",
      "explanation": "Câu hoàn chỉnh:「親にしたら良かれと思って言った一言でも、本人には重荷になることがあります。」(おやにしたらよかれとおもっていったひとことでも、ほんにんにはおもにになることがあります。)."
    }
  ],
  "bridge-n2-34": [
    {
      "id": "bridge-n2-34-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Dựa trên số liệu bán hàng suốt năm năm qua, chúng tôi đã tính toán ra lượng nhập hàng cho kỳ tới.): 過去五年間の販売データ(___ )、来期の仕入れ数を算出しました。",
      "options": [
        "からといって",
        "限り",
        "に基づいて",
        "上は"
      ],
      "answer": "に基づいて",
      "explanation": "Dùng nhiều trong công việc và quy trình: trình bày một quyết định được xây dựng trên nền tảng số liệu thực tế, điều chỉnh linh hoạt theo túi tiền hay nhu cầu khách hàng, hoặc bám sát đúng đường hướng đề ra."
    },
    {
      "id": "bridge-n2-34-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tùy theo thể lực từng người tham gia mà ban tổ chức chia lộ trình leo núi thành hai tuyến sơ cấp và nâng cao.\"?",
      "options": [
        "応じて、登山コースを初級と上級の二つに分けています。参加者の体力レベルに",
        "分けています。初級と上級の二つに登山コースを応じて、参加者の体力レベルに",
        "分けています。登山コースを応じて、初級と上級の二つに参加者の体力レベルに",
        "参加者の体力レベルに応じて、登山コースを初級と上級の二つに分けています。"
      ],
      "answer": "参加者の体力レベルに応じて、登山コースを初級と上級の二つに分けています。",
      "explanation": "Trật tự tự nhiên là「参加者の体力レベルに応じて、登山コースを初級と上級の二つに分けています。」(さんかしゃのたいりょくれべるにおうじて、とざんこーすをしょきゅうとじょうきゅうのふたつにわけています。)."
    },
    {
      "id": "bridge-n2-34-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Bám theo khung ngân sách tổng, trước tiên mình cứ nâng cấp dần những thiết bị ưu tiên cao nhất nhé.): 予算の大枠[___]、まずは優先度の高い機材から順番に更新していきましょう。",
      "answer": "に沿って",
      "acceptedAnswers": [
        "に沿って"
      ],
      "explanation": "Đáp án là「に沿って」— Dùng nhiều trong công việc và quy trình: trình bày một quyết định được xây dựng trên nền tảng số liệu thực tế, điều chỉnh linh hoạt theo túi tiền hay nhu cầu khách hàng, hoặc bám sát đúng đường hướng đề ra."
    },
    {
      "id": "bridge-n2-34-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Dựa trên số liệu bán hàng suốt năm năm qua, chúng tôi đã tính toán ra lượng nhập hàng cho kỳ tới.):",
      "options": [
        "基づいて、来期の",
        "販売データに",
        "算出しました。",
        "仕入れ数を",
        "過去五年間の"
      ],
      "answer": "過去五年間の販売データに基づいて、来期の仕入れ数を算出しました。",
      "explanation": "Câu hoàn chỉnh:「過去五年間の販売データに基づいて、来期の仕入れ数を算出しました。」(かこごねんかんのはんばいでーたにもとづいて、らいきのしいれすうをさんしゅつしました。)."
    },
    {
      "id": "bridge-n2-34-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「に基づいて・に応じて・に沿って」chủ yếu dùng để làm gì?",
      "options": [
        "Đưa ra lời khuyên nên làm hoặc không nên làm để tránh rắc rối (〜ほうがいい)",
        "Phân biệt sự việc diễn ra suốt khoảng thời gian với sự kiện xen vào giữa lúc đó (〜間・〜間に)",
        "Xây dựng phương án dựa trên nền tảng dữ liệu hay quy định gốc (〜に基づいて)",
        "Bày tỏ sở thích, năng khiếu hay mức độ nắm bắt vấn đề (〜が好き・上手・わかる)"
      ],
      "answer": "Xây dựng phương án dựa trên nền tảng dữ liệu hay quy định gốc (〜に基づいて)",
      "explanation": "Dùng nhiều trong công việc và quy trình: trình bày một quyết định được xây dựng trên nền tảng số liệu thực tế, điều chỉnh linh hoạt theo túi tiền hay nhu cầu khách hàng, hoặc bám sát đúng đường hướng đề ra."
    },
    {
      "id": "bridge-n2-34-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tùy theo thể lực từng người tham gia mà ban tổ chức chia lộ trình leo núi thành hai tuyến sơ cấp và nâng cao.): 参加者の体力レベル[___]、登山コースを初級と上級の二つに分けています。",
      "answer": "に応じて",
      "acceptedAnswers": [
        "に応じて"
      ],
      "explanation": "Cụm cần điền là「に応じて」. に沿って không tự có nghĩa sao chép y nguyên; nó nói sự phù hợp với định hướng."
    },
    {
      "id": "bridge-n2-34-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Bám theo khung ngân sách tổng, trước tiên mình cứ nâng cấp dần những thiết bị ưu tiên cao nhất nhé.):",
      "options": [
        "高い機材から順番に",
        "予算の大枠に",
        "沿って、まずは",
        "更新していきましょう。",
        "優先度の"
      ],
      "answer": "予算の大枠に沿って、まずは優先度の高い機材から順番に更新していきましょう。",
      "explanation": "Câu hoàn chỉnh:「予算の大枠に沿って、まずは優先度の高い機材から順番に更新していきましょう。」(よさんのおおわくにそって、まずはゆうせんどのたかいきざいからじゅんばんにこうしんしていきましょう。)."
    }
  ],
  "bridge-n2-35": [
    {
      "id": "bridge-n2-35-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Càng lên gần đỉnh núi sương mù càng dày đặc, cách vài mét trước mặt cũng khó mà nhìn rõ.): 山頂へ近づく(___ )霧が濃くなり、数メートル先も見えにくくなりました。",
      "options": [
        "を通して",
        "につれて",
        "ばかりか",
        "にしたら"
      ],
      "answer": "につれて",
      "explanation": "Giúp bạn mô tả hai chuyển biến song hành kéo theo nhau: hễ cái trước đổi theo hướng này thì tự nhiên cái sau cũng biến động theo, từ chuyện thiên nhiên thay đổi cho tới sự chuyển dịch kinh tế – xã hội."
    },
    {
      "id": "bridge-n2-35-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Cùng với sự chuyển mình của thời đại, cách làm việc và quan niệm về gia đình cũng đa dạng hơn nhiều.\"?",
      "options": [
        "価値観も時代の変化に従って、ずいぶん多様化してきました。働き方や家族の",
        "従って、ずいぶん多様化してきました。価値観も時代の変化に働き方や家族の",
        "時代の変化に価値観もずいぶん多様化してきました。従って、働き方や家族の",
        "時代の変化に従って、働き方や家族の価値観もずいぶん多様化してきました。"
      ],
      "answer": "時代の変化に従って、働き方や家族の価値観もずいぶん多様化してきました。",
      "explanation": "Trật tự tự nhiên là「時代の変化に従って、働き方や家族の価値観もずいぶん多様化してきました。」(じだいのへんかにしたがって、はたらきかたやかぞくのかちかんもずいぶんたようかしてきました。)."
    },
    {
      "id": "bridge-n2-35-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đi kèm với quá trình tái quy hoạch đô thị, khung cảnh những dãy phố buôn bán xưa đang đổi thay từng ngày.): 都市部の再開発[___]、古い商店街の風景が少しずつ姿を変えています。",
      "answer": "に伴って",
      "acceptedAnswers": [
        "に伴って"
      ],
      "explanation": "Đáp án là「に伴って」— Giúp bạn mô tả hai chuyển biến song hành kéo theo nhau: hễ cái trước đổi theo hướng này thì tự nhiên cái sau cũng biến động theo, từ chuyện thiên nhiên thay đổi cho tới sự chuyển dịch kinh tế – xã hội."
    },
    {
      "id": "bridge-n2-35-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Càng lên gần đỉnh núi sương mù càng dày đặc, cách vài mét trước mặt cũng khó mà nhìn rõ.):",
      "options": [
        "つれて霧が濃くなり、",
        "山頂へ近づくに",
        "くくなりました。",
        "数メートル先も",
        "見えに"
      ],
      "answer": "山頂へ近づくにつれて霧が濃くなり、数メートル先も見えにくくなりました。",
      "explanation": "Câu hoàn chỉnh:「山頂へ近づくにつれて霧が濃くなり、数メートル先も見えにくくなりました。」(さんちょうへちかづくにつれてきりがこくなり、すうめーとるさきもみえにくくなりました。)."
    },
    {
      "id": "bridge-n2-35-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「につれて・に従って・に伴って・とともに」chủ yếu dùng để làm gì?",
      "options": [
        "Chỉ vị trí đồ vật, tòa nhà hoặc người đang có mặt (〜に〜があります／います)",
        "Diễn tả biến đổi tự nhiên kéo theo sự thay đổi tất yếu ở vế sau (〜につれて・〜に従って)",
        "Nêu phản ứng hay thói quen cứ lặp đi lặp lại mỗi khi gặp cùng hoàn cảnh (〜たびに)",
        "Ra lệnh dứt khoát hoặc cấm đoán ngắn gọn trong tình huống cấp bách (Thể mệnh lệnh・〜な)"
      ],
      "answer": "Diễn tả biến đổi tự nhiên kéo theo sự thay đổi tất yếu ở vế sau (〜につれて・〜に従って)",
      "explanation": "Giúp bạn mô tả hai chuyển biến song hành kéo theo nhau: hễ cái trước đổi theo hướng này thì tự nhiên cái sau cũng biến động theo, từ chuyện thiên nhiên thay đổi cho tới sự chuyển dịch kinh tế – xã hội."
    },
    {
      "id": "bridge-n2-35-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Cùng với sự chuyển mình của thời đại, cách làm việc và quan niệm về gia đình cũng đa dạng hơn nhiều.): 時代の変化[___]、働き方や家族の価値観もずいぶん多様化してきました。",
      "answer": "に従って",
      "acceptedAnswers": [
        "に従って"
      ],
      "explanation": "Cụm cần điền là「に従って」. につれて thường dùng cho thay đổi tự nhiên, không thuận với mệnh lệnh tùy ý ở vế sau."
    },
    {
      "id": "bridge-n2-35-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đi kèm với quá trình tái quy hoạch đô thị, khung cảnh những dãy phố buôn bán xưa đang đổi thay từng ngày.):",
      "options": [
        "都市部の再開発に",
        "変えています。",
        "古い商店街の風景が",
        "伴って、",
        "少しずつ姿を"
      ],
      "answer": "都市部の再開発に伴って、古い商店街の風景が少しずつ姿を変えています。",
      "explanation": "Câu hoàn chỉnh:「都市部の再開発に伴って、古い商店街の風景が少しずつ姿を変えています。」(としぶのさいかいはつにともなって、ふるいしょうてんがいのふうけいがすこしずつすがたをかえています。)."
    }
  ],
  "bridge-n2-36": [
    {
      "id": "bridge-n2-36-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Thông qua hoạt động tình nguyện địa phương, tôi có dịp trò chuyện với nhiều cô bác thuộc thế hệ trước mà ngày thường ít khi tiếp xúc.): 地域のボランティア活動(___ )、普段なかなか話せない世代の人とも交流できました。",
      "options": [
        "きり",
        "につれて",
        "にあたって",
        "を通して"
      ],
      "answer": "を通して",
      "explanation": "Dùng khi kể mình kết nối với một cơ hội hay kiến thức nhờ một cầu nối trung gian, mô tả một đặc điểm duy trì xuyên suốt bốn mùa, hoặc nhấn mạnh tầm vóc kéo dài suốt nhiều ngày, nhiều vùng rộng lớn."
    },
    {
      "id": "bridge-n2-36-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Khu nghỉ dưỡng trên núi cao này quanh năm độ ẩm thấp nên rất được ưa chuộng làm điểm tránh nóng.\"?",
      "options": [
        "この高山リゾートはして人気が低く、避暑地と一年を通じて湿度があります。",
        "低く、避暑地と一年を通じて湿度がこの高山リゾートはして人気があります。",
        "この高山リゾートは一年を通じて湿度が低く、避暑地として人気があります。",
        "して人気がこの高山リゾートは一年を通じて湿度が低く、避暑地とあります。"
      ],
      "answer": "この高山リゾートは一年を通じて湿度が低く、避暑地として人気があります。",
      "explanation": "Trật tự tự nhiên là「この高山リゾートは一年を通じて湿度が低く、避暑地として人気があります。」(このこうざんりぞーとはいちねんをつうじてしつどがひくく、ひしょちとしてにんきがあります。)."
    },
    {
      "id": "bridge-n2-36-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Ảnh hưởng của công trình trải rộng trên toàn thành phố, tuyến xe phải chạy vòng cho tới tận giữa tháng sau.): 工事の影響は市内全域[___]おり、来月中旬まで迂回運転が続きます。",
      "answer": "にわたって",
      "acceptedAnswers": [
        "にわたって"
      ],
      "explanation": "Đáp án là「にわたって」— Dùng khi kể mình kết nối với một cơ hội hay kiến thức nhờ một cầu nối trung gian, mô tả một đặc điểm duy trì xuyên suốt bốn mùa, hoặc nhấn mạnh tầm vóc kéo dài suốt nhiều ngày, nhiều vùng rộng lớn."
    },
    {
      "id": "bridge-n2-36-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Thông qua hoạt động tình nguyện địa phương, tôi có dịp trò chuyện với nhiều cô bác thuộc thế hệ trước mà ngày thường ít khi tiếp xúc.):",
      "options": [
        "地域の",
        "通して、",
        "普段なかなか話せない世代の",
        "人とも交流できました。",
        "ボランティア活動を"
      ],
      "answer": "地域のボランティア活動を通して、普段なかなか話せない世代の人とも交流できました。",
      "explanation": "Câu hoàn chỉnh:「地域のボランティア活動を通して、普段なかなか話せない世代の人とも交流できました。」(ちいきのぼらんてぃあかつどうをとおして、ふだんなかなかはなせないせだいのひとともこうりゅうできました。)."
    },
    {
      "id": "bridge-n2-36-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「を通して・を通じて・にわたって」chủ yếu dùng để làm gì?",
      "options": [
        "Nêu phương tiện, cầu nối trung gian hay khoảng thời gian xuyên suốt bốn mùa (〜を通して・〜を通じて)",
        "Thực hiện chính xác theo hướng dẫn, bản vẽ hay lời dặn (〜とおりに)",
        "Chốt chính xác số lượng đồ vật, con người khi mua bán hoặc báo cáo (つ・人・枚)",
        "Giữ nguyên tư thế, hiện trạng không thay đổi hoặc làm việc gì mà bỏ qua bước đầu (〜まま・〜ずに)"
      ],
      "answer": "Nêu phương tiện, cầu nối trung gian hay khoảng thời gian xuyên suốt bốn mùa (〜を通して・〜を通じて)",
      "explanation": "Dùng khi kể mình kết nối với một cơ hội hay kiến thức nhờ một cầu nối trung gian, mô tả một đặc điểm duy trì xuyên suốt bốn mùa, hoặc nhấn mạnh tầm vóc kéo dài suốt nhiều ngày, nhiều vùng rộng lớn."
    },
    {
      "id": "bridge-n2-36-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Khu nghỉ dưỡng trên núi cao này quanh năm độ ẩm thấp nên rất được ưa chuộng làm điểm tránh nóng.): この高山リゾートは一年[___]湿度が低く、避暑地として人気があります。",
      "answer": "を通じて",
      "acceptedAnswers": [
        "を通じて"
      ],
      "explanation": "Cụm cần điền là「を通じて」. Không dùng にわたって cho một thời điểm đơn lẻ; cần một phạm vi có độ dài."
    },
    {
      "id": "bridge-n2-36-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Ảnh hưởng của công trình trải rộng trên toàn thành phố, tuyến xe phải chạy vòng cho tới tận giữa tháng sau.):",
      "options": [
        "市内全域に",
        "わたっており、",
        "来月中旬まで",
        "工事の影響は",
        "迂回運転が続きます。"
      ],
      "answer": "工事の影響は市内全域にわたっており、来月中旬まで迂回運転が続きます。",
      "explanation": "Câu hoàn chỉnh:「工事の影響は市内全域にわたっており、来月中旬まで迂回運転が続きます。」(こうじのえいきょうはしないぜんいきにわたっており、らいげつちゅうじゅんまでうかいうんてんがつづきます。)."
    }
  ],
  "bridge-n2-37": [
    {
      "id": "bridge-n2-37-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Nhân dịp sang nhận nhiệm sở tại chi nhánh nước ngoài, tôi rà soát lại toàn bộ nội quy công ty và quy tắc sinh hoạt bản địa.): 海外支店への赴任(___ )、社内規定や現地の生活ルールを改めて確認しました。",
      "options": [
        "てからでないと",
        "かねます",
        "ものです",
        "に際して"
      ],
      "answer": "に際して",
      "explanation": "Dùng trong các dịp trang trọng như khai trương, khởi nghiệp, ký kết hay chuyển giao: nhấn mạnh sự chuẩn bị chu đáo hoặc lời phát biểu gửi gắm ngay trước thềm một sự kiện lớn."
    },
    {
      "id": "bridge-n2-37-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Để khởi động dự án mới, các thành viên dày dạn kinh nghiệm từ từng phòng ban đã được triệu tập về một mối.\"?",
      "options": [
        "新プロジェクトの立ち上げにあたって、各部署から経験豊富なメンバーが集められました。",
        "各部署から集められました。新プロジェクトの経験豊富なメンバーが立ち上げにあたって、",
        "集められました。経験豊富なメンバーが各部署から新プロジェクトの立ち上げにあたって、",
        "経験豊富なメンバーが新プロジェクトの集められました。各部署から立ち上げにあたって、"
      ],
      "answer": "新プロジェクトの立ち上げにあたって、各部署から経験豊富なメンバーが集められました。",
      "explanation": "Trật tự tự nhiên là「新プロジェクトの立ち上げにあたって、各部署から経験豊富なメンバーが集められました。」(しんぷろじぇくとのたちあげにあたって、かくぶしょからけいけんほうふなめんばーがあつめられました。)."
    },
    {
      "id": "bridge-n2-37-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Trước ngày công chiếu chính thức, buổi chiếu thử và giao lưu đoàn làm phim đã diễn ra tại rạp ở nội đô.): 映画の一般公開[___]、都内の劇場で試写会と舞台挨拶が開かれました。",
      "answer": "に先立って",
      "acceptedAnswers": [
        "に先立って"
      ],
      "explanation": "Đáp án là「に先立って」— Dùng trong các dịp trang trọng như khai trương, khởi nghiệp, ký kết hay chuyển giao: nhấn mạnh sự chuẩn bị chu đáo hoặc lời phát biểu gửi gắm ngay trước thềm một sự kiện lớn."
    },
    {
      "id": "bridge-n2-37-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Nhân dịp sang nhận nhiệm sở tại chi nhánh nước ngoài, tôi rà soát lại toàn bộ nội quy công ty và quy tắc sinh hoạt bản địa.):",
      "options": [
        "の赴任に際して、",
        "社内規定や現地の",
        "生活ルールを",
        "海外支店へ",
        "改めて確認しました。"
      ],
      "answer": "海外支店への赴任に際して、社内規定や現地の生活ルールを改めて確認しました。",
      "explanation": "Câu hoàn chỉnh:「海外支店への赴任に際して、社内規定や現地の生活ルールを改めて確認しました。」(かいがいしてんへのふにんにさいして、しゃないきていやげんちのせいかつるーるをあらためてかくにんしました。)."
    },
    {
      "id": "bridge-n2-37-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「に際して・にあたって・に先立って」chủ yếu dùng để làm gì?",
      "options": [
        "Kể lại tính chất, cảm nhận của sự việc đã qua (〜かった・〜でした)",
        "Nêu điều kiện cần thiết để dẫn đến kết quả mong muốn hoặc gợi ý hướng giải quyết (〜ば・〜ばいい)",
        "Tri ân hay ghi nhận nguyên nhân mang lại kết quả tích cực, thuận lợi (〜おかげで)",
        "Đặt bối cảnh nhân dịp bước vào sự kiện, cột mốc trọng đại (〜に際して・〜にあたって)"
      ],
      "answer": "Đặt bối cảnh nhân dịp bước vào sự kiện, cột mốc trọng đại (〜に際して・〜にあたって)",
      "explanation": "Dùng trong các dịp trang trọng như khai trương, khởi nghiệp, ký kết hay chuyển giao: nhấn mạnh sự chuẩn bị chu đáo hoặc lời phát biểu gửi gắm ngay trước thềm một sự kiện lớn."
    },
    {
      "id": "bridge-n2-37-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Để khởi động dự án mới, các thành viên dày dạn kinh nghiệm từ từng phòng ban đã được triệu tập về một mối.): 新プロジェクトの立ち上げ[___]、各部署から経験豊富なメンバーが集められました。",
      "answer": "にあたって",
      "acceptedAnswers": [
        "にあたって"
      ],
      "explanation": "Cụm cần điền là「にあたって」. にあたって thường đi với việc chủ động chuẩn bị cho dịp tích cực hoặc quan trọng."
    },
    {
      "id": "bridge-n2-37-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Trước ngày công chiếu chính thức, buổi chiếu thử và giao lưu đoàn làm phim đã diễn ra tại rạp ở nội đô.):",
      "options": [
        "開かれました。",
        "劇場で試写会と",
        "先立って、都内の",
        "舞台挨拶が",
        "映画の一般公開に"
      ],
      "answer": "映画の一般公開に先立って、都内の劇場で試写会と舞台挨拶が開かれました。",
      "explanation": "Câu hoàn chỉnh:「映画の一般公開に先立って、都内の劇場で試写会と舞台挨拶が開かれました。」(えいがのいっぱんこうかいにさきだって、とないのげきじょうでししゃかいとぶたいあいさつがひらかれました。)."
    }
  ],
  "bridge-n2-38": [
    {
      "id": "bridge-n2-38-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Vừa trút bỏ căng thẳng bước chân về tới nhà là cơn mệt ập xuống, tôi ngủ thiếp ngay trên ghế sofa.): 緊張が解けて帰宅し(___ )、どっと疲れが出てソファで眠り込んでしまいました。",
      "options": [
        "たとたん",
        "はともかく",
        "すなわち",
        "てしょうがなく"
      ],
      "answer": "たとたん",
      "explanation": "Giúp bạn bắt gọn hai nhịp thời gian sát sạt nhau: khoảnh khắc sự việc vừa dứt là chuyện bất ngờ xảy ra ngay lập tức, lời hẹn xử lý ngay sau khi có tin, hoặc điều kiện tiên quyết phải qua ải đầu mới bước tiếp được."
    },
    {
      "id": "bridge-n2-38-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Mới nãy bầu trời còn quang đãng thế mà chớp mắt một cái mưa nặng hạt đã trút xuống ào ạt.\"?",
      "options": [
        "思うと、っていたかと先ほどまで青空が広が叩きつけ始めました。急に大粒の雨が",
        "先ほどまで青空が広が思うと、叩きつけ始めました。っていたかと急に大粒の雨が",
        "っていたかと叩きつけ始めました。思うと、先ほどまで青空が広が急に大粒の雨が",
        "先ほどまで青空が広がっていたかと思うと、急に大粒の雨が叩きつけ始めました。"
      ],
      "answer": "先ほどまで青空が広がっていたかと思うと、急に大粒の雨が叩きつけ始めました。",
      "explanation": "Trật tự tự nhiên là「先ほどまで青空が広がっていたかと思うと、急に大粒の雨が叩きつけ始めました。」(さきほどまであおぞらがひろがっていたかとおもうと、きゅうにおおつぶのあめがたたきつけはじめました。)."
    },
    {
      "id": "bridge-n2-38-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Phải đợi có phê duyệt của người phụ trách rồi mới xuất đơn đặt hàng chính thức được.): 責任者の承認が下り[___]、正式な発注書を発行することはできません。",
      "answer": "てからでないと",
      "acceptedAnswers": [
        "てからでないと"
      ],
      "explanation": "Đáp án là「てからでないと」— Giúp bạn bắt gọn hai nhịp thời gian sát sạt nhau: khoảnh khắc sự việc vừa dứt là chuyện bất ngờ xảy ra ngay lập tức, lời hẹn xử lý ngay sau khi có tin, hoặc điều kiện tiên quyết phải qua ải đầu mới bước tiếp được."
    },
    {
      "id": "bridge-n2-38-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Vừa trút bỏ căng thẳng bước chân về tới nhà là cơn mệt ập xuống, tôi ngủ thiếp ngay trên ghế sofa.):",
      "options": [
        "緊張が",
        "解けて帰宅したと",
        "出てソファで眠り込んでしまいました。",
        "疲れが",
        "たん、どっと"
      ],
      "answer": "緊張が解けて帰宅したとたん、どっと疲れが出てソファで眠り込んでしまいました。",
      "explanation": "Câu hoàn chỉnh:「緊張が解けて帰宅したとたん、どっと疲れが出てソファで眠り込んでしまいました。」(きんちょうがとけてきたくしたとたん、どっとつかれがでてそふぁでねむりこんでしまいました。)."
    },
    {
      "id": "bridge-n2-38-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「たとたん・かと思うと・次第・てからでないと」chủ yếu dùng để làm gì?",
      "options": [
        "Mô tả phản ứng bất ngờ ập tới ngay tích tắc sau hành động trước (〜たとたん・〜かと思うと)",
        "Kể phỏng đoán theo thông tin nghe ngóng được hoặc ví von trực quan trong giao tiếp (〜らしい・〜みたい)",
        "Nêu mục tiêu trạng thái hoặc sự phòng ngừa muốn đạt được (〜ように)",
        "Nêu mong muốn sở hữu đồ vật hoặc muốn tự mình làm điều gì (〜がほしい・〜たい)"
      ],
      "answer": "Mô tả phản ứng bất ngờ ập tới ngay tích tắc sau hành động trước (〜たとたん・〜かと思うと)",
      "explanation": "Giúp bạn bắt gọn hai nhịp thời gian sát sạt nhau: khoảnh khắc sự việc vừa dứt là chuyện bất ngờ xảy ra ngay lập tức, lời hẹn xử lý ngay sau khi có tin, hoặc điều kiện tiên quyết phải qua ải đầu mới bước tiếp được."
    },
    {
      "id": "bridge-n2-38-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Mới nãy bầu trời còn quang đãng thế mà chớp mắt một cái mưa nặng hạt đã trút xuống ào ạt.): 先ほどまで青空が広がっていた[___]、急に大粒の雨が叩きつけ始めました。",
      "answer": "かと思うと",
      "acceptedAnswers": [
        "かと思うと"
      ],
      "explanation": "Cụm cần điền là「かと思うと」. Vế sau たとたん thường không phải chủ ý hoặc lời nhờ; dùng 次第 cho kế hoạch chủ động."
    },
    {
      "id": "bridge-n2-38-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Phải đợi có phê duyệt của người phụ trách rồi mới xuất đơn đặt hàng chính thức được.):",
      "options": [
        "できません。",
        "責任者の承認が",
        "発行することは",
        "正式な発注書を",
        "下りてからでないと、"
      ],
      "answer": "責任者の承認が下りてからでないと、正式な発注書を発行することはできません。",
      "explanation": "Câu hoàn chỉnh:「責任者の承認が下りてからでないと、正式な発注書を発行することはできません。」(せきにんしゃのしょうにんがおりてからでないと、せいしきなはっちゅうしょをはっこうすることはできません。)."
    }
  ],
  "bridge-n2-39": [
    {
      "id": "bridge-n2-39-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Cân lên đặt xuống mãi tới tận khuya, rốt cuộc lại quay về chốt đúng phương án đầu tiên.): 深夜まであれこれ迷い続けた(___ )、結局一番最初の案に落ち着きました。",
      "options": [
        "にしろ",
        "あげく",
        "ながらも",
        "ものですか"
      ],
      "answer": "あげく",
      "explanation": "Dùng để kể đoạn kết của một quá trình dài hơi: kết cục dở khóc dở cười sau bao phen loay hoay, thành quả chín muồi sau nhiều cân nhắc, phát hiện khi thử kiểm tra, hay tình trạng dở dang từ dạo ấy đến giờ bặt tăm."
    },
    {
      "id": "bridge-n2-39-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Sau bao lần cả nhà ngồi bàn bạc kỹ lưỡng, chúng tôi quyết định tự tay cải tạo lại căn nhà gỗ cổ.\"?",
      "options": [
        "選びました。古民家を自分たちの手で改装する道を話し合った末に、家族全員で何度も",
        "話し合った末に、手で改装する道を古民家を自分たちの選びました。家族全員で何度も",
        "家族全員で何度も話し合った末に、古民家を自分たちの手で改装する道を選びました。",
        "話し合った末に、手で改装する道を選びました。古民家を自分たちの家族全員で何度も"
      ],
      "answer": "家族全員で何度も話し合った末に、古民家を自分たちの手で改装する道を選びました。",
      "explanation": "Trật tự tự nhiên là「家族全員で何度も話し合った末に、古民家を自分たちの手で改装する道を選びました。」(かぞくぜんいんでなんどもはなしあったすえに、こみんかをじぶんたちのてでかいそうするみちをえらびました。)."
    },
    {
      "id": "bridge-n2-39-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đứa bạn thời đại học chuyển ra nước ngoài sống từ mười năm trước, bặt tăm từ dạo đó chưa về nước lần nào.): 大学時代の友人は十年前に海外へ移住した[___]、一度も帰国していません。",
      "answer": "きり",
      "acceptedAnswers": [
        "きり"
      ],
      "explanation": "Đáp án là「きり」— Dùng để kể đoạn kết của một quá trình dài hơi: kết cục dở khóc dở cười sau bao phen loay hoay, thành quả chín muồi sau nhiều cân nhắc, phát hiện khi thử kiểm tra, hay tình trạng dở dang từ dạo ấy đến giờ bặt tăm."
    },
    {
      "id": "bridge-n2-39-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Cân lên đặt xuống mãi tới tận khuya, rốt cuộc lại quay về chốt đúng phương án đầu tiên.):",
      "options": [
        "案に",
        "落ち着きました。",
        "あれこれ迷い続けたあげく、",
        "結局一番最初の",
        "深夜まで"
      ],
      "answer": "深夜まであれこれ迷い続けたあげく、結局一番最初の案に落ち着きました。",
      "explanation": "Câu hoàn chỉnh:「深夜まであれこれ迷い続けたあげく、結局一番最初の案に落ち着きました。」(しんやまであれこれまよいつづけたあげく、けっきょくいちばんさいしょのあんにおちつきました。)."
    },
    {
      "id": "bridge-n2-39-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「あげく・末に・たところ・きり」chủ yếu dùng để làm gì?",
      "options": [
        "Chốt lại kết luận hợp lý sau khi nắm đủ dữ kiện (〜わけだ)",
        "Tổng kết kết cục đáng tiếc sau chuỗi dài trăn trở hoặc thành quả sau quá trình cân nhắc (〜あげく・〜末に)",
        "Nhờ vả, chỉ dẫn người khác làm một việc lịch sự (〜てください)",
        "Kể chuyện bản thân chịu tác động hay gặp phiền toái từ người khác (N に Vられる)"
      ],
      "answer": "Tổng kết kết cục đáng tiếc sau chuỗi dài trăn trở hoặc thành quả sau quá trình cân nhắc (〜あげく・〜末に)",
      "explanation": "Dùng để kể đoạn kết của một quá trình dài hơi: kết cục dở khóc dở cười sau bao phen loay hoay, thành quả chín muồi sau nhiều cân nhắc, phát hiện khi thử kiểm tra, hay tình trạng dở dang từ dạo ấy đến giờ bặt tăm."
    },
    {
      "id": "bridge-n2-39-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Sau bao lần cả nhà ngồi bàn bạc kỹ lưỡng, chúng tôi quyết định tự tay cải tạo lại căn nhà gỗ cổ.): 家族全員で何度も話し合った[___]、古民家を自分たちの手で改装する道を選びました。",
      "answer": "末に",
      "acceptedAnswers": [
        "末に"
      ],
      "explanation": "Cụm cần điền là「末に」. Không phải mọi kết quả sau một việc ngắn đều dùng 末に; cần cảm giác quá trình."
    },
    {
      "id": "bridge-n2-39-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đứa bạn thời đại học chuyển ra nước ngoài sống từ mười năm trước, bặt tăm từ dạo đó chưa về nước lần nào.):",
      "options": [
        "帰国していません。",
        "一度も",
        "大学時代の",
        "友人は十年前に海外へ",
        "移住したきり、"
      ],
      "answer": "大学時代の友人は十年前に海外へ移住したきり、一度も帰国していません。",
      "explanation": "Câu hoàn chỉnh:「大学時代の友人は十年前に海外へ移住したきり、一度も帰国していません。」(だいがくじだいのゆうじんはじゅうねんまえにかいがいへいじゅうしたきり、いちどもきこくしていません。)."
    }
  ],
  "bridge-n2-40": [
    {
      "id": "bridge-n2-40-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Khi bão đổ bộ, khu vực ven biển có nguy cơ xảy ra triều cường từ đêm nay tới sáng mai.): 台風の上陸に伴い、沿岸部では今夜から明朝にかけて高潮が発生する(___ )。",
      "options": [
        "を問わず",
        "かねない",
        "おそれがあります",
        "ことから"
      ],
      "answer": "おそれがあります",
      "explanation": "Giúp bạn đưa ra lời cảnh báo rủi ro khách quan trong thông báo hay tin tức, nhắc khéo nguy cơ hành động thiếu cẩn trọng có thể dẫn tới hậu quả xấu, và mô tả một xu hướng đang dịch chuyển mạnh từng ngày."
    },
    {
      "id": "bridge-n2-40-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Cứ trong tình trạng thiếu ngủ mà lái xe trên cao tốc thế này thì rất dễ gây ra tai nạn tông đuôi nghiêm trọng đấy.\"?",
      "options": [
        "起こしかねません。寝不足のまま高速道路を運転し続ければ、重大な追突事故を",
        "寝不足のまま高速道路を運転し続ければ、重大な追突事故を起こしかねません。",
        "運転し続ければ、重大な追突事故を起こしかねません。寝不足のまま高速道路を",
        "寝不足のまま高速道路を起こしかねません。重大な追突事故を運転し続ければ、"
      ],
      "answer": "寝不足のまま高速道路を運転し続ければ、重大な追突事故を起こしかねません。",
      "explanation": "Trật tự tự nhiên là「寝不足のまま高速道路を運転し続ければ、重大な追突事故を起こしかねません。」(ねぶそくのままこうそくどうろをうんてんしつづければ、じゅうだいなついとつじこをおこしかねません。)."
    },
    {
      "id": "bridge-n2-40-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Ngay cả ở đô thị, ý thức bảo vệ môi trường cũng đang lên cao, phong trào giảm nhựa dùng một lần dần lan rộng.): 都市部でも環境意識が高まり、使い捨てプラスチックを減らす動きが広がり[___]。",
      "answer": "つつあります",
      "acceptedAnswers": [
        "つつあります"
      ],
      "explanation": "Đáp án là「つつあります」— Giúp bạn đưa ra lời cảnh báo rủi ro khách quan trong thông báo hay tin tức, nhắc khéo nguy cơ hành động thiếu cẩn trọng có thể dẫn tới hậu quả xấu, và mô tả một xu hướng đang dịch chuyển mạnh từng ngày."
    },
    {
      "id": "bridge-n2-40-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Khi bão đổ bộ, khu vực ven biển có nguy cơ xảy ra triều cường từ đêm nay tới sáng mai.):",
      "options": [
        "今夜から明朝にかけて高潮が",
        "あります。",
        "台風の上陸に",
        "伴い、沿岸部では",
        "発生するおそれが"
      ],
      "answer": "台風の上陸に伴い、沿岸部では今夜から明朝にかけて高潮が発生するおそれがあります。",
      "explanation": "Câu hoàn chỉnh:「台風の上陸に伴い、沿岸部では今夜から明朝にかけて高潮が発生するおそれがあります。」(たいふうのじょうりくにともない、えんがんぶではこんやからみょうちょうにかけてたかしおがはっせいするおそれがあります。)."
    },
    {
      "id": "bridge-n2-40-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「おそれがある・かねない・一方だ・つつある」chủ yếu dùng để làm gì?",
      "options": [
        "Biến hành động thành đối tượng để đánh giá, kể sở thích hay sự đãng trí (〜のは・〜のが・〜のを)",
        "Xin phép thực hiện hoặc nhắc nhở quy định cấm đoán (〜てもいい・〜てはいけない)",
        "Cảnh báo nguy cơ, rủi ro xấu có khả năng xảy ra nếu không ngăn chặn (〜おそれがある・〜かねない)",
        "Phủ nhận thẳng thừng một điều vô lý chắc chắn không thể xảy ra (〜わけがない)"
      ],
      "answer": "Cảnh báo nguy cơ, rủi ro xấu có khả năng xảy ra nếu không ngăn chặn (〜おそれがある・〜かねない)",
      "explanation": "Giúp bạn đưa ra lời cảnh báo rủi ro khách quan trong thông báo hay tin tức, nhắc khéo nguy cơ hành động thiếu cẩn trọng có thể dẫn tới hậu quả xấu, và mô tả một xu hướng đang dịch chuyển mạnh từng ngày."
    },
    {
      "id": "bridge-n2-40-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Cứ trong tình trạng thiếu ngủ mà lái xe trên cao tốc thế này thì rất dễ gây ra tai nạn tông đuôi nghiêm trọng đấy.): 寝不足のまま高速道路を運転し続ければ、重大な追突事故を起こし[___]。",
      "answer": "かねません",
      "acceptedAnswers": [
        "かねません"
      ],
      "explanation": "Cụm cần điền là「かねません」. かねない mang nghĩa có thể xảy ra điều xấu, không phải không thể làm."
    },
    {
      "id": "bridge-n2-40-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Ngay cả ở đô thị, ý thức bảo vệ môi trường cũng đang lên cao, phong trào giảm nhựa dùng một lần dần lan rộng.):",
      "options": [
        "使い捨てプラスチックを",
        "りつつあります。",
        "環境意識が高まり、",
        "都市部でも",
        "減らす動きが広が"
      ],
      "answer": "都市部でも環境意識が高まり、使い捨てプラスチックを減らす動きが広がりつつあります。",
      "explanation": "Câu hoàn chỉnh:「都市部でも環境意識が高まり、使い捨てプラスチックを減らす動きが広がりつつあります。」(としぶでもかんきょういしきがたかまり、つかいすてぷらすちっくをへらすうごきがひろがりつつあります。)."
    }
  ],
  "bridge-n2-41": [
    {
      "id": "bridge-n2-41-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Theo quy định trong điều khoản, chúng tôi rất tiếc không thể tiếp nhận đổi trả sản phẩm đã mua quá một tháng.): 規約上の規定により、購入から一か月を過ぎた商品の返品はお受けいたし(___ )。",
      "options": [
        "わりに",
        "を除いて",
        "さえ",
        "かねます"
      ],
      "answer": "かねます",
      "explanation": "Dùng khi muốn từ chối một đề nghị của khách hàng thật khéo léo lịch sự (\"chúng tôi e là khó đáp ứng được\"), thú nhận mình bị hoàn cảnh ép vào thế chẳng còn cách nào khác, hay bộc lộ cảm xúc dâng lên không kìm nổi."
    },
    {
      "id": "bridge-n2-41-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Do giá nguyên vật liệu tăng phi mã liên tục nên từ tháng sau chúng tôi buộc phải điều chỉnh giá bán.\"?",
      "options": [
        "原材料費の高騰が続いているため、来月からは商品の価格を改定せざるを得ません。",
        "来月からは商品の価格を改定せざるを続いているため、原材料費の高騰が得ません。",
        "得ません。続いているため、来月からは商品の価格を改定せざるを原材料費の高騰が",
        "続いているため、改定せざるを原材料費の高騰が来月からは商品の価格を得ません。"
      ],
      "answer": "原材料費の高騰が続いているため、来月からは商品の価格を改定せざるを得ません。",
      "explanation": "Trật tự tự nhiên là「原材料費の高騰が続いているため、来月からは商品の価格を改定せざるを得ません。」(げんざいりょうひのこうとうがつづいているため、らいげつからはしょうひんのかかくをかいていせざるをえません。)."
    },
    {
      "id": "bridge-n2-41-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Nhìn cảnh các tình nguyện viên ở vùng thiên tai dốc sức làm việc, lòng tôi cứ thôi thúc phải xắn tay góp chút gì đó.): 被災地のボランティアたちが懸命に働く姿を見て、私も何かせ[___]なりました。",
      "answer": "ずにはいられなく",
      "acceptedAnswers": [
        "ずにはいられなく"
      ],
      "explanation": "Đáp án là「ずにはいられなく」— Dùng khi muốn từ chối một đề nghị của khách hàng thật khéo léo lịch sự (\"chúng tôi e là khó đáp ứng được\"), thú nhận mình bị hoàn cảnh ép vào thế chẳng còn cách nào khác, hay bộc lộ cảm xúc dâng lên không kìm nổi."
    },
    {
      "id": "bridge-n2-41-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Theo quy định trong điều khoản, chúng tôi rất tiếc không thể tiếp nhận đổi trả sản phẩm đã mua quá một tháng.):",
      "options": [
        "お受けいたしかねます。",
        "過ぎた商品の返品は",
        "購入から一か月を",
        "規約上の",
        "規定により、"
      ],
      "answer": "規約上の規定により、購入から一か月を過ぎた商品の返品はお受けいたしかねます。",
      "explanation": "Câu hoàn chỉnh:「規約上の規定により、購入から一か月を過ぎた商品の返品はお受けいたしかねます。」(きやくじょうのきていにより、こうにゅうからいっかげつをすぎたしょうひんのへんぴんはおうけいたしかねます。)."
    },
    {
      "id": "bridge-n2-41-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「かねる・ざるを得ない・ないではいられない」chủ yếu dùng để làm gì?",
      "options": [
        "Kể chuỗi hành động nối tiếp hoặc nhấn mạnh thứ tự trước–sau (〜て・〜てから)",
        "Chặn trước để người nghe không kỳ vọng quá cao so với thực tế (〜といっても)",
        "Bộc lộ cảm xúc, trạng thái nảy sinh tự nhiên từ một sự việc vừa nghe hoặc vừa gặp (〜て・〜で)",
        "Từ chối khéo léo, nhã nhặn vì vượt quá thẩm quyền hoặc không thể đáp ứng (〜かねる)"
      ],
      "answer": "Từ chối khéo léo, nhã nhặn vì vượt quá thẩm quyền hoặc không thể đáp ứng (〜かねる)",
      "explanation": "Dùng khi muốn từ chối một đề nghị của khách hàng thật khéo léo lịch sự (\"chúng tôi e là khó đáp ứng được\"), thú nhận mình bị hoàn cảnh ép vào thế chẳng còn cách nào khác, hay bộc lộ cảm xúc dâng lên không kìm nổi."
    },
    {
      "id": "bridge-n2-41-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Do giá nguyên vật liệu tăng phi mã liên tục nên từ tháng sau chúng tôi buộc phải điều chỉnh giá bán.): 原材料費の高騰が続いているため、来月からは商品の価格を改定せ[___]。",
      "answer": "ざるを得ません",
      "acceptedAnswers": [
        "ざるを得ません"
      ],
      "explanation": "Cụm cần điền là「ざるを得ません」. する→せざるを得ない. かねる khác かねない cả về nghĩa lẫn thái độ."
    },
    {
      "id": "bridge-n2-41-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Nhìn cảnh các tình nguyện viên ở vùng thiên tai dốc sức làm việc, lòng tôi cứ thôi thúc phải xắn tay góp chút gì đó.):",
      "options": [
        "いられなくなりました。",
        "ボランティアたちが",
        "懸命に働く姿を",
        "見て、私も何かせずには",
        "被災地の"
      ],
      "answer": "被災地のボランティアたちが懸命に働く姿を見て、私も何かせずにはいられなくなりました。",
      "explanation": "Câu hoàn chỉnh:「被災地のボランティアたちが懸命に働く姿を見て、私も何かせずにはいられなくなりました。」(ひさいちのぼらんてぃあたちがけんめいにはたらくすがたをみて、わたしもなにかせずにはいられなくなりました。)."
    }
  ],
  "bridge-n2-42": [
    {
      "id": "bridge-n2-42-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chạy ngoài đường giữa trưa nắng gắt suốt hai tiếng đồng hồ nên giờ tôi thèm uống một ly trà lúa mạch lạnh đến phát cuồng.): 真夏の炎天下で二時間も外回りをしたので、冷たい麦茶が飲みたく(___ )。",
      "options": [
        "てたまりません",
        "を通じて",
        "に基づいて",
        "はもとより"
      ],
      "answer": "てたまりません",
      "explanation": "Dùng khi cảm xúc hay cảm giác cơ thể dâng lên tột độ không sao nén lại được — từ chuyện khát khô cổ họng giữa trưa hè cho tới nỗi nhớ nhà, niềm háo hức mong chờ kết quả."
    },
    {
      "id": "bridge-n2-42-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Đọc lá thư đứa cháu lâu ngày gửi về, lòng lại chỉ mong gặp nó ngay lập tức không chịu nổi.\"?",
      "options": [
        "久しぶりに早く会いたくてしょうがなくなります。の手紙を読むと、一日も届いた孫から",
        "の手紙を読むと、一日も早く会いたくてしょうがなくなります。久しぶりに届いた孫から",
        "の手紙を読むと、一日も久しぶりに早く会いたくてしょうがなくなります。届いた孫から",
        "久しぶりに届いた孫からの手紙を読むと、一日も早く会いたくてしょうがなくなります。"
      ],
      "answer": "久しぶりに届いた孫からの手紙を読むと、一日も早く会いたくてしょうがなくなります。",
      "explanation": "Trật tự tự nhiên là「久しぶりに届いた孫からの手紙を読むと、一日も早く会いたくてしょうがなくなります。」(ひさしぶりにとどいたまごからのてがみをよむと、いちにちもはやくあいたくてしょうがなくなります。)."
    },
    {
      "id": "bridge-n2-42-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Chuyện ăn uống của thằng con trai lên Tokyo sống một mình khiến tôi cứ thấp thỏm lo lắng không nguôi.): 一人で上京した息子の食生活が、毎日ちゃんと食べているのか心配[___]。",
      "answer": "でなりません",
      "acceptedAnswers": [
        "でなりません"
      ],
      "explanation": "Đáp án là「でなりません」— Dùng khi cảm xúc hay cảm giác cơ thể dâng lên tột độ không sao nén lại được — từ chuyện khát khô cổ họng giữa trưa hè cho tới nỗi nhớ nhà, niềm háo hức mong chờ kết quả."
    },
    {
      "id": "bridge-n2-42-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chạy ngoài đường giữa trưa nắng gắt suốt hai tiếng đồng hồ nên giờ tôi thèm uống một ly trà lúa mạch lạnh đến phát cuồng.):",
      "options": [
        "真夏の",
        "外回りをしたので、",
        "炎天下で二時間も",
        "冷たい麦茶が",
        "飲みたくてたまりません。"
      ],
      "answer": "真夏の炎天下で二時間も外回りをしたので、冷たい麦茶が飲みたくてたまりません。",
      "explanation": "Câu hoàn chỉnh:「真夏の炎天下で二時間も外回りをしたので、冷たい麦茶が飲みたくてたまりません。」(まなつのえんてんかでにじかんもそとまわりをしたので、つめたいむぎちゃがのみたくてたまりません。)."
    },
    {
      "id": "bridge-n2-42-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「てたまらない・てならない・てしょうがない」chủ yếu dùng để làm gì?",
      "options": [
        "Diễn tả cảm giác thể chất hay tâm trạng dâng trào đến mức không chịu nổi (〜てたまらない・〜てしょうがない)",
        "Lồng câu hỏi thắc mắc hay phân vân có–không vào giữa câu trần thuật (〜か・〜かどうか)",
        "Đặt giả thiết bàn tính trước hoặc khẳng định lập trường không đổi dù gặp trở ngại (〜としたら・たとえ〜ても)",
        "Khuyên can đừng làm việc gì (〜ないでください)"
      ],
      "answer": "Diễn tả cảm giác thể chất hay tâm trạng dâng trào đến mức không chịu nổi (〜てたまらない・〜てしょうがない)",
      "explanation": "Dùng khi cảm xúc hay cảm giác cơ thể dâng lên tột độ không sao nén lại được — từ chuyện khát khô cổ họng giữa trưa hè cho tới nỗi nhớ nhà, niềm háo hức mong chờ kết quả."
    },
    {
      "id": "bridge-n2-42-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Đọc lá thư đứa cháu lâu ngày gửi về, lòng lại chỉ mong gặp nó ngay lập tức không chịu nổi.): 久しぶりに届いた孫からの手紙を読むと、一日も早く会いたく[___]なります。",
      "answer": "てしょうがなく",
      "acceptedAnswers": [
        "てしょうがなく"
      ],
      "explanation": "Cụm cần điền là「てしょうがなく」. Không dùng tùy ý để nhấn mạnh một sự thật khách quan không phải cảm giác của chủ thể."
    },
    {
      "id": "bridge-n2-42-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Chuyện ăn uống của thằng con trai lên Tokyo sống một mình khiến tôi cứ thấp thỏm lo lắng không nguôi.):",
      "options": [
        "一人で上京した息子の",
        "食べているのか心配でなりません。",
        "毎日ちゃんと",
        "食生活が、"
      ],
      "answer": "一人で上京した息子の食生活が、毎日ちゃんと食べているのか心配でなりません。",
      "explanation": "Câu hoàn chỉnh:「一人で上京した息子の食生活が、毎日ちゃんと食べているのか心配でなりません。」(ひとりでじょうきょうしたむすこのしょくせいかつが、まいにちちゃんとたべているのかしんぱいでなりません。)."
    }
  ],
  "bridge-n2-43": [
    {
      "id": "bridge-n2-43-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Thấy dựng xe đạp ngay trước cửa rồi nên chắc chắn là anh trai đã về tới nhà.): 玄関の前に自転車が置いてあるから、兄はもう帰宅している(___ )。",
      "options": [
        "に従って",
        "おそれがあります",
        "に違いありません",
        "に先立って"
      ],
      "answer": "に違いありません",
      "explanation": "Giúp bạn khẳng định chắc nịch một suy đoán khi có bằng chứng rõ ràng, nêu một quy luật hiển nhiên ai cũng công nhận, khuyên nhủ nhẹ nhàng về đạo lý ứng xử, hoặc bùi ngùi hoài niệm chuyện xưa."
    },
    {
      "id": "bridge-n2-43-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Lần đầu đứng sân khấu mà áp lực không được phép sai sót thì ai mà chẳng hồi hộp là lẽ đương nhiên.\"?",
      "options": [
        "初めての舞台でミスが許されないとなれば、誰でも緊張して当たり前なものです。",
        "なれば、誰でものです。初めての舞台でミスが許されないと緊張して当たり前なも",
        "なれば、誰でものです。許されないと初めての舞台でミスが緊張して当たり前なも",
        "許されないと初めての舞台でミスがのです。なれば、誰でも緊張して当たり前なも"
      ],
      "answer": "初めての舞台でミスが許されないとなれば、誰でも緊張して当たり前なものです。",
      "explanation": "Trật tự tự nhiên là「初めての舞台でミスが許されないとなれば、誰でも緊張して当たり前なものです。」(はじめてのぶたいでみすがゆるされないとなれば、だれでもきんちょうしてあたりまえなものです。)."
    },
    {
      "id": "bridge-n2-43-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Thời sinh viên hễ lỡ chuyến tàu cuối là tôi với đám bạn lại ngồi quán ăn gia đình tán gẫu tới tận sáng.): 学生時代は終電を逃すたびに、友達と夜明けまでファミレスで語り合った[___]。",
      "answer": "ものです",
      "acceptedAnswers": [
        "ものです"
      ],
      "explanation": "Đáp án là「ものです」— Giúp bạn khẳng định chắc nịch một suy đoán khi có bằng chứng rõ ràng, nêu một quy luật hiển nhiên ai cũng công nhận, khuyên nhủ nhẹ nhàng về đạo lý ứng xử, hoặc bùi ngùi hoài niệm chuyện xưa."
    },
    {
      "id": "bridge-n2-43-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Thấy dựng xe đạp ngay trước cửa rồi nên chắc chắn là anh trai đã về tới nhà.):",
      "options": [
        "置いてあるから、",
        "う帰宅しているに",
        "玄関の前に自転車が",
        "違いありません。",
        "兄はも"
      ],
      "answer": "玄関の前に自転車が置いてあるから、兄はもう帰宅しているに違いありません。",
      "explanation": "Câu hoàn chỉnh:「玄関の前に自転車が置いてあるから、兄はもう帰宅しているに違いありません。」(げんかんのまえにじてんしゃがおいてあるから、あにはもうきたくしているにちがいありません。)."
    },
    {
      "id": "bridge-n2-43-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「に違いない・に決まっている・ものだ」chủ yếu dùng để làm gì?",
      "options": [
        "Nói về kỹ năng có thể làm và sở thích cá nhân (〜ことができる・趣味は〜ことです)",
        "Ví von cường độ mạnh mẽ của cảm xúc hay trạng thái (〜ほど・〜くらい)",
        "Khẳng định suy luận chắc chắn gần như tuyệt đối (〜に違いない・〜に決まっている)",
        "Thể hiện sự trân trọng, biết ơn khi nhận được sự chỉ bảo hay giúp đỡ từ bề trên (〜ていただく・〜てくださる)"
      ],
      "answer": "Khẳng định suy luận chắc chắn gần như tuyệt đối (〜に違いない・〜に決まっている)",
      "explanation": "Giúp bạn khẳng định chắc nịch một suy đoán khi có bằng chứng rõ ràng, nêu một quy luật hiển nhiên ai cũng công nhận, khuyên nhủ nhẹ nhàng về đạo lý ứng xử, hoặc bùi ngùi hoài niệm chuyện xưa."
    },
    {
      "id": "bridge-n2-43-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Lần đầu đứng sân khấu mà áp lực không được phép sai sót thì ai mà chẳng hồi hộp là lẽ đương nhiên.): 初めての舞台でミスが許されないとなれば、誰でも緊張して当たり前な[___]。",
      "answer": "ものです",
      "acceptedAnswers": [
        "ものです"
      ],
      "explanation": "Cụm cần điền là「ものです」. Đây là mức tin tưởng của người nói, không biến điều chưa kiểm chứng thành sự thật khách quan."
    },
    {
      "id": "bridge-n2-43-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Thời sinh viên hễ lỡ chuyến tàu cuối là tôi với đám bạn lại ngồi quán ăn gia đình tán gẫu tới tận sáng.):",
      "options": [
        "学生時代は終電を",
        "友達と夜明けまで",
        "ファミレスで語り合ったも",
        "のです。",
        "逃すたびに、"
      ],
      "answer": "学生時代は終電を逃すたびに、友達と夜明けまでファミレスで語り合ったものです。",
      "explanation": "Câu hoàn chỉnh:「学生時代は終電を逃すたびに、友達と夜明けまでファミレスで語り合ったものです。」(がくせいじだいはしゅうでんをのがすたびに、ともだちとよあけまでふぁみれすでかたりあったものです。)."
    }
  ],
  "bridge-n2-44": [
    {
      "id": "bridge-n2-44-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Đang kỳ chốt sổ tăng ca triền miên, bây giờ đến ăn trưa tử tế còn chẳng có hơi sức đâu mà thong thả.): 決算期で連日残業続きなので、今はゆっくり昼ご飯を食べる(___ )。",
      "options": [
        "どころではありません",
        "ものですか",
        "ざるを得ません",
        "ながらも"
      ],
      "answer": "どころではありません",
      "explanation": "Dùng khi xua tay gạt phắt một gợi ý không hợp cảnh (\"bận tối mắt thế này thì nghỉ ngơi cái nỗi gì\"), nhấn mạnh thực tế còn tệ hơn hay vượt xa mức kia nhiều lần, hoặc giảm nhẹ mức độ xuống \"chẳng qua chỉ là...\"."
    },
    {
      "id": "bridge-n2-44-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Uống thuốc mới vào chẳng những không hạ sốt mà người lại càng mệt mỏi rã rời hơn.\"?",
      "options": [
        "下がるどころか、かえってだるさが増してしまいました。飲んで熱が新しい薬を",
        "新しい薬を飲んで熱が下がるどころか、かえってだるさが増してしまいました。",
        "増してしまいました。下がるどころか、飲んで熱がかえってだるさが新しい薬を",
        "飲んで熱が増してしまいました。かえってだるさが下がるどころか、新しい薬を"
      ],
      "answer": "新しい薬を飲んで熱が下がるどころか、かえってだるさが増してしまいました。",
      "explanation": "Trật tự tự nhiên là「新しい薬を飲んで熱が下がるどころか、かえってだるさが増してしまいました。」(あたらしいくすりをのんでねつがさがるどころか、かえってだるさがましてしまいました。)."
    },
    {
      "id": "bridge-n2-44-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Kết quả khảo sát lần này chẳng qua chỉ là tài liệu tham khảo phụ trợ cho giả thuyết chứ chưa thể kết luận chắc chắn được.): 今回のアンケート結果はあくまで仮説を裏付ける参考資料[___]、断定はできません。",
      "answer": "にすぎず",
      "acceptedAnswers": [
        "にすぎず"
      ],
      "explanation": "Đáp án là「にすぎず」— Dùng khi xua tay gạt phắt một gợi ý không hợp cảnh (\"bận tối mắt thế này thì nghỉ ngơi cái nỗi gì\"), nhấn mạnh thực tế còn tệ hơn hay vượt xa mức kia nhiều lần, hoặc giảm nhẹ mức độ xuống \"chẳng qua chỉ là...\"."
    },
    {
      "id": "bridge-n2-44-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Đang kỳ chốt sổ tăng ca triền miên, bây giờ đến ăn trưa tử tế còn chẳng có hơi sức đâu mà thong thả.):",
      "options": [
        "ありません。",
        "食べるどころでは",
        "ゆっくり昼ご飯を",
        "今は",
        "決算期で連日残業続きなので、"
      ],
      "answer": "決算期で連日残業続きなので、今はゆっくり昼ご飯を食べるどころではありません。",
      "explanation": "Câu hoàn chỉnh:「決算期で連日残業続きなので、今はゆっくり昼ご飯を食べるどころではありません。」(けっさんきでれんじつざんぎょうつづきなので、いまはゆっくりひるごはんをたべるどころではありません。)."
    },
    {
      "id": "bridge-n2-44-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「どころではない・どころか・にすぎない」chủ yếu dùng để làm gì?",
      "options": [
        "Mở rộng thêm ưu điểm hoặc chỉ trích thói quen làm mãi một thứ (〜だけでなく・〜ばかり)",
        "Kể kinh nghiệm từng trải và liệt kê vài hoạt động tiêu biểu (〜たことがある・〜たり〜たりする)",
        "Nêu mục tiêu rõ ràng thúc đẩy hành động hoặc mục đích vì lợi ích của ai (〜ために)",
        "Gạt đi vì hoàn cảnh không cho phép hoặc nhấn mạnh sự chênh lệch trái hẳn mức tưởng tượng (〜どころではない・〜どころか)"
      ],
      "answer": "Gạt đi vì hoàn cảnh không cho phép hoặc nhấn mạnh sự chênh lệch trái hẳn mức tưởng tượng (〜どころではない・〜どころか)",
      "explanation": "Dùng khi xua tay gạt phắt một gợi ý không hợp cảnh (\"bận tối mắt thế này thì nghỉ ngơi cái nỗi gì\"), nhấn mạnh thực tế còn tệ hơn hay vượt xa mức kia nhiều lần, hoặc giảm nhẹ mức độ xuống \"chẳng qua chỉ là...\"."
    },
    {
      "id": "bridge-n2-44-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Uống thuốc mới vào chẳng những không hạ sốt mà người lại càng mệt mỏi rã rời hơn.): 新しい薬を飲んで熱が下がる[___]、かえってだるさが増してしまいました。",
      "answer": "どころか",
      "acceptedAnswers": [
        "どころか"
      ],
      "explanation": "Cụm cần điền là「どころか」. どころか có thể đi theo chiều tốt hoặc xấu; phải xác định điều bị bác bỏ."
    },
    {
      "id": "bridge-n2-44-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Kết quả khảo sát lần này chẳng qua chỉ là tài liệu tham khảo phụ trợ cho giả thuyết chứ chưa thể kết luận chắc chắn được.):",
      "options": [
        "アンケート結果は",
        "裏付ける参考資料にすぎず、",
        "断定はできません。",
        "今回の",
        "あくまで仮説を"
      ],
      "answer": "今回のアンケート結果はあくまで仮説を裏付ける参考資料にすぎず、断定はできません。",
      "explanation": "Câu hoàn chỉnh:「今回のアンケート結果はあくまで仮説を裏付ける参考資料にすぎず、断定はできません。」(こんかいのあんけーとけっかはあくまでかせつをうらづけるさんこうしりょうにすぎず、だんていはできません。)."
    }
  ],
  "bridge-n2-45": [
    {
      "id": "bridge-n2-45-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Tạm gác chuyện hợp gu thẩm mỹ hay không sang một bên, đôi giày này đi cực êm và nhẹ luôn đấy.): デザインの好み(___ )として、この靴の履き心地と軽さは抜群ですよ。",
      "options": [
        "でなりません",
        "ただし",
        "は別として",
        "はともかく"
      ],
      "answer": "はともかく",
      "explanation": "Giúp bạn tách bạch trọng tâm câu chuyện khi bàn bạc: tạm gác một tiêu chí phụ sang một bên để chốt việc chính trước, tách riêng một ngoại lệ, hay yêu cầu bỏ thẳng một thành phần khỏi bữa ăn hoặc cuộc nói chuyện."
    },
    {
      "id": "bridge-n2-45-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Khoan hãy nói đến chuyện thắng thua, tôi muốn dành tràng pháo tay cho các vận động viên đã chạy hết mình tới vạch đích.\"?",
      "options": [
        "勝敗の結果は別と拍手を送りたいです。して、最後まで走り切った選手たちに諦めずに",
        "して、最後まで拍手を送りたいです。走り切った選手たちに勝敗の結果は別と諦めずに",
        "勝敗の結果は別として、最後まで諦めずに走り切った選手たちに拍手を送りたいです。",
        "して、最後まで勝敗の結果は別と走り切った選手たちに拍手を送りたいです。諦めずに"
      ],
      "answer": "勝敗の結果は別として、最後まで諦めずに走り切った選手たちに拍手を送りたいです。",
      "explanation": "Trật tự tự nhiên là「勝敗の結果は別として、最後まで諦めずに走り切った選手たちに拍手を送りたいです。」(しょうはいのけっかはべつとして、さいごまであきらめずにはしりきったせんしゅたちにはくしゅをおくりたいです。)."
    },
    {
      "id": "bridge-n2-45-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Tôi bị dị ứng nên phiền anh làm món salad này bỏ tôm với các loại hạt ra giúp nhé.): アレルギーがあるので、すみませんがこのサラダはエビとナッツ[___]作ってください。",
      "answer": "抜きで",
      "acceptedAnswers": [
        "抜きで"
      ],
      "explanation": "Đáp án là「抜きで」— Giúp bạn tách bạch trọng tâm câu chuyện khi bàn bạc: tạm gác một tiêu chí phụ sang một bên để chốt việc chính trước, tách riêng một ngoại lệ, hay yêu cầu bỏ thẳng một thành phần khỏi bữa ăn hoặc cuộc nói chuyện."
    },
    {
      "id": "bridge-n2-45-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Tạm gác chuyện hợp gu thẩm mỹ hay không sang một bên, đôi giày này đi cực êm và nhẹ luôn đấy.):",
      "options": [
        "この靴の",
        "抜群ですよ。",
        "かくとして、",
        "デザインの好みはとも",
        "履き心地と軽さは"
      ],
      "answer": "デザインの好みはともかくとして、この靴の履き心地と軽さは抜群ですよ。",
      "explanation": "Câu hoàn chỉnh:「デザインの好みはともかくとして、この靴の履き心地と軽さは抜群ですよ。」(でざいんのこのみはともかくとして、このくつのはきごこちとかるさはばつぐんですよ。)."
    },
    {
      "id": "bridge-n2-45-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「はともかく・は別として・抜きで」chủ yếu dùng để làm gì?",
      "options": [
        "Đoán nhanh qua dáng vẻ, biểu hiện nhìn thấy trước mắt (〜そうだ)",
        "Khoanh vùng chủ đề bàn luận hay nghiên cứu (〜について・〜に関して)",
        "Trò chuyện gần gũi, suồng sã với bạn bè và người thân trong gia đình",
        "Tạm gác một yếu tố sang bên để tập trung bàn trọng tâm chính hoặc tách ngoại lệ (〜はともかく・〜は別として)"
      ],
      "answer": "Tạm gác một yếu tố sang bên để tập trung bàn trọng tâm chính hoặc tách ngoại lệ (〜はともかく・〜は別として)",
      "explanation": "Giúp bạn tách bạch trọng tâm câu chuyện khi bàn bạc: tạm gác một tiêu chí phụ sang một bên để chốt việc chính trước, tách riêng một ngoại lệ, hay yêu cầu bỏ thẳng một thành phần khỏi bữa ăn hoặc cuộc nói chuyện."
    },
    {
      "id": "bridge-n2-45-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Khoan hãy nói đến chuyện thắng thua, tôi muốn dành tràng pháo tay cho các vận động viên đã chạy hết mình tới vạch đích.): 勝敗の結果[___]、最後まで諦めずに走り切った選手たちに拍手を送りたいです。",
      "answer": "は別として",
      "acceptedAnswers": [
        "は別として"
      ],
      "explanation": "Cụm cần điền là「は別として」. Tạm gác không có nghĩa phủ định giá trị của yếu tố đó; cần giữ đúng trọng tâm so sánh."
    },
    {
      "id": "bridge-n2-45-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Tôi bị dị ứng nên phiền anh làm món salad này bỏ tôm với các loại hạt ra giúp nhé.):",
      "options": [
        "このサラダは",
        "あるので、すみませんが",
        "アレルギーが",
        "ナッツ抜きで作ってください。",
        "エビと"
      ],
      "answer": "アレルギーがあるので、すみませんがこのサラダはエビとナッツ抜きで作ってください。",
      "explanation": "Câu hoàn chỉnh:「アレルギーがあるので、すみませんがこのサラダはエビとナッツ抜きで作ってください。」(あれるぎーがあるので、すみませんがこのさらだはえびとなっつぬきでつくってください。)."
    }
  ],
  "bridge-n2-46": [
    {
      "id": "bridge-n2-46-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Trước thềm năm học mới, hết chạy đi mua sách giáo khoa lại lo nộp giấy tờ khiến ngày nào cũng tất bật tối mặt.): 新学期が始まる前は、教科書の買い出し(___ )書類提出やらで毎日バタバタします。",
      "options": [
        "にしたがって",
        "反面",
        "やら",
        "も大きいです"
      ],
      "answer": "やら",
      "explanation": "Dùng để than phiền mình đang quay cuồng giữa cả mớ việc lộn xộn chẳng kể xiết, khẳng định một nguyên tắc áp dụng cho cả hai phía lựa chọn, hoặc khen chê song song hai mặt đi liền với nhau."
    },
    {
      "id": "bridge-n2-46-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Dù ủng hộ hay phản đối thì trước hết cả nhóm mình cùng đọc kỹ từng chi tiết trong bản kế hoạch đã nhé.\"?",
      "options": [
        "しろ、まずは全員で企画書の細部に目を賛成するにしろ反対するに通しておきましょう。",
        "賛成するにしろ反対するに細部に目を全員で企画書のしろ、まずは通しておきましょう。",
        "賛成するにしろ反対するに全員で企画書のしろ、まずは細部に目を通しておきましょう。",
        "賛成するにしろ反対するにしろ、まずは全員で企画書の細部に目を通しておきましょう。"
      ],
      "answer": "賛成するにしろ反対するにしろ、まずは全員で企画書の細部に目を通しておきましょう。",
      "explanation": "Trật tự tự nhiên là「賛成するにしろ反対するにしろ、まずは全員で企画書の細部に目を通しておきましょう。」(さんせいするにしろはんたいするにしろ、まずはぜんいんできかくしょのさいぶにめをとおしておきましょう。)."
    },
    {
      "id": "bridge-n2-46-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Công việc này trách nhiệm vừa nặng mà áp lực cũng lớn, nhưng đổi lại cảm giác thành tựu nhận được thật sự xứng đáng.): この仕事は責任も重ければプレッシャー[___]が、得られる達成感も格別です。",
      "answer": "も大きいです",
      "acceptedAnswers": [
        "も大きいです"
      ],
      "explanation": "Đáp án là「も大きいです」— Dùng để than phiền mình đang quay cuồng giữa cả mớ việc lộn xộn chẳng kể xiết, khẳng định một nguyên tắc áp dụng cho cả hai phía lựa chọn, hoặc khen chê song song hai mặt đi liền với nhau."
    },
    {
      "id": "bridge-n2-46-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Trước thềm năm học mới, hết chạy đi mua sách giáo khoa lại lo nộp giấy tờ khiến ngày nào cũng tất bật tối mặt.):",
      "options": [
        "始まる前は、",
        "新学期が",
        "買い出しやら書類提出やらで毎日バタバタします。",
        "教科書の"
      ],
      "answer": "新学期が始まる前は、教科書の買い出しやら書類提出やらで毎日バタバタします。",
      "explanation": "Câu hoàn chỉnh:「新学期が始まる前は、教科書の買い出しやら書類提出やらで毎日バタバタします。」(しんがっきがはじまるまえは、きょうかしょのかいだしやらしょるいていしゅつやらでまいにちばたばたします。)."
    },
    {
      "id": "bridge-n2-46-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「やら〜やら・にしろ〜にしろ・も〜ば〜も」chủ yếu dùng để làm gì?",
      "options": [
        "Chê việc gì quá mức cho phép hoặc đánh giá độ dễ/khó thao tác (〜すぎる・〜やすい／にくい)",
        "Nêu sự biến thiên tùy điều kiện hoặc dẫn nguồn thông tin tin cậy (〜によって・〜によると)",
        "Liệt kê dồn dập những việc ngổn ngang hoặc gộp hai khía cạnh song hành (〜やら〜やら・〜も〜ば〜も)",
        "Bày tỏ nhận định chủ quan một cách khéo léo hoặc thuật lại lời người khác (〜と思う・〜と言う)"
      ],
      "answer": "Liệt kê dồn dập những việc ngổn ngang hoặc gộp hai khía cạnh song hành (〜やら〜やら・〜も〜ば〜も)",
      "explanation": "Dùng để than phiền mình đang quay cuồng giữa cả mớ việc lộn xộn chẳng kể xiết, khẳng định một nguyên tắc áp dụng cho cả hai phía lựa chọn, hoặc khen chê song song hai mặt đi liền với nhau."
    },
    {
      "id": "bridge-n2-46-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Dù ủng hộ hay phản đối thì trước hết cả nhóm mình cùng đọc kỹ từng chi tiết trong bản kế hoạch đã nhé.): 賛成する[___]反対するにしろ、まずは全員で企画書の細部に目を通しておきましょう。",
      "answer": "にしろ",
      "acceptedAnswers": [
        "にしろ"
      ],
      "explanation": "Cụm cần điền là「にしろ」. やら không phải danh sách đầy đủ; dạng も…ば…も cần vị ngữ thích hợp ở cả hai vế."
    },
    {
      "id": "bridge-n2-46-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Công việc này trách nhiệm vừa nặng mà áp lực cũng lớn, nhưng đổi lại cảm giác thành tựu nhận được thật sự xứng đáng.):",
      "options": [
        "得られる達成感も",
        "この仕事は責任も",
        "重ければプレッシャーも",
        "大きいですが、",
        "格別です。"
      ],
      "answer": "この仕事は責任も重ければプレッシャーも大きいですが、得られる達成感も格別です。",
      "explanation": "Câu hoàn chỉnh:「この仕事は責任も重ければプレッシャーも大きいですが、得られる達成感も格別です。」(このしごとはせきにんもおもければぷれっしゃーもおおきいですが、えられるたっせいかんもかくべつです。)."
    }
  ],
  "bridge-n2-47": [
    {
      "id": "bridge-n2-47-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Chúng tôi sẽ bảo trì máy chủ. Do đó từ hai giờ đến bốn giờ sáng hệ thống sẽ không thể kết nối.): サーバーの保守作業を行います。(___ )、午前二時から四時までは接続できません。",
      "options": [
        "ものだから",
        "したがって",
        "にすぎない",
        "からには"
      ],
      "answer": "したがって",
      "explanation": "Là bộ từ nối chuẩn mực giúp bài báo cáo, email công việc hay văn bản quy định mạch lạc và chặt chẽ: rút ra hệ quả logic, giải thích lại cho dễ hiểu, cài điều kiện ngoại lệ hoặc bổ sung lưu ý ở cuối."
    },
    {
      "id": "bridge-n2-47-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Chế độ này áp dụng cơ chế đánh giá thuần kết quả, tức là tính theo chất lượng đầu ra chứ không đếm số giờ ngồi làm việc.\"?",
      "options": [
        "完全成果主義、すなわち勤務時間ではなく成果の質で評価される仕組みです。この制度は",
        "質で評価される仕組みです。制度は完全成果主義、すなわち勤務時間ではなく成果のこの",
        "完全成果主義、すなわち勤務時間ではなく成果の質で評価される仕組みです。制度はこの",
        "この制度は完全成果主義、すなわち勤務時間ではなく成果の質で評価される仕組みです。"
      ],
      "answer": "この制度は完全成果主義、すなわち勤務時間ではなく成果の質で評価される仕組みです。",
      "explanation": "Trật tự tự nhiên là「この制度は完全成果主義、すなわち勤務時間ではなく成果の質で評価される仕組みです。」(このせいどはかんぜんせいかしゅぎ、すなわちきんむじかんではなくせいかのしつでひょうかされるしくみです。)."
    },
    {
      "id": "bridge-n2-47-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Bên trong bảo tàng được phép chụp ảnh. Tuy nhiên vui lòng không bật đèn flash và không mang chân máy vào.): 館内は撮影可能です。[___]、フラッシュの使用と三脚の持ち込みはご遠慮ください。",
      "answer": "ただし",
      "acceptedAnswers": [
        "ただし"
      ],
      "explanation": "Đáp án là「ただし」— Là bộ từ nối chuẩn mực giúp bài báo cáo, email công việc hay văn bản quy định mạch lạc và chặt chẽ: rút ra hệ quả logic, giải thích lại cho dễ hiểu, cài điều kiện ngoại lệ hoặc bổ sung lưu ý ở cuối."
    },
    {
      "id": "bridge-n2-47-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Chúng tôi sẽ bảo trì máy chủ. Do đó từ hai giờ đến bốn giờ sáng hệ thống sẽ không thể kết nối.):",
      "options": [
        "行います。したがって、",
        "サーバーの保守作業を",
        "四時までは",
        "午前二時から",
        "接続できません。"
      ],
      "answer": "サーバーの保守作業を行います。したがって、午前二時から四時までは接続できません。",
      "explanation": "Câu hoàn chỉnh:「サーバーの保守作業を行います。したがって、午前二時から四時までは接続できません。」(さーばーのほしゅさぎょうをおこないます。したがって、ごぜんにじからよじまではせつぞくできません。)."
    },
    {
      "id": "bridge-n2-47-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「したがって・すなわち・ただし・なお」chủ yếu dùng để làm gì?",
      "options": [
        "Gắn cả một cụm mô tả hành động/trạng thái vào trước danh từ để khoanh vùng chính xác đối tượng đang nhắc tới",
        "Dẫn dắt kết luận logic hoặc diễn giải lại khái niệm cho rõ nghĩa (したがって・すなわち)",
        "Đối chiếu với mốc so sánh hoặc thay thế, bù đắp qua lại giữa hai việc (〜に比べて・〜代わりに)",
        "Đặt trước kịch bản xử lý cho một tình huống giả định cụ thể (〜場合)"
      ],
      "answer": "Dẫn dắt kết luận logic hoặc diễn giải lại khái niệm cho rõ nghĩa (したがって・すなわち)",
      "explanation": "Là bộ từ nối chuẩn mực giúp bài báo cáo, email công việc hay văn bản quy định mạch lạc và chặt chẽ: rút ra hệ quả logic, giải thích lại cho dễ hiểu, cài điều kiện ngoại lệ hoặc bổ sung lưu ý ở cuối."
    },
    {
      "id": "bridge-n2-47-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Chế độ này áp dụng cơ chế đánh giá thuần kết quả, tức là tính theo chất lượng đầu ra chứ không đếm số giờ ngồi làm việc.): この制度は完全成果主義、[___]勤務時間ではなく成果の質で評価される仕組みです。",
      "answer": "すなわち",
      "acceptedAnswers": [
        "すなわち"
      ],
      "explanation": "Cụm cần điền là「すなわち」. Không dùng すなわち cho một ý chỉ liên quan xa; hai vế cần quan hệ giải thích tương đương."
    },
    {
      "id": "bridge-n2-47-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Bên trong bảo tàng được phép chụp ảnh. Tuy nhiên vui lòng không bật đèn flash và không mang chân máy vào.):",
      "options": [
        "ご遠慮ください。",
        "使用と三脚の持ち込みは",
        "フラッシュの",
        "です。ただし、",
        "館内は撮影可能"
      ],
      "answer": "館内は撮影可能です。ただし、フラッシュの使用と三脚の持ち込みはご遠慮ください。",
      "explanation": "Câu hoàn chỉnh:「館内は撮影可能です。ただし、フラッシュの使用と三脚の持ち込みはご遠慮ください。」(かんないはさつえいかのうです。ただし、ふらっしゅのしようとさんきゃくのもちこみはごえんりょください。)."
    }
  ],
  "bridge-n2-48": [
    {
      "id": "bridge-n2-48-q4",
      "type": "choice",
      "prompt": "Chọn phương án đúng nhất để điền vào chỗ trống (Cái quán đối xử lạnh nhạt như thế thì tôi tự nhủ lòng thà chết chứ không bao giờ bước chân quay lại lần hai.): あんなに冷たい対応をされた店には、もう二度と足を運ぶ(___ )と心に決めました。",
      "options": [
        "からすると",
        "ものなら",
        "にしては",
        "まい"
      ],
      "answer": "まい",
      "explanation": "Dùng khi tự thề với lòng mình quyết không lặp lại sai lầm cũ, khi đứng trước ngã ba đường cân nhắc nên làm hay thôi, hoặc khi phản ứng gay gắt khẳng định \"đời nào tôi chịu thua / đời nào quay lại chỗ đó nữa\"."
    },
    {
      "id": "bridge-n2-48-q5",
      "type": "choice",
      "prompt": "Câu nào dưới đây có trật tự đúng và tự nhiên để diễn đạt: \"Tôi đang phân vân không biết nên mang cái máy tính cũ đi sửa hay cắn răng mua hẳn máy mới cho rồi.\"?",
      "options": [
        "古いパソコンを買い替えようか買い替えまいか悩んでいます。出そうか、修理にいっそ新しい機種に",
        "出そうか、修理に古いパソコンを買い替えようか買い替えまいか悩んでいます。いっそ新しい機種に",
        "古いパソコンを修理に出そうか、いっそ新しい機種に買い替えようか買い替えまいか悩んでいます。",
        "買い替えようか買い替えまいか悩んでいます。古いパソコンを修理に出そうか、いっそ新しい機種に"
      ],
      "answer": "古いパソコンを修理に出そうか、いっそ新しい機種に買い替えようか買い替えまいか悩んでいます。",
      "explanation": "Trật tự tự nhiên là「古いパソコンを修理に出そうか、いっそ新しい機種に買い替えようか買い替えまいか悩んでいます。」(ふるいぱそこんをしゅうりにだそうか、いっそあたらしいきしゅにかいかえようかかいかえまいかなやんでいます。)."
    },
    {
      "id": "bridge-n2-48-q6",
      "type": "fill",
      "prompt": "Điền thành tố ngữ pháp thích hợp vào chỗ trống (Đời nào tôi lại làm cái trò phản bội lại kỳ vọng của những người bạn đã hết lòng ủng hộ mình tới tận lúc này!): ここまで応援してくれた仲間の期待を、簡単に裏切るような真似をする[___]。",
      "answer": "ものですか",
      "acceptedAnswers": [
        "ものですか"
      ],
      "explanation": "Đáp án là「ものですか」— Dùng khi tự thề với lòng mình quyết không lặp lại sai lầm cũ, khi đứng trước ngã ba đường cân nhắc nên làm hay thôi, hoặc khi phản ứng gay gắt khẳng định \"đời nào tôi chịu thua / đời nào quay lại chỗ đó nữa\"."
    },
    {
      "id": "bridge-n2-48-q7",
      "type": "order",
      "prompt": "Sắp xếp các cụm từ sau thành câu hoàn chỉnh (Cái quán đối xử lạnh nhạt như thế thì tôi tự nhủ lòng thà chết chứ không bao giờ bước chân quay lại lần hai.):",
      "options": [
        "あんなに冷たい対応を",
        "決めました。",
        "運ぶまいと心に",
        "された店には、",
        "もう二度と足を"
      ],
      "answer": "あんなに冷たい対応をされた店には、もう二度と足を運ぶまいと心に決めました。",
      "explanation": "Câu hoàn chỉnh:「あんなに冷たい対応をされた店には、もう二度と足を運ぶまいと心に決めました。」(あんなにつめたいたいおうをされたみせには、もうにどとあしをはこぶまいとこころにきめました。)."
    },
    {
      "id": "bridge-n2-48-q8",
      "type": "choice",
      "prompt": "Trong giao tiếp thực tế, mẫu「まい・ようか〜まいか・ものか」chủ yếu dùng để làm gì?",
      "options": [
        "Thể hiện quyết tâm thầm kín không bao giờ làm lại hoặc cân nhắc phân vân (〜まい・〜ようか〜まいか)",
        "Báo đúng khoảnh khắc hành động sắp diễn ra, đang dở tay hoặc vừa dứt (〜ところ)",
        "Xác định hoàn cảnh, thời điểm xảy ra sự việc (〜とき)",
        "Khuyên kinh nghiệm thiết thực hoặc nhắc chuẩn mực đạo lý đáng phải làm (〜ことだ・〜べきだ)"
      ],
      "answer": "Thể hiện quyết tâm thầm kín không bao giờ làm lại hoặc cân nhắc phân vân (〜まい・〜ようか〜まいか)",
      "explanation": "Dùng khi tự thề với lòng mình quyết không lặp lại sai lầm cũ, khi đứng trước ngã ba đường cân nhắc nên làm hay thôi, hoặc khi phản ứng gay gắt khẳng định \"đời nào tôi chịu thua / đời nào quay lại chỗ đó nữa\"."
    },
    {
      "id": "bridge-n2-48-q9",
      "type": "fill",
      "prompt": "Hoàn thiện câu sau bằng cụm ngữ pháp phù hợp (Tôi đang phân vân không biết nên mang cái máy tính cũ đi sửa hay cắn răng mua hẳn máy mới cho rồi.): 古いパソコンを修理に出そうか、いっそ新しい機種に買い替え[___]買い替えまいか悩んでいます。",
      "answer": "ようか",
      "acceptedAnswers": [
        "ようか"
      ],
      "explanation": "Cụm cần điền là「ようか」. Với nhóm II và する có biến thể nối まい; ものか là cách nói mạnh, không dùng vô tư trong đối thoại trang trọng."
    },
    {
      "id": "bridge-n2-48-q10",
      "type": "order",
      "prompt": "Sắp xếp các thành phần sau để tạo thành câu hoàn chỉnh (Đời nào tôi lại làm cái trò phản bội lại kỳ vọng của những người bạn đã hết lòng ủng hộ mình tới tận lúc này!):",
      "options": [
        "のですか。",
        "期待を、簡単に",
        "裏切るような真似をするも",
        "ここまで",
        "応援してくれた仲間の"
      ],
      "answer": "ここまで応援してくれた仲間の期待を、簡単に裏切るような真似をするものですか。",
      "explanation": "Câu hoàn chỉnh:「ここまで応援してくれた仲間の期待を、簡単に裏切るような真似をするものですか。」(ここまでおうえんしてくれたなかまのきたいを、かんたんにうらぎるようなまねをするものですか。)."
    }
  ]
};
