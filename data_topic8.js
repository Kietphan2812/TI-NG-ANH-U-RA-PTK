// TOPIC 8: WEATHER - Dữ liệu đề thi và tài liệu học tập
// Được đồng bộ tự động chuẩn theo giáo trình Đại học Xây dựng Miền Trung
const EXAM_DATA_TOPIC8 = {
  "topicId": "topic8",
  "topicTitle": "TOPIC 8: WEATHER",
  "topicSubtitle": "Thời tiết & Khí hậu (So sánh hơn, so sánh nhất, liên từ neither...nor, Đọc hiểu Thời tiết nước Anh & Quan hệ Thầy trò tại Mỹ)",
  "vocabulary": [
    {
      "word": "lightning",
      "ipa": "/ˈlaɪtnɪŋ/",
      "pos": "n.",
      "meaning": "sét, tia chớp",
      "example": "Don't stand under tall trees during a thunderstorm or you could get struck by lightning!"
    },
    {
      "word": "thunderstorm",
      "ipa": "/ˈθʌndəstɔːm/",
      "pos": "n.",
      "meaning": "cơn dông bão có sấm sét",
      "example": "A sudden heavy thunderstorm caused localized flooding in the city streets."
    },
    {
      "word": "global warming",
      "ipa": "/ˌɡləʊbl ˈwɔːmɪŋ/",
      "pos": "n. phr.",
      "meaning": "sự nóng lên toàn cầu",
      "example": "Global warming is making the Earth's average surface temperature rise each year."
    },
    {
      "word": "greenhouse effect",
      "ipa": "/ˈɡriːnhaʊs ɪfekt/",
      "pos": "n. phr.",
      "meaning": "hiệu ứng nhà kính",
      "example": "Excess carbon dioxide emissions intensify the planet's greenhouse effect."
    },
    {
      "word": "climate change",
      "ipa": "/ˈklaɪmət tʃeɪndʒ/",
      "pos": "n. phr.",
      "meaning": "biến đổi khí hậu",
      "example": "Scientists warn that climate change causes extreme weather events worldwide."
    },
    {
      "word": "humidity",
      "ipa": "/hjuːˈmɪdəti/",
      "pos": "n.",
      "meaning": "độ ẩm không khí",
      "example": "High humidity in summer makes the afternoon heat feel much more oppressive."
    },
    {
      "word": "hail",
      "ipa": "/heɪl/",
      "pos": "n.",
      "meaning": "mưa đá",
      "example": "Small pellets of ice that fall from the sky during a violent storm are called hail."
    },
    {
      "word": "breeze",
      "ipa": "/briːz/",
      "pos": "n.",
      "meaning": "cơn gió nhẹ mát mẻ",
      "example": "A gentle sea breeze cooled the coastal town during the evening sunset."
    },
    {
      "word": "shower",
      "ipa": "/ˈʃaʊə(r)/",
      "pos": "n.",
      "meaning": "cơn mưa rào",
      "example": "Take an umbrella with you because there might be sudden rain showers this afternoon."
    },
    {
      "word": "frost",
      "ipa": "/frɒst/",
      "pos": "n.",
      "meaning": "sương giá, lớp băng tuyết mỏng",
      "example": "Towards the end of autumn, white frost begins to form on the cold ground."
    },
    {
      "word": "puddle",
      "ipa": "/ˈpʌdl/",
      "pos": "n.",
      "meaning": "vũng nước đọng",
      "example": "Children love wearing rubber boots and jumping into rainwater puddles."
    },
    {
      "word": "changeable",
      "ipa": "/ˈtʃeɪndʒəbl/",
      "pos": "adj.",
      "meaning": "dễ thay đổi, thất thường",
      "example": "The weather in the United Kingdom is famous for being highly changeable."
    },
    {
      "word": "mild",
      "ipa": "/maɪld/",
      "pos": "adj.",
      "meaning": "ôn hòa, ấm áp dễ chịu",
      "example": "The region enjoys a mild winter climate with very little snowfall."
    },
    {
      "word": "temperature",
      "ipa": "/ˈtemprətʃə(r)/",
      "pos": "n.",
      "meaning": "nhiệt độ",
      "example": "In winter, the temperature will often drop to zero degrees Celsius."
    },
    {
      "word": "degrees Celsius",
      "ipa": "/dɪˈɡriːz ˈselsiəs/",
      "pos": "n. phr.",
      "meaning": "độ C",
      "example": "Water freezes into ice at zero degrees Celsius."
    },
    {
      "word": "forecast",
      "ipa": "/ˈfɔːkɑːst/",
      "pos": "n./v.",
      "meaning": "dự báo thời tiết / dự đoán",
      "example": "The meteorological forecast predicts clear blue skies for the entire weekend."
    },
    {
      "word": "drought",
      "ipa": "/draʊt/",
      "pos": "n.",
      "meaning": "hạn hán",
      "example": "A prolonged drought caused severe water shortages and damaged crops."
    },
    {
      "word": "flood",
      "ipa": "/flʌd/",
      "pos": "n./v.",
      "meaning": "lũ lụt / ngập lụt",
      "example": "Heavy continuous rain caused the local river to overflow and flood the roads."
    },
    {
      "word": "season",
      "ipa": "/ˈsiːzn/",
      "pos": "n.",
      "meaning": "mùa trong năm",
      "example": "Spring is my favourite season because the weather is fresh and flowers bloom."
    },
    {
      "word": "strike",
      "ipa": "/straɪk/",
      "pos": "v.",
      "meaning": "đánh trúng, giáng xuống",
      "example": "Lightning can strike high metal towers during severe summer storms."
    }
  ],
  "vocabularyQuestions": [
    {
      "id": "t8_v1",
      "number": 1,
      "section": "vocab",
      "question": "Don't worry when you go with me. I drive much ______ than my husband.",
      "vietnameseTranslation": "Đừng lo lắng khi đi cùng tôi. Tôi lái xe cẩn thận hơn chồng tôi nhiều.",
      "options": [
        {
          "key": "A",
          "text": "carefullier",
          "vietnameseSub": "sai ngữ pháp"
        },
        {
          "key": "B",
          "text": "more carefully",
          "vietnameseSub": "cẩn thận hơn (so sánh hơn của trạng từ dài - đúng)"
        },
        {
          "key": "C",
          "text": "carefulliest",
          "vietnameseSub": "sai ngữ pháp"
        },
        {
          "key": "D",
          "text": "the most carefully",
          "vietnameseSub": "cẩn thận nhất (so sánh nhất)"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. more carefully. Động từ thường \"drive\" được bổ nghĩa bởi trạng từ \"carefully\". \"carefully\" là trạng từ 3 âm tiết nên cấu trúc so sánh hơn với \"than\" là \"more carefully than\"."
    },
    {
      "id": "t8_v2",
      "number": 2,
      "section": "vocab",
      "question": "Susan hates people who tell lies and ______ do I.",
      "vietnameseTranslation": "Susan ghét những kẻ nói dối và tôi cũng vậy.",
      "options": [
        {
          "key": "A",
          "text": "nor",
          "vietnameseSub": "cũng không (dùng với phủ định)"
        },
        {
          "key": "B",
          "text": "neither",
          "vietnameseSub": "cũng không"
        },
        {
          "key": "C",
          "text": "so",
          "vietnameseSub": "cũng vậy (đồng tình khẳng định: so + trợ động từ + S - đúng)"
        },
        {
          "key": "D",
          "text": "both",
          "vietnameseSub": "cả hai"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. so. Mệnh đề trước mang nghĩa khẳng định (\"Susan hates...\"), để đồng tình khẳng định ta dùng cấu trúc đảo ngữ: \"So + trợ động từ + S\" -> \"so do I\" (tôi cũng vậy)."
    },
    {
      "id": "t8_v3",
      "number": 3,
      "section": "vocab",
      "question": "I think my teacher explains the lessons ______ than your teacher.",
      "vietnameseTranslation": "Tôi nghĩ giáo viên của tôi giảng bài dễ hiểu và rõ ràng hơn giáo viên của bạn.",
      "options": [
        {
          "key": "A",
          "text": "clearlier",
          "vietnameseSub": "sai ngữ pháp"
        },
        {
          "key": "B",
          "text": "more clearly",
          "vietnameseSub": "rõ ràng hơn (so sánh hơn trạng từ dài - đúng)"
        },
        {
          "key": "C",
          "text": "clearliest",
          "vietnameseSub": "sai ngữ pháp"
        },
        {
          "key": "D",
          "text": "the most clearly",
          "vietnameseSub": "rõ ràng nhất"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. more clearly. Bổ nghĩa cho động từ \"explains\" là trạng từ \"clearly\". So sánh hơn của trạng từ kết thúc bằng -ly đi với \"than\" là \"more clearly than\"."
    },
    {
      "id": "t8_v4",
      "number": 4,
      "section": "vocab",
      "question": "Nam and Hoa listened to Phong's explanation, but ______ of them believed him.",
      "vietnameseTranslation": "Nam và Hoa đã lắng nghe lời giải thích của Phong, nhưng không ai trong số hai người họ tin anh ấy.",
      "options": [
        {
          "key": "A",
          "text": "both",
          "vietnameseSub": "cả hai người"
        },
        {
          "key": "B",
          "text": "no",
          "vietnameseSub": "không"
        },
        {
          "key": "C",
          "text": "either",
          "vietnameseSub": "một trong hai"
        },
        {
          "key": "D",
          "text": "neither",
          "vietnameseSub": "không ai trong hai người (neither of them - đúng)"
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. neither. \"Nam and Hoa\" là 2 người. Liên từ \"but\" diễn tả sự đối lập (lắng nghe nhưng không tin), cấu trúc phủ định giữa 2 người là \"neither of them + V_khẳng định\" (không ai trong số 2 người)."
    },
    {
      "id": "t8_v5",
      "number": 5,
      "section": "vocab",
      "question": "Don't go outside! You could get ______ by lightning!",
      "vietnameseTranslation": "Đừng ra ngoài! Bạn có thể bị sét đánh trúng đấy!",
      "options": [
        {
          "key": "A",
          "text": "stroked",
          "vietnameseSub": "vuốt ve / bị đột quỵ"
        },
        {
          "key": "B",
          "text": "strike",
          "vietnameseSub": "đánh (nguyên mẫu)"
        },
        {
          "key": "C",
          "text": "struck",
          "vietnameseSub": "bị đánh trúng (V3 của strike - đúng)"
        },
        {
          "key": "D",
          "text": "stressed",
          "vietnameseSub": "căng thẳng"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. struck. Cấu trúc bị động: \"get + V3/ed\". Phân từ quá khứ (V3) của động từ \"strike\" là \"struck\": \"get struck by lightning\" (bị sét đánh trúng)."
    },
    {
      "id": "t8_v6",
      "number": 6,
      "section": "vocab",
      "question": "Ken, Peter and Bob went to school early this morning, but Ken arrived ______ of them all.",
      "vietnameseTranslation": "Ken, Peter và Bob sáng nay đều đến trường sớm, nhưng Ken là người đến sớm nhất trong số họ.",
      "options": [
        {
          "key": "A",
          "text": "earlier",
          "vietnameseSub": "sớm hơn"
        },
        {
          "key": "B",
          "text": "more early",
          "vietnameseSub": "sai ngữ pháp"
        },
        {
          "key": "C",
          "text": "earliest",
          "vietnameseSub": "thiếu mạo từ the"
        },
        {
          "key": "D",
          "text": "the earliest",
          "vietnameseSub": "sớm nhất (so sánh nhất giữa 3 người - đúng)"
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. the earliest. So sánh giữa 3 đối tượng (\"Ken, Peter and Bob\") với cụm \"of them all\" bắt buộc dùng dạng so sánh nhất: \"the earliest\"."
    },
    {
      "id": "t8_v7",
      "number": 7,
      "section": "vocab",
      "question": "______ is making Earth's average surface temperature higher. This is a type of greenhouse effect.",
      "vietnameseTranslation": "Hiện tượng nóng lên toàn cầu đang làm nhiệt độ bề mặt trung bình của Trái Đất tăng cao. Đây là một dạng của hiệu ứng nhà kính.",
      "options": [
        {
          "key": "A",
          "text": "Global warming",
          "vietnameseSub": "Sự nóng lên toàn cầu (đúng)"
        },
        {
          "key": "B",
          "text": "Thunderstorm",
          "vietnameseSub": "Cơn dông bão"
        },
        {
          "key": "C",
          "text": "Climate change",
          "vietnameseSub": "Biến đổi khí hậu"
        },
        {
          "key": "D",
          "text": "Humidity",
          "vietnameseSub": "Độ ẩm"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. Global warming. \"Global warming\" (hiện tượng nóng lên toàn cầu) là hiện tượng nhiệt độ trung bình của khí quyển và đại dương trên Trái Đất tăng lên do hiệu ứng nhà kính."
    },
    {
      "id": "t8_v8",
      "number": 8,
      "section": "vocab",
      "question": "They were late, but they felt lucky because their teacher arrived ______.",
      "vietnameseTranslation": "Họ đã đến muộn, nhưng họ cảm thấy may mắn vì giáo viên của họ còn đến muộn hơn.",
      "options": [
        {
          "key": "A",
          "text": "later",
          "vietnameseSub": "muộn hơn (so sánh hơn ngầm định - đúng)"
        },
        {
          "key": "B",
          "text": "the latest",
          "vietnameseSub": "muộn nhất"
        },
        {
          "key": "C",
          "text": "more late",
          "vietnameseSub": "sai ngữ pháp"
        },
        {
          "key": "D",
          "text": "latest",
          "vietnameseSub": "sai"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. later. So sánh hơn giữa thời điểm đến của giáo viên so với nhóm học sinh: giáo viên đến muộn hơn (\"arrived later\"), vì thế họ mới thấy may mắn."
    },
    {
      "id": "t8_v9",
      "number": 9,
      "section": "vocab",
      "question": "Evi was ______ embarrassed nor angry when Victoria told her to shut up.",
      "vietnameseTranslation": "Evi không hề bối rối mà cũng chẳng tức giận khi Victoria bảo cô ấy im mồm.",
      "options": [
        {
          "key": "A",
          "text": "both",
          "vietnameseSub": "cả hai (đi với and)"
        },
        {
          "key": "B",
          "text": "either",
          "vietnameseSub": "hoặc (đi với or)"
        },
        {
          "key": "C",
          "text": "neither",
          "vietnameseSub": "không... cũng không... (cặp neither... nor... - đúng)"
        },
        {
          "key": "D",
          "text": "so",
          "vietnameseSub": "vì vậy"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. neither. Cấu trúc liên từ tương hỗ bắt cặp cố định: \"neither... nor...\" (không... mà cũng không...)."
    },
    {
      "id": "t8_v10",
      "number": 10,
      "section": "vocab",
      "question": "Small pellets of ice that fall from the sky during a storm are called ______.",
      "vietnameseTranslation": "Những viên băng nhỏ rơi từ trên trời xuống trong một cơn bão được gọi là mưa đá.",
      "options": [
        {
          "key": "A",
          "text": "rain",
          "vietnameseSub": "mưa nước"
        },
        {
          "key": "B",
          "text": "hail",
          "vietnameseSub": "mưa đá (đúng)"
        },
        {
          "key": "C",
          "text": "shower",
          "vietnameseSub": "mưa rào"
        },
        {
          "key": "D",
          "text": "breeze",
          "vietnameseSub": "gió nhẹ"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. hail. Định nghĩa khí tượng: \"hail\" (mưa đá) là hiện tượng nước đóng băng thành các viên đá nhỏ (\"small pellets of ice\") rơi từ trên mây xuống đất trong cơn dông."
    }
  ],
  "readingSignQuestions": [
    {
      "id": "t8_s1",
      "number": 11,
      "section": "signs",
      "signText": "If it's too cold for you, so is it for your pet. Bring them inside.",
      "vietnameseSignTranslation": "Nếu thời tiết quá lạnh đối với bạn thì với thú cưng của bạn cũng vậy. Hãy đưa chúng vào trong nhà.",
      "question": "Look at the text in the question. What does it say?",
      "options": [
        {
          "key": "A",
          "text": "Stay at home in bad weather.",
          "vietnameseSub": "Ở nhà khi thời tiết xấu."
        },
        {
          "key": "B",
          "text": "Go out with your pet when it's cold.",
          "vietnameseSub": "Đi ra ngoài cùng thú cưng khi trời lạnh."
        },
        {
          "key": "C",
          "text": "You and your pet shouldn't go out together.",
          "vietnameseSub": "Bạn và thú cưng không nên ra ngoài cùng nhau."
        },
        {
          "key": "D",
          "text": "Keep your pet at home.",
          "vietnameseSub": "Hãy giữ thú cưng trong nhà / mang thú cưng vào nhà (đúng)."
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. Keep your pet at home. Thông điệp kêu gọi \"Bring them inside\" (đưa thú cưng vào trong nhà khi trời rét buốt) đồng nghĩa với việc giữ thú cưng trong nhà (Keep your pet at home)."
    },
    {
      "id": "t8_s2",
      "number": 12,
      "section": "signs",
      "signText": "DO NOT DISTURB",
      "vietnameseSignTranslation": "XIN ĐỪNG LÀM PHIỀN",
      "question": "Look at the text in the question. What does it say?",
      "options": [
        {
          "key": "A",
          "text": "Don't go inside.",
          "vietnameseSub": "Đừng đi vào bên trong (đúng)."
        },
        {
          "key": "B",
          "text": "Don't close the door.",
          "vietnameseSub": "Đừng đóng cửa lại."
        },
        {
          "key": "C",
          "text": "Go this way.",
          "vietnameseSub": "Đi theo lối này."
        },
        {
          "key": "D",
          "text": "Come in, please.",
          "vietnameseSub": "Xin mời vào trong."
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. Don't go inside. Biển \"Do not disturb\" thường treo trước cửa phòng khách sạn yêu cầu người khác không làm phiền, tức là không được tự ý bước vào phòng (Don't go inside)."
    },
    {
      "id": "t8_s3",
      "number": 13,
      "section": "signs",
      "signText": "Jazz on summer evening\\nNo Tickets Left for Sunday Performance",
      "vietnameseSignTranslation": "Đêm nhạc Jazz vào buổi tối mùa hè\\nKhông Còn Vé Nào Cho Buổi Biểu Diễn Tối Chủ Nhật",
      "question": "Look at the text in the question. What does it say?",
      "options": [
        {
          "key": "A",
          "text": "You can buy tickets here for any evening.",
          "vietnameseSub": "Bạn có thể mua vé ở đây cho bất kỳ buổi tối nào."
        },
        {
          "key": "B",
          "text": "A ticket is not necessary for Sunday evening.",
          "vietnameseSub": "Không cần vé cho tối Chủ Nhật."
        },
        {
          "key": "C",
          "text": "All Sunday evening tickets have been sold out.",
          "vietnameseSub": "Tất cả vé buổi diễn tối Chủ Nhật đã được bán hết sạch (đúng)."
        },
        {
          "key": "D",
          "text": "No tickets are sold for Sunday.",
          "vietnameseSub": "Không có vé nào được bán cho ngày Chủ Nhật."
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. All Sunday evening tickets have been sold out. Thông báo \"No Tickets Left for Sunday Performance\" có nghĩa là toàn bộ vé cho buổi biểu diễn này đã cháy vé / bán hết (sold out)."
    },
    {
      "id": "t8_s4",
      "number": 14,
      "section": "signs",
      "signText": "STAY OFF THE ROADS\\nNOT OUT IN THE WEATHER.",
      "vietnameseSignTranslation": "TRÁNH XA CÁC TUYẾN ĐƯỜNG\\nKHÔNG ĐI RA NGOÀI TRỜI MƯA BÃO.",
      "question": "Look at the text in the question. What does it say?",
      "options": [
        {
          "key": "A",
          "text": "You should stay on the roads because of bad weather.",
          "vietnameseSub": "Bạn nên ở lại trên đường vì thời tiết xấu."
        },
        {
          "key": "B",
          "text": "Don't go out, stay inside.",
          "vietnameseSub": "Đừng đi ra ngoài, hãy ở yên trong nhà (đúng)."
        },
        {
          "key": "C",
          "text": "The weather is good, let's go to the road.",
          "vietnameseSub": "Thời tiết đẹp, cùng ra đường nào."
        },
        {
          "key": "D",
          "text": "Don't stay inside when the weather's nice.",
          "vietnameseSub": "Đừng ở trong nhà khi trời đẹp."
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. Don't go out, stay inside. Biển cảnh báo khuyên người dân tránh ra đường (\"Stay off the roads\") và không ra ngoài trời thời tiết xấu (\"Not out in the weather\"), tức là hãy ở yên trong nhà (stay inside)."
    },
    {
      "id": "t8_s5",
      "number": 15,
      "section": "signs",
      "signText": "FEMA CENTRE CLOSED DUE TO THE WEATHER.",
      "vietnameseSignTranslation": "TRUNG TÂM FEMA TẠM ĐÓNG CỬA DO THỜI TIẾT XẤU.",
      "question": "Look at the text in the question. What does it say?",
      "options": [
        {
          "key": "A",
          "text": "When the weather is good, FEMA centre is opened.",
          "vietnameseSub": "Khi thời tiết đẹp trung tâm mới mở."
        },
        {
          "key": "B",
          "text": "The weather is not suitable to go to FEMA centre.",
          "vietnameseSub": "Thời tiết không thích hợp để đến trung tâm."
        },
        {
          "key": "C",
          "text": "FEMA centre is closed because of bad weather.",
          "vietnameseSub": "Trung tâm FEMA bị đóng cửa do thời tiết xấu (đúng)."
        },
        {
          "key": "D",
          "text": "The weather does not affect FEMA centre's activities.",
          "vietnameseSub": "Thời tiết không ảnh hưởng đến hoạt động."
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. FEMA centre is closed because of bad weather. Cụm từ \"due to the weather\" tương đương với \"because of bad weather\" (đóng cửa vì thời tiết xấu)."
    }
  ],
  "readingPassageBTitle": "THE FOUR SEASONS AND WEATHER IN THE UK",
  "readingPassageBTag": "Passage B: Reading Comprehension",
  "readingTonyPassage": "In the UK there are four seasons, spring, summer, autumn and winter; and the weather is different in each of them. However, there is not a sudden change between the seasons. It takes several weeks for the weather to change enough for people to notice the difference.\n\nThe summer is the season with the best weather. In general, it is hot and sunny with only a little rain sometimes. However, it can sometimes be cold and wet for one or two weeks at a time. After the summer is the autumn. In this season the weather gets colder and there are stronger winds, also it will rain more. All the leaves will start to fall off the trees as it is cold. Frost might start to form on the ground towards the end of the autumn.\n\nWinter is the coldest season in the UK. The temperature will often be at zero degrees Celsius. This means that ice will often form on the ground overnight where there were puddles. This makes it difficult to walk sometimes. There might also be snow, but the UK does not get much snow, mainly just cold rain in the winter. Then when winter ends the spring starts. The temperature will start to get warmer and the winds will not be as strong. Plants start to grow again and new leaves form. Many people in the UK complain about the weather, but as the weather changes so much it is very interesting and gives the people something to talk about all year round.",
  "readingTonyTranslation": "Tại Vương quốc Anh có bốn mùa: mùa xuân, mùa hạ, mùa thu và mùa đông; và thời tiết ở mỗi mùa đều rất khác nhau. Tuy nhiên, sự chuyển giao giữa các mùa không diễn ra đột ngột. Phải mất vài tuần để thời tiết thay đổi đủ rõ rệt để mọi người nhận ra sự khác biệt.\n\nMùa hè là mùa có thời tiết đẹp nhất. Nhìn chung, trời nóng và có nắng, thỉnh thoảng mới có một chút mưa. Dẫu vậy, đôi khi trời cũng có thể lạnh và ẩm ướt kéo dài một hoặc hai tuần một lúc. Sau mùa hè là mùa thu. Vào mùa này, thời tiết trở nên lạnh hơn, gió thổi mạnh hơn và mưa cũng nhiều hơn. Tất cả lá cây bắt đầu rụng khỏi cành khi trời chuyển lạnh. Sương giá có thể bắt đầu hình thành trên mặt đất vào khoảng cuối mùa thu.\n\nMùa đông là mùa lạnh nhất ở Vương quốc Anh. Nhiệt độ thường xuyên ở mức 0 độ C. Điều này đồng nghĩa với việc băng sẽ thường hình thành trên mặt đất qua đêm ở những nơi có vũng nước đọng. Điều này đôi khi khiến việc đi bộ trở nên trơn trượt khó khăn. Trời cũng có thể có tuyết rơi, nhưng nước Anh không có quá nhiều tuyết, chủ yếu chỉ là những cơn mưa lạnh buốt trong mùa đông. Sau đó, khi mùa đông kết thúc thì mùa xuân bắt đầu. Nhiệt độ sẽ bắt đầu ấm áp dần lên và gió không còn mạnh như trước. Cây cối bắt đầu đâm chồi nảy lộc trở lại. Nhiều người ở Anh hay phàn nàn về thời tiết, nhưng vì thời tiết thay đổi liên tục thất thường nên nó lại rất thú vị và mang đến cho mọi người chủ đề để trò chuyện suốt cả năm.",
  "readingTonyQuestions": [
    {
      "id": "t8_r1",
      "number": 16,
      "section": "tony",
      "question": "How can the weather in the UK be described?",
      "vietnameseTranslation": "Thời tiết ở Vương quốc Anh có thể được mô tả như thế nào?",
      "options": [
        {
          "key": "A",
          "text": "Mild",
          "vietnameseSub": "Ôn hòa"
        },
        {
          "key": "B",
          "text": "Humid",
          "vietnameseSub": "Ẩm ướt"
        },
        {
          "key": "C",
          "text": "Changeable",
          "vietnameseSub": "Hay thay đổi, thất thường (đúng)"
        },
        {
          "key": "D",
          "text": "Rainy",
          "vietnameseSub": "Mưa nhiều"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. Changeable. Đoạn cuối khẳng định: \"...as the weather changes so much it is very interesting\" và cả bài mô tả thời tiết luôn biến chuyển giữa các mùa nên từ chính xác nhất là \"Changeable\" (hay thay đổi)."
    },
    {
      "id": "t8_r2",
      "number": 17,
      "section": "tony",
      "question": "What is the weather like in summer in the UK?",
      "vietnameseTranslation": "Thời tiết vào mùa hè ở nước Anh như thế nào?",
      "options": [
        {
          "key": "A",
          "text": "It's hot and sunny",
          "vietnameseSub": "Trời nóng và có nắng (đúng)"
        },
        {
          "key": "B",
          "text": "It's rainy and wet",
          "vietnameseSub": "Mưa và ẩm ướt"
        },
        {
          "key": "C",
          "text": "It's cold and dry",
          "vietnameseSub": "Lạnh và khô"
        },
        {
          "key": "D",
          "text": "It's a little cold and windy",
          "vietnameseSub": "Hơi lạnh và có gió"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. It's hot and sunny. Đoạn 2 nêu: \"The summer is the season with the best weather. In general, it is hot and sunny with only a little rain sometimes.\""
    },
    {
      "id": "t8_r3",
      "number": 18,
      "section": "tony",
      "question": "When will frost first appear?",
      "vietnameseTranslation": "Sương giá xuất hiện lần đầu vào khi nào?",
      "options": [
        {
          "key": "A",
          "text": "In spring",
          "vietnameseSub": "Vào mùa xuân"
        },
        {
          "key": "B",
          "text": "In summer",
          "vietnameseSub": "Vào mùa hè"
        },
        {
          "key": "C",
          "text": "In autumn",
          "vietnameseSub": "Vào mùa thu (cuối thu - đúng)"
        },
        {
          "key": "D",
          "text": "In winter",
          "vietnameseSub": "Vào mùa đông"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. In autumn. Câu cuối đoạn 2 viết rõ: \"Frost might start to form on the ground towards the end of the autumn.\""
    },
    {
      "id": "t8_r4",
      "number": 19,
      "section": "tony",
      "question": "What does the word \"puddles\" mean?",
      "vietnameseTranslation": "Từ \"puddles\" có nghĩa là gì?",
      "options": [
        {
          "key": "A",
          "text": "water",
          "vietnameseSub": "vũng nước đọng (đúng)"
        },
        {
          "key": "B",
          "text": "frost",
          "vietnameseSub": "sương giá"
        },
        {
          "key": "C",
          "text": "stones",
          "vietnameseSub": "đá sỏi"
        },
        {
          "key": "D",
          "text": "snow",
          "vietnameseSub": "tuyết"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. water. \"Puddle\" là vũng nước mưa đọng lại trên mặt đường sau cơn mưa (small pool of water)."
    },
    {
      "id": "t8_r5",
      "number": 20,
      "section": "tony",
      "question": "Why do people like the spring?",
      "vietnameseTranslation": "Tại sao mọi người lại yêu thích mùa xuân?",
      "options": [
        {
          "key": "A",
          "text": "It is not winter.",
          "vietnameseSub": "Vì nó không phải mùa đông."
        },
        {
          "key": "B",
          "text": "It is the shortest season.",
          "vietnameseSub": "Vì nó là mùa ngắn nhất."
        },
        {
          "key": "C",
          "text": "It only happens every other year.",
          "vietnameseSub": "Vì nó diễn ra cách năm."
        },
        {
          "key": "D",
          "text": "It has really nice weather.",
          "vietnameseSub": "Vì nó có thời tiết ấm áp dễ chịu, cây cối đâm chồi (đúng)."
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. It has really nice weather. Đoạn 3 miêu tả mùa xuân: \"The temperature will start to get warmer and the winds will not be as strong. Plants start to grow again and new leaves form\" thể hiện thời tiết rất đẹp và dễ chịu."
    }
  ],
  "readingPassageCTitle": "STUDENT-TEACHER RELATIONSHIPS IN THE USA",
  "readingPassageCTag": "Passage C: Cloze Test (Điền từ vào chỗ trống)",
  "readingAnnaPassage": "The relationship between students and teachers is (1) _______ formal in the USA than in many other countries, especially at the college level. American college students do not (2) _______ when their teacher enters the room. Students are generally (3) _______ to ask questions in class, to stop in the professor's office for extra help, and to phone if they are (4) _______ and need information. (5) _______ teachers allow students to enter class late or leave early, if necessary. (6) _______ the lack of formality, students are still expected to be (7) _______ to their teacher and fellow classmates. When students want to ask questions, they usually (8) _______ a hand and wait to be (9) _______ on. When the teacher or a student is speaking to the class, it is rude to begin whispering to another classmate. When a test is being given, talking to a classmate is not only rude but also risky. Most American teachers consider that students who are talking to each other during a test are (10) _______.",
  "readingAnnaTranslation": "Mối quan hệ giữa sinh viên và giảng viên tại Mỹ ít (1) mang tính trang nghiêm, hình thức hơn so với nhiều quốc gia khác, đặc biệt là ở bậc đại học. Sinh viên đại học Mỹ không đứng dậy (2) khi giáo viên bước vào lớp học. Sinh viên nhìn chung được khuyến khích (3) đặt câu hỏi trong lớp, ghé qua văn phòng của giáo sư để nhờ trợ giúp thêm, và gọi điện nếu họ vắng mặt (4) và cần tài liệu học tập. Đa số (5) giảng viên cho phép sinh viên vào lớp muộn hoặc ra sớm nếu có việc cần thiết. Mặc dù (6) không quá câu nệ hình thức, sinh viên vẫn được kỳ vọng phải cư xử lịch sự (7) với giáo viên và các bạn cùng lớp. Khi sinh viên muốn phát biểu, họ thường giơ (8) tay lên và chờ được gọi (9) tên. Khi giảng viên hoặc một sinh viên đang phát biểu trước lớp, việc thì thầm to nhỏ với bạn học khác bị xem là bất lịch sự. Khi đang làm bài kiểm tra, việc nói chuyện với bạn không chỉ bất lịch sự mà còn rất nguy hiểm. Hầu hết các giáo viên Mỹ đều coi những sinh viên nói chuyện với nhau trong giờ kiểm tra là đang gian lận (10).",
  "readingAnnaQuestions": [
    {
      "id": "t8_c1",
      "number": 21,
      "section": "anna",
      "question": "Choose the best word for blank (1): \"The relationship is (1) _______ formal in the USA...\"",
      "options": [
        {
          "key": "A",
          "text": "much",
          "vietnameseSub": "nhiều"
        },
        {
          "key": "B",
          "text": "most",
          "vietnameseSub": "nhất"
        },
        {
          "key": "C",
          "text": "a little",
          "vietnameseSub": "một chút"
        },
        {
          "key": "D",
          "text": "less",
          "vietnameseSub": "ít hơn (so sánh kém: less formal than - đúng)"
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. less. Cấu trúc so sánh kém: \"less + adj + than\" (ít trang trọng hơn)."
    },
    {
      "id": "t8_c2",
      "number": 22,
      "section": "anna",
      "question": "Choose the best phrase for blank (2): \"Students do not (2) _______ when their teacher enters the room.\"",
      "options": [
        {
          "key": "A",
          "text": "sit up",
          "vietnameseSub": "ngồi dậy"
        },
        {
          "key": "B",
          "text": "stand up",
          "vietnameseSub": "đứng dậy (đúng)"
        },
        {
          "key": "C",
          "text": "go up",
          "vietnameseSub": "đi lên"
        },
        {
          "key": "D",
          "text": "stay up",
          "vietnameseSub": "thức khuya"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. stand up. Sinh viên Mỹ không đứng dậy chào (\"stand up\") khi giáo viên bước vào lớp."
    },
    {
      "id": "t8_c3",
      "number": 23,
      "section": "anna",
      "question": "Choose the best form for blank (3): \"Students are generally (3) _______ to ask questions in class...\"",
      "options": [
        {
          "key": "A",
          "text": "encouraged",
          "vietnameseSub": "được khuyến khích (thể bị động - đúng)"
        },
        {
          "key": "B",
          "text": "encouraging",
          "vietnameseSub": "mang tính khích lệ"
        },
        {
          "key": "C",
          "text": "to encourage",
          "vietnameseSub": "nguyên mẫu có to"
        },
        {
          "key": "D",
          "text": "encourage",
          "vietnameseSub": "nguyên mẫu"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. encouraged. Cấu trúc bị động: \"be encouraged to do sth\" (được khuyến khích làm điều gì)."
    },
    {
      "id": "t8_c4",
      "number": 24,
      "section": "anna",
      "question": "Choose the best word for blank (4): \"...and to phone if they are (4) _______ and need information.\"",
      "options": [
        {
          "key": "A",
          "text": "wanted",
          "vietnameseSub": "được mong muốn"
        },
        {
          "key": "B",
          "text": "present",
          "vietnameseSub": "có mặt"
        },
        {
          "key": "C",
          "text": "absent",
          "vietnameseSub": "vắng mặt (đúng)"
        },
        {
          "key": "D",
          "text": "healthy",
          "vietnameseSub": "khỏe mạnh"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. absent. Khi sinh viên nghỉ học / vắng mặt trên lớp (\"absent\") thì được phép gọi điện hỏi bài."
    },
    {
      "id": "t8_c5",
      "number": 25,
      "section": "anna",
      "question": "Choose the best word for blank (5): \"(5) _______ teachers allow students to enter class late...\"",
      "options": [
        {
          "key": "A",
          "text": "Most",
          "vietnameseSub": "Hầu hết (Most + N số nhiều - đúng)"
        },
        {
          "key": "B",
          "text": "Most of",
          "vietnameseSub": "phải có the/từ chỉ định"
        },
        {
          "key": "C",
          "text": "Many of",
          "vietnameseSub": "phải có the"
        },
        {
          "key": "D",
          "text": "Much of",
          "vietnameseSub": "đi với không đếm được"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. Most. Trước danh từ số nhiều không có từ hạn định (\"teachers\"), dùng lượng từ \"Most\" (hầu hết giáo viên)."
    },
    {
      "id": "t8_c6",
      "number": 26,
      "section": "anna",
      "question": "Choose the best preposition for blank (6): \"(6) _______ the lack of formality, students are still expected...\"",
      "options": [
        {
          "key": "A",
          "text": "Though",
          "vietnameseSub": "Mặc dù (cộng mệnh đề)"
        },
        {
          "key": "B",
          "text": "Although",
          "vietnameseSub": "Mặc dù (cộng mệnh đề)"
        },
        {
          "key": "C",
          "text": "In spite to",
          "vietnameseSub": "sai giới từ"
        },
        {
          "key": "D",
          "text": "Despite",
          "vietnameseSub": "Mặc dù (Despite + cụm danh từ - đúng)"
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. Despite. Đứng trước một cụm danh từ (\"the lack of formality\"), ta dùng giới từ \"Despite\" (hoặc In spite of)."
    },
    {
      "id": "t8_c7",
      "number": 27,
      "section": "anna",
      "question": "Choose the best adjective for blank (7): \"...students are still expected to be (7) _______ to their teacher...\"",
      "options": [
        {
          "key": "A",
          "text": "impolite",
          "vietnameseSub": "bất lịch sự"
        },
        {
          "key": "B",
          "text": "rude",
          "vietnameseSub": "thô lỗ"
        },
        {
          "key": "C",
          "text": "polite",
          "vietnameseSub": "lịch sự, lễ phép (đúng)"
        },
        {
          "key": "D",
          "text": "kind",
          "vietnameseSub": "tốt bụng"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. polite. Sinh viên dù thoải mái nhưng vẫn phải giữ thái độ lịch sự, tôn trọng (\"polite to their teacher\")."
    },
    {
      "id": "t8_c8",
      "number": 28,
      "section": "anna",
      "question": "Choose the best verb for blank (8): \"...they usually (8) _______ a hand and wait...\"",
      "options": [
        {
          "key": "A",
          "text": "raise",
          "vietnameseSub": "giơ lên (raise a hand - đúng)"
        },
        {
          "key": "B",
          "text": "hold",
          "vietnameseSub": "cầm nắm"
        },
        {
          "key": "C",
          "text": "hang",
          "vietnameseSub": "treo"
        },
        {
          "key": "D",
          "text": "rise",
          "vietnameseSub": "tự mọc lên"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. raise. Cụm từ cố định trong lớp học: \"raise a hand\" (giơ tay phát biểu ý kiến)."
    },
    {
      "id": "t8_c9",
      "number": 29,
      "section": "anna",
      "question": "Choose the best past participle for blank (9): \"...and wait to be (9) _______ on.\"",
      "options": [
        {
          "key": "A",
          "text": "gone",
          "vietnameseSub": "đi"
        },
        {
          "key": "B",
          "text": "called",
          "vietnameseSub": "được gọi (call on sb: mời ai phát biểu - đúng)"
        },
        {
          "key": "C",
          "text": "invited",
          "vietnameseSub": "được mời"
        },
        {
          "key": "D",
          "text": "left",
          "vietnameseSub": "rời khỏi"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. called. Cụm động từ: \"be called on\" có nghĩa là được giáo viên gọi tên để trả lời / phát biểu."
    },
    {
      "id": "t8_c10",
      "number": 30,
      "section": "anna",
      "question": "Choose the best participle for blank (10): \"...students who are talking to each other during a test are (10) _______.\"",
      "options": [
        {
          "key": "A",
          "text": "friendly",
          "vietnameseSub": "thân thiện"
        },
        {
          "key": "B",
          "text": "obedient",
          "vietnameseSub": "vâng lời"
        },
        {
          "key": "C",
          "text": "cheating",
          "vietnameseSub": "gian lận thi cử (đúng)"
        },
        {
          "key": "D",
          "text": "playing",
          "vietnameseSub": "chơi đùa"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. cheating. Việc trao đổi nói chuyện trong giờ làm bài thi bị coi là hành vi gian lận quay cóp (\"cheating\")."
    }
  ],
  "sentenceTransformations": [
    {
      "id": "t8_w1",
      "number": 31,
      "originalSentence": "James plays football better than any other boys in the class.",
      "vietnameseTranslation": "James chơi bóng đá giỏi hơn bất kỳ cậu bé nào khác trong lớp.",
      "prefix": "James is the",
      "modelAnswer": "James is the best football player in the class.",
      "vietnameseModelTranslation": "James là cầu thủ bóng đá giỏi nhất trong lớp.",
      "acceptedAnswers": [
        "best football player in the class",
        "best football player in the class.",
        "best at playing football in the class",
        "best at playing football in the class."
      ],
      "grammarPoint": "Chuyển đổi từ so sánh hơn với \"any other\" sang so sánh nhất: S + V + better than any other boy = S is the best football player in the class."
    },
    {
      "id": "t8_w2",
      "number": 32,
      "originalSentence": "She is more successful than her three sisters.",
      "vietnameseTranslation": "Cô ấy thành công hơn ba người chị em gái của mình.",
      "prefix": "She is the",
      "modelAnswer": "She is the most successful of the four sisters.",
      "vietnameseModelTranslation": "Cô ấy là người thành công nhất trong số bốn chị em.",
      "acceptedAnswers": [
        "most successful of the four sisters",
        "most successful of the four sisters.",
        "most successful sister of all",
        "most successful sister of all."
      ],
      "grammarPoint": "Chuyển từ so sánh hơn sang so sánh nhất: Cô ấy + 3 chị em = 4 chị em -> She is the most successful of the four sisters."
    },
    {
      "id": "t8_w3",
      "number": 33,
      "originalSentence": "He has never scored so high in a test as he did in this one.",
      "vietnameseTranslation": "Anh ấy chưa bao giờ đạt điểm cao trong bài kiểm tra như trong bài thi lần này.",
      "prefix": "This is the",
      "modelAnswer": "This is the highest score he has ever got in a test.",
      "vietnameseModelTranslation": "Đây là số điểm cao nhất mà anh ấy từng đạt được trong một bài kiểm tra.",
      "acceptedAnswers": [
        "highest score he has ever got in a test",
        "highest score he has ever got in a test.",
        "highest score he has ever scored in a test",
        "highest score he has ever scored in a test."
      ],
      "grammarPoint": "Cấu trúc tương đương: S + have never V so adj as... = This is the most adj / est + S + have ever V."
    },
    {
      "id": "t8_w4",
      "number": 34,
      "originalSentence": "We were told that the show was not very entertaining but it was.",
      "vietnameseTranslation": "Chúng tôi được bảo rằng buổi biểu diễn không thú vị lắm nhưng thực tế nó lại rất hay.",
      "prefix": "The show was",
      "modelAnswer": "The show was more entertaining than we were told.",
      "vietnameseModelTranslation": "Buổi biểu diễn thú vị hơn những gì chúng tôi được nghe kể.",
      "acceptedAnswers": [
        "more entertaining than we were told",
        "more entertaining than we were told."
      ],
      "grammarPoint": "Cấu trúc so sánh hơn biểu thị sự vượt trên mong đợi/lời đồn: S was more entertaining than we were told."
    },
    {
      "id": "t8_w5",
      "number": 35,
      "originalSentence": "The shop is not very busy today compared to yesterday.",
      "vietnameseTranslation": "Cửa hàng hôm nay không đông khách lắm so với ngày hôm qua.",
      "prefix": "Yesterday the shop was",
      "modelAnswer": "Yesterday the shop was busier than it is today.",
      "vietnameseModelTranslation": "Ngày hôm qua cửa hàng đông đúc bận rộn hơn ngày hôm nay.",
      "acceptedAnswers": [
        "busier than it is today",
        "busier than it is today.",
        "busier than today",
        "busier than today."
      ],
      "grammarPoint": "Chuyển đổi câu so sánh: Hôm nay không đông bằng hôm qua = Hôm qua đông hơn hôm nay (Yesterday the shop was busier than it is today)."
    }
  ],
  "letterWriting": {
    "prompt": "Write a letter (about 120 words) to your friend/colleague/parents/relatives inviting them to stay at your house.\\nYour letter should include:\\n- The reason for inviting them\\n- Information about the accommodation\\n- Things you can do together",
    "vietnamesePrompt": "Viết một lá thư (khoảng 120 từ) gửi cho bạn bè/người thân mời họ đến nghỉ lại nhà bạn.\\nLá thư nên bao gồm:\\n- Lý do gửi lời mời\\n- Thông tin về chỗ ở, tiện nghi trong nhà\\n- Những hoạt động các bạn có thể làm cùng nhau",
    "requiredWordCount": "100 - 140 words",
    "sample1": {
      "title": "Bài mẫu 1: Lời mời bạn đến chơi nhà (Tài liệu giáo trình)",
      "content": "Dear Linda,\n\nI'm very happy to hear that you are going to visit our city next month. I would like to invite you to stay at my house during your trip.\n\nWe have a spare room with a comfortable bed, so you can rest well after a long journey. My family is very friendly and they are looking forward to meeting you. You don't have to worry about food because my mother is a great cook.\n\nMoreover, my house is close to the city centre, so it is easy to visit museums, parks and markets. I can also show you around at weekends.\n\nPlease let me know when you will arrive, and I will pick you up at the station. I can't wait to see you!\n\nBest wishes,\nMai"
    },
    "sample2": {
      "title": "Bài mẫu 2: Lời mời về thăm Phú Hòa (Phan Tấn Kiệt)",
      "content": "Dear Tom,\n\nHow are you doing? I was thrilled to hear that you are planning to travel to my province next month. I would be delighted to invite you to stay at my home in Phu Hoa during your holiday.\n\nOur house is very spacious and peaceful, with a spare bedroom and a cool front garden. My parents and my brothers are warm, hospitable people and would love to welcome you. My mother cooks fantastic local dishes, so you will definitely enjoy our home-cooked meals.\n\nAt the weekend, I can take you on a cycling tour around our beautiful countryside, visit the local river and explore the city center.\n\nPlease let me know your arrival schedule so I can come and pick you up at the station.\n\nWarm regards,\nPhan Tan Kiet"
    }
  },
  "speakingCard": {
    "cardTitle": "SPEAKING CARD No.8: Talk about your favourite season in the year",
    "cardSubtitle": "Nói về mùa trong năm mà bạn yêu thích nhất",
    "questions": [
      {
        "q": "How many seasons are there in your region?",
        "vi": "Có bao nhiêu mùa trong năm ở vùng của bạn?"
      },
      {
        "q": "What is your favourite season and when does it come?",
        "vi": "Mùa yêu thích của bạn là mùa nào và nó đến vào khoảng thời gian nào?"
      },
      {
        "q": "Why do you like it?",
        "vi": "Tại sao bạn lại yêu thích mùa đó?"
      },
      {
        "q": "What do you like doing in this season?",
        "vi": "Bạn thích làm những hoạt động gì trong mùa này?"
      }
    ],
    "sampleAnswers": [
      {
        "speaker": "Bài mẫu 1 (Theo giáo trình - Mùa xuân)",
        "textEn": "In my region there are four seasons in a year: spring, summer, autumn and winter. My favourite season is spring, which usually comes from February to April. I like spring because the weather is mild and fresh. It is not too hot or too cold, and flowers are blooming everywhere. Spring is also the time of Tet holiday, when my whole family gets together. In this season, I often go to the park with my friends, take photos of beautiful flowers and visit my grandparents. Spring always makes me feel happy and full of energy.",
        "textVi": "Ở vùng của tôi có bốn mùa trong một năm: mùa xuân, mùa hạ, mùa thu và mùa đông. Mùa yêu thích nhất của tôi là mùa xuân, thường kéo dài từ tháng Hai đến tháng Tư. Tôi thích mùa xuân vì thời tiết rất ôn hòa và mát mẻ. Trời không quá nóng cũng không quá lạnh, và muôn hoa đua nở khắp nơi. Mùa xuân cũng là dịp Tết cổ truyền, khi cả gia đình tôi được sum họp bên nhau. Vào mùa này, tôi thường cùng bạn bè ra công viên, chụp ảnh các loài hoa đẹp và đi chúc tết ông bà. Mùa xuân luôn mang lại cho tôi cảm giác hạnh phúc và ngập tràn năng lượng."
      },
      {
        "speaker": "Bài mẫu 2 (Theo ngữ cảnh Phú Hòa - Phan Tấn Kiệt)",
        "textEn": "In my province of Phu Yen, the climate has two distinct seasons: the dry season and the rainy season. My favourite time of year is the early dry season from January to April, which feels like a fresh and sunny spring. I love this season because the weather is pleasantly sunny with cool coastal breezes, making outdoor activities wonderful. During this time, I enjoy going cycling around the quiet countryside roads, spending time drawing landscapes, and gathering with my family during the traditional Tet holiday. The mild sunshine and blooming flowers always bring a refreshing start to the year.",
        "textVi": "Tại tỉnh Phú Yên quê tôi, khí hậu chia làm hai mùa rõ rệt: mùa khô và mùa mưa. Khoảng thời gian tôi yêu thích nhất trong năm là đầu mùa khô từ tháng Giêng đến tháng Tư, mang lại cảm giác tươi mới và ngập tràn ánh nắng như mùa xuân. Tôi yêu thích khoảng thời gian này vì thời tiết nắng ấm dễ chịu cùng những làn gió biển mát lành, rất thuận tiện cho các hoạt động ngoài trời. Trong mùa này, tôi thích đạp xe quanh những con đường làng yên bình, dành thời gian vẽ tranh phong cảnh và quây quần bên gia đình trong dịp Tết cổ truyền. Ánh nắng dịu nhẹ và hoa lá khoe sắc luôn mang lại một khởi đầu tươi mới cho cả năm."
      }
    ]
  },
  "listeningPartA": [
    {
      "id": "t8_l1",
      "number": 1,
      "question": "When will Jack's mum pick him up?",
      "vietnameseTranslation": "Mẹ của Jack sẽ đến đón cậu ấy vào lúc mấy giờ?",
      "image": "images/listening_topic8/q1.jpg",
      "options": [
        {
          "key": "A",
          "text": "5:30 (Half past five)",
          "vietnameseSub": "5 giờ 30"
        },
        {
          "key": "B",
          "text": "6:00 (Six o'clock)",
          "vietnameseSub": "6 giờ đúng"
        },
        {
          "key": "C",
          "text": "7:00 (Seven o'clock)",
          "vietnameseSub": "7 giờ đúng"
        }
      ],
      "correctAnswer": "B",
      "suggestedAnswer": "B",
      "transcript": "Jack: Mum, are you still picking me up from football practice today?\nMum: Yes, Jack. What time does it finish? Half past five, isn't it?\nJack: Well, the game finishes at 5.30, but then we have a team meeting with the coach for half an hour until six, and after that we need to shower and pack our kit, so maybe seven?\nMum: Seven is too late because I have to be at your aunt's by then. I'll arrive right when your meeting ends at six o'clock, and you can change quickly at home.\nJack: Okay, see you at six then!",
      "vietnameseTranscript": "Jack: Mẹ ơi, hôm nay mẹ vẫn đến đón con sau buổi tập bóng đá chứ ạ?\nMẹ: Ừ Jack. Mấy giờ thì buổi tập kết thúc con nhỉ? 5 giờ rưỡi đúng không?\nJack: Dạ, trận đấu kết thúc lúc 5:30, nhưng sau đó tụi con có buổi họp đội với huấn luyện viên khoảng nửa tiếng đến 6 giờ, rồi tụi con cần tắm và thu dọn đồ đạc, nên chắc 7 giờ mẹ nhỉ?\nMẹ: 7 giờ thì muộn quá vì lúc đó mẹ phải sang nhà dì rồi. Mẹ sẽ đến ngay khi buổi họp kết thúc lúc 6 giờ đúng, rồi về nhà con thay đồ nhanh sau nhé.\nJack: Dạ vâng, hẹn gặp mẹ lúc 6 giờ ạ!",
      "explanation": "Đáp án đúng là B (6 giờ đúng - 6:00). Trận đấu xong lúc 5:30 (A), họp đội đến 6:00, và người mẹ thống nhất sẽ đón Jack lúc 6:00 (B) chứ không đợi đến 7:00 (C)."
    },
    {
      "id": "t8_l2",
      "number": 2,
      "question": "Which postcard will they send?",
      "vietnameseTranslation": "Họ sẽ quyết định gửi tấm bưu thiếp nào?",
      "image": "images/listening_topic8/q2.jpg",
      "options": [
        {
          "key": "A",
          "text": "Postcard with a lake, boat and cottages",
          "vietnameseSub": "Bưu thiếp cảnh hồ nước, thuyền và làng mạc"
        },
        {
          "key": "B",
          "text": "Postcard with a mountain peak and bright sun",
          "vietnameseSub": "Bưu thiếp đỉnh núi và ánh mặt trời rực rỡ"
        },
        {
          "key": "C",
          "text": "Postcard with a traditional cottage",
          "vietnameseSub": "Bưu thiếp ngôi nhà mái tranh truyền thống"
        }
      ],
      "correctAnswer": "B",
      "suggestedAnswer": "B",
      "transcript": "Girl: Look at these postcards of the holiday, Peter. Which one shall we send to Auntie Mary?\nPeter: Well, she likes the countryside. What about this one with the lake and the sailing boat?\nGirl: It's nice, but it's very cloudy in the picture. And this one with the cottage is a bit boring. I think this one with the high mountain and the sun shining brightly through the clouds is the most dramatic.\nPeter: Yes, you're right. She'll love that one with the mountain peaks. Let's get that one.",
      "vietnameseTranscript": "Cô gái: Nhìn những tấm bưu thiếp kỳ nghỉ này này Peter. Tụi mình nên gửi tấm nào cho dì Mary nhỉ?\nPeter: À, dì ấy thích vùng nông thôn. Tấm có cảnh hồ nước và thuyền buồm này thì sao?\nCô gái: Đẹp đấy, nhưng trong hình trời nhiều mây quá. Còn tấm chụp ngôi nhà tranh kia thì hơi đơn điệu. Em thấy tấm có ngọn núi cao với ánh mặt trời tỏa sáng rực rỡ qua những đám mây này là ấn tượng nhất.\nPeter: Ừ, em nói đúng đấy. Dì ấy chắc chắn sẽ rất thích tấm có đỉnh núi đó. Tụi mình lấy tấm này đi.",
      "explanation": "Đáp án đúng là B (bưu thiếp có ngọn núi và mặt trời). Tấm hồ nước (A) trời quá nhiều mây, tấm ngôi nhà tranh (C) hơi đơn điệu, họ quyết định chọn tấm chụp ngọn núi cao ngập tràn ánh nắng (B)."
    },
    {
      "id": "t8_l3",
      "number": 3,
      "question": "What do they decide to buy?",
      "vietnameseTranslation": "Họ quyết định mua món đồ ăn ngọt nào cho buổi dã ngoại?",
      "image": "images/listening_topic8/q3.jpg",
      "options": [
        {
          "key": "A",
          "text": "A packet of biscuits",
          "vietnameseSub": "Gói bánh quy"
        },
        {
          "key": "B",
          "text": "A round cake",
          "vietnameseSub": "Chiếc bánh kem tròn"
        },
        {
          "key": "C",
          "text": "A tub of ice cream",
          "vietnameseSub": "Hộp kem"
        }
      ],
      "correctAnswer": "A",
      "suggestedAnswer": "A",
      "transcript": "Boy: We need to choose something sweet for the picnic, Sarah. What about an ice cream? There's a big tub in the freezer.\nSarah: Ice cream will just melt before we even get to the park. Look, there's a delicious chocolate cake over there.\nBoy: Yes, but cutting cake in the park without plates is really messy. Why don't we get this big packet of biscuits? They're easy to share and won't make any mess.\nSarah: Great idea, let's take the biscuits then.",
      "vietnameseTranscript": "Chàng trai: Tụi mình cần chọn món gì đó ngọt ngọt cho buổi dã ngoại, Sarah. Ăn kem nhé? Trong tủ đông có hộp kem to lắm.\nSarah: Kem sẽ tan chảy hết trước khi tụi mình tới được công viên đấy. Nhìn kìa, đằng kia có chiếc bánh sô-cô-la trông ngon tuyệt.\nChàng trai: Ừ, nhưng cắt bánh kem trong công viên mà không có đĩa thì bừa bộn và dính tay lắm. Hay tụi mình lấy gói bánh quy to này đi? Dễ chia nhau ăn mà lại sạch sẽ gọn gàng.\nSarah: Ý kiến tuyệt vời, vậy tụi mình lấy bánh quy nhé.",
      "explanation": "Đáp án đúng là A (gói bánh quy - a packet of biscuits). Kem (C) sợ bị tan chảy, bánh kem (B) khó cắt khi ra ngoài công viên, nên hai bạn thống nhất chọn mua bánh quy (A)."
    },
    {
      "id": "t8_l4",
      "number": 4,
      "question": "What has the girl forgotten to bring?",
      "vietnameseTranslation": "Cô gái đã để quên món đồ gì ở nhà?",
      "image": "images/listening_topic8/q4.jpg",
      "options": [
        {
          "key": "A",
          "text": "Her mobile phone",
          "vietnameseSub": "Điện thoại di động"
        },
        {
          "key": "B",
          "text": "Her pencil case",
          "vietnameseSub": "Hộp bút / túi đựng bút"
        },
        {
          "key": "C",
          "text": "Her revision notes / papers",
          "vietnameseSub": "Tài liệu / vở ghi chép ôn tập"
        }
      ],
      "correctAnswer": "B",
      "suggestedAnswer": "B",
      "transcript": "Boy: Have you got everything we need for the revision class, Emma?\nEmma: Let me check my bag. I've got all my revision sheets and notes here, and my mobile phone is in my pocket in case Mum calls. Oh no, I can't find my pencil case! I must have left all my pens and pencils on the study desk at home!\nBoy: Don't worry, you can borrow a couple of mine.\nEmma: Thanks so much!",
      "vietnameseTranscript": "Chàng trai: Cậu đã mang đủ đồ cho buổi học ôn tập chưa, Emma?\nEmma: Để tớ kiểm tra cặp đã. Tớ có đầy đủ tài liệu ôn tập và giấy ghi chú ở đây rồi, điện thoại di động thì ở trong túi áo phòng khi mẹ gọi. Ôi không, tớ không tìm thấy hộp bút đâu cả! Chắc chắn là tớ đã để quên bút viết trên bàn học ở nhà rồi!\nChàng trai: Đừng lo, cậu có thể mượn vài cây bút của tớ mà.\nEmma: Cảm ơn cậu nhiều nhé!",
      "explanation": "Đáp án đúng là B (hộp bút - pencil case). Giấy tài liệu (C) cô gái đã mang trong cặp, điện thoại (A) để trong túi áo, chỉ có hộp bút (B) là bị để quên ở nhà."
    },
    {
      "id": "t8_l5",
      "number": 5,
      "question": "How does the man want his son to help him?",
      "vietnameseTranslation": "Người cha muốn cậu con trai giúp đỡ mình việc gì?",
      "image": "images/listening_topic8/q5.jpg",
      "options": [
        {
          "key": "A",
          "text": "Cleaning the window / wall",
          "vietnameseSub": "Lau cửa sổ / tường nhà"
        },
        {
          "key": "B",
          "text": "Driving in the car with a ladder on top",
          "vietnameseSub": "Chở thang bằng ô tô"
        },
        {
          "key": "C",
          "text": "Carrying a heavy ladder together",
          "vietnameseSub": "Cùng nhau khiêng chiếc thang nặng"
        }
      ],
      "correctAnswer": "C",
      "suggestedAnswer": "C",
      "transcript": "Father: Tom, are you free for a few minutes? I could really do with a hand.\nTom: Sure, Dad. Are we washing the car now? I can get the bucket and sponge.\nFather: No, that can wait until tomorrow. And we're not taking the car out either. I need to fix the gutter above the front window, and the wooden ladder is too heavy and awkward for me to carry around to the front of the house on my own. Could you take the other end and help me carry it round?\nTom: Sure, no problem, Dad.",
      "vietnameseTranscript": "Người cha: Tom, con có rảnh vài phút không? Bố rất cần con giúp một tay đây.\nTom: Dạ được chứ bố. Bố con mình rửa xe bây giờ ạ? Con đi lấy xô và miếng bọt biển nhé.\nNgười cha: Không, việc đó để ngày mai cũng được. Bố con mình cũng không lái xe đi đâu cả. Bố cần sửa cái máng xối phía trên cửa sổ trước nhà, mà cái thang gỗ này nặng và cồng kềnh quá bố không tự khiêng vòng ra trước nhà một mình được. Con cầm đầu bên kia và phụ bố khiêng nó qua nhé?\nTom: Dạ vâng, không có gì đâu bố.",
      "explanation": "Đáp án đúng là C (hai bố con cùng khiêng chiếc thang - carrying a ladder together). Người cha không rửa xe (A) hay đi ô tô (B), mà nhờ con trai giúp khiêng chiếc thang gỗ nặng ra phía trước nhà (C)."
    },
    {
      "id": "t8_l6",
      "number": 6,
      "question": "Which TV programme is on at nine o'clock tonight?",
      "vietnameseTranslation": "Chương trình truyền hình nào sẽ được phát sóng vào lúc 9 giờ tối nay?",
      "image": "images/listening_topic8/q6.jpg",
      "options": [
        {
          "key": "A",
          "text": "Football match",
          "vietnameseSub": "Trận đấu bóng đá"
        },
        {
          "key": "B",
          "text": "Nature documentary about sharks",
          "vietnameseSub": "Phim tài liệu thế giới tự nhiên về loài cá mập"
        },
        {
          "key": "C",
          "text": "Superhero adventure movie",
          "vietnameseSub": "Bộ phim phiêu lưu về siêu nhân"
        }
      ],
      "correctAnswer": "C",
      "suggestedAnswer": "C",
      "transcript": "Woman: What's on television tonight, David?\nMan: Well, at eight o'clock there's that wildlife documentary about sharks in the Pacific Ocean. Then at nine o'clock there's the superhero adventure film you wanted to see.\nWoman: Oh, what about the big football match?\nMan: That doesn't kick off until ten past ten tonight.\nWoman: Perfect, so we can watch the film at nine.",
      "vietnameseTranscript": "Người phụ nữ: Tối nay tivi có chương trình gì thế David?\nNgười đàn ông: À, lúc 8 giờ có bộ phim tài liệu về thế giới hoang dã nói về loài cá mập ở Thái Bình Dương. Sau đó vào lúc 9 giờ đúng là bộ phim phiêu lưu siêu anh hùng mà em muốn xem đấy.\nNgười phụ nữ: Ồ, thế còn trận bóng đá lớn thì sao anh?\nNgười đàn ông: Trận đó mãi đến 10 giờ 10 tối nay mới bắt đầu cơ.\nNgười phụ nữ: Tuyệt quá, vậy tụi mình có thể xem bộ phim lúc 9 giờ.",
      "explanation": "Đáp án đúng là C (phim siêu anh hùng - superhero movie). Phim tài liệu cá mập (B) chiếu lúc 8 giờ, trận bóng đá (A) chiếu lúc 10:10, chỉ có phim siêu anh hùng (C) là chiếu lúc 9 giờ tối."
    },
    {
      "id": "t8_l7",
      "number": 7,
      "question": "What will the boy do first?",
      "vietnameseTranslation": "Cậu bé sẽ làm việc gì đầu tiên?",
      "image": "images/listening_topic8/q7.jpg",
      "options": [
        {
          "key": "A",
          "text": "Go to the library to study and return books",
          "vietnameseSub": "Đến thư viện trả sách và làm bài tập"
        },
        {
          "key": "B",
          "text": "Play table tennis at the club",
          "vietnameseSub": "Chơi bóng bàn ở câu lạc bộ"
        },
        {
          "key": "C",
          "text": "Fix the front wheel of the bicycle",
          "vietnameseSub": "Sửa bánh trước xe đạp"
        }
      ],
      "correctAnswer": "A",
      "suggestedAnswer": "A",
      "transcript": "Girl: Hi Mark! Are you coming to play table tennis at the youth club this afternoon?\nMark: I'd love to, but I've promised to help my brother fix the front wheel on his bicycle first.\nGirl: Oh, is that going to take long?\nMark: Actually, before I do any of that, I have to go to the school library to return these three books and finish writing my history project on the computer. I'll do that right now, then fix the bike, and then join you for table tennis.\nGirl: Okay, see you later at the club!",
      "vietnameseTranscript": "Cô gái: Chào Mark! Chiều nay cậu có đến câu lạc bộ thanh thiếu niên chơi bóng bàn không?\nMark: Tớ thích lắm, nhưng tớ đã lỡ hứa giúp em trai sửa bánh trước xe đạp trước rồi.\nCô gái: Ồ, việc đó có mất nhiều thời gian không?\nMark: Thật ra, trước khi làm bất cứ việc gì trong số đó, tớ phải đến thư viện trường để trả 3 cuốn sách này và hoàn thành bài tập lịch sử trên máy tính đã. Tớ sẽ làm việc đó ngay bây giờ, sau đó sửa xe đạp, rồi đến chơi bóng bàn với các cậu sau.\nCô gái: Được rồi, hẹn gặp cậu ở câu lạc bộ sau nhé!",
      "explanation": "Đáp án đúng là A (đến thư viện - go to the library). Cậu bé dự định chơi bóng bàn (B) sau cùng, trước đó sửa xe đạp (C), nhưng việc đầu tiên cậu làm ngay bây giờ là đến thư viện trả sách và làm bài lịch sử (A)."
    }
  ],
  "listeningPartB": {
    "title": "THE GOOD FOOD SHOW",
    "intro": "Listen to the announcement about The Good Food Show at the Capital Exhibition Centre and fill in the missing information.",
    "vietnameseTranslation": "Nghe đoạn thông tin giới thiệu về Triển lãm Ẩm thực The Good Food Show tại Trung tâm Triển lãm Capital và điền thông tin còn thiếu vào 5 chỗ trống.",
    "image": "images/listening_topic8/part_b.jpg",
    "transcript": "Announcer: Welcome to this year's Good Food Show, here at the Capital Exhibition Centre! We have a fantastic programme of events and demonstrations lined up for all our visitors.\nFirst of all, on the main stage at 11 am, celebrity baker Jane Adams will be presenting and signing copies of her brand-new book about making cakes. If you want to master delicious sponges and pastries, don't miss it!\nNext, at the fish pavilion, experienced chefs will be giving expert advice on how to choose and buy fresh fish at your local market.\nAt 1.30 pm in the demonstration kitchen, chef Marco will show you how to prepare a delicious and healthy three-course lunch using just fresh vegetables. You will be amazed at what you can create without any meat!\nFor those with a sweet tooth, head over to the pastry section at 3 pm to learn how to make a scrumptious fruit dessert in less than 15 minutes.\nFinally, take a stroll around the international food hall, where you can sample delicacies from over thirty countries. This year, the dishes and maple treats from Canada come specially recommended by our critics.\nEnjoy your visit to the Good Food Show!",
    "vietnameseTranscript": "Người thông báo: Chào mừng quý vị đến với Triển lãm Ẩm thực The Good Food Show năm nay tại Trung tâm Triển lãm Capital! Chúng tôi đã chuẩn bị một chuỗi các sự kiện và buổi trình diễn tuyệt vời dành cho tất cả quý khách tham quan.\nTrước hết, trên sân khấu chính lúc 11 giờ sáng, chuyên gia làm bánh nổi tiếng Jane Adams sẽ giới thiệu và ký tặng cuốn sách mới nhất của cô về cách làm các loại bánh ngọt (cakes). Nếu bạn muốn làm chủ kỹ thuật làm bánh xốp và bánh nướng thơm ngon, đừng bỏ lỡ nhé!\nTiếp theo, tại gian hàng thủy hải sản, các đầu bếp giàu kinh nghiệm sẽ đưa ra lời khuyên chuyên môn về cách chọn và mua cá tươi (fresh fish) tại chợ địa phương.\nVào lúc 1 giờ 30 chiều tại khu bếp biểu diễn, đầu bếp Marco sẽ hướng dẫn cách chuẩn bị bữa trưa 3 món thơm ngon và bổ dưỡng chỉ với các loại rau củ (vegetables). Bạn sẽ bất ngờ với những món ăn tuyệt hảo không cần đến thịt!\nDành cho những ai thích đồ ngọt, hãy ghé khu bánh ngọt lúc 3 giờ chiều để học cách làm món tráng miệng trái cây hảo hạng trong vòng chưa đầy 15 phút (15 minutes).\nCuối cùng, hãy dạo quanh sảnh ẩm thực quốc tế, nơi bạn có thể thưởng thức đặc sản từ hơn 30 quốc gia. Năm nay, các món ăn đặc sắc đến từ Canada được giới phê bình ẩm thực đặc biệt khuyên dùng.\nChúc quý vị có một chuyến tham quan đầy thú vị tại The Good Food Show!",
    "blanks": [
      {
        "blankIndex": 1,
        "label": "Buy Jane Adams' new book about making (1) __________",
        "promptText": "making",
        "acceptableAnswers": [
          "cakes",
          "cake"
        ],
        "hint": "Các loại bánh ngọt (cakes)",
        "explanation": "Trong bài nói: 'Jane Adams will be presenting and signing copies of her brand-new book about making cakes.' (cuốn sách mới về cách làm bánh ngọt)."
      },
      {
        "blankIndex": 2,
        "label": "Get advice about buying (2) __________",
        "promptText": "buying",
        "acceptableAnswers": [
          "fresh fish",
          "fish"
        ],
        "hint": "Cá tươi (fresh fish)",
        "explanation": "Trong bài nói: '...giving expert advice on how to choose and buy fresh fish at your local market.' (lời khuyên về cách mua cá tươi)."
      },
      {
        "blankIndex": 3,
        "label": "Watch how to cook a lunch just with (3) __________",
        "promptText": "just with",
        "acceptableAnswers": [
          "vegetables",
          "vegetable",
          "fresh vegetables"
        ],
        "hint": "Rau củ (vegetables)",
        "explanation": "Trong bài nói: '...prepare a delicious and healthy three-course lunch using just fresh vegetables.' (nấu bữa trưa chỉ với rau củ)."
      },
      {
        "blankIndex": 4,
        "label": "Learn how to make a dessert in less than (4) __________",
        "promptText": "less than",
        "acceptableAnswers": [
          "15 minutes",
          "15 mins",
          "15 minute",
          "15"
        ],
        "hint": "15 phút (15 minutes)",
        "explanation": "Trong bài nói: '...learn how to make a scrumptious fruit dessert in less than 15 minutes.' (làm món tráng miệng trong vòng chưa đầy 15 phút)."
      },
      {
        "blankIndex": 5,
        "label": "Taste food from many different countries – the food from (5) __________ is specially recommended.",
        "promptText": "food from",
        "acceptableAnswers": [
          "Canada",
          "canada"
        ],
        "hint": "Nước Canada (Canada)",
        "explanation": "Trong bài nói: 'This year, the dishes and maple treats from Canada come specially recommended...' (món ăn từ Canada được đặc biệt khuyên dùng)."
      }
    ]
  }
};

if (typeof window !== 'undefined') {
  window.EXAM_DATA_TOPIC8 = EXAM_DATA_TOPIC8;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EXAM_DATA_TOPIC8;
}
