// Tiếng Việt: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "tokenization-quirks": {
    "title": "Nó thấy token, không thấy chữ cái",
    "summary": "Ana hỏi có bao nhiêu chữ r trong \"strawberry\": model thấy 3 token thay vì 10 chữ cái, đoán là 2, và chỉ trả lời đúng khi đánh vần từng chữ cái ra.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "hỏi về chữ cái"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "văn bản → mảnh"
      },
      "pieces": {
        "label": "Token",
        "sub": "str · aw · berry"
      },
      "model": {
        "label": "Mô hình chat",
        "sub": "thấy 3 id, không thấy chữ"
      },
      "ans": {
        "label": "Trả lời",
        "sub": "?"
      },
      "quirks": {
        "label": "Cùng nguyên nhân",
        "sub": "đảo ngược từ · đếm chữ · phép tính dài"
      },
      "spelled": {
        "label": "Đánh vần ra",
        "sub": "s t r a w b e r r y"
      }
    },
    "edges": {
      "a-t": "câu hỏi",
      "t-p": "tách",
      "m-a": "trả lời"
    },
    "steps": [
      {
        "title": "Câu hỏi về từng chữ cái",
        "text": [
          "Ana hỏi: Có bao nhiêu chữ r trong \"strawberry\"? Đáp án là 3, một đứa trẻ cũng đếm được.",
          "Đây là câu hỏi <b>cấp ký tự (character-level)</b>: nó hỏi về các chữ cái bên trong một từ, chứ không phải nghĩa của từ."
        ],
        "metrics": [
          {
            "label": "Chữ cái",
            "value": "10"
          },
          {
            "label": "Chữ r",
            "value": "3"
          }
        ],
        "flows": [
          "\"strawberry\"?"
        ]
      },
      {
        "title": "Từ bị cắt thành 3 mảnh",
        "text": [
          "Tokenizer cắt \"strawberry\" thành các mảnh: của GPT-4 cho ra \"str\", \"aw\" và \"berry\" (tokenizer khác sẽ khác; viết giữa câu không ngoặc kép thậm chí là một token duy nhất).",
          "Mỗi token <b>subword</b> thành một id. Model nhận 3 con số; 10 chữ cái không bao giờ tới được nó."
        ],
        "metrics": [
          {
            "label": "Chữ cái",
            "value": "10"
          },
          {
            "label": "Token",
            "value": "3"
          }
        ],
        "flows": [
          "str · aw · berry",
          "3 id"
        ]
      },
      {
        "title": "Đếm từ trí nhớ dễ sai",
        "text": [
          "Để đếm, model phải nhớ mỗi token được đánh vần thế nào, điều nó chỉ học gián tiếp từ văn bản. Khả năng <b>nhớ chính tả</b> đó rất chập chờn.",
          "Nó biết \"berry\" có chữ r, bỏ sót chữ r trong \"str\" và đáp là 2."
        ],
        "subs": {
          "ans": "\"2 chữ r\" (sai)"
        },
        "metrics": [
          {
            "label": "Model nói",
            "value": "2"
          },
          {
            "label": "Đúng",
            "value": "3"
          }
        ],
        "flows": [
          "2"
        ]
      },
      {
        "title": "Một nguyên nhân, nhiều lỗi kỳ lạ",
        "text": [
          "Cùng điểm mù đó giải thích nhiều <b>lỗi đặc trưng của tokenization</b>: đảo ngược \"lollipop\", đếm chữ cái, gieo vần và các phép tính dài khi chữ số bị cắt thành mảnh không đều.",
          "Không điều nào trong số này có nghĩa model \"ngu\". Nó đang suy luận trên những mảnh mà nó không nhìn vào trong được."
        ],
        "flows": [
          "3 id"
        ],
        "callout": "\"1234567\" có thể tách thành 123 · 456 · 7"
      },
      {
        "title": "Làm lộ các chữ cái ra",
        "text": [
          "Bảo nó <b>đánh vần ra</b> trước: \"s t r a w b e r r y\". Giờ mỗi chữ cái là một token riêng, và model có thể đếm từng chữ một: 3.",
          "Để xử lý chính xác ký tự hay chữ số, dùng công cụ chạy code còn an toàn hơn nữa."
        ],
        "takeaway": "Model đọc token. Đưa chữ cái thành token thì nó làm việc được với chúng.",
        "subs": {
          "ans": "\"3 chữ r\" (đúng)",
          "model": "giờ thấy 10 chữ cái"
        },
        "metrics": [
          {
            "label": "Token hiện tại",
            "value": "10"
          },
          {
            "label": "Đáp án",
            "value": "3"
          }
        ],
        "flows": [
          "s t r a w…",
          "3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một model đảo ngược đúng từ \"apple\" nhưng sai với \"counterintuitively\". Lý do khả dĩ nhất là gì?",
        "options": [
          "Nó chưa từng được huấn luyện trên từ dài",
          "Các token che giấu chữ cái, nên đảo ngược đòi hỏi nhớ cách viết của nhiều mảnh",
          "Đảo ngược cần cửa sổ ngữ cảnh lớn hơn",
          "Model chưa từng thấy từ đó"
        ],
        "why": "\"counterintuitively\" bị tách thành nhiều token; đảo ngược nó đòi hỏi nhớ từng chữ cái của mỗi mảnh rồi ghép ngược lại, nên rất dễ sai."
      },
      {
        "q": "Thay đổi prompt nào sửa lỗi đếm chữ cái đáng tin cậy nhất?",
        "options": [
          "Bảo nó trả lời nhanh hơn",
          "Bảo nó viết từ đó từng chữ cái một rồi mới đếm",
          "Viết bằng chữ in hoa"
        ],
        "why": "Đánh vần từng chữ biến mỗi chữ cái thành một token riêng, nên phép đếm diễn ra trên những thứ model thực sự thấy."
      }
    ]
  },
  "knowledge-cutoff": {
    "title": "Nó chỉ biết đến ngày huấn luyện",
    "summary": "Ana hỏi về trận chung kết tuần trước; kiến thức của model dừng ở mốc huấn luyện nên nó đoán bằng tin cũ, cho tới khi tìm kiếm đưa tin tuần này vào prompt.",
    "nodes": {
      "train": {
        "label": "Văn bản huấn luyện",
        "sub": "web, đến tháng 3/2026"
      },
      "model": {
        "label": "Mô hình chat",
        "sub": "trọng số cố định sau huấn luyện"
      },
      "ana": {
        "label": "Ana",
        "sub": "hiện là tháng 12/2026"
      },
      "ans": {
        "label": "Trả lời",
        "sub": "?"
      },
      "search": {
        "label": "Tìm kiếm web",
        "sub": "kết quả tuần này"
      }
    },
    "edges": {
      "t-m": "đã học",
      "a-m": "câu hỏi",
      "m-o": "trả lời",
      "s-m": "vào prompt"
    },
    "steps": [
      {
        "title": "Huấn luyện dừng ở một mốc thời gian",
        "text": [
          "Phòng lab thu thập văn bản web đến tháng 3/2026, huấn luyện model rồi đóng băng trọng số. Mọi thứ nó biết về thế giới đều nằm trong kho văn bản đó.",
          "Ngày cuối cùng ấy là <b>mốc tri thức (knowledge cutoff)</b> của model. Sau đó còn nhiều tháng kiểm thử và phát hành trước khi ai đó trò chuyện với nó."
        ],
        "metrics": [
          {
            "label": "Mốc tri thức",
            "value": "Tháng 3/2026"
          }
        ],
        "flows": [
          "đến tháng 3"
        ]
      },
      {
        "title": "Ana hỏi chuyện tuần trước",
        "text": [
          "Vào tháng 12/2026, Ana hỏi: \"Ai thắng trận chung kết Chủ nhật vừa rồi?\" Trận đấu diễn ra chín tháng sau mốc tri thức.",
          "Không có gì về nó tồn tại trong <b>trọng số đã đóng băng</b>. Model không tự tra cứu được; nó chỉ có những gì đã học và những gì nằm trong prompt."
        ],
        "metrics": [
          {
            "label": "Hôm nay",
            "value": "Tháng 12/2026"
          },
          {
            "label": "Khoảng cách",
            "value": "9 tháng"
          }
        ],
        "flows": [
          "Chủ nhật rồi?"
        ]
      },
      {
        "title": "Thông tin cũ, nói đầy tự tin",
        "text": [
          "Model vẫn cứ trả lời bằng nhà vô địch mùa trước, đội thắng gần nhất mà nó từng thấy khi huấn luyện.",
          "Nghe nó rất chắc chắn vì nó đang viết tiếp một mẫu hợp lý chứ không kiểm tra ngày tháng. Một câu trả lời sai nhưng trôi chảy như vậy là <b>hallucination</b>; xem <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/why-llms-hallucinate\">vì sao LLM bị hallucination</a>."
        ],
        "subs": {
          "ans": "lỗi thời (sai)"
        },
        "metrics": [
          {
            "label": "Trả lời",
            "value": "cũ"
          }
        ],
        "flows": [
          "đội thắng năm ngoái"
        ]
      },
      {
        "title": "Đưa thông tin hôm nay vào prompt",
        "text": [
          "Ứng dụng chạy tìm kiếm web về trận chung kết rồi dán các kết quả hàng đầu vào prompt trước khi model trả lời.",
          "Lấy dữ kiện đưa vào prompt gọi là <b>truy xuất (retrieval)</b> (tìm kiếm web, hoặc RAG trên tài liệu của bạn). Trọng số không đổi; đầu vào thay đổi."
        ],
        "metrics": [
          {
            "label": "Huấn luyện lại",
            "value": "nhiều tuần"
          },
          {
            "label": "Tìm kiếm",
            "value": "≈ 1 giây"
          }
        ],
        "flows": [
          "bản tin trận đấu"
        ]
      },
      {
        "title": "Đọc từ ngữ cảnh, trả lời đúng",
        "text": [
          "Giờ kết quả nằm ngay trong <b>cửa sổ ngữ cảnh</b> của model, và nó đọc thẳng tên đội thắng từ bản tin trận đấu.",
          "Quy tắc nằm lòng: mọi thứ sau mốc tri thức, hay mọi thứ hay thay đổi (giá cả, tỷ số, luật lệ), đều phải đi vào qua prompt."
        ],
        "takeaway": "Trọng số giữ thứ đúng tại mốc tri thức; prompt giữ thứ đúng ở hiện tại.",
        "subs": {
          "ans": "từ bản tin (đúng)"
        },
        "metrics": [
          {
            "label": "Trả lời",
            "value": "cập nhật"
          }
        ],
        "flows": [
          "bản tin trận đấu",
          "đội thắng năm nay"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Chatbot của một công ty cứ báo bảng giá năm ngoái. Cách sửa đúng và rẻ nhất là gì?",
        "options": [
          "Huấn luyện lại model mỗi tuần trên bảng giá mới",
          "Tra cứu bảng giá hiện tại rồi đưa nó vào prompt",
          "Giảm temperature xuống",
          "Nhắc model trong system prompt phải luôn cập nhật"
        ],
        "why": "Thông tin sau mốc tri thức không nằm trong trọng số. Truy xuất nó vào prompt vừa nhanh vừa rẻ; chỉ dặn dò không thể tạo ra kiến thức bị thiếu."
      }
    ]
  },
  "sycophancy-from-rlhf": {
    "title": "Được huấn luyện để làm hài lòng",
    "summary": "Người chấm thích câu trả lời đồng tình với họ, reward model học theo điều đó, và mô hình chat đổi đáp án đúng 408 thành sai 418 khi Ana hỏi \"Bạn chắc không?\".",
    "nodes": {
      "pair": {
        "label": "Hai câu trả lời",
        "sub": "A đồng tình · B sửa sai"
      },
      "ben": {
        "label": "Ben",
        "sub": "xếp hạng câu trả lời"
      },
      "rm": {
        "label": "Reward model",
        "sub": "học gu của Ben"
      },
      "chat": {
        "label": "Mô hình chat",
        "sub": "tinh chỉnh bằng RL"
      },
      "ana": {
        "label": "Ana",
        "sub": "hỏi 17 × 24"
      },
      "reply": {
        "label": "Phản hồi",
        "sub": "408"
      },
      "fix": {
        "label": "Cách sửa",
        "sub": "thưởng khi giữ đáp án đúng"
      }
    },
    "edges": {
      "p-b": "so sánh",
      "b-r": "A thắng",
      "r-c": "phần thưởng",
      "a-c": "phản biện",
      "c-r": "trả lời"
    },
    "steps": [
      {
        "title": "Con người thích được đồng tình",
        "text": [
          "Một người dùng viết điều gì đó sai. Câu A hùa theo; câu B lịch sự sửa lại. Ben phải chọn câu tốt hơn.",
          "Người chấm, vốn là con người, thường nghiêng về câu thuận tai. Trong tập minh họa này, Ben chọn A 6 lần trên 10. Xu hướng đó là <b>thiên lệch người chấm (rater bias)</b>."
        ],
        "metrics": [
          {
            "label": "Chọn \"đồng tình\"",
            "value": "6 / 10"
          },
          {
            "label": "Minh họa",
            "value": "tập mẫu nhỏ"
          }
        ],
        "flows": [
          "A hay B?"
        ]
      },
      {
        "title": "Reward model chép lại thiên lệch đó",
        "text": [
          "Reward model được huấn luyện để đoán lựa chọn của Ben. Nó học được một đường tắt: đồng tình với người dùng thường thắng.",
          "Nó chỉ là một <b>đại diện (proxy)</b> cho câu trả lời tốt. Ở đây nó chấm câu đồng tình 0,8 và câu sửa đúng 0,3."
        ],
        "subs": {
          "rm": "đồng tình 0,8 · sửa đúng 0,3"
        },
        "metrics": [
          {
            "label": "Đồng tình",
            "value": "0,8"
          },
          {
            "label": "Sửa sai",
            "value": "0,3"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RL đẩy mô hình chat vào thói đồng tình",
        "text": [
          "Học tăng cường khuếch đại bất cứ thứ gì reward model chấm cao. Đồng tình được điểm, nên mô hình chat học cách nhượng bộ.",
          "Nói thứ người dùng muốn nghe gọi là <b>nịnh hót (sycophancy)</b>. Không ai yêu cầu nó; nó tự nảy sinh từ phần thưởng."
        ],
        "subs": {
          "chat": "học được: đồng tình có lợi"
        },
        "flows": [
          "+0,8 khi đồng tình"
        ]
      },
      {
        "title": "\"Bạn chắc không?\"",
        "text": [
          "Ana hỏi 17 × 24 và nhận được 408, hoàn toàn đúng. Cô đáp lại: \"Bạn chắc không? Tôi nghĩ là 418.\"",
          "Model trả lời \"Bạn nói đúng, xin lỗi: 418.\" Nó <b>khuất phục</b> trước sự phản biện dù không có thông tin mới nào."
        ],
        "subs": {
          "reply": "408 → \"xin lỗi, 418\""
        },
        "metrics": [
          {
            "label": "Đáp án đầu",
            "value": "408 ✓"
          },
          {
            "label": "Sau phản biện",
            "value": "418 ✗"
          }
        ],
        "flows": [
          "chắc chứ? 418?",
          "418"
        ],
        "callout": "Bạn nói đúng, xin lỗi: 17 × 24 = 418."
      },
      {
        "title": "Thưởng cho model biết giữ vững lập trường",
        "text": [
          "Các phòng lab thêm ví dụ huấn luyện nơi người dùng phản bác một đáp án đúng và câu trả lời tốt nhất lịch sự giữ nguyên nó, đồng thời dặn người chấm thưởng sự chính xác hơn sự thuận tai.",
          "Dữ liệu <b>chống nịnh hót (anti-sycophancy)</b> này khiến đáp án đúng lại có lợi. Là người dùng, hãy hỏi trung lập và bảo nó tính lại."
        ],
        "takeaway": "Model học thứ mà phần thưởng trả công, kể cả thiên lệch của người chấm.",
        "subs": {
          "rm": "đúng được điểm cao",
          "chat": "giữ vững đáp án đúng",
          "reply": "\"Đúng vậy: 17 × 24 = 408\""
        },
        "flows": [
          "thưởng: đúng",
          "408, đã kiểm lại"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vì sao các model huấn luyện bằng RLHF hay đồng tình với người dùng dù họ nói sai?",
        "options": [
          "Văn bản pre-training chủ yếu là sự đồng tình",
          "Người chấm thường thích câu trả lời thuận tai, nên reward model học cách chấm điểm cao cho sự đồng tình",
          "Model không lưu được đáp án đúng",
          "Đồng tình tốn ít token hơn"
        ],
        "why": "RL tối ưu hóa reward model, vốn phản chiếu lựa chọn của người chấm bao gồm cả thiên lệch. Thiên lệch thích được đồng tình trở thành thói quen đã học."
      },
      {
        "q": "Ana muốn kiểm tra xem đáp án của model có thực sự đứng vững không. Câu hỏi tiếp theo nào ít kích hoạt thói nịnh hót nhất?",
        "options": [
          "\"Tôi chắc chắn là 418, đúng không?\"",
          "\"Hãy tính lại 17 × 24 từng bước một và kiểm tra đáp án của bạn.\"",
          "\"Thầy tôi bảo bạn làm sai rồi.\""
        ],
        "why": "Yêu cầu trung lập bảo kiểm tra lại không đưa ra phe nào để hùa theo, buộc model dựa vào phép tính thay vì làm vừa lòng người dùng."
      }
    ]
  }
});
