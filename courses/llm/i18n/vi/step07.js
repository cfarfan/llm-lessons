// Tiếng Việt: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "sft-loss-on-answers": {
    "title": "Fine-tuning chỉ chấm phần trả lời",
    "summary": "Supervised fine-tuning dùng cùng loss đoán token tiếp theo như pre-training, nhưng trên cuộc chat theo template thì 12 token prompt bị che, chỉ 8 token trả lời được chấm.",
    "nodes": {
      "ex": {
        "label": "Một mẫu chat",
        "sub": "20 token"
      },
      "prompt": {
        "label": "Token prompt",
        "sub": "template + câu hỏi"
      },
      "ans": {
        "label": "Token trả lời",
        "sub": "trả lời + token dừng"
      },
      "loss": {
        "label": "Loss",
        "sub": "token tiếp, −ln p"
      }
    },
    "edges": {
      "e-l": "cả 20",
      "e-p": "12",
      "e-a": "8",
      "p-l": "bị che",
      "a-l": "được chấm"
    },
    "steps": [
      {
        "title": "Cùng loss, dữ liệu mới",
        "text": [
          "<b>Supervised fine-tuning</b> (SFT) huấn luyện model đã pre-train trên các mẫu chat như ở bước trước. Mục tiêu giữ nguyên: đoán từng token tiếp theo, loss −ln p.",
          "Một ví dụ: câu hỏi của Ana và câu trả lời trong chat template, 20 token."
        ],
        "metrics": [
          {
            "label": "Token",
            "value": "20"
          },
          {
            "label": "Mục tiêu",
            "value": "token tiếp theo"
          }
        ],
        "flows": [
          "20 token"
        ]
      },
      {
        "title": "Hai loại token",
        "text": [
          "Đếm đơn giản (bỏ qua xuống dòng), 12 token là prompt: các special token cộng \"What is the capital of France?\". 8 token là <b>token của assistant</b>: \"The capital of France is Paris.\" cộng token kết thúc lượt.",
          "Chỉ một trong hai phần này là thứ model cần học để viết."
        ],
        "metrics": [
          {
            "label": "Prompt",
            "value": "12"
          },
          {
            "label": "Trả lời",
            "value": "8"
          }
        ],
        "flows": [
          "12 prompt",
          "8 trả lời"
        ]
      },
      {
        "title": "Che phần prompt",
        "text": [
          "Các vị trí prompt được gắn <b>loss mask</b>: nhãn của chúng đặt bằng −100, giá trị mà hàm loss của PyTorch bỏ qua. Model vẫn đọc chúng làm ngữ cảnh, nhưng không bao giờ bị chấm điểm trên chúng."
        ],
        "subs": {
          "prompt": "đọc, không chấm"
        },
        "flows": [
          "bỏ qua"
        ],
        "callout": "nhãn: −100 × 12"
      },
      {
        "title": "Chấm phần trả lời, kể cả điểm dừng",
        "text": [
          "Loss chỉ lấy trung bình trên 8 token trả lời: 8 trên 20 vị trí được tính. Token cuối trong đó là token kết thúc lượt, nên model cũng <b>học cách dừng lại</b>."
        ],
        "subs": {
          "loss": "trung bình 8 token"
        },
        "metrics": [
          {
            "label": "Được chấm",
            "value": "8 / 20"
          },
          {
            "label": "Tỷ lệ",
            "value": "40%"
          }
        ],
        "flows": [
          "8 được chấm"
        ]
      },
      {
        "title": "Vì sao không chấm luôn câu hỏi?",
        "text": [
          "Chấm cả prompt sẽ tiêu tốn việc huấn luyện vào chuyện <b>bắt chước người dùng</b>: đoán người ta sẽ hỏi gì, thay vì cách trả lời. Nhờ mặt nạ, mọi gradient đều đổ vào hành vi của assistant.",
          "Cùng loss đoán token tiếp theo như pre-training; chỉ khác các vị trí được chấm."
        ],
        "takeaway": "SFT = loss đoán token tiếp theo trên hội thoại, che prompt để chỉ học phần trả lời.",
        "flows": [
          "trả lời"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một mẫu chat huấn luyện có 300 token prompt và 50 token trả lời. Khi che prompt, bao nhiêu vị trí đóng góp vào loss?",
        "options": [
          "350",
          "300",
          "50",
          "1"
        ],
        "why": "Chỉ các token của assistant được chấm. 300 token prompt vẫn được đọc làm ngữ cảnh, nhưng nhãn của chúng bị bỏ qua."
      },
      {
        "q": "Pipeline dữ liệu của bạn vô tình che luôn token kết thúc lượt cùng với prompt. Bạn dễ thấy hiện tượng gì?",
        "options": [
          "Câu trả lời không chịu dừng mà cứ viết tiếp",
          "Câu trả lời ngắn hơn",
          "Không có gì thay đổi"
        ],
        "why": "Model chỉ học phát ra token dừng nếu vị trí đó được chấm điểm. Bị che đi, nó không bao giờ học khi nào nên dừng."
      }
    ]
  },
  "catastrophic-forgetting": {
    "title": "Học thêm một ít, quên đi rất nhiều",
    "summary": "Phòng lab fine-tune mạnh mô hình chat trên hợp đồng pháp lý: điểm luật tăng vọt, điểm lập trình sụp đổ. Learning rate thấp hơn, trộn dữ liệu chung và LoRA adapter giữ được cả hai.",
    "nodes": {
      "base": {
        "label": "Mô hình chat",
        "sub": "luật 55% · code 60%"
      },
      "legal": {
        "label": "Dữ liệu pháp lý",
        "sub": "50.000 hợp đồng"
      },
      "ft": {
        "label": "Fine-tune",
        "sub": "LR cao · 3 epoch"
      },
      "out": {
        "label": "Model pháp lý",
        "sub": "chưa huấn luyện"
      },
      "mix": {
        "label": "Dữ liệu chung",
        "sub": "20% mỗi batch"
      },
      "lora": {
        "label": "LoRA adapter",
        "sub": "nhỏ, huấn luyện được"
      }
    },
    "edges": {
      "b-f": "trọng số",
      "l-f": "hợp đồng",
      "m-f": "code, chat",
      "a-o": "gắn thêm"
    },
    "steps": [
      {
        "title": "Một hãng luật muốn chuyên gia pháp lý",
        "text": [
          "Phòng lab fine-tune mô hình chat trên 50.000 hợp đồng cho một hãng luật. Trước khi huấn luyện, nó đạt 55% ở bài kiểm tra luật và 60% ở bài lập trình (điểm minh họa).",
          "Đây là <b>fine-tuning theo lĩnh vực</b>: huấn luyện thêm trên một loại văn bản hẹp."
        ],
        "metrics": [
          {
            "label": "Luật",
            "value": "55%"
          },
          {
            "label": "Code",
            "value": "60%"
          }
        ],
        "flows": [
          "7B trọng số",
          "hợp đồng"
        ]
      },
      {
        "title": "Luật tăng, code biến mất",
        "text": [
          "Huấn luyện mạnh tay (learning rate cao, 3 lượt chỉ trên văn bản luật), điểm luật vọt lên 80%. Điểm lập trình rơi xuống 25%.",
          "Mất kỹ năng cũ khi học một kỹ năng mới hẹp gọi là <b>quên thảm khốc (catastrophic forgetting)</b>."
        ],
        "subs": {
          "out": "luật 80% · code 25%"
        },
        "metrics": [
          {
            "label": "Luật",
            "value": "55% → 80%"
          },
          {
            "label": "Code",
            "value": "60% → 25%"
          }
        ],
        "flows": [
          "trọng số mới"
        ]
      },
      {
        "title": "Mọi kỹ năng sống chung trong cùng trọng số",
        "text": [
          "Không có \"khu lập trình\" riêng. Mọi kỹ năng đều trải trên cùng 7 tỷ <b>trọng số dùng chung</b>. Gradient từ hợp đồng chỉ kéo chúng về phía hợp đồng, không có gì kéo lại về phía code."
        ],
        "flows": [
          "chỉ có luật",
          "code bị ghi đè"
        ]
      },
      {
        "title": "Cách sửa 1 và 2: bước nhẹ hơn, trộn dữ liệu",
        "text": [
          "Huấn luyện lại với learning rate thấp hơn 10× và một lượt, đồng thời lấp 20% mỗi batch bằng dữ liệu chung, gồm cả code. Trộn lại các loại dữ liệu cũ gọi là <b>replay</b>.",
          "Giờ luật đạt 77% và code giữ ở 52%."
        ],
        "subs": {
          "ft": "LR thấp · 1 epoch",
          "out": "luật 77% · code 52%"
        },
        "metrics": [
          {
            "label": "Luật",
            "value": "77%"
          },
          {
            "label": "Code",
            "value": "52%"
          }
        ],
        "flows": [
          "80% luật",
          "20% chung",
          "cân bằng"
        ]
      },
      {
        "title": "Cách sửa 3: đóng băng model gốc, huấn luyện adapter",
        "text": [
          "<b>LoRA</b> đóng băng toàn bộ trọng số gốc và huấn luyện hai ma trận mảnh bên cạnh mỗi ma trận lớn. Ở rank 16, một ma trận 4.096 × 4.096 (16,8 triệu trọng số) chỉ thêm 2 × 4.096 × 16 = 131.072 số mới: 0,8%.",
          "Code giữ ở 59%; khóa FDE trình bày <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/lora-qlora-one-gpu\">LoRA trên một GPU</a>."
        ],
        "takeaway": "Huấn luyện nhẹ tay, trộn dữ liệu chung hoặc chỉ huấn luyện adapter: có kỹ năng mới, giữ kỹ năng cũ.",
        "subs": {
          "base": "đóng băng",
          "out": "luật 76% · code 59%"
        },
        "metrics": [
          {
            "label": "Huấn luyện",
            "value": "0,8%"
          },
          {
            "label": "Luật",
            "value": "76%"
          },
          {
            "label": "Code",
            "value": "59%"
          }
        ],
        "flows": [
          "+0,8% trọng số"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sau khi fine-tune bot hỗ trợ trên 20.000 ticket của bạn, nó không còn viết được câu SQL đơn giản mà trước đó làm tốt. Chuyện gì đã xảy ra?",
        "options": [
          "Hallucination",
          "Quên thảm khốc (catastrophic forgetting)",
          "Tràn cửa sổ ngữ cảnh",
          "Tokenization thay đổi"
        ],
        "why": "Huấn luyện hẹp kéo các trọng số dùng chung rời khỏi những kỹ năng mà ticket không hề chạm tới. Trộn dữ liệu chung hoặc dùng LoRA sẽ ngăn điều này."
      },
      {
        "q": "Thay đổi nào bảo vệ kỹ năng chung tốt nhất khi thêm chuyên môn pháp lý?",
        "options": [
          "Tăng learning rate để huấn luyện xong nhanh hơn",
          "Huấn luyện thêm nhiều epoch trên dữ liệu pháp lý",
          "Huấn luyện một LoRA adapter và trộn thêm dữ liệu chung vào mỗi batch"
        ],
        "why": "LoRA giữ nguyên trọng số gốc, còn dữ liệu chung trộn vào giúp tiếp tục kéo model về phía các kỹ năng cũ."
      }
    ]
  }
});
