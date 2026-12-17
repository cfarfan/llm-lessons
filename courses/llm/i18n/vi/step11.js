// Tiếng Việt: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "memory-math": {
    "title": "Bài toán bộ nhớ: vì sao GPU phải chờ",
    "summary": "Ana chat với model 7B trên một H100: mỗi token phải đọc hết 14 GB trọng số từ bộ nhớ, nên một người dùng tối đa ~240 token/giây, còn batching giúp dùng chung lượt đọc đó.",
    "nodes": {
      "hbm": {
        "label": "Bộ nhớ GPU",
        "sub": "80 GB · 14 GB trọng số",
        "tag": "HBM"
      },
      "cores": {
        "label": "Nhân GPU",
        "sub": "thực hiện phép tính"
      },
      "ana": {
        "label": "Ana",
        "sub": "chờ từng token"
      },
      "others": {
        "label": "15 người dùng nữa",
        "sub": "chat cùng lúc"
      }
    },
    "edges": {
      "h-c": "3,35 TB/s",
      "c-a": "token",
      "c-o": "15 token"
    },
    "steps": [
      {
        "title": "Model nằm trong bộ nhớ GPU",
        "text": [
          "Ana trò chuyện với model 7B chạy trên một H100. 7 tỷ trọng số, mỗi số 2 byte, chiếm 14 GB trong 80 GB của GPU.",
          "Bộ nhớ nhanh nằm sát chip đó là <b>HBM</b> (high-bandwidth memory). Các nhân tính toán chỉ làm việc được trên thứ nó gửi tới."
        ],
        "metrics": [
          {
            "label": "Trọng số",
            "value": "14 GB"
          },
          {
            "label": "Bộ nhớ GPU",
            "value": "80 GB"
          }
        ]
      },
      {
        "title": "Mỗi token đọc toàn bộ trọng số",
        "text": [
          "Để tạo ra một token, cả 32 lớp đều chạy, nên toàn bộ 14 GB trọng số phải truyền tới các nhân một lần.",
          "<b>Băng thông bộ nhớ</b> của H100 là 3,35 TB/s. 14 GB ÷ 3,35 TB/s ≈ 4,2 ms, chỉ riêng việc chuyển các con số."
        ],
        "metrics": [
          {
            "label": "Băng thông",
            "value": "3,35 TB/s"
          },
          {
            "label": "Thời gian đọc",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "14 GB"
        ]
      },
      {
        "title": "Phần tính toán lại rất nhanh",
        "text": [
          "Phép tính tốn khoảng 2 phép toán mỗi trọng số: 14 tỷ phép cho mỗi token. Ở tốc độ xấp xỉ 1.000 nghìn tỷ phép/giây, việc đó chỉ mất khoảng 0,014 ms.",
          "Vậy các nhân ngồi rảnh hơn 99% thời gian để chờ dữ liệu. Quá trình sinh văn bản bị <b>nghẽn bộ nhớ (memory-bound)</b>."
        ],
        "takeaway": "Với một người dùng, chuyển trọng số tốn gấp ~300× thời gian tính toán.",
        "subs": {
          "cores": "rảnh, đang chờ"
        },
        "metrics": [
          {
            "label": "Tính toán",
            "value": "≈ 0,014 ms"
          },
          {
            "label": "Bộ nhớ",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "vẫn đang nạp…"
        ]
      },
      {
        "title": "Giới hạn tốc độ cho một người dùng",
        "text": [
          "Một token mỗi 4,2 ms nghĩa là Ana nhận được tối đa khoảng 240 token mỗi giây, bất kể nhân GPU nhanh đến đâu.",
          "Giai đoạn sinh từng token này gọi là <b>decode</b>. Server thật chạy thấp hơn mức trần, nhưng mức trần được quyết định bởi băng thông ÷ kích thước model."
        ],
        "subs": {
          "cores": "thực hiện phép tính",
          "ana": "≤ 240 token/s"
        },
        "metrics": [
          {
            "label": "Mỗi token",
            "value": "≈ 4,2 ms"
          },
          {
            "label": "Tốc độ tối đa",
            "value": "≈ 240 tok/s"
          }
        ],
        "flows": [
          "14 GB",
          "1 token"
        ]
      },
      {
        "title": "Batching dùng chung lượt đọc",
        "text": [
          "Phục vụ 16 người dùng cùng lúc: trọng số chỉ đọc một lần rồi dùng cho 16 token. Thời gian tính tăng lên khoảng 0,22 ms, vẫn thấp hơn nhiều so với 4,2 ms.",
          "Với <b>batching</b>, mỗi người vẫn giữ ~240 token/s và GPU tạo tổng cộng khoảng 3.800 token/s. Xem <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/kv-cache-continuous-batching\">KV cache và continuous batching</a>."
        ],
        "takeaway": "Một lần đọc trọng số, nhiều token: đó là lý do server dùng batching.",
        "subs": {
          "cores": "bận cho 16 người"
        },
        "metrics": [
          {
            "label": "Người dùng",
            "value": "16"
          },
          {
            "label": "Tổng",
            "value": "≈ 3.800 tok/s"
          }
        ],
        "flows": [
          "14 GB, một lần",
          "1 token",
          "15 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Cùng model 7B đó được thu gọn xuống 4 bit mỗi trọng số (3,5 GB) trên cùng H100. Một token mất khoảng bao lâu cho một người dùng?",
        "options": [
          "≈ 4,2 ms",
          "≈ 1 ms",
          "≈ 17 ms",
          "≈ 0,01 ms"
        ],
        "why": "Thời gian decode ≈ số byte đọc ÷ băng thông: 3,5 GB ÷ 3,35 TB/s ≈ 1 ms, tức lên tới ~950 token/s."
      },
      {
        "q": "Một đội mua GPU có sức tính toán gấp đôi nhưng giữ nguyên băng thông bộ nhớ. Tốc độ token/giây của một người dùng thay đổi thế nào?",
        "options": [
          "Tăng gần gấp đôi",
          "Hầu như không đổi",
          "Giảm một nửa"
        ],
        "why": "Decode cho một người bị nghẽn bộ nhớ: các nhân vốn đã ngồi chờ trọng số, nên tính nhanh hơn không giúp ích gì."
      }
    ]
  },
  "quantization-int8-int4": {
    "title": "Ít bit hơn cho mỗi trọng số",
    "summary": "Một hàng trọng số của model 7B được làm tròn xuống 8 rồi 4 bit: model thu từ 14 GB xuống 7 GB rồi 3,5 GB, cho đến khi một trọng số ngoại lai làm hỏng phép làm tròn.",
    "nodes": {
      "row": {
        "label": "Trọng số 16-bit",
        "sub": "0,12 · −0,53 · 0,98 · −0,06"
      },
      "scale": {
        "label": "Hệ số scale",
        "sub": "0,98 ÷ 127 ≈ 0,0077"
      },
      "q8": {
        "label": "Số nguyên 8-bit",
        "sub": "16 · −69 · 127 · −8"
      },
      "rebuilt": {
        "label": "Trọng số khôi phục",
        "sub": "0,123 · −0,532 · 0,980 · −0,062"
      },
      "q4": {
        "label": "Số nguyên 4-bit",
        "sub": "1 · −4 · 7 · 0"
      },
      "fix": {
        "label": "Cách khắc phục",
        "sub": "nhóm nhỏ · GPTQ · AWQ"
      }
    },
    "edges": {
      "r-s": "÷ scale",
      "s-8": "làm tròn",
      "8-r": "× scale",
      "s-4": "làm tròn",
      "4-r": "× scale"
    },
    "steps": [
      {
        "title": "Mỗi trọng số hiện chiếm 16 bit",
        "text": [
          "Đây là 4 trong số 7 tỷ trọng số của model 7B. Mỗi số lưu bằng 16 bit (2 byte), nên cả model nặng 14 GB.",
          "Số bit cho mỗi trọng số là <b>độ chính xác (precision)</b>. Ít bit hơn: tệp nhỏ hơn và ít byte phải đọc hơn cho mỗi token."
        ],
        "metrics": [
          {
            "label": "Bit mỗi trọng số",
            "value": "16"
          },
          {
            "label": "Kích thước model",
            "value": "14 GB"
          }
        ]
      },
      {
        "title": "Đưa chúng lên các mức 8-bit",
        "text": [
          "8 bit cho 256 mức; ta dùng từ −127 đến 127. Chọn một <b>scale</b> để trọng số lớn nhất rơi đúng vào 127: 0,98 ÷ 127 ≈ 0,0077.",
          "Chia mỗi trọng số cho scale rồi làm tròn: 16; −69; 127; −8. Lưu các số nguyên đó cùng một số scale duy nhất."
        ],
        "metrics": [
          {
            "label": "Số mức",
            "value": "256"
          },
          {
            "label": "Scale",
            "value": "0,0077"
          }
        ],
        "flows": [
          "0,12 ÷ 0,0077",
          "15,6 → 16"
        ]
      },
      {
        "title": "Nhân ngược lại khi tính toán",
        "text": [
          "Khi chạy, nhân từng số nguyên với scale để <b>giải lượng tử hóa (dequantize)</b>: 0,123; −0,532; 0,980; −0,062. Mọi sai số đều dưới 0,004.",
          "Model giờ chỉ tốn 7 GB và trả lời gần như hệt trước đây."
        ],
        "metrics": [
          {
            "label": "Sai số tối đa",
            "value": "< 0,004"
          },
          {
            "label": "Kích thước model",
            "value": "7 GB"
          }
        ],
        "flows": [
          "16 × 0,0077"
        ]
      },
      {
        "title": "Hạ xuống 4 bit",
        "text": [
          "<b>4-bit</b> chỉ có 16 mức (−8 đến 7). Scale = 0,98 ÷ 7 = 0,14, và hàng số thành 1; −4; 7; 0.",
          "Khôi phục lại: 0,14; −0,56; 0,98; 0. Sai số tăng lên 0,06, nhưng model chỉ còn 3,5 GB và thường chỉ giảm rất ít độ chính xác."
        ],
        "subs": {
          "scale": "0,98 ÷ 7 = 0,14",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "Số mức",
            "value": "16"
          },
          {
            "label": "Sai số tối đa",
            "value": "0,06"
          },
          {
            "label": "Kích thước model",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "÷ 0,14, làm tròn",
          "× 0,14"
        ]
      },
      {
        "title": "Một giá trị ngoại lai phá hỏng cả hàng",
        "text": [
          "Giờ giả sử trọng số thứ ba là 9,8, gấp mười lần giá trị cũ. Model thật có vài <b>giá trị ngoại lai (outlier)</b> như vậy, và chúng rất quan trọng.",
          "Scale nhảy vọt lên 9,8 ÷ 7 = 1,4, khiến 0,12; −0,53 và −0,06 đều làm tròn về 0. Ba trọng số biến mất hoàn toàn."
        ],
        "takeaway": "Một trọng số lớn duy nhất quyết định scale, khiến các trọng số nhỏ bị làm tròn về 0.",
        "subs": {
          "row": "0,12 · −0,53 · 9,8 · −0,06",
          "scale": "9,8 ÷ 7 = 1,4",
          "q4": "0 · 0 · 7 · 0",
          "rebuilt": "0 · 0 · 9,8 · 0"
        },
        "metrics": [
          {
            "label": "Scale",
            "value": "1,4"
          },
          {
            "label": "Trọng số mất",
            "value": "3 / 4"
          }
        ],
        "flows": [
          "9,8!",
          "0 · 0 · 7 · 0"
        ]
      },
      {
        "title": "Xử lý các giá trị ngoại lai",
        "text": [
          "Cách sửa: cấp cho mỗi nhóm nhỏ trọng số (ví dụ 128 số) một scale riêng, để ngoại lai chỉ ảnh hưởng trong nhóm của nó.",
          "Các phương pháp như <b>GPTQ</b> và AWQ đi xa hơn: bảo vệ những trọng số quan trọng nhất và bù sai số làm tròn khi chạy. Scale theo nhóm là cách các định dạng 4-bit của llama.cpp hoạt động."
        ],
        "takeaway": "Giảm một nửa số bit, giảm một nửa bộ nhớ, giảm một nửa thời gian đọc mỗi token.",
        "subs": {
          "row": "0,12 · −0,53 · 0,98 · −0,06",
          "scale": "một scale mỗi 128 số",
          "q4": "1 · −4 · 7 · 0",
          "rebuilt": "0,14 · −0,56 · 0,98 · 0"
        },
        "metrics": [
          {
            "label": "16-bit",
            "value": "14 GB"
          },
          {
            "label": "8-bit",
            "value": "7 GB"
          },
          {
            "label": "4-bit",
            "value": "3,5 GB"
          }
        ],
        "flows": [
          "scale theo nhóm"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một model 13B lưu ở 16 bit. Trọng số của nó cần khoảng bao nhiêu bộ nhớ ở 4 bit?",
        "options": [
          "26 GB",
          "13 GB",
          "6,5 GB",
          "3,25 GB"
        ],
        "why": "13 tỷ × 0,5 byte = 6,5 GB. Ở 16 bit là 26 GB, ở 8 bit là 13 GB."
      },
      {
        "q": "Một nhóm trọng số được lượng tử hóa xuống 4 bit và gần như tất cả biến thành 0. Nguyên nhân khả dĩ nhất là gì?",
        "options": [
          "Các trọng số vốn đã bằng 0 sẵn",
          "Một trọng số quá lớn đã ấn định scale, khiến các số nhỏ bị làm tròn về 0",
          "4 bit chỉ lưu được số 0 và số 1"
        ],
        "why": "Scale bám theo giá trị tuyệt đối lớn nhất. Một outlier làm bước nhảy quá thô khiến các trọng số bình thường biến mất; nhóm nhỏ hơn hoặc phương pháp xử lý outlier sẽ khắc phục."
      }
    ]
  },
  "speculative-decoding": {
    "title": "Model nhỏ nháp trước, model lớn kiểm tra",
    "summary": "Một model nháp nhỏ đoán trước 4 token câu trả lời của Ana; model 7B kiểm tra cả 4 trong một lượt, giữ 3 và sửa token thứ 4: 4 token trong 5,4 ms thay vì 16,8 ms.",
    "nodes": {
      "draft": {
        "label": "Model nháp",
        "sub": "0,5B · 0,3 ms mỗi token"
      },
      "big": {
        "label": "Model 7B",
        "sub": "14 GB · 4,2 ms mỗi lượt"
      },
      "guess": {
        "label": "Bản nháp",
        "sub": "Paris · . · It · has"
      },
      "check": {
        "label": "Kiểm tra",
        "sub": "một lượt, 4 vị trí"
      },
      "out": {
        "label": "Câu trả lời cho Ana",
        "sub": "…France is"
      }
    },
    "edges": {
      "b-o": "1 token",
      "g-b": "cả 4 cùng lúc",
      "b-c": "so sánh",
      "c-o": "giữ lại"
    },
    "steps": [
      {
        "title": "Mỗi token một lượt chậm",
        "text": [
          "Câu trả lời của Ana đang được viết bởi model 7B. Mỗi lượt đọc toàn bộ 14 GB trọng số và ra một token: khoảng 4,2 ms.",
          "Vòng lặp từng bước một này là <b>giải mã tự hồi quy (autoregressive decoding)</b>. Bốn token mất 4 lượt: 16,8 ms."
        ],
        "metrics": [
          {
            "label": "Mỗi token",
            "value": "4,2 ms"
          },
          {
            "label": "4 token",
            "value": "16,8 ms"
          }
        ],
        "flows": [
          "Paris"
        ]
      },
      {
        "title": "Một model nhỏ xíu đoán trước",
        "text": [
          "Một <b>model nháp (draft model)</b>, ở đây cỡ 0,5B tham số (1 GB), chạy trước đoán 4 token tiếp theo: \" Paris\", \".\", \" It\", \" has\".",
          "Nó kém thông minh hơn nhiều, nhưng nhỏ hơn gấp 14 lần: 4 dự đoán chỉ mất khoảng 1,2 ms."
        ],
        "metrics": [
          {
            "label": "Thời gian nháp",
            "value": "4 × 0,3 = 1,2 ms"
          }
        ],
        "flows": [
          "Paris . It has"
        ]
      },
      {
        "title": "Model lớn kiểm tra cả 4 cùng lúc",
        "text": [
          "Model 7B đọc 4 dự đoán trong một lượt duy nhất và tính xem tại mỗi vị trí nó sẽ chọn token nào.",
          "Decode bị nghẽn bộ nhớ nên kiểm tra 4 vị trí tốn xấp xỉ đúng 4,2 ms như sinh 1 token. Đây là bước <b>xác minh (verification)</b>."
        ],
        "metrics": [
          {
            "label": "Lượt model lớn",
            "value": "1"
          },
          {
            "label": "Thời gian",
            "value": "≈ 4,2 ms"
          }
        ],
        "flows": [
          "4 token",
          "Paris . It is"
        ]
      },
      {
        "title": "Giữ phần cả hai đồng thuận",
        "text": [
          "Hai model đồng ý ở \" Paris\", \".\" và \" It\". Đến vị trí thứ 4, model 7B muốn \" is\" chứ không phải \" has\".",
          "Giữ <b>tiền tố được chấp nhận</b> (3 token), bỏ \" has\" và thêm \" is\" của model 7B. Lượt đó cho ra 4 token."
        ],
        "subs": {
          "check": "✓ ✓ ✓ ✗ → \" is\"",
          "out": "…France is Paris. It is"
        },
        "metrics": [
          {
            "label": "Chấp nhận",
            "value": "3 / 4"
          },
          {
            "label": "Token thu được",
            "value": "4"
          }
        ],
        "flows": [
          "Paris . It is"
        ]
      },
      {
        "title": "Cùng câu trả lời, nhanh gấp ba",
        "text": [
          "4 token chỉ mất 1,2 + 4,2 = 5,4 ms thay vì 16,8 ms, nhanh hơn khoảng 3×. Mọi token được giữ đều là token model 7B chọn, nên văn bản y hệt khi không dùng bản nháp (với sampling: cùng phân phối).",
          "Đây là <b>speculative decoding</b>. Nó hiệu quả khi model nháp đoán trúng nhiều; đoán sai chỉ tốn thêm chi phí rất nhỏ của bản nháp."
        ],
        "takeaway": "Đoán thật rẻ, xác minh trong một lượt lớn, giữ phần tiền tố đồng thuận.",
        "metrics": [
          {
            "label": "Trước",
            "value": "16,8 ms"
          },
          {
            "label": "Sau",
            "value": "5,4 ms"
          },
          {
            "label": "Tăng tốc",
            "value": "≈ 3×"
          }
        ],
        "flows": [
          "đoán",
          "kiểm tra",
          "so sánh",
          "+4 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model nháp hầu như luôn đoán sai ngay ở token đầu tiên. Chuyện gì xảy ra?",
        "options": [
          "Đầu ra kém đi vì các token nháp lọt qua",
          "Đầu ra vẫn y nguyên, nhưng tăng tốc rất ít hoặc không tăng tốc",
          "Model lớn bị bỏ qua để tiết kiệm thời gian"
        ],
        "why": "Chỉ các token model lớn đồng ý mới được giữ, nên chất lượng không đổi. Khi ít token được chấp nhận, mỗi lượt lớn vẫn chỉ ra khoảng một token, cộng thêm chi phí nháp."
      },
      {
        "q": "Vì sao model 7B có thể kiểm tra 4 token nháp với chi phí gần bằng sinh 1 token?",
        "options": [
          "Nó bỏ qua một nửa số lớp khi kiểm tra",
          "Một lượt bị giới hạn bởi việc đọc trọng số, và một lần đọc phục vụ cả 4 vị trí",
          "Model nháp làm thay việc kiểm tra",
          "Kiểm tra dùng bản trọng số nhỏ hơn"
        ],
        "why": "Decode bị nghẽn bộ nhớ: nạp 14 GB chiếm phần lớn thời gian. Khi đã nạp xong, tính 4 vị trí thay vì 1 hầu như không thêm thời gian."
      }
    ]
  }
});
