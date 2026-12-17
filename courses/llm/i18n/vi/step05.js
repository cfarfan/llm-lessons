// Tiếng Việt: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "web-data-cleaning": {
    "title": "Từ web thành dữ liệu huấn luyện",
    "summary": "Phòng lab thu thập 100 trang web và giữ lại khoảng 15: các bộ lọc ngôn ngữ, chất lượng và trùng lặp loại bỏ phần lớn web trước khi huấn luyện một token nào.",
    "nodes": {
      "web": {
        "label": "Thu thập web",
        "sub": "100 trang"
      },
      "ext": {
        "label": "Trích xuất",
        "sub": "HTML → văn bản"
      },
      "lang": {
        "label": "Ngôn ngữ",
        "sub": "giữ tiếng Anh"
      },
      "qual": {
        "label": "Chất lượng",
        "sub": "luật + bộ phân loại"
      },
      "dedup": {
        "label": "Loại trùng",
        "sub": "bỏ bản gần giống"
      },
      "pii": {
        "label": "Dữ liệu cá nhân",
        "sub": "email, IP"
      },
      "tok": {
        "label": "Tokenize",
        "sub": "văn bản → id"
      },
      "out": {
        "label": "Tập huấn luyện",
        "sub": "còn 15 trang"
      },
      "bin": {
        "label": "Loại bỏ",
        "sub": "0 trang"
      }
    },
    "edges": {
      "q-d": "30 trang"
    },
    "steps": [
      {
        "title": "Thu thập rồi bóc bỏ HTML",
        "text": [
          "Phòng lab bắt đầu từ một <b>bản thu thập web (web crawl)</b> như Common Crawl, hàng tỷ trang lưu dưới dạng HTML thô. Hãy theo dõi 100 trang trong số đó (số minh họa).",
          "Đầu tiên văn bản được trích xuất: menu, quảng cáo, script và chân trang bị cắt bỏ."
        ],
        "metrics": [
          {
            "label": "Số trang",
            "value": "100"
          }
        ],
        "flows": [
          "100 trang"
        ]
      },
      {
        "title": "Giữ đúng ngôn ngữ",
        "text": [
          "Một <b>bộ nhận diện ngôn ngữ</b> chạy nhanh gán nhãn cho từng trang. Với model ưu tiên tiếng Anh, 45 trong 100 trang là ngôn ngữ khác và bị gạt sang một bên."
        ],
        "subs": {
          "lang": "55 tiếng Anh",
          "bin": "45 trang"
        },
        "metrics": [
          {
            "label": "Trang còn lại",
            "value": "55"
          }
        ],
        "flows": [
          "100",
          "45 ngôn ngữ khác"
        ]
      },
      {
        "title": "Bỏ nội dung rác",
        "text": [
          "Các quy tắc và một <b>bộ phân loại chất lượng</b> loại bỏ spam, danh sách từ vô nghĩa, văn bản lỗi và các trang toàn mẫu dựng sẵn. 25 trang nữa bị loại.",
          "FineWeb cho thấy bước này là một trong những đòn bẩy lớn nhất đối với chất lượng model."
        ],
        "subs": {
          "qual": "30 trang tốt",
          "bin": "70 trang"
        },
        "metrics": [
          {
            "label": "Trang còn lại",
            "value": "30"
          }
        ],
        "flows": [
          "55",
          "25 rác"
        ]
      },
      {
        "title": "Xóa các bản gần giống nhau",
        "text": [
          "Cùng một bài báo, giấy phép hay trang sản phẩm xuất hiện trên hàng nghìn trang web. Bộ phát hiện <b>gần trùng lặp</b> (MinHash) chỉ giữ một bản. Ở đây một nửa trong 30 trang là bản sao.",
          "Văn bản lặp lại vừa tốn tài nguyên tính toán vừa khiến model học thuộc lòng từng chữ."
        ],
        "subs": {
          "dedup": "15 trang duy nhất",
          "bin": "85 trang"
        },
        "metrics": [
          {
            "label": "Trang còn lại",
            "value": "15"
          },
          {
            "label": "Đã loại",
            "value": "85"
          }
        ],
        "flows": [
          "30",
          "15 bản sao"
        ]
      },
      {
        "title": "Che dữ liệu cá nhân",
        "text": [
          "Các trang có thể chứa địa chỉ email và IP. Những <b>PII</b> (thông tin định danh cá nhân) này được thay bằng placeholder để model không học và lặp lại chúng."
        ],
        "flows": [
          "15"
        ],
        "callout": "ana@example.com → [EMAIL]"
      },
      {
        "title": "Tokenize ở quy mô web",
        "text": [
          "Cuối cùng văn bản thành các token id. Làm ở quy mô thật, đây chính là <b>FineWeb</b>: 96 bản chụp Common Crawl được lọc thành khoảng 15 nghìn tỷ token, cùng cỡ với ~15 nghìn tỷ của Llama 3."
        ],
        "takeaway": "Phần lớn web bị bỏ đi. Thứ còn lại sạch hơn chứ không chỉ nhỏ hơn.",
        "metrics": [
          {
            "label": "Giữ lại",
            "value": "15 / 100"
          },
          {
            "label": "FineWeb",
            "value": "~15 nghìn tỷ token"
          }
        ],
        "flows": [
          "văn bản",
          "token id"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một công thức nấu ăn bị sao chép lên 2.000 trang web trong dữ liệu thu thập. Vì sao nên xóa hết và chỉ giữ một bản?",
        "options": [
          "Không được phép đưa công thức nấu ăn vào dữ liệu huấn luyện",
          "Model sẽ tốn tài nguyên tính toán cho nó 2.000 lần và dễ học thuộc lòng từng chữ",
          "Bản trùng làm tokenizer chạy chậm hơn"
        ],
        "why": "Loại trùng giúp tiết kiệm tài nguyên tính toán và giảm học vẹt; thấy cùng một văn bản một lần dạy gần như ngang thấy nó 2.000 lần."
      },
      {
        "q": "Lab A huấn luyện trên 2 nghìn tỷ token chưa lọc; lab B trên 1 nghìn tỷ token được lọc kỹ, với cùng lượng tính toán. Bên nào thường đạt điểm cao hơn?",
        "options": [
          "Lab A: nhiều dữ liệu luôn thắng",
          "Lab B: lọc chất lượng thường thắng kích thước thô",
          "Hai bên đạt điểm như nhau"
        ],
        "why": "Các bộ dữ liệu như FineWeb cho thấy lọc kỹ và loại trùng giúp tăng điểm benchmark ở cùng ngân sách huấn luyện."
      }
    ]
  },
  "next-token-loss": {
    "title": "Bài học duy nhất: đoán token tiếp theo",
    "summary": "Mỗi token tiếp theo trong \"The capital of France is Paris\" là một bài kiểm tra, chấm bằng −ln của xác suất model gán cho nó: 4,6 ở mức 0,01 và 0,08 ở mức 0,92.",
    "nodes": {
      "text": {
        "label": "Văn bản huấn luyện",
        "sub": "\"The capital of France is Paris\""
      },
      "model": {
        "label": "Model 7B",
        "sub": "đang huấn luyện"
      },
      "pred": {
        "label": "Dự đoán sau \" is\"",
        "sub": "p(\" Paris\") = ?"
      },
      "loss": {
        "label": "Loss",
        "sub": "−ln p(token đúng)"
      },
      "all": {
        "label": "Một câu, 5 bài kiểm tra",
        "sub": "The→capital · capital→of · of→France · France→is · is→Paris"
      }
    },
    "edges": {
      "t-m": "đọc",
      "m-p": "đoán",
      "p-l": "chấm điểm",
      "l-m": "gradient"
    },
    "steps": [
      {
        "title": "Che từ tiếp theo rồi đoán",
        "text": [
          "Pre-training chỉ có một nhiệm vụ: <b>dự đoán token tiếp theo</b>. Model đọc \"The capital of France is\" và phải gán xác suất cho từng token trong 32.000 token xem thứ gì đi tiếp.",
          "Chính văn bản chứa sẵn đáp án: \" Paris\". Không cần gán nhãn."
        ],
        "metrics": [
          {
            "label": "Lựa chọn",
            "value": "32.000"
          },
          {
            "label": "Đáp án đúng",
            "value": "\" Paris\""
          }
        ],
        "flows": [
          "5 token",
          "32.000 xác suất"
        ]
      },
      {
        "title": "Lúc đầu: 0,01 cho đáp án đúng",
        "text": [
          "Giai đoạn đầu huấn luyện, model chỉ cho \" Paris\" mức 0,01. <b>Loss</b> bằng −ln của xác suất gán cho token đúng: −ln 0,01 ≈ 4,6.",
          "Xác suất nhỏ cho đáp án đúng nghĩa là loss lớn."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,01",
          "loss": "−ln 0,01 ≈ 4,6"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,01"
          },
          {
            "label": "Loss",
            "value": "4,6"
          }
        ],
        "flows": [
          "p = 0,01"
        ]
      },
      {
        "title": "Nhích mọi trọng số",
        "text": [
          "Backpropagation tìm <b>gradient</b>: từng trọng số trong 7 tỷ trọng số nên nhích theo hướng nào để \" Paris\" có khả năng cao hơn một chút. Một bước nhỏ được thực hiện.",
          "Mọi trọng số dịch đi một tẹo; không trọng số đơn lẻ nào \"lưu\" đáp án."
        ],
        "subs": {
          "model": "đã nhích trọng số"
        },
        "flows": [
          "nhích 7B trọng số"
        ]
      },
      {
        "title": "Về sau: 0,92 và loss nhỏ",
        "text": [
          "Sau nhiều <b>bước huấn luyện</b> như vậy trên nhiều văn bản, model cho \" Paris\" mức 0,92. Giờ loss là −ln 0,92 ≈ 0,08.",
          "Loss chỉ về 0 khi model chắc chắn và đúng, nên nó cứ liên tục đẩy về phía token đúng."
        ],
        "subs": {
          "pred": "p(\" Paris\") = 0,92",
          "loss": "−ln 0,92 ≈ 0,08",
          "model": "đang huấn luyện"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Loss",
            "value": "0,08"
          }
        ],
        "flows": [
          "\" Paris\" 0,92",
          "p = 0,92"
        ]
      },
      {
        "title": "Mọi vị trí là một bài kiểm tra",
        "text": [
          "Cùng một lượt chấm điểm mọi vị trí một lúc: 6 token cho 5 dự đoán, mỗi cái chấm cùng cách. Causal mask giữ cho mỗi dự đoán không thấy đáp án của nó.",
          "Đây là học <b>tự giám sát (self-supervised)</b>: văn bản tự chấm điểm chính nó."
        ],
        "metrics": [
          {
            "label": "Bài kiểm tra / lượt",
            "value": "5"
          }
        ],
        "flows": [
          "6 token"
        ]
      },
      {
        "title": "Hàng nghìn tỷ bài kiểm tra nhỏ",
        "text": [
          "Model Llama 2 7B đã thấy 2 nghìn tỷ token, tức khoảng 2 nghìn tỷ bài kiểm tra như thế. Loss trung bình trên một batch là <b>đường cong huấn luyện</b> mà phòng lab theo dõi đi xuống."
        ],
        "takeaway": "Pre-training là một câu hỏi được hỏi hàng nghìn tỷ lần: thứ gì đi tiếp theo?",
        "subs": {
          "loss": "trung bình batch"
        },
        "metrics": [
          {
            "label": "Token đã thấy",
            "value": "2 nghìn tỷ"
          },
          {
            "label": "Nhiệm vụ",
            "value": "token tiếp theo"
          }
        ],
        "flows": [
          "batch",
          "cập nhật"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model gán cho token tiếp theo đúng xác suất 0,5. Loss cho vị trí đó (log tự nhiên) là bao nhiêu?",
        "options": [
          "0,5",
          "khoảng 0,69",
          "1,0",
          "khoảng 4,6"
        ],
        "why": "Loss = −ln p(đúng) = −ln 0,5 ≈ 0,69. Nó chỉ bằng 0 tại p = 1 và tăng nhanh khi p giảm (4,6 tại 0,01)."
      },
      {
        "q": "Một tài liệu huấn luyện có 1.000 token. Một lượt đi xuôi chấm điểm bao nhiêu dự đoán token tiếp theo?",
        "options": [
          "1",
          "999",
          "1.000 × 1.000"
        ],
        "why": "Mọi vị trí trừ vị trí cuối đều dự đoán token đi sau nó, tất cả chạy song song nhờ causal mask."
      }
    ]
  },
  "scaling-laws": {
    "title": "Lớn hơn, nhiều dữ liệu hơn, tính nhiều hơn",
    "summary": "Loss giảm theo quy luật với kích thước, dữ liệu và lượng tính toán: phòng lab lên kế hoạch chạy 7B từ các lần chạy nhỏ và biết vì sao Llama 2 dùng 2 nghìn tỷ token thay vì 140 tỷ.",
    "nodes": {
      "small": {
        "label": "Lần chạy nhỏ",
        "sub": "rẻ hơn nhiều"
      },
      "law": {
        "label": "Scaling law",
        "sub": "loss theo lượng tính"
      },
      "big": {
        "label": "Lần chạy lớn",
        "sub": "dự đoán trước loss"
      },
      "n": {
        "label": "Tham số N",
        "sub": "7 tỷ"
      },
      "d": {
        "label": "Token D",
        "sub": "? token"
      },
      "c": {
        "label": "Lượng tính",
        "sub": "6 × N × D FLOP"
      },
      "rule": {
        "label": "Quy tắc Chinchilla",
        "sub": "~20 token mỗi tham số"
      }
    },
    "edges": {
      "s-l": "khớp đường cong",
      "l-b": "dự đoán",
      "c-b": "ngân sách"
    },
    "steps": [
      {
        "title": "Lần chạy nhỏ dự đoán lần chạy lớn",
        "text": [
          "Trước khi chi hàng triệu đô, phòng lab huấn luyện một bậc thang các model nhỏ rồi vẽ loss cuối cùng theo lượng tính toán đã dùng. Các điểm nằm trên một đường cong mượt.",
          "Đường cong đó là một <b>scaling law</b>: kéo dài nó ra là bạn biết trước loss của lần chạy lớn trước khi bấm nút."
        ],
        "metrics": [
          {
            "label": "Chi phí chạy nhỏ",
            "value": "ít hơn nhiều"
          }
        ],
        "flows": [
          "các mức loss",
          "dự báo"
        ]
      },
      {
        "title": "Ba núm vặn, một ngân sách",
        "text": [
          "Huấn luyện tốn khoảng 6 FLOP cho mỗi tham số trên mỗi token: <b>lượng tính toán</b> ≈ 6 × N × D. Model 7B trên 2 nghìn tỷ token cần 6 × 7×10⁹ × 2×10¹² = 8,4×10²² phép tính.",
          "Thêm tham số hay thêm token đều làm giảm loss, và cả hai đều tốn tài nguyên tính toán."
        ],
        "subs": {
          "d": "2 nghìn tỷ"
        },
        "metrics": [
          {
            "label": "N",
            "value": "7 tỷ"
          },
          {
            "label": "D",
            "value": "2 nghìn tỷ"
          },
          {
            "label": "Lượng tính",
            "value": "8,4×10²² FLOP"
          }
        ],
        "flows": [
          "7 tỷ",
          "2 nghìn tỷ",
          "8,4×10²² FLOP"
        ]
      },
      {
        "title": "Điểm cân bằng tối ưu tính toán",
        "text": [
          "Với ngân sách cố định, nghiên cứu Chinchilla của DeepMind thấy loss thấp nhất ở mức khoảng 20 token huấn luyện cho mỗi tham số. Sự cân bằng đó gọi là <b>tối ưu tính toán (compute-optimal)</b>.",
          "Với 7 tỷ tham số: 7 tỷ × 20 = 140 tỷ token."
        ],
        "subs": {
          "d": "140 tỷ, tối ưu"
        },
        "metrics": [
          {
            "label": "Token / tham số",
            "value": "20"
          },
          {
            "label": "D tối ưu",
            "value": "140 tỷ"
          }
        ],
        "callout": "7 tỷ × 20 = 140 tỷ token"
      },
      {
        "title": "Llama 2 cố tình huấn luyện vượt 14×",
        "text": [
          "Llama 2 7B học trên 2 nghìn tỷ token, gấp khoảng 14× mức \"tối ưu\" 140 tỷ (≈ 286 mỗi tham số). Huấn luyện tốn hơn, nhưng đổi lại là một model tốt hơn ở cùng kích thước nhỏ.",
          "Model nhỏ chạy rẻ cho hàng triệu người dùng: <b>chi phí inference</b> quan trọng hơn chi phí huấn luyện."
        ],
        "subs": {
          "d": "2 nghìn tỷ, gấp 14×",
          "big": "Llama 2 7B"
        },
        "metrics": [
          {
            "label": "Tối ưu",
            "value": "140 tỷ"
          },
          {
            "label": "Llama 2",
            "value": "2 nghìn tỷ"
          },
          {
            "label": "Tỷ lệ",
            "value": "≈ 14×"
          }
        ],
        "flows": [
          "2 nghìn tỷ",
          "7B tốt hơn"
        ]
      },
      {
        "title": "Mượt, nhưng mỗi bước đắt gấp 10×",
        "text": [
          "Đường cong tuân theo quy luật lũy thừa: cứ tăng 10× lượng tính toán thì loss giảm cùng một tỷ lệ, nên mỗi bước tiến lại nhỏ hơn trước mà tốn gấp 10×. Đó là <b>lợi ích giảm dần</b>, và là lý do các lần huấn luyện đầu bảng cần hàng nghìn GPU suốt nhiều tuần."
        ],
        "takeaway": "Loss dự đoán được từ N, D và lượng tính toán, nên các phòng lab lên kế hoạch chạy lớn từ chạy nhỏ.",
        "subs": {
          "law": "quy luật lũy thừa"
        },
        "flows": [
          "10× tính toán",
          "lợi ích nhỏ hơn"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Theo quy tắc ~20 token mỗi tham số, khoảng bao nhiêu token là tối ưu tính toán cho model 70B?",
        "options": [
          "140 tỷ",
          "1,4 nghìn tỷ",
          "14 nghìn tỷ",
          "70 tỷ"
        ],
        "why": "70 tỷ × 20 = 1,4 nghìn tỷ token. (Bản thân Chinchilla là model 70B huấn luyện trên 1,4 nghìn tỷ token.)"
      },
      {
        "q": "Vì sao một phòng lab lại huấn luyện model 7B trên 2 nghìn tỷ token, vượt xa mức tối ưu tính toán 140 tỷ?",
        "options": [
          "Vì quy tắc đó không áp dụng cho model nhỏ",
          "Để có model tốt hơn ở kích thước vẫn rẻ khi phục vụ người dùng",
          "Vì nhiều token hơn giúp huấn luyện rẻ hơn"
        ],
        "why": "Tối ưu tính toán chỉ giảm thiểu chi phí huấn luyện. Nếu hàng triệu người dùng model đó, huấn luyện thêm cho model nhỏ sẽ hoàn vốn qua chi phí inference rẻ hơn."
      }
    ]
  },
  "training-across-gpus": {
    "title": "Chia việc huấn luyện ra nhiều GPU",
    "summary": "Huấn luyện model 7B cần 112 GB và 8,4×10²² phép tính: quá lớn và quá chậm cho một GPU, nên phòng lab chia ma trận, chia lớp và chia dữ liệu qua 1.024 GPU.",
    "nodes": {
      "batch": {
        "label": "Dữ liệu huấn luyện",
        "sub": "2 nghìn tỷ token"
      },
      "one": {
        "label": "Một H100",
        "sub": "bộ nhớ 80 GB"
      },
      "s1": {
        "label": "Server 1",
        "sub": "8 GPU chia mỗi ma trận"
      },
      "s2": {
        "label": "Server 2",
        "sub": "lớp 9–16"
      },
      "s3": {
        "label": "Server 3",
        "sub": "lớp 17–24"
      },
      "s4": {
        "label": "Server 4",
        "sub": "lớp 25–32"
      },
      "copies": {
        "label": "Bản sao 2–32",
        "sub": "cùng model, dữ liệu khác"
      },
      "ar": {
        "label": "Trung bình gradient",
        "sub": "all-reduce"
      }
    },
    "edges": {
      "4-a": "gradient",
      "c-a": "gradient"
    },
    "steps": [
      {
        "title": "Một GPU: quá chật, quá chậm",
        "text": [
          "Huấn luyện cần khoảng 16 byte mỗi tham số (trọng số, gradient, trạng thái optimizer): 7B × 16 = 112 GB. Một H100 chỉ có 80 GB, nên model <b>không nhét vừa</b>.",
          "Và 8,4×10²² phép tính với tốc độ giả định 400 nghìn tỷ phép/giây (khoảng 40% đỉnh ~1.000 nghìn tỷ của H100) sẽ ngốn một GPU khoảng 6,7 năm."
        ],
        "metrics": [
          {
            "label": "Cần",
            "value": "112 GB"
          },
          {
            "label": "H100",
            "value": "80 GB"
          },
          {
            "label": "Một GPU",
            "value": "≈ 6,7 năm"
          }
        ],
        "flows": [
          "112 GB"
        ]
      },
      {
        "title": "Cắt từng ma trận: tensor parallel",
        "text": [
          "<b>Tensor parallelism</b> cắt mỗi ma trận trọng số thành 8 lát, mỗi GPU trong server giữ một lát. Từng GPU tính lát của mình và trao đổi kết quả ở mỗi lớp.",
          "Việc đó cần kết nối cực nhanh nên nằm gọn trong một server. Bộ nhớ mỗi GPU: 112 ÷ 8 = 14 GB."
        ],
        "subs": {
          "s1": "8 GPU · 14 GB mỗi GPU"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "8"
          },
          {
            "label": "Mỗi GPU",
            "value": "14 GB"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Chia các lớp: pipeline parallel",
        "text": [
          "<b>Pipeline parallelism</b> giao 8 trong 32 lớp cho mỗi server trong 4 server. Một batch được chia thành các micro-batch chạy nối tiếp như dây chuyền lắp ráp, để cả 4 đều bận.",
          "Mỗi GPU giờ chỉ giữ 112 ÷ 32 = 3,5 GB trạng thái, còn dư chỗ cho các giá trị kích hoạt."
        ],
        "subs": {
          "s1": "lớp 1–8"
        },
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × 8 = 32"
          },
          {
            "label": "Mỗi GPU",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "micro-batch 1",
          "micro-batch 1",
          "micro-batch 2",
          "micro-batch 1"
        ]
      },
      {
        "title": "Nhân bản tất cả: data parallel",
        "text": [
          "<b>Data parallelism</b> chạy 32 bản sao của cụm 32-GPU đó, mỗi bản học trên dữ liệu khác nhau. Sau mỗi bước chúng tính trung bình gradient (all-reduce), để mọi bản sao cập nhật giống hệt nhau."
        ],
        "metrics": [
          {
            "label": "Bản sao",
            "value": "32"
          },
          {
            "label": "Cùng cập nhật",
            "value": "mọi bản sao"
          }
        ],
        "flows": [
          "gradient",
          "gradient"
        ]
      },
      {
        "title": "1.024 GPU: vài ngày thay vì nhiều năm",
        "text": [
          "Gộp lại ta có <b>song song 3D (3D parallelism)</b>: 8 × 4 × 32 = 1.024 GPU. Nếu mở rộng lý tưởng, 6,7 năm ÷ 1.024 ≈ 2,4 ngày.",
          "Chạy thực tế tốn thêm thời gian truyền thông tin và xử lý GPU hỏng. Các model đầu bảng dùng hàng nghìn GPU trong nhiều tuần."
        ],
        "takeaway": "Chia ma trận trong một server, chia lớp giữa các server và chia dữ liệu giữa các bản sao.",
        "metrics": [
          {
            "label": "GPU",
            "value": "1.024"
          },
          {
            "label": "Thời gian lý tưởng",
            "value": "≈ 2,4 ngày"
          }
        ],
        "flows": [
          "batch",
          "gradient",
          "gradient"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kiểu song song nào cần kết nối nhanh nhất nên phải giữ trong cùng một server?",
        "options": [
          "Data parallelism",
          "Tensor parallelism",
          "Pipeline parallelism"
        ],
        "why": "Các GPU tensor-parallel trao đổi kết quả trung gian ngay bên trong từng lớp, rất nhiều lần mỗi bước; các bản data-parallel chỉ trao đổi gradient một lần mỗi bước."
      },
      {
        "q": "Trong data parallelism, các bản sao trao đổi gì sau mỗi bước huấn luyện?",
        "options": [
          "Dữ liệu huấn luyện của chúng",
          "Gradient của chúng, sau đó tính trung bình",
          "Không gì cả: mỗi bản huấn luyện một model riêng"
        ],
        "why": "Tính trung bình gradient (all-reduce) giúp mọi bản sao thực hiện cùng một cập nhật, nên chúng vẫn là một model duy nhất học trên nhiều dữ liệu hơn."
      }
    ]
  }
});
