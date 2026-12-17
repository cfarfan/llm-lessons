// Tiếng Việt: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course llm).
Object.assign(FR_I18N.lessons, {
  "chat-template-special-tokens": {
    "title": "Cách một cuộc chat thành một văn bản",
    "summary": "Cuộc trò chuyện của Ana được bọc trong các special token đánh dấu ai đang nói; model thấy một chuỗi token duy nhất và học cách dừng ở token kết thúc lượt.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "đặt câu hỏi"
      },
      "app": {
        "label": "Ứng dụng chat",
        "sub": "danh sách tin nhắn"
      },
      "tmpl": {
        "label": "Chat template",
        "sub": "thêm special token"
      },
      "seq": {
        "label": "Một chuỗi duy nhất",
        "sub": "mọi lượt nối tiếp"
      },
      "model": {
        "label": "Mô hình chat",
        "sub": "viết tiếp văn bản"
      }
    },
    "edges": {
      "a-p": "gõ",
      "p-t": "tin nhắn",
      "t-s": "token",
      "s-m": "đọc",
      "m-p": "trả lời"
    },
    "steps": [
      {
        "title": "Cuộc chat là một danh sách tin nhắn",
        "text": [
          "Ana gõ \"What is the capital of France?\". Ứng dụng lưu nó thành một tin nhắn kèm <b>vai trò (role)</b>: system (thiết lập), user (Ana) hoặc assistant (model).",
          "Nhưng model chẳng biết \"tin nhắn\" là gì. Nó chỉ đọc các token."
        ],
        "metrics": [
          {
            "label": "Vai trò",
            "value": "3"
          },
          {
            "label": "Tin nhắn",
            "value": "1"
          }
        ],
        "flows": [
          "câu hỏi"
        ],
        "callout": "{ role: \"user\", content: \"What is the capital of France?\" }"
      },
      {
        "title": "Template trải phẳng nó ra",
        "text": [
          "Một <b>chat template</b> biến danh sách thành một văn bản duy nhất. Mỗi tin nhắn được bọc trong các dấu mốc cho biết ai đang nói và lượt kết thúc ở đâu.",
          "Định dạng này (ChatML) bọc mỗi lượt trong &lt;|im_start|&gt; … &lt;|im_end|&gt;."
        ],
        "flows": [
          "tin nhắn",
          "một văn bản"
        ],
        "callout": "<|im_start|>user What is the capital of France?<|im_end|>"
      },
      {
        "title": "Dấu mốc là các special token",
        "text": [
          "Mỗi dấu mốc là một <b>special token</b>: một id dành riêng được thêm vào bộ từ vựng và không bao giờ xuất hiện trong văn bản web, nên không thể nhầm với từ thường.",
          "Mỗi lượt có hai dấu: một để mở, một để đóng."
        ],
        "metrics": [
          {
            "label": "Special token / lượt",
            "value": "2"
          }
        ],
        "flows": [
          "<|im_start|>",
          "<|im_end|>"
        ]
      },
      {
        "title": "Mở lượt assistant rồi để nó viết tiếp",
        "text": [
          "Ứng dụng kết thúc văn bản bằng một lượt assistant đang mở sẵn: &lt;|im_start|&gt;assistant. Đây là <b>generation prompt</b>.",
          "Model làm đúng việc nó luôn làm: đoán token tiếp theo. Ở đây phần tiếp theo hợp lý nhất là một câu trả lời."
        ],
        "subs": {
          "seq": "kết bằng: …assistant"
        },
        "metrics": [
          {
            "label": "Chuỗi model thấy",
            "value": "1"
          }
        ],
        "flows": [
          "… assistant"
        ]
      },
      {
        "title": "Nó dừng ở token kết thúc lượt",
        "text": [
          "Model viết \"The capital of France is Paris.\" rồi sinh ra &lt;|im_end|&gt;. Ứng dụng canh sẵn <b>token kết thúc lượt</b> này, dừng sinh văn bản và hiện câu trả lời.",
          "Việc dừng đúng chỗ được học từ hàng nghìn cuộc hội thoại mẫu kết thúc theo cùng cách."
        ],
        "flows": [
          "… Paris.",
          "<|im_end|>"
        ],
        "callout": "The capital of France is Paris.<|im_end|>"
      },
      {
        "title": "Sai template, hành vi kỳ quặc",
        "text": [
          "Đưa cho model định dạng khác với lúc nó được huấn luyện và nó có thể không bao giờ phát ra token dừng, cứ viết mãi, thậm chí tự bịa câu hỏi tiếp của Ana. Đó là <b>lệch template (template mismatch)</b>.",
          "Các thư viện đọc đúng template từ tệp của model, nên hãy dùng nó."
        ],
        "takeaway": "Vai trò thành special token; model thấy một văn bản và dừng ở token kết thúc lượt.",
        "subs": {
          "tmpl": "sai định dạng"
        },
        "flows": [
          "User: and Spain?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sau khi fine-tune, model của bạn trả lời xong rồi cứ viết tiếp: \"User: thanks! Assistant: you're welcome…\". Nguyên nhân khả dĩ nhất là gì?",
        "options": [
          "Model quá nhỏ",
          "Lúc inference dùng sai chat template, nên token kết thúc lượt không được sinh ra hoặc không được bắt",
          "Temperature quá thấp"
        ],
        "why": "Model học cách đóng lượt bằng một token cụ thể trong một định dạng cụ thể. Khác định dạng, hoặc đặt luật dừng sai token, sẽ khiến nó chạy tiếp."
      },
      {
        "q": "Vì sao mô hình chat lại cần các special token?",
        "options": [
          "Vì model chỉ đọc một chuỗi token duy nhất, nên vai trò và điểm kết lượt phải được ghi vào trong đó",
          "Để làm văn bản ngắn hơn",
          "Vì văn bản web không có dấu câu"
        ],
        "why": "Không có đầu vào \"tin nhắn\" riêng biệt. Ai nói và lượt kết ở đâu phải được đánh dấu ngay trong chuỗi bằng các id không dùng trong văn bản thường."
      }
    ]
  },
  "instruction-and-synthetic-data": {
    "title": "Các cuộc hội thoại đến từ đâu",
    "summary": "Ben viết tay 1.000 cuộc chat mẫu; một model sinh nhân chúng thành 100.000 cuộc nữa, rồi bộ lọc bỏ đi một nửa trước khi đưa vào huấn luyện.",
    "nodes": {
      "ben": {
        "label": "Ben",
        "sub": "viết thủ công"
      },
      "seed": {
        "label": "Tập hạt giống",
        "sub": "1.000 chat của người"
      },
      "gen": {
        "label": "Model sinh dữ liệu",
        "sub": "viết các chat mới"
      },
      "raw": {
        "label": "Chat tổng hợp",
        "sub": "100.000 bản thô"
      },
      "filt": {
        "label": "Bộ lọc",
        "sub": "loại trùng · chấm · kiểm"
      },
      "final": {
        "label": "Tập huấn luyện",
        "sub": "51.000 chat"
      }
    },
    "edges": {
      "b-s": "viết",
      "s-g": "ví dụ",
      "r-f": "100.000",
      "f-t": "giữ 50.000",
      "s-t": "1.000"
    },
    "steps": [
      {
        "title": "Con người viết những ví dụ đầu tiên",
        "text": [
          "Để dạy model biết trả lời, phòng lab cần <b>dữ liệu chỉ dẫn (instruction data)</b>: các prompt ghép với câu trả lời lý tưởng. Ben, người gán nhãn, viết tay chúng.",
          "Số minh họa: mỗi ví dụ mất khoảng 20 phút thì 1.000 ví dụ tốt ngốn của Ben chừng 333 giờ."
        ],
        "metrics": [
          {
            "label": "Mỗi ví dụ",
            "value": "~20 phút"
          },
          {
            "label": "1.000 ví dụ",
            "value": "≈ 333 giờ"
          }
        ],
        "flows": [
          "prompt + trả lời"
        ]
      },
      {
        "title": "Model học mẫu từ tập hạt giống",
        "text": [
          "1.000 cuộc chat đó trở thành tập hạt giống. Một model sinh mạnh được cho xem vài mẫu rồi yêu cầu viết thêm các cuộc chat mới về chủ đề khác, theo cùng văn phong.",
          "Văn bản do một model viết để huấn luyện model khác là <b>dữ liệu tổng hợp (synthetic data)</b>."
        ],
        "flows": [
          "5 ví dụ"
        ]
      },
      {
        "title": "100.000 cuộc chat trong vài giờ",
        "text": [
          "Model sinh viết ra 100.000 cuộc chat, gấp 100× tập hạt giống, chỉ trong vài giờ thay vì nhiều tháng. Nó cũng có thể cố tình làm prompt khó hơn bằng cách thêm bước và ràng buộc: <b>tiến hóa chỉ dẫn (instruction evolution)</b> (Auto-Evol làm việc này tự động)."
        ],
        "metrics": [
          {
            "label": "Chat thô",
            "value": "100.000"
          },
          {
            "label": "So với hạt giống",
            "value": "100×"
          }
        ],
        "flows": [
          "chat mới"
        ]
      },
      {
        "title": "Lọc gắt: bỏ đi một nửa",
        "text": [
          "Đầu ra thô hay lặp lại và có lỗi sai. Các bản gần trùng bị xóa (Semhash), câu trả lời kiểm tra được thì đem kiểm tra (chạy code, kiểm toán), và một model giám khảo chấm phần còn lại: <b>LLM-as-a-judge</b>.",
          "Ở đây 50.000 trong 100.000 bị loại bỏ."
        ],
        "subs": {
          "filt": "đã loại 50.000"
        },
        "metrics": [
          {
            "label": "Đã loại",
            "value": "50.000"
          },
          {
            "label": "Giữ lại",
            "value": "50.000"
          }
        ],
        "flows": [
          "100.000"
        ]
      },
      {
        "title": "Hỗn hợp cuối cùng",
        "text": [
          "Tập huấn luyện gồm 1.000 chat do người viết cộng 50.000 bản tổng hợp đã lọc: 51.000. Các ví dụ của Ben vẫn đặt ra chuẩn mực và dùng để kiểm tra chéo phần còn lại.",
          "Model sẽ chép luôn lỗi của model sinh ra dữ liệu, nên <b>chất lượng thắng số lượng</b>."
        ],
        "takeaway": "Người gieo hạt, model nhân rộng, bộ lọc quyết định thứ gì đủ tốt để học.",
        "metrics": [
          {
            "label": "Người viết",
            "value": "1.000"
          },
          {
            "label": "Tổng hợp",
            "value": "50.000"
          },
          {
            "label": "Tổng cộng",
            "value": "51.000"
          }
        ],
        "flows": [
          "50.000",
          "1.000"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model sinh của bạn viết 40.000 bài toán có lời văn kèm đáp án, và sai khoảng 10%. Bộ lọc nào giúp ích nhất?",
        "options": [
          "Xóa các bài toán gần trùng nhau",
          "Tính lại từng đáp án bằng máy tính hoặc bộ giải rồi loại những bài sai",
          "Giữ hết: nhiều dữ liệu hơn luôn tốt hơn"
        ],
        "why": "Khi một đáp án có thể kiểm tra tự động, hãy kiểm tra nó. Loại trùng không bắt được đáp án sai, và huấn luyện trên 4.000 bài sai sẽ dạy model làm sai."
      },
      {
        "q": "Nếu model có thể viết 100.000 cuộc chat trong vài giờ, vì sao phòng lab vẫn trả tiền cho những người như Ben?",
        "options": [
          "Model không thể viết theo định dạng chat",
          "Ví dụ của người định hình văn phong, đặt chuẩn chất lượng và bắt các điểm mù của model sinh",
          "Luật quy định dữ liệu huấn luyện phải do người viết"
        ],
        "why": "Dữ liệu tổng hợp kế thừa lỗi sai và thói quen của model sinh. Các ví dụ do người viết và kiểm duyệt làm mỏ neo cho thế nào là một câu trả lời tốt."
      }
    ]
  }
});
