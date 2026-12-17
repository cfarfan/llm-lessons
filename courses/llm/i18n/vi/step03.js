// Tiếng Việt: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "query-key-value": {
    "title": "Query, key, value",
    "summary": "Trong \"The animal didn't cross the street because it was tired\", từ \"it\" đặt câu hỏi, mỗi từ trước đó đưa ra nhãn, và từ khớp nhất trao lại ý nghĩa của nó.",
    "nodes": {
      "sent": {
        "label": "Câu văn",
        "sub": "The animal didn't cross the street because it was tired"
      },
      "animal": {
        "label": "animal",
        "sub": "từ 2"
      },
      "street": {
        "label": "street",
        "sub": "từ 6"
      },
      "it": {
        "label": "it",
        "sub": "từ 8: cái nào?"
      },
      "mats": {
        "label": "Ba ma trận đã học",
        "sub": "vector × Wq → query · × Wk → key · × Wv → value"
      }
    },
    "edges": {
      "q-a": "query",
      "q-s": "query",
      "v-a": "value",
      "v-s": "value"
    },
    "steps": [
      {
        "title": "\"it\" cần biết nó chỉ ai",
        "text": [
          "Đứng một mình, \"it\" có thể chỉ animal hoặc street. Để hữu ích, vector của nó phải kéo ý nghĩa từ một từ đứng trước.",
          "Vì vậy \"it\" phát ra một <b>query</b>: một vector nói lên nó đang tìm gì, đại khái là \"thứ gì đó có thể bị mệt\"."
        ],
        "subs": {
          "it": "query: thứ gì bị mệt?"
        },
        "flows": [
          "query",
          "query"
        ]
      },
      {
        "title": "Mỗi từ đứng trước đưa ra một key",
        "text": [
          "Mỗi từ đứng trước có một <b>key</b>: một vector giới thiệu bản thân nó là gì. Đại khái, \"animal\" nói \"sinh vật sống\" còn \"street\" nói \"địa điểm\".",
          "Key chưa phải câu trả lời, chỉ là nhãn để so khớp."
        ],
        "subs": {
          "animal": "key: sinh vật sống",
          "street": "key: địa điểm"
        },
        "flows": [
          "key",
          "key"
        ]
      },
      {
        "title": "Query gặp key: ra điểm khớp",
        "text": [
          "Query được so sánh với từng key, cho ra một con số cho mỗi từ: <b>điểm khớp (score)</b>. Trong ví dụ nhỏ này, \"animal\" được 8 điểm còn \"street\" được 1 điểm.",
          "Điểm cao nghĩa là \"từ này có thứ tôi cần\"."
        ],
        "labels": {
          "q-a": "điểm 8",
          "q-s": "điểm 1"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "8"
          },
          {
            "label": "street",
            "value": "1"
          }
        ]
      },
      {
        "title": "Bên thắng trao lại value của nó",
        "text": [
          "Mỗi từ cũng có một <b>value</b>: nội dung nó đưa ra khi được chọn. \"animal\" thắng, nên phần lớn value của nó chảy vào \"it\".",
          "Giờ vector của \"it\" mang nghĩa \"con vật, vốn đang mệt\"."
        ],
        "takeaway": "Query: thứ tôi cần. Key: thứ tôi có. Value: thứ tôi trao.",
        "subs": {
          "it": "it ≈ con vật, bị mệt"
        },
        "flows": [
          "animal"
        ]
      },
      {
        "title": "Đổi một từ, đổi kết quả khớp",
        "text": [
          "Giờ câu kết thúc bằng \"because it was too wide\". Query từ \"it\" đổi thành \"thứ gì đó có thể rộng\". Các key vẫn giữ nguyên.",
          "Lần này \"street\" được 7 điểm và \"animal\" được 1, nên value của street chảy vào. Attention <b>phụ thuộc ngữ cảnh</b>: không có danh sách từ cố định sẵn."
        ],
        "subs": {
          "sent": "The animal didn't cross the street because it was too wide",
          "it": "it ≈ con đường, rộng"
        },
        "labels": {
          "q-a": "điểm 1",
          "q-s": "điểm 7"
        },
        "metrics": [
          {
            "label": "animal",
            "value": "1"
          },
          {
            "label": "street",
            "value": "7"
          }
        ],
        "flows": [
          "street"
        ]
      },
      {
        "title": "Cả ba đều ra từ cùng một vector",
        "text": [
          "Query, key và value không được lưu sẵn ở đâu cả. Vector của mỗi token được nhân với ba ma trận đã học, mỗi thứ một phép <b>chiếu (projection)</b>, để tạo ngay tại chỗ.",
          "Trong model 7B của ta, mỗi attention head tạo ra query, key và value dài 128 số cho từng token."
        ],
        "takeaway": "Huấn luyện học các ma trận; query, key và value được tính mới cho từng văn bản.",
        "metrics": [
          {
            "label": "Mỗi head",
            "value": "128 số mỗi loại"
          },
          {
            "label": "Ma trận",
            "value": "Wq · Wk · Wv"
          }
        ],
        "flows": [
          "q · k · v"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trong \"Ana gave Ben the book because he asked\", key của từ nào khớp nhất với query từ \"he\"?",
        "options": [
          "\"book\", danh từ gần nhất",
          "\"Ben\", người nam được nhắc trước đó",
          "\"asked\", từ tiếp theo",
          "\"he\" chỉ có thể nhìn vào chính nó"
        ],
        "why": "\"he\" đặt query tìm một người nam; \"Ben\" đưa ra nhãn đó trong key của mình. Attention khớp theo nội dung chứ không theo khoảng cách."
      },
      {
        "q": "Query, key và value của một token đến từ đâu?",
        "options": [
          "Được tra trong một bảng cố định theo từng từ",
          "Vector hiện tại của nó được nhân với ba ma trận đã học",
          "Tokenizer gán cho chúng",
          "Được sao chép từ token trước đó"
        ],
        "why": "Chúng được tính ngay tại chỗ từ vector của token bằng ba ma trận đã học Wq, Wk và Wv, nên chúng phụ thuộc vào ngữ cảnh."
      }
    ]
  },
  "attention-weights": {
    "title": "Điểm số thành trọng số",
    "summary": "Bốn điểm khớp cho \"it\" đi qua bước chia, softmax và tổng có trọng số, hiện rõ từng con số để bạn tự kiểm tra.",
    "nodes": {
      "the": {
        "label": "The",
        "sub": "key · value"
      },
      "animal": {
        "label": "animal",
        "sub": "key · value"
      },
      "street": {
        "label": "street",
        "sub": "key · value"
      },
      "itself": {
        "label": "it",
        "sub": "key · value"
      },
      "out": {
        "label": "\"it\" mới",
        "sub": "tổng có trọng số các value"
      },
      "rule": {
        "label": "Attention",
        "sub": "softmax(q·k ÷ √d) × values"
      }
    },
    "edges": {
      "t-o": "1",
      "a-o": "6",
      "s-o": "2",
      "i-o": "3"
    },
    "steps": [
      {
        "title": "Tích vô hướng cho ra điểm thô",
        "text": [
          "Query của \"it\" được so với từng key bằng <b>tích vô hướng (dot product)</b>: nhân hai vector theo từng vị trí rồi cộng hết lại. Hướng giống nhau cho số lớn.",
          "Điểm minh họa, với vector d = 4 số: The 1, animal 6, street 2, it 3."
        ],
        "subs": {
          "the": "điểm 1",
          "animal": "điểm 6",
          "street": "điểm 2",
          "itself": "điểm 3"
        },
        "metrics": [
          {
            "label": "Cỡ head d",
            "value": "4 (minh họa)"
          }
        ],
        "callout": "q · k = q₁k₁ + q₂k₂ + q₃k₃ + q₄k₄ = 6"
      },
      {
        "title": "Chia cho √d",
        "text": [
          "Chia mọi điểm cho √d = √4 = 2: 0,5; 3; 1; 1,5. Với vector dài hơn, tích vô hướng sẽ lớn hơn, và điểm quá lớn sẽ khiến bước sau thành được ăn cả ngã về không.",
          "Bước <b>co giãn (scaling)</b> này giữ điểm ở mức vừa phải. Trong model 7B của ta, d = 128 nên nó chia cho √128 ≈ 11,3."
        ],
        "subs": {
          "the": "1 ÷ 2 = 0,5",
          "animal": "6 ÷ 2 = 3",
          "street": "2 ÷ 2 = 1",
          "itself": "3 ÷ 2 = 1,5"
        },
        "labels": {
          "t-o": "0,5",
          "a-o": "3",
          "s-o": "1",
          "i-o": "1,5"
        },
        "metrics": [
          {
            "label": "√d",
            "value": "2"
          },
          {
            "label": "Head thật: √128",
            "value": "≈ 11,3"
          }
        ]
      },
      {
        "title": "Softmax: trọng số có tổng bằng 1",
        "text": [
          "<b>Softmax</b> lấy e mũ từng điểm (1,65; 20,09; 2,72; 4,48), rồi chia từng số cho tổng của chúng là 28,93.",
          "Trọng số: 0,057; 0,694; 0,094; 0,155. Tất cả đều dương, cộng lại bằng 1, và từ khớp nhất chiếm phần lớn."
        ],
        "subs": {
          "the": "e^0,5 = 1,65 → 0,057",
          "animal": "e^3 = 20,09 → 0,694",
          "street": "e^1 = 2,72 → 0,094",
          "itself": "e^1,5 = 4,48 → 0,155"
        },
        "labels": {
          "t-o": "0,057",
          "a-o": "0,694",
          "s-o": "0,094",
          "i-o": "0,155"
        },
        "metrics": [
          {
            "label": "Tổng",
            "value": "28,93"
          },
          {
            "label": "Tổng trọng số",
            "value": "1,000"
          }
        ]
      },
      {
        "title": "Trộn các value theo trọng số đó",
        "text": [
          "Nhân vector value của mỗi từ với trọng số của nó rồi cộng lại: một <b>tổng có trọng số</b>.",
          "Vector mới của \"it\" gồm 0,694 animal, 0,155 chính nó, 0,094 street, 0,057 The. Phần lớn là animal, pha thêm một chút phần còn lại."
        ],
        "subs": {
          "out": "≈ 69% animal"
        },
        "metrics": [
          {
            "label": "Từ \"animal\"",
            "value": "69%"
          }
        ],
        "flows": [
          "0,694 × v",
          "0,155 × v",
          "0,094 × v",
          "0,057 × v"
        ]
      },
      {
        "title": "Mọi token, tất cả cùng lúc",
        "text": [
          "Mọi token đều làm điều tương tự với mọi token nó được phép thấy, trong một lượt duy nhất: một bảng điểm lớn, một softmax mỗi hàng, một tổng có trọng số cho mỗi token.",
          "Các token tự chú ý đến chính văn bản chứa chúng gọi là <b>self-attention</b>. Tất cả chỉ là nhân, cộng và softmax, thứ GPU làm cực nhanh."
        ],
        "takeaway": "Điểm → ÷√d → softmax → trọng số tổng bằng 1 → tổng có trọng số các value.",
        "metrics": [
          {
            "label": "Các bước",
            "value": "dot · ÷√d · softmax · tổng"
          }
        ],
        "flows": [
          "The",
          "animal",
          "street",
          "it"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ba điểm đã co giãn là 2, 2 và 2. Softmax cho ra trọng số attention nào?",
        "options": [
          "2, 2, 2",
          "1, 0, 0",
          "Khoảng 0,33 mỗi cái",
          "0,5; 0,25; 0,25"
        ],
        "why": "Softmax biến các điểm bằng nhau thành trọng số bằng nhau, và trọng số luôn cộng lại bằng 1, nên mỗi cái được 1/3."
      },
      {
        "q": "Vì sao phải chia tích vô hướng cho √d trước khi qua softmax?",
        "options": [
          "Để các trọng số cộng lại bằng 1",
          "Vector dài tạo tích vô hướng lớn, khiến softmax dồn gần hết trọng số vào một token",
          "Để tiết kiệm bộ nhớ",
          "Để che các token tương lai"
        ],
        "why": "Softmax của các điểm quá lớn gần như thành one-hot, khiến gradient tiêu biến. Chia cho √d giữ điểm trong vùng giúp việc học diễn ra tốt."
      }
    ]
  },
  "causal-mask": {
    "title": "Không nhìn trộm tương lai",
    "summary": "Một câu huấn luyện cho ra 5 bài kiểm tra đoán token tiếp theo cùng lúc, nhưng chỉ khi mỗi vị trí bị chặn nhìn các từ đứng sau nó.",
    "nodes": {
      "r1": {
        "label": "The",
        "sub": "đoán \" capital\""
      },
      "r2": {
        "label": "capital",
        "sub": "đoán \" of\""
      },
      "r3": {
        "label": "of",
        "sub": "đoán \" France\""
      },
      "r4": {
        "label": "France",
        "sub": "đoán \" is\""
      },
      "r5": {
        "label": "is",
        "sub": "đoán \" Paris\""
      },
      "legend": {
        "label": "Cột: The · capital · of · France · is",
        "sub": "■ được nhìn · □ bị chặn"
      },
      "rule": {
        "label": "Mặt nạ (mask)",
        "sub": "điểm token sau → −∞, nên softmax cho trọng số 0"
      }
    },
    "edges": {
      "peek": "nhìn trộm"
    },
    "steps": [
      {
        "title": "Một câu, năm bài kiểm tra",
        "text": [
          "Văn bản huấn luyện: \"The capital of France is Paris\". Mỗi vị trí là một bài kiểm tra: sau \"The\" đoán \" capital\"; sau \"capital\" đoán \" of\"; cứ thế tiếp.",
          "Đây là <b>dự đoán token tiếp theo</b>, và một câu cho ra 5 bài kiểm tra cùng lúc."
        ],
        "metrics": [
          {
            "label": "Bài kiểm tra / câu",
            "value": "5"
          }
        ]
      },
      {
        "title": "Không có luật, nó sẽ gian lận",
        "text": [
          "Nếu \"capital\" được chú ý tới mọi token, nó có thể nhìn sang token tiếp theo \" of\" rồi chép lại. Loss huấn luyện tụt gần về 0, còn model chẳng học được gì dùng được.",
          "Thấy trước đáp án khi huấn luyện là <b>rò rỉ (leak)</b>. Khi viết văn bản thật, từ tiếp theo chưa hề tồn tại."
        ],
        "subs": {
          "r1": "■ ■ ■ ■ ■",
          "r2": "■ ■ ■ ■ ■",
          "r3": "■ ■ ■ ■ ■",
          "r4": "■ ■ ■ ■ ■",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Loss huấn luyện",
            "value": "≈ 0"
          },
          {
            "label": "Có ích?",
            "value": "không"
          }
        ],
        "flows": [
          "\" of\""
        ]
      },
      {
        "title": "Chặn mọi token đứng sau",
        "text": [
          "Trước khi qua softmax, đặt điểm của mọi token đứng sau thành −∞. e^−∞ = 0, nên các token đó nhận trọng số 0 và value của chúng không bao giờ đi tới.",
          "Đây là <b>mặt nạ nhân quả (causal mask)</b>: mỗi vị trí chỉ thấy chính nó và các vị trí trước đó."
        ],
        "subs": {
          "r1": "■ □ □ □ □",
          "r2": "■ ■ □ □ □",
          "r3": "■ ■ ■ □ □",
          "r4": "■ ■ ■ ■ □",
          "r5": "■ ■ ■ ■ ■"
        },
        "metrics": [
          {
            "label": "Điểm token sau",
            "value": "−∞ → trọng số 0"
          }
        ]
      },
      {
        "title": "Một tam giác các ô được phép nhìn",
        "text": [
          "Hàng 1 thấy 1 token, hàng 2 thấy 2, đến hàng 5 thấy cả 5. Tổng là 1 + 2 + 3 + 4 + 5 = 15 trong 25 ô.",
          "Các ô được phép tạo thành một <b>tam giác dưới</b>; 10 ô còn lại bị chặn."
        ],
        "metrics": [
          {
            "label": "Được phép",
            "value": "15 trên 25"
          },
          {
            "label": "Bị chặn",
            "value": "10"
          }
        ]
      },
      {
        "title": "Kiểm tra trung thực, tất cả trong một lượt",
        "text": [
          "Nhờ mặt nạ, cả 5 bài kiểm tra chạy <b>song song</b> trong một lượt duy nhất và không bài nào gian lận được. Huấn luyện khớp với thực tế, nơi chỉ có các token trước đó tồn tại.",
          "Khi sinh văn bản cũng theo cùng quy tắc: \" Paris\" được tính từ 5 token đứng trước nó."
        ],
        "takeaway": "Causal mask cho phép một lượt huấn luyện mọi vị trí mà không thấy đáp án.",
        "subs": {
          "r5": "■ ■ ■ ■ ■ → \" Paris\""
        },
        "metrics": [
          {
            "label": "Bài kiểm tra / lượt",
            "value": "5"
          },
          {
            "label": "Loss huấn luyện",
            "value": "trung thực"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một chuỗi huấn luyện có 1.000 token. Với causal mask, một lượt đi xuôi cho ra bao nhiêu bài kiểm tra đoán token tiếp theo?",
        "options": [
          "1, chỉ ở token cuối cùng",
          "Khoảng 1.000, mỗi vị trí một bài",
          "1.000.000, mỗi cặp token một bài",
          "32, mỗi lớp một bài"
        ],
        "why": "Mỗi vị trí dự đoán token đứng sau nó, và mặt nạ giữ mỗi bài kiểm tra trung thực, nên một lượt chấm khoảng 1.000 dự đoán."
      },
      {
        "q": "Ai đó bỏ causal mask khi huấn luyện model. Loss huấn luyện giảm rất nhanh, nhưng khi sinh văn bản lại ra toàn chữ vô nghĩa. Vì sao?",
        "options": [
          "Learning rate trở nên quá cao",
          "Mỗi vị trí nhìn thấy token cần đoán nên học cách chép lại thay vì dự đoán",
          "Bộ từ vựng bị thu nhỏ lại",
          "Softmax không còn cộng lại bằng 1"
        ],
        "why": "Không có mặt nạ, đáp án bị rò rỉ qua attention. Khi sinh văn bản không có token tương lai để chép, nên đường tắt đã học bị hỏng."
      }
    ]
  },
  "multi-head": {
    "title": "Nhiều head, nhiều câu hỏi",
    "summary": "Model 7B chia attention thành 32 head, mỗi head 128 số. Ba trong số đó nhìn vào \"The capital of France is\" vì những lý do khác nhau, cùng một lúc.",
    "nodes": {
      "h1": {
        "label": "Head 1",
        "sub": "từ ngay trước đó"
      },
      "h2": {
        "label": "Head 2",
        "sub": "đang hỏi điều gì"
      },
      "h3": {
        "label": "Head 3",
        "sub": "France → capital"
      },
      "cat": {
        "label": "\"is\", ghép lại",
        "sub": "32 × 128 = 4.096"
      },
      "t1": {
        "label": "The"
      },
      "t2": {
        "label": "capital"
      },
      "t3": {
        "label": "of"
      },
      "t4": {
        "label": "France"
      },
      "t5": {
        "label": "is"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Một câu hỏi là chưa đủ",
        "text": [
          "Để đoán thứ đi sau \"is\", model cần nhiều thông tin cùng lúc: từ ngay trước nó, điều đang được hỏi, quốc gia nào.",
          "Vì vậy attention chạy dưới dạng 32 <b>head</b>, mỗi head chiếu 4.096 số xuống 128 số bằng bộ ma trận query, key, value riêng."
        ],
        "metrics": [
          {
            "label": "Số head",
            "value": "32"
          },
          {
            "label": "Mỗi head",
            "value": "128 số"
          },
          {
            "label": "Tổng",
            "value": "32 × 128 = 4.096"
          }
        ]
      },
      {
        "title": "Head 1: từ ngay trước đó",
        "text": [
          "Head 1 hầu như luôn đặt trọng số vào token đứng ngay trước. Từ \"is\" nó nhìn sang \"France\".",
          "Những head như thế này, gọi là <b>previous-token head</b>, xuất hiện trong hầu hết mọi model đã huấn luyện."
        ],
        "flows": [
          "France"
        ]
      },
      {
        "title": "Head 2: đang hỏi điều gì",
        "text": [
          "Head 2 từ \"is\" nhìn ngược ba từ về \"capital\": thứ mà câu trả lời phải là.",
          "Mỗi head tự <b>chuyên môn hóa</b> trong quá trình huấn luyện: không ai giao câu hỏi, chúng tự hình thành vì giúp giảm loss."
        ],
        "flows": [
          "capital"
        ]
      },
      {
        "title": "Head 3 và 29 head nữa, cùng một lúc",
        "text": [
          "Tại \" France\", head 3 nối ngược về \"capital\": thủ đô của nước Pháp. Cả 32 head chạy song song, <b>mỗi head trên 128 số riêng</b>.",
          "Ba ví dụ này đã được đơn giản hóa; head thật phức tạp hơn và nhiều head kiêm nhiều việc."
        ],
        "flows": [
          "France",
          "capital",
          "capital"
        ]
      },
      {
        "title": "Ghép các câu trả lời lại với nhau",
        "text": [
          "Mỗi head trả về 128 số. Xếp cạnh nhau, chúng <b>nối (concatenate)</b> lại thành 32 × 128 = 4.096, rồi thêm một ma trận đã học nữa trộn chúng lại.",
          "Giờ vector tại \"is\" mang nghĩa \"một thủ đô, của nước Pháp, sắp tới\": sẵn sàng cho \" Paris\"."
        ],
        "takeaway": "Nhiều head nhỏ đặt các câu hỏi khác nhau song song; câu trả lời được ghép vào một vector.",
        "metrics": [
          {
            "label": "Head × kích thước",
            "value": "32 × 128 = 4.096"
          }
        ],
        "flows": [
          "128",
          "128",
          "128"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một model có hidden size 2.048 và 16 head. Query của mỗi head có bao nhiêu số?",
        "options": [
          "16",
          "128",
          "2.048",
          "32.768"
        ],
        "why": "Hidden size được chia đều cho các head: 2.048 ÷ 16 = 128."
      },
      {
        "q": "Vì sao dùng 32 head cỡ 128 thay vì một head cỡ 4.096?",
        "options": [
          "Một head lớn quá chậm để tính",
          "Một head chỉ cho một bộ trọng số mỗi token nên chỉ theo dõi được một quan hệ mỗi lúc; nhiều head theo dõi được nhiều quan hệ",
          "Cần nhiều head để chặn các token tương lai",
          "Mỗi head xử lý một trong 32 lớp"
        ],
        "why": "Một softmax duy nhất chỉ phân bổ được một kiểu chú ý. Các head riêng biệt giúp một token đồng thời nhìn từ trước đó, chủ ngữ và nhiều thứ khác."
      }
    ]
  }
});
