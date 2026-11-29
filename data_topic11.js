// TOPIC 11: ENVIRONMENT - Dữ liệu đề thi và tài liệu học tập
// Được đồng bộ tự động chuẩn theo giáo trình Đại học Xây dựng Miền Trung
const EXAM_DATA_TOPIC11 = {
  "topicId": "topic11",
  "topicTitle": "TOPIC 11: ENVIRONMENT",
  "topicSubtitle": "Môi trường & Biến đổi khí hậu (Liên từ chỉ nguyên nhân/kết quả/nhượng bộ, Đọc hiểu Các loại ô nhiễm & Chiến dịch cấm xe trong thành phố, Thư về vấn nạn rác thải nhựa)",
  "vocabulary": [
    {
      "word": "exhaust fumes",
      "ipa": "/ɪɡˈzɔːst fjuːmz/",
      "pos": "n. phr.",
      "meaning": "khói thải độc hại từ xe cộ",
      "example": "Harmful exhaust fumes emitted by older cars destroy the protective ozone layer."
    },
    {
      "word": "ozone layer",
      "ipa": "/ˈəʊzəʊn ˌleɪə(r)/",
      "pos": "n. phr.",
      "meaning": "tầng ô-dôn bảo vệ Trái Đất",
      "example": "The ozone layer shields all living creatures from ultraviolet solar radiation."
    },
    {
      "word": "raw sewage",
      "ipa": "/rɔː ˈsuːɪdʒ/",
      "pos": "n. phr.",
      "meaning": "nước thải sinh hoạt chưa qua xử lý",
      "example": "Discharging raw sewage directly into the local river poisons aquatic life."
    },
    {
      "word": "fossil fuel",
      "ipa": "/ˈfɒsl fjuːəl/",
      "pos": "n. phr.",
      "meaning": "nhiên liệu hóa thạch (than đá, dầu mỏ)",
      "example": "Burning fossil fuels accelerates global warming and atmospheric pollution."
    },
    {
      "word": "pesticide",
      "ipa": "/ˈpestɪsaɪd/",
      "pos": "n.",
      "meaning": "thuốc trừ sâu hóa học",
      "example": "Excessive use of agricultural pesticides contaminates farmland soil and groundwater."
    },
    {
      "word": "cut down",
      "ipa": "/kʌt daʊn/",
      "pos": "phrasal v.",
      "meaning": "đốn hạ, chặt hạ (cây cối, rừng)",
      "example": "Illegal loggers cut down massive areas of primary rainforest every single month."
    },
    {
      "word": "use up",
      "ipa": "/juːz ʌp/",
      "pos": "phrasal v.",
      "meaning": "dùng hết sạch, làm cạn kiệt",
      "example": "We must switch to renewable solar power before we completely use up fossil reserves."
    },
    {
      "word": "die out",
      "ipa": "/daɪ aʊt/",
      "pos": "phrasal v.",
      "meaning": "chết dần, tuyệt chủng hoàn toàn",
      "example": "Rare wildlife species will die out if their natural habitats continue to be destroyed."
    },
    {
      "word": "habitat",
      "ipa": "/ˈhæbɪtæt/",
      "pos": "n.",
      "meaning": "môi trường sống tự nhiên",
      "example": "Deforestation leaves native tigers and wild elephants without an adequate habitat."
    },
    {
      "word": "chemical",
      "ipa": "/ˈkemɪkl/",
      "pos": "n.",
      "meaning": "hóa chất",
      "example": "A toxic chemical utilized in industrial plastic manufacturing poses serious health hazards."
    },
    {
      "word": "polluted",
      "ipa": "/pəˈluːtɪd/",
      "pos": "adj.",
      "meaning": "bị ô nhiễm",
      "example": "Residents living in polluted metropolitan zones suffer higher rates of respiratory disease."
    },
    {
      "word": "contamination",
      "ipa": "/kənˌtæmɪˈneɪʃn/",
      "pos": "n.",
      "meaning": "sự làm nhiễm độc, sự ô nhiễm",
      "example": "Industrial leakage leads to catastrophic chemical contamination of river basins."
    },
    {
      "word": "inhabitant",
      "ipa": "/ɪnˈhæbɪtənt/",
      "pos": "n.",
      "meaning": "cư dân sinh sống, sinh vật quần cư",
      "example": "Severe water pollution directly threatens the health of all river basin inhabitants."
    },
    {
      "word": "emission",
      "ipa": "/ɪˈmɪʃn/",
      "pos": "n.",
      "meaning": "sự phát thải, lượng khí thải",
      "example": "Strict national regulations aim to reduce vehicle exhaust emissions by fifty percent."
    },
    {
      "word": "leakage",
      "ipa": "/ˈliːkɪdʒ/",
      "pos": "n.",
      "meaning": "sự rò rỉ (hóa chất, dầu mỏ)",
      "example": "An accidental leakage from the underground chemical storage tank poisoned the well water."
    },
    {
      "word": "oil spill",
      "ipa": "/ˈɔɪl spɪl/",
      "pos": "n. phr.",
      "meaning": "sự cố tràn dầu trên biển/sông",
      "example": "The massive tanker oil spill coated coastal beaches in thick black sludge."
    },
    {
      "word": "extinct",
      "ipa": "/ɪkˈstɪŋkt/",
      "pos": "adj.",
      "meaning": "tuyệt chủng",
      "example": "Several vulnerable bird species have become completely extinct due to climate shifts."
    },
    {
      "word": "ban",
      "ipa": "/bæn/",
      "pos": "v.",
      "meaning": "cấm đoán, ban lệnh cấm",
      "example": "Environmentalists advocate that diesel cars should be banned from historic city centers."
    },
    {
      "word": "unbearable",
      "ipa": "/ʌnˈbeərəbl/",
      "pos": "adj.",
      "meaning": "không thể chịu đựng nổi",
      "example": "During summer rush hours, traffic noise and exhaust stench become totally unbearable."
    },
    {
      "word": "at risk",
      "ipa": "/æt rɪsk/",
      "pos": "idiom",
      "meaning": "gặp nguy hiểm, chịu rủi ro cao",
      "example": "Pedestrians trying to cross unmanaged intersections are constantly at risk."
    },
    {
      "word": "face up to",
      "ipa": "/feɪs ʌp tuː/",
      "pos": "phrasal v.",
      "meaning": "dũng cảm đối mặt với thực tế",
      "example": "City administrators must face up to the escalating traffic and smog crisis."
    },
    {
      "word": "demonstration",
      "ipa": "/ˌdemənˈstreɪʃn/",
      "pos": "n.",
      "meaning": "cuộc biểu tình, tuần hành tuần lễ",
      "example": "Youth activists held a peaceful demonstration in front of city hall demanding clean air."
    },
    {
      "word": "plastic waste",
      "ipa": "/ˈplæstɪk weɪst/",
      "pos": "n. phr.",
      "meaning": "rác thải nhựa khó phân hủy",
      "example": "Non-biodegradable plastic waste clogs stormwater canals and litters coastal beaches."
    },
    {
      "word": "clean-up",
      "ipa": "/ˈkliːn ʌp/",
      "pos": "n.",
      "meaning": "chiến dịch dọn vệ sinh môi trường",
      "example": "Community volunteers organized a weekend beach clean-up to collect plastic bags."
    }
  ],
  "vocabularyQuestions": [
    {
      "id": "t11_v1",
      "number": 1,
      "section": "vocab",
      "question": "The car ______ destroy the ozone layer which protects the Earth from the dangerous light of the Sun.",
      "vietnameseTranslation": "Khí thải xe ô tô phá hủy tầng ô-dôn, tấm lá chắn bảo vệ Trái Đất khỏi những tia sáng nguy hiểm của Mặt Trời.",
      "options": [
        {
          "key": "A",
          "text": "exhaust fumes",
          "vietnameseSub": "khói thải xe cộ (đúng)"
        },
        {
          "key": "B",
          "text": "raw sewages",
          "vietnameseSub": "nước thải chưa xử lý"
        },
        {
          "key": "C",
          "text": "fossil fuels",
          "vietnameseSub": "nhiên liệu hóa thạch"
        },
        {
          "key": "D",
          "text": "pesticides",
          "vietnameseSub": "thuốc trừ sâu"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. exhaust fumes. Cụm từ \"car exhaust fumes\" (khí thải xe hơi) thải ra các khí nhà kính phá hủy tầng ô-dôn."
    },
    {
      "id": "t11_v2",
      "number": 2,
      "section": "vocab",
      "question": "Over time, humans have ______ or damaged at least 75% of the world's forests.",
      "vietnameseTranslation": "Theo thời gian, con người đã chặt phá hoặc làm tổn hại ít nhất 75% diện tích rừng trên thế giới.",
      "options": [
        {
          "key": "A",
          "text": "recycled",
          "vietnameseSub": "tái chế"
        },
        {
          "key": "B",
          "text": "dumped",
          "vietnameseSub": "vứt bỏ rác"
        },
        {
          "key": "C",
          "text": "cut down",
          "vietnameseSub": "đốn hạ, chặt phá (rừng - đúng)"
        },
        {
          "key": "D",
          "text": "conserved",
          "vietnameseSub": "bảo tồn"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. cut down. Cụm \"cut down forests\" chỉ hành động chặt đốn phá rừng."
    },
    {
      "id": "t11_v3",
      "number": 3,
      "section": "vocab",
      "question": "We can also look for different natural resources to use so that we don't ______ one kind.",
      "vietnameseTranslation": "Chúng ta cũng có thể tìm kiếm các nguồn tài nguyên thiên nhiên khác nhau để sử dụng nhằm không làm cạn kiệt một loại duy nhất.",
      "options": [
        {
          "key": "A",
          "text": "recycle",
          "vietnameseSub": "tái chế"
        },
        {
          "key": "B",
          "text": "use up",
          "vietnameseSub": "dùng hết sạch, cạn kiệt (đúng)"
        },
        {
          "key": "C",
          "text": "die out",
          "vietnameseSub": "tuyệt chủng"
        },
        {
          "key": "D",
          "text": "dry up",
          "vietnameseSub": "khô cạn nước"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. use up. Cụm động từ \"use up something\" nghĩa là dùng cạn kiệt, xài hết nhẵn một nguồn tài nguyên nào đó."
    },
    {
      "id": "t11_v4",
      "number": 4,
      "section": "vocab",
      "question": "Tigers have a huge habitat ______ they are able to adapt to different types of environments.",
      "vietnameseTranslation": "Loài hổ có môi trường sống rất rộng lớn bởi vì chúng có khả năng thích nghi với nhiều kiểu môi trường khác nhau.",
      "options": [
        {
          "key": "A",
          "text": "because",
          "vietnameseSub": "bởi vì (+ mệnh đề nguyên nhân - đúng)"
        },
        {
          "key": "B",
          "text": "but",
          "vietnameseSub": "nhưng"
        },
        {
          "key": "C",
          "text": "although",
          "vietnameseSub": "mặc dù"
        },
        {
          "key": "D",
          "text": "because of",
          "vietnameseSub": "bởi vì (+ cụm danh từ)"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. because. Đằng sau chỗ trống là một mệnh đề hoàn chỉnh \"they are able to adapt...\" nên dùng liên từ \"because\"."
    },
    {
      "id": "t11_v5",
      "number": 5,
      "section": "vocab",
      "question": "A ______ which is used in the manufacture of household products may be associated with an increased risk of heart disease.",
      "vietnameseTranslation": "Một loại hóa chất được sử dụng trong việc sản xuất các sản phẩm gia dụng có thể liên quan đến nguy cơ gia tăng bệnh tim.",
      "options": [
        {
          "key": "A",
          "text": "litter",
          "vietnameseSub": "rác thải bừa bãi"
        },
        {
          "key": "B",
          "text": "bottle bank",
          "vietnameseSub": "thùng thu gom chai lọ tái chế"
        },
        {
          "key": "C",
          "text": "chemical",
          "vietnameseSub": "hóa chất độc hại (đúng)"
        },
        {
          "key": "D",
          "text": "fossil fuel",
          "vietnameseSub": "nhiên liệu hóa thạch"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. chemical. Danh từ \"chemical\" (chất hóa học) dùng trong sản xuất hàng tiêu dùng gia dụng (household products)."
    },
    {
      "id": "t11_v6",
      "number": 6,
      "section": "vocab",
      "question": "Big tobacco companies have known that cigarettes are deadly, ______ for decades the harmful effects of smoking have been their best kept secret.",
      "vietnameseTranslation": "Các tập đoàn thuốc lá lớn đều biết thuốc lá gây chết người, nhưng trong suốt nhiều thập kỷ, tác hại nguy hiểm của việc hút thuốc luôn là bí mật được họ giữ kín nhất.",
      "options": [
        {
          "key": "A",
          "text": "because",
          "vietnameseSub": "bởi vì"
        },
        {
          "key": "B",
          "text": "but",
          "vietnameseSub": "nhưng (liên từ tương phản - đúng)"
        },
        {
          "key": "C",
          "text": "when",
          "vietnameseSub": "khi"
        },
        {
          "key": "D",
          "text": "so",
          "vietnameseSub": "vì vậy"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. but. Hai vế câu mang ý nghĩa tương phản (biết là chết người nhưng vẫn giấu kín bí mật) -> Dùng liên từ \"but\"."
    },
    {
      "id": "t11_v7",
      "number": 7,
      "section": "vocab",
      "question": "______ you're finished using your computer, it's important to turn it off properly to save energy.",
      "vietnameseTranslation": "Khi bạn đã sử dụng máy tính xong, việc tắt máy đúng cách là rất quan trọng để tiết kiệm năng lượng.",
      "options": [
        {
          "key": "A",
          "text": "Before",
          "vietnameseSub": "Trước khi"
        },
        {
          "key": "B",
          "text": "But",
          "vietnameseSub": "Nhưng"
        },
        {
          "key": "C",
          "text": "Due to",
          "vietnameseSub": "Do bởi (+ cụm danh từ)"
        },
        {
          "key": "D",
          "text": "When",
          "vietnameseSub": "Khi mà (+ mệnh đề thời gian - đúng)"
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. When. Mệnh đề chỉ thời gian: \"When you are finished using your computer\" (Khi bạn sử dụng máy tính xong thì tắt đi)."
    },
    {
      "id": "t11_v8",
      "number": 8,
      "section": "vocab",
      "question": "According to a number of studies, health state of the people living in ______ areas, is getting worsened.",
      "vietnameseTranslation": "Theo nhiều nghiên cứu, tình trạng sức khỏe của những người dân sống tại các khu vực bị ô nhiễm đang ngày càng chuyển biến xấu hơn.",
      "options": [
        {
          "key": "A",
          "text": "conserved",
          "vietnameseSub": "được bảo tồn"
        },
        {
          "key": "B",
          "text": "polluted",
          "vietnameseSub": "bị ô nhiễm (polluted areas - đúng)"
        },
        {
          "key": "C",
          "text": "endangered",
          "vietnameseSub": "có nguy cơ tuyệt chủng"
        },
        {
          "key": "D",
          "text": "environmental",
          "vietnameseSub": "thuộc về môi trường"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. polluted. Tính từ \"polluted\" bổ nghĩa cho \"areas\" -> \"polluted areas\" (các vùng bị ô nhiễm môi trường sống)."
    },
    {
      "id": "t11_v9",
      "number": 9,
      "section": "vocab",
      "question": "______ environment, health and sustainability costs, farmers continue to use pesticides to increase quantities.",
      "vietnameseTranslation": "Bất chấp những tổn hại đối với môi trường, sức khỏe và tính bền vững, người nông dân vẫn tiếp tục lạm dụng thuốc trừ sâu để tăng sản lượng.",
      "options": [
        {
          "key": "A",
          "text": "Despite",
          "vietnameseSub": "Bất chấp (+ cụm danh từ - đúng)"
        },
        {
          "key": "B",
          "text": "Even though",
          "vietnameseSub": "Mặc dù (+ mệnh đề)"
        },
        {
          "key": "C",
          "text": "Although",
          "vietnameseSub": "Mặc dù (+ mệnh đề)"
        },
        {
          "key": "D",
          "text": "Because of",
          "vietnameseSub": "Bởi vì"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. Despite. \"environment, health and sustainability costs\" là một cụm danh từ mang nghĩa nhượng bộ (bất chấp tổn thất) -> Chọn \"Despite\"."
    },
    {
      "id": "t11_v10",
      "number": 10,
      "section": "vocab",
      "question": "Every year more and more trees are being cut down for paper; ______, it is everyone's responsibility to reduce the amount of paper that they use and waste.",
      "vietnameseTranslation": "Mỗi năm ngày càng có nhiều cây cối bị chặt hạ để làm giấy; vì vậy, giảm bớt lượng giấy sử dụng và thải bỏ là trách nhiệm của mỗi người.",
      "options": [
        {
          "key": "A",
          "text": "however",
          "vietnameseSub": "tuy nhiên"
        },
        {
          "key": "B",
          "text": "therefore",
          "vietnameseSub": "vì vậy, do đó (trạng từ liên kết hệ quả - đúng)"
        },
        {
          "key": "C",
          "text": "when",
          "vietnameseSub": "khi"
        },
        {
          "key": "D",
          "text": "so",
          "vietnameseSub": "vì thế (không đứng sau dấu chấm phẩy đi kèm dấu phẩy)"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. therefore. Cấu trúc liên kết hai mệnh đề nhân quả độc lập: \"; therefore, \" (chính vì thế, do đó)."
    }
  ],
  "readingSignQuestions": [
    {
      "id": "t11_s1",
      "number": 11,
      "section": "signs",
      "signText": "SAFARI – Hours Open:\n9 A.M. till 5.30 P.M. Weekdays\n9:30 A.M. till 1 P.M. Saturday",
      "vietnameseSignTranslation": "KHU BẢO TỒN HOANG DÃ SAFARI – Giờ mở cửa:\n9:00 sáng đến 5:30 chiều các ngày trong tuần (T2–T6)\n9:30 sáng đến 1:00 chiều thứ Bảy",
      "question": "The safari ______.",
      "options": [
        {
          "key": "A",
          "text": "is open 5 days a week",
          "vietnameseSub": "mở cửa 5 ngày một tuần"
        },
        {
          "key": "B",
          "text": "closes later on Saturday",
          "vietnameseSub": "đóng cửa muộn hơn vào thứ Bảy"
        },
        {
          "key": "C",
          "text": "is not open on Sunday",
          "vietnameseSub": "không mở cửa vào Chủ nhật (đúng)"
        },
        {
          "key": "D",
          "text": "open longer on Saturday",
          "vietnameseSub": "mở cửa lâu hơn vào thứ Bảy"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. is not open on Sunday. Bảng giờ mở cửa chỉ ghi Weekdays (thứ Hai đến thứ Sáu) và Saturday (thứ Bảy), không liệt kê Chủ nhật (Sunday) nghĩa là Chủ nhật đóng cửa nghỉ."
    },
    {
      "id": "t11_s2",
      "number": 12,
      "section": "signs",
      "signText": "DOG MUST BE KEPT ON LEADS",
      "vietnameseSignTranslation": "CHÓ BẮT BUỘC PHẢI ĐƯỢC XÍCH DẮT BẰNG DÂY",
      "question": "Look at the text in the question. What does it say?",
      "options": [
        {
          "key": "A",
          "text": "You can let your dog run away.",
          "vietnameseSub": "Bạn có thể để chó chạy lung tung."
        },
        {
          "key": "B",
          "text": "You must keep your dog under control.",
          "vietnameseSub": "Bạn phải giữ và kiểm soát chó của mình (đúng)."
        },
        {
          "key": "C",
          "text": "You must tie your dog to the post.",
          "vietnameseSub": "Bạn phải cột chặt chó vào cột."
        },
        {
          "key": "D",
          "text": "You cannot bring dog here.",
          "vietnameseSub": "Bạn không được mang chó tới đây."
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. You must keep your dog under control. Biển báo yêu cầu \"DOG MUST BE KEPT ON LEADS\" (phải dắt xích chó) đồng nghĩa với việc luôn kiểm soát thú cưng dưới tầm tay."
    },
    {
      "id": "t11_s3",
      "number": 13,
      "section": "signs",
      "signText": "PLEASE CLEAN UP AFTER YOUR DOG\nMaximum penalty $500",
      "vietnameseSignTranslation": "XIN VUI LÒNG DỌN DẸP SẠCH PHÂN THÚ CƯNG CỦA BẠN\nMức phạt tối đa 500 đô la",
      "question": "Look at the text in the question. What does it say?",
      "options": [
        {
          "key": "A",
          "text": "Your dog mustn't run free here.",
          "vietnameseSub": "Chó không được chạy tự do tại đây."
        },
        {
          "key": "B",
          "text": "If you walk the dog here, you will pay 500 pounds.",
          "vietnameseSub": "Nếu dắt chó đi dạo ở đây bạn phải nộp 500 bảng."
        },
        {
          "key": "C",
          "text": "You have to clean your dog before walking here.",
          "vietnameseSub": "Bạn phải tắm rửa cho chó trước khi đi dạo."
        },
        {
          "key": "D",
          "text": "You can play with your dog here but you must collect your dog's poop.",
          "vietnameseSub": "Bạn có thể chơi với chó ở đây nhưng phải thu dọn phân của chó (đúng)."
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. You can play with your dog here but you must collect your dog's poop. \"Clean up after your dog\" nghĩa là nhặt và dọn sạch phân thú nuôi sau khi đi vệ sinh để giữ gìn vệ sinh chung."
    },
    {
      "id": "t11_s4",
      "number": 14,
      "section": "signs",
      "signText": "NO ACCESS – Tree falling in progress – Monday to Friday",
      "vietnameseSignTranslation": "CẤM VÀO – Đang tiến hành đốn hạ cây nguy hiểm – Từ thứ Hai đến thứ Sáu",
      "question": "Look at the text in the question. What does it say?",
      "options": [
        {
          "key": "A",
          "text": "You are not allowed to enter the forest because of falling trees.",
          "vietnameseSub": "Bạn không được phép đi vào rừng do nguy cơ cây ngã/chặt cây (đúng)."
        },
        {
          "key": "B",
          "text": "You can enter the forest on Thursday.",
          "vietnameseSub": "Bạn có thể vào rừng vào thứ Năm."
        },
        {
          "key": "C",
          "text": "You are not allowed to cut down trees here.",
          "vietnameseSub": "Bạn không được phép tự ý chặt cây ở đây."
        },
        {
          "key": "D",
          "text": "You are allowed to enter but watch out falling trees.",
          "vietnameseSub": "Bạn được phép vào nhưng phải cẩn thận cây đổ."
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. You are not allowed to enter the forest because of falling trees. \"NO ACCESS\" nghĩa là cấm vào hoàn toàn vì khu vực đang đốn ngã cây nguy hiểm."
    },
    {
      "id": "t11_s5",
      "number": 15,
      "section": "signs",
      "signText": "Chemical spraying in progress",
      "vietnameseSignTranslation": "Đang trong quá trình phun xịt hóa chất",
      "question": "Look at the text in the question. What does it say?",
      "options": [
        {
          "key": "A",
          "text": "You must spray chemicals.",
          "vietnameseSub": "Bạn phải phun xịt hóa chất."
        },
        {
          "key": "B",
          "text": "Chemicals are not dangerous here.",
          "vietnameseSub": "Hóa chất ở đây không nguy hiểm."
        },
        {
          "key": "C",
          "text": "Chemicals are being sprayed here.",
          "vietnameseSub": "Khu vực này hiện đang được phun hóa chất (đúng)."
        },
        {
          "key": "D",
          "text": "Chemicals shouldn't been sprayed here",
          "vietnameseSub": "Hóa chất không nên được phun ở đây."
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. Chemicals are being sprayed here. Cụm \"in progress\" (đang được tiến hành) tương đương với thì hiện tại tiếp diễn thể bị động \"are being sprayed\"."
    }
  ],
  "readingPassageBTitle": "POLLUTION: CAUSES AND SEVERE ENVIRONMENTAL EFFECTS",
  "readingPassageBTag": "Passage B: Reading Comprehension",
  "readingTonyPassage": "Pollution is any contamination of the environment which causes harm to the environment or the inhabitants of the environment. There are three main kinds of pollution.\nAir pollution can be caused by liquids, or gases that make the air harmful to breathe. There are two main types of air pollution: primary and secondary. Primary pollutants enter the air directly, like smoke from factories and car exhaust. Secondary pollutants are chemicals that mix together to pollute the air, like mixtures of emissions from vehicles and factory smoke that change to form more dangerous pollutants in the air and sunlight.\nSoil pollution can be caused by pesticides, leakage from chemical tanks, oil spills, and other chemicals which get into the soil by dumping or accidental contamination. Soil pollution can also cause water pollution when underground water becomes contaminated by coming into contact with the polluted soil. Water pollution can be caused by waste products, sewage, oil spills, and litter in streams, rivers, lakes, and oceans. Some scientists believe that water pollution is the largest cause of death and disease in the world, causing about 14,000 deaths in the world each day.\nIt is not possible for anyone to predict the exact timing and effects of global pollution and global climate change brought about by pollution. There is general agreement by scientists that the global climate will continue to change, the intensity of weather effects will continue to increase, and some species of animals will become extinct.",
  "readingTonyTranslation": "Ô nhiễm môi trường là bất kỳ sự nhiễm độc nào gây tổn hại cho môi trường sinh thái hoặc các cư dân sinh sống trong môi trường đó. Có ba loại ô nhiễm chủ yếu.\nÔ nhiễm không khí có thể xuất phát từ chất lỏng hoặc các loại khí thể khiến không khí trở nên độc hại khi hít thở. Ô nhiễm không khí bao gồm hai nhóm chính: chất gây ô nhiễm sơ cấp và thứ cấp. Các chất ô nhiễm sơ cấp đi trực tiếp vào không khí, chẳng hạn như khói từ các nhà máy công nghiệp và khí thải xe cộ. Chất ô nhiễm thứ cấp là những hóa chất phản ứng kết hợp với nhau trong bầu khí quyển, ví dụ như hỗn hợp khí thải xe cộ hòa trộn với khói nhà máy biến đổi dưới ánh nắng mặt trời tạo thành các hợp chất độc hại nguy hiểm hơn.\nÔ nhiễm đất có thể gây ra bởi thuốc trừ sâu nông nghiệp, sự rò rỉ từ các bể chứa hóa chất, sự cố tràn dầu và các chất hóa học khác ngấm vào lòng đất do xả rác bừa bãi hoặc sự cố rò rỉ. Ô nhiễm đất cũng có thể dẫn đến ô nhiễm nguồn nước khi mạch nước ngầm bị nhiễm độc do tiếp xúc trực tiếp với lớp đất ô nhiễm. Ô nhiễm nước sinh ra bởi chất thải công nghiệp, nước cống rãnh, tràn dầu và rác thải xả xuống các dòng suối, sông ngòi, ao hồ và đại dương. Một số nhà khoa học nhận định rằng ô nhiễm nguồn nước là nguyên nhân hàng đầu gây tử vong và dịch bệnh trên thế giới, cướp đi sinh mạng của khoảng 14.000 người mỗi ngày.\nHiện nay con người chưa thể dự báo chính xác thời điểm và mức độ tác động toàn diện của ô nhiễm toàn cầu và biến đổi khí hậu. Tuy nhiên, giới khoa học đều thống nhất rằng khí hậu toàn cầu sẽ tiếp tục biến chuyển khó lường, cường độ của các hiện tượng thời tiết cực đoan sẽ ngày càng dữ dội hơn, và nhiều loài sinh vật sẽ hoàn toàn biến mất khỏi Trái Đất do tuyệt chủng.",
  "readingTonyQuestions": [
    {
      "id": "t11_r1",
      "number": 16,
      "section": "passageB",
      "question": "According to the passage, what is the most suitable title?",
      "options": [
        {
          "key": "A",
          "text": "Solutions to pollution",
          "vietnameseSub": "Các giải pháp đối phó ô nhiễm"
        },
        {
          "key": "B",
          "text": "Environmental issues",
          "vietnameseSub": "Các vấn đề môi trường"
        },
        {
          "key": "C",
          "text": "Causes and effects of pollution",
          "vietnameseSub": "Nguyên nhân và hậu quả của ô nhiễm (đúng)"
        },
        {
          "key": "D",
          "text": "Environmental impacts",
          "vietnameseSub": "Các tác động môi trường"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. Causes and effects of pollution. Xuyên suốt bài viết phân tích chi tiết nguyên nhân (nguồn phát sinh khí thải, rác thải, hóa chất) và các hậu quả nghiêm trọng đối với sức khỏe con người và khí hậu toàn cầu."
    },
    {
      "id": "t11_r2",
      "number": 17,
      "section": "passageB",
      "question": "What kind of pollution is considered as the cause of the most death and disease?",
      "options": [
        {
          "key": "A",
          "text": "Air pollution",
          "vietnameseSub": "Ô nhiễm không khí"
        },
        {
          "key": "B",
          "text": "Water pollution",
          "vietnameseSub": "Ô nhiễm nguồn nước (đúng)"
        },
        {
          "key": "C",
          "text": "Soil pollution",
          "vietnameseSub": "Ô nhiễm đất đai"
        },
        {
          "key": "D",
          "text": "None of the above",
          "vietnameseSub": "Không có đáp án nào đúng"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. Water pollution. Bài đọc nêu rõ: \"Some scientists believe that water pollution is the largest cause of death and disease in the world, causing about 14,000 deaths in the world each day.\""
    },
    {
      "id": "t11_r3",
      "number": 18,
      "section": "passageB",
      "question": "What is NOT a cause of soil pollution?",
      "options": [
        {
          "key": "A",
          "text": "Chemicals",
          "vietnameseSub": "Hóa chất độc hại"
        },
        {
          "key": "B",
          "text": "Exhaust fumes",
          "vietnameseSub": "Khói khí thải xe cộ (gây ô nhiễm không khí - đúng)"
        },
        {
          "key": "C",
          "text": "Pesticides",
          "vietnameseSub": "Thuốc trừ sâu"
        },
        {
          "key": "D",
          "text": "Oil spills",
          "vietnameseSub": "Sự cố tràn dầu"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. Exhaust fumes. Khói thải xe cộ (exhaust fumes) là nguyên nhân chính gây ô nhiễm không khí (air pollution), không phải ô nhiễm đất."
    },
    {
      "id": "t11_r4",
      "number": 19,
      "section": "passageB",
      "question": "What kind of pollution may oil spills cause?",
      "options": [
        {
          "key": "A",
          "text": "Air pollution",
          "vietnameseSub": "Ô nhiễm không khí"
        },
        {
          "key": "B",
          "text": "Water pollution",
          "vietnameseSub": "Ô nhiễm nguồn nước"
        },
        {
          "key": "C",
          "text": "Soil pollution",
          "vietnameseSub": "Ô nhiễm đất đai"
        },
        {
          "key": "D",
          "text": "Both B and C are correct",
          "vietnameseSub": "Cả B và C đều đúng (đúng)"
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. Both B and C are correct. Dầu tràn vừa ngấm vào lòng đất gây ô nhiễm đất (Soil pollution can be caused by... oil spills), vừa loang trên sông hồ biển gây ô nhiễm nước (Water pollution can be caused by... oil spills)."
    },
    {
      "id": "t11_r5",
      "number": 20,
      "section": "passageB",
      "question": "According to the agreement of scientists, what is NOT environmental effect caused by pollution?",
      "options": [
        {
          "key": "A",
          "text": "Global climate change",
          "vietnameseSub": "Biến đổi khí hậu toàn cầu (có nhắc)"
        },
        {
          "key": "B",
          "text": "Intensity of weather effects",
          "vietnameseSub": "Gia tăng cường độ thời tiết khắc nghiệt (có nhắc)"
        },
        {
          "key": "C",
          "text": "Animal extinction",
          "vietnameseSub": "Nhiều loài động vật tuyệt chủng (có nhắc)"
        },
        {
          "key": "D",
          "text": "Disappearance of the rainforests",
          "vietnameseSub": "Sự biến mất của các cánh rừng mưa nhiệt đới (không được nhắc - đúng)"
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. Disappearance of the rainforests. Đoạn cuối khẳng định sự đồng thuận của các nhà khoa học gồm 3 điểm: biến đổi khí hậu, hiện tượng thời tiết cực đoan tăng, động vật tuyệt chủng; hoàn toàn không đề cập đến \"Disappearance of the rainforests\"."
    }
  ],
  "readingPassageCTitle": "CITIES FOR PEOPLE: BANNING CARS FROM CITY CENTRES",
  "readingPassageCTag": "Passage C: Cloze Test",
  "readingAnnaPassage": "Dear Sir,\nWe are writing to suggest that all cars should be (1)______ from the centre of the city as soon as possible. The amount of (2)______ from car exhaust fumes is now unbearable and we believe that the public must be (3)______. Apart from this, the streets are crowded (4)______ cars, and our lives are at (5)______ when we try to cross the road! There has been a huge increase in the amount of traffic recently, and the government just seems to put off the problem, instead of (6)______ it. Unless we (7)______ the traffic problem, and seriously consider some of the solutions, life in our city will become (8)______. Our organization, Cities for People, has been set up to make the government do something! We are holding a (9)______ next week in the city centre, and hope that many people will (10)______ us.\nYours faithfully,",
  "readingAnnaTranslation": "Kính gửi Tòa soạn,\nChúng tôi viết thư này nhằm đề xuất rằng tất cả xe ô tô cá nhân cần phải bị cấm lưu thông tại khu vực trung tâm thành phố càng sớm càng tốt. Mức độ ô nhiễm do khói thải xe hơi gây ra hiện nay đã tới mức không thể chịu đựng nổi, và chúng tôi tin chắc rằng sức khỏe cộng đồng phải được bảo vệ. Bên cạnh đó, đường phố thì chật ních xe cộ, và tính mạng của chúng tôi luôn bị đe dọa mỗi khi cố gắng sang đường! Lượng phương tiện giao thông đã tăng đột biến trong thời gian gần đây, vậy mà chính quyền dường như chỉ trì hoãn vấn đề thay vì bắt tay vào giải quyết dứt điểm. Trừ khi chúng ta dũng cảm đối mặt với bài toán giao thông nan giải này và nghiêm túc cân nhắc các giải pháp khả thi, bằng không cuộc sống tại thành phố này sẽ trở nên bất khả thi. Tổ chức \"Vì Những Thành Phố Cho Con Người\" của chúng tôi được thành lập nhằm thúc giục chính quyền phải hành động! Chúng tôi sẽ tổ chức một cuộc tuần hành tuần tới tại trung tâm thành phố và hy vọng đông đảo người dân sẽ tham gia cùng chúng tôi.\nKính thư,",
  "readingAnnaQuestions": [
    {
      "id": "t11_c1",
      "number": 21,
      "section": "cloze",
      "question": "Choose the best word for blank (1):",
      "options": [
        {
          "key": "A",
          "text": "stopped",
          "vietnameseSub": "bị chặn lại"
        },
        {
          "key": "B",
          "text": "banned",
          "vietnameseSub": "bị cấm (banned from the centre - đúng)"
        },
        {
          "key": "C",
          "text": "removed",
          "vietnameseSub": "bị gỡ bỏ"
        },
        {
          "key": "D",
          "text": "altered",
          "vietnameseSub": "bị thay đổi"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. banned. Đề xuất cấm phương tiện đi vào khu vực trung tâm: \"cars should be banned from the centre\"."
    },
    {
      "id": "t11_c2",
      "number": 22,
      "section": "cloze",
      "question": "Choose the best word for blank (2):",
      "options": [
        {
          "key": "A",
          "text": "this",
          "vietnameseSub": "điều này"
        },
        {
          "key": "B",
          "text": "problem",
          "vietnameseSub": "vấn đề"
        },
        {
          "key": "C",
          "text": "driving",
          "vietnameseSub": "việc lái xe"
        },
        {
          "key": "D",
          "text": "pollution",
          "vietnameseSub": "sự ô nhiễm (amount of pollution - đúng)"
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. pollution. \"The amount of pollution from car exhaust fumes\" (mức độ ô nhiễm sinh ra từ khói xả xe hơi)."
    },
    {
      "id": "t11_c3",
      "number": 23,
      "section": "cloze",
      "question": "Choose the best word for blank (3):",
      "options": [
        {
          "key": "A",
          "text": "preserved",
          "vietnameseSub": "được bảo tồn"
        },
        {
          "key": "B",
          "text": "saved",
          "vietnameseSub": "được tiết kiệm / cứu rỗi"
        },
        {
          "key": "C",
          "text": "exhausted",
          "vietnameseSub": "bị kiệt sức"
        },
        {
          "key": "D",
          "text": "protected",
          "vietnameseSub": "được bảo vệ an toàn (đúng)"
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. protected. Người dân và cộng đồng công chúng cần được che chở bảo vệ sức khỏe: \"the public must be protected\"."
    },
    {
      "id": "t11_c4",
      "number": 24,
      "section": "cloze",
      "question": "Choose the best word for blank (4):",
      "options": [
        {
          "key": "A",
          "text": "from",
          "vietnameseSub": "từ"
        },
        {
          "key": "B",
          "text": "in",
          "vietnameseSub": "trong"
        },
        {
          "key": "C",
          "text": "with",
          "vietnameseSub": "với (crowded with - đúng)"
        },
        {
          "key": "D",
          "text": "between",
          "vietnameseSub": "ở giữa"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. with. Giới từ cố định đi kèm tính từ đông đúc: \"crowded with cars\" (đông nghẹt đầy ắp xe cộ)."
    },
    {
      "id": "t11_c5",
      "number": 25,
      "section": "cloze",
      "question": "Choose the best word for blank (5):",
      "options": [
        {
          "key": "A",
          "text": "risk",
          "vietnameseSub": "rủi ro nguy hiểm (at risk - đúng)"
        },
        {
          "key": "B",
          "text": "danger",
          "vietnameseSub": "mối nguy (in danger)"
        },
        {
          "key": "C",
          "text": "urgent",
          "vietnameseSub": "khẩn cấp"
        },
        {
          "key": "D",
          "text": "problem",
          "vietnameseSub": "vấn đề"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. risk. Thành ngữ cố định chỉ tình trạng hiểm nguy: \"our lives are at risk\" (tính mạng gặp nguy hiểm)."
    },
    {
      "id": "t11_c6",
      "number": 26,
      "section": "cloze",
      "question": "Choose the best word for blank (6):",
      "options": [
        {
          "key": "A",
          "text": "going through",
          "vietnameseSub": "trải qua"
        },
        {
          "key": "B",
          "text": "dealing with",
          "vietnameseSub": "giải quyết, xử lý (đúng)"
        },
        {
          "key": "C",
          "text": "closing down",
          "vietnameseSub": "đóng cửa"
        },
        {
          "key": "D",
          "text": "keeping up with",
          "vietnameseSub": "bắt kịp"
        }
      ],
      "correctAnswer": "B",
      "explanation": "Đáp án B. dealing with. \"dealing with it\" (bắt tay vào xử lý giải quyết vấn nạn giao thông)."
    },
    {
      "id": "t11_c7",
      "number": 27,
      "section": "cloze",
      "question": "Choose the best word for blank (7):",
      "options": [
        {
          "key": "A",
          "text": "look for",
          "vietnameseSub": "tìm kiếm"
        },
        {
          "key": "B",
          "text": "make out",
          "vietnameseSub": "nhận ra"
        },
        {
          "key": "C",
          "text": "face up to",
          "vietnameseSub": "dũng cảm nhìn nhận, đối mặt (đúng)"
        },
        {
          "key": "D",
          "text": "come round to",
          "vietnameseSub": "thay đổi ý kiến theo"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. face up to. Cụm phrasal verb \"face up to the traffic problem\" nghĩa là thẳng thắn nhìn nhận và đối diện với thực trạng khó khăn."
    },
    {
      "id": "t11_c8",
      "number": 28,
      "section": "cloze",
      "question": "Choose the best word for blank (8):",
      "options": [
        {
          "key": "A",
          "text": "lifeless",
          "vietnameseSub": "vô hồn"
        },
        {
          "key": "B",
          "text": "uninhabitable",
          "vietnameseSub": "không thể cư ngụ"
        },
        {
          "key": "C",
          "text": "impossible",
          "vietnameseSub": "bất khả thi, không thể sống nổi (đúng)"
        },
        {
          "key": "D",
          "text": "destruction",
          "vietnameseSub": "sự phá hủy"
        }
      ],
      "correctAnswer": "C",
      "explanation": "Đáp án C. impossible. Trong ngữ cảnh giao thông tắc nghẽn ô nhiễm, thành ngữ \"life will become impossible\" diễn tả cuộc sống sẽ trở nên quá ngột ngạt, bế tắc."
    },
    {
      "id": "t11_c9",
      "number": 29,
      "section": "cloze",
      "question": "Choose the best word for blank (9):",
      "options": [
        {
          "key": "A",
          "text": "pile-up",
          "vietnameseSub": "vụ đâm xe liên hoàn"
        },
        {
          "key": "B",
          "text": "riot",
          "vietnameseSub": "cuộc bạo loạn"
        },
        {
          "key": "C",
          "text": "organization",
          "vietnameseSub": "tổ chức"
        },
        {
          "key": "D",
          "text": "demonstration",
          "vietnameseSub": "cuộc biểu tình, tuần hành ôn hòa (đúng)"
        }
      ],
      "correctAnswer": "D",
      "explanation": "Đáp án D. demonstration. Cụm \"holding a demonstration\" nghĩa là tổ chức một cuộc mít-tinh, tuần hành kêu gọi cộng đồng hành động."
    },
    {
      "id": "t11_c10",
      "number": 30,
      "section": "cloze",
      "question": "Choose the best word for blank (10):",
      "options": [
        {
          "key": "A",
          "text": "join",
          "vietnameseSub": "tham gia cùng (join us - đúng)"
        },
        {
          "key": "B",
          "text": "bear",
          "vietnameseSub": "chịu đựng"
        },
        {
          "key": "C",
          "text": "increase",
          "vietnameseSub": "gia tăng"
        },
        {
          "key": "D",
          "text": "agree",
          "vietnameseSub": "đồng ý (agree with us)"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Đáp án A. join. Động từ \"join us\" (tham gia hòa vào cùng đoàn biểu tình)."
    }
  ],
  "sentenceTransformations": [
    {
      "id": "t11_w1",
      "number": 31,
      "originalSentence": "She wasn't wearing the coat although the weather was quite cold.",
      "vietnameseTranslation": "Cô ấy đã không mặc áo khoác mặc dù thời tiết khá lạnh.",
      "prefix": "Despite",
      "modelAnswer": "Despite the cold weather, she wasn't wearing the coat.",
      "vietnameseModelTranslation": "Bất chấp thời tiết giá lạnh, cô ấy vẫn không mặc áo khoác.",
      "acceptedAnswers": [
        "the cold weather, she wasn't wearing the coat.",
        "the cold weather, she wasn't wearing the coat",
        "the weather being quite cold, she wasn't wearing the coat.",
        "the weather being quite cold, she wasn't wearing the coat",
        "the quite cold weather, she wasn't wearing the coat.",
        "the quite cold weather, she wasn't wearing the coat"
      ],
      "grammarPoint": "Chuyển đổi từ Although + clause sang Despite + Noun phrase / V-ing: Although the weather was cold = Despite the cold weather."
    },
    {
      "id": "t11_w2",
      "number": 32,
      "originalSentence": "The water here cannot be used for drinking because it's polluted.",
      "vietnameseTranslation": "Nguồn nước ở đây không thể dùng để uống bởi vì nó bị ô nhiễm.",
      "prefix": "Because of",
      "modelAnswer": "Because of the pollution, the water here cannot be used for drinking.",
      "vietnameseModelTranslation": "Bởi vì sự ô nhiễm, nguồn nước ở đây không thể dùng để uống được.",
      "acceptedAnswers": [
        "the pollution, the water here cannot be used for drinking.",
        "the pollution, the water here cannot be used for drinking",
        "the polluted water, it cannot be used for drinking.",
        "the polluted water, it cannot be used for drinking",
        "being polluted, the water here cannot be used for drinking.",
        "being polluted, the water here cannot be used for drinking"
      ],
      "grammarPoint": "Chuyển đổi từ Because + clause sang Because of + Noun phrase: Because it's polluted = Because of the pollution."
    },
    {
      "id": "t11_w3",
      "number": 33,
      "originalSentence": "Mick sold his laptop to Patrick for $500.",
      "vietnameseTranslation": "Mick đã bán chiếc máy tính xách tay của mình cho Patrick với giá 500 đô la.",
      "prefix": "Patrick",
      "modelAnswer": "Patrick bought Mick's laptop for $500.",
      "vietnameseModelTranslation": "Patrick đã mua lại chiếc máy tính xách tay của Mick với giá 500 đô la.",
      "acceptedAnswers": [
        "bought Mick's laptop for $500.",
        "bought Mick's laptop for $500",
        "bought the laptop from Mick for $500.",
        "bought the laptop from Mick for $500",
        "bought his laptop from Mick for $500.",
        "bought his laptop from Mick for $500"
      ],
      "grammarPoint": "Chuyển đổi cặp động từ đối lập Bán - Mua: S1 + sold + sth + to S2 = S2 + bought + sth + from S1."
    },
    {
      "id": "t11_w4",
      "number": 34,
      "originalSentence": "The boy is so young that he can't go to school alone.",
      "vietnameseTranslation": "Cậu bé còn quá nhỏ đến nỗi không thể tự một mình đi đến trường.",
      "prefix": "The boy is too",
      "modelAnswer": "The boy is too young to go to school alone.",
      "vietnameseModelTranslation": "Cậu bé quá nhỏ để có thể tự một mình đi đến trường.",
      "acceptedAnswers": [
        "young to go to school alone.",
        "young to go to school alone"
      ],
      "grammarPoint": "Chuyển đổi cấu trúc So... that sang Too... to: S + be + so + adj + that + S + cannot + V = S + be + too + adj + to V."
    },
    {
      "id": "t11_w5",
      "number": 35,
      "originalSentence": "\"Why don't you put a better lock on the door, Tan?\" Hung asked.",
      "vietnameseTranslation": "“Sao cậu không lắp một chiếc khóa tốt hơn ở cửa đi, Tân?” Hùng hỏi.",
      "prefix": "Hung suggested",
      "modelAnswer": "Hung suggested that Tan put a better lock on the door.",
      "vietnameseModelTranslation": "Hùng đã gợi ý rằng Tân nên lắp một chiếc khóa tốt hơn ở cửa.",
      "acceptedAnswers": [
        "that Tan put a better lock on the door.",
        "that Tan put a better lock on the door",
        "that Tan should put a better lock on the door.",
        "that Tan should put a better lock on the door",
        "putting a better lock on the door.",
        "putting a better lock on the door"
      ],
      "grammarPoint": "Chuyển đổi câu đề nghị \"Why don't you...\": S + suggested that + S + (should) + V-inf."
    }
  ],
  "letterWriting": {
    "prompt": "Write a letter (about 120 words) to your friend/colleague/parents/relatives about one environmental problem that your city is facing and what people are doing to solve it.\\nYour letter should include:\\n- What environmental problem is your city facing?\\n- What is the cause of the problem?\\n- What are local people doing to solve the problem?\\nNOTE: Write the body of the letter only. Do NOT write your name, your address and your signature in the letter!",
    "vietnamesePrompt": "Viết một lá thư (khoảng 120 từ) gửi cho bạn bè/đồng nghiệp/bố mẹ/người thân về một vấn nạn môi trường mà thành phố bạn đang đối mặt và những việc người dân đang làm để giải quyết.\\nNội dung lá thư cần bao gồm:\\n- Thành phố bạn đang đối mặt với vấn nạn môi trường nào?\\n- Đâu là nguyên nhân chính gây ra vấn nạn đó?\\n- Người dân địa phương đang làm gì để giải quyết?\\nLƯU Ý: Chỉ viết phần thân lá thư. Không ghi họ tên, địa chỉ hoặc chữ ký cá nhân!",
    "requiredWordCount": "100 - 140 words",
    "sample1": {
      "title": "Bài mẫu 1: Vấn nạn rác thải nhựa tại bờ biển và chợ (Tài liệu giáo trình)",
      "content": "Dear Lan,\n\nHow are you? I'm writing to tell you about a problem in my city. The biggest environmental problem here is plastic waste, especially along the beach and the streets near the markets.\n\nI think the main cause is that many people and tourists throw bags and bottles away carelessly. There are also not enough rubbish bins in some areas.\n\nLocal people are doing a lot to solve it. Students and volunteers organise beach clean-up days every month. The authorities have put more bins in public places and encourage shoppers to use cloth bags instead of plastic ones. I hope the city will become much cleaner soon.\n\nWrite back soon and tell me about your hometown!\n\nLove,"
    },
    "sample2": {
      "title": "Bài mẫu 2: Ô nhiễm rác thải nhựa tại Tuy Hòa, Phú Yên (Phan Tấn Kiệt)",
      "content": "Dear Nam,\n\nHow have you been? I am writing to share with you an urgent environmental issue facing my hometown of Tuy Hoa: the excessive accumulation of single-use plastic waste along coastal fishing villages and public canals.\n\nThe primary culprit is the indiscriminate littering by visitors and local vendors who discard plastic bags and styrofoam boxes instead of disposing of them responsibly. Moreover, public trash cans are often overburdened during festival weekends.\n\nFortunately, our community has taken decisive action. Youth unions and college students regularly organize weekend clean-up campaigns to scour beaches. Local shopkeepers have also begun replacing non-biodegradable plastics with reusable cloth totes and paper straws.\n\nI firmly believe these joint efforts will restore our coastal landscape.\n\nWarm wishes,"
    }
  },
  "speakingCard": {
    "cardTitle": "SPEAKING CARD – No.11: Talk about environmental problems in your province/city",
    "cardSubtitle": "Nói về các vấn đề ô nhiễm môi trường tại tỉnh/thành phố của bạn",
    "questions": [
      {
        "q": "What are environmental problems?",
        "vi": "Các vấn đề ô nhiễm môi trường phổ biến là gì?"
      },
      {
        "q": "What are the causes?",
        "vi": "Những nguyên nhân chính gây ra tình trạng đó là gì?"
      },
      {
        "q": "What are impacts of those environmental problems on community?",
        "vi": "Những tác động tiêu cực của các vấn đề môi trường đối với cộng đồng là gì?"
      },
      {
        "q": "What are solutions to those problems?",
        "vi": "Các giải pháp khắc phục những vấn đề đó là gì?"
      }
    ],
    "sampleAnswers": [
      {
        "speaker": "Bài mẫu 1 (Theo tài liệu giáo trình - Thành phố Tuy Hòa)",
        "textEn": "In recent years, environmental pollution has become a serious problem in big cities in our country. In my hometown, Tuy Hoa city, air pollution and litter are two common problems that local people have to face.\nThere are a lot of factories in my city and they release a large amount of smoke with toxic chemicals that pollute the atmosphere. Air pollution has dangerous consequences for people's health, like causing serious diseases, for example lung cancer, and it also severely affects natural ecosystems. About littering, there is an increasing amount of litter on streets around outdoor markets, fast food stands or factories. Most litter is plastic bags and food wrapping. In several areas, people throw litter on streets or in canals and rivers. This not only threatens our health but also negatively affects the image of the city.\nAs for solutions, I think the factories should be moved into industrial areas. We also need to raise people's awareness of the impacts of litter, or maybe pass laws on illegal littering. In addition, we should put more litter bins in public areas and encourage people to travel by public transport. I myself can save the environment by planting trees, using less energy, and reducing waste.",
        "textVi": "Trong những năm gần đây, ô nhiễm môi trường đã trở thành một bài toán nan giải tại các đô thị lớn ở nước ta. Tại quê hương tôi, thành phố Tuy Hòa, ô nhiễm không khí và nạn xả rác bừa bãi là hai vấn đề nổi cộm mà người dân địa phương đang phải đối mặt.\nTrong thành phố có nhiều nhà máy xí nghiệp xả ra lượng khói lớn chứa hóa chất độc hại làm ô nhiễm bầu khí quyển. Ô nhiễm không khí để lại những hậu quả khôn lường cho sức khỏe cộng đồng, gây ra các căn bệnh hiểm nghèo như ung thư phổi, đồng thời hủy hoại hệ sinh thái tự nhiên. Về nạn xả rác, rác thải xuất hiện ngày càng nhiều trên đường phố xung quanh các khu chợ ngoài trời, quầy thức ăn nhanh hay xưởng sản xuất, phần lớn là túi nilon và bao bì thực phẩm. Ở một số nơi, người dân vô tư vứt rác xuống lòng đường hoặc kênh rạch, vừa đe dọa sức khỏe vừa làm xấu đi mỹ quan đô thị.\nVề giải pháp, tôi cho rằng các nhà máy cần được di dời vào các khu công nghiệp tập trung. Chúng ta cũng cần nâng cao ý thức người dân về tác hại của rác thải, xử phạt nghiêm hành vi xả rác bừa bãi, bố trí thêm nhiều thùng rác công cộng và khuyến khích đi lại bằng phương tiện công cộng. Bản thân tôi có thể góp phần bảo vệ môi trường bằng cách trồng thêm cây xanh, tiết kiệm điện nước và giảm thiểu rác thải sinh hoạt."
      },
      {
        "speaker": "Bài mẫu 2 (Theo ngữ cảnh sinh viên - Phan Tấn Kiệt)",
        "textEn": "As an IT student at Mien Trung University of Civil Engineering, I observe that urbanization in Tuy Hoa has brought alarming environmental challenges, primarily plastic debris and untreated wastewater.\nUncollected plastic packaging blocks drainage canals, creating breeding grounds for mosquitoes and spoiling our coastal tourism appeal. Furthermore, dust and exhaust from expanding construction transport degrade our air quality.\nTo combat this, technological solutions such as smart recycling apps and sensor-monitored waste management should be implemented. On a personal level, young people must adopt green habits: minimizing single-use plastics, participating in weekend beach clean-ups, and riding bicycles whenever possible. Protecting our environment requires immediate, persistent collective dedication.",
        "textVi": "Là một sinh viên ngành Công nghệ thông tin tại Trường Đại học Xây dựng Miền Trung, tôi nhận thấy quá trình đô thị hóa tại Tuy Hòa đang kéo theo những thách thức môi trường đáng lo ngại, chủ yếu là rác thải nhựa và nước thải sinh hoạt.\nRác thải nhựa không được thu gom gây tắc nghẽn các tuyến kênh mương thoát nước, tạo nơi sinh sôi cho muỗi mòng và làm mất đi vẻ đẹp thơ mộng của bờ biển du lịch quê hương. Thêm vào đó, khói bụi từ các xe vận tải vật liệu xây dựng cũng làm suy giảm chất lượng không khí.\nĐể giải quyết vấn đề này, các ứng dụng công nghệ như phân loại rác thông minh và quản lý rác thải bằng cảm biến nên được áp dụng. Ở góc độ cá nhân, người trẻ cần duy trì lối sống xanh: hạn chế đồ nhựa dùng một lần, tích cực tham gia các chiến dịch làm sạch bờ biển vào cuối tuần và ưu tiên đi lại bằng xe đạp. Bảo vệ môi trường là trách nhiệm đòi hỏi sự chung tay bền bỉ của tất cả chúng ta."
      }
    ]
  },
  "listeningPartA": [
    {
      "id": "t11_l1",
      "number": 1,
      "question": "What is the weather forecast for tomorrow?",
      "vietnameseTranslation": "Dự báo thời tiết cho ngày mai là như thế nào?",
      "image": "images/listening_topic11/q1.jpg",
      "options": [
        {
          "key": "A",
          "text": "Snowy park with snowman",
          "vietnameseSub": "Công viên phủ tuyết có người tuyết"
        },
        {
          "key": "B",
          "text": "Sunny park with bright sun",
          "vietnameseSub": "Công viên có nắng chói chang"
        },
        {
          "key": "C",
          "text": "Rainy park with puddles and dark clouds",
          "vietnameseSub": "Công viên mưa gió nhiều mây đen và vũng nước"
        }
      ],
      "correctAnswer": "C",
      "suggestedAnswer": "C",
      "transcript": "Woman: And now for tomorrow's weather. The day will start showery and windy. Those winds should disappear by late morning, but the wet weather will continue until well into the evening. Although we might see some bright sunny periods between the showers early on, by midday it will be cloudy, with temperatures of no more than ten or twelve degrees centigrade.",
      "vietnameseTranscript": "Người phụ nữ: Và sau đây là dự báo thời tiết ngày mai. Ngày mới sẽ bắt đầu với mưa rào và gió giật. Gió sẽ tan dần vào cuối buổi sáng, nhưng thời tiết ẩm ướt và mưa sẽ kéo dài cho đến tận chiều tối. Mặc dù đầu ngày có thể có một vài khoảng hửng nắng xen kẽ các cơn mưa rào, nhưng đến trưa trời sẽ nhiều mây, với nhiệt độ không quá 10 đến 12 độ C.",
      "explanation": "Đáp án đúng là C (mưa gió - wet weather / rain). Dự báo cho biết mưa sẽ kéo dài đến tận chiều tối (C). Trời không có tuyết (A) và nắng chỉ xuất hiện chốc lát đầu ngày chứ không phải trời nắng cả ngày (B)."
    },
    {
      "id": "t11_l2",
      "number": 2,
      "question": "What will they buy at the supermarket?",
      "vietnameseTranslation": "Họ sẽ mua món gì ở siêu thị?",
      "image": "images/listening_topic11/q2.jpg",
      "options": [
        {
          "key": "A",
          "text": "A packet of biscuits",
          "vietnameseSub": "Một gói bánh quy tròn"
        },
        {
          "key": "B",
          "text": "A whole round cake",
          "vietnameseSub": "Một chiếc bánh ngọt nguyên ổ"
        },
        {
          "key": "C",
          "text": "A tub of ice cream",
          "vietnameseSub": "Một hộp kem lớn"
        }
      ],
      "correctAnswer": "A",
      "suggestedAnswer": "A",
      "transcript": "Woman: Look, Kate, there are some of those biscuits you like!\nGirl: Oh, yes. Mmm... they're a bit expensive, though, Mum. Why don't we have this cake instead? Remember we've got guests coming tomorrow.\nWoman: Oh, I haven't forgotten. I've already made a cake, and I've bought lots of ice cream for the children.\nGirl: Well, I suppose the biscuits would be nice with ice cream. Let's see... oh, good. I've got enough money in my purse.",
      "vietnameseTranscript": "Người phụ nữ: Nhìn kìa Kate, có loại bánh quy mà con thích ăn này!\nCô bé: Ôi, đúng rồi. Nhưng mà mẹ ơi, chúng hơi đắt một chút. Hay là mình mua ổ bánh ngọt này đi? Mẹ nhớ là ngày mai nhà mình có khách đến chơi mà.\nNgười phụ nữ: Ồ, mẹ đâu có quên. Mẹ đã tự làm một chiếc bánh ngọt rồi (B), và mẹ cũng đã mua rất nhiều kem cho lũ trẻ rồi (C).\nCô bé: À, vậy thì con nghĩ ăn bánh quy kèm với kem sẽ rất ngon đấy. Để con xem nào... ôi tốt quá, con có đủ tiền trong ví rồi.",
      "explanation": "Đáp án đúng là A (gói bánh quy - biscuits). Mẹ đã tự nướng bánh ngọt (B) và đã mua sẵn nhiều kem (C), vì vậy hai mẹ con quyết định mua thêm gói bánh quy (A) để ăn kèm với kem."
    },
    {
      "id": "t11_l3",
      "number": 3,
      "question": "Which T-shirt does the woman buy?",
      "vietnameseTranslation": "Người phụ nữ chọn mua chiếc áo thun nào?",
      "image": "images/listening_topic11/q3.jpg",
      "options": [
        {
          "key": "A",
          "text": "Dark short-sleeved round-neck T-shirt",
          "vietnameseSub": "Áo thun màu sẫm tay ngắn cổ tròn"
        },
        {
          "key": "B",
          "text": "Dark short-sleeved V-neck T-shirt",
          "vietnameseSub": "Áo thun màu sẫm tay ngắn cổ tim (chữ V)"
        },
        {
          "key": "C",
          "text": "Light long-sleeved round-neck T-shirt",
          "vietnameseSub": "Áo thun màu sáng tay dài cổ tròn"
        }
      ],
      "correctAnswer": "A",
      "suggestedAnswer": "A",
      "transcript": "Woman: I'd like to buy a black T-shirt, please. Large size.\nMan: I'm afraid the white ones have long sleeves, but we've got short sleeves in the darker colours. Do you want a V-neck or round neck?\nWoman: It must be round neck. Let me think... umm, OK, I'll take one of the short-sleeved ones – the darker coloured one.\nMan: Certainly, madam.",
      "vietnameseTranscript": "Người phụ nữ: Cho tôi mua một chiếc áo thun màu đen cỡ lớn (L).\nNgười bán hàng: Rất tiếc là loại áo màu trắng thì lại là tay dài (C), nhưng chúng tôi có áo tay ngắn ở các màu tối hơn. Chị muốn chọn cổ chữ V (B) hay cổ tròn (A) ạ?\nNgười phụ nữ: Nhất định phải là cổ tròn. Để tôi nghĩ xem... được rồi, tôi sẽ lấy chiếc tay ngắn màu sẫm cổ tròn này.\nNgười bán hàng: Vâng, thưa chị.",
      "explanation": "Đáp án đúng là A (áo tay ngắn màu sẫm cổ tròn). Người phụ nữ yêu cầu áo cổ tròn (loại B cổ chữ V) và áo tay ngắn màu sẫm (loại C áo màu sáng tay dài)."
    },
    {
      "id": "t11_l4",
      "number": 4,
      "question": "What will the girl take with her on holiday?",
      "vietnameseTranslation": "Cô gái sẽ mang theo loại hành lý nào trong kỳ nghỉ?",
      "image": "images/listening_topic11/q4.jpg",
      "options": [
        {
          "key": "A",
          "text": "Suitcase on wheels",
          "vietnameseSub": "Vali kéo có bánh xe"
        },
        {
          "key": "B",
          "text": "Rucksack / Backpack",
          "vietnameseSub": "Balo đeo lưng / ba lô du lịch"
        },
        {
          "key": "C",
          "text": "Large canvas sports bag",
          "vietnameseSub": "Túi vải thể thao cỡ lớn"
        }
      ],
      "correctAnswer": "B",
      "suggestedAnswer": "B",
      "transcript": "Man: Have you packed for your holiday?\nWoman: No, I need to go shopping before I can do that. Last holiday, my suitcase got ripped, so I need a new one this time. But suitcases are so heavy to carry.\nMan: I always take a big canvas bag, so it doesn't matter if it gets torn.\nWoman: Yes, I thought about one of those, but you need something stronger when it's going on a plane. I think I'll get a rucksack – you can carry more that way.",
      "vietnameseTranscript": "Người đàn ông: Cậu đã thu xếp hành lý cho kỳ nghỉ chưa?\nCô gái: Chưa, tớ phải đi mua sắm trước đã. Kỳ nghỉ trước chiếc vali của tớ bị rách, nên lần này tớ cần cái mới. Nhưng vali thì nặng nề và cồng kềnh khi mang vác quá (loại A).\nNgười đàn ông: Tớ thì luôn dùng túi vải lớn, chẳng lo bị rách (loại C).\nCô gái: Ừ, tớ cũng từng nghĩ đến túi vải, nhưng khi đi máy bay thì cần thứ gì đó chắc chắn hơn. Tớ nghĩ tớ sẽ mua một chiếc ba lô du lịch (rucksack) – đeo ba lô sẽ mang được nhiều đồ hơn.",
      "explanation": "Đáp án đúng là B (ba lô du lịch - rucksack). Vali (A) quá nặng, túi vải (C) không đủ chắc chắn khi đi máy bay, nên cô gái quyết định chọn ba lô (B)."
    },
    {
      "id": "t11_l5",
      "number": 5,
      "question": "Which exercise is the teacher describing?",
      "vietnameseTranslation": "Giáo viên đang mô tả động tác thể dục nào?",
      "image": "images/listening_topic11/q5.jpg",
      "options": [
        {
          "key": "A",
          "text": "Back against wall, knees bent, arms straight out in front",
          "vietnameseSub": "Lưng tựa tường, gối gập vuông góc, hai tay duỗi thẳng về phía trước"
        },
        {
          "key": "B",
          "text": "Back against wall, knees bent, arms stretched straight up wall",
          "vietnameseSub": "Lưng tựa tường, hai tay giơ thẳng lên trên dọc theo tường"
        },
        {
          "key": "C",
          "text": "Standing straight, one leg raised horizontally",
          "vietnameseSub": "Đứng thẳng người, một chân nâng ngang về phía trước"
        }
      ],
      "correctAnswer": "A",
      "suggestedAnswer": "A",
      "transcript": "Teacher: OK everybody. This next exercise is a bit difficult, but it's really good for your legs. All you do is stand with your back against the wall, then bend your knees as if you are sitting down, keeping your back straight. Hold your arms out straight in front of you at shoulder height. Hold that position for a few seconds... now, back up.",
      "vietnameseTranscript": "Giáo viên: Được rồi các em. Động tác tiếp theo này hơi khó một chút nhưng rất tốt cho đôi chân. Tất cả những gì các em cần làm là đứng tựa lưng vào tường, sau đó khuỵu đầu gối xuống như thể đang ngồi trên ghế, giữ cho lưng thẳng. Duỗi thẳng hai tay ra phía trước ngang tầm vai (A). Giữ nguyên tư thế đó trong vài giây... rồi, đứng thẳng dậy.",
      "explanation": "Đáp án đúng là A (tựa lưng vào tường, hai tay duỗi thẳng về phía trước). Giáo viên hướng dẫn gập gối tựa lưng và giữ tay duỗi thẳng phía trước (A), không phải giơ tay lên cao (B) hay đứng nâng một chân (C)."
    },
    {
      "id": "t11_l6",
      "number": 6,
      "question": "What time will the train to London leave?",
      "vietnameseTranslation": "Chuyến tàu đi London sẽ khởi hành vào lúc mấy giờ?",
      "image": "images/listening_topic11/q6.jpg",
      "options": [
        {
          "key": "A",
          "text": "04:30 (Half past four)",
          "vietnameseSub": "4 giờ 30"
        },
        {
          "key": "B",
          "text": "04:45 (Quarter to five)",
          "vietnameseSub": "4 giờ 45"
        },
        {
          "key": "C",
          "text": "04:50 (Ten to five)",
          "vietnameseSub": "4 giờ 50"
        }
      ],
      "correctAnswer": "C",
      "suggestedAnswer": "C",
      "transcript": "Announcer: The train arriving at platform six is the 4.45 from London. The train due to arrive at platform four in approximately five minutes is the delayed 4.30 train to London. This train will now depart at 4.50 and travel non-stop. We apologise to passengers for the delay. Refreshments will not be available on this train.",
      "vietnameseTranscript": "Phát thanh viên: Chuyến tàu đang tiến vào sân ga số 6 là chuyến 4 giờ 45 từ London đến (B). Chuyến tàu dự kiến đến sân ga số 4 trong khoảng 5 phút nữa là chuyến tàu đi London lúc 4 giờ 30 bị trễ (A). Chuyến tàu này hiện sẽ khởi hành vào lúc 4 giờ 50 (C) và chạy suốt không dừng đón khách. Chúng tôi xin lỗi quý hành khách vì sự chậm trễ này.",
      "explanation": "Đáp án đúng là C (4:50). Chuyến tàu đi London ban đầu là 4:30 (A) nhưng bị trễ và giờ khởi hành mới được dời sang 4:50 (C). 4:45 (B) là chuyến tàu từ London đến."
    },
    {
      "id": "t11_l7",
      "number": 7,
      "question": "Which sport will the boy do soon at the centre?",
      "vietnameseTranslation": "Chàng trai sẽ tham gia môn thể thao nào sắp tới tại trung tâm?",
      "image": "images/listening_topic11/q7.jpg",
      "options": [
        {
          "key": "A",
          "text": "Windsurfing",
          "vietnameseSub": "Lướt ván buồm"
        },
        {
          "key": "B",
          "text": "Diving / Swimming in the indoor pool",
          "vietnameseSub": "Nhảy cầu / Bơi lội trong hồ bơi trong nhà"
        },
        {
          "key": "C",
          "text": "Sailing a boat on the lake",
          "vietnameseSub": "Chèo thuyền buồm trên hồ"
        }
      ],
      "correctAnswer": "C",
      "suggestedAnswer": "C",
      "transcript": "Boy: Have you been to the new water sports centre yet?\nGirl: Oh yes, it's brilliant. There are two indoor pools, one for underwater diving and one for swimming, and you can also have sailing lessons on the lake.\nBoy: That's what I'm doing there next weekend, actually. I was hoping to take waterskiing lessons, but the leaflet says they're not starting those until next year.",
      "vietnameseTranscript": "Chàng trai: Cậu đã đến trung tâm thể thao dưới nước mới mở chưa?\nCô gái: Ồ rồi, tuyệt lắm. Ở đó có hai hồ bơi trong nhà, một hồ dành cho lặn biển và một hồ để bơi lội (B), và cậu cũng có thể tham gia các khóa học chèo thuyền buồm trên hồ nữa (C).\nChàng trai: Thực ra đó chính là môn tớ sẽ tham gia vào cuối tuần tới đấy (C). Tớ từng hy vọng học lướt ván nước nhưng tờ rơi thông báo sang năm mới mở lớp.",
      "explanation": "Đáp án đúng là C (chèo thuyền buồm - sailing). Cô gái liệt kê có hồ bơi/lặn (B) và thuyền buồm (C), chàng trai xác nhận cậu ấy sẽ đi học chèo thuyền buồm vào cuối tuần tới."
    }
  ],
  "listeningPartB": {
    "title": "ATHLETICS CHAMPIONSHIPS IN BIRMINGHAM",
    "intro": "Listen to a teacher giving information about a college trip to the International Athletics Championships in Birmingham and fill in the missing information.",
    "vietnameseTranslation": "Nghe giáo viên thông báo về chuyến đi thực tế của trường đến Giải Vô địch Điền kinh Quốc tế tại Birmingham và điền thông tin còn thiếu vào 6 chỗ trống.",
    "image": "images/listening_topic11/part_b.jpg",
    "transcript": "Right everyone! Some important information about the three college trips before the end of June.\nFirstly, we're all going to Birmingham to see the International Athletics Championships. That's the only trip we've planned during March because I know that April is such a busy time for students. We're going on the 15th.\nFor those of you who haven't heard of this event before, it's the largest single sports competition in Britain, so we're really pleased that we're going. A hundred and forty different national teams will take part, which means you'll see 520 world-class sportsmen and women there, and you'll be amongst thousands of other fans. The stadium seats seventeen thousand!\nWe'll be leaving here early and we've decided to go by train this time and not hire a coach, because we got delayed in traffic jams when we went to Birmingham before. I hope everyone's pleased about that.\nNext, someone asked me what to take. Firstly, what not to take! Leave your cameras behind because taking photos is forbidden, but you must have your identity card with you as we've bought a group ticket, and you may need to show it. Mobile phones are okay, but you'll have to turn them off during the event, so it's probably better not to take them.\nIf you want to read some more about the event on the Internet, go to Birmingham's website. Then look for the word 'Birinfo' in the page index, that's spelt B-I-R-I-N-F-O. You'll find all kinds of information about the Championships there.\nAs for our trip, I don't have the final details of journey times yet, but I will by this afternoon. So, I think I'll write an information sheet with answers to all your questions on it. You'll get copies of this on Friday, so you can read through everything over the weekend.",
    "vietnameseTranscript": "Xin mọi người chú ý! Dưới đây là một số thông tin quan trọng về 3 chuyến đi thực tế của trường trước khi kết thúc tháng Sáu.\nTrước hết, tất cả chúng ta sẽ đến thành phố Birmingham để theo dõi Giải Vô địch Điền kinh Quốc tế. Đó là chuyến đi duy nhất được lên kế hoạch trong tháng Ba vì tôi biết tháng Tư là thời gian rất bận rộn đối với các bạn sinh viên. Chúng ta sẽ khởi hành vào ngày 15 tháng 3.\nĐối với những bạn chưa từng nghe về sự kiện này trước đây, đây là cuộc thi thể thao đơn lẻ lớn nhất tại nước Anh, vì vậy chúng tôi rất vui mừng khi chúng ta có cơ hội tham gia. 140 đội tuyển quốc gia khác nhau sẽ tranh tài, điều đó có nghĩa là các bạn sẽ được tận mắt chứng kiến 520 vận động viên đẳng cấp thế giới thi đấu, và các bạn sẽ hòa mình vào hàng nghìn người hâm mộ khác. Sân vận động có sức chứa lên đến 17.000 chỗ ngồi!\nChúng ta sẽ xuất phát từ sáng sớm và lần này chúng tôi quyết định đi bằng tàu hỏa chứ không thuê xe khách, bởi vì lần trước chúng ta đã bị kẹt xe tắc đường khi đi Birmingham. Tôi hy vọng mọi người đều hài lòng với phương án này.\nTiếp theo, có bạn hỏi tôi cần mang theo những gì. Trước tiên là những thứ KHÔNG ĐƯỢC mang theo: Hãy để máy ảnh ở nhà vì sự kiện cấm chụp ảnh. Nhưng các bạn bắt buộc phải mang theo thẻ căn cước / thẻ sinh viên (thẻ nhận dạng - identity card) bên mình vì chúng ta mua vé theo đoàn và bạn có thể cần xuất trình thẻ. Điện thoại di động được phép mang theo nhưng phải tắt nguồn trong suốt sự kiện, vì vậy tốt nhất là các bạn không nên mang theo.\nNếu muốn đọc thêm thông tin về sự kiện trên Internet, các bạn hãy vào trang web của Birmingham. Sau đó tìm từ 'Birinfo' trong mục lục trang web, đánh vần là B-I-R-I-N-F-O. Các bạn sẽ tìm thấy mọi thông tin về Giải vô địch ở đó.\nCòn về lịch trình chi tiết của chuyến đi, chiều nay tôi sẽ có thông tin chính xác về giờ giấc. Tôi sẽ viết một tờ thông tin giải đáp tất cả các thắc mắc của các bạn. Các bạn sẽ nhận được bản in này vào Thứ Sáu để có thể xem kỹ vào dịp cuối tuần.",
    "blanks": [
      {
        "blankIndex": 1,
        "label": "Date of college trip: (1) 15th __________",
        "promptText": "15th",
        "acceptableAnswers": [
          "March",
          "march"
        ],
        "hint": "Tháng Ba (March)",
        "explanation": "Trong bài nói: 'That's the only trip we've planned during March... We're going on the 15th.' (khởi hành ngày 15 tháng 3)."
      },
      {
        "blankIndex": 2,
        "label": "Number of sportspeople who will compete: (2) __________",
        "promptText": "compete:",
        "acceptableAnswers": [
          "520",
          "five hundred and twenty"
        ],
        "hint": "520 vận động viên (520)",
        "explanation": "Trong bài nói: '...which means you'll see 520 world-class sportsmen and women there' (520 vận động viên thế giới)."
      },
      {
        "blankIndex": 3,
        "label": "How the group will travel to Birmingham: by (3) __________",
        "promptText": "by",
        "acceptableAnswers": [
          "train"
        ],
        "hint": "Tàu hỏa (train)",
        "explanation": "Trong bài nói: '...we've decided to go by train this time and not hire a coach' (đi bằng tàu hỏa)."
      },
      {
        "blankIndex": 4,
        "label": "What group members should take on the day: (4) __________",
        "promptText": "on the day:",
        "acceptableAnswers": [
          "identity card",
          "ID card",
          "identity cards",
          "id card"
        ],
        "hint": "Thẻ căn cước / Thẻ nhận dạng (identity card)",
        "explanation": "Trong bài nói: '...you must have your identity card with you as we've bought a group ticket' (phải mang thẻ căn cước / thẻ cá nhân)."
      },
      {
        "blankIndex": 5,
        "label": "Name of the website page: (5) __________",
        "promptText": "page:",
        "acceptableAnswers": [
          "Birinfo",
          "birinfo",
          "BIRINFO"
        ],
        "hint": "Birinfo (B-I-R-I-N-F-O)",
        "explanation": "Trong bài nói: 'Then look for the word 'Birinfo' in the page index, that's spelt B-I-R-I-N-F-O.' (tên trang Birinfo)."
      },
      {
        "blankIndex": 6,
        "label": "Which day other details will be available to students: (6) __________",
        "promptText": "students:",
        "acceptableAnswers": [
          "Friday",
          "friday"
        ],
        "hint": "Thứ Sáu (Friday)",
        "explanation": "Trong bài nói: 'You'll get copies of this on Friday, so you can read through everything over the weekend.' (Thứ Sáu phát tài liệu)."
      }
    ]
  }
};

if (typeof window !== 'undefined') {
  window.EXAM_DATA_TOPIC11 = EXAM_DATA_TOPIC11;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EXAM_DATA_TOPIC11;
}
