// Tiếng Việt: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "benchmarks-and-contamination": {
    "title": "Benchmark và cách chúng bị rò rỉ",
    "summary": "Một model mới đạt 90% trên benchmark toán công khai, nhưng chỉ đạt 60% trên bản viết lại mới của cùng các câu hỏi đó: đề thi đã bị rò rỉ vào dữ liệu huấn luyện.",
    "nodes": {
      "bench": {
        "label": "Benchmark toán",
        "sub": "1.000 câu hỏi + đáp án"
      },
      "web": {
        "label": "Thu thập web",
        "sub": "văn bản huấn luyện"
      },
      "model": {
        "label": "Model mới",
        "sub": "từ phòng lab"
      },
      "score": {
        "label": "Điểm số",
        "sub": "90% trên benchmark"
      },
      "fresh": {
        "label": "Bản viết lại mới",
        "sub": "cùng kỹ năng, lời mới"
      }
    },
    "edges": {
      "b-m": "câu hỏi",
      "m-s": "chấm điểm",
      "b-w": "đăng lên mạng",
      "w-m": "huấn luyện trên",
      "f-m": "đề mới"
    },
    "steps": [
      {
        "title": "Một bài thi cố định có đáp án sẵn",
        "text": [
          "Một <b>benchmark</b> là tập câu hỏi cố định kèm đáp án đã biết: ở đây là 1.000 bài toán. Mọi phòng lab đều chạy nó để có con số so sánh được.",
          "Model mới của phòng lab trả lời chúng và một script chấm từng đáp án. Nó đạt 90% (số minh họa)."
        ],
        "metrics": [
          {
            "label": "Câu hỏi",
            "value": "1.000"
          },
          {
            "label": "Điểm",
            "value": "90%"
          }
        ],
        "flows": [
          "1.000 câu",
          "đáp án"
        ]
      },
      {
        "title": "Đề thi đã công khai",
        "text": [
          "Benchmark này được công bố từ nhiều năm trước. Câu hỏi kèm lời giải của nó giờ nằm khắp các bài báo, repo GitHub và diễn đàn.",
          "Mọi thứ công khai đều lọt vào dữ liệu thu thập web. Đó là một vụ <b>rò rỉ (leak)</b>: đề thi nằm sẵn ngay chỗ học sinh ôn bài."
        ],
        "subs": {
          "web": "chứa cả đề thi"
        },
        "metrics": [
          {
            "label": "Điểm",
            "value": "90%"
          }
        ],
        "flows": [
          "câu hỏi + đáp án"
        ]
      },
      {
        "title": "Model đã học thuộc đề thi",
        "text": [
          "Phòng lab pre-train trên tập dữ liệu web đó, nên model đã đọc nhiều câu hỏi thi nằm ngay cạnh đáp án.",
          "Dữ liệu thi lọt vào dữ liệu huấn luyện gọi là <b>nhiễm dữ liệu (contamination)</b>. Model có thể nhớ lại đáp án thay vì giải bài, và điểm số không còn phân biệt được điều đó."
        ],
        "subs": {
          "score": "90%, nhưng vì sao?"
        },
        "metrics": [
          {
            "label": "Điểm",
            "value": "90%?"
          }
        ],
        "flows": [
          "học thuộc"
        ]
      },
      {
        "title": "Bản viết lại mới nói lên sự thật",
        "text": [
          "Viết lại chính 1.000 bài toán đó với con số và cách diễn đạt mới: cùng kỹ năng, cùng độ khó, chưa từng lên mạng.",
          "Trên bản <b>độc lập (held-out)</b> này model chỉ đạt 60%. Ba mươi điểm ở kết quả cũ là trí nhớ, không phải năng lực toán."
        ],
        "takeaway": "Điểm tụt mạnh trên bản viết lại nghĩa là model đã thấy đề thi.",
        "subs": {
          "score": "60% trên bản mới"
        },
        "metrics": [
          {
            "label": "Tập bị rò rỉ",
            "value": "90%"
          },
          {
            "label": "Tập mới",
            "value": "60%"
          },
          {
            "label": "Chênh lệch",
            "value": "30 điểm"
          }
        ],
        "flows": [
          "câu hỏi mới",
          "đáp án"
        ]
      },
      {
        "title": "Giữ đề thi ngoài tập huấn luyện",
        "text": [
          "Các phòng lab chống lại điều này bằng <b>khử nhiễm (decontamination)</b>: tìm các câu hỏi thi (chuỗi từ khớp dài) trong văn bản huấn luyện rồi xóa đi.",
          "Các đơn vị đánh giá cũng giữ bộ đề kín và viết câu hỏi mới sau mốc huấn luyện của model."
        ],
        "takeaway": "Benchmark chỉ đo được năng lực khi model chưa từng thấy nó.",
        "subs": {
          "web": "đã xóa câu hỏi thi"
        },
        "labels": {
          "b-w": "đã lọc bỏ"
        },
        "metrics": [
          {
            "label": "Tin điểm số khi",
            "value": "đề chưa từng thấy"
          }
        ],
        "flows": [
          "văn bản sạch"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một model đạt 95% trên benchmark lập trình công bố năm 2021 và 55% trên bộ đề mới viết tháng trước ở cùng trình độ. Lý do khả dĩ nhất là gì?",
        "options": [
          "Bộ đề mới tình cờ khó hơn",
          "Benchmark năm 2021 đã rò rỉ vào dữ liệu huấn luyện",
          "Model kém đi từ năm 2021",
          "Benchmark lập trình luôn nhiễu"
        ],
        "why": "Cùng kỹ năng, cùng mức độ mà chênh lệch lớn: đề cũ khả năng cao đã ở trên web và lọt vào dữ liệu huấn luyện, nên một phần của 95% là nhớ lại."
      },
      {
        "q": "Bạn muốn biết điểm 90% có phải thực lực không. Cách kiểm tra mạnh và rẻ nhất là gì?",
        "options": [
          "Chạy lại chính benchmark đó",
          "Chấm điểm trên phiên bản viết lại của các câu hỏi mà model chưa thể thấy",
          "Hỏi model xem nó có từng thấy đề thi không"
        ],
        "why": "Chạy lại vẫn lặp nguyên tình trạng nhiễm dữ liệu, còn model không thể báo cáo đáng tin nó đã học gì. Một bản mới chưa từng thấy mới đo đúng năng lực."
      }
    ]
  },
  "perplexity": {
    "title": "Perplexity: model bất ngờ đến mức nào",
    "summary": "Một base model đọc văn bản mới chưa từng huấn luyện: loss trung bình 1,386 mỗi token tương ứng perplexity bằng 4, tức phân vân ngang chọn giữa 4 phương án đều nhau.",
    "nodes": {
      "text": {
        "label": "Văn bản kiểm tra",
        "sub": "chưa từng thấy khi học"
      },
      "model": {
        "label": "Model A",
        "sub": "base model"
      },
      "probs": {
        "label": "p(token tiếp đúng)",
        "sub": "0,5 · 0,5 · 0,125 · 0,125"
      },
      "loss": {
        "label": "Loss trung bình",
        "sub": "?"
      },
      "ppl": {
        "label": "Perplexity",
        "sub": "?"
      },
      "modelb": {
        "label": "Model B",
        "sub": "base model"
      },
      "note": {
        "label": "Không phải điểm chat",
        "sub": "không nói lên độ hữu ích"
      }
    },
    "edges": {
      "t-m": "đọc",
      "m-p": "đoán",
      "p-l": "−ln, trung bình",
      "l-p": "e^loss",
      "t-b": "cùng văn bản",
      "b-p": "loss 1,792"
    },
    "steps": [
      {
        "title": "Chấm mọi dự đoán trên văn bản mới",
        "text": [
          "Đưa cho base model một văn bản nó chưa từng học và xem ở mỗi vị trí nó gán xác suất bao nhiêu cho token thực sự đi tiếp theo.",
          "Ở đây bốn vị trí nhận 0,5; 0,5; 0,125 và 0,125. Xác suất thấp nghĩa là model bị bất ngờ: độ <b>ngạc nhiên (surprise)</b> cao."
        ],
        "metrics": [
          {
            "label": "Số vị trí",
            "value": "4"
          },
          {
            "label": "p thấp nhất",
            "value": "0,125"
          }
        ],
        "flows": [
          "4 token",
          "p = 0,5; 0,125…"
        ]
      },
      {
        "title": "Gộp dự đoán thành một loss",
        "text": [
          "Loss mỗi vị trí là −ln p, giống lúc pre-training: 0,693; 0,693; 2,079 và 2,079. Tổng của chúng là 5,545.",
          "Chia cho 4 vị trí, ta có <b>loss trung bình</b> (cross-entropy) là 1,386 mỗi token."
        ],
        "subs": {
          "loss": "1,386 mỗi token"
        },
        "metrics": [
          {
            "label": "Tổng loss",
            "value": "5,545"
          },
          {
            "label": "Trung bình",
            "value": "1,386"
          }
        ],
        "flows": [
          "5,545 / 4"
        ]
      },
      {
        "title": "Khử phép log",
        "text": [
          "Lấy e mũ loss trung bình: <code>e^1.386 = 4.0</code>. Con số đó là <b>perplexity</b>.",
          "Cùng thông tin với loss, nhưng trên một thang đo dễ hình dung hơn."
        ],
        "subs": {
          "ppl": "4,0"
        },
        "metrics": [
          {
            "label": "Loss trung bình",
            "value": "1,386"
          },
          {
            "label": "Perplexity",
            "value": "4,0"
          }
        ],
        "flows": [
          "e^1,386"
        ]
      },
      {
        "title": "Con số \"4\" nghĩa là gì",
        "text": [
          "Perplexity 4 nghĩa là trung bình model phân vân y như đang phải chọn giữa 4 token có khả năng ngang nhau.",
          "Hãy coi nó như <b>hệ số phân nhánh</b> của model. Model hoàn hảo đạt 1; model đoán bừa trên 32.000 token đạt 32.000. Càng thấp càng tốt."
        ],
        "takeaway": "Perplexity = e^(loss trung bình): số lựa chọn ngang nhau mà model cảm thấy mình có.",
        "subs": {
          "ppl": "4,0: như 4 lựa chọn đều nhau"
        },
        "metrics": [
          {
            "label": "Hoàn hảo",
            "value": "1"
          },
          {
            "label": "Model này",
            "value": "4,0"
          },
          {
            "label": "Đoán ngẫu nhiên",
            "value": "32.000"
          }
        ]
      },
      {
        "title": "So sánh các model trên cùng văn bản",
        "text": [
          "Model B đọc cùng văn bản đó và có loss trung bình 1,792: perplexity <code>e^1.792 = 6.0</code>. Model A dự đoán văn bản này tốt hơn.",
          "Phép so sánh chỉ công bằng khi dùng cùng văn bản và <b>cùng tokenizer</b>: tokenizer cắt thành token dài hơn sẽ có ít dự đoán hơn nhưng khó hơn."
        ],
        "subs": {
          "ppl": "A: 4,0 · B: 6,0"
        },
        "metrics": [
          {
            "label": "Model A",
            "value": "4,0"
          },
          {
            "label": "Model B",
            "value": "6,0"
          }
        ],
        "flows": [
          "cùng 4 token",
          "6,0"
        ]
      },
      {
        "title": "Thứ nó không thể cho bạn biết",
        "text": [
          "Perplexity đo mức độ model dự đoán tốt văn bản. Nó không đo xem câu trả lời chat có hữu ích, đúng sự thật hay an toàn không.",
          "Sau alignment, mô hình chat thường có perplexity trên văn bản web <em>cao hơn</em> nhưng lại hữu ích hơn nhiều. Hãy dùng nó cho <b>base model</b>; đánh giá mô hình chat bằng các bài kiểm tra khác."
        ],
        "takeaway": "Perplexity thấp hơn = đoán token tiếp tốt hơn, không hẳn là trợ lý tốt hơn.",
        "metrics": [
          {
            "label": "Hợp cho",
            "value": "base model"
          },
          {
            "label": "Không hợp cho",
            "value": "chất lượng chat"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trên cùng văn bản kiểm tra và cùng tokenizer, model X có perplexity 8 còn model Y có perplexity 5. Bạn có thể kết luận gì?",
        "options": [
          "X tốt hơn: số cao hơn nghĩa là nhiều kiến thức hơn",
          "Y dự đoán văn bản này tốt hơn",
          "Y sẽ là chatbot hữu ích hơn",
          "Không gì cả: không bao giờ so sánh được perplexity"
        ],
        "why": "Perplexity thấp hơn nghĩa là ít bất ngờ hơn trước các token đúng. Nó không nói trực tiếp về độ hữu ích khi chat."
      },
      {
        "q": "Loss trung bình của một model trên văn bản là ln 2 ≈ 0,693. Perplexity của nó là bao nhiêu?",
        "options": [
          "0,693",
          "2",
          "1,386",
          "0,5"
        ],
        "why": "Perplexity là e mũ loss trung bình, và e^(ln 2) = 2: phân vân ngang tung đồng xu giữa hai token."
      }
    ]
  },
  "arena-elo": {
    "title": "Arena: người bình chọn, điểm xếp hạng theo sau",
    "summary": "Ana so sánh hai câu trả lời ẩn danh và chọn cửa dưới: Model B (1.200) thắng Model A (1.250), và điểm của cả hai dịch chuyển 18 điểm.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "hỏi, đọc, bình chọn"
      },
      "arena": {
        "label": "Arena",
        "sub": "ẩn tên model"
      },
      "a": {
        "label": "Model A",
        "sub": "điểm 1.250"
      },
      "b": {
        "label": "Model B",
        "sub": "điểm 1.200"
      },
      "board": {
        "label": "Bảng xếp hạng",
        "sub": "A 1.250 · B 1.200"
      }
    },
    "edges": {
      "r-d": "bình chọn"
    },
    "steps": [
      {
        "title": "Cùng một prompt, hai model ẩn danh",
        "text": [
          "Ana gõ một prompt vào Arena. Hệ thống gửi nó tới hai model chọn ngẫu nhiên và giấu tên cả hai.",
          "Kiểu <b>so sánh mù (blind comparison)</b> này ngăn tên tuổi thương hiệu làm lệch lá phiếu."
        ],
        "subs": {
          "a": "hiện là \"Assistant 1\"",
          "b": "hiện là \"Assistant 2\""
        },
        "metrics": [
          {
            "label": "Tên hiển thị",
            "value": "không"
          }
        ],
        "flows": [
          "prompt",
          "prompt",
          "prompt"
        ]
      },
      {
        "title": "Ana chọn câu trả lời tốt hơn",
        "text": [
          "Hai câu trả lời hiện cạnh nhau. Ana thấy Assistant 2 tốt hơn và bấm chọn nó.",
          "Một <b>phiếu so sánh cặp (pairwise vote)</b> chỉ nói \"câu này thắng câu kia\", điều bất kỳ ai cũng dễ phán đoán."
        ],
        "flows": [
          "trả lời 1",
          "trả lời 2",
          "2 tốt hơn"
        ],
        "callout": "Câu trả lời 2 rõ hơn. Chọn: 2"
      },
      {
        "title": "Điểm xếp hạng từng dự đoán ngược lại",
        "text": [
          "Mở tên: Assistant 2 là Model B có điểm 1.200, đấu với Model A điểm 1.250 (điểm minh họa). Cách biệt 50 điểm nghĩa là A được kỳ vọng thắng 57% số trận.",
          "Dự báo đó là <b>điểm kỳ vọng</b>: <code>1 / (1 + 10^(−50/400)) ≈ 0.57</code> cho A, 0,43 cho B."
        ],
        "subs": {
          "a": "điểm 1.250",
          "b": "điểm 1.200"
        },
        "metrics": [
          {
            "label": "A kỳ vọng",
            "value": "57%"
          },
          {
            "label": "B kỳ vọng",
            "value": "43%"
          }
        ]
      },
      {
        "title": "Lá phiếu làm dịch chuyển cả hai điểm",
        "text": [
          "Cập nhật <b>điểm Elo</b> dịch mỗi model đi K × (kết quả − kỳ vọng). Với K = 32: B tăng 32 × (1 − 0,43) ≈ 18, A mất chừng đó.",
          "Bảng xếp hạng: B 1.218, A 1.232 (K = 32 mang tính minh họa). Arena ngày nay khớp lại tất cả phiếu cùng lúc bằng mô hình Bradley–Terry; cùng thang điểm, cùng logic."
        ],
        "subs": {
          "board": "A 1.232 · B 1.218",
          "a": "điểm 1.232",
          "b": "điểm 1.218"
        },
        "metrics": [
          {
            "label": "Model B",
            "value": "+18"
          },
          {
            "label": "Model A",
            "value": "−18"
          }
        ],
        "flows": [
          "B thắng"
        ]
      },
      {
        "title": "Bất ngờ có trọng lượng lớn hơn",
        "text": [
          "Nếu A thắng đúng như dự đoán, nó chỉ tăng 32 × (1 − 0,57) ≈ 14. Kết quả đã đoán trước không dạy thêm được mấy.",
          "Một cú <b>lật kèo (upset)</b>, khi model điểm thấp hơn thắng, làm điểm dịch mạnh hơn. Thắng model mạnh giá trị hơn thắng model yếu."
        ],
        "takeaway": "Thay đổi điểm = K × (thực tế − kỳ vọng): sự bất ngờ dẫn dắt mức cập nhật.",
        "metrics": [
          {
            "label": "Lật kèo (B thắng)",
            "value": "±18"
          },
          {
            "label": "Đúng dự đoán (A)",
            "value": "±14"
          }
        ]
      },
      {
        "title": "Hàng triệu phiếu bầu, một bảng xếp hạng",
        "text": [
          "Qua hàng triệu phiếu trên các prompt thật, điểm số hội tụ thành bảng xếp hạng rất khó gian lận bằng cách học thuộc đề.",
          "Điểm yếu của nó là <b>thiên lệch văn phong (style bias)</b>: người bầu thường thích câu trả lời dài, tự tin, trình bày đẹp dù câu ngắn mới đúng hơn. Arena nay có thêm bảng xếp hạng kiểm soát văn phong để bù lại."
        ],
        "takeaway": "Arena xếp hạng thứ người dùng thích, gần với nhưng không đồng nhất với thứ đúng.",
        "metrics": [
          {
            "label": "Prompt",
            "value": "người dùng thật"
          },
          {
            "label": "Cần lưu ý",
            "value": "thiên lệch văn phong"
          }
        ],
        "flows": [
          "bình chọn",
          "cập nhật"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một model điểm 1.400 thắng model điểm 1.100. Điểm của chúng dịch chuyển bao nhiêu?",
        "options": [
          "Rất nhiều, vì khoảng cách lớn",
          "Rất ít, vì kết quả đã được dự đoán trước",
          "Không đổi chút nào: chỉ lật kèo mới đổi điểm",
          "Đúng K điểm mỗi bên"
        ],
        "why": "Với cách biệt 300 điểm, cửa trên được kỳ vọng thắng khoảng 85% số trận, nên K × (1 − 0,85) là mức thay đổi rất nhỏ."
      },
      {
        "q": "Vì sao Arena giấu tên model cho đến sau khi bình chọn?",
        "options": [
          "Để tiết kiệm diện tích màn hình",
          "Để người dùng đánh giá câu trả lời chứ không phải thương hiệu",
          "Vì các model không có tên"
        ],
        "why": "Biết tên sẽ làm phiếu nghiêng về các model nổi tiếng; so sánh mù giúp lá phiếu đo đúng bản thân câu trả lời."
      }
    ]
  }
});
