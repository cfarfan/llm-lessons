// Tiếng Việt: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "one-prompt-journey": {
    "title": "Một prompt, một token",
    "summary": "Ana gõ \"The capital of France is\" và theo nó đi qua cả cỗ máy cho đến khi \" Paris\" hiện ra rồi vòng lặp bắt đầu lại.",
    "nodes": {
      "ana": {
        "label": "Prompt của Ana",
        "sub": "\"The capital of France is\""
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "5 token → 5 id"
      },
      "emb": {
        "label": "Embedding",
        "sub": "5 × 4.096 số"
      },
      "layers": {
        "label": "32 lớp",
        "sub": "trộn 5 vector"
      },
      "scores": {
        "label": "Điểm số",
        "sub": "mỗi token 1 điểm: 32.000"
      },
      "pick": {
        "label": "Chọn một",
        "sub": "\" Paris\" (0,92)"
      }
    },
    "edges": {
      "a-t": "văn bản",
      "t-e": "id",
      "e-l": "vector",
      "l-s": "vector cuối",
      "s-p": "xác suất",
      "p-a": "nối vào"
    },
    "steps": [
      {
        "title": "Ana gõ năm từ",
        "text": [
          "Ana gõ <em>The capital of France is</em> rồi nhấn Enter. Một mô hình ngôn ngữ lớn chỉ làm một việc với nó: đoán <b>token tiếp theo</b>, một mẩu văn bản nhỏ.",
          "Hãy theo prompt đi qua cỗ máy, từng hộp một."
        ],
        "metrics": [
          {
            "label": "Số từ đã gõ",
            "value": "5"
          }
        ]
      },
      {
        "title": "Văn bản thành token id",
        "text": [
          "Model không đọc được chữ cái. <b>Tokenizer</b> cắt văn bản thành những mảnh nó biết rồi đổi từng mảnh thành một con số.",
          "Prompt của Ana thành 5 token: The, capital, of, France, is."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "5"
          }
        ],
        "flows": [
          "văn bản"
        ],
        "callout": "ID của GPT-2: 464 · 3139 · 286 · 4881 · 318"
      },
      {
        "title": "Mỗi id thành một dãy số",
        "text": [
          "Mỗi id chọn ra một hàng trong bảng. Hàng đó là một <b>embedding</b>: 4.096 con số đại diện cho token.",
          "Giờ prompt là 5 dãy gồm 4.096 số, tổng cộng 20.480 số. Từ đây trở đi, mọi thứ chỉ còn là số học."
        ],
        "metrics": [
          {
            "label": "Số mỗi token",
            "value": "4.096"
          },
          {
            "label": "Cho 5 token",
            "value": "20.480"
          }
        ],
        "flows": [
          "5 id"
        ]
      },
      {
        "title": "32 lớp trộn các token lại",
        "text": [
          "Các vector đi qua 32 <b>lớp</b>. Ở mỗi lớp, từng token nhìn vào các token trước đó, kéo về thứ nó cần rồi tự biến đổi.",
          "Lên tới đỉnh, vector ở vị trí <em>is</em> mang thông tin \"tiếp theo là một thủ đô, của nước Pháp\"."
        ],
        "metrics": [
          {
            "label": "Số lớp",
            "value": "32"
          },
          {
            "label": "Tham số",
            "value": "7 tỷ"
          }
        ],
        "flows": [
          "5 vector"
        ]
      },
      {
        "title": "Một điểm cho mọi token nó biết",
        "text": [
          "Chỉ vector cuối cùng được dùng. Nó được biến thành một điểm số cho mỗi token trong 32.000 token của bộ từ vựng, rồi chuyển thành <b>xác suất</b> có tổng bằng 1.",
          "\" Paris\" được 0,92, \" the\" 0,03, \" a\" 0,02, \" located\" 0,01 (số minh họa)."
        ],
        "subs": {
          "scores": "Paris 0,92 · the 0,03 · a 0,02"
        },
        "metrics": [
          {
            "label": "Từ vựng",
            "value": "32.000"
          },
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "vector cuối"
        ]
      },
      {
        "title": "Chọn, nối vào, lặp lại",
        "text": [
          "Model chọn \" Paris\" rồi nối nó vào cuối. Prompt giờ có 6 token, và cả hành trình lại chạy thêm lần nữa để lấy token tiếp theo.",
          "Mỗi lượt một token, cho tới khi gặp token dừng hoặc chạm giới hạn độ dài. Cách sinh văn bản này gọi là <b>tự hồi quy (autoregressive)</b>."
        ],
        "takeaway": "LLM là một vòng lặp: văn bản vào, một token ra, nối vào, lặp lại.",
        "subs": {
          "ana": "\"The capital of France is Paris\""
        },
        "metrics": [
          {
            "label": "Token hiện tại",
            "value": "6"
          },
          {
            "label": "Token mỗi lượt",
            "value": "1"
          }
        ],
        "flows": [
          "0,92",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana yêu cầu một câu trả lời dài 300 token. Model phải chạy qua 32 lớp khoảng bao nhiêu lượt để viết nó?",
        "options": [
          "1 lượt, cả câu trả lời ra cùng lúc",
          "Khoảng 32 lượt, mỗi lớp một lượt",
          "Khoảng 300 lượt, mỗi token một lượt",
          "Khoảng 32.000 lượt, mỗi token trong từ vựng một lượt"
        ],
        "why": "Mỗi lượt tạo ra một token rồi nối vào trước lượt sau. Câu trả lời 300 token cần khoảng 300 lượt."
      },
      {
        "q": "Việc model chọn \" Paris\" thực sự diễn ra ở đâu?",
        "options": [
          "Tokenizer tra nó trong một bảng dữ kiện",
          "Vector cuối thành xác suất trên cả 32.000 token rồi một token được chọn",
          "Embedding của \" France\" vốn đã chứa sẵn từ \" Paris\"",
          "32 lớp mỗi lớp bỏ phiếu cho một từ"
        ],
        "why": "Chỉ bước cuối mới chọn: điểm số của toàn bộ từ vựng trở thành xác suất, và token tiếp theo được chọn từ đó."
      }
    ]
  },
  "what-a-model-is": {
    "title": "Model chỉ là những con số",
    "summary": "Một model 7B là tệp 14 GB chứa 7 tỷ con số. Cùng đoạn code đó, với số ngẫu nhiên nó nói nhảm; với số đã huấn luyện nó đáp \" Paris\".",
    "nodes": {
      "w": {
        "label": "Tệp trọng số",
        "sub": "7.000.000.000 con số"
      },
      "code": {
        "label": "Code của model",
        "sub": "vài trăm dòng"
      },
      "ana": {
        "label": "Ana",
        "sub": "\"The capital of France is\""
      },
      "out": {
        "label": "Đầu ra",
        "sub": "token tiếp theo"
      },
      "lab": {
        "label": "Phòng lab",
        "sub": "hàng nghìn GPU"
      }
    },
    "edges": {
      "a-c": "prompt",
      "w-c": "nạp vào",
      "c-o": "token",
      "l-w": "nhích số"
    },
    "steps": [
      {
        "title": "Tải một model, nhận về một tệp",
        "text": [
          "Tải một model \"7B\" xuống và bạn nhận được một tệp lớn. Bên trong là 7 tỷ con số gọi là <b>trọng số (weight)</b> (hay tham số).",
          "Không có từ ngữ, không có dữ kiện, không có luật nào do ai viết. Chỉ toàn số."
        ],
        "metrics": [
          {
            "label": "Trọng số",
            "value": "7 tỷ"
          }
        ]
      },
      {
        "title": "Mỗi con số chiếm 2 byte",
        "text": [
          "Mỗi trọng số được lưu dưới dạng số 16-bit: 2 byte. 7 tỷ × 2 byte = 14 GB, đó là lý do tệp model nặng như vậy.",
          "Hãy coi mỗi trọng số như một <b>núm vặn</b> trên bàn điều khiển khổng lồ."
        ],
        "subs": {
          "w": "7 tỷ núm vặn · 14 GB"
        },
        "metrics": [
          {
            "label": "Byte mỗi số",
            "value": "2"
          },
          {
            "label": "Kích thước tệp",
            "value": "14 GB"
          }
        ],
        "callout": "0.0132, -0.4107, 0.2290, …"
      },
      {
        "title": "Code ngắn biến núm vặn thành câu trả lời",
        "text": [
          "<b>Code của model</b> rất ngắn: vài trăm dòng dùng để nhân và cộng các con số của prompt với trọng số.",
          "Nó giống hệt nhau với mọi model cùng kiến trúc. Code quyết định cách tính; trọng số quyết định thứ đi ra."
        ],
        "metrics": [
          {
            "label": "Code",
            "value": "~ 300 dòng"
          },
          {
            "label": "Trọng số",
            "value": "14 GB"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          "token"
        ]
      },
      {
        "title": "Núm vặn ngẫu nhiên: nói nhảm",
        "text": [
          "Đặt cả 7 tỷ núm vặn về giá trị ngẫu nhiên rồi chạy cùng đoạn code. Ana nhận về một mớ vô nghĩa.",
          "Mọi model đều bắt đầu từ đây: <b>khởi tạo ngẫu nhiên</b>. Code hoàn toàn ổn; chỉ là các con số chưa có ý nghĩa gì."
        ],
        "subs": {
          "w": "giá trị ngẫu nhiên"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "≈ 1 trên 32.000"
          }
        ],
        "flows": [
          "prompt",
          "zq"
        ],
        "callout": "\"…is zq lamp ownership 77\""
      },
      {
        "title": "Huấn luyện chỉ thay đổi các con số",
        "text": [
          "Phòng lab cho model xem hàng nghìn tỷ token văn bản. Sau mỗi batch, từng núm vặn được nhích đi một chút để đoán đúng hơn.",
          "Đó là <b>huấn luyện (training)</b>. Nó không bao giờ viết code hay luật; nó chỉ đổi 7 tỷ con số."
        ],
        "subs": {
          "w": "huấn luyện trên 2 nghìn tỷ token"
        },
        "metrics": [
          {
            "label": "Văn bản huấn luyện",
            "value": "2 nghìn tỷ token"
          },
          {
            "label": "Tài nguyên tính",
            "value": "GPU × nhiều tuần"
          }
        ],
        "flows": [
          "nhích số"
        ]
      },
      {
        "title": "Núm vặn đã huấn luyện: Paris",
        "text": [
          "Cùng code, cùng prompt, các con số mới. Giờ đầu ra là \" Paris\" với xác suất 0,92.",
          "Vậy một <b>model</b> là code cộng trọng số, và toàn bộ những gì nó học nằm trong trọng số. Đổi tệp là đổi model."
        ],
        "takeaway": "Cùng code, khác số, khác model. Huấn luyện chỉ thay đổi các con số.",
        "subs": {
          "out": "\" Paris\" (0,92)"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "14 GB",
          "prompt",
          " Paris"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hai công ty phát hành hai model 7B dùng chung hoàn toàn một đoạn code. Vì sao chúng có thể hành xử hoàn toàn khác nhau?",
        "options": [
          "Một bên chắc chắn đã bí mật sửa code",
          "Trọng số của chúng khác nhau vì được huấn luyện trên dữ liệu khác nhau",
          "Một tệp nặng 14 GB còn tệp kia nặng 7 GB",
          "Chúng dùng tokenizer khác nhau; trọng số không quan trọng"
        ],
        "why": "Hành vi nằm ở trọng số. Cùng kiến trúc nhưng dữ liệu huấn luyện khác nhau sẽ cho ra các con số khác nhau, tức là một model khác."
      },
      {
        "q": "Một model 13 tỷ tham số được lưu với 2 byte mỗi trọng số. Tệp nặng khoảng bao nhiêu?",
        "options": [
          "13 GB",
          "26 GB",
          "6,5 GB",
          "2 GB"
        ],
        "why": "13 tỷ trọng số × 2 byte = 26 tỷ byte ≈ 26 GB. Tham số × số byte mỗi tham số cho ra dung lượng."
      }
    ]
  }
});
