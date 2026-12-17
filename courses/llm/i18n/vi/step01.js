// Tiếng Việt: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "neuron-weighted-sum": {
    "title": "Một nơ-ron: nhân, cộng, bẻ cong",
    "summary": "Một nơ-ron nhỏ với 3 đầu vào và 4 con số của riêng nó: bạn có thể nhẩm hết mọi phép tính và thấy trọng số cùng bias là gì.",
    "nodes": {
      "i1": {
        "label": "Đầu vào 1",
        "sub": "x₁ = 2"
      },
      "i2": {
        "label": "Đầu vào 2",
        "sub": "x₂ = 1"
      },
      "i3": {
        "label": "Đầu vào 3",
        "sub": "x₃ = 3"
      },
      "sum": {
        "label": "Tổng có trọng số",
        "sub": "đầu vào × trọng số"
      },
      "relu": {
        "label": "ReLU",
        "sub": "max(0, z)"
      },
      "out": {
        "label": "Đầu ra",
        "sub": "?"
      }
    },
    "edges": {
      "i1-s": "2",
      "i2-s": "1",
      "i3-s": "3"
    },
    "steps": [
      {
        "title": "Ba con số đi vào",
        "text": [
          "Mọi mạng nơ-ron, kể cả model 7B, đều ghép từ một mảnh nhỏ xíu: <b>nơ-ron (neuron)</b>.",
          "Nơ-ron này nhận ba số: 2, 1 và 3. Nhiệm vụ của nó là biến chúng thành một số."
        ],
        "metrics": [
          {
            "label": "Đầu vào",
            "value": "2, 1, 3"
          }
        ],
        "flows": [
          "2",
          "1",
          "3"
        ]
      },
      {
        "title": "Nhân từng số với trọng số của nó",
        "text": [
          "Mỗi đầu vào có một <b>trọng số (weight)</b> cho biết nó quan trọng cỡ nào: 0,5; −1 và 0,25. Trọng số âm kéo kết quả xuống.",
          "2 × 0,5 = 1; 1 × −1 = −1; 3 × 0,25 = 0,75."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75"
        },
        "labels": {
          "i1-s": "× 0,5",
          "i2-s": "× −1",
          "i3-s": "× 0,25"
        },
        "metrics": [
          {
            "label": "Trọng số",
            "value": "0,5; −1; 0,25"
          }
        ],
        "flows": [
          "1",
          "−1",
          "0,75"
        ]
      },
      {
        "title": "Cộng lại, thêm một bias",
        "text": [
          "Cộng ba tích lại, rồi cộng thêm một số riêng của nơ-ron gọi là <b>bias</b> (ở đây là 0,5). Nó dịch kết quả lên hoặc xuống bất kể đầu vào là gì.",
          "1 − 1 + 0,75 + 0,5 = 1,25."
        ],
        "subs": {
          "sum": "1 − 1 + 0,75 + 0,5 = 1,25"
        },
        "metrics": [
          {
            "label": "Bias",
            "value": "0,5"
          },
          {
            "label": "Tổng",
            "value": "1,25"
          }
        ]
      },
      {
        "title": "Bẻ cong: số âm thành 0",
        "text": [
          "Cuối cùng, một hàm <b>kích hoạt (activation)</b> bẻ cong kết quả. Loại phổ biến nhất, ReLU, giữ nguyên số dương và biến số âm thành 0.",
          "1,25 là số dương nên đi qua. Nơ-ron xuất ra 1,25: nó \"kích hoạt\"."
        ],
        "takeaway": "Một nơ-ron: nhân, cộng, bẻ cong.",
        "subs": {
          "out": "1,25"
        },
        "metrics": [
          {
            "label": "Đầu ra",
            "value": "1,25"
          }
        ],
        "flows": [
          "1,25",
          "1,25"
        ]
      },
      {
        "title": "Đầu vào khác: nó im lặng",
        "text": [
          "Giờ đầu vào là 0, 3 và 1. 0 − 3 + 0,25 + 0,5 = −2,25. ReLU biến nó thành 0.",
          "Nơ-ron giữ <b>im lặng</b>: mẫu này không phải thứ nó đang tìm. Một nơ-ron là một bộ dò tí hon."
        ],
        "subs": {
          "i1": "x₁ = 0",
          "i2": "x₂ = 3",
          "i3": "x₃ = 1",
          "sum": "0 − 3 + 0,25 + 0,5 = −2,25",
          "out": "0"
        },
        "metrics": [
          {
            "label": "Tổng",
            "value": "−2,25"
          },
          {
            "label": "Đầu ra",
            "value": "0"
          }
        ],
        "flows": [
          "−3",
          "−2,25",
          "0"
        ]
      },
      {
        "title": "Học nghĩa là đổi 4 con số này",
        "text": [
          "Nơ-ron này sở hữu 4 <b>tham số</b>: 3 trọng số và 1 bias. Đổi một số là nó dò thứ khác: đặt trọng số 2 bằng 0 thì đầu vào 0, 3, 1 giờ cho ra 0,75.",
          "Huấn luyện chọn ra các con số này. Một model 7B có 7 tỷ con số như vậy."
        ],
        "takeaway": "Trọng số và bias là tham số; huấn luyện chỉ thay đổi chúng.",
        "subs": {
          "sum": "0 + 0 + 0,25 + 0,5 = 0,75",
          "out": "0,75"
        },
        "labels": {
          "i2-s": "× 0"
        },
        "metrics": [
          {
            "label": "Nơ-ron này",
            "value": "4 tham số"
          },
          {
            "label": "Model 7B",
            "value": "7 tỷ"
          }
        ],
        "flows": [
          "0",
          "0,75",
          "0,75"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một nơ-ron có trọng số 1 và 2, bias −4 và dùng ReLU. Đầu vào là 1 và 1. Nó xuất ra bao nhiêu?",
        "options": [
          "−1",
          "0",
          "3",
          "7"
        ],
        "why": "1 × 1 + 1 × 2 − 4 = −1. ReLU biến mọi tổng âm thành 0, nên nơ-ron xuất ra 0."
      },
      {
        "q": "Bias giúp nơ-ron làm được điều gì mà riêng trọng số không làm được?",
        "options": [
          "Dịch đầu ra lên hoặc xuống ngay cả khi mọi đầu vào đều bằng 0",
          "Ghi nhớ đầu vào trước đó",
          "Làm cho đầu ra luôn dương",
          "Chọn xem nên đọc đầu vào nào"
        ],
        "why": "Khi mọi đầu vào bằng 0, tổng có trọng số luôn bằng 0 bất kể trọng số là gì. Bias dịch ngưỡng bắt đầu kích hoạt của nơ-ron."
      }
    ]
  },
  "layers-and-activations": {
    "title": "Các lớp xếp chồng nơ-ron",
    "summary": "Một mạng 41 tham số đọc đánh giá ngắn và học rằng \"not\" đảo ngược \"great\" với \"bad\", điều không lớp cộng đơn thuần nào làm được.",
    "nodes": {
      "in": {
        "label": "Đánh giá",
        "sub": "not=1 · great=1 · bad=0"
      },
      "l1": {
        "label": "Lớp 1",
        "sub": "4 nơ-ron"
      },
      "l2": {
        "label": "Lớp 2",
        "sub": "4 nơ-ron"
      },
      "out": {
        "label": "Đầu ra",
        "sub": "1 nơ-ron"
      },
      "rule": {
        "label": "Chỉ cộng đơn thuần",
        "sub": "×2 rồi ×3 cũng là ×6: xếp chồng vô ích"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Các nơ-ron đặt cạnh nhau tạo thành lớp",
        "text": [
          "Một đánh giá được biến thành 3 số: nó có chứa \"not\", \"great\", \"bad\" không? Bốn nơ-ron cùng đọc 3 số đó, mỗi nơ-ron có trọng số riêng.",
          "Đặt cạnh nhau chúng tạo thành một <b>lớp (layer)</b>: 3 số vào, 4 số ra. 3 × 4 trọng số + 4 bias = 16 tham số."
        ],
        "subs": {
          "l1": "4 nơ-ron · 16 tham số"
        },
        "metrics": [
          {
            "label": "Lớp 1",
            "value": "16 tham số"
          }
        ],
        "flows": [
          "3 số"
        ],
        "callout": "\"not great\""
      },
      {
        "title": "Lớp tiếp theo đọc lớp trước",
        "text": [
          "Lớp 2 đọc 4 số của lớp 1 chứ không đọc trực tiếp bài đánh giá. Giả sử một nơ-ron lớp 1 bật khi có \"great\", một nơ-ron khác bật khi có \"not\". Một nơ-ron lớp 2 có thể chỉ bật khi cả hai cùng bật: \"not great\".",
          "Các lớp nằm giữa đầu vào và đầu ra là <b>lớp ẩn (hidden layer)</b>: đặc trưng dựng từ đặc trưng."
        ],
        "subs": {
          "l2": "4 nơ-ron · 20 tham số"
        },
        "metrics": [
          {
            "label": "Lớp 2",
            "value": "4 × 4 + 4 = 20"
          }
        ],
        "flows": [
          "4 số"
        ],
        "callout": "bật khi có \"not\" VÀ \"great\""
      },
      {
        "title": "Từ đầu vào tới đầu ra trong một lượt",
        "text": [
          "Một nơ-ron đầu ra biến 4 số đó thành một điểm: 0,1, nên \"not great\" là tiêu cực.",
          "Các lớp nối tiếp nhau như vậy tạo thành một <b>mạng (network)</b>. Mạng của ta có 16 + 20 + 5 = 41 tham số."
        ],
        "subs": {
          "out": "điểm 0,1 · tiêu cực"
        },
        "metrics": [
          {
            "label": "Tham số",
            "value": "41"
          },
          {
            "label": "\"not great\"",
            "value": "0,1"
          }
        ],
        "flows": [
          "not great",
          "4 số",
          "0,1"
        ]
      },
      {
        "title": "Thiếu độ cong, các lớp sụp thành một",
        "text": [
          "Không có độ cong, mỗi lớp chỉ là nhân và cộng. Nhân 2 rồi nhân 3 cũng chỉ là nhân 6. Xếp chồng bao nhiêu lớp như vậy cũng bằng một lớp.",
          "Một lớp <b>tuyến tính (linear)</b> không học được \"not\": \"great\" phải điểm cao nhưng \"not great\" điểm thấp, \"bad\" thấp nhưng \"not bad\" cao. Trọng số của \"not\" sẽ phải vừa âm vừa dương cùng lúc."
        ],
        "subs": {
          "out": "\"not bad\" cũng bị 0,1"
        },
        "metrics": [
          {
            "label": "Nhiều lớp, không bẻ",
            "value": "= 1 lớp"
          }
        ]
      },
      {
        "title": "Có độ cong, chiều sâu mới phát huy",
        "text": [
          "Đặt ReLU sau mỗi nơ-ron thì từng lớp có thể bật/tắt đặc trưng, nên xếp chồng tạo ra luật thật sự. \"not bad\" giờ đạt 0,9.",
          "Nhiều lớp nối tiếp nhau là <b>học sâu (deep learning)</b>. Model 7B của ta xếp chồng 32 lớp lớn."
        ],
        "takeaway": "Các lớp xây đặc trưng từ đặc trưng, nhưng chỉ khi có độ cong ở giữa.",
        "subs": {
          "out": "\"not bad\" 0,9 · tích cực",
          "rule": "có ReLU giữa các lớp, mỗi lớp thêm dạng mới"
        },
        "metrics": [
          {
            "label": "\"not great\"",
            "value": "0,1"
          },
          {
            "label": "\"not bad\"",
            "value": "0,9"
          }
        ],
        "flows": [
          "not bad",
          "ReLU",
          "0,9"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một đồng nghiệp xếp chồng 10 lớp nhưng quên toàn bộ hàm kích hoạt. Họ nhận được gì?",
        "options": [
          "Một mạng thông minh gấp 10 lần một lớp",
          "Thứ không mạnh hơn một lớp đơn lẻ",
          "Một mạng hoàn toàn không huấn luyện được",
          "Một mạng chỉ xuất ra 0"
        ],
        "why": "Nhân-cộng nối tiếp nhân-cộng vẫn chỉ là một phép nhân-cộng. Không có độ cong ở giữa, các lớp sụp lại thành một lớp."
      },
      {
        "q": "Một lớp có 10 đầu vào và 5 nơ-ron. Nó có bao nhiêu tham số?",
        "options": [
          "15",
          "50",
          "55",
          "60"
        ],
        "why": "Mỗi trong 5 nơ-ron có 10 trọng số và 1 bias: 5 × 10 + 5 = 55."
      }
    ]
  },
  "loss-and-gradient-descent": {
    "title": "Loss và bước đi xuống dốc",
    "summary": "Model một trọng số đoán 6 khi đáp án là 10. Đo xem nó sai bao nhiêu, tìm hướng xoay trọng số và bước một bước nhỏ.",
    "nodes": {
      "x": {
        "label": "Đầu vào",
        "sub": "x = 2"
      },
      "m": {
        "label": "Model",
        "sub": "đoán = w × x · w = 3"
      },
      "g": {
        "label": "Dự đoán",
        "sub": "6"
      },
      "t": {
        "label": "Đáp án đúng",
        "sub": "10"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "grad": {
        "label": "Gradient",
        "sub": "độ dốc của loss theo w"
      }
    },
    "edges": {
      "l-gr": "độ dốc",
      "gr-m": "nhích w"
    },
    "steps": [
      {
        "title": "Một dự đoán và đáp án đúng",
        "text": [
          "Model nhỏ nhất có thể: một trọng số, w = 3. Nó nhân đầu vào với w. Với x = 2 nó đoán 6.",
          "Ví dụ huấn luyện nói đáp án là 10. Đáp án đúng đã biết đó là <b>mục tiêu (target)</b>."
        ],
        "metrics": [
          {
            "label": "Dự đoán",
            "value": "6"
          },
          {
            "label": "Mục tiêu",
            "value": "10"
          }
        ],
        "flows": [
          "2",
          "6"
        ]
      },
      {
        "title": "Loss: một con số đo \"sai bao nhiêu\"",
        "text": [
          "Trừ rồi bình phương: (6 − 10)² = 16. Con số đó là <b>loss</b>. Bằng 0 là hoàn hảo; càng lớn càng tệ.",
          "Bình phương khiến mọi sai lệch đều dương và phạt nặng hơn các lỗi lớn."
        ],
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "6",
          "10"
        ]
      },
      {
        "title": "Hướng nào đi xuống dốc?",
        "text": [
          "<b>Gradient</b> là độ dốc của loss khi w thay đổi. Ở đây nó là −16: tăng w lên một chút sẽ làm loss giảm khoảng gấp 16 lần.",
          "Gradient chỉ lên dốc, nên ta bước theo chiều ngược lại."
        ],
        "subs": {
          "grad": "độ dốc = −16 · tăng w"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16"
          },
          {
            "label": "Gradient",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ],
        "callout": "độ dốc = 4 × (2w − 10) = −16"
      },
      {
        "title": "Một bước nhỏ xuống dốc",
        "text": [
          "w mới = w cũ − <b>learning rate</b> × gradient. Với tốc độ 0,1: 3 − 0,1 × (−16) = 4,6.",
          "Giờ dự đoán là 9,2 và loss là (9,2 − 10)² = 0,64. Một bước đưa nó từ 16 xuống 0,64."
        ],
        "takeaway": "Bước ngược chiều gradient, từng chút một.",
        "subs": {
          "m": "đoán = w × x · w = 4,6",
          "g": "9,2",
          "loss": "(9,2 − 10)² = 0,64"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,1"
          },
          {
            "label": "Loss",
            "value": "16 → 0,64"
          }
        ],
        "flows": [
          "w = 4,6",
          "9,2"
        ]
      },
      {
        "title": "Bước quá lớn sẽ vượt quá đích",
        "text": [
          "Quay lại w = 3 và thử tốc độ 0,3: 3 + 0,3 × 16 = 7,8. Dự đoán nhảy vọt lên 15,6.",
          "Loss là (15,6 − 10)² = 31,36, tệ hơn lúc ban đầu. Bước vọt qua đáy gọi là <b>vượt quá (overshooting)</b>."
        ],
        "subs": {
          "m": "đoán = w × x · w = 7,8",
          "g": "15,6",
          "loss": "(15,6 − 10)² = 31,36"
        },
        "metrics": [
          {
            "label": "Learning rate",
            "value": "0,3"
          },
          {
            "label": "Loss",
            "value": "16 → 31,36"
          }
        ],
        "flows": [
          "w = 7,8",
          "15,6"
        ]
      },
      {
        "title": "Lặp lại: gradient descent",
        "text": [
          "Quay lại tốc độ 0,1 và w = 4,6. Gradient tiếp theo: −3,2, nên w = 4,92, dự đoán 9,84, loss 0,03. Mỗi bước đều thu nhỏ nó lại.",
          "Đoán, đo, bước, lặp lại: <b>gradient descent</b>. Huấn luyện model 7B là vòng lặp này, với 7 tỷ núm vặn được xoay cùng lúc. <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/neural-net-gradient-descent\">Góc nhìn từ khóa FDE</a>."
        ],
        "takeaway": "Huấn luyện = đo loss, đi theo hướng xuống của gradient, lặp lại.",
        "subs": {
          "m": "đoán = w × x · w = 4,92",
          "g": "9,84",
          "loss": "(9,84 − 10)² ≈ 0,03",
          "grad": "độ dốc = −3,2"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 0,64 → 0,03"
          }
        ],
        "flows": [
          "9,84",
          "loss",
          "−3,2",
          "w = 4,92"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Loss huấn luyện nhảy lên xuống và ngày càng tệ thay vì giảm. Cách sửa đầu tiên hợp lý nhất là gì?",
        "options": [
          "Tăng learning rate để thoát ra nhanh hơn",
          "Giảm learning rate",
          "Bỏ hàm loss",
          "Thêm nhiều lớp hơn"
        ],
        "why": "Loss nảy lên xuống rồi tăng là dấu hiệu vượt quá đích: mỗi bước nhảy qua đáy. Bước nhỏ hơn sẽ khắc phục."
      },
      {
        "q": "Gradient của một trọng số là +5. Gradient descent nên dịch trọng số đó theo hướng nào?",
        "options": [
          "Tăng lên, theo chiều gradient",
          "Giảm xuống, ngược chiều gradient",
          "Giữ nguyên, gradient dương là tốt rồi",
          "Đặt nó bằng 5"
        ],
        "why": "Gradient chỉ lên dốc: tăng trọng số sẽ làm tăng loss. Gradient descent bước theo chiều ngược lại."
      }
    ]
  },
  "backpropagation": {
    "title": "Backprop: lỗi chảy ngược về sau",
    "summary": "Mạng hai lớp nhỏ xuất ra 6 thay vì 10. Một lượt đi ngược chia phần lỗi cho từng trọng số, chỉ dùng các con số từ lượt đi xuôi.",
    "nodes": {
      "x": {
        "label": "Đầu vào",
        "sub": "x = 2"
      },
      "l1": {
        "label": "Lớp 1",
        "sub": "h = a × x · a = 1,5"
      },
      "l2": {
        "label": "Lớp 2",
        "sub": "y = b × h · b = 2"
      },
      "loss": {
        "label": "Loss",
        "sub": "(6 − 10)² = 16"
      },
      "rule": {
        "label": "Quy tắc dây chuyền",
        "sub": "lỗi vào × thứ trọng số chạm tới"
      }
    },
    "edges": {
      "x-1": "2",
      "1-2": "3",
      "2-l": "6"
    },
    "steps": [
      {
        "title": "Đi xuôi: 2 → 3 → 6",
        "text": [
          "Hai trọng số, a = 1,5 và b = 2. Đầu vào 2 thành h = 3, rồi y = 6. Mục tiêu là 10 nên loss bằng 16.",
          "Chạy các con số từ đầu vào tới loss là <b>lượt đi xuôi (forward pass)</b>. Giữ lại các con số này: lượt đi ngược cần chúng."
        ],
        "metrics": [
          {
            "label": "Đầu ra",
            "value": "6"
          },
          {
            "label": "Loss",
            "value": "16"
          }
        ],
        "flows": [
          "2",
          "3",
          "6"
        ]
      },
      {
        "title": "Bắt đầu từ loss",
        "text": [
          "Loss đổi thế nào nếu y nhích đi? <b>Đạo hàm</b> của nó là 2 × (6 − 10) = −8: tăng y lên một chút thì loss giảm khoảng gấp 8 lần.",
          "Con số −8 đó là phần lỗi tại đầu ra. Nó truyền ngược dọc theo các mũi tên."
        ],
        "metrics": [
          {
            "label": "Lỗi tại y",
            "value": "−8"
          }
        ],
        "flows": [
          "−8"
        ],
        "callout": "dLoss/dy = 2 × (y − 10) = −8"
      },
      {
        "title": "Lớp 2 chia phần lỗi",
        "text": [
          "Trọng số b đã nhân với h = 3, nên lỗi của nó là −8 × 3 = −24. Phần lỗi truyền ngược tiếp về h là −8 × b = −16.",
          "Nhân phần lỗi qua từng mắt xích là <b>quy tắc dây chuyền (chain rule)</b>."
        ],
        "subs": {
          "l2": "b = 2 · lỗi −8 × 3 = −24"
        },
        "metrics": [
          {
            "label": "Lỗi cho b",
            "value": "−24"
          },
          {
            "label": "Lỗi tại h",
            "value": "−16"
          }
        ],
        "flows": [
          "−16"
        ]
      },
      {
        "title": "Lớp 1 nhận phần của mình",
        "text": [
          "Trọng số a đã nhân với x = 2, nên lỗi của nó là −16 × 2 = −32.",
          "Gửi phần lỗi từ loss ngược về lớp đầu tiên là <b>lan truyền ngược (backpropagation)</b>."
        ],
        "subs": {
          "l1": "a = 1,5 · lỗi −16 × 2 = −32"
        },
        "metrics": [
          {
            "label": "Lỗi cho a",
            "value": "−32"
          },
          {
            "label": "Lỗi cho b",
            "value": "−24"
          }
        ]
      },
      {
        "title": "Mọi trọng số bước cùng lúc",
        "text": [
          "Với learning rate 0,01: a = 1,5 + 0,32 = 1,82 và b = 2 + 0,24 = 2,24. Giờ y = 2 × 1,82 × 2,24 ≈ 8,15 và loss ≈ 3,41.",
          "Một <b>lượt đi ngược (backward pass)</b> tốn công khoảng gấp đôi lượt đi xuôi và chia lỗi cho cả 7 tỷ trọng số cùng một lúc."
        ],
        "takeaway": "Đi xuôi để tính loss, đi ngược để chia lỗi từng trọng số, rồi bước tất cả.",
        "subs": {
          "l1": "h = a × x · a = 1,82",
          "l2": "y = b × h · b = 2,24",
          "loss": "(8,15 − 10)² ≈ 3,41"
        },
        "labels": {
          "1-2": "3,64",
          "2-l": "8,15"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "16 → 3,41"
          }
        ],
        "flows": [
          "2",
          "3,64",
          "8,15"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trong chuỗi x → (× a) → h → (× b) → y, backprop cần những số nào để tính lỗi cho a?",
        "options": [
          "Chỉ cần loss",
          "Lỗi tại y, trọng số b và đầu vào x",
          "Chỉ cần bản thân trọng số a",
          "Lỗi của b và không gì khác"
        ],
        "why": "Quy tắc dây chuyền nhân từng mắt xích: lỗi tại y × b ra lỗi tại h, rồi × x ra lỗi cho a. Vì thế các con số của lượt đi xuôi được giữ lại."
      },
      {
        "q": "Vì sao một bước huấn luyện tốn lượng tính toán khoảng bằng ba lượt đi xuôi?",
        "options": [
          "Model chạy ba lần để bỏ phiếu",
          "Một lượt đi xuôi cộng thêm một lượt đi ngược tốn khoảng gấp đôi",
          "Mỗi lớp được tính ba lần cho chính xác",
          "Optimizer đọc lại dữ liệu huấn luyện ba lần"
        ],
        "why": "Lượt đi ngược tốn công khoảng gấp đôi lượt đi xuôi (tính lỗi cho cả trọng số lẫn đầu vào mỗi lớp), nên một bước khoảng 1 + 2 = 3."
      }
    ]
  }
});
