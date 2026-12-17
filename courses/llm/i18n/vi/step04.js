// Tiếng Việt: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "residual-stream": {
    "title": "Dòng residual stream",
    "summary": "Theo chân token \" France\" đi lên trong model 7B: vector 4.096 số của nó là một dòng chạy xuyên suốt mà 32 khối cùng đọc và cộng thêm vào, không bao giờ thay thế.",
    "nodes": {
      "tok": {
        "label": "\" France\"",
        "sub": "GPT-2 id 4881"
      },
      "stream": {
        "label": "Residual stream",
        "sub": "4.096 số"
      },
      "attn": {
        "label": "Attention",
        "sub": "nhìn các token trước"
      },
      "mlp": {
        "label": "MLP",
        "sub": "mạng riêng từng token"
      },
      "top": {
        "label": "Đỉnh chồng lớp",
        "sub": "sau khối 32"
      },
      "rule": {
        "label": "Mỗi khối",
        "sub": "x = x + Attention(x) · x = x + MLP(x)"
      }
    },
    "edges": {
      "t-s": "embed",
      "s-a": "đọc",
      "a-s": "cộng"
    },
    "groups": {
      "blk": "một khối (lặp ×32)"
    },
    "steps": [
      {
        "title": "Mỗi token một vector",
        "text": [
          "Ana gõ \"The capital of France is\". Token \" France\" (GPT-2 id 4881) trở thành một vector 4.096 số.",
          "Vector đó là <b>residual stream</b> của token: một bản sao chạy xuyên suốt cả 32 khối của model."
        ],
        "metrics": [
          {
            "label": "Số mỗi token",
            "value": "4.096"
          },
          {
            "label": "Số khối",
            "value": "32"
          }
        ]
      },
      {
        "title": "Attention đọc dòng này",
        "text": [
          "Phần đầu của khối, attention, <b>đọc</b> từ dòng này. Nó nhìn lại các token khác và nhận ra \" France\" đứng sau \" capital of\".",
          "Đọc không làm thay đổi dòng: attention làm việc trên bản sao riêng của nó."
        ],
        "flows": [
          "bản sao"
        ]
      },
      {
        "title": "...rồi cộng kết quả trở lại",
        "text": [
          "Đầu ra của attention, cũng 4.096 số, được cộng vào dòng theo từng vị trí số. Vector cũ được giữ lại; ngữ cảnh được đắp chồng lên.",
          "Phép cộng ngược lại này gọi là <b>kết nối tắt (residual connection)</b>."
        ],
        "subs": {
          "stream": "\" France\" + ngữ cảnh"
        },
        "flows": [
          "+ ngữ cảnh"
        ],
        "callout": "x = x + Attention(x)"
      },
      {
        "title": "MLP cũng làm y hệt",
        "text": [
          "Phần thứ hai của khối, <b>MLP</b>, cũng đọc dòng và cộng kết quả của nó vào. Bài sau sẽ chỉ ra nó cộng thêm gì: kiến thức đã lưu.",
          "Đó là một khối: hai lần đọc, hai lần cộng."
        ],
        "subs": {
          "stream": "+ ngữ cảnh + kiến thức"
        },
        "metrics": [
          {
            "label": "Lần cộng mỗi khối",
            "value": "2"
          }
        ],
        "flows": [
          "bản sao",
          "+ kiến thức"
        ]
      },
      {
        "title": "32 khối, một dòng duy nhất",
        "text": [
          "Cùng cấu trúc đó lặp 32 lần, mỗi khối có trọng số riêng. Lên tới đỉnh, 64 kết quả (32 attention + 32 MLP) đã được cộng vào một dòng duy nhất.",
          "Mỗi <b>khối</b> chỉ chỉnh sửa; không khối nào xóa làm lại."
        ],
        "metrics": [
          {
            "label": "Số khối",
            "value": "32"
          },
          {
            "label": "Số lần cộng",
            "value": "64"
          }
        ],
        "flows": [
          "xong khối 32"
        ]
      },
      {
        "title": "Vì sao cộng thay vì thay thế",
        "text": [
          "Nếu một khối không có gì hữu ích để nói, nó cộng gần như 0 và dòng đi qua nguyên vẹn. Bản thân token không bao giờ bị mất.",
          "Khi huấn luyện, tín hiệu lỗi cũng chảy thẳng xuống theo <b>đường tắt</b> này, nhờ vậy chồng 32 khối mới huấn luyện được."
        ],
        "takeaway": "Mọi lớp con đều đọc dòng và cộng thêm vào. Không gì ghi đè nó.",
        "flows": [
          "\" France\"",
          "vẫn còn đó"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trong model 32 khối, bạn đặt đầu ra MLP của khối 12 bằng toàn số 0. Thứ gì đi vào khối 13?",
        "options": [
          "Một vector toàn 0, nên phần còn lại của model chẳng nhận được gì",
          "Dòng dữ liệu y như sau bước attention của khối 12; chỉ thiếu phần cộng thêm của MLP",
          "Embedding ban đầu của token, như thể khối 1–12 chưa từng chạy",
          "Không gì cả: model không thể chạy nếu thiếu đầu ra đó"
        ],
        "why": "Kết quả của MLP được cộng vào dòng. Cộng thêm 0 giữ nguyên dòng, nên mọi thứ các khối trước đã viết vẫn còn nguyên."
      },
      {
        "q": "Vì sao mỗi khối lại cộng vào dòng thay vì thay thế nó?",
        "options": [
          "Để dùng ít bộ nhớ GPU hơn",
          "Để attention nhìn thấy các token tương lai",
          "Để thông tin cũ không mất và tín hiệu huấn luyện chảy thẳng xuống chồng lớp sâu"
        ],
        "why": "Phép cộng ngược giữ một lối đi thẳng từ đáy lên đỉnh: thông tin được bảo toàn ở chiều lên, và gradient đi xuyên qua ở chiều xuống."
      }
    ]
  },
  "mlp-stores-facts": {
    "title": "MLP: nơi kiến thức cư ngụ",
    "summary": "Attention báo cho \" France\" biết nó đứng sau \"capital of\"; MLP sau đó xử lý riêng token đó, nhận ra mẫu và cộng một hướng \"Paris\" vào dòng.",
    "nodes": {
      "in": {
        "label": "Dòng đi vào",
        "sub": "\" France\" + ngữ cảnh"
      },
      "up": {
        "label": "Bộ dò mẫu",
        "sub": "4.096 → 11.008"
      },
      "down": {
        "label": "Ghi ngược lại",
        "sub": "11.008 → 4.096"
      },
      "out": {
        "label": "Dòng đi ra",
        "sub": "vẫn 4.096 số"
      },
      "pred": {
        "label": "Token tiếp",
        "sub": "\" Paris\" 0,92"
      }
    },
    "edges": {
      "i-u": "4.096",
      "d-o": "4.096",
      "i-o": "giữ lại",
      "o-p": "các khối sau"
    },
    "steps": [
      {
        "title": "Ngữ cảnh đã có, kiến thức thì chưa",
        "text": [
          "Trong prompt đang chạy, attention đã báo cho token \" France\" biết nó đi sau \"The capital of\". Dòng giờ cho biết <em>câu hỏi nào</em> đang được đặt ra.",
          "Nó chưa chứa câu trả lời. Tiếp theo là <b>MLP</b> của khối, vốn xử lý từng token hoàn toàn độc lập."
        ],
        "metrics": [
          {
            "label": "Cỡ dòng",
            "value": "4.096"
          }
        ],
        "callout": "biết: \" France\" đi sau \"The capital of\""
      },
      {
        "title": "Mở rộng: 11.008 bộ dò",
        "text": [
          "MLP trước tiên nhân 4.096 số với một ma trận mở rộng chúng lên 11.008. Mỗi con số đó là một <b>bộ dò (detector)</b>: nó chấm điểm xem dòng khớp với một mẫu đã học đến mức nào."
        ],
        "subs": {
          "up": "11.008 điểm khớp mẫu"
        },
        "metrics": [
          {
            "label": "Vào",
            "value": "4.096"
          },
          {
            "label": "Bộ dò",
            "value": "11.008"
          }
        ],
        "flows": [
          "4.096 vào"
        ]
      },
      {
        "title": "Đa số im lặng, vài bộ kích hoạt",
        "text": [
          "Một hàm <b>kích hoạt</b> (một độ cong, như ReLU) làm im lặng các điểm yếu. Với \" France\" trong ngữ cảnh này, vài bộ dò bật mạnh, chẳng hạn bộ khớp với \"capital of + France\".",
          "Phần còn lại ở gần 0 nên không cộng thêm gì."
        ],
        "subs": {
          "up": "vài bộ bật, đa số ≈ 0"
        },
        "callout": "kích hoạt: \"capital of\" + \"France\""
      },
      {
        "title": "Ghi ngược lại: cộng hướng \"Paris\"",
        "text": [
          "Ma trận thứ hai thu 11.008 về lại 4.096. Mỗi bộ dò vừa bật sẽ cộng hướng riêng của nó vào dòng; bộ này cộng hướng mang nghĩa \"Paris\".",
          "Đầu vào vẫn được <b>giữ lại</b> trên đường tắt; MLP chỉ cộng thêm."
        ],
        "subs": {
          "out": "+ hướng \"Paris\""
        },
        "flows": [
          "kích hoạt",
          "+ \"Paris\"",
          "đầu vào"
        ]
      },
      {
        "title": "Một bảng tra cứu khổng lồ",
        "text": [
          "Hãy hình dung nó như một <b>bộ nhớ key-value</b>: mỗi bộ dò là một key (một mẫu), còn hướng ghi ngược là value. MLP có cổng (SwiGLU) của Llama gồm 3 ma trận 4.096 × 11.008: 135 triệu trọng số mỗi khối, 4,3 tỷ trên cả 32 khối.",
          "Con số đó chiếm khoảng hai phần ba toàn bộ model."
        ],
        "subs": {
          "up": "key: 11.008 mẫu",
          "down": "value: thứ cần cộng"
        },
        "metrics": [
          {
            "label": "Trọng số MLP / khối",
            "value": "135 triệu"
          },
          {
            "label": "Cả 32 khối",
            "value": "4,3 tỷ / ~7 tỷ"
          }
        ]
      },
      {
        "title": "Các khối sau dùng kiến thức đó",
        "text": [
          "Lên cao hơn, attention chép tín hiệu \"Paris\" sang token cuối là \" is\". Ở đỉnh, model dự đoán \" Paris\" với xác suất 0,92.",
          "Attention chuyển thông tin <b>giữa các token</b>; MLP thêm kiến thức vào bên trong từng token."
        ],
        "takeaway": "Attention gom ngữ cảnh; MLP tra cứu thứ nó biết rồi cộng thêm vào.",
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          }
        ],
        "flows": [
          "\"Paris\""
        ]
      }
    ],
    "quiz": [
      {
        "q": "Các nhà nghiên cứu muốn sửa model để nó tin Tháp Eiffel ở Rome. Họ nên tìm ở đâu trước tiên?",
        "options": [
          "Bộ từ vựng của tokenizer",
          "Trọng số MLP ở các khối nơi dữ kiện đó được gợi nhớ",
          "Causal mask",
          "Softmax cuối cùng"
        ],
        "why": "Các dữ kiện kiểu này phần lớn lưu dưới dạng mẫu key-value trong trọng số MLP; các phương pháp chỉnh sửa như ROME thay đổi vài trọng số MLP để viết lại một dữ kiện."
      },
      {
        "q": "MLP làm được việc gì mà attention không làm được?",
        "options": [
          "Nhìn vào các token đứng trước",
          "Cộng kiến thức đã lưu vào vector của một token mà không cần nhìn các token khác",
          "Chọn token tiếp theo"
        ],
        "why": "Attention là phần duy nhất trộn các token. MLP xử lý riêng từng token và cộng thêm những gì trọng số của nó đã ghi nhớ."
      }
    ]
  },
  "layer-norm": {
    "title": "Giữ các con số trong tầm kiểm soát",
    "summary": "Sự phình to nhỏ cộng dồn qua 32 lớp cho đến khi số fp16 bị tràn; bước chuẩn hóa trước mỗi lớp con đưa thứ nó đọc về cỡ 1.",
    "nodes": {
      "vin": {
        "label": "Vector dòng",
        "sub": "cỡ 1"
      },
      "stack": {
        "label": "32 lớp",
        "sub": "không norm: mỗi lớp ×3"
      },
      "boom": {
        "label": "Cỡ ở đỉnh",
        "sub": "lớp 11: 177.147"
      },
      "norm": {
        "label": "RMSNorm",
        "sub": "chia cho độ lớn"
      },
      "sub": {
        "label": "Attention hoặc MLP",
        "sub": "đầu vào cỡ 1"
      }
    },
    "edges": {
      "v-s": "không norm",
      "n-u": "cỡ 1"
    },
    "steps": [
      {
        "title": "Mỗi lớp có thể làm đổi thang đo",
        "text": [
          "Đo một vector bằng <b>độ lớn</b> của nó: căn bậc hai trung bình bình phương (RMS) các con số. Vector của một token đi vào chồng lớp với cỡ 1.",
          "Giả sử mỗi lớp tình cờ làm nó lớn gấp 3 lần. Trông nhỏ thôi, nhưng nó nhân dồn."
        ],
        "metrics": [
          {
            "label": "Cỡ ban đầu",
            "value": "1"
          },
          {
            "label": "Mỗi lớp",
            "value": "×3"
          }
        ],
        "flows": [
          "cỡ 1"
        ]
      },
      {
        "title": "Tăng trưởng nhân dồn sẽ phát nổ",
        "text": [
          "Sau 10 lớp, cỡ là 3¹⁰ = 59.049. Sau 11 lớp là 177.147, vượt quá 65.504, con số lớn nhất mà fp16 (độ chính xác nửa) chứa được.",
          "Các giá trị thành vô cực và quá trình huấn luyện sụp đổ. Đây là kích hoạt <b>bùng nổ (exploding)</b>."
        ],
        "metrics": [
          {
            "label": "Lớp 11",
            "value": "177.147"
          },
          {
            "label": "Trần fp16",
            "value": "65.504"
          }
        ],
        "flows": [
          "177.147"
        ]
      },
      {
        "title": "...còn co nhỏ sẽ tan biến",
        "text": [
          "Chiều ngược lại cũng tệ ngang ngửa. Nếu mỗi lớp giảm cỡ đi một nửa, sau 32 lớp nó còn 0,5³² ≈ 0,0000000002.",
          "Tín hiệu <b>tiêu biến</b> vào nhiễu làm tròn, và đỉnh chồng lớp gần như chẳng thấy gì."
        ],
        "subs": {
          "stack": "không norm: mỗi lớp ×0,5",
          "boom": "lớp 32: 0,0000000002"
        },
        "metrics": [
          {
            "label": "Mỗi lớp",
            "value": "×0,5"
          },
          {
            "label": "Lớp 32",
            "value": "2 × 10⁻¹⁰"
          }
        ],
        "flows": [
          "≈ 0"
        ]
      },
      {
        "title": "Chuẩn hóa trước mỗi lớp con",
        "text": [
          "Cách sửa: trước khi attention hay MLP đọc dòng, hãy <b>chuẩn hóa (normalize)</b> một bản sao. Llama dùng RMSNorm: chia mọi số cho RMS của vector.",
          "Vector minh họa [6; 12; −12; 0]: RMS = √((36 + 144 + 144 + 0) / 4) = 9."
        ],
        "subs": {
          "vin": "[6; 12; −12; 0], RMS 9"
        },
        "flows": [
          "RMS 9",
          "RMS 1"
        ],
        "callout": "÷ 9 → [0,67; 1,33; −1,33; 0]"
      },
      {
        "title": "Cỡ nào vào, cỡ 1 đi ra",
        "text": [
          "Một vector nhỏ hơn 3 lần, [2; 4; −4; 0] có RMS 3, đi ra giống hệt: [0,67; 1,33; −1,33; 0]. Hướng được giữ; thang đo bị bỏ đi.",
          "Sau đó từng số trong 4.096 số được nhân với một hệ số <b>gain</b> đã học, để model vẫn tự chọn được thang đo riêng."
        ],
        "subs": {
          "vin": "[2; 4; −4; 0], RMS 3",
          "norm": "÷ RMS, rồi × gain"
        },
        "metrics": [
          {
            "label": "Gain mỗi norm",
            "value": "4.096"
          }
        ],
        "flows": [
          "RMS 3",
          "RMS 1"
        ]
      },
      {
        "title": "65 lớp norm nhỏ giữ 32 lớp ổn định",
        "text": [
          "Trong Llama-2-7B, một lớp norm đặt trước mỗi attention và mỗi MLP, cộng thêm một lớp ở đỉnh: 32 × 2 + 1 = 65. Bố cục <b>pre-norm</b> này là thứ các LLM hiện đại dùng.",
          "Cộng tất cả chúng chỉ tốn 65 × 4.096 = 266.240 trọng số, hạt cát so với 7 tỷ."
        ],
        "takeaway": "Co giãn lại thứ mỗi lớp con đọc, và chồng 32 lớp sẽ luôn huấn luyện ổn định.",
        "subs": {
          "norm": "65 lớp norm trong model",
          "stack": "mọi lớp con đọc cỡ 1",
          "boom": "norm cuối: cỡ 1 ở đỉnh"
        },
        "labels": {
          "v-s": "có norm"
        },
        "metrics": [
          {
            "label": "Số lớp norm",
            "value": "65"
          },
          {
            "label": "Trọng số của chúng",
            "value": "266.240"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "RMSNorm (gain 1) nhận [3; 6; −6; 0]. Nó xuất ra gì?",
        "options": [
          "[3; 6; −6; 0]",
          "[0,67; 1,33; −1,33; 0]",
          "[0,5; 1; −1; 0]",
          "[0,33; 0,67; −0,67; 0]"
        ],
        "why": "RMS = √((9 + 36 + 36 + 0) / 4) = √20,25 = 4,5, và chia từng số cho 4,5 cho ra đúng hướng đó với cỡ 1."
      },
      {
        "q": "Loss của model 48 lớp biến thành NaN sau vài trăm bước ở fp16. Thủ phạm khả dĩ nhất là gì?",
        "options": [
          "Bộ từ vựng quá nhỏ",
          "Các kích hoạt phình to dần qua từng lớp cho đến khi tràn số, ví dụ thiếu hoặc đặt sai lớp chuẩn hóa",
          "Causal mask cho phép token thấy tương lai"
        ],
        "why": "Sự phình to nhân dồn theo chiều sâu; vượt quá 65.504 một giá trị fp16 thành vô cực rồi thành NaN. Chuẩn hóa trước mỗi lớp con ngăn điều này."
      }
    ]
  },
  "positions-rope": {
    "title": "Thứ tự từ: xoay theo vị trí",
    "summary": "Riêng attention không phân biệt được \"dog bites man\" với \"man bites dog\"; RoPE xoay từng query và key theo góc ứng với vị trí để điểm phụ thuộc vào khoảng cách.",
    "nodes": {
      "sa": {
        "label": "Câu A",
        "sub": "\"dog bites man\""
      },
      "sb": {
        "label": "Câu B",
        "sub": "\"man bites dog\""
      },
      "att": {
        "label": "Attention",
        "sub": "không vị trí"
      },
      "same": {
        "label": "Kết quả",
        "sub": "điểm y hệt ở mọi khoảng cách"
      },
      "k": {
        "label": "Key",
        "sub": "vị trí 2"
      },
      "q": {
        "label": "Query",
        "sub": "vị trí 7"
      },
      "rope": {
        "label": "RoPE",
        "sub": "xoay: vị trí × 10°"
      },
      "dot": {
        "label": "Tích vô hướng",
        "sub": "điểm attention"
      }
    },
    "edges": {
      "k-r": "vị trí 2",
      "q-r": "vị trí 7",
      "r-d": "so sánh"
    },
    "steps": [
      {
        "title": "Riêng attention bỏ qua thứ tự",
        "text": [
          "\"dog bites man\" và \"man bites dog\" dùng chung ba vector token. Không có vị trí, điểm giữa hai token là như nhau dù chúng cách nhau 1 hay 2 từ.",
          "Tự bản thân, attention <b>mù thứ tự</b>: nó so nội dung chứ không so chỗ đứng."
        ],
        "metrics": [
          {
            "label": "Ý nghĩa",
            "value": "trái ngược"
          },
          {
            "label": "Điểm số",
            "value": "như nhau ở mọi khoảng cách"
          }
        ],
        "flows": [
          "dog, bites, man",
          "man, bites, dog",
          "như nhau"
        ]
      },
      {
        "title": "Xoay mỗi vector theo vị trí của nó",
        "text": [
          "<b>RoPE</b> (rotary position embedding) chia mỗi query và key 128 số thành 64 cặp và coi mỗi cặp như một mũi tên trên mặt đồng hồ.",
          "Nó xoay mũi tên đi một góc bằng vị trí × một góc cơ sở. Với góc minh họa 10° mỗi vị trí, key ở vị trí 2 xoay 20° còn query ở vị trí 7 xoay 70°."
        ],
        "subs": {
          "k": "vị trí 2: 20°",
          "q": "vị trí 7: 70°"
        },
        "metrics": [
          {
            "label": "Cặp mỗi head",
            "value": "64"
          },
          {
            "label": "Góc minh họa",
            "value": "10° / vị trí"
          }
        ],
        "flows": [
          "xoay 20°",
          "xoay 70°"
        ]
      },
      {
        "title": "Chỉ khoảng cách mới quan trọng",
        "text": [
          "Tích vô hướng của hai mũi tên phụ thuộc vào góc giữa chúng: 70° − 20° = 50°, chính là (7 − 2) × 10°.",
          "Vậy điểm số chỉ thấy <b>vị trí tương đối</b>, lùi lại 5 token, chứ không phải vị trí tuyệt đối."
        ],
        "subs": {
          "dot": "quyết định bởi góc lệch 50°"
        },
        "flows": [
          "lệch 50°"
        ],
        "callout": "70° − 20° = 50° = 5 × 10°"
      },
      {
        "title": "Cùng khoảng cách, cùng điểm số",
        "text": [
          "Dịch cả hai token về sau 100 chỗ, sang vị trí 102 và 107. Chúng xoay 1.020° và 1.070°, vẫn lệch nhau 50°, nên điểm số <b>y hệt</b>.",
          "Một mẫu đã học kiểu \"nhìn lùi 5 chỗ\" hoạt động ở bất kỳ đâu trong ngữ cảnh 4.096 token."
        ],
        "subs": {
          "k": "vị trí 102: 1.020°",
          "q": "vị trí 107: 1.070°"
        },
        "labels": {
          "k-r": "vị trí 102",
          "q-r": "vị trí 107"
        },
        "metrics": [
          {
            "label": "Khoảng cách",
            "value": "5 token"
          },
          {
            "label": "Điểm số",
            "value": "không đổi"
          }
        ],
        "flows": [
          "1.020°",
          "1.070°",
          "lệch 50°"
        ]
      },
      {
        "title": "64 mặt đồng hồ ở 64 tốc độ",
        "text": [
          "Trong model thật, mỗi cặp xoay ở một <b>tần số</b> riêng. Cặp nhanh nhất xoay khoảng 57° mỗi vị trí để theo dõi từ ngay cạnh; cặp chậm nhất chỉ xoay khoảng 27° trên cả 4.096 vị trí để theo dõi khoảng cách xa.",
          "RoPE không thêm trọng số nào; nó xoay query và key, không bao giờ xoay value."
        ],
        "takeaway": "Xoay query và key theo vị trí, và mọi điểm số đều biết hai token cách nhau bao xa.",
        "subs": {
          "rope": "64 cặp, 64 tốc độ"
        },
        "metrics": [
          {
            "label": "Cặp nhanh nhất",
            "value": "57° / vị trí"
          },
          {
            "label": "Cặp chậm nhất",
            "value": "27° trong 4.096"
          },
          {
            "label": "Trọng số thêm",
            "value": "0"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Với RoPE, một query ở vị trí 30 nhìn key ở vị trí 25. Về sau cùng hai token đó đứng ở 1.030 và 1.025. Hai điểm attention so với nhau thế nào?",
        "options": [
          "Điểm sau nhỏ hơn vì vị trí lớn hơn",
          "Chúng bằng nhau, vì chỉ khoảng cách 5 token là quan trọng",
          "Điểm sau lớn hơn vì đã xoay xa hơn",
          "RoPE không xử lý được vị trí trên 1.024"
        ],
        "why": "Cả hai vector đều xoay thêm 1.000 × góc, nên góc kẹp giữa chúng và tích vô hướng giữ nguyên."
      },
      {
        "q": "RoPE thay đổi thứ gì bên trong attention?",
        "options": [
          "Nó cộng một vector vị trí đã học vào mỗi token embedding",
          "Nó xoay query và key một góc xác định theo vị trí của chúng",
          "Nó sắp xếp lại thứ tự token trước bước attention"
        ],
        "why": "RoPE chỉ xoay query và key; value và embedding giữ nguyên, và nó không có trọng số riêng."
      }
    ]
  },
  "logits-to-next-token": {
    "title": "Từ vector cuối đến token tiếp theo",
    "summary": "Vector tại \" is\" thành 32.000 điểm, softmax biến chúng thành xác suất, \" Paris\" đạt 0,92 rồi được chọn, nối vào và vòng lặp chạy tiếp.",
    "nodes": {
      "last": {
        "label": "Vector cuối",
        "sub": "\" is\" · khối 32"
      },
      "unemb": {
        "label": "Unembedding",
        "sub": "4.096 × 32.000"
      },
      "logits": {
        "label": "Logit",
        "sub": "32.000 điểm"
      },
      "soft": {
        "label": "Softmax",
        "sub": "xác suất, tổng bằng 1"
      },
      "pick": {
        "label": "Chọn",
        "sub": "một token"
      },
      "next": {
        "label": "Token tiếp",
        "sub": "\" Paris\" · GPT-2 id 6342"
      }
    },
    "edges": {
      "g-s": "mũ e, chia",
      "n-l": "nối vào, chạy tiếp"
    },
    "steps": [
      {
        "title": "Chỉ vị trí cuối cùng dự đoán",
        "text": [
          "Prompt của Ana \"The capital of France is\" có 5 token, mỗi token có dòng riêng. Để đoán thứ tiếp theo, model dùng dòng ở <b>vị trí cuối</b>, \" is\", sau cả 32 khối."
        ],
        "metrics": [
          {
            "label": "Token prompt",
            "value": "5"
          },
          {
            "label": "Vector",
            "value": "4.096 số"
          }
        ]
      },
      {
        "title": "Một điểm cho mỗi token từ vựng",
        "text": [
          "Vector được chuẩn hóa thêm một lần, rồi nhân với ma trận unembedding 4.096 × 32.000 = 131 triệu trọng số. Kết quả là một điểm cho từng token trong bộ từ vựng: một <b>logit</b>.",
          "Logit càng cao nghĩa là \"càng khớp ở đây\". Logit có thể là bất kỳ số nào, kể cả số âm."
        ],
        "metrics": [
          {
            "label": "Từ vựng",
            "value": "32.000"
          },
          {
            "label": "Ma trận",
            "value": "131 triệu trọng số"
          }
        ],
        "flows": [
          "4.096",
          "32.000 logit"
        ],
        "callout": "minh họa: \" Paris\" 12,0 · \" the\" 8,6 · \" a\" 8,2 · \" located\" 7,5"
      },
      {
        "title": "Softmax tạo ra xác suất",
        "text": [
          "<b>Softmax</b> lấy e mũ từng logit rồi chia cho tổng, để cả 32.000 giá trị đều dương và cộng lại bằng 1.",
          "Khoảng cách 3,4 giữa \" Paris\" và \" the\" thành tỷ số e³·⁴ ≈ 30: 0,92 so với 0,03 (làm tròn)."
        ],
        "subs": {
          "soft": "\" Paris\" 0,92"
        },
        "metrics": [
          {
            "label": "p(\" Paris\")",
            "value": "0,92"
          },
          {
            "label": "Tổng",
            "value": "1,00"
          }
        ],
        "flows": [
          "xác suất"
        ],
        "callout": "\" Paris\" 0,92 · \" the\" 0,03 · \" a\" 0,02 · \" located\" 0,01 · còn lại 0,02"
      },
      {
        "title": "Chọn: lấy cao nhất hay gieo xúc xắc",
        "text": [
          "Greedy decoding luôn lấy token cao nhất. <b>Sampling</b> rút ngẫu nhiên theo xác suất: 92 lần trên 100 ra \" Paris\", 8 lần ra thứ khác.",
          "Khóa FDE trình bày sâu về <a href=\"https://cfarfan.github.io/fde-roadmap-lessons/#/l/next-token-sampling\">các chiến lược sampling</a> (top-k, top-p)."
        ],
        "subs": {
          "pick": "\" Paris\" 92 / 100"
        },
        "flows": [
          "\" Paris\"",
          "\" the\""
        ]
      },
      {
        "title": "Temperature định hình lại tỷ lệ",
        "text": [
          "Trước softmax, các logit được chia cho <b>temperature</b> T. Ở T = 0,5, khoảng cách tăng gấp đôi và \" Paris\" vọt lên 0,998.",
          "Ở T = 2, khoảng cách giảm một nửa: \" Paris\" hạ xuống và các lựa chọn hiếm thắng nhiều hơn. T thấp cho dữ kiện và code, T cao cho sự đa dạng."
        ],
        "subs": {
          "soft": "T = 0,5 → 0,998",
          "pick": "\" Paris\" 998 / 1.000"
        },
        "metrics": [
          {
            "label": "T = 1",
            "value": "0,92"
          },
          {
            "label": "T = 0,5",
            "value": "0,998"
          },
          {
            "label": "T = 2",
            "value": "thấp hơn"
          }
        ],
        "flows": [
          "÷ T",
          "\" Paris\""
        ]
      },
      {
        "title": "Nối vào và chạy tiếp",
        "text": [
          "\" Paris\" (GPT-2 id 6342) được nối vào. Prompt giờ có 6 token, và cả chồng lớp chạy lại để chọn token thứ 7.",
          "Một token mỗi lượt chạy đầy đủ: vòng lặp đó là sinh văn bản <b>tự hồi quy (autoregressive)</b>."
        ],
        "takeaway": "Vector cuối → 32.000 logit → softmax → chọn một → nối vào → lặp lại.",
        "subs": {
          "last": "giờ là 6 token",
          "soft": "xác suất, tổng bằng 1"
        },
        "metrics": [
          {
            "label": "Token prompt",
            "value": "6"
          }
        ],
        "flows": [
          "\" Paris\"",
          "6 token"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Logit của token A cao hơn token B đúng 2,3 (e²·³ ≈ 10). Ở temperature 1, xác suất của chúng so với nhau thế nào?",
        "options": [
          "A có khả năng cao gấp khoảng 2,3 lần B",
          "A có khả năng cao gấp khoảng 10 lần B",
          "Xác suất của A cao hơn 2,3 điểm",
          "Không thể biết nếu thiếu 31.998 logit còn lại"
        ],
        "why": "Softmax chia cả hai cho cùng một tổng, nên tỷ số hai xác suất bằng e mũ hiệu logit của chúng, bất kể các logit khác là gì."
      },
      {
        "q": "Một công cụ gợi ý code cần luôn trả về phần hoàn thiện hợp lý nhất và giống nhau mỗi lần. Thiết lập nào phù hợp?",
        "options": [
          "Temperature 2",
          "Temperature gần 0 (hoặc greedy decoding)",
          "Bộ từ vựng lớn hơn"
        ],
        "why": "Temperature thấp nới rộng khoảng cách cho đến khi token đứng đầu chiếm gần hết xác suất; greedy decoding chọn thẳng nó luôn."
      }
    ]
  }
});
